/* Naturfag 7, kapittel 6: kroppen. Organsystemene som samarbeider, lungene og fjellet som følger samme regel (loggen del 8), puberteten som ombygging mens trafikken går, og stoppknappen som bilde på grenser og samtykke. */
{
const { S, ROD, UT, INN, BERG, LYSB, MORKB, LAMPE, MARMOR, SJO, SERIF, P, C, E, R, G, TX, strek, pil, fig, inn, seri, kast, TV, DAGER, kl, datonavn, snur, doegn, vindpunkt, sprekkside, tavla, LOGG, snitt, langs, hjelm, flytkort, diagram } = BOKER["natur-7"].v;

/* Pulsen til dem som arbeider i fjellet */
const pulsrad = () => fig(660, 250, R(0, 0, 660, 250, "#e9eef6", 8, 0) + R(0, 196, 660, 54, "#c9c4d2", 0, 0) + [["Kamal", 128, "bærer kabel\nopp en stige", "#3f86d9"], ["Runa", 112, "klatrer i\nsteinrøysa", "#8d6fc7"], ["Dawit", 94, "går rundt og\nsjekker", "#e0862f"], ["Jorunn", 78, "tegner et\nkart", "#4a9a57"], ["Berit", 72, "sitter i\ntelefonen", "#d9534f"]].map(([n, p, t, f], i) => { const x = 70 + i * 130; return P(`M${x - 34} 80A34 34 0 0 1 ${x + 34} 80Z`, f, 3) + R(x - 42, 78, 84, 9, f, 4, 2.6) + P(`M${x} 94C${x - 5} 90 ${x - 12} 92 ${x - 12} 99C${x - 12} 106 ${x} 114 ${x} 114C${x} 114 ${x + 12} 106 ${x + 12} 99C${x + 12} 92 ${x + 5} 90 ${x} 94Z`, ROD, 2) + TX(x, 146, p, { s: 32 }) + TX(x, 172, n, { s: 20 }) + TX(x, 216, t, { s: 16.5, v: 600 }); }).join("") + TX(330, 30, "slag i minuttet, torsdag klokka 10.15", { s: 19 }) + R(0, 0, 660, 250, "none", 8, 2.6), "Fem hjelmer med navn, puls og hva de gjør: Kamal 128, Runa 112, Dawit 94, Jorunn 78 og Berit 72", 600);
/* Blodet i midten */
const samspill = () => { const n = [["lungene", "oksygen inn,\nkarbondioksid ut", 120, 62, "#f4b8c4"], ["tarmen", "næring inn", 120, 214, "#f3d08c"], ["nyrene", "siler ut avfall", 120, 356, "#d8b2a0"], ["musklene", "bruker oksygen\nog næring", 540, 62, "#e88f86"], ["huden", "slipper ut varme", 540, 214, "#f6d9bd"], ["hjernen", "måler og styrer", 540, 356, "#cdbfe8"]]; return fig(660, 420, R(0, 0, 660, 420, "#f7f4ee", 8, 0) + n.map(([, , x, y]) => pil(330 + (x < 330 ? -76 : 76), 210 + (y - 210) * .32, x + (x < 330 ? 104 : -104), y, "#c8463a", 4) + pil(x + (x < 330 ? 104 : -104), y + 24, 330 + (x < 330 ? -76 : 76), 210 + (y - 210) * .32 + 22, "#7b86b8", 3)).join("") + E(330, 210, 84, 74, "#d9443c", 3.4) + TX(330, 204, "hjertet og\nblodet", { s: 23, f: "#fff" }) + n.map(([a, b, x, y, f]) => R(x - 104, y - 42, 208, 84, f, 14, 3) + TX(x, y - 14, a, { s: 22 }) + TX(x, y + 12, b, { s: 17, v: 600 })).join("") + R(0, 0, 660, 420, "none", 8, 2.6), "Hjertet og blodet står i midten. Piler går til og fra lungene, tarmen, nyrene, musklene, huden og hjernen", 600); };
/* Støvet mot et hårstrå */
const stov = () => fig(620, 250, R(0, 0, 620, 250, "#f2efe8", 8, 0) + C(140, 128, 98, "#8a5f3c", 3.4) + C(140, 128, 74, "#9d7049", 0) + C(140, 128, 20, "#6e4a2d", 0) + TX(140, 134, "hårstrå", { s: 22, f: "#fff" }) + C(328, 128, 42, "#cbb88a", 3) + TX(328, 200, "grovt støv:\nstopper i nesa", { s: 18 }) + [[478, 118], [506, 142], [524, 112], [492, 160], [540, 150]].map(([x, y]) => C(x, y, 5.6, "#8d8597", 2)).join("") + TX(506, 200, "fint støv:\nhelt ned i lungene", { s: 18 }) + R(0, 0, 620, 250, "none", 8, 2.6), "Et hårstrå i tverrsnitt, et grovt støvkorn som er mindre enn halvparten så bredt, og fine støvkorn som er små prikker", 540);
/* Når ting pleier å skje */
const naar = () => { const X = a => 210 + (a - 8) * 44, l = [["puberteten starter", 8, 14, "#8fc1a9"], ["hår på nye steder", 9, 15, "#c9b1e4"], ["vokser fortest", 10, 16, "#f3c86a"], ["første mens", 10, 15.5, "#e99a93"], ["stemmen blir dypere", 11, 16, "#8fb9e8"]]; return fig(620, 296, R(0, 0, 620, 296, "#f7f7fb", 8, 0) + seri(10, i => strek(`M${X(8 + i)} 44V258`, "#c9cede", 1.8) + TX(X(8 + i), 284, String(8 + i), { s: 18 })) + l.map(([n, a, b, f], i) => R(X(a), 52 + i * 42, X(b) - X(a), 26, f, 13, 2.6) + TX(200, 72 + i * 42, n, { s: 17.5, a: "end" })).join("") + TX(12, 284, "alder i år", { s: 18, a: "start" }) + TX(310, 28, "Alt inni strekene er vanlig", { s: 20 }) + R(0, 0, 620, 296, "none", 8, 2.6), "Tidslinje fra 8 til 17 år. Lange, overlappende streker viser når puberteten starter, når det kommer hår, når man vokser fortest, første mens og når stemmen blir dypere", 560); };
/* Stoppknappen */
const stoppknapp = () => fig(300, 230, R(0, 0, 300, 230, BERG, 8, 0) + R(72, 26, 156, 178, "#ffd23f", 12, 4) + seri(6, i => P(`M${72 + i * 28} 40L${72 + i * 28 + 14} 26H${72 + i * 28 + 28}L${72 + i * 28 + 14} 40Z`, i % 2 ? "#ffd23f" : S, 0)) + E(150, 118, 58, 52, "#8f1f1a", 3.4) + E(150, 108, 58, 50, "#e23b31", 3.4) + E(134, 90, 20, 10, "#f58a80", 0) + TX(150, 116, "STOPP", { s: 26, f: "#fff" }) + TX(150, 194, "for alle", { s: 20 }) + R(0, 0, 300, 230, "none", 8, 2.6), "En stor rød stoppknapp på en gul boks på tunnelveggen. Under står det: for alle", 270);

BOKER["natur-7"].mer = [...(BOKER["natur-7"].mer || []), () => [

/* ==================== 6 KROPPEN ==================== */
{ navn: "De som jobber der inne", f: pulsrad(),
  laer: ["forklare hvordan organsystemene i kroppen samarbeider", "sammenligne lungene med en modell og si hva modellen ikke viser", "fortelle hva som skjer med kropp, hjerne og følelser i puberteten", "forklare hva samtykke og grenser er, og vite hvem som kan hjelpe"],
  inn: [`Mens varselet ligger låst i skapet, bytter klassen tema. I over to måneder har de undersøkt fjellet. Nå skal de undersøke dem som arbeider i det, og seg selv.

Hanne er **bedriftssykepleier**. Hun passer på at ingen blir syke av jobben. En torsdag i november har hun målt pulsen på fem kolleger på samme tid. De er omtrent like gamle og like friske. Likevel slår noen av hjertene nesten dobbelt så fort som andre.

«Hva er det som bestemmer?» spør hun. «Og hvem i kroppen er det som *vet* det?»`],
  del: [
  { navn: "Kamal på stigen", ferd: ["nf7-organsystemer"], antall: 1, inn: [
    `Kamal bærer 25 kilo kabel opp en stige. På noen sekunder skjer alt dette, uten at han tenker på det: Musklene i lårene roper etter oksygen. Hjertet slår fortere. Lungene henter mer luft. Huden blir varm og svett. Og hele tida sørger hjernen for at han ikke mister balansen.

Et **organ** er en del av kroppen med en bestemt oppgave, som hjertet. Flere organer som løser en oppgave sammen, er et **organsystem**. Ingen av dem klarer seg alene.`,
    { f: samspill(), stor: true, t: "Blodet er veien mellom systemene. Røde piler: ut med blodet. Blå piler: tilbake." },
    `### Hva cellene vil ha

Hver eneste celle trenger *oksygen* og *næring* for å lage energi. Lungene skaffer det ene og tarmen det andre. Blodet kjører begge deler rundt, og på vei tilbake tar det med avfallet. Karbondioksid går ut gjennom lungene. Resten tar **nyrene**.

De to nyrene dine siler omtrent 180 liter væske i døgnet. Nesten alt blir sendt tilbake til blodet. Bare en til to liter blir til urin. Er urinen mørk gul, er det et tegn på at du bør drikke mer.`,
    { eks: "Hjertet til Kamal pumper 70 milliliter blod i hvert slag når han sitter, og 100 milliliter når han klatrer. Pulsen er 70 i ro og 128 på stigen. Hvor mye blod blir det i minuttet?", los: ["**I ro:** 70 · 70 mL = 4900 mL = omtrent 5 liter", "**På stigen:** 128 · 100 mL = 12 800 mL = omtrent 13 liter", "**Sammenlign:** Det er mer enn dobbelt så mye. Hele blodmengden hans, omtrent 5 liter, går rundt mer enn to ganger i minuttet.", "**Merk deg:** Hjertet slår både *fortere* og *kraftigere*."] },
    `### To slags beskjeder

Hvem passer på at alt skjer i riktig rekkefølge? To systemer sender beskjeder:`,
    { tab: [["", "Nervene", "Hormonene"], ["Beskjeden går", "som et signal i en tråd", "som et stoff i blodet"], ["Hvor fort?", "under et sekund", "minutter, timer eller år"], ["Eksempel", "Hånda rykker bort fra noe varmt", "Kroppen vokser"]] },
    `Et viktig **hormon** er **insulin**. Når Kamal har spist lunsj, stiger sukkeret i blodet. Da sender bukspyttkjertelen ut insulin, som får cellene til å ta imot sukkeret. Noen kropper lager ikke insulin selv. Det heter **diabetes type 1**. Da må man måle blodsukkeret og tilføre insulin hver dag. Det kommer *ikke* av at man har spist for mye sukker, og det er ingens feil.

### Kroppen som termostat

Husker du vifta i kapittel 3, som målte, bestemte og gjorde noe? Kroppen gjør det samme for å holde seg på 37 grader.`,
    { f: F.bilde("regulering", { navn: ["varm", "svette", "hjerne", "kald", "skjelve"], anim: false }), stor: true, t: "Sensorer i huden og hjernen måler. Hjernen sammenligner med 37 °C. Så gjør kroppen noe med det." },
    `Når svetten fordamper, tar den med seg varme. Derfor er det farlig å arbeide hardt i varme uten å drikke, og farlig å være våt i kulde og vind. Hanne har en regel: *Drikk før du er tørst, skift før du fryser.*`,
    { feil: "Mange tror at blodet er blått når det mangler oksygen.", rett: "Blodet er alltid rødt, lyst med mye oksygen og mørkt med lite. Årene ser blå ut fordi lyset endrer seg på vei gjennom huden. Blått på tegninger er bare en kode." },
    { gjor: "**Du trenger:** en å samarbeide med, klokke, et mykt underlag og god plass.\n\nHvor mange systemer må til for å stå stille?\n\n1. Stå på ett bein med åpne øyne. Den andre står klar til å støtte. Ta tida til foten går i gulvet, høyst 60 sekunder. Gjør det tre ganger.\n2. Gjør det samme med lukkede øyne.\n3. Gjør det samme på en pute, med åpne øyne.\n4. Lag en tabell, og finn gjennomsnittet for hver av de tre.\n5. Hvilken sans betydde mest for *deg*?\n\n**Forklaring:** Øynene, det indre øret og sanser i muskler og ledd melder alle fra til hjernen. Den sender små beskjeder til musklene hele tida. Tar du bort én av kildene, må de andre gjøre mer.", navn: "Forsøk: systemene som holder deg oppreist" }
  ], oppg: [
    { grad: 1, sp: "Hvilket organsystem hører organet til?\n\na) hjertet\n\nb) tynntarmen\n\nc) urinblæra\n\nd) ryggmargen", svar: "a) blodomløpet b) fordøyelsessystemet c) urinsystemet (nyrene og urinveiene) d) nervesystemet" },
    { grad: 2, sp: "Er det nerver eller hormoner?\n\na) Du blunker når noe kommer mot øyet.\n\nb) Bein og armer blir lengre i løpet av et år.\n\nc) Sukkeret i blodet synker etter et måltid.", svar: "a) nerver b) hormoner c) hormoner (insulin)" },
    { grad: 3, sp: "En som hviler, har puls 68 og pumper 75 mL i hvert slag. Når hen sykler, er pulsen 140, og hvert slag er 110 mL. Hvor mange liter blir det i minuttet hver gang?", linjer: 3, svar: "Hvile: 68 · 75 = 5100 mL = 5,1 L. Sykling: 140 · 110 = 15 400 mL = 15,4 L." },
    { grad: 4, sp: "En venn har spist lite og drukket lite før en lang skitur i kulde. Hen blir skjelven, svimmel og sliten. Forklar hvilke systemer som sliter, og hva du ville gjort.", linjer: 5, svar: "Fordøyelsen har lite næring å gi, så musklene og hjernen får lite sukker. Med lite vann blir det vanskeligere for blodet å frakte alt og holde varmen. Skjelvingen er musklene som lager varme. Jeg ville stoppet, gitt mat og drikke, funnet le, tatt på tørre klær og hentet en voksen. Blir hen sløv eller forvirret, ringer jeg 113." },
    { grad: 5, sp: "Tegn en krets som viser hvordan kroppen holder blodsukkeret jevnt. Bruk ordene *måler*, *bestemmer* og *gjør noe*. Hva er likt med vifta i kapittel 3? Hva må en med diabetes type 1 gjøre selv?", linjer: 7, svar: "Bukspyttkjertelen måler sukkeret i blodet, og er det høyt, sender den ut insulin. Cellene tar inn sukker, sukkeret synker, og det blir sendt mindre insulin. Likt med vifta: sensor, regel, handling, og så ny måling. En med diabetes type 1 må måle, bestemme hvor mye insulin som trengs, og tilføre det selv, ofte med hjelp av en sensor og en pumpe." }
  ] },

  { navn: "Fjellet og lungene", km: "KM13850 KM13835", inn: [
    `«Fjellet puster,» sa de i september. Var det bare noe de *sa*, eller er det en god modell?

Hanne ber dem kjenne etter. Legg hånda på magen og trekk pusten rolig. Magen går ut. Under lungene ligger **mellomgulvet**, en flat muskel. Når den strammer seg, går den *ned*. Da blir det større plass i brystkassa, trykket synker, og lufta strømmer inn. Når den slapper av, går den opp igjen, og lufta presses ut.

Lungene har altså ingen muskler selv. De blir trukket i. Akkurat som lufta i grotta.`,
    { f: F.bilde("lunger", { navn: ["luftror", "bronkie", "alveoler", "mellomgulv"], anim: false }), t: "Luftveien deler seg over tjue ganger før den ender i lungeblærene." },
    LOGG(8, "Torsdag 19. november. Hanne ber oss skrive samme setning to ganger.\n\n**Lungene:** Mellomgulvet går *ned*. Rommet blir *større*. Trykket blir *lavere*. Lufta går *inn*.\n\n**Fjellet:** Vannet går *ned*. Rommet blir *større*. Trykket blir *lavere*. Lufta går *inn*.\n\n*Iben:* Vannet er mellomgulvet til fjellet!\n\n*Sivert:* Men fjellet blir ikke andpustent."),
    { tab: [["", "Lungene dine", "Fjellet"], ["Det som beveger seg", "mellomgulvet", "vannflata"], ["Hvem drar?", "en muskel", "månen og sola"], ["Ett pust", "ca. 4 sekunder", "12 timer og 25 min"], ["Luft per pust", "ca. 0,5 liter", "ca. 1 000 000 liter"], ["Hva skjer med lufta?", "oksygen blir byttet", "ingenting"]], t: "Hva ligner, og hva ligner ikke?" },
    `Den siste rekka er viktig. Fjellet flytter bare på luft. I lungene skjer det et *bytte*. Der ligger det flere hundre millioner **lungeblærer**, og veggene er så tynne at oksygen kan gå rett over i blodet, mens karbondioksid går motsatt vei. Bretter du ut alle, dekker de omtrent 70 kvadratmeter.

En modell er god når den hjelper deg å se noe viktig. Men den er alltid feil et sted, og det må du si høyt.

### Støv man ikke ser

Så stor flate er fin for oksygen, men også utsatt. Når det blir boret og sprengt i fjell med **kvarts**, blir det støv. De store kornene stopper i nesa og slimet og blir hostet opp. De *minste* går helt ned i lungeblærene.`,
    { f: stov(), t: "Et hårstrå er omtrent 70 tusendels millimeter tykt. Det farligste støvet er under 5." },
    `Puster man inn slikt støv i mange år, kan lungene få arr og bli stive. Sykdommen heter **silikose**, og den går ikke bort. Den tok livet av mange gruvearbeidere og tunnelarbeidere før. I dag vet vi hvordan den kan forebygges, og tiltakene er bygd som et gjerde med flere lag:

1. **Fjern kilden:** Spyl med vann mens dere borer, så støvet blir til gjørme.
2. **Få det bort:** Sug ut støvet med vifter.
3. **Lukk det ute:** Arbeid i en hytte med renset luft.
4. **Beskytt deg selv:** Bruk maske som passer. Den er det *siste* laget, ikke det første.

Rekkefølgen gjelder ellers i livet også. Tobakksrøyk er ørsmå partikler og gasser, tusenvis av stoffer til sammen, og damp fra e-sigaretter er ikke bare vann. Både røyk, damp og snus med **nikotin** gjør hjernen avhengig, og hjernen til unge blir det fortest. Det beste laget er det første: ikke begynne. Trenger noen hjelp til å slutte, kan helsesykepleier hjelpe uten å kjefte.`,
    { eks: "Hvor mye luft går gjennom lungene til Kamal på en time i ro, og hvor mye når han arbeider?", los: ["**I ro:** 12 pust i minuttet · 0,5 L = 6 L i minuttet", "**I arbeid:** 24 pust · 1,5 L = 36 L i minuttet", "**På én time:** 6 · 60 = 360 L i ro, og 36 · 60 = 2160 L i arbeid", "**Betydning:** Han får i seg seks ganger så mye av det som er i lufta. Derfor er støv farligst for den som arbeider hardt."] },
    { gjor: "**Du trenger:** to hvite kort eller tykke ark, vaselin, teip, lupe, blyant.\n\nHva svever i lufta der du er?\n\n1. Tegn fem ruter på 1 cm² på hvert kort. Smør et tynt lag vaselin over dem.\n2. Velg to steder du tror er *ulike*, for eksempel ved gymsalen og i et stille rom. Skriv en hypotese.\n3. Legg kortene ut samtidig, like høyt over gulvet. La dem ligge et døgn.\n4. Tell kornene i hver rute med lupe. Regn ut gjennomsnittet for hvert kort.\n5. Hva slags støv er det? Tråder, korn, pollen?\n\n**Forklaring:** Du fanger bare støv som er stort nok til å falle ned. Det fineste svever videre. Metoden viser altså *ikke* alt. Hva kan du likevel si noe om?", navn: "Undersøkelse: støvfella" }
  ], oppg: [
    { grad: 1, sp: "Hva skjer når du puster inn? Velg riktig ord.\n\na) Mellomgulvet går (opp / ned).\n\nb) Rommet i brystkassa blir (større / mindre).\n\nc) Trykket i lungene blir (høyere / lavere) enn ute.", svar: "a) ned b) større c) lavere" },
    { grad: 2, sp: "Skriv to ting som er likt, og to som er ulikt, mellom fjellet og lungene.", linjer: 4, svar: "Likt: Rommet blir større og mindre, og lufta går inn og ut på grunn av trykket. Ulikt: Fjellet bytter ikke oksygen, og det er vannet, ikke en muskel, som beveger seg. Fjellet puster også mye saktere." },
    { grad: 3, sp: "Du puster 14 ganger i minuttet og får inn 0,4 liter hver gang. Hvor mye luft blir det\n\na) i minuttet?\n\nb) på en time?\n\nc) på et døgn?", linjer: 3, svar: "a) 5,6 L b) 336 L c) 8064 L, altså omtrent 8 kubikkmeter" },
    { grad: 4, sp: "En leder sier: «Vi trenger ikke vann på boret. Alle har jo masker.» Skriv et svar med minst to grunner.", linjer: 5, svar: "For eksempel: Masken er det siste laget, ikke det første. Den kan sitte dårlig, og folk tar den av når de snakker eller spiser. Vann stopper støvet før det kommer ut i lufta, og da er også alle som går forbi beskyttet." },
    { grad: 5, sp: "Lag en modell av lungene, brystkassa eller blodomløpet med ting du finner hjemme eller på skolen. Beskriv den, og skriv tre ting den viser godt, og to ting den viser feil.", linjer: 7, svar: "For eksempel ei flaske med ballong inni og en ballongbit spent over bunnen. Den viser at det er mellomgulvet som drar, at lungene fylles av seg selv, og at rommet må være tett. Den viser ikke at oksygen blir byttet, eller at det er to lunger med millioner av blærer." }
  ] },

  { navn: "Ombygging mens trafikken går", ferd: ["nf7-puberteten"], antall: 1, inn: [
    `Den gamle veien i Skorvdal ble bygd om mens folk kjørte på den. Hver dag var noe nytt, noe var i veien, og ingen visste helt når det ble ferdig.

«Slik er **puberteten**,» sier Hanne. «Kroppen bygges om mens du bruker den. Og ingen får skilt med *stengt*.»

Dere har lært om puberteten før. Nå skal dere se hvordan alt henger sammen: kjertlene, kroppen, hjernen og følelsene.

### Den som starter arbeidet

Beskjeden kommer fra hjernen. En kjertel på størrelse med ei ert, **hypofysen**, begynner å sende ut hormoner. De går med blodet til **eggstokkene** eller **testiklene**, som lager egne hormoner. De heter **østrogen** og **testosteron**. Alle har litt av begge, men i ulik mengde.`,
    { f: flytkort([["hjernen:\nhypofysen", "#cdbfe8"], ["eggstokker\neller testikler", "#f3b8a8"], ["østrogen og\ntestosteron\ni blodet", "#f3d08c"], ["hele kroppen\nendrer seg", "#bfe0b0"]], { h: 92, s: 18, alt: "Hypofysen i hjernen sender hormoner til eggstokkene eller testiklene, som sender østrogen og testosteron ut i blodet, og så endrer hele kroppen seg" }), t: "Siden beskjeden går med blodet, når den fram overalt. Derfor skjer så mye på en gang." },
    `### Hva skjer?

- **De fleste:** Kroppen vokser fort. Det kommer hår i skrittet og under armene. Huden blir fetere, og mange får kviser. Svetten begynner å lukte.
- **De som har eggstokker:** Brystene vokser, ofte det ene litt før det andre, og de kan være ømme. Hoftene blir bredere. Et egg modnes omtrent hver måned, og etter hvert kommer **mens**.
- **De som har testikler:** Testiklene og penis vokser. Stemmen blir dypere og kan sprekke. Testiklene begynner å lage **sædceller**. Det er vanlig å få **ereksjon** uten grunn, og **sædutløsning** mens man sover.

Ingenting av dette er flaut eller galt. Det er kroppen som gjør seg klar til at du *en gang*, om mange år, kan få barn hvis du vil. Og noen kropper er annerledes enn det som står her. Det er også helt i orden å spørre om.`,
    { f: naar(), t: "Omtrentlige tall. Noen få er utenfor uten at noe er galt. Lurer du, kan du spørre helsesykepleier eller lege." },
    `### Mens er en syklus

Hver måned bygger livmoren opp et tykt lag på innsiden. Blir det ikke noe foster, trengs ikke laget, og det kommer ut som blod. De fleste blør i 3–7 dager. Til sammen er det bare noen spiseskjeer. **Syklusen** er fra første blødningsdag til dagen før neste blødning. Bind, tampong, menskopp eller menstruse: Du bruker det du liker. Tampong må byttes ofte og aldri ligge mer enn åtte timer.

Vondt i magen er vanlig, og varme eller bevegelse kan hjelpe. Er det så vondt at du ikke kan være på skolen, skal du ikke bare bite tennene sammen. Da finnes det hjelp.`,
    { eks: "En på fjorten har skrevet ned lengden på de fem siste syklusene: 26, 35, 29, 24 og 36 dager. Er det noe galt?", los: ["**Gjennomsnitt:** 26 + 35 + 29 + 24 + 36 = 150, og 150 : 5 = 30 dager", "**Forskjell:** Fra korteste til lengste er det 12 dager.", "**Vurdering:** De første årene er det helt vanlig at syklusen hopper slik.", "**Bruk det:** Ha et bind i sekken. Kalenderen er bare et omtrentlig varsel."] },
    { feil: "Noen tror at mensen følger månen, siden begge tar omtrent en måned.", rett: "Store undersøkelser har ikke funnet noen sikker sammenheng. Syklusene er ulike fra menneske til menneske og fra gang til gang. To ting kan ha nesten samme rytme uten at den ene styrer den andre. I fjellet *fant* klassen en forklaring på hvordan. Det er forskjellen." },
    `### Hjernen er også en byggeplass

Den delen av hjernen som kjenner sterke følelser, er tidlig ferdig. Den delen foran, som planlegger og bremser, blir ferdig sist, først i tjueårene. Derfor kan ting føles enorme, og derfor er det lurt å vente en natt før du sender en sint melding.

Søvnklokka flytter seg også. Mange i puberteten blir trøtte seinere på kvelden, men en tolvåring trenger fortsatt 9 til 11 timers søvn. Dagslys om morgenen og skjermen ute av senga hjelper.

### Tempoet er ditt

I en syvendeklasse kan det være tretti centimeter mellom den høyeste og den laveste. Noen har skjegg på leppa om to år. Andre har ikke begynt. *Begge deler er vanlig.* Den som er først, og den som er sist, har ofte den samme følelsen: å være den eneste. Kommenter derfor aldri kroppen til andre, heller ikke som en spøk.`,
    { gjor: "**Du trenger:** papir, konvolutt og penn. Dette er privat.\n\nSkriv et brev til deg selv om to år.\n\n1. Hva lurer du på nå?\n2. Hva håper du at noen sier til deg når du har en dårlig dag?\n3. Hva vil du *ikke* bekymre deg for?\n4. Skriv navnet på to voksne du kan snakke med.\n5. Lim igjen, skriv datoen den kan åpnes, og legg den et trygt sted.\n\nIngen skal lese den, og ingen skal spørre hva som står der.", navn: "Oppdrag: en konvolutt med dato" }
  ], oppg: [
    { grad: 1, sp: "Skriv fire ting som kan skje med kroppen i puberteten.", linjer: 3, svar: "For eksempel: vokser fort, hår på nye steder, kviser, svette som lukter, bryster, mens, dypere stemme, sædutløsning." },
    { grad: 2, sp: "Sett i riktig rekkefølge:\n\na) østrogen eller testosteron går ut i blodet\n\nb) hypofysen sender ut hormoner\n\nc) kroppen vokser og endrer seg\n\nd) eggstokkene eller testiklene får beskjed", svar: "b, d, a, c" },
    { grad: 3, sp: "Hvorfor kan følelser kjennes ekstra sterke i puberteten? Skriv to grunner og ett råd du ville gitt en venn.", linjer: 4, svar: "Hormonene virker på hele kroppen, og den delen av hjernen som bremser, blir ferdig seinere enn den som kjenner følelser. Råd: vent litt før du svarer når du er sint, sov nok, eller snakk med noen." },
    { grad: 4, sp: "En på tolv år skriver: «Alle i klassen er høyere enn meg, og ingenting har skjedd med kroppen min. Er noe galt?» Skriv et trygt og riktig svar.", linjer: 6, svar: "For eksempel: Nei, det er helt vanlig. Puberteten kan starte når som helst mellom 8 og 14 år, og det er stor forskjell på når folk vokser. Du kommer til å vokse i ditt eget tempo. Er du urolig, kan du snakke med helsesykepleier. Hen har svart på det spørsmålet mange ganger." },
    { grad: 5, sp: "Klassen din skal lage én side til neste års sjetteklasse: «Det vi skulle ønske noen hadde sagt.» Skriv fem setninger som er sanne, vennlige og uten at noen bestemt blir nevnt.", linjer: 7, svar: "Et godt svar har riktige fakta (for eksempel om tempo, svette, mens eller stemme), respekterer alle kropper og forteller hvem man kan spørre." }
  ] },

  { navn: "Stoppknappen", km: "KM13849", inn: [
    `Hver femtiende meter i tunnelen sitter det en rød knapp. Alle kan trykke på den: den nye lærlingen, vaskehjelpen, sjefen. Da stopper alt.

Dawit har én regel om knappen: «Når noen trykker, *stopper* vi. Vi spør ikke hvorfor først. Vi blir ikke sure. Og den som trykket, trenger ikke å forklare seg for å få lov.»

«Den samme knappen har du,» sier Hanne.`,
    { f: stoppknapp(), side: true, t: "Den gjelder også når arbeidet er i full gang." },
    `### Forelsket, eller ikke

Mange blir forelsket for første gang i årene som kommer. Det kan være i en gutt, en jente, begge deler eller ikke i noen. **Seksualitet** handler om hvem man blir tiltrukket av, om nærhet og om hvem man er. Noen vet det tidlig, andre seint, og det kan endre seg. Den er din, og ingen andre kan bestemme den.

Å være forelsket er lov også når den andre ikke er det. Men et nei er et nei, også når det gjør vondt. **Følelsen velger du ikke. Det du gjør, velger du.**

### Et ekte ja

Når to vil være nær hverandre, må begge *ville* det. Det heter **samtykke**. Et ekte ja er

- **frivillig:** ingen maser, truer eller lokker,
- **tydelig:** er du i tvil, er det ikke et ja,
- **til akkurat dette:** ja til å holde hender er ikke ja til å kysse,
- **mulig å trekke tilbake:** når som helst, også midt i.

Stillhet er ikke et ja. Mange stivner når noe er ubehagelig. Derfor må den som *vil* noe, spørre, og ikke den andre si nei.`,
    { tab: [["Et ekte ja", "Ikke et ja"], ["«Ja, gjerne!»", "«Kanskje …»"], ["«Det vil jeg også.»", "«Hvis du absolutt må.»"], ["Hen kommer nærmere og smiler", "Hen sier ingenting, eller smiler stivt"]] },
    `### Kroppen din er din

Ingen har lov til å ta på deg når du ikke vil. De private delene, munnen, brystene, skrittet og rumpa, er ekstra beskyttet. Voksne og større ungdommer har *aldri* lov til å be et barn om noe seksuelt. Den seksuelle lavalderen i Norge er 16 år, for å beskytte barn og unge. Loven sier at den som er eldst, har ansvaret. Det gjelder også hvis barnet sa ja, ikke sa noe, fikk en gave eller syntes noe av det var fint.

Skjer det noe slikt, er det **aldri din skyld**. Det er aldri for seint å si det. Og en hemmelighet som gir vondt i magen, er en du skal gi videre til en trygg voksen.

### På nett gjelder det samme

Et bilde kan ikke hentes tilbake når det er sendt. Derfor er reglene strenge:

- Det er ulovlig å dele nakenbilder av noen under 18 år, også når man er ung selv.
- Den som *sprer* et bilde, gjør noe galt. Den som er *på* bildet, har ikke skylden.
- Ber noen deg om et bilde, eller truer med å dele et: ikke send mer, ikke betal, ta vare på meldingene, og fortell det til en voksen. *Slettmeg.no* hjelper med å få ting fjernet.

Porno er laget for voksne. Det er skuespill, og det viser sjelden hvordan det er når to bryr seg om hverandre. Det er ingen lærebok. Kommer du over noe som gjør deg uvel, kan du lukke det og snakke med noen. Du får ikke kjeft av Hanne.`,
    { regel: "**Alarmtelefonen for barn og unge: 116 111.** Gratis hele døgnet. Du trenger ikke å si hva du heter.\n\n**Helsesykepleier** på skolen har **taushetsplikt**, men må hente hjelp hvis noen er i fare.\n\n**Haster det?** Politi 112. Ambulanse 113.", navn: "Hvem kan hjelpe?" },
    { eks: "Fire situasjoner. Er stoppknappen trykket inn?", los: ["**Nadia sier «slutt» når noen kiler henne, men hun ler.** Ja. *Slutt* betyr slutt. Mange ler av kiling uten å like det.", "**Teodor sa ja til å være med på et bilde, men ombestemmer seg før det blir delt.** Ja. Bildet skal ikke deles.", "**En venn sier ingenting når noen vil gi en klem.** Usikkert. Da er svaret å spørre: «Vil du ha en klem?»", "**Noen spør hver dag om å bli kjærester, enda svaret var nei.** Ja. Mas er å holde på etter at knappen er trykket."] },
    { gjor: "**Du trenger:** målebånd, og en du har lyst til å gjøre dette med. Det er frivillig, og man kan si pass uten grunn.\n\nHvor er grensen din?\n\n1. Stå fire meter fra hverandre. Den ene går sakte mot den andre.\n2. Den som står stille, sier «stopp» når det begynner å kjennes for nært. Den andre stopper *med en gang*.\n3. Mål avstanden mellom tærne. Gjør det tre ganger, og bytt.\n4. Prøv med den som går, bakfra eller mens dere ser en annen vei. Hva skjer med grensen?\n5. Sammenlign tallene i klassen uten navn. Hvor stor er forskjellen?\n\n**Forklaring:** Det finnes ikke ett riktig tall. Grensen er ulik fra person til person og fra dag til dag. Derfor må vi spørre og høre etter, ikke gjette.", navn: "Undersøkelse: stoppavstand" },
    { snakk: "En i klassen er blitt lagt ut på et bilde i en gruppe uten å vite det. Bildet er ikke farlig, men dumt. Hva kan den som la det ut, gjøre? Hva kan *dere andre* gjøre? Hva ville du ønsket hvis det var deg?" }
  ], oppg: [
    { grad: 1, sp: "Hva betyr *samtykke*? Skriv nummeret til Alarmtelefonen for barn og unge.", linjer: 2, svar: "At begge vil, helt frivillig og tydelig. 116 111." },
    { grad: 2, sp: "Er dette et ekte ja?\n\na) «Ja, det har jeg lyst til!»\n\nb) «Ok da, hvis du slutter å mase.»\n\nc) Hen sier ingenting og ser ned.", svar: "a) Ja. b) Nei, hen er blitt presset. c) Nei, stillhet er ikke et ja." },
    { grad: 3, sp: "Hva er en god hemmelighet, og hva er en vond hemmelighet? Gi et eksempel på hver, og skriv hva du gjør med den vonde.", linjer: 4, svar: "En god hemmelighet er for eksempel en bursdagsgave, og den tar slutt. En vond hemmelighet gir klump i magen, eller noen har sagt at du får bråk hvis du forteller. Den skal du fortelle til en voksen du stoler på, eller til 116 111." },
    { grad: 4, sp: "En venn forteller at noen på nett ber om et nakenbilde og truer. Vennen er redd for å få kjeft. Skriv hva du ville sagt, og hva dere burde gjøre, i rekkefølge.", linjer: 6, svar: "For eksempel: Dette er ikke din skyld, og jeg er glad du sa det. Ikke send noe, og ikke betal. Ta vare på meldingene, og blokker etterpå. Vi forteller det til en voksen vi stoler på med en gang. De kan kontakte politiet, og vi kan ringe 116 111." },
    { grad: 5, sp: "Dawit sier at arbeidsplassen ble *bedre* da alle fikk en stoppknapp. Skriv en kort tekst om hvordan en klasse eller en vennegjeng kan lage sin egen «stoppknapp». Hva må alle være enige om, og hva gjør dere når noen ikke respekterer den?", linjer: 7, svar: "Et godt svar har et tydelig ord eller tegn, en regel om at alle stopper med en gang uten å mase eller le, at ingen må forklare seg, og en plan for hvem man går til når regelen blir brutt." }
  ] }
  ],
  sam: ["Et **organsystem** er flere organer som løser en oppgave sammen. Blodet binder systemene sammen.", "**Nerver** er raske. **Hormoner** er tregere og varer lenger.", "Når mellomgulvet går ned, blir rommet større, trykket lavere, og lufta går inn. I grotta gjør vannet den jobben.", "Beskytt lungene i riktig rekkefølge: fjern kilden først, maske sist.", "**Puberteten** starter i hjernen. Alle har sitt eget tempo.", "Et ekte ja er frivillig, tydelig og kan trekkes tilbake. Blir en grense brutt, er det aldri barnets skyld. **116 111** svarer hele døgnet."] }
]];
}
