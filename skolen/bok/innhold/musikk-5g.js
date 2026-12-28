/* Musikk 5, kapittel 7. Gåten og tabellen står øverst i musikk-5.js */
BOKER["musikk-5"].mer = [...(BOKER["musikk-5"].mer || []), () => { const v = BOKER["musikk-5"].v(), { S, P, C, E, R, G, tx, scene, flate, bust, ansikt, folkerad, arket, sang, tomme, TOM16, O } = v; return [
{ navn: "Å slå opp i",
  laer: ["finne et notetegn, et grep eller et fagord når du trenger det", "bruke tidslinja til å se hva som kom før hva"],
  inn: ["Dette er verktøykassa. Her er det ingen gåte, bare svar. Slå opp når du står fast, og legg gjerne et bokmerke her."],
  del: [
  { navn: "Toner og rytmer", km: "KM13723", inn: [
    "### Tonene i G-nøkkel",
    { f: F.noter("C4 D4 E4 F4 | G4 A4 B4 C5 | D5 E5 F5 G5", { b: 620, maks: 640, navn: true, takt: "4/4" }), t: "Fra enstrøken C (på hjelpelinja) til G over linjene." },
    "Linjene nedenfra: **E, G, H, D, F**. Mellomrommene nedenfra: **F, A, C, E**.",
    "### Tonene i F-nøkkel",
    { f: F.noter("E2 F2 G2 A2 | B2 C3 D3 E3 | F3 G3 A3 B3", { b: 620, maks: 640, navn: true, takt: "4/4", nokkel: "f" }), t: "F-nøkkelen har to prikker rundt F-linja. Strengene på en bass er E, A, D og G." },
    "**Kommer du til en tone du ikke kan?** Finn den nærmeste du er sikker på, og tell linjer og mellomrom derfra. Hvert steg er én bokstav: A, H, C, D, E, F, G og så A igjen. Se til slutt etter fortegn, både ved nøkkelen og tidligere i den samme takten. Skriv gjerne navnet over noten med blyant, men visk det ut når du kan det. Ellers leser du bokstavene og ikke notene.\n\nMange lærer noen få ankertoner utenat: C på hjelpelinja, G på linje 2 og høy C i det tredje mellomrommet. Da er det aldri langt å telle.",
    "### Tangentene",
    { f: F.klaver({ fra: "C4", til: "E5", navn: true, merk: { "C#4": "Ciss", "D#4": "Ess", "F#4": "Fiss", "G#4": "Ass", "A#4": "B", "C#5": "Ciss", "D#5": "Ess" } }), t: "De svarte tangentene har to navn: Ciss = Dess, Diss = Ess, Fiss = Gess, Giss = Ass, Aiss = B." },
    { regel: "**Norsk H** er det samme som engelsk *B*. **Norsk B** er det samme som engelsk *B♭*.", navn: "H og B" },
    "### Hvor lenge notene varer",
    { tab: [["Note", "Slag i 4/4", "Med prikk", "Pausen heter"], ["helnote", "4", "6", "helpause"], ["halvnote", "2", "3", "halvpause"], ["fjerdedel", "1", "1½", "fjerdedelspause"], ["åttedel", "½", "¾", "åttedelspause"], ["sekstendel", "¼", "", "sekstendelspause"]], t: "Prikken legger til halvparten." },
    { rad: [{ f: F.rytme("x:4 | x:2 x:2 | x x x x", { takt: "4/4", b: 300, nokkel: "slag" }), t: "Helnote, halvnoter, fjerdedeler" }, { f: F.rytme("x:.5 x:.5 x:.5 x:.5 | x:.25 x:.25 x:.25 x:.25 x:.25 x:.25 x:.25 x:.25", { takt: "2/4", b: 300, nokkel: "slag" }), t: "Åttedeler og sekstendeler" }] },
    { rad: [{ f: F.rytme("x:.5 x:.25 x:.25", { takt: "1/4", ta: true, b: 140 }), t: "ti, ti-ri" }, { f: F.rytme("x:.25 x:.25 x:.5", { takt: "1/4", ta: true, b: 140 }), t: "ti-ri, ti" }, { f: F.rytme("x:.75 x:.25", { takt: "1/4", b: 140 }), t: "ta-m-ri" }] },
    "### Tegn",
    { tab: [["Tegn", "Navn", "Hva du gjør"], ["♯", "kryss", "en halvtone opp, *-iss*"], ["♭", "b", "en halvtone ned, *-ess*"], ["♮", "oppløsningstegn", "tilbake til den hvite tangenten"], ["prikk *bak*", "punktert", "halvparten lenger"], ["prikk *over*", "staccato", "kort"], ["bue, *lik* tone", "bindebue", "hold tonen, ikke spill på nytt"], ["𝄐", "fermate", "hold til noen gir tegn"]], t: "Faste fortegn ved nøkkelen gjelder hele stykket. Løse gjelder takten ut." },
    { tab: [["Toneart", "Faste fortegn", "Akkordene du oftest møter"], ["C-dur", "ingen", "C, F, G, Am"], ["G-dur", "Fiss", "G, C, D, Em"], ["D-dur", "Fiss, Ciss", "D, G, A, Hm"], ["F-dur", "B", "F, B, C, Dm"], ["a-moll", "ingen (ofte løs Giss)", "Am, Dm, E, F"]], t: "Dur-skala: hel, hel, halv, hel, hel, hel, halv." },
    "**Får du ikke til en rytme?** Finn pulsen med foten. Si stavelsene høyt uten å klappe. Klapp så uten å spille. Spill den på én eneste tone, og legg tonene på til slutt. Da øver du på én ting om gangen, og det går fortere enn å gjøre alt på en gang og stoppe hver gang."
  ], oppg: [
    O(1, "Hva heter tonen på den midterste linja i G-nøkkel? Hva heter den på engelsk?", "H. På engelsk heter den B."),
    O(2, "Hvor mange sekstendeler er like lange som en punktert åttedel?", "Tre, for ¼ + ¼ + ¼ = ¾."),
    O(3, "Hvilken toneart har Fiss og Ciss som faste fortegn?", "D-dur."),
    O(4, "Skriv C, G, A, E i F-nøkkel. Hvilket ark har akkurat disse tonene i takt 1 til 4?", "Ark 1, bassen.", { f: tomme(1, { takter: 1, b: 300, nokkel: "f" }) }),
    O(5, "Finn to ulike navn på hver av de fem svarte tangentene uten å se på tabellen. Kontroller etterpå.", "Ciss/Dess, Diss/Ess, Fiss/Gess, Giss/Ass, Aiss/B.", { linjer: 2 })
  ] },
  { navn: "Grep, akkorder og trommer", km: "KM13723", inn: [
    "### Gitar",
    { rad: ["Em", "Am", "C", "G", "D"].map(k => ({ f: v.grep(k), t: k })) },
    "Strengene fra tykkest til tynnest: **E, A, D, G, H, E**. Fingrene: 1 peke, 2 lang, 3 ring, 4 lille. **×** betyr at strengen ikke skal være med, og **o** at den er åpen.",
    "### Treklanger på tangenter",
    { rad: [["C", { C4: "C", E4: "E", G4: "G" }], ["F", { F4: "F", A4: "A", C5: "C" }], ["G", { G4: "G", B4: "H", D5: "D" }]].map(([n, m]) => ({ f: F.klaver({ fra: "C4", til: "E5", merk: m }), t: `**${n}** (dur)` })) },
    { rad: [["Am", { A4: "A", C5: "C", E5: "E" }], ["Dm", { D4: "D", F4: "F", A4: "A" }], ["Em", { E4: "E", G4: "G", B4: "H" }]].map(([n, m]) => ({ f: F.klaver({ fra: "C4", til: "E5", merk: m }), t: `**${n}** (moll)` })) },
    "Fra grunntonen til den midterste tonen er det 4 halvtoner i dur og 3 i moll. Fingrene er 1, 3 og 5.",
    "**Skal du finne en akkord som ikke står her?** Begynn på tonen den har navnet sitt fra. Hopp over én tone, ta den neste, hopp over én til, og ta den neste. Tell så halvtonene fra den første til den midterste. Står det en liten *m* etter bokstaven, skal det være 3. Står det ingen *m*, skal det være 4. Må du flytte den midterste tonen for å få det til å stemme, er det slik den svarte tangenten kommer inn.",
    "**Skurrer det i et gitargrep?** Slå på én streng om gangen, så finner du den skyldige. Flytt fingeren nærmere båndet, trykk med tuppen, og se om en annen finger ligger borti. Er grepet nytt, så ta det, slipp helt, og ta det igjen, ti ganger på rad. Det er selve *flyttingen* du skal øve på, ikke det å holde.",
    "### Trommer",
    { rad: [{ f: F.trommer({ hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....x.......x...", basstromme: "x.......x......." }, {}), t: "Grunnbeaten" }, { f: F.trommer({ hihat: "x.x.x.x.x.x.x.x.", skarptromme: "........x.......", basstromme: "x..............." }, {}), t: "Half-time" }] },
    { rad: [{ f: F.trommer({ hihat: "..x...x...x...x.", skarptromme: "....x.......x...", basstromme: "x...x...x...x..." }, {}), t: "Four on the floor" }, { f: F.trommer({ hihat: TOM16, skarptromme: TOM16, basstromme: TOM16 }, {}), t: "Din egen" }] },
    "En rute er en sekstendel. Tallene over viser slagene. Begynn alltid med hendene: først hi-haten til den går av seg selv, og så skarptromma. Foten kommer sist. Faller du ut, så hold hi-haten i gang og vent på neste ener. Den som danser, merker ikke at skarptromma var borte i en takt, men alle merker at pulsen stopper. Vil du lage din egen beat, så begynn med basstromme på 1 og skarptromme på 2 og 4. Flytt *én* rute om gangen, og spill den fire takter før du bestemmer deg. Beholder du den, så skriv den ned med en gang. Ingen husker en beat til neste dag, uansett hvor fin den var.",
    "### Å stemme en gitar\nBruk en gratis stemmeapp, tangenter eller en som kan. Skru alltid *opp* til tonen. Er strengen for lys, så skru den ned under tonen først, og så opp igjen. Da holder den seg lenger. Stem på nytt når gitaren har ligget i kulda, for strenger strekker seg og trekker seg sammen med temperaturen.",
    "### Tre akkordrekker",
    { tab: [["Navn", "Akkorder"], ["«Hjemveien»", "C G Am Em · C G Am G"], ["Pachelbels kanon, i C", "C G Am Em · F C F G"], ["Tolvtakters blues i C", "C C C C · F F C C · G F C C"]] }
  ], oppg: [
    O(1, "Hvilke tre toner er det i Am?", "A, C og E."),
    O(2, "Hvilke strenger skal du ikke slå på når du tar D på gitar?", "De to tykkeste, E og A."),
    O(3, "Hvilke to toner har C og Am felles? Hvorfor er byttet mellom dem mykt?", "C og E. Bare én tone forandrer seg (G blir A)."),
    O(4, "Hva er forskjellen på grunnbeaten og half-time? Se på skarptromma.", "I grunnbeaten kommer den på 2 og 4. I half-time kommer den bare på 3, så det kjennes halvparten så raskt."),
    O(5, "Finn akkordene du må ha for å spille en tolvtakters blues i D. Hvilken av dem står ikke i grepstabellen?", "D, G og A. A står ikke der, så det må du slå opp et annet sted eller spille på tangenter: A, Ciss, E.")
  ] },
  { navn: "Ord, år og sanger", km: "KM13729 KM13725", inn: [
    "### Ordene musikere bruker",
    { tab: [["Handler om", "Ord"], ["styrke", "pp, p, mp, mf, f, ff · crescendo (sterkere) · diminuendo (svakere)"], ["tempo", "largo, andante, allegro, presto · accelerando (raskere) · ritardando (saktere) · BPM"], ["spillemåte", "staccato (kort) · legato (bundet) · sving (lang-kort) · groove"], ["klang", "lys, mørk, myk, hes, sprø, rund, skarp · tynt eller tett · unisont eller flerstemt"], ["form", "vers, refreng, motiv, ostinat, loop, brekk · AAB i blues · arrangement"], ["stemmer", "melodi, andrestemme, bordun, kanon, bass"]] },
    "### Sjekkliste før dere spiller for noen\n1. Vet alle hvem som teller inn, og i hvilket tempo?\n2. Kan dere starten og slutten uten å se på hverandre i panikk?\n3. Har dere øvd på *overgangene*, ikke bare på delene?\n4. Er det avtalt hva dere gjør hvis noen faller ut? (Fortsett. Den som falt ut, venter på en ener.)\n5. Er alt stemt, og er det vann til dem som synger?",
    "### Sjekkliste før dere deler et opptak\n1. Har alle som er med, sagt ja til at det ble *tatt opp*?\n2. Har alle sagt ja til at det blir *delt*, og med hvem?\n3. Vet en voksen om det?\n4. Er musikken deres egen, eller så gammel at den er fri? Hvis ikke må dere ha lov.\n5. Står det hvem som har laget den, og hvem som spiller?",
    "### Når var det?",
    { f: F.musikktid({ kun: ["barokk", "klassisisme", "romantikk", "blues", "rock", "naa"] }), t: "Seks tider du har møtt i boka." },
    { tab: [["År", "Hva", "År", "Hva"], ["1678–1741", "Antonio Vivaldi", "1865", "slaveriet blir forbudt i USA"], ["1685–1750", "Johann Sebastian Bach", "rundt 1900", "bluesen vokser fram"], ["1756–1791", "Wolfgang Amadeus Mozart", "1903", "Griegs slåtter etter Knut Dahle blir trykt"], ["1770–1827", "Ludwig van Beethoven", "1952", "John Cages stille stykke"], ["1843–1907", "Edvard Grieg", "1968", "Áillohaš gir ut joikeplate"], ["1860", "den eldste sangen vi kan høre i dag, blir tatt opp", "1975", "Bremselyset på turné (funnet på)"]], t: "En liten tidslinje." },
    "### Alt du kan synge, spille og danse i boka",
    { tab: [["Kap.", "Hva"], ["1", "Pulsen i meg · Fader Jakob i moll · Korobeiniki · Til gleden"], ["2", "Vindusviskerne · Menuett i G · Auld Lang Syne · Eg gjette Tulla"], ["3", "Vinden blåser · Rock-a My Soul · Halling fra Ørskog · Springdans · Reinlender · Vals fra Målselv"], ["4", "Våren · Skjebnesymfonien · I Dovregubbens hall · Morgenstemning · Sæterjentens søndag · Nobody Knows · Mandagsblues"], ["5", "Skru opp! · I måneskinnet · Natt i byen"], ["6", "Overraskelsen · Nordmannen · Hjemveien"]], t: "27 sanger, danser og stykker." },
    "Folkene og stedene i historien er funnet på, og «Vindusviskerne» og «Hjemveien» er laget til denne boka. Dem kan du bruke fritt på skolen, med så mange horn du vil."
  ], oppg: [
    O(1, "Hvilket ord betyr «saktere og saktere»?", "ritardando"),
    O(2, "Hvem levde samtidig med Bach: Vivaldi, Mozart eller Grieg?", "Vivaldi. Mozart ble født seks år etter at Bach døde."),
    O(3, "Hvor mange år gikk det fra Beethoven døde til Grieg ble født?", "1843 − 1827 = 16 år."),
    O(4, "Lag ditt eget konsertprogram med fire låter fra lista: én å synge, én å spille, én å danse og én fra en annen tid. Begrunn rekkefølgen.", "Et godt program begynner trygt, har forskjell på fart og styrke og slutter med noe alle kan være med på.", { linjer: 1 }),
    O(5, "Velg tre ting fra tidslinja og forklar hvordan den ene kan ha ført til den neste.", "For eksempel: Slaveriet ble forbudt i 1865, og de frigjorte og barna deres kunne reise rundt og spille. Sangene fra arbeidet og kirken ble til blues rundt 1900, og bluesen ble til rock på 1950-tallet.", { linjer: 1 })
  ] }
  ],
  sam: ["En prikk bak noten gjør den halvparten lenger.", "Dur har 4 halvtoner fra grunntonen til den midterste tonen, og moll har 3."] }
]; }];
