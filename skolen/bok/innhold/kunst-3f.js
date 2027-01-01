/* Kunst og håndverk 3, kapittel 7: å slå opp i. Rammen, målene og sporene står øverst i kunst-3.js. Bildelista må ha med alle verkene i boka, også dem i oppgavene fra fag/. */
BOKER["kunst-3"].mer = [...(BOKER["kunst-3"].mer || []), () => {
const X = BOKER["kunst-3"].v(), { G, P, R, C, E, S, TX, EM, sl, fl, pil, maal, inni, O, rute, tegnark, felt, vt, sp, T, stegrad, ark, fig, FA } = X;
const vm = id => F.vaskemerke(id, { b: 80 });
const ARBEID = ["Plantepinne", "Bokstøtte", "Kopp til blyanter", "Pose", "Armbånd", "Tovet ball", "Museum i eggekartong", "Flettet brikke", "Bånd til nøkkelen", "Tre ting på pulten", "Tre avstander", "Fire bilder av én ting", "Modell av ei hytte", "Mitt eget merke", "To verk, to verdensdeler", "Orden på pulten", "Min egen vindfløy", "Hånddukke", "Liten utstilling", "Noe helt eget"];
return [
{ navn: "Å slå opp i", laer: ["å finne fram til verktøy, sting og materialer når du trenger dem", "å bruke ord som passer når du snakker om bilder"],
  inn: ["Disse sidene er til å ha liggende på bordet. Du trenger ikke å kunne dem utenat. Det gjør ikke Jorunn heller. Hun har en slik liste på veggen i naustet."],
  del: [
  { navn: "Verktøy og materialer", km: "KM13524 KM13526", antall: 0, inn: [
    "### Verktøy til tre",
    { rad: [{ f: vt("spikkekniv"), t: "Spikkekniv: skjær bort fra deg" }, { f: vt("hammer"), t: "Hammer: slår inn spiker" }, { f: vt("knipetang"), t: "Knipetang: drar ut spiker" }, { f: vt("skrutrekker"), t: "Skrutrekker: til skruer" }] },
    { rad: [{ f: vt("tvinge"), t: "Tvinge: holder mens limet tørker" }, { f: vt("sandpapir"), t: "Sandpapir: gjør glatt" }, { f: vt("tommestokk"), t: "Tommestokk: måler" }, { f: vt("vernebriller"), t: "Vernebriller: når noe kan sprette" }] },
    "### Verktøy til tekstil",
    { rad: [{ f: vt("synaal"), t: "Synål" }, { f: vt("naalepute"), t: "Nålepute" }, { f: vt("stoffsaks"), t: "Stoffsaks: bare til stoff" }, { f: vt("heklenaal"), t: "Heklenål" }] },
    "### Verktøy til leire og bilder",
    { rad: [{ f: vt("modellerpinner"), t: "Modellerpinner" }, { f: vt("slikker"), t: "Slikker: limet mellom leire" }, { f: vt("penselrund"), t: "Rund pensel: linjer" }, { f: vt("penselflat"), t: "Flat pensel: flater" }] },
    "### Hva fester hva?",
    { tab: [["Dette", "festes med", "husk"], ["papir", "limstift", "helt ut i kantene"], ["tre", "trelim og tvinge", "tynt lag, press, vent"], ["tre som skal tas fra hverandre", "skrue", "bor hull først"], ["leire", "riss, slikker, trykk", "før leira er tørr"], ["stoff", "nål og tråd", "to små sting til slutt"], ["papp", "teip eller lim", "brettede papplapper i hjørnene"]] },
    "### Hva kan materialene?",
    { tab: [["Materiale", "Kommer fra", "Kan dette"], ["tre", "planter", "sterkt langs fibrene"], ["never", "planter", "slipper ikke vann gjennom"], ["lin og bomull", "planter", "blir til tråd og stoff"], ["ull", "dyr", "varmer, og kan toves"], ["skinn", "dyr", "seigt og sterkt"], ["horn", "dyr", "hardt, kan skjæres og pusses"], ["leire", "grunnen", "mykt før brenning, hardt etterpå"], ["metall", "grunnen", "kan bøyes, hamres og smeltes"]] },
    "### Vaskemerker\nMerket inni klærne sier hvordan de skal vaskes, så de varer lenge.",
    { rad: [{ f: vm("vask40"), t: "Vask på høyst 40 grader" }, { f: vm("handvask"), t: "Vask for hånd" }, { f: vm("ikketrommel"), t: "Ikke i tørketrommel" }, { f: vm("strykmiddels"), t: "Stryk middels varmt" }] },
    { regel: "- **Si fra** til en voksen med en gang.\n- **Kutt:** Trykk en ren klut mot såret.\n- **Brent deg:** Skyll med lunkent, rennende vann i 20 minutter.\n- **Noe i øyet:** Ikke gni. Skyll med lunkent vann.", navn: "Hvis noe skjer" }
  ], oppg: [
    O(1, "Hvilket verktøy trenger du?\na) Du skal dra ut en skjev spiker.\nb) To treklosser skal holdes sammen mens limet tørker.\nc) Du skal klippe til en pose.", "", "a) knipetang b) tvinge c) stoffsaks"),
    O(2, "Se på vaskemerket i noe du har på deg. Tegn tegnene, og skriv hva de betyr.", tegnark(240, ""), "For eksempel: en balje med 40 betyr at plagget kan vaskes på høyst 40 grader. Et tegn med kryss over betyr at du ikke skal gjøre det."),
    O(3, "Du skal lage et skilt som skal stå ute hele vinteren. Hva lager du det av, og hvordan fester du delene?", "", "For eksempel: Tre, for det er sterkt. Jeg maler det, så det tåler regn. Jeg skrur delene sammen, så de kan byttes hvis noe ryker."),
    O(4, "Hvorfor står det på lista at stoffsaksa *bare* er til stoff?", "", "Papir gjør saksa sløv. En sløv saks tygger stoffet i stedet for å klippe det."),
    O(5, "Lag din egen verktøyliste til et arbeid du har lyst til å lage. Tegn verktøyene, og skriv hva du må få opplæring i først.", tegnark(330, "Dette trenger jeg"), "For eksempel til et fuglebrett: sag, hammer, spiker, lim, tommestokk og vernebriller. Jeg må lære å sage først.")
  ] },
  { navn: "Sting, knuter og farger", km: "KM13524 KM13530", antall: 0, inn: [
    "### Fire sting\nTråden skal være så lang som underarmen din. Begynn på baksiden, så knuten ikke synes.",
    { rad: [{ f: T("forsting", 4), t: "**Forsting:** pynt, og det som skal holde litt" }, { f: T("attersting", 5), t: "**Attersting:** sterke sømmer" }, { f: T("kastesting", 4), t: "**Kastesting:** rundt kanten" }, { f: T("knapp", 4), t: "**Knapp:** fire ganger gjennom hullene" }] },
    "### Knute i enden av tråden",
    stegrad("knute", [[1, "Lag en løkke nær enden."], [2, "Enden bak og opp gjennom løkka."], [3, "Dra til knuten er stram."]]),
    "### Halvstikk: å feste en snor til en annen",
    stegrad("halvstikk", [[1, "Rundt snora, og ut gjennom løkka."], [2, "En gang til, rett ved siden av. Stram."]]),
    "### Farger som blandes\nMed maling er det tre farger du trenger mest: **rød, gul og blå**. Av dem kan du blande nesten alt.",
    { f: F.fargesirkel({ deler: 6, navn: true, maks: 400 }), t: "Fargesirkelen. Fiolett er et annet ord for lilla. Farger rett overfor hverandre er mest ulike." },
    { tab: [["Bland", "og", "så får du"], ["rød", "gul", "oransje"], ["gul", "blå", "grønn"], ["rød", "blå", "lilla"], ["rød", "hvit", "rosa"], ["blå", "hvit", "lyseblå"], ["rød", "grønn", "brun"], ["hvit", "svart", "grå"]] },
    { regel: "Begynn med den **lyse** fargen. Ta bitte litt av den mørke i, og rør. Gjør du det motsatt, må du bruke kjempemye maling for å få den lys nok.", navn: "Lyst først" },
    "### Skygge på tre måter",
    { rad: [{ f: F.skravering("parallell", .5), t: "Skravering: streker ved siden av hverandre" }, { f: F.skravering("kryss", .6), t: "Kryss: skygge som blir mørkere" }, { f: F.skravering("prikker", .5), t: "Prikker: mange der det er mørkt" }] }
  ], oppg: [
    O(1, "Hvilken farge blir det?\na) gul og blå\nb) rød og hvit\nc) rød og gul", "", "a) grønn b) rosa c) oransje"),
    O(2, "Fargelegg sirkelen. Du trenger bare rød, gul og blå. Skriv navnet på fargene i mellom.", ark(1000, 480, [[500, 70, "gul"], [700, 160, ""], [700, 320, "rød"], [500, 410, ""], [300, 320, "blå"], [300, 160, ""]].map(([x, y, t], i) => C(x, y, i % 2 ? 50 : 60, "#fff", 3.4) + (t ? TX(x, y + 11, t, { s: 32 }) : "")).join(""), "Seks tomme sirkler i ring. I tre av dem står det gul, rød og blå"), "Rundt fra toppen: gul, oransje, rød, lilla, blå, grønn."),
    O(3, "Hvilket sting velger du?\na) Et øye av filt på et dyr\nb) Bunnen i en bag\nc) Kanten på et teppe som rakner", "", "a) kastesting rundt kanten, eller forsting b) attersting c) kastesting"),
    O(4, "Leo har masse blå maling og vil ha lyseblå. Han heller hvit maling i den blå, og det blir nesten ingen forskjell. Hva bør han gjøre?", "", "Begynne med litt hvit og ta bitte litt blå i. Da får han lyseblå med én gang og bruker mye mindre maling."),
    O(5, "Skygg kula, så den ser rund ut. Lyset kommer fra venstre. Bruk skravering eller prikker.", ark(1000, 330, R(6, 6, 988, 318, "#fff", 18, 3) + C(500, 160, 110, "#fff", 4) + sl("M120 40l60 50M100 110l74 20M190 24l30 66", "#e0a92e", 6) + sl("M60 272H940", "#8a93a8", 2.6), "En tom kule på en strek, med lys fra venstre"), "Lyst øverst til venstre, der lyset treffer. Mørkere nederst til høyre. Skyggen på bordet faller mot høyre.")
  ] },
  { navn: "Ord og kunst", km: "KM13530 KM13531 KM13532", antall: 0, inn: [
    "### Ord til å snakke om bilder\nBegynn med det du *ser*, og vent litt med hva du synes. Pek i bildet når du forklarer. Da kan de andre se det samme som deg.",
    { tab: [["Ord", "Spør deg selv"], ["motiv", "Hva handler bildet om?"], ["utsnitt", "Hva er med, og hva er kuttet bort?"], ["forgrunn og bakgrunn", "Hva er nærmest? Hva er lengst bak?"], ["overlapping", "Hva dekker hva?"], ["horisont", "Hvor høyt er øynene våre?"], ["linje", "Er strekene rette, myke, tynne eller tykke?"], ["farge", "Er fargene varme eller kalde, sterke eller svake?"], ["struktur", "Hvordan ville det kjennes å ta på?"], ["mønster", "Hva gjentar seg?"]] },
    "Du trenger ikke like et bilde for å snakke om det. Si hva du *ser*, og hva det gjør med deg. To som ser på det samme, kan tenke helt ulikt, og begge kan peke på noe i bildet.",
    "### Kunst gjennom tidene",
    { f: F.kunsttid({ ider: ["lascaux", "babylon_love", "colosseum", "eutyches", "borgund", "baldishol", "innhostning", "leyster", "regnbro", "paris_regn", "katedral_sol", "mada", "savio_sarvvis"] }), t: "Tretten verk fra boka. Mellom de to første er det mange tusen år." },
    "### Mine arbeider\nSett kryss når du har laget det.",
    { f: ark(1000, 10 * 58 + 16, ARBEID.map((t, i) => { const x = i < 10 ? 10 : 510, y = 8 + (i % 10) * 58; return R(x, y + 4, 42, 42, "#fff", 8, 3) + TX(x + 60, y + 36, t, { s: 30, a: "start" }); }).join(""), "En liste med tjue ruter til å krysse av"), stor: true },
    "### Bildene i boka\nDisse kunstverkene finnes på ordentlig. Mange av dem kan du se på et museum.",
    { f: `<div style="font-size:.84em">` + F.kunstkilder(["amishteppe","babylon_love","baldishol","blekksprutkrukke","borgund","bretagne","colosseum","enhjorning","eutyches","flodhest","ikatkappe","innhostning","iznik","katedral_blaa","katedral_sol","lascaux","leyster","maanekrukke","maanen","mada","mughal_love","navajo","nidaros","paris_regn","pomokurv","regnbro","savio_reinokser","savio_sarvvis","shoowa","tang_hest","tiffany","urnes","waka_huia","warifjaer"]) + "</div>" }
  ], oppg: [
    O(1, "Hvilket ord passer?\na) Det bildet handler om\nb) Streken der himmel og hav møtes\nc) Noe som gjentar seg", "", "a) motiv b) horisont c) mønster"),
    O(2, "Se på tidslinja. Hvilket verk er eldst, og hvilket er yngst?", "", "Eldst er dyrene i Lascaux. Yngst er Sarvvis av John Savio."),
    O(3, "Dekk til et bilde i boka med et ark, så bare et lite hjørne synes. La en venn gjette hvilket bilde det er. Hva røpet det?", "", "For eksempel fargene, strekene eller en bit av et mønster. I Paris-bildet kan det være brosteinen."),
    O(4, "Mira synes bildet av månen er skummelt. Omar synes det er rolig. Kan begge ha rett? Forklar.", "", "Ja. Mira kan peke på det mørke og på greinene. Omar kan peke på det gule lyset og på de to som står stille. Begge viser til noe i bildet."),
    O(5, "Du skal lage en egen bok om kunst med plass til bare fem bilder. Hvilke velger du? Skriv en god grunn til hvert.", "", "For eksempel: Løva fra Babylon, fordi den er bygd av steiner. Mäda, fordi hun er på min alder. Prøv å få med bilder fra ulike steder og tider.", { linjer: 5 })
  ] }
  ],
  sam: ["Slå opp når du lurer. Det gjør alle som lager ting.", "Se først. Lag så. Se igjen."]
}];
}];
