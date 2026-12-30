/* Kunst og håndverk 6, kapittel 8: å slå opp i. VERK må ha med alle kunstverkene i boka, også dem i oppgavene fra fag/ */
BOKER["kunst-6"].mer = [...(BOKER["kunst-6"].mer || []), () => { const v = BOKER["kunst-6"].v(), { S, N, P, C, E, R, G, tx, TXI, O, felt, ms, pil } = v;
const VERK = ["amishteppe", "atkins_alge", "baldishol", "benin_plate", "boccioni", "bronsejue", "colosseum", "dresser", "edenshaw", "eutyches", "haaret_flettes", "hestemarked", "hine", "ikon", "improvisasjon", "iznik", "jordbaertyv", "keyser", "kollwitz_selv", "koranside", "kornstaur", "labille_guiard", "leyster", "manuel", "nataraja", "nattevakten", "nauny", "navajo", "popova", "revue_blanche", "rutevev", "savio_reinokser", "savio_sarvvis", "tiffany", "torvmyr", "tughra", "warifjaer", "zodiaque"];
const stor = t => t[0].toUpperCase() + t.slice(1);
const vt = (id, t) => ({ f: F.verktoy(id, { b: 110 }), t: `**${stor(F.VERKTOY[id].navn)}:** ${t}` }), vm = id => ({ f: F.vaskemerke(id, { b: 74 }), t: F.VASKEMERKE[id] }), st = (id, t) => ({ f: F.stoffprove(id, { b: 110 }), t }), rad = (...x) => ({ rad: x }), steg = (id, n, t) => ({ f: F.teknikk(id, n, { nr: false }), t });
const former = () => F.svg(640, 170, [["trekkspill", P("M4 120L22 64L40 120L58 64L76 120L94 64L112 120", "none", 4, "var(--ink)")], ["rør", E(58, 56, 28, 10, "#f4efe3", 2.4) + P("M30 56V120A28 10 0 0 0 86 120V56", "#e6cda3", 2.4) + E(58, 56, 28, 10, "#8f6439", 2.4)], ["vinkel", P("M6 116L58 130L112 104L60 92Z", "#e6cda3", 2.4) + P("M6 116L60 92V40L6 62Z", "#f4efe3", 2.4)], ["eske", P("M16 74L58 60L104 74L62 90ZM16 74V116L62 134V90M104 74V116L62 134", "#e6cda3", 2.4)], ["trekant", P("M8 120L58 44L110 120Z", "none", 6, "#b8843f") + [[8, 120], [58, 44], [110, 120]].map(([x, y]) => C(x, y, 5, "#444b58", 1.4)).join("")]].map(([t, q], i) => G(i * 128 + 6, 0, 1, q + TXI(58, 162, t, { s: 17, v: 700 }))).join(""), { alt: "Fem former som gjør papir sterkt: trekkspill, rør, vinkel, eske og trekant", maks: 640 });
const arbeider = () => F.svg(640, 330, ["1 Gata", "2 Én farge", "3 Selvportrett", "4 Oppskriften", "5 Eget merke", "6 Motbildet", "7 Skiltet", "8 Tallene", "9 Reklamen", "10 Trådfigur", "11 Knytebatikk", "12 Papirbru", "13 Båndet", "14 Flisen", "15 Reparere", "16 Glasslykt", "17 Holderen", "18 Veggmodell", "19 Filmen", "20 Døra", "21 Utstilling", "22 Slutten"].map((t, i) => { const x = i % 3 * 214 + 4, y = Math.floor(i / 3) * 40 + 4; return R(x, y, 28, 28, "none", 4, 2.2, "var(--ink)") + TXI(x + 38, y + 20, t, { a: "start", s: 18 }); }).join(""), { alt: "De 22 arbeidene i boka med en rute til å krysse av foran hvert", maks: 640 });
return [{ navn: "Å slå opp i", laer: ["finne et verktøy, et sting eller en skjøt når du trenger det", "bruke presise ord når du snakker om bilder", "regne med målestokk, og finne kunstverk på en tidslinje"],
  inn: ["Dette er sidene du blar til midt i arbeidet, med lim på fingrene. Du skal ikke lære dem utenat."],
  del: [
  { navn: "Se, blande, tegne", km: "KM13539 KM13540", antall: 0, inn: [
    { f: F.fargesirkel({ deler: 12, navn: true, maks: 380 }), t: "Farger som står rett overfor hverandre, er komplementærfarger." },
    "### Blande",
    "Begynn alltid med den lyseste fargen, og ta i litt av den mørke. Da bruker du mindre maling. Bland nok med én gang, for det er vanskelig å treffe den samme fargen to ganger. Ble den feil? Ikke hell på mer og mer. Ta en liten klatt til side, og prøv på den.",
    "En farge har tre egenskaper. **Kulørtonen** er navnet: rød, gul, blå. **Lysheten** sier hvor nær den er hvit eller svart. **Metningen** sier hvor klar eller grå den er. Når noen sier at en farge er «feil», er det ofte lysheten de mener. Knip øynene halvt igjen, så ser du den bedre.",
    { tab: [["Du vil ha", "Bland"], ["oransje", "gul og litt rød"], ["grønn", "gul og litt blå"], ["fiolett", "rød og blå"], ["brun", "oransje og litt blå"], ["en dempet farge", "fargen og litt av komplementærfargen"], ["en nattfarge", "mørkeblå og litt brun, ikke bare svart"]] },
    rad({ f: F.fargetrapp("blå", { slag: "hvit", n: 6 }), t: "Mer og mer hvitt" }, { f: F.fargetrapp("blå", { slag: "svart", n: 6 }), t: "Mer og mer svart" }),
    "### Skygge",
    { f: F.skravering("kryss", .5, { trapp: 6 }), t: "Seks toner med krysskravering. Lag din egen trapp, og bruk den som fasit når du skygger." },
    "Finn ut hvor lyset kommer fra før du skygger, og tegn en liten pil i hjørnet av arket. Den siden som vender bort fra lyset, blir mørkest. Slagskyggen faller på bordet, og er mørkest helt inntil tingen. Mangler slagskyggen, ser det ut som tingen svever.",
    "### Rom på papiret",
    { f: F.perspektiv("gate", { linjer: true }), t: "Linjer som går rett innover, møtes i forsvinningspunktet." },
    { tab: [["Vil du at noe skal være langt borte?", "Slik"], ["størrelse", "tegn det mindre"], ["plass", "sett det nærmere horisontlinja"], ["overlapping", "la noe nærmere dekke litt av det"], ["farge", "gjør det lysere og blåere"], ["detaljer", "ta bort de fleste"]] },
    "Tegner du et rom eller en gate, begynner du alltid med horisontlinja. Skal vi se ned på motivet, setter du den høyt på arket. Skal vi se opp, setter du den lavt. Så velger du forsvinningspunktet, og først da tegner du det første hjørnet.",
    "### Ansiktet",
    "Øynene ligger omtrent midt på hodet. Mellom øynene er det omtrent plass til ett øye til. Ørene går omtrent fra brynene til nesetippen. Dette er gjennomsnitt til hjelp. Det du *ser*, går alltid foran.",
    "### Ord når du snakker om bilder",
    { tab: [["Spør om", "Ord du kan bruke"], ["motiv", "figurativt, abstrakt, portrett, landskap, stilleben"], ["linjer", "rette, bølgende, tynne, kraftige, brutte"], ["lys", "motlys, sidelys, høylys, slagskygge, kontrast"], ["farger", "varme, kalde, dempede, klare, komplementære"], ["komposisjon", "forgrunn, bakgrunn, symmetri, blikkfang, tomrom"], ["overflate", "blank, matt, ru, glatt, gjennomsiktig"], ["virkning", "rolig, urolig, tung, lett, nær, fjern"]], t: "Si først hva du ser. Så hvordan det er gjort. Så hva du tror det betyr." }
  ], oppg: [
    O(1, "Hvilke to farger blander du?\na) grønn\nb) oransje\nc) fiolett", "a) gul og blå  b) gul og rød  c) rød og blå"),
    O(2, "Du har malt en grønn eng, og den ble for skarp. Hvilken farge kan du ta litt av for å dempe den?", "Rød, som er komplementærfargen."),
    O(3, "Bytt ut «Bildet er fint» med en setning som bruker minst to ord fra tabellen.", "Eksempel: «Sidelyset gjør ansiktet tungt, og det mørke tomrommet får meg til å se rett på øynene.»", { linjer: 2 })
  ] },
  { navn: "Verktøy, sting og skjøter", km: "KM13534 KM13536", antall: 0, inn: [
    "Er du i tvil: **mål to ganger, kutt én.** Og prøv alltid delene sammen før du limer. Den vanligste feilen i sløydsalen er ikke å sage skjevt, men å sage på feil side av streken. Sett derfor alltid et kryss på den delen som skal bort.",
    "Et skarpt verktøy er tryggere enn et sløvt, for et sløvt må du presse. Da mister du kontrollen når det plutselig gir etter. Si fra når noe ikke skjærer lenger.",
    "### Verktøy",
    rad(vt("ryggsag", "rette, fine kutt i lister"), vt("lovsag", "buer i tynn finer"), vt("vinkel", "sjekker 90 grader"), vt("tvinge", "holder mens limet tørker")),
    rad(vt("avbitertang", "klipper tråd. Hold i begge endene"), vt("nebbtang", "bøyer små øyer på tråd"), vt("linokniv", "skjærer *bort* fra hånda"), vt("valse", "ruller ut trykkfarge tynt")),
    rad(vt("sprettekniv", "tar opp sømmer"), vt("stoppenaal", "butt nål til strikk"), vt("grind", "vever bånd"), vt("kjevle", "ruller leire mellom to lister")),
    { tab: [["Verktøy", "Bruk"], ["elektrisk pussemaskin, bordbor, symaskin, loddebolt", "der du har fått opplæring og læreren sier ja"], ["3D-skriver, laserkutter", "sammen med en voksen"], ["elektrisk stikksag, sirkelsag, keramikkovn", "bare voksne"]], t: "Hvem gjør hva?" },
    "### Sting",
    "Klipp tråden så lang som armen din. Er den lengre, lager den knuter. Begynn på vranga, og fest tråden med tre små sting på samme sted til slutt. Like lange sting er sterkere enn små sting, fordi alle trådene drar like mye.",
    rad(steg("forsting", 4, "**Forsting:** å tråkle og pynte"), steg("attersting", 5, "**Attersting:** sterk søm"), steg("kastesting", 4, "**Kastesting:** kanter som rakner")),
    rad(steg("stilkesting", 4, "**Stilkesting:** linjer og bokstaver"), steg("knappehullsting", 4, "**Knappehullsting:** en kant som tåler mye"), steg("stoppe", 4, "**Stoppe:** hull i strikk")),
    "### Knuter",
    rad(steg("knute", 2, "**Knute på tråden:** begynner en søm"), steg("halvstikk", 2, "**Halvstikk:** fester snor til en stang"), steg("knytebatikk", 2, "**Surring:** stenger fargen ute")),
    "### Treskjøter",
    rad({ f: F.treskjot("butt", { b: 190, vis: "sammen" }), t: "**Butt i butt:** enklest, svakest" }, { f: F.treskjot("plugg", { b: 190, vis: "fra" }), t: "**Plugg:** sterk og usynlig" }, { f: F.treskjot("blad", { b: 190, vis: "sammen" }), t: "**Halvt i halvt:** halve tykkelsen bort i hver del" }),
    "Jo større flate limet får, desto sterkere blir skjøten. Stryk tynt på begge sider, press med tvinge, og tørk bort det som kommer ut, med en fuktig klut. Lim som har tørket på treet, stenger for olje og maling, så det blir en lys flekk.",
    "En skrue kan tas ut igjen. Lim må brytes opp. Tenk på hva som skal skje den dagen noe ryker. Bor alltid et lite hull før du skrur nær enden av en list. Skruen virker som en kile, og uten hullet kan treet sprekke.",
    "### Former som gjør papir sterkt",
    "Risp langs streken med en linjal og et falsebein eller en tom penn før du bretter. Da blir bretten rett. Papir har fiber som mest ligger én vei, og det er lettest å brette langs dem. Prøv begge veier på en bit først.",
    { f: former(), t: "Høyde og bretter gjør papiret stivt. Trekanter holder fasongen." },
    { regel: "- **Kutt:** Trykk en ren klut mot såret, og si fra.\n- **Brent deg:** Hold det under lunkent, rennende vann i 20 minutter.\n- **Noe i øyet:** Ikke gni. Skyll med lunkent vann.\n- **Svelget et knappcellebatteri?** Ring 113 med en gang.", navn: "Hvis noe skjer" }
  ], oppg: [
    O(1, "Hvilket sting passer?\na) navnet ditt på en pose\nb) sømmen i en bærepose\nc) et hull i en sokk", "a) stilkesting  b) attersting  c) stoppe"),
    O(2, "Hvorfor må du holde i begge endene når du klipper ståltråd?", "Den løse enden kan sprette av gårde og treffe et øye."),
    O(3, "To lister på 18 mm skal møtes halvt i halvt. Hvor mye sager du bort i hver?", "18 : 2 = 9 mm")
  ] },
  { navn: "Materialer, mål og kunstverk", km: "KM13535 KM13541 KM13542 KM13545", antall: 0, inn: [
    "### Materialer",
    "Spør om tre ting før du velger: Hva skal tingen tåle? Hva har vi fra før? Hva skjer med den når ingen vil ha den lenger? Det letteste materialet å gjenbruke er det som ikke er limt sammen med noe annet.",
    rad(st("furu", "**Furu:** lett å sage, sterk langs fibrene"), st("bjork", "**Bjørk:** hard og jevn"), st("finer", "**Finer:** lag på kryss, sprekker sjelden"), st("bolgepapp", "**Bølgepapp:** stiv og lett, tåler ikke vann")),
    rad(st("raaull", "**Ull:** varmer også når den er fuktig"), st("bomull", "**Bomull:** tar godt imot farge"), st("polyester", "**Polyester:** tar dårlig imot plantefarge"), st("denim", "**Denim:** tettvevd bomull, bra til lapper")),
    rad(st("kobber", "**Kobber:** rødbrunt og mykt, kan loddes"), st("aluminium", "**Aluminium:** lett, kan smeltes om"), st("leirevaat", "**Leire:** krymper når den tørker og brennes"), st("glass", "**Glass:** tett og gjennomsiktig, knuses")),
    "### Vaskemerker",
    rad(vm("vask30"), vm("vask60"), vm("skansom30"), vm("handvask")),
    rad(vm("ikkeblek"), vm("trommellav"), vm("ikketrommel"), vm("ligg")),
    rad(vm("strykkald"), vm("strykvarm"), vm("ikkestryk"), vm("ikkerens")),
    "Prikker betyr varme: én er lav, to er middels, tre er høy. Et kryss over merket betyr nei.",
    "### Skrift",
    "Skal noe leses på avstand, må det være tykt, stort og enkelt. En tommelfingerregel for skilt: Bokstaver på 1 cm kan leses på omtrent 2–3 meter. Bruk høyst to ulike skrifter på samme plakat, og la det være luft rundt teksten.",
    rad({ f: F.skrift("grotesk", "Lykt", { maks: 190 }), t: "**Grotesk:** uten føtter. Skilt og skjermer" }, { f: F.skrift("antikva", "Lykt", { maks: 190 }), t: "**Antikva:** med seriffer. Bøker" }, { f: F.skrift("blokk", "Lykt", { maks: 190 }), t: "**Blokk:** tykke, rette føtter. Overskrifter" }, { f: F.skrift("hand", "Lykt", { maks: 190 }), t: "**Håndskrift:** personlig. Korte tekster" }),
    "### Målestokk",
    "Fra virkelighet til tegning: **del**. Fra tegning til virkelighet: **gang**. Gjør alt om til centimeter først, så slipper du å tenke på meter midt i regnestykket. Skriv alltid målestokken på arket. Skriver du ut tegningen i en annen størrelse, stemmer den ikke lenger.",
    { tab: [["Målestokk", "1 cm er", "en person på 170 cm blir"], ["1 : 10", "10 cm", "17 cm"], ["1 : 20", "20 cm", "8,5 cm"], ["1 : 50", "50 cm", "3,4 cm"], ["1 : 100", "1 m", "1,7 cm"]] },
    { tab: [["Ark", "Mål"], ["A3", "42 × 29,7 cm"], ["A4", "29,7 × 21 cm"], ["A5", "21 × 14,8 cm"]], t: "Brett et ark på midten, så får du neste størrelse." },
    "### Film",
    { tab: [["Sekunder", "8 bilder i sekundet", "10", "12"], ["3", "24", "30", "36"], ["5", "40", "50", "60"], ["10", "80", "100", "120"]], t: "Så mange bilder trenger du." },
    "### Kunstverkene",
    "Her er noen av verkene i boka satt på en tidslinje. De kommer fra mange ulike steder. Folk har laget kunst overalt, hele tida. Mange av de eldste mangler navn, fordi ingen skrev ned hvem som lagde dem.",
    { f: F.kunsttid({ ider: ["nauny", "ikon", "nataraja", "benin_plate", "leyster"], maks: 640 }), t: "Fra det gamle Egypt til 1600-tallet" },
    { f: F.kunsttid({ ider: ["dresser", "edenshaw", "boccioni", "popova", "savio_reinokser"], maks: 640 }), t: "Fra slutten av 1800-tallet til 1920-årene" },
    { gjor: "Velg tre verk fra boka som du vil huske. Skriv tittelen, og én ting du la merke til selv.", navn: "Mine tre", f: F.svg(620, 150, [0, 1, 2].map(i => TXI(16, 40 + i * 46, `${i + 1}`, { s: 19, v: 700 }) + `<path d="M36 ${44 + i * 46}H612" stroke="var(--svak)" stroke-width="1.6"/>`).join(""), { alt: "Tre linjer å skrive på", maks: 620 }) },
    "### Mine arbeider",
    { f: arbeider(), t: "Sett kryss når du er ferdig. Du trenger ikke lage alle." },
    "### Bildene i boka",
    "Alle fotografiene av kunst er av ekte verk, og de kan brukes fritt når man skriver hvor de kommer fra. Det gjør vi her.",
    { f: F.kunstkilder(VERK) },
    "Tegneserien, avisa og folkene i Tangevåg er funnet på. Det gjelder ikke lyseblå blyanter."
  ], oppg: [
    O(1, "Hvor mange bilder trenger du til en film på 5 sekunder med 12 bilder i sekundet?", "60 bilder"),
    O(2, "Et tre er 9 m høyt. Hvor høyt blir det i 1 : 100? Og i 1 : 50?", "1 : 100: 9 cm. 1 : 50: 900 : 50 = 18 cm."),
    O(3, "Du deler et A4-ark på midten. Hvilken størrelse har delene, og hvor store er de?", "A5: 21 × 14,8 cm."),
    O(4, "Hvorfor er noen kunstverk bare omtalt med ord i denne boka?", "Kunstnerne lever, eller det er mindre enn 70 år siden de døde. Da må man ha lov for å vise bildene."),
    O(5, "Hvilket arbeid vil du gjøre én gang til, og hva vil du gjøre annerledes?", "Svaret er ditt. Et godt svar nevner én konkret endring.", { linjer: 2 })
  ] }
  ],
  sam: ["Mål to ganger, kutt én.", "Si først hva du ser, så hvordan det er gjort, så hva du tror det betyr.", "Når du er i tvil om noe er trygt: spør først."] }
]; }];
