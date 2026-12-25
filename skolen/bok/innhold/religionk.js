/* Religion og etikk VG3, kapittel 11: Hva er et menneske? Hode og tegnehjelpere står i religion.js.
   Artikkel 1 er ordrett fra fn.no. Tilblivelsen (Chang, Malik, Mehta, «av naturen» strøket): Columbia CCNMTL etter Morsink og Lindholm, un.org. */
{
const K = BOKER["religion"].K, { I, LYS, FA, st, re, ci, te, tl, pil } = K;
const hode = (x, y, r = 13, f = "#e9c6a4") => ci(x, y, r, f, 2);
const kropp = (x, y, f, k = 1) => st(`M${x - 17 * k} ${y + 40 * k}V${y + 18 * k}q${17 * k} ${-28 * k} ${34 * k} 0V${y + 40 * k}Z`, f, 2);
// Artikkel 1 med fem ord som blir undersøkt hver for seg
const artikkel = () => { const L = [[["Alle mennesker er "], ["født", "oransje"], [" "], ["frie", "bla"], [" og med samme"]], [["menneskeverd og menneskerettigheter."]], [["De er utstyrt med "], ["fornuft", "gul"], [" og "], ["samvittighet", "gronn"]], [["og bør handle mot hverandre"]], [["i "], ["brorskapets ånd", "lilla"], ["."]]];
  return F.svg(640, 262, re(6, 6, 628, 250, "#d8ccb2", 4, 0) + re(2, 2, 628, 250, "#fffdf8", 4, 2.2) + te(30, 40, "Artikkel 1", { s: 20, a: "start", v: 800, f: FA.brun }) + L.map((l, i) => `<text x="30" y="${80 + i * 38}" font-size="22" font-weight="500" fill="${I}" xml:space="preserve">` + l.map(([t, f]) => f ? `<tspan font-weight="800" fill="${{ oransje: "#a4560f", bla: FA.bla, gul: "#8a6100", gronn: FA.gronn, lilla: FA.lilla }[f]}" text-decoration="underline">${t}</tspan>` : `<tspan>${t}</tspan>`).join("") + "</text>").join(""), { alt: "Artikkel 1 i Verdenserklæringen. Alle mennesker er født frie og med samme menneskeverd og menneskerettigheter. De er utstyrt med fornuft og samvittighet og bør handle mot hverandre i brorskapets ånd. Ordene født, frie, fornuft, samvittighet og brorskapets ånd er understreket.", maks: 640 }); };
// Hvem hadde fornuft nok? En liten ring innenfor, mange utenfor
const ring = () => F.svg(640, 262, re(0, 0, 640, 262, "#f6efdf", 8, 0) + `<ellipse cx="320" cy="132" rx="118" ry="100" fill="${LYS.gul}" stroke="${I}" stroke-width="2.6"/>` + hode(290, 104) + kropp(290, 118, FA.bla) + hode(350, 104) + kropp(350, 118, FA.bla) + te(320, 190, "frie menn", { s: 19, v: 800 }) + te(320, 60, "Polis", { s: 19, v: 800 }) + [[96, 58, "kvinner", FA.rosa || "#b8577f"], [96, 172, "slaver", FA.brun], [544, 58, "innflyttere", FA.gronn], [544, 172, "barn", FA.oransje]].map(([x, y, t, f]) => hode(x, y - 14, 12) + kropp(x, y - 2, f, .9) + te(x, y + 56, t, { s: 18.5, v: 700 })).join(""), { alt: "En ring merket Polis med to frie menn inni. Utenfor ringen står kvinner, slaver, innflyttere og barn.", maks: 560 });
// Papirkniven og mennesket: hva kommer først?
const kniv = () => { const b = (x, y, t, f, w = 180) => re(x, y, w, 62, f, 8, 2.2) + tl(x + w / 2, y + ([].concat(t).length > 1 ? 26 : 38), t, { s: 18, v: 700, l: 1.2 }); const a = (x, y) => st(`M${x} ${y}h26M${x + 18} ${y - 7}l9 7l-9 7`, "none", 3);
  return F.svg(640, 236, te(2, 20, "Papirkniven: ideen først", { s: 18.5, a: "start", v: 800 }) + b(2, 32, ["Noen vil åpne", "brev"], LYS.graa) + a(188, 63) + b(220, 32, ["Kniven blir", "laget"], LYS.graa) + a(406, 63) + b(438, 32, ["Den er det den", "er laget til"], LYS.graa, 200) + te(2, 136, "Mennesket: til først", { s: 18.5, a: "start", v: 800 }) + b(2, 148, "Du blir født", LYS.oransje) + a(188, 179) + b(220, 148, "Du velger", LYS.oransje) + a(406, 179) + b(438, 148, ["Du blir den", "du har valgt"], LYS.oransje, 200), { alt: "To rekker. Papirkniven: Noen vil åpne brev, kniven blir laget, den er det den er laget til. Mennesket: Du blir født, du velger, du blir den du har valgt.", maks: 620 }); };
// Barnet ved brønnen (Mengzi)
const bronn = () => F.svg(640, 236, re(0, 0, 640, 236, "#eef1e2", 8, 0) + st("M0 196H640V236H0Z", LYS.gronn, 0) + st("M0 196H640", "none", 2) + st("M400 196V146H520V196Z", "#b9b4aa", 2.4) + `<ellipse cx="460" cy="146" rx="60" ry="15" fill="#4a4650" stroke="${I}" stroke-width="2.4"/>` + [[418, 172], [448, 180], [482, 172], [506, 184]].map(([x, y]) => st(`M${x} ${y}h16`, "none", 1.6)).join("") + hode(402, 88, 12) + st("M388 142V118q12 -20 26 0L430 140Z", FA.rod, 2) + st("M410 116L436 122", "none", 4) + hode(258, 78, 14) + st("M238 196L244 118q14 -26 34 -2L286 196Z", FA.bla, 2) + st("M272 112L352 104", "none", 5) + st("M250 116L212 142", "none", 5) + st("M296 60q14 -14 28 -4M306 44q16 -12 30 0", "none", 2.4) + tl(108, 74, ["Han tenker", "ikke på ros.", "Han strekker", "ut hånda."], { s: 18, v: 600, l: 1.25 }), { alt: "Et barn lener seg over kanten på en brønn. En voksen strekker ut armen mot barnet. Tekst: Han tenker ikke på ros. Han strekker ut hånda.", maks: 580 });
// To bilder av hva et menneske er: prikk eller knute
const nett = () => { const P = [[482, 70], [404, 104], [560, 104], [398, 186], [566, 186], [482, 226]], C = [482, 146]; const L = P.map(([x, y]) => st(`M${C[0]} ${C[1]}L${x} ${y}`, "none", 3, "#7a6a9c")).join("") + st("M482 70L404 104L398 186L482 226L566 186L560 104Z", "none", 2.4, "#a99cc4");
  return F.svg(640, 300, re(2, 2, 308, 296, LYS.bla, 8, 2) + re(330, 2, 308, 296, LYS.lilla, 8, 2) + te(156, 32, "«Jeg tenker»", { s: 20, v: 800 }) + te(484, 32, "Ubuntu", { s: 20, v: 800 }) + ci(156, 140, 44, "#fffdf8", 2.4) + hode(156, 128) + kropp(156, 142, FA.bla) + [[60, 78], [252, 78], [52, 196], [258, 196]].map(([x, y]) => ci(x, y, 13, "#fffdf8", 2)).join("") + L + P.map(([x, y]) => ci(x, y, 13, "#fffdf8", 2)).join("") + hode(C[0], C[1] - 8) + kropp(C[0], C[1] + 6, FA.lilla) + te(156, 250, "Først meg selv,", { s: 18 }) + te(156, 274, "så de andre", { s: 18 }) + te(484, 266, "Dra ut trådene, og", { s: 18 }) + te(484, 288, "jeg er borte", { s: 18 }), { alt: "To bilder. Til venstre står én person i en egen ring, med de andre som løse prikker rundt: Først meg selv, så de andre. Til høyre er personen knyttet til alle de andre med tråder: Dra ut trådene, og jeg er borte.", maks: 620 }); };
// Samme tak, ulike stolper
const tak = () => { const S = [["skapt i", "Guds bilde"], ["Guds", "forvalter"], ["buddha-", "natur"], ["fornuft og", "frihet"], ["sårbar", "som meg"]], f = ["gul", "gronn", "oransje", "bla", "rosa"];
  return F.svg(640, 268, st("M4 92L320 8L636 92Z", LYS.rod, 2.6) + te(320, 74, "Samme menneskeverd for alle", { s: 20, v: 800 }) + re(20, 92, 600, 14, "#d8ccb2", 0, 2.2) + S.map((t, i) => { const x = 30 + i * 118; return re(x, 106, 108, 132, LYS[f[i]] || LYS.lilla, 0, 2.2) + tl(x + 54, 166, t, { s: 17, v: 700, l: 1.25 }); }).join("") + re(8, 238, 624, 26, "#b9b4aa", 0, 2.2), { alt: "Et tempel der taket heter Samme menneskeverd for alle. Fem stolper bærer det: skapt i Guds bilde, Guds forvalter, buddhanatur, fornuft og frihet, sårbar som meg.", maks: 620 }); };

BOKER["religion"].mer = [...(BOKER["religion"].mer || []), () => [
/* ==================== 11 HVA ER ET MENNESKE? ==================== */
{
  navn: "Hva er et menneske?",
  f: K.blad(11, "10. november", 12, 10, ["Menneskerettsdagen"], K.bilder.menneske(), "Mørk desemberdag over fjorden i Holmvær med lys i vinduene."),
  laer: ["Gjøre rede for menneskesynet i antikken, opplysningstiden og moderne filosofi", "Forklare sentrale ideer om selvet i kinesisk, hinduistisk og buddhistisk filosofi", "Sammenligne menneskesyn med en felles målestokk", "Drøfte hva menneskeverdet bygger på når vi ikke er enige om grunnen"],
  inn: [
    `Tharsini legger et brettet ark på bordet. Det er slitt i kantene og skrevet på tamil.

    «Faren min har det i lommeboka,» sier hun. «Han hadde det da han kom hit i 1988. Det er artikkel 1.»

    Hun foreslår 10. desember. Den dagen i 1948 vedtok FN Verdenserklæringen om menneskerettigheter i Paris. 48 land stemte for, ingen imot, og åtte lot være å stemme. Linja er allerede skrevet, sier hun: *Alle mennesker er født frie og med samme menneskeverd.*

    «Den består ikke linjeprøve 3,» sier Geir forsiktig. «Vi skriver ikke mer enn vi vet.»

    Ingen har noe å si til det. Da gjør Ragnhild det hun gjorde i havna når et skip meldte feil last. «Vi åpner den og ser etter,» sier hun. «Ett ord om gangen.»`,
    { f: artikkel(), t: "Verdenserklæringen, artikkel 1 (fn.no). Fem ord er understreket. Hvert av dem får sitt eget delkapittel." },
    `De som skrev setningen, var heller ikke enige. Et tidlig utkast sa «alle menn». Hansa **Mehta** fra India var blant dem som sørget for at det ble «alle mennesker». «Av naturen» ble strøket, for hvem har gitt oss naturen? Om «fornuft og samvittighet» kranglet de til det siste.`
  ],
  del: [
  /* ---------- 11A ---------- */
  { navn: "Fornuft", ferd: ["re-antikk"], km: "KM1916", antall: [1, 1, 1, 1, 0], inn: [
    `Tanken om at fornuften er det som gjør oss til mennesker, kommer til Paris fra Aten. Et **menneskesyn** er et svar på hva et menneske er, og hva det bør bli. De greske filosofene var uenige om begge deler.

    ### Målestokken
    **Sofistene** tok betalt for å lære bort talekunst. En av dem, Protagoras, mente at mennesket er målestokken for alle ting. Det finnes ingen sannhet på siden av oss. **Sokrates** (død 399 f.Kr.) gikk rundt og spurte til folk oppdaget at de ikke visste det de trodde. Han mente at den som virkelig vet hva som er rett, også gjør det.

    ### Platon: et blikk ut av hula
    **Platon** mente at det vi sanser, er skygger av evige og fullkomne former. Dette er **idélæren**. I **hulelignelsen** sitter mennesker lenket med ansiktet mot en vegg og ser skygger. De gir skyggene navn og deler ut premier til den som gjetter best hva som kommer. Én slipper fri, og sola gjør vondt. Når han kommer tilbake og forteller, ler de av ham.

    Sjelen er for Platon udødelig og bare på besøk i kroppen. Den har tre deler: *fornuften* skal styre, *motet* skal hjelpe til, og *begjæret* skal adlyde. Slik burde staten også være, med de kloke på toppen.`,
    { f: F.bilde("filosofer", { navn: true, maks: 430 }), t: "Åtte som går igjen i boka. Bare én er kvinne, og bare én er ikke fra Europa eller Middelhavet. Det sier mest om hvem som har skrevet historien." },
    `### Aristoteles: et dyr som snakker sammen
    Eleven **Aristoteles** (384–322 f.Kr.) så på dyr, planter og bystater og skrev ned hva han fant. Sjelen er kroppens *form*, omtrent som synet er for øyet. Mennesket er et samfunnsvesen, *zoon politikon*, som hører hjemme i bystaten, **polis**. Vi har språk og kan snakke om hva som er rettferdig. Alt har et mål, *telos* (**teleologi**), og målet for oss er **eudaimonia**: et helt liv der man bruker evnene sine godt sammen med andre.

    ### Hvem var utenfor?
    Aristoteles skrev at noen er slaver av natur, fordi de mangler full fornuft. Kvinner har fornuft, mente han, men den bestemmer ikke. Det var praktisk for dem som eide slaver. Platon var annerledes på ett punkt: I hans tenkte stat kan også kvinner være voktere og styre.`,
    { f: ring(), t: "I Aten hadde frie menn borgerrett. Når fornuften er inngangsbilletten, blir spørsmålet hvem som sitter i billettluka." },
    `**Stoikerne** åpnet døra helt. Alle har del i den samme verdensfornuften. En av de største, Epiktet, hadde selv vært slave. En annen, Marcus Aurelius, var keiser. Lær deg å skille mellom det du rår over, og det du ikke rår over, sa de. **Epikureerne** søkte sinnsro, **ataraksia**, i vennskap og enkle måltider.

    ### Fra Aten til Córdoba
    Uten Bagdad og Córdoba ville mye av dette vært glemt i Vest-Europa. **Ibn Rushd** (1126–1198) var dommer, lege og filosof i det muslimske Spania. Han skrev så mange kommentarer til Aristoteles at kristne tenkere bare kalte ham «Kommentatoren». Koranen ber oss tenke, mente han, så filosofi er en plikt for den som kan. Og sannheten kan ikke stride mot sannheten. Hvis bevis og hellig tekst ser ut til å være uenige, må teksten tolkes. Han mente også at samfunnet kastet bort evnene til kvinnene. Den jødiske tenkeren *Maimonides* og den kristne *Thomas Aquinas* arbeidet med det samme problemet.`,
    { eks: "Er «fornuft» en god begrunnelse for menneskeverdet? Bruk Aristoteles og stoikerne.", los: ["*For:* Fornuften er noe vi har felles på tvers av språk og folk. Stoikerne brukte den til å se på slaven som en likemann.", "*Mot:* Den samme målestokken ble brukt av Aristoteles til å forsvare slaveri. En egenskap kan måles, og det som kan måles, kan noen få for lite av.", "*Prøvesteinen:* Hva med et nyfødt barn, eller en med langtkommet demens? Skal verdien vokse og krympe med evnene?", "*Mulig svar:* Fornuft kan være grunnen til at vi har *ansvar*, uten å være grunnen til at vi har *verdi*.", "*Konklusjon:* Ordet fornuft holder ikke alene. Delegaten fra Kina foreslo faktisk å stryke alt om fornuft og samvittighet."] },
    { feil: "Mange tror at Platon og Aristoteles mente omtrent det samme, siden den ene var elev av den andre.", rett: "Platon var **dualist** og søkte det sanne over den verden vi ser. Aristoteles så kropp og sjel som én helhet og undersøkte verden slik den er. Forskjellen går igjen i kristen, jødisk og muslimsk tenkning, og mellom folk som leser kart, og folk som går ut og ser." }
  ], oppg: [
    { grad: 2, sp: "Skriv hulelignelsen på nytt på fire setninger, lagt til en fast vennegjeng som får all informasjon fra den samme kanalen.", svar: "Forslag: Fem venner ser de samme klippene hver kveld og er enige om alt. En av dem reiser bort og snakker med folk klippene handlet om. Det er ubehagelig, for lite stemmer. Hjemme igjen forteller han om det, og de andre sier at han har forandret seg. Sjekk at du har med alle leddene: skygger, frigjøring, smerte, hjemkomst og avvisning." },
    { grad: 3, sp: "Hvordan kunne Ibn Rushd være from muslim og samtidig hevde at filosofi er en plikt?", svar: "Han mente at Koranen selv oppfordrer til å tenke over skaperverket, og at sannhet ikke kan motsi sannhet. Er det en tilsynelatende konflikt, må teksten forstås i overført betydning, og det må gjøres av dem som har lært å tolke. Han skilte altså mellom hva teksten *sier*, og hva den *betyr*." },
    { grad: 4, sp: "Ville Aristoteles ha kalt et fellesskap på nett en polis? Drøft.", svar: "For: Der snakkes det sammen, folk får rykte og øver opp egenskaper, og noen setter regler. Mot: I polis delte man et helt liv og hadde ansvar for hverandre. Du kan logge deg ut av nettet når noe koster. Dyder krever at man ses over tid. Et mellomstandpunkt er at noen nettsamfunn *kan* ha det, for eksempel der folk hjelper hverandre gjennom sykdom i årevis, mens en kommentartråd bare er et torg uten by." }
  ] },
  /* ---------- 11B ---------- */
  { navn: "Frie", ferd: ["re-opplysning"], km: "KM1916", antall: [1, 1, 1, 1, 1], inn: [
    `«Mennesket er født fritt, og overalt er det i lenker.» Slik åpner Jean-Jacques **Rousseau** boka om samfunnskontrakten i 1762. Artikkel 1 er skrevet med det samme blekket.

    ### Et fast punkt
    På 1600-tallet hadde kriger om tro lagt deler av Europa øde. René **Descartes** (1596–1650) ville finne noe som *ingen* kunne tvile på. Sansene lurer oss. Kanskje drømmer jeg. Men når jeg tviler, tenker jeg, og da må det være noen som gjør det. *Jeg tenker, altså er jeg til*, skrev han i 1637. Mennesket er først og fremst en tenkende bevissthet som er koblet til en kropp. **Rasjonalister** som han stolte mest på fornuften. **Empirister** som John **Locke** svarte at sinnet er en tom tavle (*tabula rasa*) til erfaringen skriver på den.

    ### Før staten
    Hva slags folk er vi når ingen passer på? Svaret avgjør hva slags stat du vil ha. Thomas **Hobbes** hadde opplevd borgerkrig i England og fryktet lite mer enn at ingen bestemte. Rousseau hadde opplevd de fine salongene i Paris og fryktet dem mer enn skogen. Montesquieu ville dele makten i tre, slik at ingen kunne få all: **maktfordeling**.`,
    { f: K.spalter([["Hobbes", [["Uten stat blir det", "alles krig mot alle."], ["Derfor: en sterk", "hersker."]], "rod"], ["Locke", [["Vi har rettigheter", "før staten finnes."], ["Derfor: en stat som", "kan kastes."]], "gul"], ["Rousseau", [["Vi er gode, men", "ødelegges."], ["Derfor: et folk som", "styrer seg selv."]], "gronn"]]), t: "Samfunnskontrakten er en tenkt avtale. Makten kommer fra folket og ikke fra Gud." },
    `### Kant: mot til å tenke
    I 1784 ga Immanuel **Kant** et kort svar på hva **opplysning** er: at mennesket kommer ut av en umyndighet det selv har skylden for. Vi er umyndige når vi lar andre tenke for oss, fordi det er behagelig. Ha mot til å bruke din egen forstand!

    Frihet er for Kant noe annet enn å gjøre det man har lyst til. Den som følger enhver lyst, er en slave av lysten. Fri er den som følger en lov hun selv har innsett er rett. Det er **autonomi**. Alt annet i naturen dyttes rundt av årsaker. Mennesket kan si *nei*. Derfor har det verdighet og ikke pris. Tanken om at slike verdier gjelder alle, heter **universalisme**.

    De fleste opplysningsfilosofene trodde på Gud. Mange var **deister**: Gud har laget verden og satt den i gang, men griper ikke inn.

    ### Hvem er «alle»?
    I 1789 erklærte franskmennene at menneskene er født og forblir frie. Det tok ikke lang tid før noen spurte om det var ment bokstavelig.`,
    { f: K.tidslinje([["1789", ["Frankrike: Alle er født frie. Men bare", "menn får snart stemme."], "bla"], ["1791", ["Olympe de Gouges skriver den på nytt:", "Kvinnen er født fri."], "rod"], ["1791", ["De slavegjorte på Saint-Domingue", "gjør opprør mot Frankrike."], "gronn"], ["1792", ["Mary Wollstonecraft krever utdanning", "for kvinner."], "rod"], ["1804", ["Haiti blir en fri stat, grunnlagt av", "folk som var solgt som ting."], "gronn"], ["1948", ["Artikkel 1: «alle mennesker».", "Åtte land lar være å stemme."], "bla"]], { b: 96 }), t: "Ordet «alle» ble fylt nedenfra, av dem som ikke var ment." },
    `De Gouges ble henrettet i 1793. Locke skrev om menneskets naturlige frihet og hadde selv hatt penger i slavehandel. Kant begrunnet menneskeverdet bedre enn noen annen, og skrev samtidig nedsettende om folk i andre verdensdeler.

    Hva gjør vi med slikt? Noen vil kaste ideene. Andre vil tie om det pinlige. En tredje vei er å bruke ideene mot dem som hadde dem. Det var det de gjorde på Haiti.

    ### Slo fornuften feil?
    Etter andre verdenskrig spurte de tyske filosofene *Horkheimer* og *Adorno* hvordan opplysningens Europa kunne bygge Auschwitz. Der var alt gjennomtenkt: togtabeller, regnskap, kjemi. De kalte det **instrumentell fornuft**, en fornuft som spør *hvordan* og aldri *hvorfor*. Habermas svarte senere at botemiddelet er mer fornuft, men av det slaget som snakker *med* folk og ikke *om* dem.`,
    { eks: "«Kant var rasist. Derfor kan vi ikke bruke etikken hans.» Drøft.", los: ["*Skill mellom person og prinsipp.* At den som sier noe, har feil på andre områder, gjør ikke påstanden usann. Ellers måtte vi kaste det meste.", "*Men sjekk om feilen sitter i prinsippet.* Hvis «menneske» hos Kant egentlig bare betydde europeiske menn, er det noe galt i selve teorien.", "*Prøv:* «Handle slik at du alltid behandler mennesket også som et mål.» Setningen gir ingen unntak. Da er det *Kant* som bryter den, og ikke etikken som slår feil.", "*Bruk:* Folk som kjempet mot slaveri, kunne bruke nettopp dette. Prinsippet var bedre enn mannen.", "*Forbehold:* Den som bruker Kant, bør si fra om det han skrev. Å tie er å la andre finne det og trekke den gale slutningen."] },
    { feil: "Mange tror at autonomi hos Kant betyr å gjøre som man vil.", rett: "*Auto* betyr selv, og *nomos* betyr lov. Den autonome *gir seg selv en lov* og følger den også når hun ikke har lyst. Han som ikke klarer å la være å sjekke mobilen, gjør som han vil, men er han fri?" }
  ], oppg: [
    { grad: 2, sp: "Hobbes, Locke eller Rousseau? a) «Overvåk alt. Folk er som de er.» b) «Fjern karakterene, så blir elevene nysgjerrige igjen.» c) «Regjeringen har brutt avtalen. Da kan vi bytte den ut.»", svar: "a) Hobbes. b) Rousseau. c) Locke. Du kan argumentere for andre svar på b): Locke ville kanskje sagt at gode erfaringer former elevene." },
    { grad: 4, sp: "De Gouges skrev at en kvinne som har rett til å gå opp på skafottet, også må ha rett til å gå opp på talerstolen. Forklar argumentet, og finn et lignende i dag.", svar: "Loven gjelder henne når hun skal straffes, men ikke når den skal lages. Hun har plikter uten rettigheter, og det er inkonsekvent. I dag kan man si det samme om 16- og 17-åringer som kan straffes og betaler skatt, men ikke stemmer, eller om innvandrere som jobber og betaler skatt uten å kunne stemme ved stortingsvalg. Drøft gjerne om sammenligningen holder. For ungdom er det midlertidig, og det var det ikke for henne." }
  ] },
  /* ---------- 11C ---------- */
  { navn: "Født", ferd: ["re-moderne"], km: "KM1916", antall: [1, 1, 1, 1, 0], inn: [
    `Født. Det ser ut som det tryggeste ordet i setningen. Så kom 1800-tallet.

    Charles **Darwin** viste i 1859 hvordan arter blir til gjennom naturlig utvalg. Mennesket var født av noen som var født av noen som ikke var mennesker. **Naturalismen** forklarer hele mennesket ut fra naturen. Mange troende ser evolusjonen som måten Gud skaper på, mens andre avviser den. Spørsmålet som blir igjen, er om samvittighet *bare* er noe som var nyttig for flokken. Den som sier «bare» for fort, driver **reduksjonisme**.

    ### Under overflaten
    De neste tenkerne har én ting felles: De tror ikke på det mennesket sier om seg selv.

    - Karl **Marx** spurte hvem som eier. Den som lager noe hun ikke rår over, blir **fremmedgjort**, en fremmed på sin egen arbeidsplass.
    - Friedrich **Nietzsche** spurte hvem som tjener på moralen, og ba oss skape verdier selv. Nazistene brukte ham. Han hadde vært død i mange år og hadde foraktet antisemitter.
    - Sigmund **Freud** spurte hva du ikke vil vite. *Jeget* forhandler mellom driftene i *detet* og kravene fra *overjeget*. Mye i teorien hans er forlatt, men tanken om **det ubevisste** er blitt en del av språket vårt.

    ### Sartre: først til, så noe
    Jean-Paul **Sartre** (1905–1980) brukte en papirkniv som eksempel. Den som lager en slik, vet på forhånd hva den skal være. For kniven kommer *essensen*, hva den er, før *eksistensen*, at den er til.

    For mennesket er det omvendt. Vi er *dømt* til å være frie, mente han. Å la være å velge er også et valg. Når vi later som vi ikke hadde noe valg («jeg er bare sånn»), lyver vi for oss selv.`,
    { f: kniv(), t: "«Eksistensen går forut for essensen.» Sartre var ateist. Finnes det ingen som har laget oss etter en idé, er det ingen idé å skylde på." },
    `### Beauvoir: noen blir født til mindre rom
    Simone de **Beauvoir** (1908–1986) var enig i at vi er frie, og så noe Sartre hoppet over. I *Det annet kjønn* (1949) skrev hun at man ikke er født som kvinne, men blir det. Mannen er blitt regnet som mennesket og kvinnen som *den andre*, avviket. Det meste av det som kalles kvinnelig natur, er en **sosial konstruksjon**. Den som er fri i et lite rom, er også fri, men døra er låst utenfra.

    Mange ser i dag på kjønn som et samspill mellom kropp og samfunn, og er uenige om hvor mye hver av dem betyr. Frantz *Fanon* gjorde noe av det samme med rase: Den koloniserte lærer å se seg selv med herrens øyne.

    ### Arendt: å bli født er å begynne
    Hannah **Arendt** (1906–1975) var tysk jøde og flyktet fra nazistene. I 1961 fulgte hun rettssaken mot Adolf Eichmann, som hadde organisert deportasjonene til leirene. Hun ventet et uhyre. Hun fant, mente hun, en mann som snakket i faste vendinger og aldri tenkte over hva han gjorde. Det kalte hun **det ondes banalitet**. Hun frikjente ham ikke. Hun sa at tankeløshet er skyld. Senere forskere har vist at Eichmann var mer overbevist nazist enn hun trodde. Tanken hennes er likevel blitt stående, for den handler også om alle oss andre.

    Arendt hadde også et lysere ord. Filosofer har skrevet mye om at vi skal dø, sa hun. De burde ha skrevet mer om at vi er *født*. Med hvert barn kommer det noen som kan begynne på noe ingen har sett før. Hun kalte det **natalitet**.

    ### Å bli snakket om
    Michel **Foucault** undersøkte hvordan skoler, sykehus og fengsler får oss til å passe på oss selv. Han kalte det **disiplinering**. Den norske filosofen Hans **Skjervheim** (1926–1999) spurte hva som skjer når du sier til noen: «Jeg er uenig», og får til svar: «Så interessant at du sier det.» Da er du blitt et *objekt* og ikke en *deltaker*. Det er en av de mest høflige måtene å ydmyke noen på.`,
    { eks: "«Jeg klarte ikke å la være. Jeg er sånn.» Hva ville Sartre, Freud og Beauvoir ha svart?", los: ["*Sartre:* Du gjemmer deg bak ordet «er». Du valgte det, og nå velger du å kalle det natur.", "*Freud:* Kanskje er det sant at du ikke vet hvorfor. Da er det en grunn til å finne det ut, ikke til å slutte å spørre.", "*Beauvoir:* Hvem har lært deg at du er sånn? Hvem fikk høre det motsatte?", "*Sammenligning:* Sartre legger ansvaret på deg. De to andre viser hva som virker på deg. De slipper deg ikke av kroken, for også de mener at man kan bli fri*ere* ved å forstå.", "*Vurdering:* Sartre er strengest og kanskje minst rettferdig: Det er lettere å velge for noen enn for andre. Men uten ham er det fristende å stanse ved forklaringen."] },
    { feil: "Mange tror at den som forklarer hvorfor noe skjedde, også unnskylder det.", rett: "Arendt forklarte Eichmann og mente at han var skyldig. Forklaringer svarer på *hvordan kunne det skje?*, og det er et annet skilt enn *hvem har skylden?* (kapittel 10)." }
  ], oppg: [
    { grad: 3, sp: "Finn et eksempel fra skolehverdagen på det Skjervheim beskriver. Skriv om replikken slik at den andre blir en deltaker.", svar: "For eksempel: «Du er alltid så kritisk på mandager.» Bedre: «Hva er det du synes er urimelig med oppgaven?» Eller: «Det er alderen.» Bedre: «Forklar meg hvorfor du mener det.» Poenget er å svare på *hva* som blir sagt og ikke bare forklare *hvorfor* det ble sagt." },
    { grad: 4, sp: "Arendt mente at vi trenger et ord for å være født, og ikke bare for å være dødelig. Hva betyr «født frie» når du leser det med henne?", svar: "Da er frihet noe annet enn at ingen bestemmer over deg. Det er evnen til å *begynne*: si noe uventet, tilgi, starte noe med andre. Den kommer med hver ny person, og derfor kan ingen regnes ut på forhånd. Det gir en egen grunn til menneskeverd: Hvert menneske er noe som ikke har vært her før. Innvending: En som er innestengt, får ikke begynt på noe. Arendt mente selv at friheten trenger et rom der man kan bli sett og hørt." }
  ] },
  /* ---------- 11D ---------- */
  { navn: "Samvittighet", ferd: ["re-ostlig"], km: "KM1916", antall: [1, 1, 1, 1, 1], inn: [
    `Delegaten fra Kina het Peng-chun **Chang**. Han var filosof og teatermann og hadde lest Konfutse siden han var barn. Det var han som foreslo å legge til «samvittighet» ved siden av «fornuft». Et menneske er mer enn et hode som tenker riktig, mente han. Det er også noen som merker andre.

    ### Konfutse: å bli menneske
    **Konfutse** (551–479 f.Kr., også kalt Konfucius) levde i en tid med krig mellom småstater. Han mente at vi *blir* mennesker gjennom forholdene våre: som barn, søsken, venn, borger. **Ren** er medmenneskelighet. Tegnet er satt sammen av tegnet for menneske og tegnet for to. **Li** er skikk, høflighet og riter, og det er slik man øver. Du hilser først fordi du må. Etter noen år mener du det.

    Da en elev ba om ett ord å leve etter, svarte han: gjensidighet. *Det du ikke vil at andre skal gjøre mot deg, skal du ikke gjøre mot dem.* Aristoteles ville ha kjent igjen mye her. Men polis er en samtale mellom likemenn, og hos Konfutse har hver sin plass. Kritikere, også kinesiske, har pekt på hvor kvinnene ble satt.

    ### Barnet ved brønnen
    Er vi gode? **Mengzi** (300-tallet f.Kr.) ba folk tenke seg et barn som er i ferd med å falle i en brønn. Alle som ser det, rykker til. De gjør det ikke for å få ros. Godheten er en spire vi er født med, og den kan vokse eller tråkkes ned. **Xunzi** var uenig: Mennesket er kroket fra naturen og må rettes ut, som tre over damp.`,
    { f: bronn(), t: "Mengzis tankeeksperiment. Legg merke til hva det beviser, og hva det ikke beviser: Rykket kommer. Det sier ingenting om hva du gjør etterpå." },
    `### Laozi: slipp taket
    Taoistene syntes at alt dette var slitsomt. Boka *Daodejing* er etter tradisjonen skrevet av **Laozi**, men ingen vet om han har levd. **Dao** er veien som alt følger når ingen maser på det. **Wu wei** er å handle uten å tvinge. Vannet er mykt og finner alltid fram. Tretti eiker møtes i et hjulnav, står det, men det er tomrommet i midten som gjør at vogna kan brukes. Filosofen **Zhuangzi** drømte at han var en sommerfugl og var etterpå usikker på hvem som hadde drømt hvem.

    ### Hvem er det som spør?
    I India stilte de et spørsmål som ligger enda dypere: Hvem er dette «jeg» som skal ha fornuft og samvittighet?`,
    { tab: [["", "Hva finner du innerst inne?", "Hva følger av det?"], ["Shankara (vedanta)", "atman, som er ett med brahman", "Skillet mellom deg og meg er til sist en feiltakelse."], ["Ramanuja (vedanta)", "en sjel som hører til Gud", "Du er elsket, og du er en annen enn den som elsker."], ["Buddhistisk filosofi", "ingen fast kjerne (anatta)", "«Min» smerte er ikke viktigere enn din."], ["Jainisme", "en sjel, som også finnes i dyr og planter", "ahimsa: ikke skad noe levende"]], t: "Tre av fire finner noe. De er uenige om hva. «Indisk filosofi» er en samtale og ikke ett svar." },
    `Buddhisten **Nagarjuna** gikk videre: *Alt* er tomt for egen, uavhengig eksistens (**shunyata**). En bølge finnes, men ikke uten hav og vind. Det betyr ikke at ingenting betyr noe. Det betyr at ingenting står alene.

    Kan en som ikke tror på et fast selv, skrive under på menneske*rettigheter*? Mange buddhister gjør det gjerne. Noen sier samtidig at språket er fremmed: De ville heller ha begynt med lidelsen og plikten til å lindre den, og ikke med hva *jeg* har krav på. Også konfusianere har spurt hvor pliktene ble av. De står der faktisk, i artikkel 29: Enhver har plikter overfor samfunnet.`,
    { eks: "Sammenlign Descartes og buddhistisk filosofi i synet på «jeg».", los: ["*Felles spørsmål:* Hva finner jeg når jeg ser innover og skreller bort alt som kan tviles på?", "*Descartes:* Én ting blir igjen, den som tviler. Jeget er sikrere enn verden.", "*Buddhisten:* Se en gang til. Du finner en tanke, så en følelse, så en lyd. Du finner aldri *eieren*. «Jeg» er et navn på strømmen, slik «vogn» er et navn på deler (kapittel 3).", "*Likhet:* Begge stoler på egen undersøkelse mer enn på autoriteter. Skotten David Hume kom på 1700-tallet fram til noe som ligner det buddhistiske.", "*Forskjell i følger:* For Descartes er jeget et fundament å bygge på. For buddhisten er troen på et fast jeg roten til mye lidelse.", "*Variasjon:* Også buddhistiske skoler er uenige, og mange buddhister til daglig snakker om seg selv som alle andre."] },
    { feil: "Mange tror at Østen tenker på fellesskapet og Vesten på den enkelte.", rett: "Zhuangzi ville være i fred for alt fellesskap. Aristoteles mente at den som klarer seg uten andre, er et dyr eller en gud. India har hatt materialister som ikke trodde på noe liv etter dette. Sammenlign *tenkere* og ikke himmelretninger." }
  ], oppg: [
    { grad: 2, sp: "Hvem ville sagt det, Konfutse, Laozi eller Mengzi? a) «Slutt å dra i kornet for å få det til å vokse.» b) «Se, hun rakte ut hånda før hun tenkte.» c) «Takk for maten hver dag, også når du er sur.»", svar: "a) Passer best med Laozi (wu wei). Morsomt nok står historien om bonden som dro i kornet, hos Mengzi, så begge kan forsvares. b) Mengzi. c) Konfutse (li)." },
    { grad: 4, sp: "Xunzi ville ha stolt på regler, Mengzi på omsorg. Hvordan ville hver av dem ha skrevet ordensreglene på skolen din?", svar: "Xunzi: klare regler, tydelige følger, lærere som forbilder og mye øving, for ingen er ferdig fra naturen. Mengzi: få regler og trygge rammer, for den som blir møtt med skam, får spiren tråkket ned. Begge vil *oppdra*, og ingen av dem vil la det skure. Forskjellen er om skolen skal rette ut eller dyrke fram. Et godt svar sier også hva man risikerer: mistillit hos den ene, naivitet hos den andre." }
  ] },
  /* ---------- 11E ---------- */
  { navn: "Brorskapets ånd", ferd: ["re-menneskesyn"], km: "KM1916 KM1915", antall: [1, 1, 1, 1, 0], inn: [
    `Yusuf kommer med kaffe. «Vi har plukket fra hverandre fire ord,» sier han. «Er det noe igjen?»

    Det er det siste ordet, og det er det rareste. Fornuft, frihet og samvittighet er noe jeg *har*. Brorskap er noe vi er *mellom* oss.

    ### Et menneske gjennom andre
    På zulu finnes det et ordtak som ofte gjengis slik: Et menneske er et menneske gjennom andre mennesker. Tanken kalles **ubuntu**. Den kenyanske teologen John *Mbiti* skrev i 1969 noe som er blitt berømt som et svar til Descartes: Jeg er fordi vi er. Erkebiskop Desmond *Tutu* brukte ubuntu da Sør-Afrika skulle finne en vei etter apartheid. Når du ydmyker en annen, sa han, blir du selv mindre.

    Dette er et **relasjonelt** menneskesyn. Vi har møtt det hos Konfutse, Løgstrup og Buber. I samisk tradisjon presenterer mange seg med navn på foreldre og besteforeldre, og slekt og landskap er en del av svaret på hvem man er. «Jeg er Lisa til Anna til Inga,» sier Lisa, og ingen spør hva hun jobber med.`,
    { f: nett(), t: "To bilder av det samme mennesket. Et relasjonelt menneskesyn sier at trådene er en del av deg og ikke noe du har i tillegg." },
    `**Individualisme** setter den enkelte først, og **kollektivisme** fellesskapet. Begge har en skyggeside. Den første kan gjøre folk ensomme. Den andre kan knuse den som er annerledes. Ubuntu har fått den samme kritikken: Hva med den som må bryte med fellesskapet for å overleve? Pass deg også for å si «i Afrika mener de». Afrika har over femti land og svært mange tradisjoner.

    ### Hva religionene ser
    Hver linje under er en forenkling, og i hver tradisjon er det uenighet.`,
    { tab: [["", "Hva er mennesket?", "Hva er galt med oss?"], ["Jødedom", "skapt i Guds bilde, med to tilbøyeligheter", "Vi velger ofte feil, men kan vende om."], ["Kristendom", "skapt i Guds bilde, elsket av Gud", "synden, og mange lærer om arvesynd"], ["Islam", "Guds stedfortreder, født med en ren natur (fitra)", "Vi glemmer. Ingen arvesynd."], ["Hinduisme", "en sjel på vei gjennom mange liv", "uvitenhet om hvem vi er"], ["Buddhisme", "en strøm uten fast kjerne, som kan våkne", "begjær, hat og uvitenhet"], ["Humanisme", "en del av naturen, med fornuft og empati", "Vi er feilbarlige og må lære av feil."]], t: "To spørsmål til seks tradisjoner. Den som vil sammenligne, må stille de samme spørsmålene til alle." },
    `### Du møter dem hver dag
    Et menneskesyn ligger gjemt i ting som ikke ser ut som filosofi. En butikk uten kasse stoler på deg. En app som måler hvert tastetrykk, gjør det ikke. En straff kan bygge på at den skyldige fortjener det, på at andre skal skremmes, eller på at han kan forandre seg. *Restorativ rett* lar dem det gjelder, møtes for å reparere skaden. «En tyv er alltid en tyv» er **essensialisme**, troen på en fast kjerne. Sartre ville ha protestert, og det ville også Tutu.`,
    { eks: "Sammenlign menneskesynet hos Sartre og Konfutse.", los: ["*Målestokk først:* Hva gjør deg til den du er? Hva er frihet?", "*Sartre:* Jeg gjør meg selv til noe gjennom valg. Rollene er noe jeg kan gjemme meg bak. Frihet er å velge uten å skylde på noen.", "*Konfutse:* Jeg blir til i rollene, som sønn, venn og nabo. Frihet er å ha øvd så lenge at det rette kommer av seg selv.", "*Likhet:* Begge mener at vi *blir* noe, og at det krever arbeid. Ingen av dem godtar «jeg er bare sånn».", "*Forskjell:* For den ene er forventningene fra andre en trussel, for den andre er de skolen.", "*Variasjon:* Sartre skrev selv at den som velger, velger for alle. Konfutse mente at en sønn også må si fra når faren tar feil. Avstanden er mindre enn overskriftene.", "*Vurdering:* Etter en uke der alle andre bestemte, trenger jeg Sartre. Etter en uke alene trenger jeg Konfutse. (Slik kan du reflektere uten å late som du er nøytral.)"] },
    `### Så lenge ingen spør hvorfor
    Ida har spart på en historie. Den franske filosofen Jacques **Maritain** var med da tenkere fra mange land ble spurt om menneskerettighetene mens erklæringen ble skrevet. Folk undret seg over at så ulike mennesker kunne bli enige om en liste over rettigheter. Ja, svarte de ifølge Maritain, vi er enige, så lenge ingen spør oss hvorfor.

    Geir ler høyt. Det gjør han sjelden.`,
    { f: tak(), t: "Det samme taket kan ha mange stolper. Noen i utvalget tror at bare én av dem bærer. De er ikke enige om hvilken." },
    `«Men da vet vi det jo fortsatt ikke,» sier Tharsini.

    «Nei,» sier Geir. «Jeg har tenkt på det i to uker. Se på overskriften. Den heter ikke *oppdagelsen* av menneskerettighetene. Den heter *erklæringen*. De fant det ikke ut. De lovet det.»

    Da kan de skrive en linje som består alle fire prøvene:`,
    { f: K.utkast([{ l: "Tharsini", m: 12, d: 10, navn: "Menneskerettsdagen", t: ["Alle mennesker er født frie og med", "samme menneskeverd."], ut: true }, { l: "Baksida, øverst", m: 12, d: 10, navn: "Menneskerettsdagen", t: ["I 1948 lovet 48 land at alle mennesker er", "født frie og med samme menneskeverd."] }]), t: "Forsida har bare én plass igjen, og den er til august. Tharsini tar det pent. «Den er grunnen til at vi har en forside,» sier hun." },
    `Idet de går, summer det i lomma til Lisa. Det er kirkevergen. *Du får slå av strømmen i tårnet mandag den 16. fra klokka ti til halv elleve. Rør ingenting annet enn boksen.*`,
    { tenk: "Er det en styrke eller en svakhet at erklæringen ikke gir noen begrunnelse?", svar: "Styrke: Muslimer, humanister, buddhister og kristne kan slutte seg til hver fra sitt ståsted, og ingen må godta andres tro. Svakhet: Når noen spør «hvorfor skal jeg respektere det?», har erklæringen ikke noe svar. Da må hver av oss ha et. Noen vil si at det er slik det bør være: Et løfte får kraften sin av dem som holder det." }
  ], oppg: [
    { grad: 2, sp: "**Test deg selv.** Hvilket menneskesyn ligger under? a) Et treningssenter: «Du er din egen prosjektleder.» b) Et fengsel lar innsatte ta fagbrev. c) En klasse får felles belønning når alle har levert.", svar: "a) Individualisme, og et syn på mennesket som noe som kan bygges. b) Tro på at mennesker kan endre seg, altså det motsatte av essensialisme. c) Kollektivt eller relasjonelt, men også at vi styres av belønning." },
    { grad: 3, sp: "**Test deg selv.** Skriv ett argument for og ett mot hvert av de fem ordene: fornuft, frie, født, samvittighet, brorskap. Stikkord er nok.", svar: "Fornuft: felles for alle (stoikerne) / kan måles og brukes til å stenge ute (Aristoteles). Frie: vi kan si nei (Kant) / rammene er ulike (Beauvoir). Født: hver er en ny begynnelse (Arendt) / natur gir ingen verdi (naturalisme). Samvittighet: rykket ved brønnen (Mengzi) / kan være lært eller mangle (Freud, Xunzi). Brorskap: vi blir til gjennom andre (ubuntu) / brødre kan også holde andre ute, og ordet glemte søstrene." },
    { grad: 4, sp: "**Test deg selv.** Et firma vil bruke KI til å velge ut jobbsøkere. Hva ville Skjervheim, Beauvoir og Kant spurt om?", svar: "Skjervheim: Blir søkeren en deltaker som får forklare seg, eller et objekt med en poengsum? Beauvoir: Hvem er blitt regnet som «den vanlige» i dataene, og hvem er avviket? Kant: Behandles hun som et mål i seg selv? Får hun en grunn hun kan vurdere, eller blir hun sortert som en vare? Du kan føye til Marx: Hvem eier systemet?" },
    { grad: 5, sp: "**Test deg selv.** «Et løfte kan brytes. Derfor er menneskeverd for svakt når det bare er et løfte.» Drøft.", svar: "For: Hvis verdien bare er noe vi har lovet, kan et flertall ta den tilbake, slik det skjedde i 1930-årene. Den troende kan si at verdigheten må være gitt av noen som ikke kan stemmes ned. Kant sier at den følger av fornuften selv. Mot: Også den som mener at verdien er gitt av Gud eller fornuften, trenger folk som *holder* den i praksis. De som brøt den, visste ofte hva de brøt. At et løfte kan brytes, gjør det mulig å si at noen *har* brutt det. Mellomposisjon: Vi kan tro på en dypere grunn hver for oss og likevel si høyt at det er løftet vi har felles. Gode svar tar med at taushet om grunnen har en pris." }
  ] }
  ],
  sam: ["Et menneskesyn svarer på hva et menneske er, og hva det bør bli.", "Fornuft: Platon skilte sjel og kropp, Aristoteles så mennesket som samfunnsvesen, stoikerne ga alle del i fornuften.", "Frihet: Kant kalte det autonomi å følge en lov man selv innser er rett. «Alle» måtte kreves av dem som var holdt utenfor.", "Født: Sartre sa at vi blir det vi velger. Beauvoir viste at rommet er ulikt stort. Arendt kalte fødselen en begynnelse.", "Samvittighet: Konfutse, Mengzi, Laozi, vedanta og buddhistisk filosofi gir ulike svar på hvem «jeg» er.", "Brorskap: Relasjonelle menneskesyn, som ubuntu, sier at vi blir til gjennom andre.", "Mange grunner kan bære det samme menneskeverdet."],
  samf: K.kort([["Fornuft", ["Platon, Aristoteles,", "stoikerne, Ibn Rushd"], "gul"], ["Frie", ["Descartes, Rousseau, Kant,", "de Gouges, Haiti"], "bla"], ["Født", ["Marx, Freud, Sartre,", "Beauvoir, Arendt"], "oransje"], ["Samvittighet", ["Konfutse, Mengzi, Laozi,", "Shankara, Nagarjuna"], "gronn"], ["Brorskap", ["ubuntu, slekt og landskap,", "religionenes menneskesyn"], "lilla"], ["Sammenlign slik", ["Målestokk først. Så likt,", "ulikt og uenighet innad."], "graa"]], { n: 2 })
}
]];
}
