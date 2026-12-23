/* Samfunnsfag 9, kapittel 5: Samfunnet nå. Her kommer løsningen på tråden (5C). Reglene for hva som er funnet på, står i toppen av samfunn-9.js.
   Tall: SSB 1.1.2026 (987 120 innvandrere = 17,5 %, 238 507 norskfødte med innvandrerforeldre = 4,2 %), SSB tabell 04495 (medieminutter), Barn og medier 2026 (Medietilsynet).
   Løsningen: lykta var styrbordslykta Peder tok med i 1919 -> Lubins åpningsgave 1921 -> inventarliste 2.12.1942 -> auksjon onsdag 10.2.1943 -> Arne tente den 8.5.1945.
   Ester (f. mars 1929) skrev 4.5.1995 (torsdag), døde i 2009. Mappen ble funnet våren 2026. Torsdag 26.11.2026 henger lykta på plassen der nummer 9 sto. Ada er barnebarn av Ester. */
{
const H = BOKER["samfunn-9"].h, { LYS, tl, kasse: K, pil: P } = H;
// Et menneske, mange tilhørigheter
const lag = () => { const L = [["søster", LYS.rod], ["elev i 9B", LYS.bla], ["ternviking", LYS.gronn], ["tamilsk", LYS.oransje], ["keeper", LYS.gul], ["hindu", LYS.lilla], ["norsk", LYS.bla], ["bakeglad", LYS.gul]], r = [30, 114, 306, 390]; const p = L.map((l, i) => [i % 2 ? 288 : 92, r[i >> 1]]); return F.svg(380, 420, p.map(([x, y]) => `<path d="M190 210L${x} ${y}" stroke="var(--ink)" stroke-width="2"/>`).join("") + `<circle cx="190" cy="210" r="58" fill="var(--kort)" stroke="var(--ink)" stroke-width="2.6"/>` + tl(190, 210, ["Tharani", "15 år"], { s: 21, v: 800 }) + L.map(([t, f], i) => K(p[i][0] - 84, p[i][1] - 23, 168, 46, t, { f, s: 20 })).join(""), { alt: "Tharani, 15 år, i midten. Rundt henne: " + L.map(l => l[0]).join(", ") + ".", maks: 360 }); };
// Samme sak i tre plattformer
const tre = () => F.svg(640, 270, [["1936", "Avis", ["Redaktøren velger", "Ett innlegg per dag", "Navnet står under"], LYS.gul], ["1972", "Fjernsyn", ["Én kanal", "Alle ser det samme", "Du kan ikke svare"], LYS.oransje], ["2026", "Strømmen", ["Algoritmen velger", "Alle ser noe ulikt", "Svar på to sekunder"], LYS.bla]].map(([a, n, l, f], i) => `<rect x="${8 + i * 212}" y="8" width="200" height="254" rx="10" fill="${f}" stroke="var(--ink)" stroke-width="2.4"/>` + F.tx(108 + i * 212, 44, a, { s: 24, v: 800 }) + F.tx(108 + i * 212, 74, n, { s: 20, v: 700 }) + `<path d="M${28 + i * 212} 90h160" stroke="var(--ink)" stroke-width="1.6"/>` + l.map((t, j) => tl(108 + i * 212, 122 + j * 52, t.length > 17 ? [t.slice(0, t.lastIndexOf(" ", 15)), t.slice(t.lastIndexOf(" ", 15) + 1)] : t, { s: 18, v: 500 })).join("")).join(""), { alt: "1936: avis. Redaktøren velger, ett innlegg per dag, navnet står under. 1972: fjernsyn. Én kanal, alle ser det samme, du kan ikke svare. 2026: strømmen på telefonen. Algoritmen velger, alle ser noe ulikt, svar på to sekunder.", maks: 620 });
// Veien til lykta
const veien = () => { const L = [["1919", "Peder i nr. 5 tar den med i land", LYS.bla], ["1921", "Familien Lubin i nr. 9 får den i gave", LYS.gronn], ["1942", "Den blir skrevet opp i en liste", LYS.graa], ["1943", "Bakeren i nr. 3 kjøper den på auksjon", LYS.oransje], ["1945", "Den blir tent 8. mai", LYS.gul]]; return F.svg(640, L.length * 60 + 6, L.map(([a, t, f], i) => K(8, 6 + i * 60, 86, 44, a, { f, s: 21 }) + F.tx(112, 36 + i * 60, t, { s: 20, a: "start", v: 500 }) + (i < 4 ? P(51, 51 + i * 60, 51, 65 + i * 60, { b: 2.4 }) : "")).join(""), { alt: L.map(x => x[0] + ": " + x[1]).join(". ") + ".", maks: 560 }); };

BOKER["samfunn-9"].mer = [...(BOKER["samfunn-9"].mer || []), () => [
/* ==================== 5 SAMFUNNET NÅ ==================== */
{
  navn: "Samfunnet nå",
  f: H.gate(2026),
  laer: ["Beskrive mangfoldet i Norge med ord og tall som er presise", "Forklare hvordan plattformer former samtalen, og vurdere kilder i strømmen", "Vise hvordan fortellinger om fortiden påvirker hva folk mener og gjør", "Bruke flere kilder til å finne ut hva som har hendt", "Undersøke historien til et sted du kjenner"],
  inn: [
    `Da er vi framme. Hurtigbåten legger til der telegrafen lå. I den gamle smia reparerer de elsykler. Kinoen er blitt bibliotek, og bakeriet er kafé, drevet av Jon Lorentzen på 51. Moren hans, Berit, kommer innom hver dag klokka elleve og sitter ved vinduet.

    Bak kafeen står det en brødkasse med en blomsterpotte i. Foran henger lykta. På plassen mellom biblioteket og sykkelverkstedet er det stativ til tretti sykler.`,
    `I april 2026 flyttet Ternvik Avis inn i mindre lokaler og ga arkivet sitt til biblioteket: 84 esker. Ingen hadde sett gjennom dem. Maiken fra nummer 11 og to andre på niende trinn fikk jobben som arbeidsuke. De skulle bare telle mappene.`,
    { gjor: "Du har nå sett gata fem ganger. Før du leser videre: Legg de fem tegningene ved siden av hverandre, og finn fram adressebøkene. Skriv ned alt du vet om nummer 9 og alt du vet om lykta, i to spalter. Sett strek mellom det som kan henge sammen. Hva er belegg, og hva er gjetning?", navn: "Stopp og let" }
  ],
  del: [
  /* ---------- 5A ---------- */
  { navn: "Hvem er en ternviking?", ferd: ["sf9-mangfold"], km: "KM14707", antall: [1, 1, 1, 1, 1], inn: [
    `I nummer 13 har det bodd folk fra andre steder i hundre og tjue år. I 1910 kom Elen fra en fjord der de snakket samisk. I 1944 kom familiene fra Finnmark, og folk i byen syntes de snakket rart. I 1987 kom en tamilsk familie som hadde flyktet fra krigen på Sri Lanka og fikk arbeid på filetfabrikken. I 2008 kom to brødre fra Polen for å bygge skolen. I 2022 kom Oksana og sønnen Danylo fra Ukraina med hver sin ryggsekk.

    Alle ble spurt om det samme i butikken: Hvor lenge blir dere?`,
    `### Tallene
    Ord som *innvandrer* blir brukt om mye forskjellig i kommentarfelt. Statistisk sentralbyrå må være nøyaktig. En **innvandrer** er i statistikken en som er født i utlandet av utenlandsfødte foreldre og har flyttet til Norge. Barna deres, hvis de er født her, er *norskfødte med innvandrerforeldre*. De har ikke innvandret noe sted.`,
    { tab: [["1. januar 2026", "Antall", "Andel"], ["Innvandrere", "987 120", "17,5 %"], ["Norskfødte med innvandrerforeldre", "238 507", "4,2 %"], ["Resten av befolkningen", "ca. 4,4 millioner", "78,3 %"]], t: "Kilde: SSB. De største gruppene innvandrere kommer fra Polen, Ukraina og Litauen." },
    `Et gjennomsnitt kan skjule mye. Se på forskjellene mellom steder:`,
    { f: H.liggende([["Bydel Stovner, Oslo", 43, FARGE.lilla], ["Træna, Nordland", 32, FARGE.bla], ["Hele landet", 17.5, FARGE.graa], ["Rindal, Trøndelag", 5, FARGE.gronn]], { enhet: " %", nb: 230, alt: "Andel innvandrere: Stovner 43 prosent, Træna 32 prosent, hele landet 17,5 prosent, Rindal 5 prosent." }), t: "Andel innvandrere i 2026. Øya Træna har under 500 innbyggere og mye arbeid i fisk. Kilde: SSB." },
    `### Hvorfor flytter folk?
    Folk kommer for **arbeid**, for å bli gjenforent med **familie**, for å **studere** eller fordi de er på **flukt**. Hvor mange som kommer, og hvorfra, henger sammen med det som skjer i verden og med reglene i Norge. Fra slutten av 1960-årene kom arbeidere blant annet fra Pakistan og Tyrkia. I 1975 innførte Stortinget **innvandringsstopp** for de fleste arbeidere. Da EU ble utvidet i 2004, kunne folk fra Polen og Litauen søke arbeid her. I 2022 startet Russland fullskala krig mot Ukraina, og på ett år økte tallet på ukrainere i Norge med 30 300.

    Hvor mange som bør få komme, hva som skal kreves av dem, og hvilken hjelp de skal få, er noe partiene er uenige om. Det må de få være. Det er forskjell på å diskutere *regler* og å snakke nedsettende om *mennesker*.`,
    { f: lag(), t: "En av dem som bor i nummer 13. Hvem hun er først og fremst, kommer an på hvor hun er, og hvem som spør.", side: true },
    `### Identitet er ikke en kake
    I 8. klasse lærte du at **identitet** er hvem du er og føler at du er. Noen snakker om den som en kake: Er du mer tamilsk, må du være mindre norsk. Mange unge med bakgrunn fra flere land forteller noe annet. De kjenner seg som begge deler samtidig og blir mest slitne av å måtte velge.

    Det finnes også forskjeller *innenfor* alle grupper. To ungdommer på samme skole kan ha samme bakgrunn og være uenige om tro, politikk, kjæreste og musikk. Det er ofte større forskjell på en fiskerfamilie og en advokatfamilie enn på to fiskerfamilier fra hver sin kant av verden.`,
    { eks: "«Vi må ha felles verdier for at et samfunn skal henge sammen.» Er det riktig? Hvor mye må være felles?", los: ["*Det som bør være felles:* loven, språket man møtes i, respekt for at alle er like mye verdt, og måten vi er uenige på.", "*Det som ikke trenger å være det:* mat, tro, klær, høytider, musikk, hvem man heier på.", "*Det vanskelige midtfeltet:* hvor mye foreldre kan bestemme over ungdommer, hva som er høflig, og hvordan man viser respekt. Der er også familier uten innvandrerbakgrunn uenige.", "*Historien advarer:* I fornorskingstiden mente staten at ulikhet i seg selv var et problem. Det kostet mye.", "*Konklusjon:* Et samfunn trenger noe felles. Men den som krever at alt skal være felles, må også si hvem som skal bestemme hva det er."] },
    `### Når det skurrer
    **Integrering** betyr at folk blir med i arbeid, skole og fellesskap uten å måtte gi opp alt sitt eget. Det krever noe av begge parter. Den som kommer, må lære språk og regler. De som bor der, må åpne døra, gi jobbintervju og bli med på foreldremøte.

    I en undersøkelse fra 2012 sendte forskere 1800 oppdiktede jobbsøknader til norske arbeidsgivere. To og to var like gode, den ene med norsk og den andre med pakistansk navn. De med pakistansk navn hadde omtrent 25 prosent mindre sjanse for å bli innkalt til intervju. Johan Heikkilä byttet navn i 1918 av samme grunn.`,
    { snakk: "Hva måtte til for at *du* skulle føle at du hørte til et sted der ingen kjente deg fra før? Lag en liste over tre ting du selv måtte gjøre, og tre ting de andre måtte gjøre." }
  ], oppg: [
    { grad: 1, sp: "Hva kaller SSB disse personene? a) Født i Polen, flyttet til Norge som voksen. b) Født i Tromsø av foreldre fra Sri Lanka. c) Født i Bergen av en mor fra Bergen og en far fra Chile.", svar: "a) Innvandrer. b) Norskfødt med innvandrerforeldre. c) Ingen av delene, for bare den ene av foreldrene er født i utlandet. Personen regnes til resten av befolkningen." },
    { grad: 2, sp: "Træna har 32 prosent innvandrere og under 500 innbyggere. Stovner har 43 prosent og nesten 35 000. a) Hvorfor sier prosenten alene lite om hvor mange det gjelder? b) Finn en grunn til at en liten øy kan ha så høy andel.", svar: "a) 32 prosent av under 500 er rundt 150 personer, mens 43 prosent av nesten 35 000 er omtrent 15 000. b) Fiskeindustrien trenger folk, og på en liten øy skal det ikke mange til før andelen blir høy." },
    { grad: 3, sp: "Rett innlegget slik at det blir presist, men behold skribentens mening om at innvandringen bør være mindre: «22 % av folk i Norge er innvandrere og nesten ingen av dem jobber.»", svar: "For eksempel: «17,5 prosent av innbyggerne i Norge er innvandrere. Regner vi med barna deres som er født her, blir det nesten 22 prosent. Sysselsettingen varierer mye mellom ulike grupper og er i snitt lavere enn i resten av befolkningen. Jeg mener derfor at innvandringen bør være mindre til flere har fått arbeid.» Meningen er den samme, men nå kan andre kontrollere og diskutere den." },
    { grad: 4, sp: "I 1944 kom de evakuerte fra Finnmark til Ternvik, i 2022 kom flyktninger fra Ukraina. Finn to likheter og to forskjeller i hvordan det kan ha vært å komme. Hvem av dem tror du lettest ble en del av byen, og hvorfor?", svar: "Likheter: De hadde mistet hjemmet sitt, de visste ikke hvor lenge de skulle bli, og mange var barn. Forskjeller: De evakuerte var norske borgere, men flere var samiske og kvenske og møtte fordommer. De ukrainske måtte lære norsk, men fikk skole, penger og hjelp av kommunen. Begge konklusjoner kan begrunnes. Et godt svar ser at «norsk» ikke alltid gjorde det lett." },
    { grad: 5, sp: "Kommunen vil lage et skilt ved innkjørselen: «Velkommen til Ternvik – byen der alle er like.» Skriv et bedre forslag, og forklar hva som er problemet med det første.", svar: "Problemet er at folk ikke *er* like, og at «like» kan høres ut som et krav. Det som bør være likt, er rettighetene og verdien. Et forslag kan være: «Ternvik. Folk har kommet hit siden 1880. Kom du også.» Gode svar kan velge andre veier, men skal skille mellom å være *like* og å være *likeverdige*." }
  ] },
  /* ---------- 5B ---------- */
  { navn: "214 kommentarer", ferd: ["sf9-medier"], km: "KM14713 KM14701", antall: [1, 1, 1, 1, 1], inn: [
    { f: F.kilde("Biblioteket sitter på papirer om nummer 9 som de IKKE vil vise oss!! Hvorfor er de så hemmelige? Del før det blir slettet!!", { slag: "nett", tittel: "Du vet du er fra Ternvik når … (gruppe, 3812 medlemmer)", hvem: "Ukjent profil", naar: "tirsdag 28. april 2026 kl. 21.40", tenkt: true }), t: "Innlegget som satte det i gang (laget for øving)." },
    `Det var ikke sant. Biblioteket hadde ikke sagt nei til noen. Maiken hadde funnet en mappe, bibliotekaren hadde bedt henne om å vente med å si noe til de hadde lest den ferdig, og en venn av en venn hadde hørt om det på bussen.

    To døgn senere hadde innlegget 214 kommentarer. Noen skrev at nummer 9 brant i 1951. En annen svarte at det var tyskerne, det visste alle. En tredje mente kommunen ville bygge leiligheter og prøvde å skjule det. Noen kalte bibliotekaren noe hun ikke fortjente. Ingen av de 214 hadde lest papirene. Bare fire spurte om noen hadde det.`,
    `### Plattformen er ikke et tomt rom
    Folk har alltid sladret. Det nye er ikke sladderen, men rommet den foregår i. En **plattform** er et digitalt sted der brukerne lager innholdet. Hvordan stedet er bygd, påvirker hva som blir sagt der.`,
    { f: tre(), t: "Tre rom for samme by. Ingen av dem var perfekt: I 1936 kunne redaktøren kaste innlegget ditt, og i 1972 var det bare NRK som sendte fjernsyn." },
    `Fire ting er verdt å legge merke til:

    - **Algoritmen** er oppskriften som velger hva du ser. Den vet ikke hva som er sant. Den måler hva folk stopper ved, og sinne får folk til å stoppe.
    - **Formatet** former tanken. Får du plass til ti ord og et bilde, blir det plass til en påstand, men ikke til en begrunnelse.
    - **Tallene**, som likerklikk og delinger, ser ut som bevis. De måler oppmerksomhet.
    - **Reglene** er plattformens egne. Et privat selskap bestemmer hva som blir fjernet, og ofte er det vanskelig å få vite hvorfor.`,
    { regel: "Et rom der alle hører sine egne meninger om igjen, kalles et **ekkokammer**. Forskere er uenige om hvor vanlig det er. De fleste møter faktisk folk de er uenige med på nettet. Problemet kan være hvordan de møter dem: som en skjermdump noen ler av.", navn: "Ekkokammer" },
    `### Fra papir til strøm
    I 1991 brukte folk i Norge i snitt 39 minutter hver dag på papiravis. I 2025 var det 7.`,
    `Unge følger med på nyheter, men på andre måter. I undersøkelsen «Barn og medier 2026» svarte 82 prosent av dem mellom 9 og 18 år at de får nyheter fra sosiale medier, 79 prosent fra TV og 53 prosent fra nettaviser. 66 prosent leser aldri papiravis. Og 69 prosent av dem mellom 13 og 18 hadde det siste halve året sett nyheter de mistenkte var falske.`,
    { f: F.utvikling([], { serier: [["Papiravis", [[1991, 39], [2000, 34], [2010, 23], [2020, 10], [2025, 7]], FARGE.rod], ["Internett", [[2000, 18], [2010, 85], [2020, 202], [2025, 272]], FARGE.bla]], b: 600, h: 270 }), t: "Minutter per dag i gjennomsnitt. Internett omfatter alt fra bank til film, også nettaviser. Kilde: SSB, mediebruksundersøkelsen." },
    `    En **redaktørstyrt** avis har en ansvarlig redaktør som kan straffes hvis noe er ulovlig, og som må rette feil. En ukjent profil har ingen av delene. Det betyr ikke at avisen alltid har rett eller at profilen alltid tar feil. Det betyr at du vet hvem du kan klage til.`,
    { eks: "Du ser innlegget om biblioteket. Hva gjør du de neste tre minuttene?", los: ["*Stopp.* Blir du sint? Da er det grunn til å gå saktere.", "*Hvem?* En profil uten navn. Den ble laget i forrige uke og har skrevet tre innlegg.", "*Les sidelengs:* Forlat innlegget. Se på bibliotekets egen side. Der står det at arkivet blir ordnet og åpnes i juni.", "*Finn det opprinnelige:* Hva er det egentlig noen har sett? Ingen i tråden har sett papirene selv.", "*Språket:* Store bokstaver, «hemmelige», «før det blir slettet». Alt dette ber deg handle før du tenker.", "*Så velger du:* La være å dele, eller skriv én rolig linje med lenke. Den hjelper dem som leser uten å skrive."] },
    `### Kan plattformer gjøre samtalen bedre?
    Ja, og det gjør de også. Den samme gruppen skaffet barnevogn og vinterklær til Danylo og moren på en ettermiddag. Ungdommer som aldri ville ha fått et innlegg på trykk i 1936, kan nå nå hele landet. Undertrykte grupper finner hverandre. Protestene om Fosen vokste på sosiale medier.

    Spørsmålet er hva slags regler rommet skal ha, og hvem som skal lage dem: selskapet, staten, eller de som bruker det.`,
    { snakk: "Skriv fem regler for gruppen «Du vet du er fra Ternvik når …». De skal gjøre samtalen bedre uten å gjøre den kjedelig. Hvem skal håndheve dem? Hva mister dere?" }
  ], oppg: [
    { grad: 1, sp: "Forklar kort: a) plattform b) algoritme c) redaktørstyrt avis", svar: "a) Et digitalt sted der brukerne lager innholdet. b) En oppskrift som velger hva hver bruker får se. c) En avis der en ansvarlig redaktør bestemmer hva som blir trykt, og må svare for det." },
    { grad: 2, sp: "Hvorfor kan et innlegg som gjør folk sinte, bli vist til flere enn et innlegg som er riktig? Forklar i tre ledd.", svar: "Algoritmen måler hvor mye folk stopper, svarer og deler. Sinne får mange til å svare med en gang. Da regner systemet innlegget som interessant og viser det til flere, uten å vite om det er sant." },
    { grad: 3, sp: "Skriv én kommentar til innlegget om biblioteket. Den skal være på høyst 40 ord, vennlig, og få flere til å sjekke i stedet for å gjette.", svar: "For eksempel: «Jeg lurer også på nummer 9! På bibliotekets side står det at arkivet blir ordnet nå og åpnes for alle i juni. Kanskje vi kan spørre dem direkte? Er det noen her som har bilder av gata fra 1950-årene?» Den gir en kilde, angriper ingen og ber om noe nyttig." },
    { grad: 4, sp: "Sammenlign avisen i 1936 med strømmen i 2026: Hvem slipper til? Hvem rydder? Hva skjer med feil? Hvilken av dem gir den beste samfunnsdebatten etter din mening?", svar: "I 1936 slapp få til, og redaktøren kunne stenge folk ute, men innlegg hadde navn, og feil kunne rettes på trykk. I 2026 slipper alle til, også de som før ble oversett, men ingen har samlet ansvar, og feil sprer seg fortere enn rettelsen. Begge svar kan forsvares. Et godt svar har et kriterium, for eksempel hvem som blir hørt, eller hvor mye som er sant." },
    { grad: 5, sp: "Bør det være lov å skrive anonymt i lokale grupper på nettet? Drøft med minst to argumenter på hver side, og foreslå en løsning du ville ha stemt for.", svar: "For anonymitet: Folk kan fortelle om mobbing, vold eller feil hos arbeidsgiver uten å bli straffet. Motstand under en okkupasjon er umulig med fullt navn. Mot: Det er lettere å hetse og lyve når ingen vet hvem du er, og falske profiler kan late som de er mange. En løsning kan være at den som driver gruppen, vet hvem som skriver, men at navnet kan skjules for andre når det er en grunn til det." }
  ] },
  /* ---------- 5C ---------- */
  { navn: "Mappen som ikke ble brukt", ferd: ["sf9-historiebruk"], km: "KM14700", antall: [1, 1, 1, 1, 1], inn: [
    `Mappen lå i eske 61. Noen hadde skrevet «Ikke brukt» på den med blyant. Inni lå det fem papirer. Tirsdag 2. juni 2026 la biblioteket dem fram på et bord der filmlerretet en gang hang, og alle som ville, kunne komme og lese. Førti personer gjorde det.

    Her er de. Les dem i den rekkefølgen du vil.`,
    { f: H.dokument([["Fortegnelse over varer og inventar", 24, 700], ["H. Lubins forretning, Strandgt. 9, Ternvik", 20, 600], ["Optatt 2. desember 1942", 20, 500], ["-"], ["Arbeidsbukser", 20, 500, "start", "61 stk."], ["Kåpestoff", 20, 500, "start", "214 m"], ["Barnesko, ulike størrelser", 20, 500, "start", "38 par"], ["Kasseapparat", 20, 500, "start", "1 stk."], ["Krakker", 20, 500, "start", "2 stk."], ["Lykt, grønn, over dør", 20, 500, "start", "1 stk."], ["-"], ["Optalt av to mann. Tid: 9 timer", 19, 500]], { alt: "Fortegnelse over varer og inventar i H. Lubins forretning, Strandgata 9, tatt opp 2. desember 1942: 61 arbeidsbukser, 214 meter kåpestoff, 38 par barnesko, 1 kasseapparat, 2 krakker, 1 grønn lykt over dør. Opptalt av to mann. Tid: 9 timer.", maks: 400 }), t: "Papir 1 (laget for øving)." },
    { f: H.dokument([["Auksjon i Folkets Hus, Ternvik", 24, 700], ["onsdag 10. februar 1943 kl. 11", 20, 500], ["-"], ["Nr. 88", 20, 700, "start"], ["1 lykt, 2 krakker", 20, 500, "start", "kr 11,00"], ["Kjøper: A. Lorentzen, baker", 20, 500, "start"], ["-"], ["Betalt. Lensmannen i Ternvik", 20, 500]], { alt: "Kvittering fra auksjon i Folkets Hus i Ternvik onsdag 10. februar 1943 klokka 11. Nummer 88: 1 lykt, 2 krakker, 11 kroner. Kjøper: A. Lorentzen, baker. Betalt. Lensmannen i Ternvik.", maks: 420 }), t: "Papir 2 (laget for øving)." },
    { les: "Papir 3", tekst: `Side 44 i *Ternvik by 50 år* fra 1955. I komiteen satt blant andre baker A. Lorentzen.

    «Strandgaten har alltid vært byens hjerte. Under krigen var det trange kår. I 1942 ble forretningen i nr. 9 nedlagt. Ved frigjøringen samlet byen seg under den grønne lykten hos baker Lorentzen, og den er siden blitt et kjært symbol på vårt samhold.»`, av: "Laget for øving" },
    { les: "Papir 4", tekst: `Göteborg, 4. mai 1995

    Til redaktøren

    Jeg har fått vite at dere skal skrive om den grønne lykten til femtiårsdagen. Da er det noe jeg vil fortelle.

    Jeg var i Ternvik i august 1945. Mor ville ikke, så jeg reiste alene. Jeg var seksten. Det bodde folk i huset vårt, og det hang klær til tørk utenfor.

    Lykten hang over bakerdøren. Far fikk den av losen den dagen han åpnet butikken. Den hadde hengt på en skute. Når den lyste, var det åpent, det visste alle. Jeg pusset glasset på lørdager og fikk ti øre.

    Jeg gikk inn og kjøpte et brød. Bakeren kjente meg igjen. Han ville ikke ha betalt, men jeg la pengene på disken. Ingen av oss sa noe om lykten.

    Jeg ber ikke om å få den tilbake. Jeg vil bare at det skal stå et sted hvor den hang først.

    Ester Lubin`, av: "Laget for øving" },
    `Papir 5 er konvolutten brevet kom i. Bakpå står det med blyant: «Plassmangel. Ring henne? 9/5.»`,
    { tenk: "Før du leser videre: Skriv ned hva som hendte med lykta fra 1919 til 1945, i rekkefølge. Hvilke av opplysningene finnes i mer enn én kilde? Husk at boka har gitt deg flere spor enn de fem papirene.", svar: "1919: Peder tok med seg styrbordslykta fra en skute som skulle hugges (kapittel 1). Styrbordslykter er grønne. 1921: Lubin fikk den av losen, altså Peder, da han åpnet (brevet). 1936: Den hang over døra i nummer 9 (tegningen, og annonsen: «Se efter lykten»). 1942: skrevet opp (lista). 1943: kjøpt av Arne Lorentzen (kvitteringen). 1945: tent over døra i nummer 3. At den hang i nummer 9, går fram av tre uavhengige kilder: annonsen, lista og brevet. Tegningen fra 1936 viser det også." },
    `### Det alle kunne ha sett
    Ingen har løyet om Grønnlykta. Den ble tent 8. mai 1945 etter fem år med blending. Det var forbudt, og så var det lov. Fortellingen om lykta er sann. Den mangler bare begynnelsen.

    Heller ikke huset er noen gåte. Det sto der til lenge etter krigen. Rosa solgte det til kommunen i 1947, og i 1958 ble det revet fordi bilene trengte plass.`,
    { f: veien(), t: "Lyktas vei gjennom gata: fra nummer 5 til 9 til 3." },
    `Det som skjedde i nummer 9, skjedde over hele landet. Da jødene ble arrestert høsten 1942, vedtok Quislings regjering at alt de eide, skulle tilfalle staten. Eiendelene til omtrent 2000 mennesker ble ført opp i 1053 slike boer. I Tønsberg telte en revisor opp hver eneste vare i klesbutikken til familien Plesansky 3. november. I februar 1943 ble møbler og inventar fra seks jødiske hjem i Vestfold solgt på auksjon i lokalene til en roklubb. Byens faste auksjonsfirmaer sa nei til oppdraget. Lensmenn gjorde det i stedet. Isak, Rosa, Sem og Mina Plesansky var alt drept. Bernhard, den eldste sønnen, hadde flyktet. Han var 21 år da han kom tilbake i 1945 og var den eneste som levde.

    Etter krigen fikk de som hadde overlevd, bare igjen en del. Boene måtte blant annet betale for sin egen avvikling. Først i 1999 vedtok Stortinget et oppgjør.`,
    { eks: "Var Arne Lorentzen en helt eller en som tjente på uretten?", los: ["*Belegg for det første:* Han delte ut illegale aviser og kunne ha mistet livet på det. (Kapittel 2)", "*Belegg for det andre:* Han kjøpte noe som var tatt fra naboen, for 11 kroner. Han satt i komiteen da det ble trykt at forretningen «ble nedlagt». (Papir 2 og 3)", "*Det vi ikke vet:* Hvorfor han kjøpte den. Kanskje var den billig. Kanskje ville han ta vare på den til de kom igjen. Men da Ester sto foran disken, sa han ingenting.", "*Det vi kan si:* Han ville ikke ha betalt for brødet. Det tyder på at noe plaget ham.", "*Konklusjon:* Begge deler er sant, og de opphever ikke hverandre. Spørsmålet «helt eller skurk» er for lite for et menneske. Et bedre spørsmål er: Hva gjorde han, når, og hva kunne han ha gjort i stedet?"] },
    `### Hva fortellinger gjør
    Å bruke fortiden til noe i nåtiden kalles **historiebruk**. Vi gjør det alle sammen: i taler, statuer, filmer, bursdager og krangler. Det er ikke galt. Men et valg av hva vi husker, er også et valg av hva vi ikke husker.

    I mange år var den vanlige norske krigsfortellingen om samhold og gutta på skauen. Den var bygd på sanne hendelser, og den hjalp et fattig land med å bygge seg opp. Samtidig gjorde den at Samuel Steinmann ikke ble trodd, at krigsbarn skammet seg, og at ingen spurte hva de naboene som var borte, hadde eid.

    Fortellinger kan endres. Fra 2010 er det lagt ned over 700 **snublesteiner** i Norge, små messingplater i fortauet foran huset der noen bodde før de ble deportert. Du må bøye hodet for å lese navnet.`,
    { f: H.dokument([["I 1942 ble forretningen i nr. 9 nedlagt.", 23, 600]], { alt: "Setningen: I 1942 ble forretningen i nr. 9 nedlagt.", maks: 520 }), t: "Setningen fra 1955. Alle ordene er riktige. Hvem gjorde det?" },
    `### Torsdag 26. november 2026
    Ingen er enige om hva som skal skje med lykta nå. Jon Lorentzen sa først at den måtte bort, og så at den måtte bli. Noen synes at byen graver i noe som gjør vondt til ingen nytte. Andre synes det er på tide. Berit sa at hun har stått bakerst hver 8. mai i hele sitt liv, fordi hun ikke visste om festen gjaldt henne, og at hun nå vet at hun ikke var den eneste.

    Ester døde i 2009. Barnebarnet Ada kom med toget og hurtigbåten. Hun sa at familien ikke vil ha lykta. Hun ville bare se den.

    De ble enige om én kveld. Klokka fire om ettermiddagen er det stummende mørkt i Ternvik i slutten av november. Maikens far hadde sveiset en stolpe, og den sto mellom biblioteket og sykkelverkstedet, der det ikke har stått noe hus siden 1958. Folk hadde slått av lyset i vinduene. Berit skrudde på bryteren, for det var hun som kjente den best.

    I 81 år hadde lykta bare vært tent når det var lyst ute. Nå så de for første gang hvor langt den rakk.`,
    { snakk: "Kommunestyret skal bestemme hvor lykta skal henge til våren. Hva mener du? Tenk på Ada, Jon, Berit, skoleklassene som skal tegne den, og dem som aldri fikk en nabo i nummer 9." }
  ], oppg: [
    { grad: 1, sp: "Hvilket papir forteller oss det? a) hva lykta kostet b) hvem som pusset den c) hvilken farge den hadde, skrevet ned i 1942 d) at noen i avisen hadde lest brevet", svar: "a) Papir 2, kvitteringen b) Papir 4, brevet c) Papir 1, lista d) Papir 5, konvolutten" },
    { grad: 2, sp: "Tre ting ble sagt om nummer 9 i byen: at det brant, at tyskerne rev det, og at det aldri hadde stått noe der. Vis med belegg fra tegningene, adressebøkene og teksten at alle tre er feil. Hvem eide tomta i 1972?", svar: "Huset står på tegningene fra 1905, 1936 og 1946 og i adressebøkene fra 1906, 1936 og 1946, så det har stått noe der, og det sto der etter krigen. Da kan ikke tyskerne ha revet det. Teksten sier at huset ble revet i 1958 for å gi plass til biler, så det brant heller ikke. I 1972 var tomta parkeringsplass, og kommunen eide den." },
    { grad: 3, sp: "Skriv om setningen «I 1942 ble forretningen i nr. 9 nedlagt.» så den blir både sann og fullstendig. Bruk høyst 40 ord, og si hvem som gjorde hva.", svar: "For eksempel: «Politiet arresterte Herman og David Lubin i 1941 fordi de var jøder. Rosa og Ester flyktet i 1942. Staten tok alt de eide, og lensmannen solgte det på auksjon i Folkets Hus. Folk i byen kjøpte.» Pass på å skille mellom Herman og David, som ble deportert, og Rosa og Ester, som kom seg over grensen." },
    { grad: 4, sp: "Avisen skrev «Plassmangel» i 1995. Var det grunnen? Finn to andre mulige forklaringer, og si hva slags kilder som kunne ha avgjort det. Hvorfor bør vi være forsiktige med å kalle det en dekkoperasjon?", svar: "Andre forklaringer: Redaktøren ville ikke ødelegge jubileet eller såre familien Lorentzen, eller han ville kontrollere opplysningene og glemte det. «Ring henne?» tyder på at noen var i tvil. Kilder kunne være telefonnotater, avisen fra 8. mai 1995 og samtaler med dem som arbeidet der. Vi bør være forsiktige fordi vi vet *at* brevet ikke ble trykt, men ikke *hvorfor*. Og de kastet det ikke." },
    { grad: 5, sp: "Skriv skiltet som skal henge ved lykta. Høyst 60 ord. Det skal være sant, det skal kunne leses av en tiåring, og verken Ada eller Berit skal måtte se bort. Forklar etterpå hva du valgte å utelate, og hvorfor.", svar: "Et godt skilt nevner familien Lubin med navn, sier hvem som gjorde hva, og lar også 8. mai stå. For eksempel: «Denne lykta hang over butikken til Herman og Rosa Lubin og barna David og Ester, her i nummer 9. I 1942 ble de forfulgt fordi de var jøder. Herman og David ble deportert og kom aldri hjem. Tingene deres ble solgt til naboene. Bakeren kjøpte lykta. Han tente den 8. mai 1945.» Begrunnelsen skal vise at det å utelate også er et valg." }
  ] },
  /* ---------- 5D ---------- */
  { navn: "Din egen gate", km: "KM14698", inn: [
    `Strandgata finnes ikke. Din gate finnes. Et sted i den er det et hus, et navn eller et tomrom ingen har spurt om. Dette siste delkapitlet er en oppskrift på hvordan du kan finne det.`,
    `### Fra lurer på til spørsmål
    Begynn med noe du kan *se*: et rart navn på en vei, en trapp som ikke fører noe sted, et årstall over en dør. Lag så en **problemstilling**, et spørsmål som kan undersøkes. «Alt om sentrum før i tiden» er for stort. «Hvem drev butikkene i Storgata 1 til 20 i 1950, og hva er de brukt til i dag?» er passe.

    Skriv ned en **hypotese**, det du tror er svaret, før du starter. Da kan du etterpå se om du tok feil. Det er ofte det mest interessante.`,
    { tab: [["Kilde", "Hva den kan gi", "Hvor?"], ["Folketellinger 1801–1920", "Navn, alder, yrke, fødested", "digitalarkivet.no"], ["Adressebøker og aviser", "Butikker, annonser, hendelser", "nb.no og biblioteket"], ["Gamle flybilder og kart", "Hva som sto hvor", "norgeibilder.no"], ["Lokalhistoriske lag", "Bilder og folk som vet", "Ring dem. De svarer"], ["Folk du kjenner", "Det ingen skrev ned", "Spør pent, og spør nå"]], t: "Fem steder å begynne. Folketellinger blir åpne for alle etter hundre år. Den fra 1920 kom i 2020." },
    `### Å snakke med folk
    Et **intervju** gir deg ting papiret ikke har. Forbered åpne spørsmål, slike som ikke kan besvares med ja eller nei. «Hva luktet det i butikken?» er bedre enn «Var det en fin butikk?». Spør om lov til å ta opp. Vent litt etter hvert svar, for det beste kommer ofte i pausen.

    Du har også et ansvar. Fortell hva du skal bruke svarene til. Skriv ikke navn på levende mennesker uten at de har sagt ja. Oppdager du noe som kan gjøre vondt for noen, som en straffesak eller et skjult slektskap, snakker du med læreren før du gjør noe mer. Maiken gikk til bibliotekaren med mappen. Det var riktig, selv om det førte til bråk.`,
    { eks: "Problemstilling: *Hvorfor heter det Tyskerbrygga når ingen i bygda vet hvorfor?* Lag en plan for tre skoletimer.", los: ["*Hypotese:* Den ble bygd under krigen.", "*Time 1:* Søk i nb.no på navnet, og se på det eldste kartet dere finner. Når dukker navnet opp første gang? Står det på et kart fra 1905, er hypotesen feil.", "*Time 2:* Ring historielaget. Spør to eldre som ikke kjenner hverandre. Er de enige uten å ha snakket sammen, er det sterkere.", "*Time 3:* Skriv hva dere vet, hva dere tror, og hva dere ikke fant ut. Vis kildene.", "*Et mulig svar:* Navnet er fra 1600-tallet, da tyske kjøpmenn handlet fisk. Da er alle i bygda enige om noe som er galt. (Eksemplet er laget for øving.)"] },
    { regel: "«Vi fant ikke ut av det» er et resultat. Skriv hvor dere lette, så slipper nestemann å begynne på nytt. Slik blir kunnskap til: noen gir fra seg en eske.", navn: "Når du ikke finner svaret" },
    `### Hva historien kan lære oss
    Noen sier at vi må lære av historien for at den ikke skal gjenta seg. Helt lik blir den aldri. Det kommer ikke et 1933 til. Men mønstrene kommer igjen, og nå kan du noen av dem: at frihet forsvinner i små steg. At vennlige ord kan dekke over tvang. At sinne er lett å selge. At mange små nei kan stanse noe stort. Og at den samme personen kan være modig på torsdag og tie på fredag.

    Det viktigste ordet i denne boka er kanskje *kunne*. Det kunne ha gått annerledes. Noen hadde et valg, og noen har det nå.`,
    `### Test deg selv
    Oppgavene under dekker hele boka. Svar uten å bla. Sjekk i fasiten, og les det delkapitlet der du bommet. Bokstaven og tallet i parentes viser hvor stoffet står.`
  ], oppg: [
    { grad: 1, sp: "Sett riktig årstall til hver hendelse: *folketrygden, lærerstriden, kvinnenes underskrifter, Verdenserklæringen, kriseforliket.* Årene er 1905, 1935, 1942, 1948 og 1967. (1B, 2B, 2D, 4A, 4B)", svar: "Folketrygden 1967, lærerstriden 1942, kvinnenes underskrifter 1905, Verdenserklæringen 1948, kriseforliket 1935." },
    { grad: 1, sp: "Hva er forskjellen på en langsiktig årsak og en utløsende årsak? Gi ett eksempel fra 1914. (1C)", svar: "En langsiktig årsak gjør hendelsen mulig over tid, for eksempel alliansene. En utløsende årsak setter den i gang, for eksempel skuddene i Sarajevo." },
    { grad: 2, sp: "Nevn tre grep i propaganda, og forklar hvorfor hvert av dem virker. (2B)", svar: "For eksempel: syndebukk (gir et enkelt svar og en å være sint på), gjentakelse (det kjente føles sant) og store følelser (vi handler før vi tenker)." },
    { grad: 2, sp: "Forklar *assimilering* og *integrering*, og hvorfor forskjellen betyr noe. (3C, 5A)", svar: "Assimilering vil si at minoriteten gir opp sitt eget og blir lik flertallet. Integrering vil si at man blir med i samfunnet og kan beholde språk og kultur. Det første krever alt av den ene parten, det andre noe av begge." },
    { grad: 3, sp: "Lag en tidslinje over demokratiet i Norge med seks hendelser fra boka. Minst én skal være et tilbakeslag.", svar: "For eksempel: 1884 parlamentarisme, 1898 alle menn, 1913 alle kvinner, 1919 også fattige, 1940 alle partier unntatt NS forbudt (tilbakeslag), 1945 folkestyret tilbake, 1989 Sametinget." },
    { grad: 3, sp: "En elev skriver: «Oljen gjorde at Norge fikk råd til folketrygden.» Rett setningen, og forklar feilen med to årstall. (4B, 4C)", svar: "Folketrygden kom i 1967. Ekofisk ble funnet i 1969, og inntektene kom på 1970-tallet. Velferdsstaten ble altså bygd før oljen, med skatt fra et arbeidsliv i vekst. Oljen gjorde det lettere å bygge den ut senere." },
    { grad: 4, sp: "Finn én person eller gruppe fra boka som kjempet *for* noe, og én som sto *imot* noe. Sammenlign midlene de brukte. Hvilke forhold rundt dem gjorde at det virket eller ikke virket?", svar: "For eksempel kvinnene i 1905 og lærerne i 1942. Begge brukte mange like, små handlinger: underskrifter og brev. Kvinnene arbeidet lovlig i et demokrati og kunne vente på neste valg. Lærerne risikerte leir. Begge lyktes fordi de var organisert på forhånd og var for mange til å bli oversett." },
    { grad: 5, sp: "«Vanlige folk kan ikke gjøre noe med historien.» Skriv en tekst på 200–300 ord der du drøfter påstanden. Bruk minst tre eksempler fra ulike kapitler, og ta med ett som taler imot ditt eget syn.", svar: "Et godt svar har en klar mening, tre presise eksempler med årstall og en ærlig motstemme. For påstanden taler at soldatene i 1914 ikke bestemte noe, og at Alta-aksjonen tapte kampen om elva. Mot taler underskriftene i 1905, lærerne i 1942, barna fra barnehjemmet og Sametinget. En moden konklusjon kan være at folk sjelden velger forholdene, men ofte har et valg innenfor dem, og at det gjelder begge veier: også den som bare skrev lista, var med." }
  ] }
  ],
  sam: ["17,5 prosent av innbyggerne i Norge var innvandrere ved starten av 2026. Alle grupper har store forskjeller innad.", "Plattformer former samtalen med algoritmer, format, tall og egne regler. Oppmerksomhet er ikke det samme som sannhet.", "Når du møter en påstand: Stopp, finn avsenderen, les sidelengs og finn det opprinnelige.", "Historiebruk er å bruke fortiden i nåtiden. En sann fortelling kan mangle noe viktig.", "Se etter hvem som handler i en setning. «Ble nedlagt» skjuler hvem som gjorde det.", "Du kan undersøke stedet du bor på, med problemstilling, flere kilder og respekt for dem det gjelder."],
  samf: H.november()
}
]];
}
