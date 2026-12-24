/* KRLE 10, kapittel 9: menneskerettigheter, bærekraft og fattigdom (KM14621, KM14625, KM14615). Skoletaket og tilbudene er diktet opp.
   Kilder: Sheffield Hallam University (2023) om polysilisium, FNs høykommissær for menneskerettigheter (31. august 2022), EU-forordning 2024/3015,
   FN (avstemningen 10. desember 1948), Grunnloven § 112, SSB (vedvarende lavinntekt 2022–2024). */
{
BOKER["krle-10"].mer = [...(BOKER["krle-10"].mer || []), () => { const v = BOKER["krle-10"].v(), { FA, S, INK, SVAK, P, L, C, E, R, G, TX, TL, fig, pil, lys, mork, sak, stemmer, kort, TEGN } = v;
// Veien fra kvarts til tak
const vei = () => { const l = [["Kvarts", "#cfd6da"], ["Silisium", "#8d9299"], ["Poly-|silisium", "#5b626b"], ["Skive", "#3c4c63"], ["Celle", FA.natt], ["Panel", FA.fjord]]; return fig(640, 176, l.map(([t, f], i) => { const x = 56 + i * 105.6, li = t.split("|"); return (i < 5 ? pil(x + 40, 62, x + 66, 62, FA.graa, 3.6) : "") + R(x - 38, 28, 76, 68, i === 2 ? "#5b626b" : f, 8, 2.4, S) + (i === 2 ? TX(x, 76, "?", { s: 40, v: 800, f: "#fff" }) : i === 0 ? P(`M${x - 18} 80L${x - 8} 44L${x + 6} 40L${x + 20} 80Z`, "#fff", 2.2, S) : i === 1 ? P(`M${x - 22} 78L${x - 12} 50H${x + 14}L${x + 22} 78Z`, "#c9ced3", 2.2, S) : i === 3 ? C(x, 62, 22, "#8da1bd", 2.2, "#fff") : L(`M${x - 24} 46H${x + 24}M${x - 24} 62H${x + 24}M${x - 24} 78H${x + 24}M${x - 12} 38V86M${x + 12} 38V86`, "#cfe0ea", 2.2)) + TL(x, 118, li, { s: 17.5, v: 700, lh: 21 }); }).join("") + TX(320, 166, "Ved spørsmålstegnet blandes råstoff fra mange fabrikker.", { s: 17.5, v: 500, f: SVAK }), { maks: 620, alt: "Seks ledd: kvarts, silisium, polysilisium, skive, celle, panel. Ved polysilisium står det et spørsmålstegn, for der blandes råstoff fra mange fabrikker." }); };
// Avstemningen i FN
const fn48 = () => { const rute = (i, f) => { const x = 14 + (i % 24) * 25.6, y = 12 + Math.floor(i / 24) * 30; return R(x, y, 19, 22, f, 3, 1.8, S); }; return fig(640, 134, Array.from({ length: 58 }, (_, i) => rute(i, i < 48 ? FA.fjord : i < 56 ? FA.gul : "#fffefa")).join("") + [["48 for", FA.fjord, 60], ["0 mot", null, 216], ["8 lot være å stemme", FA.gul, 330], ["2 var ikke der", "#fffefa", 524]].map(([t, f, x]) => (f ? R(x - 32, 107, 15, 17, f, 3, 1.8, S) : "") + TX(x - 10, 122, t, { a: "start", s: 17.5, v: 600 })).join(""), { maks: 620, alt: "58 ruter, én for hvert land som var med i FN. 48 stemte for, ingen mot, 8 lot være å stemme, og 2 var ikke til stede." }); };
// Elven: hjelpe nede, eller gå opp og se
const elv = () => { const m = (x, y, f, a = "") => G(x, y, 1, C(0, -46, 9, FA.hud, 2.2, S) + P("M-9 0V-28Q-9 -36 0 -36T9 -28V0Z", f, 2.2, S) + a); return fig(640, 236, R(4, 4, 632, 228, "#dfe6cf", 10) + P("M4 96Q120 70 210 104T420 128T636 176V226Q520 214 410 178T200 154T4 146Z", "#6fa3b8", 2.6, "#456f81") + L("M40 112q14 -6 28 0M150 116q14 -6 28 0M300 146q14 -6 28 0M470 178q14 -6 28 0", "#cfe6ee", 3) + G(286, 134, 1, C(0, 0, 9, FA.hud, 2.2, S) + L("M-8 10L-16 -4M8 10L16 -4", FA.hud, 4.5)) + G(430, 160, 1, C(0, 0, 9, "#8a5f42", 2.2, S) + L("M-8 10L-16 -4M8 10L16 -4", "#8a5f42", 4.5)) + m(560, 170, FA.rod, L("M-8 -26L-34 -10", FA.hud, 5)) + m(604, 178, FA.natt) + m(70, 84, FA.gul, L("M8 -28L24 -36", FA.hud, 5)) + P("M128 78V46H198V82Z", "#b98a5c", 2.4, S) + L("M128 46L163 24L198 46", S, 3) + TX(20, 214, "Hvem er det som dytter?", { a: "start", s: 18, v: 700, f: S }) + TX(616, 100, "Få dem opp!", { a: "end", s: 18, v: 700, f: S }), { maks: 580, alt: "En elv. Nederst til høyre drar to mennesker andre opp av vannet. Øverst til venstre går en person oppover langs elven mot et hus. Der står det: Hvem er det som dytter?" }); };
return [
/* ============================== 9 ============================== */
{ navn: "Taket på skolen", f: sak(9, "Hvilke solcellepaneler skal skolen kjøpe?", ["De billige, nå", "De sporbare, til neste år", "Vente og bruke pengene på noe annet"], TEGN.tak()),
  laer: ["å drøfte en sak der klima, menneskerettigheter og fattigdom trekker i hver sin retning", "å forklare hvordan menneskerettighetene ble til, og hvorfor de var vanskelige å begrunne sammen", "å veie rettigheter mot hverandre når de kolliderer", "å skille mellom å hjelpe den som er rammet, og å endre det som rammer"],
  inn: [
    { les: "Brev, torsdag 22. april", av: "Fra Birger Solli, sekretær. Til vara, plass 13", tekst: `Hei.

    Taket på Elvesund skole skal byttes, og elevrådet vil ha solcellepaneler på det nye. Alle er for. Det er første gang jeg skriver den setningen i år.

    Så kom tilbudene.

    **Tilbud A** koster 1,9 millioner. Panelene kan stå på taket i august. Selgeren vet ikke hvor råstoffet kommer fra, og sier det ærlig.

    **Tilbud B** koster 2,6 millioner. Hvert ledd er dokumentert. De kan levere neste sommer.

    Forskjellen er 700 000 kroner. Det er tilfeldigvis nøyaktig det kommunen bruker på aktivitetskortene, som betaler for trening, korps og kino for barn i familier som har lite. Budsjettet er brukt opp. Noen må finne pengene.

    Møtet er torsdag 29. april. Du trenger ikke møte. Ta med genser hvis du gjør det, for varmen i kulturhuset er også på budsjettet.` },
    `Panelene kan lage omtrent like mye strøm som sju eneboliger bruker. Det er bra for klimaet. Men en del av verdens råstoff til solceller kommer fra et sted der det finnes sterke grunner til å tro at mennesker blir tvunget til å arbeide.`,
    { f: vei(), t: "Veien fra stein til panel" },
    { gjor: "Skriv **Sak 9, før**. Ranger tre ting fra viktigst til minst viktig: klimaet, arbeiderne og barna i Elvesund. Var det lett?", navn: "Din stemme, før" }
  ],
  del: [
  { navn: "Hvor sikre må vi være?", km: "KM14621 KM14625", inn: [
    `Máret Olsen er byggingeniør og hadde lest alt. «Jeg får tak i alle papirer på skruene», sa hun. «Men ikke på det viktigste.»

    **Polysilisium** er renset silisium, stoffet de fleste solceller er laget av. Forskere ved Sheffield Hallam-universitetet i England regnet ut at omtrent 35 prosent av verdens polysilisium i 2022 kom fra regionen **Xinjiang** vest i Kina. Der bor blant andre **uigurene**, et folk der de fleste er muslimer.

    I august 2022 kom FNs høykommissær for menneskerettigheter med en rapport om Xinjiang. Den sier at det er skjedd alvorlige brudd på menneskerettighetene, blant annet at svært mange er blitt sperret inne uten vanlig rettssak, og at det er tegn til tvang i arbeidsordningene. Rapporten sier at det kan være forbrytelser mot menneskeheten. Kinas myndigheter avviser det. De sier at det dreier seg om yrkesopplæring og kamp mot terror. Uavhengige journalister og forskere får ikke undersøke fritt.

    ### Å handle uten å være sikker
    Her er det nyttig å skille mellom fire ting:

    - **Det vi vet:** En stor del av råstoffet kommer fra Xinjiang. Selgeren kan ikke si hvor deres kommer fra.
    - **Det det er god grunn til å tro:** Noen av dem som arbeider der, har ikke valgt det selv.
    - **Det vi ikke vet:** Om akkurat *disse* panelene er laget med tvang.
    - **Det vi kan gjøre med det:** Spørre, kreve papirer eller kjøpe et annet sted.

    Terje Krogh mente at det tredje punktet avgjorde saken. «Du kan ikke dømme noen for det du *tror*.» Kari Falch svarte at det ikke var en rettssak. «Vi skal ikke straffe noen. Vi skal bare la være å kjøpe.»`,
    { tenk: "I en rettssak skal tvilen komme den tiltalte til gode. Hvem bør tvilen komme til gode når du kjøper noe?", svar: "Mange vil si at den bør komme den svakeste til gode, altså arbeideren. Ingen blir satt i fengsel hvis skolen kjøper et annet sted, men noen kan bli holdt i tvang hvis den ikke gjør det. Man kan innvende at også ærlige fabrikker og arbeidere i samme område mister inntekt når alle trekker seg ut. Hvor mye bevis man trenger, avhenger av hva som skjer hvis man tar feil." },
    `### Hvem har ansvaret?
    Det er lett å tenke på ansvar som *skyld*: Hvem gjorde det? Da peker pilen bakover, og de fleste av oss er uskyldige. Den amerikanske filosofen **Iris Marion Young** foreslo en annen måte å tenke på. Er du en del av et system som skader noen, har du et ansvar *forover*, selv om du ikke er skyldig. Spørsmålet er da: *Hva kan jeg gjøre herfra?*

    Hun mente at ansvaret er større jo mer **makt** du har, jo mer du **tjener** på det, og jo mer du kan få til **sammen med andre**. En elev som kjøper en mobil, har lite makt. En kommune som kjøper et tak, har mer. Alle kommunene i Norge til sammen kan få en selger til å skaffe papirer på en måned.

    Fra desember 2027 blir det forbudt å selge varer laget med tvangsarbeid i EU. En slik lov kom ikke av seg selv. Noen begynte å spørre.`,
    { regel: "Når du er usikker på følgene av et valg, spør: **Hva er det verste som kan skje hvis jeg tar feil den ene veien? Og den andre? Hvem betaler for feilen?** Er det alltid de samme som betaler, er det et tegn.", navn: "Å velge i tvil" },
    { eks: "Vurder tilbud A med tre av tenkemåtene.", los: ["**Plikt:** Kant sier at ingen skal brukes *bare* som et middel. En som er tvunget til å arbeide, er det klareste eksempelet som finnes. Er risikoen stor, bør vi la være.", "**Følger:** Panelene gir ren strøm et år tidligere, og 700 000 kroner til barn her. Mot det står et bidrag til å holde tvangen i gang. Bidraget er lite, men summen av alle slike kjøp er stor.", "**Nærhet:** Barna med aktivitetskort har vi møtt. Arbeideren i Xinjiang har vi ikke. Det gjør det lettere å glemme ham, men det gjør ham ikke mindre virkelig.", "**Svar:** «To av tre peker mot nei. Den tredje viser hvorfor det likevel kommer til å føles galt.»"] }
  ], oppg: [
    { grad: 1, sp: "Hva er *polysilisium*, og hvorfor er det et problem i denne saken?", svar: "Renset silisium som de fleste solceller er laget av. En stor del kommer fra Xinjiang, der det er sterke grunner til å tro at det forekommer tvangsarbeid, og selgeren kan ikke si hvor deres råstoff kommer fra." },
    { grad: 2, sp: "Vet vi det, er det god grunn til å tro det, eller vet vi det ikke? a) Akkurat disse panelene er laget med tvang. b) FNs høykommissær har beskrevet alvorlige brudd. c) Noen i Xinjiang arbeider mot sin vilje.", svar: "a) Vet ikke. b) Vet. c) God grunn til å tro." },
    { grad: 3, sp: "Forklar forskjellen på ansvar *bakover* og ansvar *forover* med et eksempel fra din egen hverdag.", svar: "For eksempel: Noen har kastet søppel i skolegården. Ansvar bakover er å finne ut hvem som gjorde det. Ansvar forover er å spørre hva vi som er her, kan gjøre for at det blir rent og holder seg slik. Jeg kan ha det siste uten å ha det første." },
    { grad: 4, sp: "«Hvis skolen lar være å kjøpe, kjøper bare noen andre.» Er det et godt argument? Vurder det.", svar: "Det er riktig at ett kjøp betyr lite for fabrikken. Men argumentet kan brukes om nesten alt galt, og hvis alle bruker det, endrer ingenting seg. Kant ville ha sagt at vi ikke kan ville at alle tenkte slik. Med Youngs tanke kan man svare at poenget er å gjøre det sammen: Når mange kommuner stiller samme krav, finnes det til slutt ingen «andre» som kjøper." },
    { grad: 5, sp: "Skriv en e-post fra elevrådet til selgeren av tilbud A, på høyst 100 ord. Den skal være høflig, stille to presise spørsmål og gi selgeren en grunn til å svare.", svar: "For eksempel: «Hei. Takk for et godt tilbud, og for at dere sa ærlig at dere ikke kjenner hele leveransekjeden. Vi vil gjerne ha paneler på taket vårt. Før kommunen bestemmer seg, lurer vi på to ting: Hvilken fabrikk har laget polysilisiumet i panelene? Og finnes det en uavhengig kontroll dere kan sende oss? Vi er 212 elever. Seks andre skoler i fylket skal bytte tak de neste årene, og vi har lovet å dele svaret med dem. Hilsen elevrådet ved Elvesund skole.» Den siste setningen er grunnen til å svare." }
  ] },

  { navn: "Enige, så lenge ingen spør hvorfor", ferd: ["kr10-menneskerett"], antall: [1, 1, 1, 2, 1], km: "KM14621 KM14615 KM14625", inn: [
    `Å kalle tvangsarbeid et brudd på en *rettighet* er sterkere enn å si at vi ikke liker det. Men hvor kommer rettighetene fra? Hvem bestemte at arbeideren i Xinjiang har dem?

    ### Et rom med for mange filosofer
    Etter andre verdenskrig og holocaust skulle FN skrive ned hva intet menneske noen gang må bli fratatt. **Eleanor Roosevelt** ledet arbeidet. Rundt bordet satt blant andre **P.C. Chang** fra Kina, som trakk fram tanker fra Konfucius, **Charles Malik** fra Libanon, en gresk-ortodoks filosof, og **René Cassin** fra Frankrike, som var jøde og hadde mistet mange i familien i folkemordet. Inderen **Hansa Mehta** fikk endret den første setningen. I utkastet sto det *all men*. Hun ville ha *all human beings*, så ingen skulle kunne late som om kvinner ikke var med.

    Malik ville at det skulle stå at mennesket er skapt av Gud. Chang svarte at da ville ikke alle kunne kjenne seg igjen. Enden ble at erklæringen ikke sier *hvorfor* alle har menneskeverd. Den bare slår det fast. Den franske katolske filosofen **Jacques Maritain** fortalte om et lignende arbeid i UNESCO. Noen undret seg over at folk med så ulike livssyn var enige om en liste. Ja, var svaret, vi er enige om rettighetene, *men på betingelse av at ingen spør oss hvorfor.*`,
    { f: fn48(), t: "Avstemningen i Paris 10. desember 1948. FN hadde 58 medlemsland. *Kilde: FN.*" },
    `Åtte land lot være å stemme: Sovjetunionen og fem andre kommunistiske medlemmer, Sør-Afrika og Saudi-Arabia. Sør-Afrika var i ferd med å innføre apartheid. Saudi-Arabia var blant annet uenig i retten til å skifte religion og i at kvinner og menn skal ha like rettigheter i ekteskapet. Andre land med muslimsk flertall, som Pakistan, Iran, Syria og Tyrkia, stemte *for*.`,
    { tab: [["Hvorfor har alle samme verdi?", "Et vanlig svar hos mange"], ["Kristne og jøder", "Mennesket er skapt i Guds bilde."], ["Muslimer", "Gud har gitt hvert menneske ære og ansvar."], ["Buddhister", "Alle kan lide, og alle kan våkne."], ["Sikher", "Det samme lyset fra Gud er i alle."], ["Humanister", "Mennesket er fornuftig, fritt og sårbart, og vi har bestemt oss for å verne det."]], t: "Samme rettighet, ulike grunner" },
    `### Er de bare vestlige?
    Noen hevder at menneskerettighetene er vestlige tanker som er tredd ned over resten av verden. Det finnes noe i det: Store deler av Afrika og Asia var kolonier i 1948 og satt ikke ved bordet. Flere av landene som stemte for, styrte selv over folk de ikke ga rettigheter.

    Men det finnes gode svar også. Folk i koloniene brukte erklæringen *mot* kolonimaktene. Og det er sjelden de som blir fengslet, som sier at rettighetene er for vestlige. Det er oftere de som eier fengselet.

    ### Når rettigheter kolliderer
    En **erklæring** er et felles løfte. En **konvensjon** er en avtale landene må følge når de har godtatt den. Barnekonvensjonen fra 1989 er i tillegg norsk lov. Men selv bindende rettigheter kan stå i veien for hverandre:`,
    { tab: [["Den ene", "Den andre", "Sted i denne boka"], ["Likestilling", "Trosfrihet", "Hvem som kan være prest"], ["Ytringsfrihet", "Vern mot hat", "Sketsj og karikatur"], ["Foreldres rett", "Barnets rett", "Å velge tro som 15-åring"], ["Rent miljø", "Urfolks rett", "Fjellet Bassevárri"]], t: "Fire kollisjoner du har møtt" },
    { regel: "Noen rettigheter er **absolutte**: Ingen skal tortureres eller holdes som slave, uansett grunn. De andre må av og til **veies**. Spør da: *Hvor hardt blir hver rettighet rammet? Finnes det en løsning som tar vare på begge? Hvem har minst makt?*", navn: "Når rettigheter kolliderer" },
    { feil: "«Menneskerettigheter er noe man gjør seg fortjent til.»", rett: "Det er nettopp det de *ikke* er. Også den som har gjort noe forferdelig, har rett til en rettferdig rettssak og til å slippe tortur. Måtte vi fortjene dem, ville det bli noens jobb å avgjøre hvem som var god nok. Det har verden prøvd." }
  ], oppg: [
    { grad: 2, sp: "Hvem gjorde hva? a) Ledet arbeidet med erklæringen. b) Fikk endret *all men* til *all human beings*. c) Fortalte om enighet «på betingelse av at ingen spør oss hvorfor».", svar: "a) Eleanor Roosevelt. b) Hansa Mehta. c) Jacques Maritain." },
    { grad: 4, sp: "Var det klokt å la være å skrive *hvorfor* mennesker har menneskeverd? Gi ett argument for og ett mot.", svar: "For: Alle kunne skrive under med sin egen grunn, og ingen ble presset til å godta en andres tro. Det gjorde enigheten mulig. Mot: Når grunnen mangler, er det lettere å si at rettighetene bare er noe noen fant på, og at de kan endres. En rettighet uten begrunnelse står kanskje støtt bare så lenge alle vil det samme." },
    { grad: 5, sp: "«Menneskerettighetene er blitt en religion for dem som ikke har noen.» Drøft påstanden. Bruk minst én definisjon av religion og tabellen i dette delkapitlet.", svar: "For: Funksjonelt ligner de. De har en viktig tekst, en merkedag, forbilder og noe som ikke kan krenkes, altså noe nesten hellig. Mot: Substansielt mangler de en gud eller noe overnaturlig, og de sier ingenting om døden eller meningen med livet. Tabellen viser dessuten at religiøse mennesker begrunner dem ut fra sin egen tro. De er altså ikke bare for dem uten religion. En mulig konklusjon er at de er et felles gulv som både religiøse og ikke-religiøse kan stå på, men at ingen kan bo der alene." }
  ] },

  { navn: "To måter å hjelpe på", km: "KM14621 KM14625", inn: [
    `Wenche Lund hadde ikke sagt mye. «Jeg står i butikken», sa hun. «Jeg ser hvem som legger tilbake osten.» Hun ville ikke røre aktivitetskortene.

    I 9. trinn leste du at nesten hvert tiende barn i Norge vokser opp i en familie med *vedvarende lav inntekt*. De har som regel mat. Det de mister, er det andre tar for gitt: turen, treningsavgiften, bursdagen. Du leste også om forskjellen på en *gave* og en *rettighet*. Her går vi ett skritt videre. Selv om vi er enige om at noen trenger hjelp, er det to ganske ulike måter å hjelpe på.`,
    { f: elv(), t: "Et gammelt bilde: Før eller siden må noen gå oppover elven og se hvorfor folk faller uti. Det blir ofte sagt at det er fra Desmond Tutu, men ingen har funnet kilden." },
    `**Å hjelpe den som er rammet** er å hente folk opp av elven. Det er suppekjøkken, innsamling, nødhjelp og aktivitetskort. Det haster, og det virker i dag. Samaritanen gjorde det.

    **Å endre det som rammer** er å gå oppover langs elven. Det er lover, lønninger, skoler, handelsavtaler og streiker. Det tar tid, og ingen takker deg den dagen det lykkes, for da skjer det jo ingenting.

    De store religionene har begge deler. I Bibelen roper profeten **Amos** til dem som ofrer fromt i tempelet, men lar de fattige bli tråkket på: Rett og rettferd skal strømme som en bekk (Amos 5). I islam er *zakat* hjelp til den som trenger det, men Koranen forbyr også *riba*, som mange forstår som å ta renter av den som er i nød. Det er en regel om systemet. Buddhistmunken **Thich Nhat Hanh** kalte det *engasjert buddhisme* da han under krigen i Vietnam gikk ut av klosteret for å bygge opp landsbyer, og også krevde fred. Han ble nektet å komme hjem i mange år.

    Biskopen **Hélder Câmara** i Brasil skal ha sagt det slik: Når jeg gir de fattige mat, kaller de meg en helgen. Når jeg spør hvorfor de er fattige, kaller de meg kommunist.`,
    { tenk: "Hvorfor er det tryggere å dele ut mat enn å spørre *hvorfor* noen mangler den?", svar: "Fordi maten ikke krever at noen andre endrer seg. Spørsmålet om hvorfor kan peke på noen: en arbeidsgiver, en eier, en regel som noen tjener på, eller på oss selv. Da får man motstand. Det betyr ikke at den som spør, alltid har rett i svaret sitt. Folk er på ordentlig uenige om hva som gjør noen fattige, og hva som hjelper." },
    `### Bærekraft er rettferdighet i tid
    Grunnloven § 112 sier at alle har rett til et miljø som sikrer helsen, og at naturen skal brukes slik at også *etterslekten* har den. Etterslekten er de som ikke er født. De kan ikke møte i panelet.

    Den tyske filosofen **Hans Jonas** mente at de gamle etiske reglene er laget for en tid da det vi gjorde, bare rakk til naboen. Nå rekker det til hele jorda og hundre år fram. Derfor foreslo han en ny regel: Handle slik at det du gjør, kan forenes med at det fortsatt finnes ekte menneskelig liv på jorda.

    I saken om taket peker dette *begge* veier. Klimaet sier: skynd deg. Arbeideren sier: ikke for min regning. Barnet i Elvesund sier ingenting, for det har ikke fått vite at saken finnes.

    Det siste sa Oskar høyt. Så foreslo han noe ingen hadde tenkt på: å spørre dem.`,
    { snakk: "Lag to lister for skolen din: Hva gjøres det for å hjelpe den som er rammet, og hva gjøres det for å endre det som rammer? Hvilken liste er lengst? Hva kunne ha stått på den korteste?", navn: "Snakk sammen" }
  ], oppg: [
    { grad: 1, sp: "Hva betyr *engasjert buddhisme*?", svar: "At man bruker buddhismens tanker om medfølelse til å hjelpe folk og arbeide for fred og rettferdighet ute i samfunnet, og ikke bare mediterer i klosteret." },
    { grad: 2, sp: "Hjelpe den som er rammet, eller endre det som rammer? a) Klassen samler inn ullsokker. b) En fagforening krever høyere minstelønn. c) En moské deler ut mat. d) EU forbyr varer laget med tvangsarbeid.", svar: "a) Hjelpe. b) Endre. c) Hjelpe. d) Endre." },
    { grad: 3, sp: "Hva mente Hans Jonas at er nytt i vår tid, og hvorfor trenger vi en ny regel?", svar: "Det vi gjør, rekker mye lenger enn før, både rundt jorda og fram i tid. De gamle reglene handlet mest om naboen. Vi trenger en regel som også tar hensyn til dem som ikke er født." },
    { grad: 4, sp: "En rik mann gir ti millioner til et sykehus og betaler samtidig så lite skatt han lovlig kan. Er han god? Bruk Maimonides' trapp og skillet mellom de to måtene å hjelpe på.", svar: "Gaven hjelper mange, og på trappa kan den stå høyt hvis den er gitt uten at han krever takk eller navneskilt. Men skatt er en del av systemet som gir alle sykehus, ikke bare dem han velger. Han hjelper nede ved elven og er kanskje med på å gjøre strømmen sterkere lenger oppe. Man kan svare at han følger loven, og at det er Stortinget som bør endre reglene. Et rimelig svar er at gaven er god, men at spørsmålet om *han* er god, trenger mer enn gaven." },
    { grad: 5, sp: "Finn en fjerde løsning på saken om taket, som ingen av forslagene nevner. Den skal ta hensyn til klimaet, arbeiderne og barna. Vis hva den koster, og hvem som ikke blir fornøyd.", svar: "For eksempel: Bytt taket nå, men gjør det klart for paneler. Kjøp halvparten av de sporbare neste år for omtrent 1,3 millioner og resten når flere skoler kan kjøpe sammen og få bedre pris. La aktivitetskortene være i fred. Det koster ett år med mindre ren strøm og litt mer arbeid. Selgeren av tilbud A blir ikke fornøyd, og kanskje heller ikke de elevene som går ut i juni og aldri får se panelene." }
  ] },

  { navn: "Test deg selv", inn: [
    `Møtet varte i tre timer. Terje stemte for de billige i den første runden og skiftet mening i den andre. «Jeg er rørlegger», sa han. «Hadde noen solgt meg rør de ikke visste hva var laget av, hadde jeg aldri skrudd dem inn i huset til folk.»

    Johannes stemte for å vente. Han hadde aldri sett et panel overleve en vinter, og han ville gjerne gjøre det én gang før han betalte for det.

    Birger telte stemmene. Så ble han stående med den siste lappen litt lenger enn de andre. Den hadde alltid vært blank. Denne gangen sto det ett ord på den, skrevet med blyant: *Nesten.*

    «Hva skal jeg føre det som?» spurte han.

    Ingen visste det.`,
    { les: "Fire innlegg fra møtet", av: "Fra Birgers notater, 29. april", tekst: `**Mahnaz:** «De er muslimer, de som sitter der. Men det er ikke derfor. Hadde de vært fiskere fra Senja, hadde jeg sagt det samme.»

    **Beata:** «Vi snakker om 700 000 kroner som om de ikke fantes. Jeg er regnskapsfører. De finnes.»

    **Johannes:** «Herren har gitt oss jorda til låns. Da skal vi ikke levere den tilbake med hull i.»

    **Kari:** «Hvis vi bare gjør det rette når det er billig, er det ikke det rette vi gjør. Da er det tilbud.»` },
    `Legg merke til at de fire ikke er uenige om *fakta*. De er enige om prisen, om klimaet og om at råstoffet er usikkert. De veier ulikt. Beata minner om at det finnes en regning. Kari minner om at noe kan være rett selv om det er dyrt. Slike saker kan du ikke regne ut. Men du kan regne først og veie etterpå, i den rekkefølgen. Den som veier først, ender ofte med å lete etter tall som passer.`,
    { les: "Protokoll, sak 9", av: "Ført av Birger Solli, torsdag 29. april", tekst: `**Til stede:** Alle tolv.

    **Råd til kommunen:** Skolen kjøper paneler som kan spores, og setter dem opp neste sommer. Kommunen spør nabokommunene om å kjøpe sammen. Aktivitetskortene røres ikke. Panelet ber om at noen av ungdommene som bruker kortene, blir spurt neste gang de brukes i et regnestykke.

    **Mindretallet** er delt. To mener at klimaet ikke kan vente et år. Tre mener at taket kan vente, men at barna ikke kan det.

    **Én stemme** kunne ikke føres.` },
    { f: stemmer([["De billige, nå", 2], ["De sporbare", 6], ["Vente", 3]]), t: "Resultatet i sak 9" },
    `### Øv til samtalen: bruk et tall ordentlig
    Et tall gjør en presentasjon sterkere, men bare hvis du kan svare på tre spørsmål: *Hvem har telt? Når? Og hva er det egentlig de har telt?*

    > **Svakt:** «Mesteparten av solcellene lages av slaver i Kina.»
    >
    > **Sterkt:** «Forskere ved Sheffield Hallam-universitetet regnet ut at omtrent 35 prosent av råstoffet til solceller kom fra Xinjiang i 2022. Det betyr ikke at alt er laget med tvang, men FN har beskrevet alvorlige brudd i regionen. Derfor mener jeg at den som kjøper, bør kreve papirer.»

    Det første er kortere, og det er feil. Det andre tåler et oppfølgingsspørsmål.`,
    { gjor: "Skriv **Sak 9, etter**. Er rangeringen din den samme? Skriv også hvem i saken som *ikke* ble hørt.", navn: "Din stemme, etter" }
  ], oppg: [
    { grad: 1, sp: "Når ble Verdenserklæringen om menneskerettighetene vedtatt, og hva er forskjellen på en *erklæring* og en *konvensjon*?", svar: "10. desember 1948. En erklæring er et felles løfte. En konvensjon er en avtale som landene må følge når de har godtatt den." },
    { grad: 2, sp: "Hvilken rettighet er absolutt? a) Ytringsfrihet. b) Å ikke bli torturert. c) Trosfrihet i handling, for eksempel å bygge et tempel hvor som helst.", svar: "b)" },
    { grad: 3, sp: "Karis setning om «tilbud» er morsom. Forklar hva hun mener, og hvilken etisk tenkemåte den ligner mest på.", svar: "Hun mener at det å gjøre det rette først viser seg når det koster noe. Gjør man det bare når det er billig, er det prisen som bestemmer. Det ligner mest på pliktetikk, der handlingen er rett uansett om den lønner seg." },
    { grad: 4, sp: "Mahnaz sier at det *ikke* er fordi uigurene er muslimer. Hvorfor er det viktig for argumentet hennes?", svar: "Fordi rettighetene gjelder alle mennesker, ikke bare dem man deler tro med. Hadde hun sagt at det var fordi de er muslimer, kunne andre ha tenkt at saken bare angikk muslimer. Med fiskerne fra Senja viser hun at prinsippet er det samme for hvem som helst." },
    { grad: 5, sp: "«Vi kan ikke redde verden med et skoletak.» Skriv et svar på 120–160 ord. Bruk Iris Marion Young, ett tall med kilde og ett perspektiv fra en religion.", svar: "Et godt svar er enig i det som er sant, nemlig at ett tak betyr lite, og viser hva som likevel følger. For eksempel: «Nei. Men Iris Marion Young skriver at ansvaret er større når vi kan få til noe *sammen*. Omtrent 35 prosent av råstoffet til solceller kom fra Xinjiang i 2022, ifølge Sheffield Hallam-universitetet. Selgerne begynner å skaffe papirer den dagen mange nok spør, og vi er én av dem som spør. Rabbi Tarfon sa at du ikke er pålagt å fullføre arbeidet, men at du heller ikke er fri til å la det ligge. Et tak er ikke hele arbeidet. Det er 400 kvadratmeter av det. Og hver eneste elev som går her de neste tretti årene, kan se opp og få vite hvorfor det tok ett år ekstra.»" }
  ] }
  ], sam: [
    "Skill mellom det vi **vet**, det vi har **god grunn til å tro**, og det vi **ikke vet**. Hvor mye bevis du trenger, avhenger av hva som skjer hvis du tar feil.",
    "**Iris Marion Young**: Den som er en del av et system, har ansvar *forover*, også uten å være skyldig.",
    "**Verdenserklæringen om menneskerettighetene** ble vedtatt 10. desember 1948. Folk med ulike livssyn ble enige om rettighetene, men ikke om begrunnelsen.",
    "En **erklæring** er et løfte. En **konvensjon** er bindende for land som godtar den.",
    "Noen rettigheter er **absolutte**, som forbudet mot tortur. Andre må **veies** når de kolliderer.",
    "Det er forskjell på å hjelpe den som er rammet, og å endre det som rammer. Religionene har tradisjoner for begge.",
    "**Bærekraft** er rettferdighet i tid. **Hans Jonas** ville at vi skulle tenke på dem som ikke er født."
  ] }
]; }];
}
