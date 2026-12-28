/* Musikk 7, kapittel 2: Andre uke. Fra middelalder til dansegulv. Rammen og løsningen står øverst i musikk-7.js */
BOKER["musikk-7"].mer = [...(BOKER["musikk-7"].mer || []), () => {
const { forlop, S, GUL, FARGE, SVAK, PAPIR, P, C, R, G, TX, strek, pil, fig, seri, flate, instr, stykke, nummer, partitur, sjakt, byste, sang, O, liten, skjema, tomme, RAP, GROOVE } = BOKER["musikk-7"].v();
// Rappen i ruter: én linje er en takt, og hver kolonne er et slag
const raptab = () => [["", "1", "2", "3", "4"],
  ["1", "**Jeg** skulle", "**ba**re én", "**dør** bort i", "**dag**, men"], ["2", "**hei**sen har", "**ryt**me i", "**hvert** eneste", "**drag**. Den"], ["3", "**brem**ser og", "**skrat**sjer, den", "**hak**ker og", "**ler**. E-"], ["4", "**tas**jer går", "**fort**, men jeg", "**vil** ha litt", "**mer**."],
  ["5", "**Kjel**ler og", "**loft** får den", "**sam**me slags", "**låt**."], ["6", "**No**en tar", "**trap**pa, og", "**no**en tar", "**båt**."], ["7", "**Sett** på en", "**sløy**fe, og", "**gjem** deg i", "**skjul**:"], ["8", "**Fi**re ak-", "**kor**der går", "**rundt** som et", "**hjul**."]];
// En løkke tegnet som en ring med fire felt
const ring = (navn, farge, tekst) => fig(300, 300, C(150, 150, 142, "#eef2fa", 2.4) + seri(4, i => { const a = -Math.PI / 2 + i * Math.PI / 2, b = a + Math.PI / 2, p = (r, v) => `${(150 + r * Math.cos(v)).toFixed(1)} ${(150 + r * Math.sin(v)).toFixed(1)}`, m = (a + b) / 2; return P(`M${p(136, a)}A136 136 0 0 1 ${p(136, b)}L${p(62, b)}A62 62 0 0 0 ${p(62, a)}Z`, farge[i], 2.4) + TX(150 + 99 * Math.cos(m), 158 + 99 * Math.sin(m), navn[i], { s: 30 }); }) + strek("M116 150a34 34 0 1 1 12 26", S, 4) + pil(131, 178, 121, 170, S, 4), tekst, 300);
return [
{ navn: "Andre uke: Seks etasjer, åtte hundre år", f: sjakt({ paa: 2 }), laer: ["å kjenne igjen musikk fra ulike tider", "hvordan gammel musikk lever videre i det du hører i dag", "hva opera, ballett og musikal har til felles", "hvor hiphop kommer fra, og hvordan du får ord til å sitte i takten", "hvordan elektronisk musikk er bygd"],
  inn: [
    `Mandag henger det et stort ark på veggen i musikkrommet. Mio har tegnet heissjakta. Etasjene står i rekkefølge, eldst nederst.

«Vi har et problem», sier Tobias. Han har skrevet begynnelsen av manuset. «Heisføreren åpner døra i første etasje. Det er middelalder. Og så? Hvordan skal folk *høre* at det er middelalder?»

Det er denne uka handler om. Hver tid har sin egen lyd.`,
    { les: "Fra manuset, side 1", tekst: "*Scenen er mørk. En heis lyser. HEISFØREREN står inne i den i uniform.*\n\nHEISFØREREN: Første etasje! Stein, stearin og sørgelige sanger. Skal noen av? Nei? Godt.\n\nSTEMME UTENFRA: Kan vi komme inn?\n\nHEISFØREREN: Fullt!\n\n*Heisen er helt tom.*", av: "Tobias, 7A" }
  ],
  del: [
  { navn: "Tidslinja: hør hvilken tid det er", ferd: ["mu7-tidslinje"], antall: [1, 1, 1, 1, 1], inn: [
    `Mennesker har laget musikk lenger enn noen har skrevet. De eldste fløytene vi har funnet, er rundt 40 000 år gamle. De er laget av fugleknokler og mammuttenner. Hvordan melodiene gikk, vet ingen.

Når vi deler musikkhistorien i Europa inn i perioder, gjør vi det for å holde orden. Ingen våknet en morgen og sa at nå begynner barokken. Årstallene er omtrentlige, og periodene går over i hverandre. De handler mest om musikk som ble *skrevet ned*, og det var musikken til kirken, kongene og de rike. Det folk sang når de arbeidet og danset, har vi mye mindre igjen av.`,
    { f: F.musikktid({ fra: "middelalder", til: "naa", per: 5 }), t: "Musikk i Europa og USA fra middelalderen til i dag." },
    `### Middelalderen, ca. 800–1400

I kirkene sang munker og nonner **gregoriansk sang**: én melodi, ingen akkorder, ingen fast puls. Rundt år 1000 begynte de å skrive notene på linjer. Det var en stor oppfinnelse. Nå kunne en sang reise uten at noen måtte synge den for deg.

Abbedissen **Hildegard av Bingen** (1098–1179) skrev 77 sanger som fortsatt blir sunget. Utenfor kirken fantes det spillemenn med fløyte, fele, harpe og sekkepipe, og folk danset trolig i ring til lange fortellinger, **ballader**.

### Renessansen, ca. 1430–1600

Flere stemmer flettes inn i hverandre, og alle er like viktige. **Lutten** er populær. Notene kan trykkes, så musikken sprer seg fort. I 1568 ga **Maddalena Casulana** ut en egen samling sanger i Venezia. Hun regnes som den første kvinnen i Europa som fikk det til.

### Barokken, ca. 1600–1750

Musikken får en jevn motor som sjelden stopper, og melodiene er fulle av pynt. **Cembaloet** knitrer under. Det låter helt likt om du slår hardt eller mykt på tangenten, fordi strengene blir *plukket*. Operaen blir født. Bach, Vivaldi og Händel hører til her. Det gjør også **Élisabeth Jacquet de La Guerre**, som spilte for kong Ludvig 14. da hun var barn, og skrev en opera i 1694.

### Klassisismen, ca. 1770–1820

Melodiene blir klare og lette å huske, ofte fire takter fram og fire takter tilbake. Orkesteret får fast form, og pianoet tar over for cembaloet. Nå kan man spille både svakt og sterkt på samme tangent. Haydn, Mozart og Beethoven skrev mye av musikken. **Maria Anna Mozart** var like berømt som broren Wolfgang da de turnerte som barn. Som voksen fikk hun ikke fortsette, for det var ikke regnet som passende for en kvinne.

### Romantikken, ca. 1820–1900

Nå skal musikken fortelle om store følelser, natur og eventyr. Orkestrene vokser, og forskjellen mellom svakt og sterkt blir enorm. **Clara Schumann** var en av de mest kjente pianistene i Europa. **Fanny Hensel** skrev over 460 verk, men noen av dem ble gitt ut under navnet til broren. I Norge skrev Edvard Grieg og **Agathe Backer Grøndahl**.

### Etter 1900

Lyd kan tas opp og sendes på radio. Da kan en musiker i New Orleans bli kjent i Oslo. Afroamerikanske musikere skaper **blues** og **jazz**, og derfra vokser rock, soul, funk og hiphop. Komponister prøver ut nye lyder. I 1952 skrev **John Cage** «4′33″», der musikeren sitter helt stille i fire minutter og 33 sekunder. Musikken er det du hører i rommet imens.`,
    { tab: [["Hører du …", "… så gjett på"], ["én melodi uten akkorder, i et rom med mye klang", "middelalder"], ["lutt og mange like viktige stemmer", "renessanse"], ["cembalo, jevn motor og mye pynt", "barokk"], ["klar melodi, svake og sterke steder etter tur", "klassisisme"], ["stort orkester og store følelser", "romantikk"], ["saksofon, skjeve åttedeler og solo", "jazz"], ["vrengt gitar og tung skarptromme på 2 og 4", "rock"], ["faste mønstre laget av maskiner", "elektronisk"]], t: "Slik kan du høre hvilken tid det er. Det finnes alltid unntak." },
    { eks: "Du hører et stykke: Et cembalo og to fioliner spiller raske, jevne toner. Melodien har mange små triller. Styrken skifter brått. Hvilken tid?", los: ["**Instrumentene:** Cembalo peker mot tiden før pianoet, altså før ca. 1770.", "**Rytmen:** Jevne toner uten pause er typisk for barokken.", "**Melodien:** Triller er pynt. Det passer også.", "**Sjekk mot noe annet:** Renessansen passer dårligere, for der er sang og lutt vanligere. Svaret blir **barokk**."] },
    ...sang("draumkvedet", { akk: false, gjor: "Draumkvedet er en ballade fra middelalderen. Olav Åsteson sovner julekvelden og våkner ikke før trettende dag jul. Da forteller han hva han har sett i drømmen. Folk i Telemark har sunget den i mange hundre år, og på 1840-tallet skrev noen den ned.\n\n1. Uttal ordene slik de står. *Lyde* betyr lytte, og *svevnen* er søvnen.\n2. Syng uten instrumenter. Å synge på denne måten heter å **kvede**.\n3. Følg teksten, ikke en trommemaskin. Dere kan dvele på et ord som er viktig.\n4. Én kveder et vers. De andre holder D som bordun, hvis dere vil prøve det." }),
    ...sang("jesus_bleibet", { gjor: "Dette er av **Johann Sebastian Bach**, fra en kantate han framførte i Leipzig i 1723. En kantate er et stykke for kor og orkester. Her er det fiolinene som spiller. Mellom linjene deres synger koret en langsom salme.\n\n1. Takten er 9/8: tre slag, og hvert slag er delt i tre. Tell «en-og-så, to-og-så, tre-og-så».\n2. Finn motoren: Åttedelene stopper nesten aldri. Det er typisk for barokken.\n3. Én spiller melodien sakte. En annen spiller bare grunntonen til akkorden på hvert slag.\n4. Noen synger «å» på lange toner, G eller D, som koret ville gjort." }),
    ...sang("gymnopedie", { gjor: "Stykket er fra 1888. Erik Satie ville ha musikk som var enkel og rolig, mens andre skrev for hundre musikere.\n\n1. Spill bass og akkord først: bassen på 1 og akkorden på 2.\n2. Legg melodien oppå, helt svakt.\n3. Prøv stykket i dobbelt tempo. Hva mister det?", t: "Gymnopédie nr. 1. Hør hvor lite som skjer, og hvor mye plass hver tone får." }),
    { visste: "Ordet *klassisk* brukes om to ting. I dagligtale mener vi all kunstmusikk fra gammel tid. I musikkhistorien er *klassisismen* bare perioden rundt Haydn, Mozart og Beethoven, omtrent 50 år." }
  ], oppg: [
    O(1, "Sett periodene i riktig rekkefølge: *romantikk, middelalder, klassisisme, barokk, renessanse*.", "Middelalder, renessanse, barokk, klassisisme, romantikk.", { linjer: 1 }),
    O(2, "Hvorfor var det viktig at noen begynte å skrive noter på linjer?", "Da kunne en sang læres nøyaktig av folk som ikke hadde hørt den. Musikken kunne reise og bli bevart.", { linjer: 2 }),
    O(3, "Hvilke instrumenter ville du valgt til en scene fra hver av disse tidene? Velg to til hver.\n\na) middelalder\n\nb) barokk\n\nc) romantikk", "For eksempel: a) fløyte, harpe, sekkepipe b) cembalo, fiolin c) stort strykeorkester, piano", { linjer: 3 }),
    O(4, "Vi vet mye om musikken i slott og kirker fra middelalderen, og lite om det bønder og fiskere sang. Hvorfor er det slik? Hva betyr det for historien vi forteller?", "Kirken og de rike kunne skrive og hadde råd til bøker. Folks sanger ble lært fra munn til øre. Da kan vi komme til å tro at det var lite musikk blant vanlige folk, selv om det ikke stemmer.", { linjer: 4 }),
    O(5, "Maria Anna Mozart, Fanny Hensel og Clara Schumann levde i en tid da kvinner sjelden fikk ha musikk som yrke. Finn ut mer om en av dem, og skriv fem setninger om hva hun fikk til, og hva som stoppet henne.", "Svaret er ditt. Skriv hvor du har funnet opplysningene, og sjekk årstallene to steder.", { linjer: 6 })
  ] },

  { navn: "Arven: gammel musikk i nye låter", ferd: ["mu7-arv"], antall: [1, 1, 1, 1, 1], inn: [
    `Sverre øver på Pachelbels kanon hjemme. Åtte basstoner går om og om igjen, mens fiolinene klatrer over. Storesøsteren stikker hodet inn. «Er det den sangen fra radioen?»

Det er det, på en måte. **Johann Pachelbel** (1653–1706) skrev «Kanon i D» rundt 1690. Over tre hundre år senere bruker artister den samme akkordgangen. Du kan høre den i «Memories» med Maroon 5 og i «Graduation (Friends Forever)» med Vitamin C.

Det er minst seks måter å bruke gammel musikk på:`,
    { tab: [["Måte", "Hva det er", "Eksempel"], ["Samme akkorder", "Akkordrekka lånes, melodien er ny", "Tolvtaktersblues i «Hound Dog» og «I Got You»"], ["Samme bassgang", "Bassen lånes eller etterlignes", "«Good Times» (Chic) i «Rapper’s Delight»"], ["Samme melodi", "Gammel melodi får ny tekst eller ny drakt", "Folketoner i rock og pop"], ["**Cover**", "Noen spiller inn hele låta på nytt", "En ny artist synger en gammel hit"], ["**Remiks**", "Samme opptak settes sammen på nytt", "En klubbversjon av en ballade"], ["**Sampling**", "En bit av selve opptaket brukes i en ny låt", "Trommene i «Amen, Brother»"]] },
    ...sang("pachelbel_kanon", { gjor: "1. Gruppe 1 spiller bare bassen: D, A, H, Fiss, G, D, G, A. Én tone på hvert andre slag, om og om igjen.\n2. Gruppe 2 spiller akkordene: D, A, Hm, F#m, G, D, G, A.\n3. Gruppe 3 spiller melodien.\n4. Når den sitter, lager dere en ny melodi over de samme åtte bassene. Bruk tonene i akkordene på hvert slag.", t: "Begynnelsen av melodien. I originalen spiller tre fioliner det samme etter hverandre, med to takters mellomrom." }),
    `### Sju sekunder

I 1969 ga soulbandet The Winstons ut låta «Amen, Brother». Midt i låta spiller trommeslageren **Gregory Coleman** alene i omtrent sju sekunder. I 1980-årene begynte hiphop-produsenter å kopiere de sju sekundene. Senere ble de saktet ned, speedet opp og hakket i biter, og hele sjangere som jungle og drum and bass vokste ut av dem. «Amen break» er brukt i tusenvis av låter.

Coleman fikk aldri betalt for det. Det sier noe viktig: Et opptak tilhører noen, også når det er kort.`,
    { feil: "«Det er lov å bruke noen få sekunder av en låt uten å spørre.»", rett: "Det finnes ingen slik regel. Skal du bruke et opptak i noe du legger ut, må du ha lov fra både dem som laget låta, og dem som laget opptaket. En vanlig akkordrekke kan du derimot bruke fritt." },
    `### Fra seteren til finalen

I 2024 representerte bandet **Gåte** Norge i Eurovision Song Contest med «Ulveham». Sangen begynner med en gammel **kulokk**, rop som ble brukt for å få kyrne hjem fra beite. Under ligger elgitar og synth. Slik musikk høres både tusen år gammel og helt ny ut.

Å låne er vanlig. Men det er forskjell på å låne og å ta. Tenk gjennom disse spørsmålene: *Hvem laget dette først? Er noen spurt? Får de navnet sitt med? Er det brukt med respekt?*

For arven har også en vond side. Mye av den musikken vi hører mest i dag, bygger på det slavebundne afrikanere og etterkommerne deres skapte i USA. Lenge fikk mange av dem verken navn på plata eller penger, mens hvite artister ble rike på de samme låtene.`,
    { eks: "Lytt til en popballade du kjenner. Kan den ha arvet noe fra Pachelbel?", los: ["**Finn bassen.** Syng med på den laveste stemmen og hør om den gjentar seg.", "**Tell.** Hvor mange akkorder er det før den begynner på nytt? Pachelbel har åtte.", "**Sammenlign gangen.** Går den litt ned for hvert hopp, som D, A, H, Fiss?", "**Konkluder forsiktig:** «Akkordene ligner» er riktig å si. «De har stjålet den» er det ikke, for en akkordrekke eier ingen."] },
    ...sang("varmlandsvisan", { deler: [[1, 16], [17, 28]], oversatt: true, gjor: "Dette er en svensk folkemelodi. Hør så på «Moldau» av den tsjekkiske komponisten Bedřich Smetana (1874). Hovedtemaet ligner så mye at mange blir overrasket. Smetana bodde i Sverige i flere år, men slike melodier fantes mange steder i Europa.\n\n1. Syng visa rolig. Den går i to.\n2. Finn det første stedet melodien klatrer oppover. Tegn formen med fingeren i lufta.\n3. Nynn begynnelsen, og hør om «Moldau» gjør det samme." }),
    { gjor: "Velg en gammel melodi dere kan. Bytt ut bare **én** ting om gangen, og spill den for noen etter hver runde:\n\n- Nytt tempo: halvparten så fort.\n- Ny beat: tramp på 1 og 3, klapp på 2 og 4.\n- Ny tekst: skriv fire nye linjer.\n\nNår slutter de andre å kjenne igjen sangen? Skriv det ned.", navn: "Hvor mye kan du endre?" }
  ], oppg: [
    O(1, "Hva heter det?\n\na) Du spiller inn en låt som en annen har gjort kjent.\n\nb) Du bruker en bit av et opptak i din egen låt.", "a) cover b) sampling"),
    O(2, "Hvor mange år er det mellom Pachelbels kanon (ca. 1690) og «Memories» (2019)?", "Omtrent 329 år."),
    O(3, "Tre venner har laget hver sin låt. Hvem må spørre om lov før låta legges ut?\n\na) Ida bruker akkordene C – G – Am – F.\n\nb) Omid bruker fire sekunder av et trommeopptak fra 1974.\n\nc) Sol har laget egen melodi til et dikt av en forfatter som lever.", "Omid (opptaket tilhører noen) og Sol (diktet tilhører forfatteren). Ida kan bruke akkordene fritt.", { linjer: 2 }),
    O(4, "Synes du det er greit å gjøre en gammel kulokk om til en rockelåt? Skriv ett argument for og ett argument mot, og si hva du mener.", "For: Flere får høre den, og den lever videre. Mot: Noe av det opprinnelige kan bli borte eller misforstått. Mange svar er gode hvis de er begrunnet.", { linjer: 5 }),
    O(5, "Lag en stamtavle for en låt du liker. Skriv låta nederst og minst tre eldre ting den har arvet noe fra, for eksempel en rytme, et instrument, en form eller en sjanger.", "For eksempel: poplåt fra i dag, fire på gulvet fra disco, disco fra soul og funk, soul fra gospel. Skriv hva som er arvet på hver strek.", { linjer: 5 })
  ] },

  { navn: "Scenens musikk: opera, ballett og musikal", km: "KM13725 KM13721 KM13729", inn: [
    `«Hva er egentlig forskjellen på en opera og en musikal?» spør Linnea.

«I opera synger de også når de ber om saltet», sier Gudveig.

Alle tre formene forteller historier på en scene med musikk. De er bare vokst fram på hvert sitt sted.`,
    { tab: [["", "Opera", "Ballett", "Musikal"], ["Forteller med", "sang nesten hele veien", "dans, uten ord", "sang, dans og snakk"], ["Begynte", "i Italia rundt 1600", "ved hoffet i Italia og Frankrike", "i USA og England fra slutten av 1800-tallet"], ["Lyden", "store stemmer uten mikrofon", "orkester", "band eller orkester, mikrofoner"], ["Kjent eksempel", "«Carmen» (1875)", "«Svanesjøen» (1877)", "«West Side Story» (1957)"]] },
    `I alle tre har musikken faste oppgaver:

- **Ouverturen** spilles før teppet går opp. Den lar oss høre litt av melodiene som kommer.
- Et **tema** kan høre til en person. Hører vi det, vet vi hvem som er på vei.
- Sangene kommer der følelsene blir for store til å snakke. I en god musikal er noe *forandret* når sangen er slutt.
- **Finalen** samler alt. Ofte er hele ensemblet på scenen.`,
    ...sang("toreador", { gjor: "Sangen er fra «Carmen» av **Georges Bizet**. En tyrefekter kommer inn og skryter av seg selv. Hør hvor stramt og stolt rytmen går.\n\n1. Marsjer på stedet mens dere synger melodien på «pa».\n2. Bli svakere og svakere, som om han går vekk fra scenen.\n3. Lag deres egen skrytesang til heisføreren med den samme rytmen.\n\nPremieren i Paris i 1875 ble ingen suksess. Bizet døde tre måneder senere og fikk aldri vite at «Carmen» ble en av verdens mest spilte operaer." }),
    { gjor: "Lag et tema på fire toner til heisføreren. Han er sta og litt redd, men han er ikke slem. Bruk tonene C, D, E, G og A.\n\nSpill temaet på fire måter: når han er stolt, når han er redd, når noen lurer ham, og når han til slutt går ut av heisen. Tonene er de samme. Du skal bare forandre tempo, styrke og hvor lange tonene er.", navn: "Heisførerens tema", f: tomme(1), bred: true },
    `Gruppe 2 er først ferdig med refrenget sitt. Sverre har øvd inn et bukk som er så dypt at brillene faller av.`,
    { ...nummer(2, "Kam og krøller"), t: "Barokkdansen til gruppe 2, i D-dur. Fløyta eller fiolinen kan pynte med triller på de lange tonene." },
    { gjor: "1. Spill eller syng jevnt, som en motor. Tempoet er 92.\n2. Hold tonene korte og lette. På cembalo dør tonen fort.\n3. Spill de fire første taktene sterkt og de fire neste svakt. Skift brått.\n4. Gå på tå på hvert slag, og bukk i takt 8.", navn: "Slik gjør dere" }
  ], oppg: [
    O(1, "Hvilken form er det? Skriv *opera, ballett* eller *musikal*.\n\na) Historien fortelles uten ord.\n\nb) Skuespillerne snakker, synger og danser.\n\nc) Nesten alt blir sunget, og sangerne bruker ikke mikrofon.", "a) ballett b) musikal c) opera"),
    O(3, "Hvorfor kan det være lurt å la publikum høre bruddstykker av sangene i ouverturen?", "Da kjenner de igjen melodiene når de kommer, og stemningen er satt før handlingen begynner.", { linjer: 2 }),
    O(5, "«West Side Story» bygger på «Romeo og Julie» fra 1590-årene, men foregår i New York på 1950-tallet. Velg et eventyr eller en gammel historie, og skriv hvordan du ville flyttet den til i dag. Hva slags musikk ville hver gruppe hatt?", "Et godt svar beholder konflikten i den gamle historien, og musikken hjelper oss å skille gruppene.", { linjer: 6 })
  ] },

  { navn: "Hiphop: rim, flow og en fest i Bronx", ferd: ["mu7-hiphop"], antall: [1, 1, 1, 1, 1], inn: [
    `11. august 1973 leide **Cindy Campbell** festlokalet i boligblokka si i Bronx i New York. Hun ville tjene penger til skoleklær. Broren hennes, **DJ Kool Herc**, spilte plater. Han hadde sett at folk danset villest når bare trommene spilte. Det stedet i låta kalles **breaket**, og det var over på få sekunder. Med to like plater på to platespillere kunne han la breaket gå om og om igjen.

Den festen regnes som starten på **hiphop**. De som skapte den, var mest unge svarte og latinamerikanere. De hadde lite penger, og bydelen deres var full av utbrente hus. De brukte det de hadde: plater, stemmer, gulv og vegger.`,
    { f: F.bilde("hiphop", { navn: true, anim: false, maks: 560 }), t: "Hiphop i Bronx på 1970-tallet." },
    `Hiphop har fire elementer:

- **DJ-en** spiller og blander plater og **skratsjer**: drar plata fram og tilbake under stiften.
- **MC-en** rapper.
- **Breaking** er dansen.
- **Graffiti** er bildene.

I 1979 fikk plateprodusenten **Sylvia Robinson** satt sammen en gruppe som spilte inn «Rapper’s Delight». Låta gjorde rap kjent i hele verden. **MC Sha-Rock** i gruppa Funky 4 + 1 var en av de første kjente kvinnelige rapperne.

### Beaten

En hiphopbeat går ofte i 60 til 100 slag i minuttet. Skarptromma ligger på 2 og 4. Basstromma kommer gjerne litt *utenom* slagene, og da begynner det å gynge.`,
    { f: F.trommer({ hihat: GROOVE[5].hihat, skarptromme: GROOVE[5].skarptromme, basstromme: GROOVE[5].basstromme }, { spill: true, bpm: 90, tall: true }), t: "Beaten til gruppe 5, i 90 slag i minuttet. Basstromma har ett slag på eneren og to som ligger mellom slagene." },
    `### Rim og flow

**Enderim** kommer på slutten av linjene: *dag – drag*. **Innrim** kommer inni linja: *hakker og sprakker*. Noen rapper rim som er flere stavelser lange.

**Flow** er hvordan ordene ligger i takten. Du kan være rett på slagene, komme mellom dem eller fylle opp med mange raske stavelser. Et vers er ofte 16 takter.

Tobias er ferdig med refrenget. I tabellen er hver linje en takt, og hver kolonne er et slag. De tykke bokstavene ligger rett *på* slaget. Siste stavelse på linje 3 hører til ordet på linje 4. Den kommer som en **opptakt**, rett før eneren.`,
    { tab: raptab(), t: "Nr. 5: En dør bort i dag. Akkorder: Am, F, C, G, to ganger. Laget til Skolen." },
    { f: F.lyd(stykke(5).st, { t: "Hør beaten", sakte: true }) },
    { gjor: "1. Tramp pulsen. Si bare de tykke stavelsene, én på hvert slag.\n2. Legg til resten av ordene uten å endre tempo.\n3. Øv i 70, så i 80, så i 90.\n4. Én rapper. To beatbokser: «boots» for basstromma og «katt» for skarptromma. Én gjentar det siste ordet på hver linje. Det heter {en:ad-lib}.\n5. Bytt ut to av linjene med deres egne. Tell slagene: Det må være fire i hver linje.", navn: "Slik gjør dere" },
    { eks: "Linja «Jeg har egentlig ikke noen idé om hva jeg skal si nå» er for lang til fire slag. Gjør den kortere uten å miste meningen.", los: ["**Finn ordene som bærer meningen:** *ikke, idé, si*.", "**Stryk fyllord:** egentlig, noen, nå.", "**Prøv på slagene:** *Jeg **har** ikke **peil** på hva **jeg** skal **si**.* Det er fire slag.", "**Les høyt i takt.** Må du skynde deg, stryker du ett ord til."] },
    `### Dansen

**Breaking** begynner ofte stående med **toprock**, går ned på gulvet i **footwork**, eksploderer i **power moves** der kroppen roterer, og ender i en **freeze**. To dansere utfordrer hverandre i en **battle**. Man svarer med dans. Sommeren 2024 var breaking med i OL i Paris, der **Ami** fra Japan og **Phil Wizard** fra Canada vant gull.

### Til Norge på film

I 1984 gikk filmen «Beat Street» på norske kinoer. Ungdom la papp på asfalten og prøvde trinnene. De første norske rapperne brukte engelsk. Tidlig på 2000-tallet rappet Tungtvann på nordnorsk og Side Brok på sunnmørsdialekt, og flere fulgte etter. **Karpe** ble Årets spellemann i 2010 og en gang til i 2022.

En rapper forteller med sin egen stemme. Derfor passer dialekten din også.`,
    { snakk: "«Vi satt på Kino Tømmerhavn i 1984 og så den filmen tre kvelder på rad», sier Gudveig. «Jeg var maskinist, så jeg måtte.»\n\nSpør en voksen dere kjenner: Hvilken musikk kom som et sjokk da de var unge? Hva sa de voksne?" }
  ], oppg: [
    O(1, "Hva heter de fire elementene i hiphop?", "Rap (MC), DJ-ing, breaking og graffiti.", { linjer: 1 }),
    O(2, "Finn enderim til *heis, dør* og *tak*. Finn to til hvert ord.", "For eksempel: heis – reis, beis; dør – før, smør; tak – bak, sak.", { linjer: 2 }),
    O(3, "En rapper har 16 takter i 80 slag i minuttet. Taktarten er 4/4. Hvor mange sekunder varer verset?", "16 · 4 = 64 slag. 64 : 80 = 0,8 minutter, altså 48 sekunder.", { linjer: 2 }),
    O(4, "Skriv to linjer om skoleveien din. De skal rime, og hver linje skal ha fire slag. Sett strek under stavelsene som ligger på slagene.", "Sjekk ved å trampe pulsen mens du leser. Det skal ligge nøyaktig én understreket stavelse på hvert tramp.", { linjer: 4 }),
    O(5, "Hiphop ble til blant ungdommer som ikke hadde råd til instrumenter eller plass på scenen. Forklar hvordan mangelen på penger formet musikken, og finn et annet eksempel der noen har laget kunst av det de hadde.", "Platespillere ble instrument, gulv ble scene og vegger ble lerret. Et annet eksempel er stålpanna fra Trinidad, laget av oljefat.", { linjer: 5 })
  ] },

  { navn: "Elektronisk musikk: laget av strøm", ferd: ["mu7-elektronisk"], antall: [1, 1, 1, 1, 1], inn: [
    `Mio sitter i trappa bak scenen med telefonen og ett øre fritt. «Hør», sier hen. Fire toner går rundt. Så legger hen på et klapp. Så forsvinner bassen, og alle kjenner at noe er på vei.

I elektronisk musikk lages lyden av strøm. En **synthesizer** får strømmen til å svinge, og en høyttaler gjør svingningene om til lyd. Formen på svingningen bestemmer klangen: En myk bølge låter rundt, som å plystre. En firkantet bølge låter hult, som et gammelt dataspill. En sagtannbølge er skarp og summer.`,
    { rad: ["sinus", "firkant", "sagtann"].map((b, i) => ({ f: fig(200, 120, R(0, 0, 200, 120, "#f4f7fd", 10, 2) + strek("M14 60H186", "#b9c2d6", 1.4) + (b === "sinus" ? strek("M16 60C30 10 46 10 58 60S88 110 100 60S130 10 142 60S172 110 184 60", FARGE[6], 5) : b === "firkant" ? strek("M16 60V26H58V94H100V26H142V94H184V60", FARGE[4], 5) : strek("M16 60L58 24V96L100 24V96L142 24V96L184 60", FARGE[5], 5)), ["Myk, rund bølge", "Firkantet bølge", "Bølge med skarpe tenner"][i], 200), t: ["Rund: mykt", "Firkant: hult", "Sagtann: skarpt"][i] })) },
    { f: F.lyder(["svev", "firkant", "sagtann"].map(i => ({ bpm: 90, spor: [{ n: "C4 E4 G4 C5:2", i, s: .5 }] })), { navn: ["Rund", "Firkant", "Sagtann"] }) },
    `### Saks, tape og skap

De første som laget elektronisk musikk, tok opp lyder på lydbånd, klippet båndet i biter med saks og limte det sammen i ny rekkefølge. Nordmannen **Arne Nordheim** arbeidet i et studio i Warszawa på 1960-tallet. **Delia Derbyshire** laget lyder til britisk radio og TV på samme tid. Den kjente musikken til serien «Doctor Who» satte hun sammen av bånd, én tone om gangen. I 1968 spilte **Wendy Carlos** inn musikk av Bach på en synthesizer som var stor som et skap.

### Et mønster som går i ring

En **sequencer** husker et mønster og spiller det om og om igjen. Et mønster som gjentas uten stopp, heter en **loop**, eller en sløyfe. Spilles tonene i en akkord én og én, heter det en **arpeggio**.

En loop har ingen egentlig begynnelse. Tenk på en klokke: Går du en hel runde fra 3 til 3, har du vært innom de samme tallene som om du begynte på 12. Likevel *føles* det annerledes, for øret tror at det første vi hører, er starten.`,
    { f: liten(ring(["1", "2", "3", "4"], ["#d8efef", "#fce9d3", "#ebe2f7", "#dff0e4"], "En ring delt i fire felt med tallene 1 til 4, og en pil som viser at mønsteret går rundt"), 260), t: "Fire takter i en loop. Etter 4 kommer 1 igjen, uansett hvor du hoppet på." },
    { gjor: "Fire personer står i ring. Hver har sin lyd: klapp, tramp, knips, «ts». Lyden går rundt ringen i jevn puls, om og om igjen.\n\nEn femte person går inn og ut av rommet. Hver gang hen kommer inn, sier hen hvem som *begynte* mønsteret. Får dere samme svar hver gang? Hva kan dere gjøre for at alle skal høre hvor starten er?", navn: "Hvor begynner ringen?" },
    `### Fire på gulvet

På 1970-tallet var klubbene i de amerikanske storbyene et sted der blant andre svarte og skeive kunne danse i fred. Musikken var **disco**, med basstromme på alle fire slag. Det kalles «fire på gulvet». I Chicago tok DJ-en **Frankie Knuckles** ideen videre med trommemaskiner. Klubben het The Warehouse, og musikken fikk etter hvert navnet **house**. I Detroit laget Juan Atkins, Derrick May og Kevin Saunderson **techno** midt på 1980-tallet.`,
    { f: F.trommer({ hihataapen: "..x...x...x...x.", klapp: "....x.......x...", basstromme: "x...x...x...x..." }, { spill: true, bpm: 120, tall: true }), t: "Fire på gulvet. Klappet ligger på 2 og 4, og hi-haten åpner seg midt mellom slagene." },
    { tab: [["Stil", "Slag i minuttet (omtrent)"], ["hiphop", "60–100"], ["tropisk house", "100–115"], ["house", "115–130"], ["techno", "120–150"], ["drum and bass", "160–180"]], t: "Tempoet er et godt spor når du skal gjette stilen." },
    `### Spenning og slipp

I dansemusikk er **oppbygging** og **drop** et av de viktigste virkemidlene. I oppbyggingen forsvinner bassen, trommene slår tettere, og et **filter** slipper gjennom mer og mer av lyden. Så blir det stille et lite øyeblikk. Droppet er stedet der bassen kommer tilbake. Det føles sterkt fordi du har *ventet* på det.

Norske artister har gjort seg bemerket: **Röyksopp** ga ut albumet «Melody A.M.» i 2001, **Kygo** gjorde den rolige varianten tropisk house kjent, og **Alan Walker** spiller for publikum over hele verden.`,
    { f: forlop([[2, "rolig"], [3, "mer"], [5, "tettere"], [6, "tettere"], [0, "stopp"], [8, "drop", FARGE[6]], [8, "", FARGE[6]], [7, "", FARGE[6]]]), t: "En vanlig oppbygging, tegnet som søyler." },
    { ...nummer(6, "Knapp for knapp"), t: "Refrenget til gruppe 6, i F-dur. Melodien har mye luft, så rytmen får plass." },
    { gjor: "1. Lag beaten med kroppen: tramp på alle slag, klapp på 2 og 4, og «ts» mellom slagene.\n2. Si teksten rytmisk først. Hver takt har to korte og en lang, og så er det pause.\n3. Legg på melodien.\n4. Ta bort trampene i de fire siste taktene. Hold helt stille på det siste slaget. Begynn på nytt med alt. Der har dere et drop.\n5. Vil dere lage dette digitalt, holder det med et gratis musikkprogram i nettleseren eller på telefonen.", navn: "Slik gjør dere" },
    `Fredag 13. november. «Er vi enige?» sier Linnea. Klassen nikker. Hun spør: *Må vi lage noe nytt til finalen?*

«Nei», sier Ragna.

Tobias setter seg ned på scenekanten. «Så den er ikke gjemt, og vi skal ikke lage den. Da må vi ha *hørt* den.»`,
    { tenk: "Tobias har skrevet i notatboka: *Vi har den. Den er ikke gjemt i huset. Vi skal ikke lage noe nytt.* Hva kan finalen da være? Skriv to forslag, og skriv hvordan klassen kan prøve om de stemmer.", linjer: 4, svar: "Her er det bra med flere forslag. Finalen kan for eksempel være laget av noe klassen har fra før: et av numrene, kortene eller ordene. Et forslag er godt når det går an å prøve det ut." }
  ], oppg: [
    O(1, "Hva heter det?\n\na) et mønster som gjentas uten stopp\n\nb) basstromme på alle fire slag\n\nc) tonene i en akkord spilt én og én", "a) loop (sløyfe) b) fire på gulvet c) arpeggio"),
    O(2, "En låt går i 170 slag i minuttet, og en annen går i 122. Hvilke stiler i tabellen passer?", "170: drum and bass. 122: house. Techno kan også stemme for den andre."),
    O(3, "En loop har mønsteret *A B C D*. Du begynner å lytte på C. Hvilken rekkefølge hører du de fire første?", "C D A B."),
    O(3, "Forklar hvorfor droppet virker sterkere når det er stille rett før.", "Stillheten gir kontrast og forventning. Øret har ventet på bassen, og da virker den kraftigere.", { linjer: 2 }),
    O(4, "Tegn et mønster for basstromme, klapp og hi-hat som du ville danset til. Skriv tempoet.", "Prøv det med kroppen. Fire slag på basstromma og klapp på 2 og 4 virker nesten alltid.", { bred: true, f: F.trommer({ hihat: "................", klapp: "................", basstromme: "................" }, { tall: true }) }),
    O(5, "Skriv en plan for et elektronisk stykke på 32 takter: Hva kommer inn hvor, hvor er oppbyggingen, og hvor er droppet?", "For eksempel: takt 1–8 trommer og bass, 9–16 melodi i tillegg, 17–23 oppbygging uten bass, 24 stopp, 25–32 drop med alt.", { linjer: 5 })
  ] }
  ], sam: ["Periodene i musikkhistorien går over i hverandre. Instrumenter, puls og pynt er gode spor når du skal høre hvilken tid det er.", "Ny musikk bygger på gammel. Akkorder kan alle bruke, men opptak og melodier må du ha lov til å låne.", "Opera, ballett og musikal forteller historier på hver sin måte.", "Hiphop ble til i Bronx i 1973. Flow er hvordan ordene ligger i takten.", "En loop går i ring. Oppbygging og drop virker fordi vi venter på noe."] }
]; }];
