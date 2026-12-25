/* Norsk VG1, kapittel 7: Språkene i nord (l11-samiske-sprak, l11-fornorsking, l11-samisk-litt). Februar.
   Samiske ord er slått opp i Store norske leksikon og Wiktionary (guolli, viessu, moai). Lovene er sitert fra Lovdata: sameloven § 1-5, språklova §§ 5–6, opplæringslova §§ 3-2, 3-3 og 6-2, tolkeloven § 4.
   Instruksen fra 1898 og sitatet av Isak Saba er gjengitt etter Store norske leksikon (modernisert skrivemåte), kongens tale fra 1997 etter kongehuset.no og vedtaket fra 2024 etter Innst. 30 S (2024–2025).
   Joiketeksten fra 1673 er gjendiktet til denne boka. «Det var ingenting» og setningene om samisk samtid er skrevet til boka.
   Spor: Elle Marit sier at brød heter láibi. Selam tror det er skiltet som er feil skrevet. */
{
const { under11, kjede11, nn, BLA11, OKER11, ROD11, GRO11, LIL11, GRA11, KANT11, r11, c11, p11, t11, ark11, boks11, avsn11, brev11, merk11, skilt11, logg11 } = BOKER["norsk-11"].v;

const INGENTING = nn(`Bestemor mi snakka når ho sov. Eg låg på ein madrass ved sida av og høyrde på. Det var ikkje norsk.

Om morgonen spurde eg kva ho hadde sagt. «Det var ingenting», sa ho, og skar brød.

Eg spurde mor. Ho sa at bestemor nok hadde drøymt om noko frå gamle dagar. Eg spurde onkelen min. Han sa at slikt skulle eg ikkje spørje om, og så såg han lenge ut av vindauget.

Eg var fjorten år før nokon sa ordet høgt. Det var ein lærar, og han sa det om eit anna menneske.

No er eg førtiseks og går på kurs kvar tysdag. Vi er sju stykke. Vi har lært å seie kva vi heiter, og kvar vi bur. I førre veke lærte vi å telje til ti.

Eg står på kjøkenet og seier det høgt når det ikkje er nokon heime. Det høyrest ikkje ut som henne enno. Men eg veit korleis det skal høyrast ut. Eg har høyrt det om natta.`);
const JOIK = `Sol, skinn varmt over Oarrejávri!
Kom jeg meg opp i toppen av grana
og visste at jeg så Oarrejávri,
der hun går i lyngen,

da hogg jeg ned hvert eneste tre
som nylig har vokst opp her,
da kvistet jeg hver grein
som står med sitt vakre grønne.

Jeg fulgte skyene, de lette skyene
som driver mot Oarrejávri,
om jeg kunne fly dit på vinger, kråkevinger.

Men jeg har ingen vinger, ikke kvinandas vinger,
og ikke gåsas føtter, gåsas gode føtter,
som kan bære meg til deg.`;
const SVAR = `Kjære Inger Mikalsen!

I august fikk du et svar fra oss på innlegget ditt. Det var jeg som sendte det. Jeg hadde ikke lest brevet ditt, for jeg kan ikke samisk, og jeg spurte ingen som kan. Likevel svarte jeg som om jeg visste hva jeg sa nei til.

Det var ikke riktig, og jeg ber om unnskyldning.

Brevet ditt ligger ikke lenger i en skuff. Det ligger på pulten min. Du har sagt at ingen skal oversette det for deg, og det skal ingen gjøre. Vi skal finne ut om avisa kan trykke det slik det er skrevet. Det kan ta tid, for det er flere enn meg som må være enige.

Jeg kommer gjerne når løvet er sprunget.`;

/* ---------- Tegninger ---------- */
// Språkene langs en linje fra sørvest til nordøst, med «én fisk» til høyre
const SPRAK7 = [["sørsamisk", 6, 150, "akte guelie", 1], ["umesamisk", 92, 116, "aktte guöllie"], ["pitesamisk", 126, 112, "akkta guolle"], ["lulesamisk", 158, 122, "akta guolle", 1], ["nordsamisk", 206, 172, "okta guolli", 1], ["enaresamisk", 296, 116, "ohtâ kyeli"], ["skoltesamisk", 318, 124, "õhtt kueʹll"], ["kildinsamisk", 338, 124, "э̄ххт кӯлль"], ["tersamisk", 368, 104, "акт кыллe"]];
const band11 = () => ark11(640, 342, t11(6, 20, "sørvest", { s: 17, a: "start", v: 600, f: GRA11 }) + t11(468, 20, "nordøst", { s: 17, a: "end", v: 600, f: GRA11 }) + p11("M82 15H386M386 15l-9 -5M386 15l-9 5", "none", GRA11, 2) + t11(562, 20, "én fisk", { s: 18, v: 700 }) +
  SPRAK7.map(([n, x, b, o, rett], i) => { const y = 34 + i * 34; return r11(0, y - 2, 640, 32, i % 2 ? "transparent" : `color-mix(in srgb,${BLA11} 7%,transparent)`) + r11(x, y + 1, b, 26, rett ? BLA11 : "#8494a8", 5) + t11(x + b / 2, y + 20, n, { s: 17, f: "#fff", v: 600 }) + t11(562, y + 20, o, { s: 19, v: 600 }); }).join(""), "Ni samiske språk ordnet fra sørvest mot nordøst, med uttrykket for én fisk på hvert av dem. Nabospråk har ord som ligner.", 620);
// Tre generasjoner: en lenke brytes
const ledd11 = () => ark11(640, 236, [["Besteforeldre", "samisk eller kvensk hjemme,|norsk på skolen", GRO11], ["Foreldre", "forstår alt,|svarer på norsk", OKER11], ["Barn", "kan noen få ord|og hører at de mangler", ROD11]].map(([n, t, f], i) => { const x = 108 + i * 212; return `<path d="M${x - 74} 56h148a28 28 0 0 1 0 56h-148a28 28 0 0 1 0 -56z" fill="none" stroke="${f}" stroke-width="${[13, 8, 4][i]}"${i > 1 ? ` stroke-dasharray="14 11"` : ""}/>` + t11(x, 91, n, { s: 20, v: 700 }) + t.split("|").map((l, j) => t11(x, 166 + j * 23, l, { s: 17, v: 500 })).join(""); }).join("") + t11(320, 24, "Et språk kan bli borte på tre ledd", { s: 19, v: 700 }), "En kjede med tre ledd: besteforeldre, foreldre og barn. Leddene blir tynnere, og det siste er nesten borte.", 620);
// Tidslinje fra 1851 til 2024
const TID7 = [["1851", "Finnefondet: penger til skoler som fremmer norsk", 0], ["1898", "Wexelsenplakaten: samisk og kvensk bare som nødhjelp", 0], ["1902", "Jordsalgslov i Finnmark: eiendommer skal ha norsk navn", 0], ["1917", "Første samiske landsmøte, i Trondheim", 1], ["1959", "Samisk blir lov som undervisningsspråk igjen", 1], ["1987", "Sameloven", 1], ["1989", "Sametinget åpner", 1], ["2005", "Kvensk får status som eget språk", 1], ["2023", "Sannhets- og forsoningskommisjonen leverer rapporten", 1], ["2024", "Stortinget ber om unnskyldning", 1]];
const linje11 = () => ark11(640, 392, p11("M92 12V384", "none", GRA11, 3) + TID7.map(([a, t, g], i) => { const y = 24 + i * 38; return c11(92, y, 9, g ? GRO11 : ROD11) + t11(74, y + 7, a, { s: 19, a: "end", v: 700 }) + t11(114, y + 6, t, { s: 18, a: "start", v: 500 }); }).join(""), "Tidslinje. " + TID7.map(([a, t]) => a + ": " + t).join(". ") + ".", 620);

BOKER["norsk-11"].mer = [...(BOKER["norsk-11"].mer || []), () => [{ navn: "Språkene i nord", f: skilt11(7), laer: ["hvilke samiske språk som finnes, og hvem de er i slekt med", "hva fornorskingen var, og hvordan man leser kildene om den", "hvilke rettigheter samisk og kvensk har i dag", "om samisk litteratur fra joik til dagens romaner"],
  inn: [`Fredag 6. februar er samefolkets dag. Datoen er valgt fordi det første samiske landsmøtet åpnet i Trondheim den dagen i 1917. På Straumneset hang flagget foran kommunehuset da Selam kom på jobb.

I Brødvika hadde det skjedd noe annet. Noen hadde hengt en treplate under skiltet. Den var av furu, bokstavene var svidd inn i treet, og det sto *Leaibeluokta*. Ingen visste hvem som hadde laget den. Nymo kjørte de 23 kilometerne for å ta bilde og kom tilbake med bildet og en forkjølelse.

Magnhild ville ha et regnskap. Hvor mange innlegg var det kommet siden august? Hvem skrev, om hva, og på hvilke språk?

«Språk?» sa Selam. «Det er jo norsk alt sammen.»

«Skriv det ned», sa Magnhild. «Så får vi sjå.»`],
  del: [
    { navn: "Ni måter å si «én fisk» på", ferd: ["l11-samiske-sprak"], km: "KM14231", inn: [
      `«Hva heter det på samisk?» er et spørsmål med en innebygd forutsetning. Det tar for gitt at samisk er *ett* språk. Samisk er en gruppe på omkring ti språk som er i bruk i dag, i et område som heter Sápmi og går over fire land: Norge, Sverige, Finland og Russland. Samene bodde i området før statene og grensene ble til, og Grunnloven kaller dem **urfolk** (§ 108). Derfor går grensene tvers gjennom språkene, og ikke mellom dem.

Naboer kan ofte forstå hverandre et stykke på vei. De som bor langt fra hverandre, kan det ikke. Tenk deg en rekke fra sørvest til nordøst:`,
      { f: band11(), t: "Omtrent hvor språkene hører hjemme langs en linje fra Røros til Kolahalvøya. De tre mørkeblå har egne regler i den norske sameloven. De to nederste skrives med kyrilliske bokstaver." },
      `Les spalten til høyre nedover. *Guelie, guolle, guolli, kueʹll.* Du behøver ikke kunne et eneste ord samisk for å se at dette er slektninger, og at de likner minst når de bor lengst fra hverandre. Slik arbeider språkforskere også: De legger ordene ved siden av hverandre og leter etter det som går igjen.

### Slekt og naboskap

De samiske språkene hører til den **uralske** språkfamilien. Der finner du også finsk, kvensk, estisk og ungarsk. Fisk heter *kala* på finsk, og det er opphavlig samme ord som *guolli*. Norsk hører til en helt annen familie, den indoeuropeiske, sammen med blant annet polsk, spansk, persisk og urdu. Norsk er altså nærmere i slekt med urdu enn med samisk.

Men språk låner av naboer også når de ikke er i slekt. Nordsamisk *viessu* betyr «hus», og ordet er lånt fra nordisk en gang før vikingtida. Samer og nordboere har bodd dør om dør lenge.

### Et blikk inn i nordsamisk

Nordsamisk gjør noen ting på andre måter enn norsk. Tre av dem ser du straks:

**Endelser der norsk har småord.** *Viessu* er «hus», *viesus* er «i huset» eller «fra huset», *vissui* er «til huset», og *viesuin* er «med huset». Slike former kalles **kasus**, og nordsamisk har seks eller sju, etter hvordan man teller. Norsk hadde også kasus en gang, og du finner restene i pronomenene: *jeg* og *meg*.

**Et eget tall for to.** Nordsamisk har entall og flertall, og i tillegg **totall** når det gjelder to personer. *Mun* betyr «jeg», *moai* betyr «vi to», og *mii* betyr «vi» når det er tre eller flere. Et kjærestepar og en skoleklasse er altså to forskjellige slags vi.

**Konsonanter som skifter styrke.** Se på *viessu* og *viesus*: To s-er blir til én når ordet bøyes. Det samme skjer med *guolli* «fisk» og *guolis* «i fisken», og med *giehta* «hånd», som blir *gieđa*. Dette heter **stadieveksling**.

Til gjengjeld slipper du unna noe annet. Nordsamisk har verken grammatisk kjønn eller artikler, og *son* betyr både «han» og «hun». Den som har slitt med *en, ei* og *et*, kan se for seg et språk der spørsmålet aldri kommer opp.`,
      { visste: "Uttalen av bokstavene kan man lære på et kvarter: *č* er omtrent som *tsj*, *š* som *sj*, *ŋ* som *ng*, *đ* som *th* i engelsk {en:that} og *ŧ* som *th* i engelsk {en:thing}. Språket kaller seg selv *davvisámegiella*, og *Bures* er «hei»." },
      `### Hvor mange?

Tallene her er anslag fra Store norske leksikon, lest i desember 2026, for ingen fører register over hva folk snakker hjemme. Rundt 90 prosent av dem som snakker samisk, snakker nordsamisk. Mellom 20 000 og 30 000 har det trolig som førstespråk, og de fleste av dem bor i Norge. Lulesamisk har omkring 2000 brukere, 1500 av dem i Sverige. I Norge er området rundt Drag i Hamarøy det viktigste. Språket kaller seg selv *julevsámegiella*, etter en elv på svensk side, og der hilser man *Buoris*. Sørsamisk, *åarjelsaemien gïele*, har 500–600 brukere, spredt fra Nordland til Innlandet og på svensk side. Der er hilsenen *Buaregh*. Skoltesamisk hører til i Neiden i Sør-Varanger, i Finland og i Russland. Det har rundt 300 brukere i Finland og er nesten borte i Norge. UNESCO regner alle fire som truet, og de tre minste som alvorlig truet.

Et truet språk er ikke det samme som et svakt eller gammeldags språk. Det er et språk der for få barn lærer det hjemme. Det kan endre seg, og det er derfor barnehager, lærere og apper får så stor plass i samisk språkpolitikk.

### Likeverdig og likestilt

I lovene står det to ord som ligner, og som ikke betyr det samme. **Likeverdig** handler om verdi: Ingen av språkene er bedre enn et annet. **Likestilt** handler om rettigheter: Du skal kunne bruke språket på like fot i bestemte situasjoner. Sameloven sier begge deler i én paragraf:

> «De samiske språkene og norsk er likeverdige språk. Sørsamisk, lulesamisk og nordsamisk skal være likestilte med norsk etter bestemmelsene i kapittel 3.» (§ 1-5)

De siste ordene er viktige. Språkene er likestilt *etter bestemmelsene i kapittel 3*, og de gjelder for bestemte kommuner, fylker og offentlige organer. De utgjør **forvaltningsområdet** for samiske språk. Siden 2024 er kommunene der delt i tre grupper, og pliktene er størst i *språkutviklingskommunene*, som Kautokeino og Karasjok. I Kautokeino kan du skrive til kommunen på samisk og ha rett til svar på samisk. I Oterstraum har du ikke det. Men retten til *opplæring* i samisk har samiske elever uansett hvor i landet de bor. De to elevene til Elle Marit som står på liste, har altså loven på sin side.`,
      { tab: [["Språk", "Hva loven kaller det", "Noe av det det fører til"], ["Nordsamisk, lulesamisk, sørsamisk", "Urfolksspråk, likeverdige og likestilt med norsk (sameloven og språklova)", "Rett til opplæring i samisk i hele landet. I noen kommuner: rett til svar på samisk."], ["Kvensk", "Nasjonalt minoritetsspråk (språklova)", "Elever med kvensk eller norskfinsk bakgrunn har rett til kvensk eller finsk i grunnskolen i Troms og Finnmark."], ["Romani og romanes", "Nasjonale minoritetsspråk (språklova)", "Skal ha vern og regnes som likeverdige uttrykk for språk og kultur."]], t: "Reglene i desember 2026, forkortet. Lover endres, så slå opp på nytt når du skal bruke dem." },
      `**Kvensk** må ikke forveksles med samisk. Kvenene kom fra Tornedalen og Finland fra første halvdel av 1700-tallet og utover, og språket deres er nært i slekt med finsk. I 2005 fikk det status som eget språk. Når du leser at Brødvika heter *Leipälahti* på kvensk, kan en som snakker finsk, lese ordet uten problemer. En som snakker nordsamisk, kan det ikke. Noen i gruppa kaller seg kvener, andre foretrekker *norskfinner*. Spør du, får du vite det.`,
      { regel: "**Samisk** er flere språk, i den uralske familien, i fire land.\n\n**Kvensk** er et eget språk, også uralsk, nært i slekt med finsk.\n\n**Likeverdig** sier noe om verdi. **Likestilt** sier noe om rettigheter, og da må du vite hvor de gjelder.", navn: "Tre setninger å huske" }
    ], oppg: [
      { grad: 1, sp: "*Viessu* betyr «hus» på nordsamisk. Hva betyr *viesus*, og hva kalles slike former?", svar: "«I huset» eller «fra huset». Formene kalles kasus." },
      { grad: 2, sp: "Forklar hvorfor det er upresist å si «Han snakker samisk» og «Samisk er et finsk språk». Skriv begge setningene bedre.", svar: "Samisk er flere språk, så det er mer presist å si hvilket: «Han snakker lulesamisk.» Samisk er ikke finsk, men i slekt med finsk: «De samiske språkene hører til samme språkfamilie som finsk.» (Er sammenhengen klar, kan «han snakker samisk» gå fint i dagligtale. I en fagartikkel bør du være nøyaktig.)" },
      { grad: 3, sp: "Finn to uttrykk på norsk der vi likevel markerer at det gjelder akkurat to. Hvorfor kan man si at norsk ikke har totall, når vi har slike ord?", svar: "For eksempel *begge*, *vi to*, *et par* og *tvillinger*. Totall er en *bøyning* som gjelder regelmessig for pronomen og verb. På norsk er det enkeltord som må læres ett for ett." },
      { grad: 4, sp: "«Samisk er likestilt med norsk i Norge.» Er setningen riktig? Forklar hva som mangler, og skriv den slik at den har dekning.", svar: "Den er for vid. Loven sier at språkene er *likeverdige*, og at sør-, lule- og nordsamisk er *likestilte etter bestemmelsene i kapittel 3*, altså i de områdene og organene loven peker ut. For eksempel: «Sør-, lule- og nordsamisk er likestilt med norsk i offentlige organer i forvaltningsområdet for samiske språk, etter reglene i sameloven.»" },
      { grad: 5, sp: "En kommune skriver: «Vi er positive til samisk, men etterspørselen er liten.» Drøft setningen på 100–150 ord. Bruk det du vet om hvorfor et språk har få brukere, og ta med minst ett hensyn som taler for kommunen.", svar: "Et godt svar sier at liten etterspørsel både er en *årsak* og en *virkning*. Når ingen tilbyr språket, slutter folk å spørre, og da ser det ut som om ingen ønsker det. Mange har foreldre som ikke fikk lære det. Samtidig er kommunen ansvarlig for penger og folk. Finnes det ikke lærere, hjelper det lite å love noe, og tilbud ingen bruker, er vanskelige å forsvare. Du bør også skille mellom det kommunen *kan* velge, og det den *må*: Opplæring i samisk er en rett, og da er ikke etterspørselen avgjørende." }
    ], antall: [1, 1, 1, 0, 1] },
    { navn: "En politikk med bokstavene i orden", ferd: ["l11-fornorsking"], km: "KM14231 KM14226", inn: [
      `Dette innlegget kom i januar og var skrevet på nynorsk. Under sto det «Namn kjent for redaksjonen».`,
      { les: "Det var ingenting", av: "Innlegg i Oterstraum Avis, 30. januar 2026", tekst: INGENTING },
      `Hvilket språk er det snakk om? Hun sier det ikke. Hun merker at hun ikke sier det, og hun lar oss merke det også. Teksten handler om en taushet, og den er bygd rundt et hull: *nokon sa ordet*, *slikt skulle eg ikkje spørje om*, *det var ingenting*. Les den en gang til og se etter hvem som vet, og hvem som svarer.

For å forstå tausheten må vi til arkivene.

### Hundre år

**Fornorsking** er navnet på politikken som skulle få samer og kvener til å bli norske i språk og kultur. Den varte fra omkring 1850 til 1960-tallet. Begrunnelsene skiftet. Noen mente at én nasjon måtte ha ett språk. Noen trodde at samisk kultur var underlegen, og at man gjorde folk en tjeneste. Og fra 1870-tallet var myndighetene urolige for grensene i nord. De så på kvenene som en mulig fare for rikets sikkerhet, fordi de var i slekt med naboen i øst.`,
      { f: linje11(), t: "Rødt er tiltak for å fornorske. Grønt er vendepunkter andre veien. Det er 107 år mellom det første landsmøtet og unnskyldningen fra Stortinget." },
      `Skolen var det viktigste redskapet. **Finnefondet** fra 1851 ga penger til lærere og skoler som skulle fremme norsk. I 1880 kom en instruks om at samiske og kvenske barn skulle lære å lese, skrive og snakke norsk. I 1898 strammet kirkeminister Wexelsen inn med en ny instruks. Den går under navnet **Wexelsenplakaten**. Der heter det at læreren skal passe på:

> «at det samiske eller kvenske språk ikke brukes i videre utstrekning enn forholdene gjør uomgjengelig fornødent»

### Les som en språkviter

Her kan du bruke det du lærte om setninger i kapittel 4. *Uomgjengelig fornødent* betyr «helt nødvendig». Sitatet forbyr ikke samisk. Det sier at språket ikke skal brukes *mer enn nødvendig*, og det overlater til læreren å avgjøre hvor grensen går. Se på formen: *ikke brukes*, passiv, uten noen som gjør noe. Ingen barn er nevnt. Slik kan en hard regel se ut når den er skrevet av folk som skriver pent.

I praksis ble grensen trukket trangt. Lærerne skulle heller vise hva norske ord betydde med bilder og bevegelser enn å oversette dem. Mange steder fikk barna forbud mot å snakke samisk med hverandre, og noen ble slått for det. Fra 1901 ble det bygd internater i Finnmark, der barna bodde i ukevis uten foreldrene. I 1902 kom en lov som krevde norske navn på eiendommer som ble solgt av staten.

Det fantes motstand hele tida. Du har lest Elsa Laula fra 1904 og Anders Larsen fra 1917. Isak Saba, som i 1906 ble den første samen på Stortinget, skilte skarpt mellom to ting. At samer lærte norsk, var han for:

> «Hvis det derimot med fornorsking menes at samene skal oppgi sin nasjonalitet og smelte sammen med nordmennene, da er jeg ikke med lenger.» (intervju i *Skolebladet*, 1906, språket er modernisert)

Kall det en *presisering av et begrep*. Saba nekter å la motstanderen bestemme hva ordet skal bety. Se også at skillet hans er det samme som Larsen trekker elleve år senere: Det er ikke norsk som er problemet. Det er at noe annet skal bort.

### Kjeden som ryker

Et språk lever så lenge voksne snakker det til barn. Når den kjeden brytes, kan det gå fort.`,
      { f: ledd11(), t: "En typisk rekkefølge. Mange familier har et ledd imellom som forstår alt, men ikke snakker." },
      `Mange foreldre sluttet å bruke språket hjemme for å spare barna for det de selv hadde opplevd. Kalles det et valg? Jenta i innlegget over fikk høre at det var *ingenting*. Når skole, arbeidsliv og naboer trekker samme vei, er «vi valgte norsk» en setning med mye usagt i seg.

Du bør heller ikke gjøre alle til ofre uten vilje. Mange holdt på språket hele veien, særlig i indre Finnmark, og mange har tatt det tilbake siden. En god fagtekst får fram både hva staten gjorde, og hva folk gjorde.

### To beklagelser

Tidlig i 1960-årene gikk Stortinget bort fra politikken. Loven om samisk som skolespråk var da nettopp endret. Men det gikk lang tid før noen sa at det var galt. 7. oktober 1997 åpnet kong Harald Sametinget i Karasjok og sa:

> «I dag må vi beklage den urett den norske stat tidligere har påført det samiske folk gjennom en hard fornorskningspolitikk.»

I 2018 oppnevnte Stortinget en sannhets- og forsoningskommisjon. Den samlet historier fra omkring 760 mennesker og leverte rapporten 1. juni 2023. Kommisjonen skrev også om kvener, norskfinner og skogfinner. En av de største utfordringene den fant, er at vedtak om språk og kultur ikke blir gjennomført. Den kaller det *implementeringsgapet*. 12. november 2024 vedtok Stortinget blant annet dette:

> «Med dette ber Stortinget om unnskyldning for tidligere stortings aktive rolle i fornorskingspolitikken, og erkjenner ansvar for denne politikkens konsekvenser for grupper og enkeltindivider.»

Sett dem ved siden av hverandre, og se på verbene og hvem som eier dem.`,
      { tab: [["Se etter", "1997", "2024"], ["Hvem handler?", "*vi*, den norske stat", "*Stortinget*, om seg selv"], ["Verb", "beklage", "be om unnskyldning, erkjenne ansvar"], ["Hvem rammes?", "det samiske folk", "grupper og enkelt\u00adindivider, også kvener/norskfinner og skogfinner"], ["Hva var galt?", "urett, en hard politikk", "vår egen aktive rolle"]], t: "Å beklage er å si at noe er leit eller galt. Å be om unnskyldning er å be den andre om noe, og da kan svaret være nei." },
      { eks: "Skriv et avsnitt om hva som skiller de to uttalelsene. Bruk belegg.", los: ["*Finn forskjellen som betyr mest.* Den ligger i hvem som tar på seg ansvaret.", "*Skriv påstanden først:* «Den viktigste forskjellen er hvem som står som ansvarlig.»", "*Legg fram belegget, vevd inn:* «Kongen beklager det ‘den norske stat tidligere har påført det samiske folk’, mens Stortinget i 2024 ber om unnskyldning for ‘tidligere stortings aktive rolle’.»", "*Forklar hva det gjør:* «I det første tilfellet er staten et fjernt ‘den’. I det andre snakker en institusjon om sine egne vedtak. Verbet er også sterkere, for den som ber om unnskyldning, legger noe i hendene på mottakeren.»", "*Nyanser:* «Det betyr ikke at talen i 1997 var svak. Den var først, og kongen kan ikke be om unnskyldning på vegne av Stortinget.»"] },
      { regel: "**Når?** Bruk årstall, og skill mellom når noe ble vedtatt, og når det ble praksis.\n\n**Hvem?** Finn den som handler, også når teksten har gjemt dem i passiv.\n\n**Hva heter det?** Bruk *samisk, kvensk, norskfinsk* og de ordene folk bruker om seg selv. Eldre ord hører hjemme i sitater.\n\n**Nå?** Si hva som gjelder i dag. Samer og kvener er ikke bare noe som skjedde.", navn: "Når du skriver om fornorsking" }
    ], oppg: [
      { grad: 1, sp: "Hva var Wexelsenplakaten, og hvilket år kom den?", svar: "En instruks fra 1898 som sa at samisk og kvensk skulle brukes så lite som mulig i skolen, bare som hjelpespråk når det var helt nødvendig." },
      { grad: 2, sp: "«Barna ble sendt på internat, og språket gikk tapt.» Skriv om setningen slik at det kommer fram hvem som gjorde hva.", svar: "For eksempel: «Myndighetene bygde internater og sendte barna dit, og der fikk de ikke bruke språket sitt.» *Gikk tapt* høres ut som et uhell. Den nye setningen viser at noen tok et valg." },
      { grad: 3, sp: "Finn tre steder i «Det var ingenting» der noen unnviker spørsmålet. Hva gjør de i stedet for å svare? Forklar hvorfor det virker sterkere enn om forfatteren hadde skrevet «ingen ville snakke om det».", svar: "Bestemoren sier «Det var ingenting» og skjærer brød. Moren forklarer det bort med en drøm. Onkelen ser ut av vinduet. Vi ser tre mennesker som vet noe, og må selv legge sammen hva det er. Da merker leseren tausheten i stedet for å bli fortalt om den." },
      { grad: 4, sp: "En elev skriver: «Samene valgte etter hvert å gå over til norsk fordi det var mer praktisk.» Vurder setningen som fagtekst. Hva stemmer, hva mangler, og hvordan kunne den vært skrevet?", svar: "Det stemmer at mange foreldre gikk over til norsk, og at norsk var nyttig. Men setningen skjuler presset: instruksen fra 1898, internatene, straffen og skammen. *Samene* er også for vidt, for mange gikk aldri over. Bedre: «Etter flere tiår med norsk som eneste skolespråk sluttet mange samiske foreldre, særlig langs kysten, å snakke samisk til barna, ofte for å spare dem for skam og straff.»" },
      { grad: 5, sp: "«Vi som lever i dag, har ikke gjort noe galt. Derfor er det meningsløst at Stortinget ber om unnskyldning.» Drøft påstanden på 200–250 ord. Gjengi den i sin beste form før du svarer.", svar: "I beste form: Skyld er personlig, og en unnskyldning fra noen som ikke gjorde det, kan bli tomme ord som gjør at man slipper å handle. Mot det kan du si at Stortinget er en institusjon som lever videre når medlemmene byttes ut, og som har ansvar for egne vedtak, akkurat som det har ansvar for eldre lover og gjeld. Du kan bruke ordet *erkjenner* i vedtaket, og skille mellom *skyld* (den som gjorde det) og *ansvar* (den som kan gjøre noe med følgene). En god drøfting tar også med at en unnskyldning uten tiltak er lite verdt, og kan vise til implementeringsgapet. Konklusjonen velger du selv, men den må følge av det du har veid." }
    ], antall: [1, 1, 1, 0, 1] },
    { navn: "En sang som ble berømt på latin", ferd: ["l11-samisk-litt"], km: "KM14229 KM14230", inn: [
      `En gang på 1670-tallet satt en ung student fra Kemi lappmark i Uppsala og skrev ned to joiketekster han kunne. Han het Olaus Sirma, og språket var kemisamisk, som ingen snakker lenger. Professoren hans, Johannes Schefferus, holdt på med en stor bok om samene på latin. *Lapponia* kom i 1673, ble raskt oversatt til flere språk, og med den reiste de to sangene ut i Europa. Slik kan den ene begynne på norsk i dag:`,
      { les: "Moarsi fávrrot", av: "etter Olaus Sirma, 1673. Fra første del, gjendiktet til denne boka", dikt: true, tekst: JOIK },
      `Oarrejávri betyr «Ekornvannet». Hvem *hun* er, får vi ikke vite, men vi vet hvor hun går.

### Tre lesninger

**Hva skjer?** Nesten ingenting. En som er langt borte, tenker på den han er glad i, og på alt som står i veien.

**Hvordan er det laget?** Se på vendingene. I første del vil han *hogge ned hvert eneste tre* for å se bedre. Det er en hyperbol, og den er både voldsom og litt komisk. I midten slipper han øksa og vil heller drive med skyene. Så kommer *Men*. Resten er en liste over det han ikke har: vinger, føtter, noe som bærer. Jeg-et blir mindre for hver strofe. Stedsnavnet kommer igjen og igjen, slik ord ofte gjør i joik, der gjentakelsen er en del av musikken.

**Hva betyr det?** Teksten sier aldri «jeg elsker deg». Den sier hva kjærligheten får ham til å ville. Slik er den nær beslektet med det du har lest av lyrikk på norsk, og 350 år er ikke så lenge.

### Nesten to hundre år senere

På 1850-tallet skrev den amerikanske dikteren Henry Wadsworth Longfellow «My Lost Youth», om byen han vokste opp i. Etter hver strofe kommer to linjer som han kaller et vers av en «Lapland song»:

> {en:“A boy’s will is the wind’s will,}  \n> {en:And the thoughts of youth are long, long thoughts.”}

Det er Sirma. På kemisamisk står det *Parne miela Piägga miela*, omtrent «guttens sinn er vindens sinn». Veien har gått fra samisk til latin, og derfra videre til engelsk. Og ordet *miela* har skiftet farge på turen. Det kan bety både sinn, lyst, vilje og humør, og engelsk har ikke ett ord som rommer alt. Oversetteren måtte velge, og valgte *will*.

Det samme gjelder alt du leser i oversettelse. Du leser to forfattere samtidig, og den ene har valgt ordene. Tre ting er verdt å se etter:

- **Hva er ikke oversatt?** Står det igjen ord som *duodji* (samisk håndverk) eller *goahti* (gamme), er det gjort med vilje. Da ber teksten deg om å lære et ord, i stedet for å late som om det finnes et norsk ord som er like godt.
- **Hvem har oversatt?** Navnet skal stå i boka, og det skal med i kildelista. Noen forfattere, som Sigbjørn Skåden, har gjendiktet egne bøker til norsk.
- **Hva kan du ikke si noe om?** Rim, rytme og klang i originalen kan du ikke analysere i en oversettelse. Bilder, handling og synsvinkel kan du som regel skrive trygt om.

### Joik

En joik kan ha få ord eller ingen. Melodien, rytmen og stemmen skildrer en person, et dyr eller et sted. Man sier gjerne at man ikke joiker *om* noen, men joiker *noen*. Etter gammel skikk tilhører en personjoik den som blir joiket, ikke den som har laget den. Tenk på hvilken følge det får: Du kan ikke bare ta en slik tekst og bruke den som din egen.

Eldre episke joiker kunne også bære budskap som bare samiske tilhørere forsto. For en misjonær som kunne litt samisk, var det en fortelling om noe annet. Å ikke forstå er altså noen ganger en del av meningen, og da er det ikke teksten det er noe galt med.

### Å fortelle selv

I over to hundre år var det som regel andre som skrev om samene: prester, reisende og forskere. Fra omkring 1900 snur det. Elsa Laula skrev kampskriftet sitt i 1904. Isak Saba skrev diktet «Sámi soga lávlla» i 1906, og det er i dag samenes nasjonalsang. Det begynner slik på nordsamisk:

> Guhkkin davvin Dávggáid vuolde  \n> sabmá suolggai Sámieanan.

«Langt mot nord under Karlsvogna stiger Samelandet sakte fram», betyr det omtrent.

I 1910 kom Johan Turis *Muitalus sámiid birra*. Den regnes som den første boka som er skrevet på samisk av en same. Turi var reineier og ulvejeger. Han hadde aldri gått på skole og hadde lært seg å lese og skrive selv. Han trodde at myndighetene ville føre en annen politikk hvis bare noen forklarte dem hvordan samene levde. Høsten 1908 satt han seks–åtte uker i en liten hytte ved Torneträsk og skrev, uten punktum og uten store bokstaver, slik en som forteller, går fra den ene historien til den andre. To år etter Turi kom den første romanen på samisk, *Beaivi-álgu* av Anders Larsen, som du kjenner fra kapittel 3.`,
      { tab: [["År", "Verk", "Hva slags tekst"], ["1971", "Kirsti Paltto: *Soagŋu*", "Noveller med røtter i muntlige fortellinger. Første bok på samisk av en kvinne."], ["1988", "Nils-Aslak Valkeapää: *Beaivi, áhčážan* (*Solen, min far*)", "Dikt, gamle fotografier og joik i ett verk. Nordisk råds litteraturpris i 1991."], ["2013", "Máret Ánne Sara: *Ilmmiid gaskkas* (*Mellom verdener*)", "Fantasy for ungdom, der to søsken havner hos de underjordiske."], ["2014", "Sigbjørn Skåden: *Våke over den som sover*", "Roman på norsk der fornorskingen i familien ligger under det som skjer i nåtida."], ["2025", "Sigbjørn Skåden: *Láŋtdievvá* / *Planterhaug*", "Roman. Nordisk råds litteraturpris i 2026, andre gang prisen gikk til et samisk verk."]], t: "Fem bøker å begynne med. Det kommer ut mellom tjue og tretti bøker på samisk i året." },
      `På svensk side skriver Ann-Helén Laestadius og Linnea Axelsson om samiske familier på svensk. Romanen *Stöld* (2021) av Laestadius heter *Stjålet* på norsk. *Ædnan* (2018) av Axelsson er en familiehistorie fortalt som et langt dikt. Samisk litteratur er altså ikke bare det som er skrevet på samisk. Mange av forfatterne vokste opp uten å få lære språket, og også det er noe de skriver om.

### Fire temaer, og en advarsel

I mye av denne litteraturen finner du ett eller flere av disse temaene: *fornorsking og skam, tilhørighet til et landskap, å leve mellom to kulturer* og *å ta språket tilbake*. Her er fire setninger som er laget til denne boka for å vise dem:`,
      { tab: [["Setning", "Hva den kan handle om"], ["Kofta hang innerst i skapet, bak dressen, og det var dressen vi snakket om.", "Skam. Det som er viktig, er gjemt, og alle vet hvor."], ["Far pekte aldri på kartet. Han pekte ut av vinduet.", "Tilhørighet. Landskapet er noe man kan, ikke noe man slår opp."], ["På skolen var jeg hun samiske. Hos fetterne mine var jeg hun fra byen.", "To kulturer. Hun er den andre begge steder."], ["Datteren min retter på uttalen min, og jeg lar henne gjøre det.", "Språket kommer tilbake, men den gale veien: fra barn til voksen."]], t: "Hvert tema sitter i en ting eller en handling. Ingen av setningene nevner temaet sitt." },
      `Så advarselen: Ikke la temaene bli en sjekkliste. Den som bare leter etter rein og sorg, finner rein og sorg. De færreste samer i Norge arbeider med rein, og samiske forfattere skriver fantasy, barnebøker, kjærlighetsdikt og romaner fra byen. Begynn med teksten du har foran deg. Spør hva *denne* boka vil.

Skriver du selv om noe du ikke har vokst opp med, gjelder det samme. Gjør menneskene i teksten til bestemte mennesker med navn, dårlige vaner og en mening om været. Da er du et stykke på vei.`,
      { gjor: "Velg et menneske du kjenner godt. Skriv det *fram* i stedet for å skrive *om* det: høyst førti ord, ingen adjektiver, og minst én linje som kommer igjen. Les teksten for noen som kjenner personen, uten å si hvem det er. Spør om lov før du viser den til andre.", navn: "Prøv selv" }
    ], oppg: [
      { grad: 1, sp: "Hva er en personjoik, og hvem tilhører den etter gammel skikk?", svar: "En joik som skildrer en bestemt person med melodi, rytme og noen ganger noen få ord. Den tilhører den som blir joiket." },
      { grad: 2, sp: "Finn hyperbolen i teksten etter Sirma, og si hva den viser om jeg-et.", svar: "«Da hogg jeg ned hvert eneste tre som nylig har vokst opp her.» Overdrivelsen viser hvor sterkt han lengter, og kanskje også at han er litt rasende på alt som er i veien." },
      { grad: 3, sp: "Velg én av de fire setningene i tabellen over temaer. Skriv tre setninger til, slik at det blir begynnelsen på en scene. Temaet skal ikke nevnes.", svar: "For eksempel til den første: «Kofta hang innerst i skapet, bak dressen, og det var dressen vi snakket om. Den skulle renses før begravelsen. Mor tok den ut, og et øyeblikk hang det andre plagget der alene. Så lukket hun døra.» Vurder: Er skammen vist gjennom handlinger? Har du klart å la være å forklare?" },
      { grad: 4, sp: "Oversetteren valgte {en:will}. Lag to andre engelske eller norske versjoner av linja «guttens sinn er vindens sinn», og forklar hva hver av dem får fram og mister.", svar: "For eksempel «En gutt vil dit vinden vil» (får fram viljen og bevegelsen, mister at det handler om følelser) og {en:“A boy’s mood is the wind’s mood”} (får fram at sinnet skifter, mister kraften i å ville noe). Et godt svar viser at det ikke finnes én riktig løsning, og sier hva du selv ville prioritert." },
      { grad: 5, sp: "«Man kan ikke skrive noe klokt om en bok man bare har lest i oversettelse.» Drøft på 150–200 ord. Bruk minst ett eksempel fra kapitlet.", svar: "Påstanden har noe for seg: Klang, rytme og ordenes sidebetydninger er borte eller byttet ut, slik *miela* ble {en:will}. Skriver du at «rytmen maler vinden», kan det være oversetteren du roser. Mot det: Handling, bilder, synsvinkel og oppbygning følger med over. At jeg-et i teksten etter Sirma blir mindre og mindre, kan du se også på norsk. Uten oversettelser ville de fleste av oss dessuten vært stengt ute fra nesten all verdens litteratur. En rimelig konklusjon er at man kan skrive klokt om oversatte bøker når man vet hva man ikke kan uttale seg om, og sier det." }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Test deg selv: regnskapet", km: "KM14231 KM14226 KM14224", inn: [
      `Tirsdag 3. februar var regnskapet ferdig. Selam hadde gått gjennom alt som var kommet til side 14 siden august, også det som ikke var trykt.`,
      { tab: [["Språk", "Innlegg", "Trykt"], ["Bokmål", "188", "121"], ["Nynorsk", "22", "19"], ["Engelsk", "3", "2, oversatt av redaksjonen"], ["Nordsamisk", "1", "0"], ["**Til sammen**", "**214**", "**142**"]], t: "Innlegg til «Ordet fritt» fra august til januar." },
      `Magnhild gikk nedover arket med blyanten og stanset på den nest siste linja.

«Eitt», sa hun. «Kva gjorde vi med det?»

Selam visste det ikke. Hun måtte lete. Det lå i skuffen *Svarast*, under en bunke julehilsener, og oppå brevet lå en kopi av svaret. Standardsvar nummer 7. *Vi kan dessverre bare trykke innlegg på norsk.* Hun kjente igjen underskriften sin.

Hun satte seg. Hun var ni år da hun begynte å tolke for foreldrene sine: hos legen, i banken, på foreldremøtene om henne selv. Hun husket nesten ingen av ordene. Hun husket hvor folk så. De så på henne, og ikke på moren, enda det var moren som hadde vondt. Siden 2016 har det som hovedregel vært forbudt. «Offentlige organer skal ikke bruke barn til tolking eller annen formidling av informasjon», står det nå i tolkeloven (§ 4). For Selam kom loven for sent. Men hun hadde sverget på at hun aldri skulle bli en av dem bak skranken. Det hadde tatt henne en uke i jobben.

«Kven har bestemt at vi berre trykkjer på norsk?» spurte Magnhild.

«Det står i svaret», sa Selam.

«Ja. Men kven har *bestemt* det?»

Det visste ingen.

### En telefon

Nummeret sto nederst på brevet. Selam hadde skrevet et manus og leste det opp. Det ble stille i den andre enden.

«Du er hun med svaret», sa Inger Mikalsen. Hun snakket norsk uten vanskeligheter. «Det var pent skrevet.»

«Kan du fortelle meg hva som står i brevet ditt?»

«Det kan jeg.» Mer sa hun ikke.

«Eller jeg kan be noen om å oversette det.»

«Nei», sa Inger. «Jeg har hatt nok av folk som forklarer hva jeg mener. Det er skrevet til avisa. Den får ta det som det er.»

«Kan jeg komme og snakke med deg, da?»

«Når løvet er sprunget. Da er det noe jeg kan vise deg. Nå er det bare snø.»

På Coop etterpå traff Selam Elle Marit Nilsen ved kassa. «Hva heter brød på nordsamisk?» spurte hun. «*Láibi*», sa Elle Marit. «Med e?» «Nei. L, á, i.» Selam sa at det sto med e på plata i Brødvika. Elle Marit trakk på skuldrene. «Gamle navn er skrevet ned av folk som ikke kunne språket. De er fulle av feil.» Selam skrev det på en lapp og la den i permen.

### Slik kan du tenke

Oppgavene under blander språk, historie og tekstlesing. Når du skal vurdere en beklagelse, enten den kommer fra en konge, et storting eller en vikar på nitten, kan du stille de samme fire spørsmålene: *Hvem tar ansvaret? Er feilen nevnt ved navn? Hvem er det synd på i teksten? Hva skal skje nå?*

Prøv dem på dette, som var det første utkastet til Selam:

> «Vi beklager dersom svaret vårt i august kunne oppfattes som avvisende. Det var ikke meningen å støte noen. Som en liten avis har vi dessverre begrensede ressurser.»

*Dersom, kunne oppfattes, støte noen.* Feilen er flyttet fra den som skrev, til den som leste. Den siste setningen ber om medfølelse for avisa. Det er riktig at avisa er liten. Det hører bare ikke hjemme her.

### Avgjørelsen

Selam leste utkastet høyt for Magnhild, som ikke sa noe. Så skrev hun et nytt. Dette ble sendt i posten fredag 6. februar, og denne gangen tok det ikke et halvt minutt.`,
      { f: brev11(SVAR, { topp: "Oterstraum Avis, debattredaksjonen", hils: "Hilsen\nSelam Habte", b: 500 }), t: "Svaret til Inger Mikalsen, 6. februar 2026." },
      `Brevet på samisk ble liggende på pulten hennes, ved siden av telefonen. Hun kunne fortsatt ikke lese det. Men nå så hun på det hver dag, og det hadde hun ikke gjort før.

Regelen om språk ble ikke endret den dagen. Men den var blitt noe man kunne spørre om, og det er slik regler begynner å bli endret.`
    ], oppg: [
      { grad: 1, sp: "Sett i riktig rekkefølge: Sametinget åpner – Wexelsenplakaten – Stortinget ber om unnskyldning – det første samiske landsmøtet.", svar: "Wexelsenplakaten (1898), det første samiske landsmøtet (1917), Sametinget åpner (1989), Stortinget ber om unnskyldning (2024)." },
      { grad: 2, sp: "Omtrent hvor stor del av innleggene var på nynorsk, og hvor stor del av nynorskinnleggene ble trykt? Regn ut, og skriv én setning som Magnhild kunne brukt.", svar: "22 av 214 er omkring 10 prosent. 19 av 22 er omkring 86 prosent, mot 121 av 188, altså omkring 64 prosent, for bokmål. For eksempel: «Eitt av ti innlegg kjem på nynorsk, og nesten alle blir trykte.» (Pass på at setningen ikke sier *hvorfor*. Det vet vi ikke.)" },
      { grad: 3, sp: "Selam skrev «Du har sagt at ingen skal oversette det for deg, og det skal ingen gjøre». Hvorfor er dette viktig for Inger, tror du? Bruk noe du har lært i kapitlet.", svar: "Inger er født i 1941 og begynte på skolen mens samisk skulle holdes utenfor. Andre har bestemt over språket hennes før. Når hun krever at teksten blir tatt imot på samisk, sier hun at språket er fullverdig, og at det er avisa som mangler noe, ikke hun. Du kan også nevne at en oversettelse alltid er noens valg." },
      { grad: 4, sp: "Sammenlign de to utkastene til Selam. Vis med ett sitat fra hvert hvem som er hovedpersonen i teksten, og hva det gjør med etosen til avisa.", svar: "I det første er avsenderen hovedpersonen: «Som en liten avis har vi dessverre begrensede ressurser.» I det andre er det handlingen og mottakeren: «Jeg hadde ikke lest brevet ditt, for jeg kan ikke samisk, og jeg spurte ingen som kan.» Den første teksten prøver å verne etosen og svekker den. Den andre innrømmer mer enn den må, og blir derfor lettere å tro på." },
      { grad: 5, sp: "«En lokalavis kan ikke trykke tekster som flertallet av leserne ikke forstår.» Drøft påstanden på 200–250 ord. Bruk minst ett argument fra hver side, og avslutt med et forslag til regel.", svar: "For påstanden: Leserne betaler for å forstå avisa, plassen er liten, og redaktøren må vite hva hun trykker, for hun har ansvaret. Mot: Samisk er likeverdig med norsk etter loven, og et språk som aldri er å se, blir usynlig. Avisa trykker allerede engelske innlegg etter oversettelse. Lesere kan tåle et språk de ikke forstår, hvis de får hjelp. Skill mellom *redaktøren må forstå* og *alle leserne må forstå*. En regel kan være: «Vi trykker innlegg på norsk, samisk og kvensk. Er teksten på samisk eller kvensk, følger det med en oversettelse eller et sammendrag som innsenderen har godkjent.» Slutt gjerne med å si hva regelen koster." }
    ] }
  ],
  sam: ["Samisk er flere språk i den uralske familien. Nordsamisk, lulesamisk og sørsamisk er likestilt med norsk etter sameloven.", "Kvensk er et eget språk, i slekt med finsk, og nasjonalt minoritetsspråk.", "Fornorskingen varte i omkring hundre år. Skolen var det viktigste redskapet.", "Se etter hvem som handler. Passiv kan skjule den som bestemte.", "Samisk litteratur går fra joik og kampskrift til dagens romaner, på flere språk.", "I en oversettelse leser du to forfattere. Si hva du ikke kan uttale deg om."],
  samf: under11(logg11(7), kjede11("Å lese en beklagelse", [["Hvem?", "tar noen|ansvaret?", ROD11], ["Hva?", "er feilen|nevnt?", OKER11], ["For hvem?", "er mottakeren|med?", BLA11], ["Og nå?", "hva skal|skje?", GRO11]])) }]];
}
