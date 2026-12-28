/* Musikk 7, kapittel 5: Femte uke. Rammen og løsningen står øverst i musikk-7.js */
BOKER["musikk-7"].mer = [...(BOKER["musikk-7"].mer || []), () => {
const { forlop, S, GUL, ROD, BLA, FARGE, SVAK, PAPIR, P, C, E, R, G, TX, strek, pil, fig, seri, flate, instr, byste, kinosal, sang, O, liten, skjema, tomme } = BOKER["musikk-7"].v();
// Liggende søyler: [[navn, tall, farge], …], tallene skrives bak
const stolper = (l, maks, alt, enhet = "") => fig(640, l.length * 52 + 20, R(0, 0, 640, l.length * 52 + 20, "#f8f9fc", 12, 1.6, "#c9cfdd") + l.map(([n, v, f], i) => TX(206, 42 + i * 52, n, { s: 18, a: "end" }) + R(218, 18 + i * 52, v / maks * 340, 36, f, 4, 2) + TX(228 + v / maks * 340, 43 + i * 52, v + enhet, { s: 19, a: "start" })).join(""), alt, 620);
const manusark = () => fig(640, 330, flate(0, 0, 640, 330, ["#7b4b32", "#5f3826"], 14) + G(210, 168, 1, R(-170, -146, 340, 292, "#fffdf6", 4, 2.4) + TX(-150, -112, "HEISEN. Manus, utgave 1", { s: 20, a: "start" }) + [["HEISFØREREN", "Fullt!", ROD], ["KONGEN", "Jeg skal opp.", ROD], ["HEISFØREREN", "Fullt, sa jeg!", ROD], ["DRONNINGEN", "Å nei!", BLA], ["ROCKEREN", "Flytt deg!", ROD]].map(([a, b, f], i) => TX(-150, -76 + i * 44, a, { s: 16, a: "start" }) + TX(-150, -57 + i * 44, b, { s: 17, a: "start", v: 500, serif: true }) + C(142, -70 + i * 44, 9, f, 2)).join("")) + byste("tobias", 470, 150, 1.15, 0) + byste("linnea", 574, 214, 1.05), "Et manusark der noen har satt en farget prikk ved hver replikk. Tobias og Linnea ser på det", 640);
const SKAL = [["Jeg er ik-ke én ting, jeg.", "G4:.5 G4:.5 B4:.5 B4:.5 D5:.5 B4:.5 G4", "G"], ["Jeg er man-ge på min vei.", "E4:.5 E4:.5 G4:.5 G4:.5 B4:.5 G4:.5 E4", "Em"], ["Bytt en rol-le, bytt en hatt:", "C5:.5 C5:.5 B4:.5 A4:.5 G4:.5 A4:.5 C5", "C"], ["Alt kan snus fra dag til natt.", "D5:.5 D5:.5 C5:.5 B4:.5 A4:.5 F#4:.5 G4", "D"]];
return [
{ navn: "Femte uke: Hvem får stå i lyset?", f: manusark(), laer: ["å lage en dans med tydelig oppbygning", "å undersøke hvordan kjønn, kjønnsroller og seksualitet blir vist i musikk og dans", "å lage noe eget som utfordrer stereotypier"],
  inn: [
    `Linnea skal lage dansene. For å vite hvor mange hun trenger, teller hun rollene i manuset til Tobias. Så teller hun replikkene.

«Tobias», sier hun. «Har du sett dette?»

Det er femti replikker. Hun har satt en prikk ved hver av dem. Trettifire hører til menn og gutter, elleve til kvinner og jenter, og fem til dører og knapper som snakker.`,
    { f: stolper([["menn og gutter", 34, ROD], ["kvinner og jenter", 11, BLA], ["dører og knapper", 5, GUL]], 40, "Liggende søyler over replikkene i manuset: menn og gutter 34, kvinner og jenter 11, dører og knapper 5"), t: "Replikker i utgave 1 av manuset." },
    `Tobias blir rød. «Jeg tenkte ikke på det.»

«Nei», sier Linnea. «Det er det som er rart.»`,
    { tenk: "Hvor mange prosent av replikkene har hver gruppe? Hva kan et slikt tall fortelle, og hva kan det *ikke* fortelle?", linjer: 4, svar: "34 av 50 er 68 %, 11 av 50 er 22 %, og 5 av 50 er 10 %. Tallet viser hvem som snakker mest. Det sier ikke hva de sier, hvem som er viktigst, eller om noen gjorde det med vilje." }
  ],
  del: [
  { navn: "Koreografi: bygg en dans", ferd: ["mu7-koreografi"], antall: [1, 1, 1, 1, 1], inn: [
    `Å lage dans heter å **koreografere**. Du velger bevegelser og rekkefølge, slik en komponist velger toner. Alle kropper kan danse: stående, sittende, med hele kroppen eller bare med hendene.

Dansere teller ofte til åtte. En **åtter** er to takter i 4/4. Et refreng på åtte takter er altså fire åttere.`,
    { f: F.koreografi(["steg", "steg", "hoy", "frys", "lav", "klapp", "snurr", "frys"], { takt: "4/4", per: 4, tall: [1, 2, 3, 4, 5, 6, 7, 8] }), t: "Heisåtteren til Linnea. Gå inn, strekk deg opp og frys når dørene lukkes. Så ned, klapp, snurr og frys." },
    `### Fire ting å skru på

- **Kropp:** Hvilke deler beveger seg?
- **Rom:** Høyt eller lavt? Hvilken retning? Stort eller smått?
- **Tid:** Fort, sakte eller stopp?
- **Kraft:** Hardt og brått, eller mykt og glidende?

Ta én bevegelse, og skru på én ting om gangen. Et steg kan bli til en liste av steg: tunge, lette, sidelengs, i sakte film.

### Når flere danser

- **Unisont:** Alle gjør det samme samtidig.
- **Kanon:** Alle gjør det samme, men noen begynner senere.
- **Speil:** To står mot hverandre og er hverandres speilbilde.
- **Spørsmål og svar:** Én gruppe danser, og en annen svarer.`,
    { f: F.tabell([["Slag", "1–4", "5–8", "9–12", "13–16"], ["**Gruppe 1**", "gå inn", "ned", "snurr", "frys"], ["**Gruppe 2**", "", "gå inn", "ned", "snurr"], ["**Gruppe 3**", "", "", "gå inn", "ned"]]), t: "Kanon med tre grupper. Alle danser den samme dansen, men begynner fire slag etter hverandre." },
    `«Rart», sier Mio, som ser på fra salen. «Når de starter sammen, er det én dans. Når de starter hver for seg, ser det ut som tre.»

### Lån, og si hvor du lånte

Dans har også røtter. **Halling** danses ofte alene, med svikt, kruk og kast. **Reinlender** og **vals** er pardanser med faste trinn. **Swing** ble til i Harlem i New York rundt 1928, blant svarte dansere. **Breaking** er dansen fra hiphopen, med toprock, footwork, power moves og freeze.

Vals er i dag en pen dans. Da den kom til dansesalene i Europa, syntes mange at den var uanstendig, for to og to holdt rundt hverandre hele dansen. Det som er sjokkerende i én tid, er bryllupsdans i en annen.`,
    { regel: "**Spør** før du tar på noen, og avtal hva som er greit. Et nei trenger ingen forklaring, og alle kan ombestemme seg.\n\n**Varm opp** først. Land mykt på bøyde knær.\n\n**Løft og kast** øver dere bare på sammen med en voksen som kan det.", navn: "Dans trygt" },
    { eks: "Linnea skal lage dans til et refreng på åtte takter i 4/4. Hun vil ha formen A A B A. Hva må hun lage?", los: ["**Hvor mange åttere?** 8 takter · 4 slag = 32 slag. 32 : 8 = 4 åttere.", "**Hvor mange nye?** A brukes tre ganger. Hun trenger bare to: A og B.", "**Gjør B annerledes:** A er høy og hakkete. B blir lav og glidende.", "**Gjør siste A større:** De samme trinnene, men i kanon og med blikket ut i salen."] },
    ...sang("donau", { b: 720, vers: false, gjor: "Dette er begynnelsen av valsen «An der schönen blauen Donau» av **Johann Strauss den yngre**, fra 1866. Den går i 3/4.\n\n1. Spill eller nynn melodien. Tramp på eneren, og klapp svakt på to og tre.\n2. Gå valsetrinnet alene: Steg fram, til siden, samle. Steg bakover, til siden, samle.\n3. Finn en å danse med, hvis dere begge vil. En **fører** viser vei, og en **følger** svarer. Bestem hvem som er hva.\n4. Bytt roller midt i dansen, uten å stoppe.\n5. Snakk om det: Hva var lettest? Hvordan viser man vei uten å dytte?", navn: "Vals med rollebytte" }),
    { f: F.dansetrinn("vals", { del: [1], om: false }), t: "Fotsporene i valsen." },
    `### Ringdans fra første etasje

Ballader ble trolig også danset i middelalderen, i ring. På **Færøyene** gjør de det fortsatt: Alle holder hender, en forsanger synger versene, og alle synger omkvedet. Ingen spiller. Lyden er stemmer og føtter. I Norge var skikken borte lenge. **Hulda Garborg** lærte trinnene fra Færøyene og begynte å danse dem til norske viser i 1902.`,
    { f: F.dansetrinn("kveding", { om: false }), t: "Seks steg: to steg fram, ett tilbake. Ringen går sakte mot venstre." },
    { gjor: "1. Stå i ring, og hold hender hvis alle vil. Ellers holder dere i hvert deres skjerf.\n2. Si trinnene sammen: *venstre, samle, venstre, samle, høyre, samle*. De fire første går mot venstre, de to siste ett steg tilbake.\n3. Når føttene går av seg selv, synger dere «Jeg lagde meg så silde» fra 1D. Forsangeren tar versene. Alle tar omkvedet.\n4. Runden på seks steg og linjene i sangen begynner ikke alltid samtidig. Slik skal det være.\n5. Bruk ansiktet og styrken til å fortelle. Hva skjer med føttene når historien blir trist?", navn: "Dans en ballade" },
    `### Festdans fra femte etasje

På hiphopfester danser ikke alle på gulvet. De fleste står og beveger seg med beaten, og noen trinn har spredd seg fra by til by. Tre av dem er **bounce**, **two-step** og **running man**, som ble kjent på slutten av 1980-tallet.`,
    { f: F.dansetrinn("hiphop", { om: false }), t: "Tre trinn fra festene. Knærne er myke hele tiden." },
    { gjor: "1. Lag en beat på 90 slag i minuttet, som i 2D. Den kan være beatboks.\n2. Bounce i to takter. Kroppen går *ned* på slaget, ikke opp.\n3. Legg til two-step i to takter, og så running man i to.\n4. Stå i ring. Én om gangen går inn og danser fire takter mens de andre holder beaten. Man kan også bli stående i ringen og bare svikte.\n5. Sett sammen en åtter av trinnene. Finn på ett eget trinn til slutt, og gi det navn.", navn: "Åtte slag i ringen" },
    { gjor: "Lag en dans på fire åttere til refrenget fra gruppa di, eller til en låt med tydelig puls.\n\n1. Finn fire bevegelser på to slag hver. Det er A.\n2. Lag B: motsatt av A på minst to av de fire tingene kropp, rom, tid og kraft.\n3. Sett sammen A A B A.\n4. Velg ett sted med kanon eller speil.\n5. Ta med ett trinn fra en tradisjon, og si hvor det kommer fra.\n6. Vis den til en annen gruppe. De sier én ting de så tydelig, og én ting de lurte på.", navn: "Fire åttere", f: skjema([["", "1–2", "3–4", "5–6", "7–8"], ["A", "", "", "", ""], ["B", "", "", "", ""]], 34), bred: true }
  ], oppg: [
    O(1, "Hvor mange slag er det i en åtter? Hvor mange takter i 4/4 er det?", "Åtte slag, altså to takter."),
    O(2, "Hva heter det når\n\na) alle gjør det samme samtidig\n\nb) noen begynner senere enn de andre\n\nc) to står mot hverandre og er like", "a) unisont b) kanon c) speil"),
    O(3, "Gruppe 1 danser i 16 slag. Gruppe 2 danser det samme, men begynner fire slag senere. På hvilket slag er gruppe 2 ferdig?", "På slag 20. 16 + 4 = 20.", { linjer: 2 }),
    O(4, "Ta bevegelsen «å vinke». Beskriv den på fire måter. Skru på bare én ting hver gang: kropp, rom, tid og kraft.", "For eksempel: kropp: vink med foten. Rom: vink helt nede ved gulvet. Tid: i sakte film. Kraft: hardt, som om du slår bort en veps.", { linjer: 4 }),
    O(4, "Sammenlign ringdansen til ballader, valsen og festdansen fra hiphopen. Hvem danser man sammen med, hvem bestemmer trinnene, og hvor kommer musikken fra?", "For eksempel: Ringdans: alle sammen, faste trinn, danserne synger selv. Vals: to og to, faste trinn, orkester eller spillemenn. Festdans: alene i en gruppe, man velger og finner på selv, DJ eller beatboks.", { linjer: 6 }),
    O(5, "Skriv en koreografi på fire åttere som forteller at noen står fast og kommer løs, uten at dere bruker ord eller mime. Forklar hvordan rom og kraft forandrer seg.", "Et godt svar bruker små, lave og harde bevegelser i begynnelsen og større og mykere mot slutten, og sier i hvilken åtter det snur.", { linjer: 7 })
  ] },

  { navn: "Roller: kjønn og seksualitet i musikk og dans", ferd: ["mu7-roller"], km: "KM13727", antall: [1, 1, 1, 0, 1], inn: [
    `Tenk på ordet *trommeslager*. Hvem så du for deg? Tenk på *harpist*. Hvem kom nå?

Hjernen lager raske bilder av folk. Det er ikke galt i seg selv. Men når et slikt bilde blir en fast og forenklet forestilling om en hel gruppe, heter det en **stereotypi**. En **kjønnsrolle** er forventninger til hvordan noen skal være på grunn av kjønn: hva de spiller, hvordan de danser, og hvem de kan bli forelsket i.

Forventninger er laget av mennesker. Derfor kan de også forandres. Det har de blitt, mange ganger.`,
    { f: F.tidslinje([[1681, "Paris: en kvinne danser hovedrolle i ballett på scenen"], [1932, "Oslo: Pauline Hall starter en egen vokalkvintett"], [1938, "USA: Rosetta Tharpe på plate med gospel og gitar"], [1997, "Wien: første kvinne blir fast medlem i filharmonien"], [2024, "Nemo vinner Eurovision"]], { b: 600 }), t: "Fem ganger noen flyttet på en grense." },
    `### Hvem fikk lov?

Ved hoffet i Frankrike danset både kvinner og menn. Men på den offentlige scenen i operaen i Paris var alle danserne i begynnelsen menn, også i kvinnerollene. I 1681 danset **Mademoiselle de Lafontaine** der, og hun regnes ofte som den første profesjonelle ballerinaen. I dag tror mange at ballett «egentlig» er for jenter. For 350 år siden var det menn som levde av det.

Orkesteret Wienerfilharmonien stemte først i 1997 for å ta opp kvinner som medlemmer. Harpisten **Anna Lelkes** hadde da spilt med dem i over tjue år, uten å være medlem.

**Pauline Hall** (1890–1969) ble en av de viktigste komponistene i Norge i en tid da mange tvilte på at kvinner kunne komponere. **Sister Rosetta Tharpe** (1915–1973) sang gospel og spilte elgitar så det skrek, lenge før rocken hadde fått navnet sitt. Mange rockere lærte av henne.

### Tell, så vet du mer

En følelse av at noe er skjevt, kan undersøkes med tall.`,
    { f: stolper([["TONO-medlemmer", 22, FARGE[2]], ["lyd og lys", 7, FARGE[2]], ["jazzstudenter", 36, FARGE[2]]], 60, "Liggende søyler over andelen kvinner i Norge: medlemmer i TONO 22 prosent, lyd- og lysteknikere 7 prosent, jazzstudenter 36 prosent", " %"), t: "Andelen kvinner i Norge i tre grupper. Tallene er fra 2022–2025 og er målt på ulike måter." },
    `**TONO** passer på rettighetene til dem som lager musikk. Tallene skiller bare mellom kvinner og menn, så mennesker som ikke kjenner seg igjen i de to ordene, blir ikke synlige. Tall forteller dessuten *hvordan* det er, ikke *hvorfor*. Andelen kvinner blant jazzstudentene var 16 % tjue år tidligere. Det går an å forandre ting.

### Bildet er laget av noen

En musikkvideo er **iscenesatt**. Noen har valgt klær, lys, kamera, dans og hvem som får se rett på oss. Bilder av kropper er ofte redigert, så nesten ingen ser slik ut til vanlig. Noen videoer bruker kropp og flørt for å få oppmerksomhet. Artisten kan ha valgt det selv, eller noen andre kan ha bestemt det. Det er lov å spørre.`,
    { regel: "1. **Hvem ser vi mest av?** Hele mennesker, eller bare deler av en kropp?\n2. **Hvem bestemmer?** Hvem gjør noe, og hvem blir bare sett på?\n3. **Hvem snakker?** Hvem får synge, spille og fortelle?\n4. **Hva om rollene var byttet?** Ville det virket rart? Hvorfor?", navn: "Fire spørsmål til en video, en scene eller et cover" },
    { eks: "En oppdiktet video: Et band med fire gutter spiller på et tak. En jente i kjole går rundt dem og ser i bakken. Til slutt gir vokalisten henne jakka si. Bruk de fire spørsmålene.", los: ["**Hvem ser vi mest av?** Bandet. Jenta ser vi mest bakfra.", "**Hvem bestemmer?** Guttene gjør noe. Jenta venter.", "**Hvem snakker?** Bare vokalisten. Vi får ikke vite hva jenta tenker.", "**Hva om rollene var byttet?** Fire jenter på taket og en gutt som venter og fryser. Virker det rart, har vi funnet en forventning. Videoen er ikke forbudt eller håpløs av den grunn, men nå ser vi valgene."] },
    `### Hvem synger om hvem?

**Seksualitet** handler blant annet om hvem man kan bli forelsket i og tiltrukket av. Lenge handlet nesten alle kjente kjærlighetssanger om en mann og en kvinne, og balletter og musikaler sluttet med bryllup mellom de to. De som var annerledes, måtte ofte skjule det. I Norge var sex mellom menn forbudt ved lov fram til 1972.

I dag finnes det mange sanger om forelskelse mellom to av samme kjønn. Noen tekster bruker bare «du», så alle kan legge sitt eget inn i dem. Andre sanger handler ikke om forelskelse i det hele tatt.

**Discoen** vokste fram på 1970-tallet, blant annet på klubber i USA der skeive og svarte kunne danse i fred. Musikken ble verdenskjent, men mange fikk aldri høre hvor den kom fra.

I 2024 vant den sveitsiske artisten **Nemo** Eurovision med «The Code». Nemo er **ikke-binær**, det vil si verken bare mann eller bare kvinne, og sangen handler om å finne ut av det.`,
    { f: F.bilde("disco", { navn: true, anim: false, maks: 520 }), t: "Discoen ga mange et sted der de kunne være seg selv." },
    { feil: "«Hun danser sånn, så hun er sikkert …» «Han synger lyst, så han må være …»", rett: "Klær, dans, stemme og instrument forteller ikke hvem noen er forelsket i, eller hvilket kjønn de har. Det kan bare personen selv fortelle, hvis hen vil. Snakk om det du ser i videoen, og ikke gjett om mennesket." },
    { gjor: "Velg en musikkvideo, en musikalscene eller tre albumcover sammen med en voksen. Se den uten lyd først.\n\n1. Tell hvem som synger, spiller, danser og ser i kameraet.\n2. Fyll ut skjemaet.\n3. Bruk de fire spørsmålene.\n4. Se den en gang til med lyd. Forandret musikken noe?\n5. Skriv tre setninger: én som beskriver, én som tolker og én som vurderer.", navn: "Undersøk selv", f: skjema([["Hvem?", "synger", "spiller", "danser", "ser på oss"], ["", "", "", "", ""], ["", "", "", "", ""], ["", "", "", "", ""]], 28), bred: true },
    { snakk: "Snakk om sanger, videoer og roller, ikke om folk dere kjenner. Finnes det instrumenter eller danser som folk forbinder med gutter eller jenter? Hvor tror dere det kommer fra? Hva kunne en skole eller et korps gjort for at flere skulle prøve det de har lyst til?" }
  ], oppg: [
    O(1, "Hva betyr ordene?\n\na) stereotypi\n\nb) kjønnsrolle\n\nc) iscenesatt", "a) en fast og forenklet forestilling om en gruppe b) forventninger til noen på grunn av kjønn c) at noen har valgt hvordan alt skal se ut", { linjer: 3 }),
    O(2, "Hvor mange av 200 er 22 %? Hvor mange er 7 %?", "44 og 14.", { linjer: 2 }),
    O(3, "Et festivalprogram har 40 artister. 12 av dem er kvinner. Hvor mange prosent er det? Nevn to ting du ville undersøkt før du trakk en slutning.", "30 %. Du kan for eksempel undersøke hvem som spilte på de største scenene, hvem som ble spurt, hvordan det var året før, og om alle er talt med.", { linjer: 4 }),
    O(4, "En sang fra 1950-årene sier at jenter skal vente hjemme ved telefonen. Bør vi slutte å synge den? Skriv ett argument for og ett argument mot.", "For eksempel: For å slutte: Den gjentar noe vi ikke mener. Mot: Den viser hvordan det var, og vi kan snakke om den, bytte ut teksten eller la en annen synge den.", { linjer: 5 }),
    O(5, "Skriv manus til en video på fem bilder for en låt du kjenner. Bestem hvem som bestemmer, hvem som ser i kameraet og hvem som får det siste bildet. Begrunn to av valgene.", "Et godt svar viser at valgene er tatt med vilje. Prøv å bytte om på rollene og se om videoen fortsatt virker.", { linjer: 8 })
  ] },

  { navn: "Snu på det: lag noe som utfordrer", ferd: ["mu7-utfordre"], km: "KM13727", antall: [1, 1, 1, 0, 0], inn: [
    `Tobias setter seg med manuset. Hvem *må* være mann? Ingen. Hvem må være kvinne? Heller ingen. Han stryker over KONGEN og DRONNINGEN og skriver to nye ord: DEN SOM BESTEMMER og DEN SOM DANSER.

Kunst kan få oss til å stoppe opp og tenke: «Hvorfor trodde jeg at det måtte være slik?» Det finnes fire triks:

- **Bytt:** La rollene bytte plass. Den som pleier å bli reddet, redder.
- **Overdriv:** Gjør forventningen så stor at alle ser hvor rar den er.
- **Vis det vanlige:** Ikke gjør noe nummer av det. En gutt danser ballett, og stykket handler om noe annet.
- **Gi stemme:** La den som aldri får replikker, fortelle.`,
    { tab: [["Triks", "Slik brukte 7A det"], ["Bytt", "Riddersken klatrer opp i heisen og henter prinsen, som har glemt nøkkelen."], ["Overdriv", "En rocker er så tøff at han må ha hjelp til å løfte sin egen jakke."], ["Vis det vanlige", "Den beste danseren i andre etasje er en gutt. Ingen nevner det."], ["Gi stemme", "Hun som bare het «Dame 2», får det siste verset i balladen."]] },
    `### To feller

**Felle 1: Du gjentar det du vil vekk fra.** Er vitsen at en gutt i kjole er morsom, ler publikum *av* kjolen. Da har du styrket forventningen. Spør: *Hvem ler vi av?*

**Felle 2: Du bytter ut én stereotypi med en annen.** «Alle jenter er tøffe» er også en boks. Lag mennesker med flere sider.`,
    { eks: "Skriv en rapvers på to linjer om en forventning. Den andre linja skal snu den.", los: ["**Finn forventningen:** «De sa at gutter ikke kan danse ballett.»", "**Finn rimord:** ballett, lett, sett, rett, tett.", "**Snu den:** «Han svevde over scenen, høyt og lett.»", "**Sjekk felle 1:** Ler vi av gutten? Nei. Vi ser at han er god. De som tok feil, er de som sa det."] },
    { f: F.noter(SKAL.map(x => x[1]).join(" | "), { takt: "4/4", toneart: 1, b: 600, tekst: SKAL.map(x => x[0]).join(" "), akk: SKAL.flatMap((x, i) => [x[2], "", "", "", "", "", i === 3 ? "G" : ""]) }) + F.lyd({ bpm: 100, spor: [{ n: SKAL.map(x => x[1]).join(" | "), i: "klarinett" }, { n: "G2 G2 G2 G2 | E2 E2 E2 E2 | C3 C3 C3 C3 | D3 D3 D3 G2", i: "elbass", s: .6 }, { n: "G3+B3+D4:2 G3+B3+D4:2 | G3+B3+E4:2 G3+B3+E4:2 | G3+C4+E4:2 G3+C4+E4:2 | F#3+A3+D4:3 G3+B3+D4", i: "elgitar", s: .4 }], tr: { hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....x.......x...", basstromme: "x.......x.x....." }, trs: .5 }), t: "«Ikke én ting», en liten sang laget til Skolen. Tekst og musikk kan brukes fritt." },
    { gjor: "1. Syng sangen sammen to ganger. Akkordene er G, Em, C og D, og den siste takten slutter i G.\n2. Lag to nye linjer hver til den samme melodien, om noe man kan være *samtidig*: «Jeg kan mekke, jeg kan sy».\n3. Syng rundt. Alle er med på de fire linjene over, og én eller to synger de nye mellom hver gang.\n4. Du trenger ikke skrive om deg selv. Finn gjerne på en person.", navn: "Vers på rundgang" },
    `### Dans kan gjøre det samme

I vals og swing har det vært vanlig at menn fører og kvinner følger. Da er det nok å bytte roller midt i dansen for at publikum skal se det. Linnea lar alle parene i tredje etasje bytte på takt fem. Ingen sier noe om det i manuset. Man bare ser det.`,
    { gjor: "Gå sammen tre eller fire. Dere skal lage et uttrykk på ett minutt som utfordrer en stereotypi i musikk eller dans.\n\n1. **Velg forventningen.** Skriv den som én setning. Velg noe fra sanger, videoer eller scener, ikke om noen dere kjenner.\n2. **Velg form:** rap, sang, dans, lydspill, plakat eller video.\n3. **Velg triks.**\n4. **Lag en skisse,** og prøv den på en annen gruppe.\n5. **Spør dem:** Hva trodde dere først? Hva tenkte dere etterpå? Hvem lo dere av?\n6. **Forandre** minst én ting, og framfør.\n\nHar dere en video? Ikke del den uten at alle som er med, har sagt ja. Er dere under 18, må dere også spørre dem dere bor hos.", navn: "Ett minutt som snur noe", f: skjema([["Forventningen", "Trikset", "Slik gjør vi det", "Det publikum skal tenke"], ["", "", "", ""]], 90), bred: true },
    { regel: "Kunsten kan være skarp uten å ramme folk. Bruk aldri en i klassen eller noen dere kjenner som eksempel. Ingen skal måtte fortelle noe om seg selv for å være med. Blir noen plaget på grunn av kjønn, kropp eller hvem de er forelsket i, må en voksen få vite det. Du kan også ringe eller chatte med Alarmtelefonen for barn og unge: **116 111**.", navn: "Skarp, men ikke slem" },
    `### Utgave 2

Torsdag er manuset skrevet om. Linnea teller på nytt, og nå er det seksti replikker. Atten hører til kvinner og jenter, atten til menn og gutter og fem til dører og knapper. De siste nitten hører til roller som hvem som helst kan spille.`,
    { f: stolper([["menn og gutter", 18, ROD], ["kvinner og jenter", 18, BLA], ["hvem som helst", 19, FARGE[1]], ["dører og knapper", 5, GUL]], 24, "Liggende søyler over replikkene i utgave 2: menn og gutter 18, kvinner og jenter 18, hvem som helst 19, dører og knapper 5"), t: "Replikker i utgave 2." },
    `«Er det bedre?» spør Tobias.

«Det er morsommere», sier Linnea. «Før visste jeg hvem som kom til å gå ut av heisen først.»

Fredag 4. desember er det åtte dager igjen. De har ett spørsmål nå og ett i reserve. Sverre er sikker: Hvis noen av etasjene bytter plass, går kanskje setningen opp. *Må etasjene bytte rekkefølge?*

«Nei», sier Ragna. «La dem stå akkurat der de står.»`,
    { tenk: "Ragna har svart nei på fem spørsmål. Skriv ned hva dere vet nå, med én linje for hvert nei. Hva står igjen?", linjer: 6, svar: "Den er ikke gjemt i kinoen. De trenger ikke lage noe nytt. Ordene er ikke teksten. Kort 5 og 6 er riktige. Etasjene skal ikke bytte rekkefølge. Altså må de bruke det de har, slik det er. Les også hva Mio sa om dansen i 5A." }
  ], oppg: [
    O(1, "Hvilket triks er det: bytt, overdriv, vis det vanlige eller gi stemme?\n\na) En sang der prinsessen redder dragen.\n\nb) Et refreng sunget av hun som alltid står bakerst.\n\nc) En trommeslager som er jente, uten at noen nevner det.", "a) bytt b) gi stemme c) vis det vanlige"),
    O(2, "Skriv en linje som rimer og som snur denne: «Tuba er et instrument for store menn.»", "For eksempel: «Hun spiller så taket løfter seg igjen.»", { linjer: 2 }),
    O(3, "En sketsj handler om en mann som prøver å synge vuggesang og gjør alt feil. Hvilken felle er dette? Hvordan kan sketsjen skrives om?", "Den gjentar forventningen om at menn ikke kan ta seg av barn (felle 1). For eksempel kan han være den eneste som får barnet til å sove, mens de andre prøver med alt for store midler.", { linjer: 4 }),
    O(4, "Finn en forventning i en sang, en film eller et spill. Skriv den som én setning, og foreslå ett triks som kan snu den.", "Et godt svar navngir hvor du så den, og forklarer hvorfor trikset virker uten å gjøre narr av noen.", { linjer: 4 }),
    O(4, "En film som skal få barn til å begynne på trommekurs, viser fem gutter og en mann som er lærer. Ingen sier et ord om jenter. Hva kan filmen likevel fortelle? Foreslå to endringer uten å legge til en eneste replikk.", "Den som ser filmen, kan tro at trommer er for gutter. For eksempel kan flere jenter spille, og læreren kan være en kvinne. Man trenger ikke nevne det. Da er trikset *vis det vanlige*.", { linjer: 5 }),
    O(5, "En gruppe har laget en sketsj der alle gutter er redde og alle jenter er tøffe. Publikum ler mest når en gutt gråter. Hvilke feller har de gått i? Skriv en plan for utgave 2 med tre endringer, og forklar hva hver av dem gjør.", "Begge fellene: Publikum ler *av* gutten (felle 1), og én stereotypi er byttet ut med en annen (felle 2). For eksempel: gi personene flere sider, la en venn trøste ham uten at det er en vits, og la det morsomme være situasjonen de står i.", { linjer: 8 }),
    O(5, "Skriv åtte linjer rap, eller to vers til «Ikke én ting», om en person som ikke passer i boksen. Personen skal være funnet på. Forklar etterpå hvilket triks du brukte, og hvordan du unngikk de to fellene.", "Tell stavelsene, så linjene passer til pulsen. Personen bør ha flere sider, og leseren skal le *med*, ikke *av*.", { linjer: 10 })
  ] }
  ], sam: ["En åtter er to takter i 4/4. Skru på kropp, rom, tid og kraft.", "I kanon er dansen den samme, men gruppene begynner på ulik tid.", "En stereotypi er en fast og forenklet forestilling. En kjønnsrolle er forventninger på grunn av kjønn.", "En musikkvideo er iscenesatt. Spør hvem vi ser, hvem som bestemmer, hvem som snakker, og hva som skjer hvis rollene byttes.", "Fire triks: bytt, overdriv, vis det vanlige og gi stemme."] }
]; }];
