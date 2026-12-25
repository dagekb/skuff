/* Biologi 2, kapittel 4. Å lese og endre arvestoff. Lovtekst fra Lovdata, lest i desember 2026 (genteknologiloven sist endret 1. oktober 2025, bioteknologiloven likeså). Bioteknologirådets uttalelse 1. juni 2026, forordning (EU) 2026/1388, Miljødirektoratets avslag 29. mai 2024 om steril laks. eDNA fra Rusch m.fl. 2018, sporing av rømt laks fra Havforskningsinstituttet, gamle skjell fra Johnston m.fl. 2013. Gytegropen og fiskene i gelen er laget for boka. Tegnesakene kommer fra biologi-2.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, BRUN, MORK, HVIT, HAV, JORD, SERIF, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, blande, lapper, diagram, soyler, skjell, skjellfig, konvolutt, KFELT, stengtkart } = BOKER["biologi-2"].v;
const BF = { A: "#3f8a57", C: "#2d6db3", G: "#c48a14", T: "#c4402f", U: "#c4402f" };
const ecori = () => { const l = (x, y, t, kl) => [...t].map((b, i) => R(x + i * 38, y, 34, 34, blande(BF[b].slice(1), "ffffff", .72), 4, 1.6) + TX(x + i * 38 + 17, y + 24, b, { s: 19 })).join(""), u = (y, X, a, b) => l(X, y, a) + l(X, y + 40, b); return fig(640, 238, TX(2, 26, "5′", { s: 17, a: "start" }) + TX(2, 66, "3′", { s: 17, a: "start" }) + u(2, 110, "CAGAATTCTG", "GTCTTAAGAC") + strek("M222 -2V39H376V80", ROD, 3.2, 'stroke-dasharray="7 5"') + TX(516, 44, "her klippes det", { s: 17, a: "start", f: ROD }) + pil(300, 90, 300, 120) + l(30, 130, "CAG") + l(30, 170, "GTCTTAA") + l(340 + 38 * 0, 130, "AATTCTG") + l(340 + 38 * 4, 170, "GAC") + TX(163, 228, "klebrig ende", { s: 17, v: 500 }) + TX(420, 192, "klebrig ende", { s: 17, v: 500 }), "Dobbelttrådet DNA med rekkefølgen GAATTC. Enzymet klipper mellom G og A på begge trådene, slik at det blir fire utstikkende baser, AATT, på hver bit", 620); };
const krom = (y, navn, midt) => { const B = 52, X = i => 178 + i * B, topp = (x, b, h) => { let d = ""; for (let i = -20; i <= 20; i++) d += `${i > -20 ? "L" : "M"}${rd(x + i * 1.6)} ${rd(y + 78 - h * Math.exp(-(i * i) / 60))}`; return strek(d, BF[b], 2.6); }; return TX(4, y + 50, navn, { s: 18, a: "start" }) + [..."GTAxGGTC"].map((b, i) => b === "x" ? midt.map((m, j) => topp(X(i) + (midt.length > 1 ? j * 5 - 2 : 0), m, midt.length > 1 ? 38 - j * 6 : 62)).join("") + TX(X(i), y + 98, midt.join("/"), { s: 18 }) : topp(X(i), b, 56 + (i * 37 % 11)) + TX(X(i), y + 98, b, { s: 18, f: BF[b] })).join("") + strek(`M150 ${y + 78}H578`, S, 1.4); };
const kromatogram = () => fig(640, 330, R(178 + 3 * 52 - 26, 0, 52, 326, "#ffe9a6", 6, 0) + krom(0, "fisk 1", ["C"]) + krom(108, "fisk 2", ["C", "T"]) + krom(216, "fisk 3", ["T"]), "Tre avlesninger av samme sted i DNA-et, med én topp for hver base. I den merkede posisjonen har fisk 1 en topp for C, fisk 3 en topp for T, og fisk 2 to halvhøye topper oppå hverandre", 600);
const farskap = () => F.gel({ spor: [[500, 400, 300, 200], [440, 300], [480, 360], [380, 250], [300, 250], [440, 380], [300, 480]], navn: ["stige", "mor", "A", "B", "1", "2", "3"], stige: 0 });
const sterilvei = () => { const k = (x, y, b, t, f) => R(x, y, b, 62, f, 8, 2) + TX(x + b / 2, t.includes("\n") ? y + 27 : y + 37, t, { s: 17 }); return fig(640, 236, TX(0, 20, "Genet dnd klippes i det nybefruktede egget", { s: 18, a: "start" }) + k(0, 34, 170, "ingen celler\nblir til rogn/melke", "#f6e2bd") + pil(172, 65, 214, 65) + k(216, 34, 170, "steril laks", "#cfe3d2") + pil(388, 65, 430, 65) + k(432, 34, 206, "rømmer den, får den\ningen avkom", "#cfe3d2") + strek("M0 114H640", S, 1.2, 'stroke-dasharray="5 6" opacity=".5"') + TX(0, 142, "Samme klipp, men egget får låne ferdig mRNA for dnd", { s: 18, a: "start" }) + k(0, 156, 170, "kjønnscellene\noverlever", "#f6e2bd") + pil(172, 187, 214, 187) + k(216, 156, 170, "stamfisk som\nkan gyte", "#f3d3c4") + pil(388, 187, 430, 187) + k(432, 156, 206, "alle ungene arver\nklippet: sterile", "#cfe3d2"), "Øverst: Klippes genet dnd, blir laksen steril. Nederst: Får egget låne mRNA for genet, blir laksen fruktbar, men gir det klipte genet videre, så avkommet blir sterilt", 620); };
BOKER["biologi-2"].mer = [...(BOKER["biologi-2"].mer || []), () => [

/* ==================== 4 GENTEKNOLOGI ==================== */
{ navn: "Genteknologi", f: F.bilde("crispr", { navn: true, anim: false }),
  laer: ["forklare hvordan DNA kopieres, sorteres og leses, og tolke resultatene", "forklare hvordan gener flyttes med plasmider og endres med CRISPR", "gi eksempler på bruk i medisin, matproduksjon og forvaltning", "bruke lovene som gjelder i Norge, og vite hva som er i endring", "drøfte en sak med gode argumenter fra flere sider"],
  inn: [
    `En regnværsnatt ryker en not i en merd. Fisken forsvinner ut i fjorden. Noen uker senere får fiskerne i elva innenfor stor, blank laks med slitte finner. Ingen oppdretter har meldt om rømming.

Fiskerne sender inn skjell. Forskerne tar prøver i merdene i nærheten, leser et knippe steder i DNA-et på hver fisk og sammenligner. I 2015 holdt 16 steder til å si at det meste av den rømte laksen i Oselva ved Molde var av samme stamme som fisken i to av anleggene. De fem andre som var undersøkt, var ikke hovedkilden. I andre saker peker ikke prøvene på noen. Da får ingen skylden.

Å lese arvestoff er blitt hverdag. Å endre det er mulig. I dette kapitlet lærer du hvordan begge deler gjøres, og så kommer det vanskeligste: hva vi *bør* gjøre.`
  ],
  del: [
  { navn: "Kopiere, sortere og lese", ferd: ["bi2-dnaanalyse"], antall: [2, 1, 1, 1, 1], inn: [
    `I en tørr hudrest på et skjell er det DNA fra noen få celler. Det er altfor lite til å måle på. Det første du må gjøre, er å lage mer.

### PCR: kopimaskinen

I 1983 fant Kary Mullis en måte å kopiere ett bestemt stykke DNA på i et lite rør. Metoden heter **PCR** (polymerasekjedereaksjon). Hver runde har tre trinn:

1. **Ca. 95 °C:** Hydrogenbindingene ryker, og trådene skilles.
2. **Ca. 55 °C:** To korte **primere** fester seg, én på hver side av stykket du vil ha.
3. **Ca. 72 °C:** **DNA-polymerase** bygger videre fra primerne.

Så begynner det på nytt. Vanlig polymerase ville blitt ødelagt ved 95 grader. Den som brukes, kommer fra en bakterie som lever i varme kilder.`,
    { f: F.bilde("pcr", { navn: true, anim: false }), t: "Tre temperaturer, om og om igjen. Mengden dobles for hver runde." },
    `Det er *primerne* som bestemmer hva som blir kopiert. Du må altså kjenne litt av rekkefølgen på begge sider. Uten primere som passer, skjer det ingenting. Det er derfor PCR også kan brukes som en test: Lag primere som bare passer til én art. Kommer det kopier, var arten der.`,
    { eks: "Et skjell gir 12 hele kopier av genet du leter etter. Hvor mange har du etter 25 runder hvis alt dobles? Hvor mange blir det hvis hver runde bare øker mengden 1,9 ganger?", navn: "Hvor mye blir det?", los: ["**Dobling:** $12 \\cdot 2^{25} = 12 \\cdot 33\\,554\\,432 \\approx 4{,}0 \\cdot 10^8$.", "**Litt dårligere:** $12 \\cdot 1{,}9^{25} \\approx 1{,}1 \\cdot 10^8$.", "**Sammenlign:** Fem prosent dårligere i hver runde gir litt over en firedel så mye til slutt. Små forskjeller vokser når de gjentas.", "**Derfor:** Skal du bruke PCR til å måle *hvor mye* DNA det var fra starten, må du ha med prøver med kjent mengde i samme kjøring."] },
    `I gamle skjell er DNA-et brutt opp i korte biter. Forskerne velger derfor primere som ligger tett, så stykket er kort. Da er sjansen størst for at det finnes i ett stykke. I en stor test av tørkede skjell, noen av dem 35 år gamle, virket avlesningen på over 97 prosent av stedene.

### Gel: sortere etter lengde

DNA er negativt ladet på grunn av fosfatgruppene. Legger du det i en gel og setter på strøm, trekkes det mot plusspolen. Gelen er som et nett. **Korte biter kommer lengst.** En **stige** med kjente lengder er målestokken.

Mange steder i arvestoffet står en kort bit gjentatt, for eksempel GATA GATA GATA. Hvor mange ganger, varierer fra individ til individ. Slike steder egner seg godt til å skille folk og fisk fra hverandre. Hvert individ har to lengder, én fra mor og én fra far.`,
    { eks: "Egg fra én gytegrop er klekket. Gelen viser ett slikt sted hos moren, en stor hann (A), en dverghann (B) og tre unger. Hvem er faren?", f: farskap(), navn: "Hvem er faren?", los: ["**Finn morens bånd i hver unge først.** Mor har 440 og 300.", "**Unge 1:** 300 fra mor. Det andre, 250, må komme fra faren. Bare B har det.", "**Unge 2:** 440 fra mor og 380 fra B.", "**Unge 3:** 300 fra mor og 480 fra A.", "**Svar:** Begge har befruktet egg. Dverghannen har sneket seg inn mens den store voktet gropen.", "**Hvor sikkert er det?** Her fantes bare to mulige fedre. I en elv med hundrevis kan flere ha samme bånd. Da må du undersøke mange steder."] },
    `### DNA-profil

Stemmer ett sted, betyr det lite. Stemmer 15–20 uavhengige steder, er det i praksis bare eneggede tvillinger som har samme **DNA-profil**. Regelen for sannsynlighet er den du kjenner fra før: Er stedene uavhengige, ganger du.

### Sekvensering: lese bokstavene

I 1977 fant Frederick Sanger en måte å lese rekkefølgen på. Han kopierte en tråd med noen få spesielle nukleotider blandet inn. De stopper kopieringen, og i dag har hver av de fire basene sin egen farge. Resultatet blir biter i alle lengder, og fargen på enden forteller hvilken base som sto der. Sorteres bitene etter lengde, kan rekkefølgen leses rett av.`,
    { f: kromatogram(), t: "Samme sted hos tre fisk. Fisk 2 har arvet C fra den ene og T fra den andre." },
    `Det første menneskegenomet tok over ti år. I dag leser maskiner millioner av korte biter samtidig, og et genom kan være ferdig på omtrent et døgn. En datamaskin legger bitene på plass ved å se hvor de overlapper.

### DNA fra vann

Alle dyr mister celler. I ti liter elvevann er det spor av fisken som svømte forbi. Slikt **miljø-DNA** (eDNA) kan samles på et filter. I Drammensvassdraget har forskere brukt det til å lete etter lakseparasitten *Gyrodactylus salaris* og vertene den lever på. De filtrerte ti liter vann på hvert sted.

eDNA sier at arten er, eller nylig har vært, oppstrøms. Den sier ikke hvor mange, hvor gamle eller hvor friske de er.`,
    { feil: "«PCR-prøven min viste bånd, så arten var der.»", rett: "Sjekk først den **negative kontrollen**, et rør med alt unntatt DNA. Er det bånd der også, er noe forurenset. PCR er så følsom at én celle fra hånden din kan være nok. En positiv kontroll hører også med. Den viser at metoden virket." },
    { tenk: "Et skjell fra 1978 gir ingen bånd for et stykke på 900 basepar, men fint bånd for et på 120. Hva sier det om prøven? Hva ville du gjort?", svar: "DNA-et er der, men er brutt opp i korte biter. Et stykke på 900 er nesten aldri helt. Jeg ville valgt primere som gir korte stykker, og satt sammen flere korte som overlapper hvis jeg trengte å lese et langt område. Jeg ville også hatt med en negativ kontroll, for når det er lite ekte DNA, betyr forurensning mer." }
  ], oppg: [
    { grad: 1, sp: "Hvilken metode passer? Velg mellom PCR, gel, sekvensering og eDNA.\na) finne ut om det er sik i et vann uten å fange fisk\nb) lage mange kopier av et stykke DNA\nc) sortere biter etter lengde\nd) finne rekkefølgen på basene i et gen", svar: "a) eDNA (med PCR)\nb) PCR\nc) gel\nd) sekvensering" },
    { grad: 2, sp: "Sett bitene i rekkefølge fra den som kommer kortest til den som kommer lengst i gelen: 250, 1200, 90, 640. Hvilken pol går de mot, og hvorfor?", svar: "1200, 640, 250, 90. De går mot plusspolen, for fosfatgruppene gjør DNA negativt ladet. Korte biter glir lettere gjennom gelen." },
    { grad: 3, sp: "Et rett DNA-stykke på 2000 basepar klippes av et enzym på to steder: 500 og 1400 basepar fra den ene enden.\na) Hvilke bånd ser du?\nb) Hos et annet individ er det første klippestedet borte på grunn av en mutasjon. Hvilke bånd nå?\nc) Hva ser du hos en som har arvet én av hver?", svar: "a) 500, 900 og 600.\nb) 1400 og 600.\nc) 1400, 900, 600 og 500." },
    { grad: 4, sp: "Et sted på en åker finner politiet en blodprøve. DNA-profilen er lest på fem uavhengige steder. På hvert sted har omtrent 10 % av befolkningen samme type.\na) Hvor stor del av befolkningen passer tilfeldigvis?\nb) Norge har omtrent 5,6 millioner innbyggere. Omtrent hvor mange passer?\nc) Aktor sier: «Det er 99,999 % sikkert at tiltalte er skyldig.» Hva er galt?", svar: "a) $0{,}1^5 = 0{,}00001$, altså 1 av 100 000.\nb) Omtrent 56.\nc) Tallet sier hvor sjelden en *tilfeldig* person passer, ikke hvor sannsynlig det er at tiltalte er skyldig. Finnes det 56 som passer, og vi ikke vet noe annet, er tiltalte bare én av dem. DNA-et sier dessuten hvem blodet kan komme fra, ikke hva personen gjorde. Andre spor må til, og i virkeligheten leser man flere steder." },
    { grad: 5, sp: "En kommune vil finne ut hvor mange laks som gyter i en elv, og vurderer to metoder: eDNA fra vannprøver, eller dykkere som teller. Drøft styrker og svakheter, og foreslå en plan.", svar: "eDNA: billig, kan tas mange steder, forstyrrer ikke fisken, og finner også sjeldne arter. Men mengden DNA avhenger av vannføring, temperatur, hvor fort det brytes ned, og om fisken slipper ut mye (gyting) eller lite. Den skiller dårlig mellom mange små og få store, og sier ikke noe om kjønn, størrelse eller om fisken er rømt.\nDykkere: ser antall, størrelse, ofte kjønn og rømt fisk. Men de overser noen, trenger klart vann og lav vannføring, og det koster tid.\nPlan: dykk i utvalgte, faste strekninger hvert år på samme tid, og ta vannprøver de samme dagene. Da kan man undersøke om eDNA-mengden følger tellingene. Gjør den det over flere år, kan eDNA brukes på strekninger der dykking er vanskelig. Ta flere prøver per sted og ha med negative kontroller." }
  ] },

  { navn: "Klippe og lime", ferd: ["bi2-genteknologi"], antall: [2, 1, 1, 1, 1], inn: [
    `Tidlig på 1980-tallet kom insulinet folk med diabetes tok, fra bukspyttkjertlene til griser og kyr. Det gikk med enorme mengder. I 1982 ble insulin laget av bakterier godkjent. Det var identisk med menneskets eget, for det var laget etter menneskets oppskrift.

Hvordan får man et gen inn i en bakterie?

### Genspleising

Bakterier har ofte små DNA-ringer, **plasmider**, i tillegg til kromosomet. De kan flyttes. Og bakterier har sakser: **Restriksjonsenzymer** klipper DNA ved én bestemt rekkefølge. EcoRI klipper der det står GAATTC, og det klipper skjevt.`,
    { f: ecori(), t: "Les GAATTC på begge trådene. Det er det samme begge veier." },
    `De utstikkende basene kalles **klebrige ender**. Klipper du genet og plasmidet med *samme* enzym, passer endene sammen. **Ligase** limer dem. Så får bakterien ta opp plasmidet, og hver gang den deler seg, kopieres genet med.`,
    { f: F.bilde("plasmid", { navn: true, anim: false }), t: "Bakterien leser menneskegenet og lager insulin. Koden er jo den samme." },
    `Det er én hake. Bakterier kan ikke spleise. Settes hele menneskegenet inn, med introner, blir proteinet feil. Løsningen er å starte med ferdig mRNA og lage DNA av det med enzymet **revers transkriptase**. Slikt DNA heter **cDNA** og er uten introner. Plasmidet må også ha en promotor som bakterien kjenner igjen, og et gen som viser hvilke bakterier som tok det opp.

### CRISPR: klippe ett bestemt sted

Restriksjonsenzymer klipper overalt der rekkefølgen på seks baser finnes. I et genom på tre milliarder er det svært mange steder. Skal du endre ett gen i en levende celle, trenger du noe mer presist.

Bakterier hadde løsningen her også. De lagrer biter av DNA fra virus de har møtt, og bruker dem til å kjenne igjen viruset neste gang. I 2012 viste Emmanuelle Charpentier og Jennifer Doudna at systemet kan stilles inn på hva som helst. De fikk nobelprisen i kjemi i 2020.

Verktøyet har to deler:

- **Guide-RNA**, der omtrent 20 baser passer til stedet du vil endre. Det finner fram.
- **Cas9**, enzymet som klipper begge trådene der guiden sitter.

Resten gjør cellen selv. Den limer endene sammen, ofte med en base for mye eller for lite. Da forskyves leserammen, og genet er **slått av**. Får cellen samtidig en mal med riktig rekkefølge, kan den bruke den i reparasjonen. Da kan en feil **rettes**.`,
    { eks: "Et gen på 900 baser skal slås av. Cellen reparerer kuttet på tre måter: én base borte, tre baser borte, eller én base ekstra. Hvilke av dem slår trolig av genet? Hvor i genet bør man klippe?", navn: "Når virker et klipp?", los: ["**Én borte eller én ekstra:** Leserammen forskyves. Alt etter kuttet blir feil, og det kommer ofte et stoppkodon tidlig. Genet er slått av.", "**Tre borte:** Rammen holder. Proteinet mangler én aminosyre og kan fortsatt virke.", "**Hvor?** Tidlig i genet. Da blir nesten hele proteinet feil. Klipper man mot slutten, kan det meste av proteinet være i orden.", "**Husk:** Dyr har to kopier av hvert gen. Begge må endres. Derfor må man lese DNA-et etterpå og se hva som faktisk skjedde."] },
    `Cas9 kan også klippe på steder som *ligner*. Slike **utilsiktede kutt** må undersøkes før noe tas i bruk.

### Hva brukes det til?

**Medisin.** I november 2023 godkjente britiske myndigheter den første medisinen som bygger på CRISPR, mot sigdcellesykdom og en arvelig blodsykdom til. Stamceller tas ut av pasientens beinmarg, endres og gis tilbake. Bare blodcellene er endret, så det går *ikke* i arv. Behandlingen er tung og svært dyr. Å behandle sykdom ved å endre gener heter **genterapi**.

**Planter.** I mars 2026 gav Miljødirektoratet lov til det første feltforsøket med en genmodifisert plante på de 33 årene genteknologiloven har vart. Det gjelder en potet med gener som gjør den motstandsdyktig mot tørråte, sykdommen bønder sprøyter mest mot.

**Dyr.** En laks med et veksthormon-gen fra kongelaks ble i 2015 det første genmodifiserte dyret som ble godkjent som mat i USA. Selskapet la ned fiskeoppdrettet i desember 2024.`,
    { tab: [["Metode", "Hva endres?", "Nytt DNA utenfra?"], ["Vanlig avl", "tusenvis av gener blandes, vi velger foreldre", "nei"], ["Mutasjonsavl med stråling", "tilfeldige steder, så velger vi", "nei"], ["Genredigering (CRISPR)", "ett valgt sted, av eller rettet", "ofte nei"], ["Genspleising", "ett gen settes inn", "ja. Fra en annen art: **transgen**"]], t: "Fire måter å endre arvestoffet til en art på." },
    `### Kopiere hele dyr

**Kloning** av et dyr betyr å sette kjernen fra en kroppscelle inn i en eggcelle uten kjerne. Klonen får samme kjerne-DNA som dyret kjernen kom fra. Sauen Dolly, født i 1996, var det første pattedyret som ble laget slik av en celle fra et voksent dyr. Hun viste at en ferdig utviklet celle fortsatt har alle genene.

**Stamceller** kan bli til flere celletyper, og brukes for eksempel til å teste medisiner på menneskelige hjerteceller. **mRNA-vaksiner** gir cellene en oppskrift som varer kort tid. Den når aldri inn til DNA-et.`,
    { feil: "«Genterapi gjør at barna mine også blir friske.»", rett: "Når blod- eller muskelceller endres, arves det ikke. Bare endringer i kjønnsceller eller i et nylig befruktet egg går i arv, og det er forbudt hos mennesker i Norge." },
    { tenk: "Hvorfor kan det være lurere å bruke gjær enn bakterier til å lage et protein fra et pattedyr?", svar: "Gjær er en eukaryot, med kjerne og de samme cellerommene som våre celler. Den kan folde proteinet riktig og feste sukker på det, noe mange av våre proteiner trenger for å virke. Bakterier mangler mye av dette, og store proteiner kan klumpe seg. Bakterier vokser til gjengjeld fortere og er billigere." }
  ], oppg: [
    { grad: 1, sp: "Hvilken jobb har hver av disse: restriksjonsenzym, ligase, plasmid, guide-RNA, Cas9?", svar: "Restriksjonsenzym klipper ved en bestemt rekkefølge.\nLigase limer DNA-biter sammen.\nPlasmid frakter genet inn i bakterien.\nGuide-RNA finner fram til riktig sted.\nCas9 klipper der guiden sitter." },
    { grad: 2, sp: "EcoRI klipper mellom G og A i GAATTC. Hvor mange biter blir dette rette stykket klippet i? 5′-TTGAA TTCGG CAGAA TTCAA CCGAA TCC-3′. Hvor mange biter ville det blitt hvis stykket var en ring?", svar: "Mellomrommene er bare satt inn for lesbarheten. GAATTC finnes to steder (GAATCC er ikke det samme). Et rett stykke gir tre biter. En ring gir to." },
    { grad: 3, sp: "En forsker setter inn et gen fra laks i en bakterie, men proteinet blir mye kortere enn i laksen. Gi en forklaring og en løsning.", svar: "Hun har trolig brukt genet slik det står i DNA-et, med introner. Bakterien kan ikke spleise, så ribosomet leser rett inn i et intron, og der kommer det snart et stoppkodon. Løsningen er å lage cDNA fra ferdig mRNA og sette det inn i stedet.\n(En mutasjon under kopieringen kan også gi for tidlig stopp. Sekvenser genet for å sjekke.)" },
    { grad: 4, sp: "En rekkefølge på seks baser finnes i snitt én gang per $4^6$ baser i tilfeldig DNA.\na) Omtrent hvor mange steder klipper et slikt enzym i et genom på 3 milliarder?\nb) Hvor mange steder kan en guide på 20 baser ventes å passe helt?\nc) Hvorfor kan Cas9 likevel klippe feil?", svar: "a) $4^6 = 4096$. $\\frac{3 \\cdot 10^9}{4096} \\approx 730\\,000$ steder.\nb) $4^{20} \\approx 1{,}1 \\cdot 10^{12}$. $\\frac{3 \\cdot 10^9}{1{,}1 \\cdot 10^{12}} \\approx 0{,}003$. Altså i praksis bare der vi vil.\nc) Ekte DNA er ikke tilfeldig: Mange områder er kopier av hverandre, og laksen har dessuten doblet genomet sitt. Cas9 godtar også noen feil i treffet, og steder som ligner på 17 av 20 baser, finnes det mange flere av." },
    { grad: 5, sp: "To bedrifter vil lage torsk som tåler varmere vann. Den ene krysser de torskene som klarer seg best i 16 grader, i seks generasjoner. Den andre finner et gen og endrer én base med CRISPR. Sammenlign metodene når det gjelder tid, presisjon, risiko og hva vi vet om resultatet. Er det rimelig at den ene krever godkjenning og den andre ikke?", svar: "Avl: tar kanskje tjue år, men virker selv om mange gener er med, og vi trenger ikke vite hvilke. Mange andre gener følger med, uten at vi vet det, og innavl er en fare. Fisken har vist at den tåler varmen.\nCRISPR: ett gen, noen få år, presist. Men varmetoleranse styres trolig av mange gener, så én base hjelper kanskje lite. Utilsiktede kutt og uventede virkninger må undersøkes.\nRegler: *For* like regler: Det er egenskapen som kan skade naturen, ikke måten den er laget på. En rømt varmetolerant torsk er den samme uansett. *For* ulike regler: Genredigering kan gi endringer fortere og på steder avl ikke når, og vi har mindre erfaring. Føre var-prinsippet taler for å gå trinnvis.\nEt godt svar tar stilling og sier hvilket argument som veier mest." }
  ] },
  { navn: "Skal vi gjøre det?", ferd: ["bi2-etikk"], antall: [2, 1, 1, 1, 1], inn: [
    `På Havforskningsinstituttet i Matre finnes det laks som aldri blir kjønnsmoden. Forskerne har klippet i genet *dnd* med CRISPR. Uten det dør cellene som skulle blitt til rogn eller melke. Rømmer en slik laks, kan den ikke få avkom med villaksen.

I 2022 kunne de fortelle at fisken vokste og hadde det omtrent som vanlig oppdrettslaks. Så søkte de om å prøve den i en merd i sjøen. Den 29. mai 2024 sa Miljødirektoratet nei.

Hvem hadde rett? Biologien kan si hva som sannsynligvis skjer. Den kan ikke alene si hva vi *bør* gjøre. Til det trenger du fire verktøy.

### 1. Skill fakta fra verdier

Et **faktum** kan undersøkes: «Fisken får ingen avkom.» En **verdi** sier hva som er godt eller riktig: «Vi bør ikke endre dyr for å tjene mer.» De fleste argumenter trenger begge. Når folk er uenige, er det nyttig å spørre: Er vi uenige om *fakta* eller om *verdier*? Fakta kan måles. Verdier må vi snakke om.

### 2. Bruk flere briller

- **Konsekvenser:** Hva blir resultatet, for hvem, og hvor sikkert er det?
- **Plikter og rettigheter:** Er det noe vi aldri bør gjøre, eller noe alle har krav på?
- **Rettferdighet:** Hvem får nytten, og hvem bærer risikoen?
- **Naturens egenverdi:** Har dyr, planter og arter verdi i seg selv, uavhengig av nytten for oss?

### 3. Tenk på det du ikke vet

**Føre var-prinsippet** sier at manglende sikker kunnskap ikke er grunn til å la være å beskytte seg mot alvorlig, varig skade. Tilhengere sier at noen feil ikke kan rettes. Kritikere svarer at det også har en risiko å *la være*, og at ingen ny teknikk kan bevises helt trygg på forhånd.

### 4. Les loven

**Genteknologiloven** gjelder planter, dyr og mikroorganismer. En **GMO** er i loven «en organisme, unntatt mennesker, der genmaterialet er endret på en måte som ikke forekommer ved naturlig formering eller naturlig rekombinasjon». Formålet er at framstilling og bruk skjer «på en etisk og samfunnsmessig forsvarlig måte, i samsvar med prinsippet om bærekraftig utvikling og uten helse- og miljømessige skadevirkninger».`,
    { les: "Genteknologiloven § 10, andre ledd", tekst: "Utsetting av genmodifiserte organismer kan bare godkjennes når det ikke foreligger fare for miljø- og helsemessige skadevirkninger. Ved avgjørelsen skal det dessuten legges vesentlig vekt på om utsettingen har samfunnsmessig nytteverdi og er egnet til å fremme en bærekraftig utvikling.", av: "Lovdata, slik den var i desember 2026" },
    `Kravet om nytte og bærekraft er strengere enn i EU. Høsten 2025 ble det tatt bort for forsøk, men ikke for salg. I juni 2026 delte Bioteknologirådet seg: 10 av 15 medlemmer ville ta bort det norske tillegget helt, 5 ville beholde det.

**Bioteknologiloven** gjelder medisinsk bruk på mennesker. Den skal sikre at bioteknologi brukes «til beste for mennesker i et samfunn der det er plass til alle».`,
    { tab: [["Hvor", "Regel"], ["Bioteknologiloven §\u00a06-\u20602", "Genterapi «kan bare benyttes for behandling av sykdom eller for å hindre at sykdom oppstår»."], ["Bioteknologiloven §\u00a06-\u20602", "Endringer «som går i arv i kjønnsceller er forbudt»."], ["Bioteknologiloven §\u00a05-\u20608", "«Det er forbudt å spørre om genetiske undersøkelser […] har vært utført.» Det gjelder for eksempel arbeidsgiver og forsikring."], ["Bioteknologiloven §\u00a05-\u20607\u00a0a", "Gentester av barn under 16 år er forbudt uten rekvisisjon fra lege."], ["Genteknologiloven § 11 a", "«Det er forbudt å klone virveldyr og krepsdyr.»"]], t: "Noen av reglene. Lover endres: Slå opp på lovdata.no før du bruker dem." },
    `**EU** vedtok i juni 2026 egne regler for noen genredigerte *planter*. De som bare har endringer som også kunne oppstått ved vanlig avl, skal i hovedsak behandles som vanlige planter fra sommeren 2028. Dyr er ikke med. Ved utgangen av 2026 var det ikke avgjort om reglene skal gjelde i Norge.

### Saken: den sterile laksen

Her er argumentene, hvert på sitt beste.`,
    { f: sterilvei(), t: "Øverst er ideen. Nederst er det som må til for å lage mange av dem. Derfor finnes det også fruktbar fisk med klippet." },
    { tab: [["Hvem", "Sterkeste argument"], ["Forskerne", "Genene fra oppdrett er en av de største truslene mot villaksen. Dette stopper dem ved kilden. Fisken får ingen fremmede gener, bare ett av sine egne slått av."], ["Oppdretterne", "Fisk som blir kjønnsmoden, blir lettere syk. Steril fisk kan få det bedre, og næringen gir arbeid langs hele kysten."], ["Miljødirektoratet", "Er bare én av fiskene ikke steril, kan den gi det klipte genet videre. Sannsynligheten er svært lav, men skaden på villaksen kan bli alvorlig og umulig å rette opp."], ["Elveeiere og fiskere", "Lusa blir ikke borte av at laksen er steril. Løser vi ett problem, kan det bli en grunn til å utsette de andre."], ["Dyrevernere", "Vi endrer dyret så det passer til merden, når vi heller kunne endret merden."]], t: "Fem stemmer. Ingen av dem er dumme." },
    { eks: "Miljødirektoratet skrev at det «foreligger fare for miljømessige skadevirkninger, selv om sannsynligheten for at dette kan skje er svært lav». En kritiker svarer: «Da kan ingenting godkjennes.» Hva er de uenige om?", navn: "Finn kjernen i uenigheten", los: ["**Fakta:** Begge er enige om at sannsynligheten er svært lav.", "**Risiko har to deler:** hvor sannsynlig noe er, og hvor ille det blir. Direktoratet legger vekt på det siste, fordi skaden ikke kan rettes.", "**Loven:** Den sier «når det ikke foreligger fare». Spørsmålet er om svært lav sannsynlighet er det samme som ingen fare. Det er et spørsmål om hvordan loven skal leses.", "**Verdier:** Hvor stor sikkerhet skal vi kreve, når det også har en pris å la være? I dag rømmer det *fruktbar* laks hvert år.", "**Kjernen:** De er ikke uenige om biologien. De er uenige om hvor mye usikkerhet vi skal tåle, og hvem som må bevise hva."] },
    `Finnes det en annen vei? Laks kan også bli steril hvis egget utsettes for høyt trykk rett etter befruktningen. Da får den tre kromosomsett og kalles **triploid**. Loven regner ikke det som genmodifisering. Men i 2021 sa Mattilsynet stopp, fordi det ikke lot seg gjøre å dokumentere at fisken har det godt. Den metoden loven er mildest mot, viste seg å være dårligere for fisken.

### Penger

Det er dyrt å utvikle en ny plante eller medisin. Et **patent** gir enerett i en periode, vanligvis 20 år, så den som satser, kan tjene det inn. Uten det ville mye aldri blitt laget. Men eneretten kan gjøre medisiner så dyre at fattige land står uten, og frø så dyre at små bønder blir avhengige av få selskaper. «Hvem eier det?» hører alltid med i drøftingen.`,
    { feil: "«Det er unaturlig, derfor er det galt.»", rett: "Koppevirus er naturlig, og briller er unaturlige. Si heller *hva* ved inngrepet du mener er galt: At det ikke kan angres? At dyret lider? At vi ikke vet nok? Da er det mulig å svare deg." },
    { snakk: "Dere er fem i et råd som skal gi råd om en ny søknad: 300 sterile laks i en lukket tank på land, tømt rett i et renseanlegg. Hvilke av argumentene i tabellen gjelder fortsatt, og hvilke faller bort?" }
  ], oppg: [
    { grad: 1, sp: "Faktum eller verdi?\na) Steril laks hadde like mye omega-3 som vanlig laks.\nb) Vi skylder etterkommerne våre en levende villaks.\nc) Det er galt å ta patent på liv.\nd) I 2024 fant forskerne mer enn 10 % rømt laks i 14 av 196 undersøkte elver.", svar: "a) faktum\nb) verdi\nc) verdi\nd) faktum" },
    { grad: 2, sp: "Hvilken lov gjelder, genteknologiloven eller bioteknologiloven?\na) en potet som tåler tørråte\nb) genterapi mot en blodsykdom\nc) en bakterie som skal rense olje fra jord\nd) testing av arvelig brystkreftrisiko", svar: "a) genteknologiloven\nb) bioteknologiloven\nc) genteknologiloven\nd) bioteknologiloven" },
    { grad: 3, sp: "En nettbutikk vil selge en gentest til en 15-åring som «er nysgjerrig på talent for idrett». Hva sier loven? Gi også en faglig innvending mot testen.", svar: "Bioteknologiloven § 5-7 a forbyr gentester av barn under 16 år uten rekvisisjon fra lege, og også å selge dem.\nFaglig: Idrettslige evner påvirkes av svært mange gener med liten virkning hver, og av trening. Noen få genvarianter sier nesten ingenting om hvem som blir god." },
    { grad: 4, sp: "«Vanlig avl har endret arter i tusenvis av år uten problemer. Derfor er CRISPR trygt.» Finn minst to svakheter i argumentet, og skriv en bedre utgave av det.", svar: "1. Avl har gitt problemer, som hunder med pustevansker og dyr med svake bein.\n2. Selv om det var trygt, følger det ikke at en annen metode er det. CRISPR kan gjøre endringer fortere, flere samtidig og på steder avl ikke når.\n3. «Trygt» er ikke definert: for spiserne, dyret eller naturen?\nBedre: «Både avl og CRISPR endrer gener. Når CRISPR brukes til å gjøre den samme endringen som kan oppstå ved avl, blir organismen like. Da er det egenskapen vi bør vurdere, ikke metoden.»" },
    { grad: 5, sp: "Bør sykehusene behandle alle med sigdcellesykdom med CRISPR-medisin, når behandlingen koster svært mye per pasient? Drøft med minst tre av brillene. Hva må du vite for å avgjøre saken?", svar: "Konsekvenser: Pasienten kan slippe smerter og innleggelser i mange år. De samme pengene kan hjelpe flere andre. Behandlingen er tung, og langtidsvirkningene er lite kjent.\nRettigheter: Alle har krav på nødvendig helsehjelp. En alvorlig sykdom kan ikke avvises bare fordi få har den.\nRettferdighet: Sykdommen er vanligst hos folk med opphav i områder med malaria. De fleste syke bor i land som ikke har råd. Er det rimelig at bare rike land får den?\nMå vite: hvor godt og hvor lenge den virker, hva den gamle behandlingen koster gjennom et liv, hvor mange pasienter det gjelder, om det finnes en stamcellegiver, og om prisen kan forhandles.\nEt godt svar konkluderer og sier hva som ville fått en til å skifte mening." }
  ] },

  { navn: "Test deg selv", km: "KM6302", inn: [
    `Du må kunne tre ting i dette kapitlet: velge riktig verktøy, tolke resultatet og drøfte bruken. Oppgavene blander dem, og ofte må du gjøre alle tre i ett og samme svar.`,
    { tab: [["Spørsmålet", "Verktøyet", "Vanlig felle"], ["Er arten her?", "eDNA og PCR", "forurenset prøve"], ["Er de i slekt?", "mange steder med ulik lengde, gel", "for få steder"], ["Hvilken variant har den?", "sekvensering", "glemmer at det er to kopier"], ["Hva gjør genet?", "slå det av med CRISPR", "kutt på feil sted"], ["Kan vi lage mye av proteinet?", "genspleising i bakterie eller gjær", "introner"]], t: "Fra spørsmål til metode." },
    { eks: "Planlegg hvordan du kan finne ut om et gen har betydning for når laksen blir kjønnsmoden, ut fra et arkiv med tørkede skjell der alder er kjent.", navn: "Fra konvolutt til svar", los: ["**Utvalg:** Velg like mange fisk som var ett år i havet, og som var tre. Ta dem fra flere elver og begge kjønn.", "**DNA:** Skrap av hudrester. Rengjør verktøyet mellom hver fisk. Ha med tomme rør som kontroll.", "**Kopier:** PCR med primere tett rundt stedet, så stykket blir kort.", "**Les:** Sekvenser, og noter to bokstaver for hver fisk.", "**Tell:** Lag en tabell med genotype og alder. Bruk en test for å se om forskjellen kan være flaks. Den kommer i neste kapittel.", "**Hva kan du ikke si?** At genet *er årsaken*. Det kan ligge ved siden av det som virker. Da må du slå genet av i et forsøk."] },
    `### Slik svarer du på en drøfteoppgave

På eksamen er dette kapitlet ofte koblet til en sak med tekst og tall. Fire avsnitt holder:

1. **Biologien:** Forklar i tre–fire setninger hva som er gjort med arvestoffet, med riktige ord.
2. **For og mot:** Gi det *beste* argumentet fra minst to sider. Skriv dem slik at de som mener det, ville nikket.
3. **Usikkerhet:** Hva vet vi ikke, og hvordan kunne det undersøkes?
4. **Konklusjon:** Ta stilling, og si hva du la mest vekt på.

Det trekker ned å bruke all plassen på å fortelle hva CRISPR er. Det trekker også ned å mene noe sterkt uten å vise at du kjenner motargumentene. Du får ikke bedre karakter av å være enig med sensor.

### Konvolutten: det ingen forutså

Da skjellene ble samlet inn, var hensikten å telle ringer. Ingen skrev på konvolutten: «Ta vare på hudrestene, de kan bli nyttige.» Norsk institutt for naturforskning, NINA, skriver selv om de gamle prøvene: «Slik har skjellprøver som ble samlet inn for 50-100 år siden nå fått ett nytt bruksområde det ikke var mulig å forutse da prøvene ble samlet inn.»

Forskere har brukt dem til noe som ellers er umulig. De har sammenlignet laks fra 1970- og 80-tallet, da oppdrettsnæringen var ung, med laks fra samme elv flere tiår senere. En studie av 21 elver kom i 2012. I femten av dem var det ingen tydelig endring. I seks var det det. I Vosso passet 76 prosent av de nye fiskene ikke lenger inn i den gamle bestanden. I Opo passet ingen.

Forskerne sjekket om det kunne være tilfeldigheter. Det var det ikke. Hvor kom de nye genene fra? En laks svømmer ikke rundt med en lapp om hvem oldeforeldrene var, men DNA-et er en slik lapp. Den kan sammenlignes med oppdrettslaks, og i de elvene som hadde endret seg, var villaksen blitt likere den. Hva det betyr for elva, kommer i kapittel 6.

Slikt er det bare mulig å oppdage hvis noen har tatt vare på et *før*. Det er verdt å tenke på når noen spør hva et arkiv er godt for. Det kan være at det viktigste spørsmålet ikke er stilt ennå.`,
    { tab: [["En art", "En stamme", "Et sted"], ["DNA fra alle laks kan leses med de samme primerne.", "Mange steder i DNA-et viser hvilken elv eller hvilket oppdrett fisken kommer fra.", "Vannprøver fra elva har spor av alt som lever oppstrøms."]], t: "Tre svar, etter kapittel 4." }
  ], oppg: [
    { grad: 1, sp: "Rett setningen: «PCR leser DNA, gelen kopierer det, og sekvensering sorterer det.»", svar: "PCR kopierer DNA, gelen sorterer det, og sekvensering leser det." },
    { grad: 2, sp: "Du vil kopiere et langt stykke DNA. Her er begynnelsen på det. Hva heter de korte bitene du må lage før du kan bruke PCR, og hvorfor trenger du to ulike?", f: F.dna("ATGCCGTTAGCA"), svar: "Primere. Det trengs én for hver tråd, for DNA-polymerasen bygger bare i én retning. Med to primere som peker mot hverandre, blir akkurat stykket mellom dem kopiert." },
    { grad: 3, sp: "Noor kjører PCR på fem prøver. Her er resultatet: prøve 1 bånd, prøve 2 bånd, prøve 3 ikke bånd, positiv kontroll bånd, negativ kontroll bånd. Hva kan hun si?", svar: "Den negative kontrollen skulle ikke gitt bånd. Noe er forurenset. Da kan båndene i prøve 1 og 2 også skyldes forurensning, og de sier ingenting.\nPrøve 3 uten bånd er interessant: Den ser ut til å mangle stykket, og at metoden virker, vet vi fra den positive kontrollen. Hun må ta alt på nytt med rene løsninger." },
    { grad: 4, sp: "En genmodifisert bakterie lager enzymet som brukes når ost lages. Osten inneholder verken bakterien eller genet. Er osten genmodifisert? Bruk definisjonen i loven, og drøft om forbrukeren bør få vite det.", svar: "Etter loven er en GMO en *organisme* der genmaterialet er endret. Enzymet er et protein, og osten er ikke en organisme med endret arvestoff. Osten er altså ikke en GMO, men den er laget ved hjelp av en.\nFor merking: Folk har rett til å velge ut fra verdiene sine, også når produktet er helt likt. Mot merking: Det kan gi inntrykk av at osten er farlig, og svært mange matvarer og medisiner måtte vært merket.\nEt godt svar skiller mellom loven slik den er, og hvordan den burde være." },
    { grad: 5, sp: "En forsker vil bruke CRISPR til å gi all villaks i en liten elv et gen som gjør at lus ikke fester seg. Hen sier: «Da redder vi stammen.» Skriv et svar på omtrent 150 ord der du bruker biologi, lov og minst to etiske briller.", svar: "Momenter:\nBiologi: Vi vet ikke om ett gen er nok, eller hva annet det påvirker. Alle fiskene måtte endres som egg, og gyte videre. Går det galt, er stammen allerede blandet. Lusa kan også tilpasse seg.\nLov: Laksen blir en GMO og kan bare settes ut hvis det ikke er fare for skade på miljøet. Den vandrer dessuten til andre elver og andre land.\nKonsekvenser: Kan redde en stamme som ellers dør ut. Kan også ødelegge den.\nNaturens egenverdi: Er en stamme vi har laget om, fortsatt den stammen vi ville redde?\nRettferdighet: Lusa kommer mest fra oppdrett. Er det villaksen som skal endres, eller merdene?\nSvaret må konkludere, og kan godt foreslå noe som kan prøves først, for eksempel i lukkede kar." }
  ] }
  ],
  samf: flytkort([["PCR\nkopierer", "#e7ebf1"], ["gel\nsorterer", "#dbe8f5"], ["sekvensering\nleser", "#cfe3d2"], ["CRISPR\nendrer", "#f6e2bd"], ["loven\nog vi", "#f3d3c4"]], { alt: "PCR kopierer, gel sorterer, sekvensering leser, CRISPR endrer, og loven og vi bestemmer" }),
  sam: [
    "PCR dobler et bestemt stykke DNA i hver runde. Primerne bestemmer hvilket. Ha alltid med en negativ kontroll.",
    "I en gel går DNA mot plusspolen, og korte biter kommer lengst. Mange uavhengige steder gir en DNA-profil.",
    "Sekvensering leser rekkefølgen på basene. Miljø-DNA viser hvilke arter som er i nærheten, men ikke hvor mange.",
    "Genspleising: restriksjonsenzym klipper, ligase limer, plasmid frakter. cDNA er uten introner.",
    "CRISPR: guide-RNA finner stedet og Cas9 klipper. Genet slås av, eller rettes med en mal.",
    "Genterapi i kroppsceller arves ikke. Arvelige endringer hos mennesker er forbudt.",
    "Genteknologiloven krever at det ikke foreligger fare, og legger vekt på nytte og bærekraft. Bioteknologiloven gjelder medisinsk bruk på mennesker.",
    "En god drøfting skiller fakta fra verdier, gir de beste argumentene fra flere sider, sier hva som er usikkert, og konkluderer."
  ] }
]];
}
