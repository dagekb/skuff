/* Kunst og håndverk 7, kapittel 7: Å slå opp i. VERK må ha med alle kunstverkene i boka, også dem i oppgavene fra fag/ */
BOKER["kunst-7"].mer = [...(BOKER["kunst-7"].mer || []), () => {
  const v = BOKER["kunst-7"].v(), { P, C, E, R, G, tx, TXI, S, BL, ROD, INK, TRE, O, felt, ms } = v, stor = t => t[0].toUpperCase() + t.slice(1);
  const VERK = ["amishteppe", "atkins_alge", "benin_plate", "blaatt_interior", "bolgen", "bondebegravelse", "borgund", "dahl_stalheim", "dresser", "eplekurv", "ester", "ginevra", "hammershoi", "hatshepsut", "hellesen", "hiawatha", "hine", "hoystakker", "ikon", "innhostning", "iriser", "kalven", "kampen", "kornstaur", "leyster", "libelleskaal", "maanen", "mackintosh", "melkepiken", "merian", "mondrian_rute", "musikkinterior", "navajo", "neshorn", "olaf_liljekrans", "paris_regn", "savio_gumppet", "shoowa", "skrik", "tiffany", "torvmyr", "turner", "vinternatt", "wivenhoe", "zodiaque"];
  const vt = (id, t) => ({ f: F.verktoy(id, { b: 110 }), t: `**${stor(F.VERKTOY[id].navn)}** ${t}` }), vm = (id, t) => ({ f: F.vaskemerke(id, { b: 74 }), t }), st = (id, t) => ({ f: F.stoffprove(id, { b: 110 }), t }), rad = (...x) => ({ rad: x }), tek = (id, n, t) => ({ f: F.teknikk(id, Math.min(n, F.TEKNIKK[id].steg.length), { nr: false }), t });
  const former = () => F.svg(640, 176, [["bjelke", P("M14 60L70 44L134 60L78 78ZM14 60V104L78 122V78M78 122L134 104V60", "#d3a870")], ["bølger", P("M10 100L30 50L50 100L70 50L90 100L110 50L130 100L142 86L122 36L102 86L82 36L62 86L42 36L30 50", "#d3a870")], ["rør", P("M40 40V120A34 12 0 0 0 108 120V40", "#d3a870") + E(74, 40, 34, 12, "#8f6439")], ["trekantrør", P("M34 60L84 36L112 66Z", "#8f6439") + P("M34 60V122L112 128V66Z", "#d3a870") + P("M34 60L112 66", "none")]].map(([t, d], i) => G(6 + i * 158, 0, 1, d + TXI(74, 162, t, { s: 19 }))).join(""), { alt: "Fire former av papp: en kasseformet bjelke, bølger, et rundt rør og et trekantet rør", maks: 620 });
  const maalst = () => F.svg(600, 160, [[1, "1:100", 24], [2, "1:50", 48], [4, "1:25", 96]].map(([k, t, b], i) => { const x = [80, 230, 440][i]; return P(`M${x - b / 2} 118V${118 - b * .5}L${x} ${118 - b * .84}L${x + b / 2} ${118 - b * .5}V118Z`, "#c8452c") + R(x - b * .08, 118 - b * .3, b * .16, b * .3, "#f4e7cd", 0, 1.4) + TXI(x, 146, t, { s: 19 }); }).join("") + P("M20 118H580", "none", 2.4, INK), { alt: "Det samme huset i tre størrelser: 1:100, 1:50 og 1:25", maks: 560 });
  const krokliste = () => F.svg(640, 246, ["1 Huset fra hjørnet", "2 Tre ting ved vinduet", "3 Under matpapiret", "4 Montasje", "5 Plakat å stole på", "6 Ett ord i farger", "7 Trekkspill", "8 Portrett i trykk", "9 Snu ett grep", "10 Ramme", "11 Forkle", "12 Krakk av papp", "13 Stoppet hull", "14 Veske", "15 Flis", "16 Prosessbok", "17 Bilde som svarer", "18 Kikkramme"].map((t, i) => { const x = Math.floor(i / 6) * 214 + 4, y = i % 6 * 40 + 5; return R(x, y, 28, 28, "var(--kort)", 4, 2, INK) + TXI(x + 38, y + 21, t, { a: "start", s: 16 }); }).join(""), { alt: "Liste med ruter til å krysse av de atten arbeidene i boka", maks: 640 });
  const tid = (navn, l) => `<div style="flex:1 1 280px;min-width:0"><p style="margin:0 0 6px;font-weight:700">${navn}</p>${F.kunsttid({ ider: l.split(" ") })}</div>`, to = (...x) => ({ f: `<div style="display:flex;flex-wrap:wrap;gap:14px 20px">${x.join("")}</div>` });
return [
{ navn: "Å slå opp i", laer: ["finne igjen regler, mål og teknikker når du trenger dem", "bruke presise ord om bilder og ting", "vite hvem som har laget kunstverkene i boka"],
  inn: ["I Hallen hang det en gang en tavle med mål og regler på veggen, så alle kunne se etter mens de arbeidet. Dette er tavla di. Ingenting her er ment å pugges."],
  del: [
  { navn: "Farge, tegning og rom", km: "KM13539", antall: 0, inn: [
    { f: F.fargesirkel({ deler: 12, navn: true, maks: 380 }), t: "Naboer gir ro. Farger rett overfor hverandre gir sterk kontrast." },
    { tab: [["Vil du ha", "Bland", "Husk"], ["Varm rød, som huset", "Rød og litt gul", "Litt av den mørke fargen om gangen"], ["Dus blå til avstand", "Blå, hvit og en dråpe oransje", "Oransje demper blått"], ["Skygge på en rød vegg", "Rød og litt grønn", "Finere enn å bruke svart"], ["Hud", "Oransje, hvit eller brun, og en dråpe blå", "Mal en prøve og hold den ved hånda"], ["Gress i sol og skygge", "Grønn med gul, grønn med blå", "To grønne er bedre enn én"]], t: "Fem blandinger. Tubene er ulike, så lag dine egne prøver." },
    "**Valør** er hvor lys eller mørk en farge er. **Metning** er hvor sterk den er. Knip øynene halvt sammen for å se valørene. Er to farger like lyse, flyter de sammen på avstand, også når den ene er rød og den andre grønn.",
    "Tørker malingen, blir akryl litt mørkere og vannfarge lysere. Vent derfor med å bestemme deg til prøven er tørr. Skyll penselen helt ren mellom to farger som står overfor hverandre, ellers blir alt brunt.",
    "### Lys og skygge",
    { tab: [["Navn", "Hvor"], ["høylys", "det lyseste punktet, der lyset treffer rett på"], ["halvtone", "overgangen mellom lys side og skygge"], ["egenskygge", "den mørkeste stripen på tingen"], ["refleks", "svakt lys fra bordet, langs kanten i skyggen"], ["slagskygge", "skyggen på bordet, mørkest inne ved tingen"]] },
    "En lampe nær tingen gir lange, skarpe skygger som sprer seg. Sola er så langt unna at skyggene blir parallelle. Lys fra et stort vindu mot nord gir myke skygger som nesten ikke flytter seg.",
    rad({ f: F.skravering("parallell", .5), t: "Samme vei: rolig flate." }, { f: F.skravering("kryss", .6), t: "Kryss: mørkere for hvert lag." }, { f: F.skravering("prikker", .5), t: "Prikker: tettere der det er mørkt." }),
    "### Perspektiv med to punkter",
    "1. Tegn horisontlinja i øyehøyden din.\n2. Sett to punkter langt fra hverandre på linja.\n3. Tegn det nærmeste hjørnet loddrett.\n4. Trekk linjer fra toppen og bunnen til begge punktene.\n5. Sett av hvor veggene slutter, med loddrette streker.\n6. Mennesker på flat mark har øynene på horisontlinja når de er like høye som deg.",
    { regel: "Det som ligger **over** øyehøyden, har linjer som går nedover mot punktet. Det som ligger **under**, har linjer som går oppover.", navn: "Opp eller ned" },
    "### Målestokk",
    { f: maalst(), t: "Jo større tall etter kolon, desto mindre tegning." },
    { tab: [["Målestokk", "1 cm er", "Et rom på 6 m blir"], ["1:10", "10 cm", "60 cm"], ["1:20", "20 cm", "30 cm"], ["1:50", "50 cm", "12 cm"], ["1:100", "1 m", "6 cm"]] }
  ], oppg: [
    O(1, "Hvilken farge kan du bruke til å dempe en blåfarge uten å bruke svart?", "Oransje, som står rett overfor blå i fargesirkelen."),
    O(2, "En vegg på 9 m skal tegnes i 1:50. Hvor lang blir den?", "18 cm. 900 : 50 = 18."),
    O(3, "Hvor på en kule finner du refleksen, og hvor kommer lyset fra?", "Langs kanten på skyggesiden. Det er lys som spretter tilbake fra bordet."),
    O(4, "En modell i 1:25 er 14 cm høy. Hvor høy er tingen i virkeligheten? Hvor høy blir den i 1:100?", "350 cm. 14 · 25 = 350. I 1:100 blir den 3,5 cm."),
    O(5, "Tegn to esker: en over øyehøyden og en under, med de samme to forsvinningspunktene.", "Du ser undersiden av den øverste og oversiden av den nederste. Alle linjer innover går til ett av punktene.", { bred: true, f: felt({ b: 620, h: 240 }) })
  ] },
  { navn: "Verktøy, sting og fester", km: "KM13534", antall: 0, inn: [
    "**Mål to ganger, kutt én gang.** Spenn fast det du arbeider med, og ha fri hånd bak eggen. Elektriske verktøy bruker du der du har fått opplæring og læreren sier ja.",
    rad(vt("vinkel", "viser om et hjørne er rett"), vt("tvinge", "holder og presser"), vt("ryggsag", "sager rette kutt i list"), vt("syl", "lager merke før boring")),
    rad(vt("drill", "borer. Aldri hansker"), vt("skrutrekker", "må passe i sporet"), vt("sandpapir", "80 er grovt, 180 er fint"), vt("stemjern", "alltid vekk fra kroppen")),
    rad(vt("stoffsaks", "bare til stoff"), vt("sprettekniv", "åpner sømmer"), vt("stoppenaal", "butt, til å veve med"), vt("strykejern", "står på høykant")),
    rad(vt("valse", "ruller ut farge tynt"), vt("papirkniv", "mot stållinjal, på underlag"), vt("kjevle", "gir jevn leire mellom to lister"), vt("limpistol", "varm tupp. Si fra før du går")),
    { tab: [["Verktøy", "Ta alltid på eller gjør dette", "Fordi"], ["Drill og sag", "Vernebriller, langt hår samlet, ikke løse bånd", "Boret griper tak i alt som henger"], ["Pussing", "Støvmaske, og avsug hvis dere har det", "Fint støv er skadelig å puste inn"], ["Lodding", "Vernebriller, lufting og en voksen", "Bolten er over 300 grader"], ["Oljeklut", "Vann eller tett metallboks", "Den kan ta fyr av seg selv"]], t: "Fire regler og grunnene til dem." },
    "Arbeid i samme rekkefølge hver gang: mål, merk, kutt, prøv uten lim, fest, puss. Prøver du delene sammen før du limer, oppdager du feilen mens den ennå er lett å rette.",
    "### Sting og knuter",
    "Tråden bør ikke være lengre enn armen din. Fest den med tre små sting oppå hverandre både i starten og slutten. Skal sømmen bære noe, syr du den to ganger. Er den bare til pynt, er det nok at den ligger flatt.",
    rad(tek("forsting", 4, "**Forsting:** pynt og tråkling."), tek("attersting", 5, "**Attersting:** når det skal holde."), tek("kastesting", 4, "**Kastesting:** kanter og lapper.")),
    rad(tek("knapphals", 4, "**Knapp med hals:** plass til tykt stoff."), tek("halvstikk", 2, "**Halvstikk:** en snor rundt en stang."), tek("tungesting", 4, "**Tungesting:** pen, låst kant.")),
    "### Treskjøter",
    rad({ f: F.treskjot("butt", { b: 200, vis: "sammen" }), t: "**Butt:** enkel og svak. Forsterk den." }, { f: F.treskjot("gjaering", { b: 200, vis: "sammen" }), t: "**Gjæring:** to ganger 45 grader." }, { f: F.treskjot("tapp", { b: 200, vis: "fra" }), t: "**Tapp:** sterk, holder nesten uten lim." }),
    "Jo større flate limet får, og jo bedre delene låser hverandre, desto sterkere blir skjøten. Limer du på endeveden, der fibrene er kuttet over, suger treet til seg limet. Stryk på to ganger der. Skruen skal ha to tredeler i den nederste delen. Lim trenger rene flater, tynt lag, press og tid. Leire trenger riss og slikker.",
    { regel: "**Skjer det noe?** Si fra med en gang. Press en ren klut mot kutt. Kjøl en brannskade under lunkent, rennende vann i 20 minutter. Får du noe i øyet, skyller du med lunkent vann og gnir ikke.", navn: "Førstehjelp" }
  ], oppg: [
    O(1, "Hvorfor bruker du aldri hansker når du borer?", "Boret kan gripe tak i hansken og dra hånda med."),
    O(2, "Hvilket sting velger du til en hank som skal bære bøker?", "Attersting, gjerne i en firkant med et kryss."),
    O(3, "Hvor lenge kjøler du en brannskade, og med hva?", "20 minutter under lunkent, rennende vann."),
    O(4, "Du skal sette sammen ei hylle som skal kunne tas fra hverandre når dere flytter. Hvilket feste velger du, og hvilke tre verktøy trenger du?", "Skruer. For eksempel vinkel, drill og skrutrekker."),
    O(5, "Lag en tavle til klasserommet for ett verktøy: tegning, to regler og grunnen til hver av dem.", "Fritt. Se etter: Reglene er korte, og grunnene er riktige.", { bred: true, f: felt({ b: 620, h: 200 }) })
  ] },
  { navn: "Materialer, former og merker", km: "KM13535 KM13536", antall: 0, inn: [
    rad(st("furu", "**Furu:** mykt og lett å sage"), st("bjork", "**Bjørk:** hardt, tåler slitasje"), st("finer", "**Kryssfiner:** lag på kryss, vrir seg lite"), st("bolgepapp", "**Bølgepapp:** sterk langs bølgene")),
    rad(st("denim", "**Denim:** kypertvev, tåler mye"), st("raaull", "**Ull:** varmer, slipper lukt"), st("bomull", "**Bomull:** krymper i første vask"), st("leirebrent", "**Brent leire:** hard, men sprø")),
    { tab: [["Skal det", "Velg", "Unngå"], ["Bære vekt", "Tre, metall, brettet papp", "Enkle ark og tynn list på flatsiden"], ["Tåle vann", "Glasert keramikk, metall, oljet tre", "Papp og selvtørkende leire"], ["Tåle varme", "Keramikk, kork, ull", "Plast og limpistollim"], ["Bøyes ofte", "Skinn, vevd stoff", "Tykk papp og brent leire"]], t: "Spør først hva tingen skal tåle." },
    "To spørsmål til er verdt å stille: Hva har vi fra før? Hva skjer med tingen når ingen trenger den lenger? Er den satt sammen av bare ett materiale, eller kan den skrus fra hverandre, er den mye lettere å reparere og sortere.",
    "Tre arbeider hele tiden. Det sveller når lufta er fuktig og krymper når den er tørr, mest på tvers av fibrene. Derfor trenger ei skuff litt klaring på sidene.",
    "### Former som gjør papp sterk",
    "Et flatt ark bøyer seg av sin egen vekt. Brett det én gang, og det holder. Kanten på høykant virker som en liten bjelke.",
    { f: former(), t: "Bølgene skal gå samme vei som vekten: opp og ned i et bein, på langs i en bjelke." },
    { tab: [["Kraft", "Hva skjer", "Tåler det godt"], ["Trykk", "klemmes sammen", "stein, murstein, korte stolper"], ["Strekk", "dras fra hverandre", "tau, vaier, stål"], ["Bøyning", "trykk øverst, strekk nederst", "tre og høye bjelker"], ["Vridning", "endene dreies hver sin vei", "rør"]] },
    "### Vaskemerker",
    "Balje er vask, trekant er bleking, firkant er tørking, og strykejern er stryking. Kryss over betyr «ikke». Prikker viser varme: én er lav, og tre er høy.",
    rad(vm("vask30", "Høyst 30 grader"), vm("vask60", "Høyst 60 grader"), vm("skansom30", "Skånsomt, 30 grader"), vm("handvask", "Bare for hånd")),
    rad(vm("ikkevask", "Ikke vask"), vm("trommellav", "Trommel, lav varme"), vm("heng", "Heng til tørk"), vm("ligg", "Tørk liggende")),
    rad(vm("strykkald", "Stryk svakt varmt"), vm("strykvarm", "Stryk varmt"), vm("ikkestryk", "Ikke stryk"), vm("ikkeblek", "Ikke blek")),
    "### Tegn på mønster",
    { tab: [["Tegn", "Betyr"], ["pil med to hoder", "trådretning, ligger langs jarekanten"], ["strek med hjørner mot en kant", "legges mot stoffbretten"], ["hakk eller trekant", "passmerke, møter et likt merke"], ["sømrom", "vanligvis 1 til 1,5 cm utenfor sømmen"], ["kontrollrute", "skal måle 5 × 5 cm på utskriften"]] },
    "### Skrift",
    rad({ f: F.skrift("antikva", "Lyset", { maks: 200 }), t: "**Antikva** har små føtter, kalt seriffer. Rolig i lange tekster." }, { f: F.skrift("grotesk", "Lyset", { maks: 200 }), t: "**Grotesk** har ingen føtter. Tydelig på skilt." }, { f: F.skrift("plakat", "Lyset", { maks: 200 }), t: "**Plakatskrift** er tung. Bare til få ord." })
  ], oppg: [
    O(1, "Hvilket vaskemerke betyr at plagget skal ligge når det tørker?", "En firkant med en vannrett strek inni."),
    O(2, "Hvorfor er bølgepapp sterkere den ene veien enn den andre?", "Bølgene virker som små bjelker. De tåler mye langs bølgene, men brettes lett på tvers."),
    O(3, "Hvilken side av ei hylle får strekk når du legger bøker midt på?", "Undersiden. Oversiden får trykk."),
    O(4, "Foreslå materiale til en grytelapp, en hodetelefonholder og ei vase. Gi en grunn til hver.", "For eksempel ull fordi den isolerer, kryssfiner fordi den holder formen, og glasert keramikk fordi den tåler vann.", { linjer: 3 }),
    O(5, "Prøv de fire formene i bildet. Bruk ett likt ark til hver, og finn ut hvor mange bøker de bærer. Lag en tabell med resultatene.", "Fritt. Se etter: Arkene er like store, det legges på én bok om gangen, og du har prøvd minst to ganger.", { linjer: 4 })
  ] },
  { navn: "Ord, tid og bilder", km: "KM13540 KM13541 KM13543", antall: 0, inn: [
    "### Fire spørsmål til et bilde",
    { tab: [["Spørsmål", "Slik kan du begynne"], ["Hva ser jeg?", "Midt på bildet er det …"], ["Hvordan er det laget?", "Fargene er …, og linjene går …"], ["Hva kan det bety?", "Det kan handle om … fordi …"], ["Hvem ville hva?", "Den som lagde det, ville at … skulle …"]], t: "Vent med å tolke til du har sett deg ferdig." },
    { tab: [["Ord", "Spør"], ["komposisjon", "Hvor er det viktigste plassert, og hvor er det tomt?"], ["blikkfang", "Hva så du først? Hvorfor?"], ["ledelinje", "Hvilke linjer fører blikket videre?"], ["utsnitt", "Hva er kuttet bort?"], ["kontrast", "Hvor er forskjellen størst?"], ["rytme", "Hva gjentar seg?"], ["symbol", "Står noe for noe annet?"], ["avsender", "Hvem har laget det, og hvem har betalt?"], ["målgruppe", "Hvem er det laget for?"]], t: "Velg to eller tre ord om gangen." },
    "Et bilde har alltid flere svar, men ikke alle svar er like gode. Et godt svar peker på noe alle kan se. Du kan si «jeg synes det er skummelt, fordi alt lyset kommer nedenfra». Da kan de andre se etter, og kanskje være uenige med deg på en nyttig måte.",
    "Det er helt greit å ikke like et bilde. Spør likevel hva det prøver på, og om det klarer det.",
    "### Mine atten arbeider",
    { f: krokliste(), t: "Sett kryss når du er ferdig." },
    "### Kunst i tid",
    "Årstallene viser når verkene ble laget. Se etter årstall som ligger tett: Lewis hogde i marmor i Roma omtrent ti år før Dresser tegnet tekanna si i England. Mye mangler. Ting av tre, skinn og ull råtner, og mange navn ble aldri skrevet ned.",
    to(tid("Til 1630", "hatshepsut borgund ikon ginevra ester"), tid("1630 til 1850", "leyster merian iriser wivenhoe turner")),
    to(tid("1850 til 1890", "navajo kalven hiawatha paris_regn dresser bondebegravelse"), tid("1890 til 1925", "hoystakker mackintosh libelleskaal vinternatt mondrian_rute")),
    "### Bildene i boka",
    "Kunstverkene er ekte, og du kan besøke mange av dem. De er så gamle at opphavsretten er gått ut. Noen fotografier av verkene er nyere, og da har museet eller fotografen gitt lov til å bruke dem når navnet står der. Byen Ternevåg, Gyda Holme og alt som hører til gåten, er funnet på. Når du selv bruker bilder andre har laget, gjør du som her: Skriv hvem som har laget verket, hvor du fant bildet, og hvilken lisens det har. Står det ikke noe om lov, må du spørre.",
    ...[[0, 30], [30, 36], [36, 99]].map(i => ({ f: `<div style="font-size:.94em">` + F.kunstkilder([...VERK].sort((a, b) => F.KUNST[a].t.localeCompare(F.KUNST[b].t, "nb")).slice(...i)) + "</div>" }))
  ], oppg: [
    O(1, "Hvilket ord passer?\na) hvem bildet er laget for\nb) det du ser først\nc) noe som gjentar seg", "a) målgruppe  b) blikkfang  c) rytme"),
    O(2, "Hvilket av verkene på tidslinjene er eldst, og hvilket er yngst?", "Eldst er statuen av Hatshepsut. Yngst er Ruteformet komposisjon av Mondrian, fra 1921."),
    O(3, "Er dette noe du ser, eller noe du tror?\na) Kvinnen står ved vinduet.\nb) Kvinnen venter på et brev.\nc) Lyset kommer fra venstre.", "a) ser  b) tror  c) ser"),
    O(4, "Finn to verk i boka som er laget med mindre enn ti års mellomrom, i to forskjellige land. Hva er likt, og hva er ulikt?", "For eksempel tekanna til Dresser (ca. 1879) og Paris, regnværsdag (1877). Begge er fra en tid med nye byer og fabrikker.", { linjer: 3 }),
    O(5, "Skriv den siste siden i din egen møtebok: Hvilken idé slapp du i år, og hva kom i stedet?", "Fritt.", { linjer: 5, bred: true })
  ] }
  ], sam: ["Mål to ganger, kutt én gang.", "Oransje demper blått, grønt demper rødt.", "Bølgene i papp skal gå samme vei som vekten.", "Se først, tolk etterpå, og si «fordi».", "Den som har laget noe, skal ha navnet sitt på det."] }
];
}];
