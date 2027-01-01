/* Kunst og håndverk 5, kapittel 7: å slå opp i. VERK må ha med alle kunstverkene i boka, også dem i oppgavene fra fag/ */
BOKER["kunst-5"].mer = [...(BOKER["kunst-5"].mer || []), () => { const v = BOKER["kunst-5"].v(), { S, P, C, E, R, G, tx, O, felt, TXI, ms } = v;
const VERK = ["alhambra", "baldishol", "bjorn", "cameron", "danseklassen", "eiffel", "fire_aarstider", "hatshepsut", "helligtrekonger", "hestemarked", "hine", "ikatkappe", "improvisasjon", "inkatunika", "japansk_lykt", "jernbanen", "kampen", "katedral_blaa", "katedral_sol", "labille_guiard", "leyster", "livets_dans", "mada", "manuel", "marc_hund", "melkepiken", "moche", "muybridge", "neshorn", "olaf_liljekrans", "pikene_broen", "regnbro", "rembrandt", "rosekiste", "skrik", "solje", "soria_moria", "thonet", "trett", "waka_huia"];
const vt = (id, t) => ({ f: F.verktoy(id, { b: 110 }), t: `**${F.VERKTOY[id].navn[0].toUpperCase() + F.VERKTOY[id].navn.slice(1)}** ${t}` }), vm = id => ({ f: F.vaskemerke(id, { b: 74 }), t: F.VASKEMERKE[id] }), st = (id, t) => ({ f: F.stoffprove(id, { b: 110 }), t }), rad = (...x) => ({ rad: x });
const steg = (id, n, t) => ({ f: F.teknikk(id, n, { nr: false }), t });
// Fire måter å brette papp og papir på
const fals = () => F.svg(640, 150, [["trekkspill", P("M20 110L38 60L56 110L74 60L92 110L110 60L128 110", "none", 4, "", "var(--ink)")], ["eske", P("M50 44H98V68H122V104H98V128H50V104H26V68H50Z", "#e6cda3", 2.4) + P("M50 68H98V104H50Z", "none", 1.8, `stroke-dasharray="5 4"`)], ["rør", E(74, 50, 30, 11, "#f4efe3", 2.4) + P("M44 50V112A30 11 0 0 0 104 112V50", "#e6cda3", 2.4) + E(74, 50, 30, 11, "#8f6439", 2.4)], ["limflik", P("M24 60H112V116H24Z", "#e6cda3", 2.4) + P("M24 60L36 40H100L112 60Z", "#f4efe3", 2.4) + P("M24 60H112", "none", 1.8, `stroke-dasharray="5 4"`)]].map(([t, q], i) => G(i * 160 + 6, 0, 1, q + TXI(74, 146, t, { s: 16 }))).join(""), { alt: "Fire bretteformer: trekkspill, eske, rør og limflik.", maks: 620 });
const gjoer = () => F.svg(640, 240, ["1 Knaggbrett", "2 Rekvisittpose", "3 Bordskåner", "4 Eske med lokk", "5 Materialbok", "6 Lapp", "7 Bordkulisse", "8 Skrin", "9 Maske", "10 Fire kvelder", "11 Redd skog", "12 Tre bilder", "13 Eget bånd", "14 Smørkniv", "15 Bildet på nytt", "16 Isblomst", "17 To vegger"].map((t, i) => { const x = i % 3 * 214 + 4, y = Math.floor(i / 3) * 39 + 4; return R(x, y, 28, 28, "var(--kort)", 4, 2.2, "var(--ink)") + TXI(x + 38, y + 20, t, { a: "start", s: 17 }); }).join(""), { alt: "Sytten arbeider med en rute til å krysse av foran hvert.", maks: 640 });
return [{ navn: "Å slå opp i", laer: ["finne riktig verktøy, sting eller skjøt når du trenger det", "bruke presise ord når du snakker om bilder", "plassere kunstverk på en tidslinje"],
  inn: ["Lagerboka i Eikvang har alt på ett sted. Dette er din lagerbok. Du skal ikke pugge den, bare vite hvor det står."],
  del: [
  { navn: "Farge og tegning", km: "KM13540 KM13538", antall: 0, inn: [
    "Alle fargene du trenger, kan blandes av noen få tuber. Hvilken blå og hvilken rød du har, betyr mye. Lag derfor alltid en prøvelapp med *dine* farger, og skriv på hva du blandet. Om et halvt år er den lappen mer verdt enn denne siden.",
    "### Fargesirkelen",
    { f: F.fargesirkel({ deler: 12, navn: true, maks: 400 }), t: "Farger som står rett overfor hverandre, er komplementærfarger." },
    { tab: [["Bland", "Du får", "Tips"], ["gul + rød", "oransje", "mest gul, litt rød"], ["gul + blå", "grønn", "mest gul, litt blå"], ["rød + blå", "fiolett", "blir klarest med en rød som ikke er oransje"], ["komplementærfarger", "grå eller brun", "bruk litt til skygger i stedet for svart"], ["farge + hvit", "lysere farge", "begynn med hvit, og ha i litt farge"], ["farge + svart", "mørkere farge", "bitte lite svart"]] },
    { f: F.fargetrapp("blå", { slag: "lyshet", n: 7 }), t: "Valør: den samme fargen fra mørk til lys." },
    { f: F.fargetrapp("blå", { slag: "metning", n: 7 }), t: "Metning: fra grå til sterk farge." },
    "**Kulørtone** er navnet på fargen: rød, grønn, blå. **Valør** er hvor lys eller mørk den er. **Metning** er hvor sterk den er. Vil du at noe skal synes, må det skille seg fra bakgrunnen på minst én av de tre. En sjekk: Knip øynene halvt sammen. Forsvinner motivet, er valørene for like.",
    "### Skygge med blyant",
    "Finn lampa først. Så er resten nesten gitt: høylys der lyset treffer, kjerneskygge på baksiden, og slagskygge på bordet, bort fra lampa.",
    rad({ f: F.skravering("parallell", .5), t: "**Skravering.** Streker samme vei." }, { f: F.skravering("kryss", .6), t: "**Krysskravering.** Flere lag på kryss gir mørkere skygge." }, { f: F.skravering("prikker", .5), t: "**Prikker.** Tettere der det er mørkt." }),
    { tab: [["Blyant", "Passer til"], ["2H", "tynne hjelpestreker og arbeidstegninger"], ["HB", "å skrive og skissere med"], ["2B–4B", "skygger og myke overganger"]], t: "H er hard og lys, B er myk og mørk." },
    "### Dybde og rom",
    { tab: [["Virkemiddel", "Slik gjør du"], ["overlapping", "La noe dekke noe annet"], ["størrelse", "Tegn det som er langt unna, mindre"], ["plassering", "Sett det fjerne høyere på arket, mot horisonten"], ["farge", "Gjør det fjerne lysere og blåere"], ["linjer", "La linjer innover i bildet møtes i ett punkt"]] },
    { f: F.perspektiv("gate", { linjer: true }), t: "Horisontlinja er i øyehøyden din. Linjene møtes i forsvinningspunktet." },
    "Du trenger ikke alle på en gang. To virkemidler er ofte nok til at øyet tror på rommet.",
    "### Kroppen",
    { tab: [["Hvem", "Høyde i hoder"], ["seks år", "omtrent 6"], ["ti år", "omtrent 6,5"], ["voksen", "omtrent 7,5"]], t: "Dette er gjennomsnitt. Folk er ulike. Øynene er omtrent midt på hodet." },
    "### Målestokk",
    "Tallene leses «én til ti». Regn **fra virkelighet til tegning** ved å dele, og **fra tegning til virkelighet** ved å gange. Skriv alltid målestokken på arket. Ellers vet ingen om det er en krakk eller et tårn.",
    { tab: [["Målestokk", "1 cm på arket er", "En dør på 200 cm blir"], ["1:5", "5 cm", "40 cm"], ["1:10", "10 cm", "20 cm"], ["1:20", "20 cm", "10 cm"], ["1:50", "50 cm", "4 cm"], ["1:100", "100 cm", "2 cm"]] }
  ], oppg: [
    O(1, "Hvilken farge er komplementær til\na) blå\nb) rød\nc) gul", "a) oransje  b) grønn  c) fiolett"),
    O(2, "Et bord er 120 cm langt. Hvor langt er det på en tegning i 1:10?", "12 cm"),
    O(3, "Hvilken blyant velger du til en arbeidstegning, og hvilken til å skygge et egg?", "2H eller HB til arbeidstegningen, 2B–4B til egget."),
    O(4, "På en tegning i 1:20 er en vegg 16 cm lang. Hvor lang er den på ordentlig?", "16 · 20 = 320 cm"),
    O(5, "Tegn en vei som går innover i et landskap. Bruk minst tre virkemidler for dybde, og skriv hvilke.", "Eksempel: Veien blir smalere mot horisonten, trærne blir mindre, og fjellet bakerst er lysest.", { bred: true, f: felt({ h: 220 }) })
  ] },
  { navn: "Verktøy, sting og skjøter", km: "KM13534 KM13533", antall: 0, inn: [
    "Rekkefølgen er nesten alltid den samme, uansett materiale: **mål, merk, sjekk målet en gang til, kutt, tørrprøv, fest, puss**. De fleste feil kommer av at noen hoppet over tørrprøven.",
    "### Tre",
    "Spenn fast det du skal arbeide med. Sag på utsiden av streken, så du har noe å pusse bort. Sagbladet lager et spor på 1–2 mm, og det må tas med i regnestykket når du skal ha flere biter av samme list.",
    rad(vt("fuksvans", "sager rette kutt"), vt("lovsag", "sager buer i tynn finer"), vt("tvinge", "holder mens limet tørker"), vt("vinkel", "viser om noe er 90 grader")),
    rad(vt("drill", "borer hull. En voksen ved siden av"), vt("rasp", "tar bort mye tre fort"), vt("spikkekniv", "skjærer bort fra deg"), vt("sandpapir", "80 er grovt, 180 er fint")),
    "### Tekstil",
    rad(vt("stoffsaks", "bare til stoff"), vt("sprettekniv", "tar opp sømmer"), vt("sykritt", "merker på vranga"), vt("symaskin", "to tråder, én pedal")),
    "### Leire, papir og bilde",
    rad(vt("slikker", "limet mellom leirdeler"), vt("falsebein", "gir skarpe bretter"), vt("knetgummi", "løfter fram lys i en tegning"), vt("valse", "ruller ut trykkfarge")),
    "Legg verktøyet tilbake på samme plass. Da ser alle med én gang om noe mangler, og ingen tråkker på en kniv.",
    "### Sting",
    "Tråden skal være omtrent så lang som armen din. Er den lengre, floker den seg. Begynn på vranga, og avslutt med tre små sting på samme sted.",
    rad(steg("forsting", 4, "**Forsting:** tråkling og pynt"), steg("attersting", 5, "**Attersting:** sterkeste søm for hånd"), steg("kastesting", 4, "**Kastesting:** rundt en kant som rakner")),
    rad(steg("stilkesting", 4, "**Stilkesting:** linjer og skrift"), steg("korssting", 4, "**Korssting:** mønster i ruter"), steg("halvstikk", 2, "**Halvstikk:** fester en snor til en stang")),
    "### Treskjøter",
    { tab: [["Skjøt", "Styrke", "Bruk den til"], ["butt i butt", "svakest", "lette ting, eller sammen med skruer"], ["plugg", "sterk", "hylle og ramme. Pluggene synes ikke"], ["halvt i halvt", "sterk", "rammer og stativ. Halve tykkelsen bort på hver del"], ["gjæring", "ganske svak", "bilderammer. To ganger 45 grader"], ["fingerskjøt", "svært sterk", "esker og skuffer. Mye limflate"]], t: "Jo mer flate limet får, desto sterkere blir skjøten." },
    rad({ f: F.treskjot("blad", { b: 200, vis: "sammen" }), t: "halvt i halvt" }, { f: F.treskjot("plugg", { b: 200, vis: "fra" }), t: "plugg" }, { f: F.treskjot("finger", { b: 200, vis: "sammen" }), t: "fingerskjøt" }),
    "Fibrene i treet må gå på langs av lista. Går de på tvers, ryker selve treet før limet gjør det.",
    "### Former som gjør papir sterkt",
    { f: fals(), t: "Risp langs streken med et falsebein før du bretter." },
    { regel: "- **Si fra** til en voksen med en gang.\n- **Kutt:** Trykk en ren klut mot såret.\n- **Brent deg:** 20 minutter under lunkent, rennende vann.\n- **Noe i øyet:** Ikke gni. Skyll med lunkent vann.", navn: "Hvis noe skjer" }
  ], oppg: [
    O(1, "Hvilket verktøy trenger du?\na) ta opp en feil søm\nb) sjekke at et hjørne er 90 grader\nc) lage en skarp brett i papp", "a) sprettekniv  b) vinkel  c) falsebein"),
    O(2, "Hvorfor holder en fingerskjøt bedre enn butt i butt?", "Limet får mye mer flate å feste seg på, og fingrene låser hverandre."),
    O(3, "To lister er 20 mm tykke og skal møtes halvt i halvt. Hvor dypt sager du i hver av dem, og hvor tykk blir skjøten?", "20 : 2 = 10 mm i hver. Skjøten blir 20 mm tykk."),
    O(4, "Hvilket sting velger du til å\na) sy navnet ditt med tråd\nb) sy sammen en pose som skal bære bøker\nc) hindre at kanten rakner", "a) stilkesting  b) attersting  c) kastesting"),
    O(5, "Lag en sikkerhetslapp til ett verktøy: én tegning, én regel og grunnen til regelen.", "Eksempel for drill: Ingen hansker, fordi boret kan ta tak i stoffet og dra hånda med.", { bred: true, f: felt({ h: 180 }) })
  ] },
  { navn: "Materialer, merker og skrift", km: "KM13535 KM13536", antall: 0, inn: [
    "Still tre spørsmål før du velger: Hva skal tingen tåle? Hva har vi fra før? Hva skjer med den når ingen trenger den lenger? Det siste spørsmålet er det lettest å glemme.",
    "### Materialene",
    rad(st("furu", "**Furu:** mykt, lett å sage, sterkt langs fibrene"), st("bjork", "**Bjørk:** hardt og jevnt, fint å spikke fersk"), st("finer", "**Finer:** lag på kryss, sprekker sjelden"), st("papp", "**Papp:** billig, stivt når den brettes, tåler ikke vann")),
    rad(st("raaull", "**Ull:** varmer også fuktig, og kan toves"), st("bomull", "**Bomull:** mykt og sterkt, tåler varm vask"), st("lin", "**Lin:** svært sterkt, krøller lett"), st("polyester", "**Polyester:** laget av olje, tørker fort")),
    { tab: [["Fester du", "med", "så husk"], ["tre", "trelim og tvinge", "tynt lag, press, vent"], ["tre som skal tas fra hverandre", "skrue", "forbor, så treet ikke sprekker"], ["leire", "riss, slikker, trykk", "begge delene må være like fuktige"], ["stoff", "søm", "fest tråden i begge ender"], ["papp", "limflik", "press til limet har tatt"], ["noe du skal ta av og på", "borrelås, knapp eller snor", "sy den fast, ikke lim"]] },
    "### Vaskemerker",
    rad(vm("vask30"), vm("vask40"), vm("handvask"), vm("ikkevask")),
    rad(vm("trommellav"), vm("ikketrommel"), vm("heng"), vm("ligg")),
    rad(vm("strykkald"), vm("strykvarm"), vm("ikkestryk"), vm("ikkeblek")),
    "De vanligste merkene sitter i en søm på innsiden. Et kryss over merket betyr **ikke**. Én prikk er lav varme, to er middels og tre er høy.",
    "### Skrift",
    "Skriften snakker før ordene gjør det. Prøv å skrive det samme ordet med tre forskjellige skrifter, og se hvordan stemmen forandrer seg.",
    rad({ f: F.skrift("grotesk", "Månen", { maks: 200 }), t: "**Grotesk:** uten føtter. Lett å lese på avstand." }, { f: F.skrift("antikva", "Månen", { maks: 200 }), t: "**Antikva:** med små føtter, *seriffer*. Vanlig i bøker." }, { f: F.skrift("plakat", "Månen", { maks: 200 }), t: "**Plakatskrift:** smal og fet. Til store overskrifter." }),
    { tab: [["En god plakat", "Fordi"], ["har ett stort ord eller bilde", "blikket må lande et sted"], ["har sterk kontrast mellom skrift og bakgrunn", "den skal leses fra andre siden av gata"], ["bruker høyst to skrifttyper", "ellers krangler de"], ["har luft rundt teksten", "tom plass gjør det viktige tydelig"], ["sier hva, når og hvor", "ellers kommer ingen"]] },
    "### Mine arbeider",
    { f: gjoer(), t: "Sett kryss når du er ferdig. De 17 arbeidene i boka." }
  ], oppg: [
    O(1, "Hva betyr merkene?", "a) vask på 40 grader  b) ikke i tørketrommel  c) må ikke strykes", { f: `<div style="display:flex;gap:26px;justify-content:center">${["vask40", "ikketrommel", "ikkestryk"].map((m, i) => `<div style="width:80px;text-align:center"><b>${"abc"[i]}</b>${F.vaskemerke(m, { b: 74, alt: "Et vaskemerke" })}</div>`).join("")}</div>` }),
    O(2, "Hvilket materiale velger du til en grytelapp, ull eller polyester? Hvorfor?", "Ull. Den isolerer godt og tar ikke lett fyr. Polyester kan smelte."),
    O(3, "Hvorfor skal du forbore før du setter en skrue nær enden av ei list?", "Skruen presser fibrene fra hverandre. Uten hull kan lista sprekke langs fibrene."),
    O(4, "Finn tre vaskemerker i klær du har. Tegn dem, og skriv hva de betyr.", "Svarene er forskjellige. Bruk tabellen over til å sjekke.", { f: v.ruter(3, { w: 190, h: 120 }).f || v.ruter(3, { w: 190, h: 120 }) }),
    O(5, "Skissér en plakat for «Kvitebjørn kong Valemon». Pek med piler på hva folk skal se først, så og sist.", "Se etter: Er det bare *én* ting som er størst? Står det hva, når og hvor?", { bred: true, f: felt({ h: 330, b: 320, maks: 320 }) })
  ] },
  { navn: "Ord og kunst", km: "KM13541 KM13542", antall: 0, inn: [
    "Når du snakker om et bilde, trenger du ikke like det. Du trenger bare å se nøye. Bruk ett minutt i stillhet først. Det er lengre enn du tror, og det beste kommer ofte mot slutten. Skriv ned tre ord underveis.",
    "### Å snakke om et bilde",
    "To som ser på samme bilde, kan tolke det helt ulikt, og begge kan ha gode grunner. Forskjellen på en gjetning og en tolkning er ordet *fordi*.",
    { tab: [["Trinn", "Begynn setningen slik"], ["1 Se", "Jeg ser …"], ["2 Tolke", "Jeg tror … fordi …"], ["3 Kjenne", "Det gir meg en følelse av …"], ["4 Vite", "Jeg har lest at …"], ["5 Spørre", "Jeg lurer på …"]] },
    "### Ord å lete med",
    "Velg to av ordene, ikke alle ti. Pek på stedet i bildet mens du snakker, så de andre kan se det samme.",
    { tab: [["Ord", "Spør deg selv"], ["motiv", "Hva viser bildet?"], ["komposisjon", "Hvor er det viktigste plassert? Hvorfor der?"], ["linje", "Er strekene rolige, taggete, tynne, tykke?"], ["farge", "Varm eller kald? Sterk eller dempet?"], ["valør", "Hvor er det lysest og mørkest?"], ["form", "Runde eller kantete? Hele eller kuttet?"], ["struktur", "Hvordan ville det vært å ta på?"], ["rom", "Hva er foran, og hva er bak?"], ["symbol", "Står noe for noe annet?"], ["teknikk", "Hvordan er det laget, og hvilke spor ser du?"]] },
    "### Kunst gjennom tidene",
    "Tidslinja viser bare noen få verk. At et land eller en gruppe mangler, betyr ikke at de ikke laget kunst. Det kan bety at tingene var av tre, skinn eller ull og er borte, at ingen skrev ned navnet på den som laget dem, eller at museene ikke tok vare på dem. Les årstallet først, og se etter hva som ble laget samtidig på helt andre steder i verden.",
    ...[[["De eldste, til 1300-tallet", "hatshepsut moche baldishol alhambra"], ["1400 til 1600", "inkatunika bjorn neshorn fire_aarstider"]], [["1600- og 1700-tallet", "leyster labille_guiard manuel rosekiste"], ["1850 til 1875", "hestemarked waka_huia thonet regnbro cameron jernbanen"]], [["1875 til 1893", "muybridge trett japansk_lykt eiffel kampen skrik"], ["1894 til 1913", "olaf_liljekrans katedral_blaa hine marc_hund mada"]]].map(p => ({ f: `<div style="display:flex;flex-wrap:wrap;gap:14px 20px">` + p.map(([navn, l]) => `<div style="flex:1 1 280px;min-width:0"><p style="margin:0 0 6px;font-weight:700">${navn}</p>` + F.kunsttid({ ider: l.split(" ") }) + "</div>").join("") + "</div>" })),
    "### Bildene i boka",
    "Alle kunstverkene finnes på ordentlig. Alle er så gamle at opphavsretten er gått ut. Noen av fotografiene *av* verkene er nyere. Da har fotografen eller museet sagt ja til at andre kan bruke dem, så lenge navnet står der. Derfor denne lista: hvem som har laget verket, og hvor bildet er hentet. Gjør det samme når du bruker andres bilder.",
    ...[[0, 15], [15, 40]].map(i => ({ f: `<div style="font-size:.73em">` + F.kunstkilder([...VERK].sort((a, b) => F.KUNST[a].t.localeCompare(F.KUNST[b].t, "nb")).slice(...i)) + "</div>" }))
  ], oppg: [
    O(1, "Hvilket ord passer?\na) hvor lys eller mørk en farge er\nb) hvordan delene i bildet er plassert\nc) noe som står for noe annet", "a) valør  b) komposisjon  c) symbol"),
    O(2, "Er setningen noe man *ser* eller noe man *tror*?\na) «Hunden ligger i snøen.»\nb) «Hunden venter på noen.»\nc) «Himmelen er rød.»", "a) ser  b) tror  c) ser"),
    O(3, "Se på tidslinjene. Hvilket verk er eldst? Finn to verk som er laget med under ti års mellomrom.", "Eldst er statuen av Hatshepsut. Eksempel: Skrik (1893) og Katedralen i Rouen (1894)."),
    O(4, "Velg to verk i boka som *ikke* ligner på hverandre. Finn én ting de likevel har felles.", "Eksempel: Regn over broen og Jernbanen viser begge folk på vei et sted, og begge er kuttet i kanten.", { linjer: 3 }),
    O(5, "Lag en miniutstilling med fem verk fra boka. Finn et tema, og skriv én setning om hvorfor hvert verk er med.", "Eksempel på tema: «På vei». Se etter: Passer alle fem, eller er ett med bare fordi du liker det?", { linjer: 1, bred: true })
  ] }
  ],
  sam: ["Farger rett overfor hverandre er komplementære.", "Mer limflate gir sterkere skjøt.", "Kryss over et vaskemerke betyr «ikke».", "Jeg ser, jeg tror fordi, jeg føler, jeg vet, jeg lurer på.", "Den som har laget et bilde, skal få navnet sitt nevnt."] }
]; }];
