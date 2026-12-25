/* Norsk VG3, kapittel 10: essay og setningsbygning (s13-essay, s13-essaystil, s13-setningsbygning). Se merknaden øverst i norsk-13.js. */
{
const { BLA13, OKER13, ROD13, GRO13, LIL13, GRA13, SV13, nn, p13, r13, c13, t13, ark13, merk13, kjede13, setn13, dor13, dorkort13 } = BOKER["norsk-13"].v;

// Essayets vei mot artikkelens
const vei13 = ark13(640, 246, t13(20, 30, "Fagartikkelen", { s: 20, v: 700, a: "start" }) + p13("M30 66 H600", "none", BLA13, 5) + p13("M588 54 L604 66 L588 78", "none", BLA13, 5) + [["spørsmål", 60], ["funn", 230], ["drøfting", 400], ["svar", 560]].map(([a, x]) => c13(x, 66, 9, BLA13) + t13(x, 100, a, { s: 18 })).join("")
  + t13(20, 142, "Essayet", { s: 20, v: 700, a: "start" }) + p13("M40 186 C100 126 150 238 214 184 S330 130 400 186 S510 226 575 171 L606 152", "none", OKER13, 5) + [["bilde", 40, 186, 234], ["sidespor", 214, 184, 234], ["tvil", 400, 186, 234], ["bildet igjen", 575, 171, 234]].map(([a, x, y, ty]) => c13(x, y, 9, OKER13) + t13(x === 575 ? 584 : x === 40 ? 46 : x, ty, a, { s: 18 })).join(""), "To veier. Fagartikkelen går rett fra spørsmål til funn, drøfting og svar. Essayet går i svinger fra bilde til sidespor, tvil og tilbake til bildet.", 620);

(BOKER["norsk-13"].mer = [...(BOKER["norsk-13"].mer || []), () => [{ navn: "Rom med lås", f: dor13(10), laer: ["å forklare hva et essay er, fra Montaigne til i dag", "å gå fra et konkret bilde til en allmenn tanke", "å bruke digresjon, allusjon, selvironi og bilder", "å bruke vedlegg i et essay", "å bygge setninger som henger sammen"],
  inn: [`En kvinne går over en plen i en engelsk universitetsby. Hun har fått en tanke og ser seg ikke for. Straks reiser det seg en mann i sjakett for å stanse henne. Plenen er for universitetets lærere og studenter med stipend. Hun skal gå på grusen. Tanken blir borte for henne.

Litt seinere vil hun slå opp noe i biblioteket. I døra kommer enda en mann.`,
    { les: "Ved biblioteket", tekst: `Jeg må ha åpnet den, for straks kom det ut, som en skytsengel som sperret veien med et flagr av svart kappe i stedet for hvite vinger, en avvisende, sølvgrå, vennlig herre, som beklaget med lav stemme, mens han vinket meg bort, at damer bare får adgang til biblioteket i følge med en av universitetets lærere eller med et introduksjonsbrev.`, av: "Virginia Woolf, A Room of One’s Own, 1929, oversatt for boka" },
    { f: dorkort13(10, "Biblioteket", [["Verket", "Virginia Woolf, «A Room of One’s Own» (1929)"], ["Vil gjennom", "en kvinne som skal slå opp noe"], ["Nøkkelen", "en mann ved siden av seg, eller et brev fra en"], ["Du står", "ute på grusen"]]), t: "Det tiende dørkortet." },
    `Woolf (1882–1941) kunne ha skrevet: «Kvinner hadde begrenset tilgang til akademiske ressurser.» Det er sant, og ingen hadde husket det. Hun skrev et *essay*. Hva er det som skjer i et essay, og hvordan skriver du ett selv?`],
  del: [
    { navn: "Forsøk", ferd: ["s13-essay"], km: "KM14246", inn: [
      `### En mann i et tårn

I 1571 hadde den franske dommeren Michel de Montaigne (1533–1592) fått nok av offentlige verv. Han trakk seg tilbake til tårnet på eiendommen sin, der han hadde en av de største private boksamlingene i Frankrike, og begynte å skrive om det som falt ham inn: vennskap, kannibaler, tommelfingre, å være redd for å dø. Han spurte om det var han som lekte med katten, eller katten som lekte med ham. I 1580 ga han ut tekstene og kalte dem *Essais*. Det betyr *forsøk*.

Navnet er en beskjedenhet og et program. Et forsøk kan mislykkes. Montaigne rettet og la til i sitt eget trykte eksemplar til han døde. Et essay er en tekst der noen tenker høyt på papir, og der det er lov å ombestemme seg. Ludvig Holberg lærte av ham og kalte sine korte forsøk for *epistler*. I dag finner du essayet i aviser, tidsskrifter, podkaster og bøker, også på nynorsk, og langt inne i romaner som Knausgårds.`,
      { f: vei13, t: "To måter å komme fram på. Den ene er ikke en dårlig utgave av den andre." },
      { tab: [["", "Essay", "Fagartikkel"], ["Vil", "undersøke, undre seg", "gjøre rede for, drøfte, svare"], ["Jeg-et", "er til stede og kan tvile", "trer i bakgrunnen"], ["Begynner", "ofte med noe konkret", "med emne og problemstilling"], ["Belegg", "erfaring, lesning og bilder", "forskning med kildehenvisninger"], ["Slutter", "med en åpning", "med en oppsummering"]], t: "Essay og fagartikkel." },
      `### Fra eplet til tanken

De fleste gode essay beveger seg gjennom tre lag. Først kommer et *konkret bilde*, noe du kan se, høre eller ta på. Så kommer en *personlig refleksjon*: hva gjør dette med meg? Til slutt løfter teksten seg til en *allmenn tanke* som gjelder flere enn deg. Se på dette:

> Strømmen gikk klokka ni, og kjøleskapet sluttet å summe. Først da hørte jeg hvor mye lyd jeg hadde levd med. Vi oppdager det konstante først når det forsvinner.

Rekkefølgen er ikke en lov. Men hvis du begynner med den allmenne tanken, må leseren tro på deg uten å ha sett noe. «Mennesket har alltid vært opptatt av tid» er en setning som ikke forplikter seg til noe. «Bussen er sju minutter forsinket, og alle på holdeplassen ser på hver sin skjerm» gir leseren et sted å stå.`,
      { feil: `Temaet «å eie» har vært viktig for menneskene til alle tider.`, rett: `Jeg har elleve skrutrekkere og bruker én.` },
      { eks: `Fra en ting til en essayåpning: en nøkkel ingen vet hva går til`, los: ["*Se på den:* «I skuffen vår ligger det en nøkkel med rød tråd rundt hodet. Den passer ikke noe sted.»", "*Ta deg selv med:* «Jeg har prøvd den i alle låsene vi har. Hver gang den ikke passet, ble jeg litt lettet.»", "*Løft blikket:* «Kanskje tar vi vare på slike nøkler fordi de lover at det finnes en dør til.»", "*Stryk forklaringen:* I utkastet sto det også: «Dette viser at mennesker trenger håp.» Det visste leseren allerede. Den siste setningen skal åpne noe, ikke låse det.", "*Se etter spørsmålet:* Hvorfor lettet? Det vet ikke jeget ennå. Der er resten av essayet."] },
      `### Woolfs grep

Tilbake til plenen. Woolf var bedt om å holde foredrag om kvinner og litteratur. I stedet for å svare lager hun en forteller, et *jeg* som ikke helt er henne selv, og lar oss følge henne gjennom et par dager. Vi ser hva hun spiser, hvem som stanser henne, og hva hun ikke finner i bokhyllene. Først da kommer påstanden: En kvinne må ha penger og et eget rom for å kunne skrive. *A lock on the door*, sier hun, betyr evnen til å tenke selv.

Legg merke til hvor lite hun klager. Skytsengelen med feil farge på vingene er morsom, og latteren gjør at vi slipper henne inn. Essayet kan være like politisk som en kronikk. Det tar bare en annen inngang. Der kronikken sier «dette mener jeg, og her er grunnene», sier essayet «kom og se hva jeg fant». Leseren får gå ved siden av og trekke slutningen selv. Derfor virker det ofte best på dem som ikke er enige fra før.

### Essay på eksamen

På eksamen får du en eller flere tekster som vedlegg, og du skal skrive et essay der du utforsker og reflekterer over innholdet i dem. To ting blir ofte misforstått. Essayet trenger ikke være privat. Du kan bruke noe du har lest, sett eller lurt på. Og vedleggene skal være med på ordentlig, ikke bare nevnes i første avsnitt. Tenk på dem som to mennesker du møter på turen. Du skal snakke med dem, ikke referere dem.` ],
      oppg: [
        { grad: 2, sp: `Finn de tre lagene i avsnittet: «Oldefars klokke går ti minutter for fort. Ingen i familien stiller den. Jeg har begynt å gå hjemmefra etter den og komme for tidlig overalt. Kanskje er arv en måte å bli dyttet på.»`, svar: `Konkret bilde: klokka som går for fort (de to første setningene). Personlig refleksjon: Jeg går etter den og kommer for tidlig. Allmenn tanke: Arv er en måte å bli dyttet på.` },
        { grad: 3, sp: `Skriv tre åpninger til et essay om *å vente*. Den første skal begynne med en ting, den andre med en replikk og den tredje med noe du har lest. Velg den beste og begrunn valget.`, svar: `Den beste er ofte den som reiser et spørsmål uten å si det. Pass på at du ikke forklarer bildet i neste setning. Et eksempel: «På legekontoret ligger det et blad fra 2019 der noen har fylt ut halve kryssordet.»` },
        { grad: 4, sp: `Finn et avsnitt du har skrevet i en fagartikkel. Skriv det om til et essayavsnitt på 120–160 ord. Hva måtte du legge til, og hva gikk tapt?`, svar: `Du måtte trolig legge til et jeg, et sted og en tvil. Tapt er gjerne presisjon, kilder og oversikt. Sjangrene gjør ulike jobber, og et godt svar sier når du ville valgt hver av dem.` },
        { grad: 5, sp: `Skriv essayet om *din egen dør* fra kapittel 1, 400–600 ord. Bruk minst ett av dørkortene som samtalepartner. Du trenger ikke komme fram til et svar.`, svar: `Les det høyt og spør: Hvor er bildet? Hvor ombestemmer jeg meg? Har dørkortet en oppgave, eller er det pynt? Åpner slutten noe? Ta vare på teksten. Du trenger den i kapittel 12.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Tanken i bevegelse", ferd: ["s13-essaystil"], km: "KM14246", inn: [
      `Her er et helt essay. Les det først som leser, så som håndverker.`,
      { les: "Fire sifre", tekst: `Koden til porten vår er byttet. På mandag hang det en lapp i heisen: *Ny kode fra onsdag, av sikkerhetshensyn.* Under sto koden, skrevet med tusj.

Jeg har tenkt mye på den lappen. Den henger innenfor porten. Den som alt er inne, kan lese hvordan man kommer inn. Den som står ute, må ringe til noen som er inne, og be dem gå ned og lese høyt. Jeg vet ikke om vaktmesteren ser på dette som et problem eller som et system.

Selv kan jeg ni koder. Telefonen, banken, skapet på skolen, sykkelen, to porter, alarmen hos mormor, skjermen på biblioteket og én jeg ikke lenger vet hva går til. Den siste er 4471. Den kommer om natta, klar som et navn, og der ligger jeg og har en nøkkel, men ingen lås.

Mormor kunne alle numrene i gata da hun var åtte år. De hadde ikke telefon selv, så hun måtte løpe til naboen og ringe. Å kunne et nummer var å kunne et menneske. Jeg kan ikke nummeret til min beste venn. Jeg kan koden til sykkelen hans.

Montaigne klaget over at han hadde elendig hukommelse, i en bok full av sitater. Jeg tror han var litt stolt av det. Jeg er i hvert fall stolt av de ni kodene, helt til jeg tenker over hva de er til. Mange ganger om dagen beviser jeg at jeg er meg. Ingen av gangene er det noen som spør.`, av: "Essay, skrevet for boka" },
      { les: "Fire sifre, slutten", tekst: `I eventyret om Ali Baba holder det å si *sesam*. Broren hans kommer også inn i hulen, men når han skal ut, har han glemt ordet. Han prøver med bygg. Det er det skumleste jeg vet i noe eventyr, skumlere enn røverne: å stå innenfor med alt gullet og ikke huske hva det heter.

Onsdag kom jeg sent hjem. Det regnet. Ved porten sto en mann fra tredje, han med den gamle hunden, og tastet. Han tastet den forrige koden, sakte og høflig, om og om igjen. Lappen hadde han vel sett. Hunden så på meg.

«De har byttet», sa jeg.

«Har de det», sa han. «Igjen?»

Jeg tastet, og porten slapp oss inn alle tre. I trappa sa han at den forrige hadde vært så lett å huske. Det var året han giftet seg.

Jeg vet ikke hva jeg hadde trodd en kode var. Fire tall, antakelig. Nå tenker jeg at den er en måte å slippe å kjenne hverandre på. Den er praktisk, og den er rettferdig, for den spør ikke hvem du er. Det er bare det at noen av oss trenger å bli spurt.

4471 kom tilbake i natt. Jeg lå og lette litt. Så slo det meg at det kanskje ikke er en kode. Kanskje er det slutten på et nummer noen lærte meg en gang, så jeg skulle ha noen å ringe.` },
      `### Grepene

En *digresjon* er et sidespor. Den ser tilfeldig ut, men i et godt essay kommer den hjem med noe. Mormors telefonnumre er et sidespor fra kodene, og de gir teksten setningen «Å kunne et nummer var å kunne et menneske». En *allusjon* kjenner du fra kapittel 8. Ali Baba er her, og Ikaros og Pandora er andre gjengangere: han som fløy for høyt, og hun som åpnet esken. *Selvironi* er å le av seg selv før leseren rekker det. Den bygger etos. *Bilder* gjør en tanke synlig: «en nøkkel, men ingen lås».`,
      { tab: [["Grep", "I essayet", "Virkning"], ["konkret bilde", "lappen i heisen", "gir oss noe å se på"], ["selvironi", "stolt av ni koder", "vi stoler på jeg-et"], ["digresjon", "mormor og numrene", "setter nåtida i relieff"], ["samtale med andre", "Montaigne", "løfter temaet ut av blokka"], ["allusjon", "Ali Babas bror", "gjør koden farlig"], ["vending", "mannen med hunden", "tanken får motstand"], ["tilbake til bildet", "4471", "åpner i stedet for å lukke"]], t: "Hva gjør delene?" },
      `### Arbeidet bak

Essayet så ikke slik ut til å begynne med. Første utkast begynte med en definisjon, hadde sju tema og endte med «Alt i alt er koder både nyttige og problematiske». Slik ble det til:`,
      { f: kjede13("Fra notat til essay", [["1 Samle", "ti ting|du har sett", GRA13], ["2 Skriv", "20 minutter|uten stopp", BLA13], ["3 Finn", "hvor ble|du usikker?", OKER13], ["4 Stryk", "alt som|forklarer", ROD13]]), t: "Fire runder. Den tredje er den viktigste." },
      { f: merk13(`Koder er noe vi bruker hver dag. [1] De har både fordeler og ulemper. Mange eldre synes det er vanskelig å huske koder, og det er et problem i samfunnet. [2] En gang møtte jeg en mann som hadde glemt koden, og da hjalp jeg ham. Det føltes godt å hjelpe. [3] Dette viser at vi må ta mer hensyn til hverandre. [4]`, ["Ingen ser for seg noe.", "En artikkel uten kilde.", "Her er bildet! Men det er brukt opp på to setninger.", "Moralen kommer før leseren har tenkt."], { tittel: "Første utkast" }), t: "Mannen ved porten var der hele tida. Han hadde bare ikke fått stå i regnet.", stor: true },
      `Det mest nyttige spørsmålet er: *Hvor i teksten ble jeg usikker?* Der er det noe å skrive om. Usikkerhet er ikke en svakhet i sjangeren. «Eller er det bare noe jeg sier fordi det høres klokt ut?» er en setning som kan redde et helt avsnitt.

Pass deg for tre feller. *Livsvisdommen*: «Livet er en reise.» Har du hørt den før, har leseren det også. *Oppramsingen*: Sju digresjoner er et veikryss, ikke en vei. Og *konklusjonen*: Skriver du «Avslutningsvis kan vi si», er du tilbake i artikkelen. Stryk siste avsnitt, og se om teksten blir bedre. Det skjer oftere enn man liker.` ],
      oppg: [
        { grad: 2, sp: `Hvilket grep? a) «Jeg er en ekspert på å begynne.» b) «En vane er en sti: Den blir til fordi noen har gått der før.» c) «La meg forlate togstasjonen et øyeblikk og gå innom apoteket.» d) «Hun åpnet innboksen slik Pandora åpnet esken sin.»`, svar: `a) selvironi b) bilde c) digresjon d) allusjon` },
        { grad: 3, sp: `Lappen med koden hang innenfor porten. Hva gjør denne detaljen for resten av essayet?`, svar: `Den er komisk og absurd, og den rommer hele temaet: Den som er innenfor, får vite alt, og den som er utenfor, må kjenne noen. Mannen med hunden gjør poenget levende. Han *er* innenfor og blir likevel stående ute.` },
        { grad: 4, sp: `Skriv et nytt avsnitt på 100–140 ord som kan stå mellom Ali Baba og onsdagen. Det skal være en digresjon som kommer hjem med noe.`, svar: `Mulige sidespor: morsekode, slektsnavn, sikkerhetsspørsmålet «Hva het ditt første kjæledyr?», håndskrift. Test: Kan avsnittet strykes uten at noe mangler? Da er det ikke kommet hjem ennå.` },
        { grad: 5, sp: `Skriv et essay på 500–800 ord der du går i samtale med «Fire sifre» og biblioteksdøra hos Woolf. Vis begge tekstene i bruk, og ha minst én allusjon og ett sted der du tviler på deg selv.`, svar: `Mulige spenninger: En kode spør ikke hvem du er. Dørvakta hos Woolf spør bare om det. Hva er verst? Vurder: Er tekstene med etter første avsnitt? Er bildet ditt eget? Tenker teksten noe annet på slutten enn i begynnelsen?` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Setninger som bærer", ferd: ["s13-setningsbygning"], km: "KM14244", inn: [
      `«Som ung student var byen spennende.» Leseren forstår hva du mener, men setningen sier at byen var student. Lange tanker trenger stødige setninger. Her er de fire feilene som oftest får gode tekster til å halte.

### Hengende ledd

Et *hengende ledd* mangler noe å henge på. Begynner setningen med *som*, *uten å*, *ved å*, *etter å ha* eller *født i*, må personen det gjelder, komme som subjekt rett etterpå.`,
      { feil: `Etter å ha lest diktet to ganger ble meningen tydelig.`, rett: `Etter å ha lest diktet to ganger så jeg meningen tydeligere.` },
      `I den første setningen er det meningen som har lest diktet. Feilen er vanlig i analyser fordi vi er redde for å skrive *jeg*. Da finnes det to utveier: Skriv *jeg* eller *leseren*, eller lag en leddsetning med eget subjekt: «Når vi har lest diktet to ganger, blir meningen tydeligere.»

### Ujevn oppramsing

Ledd som står på rekke, må ha samme form. «Målet er å informere, å overbevise og underholdning» har to infinitiver og et substantiv.`,
      { feil: `Artikkelen forklarer hva domenetap er, og løsninger.`, rett: `Artikkelen forklarer hva domenetap er, og hvilke løsninger som finnes.` },
      `Test: Si begynnelsen av setningen foran hvert ledd. «Artikkelen forklarer løsninger» er en annen setning enn den du mente.

### Ordstilling

I en vanlig fortellende setning står det bøyde verbet på *andre plass*. Kommer noe annet enn subjektet først, bytter subjekt og verb plass: «Fordi han alltid har vært alene, *stoler han* ikke på noen.» I leddsetninger er det motsatt. Der står *ikke* foran verbet.`,
      { f: setn13([["Hun", "subjekt", BLA13], ["sier", "verb", ROD13], ["at", "bindeord", GRA13], ["hun", "subjekt", BLA13], ["ikke", "nektelse", OKER13], ["vil komme.", "verb", ROD13]]), t: "I leddsetningen kommer «ikke» før verbet." },
      { feil: `Diktet, som har ikke rim, er moderne.`, rett: `Diktet, som ikke har rim, er moderne.` },
      `På nynorsk gjelder den samme regelen: *Diktet, som ikkje har rim, er moderne.* I noen dialekter og i mye ungdomsspråk er ordstillingen friere, slik du så i kapittel 4 og 9. Der er den en del av talemålet. I skriftnormen teller den som feil.

### Løsrevet leddsetning

En leddsetning begynner gjerne med *fordi*, *som*, *selv om* eller *når*. Den kan ikke stå alene mellom to punktum.`,
      { feil: `Novellen er kort. Selv om den dekker tjue år.`, rett: `Novellen er kort, selv om den dekker tjue år.` },
      `I essay og noveller kan du bryte denne regelen med vilje. «Jeg gikk hjem. Fordi det regnet. Fordi hun ikke ringte.» Det virker når alt annet er på plass, og når det skjer én gang. Sensor ser forskjell på et grep og et uhell.

### Når setningen er for lang

Noen setninger har ingen feil og er likevel umulige å lese. Tell ord. Er det mer enn tretti, er det trolig to setninger som er pakket sammen. Se på dette fra et utkast til en tolkning:

> Det at forfatteren velger å la fortelleren være en person som er til stede i handlingen, og som dermed bare kan vite det han selv har sett, gjør at leseren blir nødt til å tolke det som skjer, på egen hånd.

Hvem gjør hva? *Fortelleren er med i handlingen og vet bare det han har sett. Resten må leseren finne ut.* Sytten ord, og ingenting gikk tapt. Finn personen og verbet, og bygg derfra.

### Setninger på vandring

Feil oppstår sjelden når du skriver setningen første gang. De kommer når du retter. Du bytter ut et ord midt i, og slutten passer ikke lenger til begynnelsen. «Han er både flink til å tale og synge er han også god til» var trolig to gode setninger før noen slo dem sammen. Les derfor hele setningen på nytt hver gang du har endret en del av den.

Pass også på at korte setninger ikke blir en vane. Ti på rad låter som en vaskeseddel. Varier: en lang setning som samler, og en kort som slår fast. Det er kontrasten leseren hører.`,
      { eks: `Rett og bedre setningen: «Ved å stå i kø på legekontoret lærer man mye om folk, tålmodighet og at ingen snakker.»`, los: ["*Hvem gjør det?* *Man* står i køen, og *man* lærer. Åpningen henger altså ikke løst.", "*Er oppramsingen jevn?* Folk og tålmodighet er substantiver. *At ingen snakker* er en leddsetning. Der er feilen.", "*Rett den:* «I køen på legekontoret lærer man mye om folk, om tålmodighet og om taushet.»", "*Bedre den:* Nå er den riktig, men den kunne ha handlet om hvilken som helst kø. «I køen på legekontoret lærte jeg hvor lenge ti mennesker kan tie sammen.» Et tall, et jeg og verbet *tie* gjør mer enn tre substantiver."] },
      { regel: `1. Finn det bøyde verbet i hver helsetning. 2. Spør hvem som gjør det. 3. Les oppramsinger med begynnelsen foran hvert ledd. 4. Les høyt. Der du må puste, trenger leseren hjelp.`, navn: "Kontroll av setninger" } ],
      oppg: [
        { grad: 2, sp: `Rett setningene: a) Uten å ha møtt faren beskrives han som streng. b) Talen er kort, morsom og med mye energi. c) Hun velger å tie. Fordi hun er redd for svaret.`, svar: `a) Uten å ha møtt faren beskriver fortelleren ham som streng. b) Talen er kort, morsom og energisk. c) Hun velger å tie fordi hun er redd for svaret.` },
        { grad: 3, sp: `Skriv om til to eller tre klare setninger: «Ved å bruke mange spørsmål i teksten uten å svare på dem og fordi det ikke sies hvem jeget er, noe som gjør leseren usikker, skapes det en stemning som er urolig.»`, svar: `For eksempel: *Teksten stiller mange spørsmål og svarer ikke på dem. Vi får heller ikke vite hvem jeget er. Usikkerheten skaper en urolig stemning.*` },
        { grad: 4, sp: nn(`Skriv eit avsnitt på nynorsk på 80–100 ord om ei bok du har lese. Bruk minst éi setning som byrjar med ei leddsetning, éi oppramsing med tre ledd og éi setning med *som ikkje*. Marker dei tre stadene.`), svar: nn(`Kontroller at verbet kjem rett etter kommaet når leddsetninga står først: *Då ho kom heim, var døra open.* Ledda i oppramsinga skal ha same form, og *ikkje* skal stå før verbet: *ein far som ikkje svarar*.`) },
        { grad: 5, sp: `Finn tre lange setninger i en tekst du har skrevet i år. Skriv dem om, og forklar for hver av dem hva problemet var. Finnes det en lang setning du vil beholde? Forsvar den.`, svar: `Et godt svar bruker begrepene hengende ledd, ujevn oppramsing, ordstilling og løsrevet leddsetning når de passer. En lang setning er verdt å beholde når rytmen gjør en jobb, for eksempel når den etterligner en tanke som ikke vil stoppe.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Test deg selv: Innenfor og utenfor", km: "KM14246 KM14244", inn: [
      `Her er en oppgave i samme form som på eksamen: to vedlegg og ett verb som bestemmer. Oppgaven lyder: *Skriv et essay der du utforsker og reflekterer over innholdet i tekstene.*`,
      { les: "Vedlegg 1", tekst: `Så gikk jeg tilbake til vertshuset, og mens jeg gikk gjennom de mørke gatene, grublet jeg på dette og hint, slik en gjør når dagens arbeid er over. […] og jeg tenkte på orgelet som drønnet i kapellet, og på de lukkede dørene i biblioteket; og jeg tenkte på hvor ubehagelig det er å bli stengt ute; og jeg tenkte at det kanskje er verre å bli stengt inne.`, av: "Virginia Woolf, A Room of One’s Own, 1929, oversatt for boka" },
      { les: "Vedlegg 2: Golvet", tekst: nn(`I bygda der eg voks opp, stod samfunnshuset ope. Nøkkelen hang på ein spikar bak tavla, og alle visste det. Så fekk vi nytt golv. Golvet var dyrt, og etter det fekk huset kortlesar. Kortet får du når du har teke kurs i golvvask, alarm og brannvern.

Eg har teke kurset. No står huset nesten alltid tomt, og golvet er like fint.

I haust stod tre ungar utanfor med ein ball. Dei kika inn gjennom glaset i døra. Eg hadde kortet i lomma. Eg hadde òg dårleg tid. Golvet skein.`), av: "Skriven for boka" },
      `### Se på setningene

Den siste setningen hos Woolf er lang, og den går i skritt. «Og jeg tenkte på … og på … og jeg tenkte …» Leddene er bygd likt, så vi går oss ikke bort. Semikolonene er små stopp under gatelyktene. Så kommer den tanken alt har vært på vei mot, og den er formet som et forbehold: *kanskje*. I originalen står det «locked out» og «locked in». To små ord skiller de to skjebnene.

«Golvet» gjør det motsatte. Setningene er korte og ser uskyldige ut. «Eg har teke kurset.» «Eg hadde òg dårleg tid.» Fortelleren forklarer seg uten at noen har spurt om det, og uten å se på de tre ungene. Når noen gjør det, bør leseren spisse ørene.

### Før du skriver

Finn først det tekstene *deler*. Begge har en dør og noen som ikke kommer inn. Finn så det de er *uenige* om eller ser forskjellig på. Hos Woolf er det jeget som er stengt ute. I «Golvet» har jeget kortet. Den ene tenker over saken på vei hjem, den andre har dårlig tid. Det er i forskjellen essayet ditt kan begynne.

Spør deretter hva du vet om dette som tekstene ikke vet. En garderobe, et gruppebilde, en låst dør på en bensinstasjon. Velg det minste. Et lite bilde bærer mer enn et stort.

### To åpninger

Her er to åpninger av samme besvarelse. Den første er på middels nivå, den andre svært god.`,
      { f: merk13(`I begge tekstene handler det om å være utenfor. [1] Woolf skriver om å bli stengt ute av et bibliotek, og i «Golvet» er det noen barn som ikke får komme inn i et samfunnshus. Å være utenfor er noe alle har opplevd. [2] Jeg har også følt meg utenfor noen ganger, for eksempel da jeg byttet skole. [3] Utenforskap er et stort problem i dagens samfunn. [4]`, ["Tydelig og riktig: Temaet er funnet.", "Sant om alt, og derfor lite sagt.", "Her er det noe! Hva skjedde den dagen?", "Hopper til den store tanken uten bro."], { tittel: "Åpning 1" }), t: "Middels: Tekstene er forstått, men blir gjengitt. Det personlige er nevnt, ikke vist.", stor: true },
      { f: merk13(`Den nye skolen hadde en dør som så ut som om den gikk utover. Den gikk innover. I to uker sto jeg og dro, mens folk gikk rundt meg og dyttet. [1] Ingen lo. Det var det verste. [2] Woolf mener at det kanskje er verre å bli stengt inne enn ute, og jeg har lenge trodd at hun sa det for å trøste seg selv. [3] Men den som forteller i «Golvet», har kortet i lomma og er den eneste som ikke får fred. [4]`, ["Konkret, selvironisk bilde.", "Kort setning med tyngde.", "Snakker med vedlegget og er uenig.", "Setter tekstene mot hverandre."], { tittel: "Åpning 2" }), t: "Svært god: Bildet er lite og nøyaktig, og begge vedleggene får en oppgave.", stor: true },
      `Åpning 2 er ikke mer privat enn åpning 1. Den er bare mer presis. Den sier aldri ordet *utenforskap*, og likevel er det umulig å ta feil av temaet. Legg også merke til at den tillater seg å tvile på Virginia Woolf.

### Når du er ferdig med utkastet

Les gjennom med én farge for hvert lag: konkret, personlig, allment. Er hele siste halvdel i én farge, trenger teksten en tur til. Kontroller deretter setningene med regelen i 10C. Et essay skal kunne snuble i tankene, men ikke i grammatikken.

Kontroller også at en leser som ikke har sett vedleggene, kan følge deg. Nevn forfatter, tittel og situasjon med noen få ord første gang: «Hos Virginia Woolf går en kvinne hjem etter å ha blitt avvist ved en biblioteksdør.» Det er ikke et referat. Det er en håndsrekning. Siterer du, bruker du anførselstegn, og du siterer kort.

Sett til slutt en tittel. «Å være utenfor» er en overskrift på et tema. «Døra som gikk innover» er begynnelsen på et essay.` ],
      oppg: [
        { grad: 1, sp: `Hvorfor er huset i «Golvet» nesten alltid tomt?`, svar: `Fordi man trenger kort og kurs for å komme inn. Det som skulle verne golvet, stengte folk ute.` },
        { grad: 2, sp: `Forklar virkningen av den siste setningen i «Golvet».`, svar: `Den gjentar bildet av golvet og gjør det til en dom. Golvet er perfekt fordi ingen bruker det. Fortelleren sier ikke at hen angrer, men lar oss se hva hen valgte.` },
        { grad: 3, sp: `Finn setningsfeilene og rett dem: «Som leser blir teksten trist. Fordi ungene ikke får spille. Golvet er blankt, dyrt og ingen bruker det.»`, svar: `«Som leser synes jeg teksten er trist, fordi ungene ikke får spille. Golvet er blankt, dyrt og ubrukt.» Hengende ledd, løsrevet leddsetning og ujevn oppramsing.` },
        { grad: 4, sp: `Skriv fortsettelsen på åpning 2, 200–250 ord. Den skal inneholde en digresjon og en vending.`, svar: `Pass på at døra som gikk innover, kommer tilbake. En mulig vending: Noen må ha sett at jeg-et dro, og latt være å si det. Da er spørsmålet hvem i «Golvet» jeg-et ligner på.` },
        { grad: 5, sp: `Skriv hele essayet, 800–1000 ord, på hovedmål eller sidemål. Vurder det etterpå med tre spørsmål: Utforsker jeg vedleggene? Veksler jeg mellom erfaring og kunnskap? Har språket virkemidler som gjør en jobb?`, svar: `De tre spørsmålene bygger på Udirs kjennetegn for essay på eksamen. På høyeste nivå er bruken av vedleggene relevant og nyansert, vekslingen selvstendig, og virkemidlene fungerer svært godt i teksten.` }
      ] }
  ],
  sam: ["Essay betyr forsøk. Tanken skal bevege seg.", "Gå fra konkret bilde til personlig refleksjon til allmenn tanke.", "En digresjon skal komme hjem med noe.", "På eksamen er vedleggene samtalepartnere, ikke pynt.", "Finn verbet, og spør hvem som gjør det."],
  samf: kjede13("Tre lag i et essay", [["Konkret", "Lappen hang|i heisen.", BLA13], ["Personlig", "Jeg kan|ni koder.", OKER13], ["Allment", "Noen trenger|å bli spurt.", LIL13]])
}]]);
}
