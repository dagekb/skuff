/* Samfunnsfag 6, andre del: Norge blir et demokrati, nyheter og penger, og likeverd (kapittel 3 til 5). Kapittel 1 og 2 står i samfunn-6.js. */
{
// 100 mennesker i hvert felt: de som kunne stemme, har farge
const hundre = l => {
  const m = (x, y, f, o) => `<g fill="${f}" opacity="${o}"><circle cx="${x}" cy="${y}" r="3.1"/><path d="M${x - 3.9} ${y + 11}v-3.4a3.9 3.6 0 0 1 7.8 0v3.4z"/></g>`, b = 136;
  return F.svg(l.length * b, 224, l.map(([navn, n, farge], i) => F.tx(i * b + 62, 18, navn, { s: 18 }) + Array.from({ length: 100 }, (_, k) => m(i * b + 12 + (k % 10) * 11.2, 34 + Math.floor(k / 10) * 15.6, k < n ? FARGE[farge] : "var(--ink)", k < n ? 1 : .17)).join("") + F.tx(i * b + 62, 214, `${n} av 100`, { s: 17, f: farge })).join(""), { alt: "Hundre små mennesker for hvert år: " + l.map(([a, n]) => `${a}: ${n} av 100 kunne stemme`).join(", "), maks: 560 });
};
// Året 1814, måned for måned
const aar1814 = () => {
  const x = (m, d) => 24 + (m - 1 + (d - 1) / 31) * 46, H = [[1, 14, ["Kiel: Norge gis", "til Sverige"], "rod", 1, 0], [2, 25, ["Ed i kirkene"], "bla", -1, 8], [4, 10, ["112 menn møtes", "på Eidsvoll"], "lilla", 1, 0], [5, 17, ["17. mai:", "Grunnloven"], "gronn", -1, 14], [7, 27, ["Krig mot", "Sverige"], "rod", 1, 0], [8, 14, ["Avtale i Moss"], "oransje", -1, 20], [11, 4, ["4. november:", "union med Sverige"], "bla", 1, 0]];
  return F.svg(600, 240, [..."JFMAMJJASOND"].map((m, i) => `<rect x="${24 + i * 46}" y="106" width="46" height="26" fill="${FARGE[i % 2 ? "graa" : "bla"]}" opacity=".22" stroke="var(--ink)" stroke-width="1"/>` + F.tx(47 + i * 46, 125, m, { s: 15 })).join("") + H.map(([m, d, t, f, opp, dx]) => { const X = x(m, d), y = opp > 0 ? 106 : 132, y2 = opp > 0 ? 62 : 176; return `<path d="M${rd(X)} ${y}V${y2}" stroke="${FARGE[f]}" stroke-width="3"/><circle cx="${rd(X)}" cy="${y}" r="6" fill="${FARGE[f]}" stroke="var(--kort)" stroke-width="2"/>` + t.map((s, i) => F.tx(Math.max(62, Math.min(522, X + dx)), opp > 0 ? y2 - 8 - (t.length - 1 - i) * 18 : y2 + 18 + i * 18, s, { s: 15, f })).join(""); }).join(""), { alt: "Tidslinje over 1814: januar Kieltraktaten, februar ed i kirkene, april Eidsvoll, 17. mai Grunnloven, juli krig, august avtale i Moss, 4. november union med Sverige", maks: 600 });
};
// Maktfordelingen: tre bygninger som passer på hverandre
const tredeling = () => {
  const boks = (x, y, t, u, f) => `<rect x="${x - 82}" y="${y - 30}" width="164" height="62" rx="12" fill="${FARGE[f]}" opacity=".22"/><rect x="${x - 82}" y="${y - 30}" width="164" height="62" rx="12" fill="none" stroke="${FARGE[f]}" stroke-width="2.6"/>` + F.tx(x, y - 4, t, { s: 17 }) + F.tx(x, y + 18, u, { s: 14, v: 500 });
  const pil = (a, b, c, d) => F.linje(a, b, c, d, { f: "graa", b: 3, pil: true });
  return F.svg(520, 262, pil(206, 74, 142, 150) + pil(160, 158, 224, 82) + pil(314, 74, 378, 150) + pil(360, 158, 296, 82) + pil(184, 196, 330, 196) + pil(336, 210, 190, 210) + boks(260, 40, "Stortinget", "lager lovene", "bla") + boks(98, 194, "Regjeringen", "styrer etter dem", "gronn") + boks(422, 194, "Domstolene", "dømmer etter dem", "oransje"), { alt: "Stortinget lager lovene, regjeringen styrer etter dem, og domstolene dømmer etter dem. Piler begge veier viser at de passer på hverandre.", maks: 480 });
};
BOKER["samfunn-6"].mer = [...(BOKER["samfunn-6"].mer || []), () => [
/* ==================== KAPITTEL 3 ==================== */
{ navn: "Norge blir et demokrati", f: aar1814(),
  laer: ["Fortelle hvordan Norge ble styrt i unionen med Danmark", "Forklare hva som skjedde i 1814, og hva som var nytt i Grunnloven", "Forklare hvem som fikk stemme når, og hva folk gjorde for å få det til", "Fortelle hvordan Norge ble selvstendig i 1905", "Sammenligne hvor mye et vanlig menneske kan påvirke i ulike styresett"],
  inn: [
    `En av de siste dagene i februar 1814 ringte kirkeklokkene i bygd etter bygd i Sør-Norge. Det var ikke søndag, men kirkene ble fulle likevel. Vi kan tenke oss Ola på tolv år, klemt inn mellom faren og storebroren på benken. Alle visste at noe stort var i ferd med å skje. Kongen i København hadde gitt bort Norge.`,
    `Presten leste opp et brev. Så spurte han om folket ville hevde Norges selvstendighet og våge liv og blod for det. Mennene reiste seg, rakte hånda i været og svarte: «Det sverger vi, så sant hjelpe oss Gud og hans hellige ord!»`,
    `Ola er funnet på, men eden er ekte. Etterpå valgte menigheten to menn som skulle være med og velge utsendinger til et møte på Eidsvoll. Noe slikt hadde aldri skjedd i Norge før. Kvinnene sang salmene og hørte på. Ingen spurte hva de mente.`,
    `Dette kapitlet handler om veien fra en konge som bestemte alt, til et land der alle voksne kan stemme. Den tok over hundre år, og noen måtte dytte på hele tida.`,
    { snakk: "Hva ville du ha gjort hvis noen ga bort landet ditt uten å spørre? Hvem har egentlig rett til å bestemme over et land?" }
  ], del: [
  /* ---------- 3A ---------- */
  { navn: "Norge i union med Danmark", ferd: ["sf6-union"], km: "KM14695", inn: [
    `I 1380 døde den norske kongen. Sønnen hans, Olav, var bare ni år. Men han var alt konge i Danmark, som han hadde arvet etter morfaren sin. Nå fikk han Norge også. Mora, **dronning Margrete**, styrte for ham, og hun ble en av de mektigste i Norden.

    Når flere land har samme konge, er de i **union**. I 1397 kom Sverige med, og den store unionen fikk navn etter byen Kalmar. Sverige gikk ut i 1523. Norge og Danmark holdt sammen i 434 år, helt til 1814.`,
    { f: F.kart("verden", { d: -1, utsnitt: [53, -58, 78, 34], farg: { NO: "rod", DK: "bla", IS: "turkis", GL: "gronn" }, punkt: [["København", 55.7, 12.6, "ink", "h"], ["Bergen", 60.4, 5.3, "ink", "v"]], tekst: [["Grønland", 72, -40, "ink", 13], ["Island", 65.6, -18.5, "ink", 13], ["Færøyene", 62.6, -7.5, "ink", 11]], maks: 520 }), t: "Kongen i København styrte Danmark, Norge, Island, Færøyene og Grønland, og etter hvert øyer i Karibia. Hvor langt måtte et brev fra Bergen reise for å nå ham?" },
    `### Norge mister riksrådet
    I begynnelsen var Norge et eget rike med eget **riksråd**, en gruppe mektige menn som styrte sammen med kongen. Det tok slutt i 1536 og 1537. Kong Christian 3. lovet adelen i Danmark at Norge ikke skulle være et eget rike lenger. Samtidig innførte han **reformasjonen**: Kirken skulle ikke være katolsk, men følge læren til Martin Luther. Erkebiskopen i Trondheim, Olav Engelbrektsson, prøvde å stå imot, men måtte flykte med skip.

    Kongen tok jorda til kirken, og slik ble han med ett den største jordeieren i Norge. Klostrene ble stengt. Prestene fikk bibler på dansk, og **dansk** ble skriftspråket i Norge. Folk fortsatte å snakke dialektene sine.`,
    { tenk: "Språket vi kaller bokmål, har vokst fram av det danske skriftspråket. Nynorsk laget Ivar Aasen av dialektene på 1800-tallet. Hvordan henger dette sammen med unionen?", svar: "Fordi Norge hadde dansk skriftspråk i flere hundre år, ble dansk etter hvert fornorsket til bokmål. Aasen ville ha et skriftspråk som bygde på det folk snakket. Derfor har vi to skriftspråk i dag." },
    `### Én mann bestemmer alt
    I 1660 fikk Danmark–Norge **enevelde**. Det betyr at kongen alene lagde lovene, styrte landet og var øverste dommer. Makten gikk i arv til sønnen. Det sto i loven at kongen bare hadde Gud over seg.`,
    { f: F.flyt(["Kongen i København", "Embetsmenn: prester, dommere, offiserer og fogder", "Folk flest: bønder, fiskere, husmenn og byfolk"], { farger: ["gul", "lilla", "gronn"], d: -1 }), t: "Ordrene gikk nedover. Hvilken vei tror du skattene gikk?" },
    `**Embetsmennene** var kongens folk i Norge. **Fogden** krevde inn skatt. Mellom slutten av 1500-tallet og midten av 1600-tallet vokste skattene fra Norge fra rundt 10 000 til rundt 280 000 riksdaler i året. Mye av pengene gikk til kriger mot Sverige. I krigene mistet Norge blant annet Jemtland, Herjedalen og Bohuslän, som i dag er svenske.`,
    { les: "Bonden som gikk til kronprinsen", tekst: "Christian Lofthuus var bonde, skipper og handelsmann ved Lillesand. I 1786 var folk i bygdene på Sørlandet rasende. Embetsmenn tok for store avgifter, og de rike i byen krevde for høy pris for kornet.\n\nLofthuus seilte til København og fikk snakke med kronprinsen selv. To ganger! Kronprinsen lyttet og ba om bevis. Hjemme samlet Lofthuus hundrevis av underskrifter, og bønder møttes i flokk og følge for å høre ham.\n\nDa ble embetsmennene redde. I mars 1787 ble han arrestert og ført til Akershus festning. Der satt han lenket til han døde i 1797. To år etter bestemte den øverste domstolen at dommen var riktig.\n\nMen da klagene ble undersøkt, viste det seg at flere av dem stemte. Tre embetsmenn ble satt til side.", av: "Christian Lofthuus (ca. 1750–1797)" },
    { snakk: "Lofthuus gjorde akkurat det loven tillot: Han klagde til kongen. Hvorfor ble han likevel straffet? Hva skjer med folk som sier fra i dag?" },
    `### Skip, sølv og skole
    Unionstida hadde to sider. Norge solgte **trelast** til hele Nord-Europa, fisk fra kysten og kobber fra **Røros**. På **Kongsberg** ble det funnet sølv i 1623. Bergen var den største byen i landet. Der ble også forfatteren Ludvig Holberg født, han som skrev morsomme skuespill i København. Sjøhelten Petter Wessel, kalt **Tordenskiold**, kom fra Trondheim.

    I **1739** ga kongen en lov om at alle barn skulle gå på skole og lære å lese. Han ville at de skulle kjenne Bibelen. Men den som kan lese Bibelen, kan også lese aviser og skrifter om frihet. Det fikk kongene merke senere.`,
    { visste: "I 1751 ble grensa mellom Norge og Sverige trukket i nord. Den gikk tvers over landet der samene bodde. Derfor fikk grenseavtalen et tillegg som ga samene rett til å flytte med reinen over grensa, slik de alltid hadde gjort. Tillegget kalles *Lappekodisillen*, og det blir fortsatt diskutert i rettssaler.", navn: "Grensa og reinen" },
    { tab: [["Bra for Norge", "Dårlig for Norge"], ["Kobber, sølv, trelast og fisk ga arbeid og nye byer", "De viktigste avgjørelsene ble tatt i København"], ["Lov om skole for alle i 1739", "Høye skatter og mange kriger"], ["Fred i lange perioder på 1700-tallet", "Fram til 1788 måtte Sør-Norge kjøpe korn fra Danmark"], ["Eget universitet i 1811", "Ingen storting og ingen valg"]], t: "Et regnskap over unionstida. Mangler det noe?" },
    `### Nødsårene
    I 1807 var det krig i Europa. **Napoleon** i Frankrike kjempet mot Storbritannia. Britene var redde for at han skulle få tak i den danske flåten. Derfor bombet de København og tok skipene. Da gikk kongen med på Napoleons side.

    Britiske krigsskip stengte havet, det vi kaller en **blokade**. Norge dyrket ikke nok korn selv, og nå kom det nesten ikke fram noe. Folk blandet bark i brødet. Noen rodde i åpen båt over havet til Danmark for å hente korn. Dikteren Henrik Ibsen skrev siden om en av dem, *Terje Vigen*, som ble tatt til fange på vei hjem til kona og den lille dattera.`,
    { f: F.flyt(["Danmark–Norge er på Napoleons side", "Britene stenger havet", "Nød og sult i Norge", "Napoleon taper krigen", "Kieltraktaten: Norge blir gitt til Sverige"], { farger: ["lilla", "bla", "rod", "oransje", "gul"], d: -1 }), t: "Fra krig i Europa til Kiel, 14. januar 1814" },
    { feil: "«Norge gikk over til Sverige fordi nordmennene ville det.»", rett: "Ingen nordmenn ble spurt. Det var den tapende kongen som måtte gi fra seg landet i en fredsavtale." }
  ], oppg: [
    { grad: 1, sp: "Hva betyr det?\n\na) union\n\nb) enevelde\n\nc) fogd\n\nd) blokade", svar: "a) land som hører sammen, for eksempel med samme konge, b) at én person har all makt, c) kongens mann som krevde inn skatt, d) å stenge et land så varer ikke slipper inn" },
    { grad: 2, sp: "Hvor mange år gikk det\n\na) fra unionen begynte i 1380, til eneveldet i 1660?\n\nb) fra eneveldet i 1660 til Grunnloven i 1814?", svar: "a) 280 år, b) 154 år" },
    { grad: 3, sp: "Loven om skole i 1739 fikk en følge som kongen kanskje ikke hadde tenkt på. Forklar.", linjer: 3, svar: "For eksempel: Folk lærte å lese for å kjenne Bibelen, men da kunne de også lese om frihet, rettigheter og hva andre land gjorde. Det gjorde det lettere å kreve å få være med og bestemme." },
    { grad: 4, sp: "Skriv brevet som Lofthuus kunne ha gitt til kronprinsen. Ha med hvem han er, hva som er galt, og hva han ber om. Husk at han måtte være høflig.", linjer: 7, svar: "Et godt brev har en høflig start, minst ett tydelig eksempel (for eksempel for høye avgifter eller for dyrt korn) og et bestemt krav, som at noen må undersøke saken." },
    { grad: 5, sp: "«Unionen med Danmark var dårlig for Norge.» Bruk tabellen, og finn minst to ting til i teksten. Skriv om du er enig, uenig eller begge deler.", linjer: 6, svar: "For eksempel: Jeg er delvis enig. Norge fikk ikke bestemme selv, og skattene var høye. Samtidig fikk vi skole for alle, og folk solgte varer til hele Europa. Det er vanskelig å vite hvordan det ville ha gått uten unionen." }
  ] },
  /* ---------- 3B ---------- */
  { navn: "1814: Grunnloven og 17. mai", ferd: ["sf6-1814"], km: "KM14695", inn: [
    `Den yngste på Eidsvoll var **Thomas Konow** fra Bergen. Han var sytten år og kadett i marinen. Rundt ham satt prester, dommere, offiserer og bønder. Mange hadde reist i ukevis med slede og hest. Alle var der for å svare på det samme spørsmålet: Hvordan skal et land styres når ingen konge har all makt?

    Konow ble også den som levde lengst av dem. Da han døde i 1881, var Grunnloven han hadde vært med på, 67 år gammel. Den gjelder fortsatt.`,
    `### Prinsen som ikke ville gi seg
    Den danske prinsen **Christian Frederik** styrte i Norge for kongen. Han likte ikke avtalen i Kiel, og helst ville han bli norsk konge selv. Først tenkte han å ta makten fordi han var født til den. Men en gruppe mektige nordmenn sa til ham: Nå som kongen har gitt fra seg Norge, tilhører makten *folket*. Prinsen hørte på dem. Han ba om at det ble valgt menn i hele landet, og at de skulle lage en grunnlov.`,
    `En **grunnlov** er den viktigste loven i et land. Den sier hvem som har makt, og hva de ikke har lov til. Alle andre lover må passe med den.`,
    { f: F.soyler([["Embetsmenn", 57, "lilla"], ["Bønder", 37, "gronn"], ["Kjøpmenn", 13, "bla"], ["Verkseiere", 5, "oransje"]], { d: -1, over: true, steg: 10 }), t: "De 112 mennene på Eidsvoll. Ni av ti nordmenn bodde på landet. Hvor stor del av mennene her var bønder? Hvem mangler helt?" },
    { tenk: "Ingen fra Nord-Norge var med på Eidsvoll. Hva var grunnen? Hva kan det ha betydd for det de bestemte?", svar: "Det tok for lang tid å få beskjed nordover og å reise til Eidsvoll. Da ble ikke forholdene i nord nevnt, for eksempel fiskerne og samene." },
    `### Fem uker på Eidsvoll
    Møtet begynte 10. april. Mennene var enige om det meste, men ikke om alt. Noen ville at Norge skulle være helt fritt. Andre trodde at det var klokest å gå i union med Sverige. De kranglet, spiste middag sammen, skrev og strøk. Ideene hentet de blant annet fra USA, som hadde fått grunnlov i 1787, og fra Frankrike, der folket hadde gjort opprør mot kongen i 1789.

    **17. mai 1814** var Grunnloven ferdig, og Christian Frederik ble valgt til konge. Da de skiltes noen dager etter, tok de hverandre i hendene og ropte: «Enige og tro til Dovre faller!»`,
    `### Tre nye tanker
    **1. Makten kommer fra folket.** Det kalles **folkesuverenitet**. Kongen skulle fortsatt styre, men folket skulle velge et **storting** som lagde lovene og bestemte over skattene.

    **2. Makten må deles.** Ingen skulle ha all makt alene. Derfor ble den delt i tre, og de tre passer på hverandre:`,
    { f: tredeling(), t: "Maktfordelingen. I 1814 var det kongen som valgte regjeringen. I dag må regjeringen ha støtte i Stortinget." },
    `**3. Alle har rettigheter.** Ingen kan dømmes uten lov, og ingen kan straffes uten dom. Og «Trykkefrihed bør finde Sted», står det i § 100. Det betyr at folk skal få skrive det de mener. I dag kaller vi det **ytringsfrihet**.`,
    { eks: "Hva endret seg fra mai til november 1814? Sammenlign den aller første paragrafen.", f: F.tabell([["17. mai 1814, § 1", "4. november 1814, § 1"], ["Kongeriget Norge er et frit, uafhængigt og udeleligt Rige.", "Kongeriget Norge er et frit, selvstændigt, udeleligt og uafhændeligt Rige, forenet med Sverrige under een Konge."]]), los: ["*Les sakte og oversett.* «Uafhængigt» betyr uavhengig. «Udeleligt» betyr at det ikke kan deles. «Uafhændeligt» betyr at det ikke kan gis bort.", "*Hva er likt?* Norge er et fritt rike i begge.", "*Hva er nytt?* Norge er ikke lenger «uafhængigt», men «forenet med Sverrige under een Konge».", "*Hvorfor kom ordet «uafhændeligt» med?* Tenk på Kiel. Nordmennene hadde nettopp opplevd at en konge ga bort landet. Det skulle aldri skje igjen."], navn: "Les to kilder ord for ord" },
    `### De som ikke var med
    Grunnloven var en av de friere i verden. Likevel gjaldt ikke friheten alle. Bare menn over 25 år som var embetsmenn, som eide eller leide jord, eller som hadde hus eller borgerskap i en by, fikk stemme. Kvinner, tjenestefolk og de fattige var utenfor.

    I § 2 sto det også at **jøder** ikke fikk komme inn i riket. Det var urett, og noen sa det høyt. Dikteren **Henrik Wergeland** kjempet for å få paragrafen fjernet. Han skrev dikt, samlet argumenter og fikk Stortinget til å stemme flere ganger. Det ble nei. Wergeland døde i 1845. Seks år etter, i 1851, ble det endelig ja.`,
    `### Krig og kompromiss
    Sverige hadde ikke tenkt å gi opp Norge. I slutten av juli gikk den svenske hæren til angrep. Den var større og hadde mye mer erfaring. Etter under tre uker ble det fred, med en avtale i Moss den 14. august. Christian Frederik måtte gi fra seg kronen og reise. Norge måtte gå med på en union. Til gjengjeld fikk nordmennene **beholde Grunnloven**, med de endringene som trengtes. Den 4. november var saken avgjort.`,
    { feil: "«Norge ble helt fritt 17. mai 1814.»", rett: "Norge fikk sin egen grunnlov og sitt eget storting. Men fra november samme år var landet i union med Sverige, med felles konge og felles utenrikspolitikk. Helt selvstendig ble Norge i 1905." },
    `Hvorfor feirer vi da 17. mai og ikke 4. november? Fordi det er loven vi feirer. Den svenske kongen likte det dårlig, og i 1820-årene prøvde han å forby festen. I 1829 red soldater inn i folkemengden på Stortorvet i Christiania. Folk fortsatte å feire. I 1870 gikk rundt 1 200 gutter i det første store barnetoget i byen. Jentene fikk vente til 1889.`,
    { gjor: "Klassen er på Eidsvoll. Gå sammen i grupper på fire: en prest, en bonde, en kjøpmann og en offiser. Bli enige om fem regler for hvordan klassen skal styres. Hver regel må ha tre stemmer for å bli med. Hva var dere uenige om? Hvem i klassen hadde ikke noen som talte for seg?", navn: "Skriv klassens grunnlov" }
  ], oppg: [
    { grad: 1, sp: "Sett ord fra teksten der det mangler:\n\nI ____ ble Norge gitt til Sverige. På ____ skrev 112 menn en ____. Den er datert ____. I november gikk Norge i ____ med Sverige.", svar: "Kiel, Eidsvoll, grunnlov, 17. mai 1814, union" },
    { grad: 2, sp: "Se på tidslinja i starten av kapitlet. Hvor mange måneder gikk det omtrent\n\na) fra Kiel til Grunnloven?\n\nb) fra Grunnloven til unionen med Sverige?", svar: "a) rundt 4 måneder, b) rundt 5 og en halv måned" },
    { grad: 3, sp: "Hvorfor er det lurt å dele makten i tre? Forklar med et eksempel på hva som kan gå galt hvis den samme personen lager lovene, styrer og dømmer.", linjer: 4, svar: "For eksempel: En leder kunne lage en lov som sier at det er forbudt å kritisere ham, sende politiet på dem som gjør det, og dømme dem selv. Når makten er delt, kan de andre stoppe det." },
    { grad: 4, sp: "Tegn et skjema med tre spalter: *prest*, *husmann uten jord* og *bondekone*. Skriv for hver av dem hva Grunnloven i 1814 ga, og hva den ikke ga.", svar: "For eksempel: Presten fikk stemme, kunne bli valgt og hadde trykkefrihet. Husmannen kunne ikke dømmes uten lov, men fikk ikke stemme. Bondekona var også vernet av loven, men kunne verken stemme eller bli valgt." },
    { grad: 5, sp: "Var 1814 en seier eller et tap for Norge? Finn to grunner til hvert av svarene, og skriv hva du mener er riktigst.", linjer: 7, svar: "For eksempel, seier: egen grunnlov og storting, og Norge ble regnet som et eget rike. Tap: krigen gikk dårlig, og Norge måtte ha svensk konge. Mange historikere sier at Norge tapte krigen, men vant mye likevel." }
  ] },
  /* ---------- 3C ---------- */
  { navn: "Kampen om stemmeretten og 1905", ferd: ["sf6-stemmerett"], km: "KM14695 KM14684", inn: [
    `Vi kan tenke oss Hanna, lærer i Christiania i 1885. Foran henne sitter tjue gutter. Hun forklarer dem hva Grunnloven sier, hvordan Stortinget virker, og hvorfor det er viktig å stemme. «Hvem stemmer du på, frøken?» spør en av dem. Klassen ler. Alle vet svaret. Guttene kan få stemme en dag. Hun som lærer dem det, kan ikke.`,
    `### Få fikk være med
    Grunnloven sa at makten skulle komme fra folket. Men hvem var *folket*? Se på figuren. Hver rute er 100 innbyggere, også barna. Personene med farge hadde **stemmerett** ved stortingsvalg.`,
    { f: hundre([["1815", 7, "rod"], ["1900", 19, "oransje"], ["1915", 44, "bla"], ["2025", 72, "gronn"]]), t: "Hvor mange av 100 innbyggere som kunne stemme. I 1915 var nesten halvparten av folket barn og unge under 25 år. Hvorfor blir det aldri 100 av 100?" },
    { tab: [["Fra", "Hvem kunne stemme ved stortingsvalg?"], ["1814", "menn over 25 år som var embetsmenn, som eide eller leide jord, eller som hadde hus eller borgerskap i en by"], ["1884", "også menn med nok inntekt"], ["1898", "alle menn over 25 år*"], ["1907", "også kvinner med nok inntekt (eller gift med en mann som hadde det)"], ["1913", "alle kvinner og menn over 25 år*"], ["I dag", "alle norske statsborgere fra det året de fyller 18"]], t: "* Den som fikk fattighjelp, mistet stemmeretten helt til 1919." },
    `### Arbeiderne som ville bli hørt
    I 1848 startet **Marcus Thrane** en forening for arbeidere og husmenn i Drammen. På to år hadde den spredt seg til hele landet, med over 20 000 medlemmer. De skrev et brev til kongen og ba om stemmerett for alle menn, billigere korn og bedre skoler. Nesten 13 000 skrev under. Svaret var nei, og Thrane måtte flere år i fengsel. Men kravene ble ikke glemt.

    I **1884** vant Stortinget en lang strid mot den svenske kongen. Etter det kan ikke en regjering styre hvis flertallet på Stortinget er imot den. Dette kalles **parlamentarisme**. Samme år ble de første **partiene** dannet, Venstre og Høyre. I **1898** fikk alle menn stemmerett.`,
    { f: F.flyt(["Folket velger Stortinget", "Regjeringen må ha støtte i Stortinget", "Mister den støtten, må den gå av"], { farger: ["bla", "gronn", "rod"], d: -1 }), t: "Parlamentarisme. Hvem har den siste makten i denne kjeden?" },
    `### Gina Krog gir seg ikke
    I desember 1885 startet **Gina Krog** og noen få andre kvinner **Kvinnestemmerettsforeningen**. De holdt møter, skrev i aviser og fikk venner på Stortinget til å fremme forslag. I 1890 ble det første gang debatt om saken i stortingssalen. Den varte i to dager. 44 stemte for og 70 imot.`,
    { rad: [{ f: F.kilde("Kvinnens plass er i hjemmet. Der har hun en gjerning som er like viktig som mannens. Politikk vil bare skape strid i familien.", { slag: "avis", tittel: "Imot, 1890", hvem: "Forkortet og fritt gjengitt etter argumenter i debatten" }), t: "" }, { f: F.kilde("Kvinner betaler skatt og må følge lovene. Da må de også få være med og bestemme over dem. Det handler om rettferd.", { slag: "avis", tittel: "For, 1890", hvem: "Forkortet og fritt gjengitt etter argumenter i debatten" }), t: "" }], t: "Finn en påstand hos hver av dem som kan sjekkes, og en som er en mening." },
    { visste: "**Anna Rogstad** var lærer og hadde vært med fra starten i 1885. I 1911 ble hun den første kvinnen som møtte på Stortinget. Avisene skrev at folk sto i kø for å se. I 1921 ble **Karen Platou** den første kvinnen som var valgt inn med fast plass.", navn: "Den første på talerstolen" },
    `### 1905: Et ja uten kvinnene
    Unionen med Sverige knirket. Norge hadde mange flere skip på havet enn Sverige og ville ha egne konsulater i utlandet, kontorer som hjelper sjøfolk og kjøpmenn. Den svenske kongen sa nei. Den **7. juni 1905** erklærte Stortinget at unionen var slutt. Hærene på begge sider gjorde seg klare. Mange var redde for krig.

    Sverige krevde at folket skulle spørres. 13. august var det **folkeavstemning**. 368 208 menn stemte ja til å gå ut av unionen, og 184 stemte nei.`,
    { f: F.soyler([["Ja", 368208, "gronn"], ["Nei", 184, "rod"]], { d: -1, steg: 100000, over: true }), t: "Folkeavstemningen i august 1905. Hvorfor kan du ikke se den røde søylen?" },
    `Kvinnene fikk ikke stemme. Men **Fredrikke Marie Qvam** og foreningene hennes satte i gang likevel. På få uker gikk de fra dør til dør, fra kysten til fjellbygdene, og samlet nesten 280 000 underskrifter fra kvinner som sa ja. Politikerne sa takk. Nå var det vanskeligere å påstå at kvinner ikke brydde seg om landet sitt.

    Norge og Sverige ble enige i byen Karlstad, uten krig. En dansk prins ble valgt til konge og tok navnet **Haakon 7.** Endelig var Norge helt selvstendig.`,
    `### 11. juni 1913
    I 1907 fikk kvinner med nok inntekt stemme. Så, den **11. juni 1913**, vedtok Stortinget at alle kvinner skulle ha stemmerett på samme måte som menn. Ingen stemte imot. Bare noen få land var tidligere ute, blant dem New Zealand (1893), Australia (1902) og Finland (1906). Australia lot likevel ikke de fleste av urfolkene sine stemme før i 1960-årene.`,
    { eks: "Hvorfor vant de som kjempet for stemmerett for kvinner? Slik kan du forklare det med flere årsaker.", los: ["*Folk organiserte seg.* Foreningene holdt på i nesten 30 år og ga seg ikke etter nederlag.", "*De brukte flere måter.* Møter, aviser, brev til politikere og underskrifter.", "*Samfunnet endret seg.* Flere kvinner tok utdanning, tjente egne penger og betalte skatt.", "*Andre viste vei.* Kvinner i New Zealand og Finland stemte alt, og det gikk fint.", "*Avslutt med hva du mener betydde mest.* Skriv «Jeg tror det viktigste var …, fordi …»."], navn: "Forklar med flere årsaker" },
    { feil: "«Alle fikk stemme da Grunnloven kom i 1814.»", rett: "I 1815 kunne bare rundt 7 av 100 innbyggere stemme. Alle menn fikk det i 1898 og alle kvinner i 1913. Aldersgrensa gikk ned fra 25 år til 23 (1920), 21 (1946), 20 (1967) og 18 (1978)." },
    { gjor: "Finn ut om noen i familien din hadde stemmerett i 1900 og i 1915. Spør de eldste du kjenner, eller let i digitalarkivet.no sammen med en voksen. Har familien din røtter i et annet land? Når fikk alle stemme der?", navn: "Familien min og stemmeretten" }
  ], oppg: [
    { grad: 1, sp: "Hvor mange år er det fra\n\na) alle menn fikk stemme, til alle kvinner fikk det?\n\nb) Kvinnestemmerettsforeningen ble startet i 1885, til 1913?", svar: "a) 15 år (1913 − 1898), b) 28 år" },
    { grad: 2, sp: "Bruk tabellen. Hvem av disse kunne stemme ved stortingsvalget i 1900?\n\na) Peder, 40 år, som tjente på en gård\n\nb) Johanne, 45 år, som eide en butikk\n\nc) Lars, 23 år, som var student", svar: "Bare Peder. Johanne var kvinne, og Lars var under 25 år." },
    { grad: 3, sp: "Hvorfor synes nesten ikke nei-søylen i diagrammet fra 1905? Hvilken annen måte kunne du vist tallene på, så leseren forstår hvor få det var?", svar: "Fordi 184 er bitte lite sammenlignet med 368 208. Man kan for eksempel skrive at det var ett nei for hver 2 000. ja, eller tegne ett nei-menneske ved siden av 2 000 prikker." },
    { grad: 4, sp: "Skriv et leserinnlegg fra 1890 der du argumenterer for at kvinner skal få stemme. Svar også på minst ett av argumentene fra motstanderne.", linjer: 7, svar: "Et godt innlegg har et klart krav, minst to grunner (for eksempel skatt, lover og at kvinner er like kloke), og et svar på motstanderne, som at en kvinne kan stemme og likevel ta seg av hjemmet." },
    { grad: 5, sp: "Noen mener at stemmerettsalderen i Norge bør ned til 16 år. Andre vil beholde 18. Finn to grunner for hvert syn. Hva sier historien om aldersgrensa, og hva mener du?", linjer: 8, svar: "For eksempel, for 16: Unge må leve lenge med det som blir bestemt, og grensa er senket fire ganger før. For 18: Da er man myndig og har ansvar for seg selv på andre områder også. Begge syn finnes på Stortinget." }
  ] },
  /* ---------- 3D ---------- */
  { navn: "Hvem bestemmer? Fire måter å styre på", km: "KM14695 KM14684", inn: [
    `Et problem har oppstått: Veien gjennom bygda er ødelagt, og noen må betale for å få den i stand. Hvem bestemmer hva som skal skje? Hva kan *du* gjøre? Svaret kommer an på når og hvor du lever. Her møter du fire mennesker som vil ha den samme veien. De er funnet på, men reglene er ekte.`,
    { rad: [{ f: F.ark("**Tora**, bonde i år 1020\nHvert år møtes de frie mennene på *tinget*. Der kan de snakke om veien og dømme i krangler. Tora er enke og styrer gården sin. Hun kan sende sønnen for å snakke for seg. Trellene på gården får ikke si noe.", { tittel: "Tinget", farge: "oransje" }) }, { f: F.ark("**Peder**, bonde i 1720\nKongen i København bestemmer alt. Peder kan skrive et ærbødig brev og be om hjelp. Svaret kan ta et år. Klager han for høyt og samler folk rundt seg, kan han havne i fengsel.", { tittel: "Enevelde", farge: "lilla" }) }], t: "" },
    { rad: [{ f: F.ark("**Mirela**, 30 år, i et land uten frie valg i dag\nEn leder har styrt i mange år. Det holdes valg, men bare folk han liker, får stille. Mirela skriver på nettet at veipengene er borte. Dagen etter banker politiet på døra.", { tittel: "Diktatur", farge: "rod" }) }, { f: F.ark("**Adam**, 11 år, i Norge i dag\nAdam er for ung til å stemme. Men han tar saken til elevrådet, skriver til avisa og samler underskrifter. Kommunestyret må behandle forslaget. De kan si ja eller nei, og Adam får vite hva de bestemte.", { tittel: "Demokrati", farge: "gronn" }) }], t: "Hvem av de fire har størst sjanse til å få fikset veien? Hvem tar størst risiko?" },
    `### Fire ord for makt
    En måte å styre et land på kalles et **styresett** eller en **styreform**.
    - På **tinget** i vikingtida og middelalderen bestemte frie menn sammen. De mektigste hadde mest å si.
    - I et **enevelde** har kongen eller dronninga all makt, og den går i arv.
    - I et **diktatur** har én person eller en liten gruppe all makt. De som er uenige, blir stoppet med tvang.
    - I et **demokrati** har folket makten. De velger hvem som skal styre, og kan bytte dem ut ved neste valg.`,
    { tab: [["", "Tinget", "Enevelde", "Diktatur", "Demokrati"], ["Hvem har makten?", "frie menn", "kongen", "én leder eller gruppe", "folket"], ["Kan folk bytte ut den som styrer?", "delvis", "nei", "nei", "ja, ved valg"], ["Kan folk kritisere?", "ja, på tinget", "forsiktig", "nei, det er farlig", "ja"], ["Er alle med?", "nei", "nei", "nei", "alle voksne kan stemme"]], t: "Når du sammenligner, må du stille de samme spørsmålene til alle." },
    { regel: "**Et demokrati trenger mer enn valg.** Det trenger også frie aviser, domstoler som ikke styres av politikerne, rett til å si sin mening og vern for dem som er i mindretall.", navn: "Mer enn å telle stemmer" },
    { tenk: "Klassen skal på tur. 17 vil i svømmehallen, og 6 vil på museum. En elev bruker rullestol, og svømmehallen har trapp og ingen heis. Er det nok å telle stemmer?", svar: "Nei. Flertallet bestemmer mye, men kan ikke bestemme at noen skal stenges ute. Et godt demokrati finner en løsning som tar hensyn til mindretallet også, for eksempel en annen svømmehall." },
    `### Direkte eller gjennom andre
    Ordet *demokrati* er gresk og betyr folkestyre. I Aten for 2 500 år siden møttes borgerne på en høyde og stemte selv over sakene. Det kalles **direkte demokrati**. Men kvinner, slaver og innflyttere fikk ikke være med.

    I Norge velger vi folk som skal bestemme for oss, på Stortinget og i kommunestyret. Det kalles **indirekte** eller **representativt demokrati**. Av og til spør vi alle direkte, i en **folkeavstemning**, som i 1905.

    I verden i dag finnes det både demokratier og diktaturer, og mange land er noe midt imellom. Forskere ved et svensk universitet følger med på dette hvert år. De regnet ut at bare rundt en firedel av verdens folk bodde i et demokrati i 2025. Noen land blir friere, andre blir mindre frie. Demokrati er altså noe som må passes på.`,
    `### Du er elleve, og du kan påvirke
    Du kan ikke stemme ennå. Men barn har rett til å bli hørt i saker som gjelder dem. Det står i Grunnloven § 104. Her er noen veier inn:`,
    { f: F.flyt(["Elevrådet på skolen", "Ungdomsrådet i kommunen", "En organisasjon, for eksempel for miljø, idrett eller barns rettigheter", "Leserinnlegg i avisa eller brev til en politiker", "Innbyggerforslag med underskrifter"], { pil: false, farger: ["bla", "gronn", "turkis", "oransje", "lilla"], d: -1 }), t: "Fem måter å si fra på. Samler man underskrifter fra minst 300 innbyggere i kommunen (eller 2 av 100), må kommunestyret ta stilling til forslaget." },
    { eks: "Elevrådet vil ha tryggere skolevei. Hvordan går de fram?", los: ["**Finn fakta.** De teller bilene ved overgangen i en uke: 214 biler mellom klokka 8 og halv ni på mandag.", "**Finn ut hvem som bestemmer.** Er det en kommunal vei, er det kommunen. Er det en fylkesvei, er det fylket.", "**Lag ett tydelig forslag.** «Vi foreslår en fartshump og bedre lys ved skolen.»", "**Få flere med.** De spør foreldrene, snakker med ungdomsrådet og skriver til avisa.", "**Følg opp.** Sier politikerne nei, spør de hvorfor. Kanskje finnes det en billigere løsning."], navn: "Fra irritasjon til vedtak" },
    { gjor: "Finn én ting på skolen eller der du bor som du vil endre. Finn ut hvem som bestemmer over den. Skriv et forslag på høyst fem setninger: hva som er problemet, hva du foreslår, og hvorfor det hjelper. Send det!", navn: "Påvirk på ordentlig" }
  ], oppg: [
    { grad: 1, sp: "Hvilket styresett passer?\n\na) Kongen har all makt, og sønnen arver den.\n\nb) Alle voksne kan stemme, og avisene kan skrive det de vil.\n\nc) En general har tatt makten og fengsler dem som protesterer.", svar: "a) enevelde, b) demokrati, c) diktatur" },
    { grad: 1, sp: "Hva er forskjellen på direkte og indirekte demokrati?", svar: "I et direkte demokrati stemmer folk over sakene selv. I et indirekte velger de noen som bestemmer for dem." },
    { grad: 2, sp: "Hvem fikk ikke være med på å bestemme\n\na) i Aten for 2 500 år siden?\n\nb) i Norge i 1814?", svar: "a) Kvinner, slaver og innflyttere. b) Kvinner, tjenestefolk, fattige og menn under 25 år." },
    { grad: 3, sp: "En leder sier: «Vi har valg, så vi er et demokrati.» Hvilke tre spørsmål ville du ha stilt for å finne ut om det stemmer?", linjer: 4, svar: "For eksempel: Kan hvem som helst stille til valg? Kan avisene kritisere deg? Er domstolene frie? Hva skjer med dem som er uenige? Gikk du av hvis du tapte?" },
    { grad: 4, sp: "Sammenlign mulighetene til Peder i 1720 og Adam i dag. Skriv to ting som er like, og tre som er ulike.", linjer: 6, svar: "For eksempel, likt: Begge kan skrive et brev, og begge kan få nei. Ulikt: Adam blir ikke straffet for å klage. Han kan bruke avis og elevråd. De som bestemmer over ham, er valgt og kan byttes ut." },
    { grad: 5, sp: "«Det går raskere å bestemme når én person har makten.» Hvorfor velger mange land likevel demokrati? Skriv en tekst med minst tre argumenter, og ta med det som er vanskelig med demokrati.", linjer: 8, svar: "For eksempel: Demokrati tar tid og kan gi krangling. Men flere får sagt fra om feil, folk kan bytte ut dårlige ledere uten vold, og rettighetene er bedre vernet. Når mange har vært med, er det også lettere å godta det som blir bestemt." }
  ] }
  ],
  sam: [
    "Norge og Danmark hadde felles konge fra 1380 til 1814. Fra 1660 var det **enevelde**, og kongen bestemte alt.",
    "I januar 1814 ble Norge gitt til Sverige i **Kieltraktaten**. Nordmennene laget sin egen **grunnlov**, datert 17. mai 1814.",
    "Tre viktige tanker i Grunnloven: Makten kommer fra folket, makten er delt i tre, og alle har rettigheter.",
    "Fra november 1814 til 1905 var Norge i union med Sverige, men med egen grunnlov og eget storting.",
    "Stemmeretten ble utvidet litt etter litt: noen menn i 1814, alle menn i 1898 og alle kvinner i 1913.",
    "Det skjedde fordi folk organiserte seg: Thrane og arbeiderne, Gina Krog og Fredrikke Marie Qvam og mange flere.",
    "I et **diktatur** kan ikke folk bytte ut dem som styrer. I et **demokrati** kan de det, og de kan si hva de mener.",
    "Barn kan ikke stemme, men har rett til å bli hørt og kan påvirke på mange måter."
  ]
},
]];
}
