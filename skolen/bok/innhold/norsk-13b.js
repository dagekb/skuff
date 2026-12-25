/* Norsk VG3, kapittel 2: prosa, ord med riktig vekt og tolkning (l13-prosa, s13-nyansert, s13-tolkning). Se merknaden øverst i norsk-13.js. */
{
const { BLA13, OKER13, ROD13, GRO13, LIL13, GRA13, SV13, p13, r13, c13, t13, ark13, merk13, kjede13, merket13, dor13, dorkort13 } = BOKER["norsk-13"].v;

// Komposisjonen i «Karen»: to handlinger som speiler hverandre
const bane13 = ark13(640, 262, r13(20, 40, 600, 70, "color-mix(in srgb,#b98a55 30%,var(--kort))", 6) + r13(20, 150, 600, 70, "color-mix(in srgb,#5c7a55 30%,var(--kort))", 6) + t13(20, 26, "Inne i kroa", { s: 19, a: "start", v: 700, f: OKER13 }) + t13(20, 246, "Ute på heia", { s: 19, a: "start", v: 700, f: GRO13 }) +
  [[110, "Karen|serverer"], [250, "Karen|er borte"], [390, "Karen har|farge i kinnene"], [545, "Karen løper|ut i lyngen"]].map(([x, l]) => l.split("|").map((a, i) => t13(x, 71 + i * 23, a, { s: 18 })).join("")).join("") +
  [[110, "Reven|ligger og lurer"], [250, "Haren hopper|langt unna"], [390, "Reven har|regnet ut alt"], [545, "Haren hører|et plask"]].map(([x, l]) => l.split("|").map((a, i) => t13(x, 181 + i * 23, a, { s: 18 })).join("")).join("") +
  [110, 250, 390].map(x => p13(`M${x} 114V146`, "none", GRA13, 2, `stroke-dasharray="4 5"`)).join("") + p13("M545 112V142M545 144l-8 -11M545 144l8 -11", "none", ROD13, 4), "To handlinger ved siden av hverandre. Inne i kroa: Karen serverer, er borte, har farge i kinnene, løper ut. Ute på heia: reven lurer, haren hopper, reven har regnet ut alt, haren hører et plask. Til slutt møtes de.", 620);
// Hvor sikker er du? En skala
const skala13 = (() => { const D = [["kan", 70], ["antyder", 195], ["tyder på", 330], ["viser", 455], ["beviser", 570]]; return ark13(640, 132, p13("M30 66H610", "none", GRA13, 6) + p13("M610 66l-14 -9v18z", GRA13) + D.map(([o, x], i) => c13(x, 66, 11, [BLA13, BLA13, OKER13, ROD13, ROD13][i]) + t13(x, 40, o, { s: 19, v: 700 })).join("") + t13(70, 106, "åpent", { s: 17, v: 500 }) + t13(330, 106, "godt belegg", { s: 17, v: 500 }) + t13(570, 106, "sjelden riktig", { s: 17, v: 500 }), "En skala fra forsiktig til sikkert: kan, antyder, tyder på, viser, beviser.", 580); })();

(BOKER["norsk-13"].mer = [...(BOKER["norsk-13"].mer || []), () => [{ navn: "Kroken på døra", f: dor13(2), laer: ["å se hva en forteller vet, og hva fortelleren holder tilbake", "å lese handlinger som ikke blir fortalt", "å velge ord med riktig vekt", "å gå fra observasjon til tolkning i en hel tekst"],
  inn: [`På en kai i Kristiania står det et grått trehus, fire alen langt og uten skorstein. Døra «kunde lukkes baade indvendig og udvendig med Jernkroge». Slik begynner «Karens Jul» av Amalie Skram, trykt i en avis like før jul i 1885. Mange har lest den i tiende. Karen er tjenestejente. Hun har fått barn og står uten plass, og om natta gjemmer hun seg i huset. En politikonstabel finner henne, og hun får bli der til jul. Da er de døde begge to.

Les den en gang til i år, og følg kroken. Karen har hektet den på fra innsida når konstabelen banker. Tre dager seinere, på julaften, må han knuse en rute for å få den opp. Så ser han at han kommer for seint, og da skriver Skram:

> Han gik ud igjen, trak Døren til og gjorde Krogen fast.

Den samme kroken blir lagt på fra hver sin side. Første gang verner den en levende. Siste gang er hun død, og han gjør det av vane. Skram kommenterer ikke gesten med ett ord. En leser som bare er ute etter handlingen, går rett forbi den.`,
    { f: dorkort13(2, "Kroken i ferjemannshuset", [["Verket", "«Karens Jul» (1885)"], ["Vil gjennom", "Karen, inn fra kulda"], ["Nøkkelen", "Ingen. Bare en krok, og en konstabel som kan se en annen vei til jul."], ["Du står", "ute på kaia, sammen med konstabelen"]]), t: "Det andre dørkortet." },
    `Tre år før Skram skrev Alexander Kielland også om en ung jente som het Karen. Hun har arbeid, tak over hodet og venner i hele kroa. Den novellen skal vi lese nøye.`],
  del: [
    { navn: "Der var engang en Pige", ferd: ["l13-prosa"], km: "KM14237 KM14238", inn: [
      `«Karen» sto i samlingen *To Novelletter fra Danmark* i 1882. En *novellette* er en liten novelle. Krarup Kro ligger på heia i det vestlige Jylland, der postvognen stanser om kvelden. Novellen er på litt over to tusen ord, og du får omtrent halvparten her.`,
      { les: "Karen (1)", tekst: `Der var engang i Krarup Kro en Pige, som hed Karen.

Hun var alene om Opvartningen, for Kromandens Kone gik næsten altid omkring og ledte efter sine Nøgler. […]

Men skikkelige Folk, som gik i Kroen for Alvor og som satte Pris paa, at Kaffeen serveredes hurtigt og skoldende hed, de holdt desto mere af Karen. Og naar hun smøg sig frem mellem Gjæsterne med sit Bræt, veg de tunge Vadmelskroppe tilside med en uvanlig Fart, der blev gjort Vei for hende, og Samtalen sluknede for et Øieblik, alle maatte se efter hende, hun var saa nydelig.

Karens Øine var af de store graa, der paa en Gang synes at se og at se langt – langt forbi; og Øienbrynene vare høit buede ligesom i Forundring.

Derfor troede Fremmede, at hun ikke rigtig forstod, hvad de bad om. Men hun forstod godt og tog ikke Feil. Der var bare noget underligt over hende alligevel, – somom hun saa langt ud efter noget – eller lyttede – eller ventede – eller drømte.`, av: "Alexander L. Kielland, 1882" },
      `Ute er det vestavind og nesten mørkt. Bak kroa ligger ei torvmyr med dype hull. Mellom lyngtuene går det en stripe av gress, «somom det kunde være en Vei; men det var ingen Vei, for den stansede lige i Kanten af en Torvgrav». I stripa ligger en rev og venter på en hare.

Så kommer postvognen. Føreren, som har mast på kusken hele veien for å komme fort fram, er «en høi, smuk Mand» i rød kappe. Karen skynder seg rundt med bøyd hode og blander alle bestillingene. Og så er hun borte.`,
      { les: "Karen (2)", tekst: `Endelig kom Postføreren, som de ventede paa. Han bar sin store Kappe paa Armen, da han traadte hen til Vognen og gjorde en liden Undskyldning, fordi man havde ventet. Lygten lyste ham i Ansigtet; han saa ud til at være meget varm, og det sagde han ogsaa med et Smil, idet han trak Kappen paa og steg op hos Kusken. […]

Anders Postkarl smilte ogsaa paa sin Maade; han begyndte at forstaa.

Vinden fulgte Vognen til Veien vendte, kastede sig derpaa igjen indover Sletten og peb og sukkede saa langt og besynderligt i de tørre Lyngbuske. Ræven laa paa sin Post, alt var paa det nøieste beregnet; Haren maatte snart være der.

Inde i Kroen var Karen endelig dukket op igjen, og Forvirringen dæmpedes efterhvert. […] Hun havde faaet Farve i Kinderne og et lidet halvskjult Glimt af et Smil, og naar hun en enkelt Gang løftede Øinene, for det dem gjennem hele Kroppen.`, av: "Alexander L. Kielland" },
      `Hvor har de vært? Kielland forteller det ikke. Han forteller at mannen er varm i vestavinden, at kusken begynner å forstå, og at Karen har farge i kinnene. Leseren legger sammen. Så går hun inn i stua der to handelsreisende sitter og spiser.`,
      { les: "Karen (3)", tekst: `«Lagde De Mærke til Postføreren?» – spurgte den ene af de Reisende.

«Nei – jeg saa bare et Glimt af ham; han gik vist strax ud igjen,» svarede den anden med Munden fuld af Mad.

«Satans køn Fyr! jeg har saamænd danset i hans Bryllup.»

«Saa – er han gift?»

«Javist! – hans Kone bor i Lemvig; de har vist to Børn. […] Det var en lystig Nat – kan De tro!»

Karen slap Theskeerne og gik ud. Hun hørte ikke, hvad de raabte til hende i Krostuen; hun gik over Gaarden til sit Kammer, lukkede Døren og begyndte halvt sansesløs at ordne Sengklæderne. Hendes Øine stod stive i Mørket, hun tog sig til Hovedet, hun tog sig for sit Bryst, – hun stønnede, hun forstod ikke, – hun forstod ikke –`, av: "Alexander L. Kielland" },
      { les: "Karen (4)", tekst: `Men da hun hørte Madamen saa ynkeligen raabe: «Karen! – bitt’ Karen!» –da for hun op, ud af Gaarden, om Bagsiden af Huset, ud – ud i Heden.

I Halvlyset bugtede den lille Græsstribe sig mellem Lyngen, somom det kunde være en Vei; men det var ingen Vei, ingen maatte tro, det var nogen Vei, for den førte lige i Kanten af den store Torvgrav.

Haren skvat op, den havde hørt et Plask. […]

Men da Vestenvinden havde løbet et langt Stykke, blev den til Nordenvind, siden til Østenvind, derpaa til Søndenvind og tilslut kom den igjen over Havet som Vestenvind, kastede sig ind i Klitten og sukkede saa langt og besynderligt i de tørre Lyngbuske. Men da manglede der to forundrede graa Øine i Krarup Kro og en blaa Hvergarns Kjole, som var bleven for trang. Og Kromandens Kone klynkede mere end nogensinde; hun kunde ikke forstaa det, – ingen kunde forstaa det, – undtagen Anders Postkarl – og en til. –

– Men naar gamle Folk vilde give Ungdommen en rigtig alvorlig Advarsel, pleiede de gjerne at begynde saaledes: «Der var engang i Krarup Kro en Pige, som hed Karen –»`, av: "Alexander L. Kielland, slutten. Teksten følger utgaven på bokselskap.no" },
      `### Et plask

Hovedpersonen dør i en setning om en hare. Kielland sier ikke hva som har skjedd, og han sier ikke hvorfor. Han gir oss lyden og lar oss gå tilbake i teksten etter resten: *kjolen som var blitt for trang*. Den ble nevnt en gang før, som en detalj om en fold i nakken.

Slikt kalles *undertekst* i prosa også. Den bygges av detaljer som virker tilfeldige første gang og nødvendige andre gang. Derfor må en novelle leses to ganger før du skriver om den.

(Er det noe i denne historien som ligner på noe du selv eller en du kjenner står i, går det an å ringe Mental Helse på 116 123 hele døgnet, eller skrive til ung.no.)`,
      { f: bane13, t: "To handlinger går ved siden av hverandre. I den siste scenen møtes de." },
      `### Hva fortelleren vet

Fortelleren i «Karen» er en *allvitende tredjepersonsforteller*. Den kan være i kroa, i postvognen og i hodet på en rev. Likevel går den aldri inn hos Karen og forklarer. Alle ser på henne, og ingen spør. Følg heller ordet *forstå* gjennom teksten. I begynnelsen heter det at «hun forstod godt» hva gjestene ba om. To ganger står det «hun forstod ikke» da hun får høre om kona. Og til slutt er det de andre som ikke forstår, «undtagen Anders Postkarl – og en til».

Ironien rammer flere. De reisende sladrer med munnen full av mat. Reven filosoferer over hvor dumme harene er. Og de gamle gjør Karen til en advarsel, som om det var hun som hadde gjort noe galt.`,
      { tab: [["Spør", "Mulige svar", "Eksempel"], ["Hvem forteller?", "førsteperson, tredjeperson; synlig eller skjult", "«Sult»: et jeg vi ikke kan stole helt på"], ["Hva vet fortelleren?", "alt, eller bare det én person vet (*synsvinkel*)", "«Karen»: vet alt, men sier det ikke"], ["Når?", "rett fram, eller med tilbakeblikk (*retrospeksjon*)", "«Karens Jul»: rett fram over tre døgn"], ["Hvordan er den bygd?", "ringkomposisjon, parallell handling, vendepunkt", "«Karen» slutter med sin egen første setning"], ["Hvilken stemme?", "nøktern, ironisk, dialektfarget, barnlig", "Duun lar fortellerspråket ligne trøndersk tale"]], t: "Fem spørsmål til prosa." },
      `### Fra 1885 til i dag

Du skal kunne lese prosa fra hele perioden. Et par linjer kan holde for å se hva som har flyttet på seg. Hos de tidlige realistene ser fortelleren rommet utenfra. I *Sult* (1890) sitter vi inne i et hode som svinger fra det ene til det andre. Hos Olav Duun får bygda selv språk: Fortelleren sier ting slik folk der ville ha sagt dem. Mange nyere forfattere lar en person forstå mindre enn leseren, for eksempel et barn som gjengir det de voksne sier, uten å vite hva det betyr. Noen lar fortelleren ha sitt eget navn og sitt eget liv og kaller det likevel en roman. Det heter *autofiksjon*, og du møter det igjen i kapittel 8. Andre blander inn tekst fra telefoner, skjemaer og tjenester på nettet. Da er spørsmålet det samme som i 1882: Hvem snakker, og hva sier de ikke?`,
      { tenk: `Kielland kunne ha kalt novellen «Postføreren». Hva ville leseren ha lett etter da?`, svar: `Da ville vi trolig ha spurt hva han visste og følte, og hvorfor han ikke får noen straff. Tittelen «Karen» gir henne navnet sitt tilbake, mens alle andre har yrker: postkarl, madam, fiskeoppkjøper. Den legger også opp til at hun til slutt blir en advarsel med navn.` } ],
      oppg: [
        { grad: 1, sp: `Finn tre detaljer som viser at Karen og postføreren har vært sammen, uten at fortelleren sier det.`, svar: `For eksempel: Hun forsvinner samtidig med ham. Han er varm og bærer kappen på armen. Kusken smiler og «begyndte at forstaa». Karen har «Farve i Kinderne» når hun kommer tilbake.` },
        { grad: 2, sp: `Lag et dørkort for Kiellands «Karen». Hvilken dør velger du, hvem vil gjennom, og hvor står leseren?`, svar: `Mange dører kan brukes. Eksempel: *Døra ut mot heia.* Karen vil gjennom, ut. Ingen har låst noe, og ingen stanser henne. Leseren står igjen inne blant dem som ikke forstår, og får bare høre et plask.` },
        { grad: 4, sp: `Skram og Kielland skriver begge om en ung kvinne som dør av det samfunnet mener om henne. Er de like sinte? Drøft med ett belegg fra hver.`, svar: `Skram er mest direkte i saken: Hun viser kulde, blod og etaten som river huset for å slippe «Løsgængere». Kielland er mer ironisk: Han lar latteren og sladderen gjøre arbeidet, og avslutter med de gamle som advarer. Et godt svar ser at begge legger skylden hos omgivelsene, men at Skram peker på institusjoner og Kielland på hva folk sier og ikke sier.` },
        { grad: 5, sp: `Skriv den samme kvelden fra Anders Postkarls synsvinkel, i førsteperson og på 200–250 ord. Leseren skal forstå mer enn han vil si. Legg til to setninger om hvilket grep du brukte.`, svar: `En god tekst lar Anders snakke om hester, vei og vind og holde det viktige tilbake: at han forsto, og at han ikke sa noe. Bruk konkrete ting han ville ha lagt merke til, for eksempel kappen. I kommentaren kan du nevne upålitelig forteller, undertekst eller utelatelse.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Ord med riktig vekt", ferd: ["s13-nyansert"], km: "KM14244 KM14243", inn: [
      `Hva kaller du et trehus på fire alen? I «Karens Jul» avhenger det av hvem som snakker.`,
      { tab: [["Hvem", "Om huset", "Om Karen"], ["Karen selv", "«dette Kotte’»", "«Det er bare mig, Karen»"], ["Konstabelen", "«her har Du ingen Rettighed»", "«Pika mi»"], ["Fortelleren", "«den gamle, lille Rønne»", "«en liden sammenkrøget Skikkelse»"], ["Havnevesenet", "«Tilholdssted»", "«alskens Løsgængere»"]], t: "Ett hus og en jente. Fire ordvalg." },
      `Alle snakker om det samme. Det ordene *viser til*, er likt: et hus og en ung kvinne. Det er *denotasjonen*. Det ordene *vekker*, er ulikt. Det kaller vi *konnotasjoner*. «Rønne» gir medlidenhet, «Tilholdssted» gir mistanke. Et *ladd ord* bærer med seg en dom, enten den er positiv eller negativ.

Slike valg gjør du hver gang du skriver om folk. En person som arbeider hardt for en sak, er en *aktivist*, en *ildsjel* eller en *fanatiker*. En ny ordning på et sykehus er en *endring*, en *reform* eller en *rasering*. Det midterste ordet er ikke alltid nøytralt, og hva som kjennes nøytralt, forandrer seg med tida.`,
      { regel: `**I en analyse** skal du vise fram avsenderens ladde ord og la være å bruke egne. **I et debattinnlegg** kan du bruke dem, men da må du tåle at noen spør hva du har å vise til.` },
      `### Presist, vagt og bastant

*Vage* setninger kan stå om hvilken som helst tekst. *Bastante* setninger sier mer enn du kan vite. *Presise* setninger passer bare her.`,
      { tab: [["Vagt", "Bastant", "Presist"], ["Novellen er litt trist.", "Novellen er den tristeste som er skrevet.", "Novellen slutter med at Karen blir en advarsel."], ["Det skjer noe viktig midt i.", "Alt endrer seg i ett øyeblikk.", "Vendepunktet kommer når de reisende nevner kona."], ["Fortelleren er spesiell.", "Fortelleren hater postføreren.", "Fortelleren viser oss smilet hans, men sier aldri at han har skyld."]], t: "Tre måter å si noe på om «Karen»." },
      `Det finnes tre verktøy som gjør en setning mer presis.

*Bytt ut tomme verb.* «Er», «har» og «gjør» forteller lite. Hva gjør teksten: antyder, avslører, holder tilbake, understreker, latterliggjør, speiler?

*Navngi fenomenet.* «Vinden er liksom levende» blir «vinden er besjelet». *Besjeling* er når noe i naturen får menneskelige trekk. Fagordet sparer plass, men bare hvis du også sier hva det fører til.

*Mål opp sikkerheten.* Du trenger ikke skrive «kanskje» foran alt. Velg styrken etter belegget.`,
      { f: skala13, t: "Fem verb og hvor mye belegg de trenger. I en tolkning er det oftest de tre midterste som passer." },
      { eks: `Fra vag til presis i tre omganger`, los: ["*Utkast:* «Kielland bruker naturen på en veldig bra måte, og det gir mye stemning.»", "*Hvilken natur, og hva slags måte?* «Kielland lar vinden sukke i lyngen både før og etter at Karen dør.»", "*Hva gjør det med meningen?* «Vinden sukker i lyngen både før og etter at Karen dør. Gjentakelsen antyder at verden går videre uten henne.»", "*Kontroll:* «Veldig bra» er borte, men setningen roser likevel Kielland mer enn før, for nå ser leseren hva han har gjort."] },
      { feil: `«Forfatteren benytter seg av et mangfold av litterære virkemidler, hvilket implisitt genererer en atmosfære av melankoli.»`, rett: `«Vinden, mørket og det korte ordet *Plask* gjør slutten trist uten at fortelleren bruker det ordet.» Et vanskelig ord er ikke det samme som et presist ord.` },
      `### Når ett ord avgjør

Noen par blandes så ofte at det er verdt å lære dem:

- *sammenheng* og *sammensetning*: Et sitat kan rives ut av sammenhengen.
- *fordommer* og *fordeler*: De har ingenting med hverandre å gjøre.
- *bevise* og *vise*: En undersøkelse av tolv elever beviser ikke hva alle elever mener.
- *tema* og *motiv*: Motivet i «Karen» er en kveld i ei kro. Temaet er blant annet hva et fellesskap ikke vil se.
- *symbol* og *virkemiddel*: Alle symboler er virkemidler, men få virkemidler er symboler.

### Når du ikke vet hvilket ord du skal bruke

Slå opp begge ordene i ordboka og se på eksemplene, ikke bare på definisjonen. Hvem pleier å bruke ordet, om hva? «Avsløre» brukes om noe som var skjult, og ofte om noe galt. Skriver du at en tekst *avslører* hvem Karen er, har du sagt noe om henne som du kanskje ikke mener. Les til slutt setningen høyt for en som ikke har lest teksten. Kan de fortelle deg hva du mener, er ordene riktige.` ],
      oppg: [
        { grad: 1, sp: `Hvilket ord er nøytralt? a) stank, lukt, duft b) tigge, be, trygle c) gammel, avlegs, tradisjonsrik`, svar: `a) lukt b) be c) gammel` },
        { grad: 3, sp: `Gjør setningen presis: «Karen forandrer seg veldig i løpet av novellen.» Bruk noe du har lest.`, svar: `Eksempel: «Karen går fra å holde orden på alle bestillingene til ikke å klare å ordne sitt eget sengetøy.»` },
        { grad: 4, sp: `Havnevesenet kaller Karen en av «alskens Løsgængere». Skriv den samme meldingen på to måter, høyst 30 ord hver: først så nøytralt du kan, så med omsorg. Hvilke ord gjorde forskjellen?`, svar: `Eksempel, nøytralt: «Bygningen på kaia er fjernet. En kvinne og et barn ble funnet døde der 24. desember.» Med omsorg: «Huset der Karen og barnet hennes frøs i hjel, er borte. Vi skulle ha sett dem før.» Forskjellen ligger i navnet, i verbet «frøs i hjel» og i «vi», som tar på seg ansvar. Merk at også den nøytrale teksten velger noe bort.` },
        { grad: 5, sp: `Finn en nyhetssak der to redaksjoner skriver om det samme. Sammenlign overskriftene ord for ord. Hvilke konnotasjoner skiller dem, og finnes det en overskrift som ville vært helt nøytral? Skriv 120–180 ord.`, svar: `Et godt svar siterer begge overskriftene, peker på bestemte ord (særlig verb og ord for personer) og forklarer hva de vekker. Det drøfter også at utvalget av fakta styrer leseren, selv når ordene er nøytrale. Konklusjonen kan være at full nøytralitet neppe finnes, men at noen overskrifter er lettere å etterprøve enn andre.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Fra observasjon til tolkning", ferd: ["s13-tolkning"], km: "KM14239 KM14237", inn: [
      `En *observasjon* kan alle være enige i, for den kan pekes på i teksten. En *tolkning* sier hva observasjonen kan bety, og den må begrunnes.

- Observasjon: Vinduene i huset er malt igjen.
- Tolkning: De igjenmalte vinduene kan symbolisere en familie som ikke vil se ut eller bli sett.

Et tolkende avsnitt trenger begge deler. Uten observasjoner svever det. Uten tolkning er det en liste.

### Språket som viser at du tolker

Når du skriver om en tekst, bruker du et *metaspråk*: Du snakker om fortelleren, gjentakelsene og synsvinkelen og ikke bare om det som hender. Verbene står i presens, for teksten gjør dette hver gang noen leser den. Forfatteren holder du utenfor. Vi vet ikke hva Kielland «egentlig mente», men vi vet hva han skrev.`,
      { tab: [["I stedet for", "Skriv"], ["Forfatteren vil fortelle oss at …", "Novellen kan leses som …"], ["Dette er et symbol på døden.", "Gresstripa kan forstås som et bilde på …, siden …"], ["Man får en følelse av at …", "Gjentakelsen av «ingen» gir inntrykk av at …"], ["Diktet handler om døden og ingenting annet.", "Ordene «sist» og «aldri mer» åpner for å lese diktet som …"]], t: "Åpent og begrunnet i stedet for bastant." },
      `Åpen betyr ikke vag. «Kan leses som» forplikter deg til å vise hvor. Ordet *siden* eller *fordi* må komme før punktum eller i neste setning.

### Fra notater til plan

Slik kan notatene se ut etter to gjennomlesninger av «Karen»:

- *Rart:* Vi får vite at reven har «beregnet» alt, men ikke at Karen er død.
- *Gjentatt:* ordet *forstå* sju ganger i ulike former. Vinden sukker likt hver gang. Første og siste setning.
- *Utelatt:* hvor de to var. Hva hun tenkte. At noen lette etter henne.

Nå velger du. Alle notatene er gode, men en tolkning som skal romme alt, blir en liste. Ordet «forstaa» har noe med både Karen, kusken, reven og madammen å gjøre, og det henger sammen med alt som er utelatt. Da er det en tråd å følge:

- *Tese:* Alle ser på Karen, og de som forstår, tier.
- *Avsnitt 1:* Hun blir beundret og ikke spurt.
- *Avsnitt 2:* Leseren må legge sammen det fortelleren tier om.
- *Avsnitt 3:* Reven og haren, og det som ikke passer.
- *Avsnitt 4:* Ringen: Hun blir en advarsel.
- *Slutt:* En annen lesning, og hvorfor denne er bedre.

Rekkefølgen følger tanken, ikke handlingen. Begynner du i starten av novellen og går mot slutten, ender du nesten alltid med å gjenfortelle.

### Hele oppgaven, to besvarelser

Oppgaven var: *Tolk novellen «Karen» av Alexander L. Kielland.* Begge tekstene er skrevet for boka. Her er den første i sin helhet.`,
      { f: merk13(`«Karen» er skrevet av Alexander Kielland, som var en av «de fire store». Den handler om en jente som jobber på en kro i Danmark. [1] Hun er veldig pen og alle liker henne. En dag kommer det en postmann som hun er forelsket i, og de har et forhold. Så får hun vite at han er gift, og da løper hun ut og drukner seg i myra. [2]

Novellen er realistisk fordi den handler om vanlige folk. [3] Det er en tredjepersonsforteller. Komposisjonen er kronologisk. Miljøet er en kro. Det er mange virkemidler, blant annet besjeling av vinden og symboler. [4]

Reven og haren er symboler. Reven er postmannen og haren er Karen, for han lurer henne. [5] Dette synes jeg er smart gjort av Kielland.

Temaet er kjærlighetssorg og at man ikke skal være utro. Budskapet er at man må passe på hvem man stoler på. [6] Novellen er fortsatt aktuell, for det finnes mange utro menn i dag også.`, ["Bakgrunn som ikke brukes til noe. Åpningen kunne vært en tese.", "Handlingsreferat, og et feilspor: Teksten nevner aldri forelskelse. Den nevner en kjole som er blitt for trang.", "Riktig, men gjelder tusen andre tekster.", "En liste. Hvert punkt trenger et eksempel og en virkning.", "Her begynner tolkningen! Men haren slipper jo unna. Hva gjør det med symbolet?", "Budskapet ligner det de gamle sier i siste avsnitt, det novellen er ironisk til."], { tittel: "«Karen» av Kielland" }), t: "Middels besvarelse. Eleven kjenner fagordene og har én god idé, men stanser før den blir undersøkt.", stor: true },
      `Den andre eleven begynner et annet sted: med ordet *forstå*, som sto i notatene.`,
      { f: merk13(`Alle ser på Karen, og ingen forstår henne. I «Karen» (1882) skriver Alexander L. Kielland om en ung servitør som går til grunne blant folk som liker henne. Jeg leser novellen som en anklage mot et fellesskap som ser alt og sier ingenting. [1]

Allerede i de første avsnittene blir Karen til et syn. Når hun kommer med brettet, stopper samtalen, og «alle maatte se efter hende, hun var saa nydelig». Fiskeoppkjøperne snakker om huden hennes «som Kjendere», altså som man vurderer en vare. [2] Fortelleren gjør på en måte det samme: Han beskriver øyne, øyenbryn og kjole, men sier aldri rett ut hva hun tenker. I stedet røper han at hun ser «langt – langt forbi». Den allvitende fortelleren vet altså at det er noe, og velger å tie. [3]

Leseren må derfor legge sammen selv. At kjolen er blitt trang, at postføreren er varm i vestavinden, og at Karen får farge i kinnene, er tre observasjoner som peker mot det samme: Hun er trolig gravid, og han er faren. Kusken ser det også. Det står at «han begyndte at forstaa», og så kjører de videre. [4]`, ["En tese som kan diskuteres, etter tre setninger.", "Kort sitat og en presis tolkning av ett ord.", "Metaspråk: Eleven skriver om hva fortelleren *gjør*.", "Fra observasjon til tolkning, med «trolig» på riktig sted."], { tittel: "Alle så det" }), t: "Første halvdel av en svært god besvarelse.", stor: true },
      { f: merk13(`Samtidig foregår det en jakt ute på heia. Det er lett å si at reven er postføreren og haren Karen, men sammenligningen går ikke helt opp. Haren slipper unna. Det er plasket fra Karen som redder den. [1] Kanskje er poenget heller at reven tenker som menneskene i kroa. Den har «beregnet» alt og kan ikke begripe hva som gikk galt. Reven spør i det minste om det er revene som er blitt dummere. Det gjør ikke «gamle Folk». De gjør Karen til en advarsel, som om feilen var hennes. [2]

Kielland lar den første og den siste setningen være den samme: «Der var engang i Krarup Kro en Pige, som hed Karen». Første gang høres det ut som et eventyr. Andre gang er det blitt en moral, og leseren vet hva de som forteller den, utelater. [3] Ringen gjør at novellen kan begynne på nytt, akkurat som vinden, som går rundt hele kompasset og kommer tilbake.

Det er mulig å lese «Karen» som en trist kjærlighetshistorie. Men da får postføreren hele skylden, og novellen lar oss ikke slippe så lett. Han har én som dekker ham, og en hel krostue som har sett. Det heter at «ingen kunde forstaa det, – undtagen Anders Postkarl – og en til». De to vet, og de sier det ikke. [4] Det er der Kielland setter problemet under debatt.`, ["Tester symbolet og finner et sted der det ikke passer. Det er her besvarelsen blir selvstendig.", "Tolker detaljen på nytt, nå mot helheten.", "Komposisjon med virkning: Samme setning får ny mening.", "Tar opp en annen lesning, bruker teksten mot den og ender i tesen."], { tittel: "Alle så det, fortsettelsen" }), t: "Andre halvdel. Merk hvor lite handling eleven gjenforteller.", stor: true },
      `### Hva skiller dem?

Begge elevene har lest hele novellen, og begge har sett reven. Forskjellen ligger i hva de gjør med det de ser. Den første *navngir*: Her er et symbol, her er besjeling. Den andre *bruker* navnet til å spørre videre: Hvis haren er Karen, hvorfor slipper den unna? Den første går ut av teksten når det blir vanskelig, til temaer som utroskap i dag. Den andre går inn i den igjen og finner en detalj til.

En sensor ser også på hvor sitatene står. Hos den andre eleven er de korte, de er bygd inn i setningene, og de står alltid ved siden av en påstand. Den første eleven har ingen. En besvarelse uten sitater ber leseren stole på eleven. En med gode sitater lar leseren kontrollere.`,
      { regel: `**Fem trinn før du skriver:** Les to ganger. Noter det som er rart, gjentatt eller utelatt. Velg én av tingene og spør hva den kan bety. Se om resten av teksten støtter det. Let til slutt etter noe som ikke passer, og ta det med.` } ],
      oppg: [
        { grad: 1, sp: `Observasjon eller tolkning? a) Haren hører et plask. b) Vinden antyder at verden er likegyldig. c) Novellen begynner og slutter med samme setning.`, svar: `a) Observasjon b) Tolkning c) Observasjon` },
        { grad: 3, sp: `Den første eleven skrev: «Reven er postmannen og haren er Karen, for han lurer henne.» Skriv to setninger som gjør dette til en åpen og begrunnet tolkning.`, svar: `Eksempel: «Reven som ligger og regner, kan leses som et bilde på postføreren, siden begge venter på det rette øyeblikket. Men haren slipper unna, og det gjør forskjellen til Karen tydeligere.»` },
        { grad: 4, sp: `Kromannens kone leter etter noe når novellen begynner. Finn ut hva, og foreslå en tolkning. Hvor sikker kan du være?`, svar: `Hun leter etter nøklene sine. Det kan forstås komisk, som et bilde på en som ikke har orden på huset sitt. Det kan også leses alvorlig: Hun som skulle passe på, mangler det som åpner og stenger, og på slutten «kunde [hun] ikke forstaa det». Belegget er tynt, så «kan antyde» er riktig styrke.` },
        { grad: 5, sp: `Skriv en ny tese om «Karen» som handler om vinden. Skriv så et avsnitt på 120–160 ord som begrunner den med minst to observasjoner, og ta med én ting som ikke passer.`, svar: `Mulig tese: «Vinden er den eneste i novellen som gjør motstand.» Den åpner porter, får lykta til å svinge og sukker. Observasjoner: Den får portene til å fly opp, den følger vognen, den kommer tilbake til slutt. Det som ikke passer: Vinden hjelper ikke Karen, og den sukker likedan før og etter. Da kan den like gjerne vise likegyldighet. Et godt avsnitt sier det høyt og velger.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Test deg selv: pollen", km: "KM14237 KM14238 KM14239", inn: [
      `Regine Normann (1867–1939) var født i Bø i Vesterålen, arbeidet som lærer i Oslo og var den første kvinnen fra Nord-Norge som slo gjennom som forfatter i hele landet. Romanen *Stængt* kom i 1908. Tittelen betyr «stengt». Dette er de første avsnittene.`,
      { les: "Fra begynnelsen av «Stængt»", tekst: `Til stængsel og forargelse for veifarende mand videt pollen sig mellem myr og aas. Ikke roendes med baat var den – ikke vadendes for folkefot heller.

Men Rubert-Brita, som hadde gammen sin paa inderste strandstrimen, der bjørkesnaret krullet sig frodig i lyvd av aasen, sa, Vorherre hadde skapt pollen i sin mildhet til indsmætt for de vilde svanerne, som aarvist kom susende i skinnende flok og slog sig ned der sommeren over, laget rer og klækte ut unger paa den vesle græsholmen og laa og roet sig inderlig godt og fornøiet.

Rigtig et velsignet naboskap var de blet for hende, enslige kroken, som snart ikke kjendte sig godfor kræke længer end hun selv var lang til.

Sara Isakine, den lyslette, sukkervakre jentungen hendes, som skriverfuldmakta var far for, trodde vist og sikkert, at svanerne var engler og fløi til himmels om høsten.`, av: "Regine Normann, 1908, etter utgaven på bokselskap.no" },
      `Lenger nede på siden får vi vite mer. Rubert-Brita kom til været som budeie 27 år tidligere og ble gravid med gjestgiveren.`,
      { les: "Fra begynnelsen av «Stængt» (2)", tekst: `Han brukte det, gammelgjestgiveren, at forsørge det uægte avkommet sit paa det viset og større skaar i rikdommen blev det ikke, om han fæstet bort en bete her og en bete der, naar mest halve sognet var hans med hus og grund.

Anderledes hadde det sig med skriverfuldmakta. Han var ung og ansigtsvakker og ga hende fem kroner og et silketørklæ, og hun lovde og forsvor ikke at nævne ham som far.

Det løfte hadde hun ærlig og redelig holdt […]

Dengang hun bar jenten til daaps, hadde «han far sjøl» ikke gaat haardere ind paa hende, da hun sa, hun ikke kjendte navnet til ham som lissom far skulde være. – Han hadde grønrutet vest og rødt halsbind, mer skimtet hun ikke i skumringen.`, av: "Regine Normann, 1908" },
      `*Poll* er en liten fjordarm med trang åpning. *I lyvd av* betyr i ly av. *Rer* er reir, og en *gamme* er et lavt hus dekket med torv. *Skriverfullmakt* er sorenskriverens assistent. *Han far sjøl* er presten.

Merk at fortelleren bruker nordnorske ord i sin egen stemme og ikke bare i replikkene. Normann skriver altså ikke *om* Rubert-Brita på byens språk. Hun lar bygda fortelle.

Merk også hvor mye som får plass i én bisetning: «som skriverfuldmakta var far for». Det står midt mellom et kjærlig ord om jenta og et barns tanke om svaner. Den som leser fort, oppdager ikke at det var en av de mektige på stedet som ble far til barnet hennes, og at de to bor alene i en gamme.

I det andre utdraget forteller Brita presten en løgn, og fortelleren gjengir den uten å blunke: grønnrutet vest og rødt halsbind. Vi vet hvem faren er. Presten gikk «ikke hårdere inn på henne». Det kan være vennlighet, og det kan være at han ikke ville vite det. Svaret ville ha gjort noe vanskelig for ham også, for skriverfullmektigen er en mann han møter til middag.`,
      { f: kjede13("Hvem vet hvem faren er?", [["Brita", "vet det og|har lovet å tie", BLA13], ["Han selv", "betalte fem|kroner", OKER13], ["Presten", "spør ikke|mer", GRA13], ["Leseren", "får det i en|bisetning", GRO13]], false), t: "Fortelleren deler ut kunnskap i små porsjoner." },
      `Kjenner du igjen noe fra kapittel 1? Farens navn blir holdt utenfor, slik en annen forfatter ville ha satt det under debatt med store ord. Normann gjør det lavt, i en setning du nesten overser. Fem kroner og et silketørkle er en pris, og leseren regner selv ut hva som er kjøpt.

Vil du sammenligne begynnelsen med Kiellands, kan du spørre det samme av begge: Hvem ser vi, hvem ser vi dem sammen med, og hva nevnes så vidt?` ],
      oppg: [
        { grad: 1, sp: `Hva er det som stenger i den første setningen, og for hvem?`, svar: `Pollen, den grunne fjordarmen, stenger for veifarende. Man kan verken ro eller vade over.` },
        { grad: 2, sp: `Rubert-Brita og de veifarende ser helt ulikt på pollen. Finn ett ladd uttrykk fra hver side.`, svar: `For de veifarende er den «til stængsel og forargelse». For Rubert-Brita er den skapt av Vårherre «i sin mildhet», og svanene er «et velsignet naboskap».` },
        { grad: 3, sp: `Hva slags forteller har teksten? Vis med to ord eller uttrykk at språket ligger nær personene.`, svar: `Tredjepersonsforteller med synsvinkelen nær Rubert-Brita. «Jentungen hendes», «sukkervakre», «Rigtig et velsignet naboskap» og «godfor kræke» er slik hun selv kunne ha sagt det.` },
        { grad: 3, sp: `Skriv én observasjon og én åpen tolkning om svanene.`, svar: `Observasjon: Svanene kommer hvert år, og Sara tror at de er engler. Tolkning: De kan stå for noe rent og fritt i et liv som ellers er trangt, siden de kan fly over pollen som stenger alle andre.` },
        { grad: 4, sp: `Skriv et kortsvar på 200–300 ord: Sammenlign hvordan mor og datter i «Stængt» og Karen i «Karen» blir presentert for leseren. Legg vekt på fortelleren og på det som bare nevnes i forbifarten.`, svar: `Et godt svar slår fast likheten først: I begge tekstene ligger det avgjørende i en bisetning eller en detalj (kjolen som ble for trang, skriverfullmakten som er far). Så forskjellen: Kiellands forteller ser Karen utenfra, slik gjestene gjør, mens Normanns forteller snakker med Rubert-Britas egne ord. Virkningen er at vi beundrer og undrer oss over Karen, men sitter inne i gammen hos Brita. Bruk korte sitater og fagordene synsvinkel og undertekst.` },
        { grad: 5, sp: `Romanen heter *Stængt*. Skriv 150–200 ord om hva tittelen kan peke mot etter bare disse avsnittene. Skill tydelig mellom det teksten viser, det den antyder, og det du gjetter.`, svar: `Teksten viser en poll som stenger ferdselen. Den antyder at Brita og Sara er stengt ute fra de andre, siden de bor innerst på stranda og faren bare nevnes. Den antyder også det motsatte: at stengselet verner dem. Å si at Sara vil få problemer med å komme seg fram i livet, er en gjetning, men en rimelig en, siden første setning allerede har gitt oss et bilde på det. Et svært godt svar bruker *viser*, *antyder* og *kan* bevisst.` }
      ] }
  ],
  sam: ["En allvitende forteller kan vite alt og likevel la være å si det.", "Undertekst i prosa bygges av små detaljer. Les to ganger.", "Denotasjon er det ordet viser til. Konnotasjon er det ordet vekker.", "Presise setninger passer bare til denne teksten. Vage setninger passer til alle.", "Observasjonen kan pekes på. Tolkningen må begrunnes med «siden» eller «fordi».", "Finn noe som ikke passer med tolkningen din, og ta det med."],
  samf: kjede13("Slik blir en tolkning til", [["Se", "Hva er rart|eller gjentatt?", BLA13], ["Spør", "Hva kan|det bety?", OKER13], ["Prøv", "Støtter resten|av teksten det?", GRO13], ["Tvil", "Hva passer|ikke?", ROD13]])
}]]);
}
