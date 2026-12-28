/* Musikk 8, kapittel 6: musikk og samfunn. Hjelperne ligger i musikk-8.js.
   MÅ SES PÅ IGJEN HVERT ÅR: åndsverkloven (lov 18. desember 2026 nr. 91 var vedtatt, men ikke i kraft), rådene fra Helsedirektoratet og WHO, og tallene fra «Kunst i tall 2025» og TONO. */
{
const { S, NATT, PAPIR, GUL, ROD, BLA, GRONN, ORA, LILLA, GRA, P, C, E, R, G, TX, strek, fig, seri, inn, instr, rommet, sofa, sang, O, to, stabel, tomme, skjema, ark, SKRIFT } = BOKER["musikk-8"].v();
// Vannrette stolper: [navn, verdi, tekst]
const stolper = (l, { b = 640, x0 = 210, maks, alt, f = BLA } = {}) => { const M = maks || Math.max(...l.map(q => q[1])); return fig(b, l.length * 48 + 8, l.map(([n, v, t, c], i) => TX(x0 - 12, i * 48 + 31, n, { s: 18, a: "end", f: "var(--ink)", v: 600 }) + R(x0, i * 48 + 8, Math.max(4, v / M * (b - x0 - 130)), 34, c || f, 4, 1.6) + TX(x0 + Math.max(4, v / M * (b - x0 - 130)) + 10, i * 48 + 31, t, { s: 18, a: "start", f: "var(--ink)" })).join(""), alt, 640); };
BOKER["musikk-8"].mer = [...(BOKER["musikk-8"].mer || []), () => [
/* ============================== Kapittel 6 ============================== */
{ navn: "Musikk og samfunn", f: rommet({ lys: 1, lamper: [[300, 58], [500, 58]], apen: 1, i: [["trommesett", 250, 140, 170, 140], ["mikrofon", 446, 116, 70, 150], ["forsterker", 530, 188, 86]], alt: "Rommet med åpen dør, trommesett, mikrofon og forsterker" }),
  laer: ["vite hva du kan bruke av andres musikk, og når du må spørre", "regne ut hvor lenge du kan høre på sterk lyd", "forklare hvem som jobber bak en låt, og hvordan pengene deles", "sette opp et enkelt konsertbudsjett"],
  inn: [
    `Alt er båret inn igjen. Det er mai, og fredag 4. juni nærmer seg. Romkomiteen har skrevet en liste over det som gjenstår før åpen kveld:

*Hvilke låter har vi lov til å spille? Hvor høyt? Hvem betaler for kabelen? Hvem spør naboene?*

«Jeg trodde vi skulle spille musikk», sier Eirik.

«Dette *er* å spille musikk», sier Synne. «Det er bare den delen ingen lager plakat av.»`,
    { tenk: "Tenk på den siste konserten eller forestillingen du var på. Skriv ned alle som må ha gjort noe for at den skulle bli til, også dem du ikke så. Hvor mange ble det?", svar: "De fleste kommer til minst ti: musikere, låtskrivere, lydtekniker, lystekniker, arrangør, billettselger, vakter, renholdere, sjåfør og de som lagde plakaten." }
  ],
  del: [
  { navn: "Opphavsrett: hvem eier låta?", ferd: ["mu8-opphavsrett"], km: "KM13739", antall: [2, 2, 1, 1, 2], inn: [
    `Lager du en melodi på bussen i dag, er den din når du går av. Du trenger ikke å søke, betale eller være atten. Det heter **opphavsrett**. Den gir deg rett til å bestemme over kopiering og offentlig bruk, og til å få navnet ditt på det du har laget.

Loven heter åndsverkloven, og den gjelder det som er **skapt** og har noe eget ved seg.`,
    { tab: [["Kan være vernet", "Er ikke vernet"], ["en melodi", "en vanlig akkordrekke"], ["en sangtekst", "en skala"], ["en koreografi", "et enkelt dansetrinn"], ["et arrangement", "en sjanger eller en stil"], ["et opptak", "en idé («en låt om en buss»)"]] },
    `Derfor kan tusen låter ha akkordene G, D, Em og C uten at noen har stjålet. Hør selv:`,
    { f: stabel(F.hor({ bpm: 96, spor: [{ n: "B4:1.5 A4:.5 G4:2 | A4 B4:.5 A4:.5 F#4:2 | G4:1.5 F#4:.5 E4:2 | E4:.5 F#4:.5 G4 E4:2", i: "klarinett", s: .9 }, { n: "G3+B3+D4:4 F#3+A3+D4:4 G3+B3+E4:4 G3+C4+E4:4", i: "gitar", s: .4 }] }, { t: "Hør", takt: "4/4", toneart: 1, akk: ["G", "", "", "D", "", "", "", "Em", "", "", "C"], b: 560 }), F.hor({ bpm: 96, spor: [{ n: "D4:.5 G4:.5 D4:.5 G4:.5 B4 G4 | D4:.5 F#4:.5 D4:.5 F#4:.5 A4 F#4 | E4:.5 G4:.5 E4:.5 G4:.5 B4 C5 | C5:.5 B4:.5 A4:.5 G4:.5 E4:2", i: "klarinett", s: .9 }, { n: "G3+B3+D4:4 F#3+A3+D4:4 G3+B3+E4:4 G3+C4+E4:4", i: "gitar", s: .4 }] }, { t: "Hør", takt: "4/4", toneart: 1, akk: ["G", "", "", "", "", "", "D", "", "", "", "", "", "Em", "", "", "", "", "", "C"], b: 560 })), t: "To melodier på de samme fire akkordene, laget til boka. ♪ Hør på nettsiden. Ingen har stjålet noe." },
    `### 70 år etter døden

Vernet varer så lenge opphaveren lever, og i **70 år** etter utgangen av dødsåret. Deretter faller verket **i det fri**, og alle kan bruke det.`,
    { eks: "En komponist døde i mars 1956. Når blir musikken fri?", los: ["Tell fra **utgangen av** dødsåret: 31. desember 1956.", "Legg til 70 år: 31. desember 2026.", "Musikken er fri fra **1. januar 2027**.", "Har en annen skrevet teksten til melodien, regner du fra den av dem som døde **sist**."] },
    `Har flere laget en låt sammen, må du altså sjekke alle. Folketoner uten kjent opphav er frie, men en ny utgave av dem kan være vernet.

### To lag

Et opptak har **to lag**, og de eies ofte av ulike folk:

1. **Låta:** melodi og tekst. Den tilhører dem som skrev den. **TONO** samler inn penger til dem.
2. **Opptaket:** akkurat denne innspillingen. Den tilhører musikerne og plateselskapet. **Gramo** samler inn når den spilles på radio, i butikker og på kafeer.

Mozart har vært død siden 1791. Notene hans er frie. Men orkesteret som spilte dem inn i fjor, lever i beste velgående, og *det opptaket* er vernet.`,
    ...sang("nachtmusik", { t: "Notene er frie, så du kan spille, endre, ta opp og gi ut. ♪ Hør på nettsiden." }),
    `### Hva kan du gjøre?`,
    { tab: [["Du vil …", "Lov?"], ["spille en kjent låt hjemme eller i musikktimen", "Ja."], ["spille den på en åpen konsert", "Ja. Arrangøren må ha avtale med TONO og sende inn låtlista."], ["gi ut en **cover** som er tro mot en utgitt låt", "Ja, uten å spørre. Låtskriveren får betalt."], ["lage ny tekst, oversette eller lage nytt arrangement", "Spør låtskriveren."], ["bruke låta i en film eller reklame", "Spør."], ["bruke et **sample**", "Spør både låtskriveren og den som eier opptaket."], ["ha et kort **sitat** i en omtale", "Ja, når det trengs, og du sier hvor det er fra."]], t: "Dagens regler, kort sagt. Nye regler om blant annet nettplattformer ble vedtatt i desember 2026, men de gjelder ikke ennå når boka lages." },
    { feil: "«Under sju sekunder er gratis.» Nei. Det finnes ingen grense i sekunder. Det avgjørende er om du har tatt noe eget som kan kjennes igjen. «Amen break», et trommebrekk fra 1969, varer rundt sju sekunder og er brukt i tusenvis av låter. Trommeslageren, Gregory Coleman i The Winstons, fikk aldri betalt for den bruken." },
    `### Likt, eller stjålet?

Noen ganger ligner to låter så mye at det blir rettssak. Da ser dommerne på *melodien*, hvor lang likheten er, og om det finnes noe eldre som ligner på begge. Det siste er ofte svaret. Mange melodier er i slekt gjennom en gammel folketone ingen eier.

Lurer du på om du har kommet til å låne noe? Syng det for tre personer og spør: «Hva heter denne?» Svarer to av dem det samme, må du endre litt.`,
    { gjor: "1. Lag en melodi på fire takter over akkordene G – D – Em – C. Den skal være din.\n2. Skriv den som noter, tab eller tonenavn.\n3. Skriv navnet ditt, datoen og året under.\n4. Bytt med en annen. Hva må hen spørre deg om, hvis hen vil bruke den i en film?\n5. Skriv en kort avtale sammen: hva den brukes til, hvor lenge, og hvordan navnet ditt skal stå.", navn: "Nå er du opphaver" }
  ], oppg: [
    O(1, "Hva samler TONO inn penger for, og hva samler Gramo inn for?", "TONO: til dem som har skrevet låta. Gramo: til dem som er med på opptaket."),
    O(2, "En låtskriver døde i 1990. Når faller musikken i det fri?", "1. januar 2061. (1990 + 70 = 2060, og så fra nyttår.)"),
    O(3, "8B vil spille fire kjente rockelåter og «Under gata» på åpen kveld og legge ut en film på nettet etterpå. Hva må de ordne?", "Arrangøren trenger en avtale med TONO for konserten. Film på nettet er noe annet: Da må de undersøke rettighetene til låtene, og alle som er med på filmen, må si ja. For «Under gata» må de spørre den som skrev den."),
    O(4, "Forklar hvorfor vernet varer lenger enn livet. Hvem har nytte av det, og hvem kan tape på det?", "Familien kan få inntekter av arbeidet, og verket misbrukes ikke rett etter dødsfallet. Andre må vente lenge før de kan bruke det fritt, og noe blir glemt fordi ingen vet hvem de skal spørre."),
    O(5, "«En DJ som bruker et sample, stjeler. En jazzmusiker som siterer en melodi i en solo, viser respekt.» Drøft påstanden.", "Begge låner noe gjenkjennelig. Samplet bruker selve opptaket, og da finnes det to rettighetslag. En kort hilsen i en solo er noe annet enn å bygge en hel låt på andres arbeid. Et godt svar skiller mellom det som er lov, det som er god skikk, og hvem som tjener på det.")
  ] },
  { navn: "Hørsel og høy musikk", ferd: ["mu8-horsel"], km: "KM13739", antall: [2, 2, 1, 2, 2], inn: [
    `Ravi måler en vanlig øving. Midt i rommet viser måleren **101 desibel**. «Er det mye?» sier Juni, ganske høyt, for hun hører ikke så godt akkurat nå.

### Inne i øret`,
    { f: F.bilde("oret_inni", { navn: true, anim: false, maks: 560 }), t: "Lyden går gjennom øregangen, trommehinna og de tre øreknoklene og inn i sneglehuset." },
    `I **sneglehuset** sitter tusenvis av **hårceller**. De gjør svingninger om til signaler som hjernen forstår. For mye sterk lyd sliter dem ut. Først blir de trette, og alt høres ut som gjennom en dyne. Får de hvile, kommer de ofte tilbake. Blir de ødelagt, vokser de ikke ut igjen.

**Tinnitus** er lyd i ørene som ikke kommer utenfra: piping, sus eller summing. Etter en høy konsert går det som regel over. Mange som har det lenge, lever godt med det. Men varer pipingen, snakker du med helsesykepleier eller lege.

### Desibel er en rar skala

- **+3 dB** er dobbelt så mye lydenergi.
- **+10 dB** er *ti ganger* så mye energi, men øret synes bare det er omtrent dobbelt så høyt.

Derfor er det lett å ta feil. Fra 90 til 100 dB høres det ut som «litt mer». For hårcellene er det ti ganger så mye arbeid.`,
    { tab: [["Styrke", "Omtrent som", "Trygg tid i uka"], ["80 dB", "ringeklokke", "40 timer"], ["85 dB", "tett trafikk, i bilen", "12 t 30 min"], ["90 dB", "noen som roper", "4 timer"], ["95 dB", "motorsykkel", "1 t 15 min"], ["100 dB", "hårføner tett på", "20 min"], ["105 dB", "bilhorn på 5 meter", "8 min"], ["110 dB", "rop rett i øret", "2 ½ min"]], t: "Verdens helseorganisasjon (WHO), for voksne. For barn setter WHO grensen 5 dB lavere: 75 dB i 40 timer. Tidene er for lytting *uten* hørselsvern." },
    { regel: "**3 dB opp – halv tid.** Styrke og tid henger sammen. Går den ene opp, må den andre ned.", navn: "Tommelfingerregelen" },
    { eks: "Bandet øver to timer i uka på 95 dB. Hvor mye må de skru ned for at det skal passe med tabellen for voksne?", los: ["Ved 95 dB er trygg tid 1 time og 15 minutter. To timer er for lenge.", "3 dB ned gir dobbel tid: 92 dB gir 2 timer og 30 minutter.", "Da er det plass til øvingen, men lite igjen til annen musikk den uka.", "Går de ned 6 dB til 89, blir tida 5 timer. Det er et bedre mål.", "Med ørepropper som demper 15 dB, er det enda tryggere."] },
    `### Slik gjør et band det

8B fikk øvingen ned fra 101 til 92 dB uten at noen spilte dårligere:

1. **Gitarforsterkeren** ble vippet opp mot Eiriks *hode* i stedet for mot leggene. Da skjønte han hvor høyt han spilte.
2. **Juni** byttet til lettere trommestikker og la et tørkle i basstromma.
3. **Bassforsterkeren** ble satt på en tykk skumplate, så mindre gikk ut i betongen.
4. **Teppe** på gulvet og to madrasser mot veggen dempet ekkoet.
5. **Stemmen** fikk bestemme. Ingen fikk spille høyere enn at teksten kunne høres.
6. **Fem minutters stillhet** hver halvtime.`,
    { f: F.bilde("horselvern", { navn: true, anim: false, maks: 520 }), t: "Skumpropper demper mest av det lyse. Musikerpropper demper mer jevnt, så musikken høres riktig ut, bare svakere." },
    `### På konsert

Helsedirektoratet **anbefaler** at snittet over en halvtime ikke går over **99 dB**, og at publikum får beskjed når det kan bli over 92 dB. Dette er råd til arrangører og kommuner, ikke en lov som gjelder overalt.

Ansvaret er delt. Arrangøren styrer lyden, skilter og tilbyr propper. Du velger hvor du står, om du tar propper i, og når du tar en pause. Lyden er som regel både svakere og bedre ved miksebordet enn foran høyttaleren.

En enkel test: Må du rope til en som står en armlengde unna, er det for høyt.`,
    { feil: "«Øretelefoner ødelegger hørselen.» Det er ikke telefonene, det er *hvor høyt* og *hvor lenge*. Støydempende øretelefoner kan til og med hjelpe, fordi du slipper å overdøve bussen. Et godt utgangspunkt er høyst 60 prosent styrke." }
  ], oppg: [
    O(1, "Hva er tinnitus?", "Lyd i ørene som ikke kommer utenfra, for eksempel piping eller sus."),
    O(2, "Trygg tid ved 80 dB er 40 timer i uka. Hvor lang er den ved 86 dB når den halveres for hver tredje desibel?", "10 timer. (83 dB: 20 timer. 86 dB: 10 timer.)"),
    O(3, "En konsert varer i 90 minutter, og snittet er 98 dB. Bruk tabellen, og forklar hva du bør gjøre.", "Ved 95 dB er trygg tid 1 t 15 min, og ved 98 dB omtrent halvparten. Halvannen time er for lenge uten vern. Bruk ørepropper, stå lenger bak og ta pauser."),
    O(4, "Hvorfor høres musikk grumsete ut med skumpropper, men ikke med musikerpropper? Bruk ordet *overtoner*.", "Skumpropper demper de lyse frekvensene mest. Da forsvinner overtonene som gjør klangen tydelig. Musikerpropper demper alt omtrent like mye."),
    O(5, "Lag en lydplan for åpen kveld: høyeste snitt, hvor folk skal stå, hva som står på plakaten, og hva dere gjør hvis måleren viser for mye. Begrunn valgene.", "Et godt svar har et tall under 99 dB, et stille sted å trekke seg tilbake til, gratis propper og én person som har lov til å si «skru ned» uten å bli stemt over.")
  ] },
  { navn: "Musikkbransjen: yrker og penger", ferd: ["mu8-bransje"], km: "KM13739", antall: [2, 1, 2, 2, 2], inn: [
    `Artisten står i lyset. Rundt lyset står alle de andre.

- **Låtskriver** og **tekstforfatter** lager låta.
- **Produsenten** leder innspillingen og bestemmer hvordan den skal låte.
- **Lydteknikeren** tar opp, mikser og styrer lyden på konsert.
- **Bookeren** avtaler spillejobber.
- **Manageren** følger karrieren og passer på planene.
- **Plateselskapet** kan betale innspilling og reklame, mot en del av inntektene.
- **Arrangøren** tar risikoen: Kommer det ingen, er det arrangøren som har tapt.

I små band er dette ofte de samme fire menneskene. De fleste som lever av musikk, setter sammen flere jobber: spiller, underviser, mikser og skriver.

### Hvor kommer pengene fra?

I 2025 omsatte den norske musikkbransjen for **6,1 milliarder kroner**. Av det som ble tjent i Norge, fordelte det seg slik:`,
    { f: stolper([["Konserter", 50, "50 %", "#c8705f"], ["Strømming", 25, "25 %", "#5b7fbf"], ["Rettigheter", 23, "23 %", "#5f9a78"], ["CD og vinyl", 2, "2 %", "#a08bc8"]], { alt: "Stolpediagram: konserter 50 prosent, strømming 25 prosent, rettigheter 23 prosent, CD og vinyl 2 prosent" }), t: "Inntektene i Norge i 2025. Kilde: «Kunst i tall 2025», Kulturdirektoratet. Nedlasting er regnet sammen med strømming." },
    `Halvparten kommer altså fra konserter. Det er derfor band reiser så mye, og derfor pandemien, da alle scener stengte, var så hard for bransjen.

### Når du strømmer en låt

Du trykker på en låt, og ingenting ser ut til å skje. Men et sted lagres det at den ble spilt. Hver måned legges pengene fra alle abonnenter i en stor pott. Tjenesten tar sin del. Resten går til dem som eier **opptaket**, og til dem som skrev **låta**. Til slutt når noe av det artisten, etter hva kontrakten sier.`,
    { f: F.bilde("penger_musikk", { navn: true, anim: false, maks: 560 }), t: "Pengene går gjennom flere ledd på veien." },
    { eks: "Et *tenkt* regnestykke: Ada og Bo betaler 100 kroner hver. Ada hører 10 låter, alle med artist X. Bo hører 90, alle med artist Y. Hvordan deles de 200 kronene? (Tjenestens del er ikke med.)", los: ["**Én felles pott:** 100 avspillinger til sammen. X har 10 av dem og får 10 % av 200 kr = **20 kr**. Y får **180 kr**.", "**Hver bruker for seg:** Adas 100 kr går til dem *Ada* har hørt på. X får **100 kr**, og Y får **100 kr**.", "I den første ordningen betaler Ada mest til en artist hun aldri har hørt på.", "De fleste tjenester bruker den første."] },
    { sim: "strommepenger", t: "Det samme regnestykket. På nettsiden kan du bytte ordning og se hvem som tjener på det." },
    `Hva er rettferdig? Den første ordningen lønner musikk som spilles *mye*, om og om igjen. Den andre lønner artister med *trofaste* lyttere. Begge er regnet riktig. Uenigheten handler om hva man synes en lytting er verdt.

### Hvem får plass?

Noen tall forteller om hvem som slipper til:

- Av lyd-, lys- og AV-teknikere i Norge var **7 prosent** kvinner i 2022.
- Av medlemmene i TONO var **22 prosent** kvinner ved utgangen av 2025.

Et tall viser en forskjell. Det sier ikke *hvorfor*. Det kan handle om forbilder, om hvem som blir spurt, og om hva slags miljø det er på jobben. Skal man finne ut det, må man spørre dem det gjelder, også dem som sluttet.`,
    { regel: "- **Hvem** har laget det, og **når**?\n- Hva er det prosent **av**?\n- Hva sier det *ikke* noe om?", navn: "Når du ser et tall" },
    { gjor: "1. Velg en låt du liker. Finn listen over dem som har medvirket. Mange strømmetjenester har den i menyen ved låta.\n2. Skriv ned hvem som skrev, produserte og mikset den.\n3. Hvor mange ulike mennesker ble det?\n4. Velg ett av yrkene. Hva må man kunne, og hvordan lærer man det?\n5. Sammenlign med en annen i klassen. Er det noen navn som går igjen?", navn: "Navnene bak låta" },
    { feil: "Å si ja til å spille «for reklamens skyld» uten å spørre. Noen ganger er det greit, for eksempel på noe alle gjør gratis. Spør: Får *andre* betalt her? Får vi dekket reisen? Hvem tar opp, og hva skal opptaket brukes til?" }
  ], oppg: [
    O(1, "Hva gjør en booker, og hva gjør en produsent?", "Bookeren avtaler spillejobber. Produsenten leder innspillingen og bestemmer hvordan låta skal låte."),
    O(2, "Omtrent hvor mye av inntektene i Norge kom fra konserter i 2025, og hvor mye fra CD og vinyl?", "50 prosent fra konserter og 2 prosent fra CD og vinyl."),
    O(3, "Ada hører X 30 ganger. Bo hører Y 30 ganger og X 60 ganger. Begge betaler 100 kr. Regn ut begge ordningene.", "Felles pott: X har 90 av 120 avspillinger, 75 % av 200 kr = 150 kr. Y får 50 kr. Hver for seg: Adas 100 kr til X. Bos 100 kr deles med 1/3 til Y (33 kr) og 2/3 til X (67 kr). X får 167 kr og Y 33 kr."),
    O(4, "Tallet «7 prosent kvinnelige teknikere» brukes i to artikler. Den ene konkluderer med at jenter ikke liker teknikk. Hva er galt med den slutningen?", "Tallet viser hvor mange, ikke hvorfor. Det kan like gjerne komme av hvem som blir ansatt, hvem som blir værende, eller hvilke forbilder som finnes. For å si noe om årsaken trengs andre undersøkelser."),
    O(5, "Et band på fire har én som skriver alle låtene. Lag en avtale om hvordan inntekter fra konserter, opptak og låtskriving skal deles. Begrunn hvert punkt.", "En vanlig løsning er å dele konsert og opptak likt og la låtskriveren få mer av låtskriverinntektene. Et godt svar sier også hva som skjer hvis noen slutter.")
  ] },
  { navn: "Fra budsjett til avtale, og spor 6", oppg: [
    O(1, "Hvor mange kroner er *overskuddet* når inntektene er 4 200 kr og utgiftene 3 650 kr?", "550 kr."),
    O(2, "Hvilke av disse må arrangøren ordne: TONO-avtale, ørepropper, rømningsvei, gitarstrenger til bandet?", "TONO-avtale, ørepropper og rømningsvei. Strengene ordner bandet selv."),
    O(3, "En kveld koster 2 400 kr å arrangere. Billetten koster 40 kr. Hvor mange må komme for at det skal gå i null?", "60 personer."),
    O(4, "En nabo klager på bassen. Skriv et svar på tre–fire setninger som tar klagen på alvor uten å love for mye.", "For eksempel: «Takk for at du sa fra. Vi har satt bassen på en skumplate og slutter klokka 21. Kan vi komme innom på tirsdag og høre hvordan det låter hos deg? Er det fortsatt plagsomt, flytter vi øvingen.»"),
    O(5, "Lag budsjett for en skolekonsert med inntekter, utgifter og en reserve på ti prosent. Forklar hva dere kutter først hvis færre kommer enn dere tror.", "Et godt svar setter forsiktige tall på inntektene, tar med TONO, utstyr og mat, og kutter noe som ikke går ut over sikkerhet, lyd eller avtaler med folk.")
  ], inn: [
    `Et **budsjett** er en gjetning med tall. **Regnskapet** er det som faktisk skjedde. Forskjellen mellom dem er det du lærer av.`,
    { tab: [["Inn", "kr", "Ut", "kr"], ["Støtte fra kommunen", "1 500", "Avtale med TONO", "700"], ["Kaffe og kaker", "1 800", "Kabler og strenger", "1 250"], ["Loddsalg", "900", "Ørepropper", "400"], ["", "", "Kaffe, melk, mel", "650"], ["", "", "Plakater", "300"], ["", "", "Reserve", "330"], ["**Sum**", "**4 200**", "**Sum**", "**3 630**"]], t: "Budsjettet til 8B. Beløpene er funnet på. Sjekk alltid hva ting koster der du er." },
    `Regelen er å være pessimist på inntekter og realist på utgifter. Skriv heller 30 solgte kaker enn 60. **Reserven** er til det du ikke har tenkt på, og det er alltid noe.

`,
    { eks: "Klassen vil vite om budsjettet tåler en dårlig kveld. Hva skjer hvis kakene gir 1 200 kr og loddene 400?", los: ["**Inn:** 1 500 + 1 200 + 400 = 3 100 kr.", "**Ut uten reserven:** 3 630 − 330 = 3 300 kr.", "De mangler 200 kr, selv når reserven er brukt.", "**Hva kan kuttes?** Ikke TONO og ikke ørepropper. Plakatene til 300 kr kan tegnes for hånd. Da er utgiftene 3 000 kr.", "3 100 − 3 000 = **100 kr til overs**. Budsjettet tåler det, men bare fordi de har bestemt på forhånd hva som ryker først."] },
    `### Avtaler på ett ark

En avtale trenger ikke å være lang. Den må svare på *hvem, hva, når, hvor mye* og *hva hvis*. Det siste er det viktigste, og det alle glemmer. «Hva hvis Juni blir syk?» er hyggeligere å snakke om i mai enn klokka 18.45 den fjerde juni.

Skriv den ned også når dere er venner. Særlig da.`,
    { gjor: "Et band skal spille 20 minutter på en skoleavslutning. Skriv avtalen sammen.\n\n1. **Hvem** gjelder den for? Skriv navn på begge sider.\n2. **Hva** skal bandet gjøre, og hva skal arrangøren skaffe? Tenk på strøm, lyd, scene og mat.\n3. **Når** kommer bandet, når er lydprøven, og når er det slutt?\n4. **Hvor mye** får bandet, og når blir det betalt?\n5. **Hva hvis** noen blir syke, det regner, eller lyden blir for høy?\n6. Bytt avtale med en annen gruppe. Finn ett hull i deres.", navn: "Avtalen på ett ark" },
    `
### Naboer

Lyd som er gøy for den som lager den, kan være slitsom for den som ikke kan slå den av. Da hjelper det sjelden å si at det egentlig ikke er så høyt. Dette hjelper:

1. **Si fra før**, ikke etterpå. Heng opp en lapp med dato og klokkeslett for når det er *slutt*.
2. **Gå og hør** hvordan det låter hos naboen. Dype toner er ofte sterkere der enn du tror.
3. **Gjør én ting**, og fortell hva du har gjort.
4. **Gi et nummer** folk kan ringe, og ta telefonen.

8B har gjort alt dette. Hele klassen øver på fredager klokka tre, mens komiteen har rommet noen kvelder i uka og skriver øvingene i vaktboka. En av dem med nøkkel, Wenche Holm, er kontakten til de andre naboene i bygget. Hun bor rett over rommet. I april spurte Ravi om å få henge en lydmåler inntil veggen hennes, en som bare måler de *dype* tonene. Det sa hun ja til. Hun lovet også å skrive ned når det var plagsomt.

### Spor 6

Onsdag 12. mai legger Ravi to lister oppå hverandre. Den ene er fra måleren. Den andre har Wenche Holm sendt på e-post.`,
    { tab: [["Dato", "Tid", "Hos Wenche", "Klage?"], ["man 19. april", "17.40", "41 dB", "ja"], ["tir 20. april", "18.15", "43 dB", "ja"], ["tor 22. april", "22.07", "46 dB", ""], ["man 3. mai", "17.55", "38 dB", ""], ["tir 4. mai", "18.20", "42 dB", "ja"], ["tor 6. mai", "22.05", "46 dB", ""], ["man 10. mai", "17.45", "36 dB", ""]], t: "De dype tonene ved veggen hennes, og hva hun skrev. Ved tirsdag 20. april står det: «Bassen igjen. Hele glasskapet synger.»" },
    `Listen er nøyaktig. Hun har skrevet klokkeslett med minutter.

«Hun hører *alt*», sier Eirik.

«Ikke alt», sier Juni.

De ser på tabellen en gang til. Så sier Ravi det alle tenker på: «Er hun hjemme på torsdager?»

På kortet står det bare at hun ikke har noen faste avtaler. Nederst i e-posten har hun lagt til en linje som ingen hadde spurt om: *Torsdager: ingenting å melde.*

Ravi har også funnet noe i loggen fra selve rommet. Når klassen øver, ligger måleren der på rundt 92 dB. Torsdagene går den aldri over 78. Den som spiller da, har skrudd ned toppen på forsterkeren, spiller bare så høyt som nødvendig og har *pause i fem minutter* hvis det går mer enn tjue. «Det er en som passer på ørene sine», sier Ravi. «Mer enn vi gjør.»

«Hvordan kan det være svakere her nede og sterkere der oppe?» spør Eirik.

Sanna peker på bassforsterkeren. Skumplata den pleier å stå på, ligger ved siden av. Slik er det hver fredag. «Rett på betongen», sier hun. «Da går bassen inn i gulvet og opp i hele huset.»`,
    { tenk: "**Spor 6.** Hva er merkelig med tabellen? Hvilke dager burde det ha stått *ja*? Finn to mulige forklaringer, og si hvilken som passer best med de andre sporene. Du har nå brukt alle seks. Skriv ned navnet, og skriv én setning om hvert av de fem du strøk.", svar: "Sammenlign dagene med over 40 dB med dagene det ble klaget. Tenk så på hvem som *ikke* klager på en lyd, og hvorfor. Sjekk svaret mot nøkkelkortene. Komiteens svar står rett etter: først i kapittel 7." }
  ] }
  ],
  sam: ["Opphavsretten kommer av seg selv og varer i 70 år etter utgangen av dødsåret.", "Akkorder, skalaer og stiler er frie. Melodi, tekst, koreografi og opptak kan være vernet.", "TONO er for dem som skrev låta. Gramo er for dem som er på opptaket.", "3 dB opp betyr halv tid. Styrke og tid henger sammen.", "Halvparten av inntektene i norsk musikk kom fra konserter i 2025.", "Skriv avtalen mens alle er venner, og svar på «hva hvis»."]
}
]];
}
