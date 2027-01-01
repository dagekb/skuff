/* Kunst og håndverk 5, kapittel 4 (4A–4B; resten står i kunst-5d.js). Gåten og målene står øverst i kunst-5.js */
BOKER["kunst-5"].mer = [...(BOKER["kunst-5"].mer || []), () => { const v = BOKER["kunst-5"].v(), { S, P, C, E, R, G, tx, scene, flate, ansikt, halv, O, verk, kunst, ark, felt, TXI, ms } = v;
// Hvor lyset står, og hvilken vei skyggen faller
const lampe = (h, t) => { const lx = 60, ly = 200 - h; const sx = 200, r = 34, sl = Math.min(170, 34 + 60 * 68 / Math.max(30, h - 20)); return G(0, 0, 1, E(sx + r * .3 + sl / 2, 200, sl / 2 + 8, 9, "#8f8794", 0) + C(sx, 200 - r, r, "#e9d9b8") + `<path d="M${sx + 8} ${200 - 2 * r + 2}A${r} ${r} 0 0 1 ${sx + 2} 199A${r * 1.3} ${r * 1.3} 0 0 0 ${sx + 8} ${200 - 2 * r + 2}Z" fill="#a08a63"/>` + C(lx, ly, 15, "#ffd95e") + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return P(`M${rd(lx + 20 * Math.cos(a))} ${rd(ly + 20 * Math.sin(a))}L${rd(lx + 28 * Math.cos(a))} ${rd(ly + 28 * Math.sin(a))}`, "none", 2.4, "", "#c98a12"); }).join("") + P("M10 200H390", "none", 2, "", "var(--ink)") + TXI(200, 232, t, { s: 17 })); };
const lysretning = () => F.svg(800, 246, lampe(160, "Lampa høyt: kort skygge") + G(400, 0, 1, lampe(60, "Lampa lavt: lang skygge")), { alt: "En kule lyses opp fra venstre. Når lampa står høyt, er skyggen på bordet kort. Når den står lavt, er skyggen lang.", maks: 700 });
const maane2 = () => F.svg(620, 270, G(160, 120, 1, v.maane(0, 0, 4.4, {})) + G(460, 120, 1, v.maane(0, 0, 4.4, { side: 1 })) + C(318, 120, 17, "#ffd95e") + P("M342 120H352M318 92V84M318 148V156M298 106L291 101M338 106L345 101M298 134L291 139M338 134L345 139", "none", 2.4, "", "#c98a12") + TXI(160, 256, "taklampa på") + TXI(460, 256, "lommelykt fra siden"), { alt: "Den samme månen to ganger. Til venstre er den flat og gul. Til høyre kommer lyset fra siden, og to groper til øyne og en rund snute kommer fram.", maks: 620 });
// Siktemåling: strek arm, blyant og hode
const sikte = () => F.svg(560, 250, G(330, 16, 1, Array.from({ length: 7 }, (_, i) => P(`M-10 ${i * 32}H120`, "none", 1.4, i ? `stroke-dasharray="5 5"` : "", "var(--svak)")).join("") + C(50, 16, 15, "#e9b48a") + P("M35 34H65L74 100H64L62 200H52V120H48V200H38L36 100H26Z", "#5d8fc4") + TXI(150, 20, "1", { s: 16 }) + TXI(150, 52, "2", { s: 16 }) + TXI(150, 116, "4", { s: 16 }) + TXI(150, 180, "6", { s: 16 })) + P("M20 190Q90 150 200 118", "none", 15, "", "#e9b48a") + P("M20 200Q90 160 200 128", "none", 2) + P("M20 180Q90 140 196 108", "none", 2) + G(206, 104, 1, R(-5, -58, 10, 76, "#e0a51f", 1) + P("M-5 -58L0 -72L5 -58Z", "#f4e2c0", 1.6) + E(2, 16, 13, 10, "#e9b48a", 2)) + P("M206 32L372 16M206 74L372 48", "none", 1.6, `stroke-dasharray="6 5"`, "#c0341d") + TXI(110, 232, "strak arm, ett øye lukket", { s: 17 }), { alt: "En strak arm holder en blyant loddrett. Toppen av blyanten sikter på issen og tommelen på haka til en figur lenger borte. Høyden på hodet er tatt mål av og går seks ganger i hele figuren.", maks: 560 });
v.lysretning = lysretning;
v.kap4 = [
  { navn: "Månen fra siden", ferd: ["kh5-skygge"], km: "KM13539", antall: [1, 1, 1, 0, 1], inn: [
    "Mandag 5. april går strømmen på lageret. Det blir helt svart. Samuel famler fram lommelykta og tenner den. Den treffer månen fra siden.",
    "Ingen sier noe på en stund.",
    { f: maane2(), t: "Samme måne, to ganger. Ingenting er flyttet unntatt lyset." },
    "«Den ser på oss», sier Milla.",
    "Under malingen er det to groper og en rund topp mellom dem. Med lyset rett på er de usynlige. Med **sidelys**, altså lys fra siden, kaster hver kant sin egen lille skygge. De to glatte flekkene øverst sitter akkurat der det skulle vært to ører.",
    "«*Bj.*», sier Aron langsomt. «Laget av Bj. Det er ikke bjørk. Det er *bjørnen*.»",
    { gjor: "Slå opp lagerboka i kapittel 1 og 2 igjen. Hvilke ting er laget av bjørnen? Finn sporene på hver av dem: knaggene, kappa, stativet og månen. Hva var hver ting *før*?\n\nSkriv lista di her før du leser videre.", navn: "Etterforsk" },
    { linjer: 4 },
    "### Hvorfor lyset avslører form",
    "Du ser ikke form direkte. Du ser **lyst og mørkt**, og hjernen gjør det om til form. Er alt like lyst, blir tingen flat. Derfor tar fotografer og tegnere vare på skyggene.",
    { f: F.bilde("lysogskygge", { navn: true }), t: "Kula har ett sted som er lysest, og ett som er mørkest. Det mørkeste er ikke helt i kanten." },
    { tab: [["Ord", "Hvor", "Hvordan"], ["**Høylys**", "Der lyset treffer rett på", "La papiret være hvitt"], ["**Mellomtone**", "Der lyset treffer på skrå", "Lette strøk"], ["**Kjerneskygge**", "På den siden som vender bort", "Mørkest på selve tingen"], ["**Refleks**", "Helt ute i skyggekanten", "Litt lysere, for bordet kaster lys tilbake"], ["**Slagskygge**", "På bordet, bort fra lyset", "Mørkest nær tingen, lysere lenger ut"]] },
    "### Finn lampa først",
    { f: lysretning(), t: "Skyggen faller alltid bort fra lyset. Lavt lys gir lang skygge." },
    { regel: "Tegn en liten sol eller lampe i hjørnet av arket *før* du skygger. Alle tingene på bildet har skygge på den siden som vender bort fra den. Visk ut sola til slutt.", navn: "Ett lys, én retning" },
    "### Kant eller kurve?",
    { rad: [["terning", "**Terningen** skifter brått i kantene. Tre flater, tre toner."], ["sylinder", "**Sylinderen** går mykt fra lyst til mørkt."], ["kjegle", "**Kjeglen** har en stripe lys som blir smalere mot toppen."]].map(([k, t]) => ({ f: F.kroppsform(k, { lys: "venstre", stil: "blyant" }), t })) },
    "Har tingen en skarp kant, skal skyggen ha en skarp kant. Er tingen rund, skal overgangen være så myk at du ikke ser hvor den begynner.",
    "### Bygg mørke i lag",
    "Ikke trykk hardt med en gang. Legg ett lett lag over hele skyggen. Legg så et lag til der det skal være mørkere, og snu retningen på strekene litt. Når strekene krysser hverandre, heter det **krysskravering**.",
    { f: F.skravering("kryss", 1, { trapp: 6 }), t: "Seks trinn fra lyst til mørkt." },
    { f: v.ruter(6, { w: 94, h: 90 }), t: "Lag din egen trapp. Rute 1 er helt lys, rute 6 så mørk du kommer. Ingen hopp." },
    kunst("bjorn", "Så liten som et postkort", "Leonardo da Vinci tegnet denne bjørnen rundt 1482–85. Han brukte **sølvstift**, en tynn metallspiss som ikke kan viskes ut. Så du ser alt han ombestemte seg om.\n\nKroppen er skygget med tynne streker som ligger på skrå, *samme vei*. Der det skal være mørkt, ligger de tettere.\n\nNede til venstre har han øvd på labben én gang til, større. Hvorfor tror du han gjorde det?", { bred: true, maks: 440 }),
    kunst("rembrandt", "Der lyset stopper", "Rembrandt var 53 år da han malte dette selvportrettet i 1659. Lyset kommer ovenfra, på skrå. Det treffer panna, nesa og det ene kinnet.\n\nResten får være mørkt. Hendene kan du bare så vidt se. Slik bestemmer han hvor du skal se først.\n\nHold en finger over den lyse nesa. Hvor mye av ansiktet er egentlig tegnet i skyggen?"),
    { gjor: "Et egg er det beste du kan øve på. Det er helt hvitt, så alt du ser, er lys og skygge.\n\n**Du trenger:** ett egg (kokt, hvis du er forsiktig med pulten), et hvitt ark, ei lampe, en 2B-blyant og 20 minutter.\n\n1. Sett lampa på den ene siden og slå av taklyset.\n2. **Minutt 1–3:** Tegn omrisset tynt. Husk skyggen på bordet. Den er også en form med omriss.\n3. **Minutt 4–6:** Knip øynene halvt igjen. Finn det mørkeste stedet, og skraver det lett.\n4. **Minutt 7–15:** Bygg lag. Gå fra det mørke mot det lyse, og stopp før høylyset.\n5. **Minutt 16–18:** Gjør slagskyggen mørkest helt inntil egget.\n6. **Minutt 19–20:** Se på tegningen på to meters avstand. Virker egget rundt?", navn: "Tegnekurs 4: Et egg i lampelys" },
    { f: felt({ h: 330 }), t: "Egget ditt. Skriv datoen i hjørnet. Vi kommer tilbake til den i kapittel 6." },
    "**Når det går galt:** Ser egget flatt ut, er skyggen for lik over det hele. Gjør det mørkeste enda mørkere. Ser det skittent ut, er høylyset borte. Løft det fram med et viskelær som er skåret spisst."
  ], oppg: [
    O(1, "Lampa står til venstre. På hvilken side av koppen er skyggen på bordet?", "På høyre side. Skyggen faller bort fra lyset."),
    O(1, "Hva heter det?\na) det lyseste stedet på kula\nb) skyggen på bordet", "a) høylys  b) slagskygge"),
    O(2, "Når på dagen er skyggen din kortest: om morgenen, midt på dagen eller om kvelden? Hvorfor?", "Midt på dagen, for da står sola høyest."),
    O(3, "Sett en ring rundt det som gjør skyggen myk i kanten: terning · sylinder · boks · ball · kule.", "Sylinder, ball og kule. De andre har skarpe kanter."),
    O(4, "Lyset kommer fra høyre. Skraver de tre formene, og tegn slagskyggen på gulvet.", "Skyggen ligger på venstre side av alle tre, og slagskyggene faller mot venstre. Terningen har skarpe overganger, kula og sylinderen myke.", { bred: true, f: F.svg(640, 230, P("M20 200H620", "none", 1.8, "", "var(--ink)") + G(600, 30, 1, C(0, 0, 13, "#ffd95e")) + P("M90 110L150 126V200L90 190ZM150 126L206 108V184L150 200M90 110L146 94L206 108", "none", 2.2, "", "var(--ink)") + `<circle cx="330" cy="154" r="46" fill="none" stroke="var(--ink)" stroke-width="2.200"/>` + P("M450 104V190A36 10 0 0 0 522 190V104M450 104A36 10 0 0 0 522 104A36 10 0 0 0 450 104Z", "none", 2.2, "", "var(--ink)"), { alt: "Omriss av en terning, en kule og en sylinder. En lampe står øverst til høyre.", maks: 620 }) }),
    O(5, "Finn en ting med groper eller mønster i overflaten: en mynt, en sko, en vegg. Lys på den rett forfra og så fra siden. Beskriv forskjellen, og forklar hvorfor den blir slik.", "Fra siden får hver kant en egen liten skygge, og da synes formen. Rett forfra faller skyggen bak kanten, der vi ikke ser den.", { linjer: 3 })
  ] },
  { navn: "Åtte sko", ferd: ["kh5-kropp"], km: "KM13539", antall: [1, 1, 1, 1, 1], inn: [
    "«Finnes det et bilde av den?» spør Idun. Solfrid tenker lenge. Så henter hun en skoeske merket *Teateret 1953*. «Jeg har aldri visst hva jeg skulle se etter», sier hun.",
    { f: v.foto53(), t: "Bildet i skoesken. På baksiden står det bare en dato: juni 1953." },
    "Der er den. Den er stor og hvit, og den går. «Hvor stor er den?» spør Aron. «Vi må vite det nøyaktig, hvis vi skal lage en ny.»",
    "«Vi måler den», sier Milla. «Vi vet hvor høy døra er. Den er her ennå.» Hun går ut i salen med målebåndet og kommer tilbake. *To hundre centimeter.*",
    { eks: "Hvor stor var bjørnen?", f: v.foto53({ rute: 1 }), los: ["Legg et rutenett over bildet. Døra er 10 ruter høy, og i virkeligheten er den 200 cm.", "200 : 10 = 20. Én rute er altså 20 cm.", "Ryggen er 6 ruter over gulvet: 6 · 20 = 120 cm.", "Fra snuten til halen er det 11,5 ruter: 11,5 · 20 = 230 cm."], navn: "Å måle i et bilde" },
    "Det virker bare fordi bjørnen og døra står *like langt fra kameraet*. Sto bjørnen mye nærmere, ville den sett større ut enn den var.",
    { tenk: "Bjørnen var 120 cm høy, og kappa på lageret er 112 cm lang. Under magen på bildet synes det noe mørkt. Tell. Hvem går inni bjørnen, og hvor mange er de?", svar: "Det er åtte sko, altså fire personer." },
    "### Hoder som målebånd",
    "Kroppen har ikke samme form hele livet. Hodet til en baby er stort, og beina er korte. Så vokser beina mest. Tegnere måler i **hoder**: Hvor mange ganger går hodet i hele høyden?",
    { f: F.kroppmaal({ alder: ["baby", "seks", "ti", "femten", "voksen"], navn: true }), t: "Gjennomsnitt. Folk er forskjellige, og alle er riktige." },
    { tab: [["Alder", "Antall hoder"], ["Baby", "4"], ["6 år", "6"], ["10 år", "6,5"], ["15 år", "7"], ["Voksen", "7,5"]] },
    "Tegner du et barn som ser ut som en liten voksen, er det nesten alltid hodet som er for lite. På en voksen er midten av kroppen omtrent ved skrittet. Fingertuppene når til midt på låret.",
    "### Siktemåling",
    { f: sikte(), t: "Toppen av blyanten sikter på issen, og tommelen på haka. Tell nedover." },
    { gjor: "1. Hold blyanten loddrett med **strak arm**. Lukk ett øye.\n2. Sikt med toppen av blyanten på issen. Flytt tommelen ned til haka.\n3. Flytt hånda nedover, og tell hvor mange hoder det er plass til.\n4. Mål skulderbredden på samme måte. Den er ofte omtrent to hoder på en voksen.\n5. Skriv tallene ned før du tegner.\n\nMed bøyd arm blir målet nytt hver gang. Hold armen strak.", navn: "Mål en venn" },
    kunst("danseklassen", "Tell hodene", "Edgar Degas gikk på prøvene til balletten i Paris og tegnet dansere som øvde, ventet eller strakte seg. Maleriet er fra 1874.\n\nSe hvor mye tomt gulv han har latt være igjen. De bakerste danserne er små, ikke fordi de er barn, men fordi de er langt unna. Alle er likevel omtrent like mange *hoder* høye.\n\nMål en av danserne i forgrunnen med fingrene, og prøv."),
    "### Ansiktet",
    { f: F.ansiktmaal({}), t: "Øynene er midt på hodet, ikke oppe i panna." },
    { regel: "- **Øynene:** midt mellom isse og hake.\n- **Nesa slutter:** midt mellom øynene og haka.\n- **Munnen:** en tredel ned fra nesa mot haka.\n- **Mellom øynene:** plass til ett øye til.\n- **Ørene:** fra øyebrynene til nesetippen.", navn: "Start her, og se så etter" },
    "Målene er et utgangspunkt. Det er *forskjellene* fra dem som gjør at noen ligner seg selv. Se på en venn: Er avstanden mellom nesa og munnen kortere enn regelen sier? Da skal den være det på tegningen også.",
    { gjor: "Tegn en person som står. Bruk streken til venstre som målebånd: Den er delt i 6,5 hoder, altså omtrent som deg.\n\n1. Tegn et tynt egg i det øverste feltet.\n2. Sett merker for skuldre (litt under 1), midje (ca. 2,5), skritt (ca. 3,4) og knær (ca. 5).\n3. Tegn kroppen med enkle former først, og klær til slutt.", navn: "Tegnekurs 5: Seks og et halvt hode" },
    { f: felt({ h: 440, inni: P("M60 24V414", "none", 2.4, "", "var(--ink)") + Array.from({ length: 8 }, (_, i) => { const y = 24 + Math.min(i, 6.5) * 60; return P(`M50 ${y}H70`, "none", 2, "", "var(--ink)") + P(`M80 ${y}H610`, "none", .9, `stroke-dasharray="4 7"`, "var(--svak)") + TXI(34, y + 5, i > 6 ? "6½" : String(i), { s: 15 }); }).join("") }), t: "Hvert felt er ett hode høyt." },
    "### Hvem passer inni?",
    "Bjørnen hang på en ramme som lå på skuldrene til dem som gikk inni. Ryggen var 120 cm over gulvet. Trekk fra 4 cm til pels og fyll, så lå ramma på **116 cm**. Lagergruppa måler hverandre fra gulvet til skulderen: Idun 117, Aron 113, Milla 120 og Samuel 116.",
    { f: v.hoyder(116, 152), t: "Beina på bjørnen er 112 cm. Hos dem som er for høye, henger de i lufta." },
    { eks: "Kan Joakim bære bjørnen?", los: ["Skulderen hans er 152 cm over gulvet.", "Beina er 112 cm lange: 152 − 112 = 40", "Bjørnebeina ville hengt 40 cm over gulvet.", "Med Samuel blir det 116 − 112 = 4 cm. Det ser riktig ut på bildet."], navn: "Regn med skuldrene" },
    "«De som gikk inni», sier Samuel, «var like høye som *oss*.»",
    "### Arbeid 9: En maske som passer",
    "På scenen er det også ti vinder, tre søstre og ei trollkjerring. Masken skal ha **dine** mål, ellers ser du ingenting.",
    { tab: [["Du trenger", "Kan byttes med"], ["Avispapir i strimler, 2 × 8 cm", "Annet tynt papir uten blank overflate"], ["Tapetklister, rørt ut i vann", "3 dl vann og 1 dl hvetemel, rørt glatt"], ["En skål eller ballong på størrelse med ansiktet ditt", "En klump sammenkrøllet avis med teip rundt"], ["Plastfolie, saks, teip, strikk (40 cm)", ""], ["Maling, pensel og garn", ""], ["**Tid:** tre dobbelttimer med tørking imellom. **Hjelp:** en venn som måler", ""]] },
    { ...v.skjema([["Mål på ansiktet", 300], ["cm", 90], ["Brukes til", 250]], 4, { venstre: ["bredde ved tinningene", "midt på øye til midt på øye", "fra øynene til nesetippen", "fra øynene til haka"] }), t: "La vennen måle med et mykt målebånd eller en papirstrimmel. Ikke bruk linjal nær øynene." },
    ark("papirmasje", {}, "Tynne lag, og nesten ingen dråper."),
    { gjor: "1. Dekk formen med plastfolie, så masken slipper.\n2. Legg strimlene på kryss og tvers. **Tre lag.** La hvert lag bli tørt før det neste, eller vent til dagen etter.\n3. Bygg nese, bryn og kinn av sammenkrøllet papir og teip, og dekk med ett lag til.\n4. Når alt er tørt og hardt: Løft masken av, og klipp kanten jevn.\n5. Merk øynene etter målet ditt. Lag hullene minst **3 cm brede**. Klipp dem ut mens masken *ikke* er på ansiktet.\n6. Lag et hull på hver side, 1 cm fra kanten. Fest strikken.\n7. Mal. Husk kapitlet om lys: Mal mørkt i gropene og lyst på det som stikker fram, så synes ansiktet fra bakerste rad.", navn: "Slik gjør du" },
    { regel: "Legg aldri gips eller lim rett på huden. Gips blir varm når den stivner, og den kan ikke tas av i en fart. Masken lages på en form. Har noen allergi mot mel, så bruk tapetklister.", navn: "Aldri på ansiktet" },
    "**Når det går galt:** Blir masken myk, er den ikke tørr innvendig. Still den på høykant i et varmt rom. **Godt nok er det når** du ser gulvet foran føttene dine og kan puste fritt. **Gjør det til ditt:** Bryt én regel for ansiktet med vilje. Hva skjer med uttrykket når øynene sitter for høyt?"
  ], oppg: [
    O(1, "Hvor sitter øynene på hodet: i den øverste tredelen, midt på eller i den nederste tredelen?", "Midt på."),
    O(1, "Hvor mange hoder høy er en voksen omtrent?", "7,5"),
    O(2, "Du tegner en voksen, og hodet er 2 cm høyt. Hvor høy blir figuren?", "7,5 · 2 = 15 cm"),
    O(3, "En tiåring er 143 cm høy. Omtrent hvor høyt er hodet? Bruk 6,5 hoder.", "143 : 6,5 = 22 cm"),
    O(4, "På et bilde er en dør 5 ruter høy. Døra er 200 cm i virkeligheten. Ei kiste rett ved siden av er 1,5 ruter høy. Hvor høy er kista?", "200 : 5 = 40 cm per rute. 1,5 · 40 = 60 cm."),
    O(5, "Finn ut hvor mange hoder høy du er. Mål hodet (isse til hake) og hele høyden, og del. Mål også en voksen. Forklar forskjellen.", "Du får trolig et tall mellom 6 og 7, og den voksne mellom 7 og 8. Beina vokser mer enn hodet gjennom oppveksten.", { linjer: 3 })
  ] }
];
return []; }];
