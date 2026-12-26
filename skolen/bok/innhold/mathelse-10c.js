/* Mat og helse 10, kapittel 3: Mat, helse og valg. Rammen og hjelperne står i mathelse-10.js */
{
const { S, PET, TEGL, OKER, SALV, GRA, PAPIR, LYS, SAND, TRE, P, C, E, R, G, TX, strek, pil, fig, inn, seri, mat, rett, verk, kort200, tidsplan, liggende, profil, flyt, ruter, sjekk, kort } = BOKER["mathelse-10"].v;
/* Pulveret som butikken i nr. 8 vil sponse gryta med. Alt er funnet på: 5 g per dose, 40 mg jern per 100 g = 2 mg per dose, 299 kr for 150 g = 30 doser à ca. 10 kr */
const GK = { navn: "Grønnkraft", slogan: "Energi fra naturen", bilde: "gronnkal", slag: "pose", farge: "#4f7d4a", vekt: "150 g", ingredienser: ["hvetegress", "spinatpulver", "maltodekstrin", "alger", "naturlig aroma", "jernfumarat"], allergener: ["hvete"], naering: { energi: 1430, fett: 4, mettet: .8, karbo: 45, sukker: 6, fiber: 22, protein: 20, salt: 1.1 } };
/* Hvem bestemmer hva som blir spist en vanlig tirsdag? Fire stopp langs dagen */
const tirsdag = () => fig(640, 268, strek("M20 92H620", GRA, 5) + [["07.20", "frokost", "tid og hva\nsom er i skapet", F.mat("knekkebrod", { b: 78 }), PET], ["11.15", "lunsj", "skolen, kantina\nog matpausen", F.mat("eple", { b: 78 }), OKER], ["15.10", "på vei hjem", "butikken, pris\nog hylla ved kassa", F.mat("brus", { b: 78 }), TEGL], ["17.30", "middag", "den som handler,\npenger, vaner", F.rett("gryterett", { b: 86 }), SALV]].map(([k, n, t, m, f], i) => { const x = 82 + i * 158; return C(x, 92, 11, f, 2.4) + TX(x, 72, k, { s: 19, v: 700 }) + TX(x, 40, n, { s: 18 }) + inn(m, x - 40, 108, 80, 68) + TX(x, 206, t, { s: 17, v: 500 }); }).join("") + TX(320, 262, "Den som spiser, bestemmer litt av alt. Sjelden alt av noe.", { s: 18, v: 500 }), "En tidslinje over en vanlig tirsdag med fire måltider: frokost 07.20 styres av tid og hva som er i skapet, lunsj 11.15 av skolen og matpausen, 15.10 av butikken og prisen, og middag 17.30 av den som handler, penger og vaner", 640);
BOKER["mathelse-10"].mer = [...(BOKER["mathelse-10"].mer || []), () => [

{ navn: "Mat, helse og valg",
  laer: ["forklare hvordan et kosthold virker på helsa over tid, og drøfte hvem som har ansvaret", "bruke digitale verktøy til å vurdere mat, og kjenne feilkildene og personvernet", "regne på pris og lese varer, så du velger det du trenger", "ta påstander om mat fra hverandre og se hva som er bevis", "skrive en drøfting med to sider og en begrunnet konklusjon"],
  inn: [
    `Onsdag 17. mars er versjon 3 ferdig. Den har brunet løk, sitron på slutten og sprø frø på toppen, og for første gang spør folk om mer.

Dawid har tegnet plakaten. Den henger i vinduet på Samfunnshuset, og det står: *Langbordet 5. juni. Sunn mat for alle.* Neste morgen er det hengt en lapp ved siden av.`,
    { f: kort200("Versjon 3 er god. Ikke skriv «sunn».\nDa jeg flyttet inn, solgte de torsk i\nnummer 4. Ingen kalte den sunn. Den\nhet middag, og vi spiste den opp.", "18. mars"), t: "Tredje beskjed fra 200." },
    `«Hen har et poeng», sier Dawid og tar ned plakaten.

«Det er leilighet i nummer 4 nå», sier Eskil. «Lúcia bor der. Fiskehandleren la ned i 2012, det står under et bilde i gangen på Samfunnshuset.» Han skriver årstallet på en lapp og stikker den i lomma. Amina ser det, men sier ingenting.

Samme dag kommer det en e-post fra Vital Haugbru, helsekostbutikken i nummer 8. De vil gjerne støtte arrangementet med 3 000 kroner. Til gjengjeld skal klassen røre et grønt pulver i gryta og henge opp et banner.

Tre tusen kroner er en tredel av hele budsjettet. Klassen har plutselig fire spørsmål i stedet for ett: Hva er det egentlig mat gjør med helsa? Hvordan kan man måle det? Hvordan velger man varer uten å bli lurt? Og hva er det i det pulveret?`
  ],
  del: [

/* ---------- 3A ---------- */
{ navn: "Kosthold og god helse", ferd: ["mh10-kosthold"], km: "KM13637", antall: [1, 1, 2, 1, 1],
  inn: [
    `Kort 200 har rett i én ting: Ett måltid er verken sunt eller usunt. En tallerken linsegryte gjør ingen friske, og et kakestykke gjør ingen syke. Det som teller, er **kostholdet**, altså mønsteret i det du spiser gjennom uker og år.

Det er en lettelse. Du trenger ikke vurdere hver munnfull. Bursdager, fredagskvelder og late dager får plass i et godt mønster, for de er få.

### Hva mat gjør i kroppen
Maten er drivstoff og byggemateriale. I tenårene bygger du bein, muskler og blod raskere enn du noen gang gjør senere, og da er fire stoffer ekstra viktige.`,
    { tab: [["Stoff", "Bygger eller styrer", "Finnes i"], ["jern", "blodet, som frakter oksygen", "grovt korn, linser, kjøtt, leverpostei"], ["kalsium", "bein og tenner", "melk, yoghurt, ost, grønnkål"], ["vitamin D", "opptaket av kalsium", "fet fisk, egg, tran, sol"], ["jod", "stoffskiftet", "torsk, sei, melk, brunost"]], t: "Fire stoffer som er viktige i tenårene. C-vitamin i samme måltid hjelper kroppen å ta opp jern fra planter." },
    `Spiser du ikke melk, må du finne kalsium og jod et annet sted, for eksempel i en plantedrikk som er tilsatt begge deler. Spiser du ingenting fra dyr, trenger du også tilskudd av vitamin B12, som ikke finnes i vanlig plantemat. Det er ikke vanskelig, men det kommer ikke av seg selv.

### Risiko er ikke skjebne
Et variert kosthold **senker risikoen** for blant annet hjerte- og karsykdom, type 2-diabetes og noen kreftformer. Risiko handler om mange mennesker, ikke om ett. Av tusen som spiser variert, blir færre syke enn av tusen som ikke gjør det. Men noen i den første gruppa blir syke likevel, og mange i den andre holder seg friske. Arv, røyking, søvn, bevegelse og ren flaks teller også.

Derfor kan du aldri si at noen ble syke *fordi* de spiste slik eller slik. Du vet det ikke, og det er sjelden din sak.

Tre av sammenhengene er godt undersøkt:
- **Fiber** gir næring til bakteriene i tarmen og holder magen i gang.
- **Mye salt** over tid gir høyere blodtrykk hos mange.
- **Umettet fett** i stedet for mettet senker kolesterolet i blodet.`,
    { f: F.bilde("fettsyrer", { navn: true, maks: 600 }), t: "Bytt noe av det til høyre mot noe av det til venstre. Ingen av dem er forbudt." },
    { regel: "De norske kostrådene fra 2024, kort sagt:\n- mest mat fra planteriket, variert og med glede\n- frukt, bær eller grønt til alle måltider\n- grovt korn flere ganger om dagen\n- oftere fisk, bønner og linser enn rødt kjøtt, og minst mulig bearbeidet kjøtt\n- melkeprodukter hver dag, gjerne med mindre fett\n- lite godteri, snacks og søte kaker\n- vann i glasset", navn: "Sju råd om mønsteret" },
    `### De fleste vet det, og få gjør det
Helsemyndighetene har gitt råd i over sytti år. I 2022–23 ble voksne i Norge spurt nøye ut om hva de faktisk spiste.`,
    { f: liggende([["fem om dagen", 14, SALV], ["nok fullkorn", 19, OKER], ["nok fisk", 29, PET]], { enhet: " %", b: 600, L: 170, M: 60, alt: "Andel voksne i Norge som følger rådene: fem om dagen 14 prosent, nok fullkorn 19 prosent, nok fisk 29 prosent" }), t: "Andel voksne som spiste så mye som rådene sier. Norkost 4, 2022–23." },
    `Hadde det holdt å vite, ville søylene vært høyere. Så hva er det som bestemmer? Følg Tobias i klassen gjennom en helt vanlig tirsdag.`,
    { f: tirsdag(), t: "Fire måltider, fire ulike som bestemmer." },
    `### Hvem har ansvaret?
Her finnes det to ytterpunkter. Det ene sier at voksne mennesker velger selv, og at staten ikke har noe i kjøleskapet å gjøre. Det andre sier at valgene våre styres så sterkt av pris, reklame og hva som ligger nærmest, at det er urimelig å legge ansvaret på den enkelte. De fleste mener noe midt imellom, og det er der det blir interessant å drøfte.`,
    { tab: [["Hvem", "Kan gjøre", "Kan ikke gjøre"], ["du selv", "lære å lage mat, spise frokost", "bestemme prisene"], ["hjemmet", "ha frukt framme, spise sammen", "fjerne all reklame"], ["skolen", "nok tid, vann, grønt i kantina", "bestemme middagen"], ["staten", "regler for reklame og merking, avgifter", "få folk til å like linser"]], t: "Ansvar på fire nivåer. Fra oktober 2025 er det forbudt å rette reklame for usunn mat mot alle under 18 år." },
    { snakk: "Noen land har gratis skolemat for alle elever. I Norge er matpakke vanligst. Skulle det vært gratis varm lunsj på alle skoler? Finn de to beste grunnene for og de to beste mot. Bytt så side, og forsvar det motsatte." },
    `### Glede er også helse
Å spise sammen, glede seg til maten og slippe å tenke på den mellom måltidene, er en del av god helse. Ingen matvarer er forbudt, og ingen trenger å fortjene middagen sin. Hvis tanker om mat eller kropp tar mye plass, hos deg eller en du kjenner, er det lurt å si det til noen: en voksen du stoler på, helsesykepleier, eller Alarmtelefonen for barn og unge på **116 111**, som er gratis og åpen hele døgnet.

En vane som er lett å beholde, slår en perfekt plan. Denne frokosten tar et kvarter på søndag og ett minutt på mandag.`,
    kort({ tittel: "Havrelapper med blåbær", porsjoner: 4, tid: "25 min", bilde: F.mat("blabaer", { b: 160 }), ting: [[4, "dl", "havregryn (160 g)"], [3, "dl", "melk"], [2, "stk.", "egg"], [1, "ts", "bakepulver"], [0.5, "ts", "salt"], [1, "ts", "kanel"], [2, "dl", "blåbær"], [2, "ss", "rapsolje til steking"]], utstyr: ["bolle", "stekepanne", "stekespade"], steg: ["Rør sammen havregryn, melk, egg, bakepulver, salt og kanel. La røra stå i 10 minutter, så havren sveller. Hopper du over dette, faller lappene fra hverandre.", "Varm panna på middels varme med litt olje. Legg ut klatter på størrelse med håndflata.", "Strø bærene på toppen av hver lapp i panna, ikke i røra. Da blir ikke røra blå, og bærene brenner seg ikke fast.", "Stek i 2–3 minutter, til kanten er fast og overflaten matt. Snu, og stek i 2 minutter til.", "Spis dem lune, eller avkjøl dem på rist og frys dem med bakepapir mellom. Frosne lapper går rett i brødristeren."], tips: "Fire deciliter havregryn på fire personer er 40 g fullkorn til hver. Det er nesten halvparten av rådet for en hel dag." }),
    sjekk("Havrelappene", "de fjærer når du trykker lett på midten, og ingenting renner ut i kantene.", "revet eple med skall i stedet for bær. Uten melk: havredrikk. Uten egg: en moden banan, og stek på lavere varme. Ved cøliaki må havren være merket glutenfri. Utenlandske frosne bær kokes i ett minutt først.", "*De brenner seg, men er rå inni:* for høy varme. *De klistrer:* panna var ikke varm nok da røra kom i.")
  ],
  oppg: [
    { grad: 1, sp: "Rett eller galt? a) Én usunn middag øker risikoen for hjertesykdom. b) Fiber finnes i grovt brød og linser. c) Alle som spiser variert, holder seg friske. d) C-vitamin hjelper kroppen å ta opp jern fra planter.", svar: "a) galt, det er mønsteret som teller b) rett c) galt, risikoen er lavere, men ikke null d) rett" },
    { grad: 2, sp: "En elev spiser ikke melkeprodukter. Hvilke to stoffer må hen passe på, og hvor kan hen finne dem?", svar: "Kalsium og jod. Kalsium finnes i grønnkål og i plantedrikk som er tilsatt kalsium. Jod finnes i torsk, sei og egg, og i plantedrikk eller salt som er tilsatt jod." },
    { grad: 3, sp: "Forklar forskjellen på «Grovt brød senker risikoen for hjertesykdom» og «Grovt brød hindrer hjertesykdom».", svar: "Den første sier at færre blir syke i en stor gruppe som spiser grovt. Den andre lover at den som spiser grovt, ikke blir syk, og det stemmer ikke. Andre ting enn mat påvirker også." },
    { grad: 3, sp: "Voksne trenger minst 90 g fullkorn om dagen. En porsjon havrelapper gir 40 g, og en skive ekstra grovt brød gir omtrent 18 g. Hvor mange skiver trengs i tillegg til lappene?", svar: "$90 - 40 = 50$ g mangler. $50 : 18 \\approx 2{,}8$, altså tre skiver." },
    { grad: 4, sp: "Se på tirsdagen til Tobias. Foreslå ett tiltak ved hvert stopp som ville gjort det lettere å spise variert, og skriv hvem som må gjøre det. Hvilket av de fire tror du ville virket best, og hvorfor?", svar: "For eksempel: frokost: havrelapper i fryseren (hjemme). Lunsj: tjue minutter til å spise og grønt i kantina (skolen). På vei hjem: frukt ved kassa til samme pris som godteri (butikken). Middag: plan for uka (den som handler). Et godt svar begrunner virkningen med at tiltaket gjør det lette valget til det gode valget, og sier hva som taler mot." },
    { grad: 5, sp: "«Hvis folk vil spise usunt, er det deres egen sak. Staten bør ikke blande seg.» Drøft påstanden i 150–200 ord. Få med minst ett godt argument på hver side, ett eksempel fra virkeligheten og en konklusjon.", svar: "For påstanden: Voksne skal kunne styre sitt eget liv, og myndigheter kan ta feil. Mot: Valg formes av reklame, pris og oppvekst, barn velger ikke fritt, og sykdom koster fellesskapet penger. Eksempel: forbudet mot å rette reklame for usunn mat mot dem under 18 år (2025), som beskytter unge uten å forby varene. Et godt svar viser at argumentene kan veie ulikt for barn og voksne, og konkluderer med en grunn." }
  ] },

/* ---------- 3B ---------- */
{ navn: "Vurdere mat med digitale verktøy", ferd: ["mh10-eget"], km: "KM13637", antall: [1, 1, 1, 2, 1],
  inn: [
    `«Vi kan jo bare regne ut om den er sunn», sier Eskil.

Det kan de nesten. **Kostholdsplanleggeren** er et gratis verktøy fra Helsedirektoratet og Mattilsynet. Du skriver inn matvarer og mengder, og verktøyet slår opp i **Matvaretabellen**, der innholdet i matvarer er analysert. Ut kommer næringsstoffer og matvaregrupper. Det har ingen varer å selge, og det er en god grunn til å velge det framfor en tilfeldig app.`,
    { f: flyt([["mat og\nmengde", LYS], ["oppslag i\nMatvaretabellen", SAND], ["grupper og\nstoffer", LYS], ["din\nvurdering", "#f3d9cc"]], { h: 84, s: 18 }), t: "De tre første leddene gjør maskinen fort. Det siste gjør den ikke." },
    `### Vurder måltider, ikke mennesker
I denne boka vurderer vi gryter, matpakker og tenkte personer. Det har to grunner. Det er lettere å være saklig når det ikke handler om en selv. Og det folk spiser, kan røpe sykdom, tro og økonomi. Det er deres sak. Du kan alltid be om å bruke en tenkt person i en skoleoppgave.

Slik ser en vurdering ut for Kim, som ikke finnes:`,
    { tab: [["Kim, en onsdag", "Spist", "Råd (voksne)"], ["frukt, bær, grønt", "2 porsjoner", "minst 5"], ["fullkorn", "85 g", "minst 90 g"], ["melk, yoghurt, ost", "3 porsjoner", "3"], ["fisk", "ingen", "2–3 middager i uka"]], t: "Se på matvaregruppene før du ser på vitaminene. Hvilken er lengst unna?" },
    `Det er fristende å si at Kim må spise mer fisk. Men rådet om fisk gjelder *uka*, og dette er en onsdag. Frukt og grønt er derimot lavt på en rad som gjelder hver dag. Det er første funn.

### Én dag sier lite
Verktøyet blir først nyttig når du ser flere dager under ett.`,
    { f: linjeKim(), t: "Porsjoner frukt og grønt for Kim i én uke. Snittet er 3." },
    `Hvis du bare hadde sett torsdagen, ville du sagt at alt er i orden. Hvis du bare hadde sett lørdagen, ville du slått alarm. Snittet for uka er $(2 + 4 + 2 + 5 + 3 + 1 + 4) : 7 = 3$ porsjoner.

### Hvor sikre er tallene?
Birgitte setter fram en ferdig lunsj: to skiver grovt brød, et stykke omelett, en haug råkost og et glass melk. Fire grupper får føre den inn i verktøyet hver for seg. Etterpå veier hun delene og regner ut fasiten.`,
    { f: liggende([["gruppe 1", 8, SAND], ["gruppe 2", 14, SAND], ["gruppe 3", 11, SAND], ["gruppe 4", 19, SAND], ["veid", 12, PET]], { enhet: " g fiber", b: 600, L: 120, M: 21, alt: "Fiber i samme lunsj: gruppe 1 kom til 8 gram, gruppe 2 til 14, gruppe 3 til 11, gruppe 4 til 19. Den veide lunsjen hadde 12 gram" }), t: "Samme tallerken, fem svar. Tallene er fra forsøket i boka." },
    { regel: "Tallene fra et kostholdsverktøy er **anslag**. De vanligste feilkildene:\n- Mengden er gjettet.\n- Noe er glemt: smøret, sausen, eplet på bussen.\n- Varen finnes ikke, og du velger noe som ligner.\n- Du spiser annerledes når du vet at det skrives ned.\n- Få dager, eller bare hverdager.", navn: "Fem feilkilder" },
    { eks: "Gruppe 4 fikk 19 g fiber. De hadde ført råkosten som «3 dl» i stedet for 100 g, og brødet som «ekstra grovt» når det var grovt. Hvor mye bommet de med, i prosent av fasiten på 12 g?", navn: "Hvor stor er feilen?", los: ["De bommet med $19 - 12 = 7$ g.", "I prosent av fasiten: $\\frac{7}{12} \\approx 0{,}58 = 58\\,\\%$.", "Likevel sier begge tallene at lunsjen har godt med fiber. Verktøyet er best til store trekk, ikke til desimaler."] },
    `### Fra tall til mat
«Lite frukt og grønt» er et funn. «Spis mer grønt» er et ønske. Et råd er noe man kan *gjøre*: et eple i sekken på mandag, onsdag og fredag, og frosne erter i pastaen på torsdag. Bytt eller legg til én ting om gangen, og velg noe personen faktisk liker.

Klassen fører til slutt inn gryta. Verktøyet sier at en porsjon har rikelig med fiber, bra med jern og for lite av noe klassen ikke hadde tenkt på: Det er nesten ikke jod i den. Er det et problem? Nei. Ett måltid trenger ikke ha alt. Men det forteller hva som kan stå ved siden av en annen dag.

### Appen som spiser dataene dine
En gratis app må betales av noen. Før du laster den ned, let etter tre svar: Hvem står bak? Hva lagres? Hvem får det? Finner du ikke svarene på to minutter, er det også et svar. Bruk oppdiktet navn, slå av deling, og ikke legg ut skjermbilder av andres mat.

Det passer heller ikke for alle å telle og føre. Hvis du blir stresset, eller tallene begynner å bestemme, så la være, og si det til en voksen du stoler på eller helsesykepleier. Alarmtelefonen 116 111 svarer hele døgnet. Du kan vurdere mat uten å telle noe som helst: Se om halve tallerkenen er grønn.`,
    kort({ tittel: "Kikertsalat som holder i tre dager", porsjoner: 4, tid: "20 min", bilde: F.mat("kikerter", { b: 160 }), ting: [[2, "bokser", "kikerter (à ca. 240 g uten lake)"], [1, "stk.", "paprika"], [0.25, "stk.", "hodekål (200 g)"], [2, "stk.", "gulrøtter"], [0.5, "stk.", "rødløk"], [100, "g", "fetaost"], [1, "bunt", "persille"], "Dressing", [4, "ss", "rapsolje"], [2, "ss", "eddik"], [1, "ts", "honning"], [1, "ts", "spisskummen"], [0.5, "ts", "salt"]], utstyr: ["sil", "stor bolle", "rivjern", "fire bokser med lokk"], steg: ["Hell kikertene i en sil, og skyll dem. La dem renne godt av, ellers blir salaten vassen på dag to.", "Rør dressingen i bunnen av bollen. Vend inn kikerter og finhakket løk først, så de får smak.", "Strimle kålen, riv gulroten og skjær paprikaen i små terninger. Vend inn.", "Smuldre over osten, og ha i persillen. Smak til med eddik.", "Fordel i bokser, og sett dem rett i kjøleskapet. Ta med en kjølebrikke når du skal ha salaten i sekken."], tips: "Kål, gulrot og kikerter tåler å ligge i dressing. Agurk, tomat og salatblader gjør det ikke. Legg dem i samme dag." }),
    sjekk("Kikertsalaten", "du merker syren, men ikke at den er sur.", "bytt fetaosten med oliven eller ristede frø, så er den uten melk. Hvite bønner eller linser går like godt. Egg eller makrell på toppen gir middag.", "*Den smaker ingenting på dag to:* kikertene har sugd opp dressingen. En teskje eddik og en klype salt vekker den.")
  ],
  oppg: [
    { grad: 1, sp: "Sett i riktig rekkefølge: vurdere hva som mangler, skrive inn mat og mengde, foreslå en endring, se på matvaregruppene.", svar: "Skrive inn mat og mengde, se på matvaregruppene, vurdere hva som mangler, foreslå en endring." },
    { grad: 2, sp: "Havregryn har 12 g fiber per 100 g, og kokte linser har 9 g. Hvor mye fiber er det i a) 40 g havregryn b) 150 g kokte linser?", svar: "a) $40 \\cdot 0{,}12 = 4{,}8$ g b) $150 \\cdot 0{,}09 = 13{,}5$ g" },
    { grad: 3, sp: "En tenkt person har ført tirsdag og onsdag. Verktøyet sier at hen spiser for lite fisk. Hva er galt med konklusjonen?", svar: "Rådet om fisk gjelder to til tre middager i uka. To dager uten fisk sier ingenting. Personen kan spise fisk på torsdag og søndag. Hen må føre minst en uke, også helgen." },
    { grad: 4, sp: "En app lover å regne ut næringen ut fra et bilde av tallerkenen. Finn tre ting bildet ikke kan vise, og vurder hva appen kan brukes til likevel.", svar: "Bildet viser ikke smør og olje, hva som er under eller inni, hvor dyp skåla er, eller om melet er grovt. Appen kan brukes til å se hvilke matgrupper som er med, og hvor stor del av tallerkenen som er grønn, men ikke til nøyaktige tall. Den lagrer kanskje også bildene." },
    { grad: 4, sp: "Skriv om funnene til råd som kan gjennomføres: a) lite fullkorn b) få porsjoner frukt og grønt i helgene c) nesten ikke jod.", svar: "For eksempel: a) havregrøt til frokost mandag, onsdag og fredag b) en bolle med oppskåret frukt på bordet lørdag formiddag c) torsk eller sei til middag én dag i uka, og et glass melk til frokost. Rådet skal si hva, når og hvor ofte." },
    { grad: 5, sp: "Lag en tenkt person med en enkel matplan for tre dager. Vurder planen etter matvaregruppene, gi to råd og skriv et avsnitt om hvor sikker du kan være. Hvilken feilkilde er størst i din vurdering?", svar: "Et godt svar har minst én helgedag, ser på grupper før enkeltstoffer, gir råd som passer personens liv (tid, penger, smak), og nevner konkrete feilkilder, for eksempel at mengdene er anslått og at tre dager er lite. Det omtaler ikke personens kropp." }
  ] },

/* ---------- 3C ---------- */
{ navn: "Velge varer med åpne øyne", ferd: ["mh10-velge"], km: "KM13637", antall: [1, 2, 1, 1, 1],
  inn: [
    `Amina har fått 200 kroner og en liste med ni ting. Hun kommer tilbake med elleve ting og ingen vekslepenger. De to ekstra var på tilbud.

Det er ikke dårlig karakter. Butikken er **planlagt** av folk som er gode på det. Når du kjenner grepene, ser du dem, og da blir det lettere å velge selv.`,
    { f: F.bilde("butikken", { navn: true, maks: 620 }), t: "Et butikkgulv er tegnet for at du skal gå langt og se mye." },
    `### Fem grep
- **Øyehøyde selger.** De billigste varene ligger gjerne nederst. Bøy deg.
- **Endehylla** ser ut som et tilbud. Av og til er den det.
- **Melka står innerst**, så du går forbi alt det andre.
- **«3 for 2»** lønner seg når du bruker alle tre.
- **Små ting ved kassa** er lagt der fordi du står stille og kjeder deg.

På nett er grepene de samme. «Anbefalt for deg» er en øyehøydehylle. Kundeappen gir rabatt, og til gjengjeld får kjeden vite hva du kjøper og når. Det kan være en grei byttehandel, men det er en byttehandel.

### Enhetsprisen er den som teller
**Enhetsprisen** er prisen per kilo eller liter. Den står med liten skrift på hyllekanten, og det er den du skal sammenligne.`,
    { rad: [{ f: F.prislapp({ navn: "Gule splitterter", pris: 20, mengde: "500 g", enhetspris: "40,00 kr per kg" }), t: "tørre, må kokes" }, { f: F.prislapp({ navn: "Ertesuppe på pose", pris: 22.5, mengde: "90 g", enhetspris: "250,00 kr per kg" }), t: "pulver, bare tilsett vann" }], t: "Nesten samme pris på hylla." },
    { eks: "Posen med ertesuppe blir til 1 liter suppe. Splittertene rekker til 3 liter hjemmelaget suppe, og da trenger du også grønnsaker for 21 kroner. Hva koster en liter av hver?", navn: "Pris per liter ferdig mat", los: ["Posesuppa: 22,50 kr for 1 liter.", "Hjemmelaget: $20 + 21 = 41$ kr for 3 liter, altså $41 : 3 \\approx 13{,}70$ kr per liter.", "Hjemmelaget er billigst per liter, men tar en time. Er du alene en onsdag og har ti minutter, kan posen være et fornuftig kjøp. Er dere fire, er den ikke det."] },
    `Noen ganger er ikke kilo den beste enheten. Du kan sammenligne pris per *porsjon*, per *middag* eller per *kilo fisk* i fiskekaken. Spør hva du egentlig betaler for.

### Baksiden forteller mer enn forsiden
Forsiden er reklame. På baksiden står **ingredienslisten**, med det det er mest av først, og **næringsinnholdet per 100 g**, som gjør ulike pakker sammenlignbare. Er en råvare fremhevet på forsiden, må det stå hvor mange prosent det er av den.`,
    { rad: [{ f: F.vare({ navn: "Havgull fiskekaker", slogan: "Med smak av kysten", bilde: "torsk", slag: "pose", farge: "#2f6f8f", vekt: "500 g", side: "bak", ingredienser: [["fisk", 50], "vann", "potetmel", "melkepulver", "rapsolje", "salt", "løkpulver", "krydder"], allergener: ["fisk", "melk"], naering: { energi: 540, fett: 5, mettet: .6, karbo: 11, sukker: 2, fiber: .5, protein: 9, salt: 1.6 } }), t: "Kjøpt, 45 kr for 500 g" }, { f: F.vare({ navn: "Skolekjøkkenets fiskekaker", slogan: "Laget i dag", bilde: "torsk", slag: "pose", farge: "#7d9a6a", vekt: "750 g", side: "bak", ingredienser: [["sei", 67], "melk", "løk", "potetmel", "rapsolje", "salt"], allergener: ["fisk", "melk"], naering: { energi: 420, fett: 4, mettet: .5, karbo: 4, sukker: 2, fiber: .2, protein: 12, salt: 1 } }), t: "Laget selv, 68 kr for 750 g" }], t: "To slags fiskekaker, begge oppdiktede. Tallene er regnet ut for boka." },
    { eks: "Fiskekakene i posen koster 45 kr for 500 g og har 50 % fisk. De hjemmelagde koster 68 kr for 750 g og har 67 % fisk. Hvilken er billigst?", navn: "Billigst per hva?", los: ["Per kilo kake: Kjøpt $45 : 0{,}5 = 90$ kr. Hjemmelaget $68 : 0{,}75 \\approx 91$ kr. Omtrent likt.", "Fisk i pakken: Kjøpt $0{,}5 \\cdot 500 = 250$ g. Hjemmelaget omtrent 500 g.", "Per kilo fisk: Kjøpt $45 : 0{,}25 = 180$ kr. Hjemmelaget $68 : 0{,}5 = 136$ kr.", "De er like dyre som kaker, men i den kjøpte betaler du mer for mindre fisk. Til gjengjeld slipper du arbeidet."] },
    { regel: "**Nøkkelhullet** står på de sunnere valgene *innenfor samme varegruppe*: mindre salt, sukker og mettet fett, mer fiber og fullkorn. En pizza med Nøkkelhull er sunnere enn mange andre pizzaer. Den er ikke sunnere enn en gulrot, som ikke trenger noe merke.\n\nMatvarer som godteri, brus og kaker kan aldri få det.", navn: "Hva merket sier" },
    `### Å velge for noen andre
I april handler Amina for fru Lorentzen en gang i uka. Hun oppdager fort at det beste valget avhenger av hvem som skal ha maten. Fru Lorentzen er én person, bærer tungt og har lite fryserplass. Storpakningen med best enhetspris er feil vare for henne. En god handler starter med behovet, så prisen, så resten.

Tre vaner hjelper mest: Gå med **liste**. Gå **mett**. Kjøp råvarer du kan bruke i flere retter.`,
    { gjor: "Velg en middag du liker. Finn prisen på tre utgaver: laget fra råvarer, halvferdig og helt ferdig. Regn ut pris per porsjon og skriv ned arbeidstiden. Hva betaler du per spart minutt?", navn: "Hva koster tiden din?" },
    kort({ tittel: "Fiskekaker fra bunnen", porsjoner: 4, tid: "35 min", bilde: F.rett("fiskekaker", { b: 170 }), ting: [[500, "g", "kald seifilet eller hyse"], [1, "ts", "salt"], [1, "stk.", "liten løk"], [2, "ss", "potetmel"], [2, "dl", "kald melk"], [0.5, "ts", "pepper"], [1, "bunt", "gressløk eller dill"], [2, "ss", "rapsolje til steking"]], utstyr: ["hurtigmikser eller stavmikser", "stekepanne", "spiseskje", "glass med kaldt vann"], steg: ["Skjær fisken i biter. Frossen fisk skal være tint, men fortsatt kald.", "Kjør fisk og salt til en seig farse. Det tar et halvt minutt. Saltet løser proteinet i fisken, og det er det som holder kakene sammen.", "Ha i løk og potetmel, og kjør kort. Hell i melken litt etter litt mens maskinen går.", "Rør inn pepper og urter. Stek én liten prøvekake, og smak før du steker resten.", "Dypp skjeen i vann, og form 12 kaker. Stek dem på middels varme i 3–4 minutter på hver side, i to omganger.", "Kjenn etter: Kakene er faste og spretter tilbake når de er ferdige."], tips: "Alt må være kaldt. Blir farsen varm, slipper den vannet, og kakene blir grynete." }),
    sjekk("Fiskekakene", "de er gylne, faste i midten og ikke lenger gjennomsiktige når du deler en.", "revet gulrot, karri eller sitronskall i farsen. Uten melk: bruk kaldt vann eller havredrikk. Server med kokte poteter og råkost.", "*Farsen er løs:* for lite salt eller for varm. Sett den kaldt i ti minutter, og rør inn 1 ss potetmel. *Kakene er seige:* for mye mel.")
  ],
  oppg: [
    { grad: 1, sp: "Regn ut enhetsprisen: a) 400 g pasta til 14 kr b) 1,5 kg havregryn til 25,50 kr c) 250 g ost til 40 kr.", svar: "a) $14 : 0{,}4 = 35$ kr per kg b) $25{,}50 : 1{,}5 = 17$ kr per kg c) $40 : 0{,}25 = 160$ kr per kg" },
    { grad: 2, sp: "«Tre brokkoli for to» koster 50 kr. Én koster 25 kr. Du bor alene og rekker å spise to. Hva sparer du?", svar: "Ingenting. To brokkoli koster 50 kr uansett. Den tredje er gratis, men blir den kastet, har du bare fått mer avfall. Kan du fryse den, er det derimot et godt tilbud." },
    { grad: 3, sp: "To frokostblandinger per 100 g: A har 22 g sukkerarter og 5 g fiber. B har 6 g sukkerarter og 11 g fiber. A har bilde av en fjelltopp og ordet «naturlig». Hvilken passer best til hverdags, og hva gjør du med fjelltoppen?", svar: "B, fordi den har mindre sukker og mer fiber. Fjelltoppen og «naturlig» sier ingenting om innholdet, så dem ser du bort fra." },
    { grad: 4, sp: "Forklar hvorfor varen med best enhetspris ikke alltid er det beste kjøpet. Gi tre ulike eksempler.", svar: "For eksempel: Den store pakka blir ikke brukt opp. Varen har mindre av det du betaler for, som fiskekaker med lite fisk. Den billigste krever tid eller utstyr du ikke har. Den passer ikke til allergien. Den er tung å bære eller tar plass i fryseren." },
    { grad: 4, sp: "Du skal lage en handleliste til en butikk du kjenner, for tre middager til to personer med høyst 250 kroner. Bruk minst to råvarer i mer enn én rett. Skriv også hva du gjør hvis en vare er utsolgt.", svar: "Et godt svar har tre retter, mengder, anslåtte priser med sum under 250 kr, minst to fellesråvarer (for eksempel et kålhode og en boks linser) og en reserve for minst én vare. Listen er sortert slik butikken er bygd opp." },
    { grad: 5, sp: "Lag en veiledning på høyst ti setninger til en som nettopp har flyttet for seg selv: «Slik handler du uten å bli lurt». Hvert råd skal ha en grunn. Hvilket råd er viktigst, og hvilket ville du kuttet hvis du måtte?", svar: "Et godt svar er kort og konkret, og begrunner: for eksempel at enhetspris gjør pakker sammenlignbare, at liste og full mage gir færre innfall, og at baksiden forteller det forsiden ikke gjør. Det velger ett viktigst råd og forklarer hva som taler for et annet." }
  ] },

/* ---------- 3D ---------- */
{ navn: "Påstander om mat", ferd: ["mh10-paastander"], km: "KM13638", antall: [1, 1, 2, 1, 2],
  inn: [
    `E-posten fra Vital Haugbru har et vedlegg. Det er plakaten som skal henge over serveringen.`,
    { f: F.reklame({ slagord: "Energi fra naturen!", vare: "juice", slag: "plakat", merke: "Grønnkraft", pris: 299, farge: "grønn", triks: ["sunn", "kjent", "hast"], vis: true }), t: "Plakaten. Flaska er pulveret rørt ut i vann. Butikken, pulveret og tallene er funnet på for boka." },
    `I e-posten står det mer: *Grønnkraft renser kroppen, gir deg energi og er rikt på jern. 9 av 10 kunder føler seg bedre etter en uke. 100 % naturlig.*

Amina leser høyt. «Er dette sant?»

«Noe av det, sikkert», sier Birgitte. «Finn ut hva.»

Du trenger ikke vite svaret på forhånd når du møter en påstand. Du trenger en **metode**, og den er den samme for pulver, dietter, overskrifter og onkler.`,
    { regel: "1. Hva blir *egentlig* påstått?\n2. Hvem sier det, og hva tjener de på det?\n3. Hva er beviset, og kan jeg finne det?\n4. Hva sier uavhengige kilder?\n5. Hvor sikker kan jeg være?", navn: "Fem spørsmål til en påstand" },
    `### Hva blir egentlig påstått?
Gode reklametekster sier noe som er sant, og lar deg tro noe mer. «Gir deg energi» høres ut som om du blir våken. Men alt med karbohydrat, fett eller protein gir energi. Det gjør en potet også. «Rikt på jern» kan stemme per 100 gram, men hvem spiser 100 gram pulver?`,
    { f: F.vare({ ...GK, side: "bak" }), t: "Baksiden av posen. En dose er 5 g, altså en strøken spiseskje." },
    { eks: "På nettsiden står det at pulveret har 40 mg jern per 100 g. En dose er 5 g. Posen på 150 g koster 299 kr. Kokte linser har 2,4 mg jern per 100 g, og det er omtrent 150 g av dem i en porsjon av gryta. Hva tilfører pulveret?", navn: "Jernet i gryta", los: ["En dose pulver: $40 \\cdot \\frac{5}{100} = 2$ mg jern.", "Linsene i en porsjon: $2{,}4 \\cdot \\frac{150}{100} = 3{,}6$ mg jern. Gryta har altså nesten dobbelt så mye fra før.", "Posen har $150 : 5 = 30$ doser, og $299 : 30 \\approx 10$ kr per dose.", "Til 200 gjester blir det $200 \\cdot 10 = 2000$ kroner i pulver for å legge til mindre enn det linsene gir gratis."] },
    `### Kjenn igjen triksene
Triksene betyr ikke at påstanden er gal. De betyr at du **ikke har fått noe bevis**.`,
    { tab: [["Trikset", "Eksempel", "Spør"], ["ord som høres sunne ut", "«naturlig», «ren»", "Hva betyr ordet her?"], ["tall uten forklaring", "«9 av 10»", "Av hvor mange? Hvem spurte?"], ["enkelthistorien", "«Jeg ble frisk»", "Hva med alle de andre?"], ["fienden", "«Leger vil ikke at …»", "Hvorfor skulle de skjule det?"], ["hastverk", "«Bare i dag»", "Hva skjer hvis jeg venter?"], ["kjent ansikt", "en som er god i sport", "Er hen god på mat?"]], t: "Seks triks og seks spørsmål." },
    `Eskil ringer butikken og spør om «9 av 10». Det viser seg at de har spurt tjue faste kunder som kom inn for å kjøpe mer. De som sluttet etter én pose, ble ikke spurt. Butikken har ikke løyet. Men tallet betyr noe annet enn du tror.

### Det finnes regler
På mat er bare **godkjente helsepåstander** lov. De er forsiktige, for de må kunne vises: «Kalsium er nødvendig for å opprettholde normal beinbygning.» Det er forbudt å si at mat kurerer sykdom. «Renser kroppen» er ingen godkjent påstand. Leveren og nyrene gjør den jobben, også for dem som ikke drikker noe grønt.

Reklame skal dessuten merkes med **reklame** eller **annonse**, så tydelig at du ser det med en gang. Det gjelder også når noen har fått varen gratis mot å vise den fram.

### «Kan» er et godt tegn
Sammenlign to setninger: *Grønnkraft renser kroppen.* Og: *Studien viser en liten sammenheng mellom fullkorn og lavere risiko, men kan ikke alene vise årsaken.* Mange synes den første virker sikrest. Det er omvendt. Den som er åpen om usikkerhet, har som regel undersøkt noe.`,
    { feil: "De skriver «kan ha sammenheng med». Da vet de det ikke, så det er like greit å se bort fra det.", rett: "De forteller hvor sikre de er. Se etter hvor mange studier det gjelder, og om andre har funnet det samme." },
    `### Vær streng med det du liker å høre
Dawid leser at mørk sjokolade er sunt, og foreslår å bytte ut pulveret med det. Det er noe i det: Kakao har stoffer som kan ha en liten gunstig virkning på blodårene. Men sjokolade har også mye sukker og mettet fett. Den er godteri, og det er helt i orden. Vi leter alltid etter støtte for det vi håper på. Det heter **bekreftelsesfellen**, og den fanger lærere, forskere og bokforfattere også.

Klassen stiller de fem spørsmålene til Grønnkraft og skriver svarene i en tabell. Det tar et kvarter.`,
    { tab: [["Påstand", "Dommen"], ["gir energi", "sant, som all mat"], ["rikt på jern", "sant per 100 g, lite per dose"], ["renser kroppen", "ingen godkjent påstand, ingen bevis"], ["9 av 10 føler seg bedre", "20 fornøyde kunder ble spurt"], ["100 % naturlig", "ordet har ingen fast betydning her"]], t: "Klassens dom. Hvetegresset i pulveret gjorde også at alle med cøliaki måtte stå over." },
    { gjor: "Hell samme saft i to like kanner. Sett en lapp med «Fjellbær, økologisk, 89 kr» på den ene og «Saft, 19 kr» på den andre. La ti personer smake og gi poeng fra 1 til 10 for smak. Regn ut snittet for hver, og fortell etterpå hva du gjorde. Hvor mye var lappen verdt?", navn: "Forsøk: Hva koster en lapp?" }
  ],
  oppg: [
    { grad: 1, sp: "Hvilket triks er brukt? a) «Bestill før midnatt!» b) «Legene hater dette rådet.» c) «Jeg sov bedre allerede første natt.» d) «92 % av brukerne merket forskjell.»", svar: "a) hastverk b) fienden c) enkelthistorien d) tall uten forklaring" },
    { grad: 2, sp: "Skriv om påstandene så de bare sier det som kan vises: a) «Havregryn gjør deg frisk.» b) «Denne juicen er full av naturens kraft.»", svar: "For eksempel: a) Havregryn har mye fiber og fullkorn, og et kosthold med mye fullkorn gir lavere risiko for noen sykdommer. b) Juicen er laget av epler og har omtrent 10 g sukkerarter per desiliter." },
    { grad: 3, sp: "Et pulver har 60 mg C-vitamin per 100 g. En dose er 10 g. En paprika på 150 g har 126 mg per 100 g. Sammenlign en dose med en halv paprika.", svar: "Dosen: $60 \\cdot 0{,}1 = 6$ mg. En halv paprika er 75 g: $126 \\cdot 0{,}75 \\approx 95$ mg. Paprikaen gir omtrent seksten ganger så mye." },
    { grad: 3, sp: "Tjue faste kunder sa at de følte seg bedre. Forklar to grunner til at det ikke viser at pulveret virker.", svar: "Bare de som var fornøyde nok til å komme tilbake, ble spurt. De hadde betalt for det og forventet å føle seg bedre. Det fantes heller ingen gruppe uten pulver å sammenligne med. Noen ville følt seg bedre uansett." },
    { grad: 4, sp: "Skriv et høflig svar til Vital Haugbru der klassen sier nei til pulveret, men gjerne vil ha med butikken på noe annet. Begrunn med minst to funn.", svar: "Et godt svar takker, sier tydelig nei, og begrunner saklig: Pulveret inneholder hvete, så gjester med cøliaki ikke kan spise gryta. Påstanden om rensing er ikke godkjent. Jernet per dose er mindre enn det linsene gir. Forslag: Butikken kan låne ut krukker, gi glutenfritt maismel eller stille med folk." },
    { grad: 5, sp: "Finn en påstand om mat i en annonse, en overskrift eller et innlegg. Ta den gjennom de fem spørsmålene, og avslutt med en dom på en skala: sant, delvis sant, ikke vist eller galt. Hva måtte du ha funnet for å endre dommen med ett trinn?", svar: "Vurder deg selv: Er påstanden gjengitt ordrett? Har du skilt det som står, fra det du er ment å tro? Har du funnet minst én uavhengig kilde med navn og dato? Passer dommen til bevisene? Det siste spørsmålet er det viktigste: En dom som ikke kan endres av nye bevis, er bare en mening." }
  ] },

/* ---------- 3E ---------- */
{ navn: "Test deg selv: kapittel 3",
  inn: [
    `### Slik viser du det: å drøfte
«Drøft» er et av de vanligste ordene i oppgaver, og et av dem som oftest blir misforstått. Å drøfte er ikke å si hva du mener. Det er heller ikke å skrive to lister. Å drøfte er å la to sider møtes, så leseren ser hvorfor du lander der du lander.`,
    { tab: [["Del", "Spørsmål", "Lengde"], ["innledning", "Hva er saken, og hvorfor er den vanskelig?", "2–3 setninger"], ["den ene siden", "Hva er det beste argumentet, og hva støtter det?", "ett avsnitt"], ["den andre siden", "Hva svarer de som er uenige?", "ett avsnitt"], ["avveiing", "Når veier det ene tyngst? For hvem?", "ett avsnitt"], ["konklusjon", "Hva mener du, og hva er du usikker på?", "2–3 setninger"]], t: "Et skjelett for en drøfting på én side." },
    `Avveiingen er den delen de fleste hopper over, og den som teller mest. Se på forskjellen:

*Svak:* «Det er både fordeler og ulemper med sponsing. Jeg synes det er greit.»

*Sterk:* «Penger fra en sponsor er greit når giveren ikke bestemmer over innholdet. Her stiller butikken et krav om at pulveret skal i maten, og da må tre gjester med cøliaki stå over. Hadde de bedt om et takk på plakaten, ville jeg svart annerledes.»

Den sterke har en *regel* (når er det greit?), et *faktum* fra saken og en *grense*. Prøv å skrive setninger som begynner med «Hadde …, ville jeg …». De tvinger deg til å veie.

Begynn heller ikke med «I dagens samfunn». Begynn med det som gjør saken vanskelig: «Klassen mangler penger, og noen vil gi dem. Prisen er en logo ved bordenden.» Da vet leseren med en gang hva som står mot hva.

Muntlig gjelder det samme, men kortere. Si hva du mener, gi den beste grunnen, nevn det beste argumentet mot deg, og svar på det. Det tar et halvt minutt, og de fleste stopper etter det første. Den som svarer på motargumentet, viser at hen har tenkt gjennom saken fra begge sider.

### Saken
Etter at klassen sa nei til Grønnkraft, kommer det et nytt tilbud. Det er fra Brunos bruskiosk ved stasjonen, som også er oppdiktet.

*«Hei! Vi gir dere 2 500 kr og 200 bokser Sprutt helt gratis. Vi krever ingenting, men vil gjerne ha en kjøler med logo ved bordenden. Barna elsker det. Hilsen Bruno»*

Klassen diskuterer. Dette er noe av det som blir sagt:
- «2 500 kroner er over en firedel av budsjettet.»
- «Det er barn på festen. Er det ikke forbudt?»
- «Det er ikke forbudt å dele ut brus på en fest. Folk drikker det på 17. mai.»
- «En kjøler med logo er reklame.»
- «Vi kan ta imot brusen og si nei til logoen.»
- «Vann er gratis. Og godt, hvis det er kaldt og har rabarbra i.»

En boks Sprutt er på 33 centiliter og har 10 gram sukker per desiliter. Birgitte legger til to opplysninger: Forbudet fra oktober 2025 gjelder markedsføring av brus og annen usunn mat som er rettet mot dem under 18 år, og det omfatter også sponsing. Det er ikke forbudt å servere brus man har kjøpt selv.`
  ],
  oppg: [
    { grad: 1, sp: "Hvor mye sukker er det i én boks Sprutt?", svar: "33 cl er 3,3 dl. $3{,}3 \\cdot 10 = 33$ g." },
    { grad: 2, sp: "«Barna elsker det.» Hva slags argument er det, og hva sier det om saken?", svar: "Det appellerer til glede og til hva barn ønsker. Det kan være sant, men det sier ingenting om hvorvidt sponsingen er lov eller lurt. Det viser også at tilbudet er tenkt for barn, og det teller når loven skal vurderes." },
    { grad: 3, sp: "Sorter utsagnene fra klassen i fakta, vurderinger og forslag.", svar: "Fakta som kan sjekkes: 2 500 kr er over en firedel av 9 000 (27,8 %, stemmer), det er barn på festen, det er ikke forbudt å dele ut brus på en fest. «En kjøler med logo er reklame» er en vurdering med støtte i regelen. «Er det ikke forbudt?» er et spørsmål. Forslag: ta imot brusen uten logo, og servere kaldt vann med rabarbra." },
    { grad: 3, sp: "Gjesten spør: «Er vann med rabarbra sunt?» Svar i to setninger uten å love for mye.", svar: "For eksempel: «Vann er det beste mot tørsten, og det er uten sukker. Rabarbraen er der for smaken og fargen.»" },
    { grad: 4, sp: "Klassen kan ta imot 2 500 kr og 200 bokser med logo, ta imot boksene uten logo, eller takke nei. Vurder hvert valg ut fra lov, økonomi og hva klassen vil med bordet.", svar: "Med logo: Kjøleren og sponsingen er reklame for brus på en fest med mange under 18, og det kan bryte forbudet. Uten logo: ingen synlig reklame, men gaven er fortsatt sponsing fra en som selger brus, så klassen bør spørre kommunen først. Takke nei: trygt, koster 2 500 kr, og budsjettet på 9 000 kr holder uten. Hva klassen vil: et bord der alle kan være med på det samme, og vann passer til alle." },
    { grad: 5, sp: "Drøft: «Klassen bør ta imot tilbudet fra Brunos bruskiosk.» Skriv omtrent en side etter skjelettet. Bruk opplysningene i saken, og ta med minst én setning som begynner med «Hadde».", svar: "Et godt svar åpner med hvorfor saken er vanskelig (penger mot prinsipp og lov). Det gir det beste argumentet for (budsjettet, glede, ikke forbudt å servere) og mot (sponsing rettet mot barn, sukker, bordet blir en reklameplass). Avveiingen har en regel, for eksempel at gaver er greie når giveren ikke får noe for dem. Eksempel: «Hadde tilbudet kommet fra en grønnsaksbutikk, ville forbudet ikke gjeldt, for frukt og grønt er ikke omfattet.» Konklusjonen følger av avveiingen og sier hva som er usikkert." }
  ] }
  ],
  sam: ["Det er mønsteret over tid som teller for helsa, ikke det enkelte måltidet. Risiko sier noe om grupper, ikke om deg.", "Kunnskap er ikke nok. Tid, pris, reklame og vaner bestemmer også, og derfor deler flere ansvaret.", "Digitale verktøy gir anslag. Se på matvaregruppene først, bruk flere dager, og pass på personvernet.", "Sammenlign enhetspris, og spør hva du egentlig betaler for. Baksiden forteller mer enn forsiden.", "Still fem spørsmål til en påstand: Hva sies? Hvem sier det? Hva er beviset? Hva sier andre? Hvor sikkert er det?", "Den som er åpen om usikkerhet, er ofte mer til å stole på enn den som er skråsikker.", "En drøfting har to sider, en avveiing og en konklusjon som følger av den."] },
]];
function linjeKim() { const d = [["ma", 2], ["ti", 4], ["on", 2], ["to", 5], ["fr", 3], ["lø", 1], ["sø", 4]], H = 190, X = i => 74 + i * 74, Y = v => H - v * 30; return fig(600, 236, seri(7, v => v < 6 ? strek(`M50 ${Y(v)}H580`, S, v ? 1 : 2.2, v ? 'opacity=".2"' : "") + TX(40, Y(v) + 6, v, { s: 17, a: "end", v: 500 }) : "") + d.map(([n, v], i) => R(X(i) - 4, Y(v), 48, v * 30, SALV, 3, 1.8) + TX(X(i) + 20, H + 24, n, { s: 18 })).join("") + strek(`M50 ${Y(3)}H580`, TEGL, 3, 'stroke-dasharray="8 6"') + TX(X(5) + 20, Y(3) - 9, "snitt", { s: 17, f: TEGL, v: 700 }), "Søylediagram med porsjoner frukt og grønt per dag: mandag 2, tirsdag 4, onsdag 2, torsdag 5, fredag 3, lørdag 1, søndag 4. Snittet er 3", 600); }
}
