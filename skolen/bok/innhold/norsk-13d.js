/* Norsk VG3, kapittel 4: dialekter, talemål og identitet (l13-dialekter, l13-talemal, l13-sprak-identitet). Se merknaden øverst i norsk-13.js. */
{
const { BLA13, OKER13, ROD13, GRO13, LIL13, GRA13, SV13, nn, p13, r13, c13, t13, ark13, merk13, kjede13, manus13, tid13, soyler13, merket13, dor13, dorkort13 } = BOKER["norsk-13"].v;

// Tonegangen i «boka» som to kurver
const tone13 = (() => { const S = (x, navn, d, f, sted) => t13(x + 140, 28, navn, { s: 20, v: 700, f }) + p13(`M${x + 20} 150 H${x + 260}`, "none", GRA13, 1.5, `stroke-dasharray="3 5"`) + p13(d, "none", f, 6, `stroke-linecap="round"`) + t13(x + 70, 184, "bo-", { s: 20, v: 700 }) + t13(x + 210, 184, "-ka", { s: 20, v: 700 }) + t13(x + 140, 214, sted, { s: 17 });
  return ark13(640, 230, S(10, "Lågtone", "M50 134 C110 136 130 122 160 92 S230 58 252 56", BLA13, "Østlandet og Trøndelag") + S(340, "Høgtone", "M380 56 C420 58 450 70 480 96 S550 134 582 136", ROD13, "Vestlandet og Nord-Norge"), "To kurver over ordet boka. Lågtone begynner lavt og stiger. Høgtone begynner høyt og faller.", 620); })();

// Skarre-r som hopper fra by til by
const hopp13 = tid13(1600, 2000, [[1650, "1600-tallet|Paris", ROD13, 1], [1800, "ca. 1800|Bergen og|Kristiansand", BLA13, 1], [1900, "født ca. 1900|byer og bygder|omkring", OKER13, -1, -16], [1970, "født ca. 1970|store deler|av kysten", GRO13, 1, 4]], { alt: "Tidslinje for skarre-r: Paris på 1600-tallet, Bergen og Kristiansand omkring 1800, så byene og bygdene rundt, og et stort område langs kysten hos dem som er født omkring 1970.", h: 222, m: 108 });

(BOKER["norsk-13"].mer = [...(BOKER["norsk-13"].mer || []), () => [{ navn: "Skibbolet", f: dor13(4), laer: ["å kjenne igjen målmerker og plassere et talemål", "å forklare hvordan og hvorfor talemål endrer seg", "å drøfte sammenhengen mellom språk, kultur og identitet", "å bruke forskning når du mener noe om språk"],
  inn: [`Det har vært et slag, og taperne prøver å komme seg hjem. Veien går over elva, og vinnerne vokter vadestedet. Vaktene kan ikke se hvem som er hvem. De kan bare høre det.`,
    { les: "Ved Jordans vadesteder", tekst: `Og gileadittene stengte vadestedene over Jordan for Efra’im; og hver gang det kom en efra’imitt som hadde flyktet fra slaget og sa: La mig slippe over, da sa Gileads menn til ham: Er du en efra’imitt? Han svarte: Nei. Da sa de til ham: Si sjibbolet! Men han sa sibbolet, for han kunde ikke uttale det riktig. Så grep de ham og slo ham ihjel ved Jordans vadesteder; og det falt dengang to og firti tusen av Efra’im.`, av: "Dommernes bok 12, 5–6. Det Norske Bibelselskaps oversettelse fra 1930" },
    `Ordet betyr *kornaks*. Betydningen spilte ingen rolle. Det avgjørende var den første lyden, sj eller s, og den kan ingen gjemme på når noen ber deg si den.

Et *skibbolet* (også skrevet *sjibbolet*) er i dag et kjennetegn som avslører hvilken gruppe en person hører til. De fleste skibboletene våre er heldigvis fredelige. Noen sier *sjino*, noen sier *skolebolle*, noen sier *wallah*, og noen skriver *hverandre* med stor selvtillit. Etter et par sekunder har vi plassert dem alle.`,
    { f: dorkort13(4, "Vadestedet", [["Verket", "Dommernes bok, kapittel 12"], ["Vil gjennom", "flyktningene, over og hjem"], ["Nøkkelen", "én språklyd"], ["Du står", "hos vaktene og hører etter"]]), t: "Det fjerde dørkortet." }],
  del: [
    { navn: "Hvor er du fra?", ferd: ["l13-dialekter"], km: "KM14241", inn: [
      `En *dialekt* er et talemål som hører til et geografisk område. En *sosiolekt* er et talemål som hører til en sosial gruppe. *Idiolekten* er måten akkurat du snakker på. Alle tre er i bruk på en gang hver gang du åpner munnen.

I de fleste land lærer folk seg et *standardtalemål* som de bruker på jobben, på skolen og i nyhetene. Norge har ikke noe offisielt talespråk. Bokmål og nynorsk er skriftspråk, selv om Ivar Aasen bygde nynorsken på dialektene. Her kan en statsråd, en kirurg og en nyhetsreporter snakke dialekt uten at noen hever øyenbrynene. Slik har det ikke alltid vært. Før *dialektbølgen* i 1970-årene var det vanlig å legge bort dialekten når man skulle si noe offentlig.

### Målmerker

Språkforskere sammenligner talemål ved hjelp av *målmerker*. Det er språktrekk som kan avgrenses på kartet. Du trenger ikke kunne alle, men disse bør du kjenne igjen når du hører dem.`,
      { tab: [["Målmerke", "Hva er det?", "Eksempel"], ["Tonegang", "Om et ord som *boka* begynner lavt eller høyt", "se figuren"], ["Tjukk l", "Tungespissen slår mot ganen og fram", "sol, dal, gard, bord"], ["Skarre-r", "R-lyden lages bak i munnen", "Bergen, Stavanger, Kristiansand"], ["Palatalisering", "N, l, t eller d får en j-aktig klang", "mannj, ballj, nattj"], ["Retrofleks", "R smelter sammen med tannlyden etter", "barn, kart, kurs"], ["Kløyvd infinitiv", "Noen infinitiver ender på *-a*, andre på *-e*", "å vera, men å skrive"], ["Apokope", "Den siste vokalen faller bort", "å kast, å skriv"], ["Bløte konsonanter", "P, t, k blir b, d, g etter lang vokal", "ei piba, å tabe, ei bog"]], t: "Åtte målmerker." },
      { f: tone13, t: "To melodier for det samme ordet. Grensa mellom dem går ved Lillesand på Sørlandet." },
      `### Fire områder

De norske dialektene deles gjerne i fire hovedområder. Tonegangen og tjukk l skiller øst fra vest, og infinitiven sorterer videre. Tabellen er grov. Innenfor hvert område er det store forskjeller, og langs grensene går alt over i hverandre.`,
      { tab: [["Område", "Tonegang og lyder", "Infinitiv", "«Jeg skal ikke kaste boka»"], ["Østlandsk", "Lågtone, tjukk l, retroflekser", "kløyvd, eller *-e*", "Je ska itte kaste boka. Jæ ska ikke kaste boka."], ["Trøndersk", "Lågtone, tjukk l, palatale lyder", "ofte apokope", "Æ ska itj kast boka."], ["Vestlandsk", "Høgtone, ikke tjukk l, skarre-r mange steder", "*-a* eller *-e*", "Eg ska ikkje kasta boka."], ["Nordnorsk", "Høgtone, palatale lyder mange steder", "*-e* eller apokope", "Æ ska ikkje kaste boka."]], t: "Slik noen i hvert område kunne ha skrevet det i en melding." },
      { regel: `**Når du skal plassere et talemål,** hør først etter tonegangen, så etter *jeg* og *ikke*, så etter infinitiven, og til slutt etter enkeltlyder. Nevn minst to målmerker som peker samme vei. Ett alene kan lure deg: Det finnes *eg* på Østlandet også, i øvre Telemark og Hallingdal.` },
      `### Å høre etter som en fagperson

Den som ikke er vant til det, hører *rare ord*. Den som kan faget, hører *systemet*. En trønder som sier *å kast* og *å skriv*, slurver ikke med endingene. Regelen er at den siste vokalen faller bort, og den blir fulgt like nøye som andre følger sin.

Språkforskere har et navn på kartgrensa for et slikt trekk. Den kalles en *isogloss*. Tegner du mange isoglosser på det samme kartet, ser du at de sjelden følger kommunegrensene. De følger fjell, fjorder og gamle kirkesokn, altså steder der folk møttes eller ikke møttes.

Det samme gjelder ordstilling og bøying. Noen på Vestlandet spør *Kva du heiter?*, og noen i Nord-Norge *Ka du heite?*. Verbet står på tredjeplass, og det er helt etter reglene i de dialektene.

Å *legge om* er å tilpasse talemålet sitt til omgivelsene. Noen gjør det når de flytter, noen bare når de snakker med en fremmed i telefonen, og noen gjør det aldri. Det er lett å mene noe om de som gjør det. Husk at den samme personen kan legge om for å bli forstått, for å høre til, for å slippe spørsmål eller uten å merke det.`,
      { eks: `Hvor er avsenderen fra? «Eg rakk ikkje å kjøba middag, så me må eda det me har.»`, los: ["*Pronomenene:* *Eg* og *me* er vanlige på store deler av Vestlandet. De finnes også i noen dalstrøk på Østlandet, så de avgjør ikke saken alene.", "*Infinitivene:* Både *kjøba* og *eda* ender på *-a*. Det passer med vestlandsk. En østlending med kløyvd infinitiv kunne ha sagt *å eta*, men da ville det hett *å kjøpe*.", "*Konsonantene:* Med *b* i *kjøba* og *d* i *eda* har vi bløte konsonanter. De hører til langs kysten på Sørlandet og i den sørlige delen av Rogaland.", "*Det som mangler:* En melding viser verken tonegang eller r-lyd. De to måtte du ha hørt.", "*Svaret:* «Trolig sør i Rogaland. Tre målmerker peker samme vei: pronomenene, infinitiven på *-a* og de bløte konsonantene. Skarrer personen og har høgtone, er jeg ganske sikker.»"] },
      { feil: `«I Bergen snakker de bokmål.»`, rett: `«Bergensdialekten har noen former som ligner på bokmål, for eksempel *ikke*.» Ingen snakker bokmål eller nynorsk. Det er skriftspråk. En kan lese dem høyt, og det kalles gjerne *normert* tale.` } ],
      oppg: [
        { grad: 2, sp: `Hva er forskjellen på dialekt, sosiolekt og idiolekt? Lag ett eksempel på hver.`, svar: `Dialekt: talemålet i et område, for eksempel i Gudbrandsdalen. Sosiolekt: talemålet i en sosial gruppe, for eksempel blant dem med høy utdanning i en by, eller i et yrke. Idiolekt: måten én person snakker på, for eksempel at du alltid sier «sant» til slutt.` },
        { grad: 3, sp: `Plasser talemålene i ett av de fire områdene, og nevn to målmerker for hver. a) «Æ kainn itj gjør alt, mannj!» b) «Eg har ikkje lyst te å gjera det i mårå.» c) «Je vil itte væra her og vente.»`, svar: `a) Trøndersk: *itj*, apokope i *gjør*, palatalisering i *mannj*. b) Vestlandsk: *eg* og *ikkje*, infinitiv på -a (*gjera*). c) Østlandsk: *je* og *itte*, og *væra* på -a ved siden av *vente* på -e, altså kløyvd infinitiv.` },
        { grad: 4, sp: `Finn feilen i resonnementet: «Hun sier *eg*. Altså er hun fra Vestlandet.» Hvilke målmerker ville du lyttet etter for å kontrollere det?`, svar: `*Eg* brukes også i deler av Telemark, Hallingdal og andre steder. Ett målmerke er for lite. Lytt etter tonegang (høg- eller lågtone), tjukk l og infinitiven. Har hun lågtone og tjukk l, er hun neppe fra Vestlandet.` },
        { grad: 5, sp: `Lag en plan for en liten undersøkelse av talemålet i klassen din eller på et sted du kjenner. Hvilke tre målmerker vil du se på, hvordan får du folk til å snakke naturlig, og hva må du passe på når du tar opp stemmen til noen?`, svar: `Velg målmerker der du venter forskjeller, for eksempel kj/sj, infinitiv og *ikke*. La folk fortelle om noe de er opptatt av, så glemmer de å passe på språket. En stemme er en personopplysning: Be om tillatelse før du starter, si hva opptaket skal brukes til, slett det når du er ferdig, og bruk ikke navn. Si også fra om at fem personer ikke er nok til å si noe om en hel by.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Lyder som flytter", ferd: ["l13-talemal"], km: "KM14241", inn: [
      `«Det er en utbredt myte at dialekter er stabile», skriver Store norske leksikon (i vår oversettelse fra nynorsk). Talemål har alltid endret seg. Det nye er tempoet, og at vi har opptak som viser det.

Forskere kan sammenligne eldre og yngre på samme sted til samme tid. Snakker de unge annerledes enn de gamle, er det *kanskje* en endring på gang. Kanskje, for det kan også hende at de unge kommer til å snakke mer som foreldrene når de blir eldre.

### Fem endringer`,
      { tab: [["Endring", "Hva skjer?", "Eksempel"], ["Regionalisering", "Talemålene i en region blir likere, og særtrekk fra små steder faller bort", "Trøndelag: *å vårrå* blir *å værr*"], ["Sammenfall", "To språklyder blir til én", "*Kjøkken* blir *sjøkken*"], ["Forenklet bøying", "Former går ut av bruk eller blir likere", "Dativ («på vega», «oppi dalom») brukes mest av eldre"], ["Nye ord", "Ordforrådet får påfyll, fra engelsk og fra andre språk i nærmiljøet", "*cringe*, *wallah*"], ["Dialektskriving", "Folk skriver slik de snakker, særlig i meldinger", "«Ka du driv me?»"]], t: "Den siste endringen gjelder skriving, men den er tegn på at talemålet har fått høyere status." },
      `*Regionalisering* betyr ikke at alle begynner å snakke som i Oslo. I Trøndelag er det folkemålet i Trondheim som brer seg, og rundt Stavanger er det Stavanger-målet. Språkviteren Unn Røyneland intervjuet ungdom på Røros og Tynset til doktoravhandlingen sin fra 2005. De to stedene ligger fem mil fra hverandre, og talemålene var før ganske like. Nå går de hver sin vei: Røros mot Trøndelag, Tynset mot Østlandet.

Du møter også ordet *dialektutjevning* (eller *dialektnivellering*) om det samme: Forskjeller som før skilte nabobygder, blir borte.

### Lyder kan hoppe

Skarre-r er et godt eksempel på hvordan en uttale sprer seg. Forskere mener at den oppsto i Paris på 1600-tallet og hoppet fra by til by nordover. Derfra spredte den seg til bygdene omkring.`,
      { f: hopp13, t: "Skarre-r på vandring. De to siste punktene bygger på en undersøkelse av Arne Kjell Foldvik fra 1988." },
      `Så kan en lure på hva franskmennene hadde som var så fristende. Neppe selve lyden. En uttale sprer seg når den hører til noen man gjerne vil ligne på, eller når mange snakker med hverandre på tvers av grenser.

### Kj og sj

Sammenfallet av kj-lyden og sj-lyden er den endringen folk skriver flest leserbrev om. *Kjede* og *skjede*, *kjære* og *skjære*: For mange unge er det ingen forskjell. Bare rundt tjue ordpar i norsk skilles av de to lydene, og sammenhengen forteller nesten alltid hva som er ment. Språkviteren Helene Uri innrømmer at hun får frysninger av *fine skjoler* på NRK, men hun mener at det ikke er noe problem for kommunikasjonen (Klikk.no, 2025).

Slike sammenfall har skjedd før. Norrønt hadde en egen lyd som ble skrevet *þ*, som i engelsk *think*. Vi mistet den, og ingen savner den. Den som sier at språket forfaller, må kunne si når det var ferdig.`,
      { feil: `«Unge som sier *sjino*, er late og ødelegger språket.»`, rett: `«Sammenfallet er mest utbredt blant yngre. Kj-lyden er forholdsvis uvanlig i verdens språk, den ligner på sj, og barn lærer den seint.» Du kan mislike endringen, men skill mellom *smak* og *forklaring*.` },
      `### Hvorfor akkurat nå?

Forklaringene er av to slag. *Ytre* årsaker ligger i samfunnet: Folk pendler, flytter, går på videregående i nærmeste by og hører flere talemål enn før. *Indre* årsaker ligger i språket: Former som er sjeldne eller uregelmessige, er vanskeligst å lære for neste generasjon. Dativ er et eksempel på at begge virker sammen. Formene finnes ikke i skriftspråket og heller ikke i nabodialektene, så barna hører dem bare hjemme.

### En ny måte å snakke norsk på

I 1990-årene fikk mange øye på at ungdom i flerspråklige bydeler i Oslo hadde sin egen stil. Avisene kalte den *kebabnorsk*. Språkforskere bruker ordet *multietnolekt*, eller *multietnolektisk stil*. I prosjektet UPUS ble rundt 90 ungdommer i to bydeler i Oslo filmet mens de snakket med hverandre og med intervjuere.

Stilen kjennetegnes av lånord fra mange språk, en egen rytme og noen ganger en annen ordstilling: *I går jeg gikk på kino* i stedet for *I går gikk jeg på kino*. Språkforskeren Toril Opsahl har vist at *wallah* («ved Gud» på arabisk) gjør samme jobb som *jeg sverger* og *helt ærlig*. Ordet forteller at det som kommer, er sant og verdt å høre på.

De som bruker stilen, kan som regel også snakke «vanlig» oslomål, og de veksler etter hvem de snakker med. Det er altså et valg, og ikke norsk med feil. Vi har mange slike valg selv. Forskjellen er at noen av dem blir lagt merke til.`,
      { visste: `**Romanen lytter.** Oliver Lovrenski var ung da han debuterte med *Da vi var yngre* (2023), om fire gutter i Oslo. Han skriver uten store bokstaver og punktum, i korte biter, og personene snakker en multietnolektisk stil. Boka fikk Bokhandlerprisen samme år. Hundre og førti år tidligere gjorde Garborg noe lignende da han lot bondestudentene snakke hver sin dialekt i en roman.` } ],
      oppg: [
        { grad: 1, sp: `Hvilken av de fem endringene er dette? a) En gutt skriver «ke skjer» til en venn. b) I fire bygder ved samme fjord har ungdommene fått den samme uttalen av *ikke*. c) To søsken uttaler *kjøre* og *skjøre* likt.`, svar: `a) Dialektskriving b) Regionalisering c) Sammenfall` },
        { grad: 3, sp: `Forklar med egne ord hvorfor dativ er i ferd med å gå ut av bruk. Ta med én ytre og én indre årsak.`, svar: `Ytre: Barn og unge omgås folk fra andre steder på skole og jobb, og de bruker ikke dativ. Indre: Systemet er vanskelig å lære når det bare høres hos noen få, og formene får ingen støtte i skriftspråket.` },
        { grad: 4, sp: `I et leserbrev står det: «Om femti år snakker alle nordmenn likt, og det er nettets skyld.» Skriv et svar på 100–150 ord der du bruker *regionalisering* og minst ett eksempel fra kapitlet. Gi leserbrevet rett i noe.`, svar: `Rett i: Forskjellene mellom nabobygder blir mindre. Galt: Endringene går mot regionale talemål, ikke mot ett. Røros og Tynset er blitt mer ulike. «Nettets skyld» er for enkelt: Pendling, skole og flytting betyr mye, og endringer som skarre-r skjedde lenge før nettet. Et godt svar er høflig og presist.` },
        { grad: 5, sp: `Drøft påstanden: «Et talemål kan ikke være feil.» Finn det beste argumentet for og det beste argumentet imot, og ta stilling.`, svar: `For: Alle talemål har regler, og ingen av dem er offisielle. Det som kalles feil, er ofte bare nytt eller uvant. Imot: Man kan bomme på reglene i sitt eget talemål (forsnakkelser), og man kan bruke en stil som ikke passer situasjonen. Mulig konklusjon: Et talemål kan ikke være feil, men en ytring kan være misforståelig eller lite passende.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Kvar er du frå?", ferd: ["l13-sprak-identitet"], km: "KM14241", inn: [
      `Språket gjør to ting samtidig. Det sier noe *om verden*, og det sier noe *om deg*. *Identitet* er hvem du oppfatter deg som og blir oppfattet som. De to er ikke alltid enige. Du velger mye av måten du snakker på, men du velger ikke hva andre hører.

Teksten under er skrevet for boka. Eg-personen kommer fra Nordfjord og jobber som matbud i Oslo.`,
      { les: "Kven er det?", tekst: nn(`Alle dørene i Oslo spør om det same. *Kven er det?* seier dei, med litt surr i.

Eg lærte fort at «mat» ikkje var nok. Når eg sa det på min måte, vart det stille. Så kom det: «Hva sa du?» Eg tok det om att. «Hva?» Den tredje gongen sa eg det som dei på fjernsynet, og då kom summinga i låsen.

Yonas har aldri hatt det problemet. Han treng ikkje å seie noko særleg. Han seier «hei, det er maten», og døra er open før han er ferdig. Eg høyrde på han i to veker før eg skjøna kva det var. Han snakkar som dei.

Ein kveld bar vi saman, femten pizzaer til eit møte i eit burettslag. Yonas ringde på, låsen summa, og vi gjekk opp. Dama som opna, såg på meg. Så såg ho på Yonas. Så såg ho forbi han, ned trappa, som om det skulle kome ein til.

«Var det du som ringte på?»

«Det var meg», sa Yonas.

«Så godt norsk du snakker», sa ho. Ho meinte det venleg. «Hvor er du fra?»

«Fyrste etasje», sa Yonas. «Eg vaks opp i oppgangen ved sida av.»

På veg ned sa eg at eg skulle ynskje eg hadde røysta hans. Han heldt døra for meg.

«Og eg», sa han, «skulle gjerne ha lånt trynet ditt.»`), av: "Skrevet for boka" },
      `### Tre spørsmål til en tekst om språk

*Hvem blir hørt, og hvem blir sett?* I telefonen på veggen er Yonas innenfor med en gang, og fortelleren må prøve tre ganger. På trappa er det omvendt. Stemmen og ansiktet får hver sin dom.

*Hvem er det som plasserer hvem?* Dama gir en kompliment. Komplimenten forteller at hun ventet noe annet. Yonas svarer med etasjen. Han vet hva hun mener, og velger å misforstå.

*Hvordan er språket i teksten?* Fortelleren skriver nynorsk, dama snakker bokmålsnær dialekt, og Yonas blir gjengitt på nynorsk selv om han snakker som folk i Oslo. Fortelleren har oversatt ham. Han som ikke blir regnet med av naboen, blir altså tatt med i fortellerens eget språk. Du kan mene at det er fint, og du kan mene at det tar fra ham den stemmen teksten handler om. Begge deler er en tolkning.

### Hva sier forskningen?

En tekst kan vise hvordan noe kjennes. Vil du vite hvor vanlig det er, trenger du undersøkelser.

*Stemmen i telefonen.* I USA ringte forskere til de samme utleierne og spurte etter ledige leiligheter, med ulike talemål. Forskerne fant at utleierne forskjellsbehandlet dem som ringte, bare på grunnlag av stemmen. De fant også at lyttere kunne kjenne igjen dialekten langt oftere enn ved ren gjetting når de bare fikk høre ordet *hello* (Purnell, Idsardi og Baugh, 1999). Vadestedet har altså fått telefon.

*Stemmen på fjernsynet.* I 2009 undersøkte NRK og Språkrådet hva folk mente om talemålet i radio og fjernsyn. Omtrent tre av fire var positive til programledere som snakker dialekt. Deltakerne fikk også høre en nyhetsoppleser med bakgrunn fra Rwanda.`,
      { f: soyler13("Holdninger til talemål i NRK, 2009", [["Positive til programledere|på dialekt".replace("|", " "), 75, GRO13, "ca. 75 %"], ["Opplest nyhet: lett å forstå", 61, BLA13, "61 %"], ["Hun passer som oppleser", 31, ROD13, "31 %"]], { enhet: " %", mx: 100, x0: 300 }), t: "Kilde: NRK og Språkrådet, gjengitt i Dagbladet 2009. De to nederste søylene gjelder det samme lydklippet." },
      `Avstanden mellom de to nederste søylene er verdt å tenke over. Mange forsto henne godt og mente likevel at hun ikke passet. Tallene er gamle, og kanskje ville svaret vært et annet i dag. Det vet vi ikke uten å spørre igjen.

*Stemmen og ansiktet.* Unn Røyneland og Bård Uri Jensen har latt elever på videregående på seks steder på Østlandet og Vestlandet vurdere bilder og stemmer av ungdom med og uten innvandrerbakgrunn (publisert i 2020). De ville finne ut om den samme dialekten blir hørt på samme måte når ansiktet er et annet. Det blir den ikke. Røyneland (2017) skriver at gutter med utenlandsk utseende gjerne ble oppfattet som mindre norske når de snakket oslodialekt, enn når de snakket en annen dialekt.`,
      { regel: `**Bruk forskning slik:** Si *hvem* som har undersøkt, *når*, *hva de gjorde* og *hva de fant*. Skriv så hva funnet ikke kan fortelle. Da har du både belegg og forbehold.` },
      `### Språk og kultur

Med *kultur* mener vi her vanene, fortellingene og verdiene en gruppe deler. Språket bærer mye av den, særlig ordene som er vanskelige å oversette. Når et språk eller en dialekt går ut av bruk, blir ikke tankene borte, men noen måter å si dem på gjør det. Kapittel 9 handler om språk som ble presset ut med vilje.

Å høre til kan også være å høre til flere steder. Mange nordmenn har ett språk til bestemor, ett til vennene og ett til læreren. Det er ingen grunn til å spørre hvilket som er det *egentlige*.` ],
      oppg: [
        { grad: 1, sp: `Identitet er både hvordan du oppfatter deg selv, og hvordan andre oppfatter deg. Finn ett eksempel på hver av delene i «Kven er det?».`, svar: `Selv: Yonas ser på seg som en fra oppgangen ved siden av og svarer «Fyrste etasje». Andre: Dama på trappa går ut fra at han kommer fra et annet sted. Fortelleren opplever det samme i dørtelefonen, der dialekten gjør at han ikke slipper inn før på tredje forsøk.` },
        { grad: 2, sp: `Hvem i «Kven er det?» får problemer ved dørtelefonen, og hvem får problemer på trappa? Hva avgjør i hvert tilfelle?`, svar: `Ved dørtelefonen er det fortelleren, på grunn av dialekten. På trappa er det Yonas, på grunn av utseendet. Det første er noe man hører, det andre er noe man ser.` },
        { grad: 3, sp: `Tolk svaret «Fyrste etasje». Hva gjør Yonas med spørsmålet?`, svar: `Han tar det bokstavelig og svarer med det nærmeste stedet han kan. Dermed nekter han å være fra et sted langt borte, uten å krangle. Svaret viser også at spørsmålet hennes hadde et skjult innhold: Du er vel egentlig ikke herfra.` },
        { grad: 4, sp: `Bruk én av de tre undersøkelsene til å drøfte påstanden «I Norge er alle dialekter like mye verd». Skriv 120–180 ord. Ta med et forbehold.`, svar: `NRK-undersøkelsen (2009) støtter påstanden når det gjelder dialekt: Tre av fire var positive. Men den viser også en grense: Norsk med utenlandsk aksent ble forstått av flere enn dem som ville ha den i nyhetene. Forbehold: Undersøkelsen er fra 2009, og den spør om programledere, ikke om jobbsøkere eller naboer. Holdninger folk oppgir, er heller ikke det samme som det de gjør.` },
        { grad: 5, sp: `Tilbake til din egen dør. Skriv hva du ville hørt der dersom du sto med lukkede øyne en ettermiddag. Bruk 150–250 ord. Hvem snakker hvordan, og hvem ville du ha lukket opp for? Du kan skrive på det språket eller den dialekten du vil.`, svar: `Se etter om leseren kan høre forskjell på stemmene uten at du navngir dialekten. To–tre lydnære former er nok. Det mest interessante er ofte stedet der du merker din egen dom: Hvem har du plassert før de var ferdige med setningen?` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Test deg selv: Garden Braut", km: "KM14241 KM14237", inn: [
      `Arne Garborgs roman *Bondestudentar* (1883) handler om Daniel, sønn av en fattig bonde på Vestlandet. Han vil bli prest. Først ser han opp til embetsmennene, som han seinere skal prøve å ligne på. I tankene hans er de et helt tårn, fra lensmannen nederst til kongen på toppen. *Reidde Leir* betyr *laget leire*, *brækad* betyr *breket*, og å *knote* er å legge om på en måte som høres.`,
      { les: "Daniel hører storfolk snakke", tekst: `Dei, som høyrde med i dette Taarnverkét, var store og megtige og fine og kloke; men dei, som ikkje fekk vera med der, var liksom Israels Born i Ægypten, daa dei gjekk og reidde Leir for Kong Farao. […] Det var Karar, som hadde Magt. Og slik som dei talad. Det var som aa høyra Guds Ord sjølv. Det var ikkje dette tunge, seine Maalet, som Bønderne gjekk og brækad i, og som dei skjemdest yver sjølve, so dei knotad, naar dei skulde tala med betre Folk; nei, det var eit Englemaal, eit Høgtidsmaal, som Ein kunde kjenna seg reint uppbygd av aa høyra. – Og so var dei so lærde og kloke. Naar dei talad til ein, so galdt det berre um at vera gløgg til aa forstaa, og snøgg til aa samtykkja.`, av: "Arne Garborg: Bondestudentar (1883), etter utgaven på bokselskap.no" },
      `Daniel kommer til byen og begynner på Latinskolen.`,
      { les: "Surbrød", tekst: `«Klassekammeratarne», som saag, at han var snild, gav seg strakst til aa gjera Narr av han, fordi han var Bondetamp, og fordi han talad Landsmaal. Og tilslutt gav dei seg til aa gjera Narr av Namnet hans.

Han var innskreven i Bøkerne som «Daniel Olsen Sørbrød». Det sagde seg daa sjølv, at han snart vart heitande «Surbrød».`, av: "Bondestudentar, kapittel III" },
      `Seinere går han på en skole i Kristiania der mange av studentene er bønder, og der noen er opptatt av det norske. De mener han må ha et ordentlig navn.`,
      { les: "Eit norskt Namn", tekst: `«Jau», svarad Daniel modigt, «Garden heiter Sørbr–brød». «Sørbrød, det var rart», sagde Haugum. «Segjer dei Sørbrød, Folk der burte?» – «N–ei», svarad Daniel uviss, «Folk segjer ikkje so; men det skrivst so.» «Kva segjer Folk daa?» spurde Haugum. «Folk –; dei segjer …» – «Folk segjer væl Sør-Braut», lagde Markus Olivarius myndigt inn; han kunde Landsmaal. «Ja», sagde Daniel; «dei segjer Sørbraut.» «Altso heiter Garden Sørbraut daa», dømde Haugum; «og det skulde ikkje vera godt nok?» – «Sørbraut?» spurde Daniel med store Augo. […] «Sør» og «Nord» er berre Tillegg; Braut er Namnet, og Braut, bør De heita.»`, av: "Bondestudentar, kapittel IV" },
      { f: kjede13("Ett navn, fire dommer", [["Heime", "Sørbraut,|slik folk|sier det", GRO13], ["I bøkene", "Sørbrød,|slik det|skrives", GRA13], ["På skolen", "Surbrød,|et klengenavn", ROD13], ["Vennene", "Braut,|norsk og|staselig", BLA13]]), t: "Navnet på garden skifter etter hvem som eier språket." },
      `*Braut* betyr *vei*. Hvordan ble det til *Brød*? Markus Olivarius gir danske futer skylda: De skrev ned navnene uten å kunne dialekten, og så ble det stående i papirene. Slike fordanskede skrivemåter finnes det mange av i gamle dokumenter. Merk også hvor alvorlig diskusjonen blir. Fire unge menn som aldri har sett garden, slår fast hva den heter.

Romanen er satirisk, og ironien rammer flere enn embetsmennene. Daniel blir ikke fri da han får det norske navnet. Han får det av noen som vet bedre enn ham hva han heter, og han går med på det «dersom det gjekk an». Seinere i boka gjør han det han kan for å bli en av de fine, og det koster andre dyrt.

Legg også merke til hvem som *forteller*. Garborg skriver hele romanen på landsmål. Fortelleren bruker altså det «tunge, seine Maalet» når han forklarer at Daniel skammer seg over det, og han viser i samme åndedrag at det kan brukes til ironi, latin og lange tankerekker. Formen svarer på det hovedpersonen tror. Det er vanskelig å få sagt på en annen måte.

Svar på oppgavene uten å slå opp i resten av kapitlet. Se etterpå hva du måtte lete etter.` ],
      oppg: [
        { grad: 1, sp: `Hva slags ord bruker Daniel om språket til embetsmennene, og hva slags ord om bøndenes? Finn to av hver.`, svar: `Embetsmennene: «Englemaal», «Høgtidsmaal», «Guds Ord». Bøndene: «tunge», «seine», «brækad».` },
        { grad: 2, sp: `Hva vil det si at bøndene «knotad»? Hvilket fagord bruker vi om det samme uten å gjøre narr?`, svar: `De la om talemålet for å høres finere ut, og det hørtes. Fagordet er å *legge om* (dialekten). *Knote* er nedsettende.` },
        { grad: 3, sp: `Vis hvordan maktforholdet mellom gutten og storfolket kommer fram i den siste setningen i det første utdraget.`, svar: `«Naar dei talad til ein, so galdt det berre um at vera gløgg til aa forstaa, og snøgg til aa samtykkja.» Samtalen går én vei. Den som blir snakket til, skal bare forstå og si ja. *Berre* er ironisk: Fortelleren ser det Daniel ikke ser.` },
        { grad: 3, sp: `Daniel stammer («Sørbr–brød») og nøler («N–ei») i det tredje utdraget. Hvorfor er spørsmålet så vanskelig?`, svar: `Han er blitt mobbet for navnet og skammer seg. Dessuten har han to svar: det som er skrevet, og det folk sier. Han regner det skrevne som det riktige, og han skjønner ikke at noen kan mene at det folk sier, er godt nok.` },
        { grad: 4, sp: `Sammenlign Daniel med fortelleren i «Kven er det?». Hva har de felles, og hva er annerledes? Bruk begrepene *status* og *identitet*.`, svar: `Begge legger om for å bli godtatt og kjenner at dialekten deres stenger en dør. I 1883 har dialekten lav status overalt, og Daniel skammer seg. I den nye teksten er dialekt akseptert, og problemet er bare å bli forstått; fortelleren skammer seg ikke. For Yonas er det omvendt: Språket gir status, utseendet tar den fra ham. Hos Daniel er identiteten noe andre deler ut, også vennene hans.` },
        { grad: 5, sp: `Vaktene ved Jordan, klassekameratene, Haugum og dama på trappa har noe til felles. Skriv et resonnement på 200–300 ord om hvem som får bestemme hva som er riktig uttale. Bruk minst to av tekstene og ett fagbegrep fra kapitlet.`, svar: `Et godt svar finner et felles punkt (de som spør, står alltid innenfor og bestemmer hva svaret skal høres ut som) og en forskjell (vaktene dreper, klassekameratene ler, Haugum er vennlig, dama mener det godt). Poenget kan være at vennlighet ikke opphever makten: Også Haugum forteller Daniel hva han heter. Fagbegreper: skibbolet, legge om, standardtalemål, status, sosiolekt.` }
      ] }
  ],
  sam: ["Dialekt hører til et sted, sosiolekt til en gruppe og idiolekt til én person.", "Tonegang, tjukk l og infinitiv skiller de fire dialektområdene. Bruk alltid minst to målmerker.", "Talemål endrer seg ved regionalisering, sammenfall, forenklet bøying og nye ord.", "Årsakene kan være ytre (kontakt, flytting, skole) og indre (det som er sjeldent, er vanskelig å lære).", "Multietnolektisk stil er et valg som viser tilhørighet, og ikke norsk med feil.", "Språket sier noe om verden og noe om deg. Hva andre hører, bestemmer du ikke alene."],
  samf: kjede13("Når du møter et talemål", [["Beskriv", "Hvilke|målmerker?", BLA13], ["Plasser", "Sted, gruppe,|situasjon", GRO13], ["Forklar", "Ytre og indre|årsaker", OKER13], ["Drøft", "Hvem dømmer,|og med hvilken|rett?", ROD13]])
}]]);
}
