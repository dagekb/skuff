/* Mat og helse 8, kapittel 6: klima og svinn (uke 4, dag 26–30, 25.–29. januar 2027). HER kommer løsningen på hvorfor kantina taper penger.
   Dunken mandag 25. januar (veid og sortert): skrell, skall og grut 1,9 · rester fra tallerkenene 1,3 · laget, men aldri solgt 2,1 (6 porsjoner à 350 g) = 5,3 kg.
   Høsten: 80 laget, 60 solgt: 20 porsjoner = 7 kg og 20 · 16,50 = 330 kr om dagen. 75 dager: 1500 porsjoner, 525 kg, 24 750 kr. Med 62 laget: 1500 − 1023 − 240 = +237 kr om dagen.
   Tre forslag, én høstdag: A pris 30 kr og 10 kunder borte: 50 · 30 = 1500, resultat −60 (som før). B råvarer 13 kr: 1500 − 1040 − 240 = +220. C lag 62: +237.
   Uke 4: laget/solgt 68/62, 68/64, lista fra onsdag 66/66, 68/68, 70/70. Etter uka −2330. 10 dager igjen: 233 kr om dagen.
   Bolognesen: 400 g kjøttdeig = 9,48 kg. Halvt om halvt: 200 g (4,74) + 120 g linser (0,24) = 4,98 kg. Klimatall: CICERO 2021 (F.MATTALL). */
{
const { S, ROD, GRONN, GUL, BLA, GRA, LYS, P, C, E, R, G, TX, strek, pil, fig, inn, seri, mat, rett, verk, kassa, kurve, plan, liggende, flytkort, sjekk, kort, lapper } = BOKER["mathelse-8"].v;

const STAL2 = "#d5dade";
/* Dunken på vekta, med innholdet sortert i tre lag */
const dunk = () => fig(620, 330, P("M40 60H232L214 284H58Z", "#4f8a5e", 3) + R(28, 38, 216, 24, "#3f7350", 8, 3) + P("M62 92H210L206 142H66Z", "#d9a066", 1.6) + P("M66 142H206L203 176H69Z", "#e8cf9a", 1.6) + P("M69 176H203L199 268H73Z", "#b5402f", 1.6) + R(50, 288, 172, 28, STAL2, 6, 2.4) + R(108, 294, 56, 17, "#fff", 2, 1.4) + strek("M210 116H290", S, 2) + strek("M206 158H290", S, 2) + strek("M202 222H290", S, 2) + TX(300, 112, "skrell, skall og grut", { s: 20, a: "start" }) + TX(300, 136, "1,9 kg", { s: 20, a: "start", v: 500 }) + TX(300, 164, "igjen på tallerkenene: 1,3 kg", { s: 20, a: "start" }) + TX(300, 218, "laget, men aldri solgt", { s: 20, a: "start", f: ROD, v: 800 }) + TX(300, 242, "2,1 kg", { s: 20, a: "start", v: 500 }) + TX(300, 306, "i alt 5,3 kg", { s: 20, a: "start" }), "En grønn dunk på en vekt. Innholdet er sortert: skrell, skall og grut 1,9 kilo, rester fra tallerkenene 1,3 kilo, og mat som ble laget, men aldri solgt, 2,1 kilo. I alt 5,3 kilo.", 620);
/* Én høstdag: 80 ruter, 20 av dem i dunken */
const hostdag = () => fig(620, 236, seri(80, i => { const x = 4 + (i % 20) * 30.6, y = 6 + Math.floor(i / 20) * 40; return E(x + 13, y + 17, 13, 13, i < 60 ? "#dff0e4" : "#fbe3d6", 1.6, i < 60 ? GRONN : ROD) + E(x + 13, y + 17, 8, 8, i < 60 ? "#8fc39c" : "#e08a72", 0); }) + C(18, 190, 10, "#8fc39c", 1.6, GRONN) + TX(36, 197, "60 solgt", { s: 19, a: "start" }) + C(180, 190, 10, "#e08a72", 1.6, ROD) + TX(198, 197, "20 i dunken: 330 kr", { s: 19, a: "start", f: ROD, v: 800 }) + TX(4, 228, "Underskuddet var 60 kr. Det er mindre enn fire av de røde tallerkenene.", { s: 18, a: "start", v: 500 }), "80 små tallerkener. 60 er grønne og solgt, 20 er røde og havnet i dunken. De 20 kostet 330 kroner. Underskuddet var 60 kroner.", 620);
/* Køen før og etter */
const ko = () => fig(620, 176, [["før", 14], ["med lista", 5]].map(([n, koMin], i) => { const y = 34 + i * 62, X = m => 110 + m * 19.6; return TX(98, y + 25, n, { s: 19, a: "end" }) + R(X(0), y, koMin * 19.6, 38, "#fbe3d6", 4, 2, ROD) + TX(X(koMin / 2), y + 25, koMin > 8 ? "kø, 14 min" : "kø, 5", { s: 18 }) + R(X(koMin), y, (25 - koMin) * 19.6, 38, "#dff0e4", 4, 2, GRONN) + TX(X(koMin + (25 - koMin) / 2), y + 25, "spise, " + (25 - koMin) + " min", { s: 18 }); }).join("") + TX(110, 20, "11.30", { s: 18, a: "start" }) + TX(600, 20, "11.55", { s: 18, a: "end" }), "Matpausen på 25 minutter for den som står sist i køen. Før: 14 minutter i kø og 11 til å spise. Med lista: 5 minutter i kø og 20 til å spise.", 620);

BOKER["mathelse-8"].mer.push(() => [
{ navn: "Klima og svinn", laer: ["hva klimaavtrykk er, og hva som betyr mest for det", "hvorfor folk er uenige om kjøtt, og hva begge sider har rett i", "hvor maten blir borte på veien, og hvilke grep som virker", "å måle, regne og finne årsaken til et problem"],
  inn: [
    `Mandag 25. januar klokka 12.05 bærer Aslak ut den grønne dunken. Det må to til, så han roper på Yusuf. Halvveis over skolegården stopper Aslak.

    «Hvorfor er den så tung?» sier han.

    «Det er mat i den», sier Yusuf.

    «Ja», sier Aslak. «*Hvorfor det?*»

    De ser på hverandre. Så snur de og bærer den inn igjen.`,
    { snakk: "Aslak har skrevet om dunken i vaktloggen siden uke 50. Hvorfor tror du ingen stoppet opp ved det? Finnes det noe på skolen din som alle ser, og ingen spør om?" },
    `Du har nå fulgt kantina i 25 dager, og alle tallene du trenger for å finne ut hva som er galt, har stått i boka siden første kapittel. Klassen har lett etter svaret i oppskriftene, i prisen, i smaken og i råvarene.

    Vil du prøve først, blar du tilbake til kassaboka for høsten og ser på hvor mye som ble laget, og hvor mye som ble solgt. Regn i kroner. Svaret står i del C.`
  ],
  del: [
    { navn: "Hva maten koster lufta", ferd: ["mh8-klima"], km: "KM13640", antall: 3, inn: [
      `Tenk på to tacoer, en med kjøttdeig og en med bønner. De tar like lang tid å lage og er like gode. Men de har hatt svært ulike reiser før de kom hit, og den ene har satt et mye større spor etter seg.

      Alt vi spiser, har gitt utslipp av klimagasser på veien. Summen kalles matens **klimaavtrykk**, og måles i **kilo CO₂-ekvivalenter**. Mellom en firedel og en tredel av verdens utslipp kommer fra mat.`,
      `### Tre gasser
      **Karbondioksid** kommer fra maskiner, transport og skog som blir hogd. **Metan** kommer blant annet fra **drøvtyggere** og rismarker. Når mikrobene i magen til en ku eller en sau bryter ned gras, dannes det metan, og dyret raper det ut. **Lystgass** kommer fra gjødsel. For å kunne sammenligne regner forskerne om alle tre til hvor mye CO₂ som ville gitt samme oppvarming. Det er det ordet *ekvivalenter* betyr.`,
      { f: liggende([["lam", 33.9], ["storfe", 23.7], ["ost", 16.5], ["laks", 8.2], ["svin", 6.4], ["kylling", 5.5], ["ris", 4.5], ["egg", 4.3], ["hvit fisk", 2.9], ["bønner, linser", 2], ["brød og korn", 1.9], ["grønnsaker", 1.1], ["poteter", 0.5]], { L: 150, alt: "Kilo CO2-ekvivalenter per kilo mat: lam 33,9, storfe 23,7, ost 16,5, laks 8,2, svin 6,4, kylling 5,5, ris 4,5, egg 4,3, hvit fisk 2,9, bønner og linser 2, brød og korn 1,9, grønnsaker 1,1, poteter 0,5." }), t: "Kilo CO₂-ekvivalenter per kilo mat. Norske tall fra CICERO (2021). Ris og poteter er snitt for verden. Alle er anslag.", stor: true },
      `### Reisen betyr mindre enn du tror
      «Kortreist er alltid best for klimaet» er en av de mest gjentatte setningene om mat. For de fleste varer er transporten likevel under ti prosent av avtrykket. *Hva* du spiser, betyr mer enn hvor langt det har reist. Det store unntaket er mat som har **flydd**.`,
      { tab: [["Fraktes med", "Gram CO₂ for 1 tonn i 1 km"], ["fly", "1 130"], ["lastebil", "200"], ["tog", "50"], ["skip", "10"]], t: "Fly slipper ut over hundre ganger så mye som skip" },
      { eks: "Hva gir mest utslipp: å frakte en kilo bananer 9 500 km med skip, eller en kilo asparges 9 500 km med fly?", los: ["Bananer: 1 kg er 0,001 tonn. 0,001 · 9 500 · 10 g = 95 g.", "Asparges: 0,001 · 9 500 · 1 130 g = 10 735 g, altså nesten 11 kg.", "Samme strekning, og over hundre ganger så mye. Asparges i mai kan komme fra Norge. Asparges i januar har ofte tatt fly."] },
      `### Per kilo er ikke hele sannheten
      Ost har høyt tall, men du legger 20 gram på skiva, ikke en kilo. Melk og kjøtt gir protein, kalsium og jern. Agurk gir mest vann. Et ærlig regnestykke spør derfor også: Hvor mye bruker vi av det? Hva får vi igjen? Kunne jorda vært brukt til noe annet?

      Og så er det kua. Den raper metan, og det er sant. Den gjør gras om til mat på steder der ingen kan dyrke korn, og det er også sant. Beitedyr holder landskap åpne som mange blomster og insekter er avhengige av, og de gir arbeid i bygdene. Samtidig spiser de fleste kyr kraftfôr, og noe av det er importert.`,
      { tab: [["Vi bør spise mindre rødt kjøtt", "Vi bør holde fram med norsk kjøtt"], ["storfe og lam har de høyeste tallene", "gras er det meste vi kan dyrke"], ["kornjord kan gi mat rett til mennesker", "beite tar vare på natur og kulturlandskap"], ["kostrådene anbefaler mer fisk og bønner", "jern og protein av god kvalitet"], ["vi kan bruke det kjøttet vi har, bedre", "arbeid og beredskap i hele landet"]], t: "Mange mener noe midt imellom, for eksempel mindre kjøtt, og mer av det fra beite." },
      `Du kan være enig med begge kolonnene samtidig. Det er slik mange politiske spørsmål ser ut når man ser nøye på dem.`,
      `### Små endringer i store gryter
      Kantina lager 68 porsjoner. Det gjør hver endring 68 ganger så stor. Tirsdag er det pasta med kjøttsaus, og Hedda bytter ut halvparten av kjøttdeigen med røde linser. Det gir mindre utslipp og lavere pris. Men først og fremst blir sausen *rundere*, fordi linsene koker ut og jevner den.`,
      { f: fig(620, 160, [["400 g kjøttdeig", 9.48, ROD, "9,5 kg"], ["200 g + 1½ dl linser", 4.98, GRONN, "5,0 kg"]].map(([t, v, f, n], i) => TX(4, 30 + i * 74, t, { s: 19, a: "start" }) + R(4, 40 + i * 74, v * 52, 30, f, 4, 2) + TX(4 + v * 52 + 10, 62 + i * 74, n, { s: 20, a: "start", v: 800 })).join(""), "Klimaavtrykket fra kjøttet og linsene i en bolognese til fire. Med 400 gram kjøttdeig 9,5 kilo, med 200 gram kjøttdeig og halvannen desiliter linser 5 kilo."), t: "Bolognese til fire, bare kjøttet og linsene, i CO₂-ekvivalenter", stor: true },
      kort({ tittel: "Halvt om halvt-bolognese", porsjoner: 4, tid: "40 min", bilde: F.rett("pasta"), ting: [[200, "g", "kjøttdeig"], [1.5, "dl", "røde linser"], [1, "", "løk"], [2, "", "gulrøtter"], [2, "", "fedd hvitløk"], [1, "ss", "rapsolje"], [2, "ss", "tomatpuré"], [2, "bokser", "hakkede tomater (400 g)"], [2, "dl", "vann"], [2, "ts", "tørket oregano"], [1, "ts", "salt"], [350, "g", "fullkornspasta"]], utstyr: ["stor stekepanne eller gryte", "gryte til pasta", "rivjern"], steg: ["Finhakk løk og hvitløk, og riv gulrøttene. Skyll linsene i en sil.", "Brun kjøttdeigen i oljen på sterk varme, til det ikke er noe rosa igjen.", "Ha i løk, hvitløk, gulrot og tomatpuré. Fres i 3 minutter.", "Ha i linser, tomater, vann, oregano og salt. Småkok under lokk i 20 minutter. Rør av og til, for linser setter seg lett i bunnen.", "Kok pastaen i 3,5 liter vann mens sausen koker.", "Smak til. Trenger den syre, sødme eller salt?"], tips: "Uten kjøtt: Bruk 3 dl linser og 5 dl vann. En skje soyasaus gir umami." }),
      sjekk("Bolognese", "linsene er kokt helt ut, så du ikke ser dem, bare kjenner at sausen er tykk.", "Legg den lagvis med pastaplater, og du har lasagne. Ha den i en langpanne med potetmos på toppen. Den er enda bedre dagen etter.", "Er kjøttet grått og ikke brunt, var panna for full eller for kald. Brun det i to omganger neste gang."),
      { gjor: `Velg en rett dere lager ofte hjemme. Finn råvaren med størst avtrykk i diagrammet, og prøv å bytte **halvparten** med noe annet. Si det ikke til noen før de har smakt.

      Hva ble bedre? Hva ble dårligere? Hva måtte du justere?`, navn: "Halvparten" },
      `### Når maten ikke er sikker
      Et varmere klima gir mer tørke noen steder og mer flom andre steder, og da blir avlingene usikre. **Matsikkerhet** betyr at alle, hele tiden, har tilgang til nok og trygg mat. Det handler ikke bare om hvor mye som blir dyrket, men også om fred, veier, lager og om folk har råd. Verden lager nok mat til alle i dag. Likevel var det omtrent 645 millioner mennesker som ikke fikk nok i 2025, ifølge FN.`,
      { f: F.bilde("matsikkerhet", { navn: true }), t: "Fire ting må være på plass på en gang", stor: true }
    ], oppg: [
      { grad: 4, sp: "Kantina lager 68 porsjoner. Med ren kjøttsaus går det med 100 g kjøttdeig per porsjon. Med halvt om halvt går det med 50 g kjøttdeig og 30 g tørre linser. Regn ut avtrykket i begge tilfellene, og hvor mye de sparer.", svar: "Ren: 68 · 0,1 kg = 6,8 kg · 23,7 = 161 kg. Halvt om halvt: 3,4 kg · 23,7 = 80,6 kg, og linser 2,04 kg · 2 = 4,1 kg, til sammen 84,7 kg. De sparer omtrent 76 kg CO₂-ekvivalenter på én lunsj." },
      { grad: 5, sp: "«Skolekantina bør slutte å servere storfekjøtt.» Skriv en kort tekst der du først gir det beste argumentet *mot* det du selv mener, og så svarer på det.", svar: "Svaret er ditt, men det må begynne med et argument den andre siden ville kjent igjen. For eksempel: «Kua gjør gras om til mat på jord som ikke kan brukes til korn. Det er sant, men …» eller «Storfe har et av de høyeste avtrykkene. Det er sant, men …». Et godt svar bruker minst ett tall, og skiller mellom hva som er fakta, og hva du mener er viktigst." }
    ] },

    { navn: "Mat som ingen spiser", ferd: ["mh8-svinn"], km: "KM13640", antall: 3, inn: [
      `Tenk deg at du går ut av butikken med fire poser mat, setter igjen den ene på parkeringsplassen og kjører hjem. Det høres merkelig ut. Men det er omtrent slik verden behandler maten sin.

      **Matsvinn** er mat som kunne vært spist, men som blir kastet. Bananskall, eggeskall og kaffegrut er **matavfall**, men ikke matsvinn, for ingen hadde tenkt å spise dem. Skillet er viktig når du skal måle: Det er svinnet du kan gjøre noe med.`,
      { f: F.bilde("matsvinn", { navn: true }), t: "Kilo spiselig mat som kastes per innbygger i Norge på ett år (2024). Resten av de 73 kiloene kastes i andre ledd, blant annet på serveringssteder.", stor: true },
      `Norge kastet omtrent **73 kilo** per innbygger i 2024. Nesten halvparten skjer hjemme. Når mat blir kastet, er alt som ble brukt på å lage den, brukt til ingen nytte: jord, vann, arbeid, penger og energi. På verdensbasis står svinnet for 8–10 prosent av klimagassutslippene.

      Det går riktig vei. Fra 2015 til 2024 gikk svinnet i Norge ned med 24 prosent, når vi holder jordbruket utenfor. Målet er å halvere det innen 2030.`,
      { f: F.soyler([["Nådd i 2024", 24], ["Mål i 2030", 50]], { over: true }), t: "Prosent mindre matsvinn siden 2015" },
      `### Hvorfor kaster vi?
      Ingen kaster mat med vilje. Vi lager litt for mye for sikkerhets skyld. Noe blir borte bakerst i kjøleskapet. Noe kastes på dato uten at noen har smakt. Rester av måltider, frukt og grønt, og brød er det det går mest av.

      Legg merke til hva alle grunnene har til felles: Det er ikke dårlige mennesker, men dårlig *oversikt*. Derfor er det systemer som hjelper, ikke skam.`,
      `### Fire grep som virker
      1. **Planlegg.** Se i kjøleskapet før du handler, ikke etterpå.
      2. **Mål.** 70–80 gram tørr pasta og 60 gram tørr ris per person holder for de fleste. Øyemål gir nesten alltid for mye.
      3. **Først inn, først ut.** Det som må brukes først, skal stå fremst.
      4. **Frys.** Brød i skiver, rester i små bokser med navn og dato.`,
      { f: fig(620, 210, R(4, 4, 288, 196, "#eef4f8", 10, 2.6) + R(328, 4, 288, 196, "#eef4f8", 10, 2.6) + strek("M4 104H292M328 104H616", "#8fa3b3", 3) + mat("yoghurtnaturell", 24, 40, 62) + mat("hvitost", 110, 44, 62) + mat("salat", 200, 42, 66) + mat("gulrot", 20, 142, 62) + mat("melk", 112, 132, 60) + mat("smor", 206, 142, 56) + R(344, 18, 256, 74, "#fdf1c9", 6, 2.4, GUL) + mat("yoghurtnaturell", 350, 32, 58) + mat("salat", 420, 34, 60) + mat("hvitost", 500, 36, 58) + mat("gulrot", 344, 142, 62) + mat("melk", 436, 132, 60) + mat("smor", 530, 142, 56), "To kjøleskaphyller med samme varer. Til venstre står alt om hverandre. Til høyre er det som må brukes først, samlet i en gul boks foran.") , t: "Samme mat to ganger. Til høyre er alt som må brukes først, samlet i én boks.", stor: true },
      { feil: "Å la være å kaste mat er alltid riktig.", rett: "**Trygghet går foran svinn.** «Best før» kan du se bort fra når maten ser, lukter og smaker godt. «Siste forbruksdag» skal du holde deg til. Ris og pasta som har stått lenge i romtemperatur, kastes. Rester kjøles raskt og brukes innen 2–4 dager." },
      `### Rester er halvferdig mat
      Det høres trist ut med rester til middag. Kall det **forberedte råvarer** i stedet, for det er det kokker gjør. Potetene er kokt. Risen er kald og tørr, akkurat slik stekt ris vil ha den. Kyllingbeina blir kraft.`,
      { f: F.bilde("rester", { navn: true }), t: "Rester og hva de kan bli", stor: true },
      { gjor: `Sett en boks i kjøleskapet og skriv «spis meg først» på den. Alt som må brukes snart, skal i boksen. Prøv i to uker, og skriv opp hva som havner der.

      Hva var der oftest? Da vet du hva dere kjøper for mye av. Ingen trenger å skjennes på. Boksen har allerede sagt det.`, navn: "Boksen som sladrer" },
      `En restemiddag trenger fire ting: en **base** (potet, ris, pasta, brød), noe **grønt**, noe med **protein** og en **god smak** som binder det sammen. Oppskriften under er bare ett eksempel. Bytt ut alt du vil.`,
      kort({ tittel: "Pytt i panne med det du har", porsjoner: 4, tid: "25 min", bilde: F.rett("omelett"), ting: [[800, "g", "kokte poteter"], [1, "", "løk"], [300, "g", "grønnsaker, kokte eller rå"], [200, "g", "rester av kjøtt, eller bønner"], [2, "ss", "rapsolje"], [4, "", "egg"], [0.5, "ts", "salt"], ["", "", "pepper og urter"]], utstyr: ["stor stekepanne", "liten stekepanne til egg"], steg: ["Skjær alt i terninger på omtrent 1 cm. Like store biter blir like varme.", "Stek potetene i halvparten av oljen på ganske sterk varme i 8 minutter. La dem ligge i ro, så blir de sprø.", "Ha i løk og rå grønnsaker, og stek i 5 minutter til.", "Ha i kokte rester, og varm til alt er rykende varmt.", "Stek eggene i resten av oljen, og legg dem på toppen. Smak til."], tips: "Er noen allergiske mot egg, bruker du flere bønner. Syltet rødbete eller agurk ved siden av gir syre." }),
      sjekk("Pytt i panne", "potetene er sprø utenpå, og det ryker av den største biten når du deler den.", "Kald ris i stedet for poteter og soyasaus i stedet for salt, og du er på et helt annet kontinent.", "Er potetene bløte, rørte du for mye, eller panna var for full. Smaker alt likt, mangler det syre eller urter."),
    ], oppg: [
      { grad: 4, sp: "En familie på fire kaster like mye som snittet hjemme, 35 kg per person i året. Hva koster det dem i året hvis maten i snitt er verdt 80 kr per kilo, og hvor mye sparer de hvis de når målet om å halvere?", svar: "4 · 35 = 140 kg. 140 · 80 = 11 200 kr i året. Halvert svinn sparer 5 600 kr. (Prisen per kilo er et anslag. Brød koster mindre, kjøtt og ost mer.)" },
      { grad: 5, sp: "Hvem bør ha mest ansvar for å få ned matsvinnet: den enkelte, butikkene eller myndighetene? Velg én, gi to argumenter, og nevn det beste argumentet mot valget ditt.", svar: "Den enkelte: Nesten halvparten av svinnet skjer hjemme, og bare du vet hva som er i kjøleskapet ditt. Butikkene: De bestemmer pakningsstørrelser, tilbud som «3 for 2» og om varer blir satt ned i pris. Myndighetene: De kan lage lover som gjelder alle, slik Stortinget gjorde med matsvinnloven i 2025. Motargumentet skal være ærlig, for eksempel at butikkene bare står for en tidel av svinnet." }
    ] },

    { navn: "Den grønne dunken", km: "KM13640", inn: [
      `Helsesykepleieren låner bort vekta si uten å spørre hvorfor. Det sier noe om helsesykepleiere.

      De setter dunken på vekta, og så gjør de noe ingen av dem hadde tenkt å gjøre den dagen. De tar på hansker og sorterer den.`,
      { f: dunk(), t: "Mandag 25. januar. 68 porsjoner laget, 62 solgt.", stor: true },
      `Linh skriver tallene på tavla. Skrellen er ikke noe å gjøre med. Restene på tallerkenene er små porsjoner av små valg. Men den nederste haugen er *hele måltider*. Ingen har latt dem stå. Ingen har fått dem.

      «Seks porsjoner», sier hun. «Hver er 350 gram.»

      «Seks er ikke så mye», sier Yusuf.

      Hedda har sluttet å høre etter. Hun har bladd tilbake i kassaboka til siden Rigmor viste dem den første dagen, og fingeren hennes står på en linje alle har lest femti ganger. *Laget: 80. Solgt: 60.*

      «Hvor mange var det i høst?» sier hun.`,
      `### Regnestykket
      Prøv selv før du leser videre. En porsjon kostet 16 kroner og 50 øre i råvarer. Hver dag ble det laget 80 og solgt 60. Kantina tapte 60 kroner om dagen.`,
      { f: hostdag(), t: "Én dag i kantina i høst, sett ovenfra", stor: true },
      { eks: "Hva kostet maten ingen spiste?", los: ["Porsjoner til overs hver dag: 80 − 60 = 20.", "Hver porsjon kostet 16,50 kr i råvarer: 20 · 16,50 = **330 kr om dagen**.", "Høsten hadde 75 skoledager: 330 · 75 = 24 750 kr.", "20 porsjoner · 0,35 kg = 7 kg om dagen, og 525 kg på 75 dager. Det er vekten av en hest."] },
      `Det blir stille. Underskuddet for hele høsten var 4 500 kroner. Mat for 24 750 kroner gikk ut bakdøra i en dunk som måtte bæres av to.

      «Vi har lett etter seksti kroner», sier Hedda. «Vi har skrelt øret av linsene. Og hver eneste dag har vi båret ut tre hundre og tretti.»

      Rigmor setter seg. «Jeg laget åtti fordi det gikk tomt én gang», sier hun. «I 2011. Det var så flaut at jeg aldri ville oppleve det igjen.»

      Ingen ler. Det er en god grunn. Den er bare femten år gammel.`,
      `### Tre forslag
      Når du har funnet årsaken, må du fortsatt velge løsning. Hedda legger fram tre, og regner på en vanlig høstdag for hver av dem.`,
      { tab: [["Forslag", "Regnestykke", "Resultat"], ["Pris 30 kr, og ti kunder gir opp", "50 · 30 − 1 320 − 240", "−60 kr"], ["Billigere råvarer, 13 kr", "1 500 − 80 · 13 − 240", "+220 kr"], ["Lag 62 i stedet for 80", "1 500 − 62 · 16,50 − 240", "+237 kr"]], t: "Alle tre er regnet for én dag. Bare det siste gir mindre mat i dunken." },
      `Se på det første. Setter de opp prisen med fem kroner og mister ti kunder, ender de på *nøyaktig samme sted*. Det andre virker, men da blir det mindre fisk og mer hvitt mel. Det tredje koster ingenting, bortsett fra motet til å lage mindre.

      Og så husker alle uke 3, da det gikk tomt tre av fem dager.

      «Problemet er ikke at vi lager for mye», sier Linh sakte. «Det er at vi *gjetter*.»

      Aslak har tatt fram telefonen. Han leser meldingen høyt. *Vi spurte.*`,
      `### Lista
      Det tar dem en halvtime å lage den, og den får plass på ett ark.`,
      { regel: "1. Menyen for neste dag henger i alle klasserom **klokka 08.45**, med allergener.\n2. Vil du ha lunsj, skriver du deg opp og betaler **før klokka 14.00**. Mandagens lunsj bestilles fredag. Blir du syk, får du pengene igjen.\n3. Vi lager det antallet som står på lista. Ikke ett mer.\n4. Du henter maten uten å betale i køen.\n5. Glemte du det? Da får du en grov brødskive med ost. Ingen går sultne.\n6. Trenger du hjelp til å betale, sier du det til kontaktlæreren din. Det blir mellom dere.", navn: "Lista" },
      `Tirsdag 26. januar henger den oppe for første gang. Klokka 14.00 har 66 skrevet seg opp til onsdagen. De lager 66. Klokka 11.52 dagen etter er gryta tom, og ingen har snudd i døra.

      Noe annet skjer også, og det hadde ingen regnet med. Køen er nesten borte. Det som tok tid, var aldri å øse opp maten. Det var å stå foran disken og bestemme seg, lete etter kort, og vente på at betalingen skulle gå gjennom. Nå er alt det gjort dagen før.`,
      { f: ko(), t: "Matpausen for den som står sist i køen", stor: true },
      `Trettién av lappene på veggen handlet om køen. De prøvde å løse svinnet, og fikk løst køen på kjøpet. Slik er det noen ganger når du treffer årsaken: Flere ting faller på plass på en gang.

      Lista er ikke gratis. Den som vil bestemme seg klokka elleve, taper på den. Og den krever at noen husker å henge den opp, hver dag.`,
      { snakk: "Hvem får det bedre med lista, og hvem får det dårligere? Ville den virket på din skole? Hva er det første som ville gått galt?" }
    ], oppg: [
      { grad: 1, sp: "Hvor mange porsjoner ble laget og ikke solgt hver dag i høst?", svar: "80 − 60 = 20 porsjoner." },
      { grad: 2, sp: "Hvor mye av dunken fra mandag er matsvinn, og hvor mye er matavfall som ikke kunne vært spist? Regn i kilo.", svar: "Matsvinn: 1,3 + 2,1 = 3,4 kg. Avfall som ikke kunne vært spist: 1,9 kg." },
      { grad: 3, sp: "Hvor mange av de 212 elevene kunne fått en gratis lunsj hver uke for maten som ble kastet i høst? Det var 20 porsjoner om dagen, fem dager i uka.", svar: "20 · 5 = 100 porsjoner i uka. Det er nesten halvparten av elevene: 100 : 212 = 0,47, altså 47 %." },
      { grad: 4, sp: "Hedda regnet med at ti kunder gir opp hvis prisen går opp til 30 kr. Hva blir resultatet om bare fem gir opp, og om femten gir opp? Hva må du vite for å velge?", svar: "Fem: 55 · 30 − 1 320 − 240 = +90 kr. Femten: 45 · 30 − 1 560 = −210 kr. Resultatet avhenger helt av hvor mange som slutter, og det vet vi ikke før vi har prøvd eller spurt. Og svinnet *øker*, for det lages fortsatt 80." },
      { grad: 5, sp: "Klassen brukte 25 dager på å finne årsaken, enda tallene sto på første side i kassaboka. Skriv en kort forklaring på hvorfor det er vanskelig å se noe som er synlig hele tiden. Bruk gjerne et eksempel fra et annet sted enn kantina.", svar: "Vi venner oss til det som er likt hver dag, og leter der vi venter å finne feilen. «Laget 80» så ut som en opplysning, ikke som et problem. Rigmor hadde dessuten en grunn, og den var det ingen som spurte om. Eksempler kan være en lampe som alltid står på, en regel ingen husker hvorfor finnes, eller en vane i et lag. Et godt svar foreslår hvordan man kan oppdage slikt: måle, spørre en som er ny, eller stille spørsmålet «hvorfor gjør vi det slik?»" }
    ] },

    { navn: "Test deg selv", inn: [
      `Uke 4 ble annerledes enn de tre foregående. Se på forskjellen mellom laget og solgt.`,
      { tab: [["Dag", "Rett", "Laget", "Solgt"], ["Man", "grønnsakssuppe", "68", "62"], ["Tir", "bolognese", "68", "64"], ["Ons", "pytt i panne", "66", "66"], ["Tor", "fiskekaker", "68", "68"], ["Fre", "bønnetaco", "70", "70"]], t: "Lista ble brukt fra og med onsdag" },
      kassa(5),
      { f: kurve(6), t: "Mer enn halvveis opp, og ti dager igjen", stor: true },
      `Pluss 2 120 kroner på én uke. Det er mer enn i noen annen uke, og de har verken satt opp prisen eller laget dårligere mat. De har bare sluttet å lage mat som ingen skulle ha.`,
      { les: "Vaktloggen, uke 4", av: "Oppdiktet", tekst: `**Mandag, Aslak.** Veide dunken. 5,3 kg. Skriver ikke mer om det i dag.

      **Tirsdag, Hedda.** Kjøttsaus med linser. Ingen merket det. Fortalte det etterpå. Da sa tre stykker at de hadde merket det hele tiden.

      **Onsdag, Linh.** Første dag med lista. Dunken: 2,4 kg. Bare skrell og litt til. Jeg bar den *alene*.

      **Torsdag, Yusuf.** 68 av 68. En i niende spurte om hun kunne skrive seg opp for resten av livet.

      **Fredag, Rigmor.** Første gang jeg skriver i denne. Laget 70, solgte 70. Jeg sto og telte tre ganger. Takk.` },
      `### Hva lærte de egentlig?
      Fremgangsmåten er verdt mer enn svaret, for den kan du bruke på nesten hva som helst.

      - **Mål det, ikke bare se på det.** «Tung» er en følelse. 5,3 kilo er et tall.
      - **Del det opp.** Hele dunken sa ingenting. Tre hauger sa alt.
      - **Regn om til noe som kan sammenlignes.** Først da kilo ble til kroner, så de at 330 er mer enn 60.
      - **Spør hvorfor, og så hvorfor igjen.** Hvorfor er dunken tung? Fordi vi lager for mye. Hvorfor det? Fordi vi gjetter. Hvorfor det? Fordi ingen har spurt.
      - **Prøv, og mål på nytt.** Lista kunne ha feilet. Det visste de først onsdag.

      Forskere, bilmekanikere og leger arbeider på akkurat denne måten. Det krever ikke at du er spesielt flink. Det krever at du tåler å se på noe litt ubehagelig, for eksempel en dunk, lenger enn de andre orker.

      ### Hvem hadde skylden?
      Det er fristende å si at det var Rigmor. Hun laget åtti. Men hun hadde en grunn, og ingen hadde spurt om den på femten år. Rektor hadde sett det samme tallet i regnskapet. Elevene hadde båret dunken. Alle hadde en bit av svaret, og ingen hadde lagt bitene ved siden av hverandre før nå.

      Slik er det ofte med matsvinn, både i en stor kantine og hjemme på et vanlig kjøkken. Det finnes sjelden en som har gjort noe galt. Det finnes en vane som en gang var fornuftig, og som ingen har sett nøye på siden den gangen. Derfor er «hvorfor gjør vi det slik?» et bedre spørsmål enn «hvem gjorde dette?».

      Kontroller at du kan dette før du går videre: Hvilke matvarer har høyest og lavest klimaavtrykk per kilo? Når betyr reisen mye? Hva er forskjellen på matavfall og matsvinn? Og kan du forklare noen hjemme hvorfor kantina på Granholt tapte penger, på under ett minutt?`
    ], oppg: [
      { grad: 1, sp: "Hva er det som gjør at storfe og sau har høyt klimaavtrykk?", svar: "De er drøvtyggere. Mikrobene i magen lager metan når de bryter ned gras, og dyret raper det ut." },
      { grad: 2, sp: "Matavfall, men ikke matsvinn: hvilke av disse? a) tørt brød b) bananskall c) kaffegrut d) en halvspist yoghurt e) eggeskall", svar: "b), c) og e). Tørt brød og yoghurt kunne vært spist, så de er matsvinn." },
      { grad: 2, sp: "Rett opp: «En kilo appelsiner med skip fra Spania har høyere klimaavtrykk enn en kilo norsk lammekjøtt, fordi de er langreiste.»", svar: "Nei. For de fleste matvarer er transporten under ti prosent av avtrykket. Lam ligger på omtrent 34 kg per kilo, frukt på rundt ett. Hva du spiser, betyr mest." },
      { grad: 3, sp: "Mandag veide dunken 5,3 kg, onsdag 2,4 kg. Hvor mange prosent har innholdet gått ned?", svar: "5,3 − 2,4 = 2,9. 2,9 : 5,3 = 0,547, altså omtrent 55 %." },
      { grad: 3, sp: "Du har kokt ris fra i går (kjølt med en gang), en halv brokkoli, to egg og soyasaus. Hvilken rett lager du? Pek på base, grønt, protein og smak.", svar: "Stekt ris. Base: ris. Grønt: brokkoli. Protein: egg. Smak: soyasaus. Risen er trygg fordi den ble kjølt raskt, og den skal varmes til den er rykende varm." },
      { grad: 4, sp: "Etter uke 4 mangler kantina 2 330 kr, og det er ti dager igjen. Hvor mye må de tjene per dag? Uke 4 ga 2 120 kr på fem dager. Klarer de det i samme tempo?", svar: "2 330 : 10 = 233 kr per dag. I uke 4 tjente de 2 120 : 5 = 424 kr per dag. I samme tempo klarer de det på under seks dager. Men råvarene kan bli dyrere, og 9. trinn skal på leirskole, så det er ikke avgjort." },
      { grad: 5, sp: "Finn noe på skolen din som du kan måle, og som ingen måler i dag: kastet mat, papir, lys som står på, vann som renner, tid i kø. Lag en plan med de fem punktene over, og skriv hva du tror du vil finne.", svar: "Svaret er ditt. Planen bør si *hva* du måler, med hvilken enhet, hvor ofte og hvor lenge, hvordan du deler det opp, og hva du sammenligner med. Skriv ned gjetningen din *før* du måler. Da ser du etterpå hvor godt du kjente skolen din." }
    ] }
  ],
  sam: ["Klimaavtrykk er summen av klimagassene maten har gitt, målt i kg CO₂-ekvivalenter.", "Storfe, lam og ost ligger høyt. Poteter, grønnsaker, korn og bønner ligger lavt.", "Transporten betyr lite for de fleste varer, men mye for mat som har flydd.", "Beitedyr gjør gras til mat, og de slipper ut metan. Begge deler er sant.", "Matsikkerhet er at alle har tilgang til nok og trygg mat.", "Matsvinn er mat som kunne vært spist. Nesten halvparten kastes hjemme.", "Planlegg, mål, først inn – først ut, og frys. Trygghet går foran svinn.", "Finn årsaken: mål, del opp, regn om, spør hvorfor, og prøv."],
  samf: flytkort([["mål", "#dbe9f2"], ["del opp", "#fdf1c9"], ["regn om", "#dff0e4"], ["spør\nhvorfor", "#fbe3d6"], ["prøv", "#dff0e4"]], { h: 80, s: 20, alt: "Fem steg: mål, del opp, regn om, spør hvorfor, og prøv" }) }
]);
}
