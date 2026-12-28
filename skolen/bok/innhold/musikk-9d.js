/* Musikk 9, kapittel 4: musikkhistorie fra barokk til klubbmusikk. Rammen og svarene på gåten står øverst i musikk-9.js.
   Spor her: Bach skrev navnet sitt i toner, og Fanny Hensels sanger sto i brorens navn (4A). De fire formene, og hvordan en rull kan bli lest feil vei (4B). */
{
const { S, NATT, PAPIR, GUL, ROD, BLA, GRONN, LILLA, TURKIS, GRA, LYS, KOBBER, P, C, E, R, G, TX, strek, pil, fig, seri, O, sang, lagkart } = BOKER["musikk-9"].v;
const TOFF = { fra: "#fff" };
// Et orkester som prikker: hvor mange som spiller
const orkestre = () => { const felt = (x, t, n, f, aar) => R(x, 4, 204, 190, PAPIR, 10, 1.6) + seri(n, i => { const rad = i < 7 ? 0 : i < 18 ? 1 : i < 33 ? 2 : i < 52 ? 3 : 4, st = [0, 7, 18, 33, 52][rad], ant = Math.min([7, 11, 15, 19, 23][rad], n - st), v = Math.PI * (.08 + .84 * (ant > 1 ? (i - st) / (ant - 1) : .5)), r = 26 + rad * 16.5; return C(x + 102 - r * Math.cos(v), 132 - r * Math.sin(v), 4.6, f, 0); }) + P(`M${x + 92} 138h20v-10h-20Z`, S, 0) + TX(x + 102, 161, t, { s: 18 }) + TX(x + 102, 184, aar, { s: 17, v: 500 }); return fig(640, 198, felt(2, "Barokk", 16, BLA, "ca. 15–20") + felt(218, "Klassisisme", 28, GRONN, "ca. 25–35") + felt(434, "Romantikk", 72, ROD, "60–100"), "Tre orkestre tegnet som prikker rundt en dirigentplass. Barokk har omtrent 15 til 20 musikere, klassisisme 25 til 35 og romantikk 60 til 100"); };
const fireformer = () => { const L = [["Original", "F4 G4 E4 A4", BLA], ["Kreps", "A4 E4 G4 F4", ROD], ["Omvending", "F4 E4 G4 D4", GRONN], ["Krepsomvending", "D4 G4 E4 F4", LILLA]], h = { D: 0, E: 1, F: 2, G: 3, A: 4 }; return fig(640, 260, L.map(([n, t, f], i) => { const x = 4 + (i % 2) * 322, y = 4 + (i >> 1) * 128; return R(x, y, 310, 120, "#fffdf7", 10, 1.8) + TX(x + 12, y + 26, n, { s: 20, a: "start", f }) + t.split(" ").map((q, j) => R(x + 24 + j * 68, y + 98 - h[q[0]] * 11, 58, 17, f, 6, 1.6) + TX(x + 53 + j * 68, y + 92 - h[q[0]] * 11, q[0], { s: 17 })).join(""); }).join(""), "Fire former av samme motiv. Original: F G E A. Kreps: A E G F. Omvending: F E G D. Krepsomvending: D G E F"); };
const takter = l => { const n = l.reduce((a, b) => a + b, 0), w = 632 / n; let x = 4; return fig(640, 92, l.map((k, j) => { const u = seri(k, i => R(x + i * w + 2, i ? 28 : 8, w - 4, i ? 40 : 60, i ? "#cfe0f4" : ROD, 5, 1.6) + TX(x + i * w + w / 2, i ? 55 : 46, i + 1, { s: 18, f: i ? S : "#fff" })); x += k * w; return u; }).join(""), `Slag gruppert ${l.join(" pluss ")}, med trykk på det første i hver gruppe`); };
const flowkart = l => fig(640, 34 + l.length * 52, seri(4, b => TX(14 + b * 156 + 16, 20, b + 1, { s: 19 })) + l.map((r, j) => seri(16, i => R(12 + i * 38.9 + (i >> 2) * .4, 30 + j * 52, 36, 42, i % 4 ? "#f4f6fb" : "#fbe3dd", 4, 1.2, "#c3cbdb")) + r.map(([i, t, k]) => TX(12 + i * 38.9 + 18, 57 + j * 52, t, { s: 17, v: k ? 800 : 500, f: k ? ROD : S })).join("")).join(""), "Raptekst plassert i seksten ruter per takt. Stavelsene med trykk ligger på slagene");
const bpmkart = () => { const X = v => 150 + (v - 60) * 4; return fig(640, 236, seri(7, i => strek(`M${X(60 + i * 20)} 14V196`, "#d5dbe7", 1.4) + TX(X(60 + i * 20), 222, 60 + i * 20, { s: 18, v: 500 })) + [["Hiphop", 60, 100, GUL], ["House", 115, 130, BLA], ["Techno", 120, 150, LILLA], ["Dubstep", 138, 142, GRONN], ["Drum and bass", 160, 180, ROD]].map(([n, a, b, f], i) => TX(140, 40 + i * 36, n, { s: 18, a: "end" }) + R(X(a), 20 + i * 36, (b - a) * 4, 28, f, 6, 1.8)).join(""), "Tempo i slag per minutt. Hiphop 60 til 100, house 115 til 130, techno 120 til 150, dubstep omkring 140, drum and bass 160 til 180"); };
BOKER["musikk-9"].mer = [...(BOKER["musikk-9"].mer || []), () => [
{ navn: "Fra barokk til klubb", f: F.bilde("barokkmusikk", { navn: true, anim: false }), laer: ["å høre forskjell på barokk, klassisisme og romantikk, og forklare hvorfor musikken forandret seg", "å forstå ideene bak modernisme og minimalisme", "å skrive og framføre en rap, og kjenne historien til hiphop", "å bygge et dansespor, og vite hvem som skapte house og techno"],
  inn: [
`På øverste hylle i musikkrommet står det en rad med noter som har tilhørt byorkesteret. Solveig Moe lot bandet bla. De så etter et klokkesignal og fant fire hundre år med andre ting.

Musikkhistorie er ikke en liste over døde menn med parykk. Den handler om hvem som hadde penger, hvem som fikk lov, og hva man kunne bygge av instrumenter akkurat da. Du trenger den av samme grunn som bandet: for å skjønne hvorfor noe er laget slik det er.`
  ],
  del: [
  { navn: "Fra barokk til romantikk", ferd: ["mu9-klassisk"], km: "KM13733 KM13736", antall: [1, 1, 1, 0, 0], inn: [
    { f: F.musikktid({ kun: ["barokk", "klassisisme", "romantikk"] }), t: "Årstallene er omtrentlige. Ingen våknet i 1750 og oppdaget at barokken var over. Navnene er satt på etterpå." },
`### Barokken: driv og mange stemmer

I barokken betalte kirker og fyrster for det meste av musikken, og de ville ha noe som gjorde inntrykk. Rytmen går jevnt framover som en motor. Melodiene er fulle av pynt. Styrken skifter brått, i trinn, for cembaloet kan ikke spille gradvis sterkere.

Nederst går en basslinje som sjelden hviler. Over den fant cembalisten på akkordene selv, ut fra små tall i notene. Det heter **generalbass** og likner på det Vetle gjør med et akkordark. Hør «Våren» av **Antonio Vivaldi** (1678–1741): Orkesteret spiller det samme temaet om og om igjen, og imellom slipper solofiolinen til. Vivaldi fikk trykt et dikt til hver av de fire årstidene, så ingen skulle være i tvil om hvor fuglene og tordenværet kom.

Det mest typiske er **polyfoni**: flere selvstendige melodier samtidig. Johann Sebastian Bach (1685–1750) var den store mesteren. **Barbara Strozzi** (1619–1677) i Venezia ga ut åtte samlinger med egne sanger, flere enn de fleste mennene på den tida.

Hjemme hos familien Bach lå det en notebok som tilhørte Anna Magdalena Bach, selv en dyktig sanger. Den inneholder en menuett som nesten alle pianoelever har spilt.`,
    sang("menuett_g", { om: "Finn motivet i de to første taktene, og se hvor det kommer igjen. Takt 9 til 16 begynner likt som takt 1 til 8. Hvor skiller de lag, og hvorfor måtte de det?" }),
    { visste: "Lenge trodde alle at Bach hadde laget denne menuetten. Først mot slutten av 1970-tallet ble det klart at den er av Christian Petzold, en organist i Dresden. En forsker fant den i en samling med stykker av Petzold. I boka til Anna Magdalena sto det ikke noe navn." },
`### Klassisismen: én melodi, god plass

På 1770-tallet ville mange ha det enklere og klarere. Nå er det **homofoni** som gjelder: én tydelig melodi over et lett akkompagnement. Frasene er like lange og står mot hverandre som spørsmål og svar, slik du så hos Mozart i 1B. Klaveret tok over for cembaloet. Navnet *pianoforte* betyr «svak-sterk», og det var nettopp poenget.

Den klassiske **strykekvartetten** med to fioliner, bratsj og cello ble en egen kunstform. Den var musikk for dem som spilte, like mye som for dem som hørte på: fire venner rundt fire stativer.`,
    { f: F.bilde("klassisisme", { navn: true, anim: false }), t: "En strykekvartett hos folk med god råd. Fire stemmer, og ingen dirigent." },
`### Romantikken: følelser og fortellinger

Etter 1800 ble kunstneren en som skulle uttrykke *seg selv*. Musikken handler om natur, kjærlighet, eventyr, død og hjemlandet. Orkesteret vokste, og harpa ble en vanlig gjest. Horn og trompeter fikk ventiler på 1810-tallet og kunne plutselig spille alle toner. Styrken kan svulme fra nesten ingenting til et brøl.`,
    { f: orkestre(), t: "Omtrent hvor mange som satt i orkesteret. Det varierte mye fra by til by." },
`Ludwig van Beethoven står med én fot i hver periode. «Für Elise» er kjent fra ringetoner og spilledåser, men hør på den som om du aldri har hørt den før: To toner som tviler, og så en som bestemmer seg. Ingen vet sikkert hvem Elise var.`,
    sang("fur_elise", { om: "Spill eller nynn de fem første tonene. De veksler mellom to naboer med en halvtone imellom. Hva skjer med stemningen hvis du bytter Diss med D?" }),
`### Hvorfor forandret musikken seg?

Fordi publikum gjorde det. I barokken satt musikken hos kongen og i kirken. På 1800-tallet kunne vanlige borgere kjøpe billetter, noter og klaver. Da ble det mulig å leve av å gi ut korte klaverstykker som folk kunne spille hjemme.

Men det var ikke fritt fram for alle. **Fanny Hensel** (1805–1847) skrev over 460 verk. Faren mente at musikk kunne bli et yrke for broren Felix Mendelssohn, men bare en pynt for Fanny. Flere av sangene kom på trykk under brorens navn. Da dronning Victoria i 1842 sang sin yndlingssang av Mendelssohn for ham, måtte han innrømme at det var søsteren som hadde laget den.

**Clara Schumann** (1819–1896) var en av de mest berømte pianistene i Europa, komponerte, forsørget sju barn og reiste på turné i over seksti år. **Louise Farrenc** (1804–1875) var professor i klaver ved konservatoriet i Paris og fikk mindre lønn enn mennene. Etter en stor suksess med et kammermusikkverk krevde Farrenc like mye, og fikk det. I Norge spilte **Agathe Backer Grøndahl** (1847–1907) for fulle saler i London og skrev rundt 250 sanger. Ingen av de tre var ukjente mens de levde. De ble det etterpå.

En nær venn av Clara Schumann, Johannes Brahms, skrev denne:`,
    sang("brahms_vuggevise", { om: "Brahms skrev vuggevisa til en venninne som hadde fått barn. Merk hvor lite akkompagnementet trenger å gjøre. Syng den på en vokal, eller spill melodien mens en annen holder grunntonene." }),
    { tab: [["", "Barokk", "Klassisisme", "Romantikk"], ["Tekstur", "polyfoni", "homofoni", "tette klanger"], ["Styrke", "i trinn", "gradvis, måteholdent", "store svingninger"], ["Fraser", "lange, spinner videre", "korte, like lange", "frie, strekkes ut"], ["Hvem betalte", "kirke og fyrste", "fyrste og publikum", "publikum og forlag"]], t: "Tre perioder side om side. Let etter flere tegn som peker samme vei." },
    { eks: "Du hører et stykke uten å vite hva det er: Jevne, raske toner fra cembalo og bass, to fioliner som etterligner hverandre, og brå skifter mellom sterkt og svakt. Hvor hører det hjemme?", los: ["**Instrumentene:** Cembaloet peker mot barokken. Det var nesten borte fra orkesteret rundt 1800.", "**Teksturen:** To fioliner som etterligner hverandre, er polyfoni.", "**Styrken:** Den skifter i trinn og svulmer ikke.", "Tre tegn peker samme vei: **barokk**. Ett tegn alene holder ikke. Et moderne band kan også bruke cembalo."] },
    { feil: "Klassisk musikk er musikk fra klassisismen.", rett: "**Klassisk musikk** er hele tradisjonen fra middelalderen til i dag. **Klassisismen** er én periode på rundt femti år. Bach er klassisk musikk, men ikke klassisisme." },
    { gjor: "Syng «Fader Jakob» på tre måter:\n\n- **Barokk:** jevnt tempo, i kanon, sterkt og svakt i brå trinn.\n- **Klassisisme:** én synger melodien, resten bryter opp akkorden C i jevne, svake toner.\n- **Romantikk:** langsomt, i moll, med crescendo og en lang stans på den høyeste tonen.\n\nLa publikum gjette rekkefølgen.", navn: "Én melodi, tre hundre år" },
    { snakk: "«De satte Alf på veiskiltet», sa Ebba. «Hvorfor tenkte vi på Alf først?» Finn tre grunner til at noen blir husket og andre glemt, uten at det handler om hvem som var flinkest." }
  ], oppg: [
    O(1, "Sett i rekkefølge: romantikk, barokk, klassisisme.", "Barokk, klassisisme, romantikk."),
    O(1, "Hva betyr polyfoni?", "Flere selvstendige melodier samtidig."),
    O(2, "Hva er forskjellen på polyfoni og homofoni? Nevn én periode som er kjent for hver av dem.", "Polyfoni er flere selvstendige melodier samtidig, typisk for barokken. Homofoni er én melodi med akkompagnement, typisk for klassisismen."),
    O(2, "Hvorfor skifter styrken ofte brått i barokkmusikk?", "Fordi blant annet cembaloet ikke kan spille gradvis sterkere, og fordi det var vanlig å skifte mellom få og mange musikere."),
    O(3, "Du hører én tydelig melodi over et lett, brutt akkompagnement og fraser på fire takter. Hvilken periode er det trolig fra, og hvorfor?", "Klassisismen. Homofoni og jevne fraser som svarer hverandre, er typisk.", { linjer: 3 }),
    O(4, "Forklar sammenhengen mellom at borgerne fikk råd til klaver, og hva slags musikk som ble skrevet på 1800-tallet.", "Folk trengte noter til å spille hjemme. Derfor kom det mange korte stykker og sanger med klaver, ofte med en stemning eller tittel. Komponister kunne tjene penger på å selge noter og ikke bare på å være ansatt hos en fyrste eller i kirken.", { linjer: 5 }),
    O(4, "Menuetten i G ble lenge trykt med Bachs navn. Forklar hvordan en slik feil kan oppstå, og hva som må til for å rette den.", "Notene lå i en bok hos familien Bach uten navn, og folk gjettet på den mest berømte i huset. Når feilen først var trykt, skrev andre av. For å rette den må noen gå tilbake til kildene og finne det samme stykket et annet sted med riktig navn, eller sammenligne stil og håndskrift.", { linjer: 5 }),
    O(5, "Noen konsertprogrammer har nesten bare verk av menn. Én sier: «De spiller det beste.» En annen sier: «De spiller det som ble tatt vare på.» Drøft begge påstandene med Fanny Hensel som eksempel.", "Et godt svar viser at kvalitet og bevaring er to ulike ting. Hensel hadde talent og skrev mye, men familien ville ikke at hun skulle gi ut, og noen verk fikk brorens navn. Verk som ikke gis ut, blir ikke spilt, og verk som ikke spilles, blir ikke kjent som gode. Samtidig er mye av det som spilles, faktisk svært godt.", { linjer: 9 })
  ] },

  { navn: "Modernisme og minimalisme", ferd: ["mu9-modernisme"], km: "KM13733 KM13736", antall: [1, 0, 1, 0, 1], inn: [
`Uka før hadde Vetle spilt et stykke for foreldrene sine og spurt hva de syntes. «Når begynner det?» sa faren. Det var ferdig.

Rundt 1900 følte mange komponister at de gamle reglene var brukt opp. Dur og moll, spenning og hvile, fire takter og fire takter til: Alt var gjort så godt så mange ganger. De ville finne noe annet. Tida vi kaller **modernismen**, varer fra omtrent 1890 til 1960, og den er full av gode ideer som mange ble sinte av.

### Musikk uten regler for hvor man skal

Erik Satie (1866–1925) spilte på kafé i Paris og skrev klaverstykker uten taktstreker. I stedet for «sakte» skrev han beskjeder som «svært skinnende» og «på tuppen av tanken».`,
    sang("gnossienne", { om: "Venstre hånd slår den samme akkorden om igjen. Melodien vandrer over uten å skulle noe sted. Vi har satt inn taktstreker for å gjøre det lettere å lese. Spill den uten å telle, og se om den blir bedre." }),
`**Claude Debussy** brukte klang slik malere brukte lys. Hør «Clair de lune», som betyr måneskinn. Heltoneskalaen har bare hele tonetrinn og derfor ingen ledetone, så den peker ingen vei. Den er fin til tåke, drøm og alt som svever. Stilen fikk navnet **impresjonisme**, etter malerne. **Lili Boulanger** (1893–1918) skrev i det samme klangrommet, og var i 1913 den første kvinnen som vant den store Rom-prisen for komposisjon. Boulanger ble bare 24 år.

**Pauline Hall** (1890–1969) tok med seg de nye franske klangene hjem til Norge, og stiftet i 1938 foreningen Ny Musikk, som fortsatt finnes.

### Musikk uten hjem

**Arnold Schönberg** gikk lenger. I **atonal** musikk finnes det ingen grunntone som resten dreier rundt. For å få orden på det laget Schönberg **tolvtoneteknikken** på 1920-tallet: Alle de tolv tonene settes i en rekke, og ingen får komme igjen før alle har vært med. Da er ingen av dem sjefen.`,
    { eks: "Er dette en gyldig tolvtonerekke? C – Ciss – E – F – Fiss – D – G – Giss – A – Ciss – B – H", los: ["Tell først: Det er tolv toner, så antallet stemmer.", "Skriv opp alle tolv tonene i rekkefølge, og kryss av: C, Ciss, D, Diss, E, F, Fiss, G, Giss, A, B, H.", "Ciss får to kryss, og **Diss** får ingen.", "Rekka er altså ikke gyldig. Bytt den andre Ciss med Diss, så er den i orden. Legg merke til at det er en regning, ikke en smakssak. Om rekka er *fin*, er et helt annet spørsmål."] },
`Rekka kan brukes i fire former. De er eldre enn Schönberg, og du kjenner to av dem fra før.`,
    { f: fireformer(), t: "**Omvending** går motsatt vei i høyden. **Kreps** er baklengs. **Krepsomvending** er begge deler." },
    { eks: "Finn krepsen og omvendingen av C – D – G – E.", los: ["Kreps: les bakfra. **E – G – D – C**.", "Omvending: Finn stegene først. C til D er ett trinn opp, D til G er tre opp, G til E er to ned.", "Snu alle: ett ned, tre ned, to opp.", "Fra C: **C – H – F – A**."] },
`Kreps kan brukes til å gjemme ting. Franskmannen Guillaume de Machaut skrev på 1300-tallet en sang med teksten «Min slutt er min begynnelse», der den ene stemmen synger den andre baklengs. Joseph Haydn har en menuett i symfoni nr. 47 som spilles forfra og deretter bakfra. Nesten ingen hører det uten å ha fått det fortalt. **En melodi som er snudd, er en ny melodi for øret.** Rytmen snus også: Det som begynte kort og sluttet langt, begynner langt og slutter kort.

Med papir går det av seg selv. En hullrull kan havne i maskinen på fire måter, én for hver av formene. Drei den en halv omgang på bordet, så får du krepsomvending. Lar du den ligge riktig, men glemmer å spole den tilbake før den leses, får du kreps.`,
    { snakk: "«Hvor ofte skjedde det?» spurte Malik. «At rullen lå feil?» Birger lo. «Aldri. Det ville jo noen ha hørt.» Hva tror du? Ville du hørt det?" },
`### Rytmen slipper fri

Den 29. mai 1913 hadde balletten «Vårofferet» av **Igor Stravinskij** premiere i Paris. Trykket kommer på uventede steder, og danserne stampet i bakken i stedet for å sveve. Publikum ropte, lo og kranglet så høyt at danserne knapt hørte orkesteret. I dag er det et av de mest spilte verkene fra 1900-tallet.`,
    { f: takter([3, 3, 2, 3, 2, 3]), t: "Et eget eksempel med skiftende trykk. Tramp på de røde og klapp svakt på de blå. Hold jevn fart." },
`### Stillhet og gjentakelse

I 1952, samme høst som klokkene i Sundvær begynte å spille, hadde John Cage nettopp latt en pianist sitte stille ved flygelet i fire minutter og trettitre sekunder. Stykket heter **4′33″**. Musikken er det publikum hører imens: vind, stoler og seg selv.

På 1960-tallet kom **minimalismen**: få toner, mye gjentakelse og langsom forandring. **Steve Reich** lot to like mønstre gli fra hverandre. I «Clapping Music» fra 1972 klapper to personer det samme, og den ene hopper én åttedel fram med jevne mellomrom. Det er alt. Mye elektronisk musikk har lært av minimalistene.`,
    { eks: "I «Clapping Music» har mønsteret tolv åttedeler. Hver plassering spilles åtte ganger før den ene hopper én åttedel videre. Hvor lenge varer stykket når en runde tar 2,5 sekunder?", los: ["Mønsteret kan forskyves 0, 1, 2 … 11 åttedeler. Det er tolv ulike plasseringer.", "Til slutt er de to like igjen, og den spilles også. Det blir **13 deler**.", "Hver del: 8 · 2,5 = 20 sekunder.", "13 · 20 = 260 sekunder, altså **4 minutter og 20 sekunder**.", "To personer, ingen instrumenter og én regel. Likevel hører du nye rytmer hele veien, som ingen av dem spiller alene."] },
    { gjor: "To grupper klapper mønsteret under. Gruppe 1 holder det likt hele tida. Gruppe 2 flytter seg én rute for hver fjerde runde: begynner på rute 2, så 3, og så videre til dere er sammen igjen. Hvor mange flytt tar det? Mønsteret er vårt eget, men ideen er Reichs.", navn: "Skli fra hverandre", f: F.trommer({ klapp: "x.xx.x.x" }, { tall: true }) },
`I Norge ble **Arne Nordheim** (1931–2010) en pioner. På 1960-tallet arbeidet Nordheim i et lydstudio i Warszawa, der stemmer, metall og strøm ble klippet sammen på bånd. Mange lo av det den gangen. I dag kalles teknikkene sampling og lyddesign, og du har brukt dem i kapittel 3.`,
    { feil: "Moderne musikk er tilfeldig. Det kunne hvem som helst laget.", rett: "Noe er tilfeldig med vilje, men tolvtonemusikk har strengere regler enn en poplåt. Spør først: Hva er ideen? Etterpå er det helt i orden ikke å like den." }
  ], oppg: [
    O(1, "Hva er krepsgang?", "Å spille en melodi baklengs, fra siste tone til første."),
    O(1, "Hva betyr atonal?", "At musikken ikke har noen grunntone som resten dreier rundt."),
    O(2, "Hvorfor høres heltoneskalaen svevende ut?", "Alle trinnene er like store. Det finnes ingen ledetone som peker mot en grunntone."),
    O(2, "Hva er kjennetegnene på minimalisme?", "Få toner eller mønstre, mye gjentakelse og langsom forandring."),
    O(2, "Hvor mange ulike toner må en tolvtonerekke ha, og hvor mange ganger får hver av dem være med?", "Tolv, og hver av dem nøyaktig én gang."),
    O(3, "Skriv krepsen av E – D – C – D – E – E – E. Hva oppdager du?", "E – E – E – D – C – D – E. Tonene er nesten de samme, for melodien er nesten lik begge veier. Rytmen avgjør om noen merker det.", { linjer: 3 }),
    O(3, "Et motiv har rytmen halvnote, fjerdedel, fjerdedel. Hvilken rytme har krepsen?", "Fjerdedel, fjerdedel, halvnote."),
    O(4, "Tolvtoneteknikk og femtoneskala er begge begrensninger. Forklar hvordan de virker nesten motsatt av hverandre.", "Femtoneskalaen velger ut få toner som passer sammen, så nesten alt høres trygt ut og kretser rundt en grunntone. Tolvtoneteknikken tvinger fram alle tonene likt, nettopp for at ingen skal bli grunntone.", { linjer: 5 }),
    O(5, "Lag en komposisjon på ett minutt med bare to lyder og én regel. Skriv regelen så presist at en annen kan framføre stykket uten å spørre. Forklar etterpå hva lytteren skal legge merke til.", "Regelen må si hvem som gjør hva, hvor ofte og når det stopper, for eksempel «A klapper hvert fjerde sekund. B knipser etter hvert klapp, ett sekund seinere for hver gang. Slutt når knipset kommer samtidig med klappet.» Forklaringen bør peke på forandringen.", { linjer: 8 })
  ] },

  { navn: "Hiphop", ferd: ["mu9-hiphop"], km: "KM13733 KM13739 KM13730", antall: [1, 0, 1, 1, 0], inn: [
`Cindy Campbell trengte penger til skoleklær. Derfor leide søsknene Campbell festlokalet i blokka si i Sedgwick Avenue i Bronx, 11. august 1973. Inngangen kostet 25 cent for jenter og 50 for gutter. Broren Clive sto for musikken. Han kalte seg **DJ Kool Herc**, og han hadde lagt merke til at dansen tok av i de korte partiene der bare trommene spilte.

Så han kjøpte to like plater. Når trommepartiet var slutt på den ene, startet han det på den andre. **Breaket** kunne vare så lenge han ville. De som danset til det, ble kalt breakere.`,
    { f: F.bilde("hiphop", { navn: true, anim: false }), t: "Fire deler av samme kultur: **DJ**, **rap** (MC), **breaking** og **graffiti**. Hiphop er altså mer enn rap." },
`Bronx på 1970-tallet var en bydel med stor fattigdom, brannherjede hus og lite hjelp fra byen. Unge svarte og latinamerikanere skapte en ny kultur med det de hadde: platespillere, stemmer, pappesker å danse på og en vegg. I 1982 kom «The Message» med Grandmaster Flash and the Furious Five, som beskrev livet der uten å pynte på det. Etter den var det klart for alle at rap kunne handle om samfunnet.

### Beaten

To stiler er lette å skille. **Boom bap**, typisk for 1990-tallet, har tung basstromme og hard skarptromme på 2 og 4. **Trap**, som har vært vanlig siden 2010-tallet, har rask, rullende hi-hat og dyp bass som klinger lenge.`,
    { f: F.trommer({ hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....X.......X...", basstromme: "X......x..X....." }, { spill: true, bpm: 90, tall: true }), t: "Boom bap, 90 slag i minuttet. Si «boom» på basstromma og «bap» på skarptromma." },
    { f: F.trommer({ hihat: "x.x.xxx.x.xxx.xx", skarptromme: "........X.......", basstromme: "X.....x...X....." }, { spill: true, bpm: 140, tall: true }), t: "Trap. Tempoet er 140, men skarptromma kommer bare på 3, så det føles halvparten så fort." },
`### Rim og flow

**Fullrim** har samme lyd fra vokalen og ut: *natt – tatt*. **Halvrim** deler vokalen: *plan – tak*. **Innrim** ligger inne i linja: *Jeg låner en penn av en venn.* Gode rappere stabler dem oppå hverandre.

**Flow** er hvordan stavelsene ligger i forhold til slagene. Skriv ruter, seksten i takten, og sett stavelsene inn. Da ser du hvor det er trangt, og hvor det er luft.`,
    { f: flowkart([[[0, "KLOK", 1], [2, "ka", 0], [4, "SLÅR", 1], [6, "og", 0], [8, "BY", 1], [9, "en", 0], [10, "er", 0], [12, "SVAR", 1], [14, "løs", 0]], [[0, "ÅT", 1], [1, "te", 0], [2, "små", 0], [4, "TO", 1], [5, "ner", 0], [7, "på", 0], [8, "RAD", 1], [10, "og", 0], [12, "NAVN", 1], [14, "løs", 0]]]), t: "To takter. De røde stavelsene ligger på slagene. Mellomrommene er like viktige som ordene." },
    { eks: "Skriv to linjer om en buss som ikke kommer, og legg dem i rutene.", f: flowkart([[[0, "KLOK", 1], [1, "ka", 0], [2, "er", 0], [4, "TI", 1], [6, "og", 0], [8, "BUS", 1], [9, "sen", 0], [10, "er", 0], [12, "KJØRT", 1]], [[0, "TAV", 1], [1, "la", 0], [2, "si", 0], [3, "er", 0], [4, "FEM", 1], [6, "men", 0], [8, "DET", 1], [9, "har", 0], [10, "jeg", 0], [12, "HØRT", 1]]]), los: ["Skriv det du vil si, i vanlige ord: *Bussen er gått, og tavla lyver.*", "Finn et rimpar til slutten av linjene: *kjørt – hørt*. Sett dem på slag 4 med en gang.", "Bygg linjene bakover: *Klokka er ti, og bussen er kjørt. / Tavla sier fem, men det har jeg hørt.*", "Sett de sterke stavelsene på slagene. Resten fordeles mellom dem.", "Sjekk pusten: Rutene 14 til 16 er tomme i begge takter. Der henter du luft, og der får lytteren tid til å skjønne vitsen."] },
    { les: "Hver hele time", av: "Laget til Skolen. Kan brukes og forandres fritt.", dikt: true, tekst: "Klokka slår, og byen er svarløs,\nåtte små toner på rad og navnløs.\nJeg spør på et kontor, jeg spør en kantor,\nde sier: «Det har alltid vært der, det du hører på torg.»\n\nSå jeg tar det opp, legger trommer til,\ndet er min by, så jeg låner det jeg vil.\nMen låner er ordet, det står på et ark:\nEn melodi har en mor eller far.", f: F.trommer({ hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....X.......X...", basstromme: "X..x..x...X....." }, { spill: true, bpm: 88 }) },
    { tenk: "Finn et innrim, et halvrim og et fullrim i rappen.", svar: "Innrim: kontor – kantor i samme linje. Halvrim: ark – far. Fullrim: til – vil. *Kantor* og *torg* er et øyerim: Det er samme bokstav, men ikke samme lyd." },
    { feil: "Jo flere stavelser jeg får inn, desto bedre rapper jeg.", rett: "Legg de viktigste ordene på slagene, og la det være luft rett før den beste linja. Hører ingen ordene, spiller det ingen rolle hvor raskt det gikk." },
`### Til Norge, og på dialekt

Filmen «Beat Street» kom på kino i Oslo 10. juli 1984, og snart øvde ungdom breaking på pappesker i norske byer. Lenge rappet de fleste på engelsk. Rundt år 2000 kom norsk for fullt, og da også **dialekt**: Tungtvann på nordnorsk og Side Brok på sunnmørsk. Karpe ble i 2010 de første fra hiphopen som ble Årets spellemann, og vant igjen i 2022.

Det samme har skjedd over hele verden. Rap på arabisk, wolof, samisk eller fransk høres ulik ut fordi språkene har ulik rytme. Ideen er felles: Du trenger ingen dyre instrumenter for å si noe viktig.

### Dans: åtte tellinger

I breaking er **toprock** det man gjør stående, og **freeze** er en stilling man stivner i. Dansen under er laget til denne boka, med trinn alle kan klare. Den som kan mer, bytter ut den nest siste med noe eget.`,
    { f: F.koreografi(["steg", "svikt", "spark", "klapp", "lav", "snurr", "strekk", "frys"], { takt: "4/4", tall: true, navn: true, per: 4 }), t: "To takter til boom bap-beaten. Gjenta fire ganger, og velg en ny frys hver gang." },
    { gjor: "Skriv fire linjer om skoleveien din, på din egen dialekt. Krav: minst ett fullrim, ett innrim og én pause før siste linje. Sett stavelsene inn i ruter. Rapp dem over beaten med en annen som klapper på 2 og 4. Ingen navn på folk som ikke har sagt ja.", navn: "Fire linjer" }
  ], oppg: [
    O(1, "Hva er de fire delene av hiphopkulturen?", "Rap, DJ, breaking og graffiti."),
    O(1, "Hva var det nye DJ Kool Herc gjorde med to like plater?", "Han gjentok breaket, partiet med bare trommer, så det varte lenger."),
    O(2, "Er det fullrim, halvrim eller ingen av delene: hus – mus, båt – gråt, hav – tak, sol – katt?", "hus – mus og båt – gråt er fullrim. hav – tak er halvrim. sol – katt rimer ikke."),
    O(2, "Hvor kommer skarptromma i boom bap?", "På slag 2 og 4."),
    O(3, "Et vers i en rap er ofte 16 takter. Hvor lenge varer det i tempo 96?", "64 slag · 60 : 96 = 40 sekunder."),
    O(3, "Hva er forskjellen på hi-haten i boom bap og i trap?", "I boom bap er den jevn, ofte i åttedeler. I trap ruller den med raske og ujevne inndelinger."),
    O(4, "Velg to linjer fra «Hver hele time» og skriv dem om til din egen dialekt. Hva skjer med rytmen, og måtte du flytte noen trykk?", "Svaret avhenger av dialekten. Et godt svar peker på minst ett ord som fikk flere eller færre stavelser eller annet trykk, og viser hvordan linja ble tilpasset slagene.", { linjer: 5 }),
    O(4, "Hvorfor er det rimelig å si at hiphop oppsto fordi folk manglet noe?", "Unge i Bronx hadde lite penger og få tilbud. De brukte platespillere som instrumenter, stemmen som melodi og gata som scene. Mangelen gjorde at de fant nye løsninger. Samtidig var det en kultur med kunnskap og ferdigheter, ikke bare nød.", { linjer: 5 }),
    O(5, "Skriv åtte linjer rap om en ting i nærmiljøet du mener burde vært annerledes. Bruk ingen navn, og heng ikke ut noen. Forklar deretter hvilke tre virkemidler du brukte for at lytteren skulle høre på budskapet.", "Vurder om teksten har et tydelig budskap, konkrete bilder og bevisst bruk av rim, pause og trykk. Forklaringen skal vise til bestemte linjer.", { linjer: 11 })
  ] },

  { navn: "Elektronisk dansemusikk", ferd: ["mu9-elektronisk"], km: "KM13733 KM13731", antall: [1, 1, 0, 1, 0], inn: [
`Malik la en ny basstromme under refrenget, ett slag på hvert eneste slag. Samira begynte å gå fram og tilbake på gulvet uten å merke det selv.

Mønsteret heter **four on the floor**, fire på gulvet. Det kommer fra discoen på 1970-tallet, og det er grunnmuren i mesteparten av verdens dansemusikk. Åpen hi-hat **mellom** slagene gir løftet.`,
    { f: F.trommer({ hihataapen: "..x...x...x...x.", klapp: "....x.......x...", basstromme: "X...X...X...X..." }, { spill: true, bpm: 124, tall: true }), t: "Grunnbeaten i house. Tramp på de tunge slagene, og si «tss» imellom." },
`### Chicago og Detroit

Da discoen mistet populariteten i USA rundt 1980, levde den videre på klubber der den hadde begynt. I Chicago spilte DJ-en **Frankie Knuckles** på klubben **The Warehouse**, som åpnet i 1977. Knuckles skjøtet sammen plater, la på trommemaskin og strakk ut låtene. De mest brukte maskinene, TR-808 og TR-909, kom fra Japan. De solgte dårlig som nye og var derfor billige brukt. Platebutikkene begynte å merke musikken med navnet på klubben, og det ble til **house**.

**Techno** vokste fram i Detroit midt på 1980-tallet. Juan Atkins, Derrick May og Kevin Saunderson blandet tysk elektronisk musikk, særlig **Kraftwerk**, med funk, i en by der bilfabrikkene stengte og robotene tok over.

Det var særlig **svarte og skeive miljøer** som skapte denne musikken. For mange var klubben et av få steder de kunne være seg selv uten å passe seg. Det er lett å glemme når den samme basstromma i dag spilles på store festivaler og i treningssentre.

En annen rot går til Jamaica. Der fjernet teknikere sangen fra ferdige reggaelåter på slutten av 1960-tallet, skrudde opp bass og trommer og la på ekko. Det ble kalt **dub**. Miksebordet var blitt et instrument, og alle remikser siden står i gjeld til det.

I Storbritannia på 1990-tallet ble breakbeats spilt svært raskt over dyp bass fra jamaicansk lydanleggkultur. Det ble til **jungle** og **drum and bass**. Fra London på 2000-tallet kom **dubstep**. I Norge har Tromsø vært en overraskende stor by på kartet, blant annet med Röyksopp.`,
    { f: bpmkart(), t: "Vanlig tempo i noen stiler. Grensene er ikke skarpe." },
    { tab: [["Stil", "Trommer", "Kjennetegn"], ["House", "fire på gulvet", "varme akkorder, ofte sang"], ["Techno", "fire på gulvet", "maskinpreget, lite melodi"], ["Dubstep", "skarptromme på 3", "tung, bølgende bass"], ["Drum and bass", "oppstykket break", "raske trommer, langsom bass"]], t: "Hør på trommene først, så på bassen. Da er du som regel halvveis." },
`Her er byggeklosser til ditt eget spor. Begge går i c-moll og i tempo 122, så de passer sammen.`,
    sang("riff_husfest", { om: "Et pianoriff med akkorder på uventede steder, slik man ofte hører i house. Spill det over grunnbeaten til det føles som om det alltid har vært der." }),
    sang("bass_nattlys", { om: "Her er bassen stille på hvert slag og svarer mellom dem. Basstromma slår der bassen har pause, og derfor får begge plass." }),
`### Oppbygging og drop

Et dansespor har sjelden vers og refreng. Det er bygd av deler på 8, 16 eller 32 takter der lag kommer og går. Folk som danser, kjenner lengdene i kroppen. Derfor er det mulig å lure dem.

Før et **drop** blir trommene tettere, en tone stiger, filteret åpner seg, og bassen forsvinner. Så er det stille i ett slag. Alle vet hva som kommer, og det er nettopp derfor det virker.`,
    { f: lagkart(["Intro", "Bygg", "Drop", "Brekk", "Bygg", "Drop", "Outro"], [["Akkorder", "-xxxxx-", BLA], ["Melodi", "--xo-x-", ROD], ["Bass", "--x--x-", TURKIS], ["Klapp", "xxx-xxo", GUL], ["Basstr.", "xox-oxx", GRONN]]), t: "Et vanlig dansespor. Se på raden for bass: Den er bare med i droppene." },
    { eks: "Et drop skal komme nøyaktig ett minutt ut i et spor med tempo 128. Hvor mange takter i 4/4 er det, og passer det med deler på åtte takter?", los: ["Ett minutt i tempo 128 er 128 slag.", "128 : 4 = **32 takter**.", "32 = 16 intro + 16 oppbygging, eller fire deler på 8. Det går akkurat opp.", "Det er en av grunnene til at 128 har vært et så vanlig tempo."] },
`Delen kalt **brekk** (breakdown) er hvilen midt i. Trommene slipper taket, akkordene får stå alene, og de som danser, får puste. Uten brekket hadde det andre droppet bare vært det første en gang til.

### DJ-en setter dem sammen

En DJ spiller to låter samtidig i overgangen. Da må de ha samme tempo, ellers galopperer basstrommene mot hverandre. Farten oppgis i prosent.`,
    { eks: "En låt går i 125 og den neste i 130. Hvor mange prosent må den første opp, og hva skjer med tonehøyden?", los: ["Forskjellen er 5 slag i minuttet.", "5 : 125 = 0,04, altså **4 prosent**.", "Uten timestretch stiger tonen like mange prosent. En halvtone er omtrent 6 prosent, så låta blir to tredeler av en halvtone lysere. Det merkes hvis melodier fra begge klinger samtidig.", "Løsninger: Slå på timestretch, eller møtes på midten: den ene litt opp og den andre litt ned. Eller la bare trommene fra den ene gå under."] },
    { feil: "Droppet må være sterkere enn alt annet.", rett: "Du kan ikke skru høyere enn maks. Ta heller bort bassen i de siste taktene før. Fravær lager forventning." },
`### Når kroppen er instrumentet

Høy bass kjennes i brystet, og det er noe av grunnen til at folk går på konsert. Det er også der ørene er mest utsatt. I Norge anbefaler Helsedirektoratet at lydnivået på konserter ikke går over 99 desibel i snitt over en halvtime. Stå ikke rett foran høyttalerne, bruk propper laget for musikk, og gå ut og ta pause. Propper senker styrken uten å ødelegge musikken.`,
    { gjor: "Bygg et drop uten strøm. Fem personer eller grupper har hvert sitt lag: tramp (fire på gulvet), «tss» mellom slagene, klapp på 2 og 4, en basslinje på to toner og en melodi på tre toner. Én er DJ og peker lag inn og ut. Krav: åtte takter oppbygging, ett slag total stillhet, og så alt på en gang.", navn: "Menneskelig drop" },
    { snakk: "Er en DJ en musiker? Lag først en liste over hva en DJ faktisk gjør i løpet av en time. Bestem dere etterpå." }
  ], oppg: [
    O(1, "Hva betyr four on the floor?", "At basstromma slår på alle fire slagene i takten."),
    O(1, "Hvor har house navnet sitt fra?", "Fra klubben The Warehouse i Chicago."),
    O(2, "Hvilken stil passer: tempo 174, oppstykkede trommer og dyp bass?", "Drum and bass."),
    O(2, "Hva skjer vanligvis med bassen rett før et drop?", "Den tas bort."),
    O(3, "En DJ vil spille en låt i tempo 120 i 126. Hvor mange prosent fortere blir det?", "6 : 120 = 0,05, altså 5 prosent."),
    O(3, "Hvor lang tid tar 16 takter i 4/4 i tempo 120?", "64 slag · 60 : 120 = 32 sekunder."),
    O(3, "Sammenlign tempo og trommer i house og boom bap.", "House går i omtrent 115–130 med basstromme på alle slag. Boom bap går i omtrent 90 med basstromme på utvalgte steder og hard skarptromme på 2 og 4.", { linjer: 3 }),
    O(4, "Et spor på fire minutter har alle lag med fra første til siste takt. Lag en plan som bruker de samme lagene, men gir to høydepunkter. Oppgi antall takter per del i tempo 120.", "Fire minutter i tempo 120 er 480 slag = 120 takter. For eksempel: intro 16, bygg 16, drop 24, brekk 16, bygg 16, drop 24, outro 8 = 120. Bassen er bare med i droppene, og brekket har få lag.", { linjer: 6 }),
    O(5, "En festival annonserer med «musikken som ble født på strendene i Europa». Skriv en kort rettelse til arrangøren på rundt åtti ord. Vær saklig, og forklar hvorfor det betyr noe å få historien riktig.", "Rettelsen bør nevne Chicago (house, The Warehouse, Frankie Knuckles) og Detroit (techno), og at svarte og skeive miljøer skapte musikken. Begrunnelsen kan være at de som fant på noe, fortjener æren, og at historien ellers blir skrevet av dem som tjener penger på den.", { linjer: 9 })
  ] }
  ], sam: ["Barokk (ca. 1600–1750): polyfoni og jevn driv. Klassisisme (ca. 1770–1820): klar melodi og like fraser. Romantikk (ca. 1820–1900): følelser, fortellinger og store orkestre.", "Musikken forandret seg fordi publikum, instrumentene og pengene forandret seg.", "Modernismen brøt med grunntone, takt og forventning. Minimalismen gjør mye ut av lite.", "En rekke kan brukes i fire former: original, omvending, kreps og krepsomvending.", "Hiphop begynte i Bronx i 1973. House kom fra Chicago og techno fra Detroit.", "Et drop virker på grunn av det som mangler rett før.", "Spor i saken: En rull kan leses på fire måter."] }
]];
}
