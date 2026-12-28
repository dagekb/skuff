/* Musikk 6, kapittel 5: romantikken, jazzen og rocken. Rammen står øverst i musikk-6.js */
BOKER["musikk-6"].mer = [...(BOKER["musikk-6"].mer || []), () => { const { S, R, C, P, E, G, TX, HA, strek, fig, flate, seri, tabfig, O, sang, tommeruter } = BOKER["musikk-6"].v;
const plakat = () => fig(420, 470, flate(0, 0, 420, 470, ["#f3e3c0", "#e6cf9c"], 4) + R(10, 10, 400, 450, "none", 2, 2, "#7a5a34") + TX(210, 52, "KJELLEREN", { s: 34, v: 800, f: "#a3341f" }) + TX(210, 78, "ungdomsklubb · Lauvsund", { s: 16, v: 600 }) + strek("M50 92H370", "#7a5a34", 2) + TX(210, 124, "Lørdag 17. oktober kl. 19", { s: 23, v: 800 }) + TX(210, 154, "Kaker, brus og LIVE MUSIKK", { s: 17, v: 600 })
  + R(34, 172, 352, 104, "#fffaf0", 4, 1.4, "#7a5a34") + TX(48, 198, "«Fire på gulvet»", { s: 20, a: "start", v: 800 }) + ["Toni: spor 1", "Kim: spor 2"].map((t, i) => TX(48, 226 + i * 25, t, { s: 17, a: "start", v: 500 })).join("") + ["Lo: spor 3", "J.: spor 4"].map((t, i) => TX(216, 226 + i * 25, t, { s: 17, a: "start", v: 500 })).join("")
  + TX(34, 306, "Dette trenger vi:", { ...HA, s: 22, a: "start" }) + ["1 høyttaler (på gulvet!)", "1 strømuttak", "FRITT GULV: 4 x 4 meter"].map((t, i) => TX(46, 338 + i * 29, "– " + t, { ...HA, s: 21, a: "start" })).join("") + strek("M70 404H300", "#2c3f8f", 2.4) + strek("M72 409H292", "#2c3f8f", 1.6) + TX(210, 444, "Gratis. Ingen under 13.", { s: 15, v: 600 }), "Programmet fra Kjelleren, lørdag 17. oktober klokka 19. Nederst står det hva bandet trenger: en høyttaler på gulvet, et strømuttak og fritt gulv på fire ganger fire meter.", 400);
// Tolvtaktersblues i ruter: tolv takter i tre rader
const tolv = l => { const F2 = { [l[0]]: "#cfe0f4", [l[1]]: "#fbe3b0", [l[8]]: "#f6c9b8" }; return fig(560, 172, l.map((a, i) => { const x = 4 + (i % 4) * 138, y = 4 + Math.floor(i / 4) * 56; return R(x, y, 134, 52, F2[a], 5, 1.6) + TX(x + 8, y + 17, i + 1, { s: 14, a: "start", v: 500 }) + TX(x + 72, y + 36, a, { s: 22, v: 800 }); }).join(""), "Tolv ruter i tre rader: " + l.join(", "), 560); };
return [
/* ================= 5 ================= */
{ navn: "Sporene bakover", laer: ["høre hva som kjennetegner musikk fra romantikken", "forklare hvordan jazz er bygd opp, og hvor den kommer fra", "fortelle hvordan rocken vokste fram, og hvem som var med", "finne spor av eldre musikk i det du hører i dag"],
  inn: [
    `Ingen musikk begynner på et tomt ark. Riffet til Lo er laget av en skala som bluesgitarister har brukt i over hundre år. Basstromma til Toni kommer fra klubbene i New York. Akkordene er eldre enn alt sammen.

– Hvis vi skal finne ut når låta er laget, må vi vite hva som fantes *før* den, sier Eskil.

Så de går bakover.`,
    { f: F.musikktid({ kun: ["romantikk", "blues", "jazz", "rock", "pop", "disko", "hiphop"], per: 4 }), stor: true, t: "Fra romantikken til hiphopen. Stilene avløser ikke hverandre. De lever videre side om side." }
  ],
  del: [
  { navn: "Romantikken", ferd: ["mu6-romantikk"], km: "KM13725", antall: [1, 2, 2, 1, 2], inn: [
    `I musikk er **romantikken** navnet på en periode, omtrent fra 1820 til 1900. Den handler ikke bare om kjærlighet. Komponistene ville at musikken skulle vise følelser, natur, drømmer og eventyr, og den skulle gjerne ta pusten fra folk.

### Større, sterkere, lengre

I klassisismen, tida til Mozart og Haydn, var orkestrene små og frasene klare og jevne. På 1800-tallet vokste alt. Orkestrene fikk flere messingblåsere og mye slagverk. Musikken kunne gå fra nesten ingenting til et brøl. Og klaveret ble et instrument for stuer og store saler, etter at det fikk jernramme og tålte kraftigere strenger.`,
    { f: F.bilde("romantikkorkester", { navn: true }), stor: true, t: "Et stort orkester på slutten av 1800-tallet. Hvor sitter de som lager de sterkeste lydene?" },
    `**Frédéric Chopin** fra Polen skrev nesten bare for klaver. Han brukte **rubato**: Den ene hånda drøyer litt og tar det igjen etterpå, som når du tenker deg om midt i en setning.

### Musikk som forteller

**Programmusikk** er musikk uten sang som likevel skildrer noe. Bedřich Smetana skrev om elva Moldau i Tsjekkia. Først er den to små bekker, spilt av fløyter og klarinetter. Så blir den bred, går forbi en jakt og et bondebryllup, og fosser til slutt gjennom et stryk.`,
    ...sang("moldau", { deler: [[1, 8], [9, 12], [13, 16]], t: "Elva er i 6/8. Åttedelene ruller som bølger, to store i hver takt.", gjor: "1. Gyng med kroppen: to gyng i hver takt.\n2. Melodien begynner med en kvart, H–E, og klatrer så opp mollskalaen fra E, ett trinn om gangen.\n3. Spill den svakt første gang og sterkt andre gang, som om elva vokser.\n4. Halve gruppa lager bekken under: raske, svake toner på E, G og H." }),
    `### Hvert land sin lyd

Mange land i Europa kjempet for å styre seg selv på 1800-tallet. Komponister hentet melodier, danser og sagn hjemmefra og gjorde dem til konsertmusikk. Det kaller vi **nasjonalromantikk**. Smetana gjorde det i Tsjekkia, Jean Sibelius i Finland og **Edvard Grieg** i Norge.

I 1849 tok fiolinisten **Ole Bull** med seg spillemannen **Myllarguten** fra Telemark til hovedstaden, som het Christiania. Folk som aldri hadde hørt hardingfele i en konsertsal, fylte rommet. Samme året kom denne melodien.`,
    { f: F.bilde("nasjonalromantikk", { navn: true }), t: "Hardingfela kom inn i konsertsalen." },
    ...sang("saeterjentens_soendag", { deler: [[1, 8], [9, 12], [13, 16]], t: "Teksten er fra jentas synspunkt. Hun er alene på setra og tenker på kirkeklokkene hjemme.", gjor: "1. Les teksten høyt. «Det lider alt frem» betyr at tida går. «Skardet i kammen» er et hakk i fjellryggen.\n2. Syng rolig. Prøv rubato: Dra litt på den høyeste tonen i hver linje, og ta igjen tida etterpå.\n3. Takt 9 begynner i h-moll. Så leder akkordene tilbake mot det lyse. Hør hvordan lyset skifter." }),
    `### De vi nesten glemte

Mange kvinner komponerte, men fikk sjelden lov til å leve av det. **Clara Schumann** var en av Europas største pianister og skrev en klaverkonsert som tenåring. **Fanny Hensel** laget over 400 stykker. Noen av dem ble trykt i navnet til broren hennes, Felix Mendelssohn. I Norge ble **Agathe Backer Grøndahl** kjent både som pianist og komponist.

### Komponisten som ikke hørte applausen

På terskelen til romantikken står **Ludwig van Beethoven**. Allerede før han fylte tretti, begynte han å miste hørselen, og til slutt var han nesten helt døv. Han fortsatte å skrive. Han kunne musikken så godt at han hørte den inni seg.

Da den niende symfonien ble spilt for første gang, i Wien i 1824, sto han på scenen og viste tempoet. Folk jublet etterpå, men han sto med ryggen til og merket det ikke. Det fortelles at en av sangerne tok ham i armen og snudde ham. Da så han dem: De viftet med hatter og lommetørklær, så han kunne *se* applausen.

Hedda leser det avsnittet to ganger. Hun sier ingenting. Men hun setter en strek i margen.`,
    ...sang("largo_ny_verden", { t: "Antonín Dvořák fra Tsjekkia skrev symfonien mens han bodde i USA. Melodien bruker bare fire ulike toner og mange punkterte rytmer.", gjor: "1. Tempoet er 60, ett slag i sekundet. Det er vanskeligere enn det høres ut.\n2. Spill de to første taktene i ett eneste åndedrag.\n3. La noen spille lange akkorder svakt under: C og G7.\n4. Hvor mange ulike toner har melodien? Er alle med i C-durpentaton?" }),
    `### Hvor er romantikken nå?

Skru på en film. Når skipet seiler inn i soloppgangen, og hornene kommer, hører du romantikken. Filmmusikk og spillmusikk bruker det samme store orkesteret, de samme lange melodiene og den samme måten å vokse på.`,
    { tab: [["", "Klassisismen", "Romantikken"], ["Tid", "ca. 1750–1820", "ca. 1820–1900"], ["Orkester", "ofte 30–40 musikere", "ofte 80 eller flere"], ["Melodier", "korte, jevne fraser", "lange linjer som strekker seg"], ["Styrke", "tydelige skift", "vokser og synker over lang tid"], ["Tempo", "jevn puls", "kan dras og skyndes på"]], t: "Grensene er ikke skarpe. Komponister tok med seg det gamle og prøvde det nye." },
    { eks: "Du hører et ukjent stykke. Det begynner med to fløyter, så svakt at du nesten ikke hører dem. Strykerne kommer inn med en lang melodi. Tempoet drar seg litt på toppen. Etter fire minutter spiller åtte horn og pauker så sterkt de kan. Hvilken periode gjetter du på?", los: ["**Instrumentene:** Åtte horn trenger et stort orkester. I klassisismen var to horn vanlig.", "**Styrken:** Musikken vokser fra nesten ingenting til et brøl over flere minutter.", "**Tempoet:** Det drar seg på toppen. Det er rubato.", "**Melodien:** Den er lang og bred.", "Fire tegn peker samme vei: romantikken. Men det kan også være ny filmmusikk, for den bruker de samme virkemidlene. For å være sikker må du slå opp."] }
  ], oppg: [
    O(1, "Skriv tre kjennetegn på musikk fra romantikken.", "", "For eksempel: store orkestre, store forskjeller mellom svakt og sterkt, sterke følelser, musikk om natur og eventyr, rubato, folkemusikk som inspirasjon.", { linjer: 3 }),
    O(2, "Hvem er det? a) tok Myllarguten med til Christiania b) skrev om elva Moldau c) skrev nesten bare for klaver d) komponerte i brorens navn", "", "a) Ole Bull b) Bedřich Smetana c) Frédéric Chopin d) Fanny Hensel (Mendelssohn)"),
    O(3, "Lag et program for et stykke på fire deler om noe som flytter seg, for eksempel en storm, en buss eller en katt. Skriv hva som skjer, og hvilke instrumenter og hvilken styrke du ville brukt.", "", "Svarene varierer. Sjekk at hver del har både en hendelse, et instrument og en styrke, og at noe endrer seg fra del til del.", { linjer: 5 }),
    O(4, "Hvorfor vet mange hvem Felix Mendelssohn var, mens færre har hørt om søsteren hans? Gi to grunner.", "", "Kvinner ble holdt tilbake fra å ha komponering som yrke og fra å gi ut musikk. Noen av stykkene hennes ble gitt ut i brorens navn. Dessuten har de som skrev om musikkhistorien, lenge valgt å fortelle mest om menn.", { linjer: 3 }),
    O(5, "Finn et stykke filmmusikk eller spillmusikk med orkester. Skriv hva du hører som kan komme fra romantikken. Bruk ordene styrke, instrument og stemning.", "", "Svarene varierer. Gode ting å lytte etter er messing og pauker, lange melodier i strykere, og at musikken vokser gradvis.", { linjer: 4 })
  ] },
  { navn: "Jazz", ferd: ["mu6-jazz"], km: "KM13725 KM13721", antall: [1, 1, 2, 2, 2], inn: [
    `Omkring 1900 var **New Orleans** en havneby i sørstatene i USA der musikk fra mange steder møttes. Korpsmarsjer. Kirkesang og spirituals. Blues. Ragtime. Rytmer fra Karibia, og danser fra Europa. Svarte musikere satte det sammen til noe nytt. Det ble **jazz**.

Slaveriet i USA ble forbudt i 1865, men i sør laget myndighetene lover som skilte svarte og hvite. De måtte sitte på hvert sitt sted, gå på hver sin skole og bruke hver sin inngang. Mye av musikken i dette kapitlet er laget av folk som fikk stå på scenen, men ikke spise i restauranten etterpå.`,
    { f: F.bilde("jazz1920", { navn: true }), stor: true, t: "Et jazzband i 1920-årene. Finn dem som har melodien, og dem som holder kompet." },
    `### Slik er en jazzlåt bygd

1. **Temaet:** Alle spiller melodien.
2. **Soloene:** Én etter én improviserer, mens kompet går rundt på de samme akkordene.
3. **Temaet igjen:** Alle samles og slutter.

Akkordene i ring er det faste. Alt annet kan endres. Derfor kan ti opptak av den samme låta være ti ganger forskjellige.

### Kompet

Trommeslageren spiller et mønster på en stor cymbal: *ting, ting-a, ting, ting-a*. Åttedelene er svingte. Bassisten spiller **walking bass**, én tone på hvert slag, så det høres ut som om bassen går en tur. Den går gjerne gjennom akkordtonene og runder et hjørne på vei til neste.`,
    { f: F.trommer({ ride: "x...x..xx...x..x", hihat: "....x.......x..." }, { spill: true, bpm: 120, navn: { ride: "cymbal", hihat: "hi-hat, fot" } }), t: "Swingkompet i ruter. De små slagene kommer seint, rett før neste slag." },
    { f: tabfig([["A", 3, 0], ["D", 2, 1], ["D", 5, 2], ["D", 2, 3], ["E", 5, 4], ["A", 3, 5], ["D", 2, 6], ["A", 3, 7], ["D", 0, 8], ["D", 3, 9], ["D", 7, 10], ["D", 3, 11], ["E", 3, 12], ["A", 2, 13], ["A", 5, 14], ["A", 2, 15]], ["C", "Am", "Dm", "G"], { alt: "Walking bass over C, Am, Dm og G" }), t: "Walking bass over fire akkorder: grunntone, ters, kvint og ters igjen." },
    { eks: "Lag walking bass fra Dm til G. Bassen skal runde hjørnet.", los: ["Fire slag trenger fire toner. Slag 1 er grunntonen: D.", "Slag 2 og 3 tar resten av akkorden Dm: F og A.", "Slag 4 er hjørnet. Den tonen skal ligge rett ved siden av G, som er målet. Et halvt trinn over G er Ass. Et halvt trinn under er Fiss.", "Velg Ass, så går linja jevnt ned: A – Ass – G. Takten blir D – F – A – Ass, og så G.", "Ass er verken med i Dm eller G. Den varer bare ett slag, og derfor høres den ut som et skritt på veien og ikke som en feil."], f: tabfig([["A", 5, 0], ["D", 3, 1], ["D", 7, 2], ["D", 6, 3], ["D", 5, 4], ["G", 4, 5], ["G", 7, 6], ["D", 5, 7]], ["Dm", "G"], { takter: 2, b: 440, alt: "Walking bass i to takter: D F A Ass og G H D G" }) },
    `### Mestere

- **Louis Armstrong** spilte trompet og sang. Han gjorde solisten til det viktigste i jazzen. Han var også en av de første som ble kjent for **scat**, sang med stavelser uten betydning.
- **Duke Ellington** ledet et **storband** og skrev mer enn tusen stykker.
- **Ella Fitzgerald** kunne improvisere med stemmen som om den var en saksofon.
- **Django Reinhardt** var rom og vokste opp i Frankrike og Belgia. Etter en brann hadde han bare to fingre han kunne bruke fullt ut på venstre hånd. Han fant sin egen måte å spille gitar på.

I storbandene, i 1930-årene, spilte ofte rundt 15 musikere til dans. Der spilte svarte og hvite som regel i hvert sitt band. Klarinettisten **Benny Goodman** var en av de første kjente hvite bandlederne som tok svarte musikere med på scenen.

### Jazz i Norge

Jazzen kom til Norge omkring 1920. **Karin Krog** sang den på sin egen måte fra 1950-årene. Saksofonisten **Jan Garbarek** ble kjent over hele verden for en luftig klang som mange synes minner om norsk fjell. Hver sommer er det jazzfestivaler i blant annet Molde og Kongsberg.`,
    ...sang("saints", { deler: [[1, 7], [8, 15]], t: "Den ble sunget i kirken og spilt av korps i New Orleans, også på vei hjem fra begravelser.", gjor: "1. Syng melodien rett. Den har bare fjerdedeler og lengre toner, så det er kompet som svinger: Klapp på 2 og 4, og si «ting, ting-a» under.\n2. Spill temaet sammen én gang.\n3. Tre personer får hver sin solo på 16 takter over akkordene, med tonene C, D, E, G og A.\n4. Spill temaet igjen, og avtal hvem som viser slutten." }),
    ...sang("the_entertainer", { t: "Ragtime er en av slektningene til jazzen. Scott Joplin skrev alt ned i noter.", gjor: "1. Klapp melodien mens foten tramper jevnt på slagene. Mange av tonene kommer *mellom* slagene. Det er synkoper.\n2. Spill bare takt 1–4 til de sitter. De kommer igjen.\n3. En annen spiller «um-pa»: basstone på 1 og 3, akkord på 2 og 4.\n4. Scott Joplin advarte selv mot å spille ragtime for fort." }),
    `### Funnet under fôret

Kofferten er blitt ganske tynnslitt av alle undersøkelsene. Helt nederst, under stoffet som maskinen lå på, finner Alma et papir som har limt seg fast.`,
    { f: plakat(), t: "Programmet fra Kjelleren." },
    `– *Fritt gulv: fire ganger fire meter*, leser Idris. – Hvem trenger så mye plass? Trommemaskinen er jo så stor som en brødboks.

– Og J. står på programmet, sier Hedda. – J. skulle *være* der. Det er ikke noe J. har skrevet for de andre. Det er noe J. skulle gjøre.`,
    { tenk: "Hva kan noen gjøre på et tomt gulv på 4 x 4 meter mens låta spilles? Bruk lista fra slutten av kapittel 4. Skriv din egen teori E.", svar: "Svaret kommer i kapittel 6. Sjekk teorien din mot lista: Den må forklare bokstavene, pilene, basstromma, høyttaleren på gulvet og de seksten kvadratmeterne.", linjer: 4 }
  ], oppg: [
    O(1, "Hva betyr ordet? a) solo b) komp c) scat", "", "a) én musiker er i sentrum, ofte improvisert b) det som spilles under c) sang med stavelser uten betydning"),
    O(2, "Sett i rekkefølge: solo på trompet, temaet, inntelling, temaet igjen, solo på piano.", "", "inntelling, temaet, solo på trompet, solo på piano, temaet igjen (soloene kan bytte plass)"),
    O(3, "Lag walking bass til F: fire toner, én på hvert slag. Begynn på F, og bruk toner fra akkorden. Siste tone skal føre til neste akkord, C.", "", "For eksempel F – A – C – H, og så C. H er en gangtone et halvt trinn under C."),
    O(4, "En låt har et tema på 32 takter. Temaet spilles først og sist, og tre musikere tar en solo på 32 takter hver. Hvor mange takter blir det? Hvor lenge varer det i 160 bpm når hver takt har fire slag?", "", "5 · 32 = 160 takter. Det er 640 slag, og 640 : 160 = 4 minutter."),
    O(5, "Jazzen ble til i et land der mange av musikerne ble behandlet urettferdig. Skriv til en på 4. trinn, og forklar hvordan musikken ble til, og hvorfor det er viktig å vite hvem som laget den.", "", "Svarene varierer. Få med at jazzen kom fra svarte musikere i New Orleans, at musikk fra mange steder møttes, at det fantes lover som skilte svarte og hvite, og at de som skapte musikken, skal få æren.", { linjer: 5 })
  ] },
  { navn: "Rock", ferd: ["mu6-rock"], km: "KM13725 KM13721", antall: [1, 1, 1, 2, 2], inn: [
    `Rocken kom ikke ut av ingenting i 1950-årene. Den hadde en mor, en far og flere tanter: **blues**, **rhythm and blues**, **gospel** og country.

### Bluesen under

Bluesen vokste fram blant svarte amerikanere i sørstatene på slutten av 1800-tallet. En vanlig form er **tolvtaktersbluesen**: tolv takter og tre akkorder, rundt og rundt. I G er det G7, C7 og D7. Teksten har ofte tre linjer, der de to første er like. Toner som ligger litt lavt, kalles **blåtoner**.`,
    { f: tolv(["G7", "C7", "G7", "G7", "C7", "C7", "G7", "G7", "D7", "C7", "G7", "D7"]), t: "Tolvtaktersblues i G. Les rutene som en tekst, fra venstre mot høyre. Hver rute er én takt med fire slag." },
    { eks: "Sangeren synes G er for lavt og vil ha bluesen i C. Hvilke tre akkorder trenger bandet?", los: ["Akkordene bygger på tone nummer 1, 4 og 5 i skalaen. I G-dur er de G, C og D. Det stemmer med ruta over.", "Tell i C-dur: 1 C, 2 D, 3 E, 4 F, 5 G.", "De tre akkordene er C7, F7 og G7.", "Bytt dem inn i det samme mønsteret: C7 F7 C7 C7 | F7 F7 C7 C7 | G7 F7 C7 G7. Det er akkordene i «Mandagsblues»."] },
    ...sang("baklysblues", { t: "Tolv takter: Tell dem mens du synger. Akkordene er G7, C7 og D7.", gjor: "1. Lær akkordrekka utenat: G7 – C7 – G7 – G7 – C7 – C7 – G7 – G7 – D7 – C7 – G7 – D7.\n2. La trommene spille svingt, med backbeat på 2 og 4.\n3. Syng begge versene. I de tomme taktene svarer en gitar, et munnspill eller en stemme.\n4. Den siste akkorden, D7, drar dere tilbake til takt 1. På siste runde slutter dere på G7." }),
    `### De som tente gnisten

**Sister Rosetta Tharpe** spilte gospel på elgitar fra slutten av 1930-årene, både i kirker og på nattklubber. Hun brukte vreng og soloer lenge før noen kalte det rock. **Big Mama Thornton** sang inn «Hound Dog» i 1952, flere år før Elvis. **Little Richard** hamret på pianoet så det spratt. **Chuck Berry** skrev om skole og biler og la gitarriffet foran i «Johnny B. Goode» (1958).

I USA solgte platebransjen svart og hvit musikk på hver sin liste. Hvite artister som spilte inn svarte artisters låter, tjente ofte mye mer enn dem som hadde laget dem. **Elvis Presley** var en fantastisk sanger, og han fortalte selv hvem han hadde lært av. Men lenge var det han som fikk nesten hele æren.`,
    { f: F.bilde("rocknroll", { navn: true }), t: "Rock 'n' roll i 1950-årene. Klangen: elgitar, piano, saksofon, og backbeat på 2 og 4." },
    `### Slik høres rock ut

- **Backbeat** på skarptromma.
- **Riff**, ofte på vreng gitar.
- **Kraftakkorder** med bare grunntone og kvint. De skrives A5, D5 og E5. A5 er A og E, D5 er D og A, og E5 er E og H. Uten ters er de verken dur eller moll, og med mye vreng skurrer de mindre enn hele akkorder.
- Sang som kan være både skrik og hvisking.`,
    { f: F.noter("A2:.5 A2:.5 C3:.5 D3:.5 r:.5 D3:.5 C3:.5 A2:.5 | A2:.5 A2:.5 C3:.5 D3:.5 E3:.5 D3:.5 C3", { takt: "4/4", nokkel: "f", b: 560, maks: 600, navn: true }), t: "Et rockeriff i a-mollpentaton, laget til denne boka. Spill det på bass eller på de dypeste tangentene." },
    `### Etter 1960

**The Beatles** fra Liverpool begynte med å spille amerikansk rock på klubber. Så brukte de studio som et instrument og fylte platene med strykere, sitar og bånd som gikk baklengs. Omkring 1970 gjorde **Black Sabbath** og andre rocken tung og mørk, og **heavy metal** var født. Få år seinere ville **punken** gjøre det motsatte: tre akkorder, høyt tempo, ferdig på to minutter. «Du kan også», var budskapet.

### Rock i Norge

De første norske rockeplatene kom i 1958. I 1980-årene sang de mest kjente bandene på norsk. *DumDum Boys*, *deLillos*, *Jokke & Valentinerne* og *Raga Rockers* blir kalt **de fire store**. Åge Aleksandersen sang på trønderdialekt, og Mari Boine satte rock sammen med joikens måte å synge på og tekster på nordsamisk. I 1985 ble **a-ha** verdenskjent med «Take On Me».`,
    { visste: "Lyden på en rockekonsert kan ligge over 100 desibel. Da kan hørselen ta skade på få minutter. Ørepropper for musikk tar ned alt like mye, så du hører fortsatt låta. Proffene bruker dem alltid." },
    ...sang("oh_freedom", { t: "Frihetssang fra tida etter den amerikanske borgerkrigen. Den ble tatt opp igjen i borgerrettskampen i 1950- og 1960-årene.", deler: [[1, 8], [9, 12], [13, 16]], gjor: "1. Hør på teksten først. Den som synger, vil heller dø enn å være slave. Syng den ikke som en munter sang.\n2. Én synger «Oh, freedom» alene. Alle svarer.\n3. Legg til kontrabass eller elbass på D, G og A.\n4. Snakk om det: Hvilke sanger bruker folk i dag når de vil si fra om noe?" }),
    `### Hvilket år?

Teo har lagt programmet foran seg. *Lørdag 17. oktober.* Det mangler årstall.

– Det kan vi regne ut, sier han.

17. oktober var en lørdag i 1981, 1987, 1992 og 1998. Så ser de på alt de har funnet hittil. Brevet fra J. Lappen på loppemarkedet. Mannen bak bordet.`,
    { tenk: "Hvilket år skulle låta spilles? Bruk minst to spor fra tidligere i boka, og forklar hvorfor de tre andre årene ikke går.", svar: "1987. I brevet sto det at Kim sang a-ha på bussen, og a-ha slo gjennom i 1985. Da er 1981 for tidlig. Klubben Kjelleren stengte i 1990, så 1992 og 1998 er for seint.", linjer: 3 },
    `– Da er de i femtiåra nå, sier Alma. – De kan jo bo rett borti gata her.

Samme kveld ringer telefonen til Eskil.

– Hei, sier en stemme. – Det er Toni.`
  ], oppg: [
    O(1, "Hvilke tre akkorder trenger du til tolvtaktersblues i G?", "", "G7, C7 og D7 (eller bare G, C og D)"),
    O(2, "Koble: 1 punk 2 heavy metal 3 rock 'n' roll. a) tung, vreng gitar omkring 1970 b) korte, raske låter med få akkorder c) 1950-årene, blues med backbeat", "", "1b, 2a, 3c"),
    O(3, "Skriv et bluesvers på tre linjer om noe irriterende som ikke er farlig. Linje 1 og 2 skal være like, og linje 3 skal rime.", "", "For eksempel: Glidelåsen satt seg fast, og jeg sto der som en tosk. / Ja, glidelåsen satt seg fast, og jeg sto der som en tosk. / Så spiste jeg lunsj i jakka, og svettet som en torsk.", { linjer: 3 }),
    O(4, "Sett den riktige akkorden i de tomme rutene i en tolvtaktersblues i A: A7 – D7 – A7 – A7 – D7 – ? – A7 – ? – E7 – D7 – A7 – ?", "", "D7, A7 og E7. Mønsteret er det samme som i «Baklysblues», flyttet ett helt trinn opp: G7 blir A7, C7 blir D7 og D7 blir E7."),
    O(5, "«Elvis fant opp rocken.» Skriv et svar på fire–fem linjer. Bruk minst tre navn fra teksten.", "", "Svarene varierer. Få med at svarte artister som Sister Rosetta Tharpe, Big Mama Thornton, Little Richard og Chuck Berry var der før eller samtidig, at platebransjen skilte mellom svarte og hvite, og at Elvis var viktig, men ikke først.", { linjer: 5 })
  ] }
  ], sam: ["Romantikken varte omtrent fra 1820 til 1900: store orkestre, sterke følelser, natur og folkemusikk.", "Programmusikk skildrer noe uten ord. Rubato er å strekke og skynde på tempoet.", "Jazzen vokste fram blant svarte musikere i New Orleans: tema, soloer, tema.", "Walking bass har én tone på hvert slag, og swing har lange og korte åttedeler.", "Rocken kommer fra blues, rhythm and blues og gospel. Tolvtaktersblues har tre akkorder.", "«Fire på gulvet» skulle spilles lørdag 17. oktober 1987, på et tomt gulv på 4 x 4 meter."] }
]; }];
