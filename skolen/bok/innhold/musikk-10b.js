/* Musikk 10, kapittel 2 første del: harmonikk, notasjon og produksjon. Forklaringene om gåten står øverst i musikk-10.js */
{
BOKER["musikk-10"].mer = [...(BOKER["musikk-10"].mer || []), () => { const { S, GUL, ROD, BLA, GRONN, ORA, LILLA, TURKIS, R, G, TX, strek, pil, fig, VENT, rekke, ventStk, ventNoter, partitur, kapbilde, skjema, sang, O, ark, akkrad, sporkart } = BOKER["musikk-10"].v(); return [
{ navn: "Skape og produsere", f: kapbilde("5", ["synth", "elbass", "skarptromme"]), laer: ["å bruke septimer, lånte akkorder, basslinjer og kadenser", "å skrive ned musikk du hører, og velge riktig notasjon", "å bygge en låt av lag, overganger og forandringer", "å mikse med volum, plass og tonehøyde", "å bruke all slags lyd som materiale", "å begrunne valgene dine med mål, grep og virkning"],
  inn: [
    `I februar går 10B i to retninger. Vetle leter i kommunens arkiv på nett og finner ingenting. De andre lager musikk. «Vi kan ikke finne ut hvem som har laget den uten å vite hvordan den er laget», sier Risten. Det er det kapitlet handler om: å ta musikk fra hverandre, og å sette den sammen selv.

På kommunens nettsider er det allerede ett svar. Under «Ofte stilte spørsmål» står det: *Hva er musikken dere spiller i telefonen? Svar: Klassisk, trolig Bach.*`,
    { tenk: "Hør på ventemusikken en gang til, eller spill den. Er det noe i den som tyder på Bach? Er det noe som tyder på noe annet? Skriv to stikkord om hver.", svar: "For eksempel: Rolig og ordnet kan ligne kirkemusikk. Men melodien er enkel og sangbar over korte firetakters fraser, uten de mange selvstendige stemmene Bach er kjent for. Det er lov å være usikker." }
  ],
  del: [
  { navn: "Akkorder som overrasker", ferd: ["mu10-harmonikk"], antall: [1, 1, 1, 1, 1], inn: [
    `Du kan treklanger, og du vet at mange låter klarer seg med tre eller fire. Nå skal akkordene få farge, og du skal lære å si *hvorfor* noe virker overraskende.

### Akkordene har roller

I en toneart har hver akkord et trinn, skrevet med romertall. Stor skrift er dur, og liten er moll. Tre av dem har egne navn, fordi de gjør mest av jobben:`,
    { tab: [["Trinn", "I C-dur", "Rolle", "Kjennes som"], ["I", "C", "tonika", "hjemme"], ["IV", "F", "subdominant", "på vei ut"], ["V", "G", "dominant", "på vei hjem"], ["vi", "Am", "tonikas slektning", "nesten hjemme"]], t: "Rollene er de samme i alle tonearter. I G-dur er tonika G, subdominanten C og dominanten D." },
    `Dominanten trekker hjem fordi den har **ledetonen**. I G-dur-akkorden er det tonen H. Den ligger bare en halv tone under C, og øret vil at den skal opp.

### Slutten på frasen

Akkordene som avslutter en frase, heter **kadens**. De virker som tegnsetting.`,
    { f: akkrad([["punktum", "C F G C:8"], ["komma", "C F C G:8"], ["lureri", "C F G Am:8"]], { merk: { 0: [2, 3], 1: [3], 2: [2, 3] } }), t: "**V – I** er et punktum. Stopper du på **V**, er det et komma. Går du **V – vi**, har du lurt øret: en **skuffende kadens**. Lytt til den siste akkorden i hver av dem." },
    { eks: "Hvilke trinn har akkordene i ventemusikken? G7 – C – F – G – Am – Em – C – C", los: ["Finn tonearten først. Alle tonene er hvite tangenter, og det hele hviler på C til slutt: **C-dur**.", "Tell trinn fra C: C = I, Dm = ii, Em = iii, F = IV, G = V, Am = vi.", "Skriv dem inn: **V7 – I – IV – V – vi – iii – I – I**.", "Se etter mønstre. Takt 3 til 5 går F – G – Am, altså IV – V – vi: en skuffende kadens midt i.", "Se etter noe uvanlig. Den *begynner* på dominanten. De fleste låter begynner hjemme. Denne begynner på vei hjem fra et sted vi aldri har vært."] },
    `«Den begynner med et komma», sier Risten. «Hvem begynner med et komma?»

Ingen svarer. Dawit skriver det ned likevel.

### Gi akkorden en farge

Legger du til en tone på en treklang, får den en ny farge. Tonen sju trinn over grunntonen gir en **septimakkord**. Det finnes to vanlige utgaver på dur, og forskjellen er én halvtone.`,
    { f: F.noter("C4+E4+G4:4 | C4+E4+G4+H4:4 | C4+E4+G4+Bb4:4 | C4+F4+G4:4", { takt: "4/4", b: 520, akk: ["C", "Cmaj7", "C7", "Csus4"], alt: "Fire akkorder med C som grunntone" }) + F.lyder([rekke("C:8"), rekke("Cmaj7:8"), rekke("C7:8"), rekke("Csus4 C")], { navn: ["C", "Cmaj7", "C7", "Csus4 til C"] }), t: "C er ren. Cmaj7 er myk og litt lengtende. C7 vil videre, oftest til F. I Csus4 er tersen byttet ut med F, så akkorden er verken dur eller moll før F faller ned til E." },
    { eks: "Bygg Fmaj7 og F7 ved å telle halvtoner.", los: ["En durtreklang er 4 + 3 halvtoner. F + 4 = **A**. A + 3 = **C**.", "Stor septim ligger 4 halvtoner over kvinten: C + 4 = **E**. Fmaj7 = F – A – C – E.", "Liten septim ligger 3 halvtoner over kvinten: C + 3 = **Ess**. F7 = F – A – C – Ess.", "Kontroll: Den store septimen skal ligge én halvtone under grunntonen en oktav opp. E ligger rett under F. Det stemmer."] },
    `### Lån fra nabohuset

C-dur og c-moll har samme grunntone, men ulike toner på tredje, sjette og sjuende trinn. Bruker du en akkord fra c-moll midt i en låt i C-dur, har du en **lånt akkord**. Øret venter en lys tone og får en mørk.`,
    { tab: [["I C-dur", "Lånt fra c-moll", "Tonen som er ny", "Virker ofte"], ["F (F–A–C)", "Fm (F–Ass–C)", "Ass", "vemodig, som et tilbakeblikk"], ["Am (A–C–E)", "Ass (Ass–C–Ess)", "Ass og Ess", "stort, som i filmmusikk"], ["Hdim (H–D–F)", "B (B–D–F)", "B", "rufsete, som i rock"]], t: "Tre vanlige lån. «Dim» betyr forminsket: to små terser oppå hverandre." },
    { f: akkrad([["uten lån", "C F C G C:8"], ["lånt Fm", "C Fm C G C:8"], ["lånt B", "C Bb F C C:8"]], { merk: { 1: [1], 2: [1] } }), t: "Hør de to første etter hverandre. Bare akkord nummer to er ny. Den tredje bruker en lånt B-dur-akkord, og er vanlig i rock." },
    { regel: "En lånt akkord virker fordi den er et brudd. Bruker du tre i hvert vers, er det ikke lenger noe å bryte med.", navn: "Bruk den sjelden" },
    `### La bassen fortelle

Bassen trenger ikke spille grunntonen. Skriver du **C/H**, betyr det C-dur med tonen H i bassen. Skråstreken skiller akkorden fra basstonen. Slik kan bassen gå trinn for trinn mens akkordene nesten står stille: C – C/H – Am – Am/G – F. Bassen går C – H – A – G – F.`,
    { f: akkrad([["uten linja", "C C Am Am F:8"], ["med linja", "C C/H Am Am/G F:8"]], { merk: { 1: [1, 3] } }), t: "De samme akkordene to ganger. Følg bare bassen, og nynn den." },
    `### Bach som akkordrekke

Johann Sebastian Bach lot akkordene være selve stykket. **Preludium i C-dur** har ingen vanlig melodi. Hver takt er én akkord, brutt opp i åtte toner som spilles to ganger. Derfor kan du lese stykket som et besifringsark med pynt.`,
    ...sang("preludium_c", { opph: "Johann Sebastian Bach, 1722 (død 1750). De fire første taktene.", noter: { takter: [1, 4], akk: true }, deler: [[1, 4]], t: "De fire første taktene. Tonene i hver takt er brutte akkorder: C, Dm med C i bassen, G7 med H i bassen, og C igjen.", gjor: "1. Spill hver takt som én blokk først: alle tonene samtidig.\n2. Spill bare bassen: C – C – H – C. Den flytter seg nesten ikke.\n3. Bryt akkordene opp i Bachs rekkefølge.\n4. Lag ditt eget preludium: Velg fire akkorder, lag ett mønster på åtte toner, og bruk det samme mønsteret på alle fire." }),
    `Dette avgjør også saken om nettsiden. Bachs preludium har bevegelse i hver eneste takt, og harmoniene drar i hverandre. Ventemusikken har én melodi over én akkord per takt. «Ikke Bach», skriver Dawit. «Noen som har sunget.»

### Flytt hjemmet

Å skifte toneart inne i et stykke heter **modulasjon**. Mange poplåter løfter siste refreng en hel tone. Vil du at løftet skal komme mykt, spiller du dominanten i den *nye* tonearten først.`,
    { eks: "Et refreng går C – Am – F – G. Løft det en hel tone, og finn akkorden som leder dit.", los: ["Flytt alle akkordene to halvtoner opp: C → D, Am → Hm, F → G, G → A.", "Det nye refrenget: **D – Hm – G – A**.", "Finn dominanten i D-dur: femte trinn er A. Med septim blir den **A7**.", "Sett A7 i den siste takten før løftet: … F – G – **A7** | **D** …", "Sjekk melodien: Var toppen D5, er den nå E5. Når alle den?"] },
    `### Andre skalaer enn dur og moll

Spill bare hvite tangenter, men begynn et annet sted. Fra D til D får du **dorisk**. Den ligner moll, men sjette trinn er lysere. Fra G til G får du **miksolydisk**. Den ligner dur, men sjuende trinn er lavere, så ledetonen er borte. Folkemusikk, jazz og rock bruker dem mye. Riffet i mange rockelåter er rett og slett I – ♭VII – IV, som er miksolydisk.`,
    { f: F.noter("D4 E4 F4 G4 | A4 H4 C5 D5", { takt: "4/4", b: 520, tekst: "1 2 3 4 5 6 7 1", merk: [5] }) + F.lyder([{ bpm: 100, spor: [{ n: "D4 E4 F4 G4 A4 H4 C5 D5:3", i: "fele", s: .8 }, { n: "D3+A3:10", i: "cello", s: .5 }] }, { bpm: 100, spor: [{ n: "G4 A4 H4 C5 D5 E5 F5 G5:3", i: "fele", s: .8 }, { n: "G3+D4:10", i: "cello", s: .5 }] }], { navn: ["D-dorisk", "G-miksolydisk"] }), t: "D-dorisk i noter, med den sjette tonen merket. Lytt etter den sjette tonen i dorisk og den sjuende i miksolydisk." },
    ...sang("nattkatten", { deler: [[1, 4], [5, 8], [9, 12], [13, 16]], vers: false, t: "**Nattkatten** er bygd av rekken II – V – I, som er grunnsteinen i mye jazz: Dm7 – G7 – Cmaj7. Finn den to ganger. I takt 9 og 10 kommer den samme bevegelsen i moll.", gjor: "1. Spill bare grunntonene D – G – C, én per takt, med sving.\n2. Legg på akkordene med kort anslag på 2 og 4.\n3. Spill melodien. Den begynner etter eneren i nesten hver frase.\n4. Bytt ut melodien i de fire siste taktene med din egen. Bruk akkordtonene som trygge steder." }),
    { feil: "«Jo flere rare akkorder, jo bedre låt.»", rett: "Akkordene skal støtte noe. Finn det ene ordet i teksten som er viktigst, og legg overraskelsen der. Resten kan være helt vanlig." }
  ], oppg: [
    O(1, "Hvilken akkord er dominanten i F-dur? Hva er dominanten i D-dur?", "C i F-dur, og A i D-dur."),
    O(2, "Skriv tonene i Gmaj7 og G7.", "Gmaj7 = G – H – D – F♯. G7 = G – H – D – F."),
    O(3, "En låt i G-dur bruker en lånt mollsubdominant. Hvilken akkord er det, og hvilken tone er ny?", "Cm (C – Ess – G). Den nye tonen er Ess."),
    O(4, "Lag en basslinje som går trinnvis ned fra G til C i G-dur, med akkordene G, Em og C. Skriv akkordene med skråstrek der det trengs.", "For eksempel G – G/F♯ – Em – Em/D – C. Bassen går G – F♯ – E – D – C."),
    O(5, "Ventemusikken begynner på V7. Foreslå en annen første akkord, og forklar hvordan den passer med melodien H – A – F i takt 1.", "For eksempel Hdim (H – D – F), som har to av tonene, eller Dm, som har A og F. G7 har H og F. Legg merke til at H er den tonen som låser valget: Var den en annen, kunne akkorden også vært en annen.")
  ] },

  { navn: "Fra øre til papir", ferd: ["mu10-notasjon"], antall: [1, 1, 1, 0, 1], inn: [
    `10B har et opptak av ventemusikken, men ingen noter. Skal korpset spille den, må noen skrive den ned. Å skrive ned musikk du hører, heter å **transkribere**. Det høres vanskelig ut fordi folk prøver å gjøre alt på en gang.`,
    { regel: "1. **Puls og takt:** Klapp. Finn eneren. Tell taktene.\n2. **Hjemme:** Nynn til du finner tonen melodien vil hvile på. Den er 1.\n3. **Trinntall:** Sett tall på resten, frase for frase.\n4. **Rytme:** Hvilke toner er lange? Hvilke kommer mellom slagene?\n5. **Skriv:** Velg toneart, og gjør tallene om til toner.\n6. **Prøv:** Spill det du har skrevet, sammen med opptaket.", navn: "Seks steg fra øre til papir" },
    `Trinntallene er det viktigste redskapet. De forteller hvor tonen er *i forhold til hjemme*, og de er like i alle tonearter. Du trenger ikke vite om låta går i C eller D for å begynne.`,
    { eks: "Du hører en frase på to takter i 4/4. Den hviler til slutt. Slik kan du skrive den ned.", f: F.lyder([{ n: "G4 A4 H4:2 A4 G4:3", i: "floyte", bpm: 84 }], { navn: ["Hør frasen"] }), los: ["**Puls:** Fire slag i takten. Fem toner til sammen.", "**Hjemme:** Den siste tonen er roligst. Den får tallet 1.", "**Trinn:** Første tone er lik den siste, altså 1. Så går det opp: 1 – 2 – 3. Så ned igjen: 2 – 1.", "**Rytme:** Den tredje tonen varer to slag, og den siste varer tre. Resten varer ett slag hver: 1 + 1 + 2 = 4 og 1 + 3 = 4. Begge taktene går opp.", { t: "**Skriv:** I G-dur er 1 = G, 2 = A og 3 = H. Ferdig:", f: F.noter("G4 A4 H4:2 | A4 G4:3", { takt: "4/4", toneart: 1, b: 420, tekst: "1 2 3 2 1" }) }] },
    `Her er ventemusikken etter en time med trinntall. Legg merke til at frasene er på fire takter, og at takt 7 nesten er lik begynnelsen av takt 6.`,
    { tab: [["Takt", "Trinntall", "Takt", "Trinntall"], ["1", "7 6 4", "5", "3 6 7 1"], ["2", "3 4 5", "6", "5 6 7"], ["3", "6 5 6 1", "7", "5 6 5"], ["4", "7 6 5", "8", "3"]], t: "Ventemusikken i trinntall. 1-tallene i takt 3 og 5 er den høye grunntonen." },
    `### B eller H?

Dawit vil spare tid og lar et program skrive notene fra opptaket. Det tar fire sekunder og blir nesten riktig. Programmet tror det er 2/4, og det har skrevet navn på tonene. Den første heter **B**.

«Det er H», sier Risten.

«Det står B.»

Begge har rett. I Norge, Tyskland og noen andre land heter den hvite tangenten under C **H**, og den svarte ved siden av heter **B**. I engelskspråklige land, og dermed i de fleste programmer og på nettet, heter den hvite **B** og den svarte **B♭**, uttalt «bi flat».`,
    { tab: [["Tangenten", "Norsk", "Internasjonalt"], ["hvit, rett under C", "H", "B"], ["svart, mellom A og H", "B", "B♭"], ["akkord på den hvite", "H-dur, Hm", "B, Bm"], ["akkord på den svarte", "B-dur, Bm", "B♭, B♭m"], ["andre svarte", "Ess, Ass", "E♭ (Eb), A♭ (Ab)"]], t: "Denne boka bruker norske navn. Finner du besifring på nettet, betyr B nesten alltid norsk H." },
    `Dette skaper trøbbel i band hver eneste uke. Skriv øverst på arket hvilke navn du bruker, så er saken grei.

### Mange kart over det samme

Ingen notasjon viser alt. Den velger ut noe og lar resten være. Velg etter hva den som skal spille, trenger.`,
    { f: F.noter("E4 G4 A4 G4 | E4:4", { takt: "4/4", b: 520, akk: ["Am", "", "", "", "Em"], alt: "En frase på to takter i noter" }) + F.tabell([["Kart", "Den samme frasen"], ["Trinntall i C", "3 5 6 5 | 3"], ["Besifring", "Am | Em"], ["Gitartab, streng og bånd", "1. streng: 0 3 5 3 | 0"]]), t: "Fire kart over to takter. Tab-linja sier hvor fingeren skal, men ikke hvor lenge tonene varer. Besifringen sier ingenting om melodien." },
    { tab: [["Notasjon", "Viser best", "Utelater ofte"], ["Noter", "tonehøyde og lengde", "klangfarge, sving"], ["Besifring", "akkorder og form", "melodi og rytme"], ["Tab", "hvor fingrene skal", "rytmen"], ["Pianorull", "nøyaktig tid og høyde", "frasering, fingre"], ["Grafisk partitur", "tetthet, retning, klang", "nøyaktige toner"]], t: "Velg kartet etter turen." },
    `### Besifringsarket

I band er ofte ett ark nok. Hver rute er én takt. To prikker ved en tykk strek betyr «gjenta». Har delen to ulike slutter, spiller du **1. hus** første gang. Andre gang hopper du over det og går rett til **2. hus**.`,
    { f: ark(["|:", "C", "Am", "1:F", "1+G", ":|", "2:F", "2+C"], { per: 6, tittel: "Refreng" }), t: "Første gang: C – Am – F – G. Andre gang: C – Am – F – C. Til sammen åtte takter på seks ruter." },
    `### Finn akkordene med øret

Ikke let etter alle tonene. Syng med **bassen** først. I de fleste enkle låter er basstonen grunntonen. Prøv trinn I, IV og V før du prøver noe annet. Syng så tersen over: Er den lys eller mørk? Da vet du om akkorden er dur eller moll. Resten er kontroll.

### Når klarinetten sier C

Noen instrumenter klinger annerledes enn det som står på arket. De kalles **transponerende**. En klarinett i B som spiller en skreven C, klinger som B, altså en hel tone lavere. En altsaksofon i Ess klinger ni halvtoner lavere enn skrevet.`,
    { eks: "Korpset skal spille begynnelsen av ventemusikken. Pianoet spiller H – A – F. Hva må stå på arket til en klarinett i B?", los: ["Klarinetten klinger **én hel tone lavere** enn det som er skrevet.", "Derfor må vi skrive **én hel tone høyere** enn det vi vil høre.", "H + to halvtoner = **C♯**. A + to halvtoner = **H**. F + to halvtoner = **G**.", "Klarinettarket: **C♯ – H – G**. Tonearten flyttes også: C-dur blir D-dur, med to kryss.", "Kontroll: Spiller klarinetten C♯, hører vi en hel tone under, altså H. Riktig."] },
    `Et noteprogram gjør dette på et sekund. Men du må vite *at* det skal gjøres, ellers sitter seksten korpsmusikere med feil ark på generalprøven.

### En å øve på

**Linstead Market** er en folkesang fra Jamaica om en mor som kommer hjem fra markedet uten å ha solgt noe. Den er fin å transkribere, fordi andre halvdel nesten er lik første.`,
    ...sang("linstead_market", { deler: [[1, 4], [5, 8], [9, 12], [13, 16]], oversatt: true, t: "Tre akkorder: D, G og A7. Sammenlign takt 1–4 med 5–8 før du leser videre: Hvor skiller de lag?", gjor: "1. Dekk til notene. Hør sangen, og skriv trinntall for de fire første taktene.\n2. Avdekk og rett.\n3. Skriv akkordene som et besifringsark. Bruk gjentakstegn der du kan.\n4. Syng sammen. Gitaren slår kort på 2 og 4, og bassen er rund og dyp." }),
    { feil: "«Programmet har skrevet ut notene, så da er de riktige.»", rett: "Programmer tar ofte feil av takt, oktav og fortegn, og de skriver pynt som egne toner. Spill notene sammen med opptaket. Øret ditt er fasiten." },
    `Og noe får aldri plass på et ark: svingen i en beat, pynten i en slått, lufta i en stemme. Derfor bruker folk både noter og opptak. Noter forteller hva som skal spilles. Opptaket forteller hvordan det kan låte.`
  ], oppg: [
    O(1, "Hva er det første du bør finne når du skal skrive ned en låt? Hva er det andre?", "Først puls og takt, så grunntonen (hjemme)."),
    O(2, "Skriv trinntallene 1 – 3 – 5 – 6 – 5 som toner i F-dur.", "F – A – C – D – C."),
    O(3, "På en engelsk nettside står akkordene G – Bm – C – B♭. Skriv dem med norske navn.", "G – Hm – C – B."),
    O(4, "Hvor mange takter blir dette: gjentakstegn, fem vanlige takter, 1. hus med to takter, gjentakstegn, 2. hus med tre takter?", "Første gang: 5 + 2 = 7. Andre gang: 5 + 3 = 8. Til sammen 15 takter."),
    O(5, "Skriv ned refrenget til en låt du kan utenat på to ulike måter. Gi arkene til to som ikke vet hvilken låt det er. Hva klarte de å finne ut fra hvert ark?", "Det finnes ikke én fasit. Et godt svar sammenligner hva notasjonene viste og utelot, for eksempel at besifringen ga riktig stemning, men ingen melodi, mens trinntallene avslørte låta uten at rytmen var riktig.")
  ] },

  { navn: "Fra 32 sekunder til en låt", ferd: ["mu10-produksjon"], antall: [1, 1, 1, 0, 1], inn: [
    `Åpningsnummeret skal være ventemusikken, men ingen vil sitte og høre den fem ganger på rad. Dawit har åtte takter og trenger to og et halvt minutt. Det er det samme problemet alle produsenter har: *Hvordan blir en god loop til en låt?*

### Lag det fulleste stedet først

Mange begynner med introen og kommer aldri videre. Begynn heller med **refrenget**, stedet der alt er med. Kopier det utover hele låta. Så gjør du det motsatte av det du tror: Du **tar bort**.`,
    { f: sporkart(["intro", "del 1", "del 2", "stopp", "del 3", "slutt"], [8, 16, 16, 4, 16, 8], { Melodi: [1, 1, 1, 0, 1, 1], Akkorder: [0, 1, 1, 1, 1, 0], Bass: [0, 1, 1, 0, 1, 0], Trommer: [0, 0, 1, 0, 1, 0], Kor: [0, 0, 0, 1, 1, 0] }), t: "Dawits arrangement. Melodien begynner alene, akkurat som i telefonen. Alt er med samtidig bare ett sted." },
    { eks: "Hvor lang blir låta hvis den spilles i 108 slag i minuttet?", los: ["Tell takter: 8 + 16 + 16 + 4 + 16 + 8 = **68 takter**.", "Fire slag i hver takt: 68 · 4 = **272 slag**.", "Ett slag varer 60 : 108 ≈ 0,556 sekunder.", "272 · 60 : 108 ≈ **151 sekunder**, altså 2 min 31 s.", "I telefonens tempo, 60, ville den samme låta vart 272 sekunder: over fire og et halvt minutt."] },
    `### Hvert lag har en jobb

Spør om hvert spor: *Hva mister låta hvis dette er borte?* Hvis svaret er «ingenting», har du svaret.`,
    { tab: [["Jobb", "Spørsmål", "Vanlige lyder"], ["Puls", "Hva får foten til å gå?", "hi-hat, shaker, klapp"], ["Bunn", "Hva holder alt oppe?", "bass, basstromme"], ["Harmoni", "Hva gir farge?", "piano, gitar, synth"], ["Fokus", "Hva skal vi høre på nå?", "sang, solo, melodi"], ["Krydder", "Hva belønner den som hører nøye?", "ekko, en lyd som bare kommer én gang"]], t: "Fem jobber. Bare **ett** lag bør være i fokus om gangen." },
    { f: F.trommer({ hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....x.......x...", basstromme: "x......xx......." }, { navn: "Trommene i del 2", tall: true }), t: "Fire ruter per slag. Skarptromma er på 2 og 4. Det andre basstrommeslaget kommer rett før 3, så det skyver låta framover." },
    `### Fortell at noe er på vei

Øret liker å bli varslet. En **overgang** kan være en fill, et sug, en stigende lyd, eller at noe forsvinner. Det siste er billigst og virker best. Tar du bort bassen og trommene i de to siste slagene før refrenget, blir det første slaget i refrenget enormt, uten at du har skrudd opp noe som helst.`,
    { f: F.lyder([{ bpm: 108, spor: [{ n: "G4+C5+E5:4 A4+C5+F5:4 G4+C5+E5:4 G4+H4+D5:4 G4+C5+E5:8", i: "sagtann", s: .5 }, { n: "C3 C3 C3 C3 F2 F2 F2 F2 C3 C3 C3 C3 G2 G2 G2 G2 C3 C3 C3 C3", i: "synthbass", s: .8 }], tr: { basstromme: "x...x...x...x...x...x...x...x...x...x...x...x...x...x...x...x...x...x...x...x...", klapp: "....x.......x.......x.......x.......x.......x.......x.......x.......x.......x..." } }, { bpm: 108, spor: [{ n: "G4+C5+E5:4 A4+C5+F5:4 G4+C5+E5:4 G4+H4+D5:2 r:2 G4+C5+E5:8", i: "sagtann", s: .5 }, { n: "C3 C3 C3 C3 F2 F2 F2 F2 C3 C3 C3 C3 G2 G2 r r C3 C3 C3 C3", i: "synthbass", s: .8 }], tr: { basstromme: "x...x...x...x...x...x...x...x...x...x...x...x...x...x...........x...x...x...x...", klapp: "....x.......x.......x.......x.......x.......x.......x.......x.......x.......x..." } }], { navn: ["Uten stopp", "Med stopp"] }), t: "Den samme overgangen to ganger. I den andre er det to slag med stillhet før takt 5. Hvilken takt 5 kjennes størst?" },
    `### Klokka i låta

Et ekko som ikke passer med pulsen, låter rotete. Regn det ut, så danser det med. Ett minutt er 60 000 millisekunder.`,
    { eks: "Dawit vil ha et ekko på melodien i 108 slag i minuttet. Hva skal han stille det på?", los: ["Lengden på ett slag: 60 000 : 108 ≈ **556 millisekunder**.", "Et halvt slag: 556 : 2 = **278 ms**. Det gir et ekko mellom slagene.", "Tre kvart slag: 556 · 0,75 = **417 ms**. Det gir et ekko som kjennes som en synkope.", "Han prøver alle tre. 556 blir tungt og sakte, 278 blir travelt. 417 får melodien til å svare seg selv. Han velger det, og skriver ned hvorfor."] },
    `### Forandring uten nye toner

**Automatisering** betyr at en innstilling flytter seg underveis: styrken stiger, et filter åpner seg, klangen blir lengre. Dawit lar introen begynne med telefonlyd, tynn og smal, og åpner filteret sakte over åtte takter. Når del 1 kommer, er det som om noen har tatt av røret og sluppet musikken ut i rommet.

### Si hvorfor

Et valg du kan forklare, er et valg andre kan hjelpe deg med. «Jeg synes det var kult» stopper samtalen. «Jeg tok bort bassen så refrenget skulle kjennes tyngre» åpner den. Da kan noen svare: «Jeg merket det ikke. Hva om stoppen er lengre?»`,
    { gjor: "1. Lag åtte takter som er det fulleste stedet i en låt. Høyst fem spor.\n2. Kopier dem til fire deler.\n3. Ta bort minst to spor i den første og den tredje delen.\n4. Lag én overgang der noe forsvinner.\n5. Automatiser én ting.\n6. Hør hele låta uten å røre noe. Skriv ned hvert sted tankene dine drar et annet sted. Det er der den trenger en forandring.", navn: "Fra loop til låt" },
    ...sang("baklysblues", { t: "En tolvtakters blues er en ferdig form du kan produsere i. Tre linjer på fire takter: Si det, si det igjen, og svar.", gjor: "1. Programmer trommer med sving og en gående bass.\n2. Legg sangen i takt 1–2, 5–6 og 9–10. Resten av taktene er hull.\n3. La et instrument svare i hullene, med noe nytt hver gang.\n4. Skriv et tredje vers. Første linje synges to ganger, og den tredje må rime." }),
    { feil: "«Låta er kjedelig, så jeg legger på et spor til.»", rett: "Prøv å dempe ett først. Hvis låta blir bedre, var det trangt der inne. Kontrast lages like mye av det som mangler, som av det som er der." }
  ], oppg: [
    O(1, "Hvorfor lønner det seg å lage refrenget før introen?", "Refrenget er det fulleste stedet. Når det virker, kan du lage resten av låta ved å ta bort og variere. Begynner du med introen, vet du ikke hva den skal lede til."),
    O(2, "Hvor mange sekunder varer 16 takter i 4/4 når tempoet er 120?", "16 · 4 = 64 slag. 64 · 0,5 = 32 sekunder."),
    O(3, "Regn ut et helt og et halvt slag i millisekunder for 150 slag i minuttet.", "60 000 : 150 = 400 ms. Halvparten er 200 ms."),
    O(4, "En låt er 72 takter lang i 4/4 og varer nøyaktig 2 minutter og 24 sekunder. Hva er tempoet?", "72 · 4 = 288 slag. 2 min 24 s = 144 sekunder. 288 : 144 = 2 slag i sekundet, altså 120 slag i minuttet."),
    O(5, "Tegn et formkart for en låt på omtrent to minutter, der du begrunner hver gang et lag kommer inn eller forsvinner. Skriv takter og tempo, og vis at lengden stemmer.", "Et godt svar har minst fire deler, varierer antall lag, har en begrunnelse per endring og et regnestykke. For eksempel 60 takter i 120: 60 · 4 · 0,5 = 120 sekunder.")
  ] },
  ...BOKER["musikk-10"].del2()
  ],
  sam: ["Dominanten trekker hjem. V – I er punktum, stopp på V er komma, V – vi er en skuffende kadens.", "En lånt akkord virker fordi den bryter med tonearten.", "Transkriber i rekkefølge: puls, grunntone, trinntall, rytme.", "Hvit tangent under C heter H på norsk og B internasjonalt.", "Lag det fulleste stedet først, og ta bort.", "I en miks er volum halve jobben. Skru ned det som er i veien.", "Alle lyder kan være materiale, men valgene må være dine.", "Mål, grep, virkning: Lytt på nytt etter hvert valg."] }
]; }];
}
