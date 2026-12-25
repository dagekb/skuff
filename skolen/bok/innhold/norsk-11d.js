/* Norsk VG1, kapittel 4: Setningen (s11-setningsledd, s11-leddsetninger, l11-stil, s11-sammenheng, s11-setning, s11-rettskriving). November. Kommareglene følger Språkrådet.
   Kommaet foran «som er imot» endrer meningen fra noen av brødvikingene til alle. Det er redaksjonens feil, og den rettes på trykk. */
{
const { under11, kjede11, nn, BLA11, OKER11, ROD11, GRO11, LIL11, GRA11, KANT11, SV11, r11, p11, t11, ark11, boks11, avsn11, merk11, setn11, rytme11, skilt11, logg11 } = BOKER["norsk-11"].v;
const S = "Subjekt", V = "Verbal", D = "Direkte objekt", I = "Indirekte objekt", P = "Predikativ", A = "Adverbial";
const ledd = biter => setn11(biter.map(([o, n]) => [o, n, { [S]: BLA11, [V]: ROD11, [D]: GRO11, [I]: LIL11, [P]: OKER11, [A]: GRA11 }[n] || GRA11]));
const flere = (...f) => `<div style="display:grid;gap:14px">${f.join("")}</div>`;
// Merker ord som viser til det samme: ⟦b:ord⟧ blått, ⟦o:ord⟧ oransje, ⟦g:ord⟧ grønt
const traad = (s, o) => boks11(avsn11(s).replace(/⟦(\w):([^⟧]+)⟧/g, (_, k, t) => { const f = { b: BLA11, o: OKER11, g: GRO11 }[k]; return `<span style="border-bottom:3px solid ${f};color:${f};font-weight:600">${t}</span>`; }), { b: 580, ...o });
const V1 = "Han la avisa på disken. Han pekte på side 14. Han sa ingenting. Hun så på bildet. Hun betalte melka.";
const V2 = "Da han la avisa på disken og pekte på side 14, der bildet av søsteren hennes sto, sa han ingenting, for han visste at hun visste det, og at alle i køen, som lot som om de leste på melkekartongene, ventet på hva hun kom til å gjøre.";
const V3 = "Avisa på disken. Side 14. En finger. Melk, 24 kroner.";
const DORA = nn(`Eg låste døra. Eg tok i handtaket. Eg gjekk ned trappa og opp att og tok i handtaket ein gong til, og det var ikkje fordi eg var redd, det var fordi døra ikkje sa noko, ho berre stod der med det blanke handtaket sitt og såg på meg, som om det var eg som skulle svare.

Eg svarte ikkje.

Ho var låst.`);

BOKER["norsk-11"].mer = [...(BOKER["norsk-11"].mer || []), () => [{ navn: "Setningen", f: skilt11(4), laer: ["å dele en setning i ledd og si hva hvert ledd gjør", "å velge mellom korte, lange og ufullstendige setninger med vilje", "å binde setninger sammen så leseren følger med", "å sette komma etter regel, og finne dine egne faste skrivefeil"],
  inn: [`I november var sola oppe et par timer midt på dagen, og det var da folk leste avisa. Selam hadde overtatt korrekturen. Hun leste alle innleggene to ganger, først for å forstå dem og så baklengs, setning for setning, for å finne feilene. Baklengs er det ingen handling som drar deg videre.

Hun var god til det. Hun hadde lært norsk grammatikk som noe man må *kunne*, ikke bare noe man har. Hjemme hadde hun vært den som skrev brev til barnehagen, og hun hadde visst hva en leddsetning var, lenge før hun visste hva den het.

«Du er rask», sa Magnhild.

«Takk.»

«Det var ikkje berre skryt.»

Fredag 7. november satte Selam et komma. Det tok under ett sekund. Resten av kapitlet handler om hvorfor hun angret i en uke.`],
  del: [
    { navn: "Hvem gjør hva?", ferd: ["s11-setningsledd"], km: "KM14232", inn: [
      `En setning er bygd av **ledd**, og hvert ledd har en jobb. Du har arbeidet med noen av dem før. Nå skal du kunne alle seks, og du skal kunne bruke navnene når du forklarer hvorfor en setning virker eller ikke.

Begynn alltid med verbalet. Uten det er det ingen setning. Så stiller du spørsmål:`,
      { tab: [["Ledd", "Spør slik", "I setningen"], ["Verbal", "Hva skjer?", "Magnhild **ga** vikaren en bunke brev i går."], ["Subjekt", "Hvem eller hva gjør det?", "**Magnhild** ga vikaren en bunke brev i går."], ["Direkte objekt", "Hva ga hun?", "Magnhild ga vikaren **en bunke brev** i går."], ["Indirekte objekt", "Hvem fikk det?", "Magnhild ga **vikaren** en bunke brev i går."], ["Adverbial", "Når, hvor, hvordan, hvorfor?", "Magnhild ga vikaren en bunke brev **i går**."], ["Predikativ", "Hva eller hvordan er subjektet?", "Magnhild er **debattredaktør**."]], t: "De seks leddene. Predikativet trenger et verb som *være, bli, hete* eller *virke*." },
      `### Subjektet står ikke alltid først

I norsk kan du sette nesten hva som helst først. Da flytter subjektet seg til rett etter det bøyde verbet:`,
      { f: flere(ledd([["Magnhild", S], ["ga", V], ["vikaren", I], ["en bunke brev", D], ["i går", A]]), ledd([["I går", A], ["ga", V], ["Magnhild", S], ["vikaren", I], ["en bunke brev", D]]), ledd([["En bunke brev", D], ["ga", V], ["Magnhild", S], ["vikaren", I], ["i går", A]])), t: "Leddene er de samme. Bare plassen er ny, og verbalet står på plass nummer to hele tida." },
      `Plassen foran verbalet kalles **forfeltet**. Det du setter der, blir det setningen handler om. Den første setningen handler om Magnhild, den andre om dagen, den tredje om brevene. Skal du skrive godt, er dette et av de nyttigste valgene du har: *Hva vil jeg at leseren skal stå med i hånda når setningen begynner?*

Begynner alle setningene i et avsnitt med *jeg* eller *hun*, er det nesten alltid forfeltet som er brukt likt hver gang.

### Predikativ eller direkte objekt?

Se på disse to:`,
      { f: flere(ledd([["Emre", S], ["møtte", V], ["en politiker", D]]), ledd([["Emre", S], ["ble", V], ["politiker", P]])), t: "I den første er det to personer. I den andre er det én." },
      `Et direkte objekt er som regel noe *annet* enn subjektet. Et predikativ sier noe om subjektet selv. Prøv å sette et likhetstegn imellom: Emre = politiker går bra. Emre = en politiker han møtte, gjør ikke det.

### En hel setning kan være ett ledd

Hva er subjektet i «At kommunen ventet, irriterte Henry»? Spør *hva irriterte Henry?* Svaret er *at kommunen ventet*. Hele leddsetningen er subjekt. Det er derfor den heter **leddsetning**: Den er et ledd.`,
      { f: flere(ledd([["At kommunen ventet,", S], ["irriterte", V], ["Henry", D]]), ledd([["Han", S], ["skrev", V], ["at han var lei", D]]), ledd([["Han", S], ["skrev", V], ["fordi han var lei", A]])), t: "Bytt ut leddsetningen med *det* eller *derfor*, så hører du hvilken jobb den har." },
      `Han skrev *det*. Han skrev *derfor*. Den ene er et objekt, den andre et adverbial, selv om de ser nesten like ut.

### Hva skal du med dette?

Navn på ledd er verktøy, ikke pynt. De brukes til minst tre ting.

**Du kan finne ut hvem som gjør noe.** Magnhild lærte Selam et knep for tunge tekster: *Finn subjektet i hver setning, og skriv dem under hverandre.* Hun prøvde det på et brev fra kommunen:

> «Det vises til tidligere henvendelse. Saken er oversendt. Det må påregnes noe behandlingstid.»

Subjektene er *det*, *saken* og *det*. Det finnes ingen mennesker i brevet. Når du skriver om slike tekster, kan du nå si nøyaktig hva som skaper avstanden: Setningene mangler et handlende subjekt.

**Du kan rydde i din egen tekst.** Er en setning uklar, spør hva som er verbal og hva som er subjekt. Ligger det tjue ord mellom dem, er problemet funnet.

> **Tungt:** Beslutningen som ble tatt av rådet etter en lang debatt der mange deltok, var overraskende.

> **Lettere:** Etter en lang debatt med mange deltakere tok rådet en overraskende beslutning.

I den andre står subjektet og verbalet ved siden av hverandre, og verbalet er blitt et ekte verb.

**Du kan sammenligne språk.** På tigrinja kommer verbalet til slutt. På arabisk står det ofte først. Slikt kan du bare si når du har navn på delene, og det får du bruk for i kapittel 10.`,
      { regel: "Finn verbalet først. Spør så hvem eller hva (subjekt), hva (direkte objekt), hvem fikk det (indirekte objekt), hva er subjektet (predikativ) og når, hvor, hvordan, hvorfor (adverbial).", navn: "Slik analyserer du en setning" },
      { gjor: "Velg et avsnitt fra den siste teksten i mappa di. Skriv det som står i forfeltet i hver setning, under hverandre. Hvor mange er like? Skriv om minst to setninger slik at noe annet kommer først, og les avsnittet høyt.", navn: "Forfeltprøven" }
    ], oppg: [
      { grad: 2, sp: "Del setningen i ledd og sett navn på dem: *På fredag sendte avisa kommunen seks spørsmål.*", svar: "På fredag (adverbial) – sendte (verbal) – avisa (subjekt) – kommunen (indirekte objekt) – seks spørsmål (direkte objekt)." },
      { grad: 4, sp: "«Det ble gjort feil.» Hva er spesielt med subjektet her? Hvem vinner på at setningen er bygd slik?", svar: "Subjektet er *det*, som ikke viser til noe eller noen (et formelt subjekt). *Feil* er det som ble gjort. Den som gjorde feilen, er ikke med i setningen i det hele tatt. Det tjener den som er ansvarlig, for leseren får vite at noe gikk galt uten å få vite hvem de kan spørre." },
      { grad: 5, sp: "Skriv om setningen «Selam fant brevet i skuffen i februar» tre ganger, med tre forskjellige ledd i forfeltet. Når ville du brukt hver av dem?", svar: "*I februar fant Selam brevet i skuffen.* (Når teksten går fram i tid, og tidspunktet er nytt.) *Brevet fant Selam i skuffen i februar.* (Når brevet alt er omtalt, og leseren venter på hva som skjedde med det.) *I skuffen fant Selam brevet i februar.* (Når det er stedet som overrasker.) Et godt svar kopler valget til hva som står i setningen foran." }
    ], antall: [1, 1, 1, 1, 1] },

    { navn: "Banke eller slynge", ferd: ["s11-leddsetninger", "l11-stil"], km: "KM14232 KM14233", inn: [
      `Det samme øyeblikket på Coop, fortalt tre ganger:`,
      { rad: [{ f: boks11(avsn11(V1), { b: 260 }), t: "1" }, { f: boks11(avsn11(V2.replace("melkekartongene", "melke\u00adkartongene")), { b: 260 }), t: "2" }, { f: boks11(avsn11(V3), { b: 260 }), t: "3" }] },
      `I den første banker setningene som støvler i en trapp. I den andre må du holde pusten til det siste ordet, akkurat som køen. I den tredje er det nesten ikke setninger igjen, bare ting. Hendelsen er den samme. Det er **setningsbygningen** som gjør jobben.

### Helsetning og leddsetning

En **helsetning** kan stå alene. En **leddsetning** kan ikke, for den er et ledd i en annen setning. De tre vanligste slagene kjenner du igjen på innlederen:`,
      { tab: [["Slag", "Innledes med", "Eksempel"], ["at-setning", "at (kan ofte sløyfes)", "Han visste **at hun visste det**."], ["som-setning", "som (kan noen ganger sløyfes)", "Folk **som sto i kø**, ventet."], ["adverbial leddsetning", "da, når, hvis, fordi, selv om, mens …", "**Da han kom**, ble det stille."]] },
      `To regler for ordstilling skiller dem.

**I fortellende helsetninger står det bøyde verbet på plass nummer to.** Dette kalles **V2-regelen**. Setter du noe foran, må subjektet flytte seg: *I går kom han*, ikke *I går han kom*. De færreste språk i verden har en slik regel, og derfor er den vanskelig for mange som lærer norsk.

I leddsetninger står *ikke* **foran** det bøyde verbet. Det samme gjelder *aldri* og *alltid*. Det er den beste testen: *Hun kommer ikke* er en helsetning. *… fordi hun ikke kommer* er en leddsetning. I tale bryter mange den, særlig etter *at* og *fordi* («jeg sa at jeg vil ikke»), men i skriftspråket bør du følge den.

### Tre måter å bygge på

Fagspråket har navn på de tre variantene fra Coop:

- **Paratakse** er helsetninger side om side: *Han la avisa på disken. Han pekte.* Ingen er viktigere enn de andre, og leseren må selv finne sammenhengen.
- **Hypotakse** er setninger med mange leddsetninger. Noe er hovedsak, noe er bakgrunn, og sammenhengene (*da, fordi, som, selv om*) er skrevet ut.
- **Setningsfragmenter** mangler subjekt eller verbal: *En finger. Side 14.* De ligner på det øyet ser i et glimt.

Ingen av dem er best. Fagartikler har mye hypotakse, for der skal grunner og forbehold fram. Noveller fra vår tid har ofte mye paratakse. Kjell Askildsen, som ga ut noveller fra 1953 til 2015, er kjent for et knapt språk der det viktigste ofte er det som ikke blir sagt. I taler og reklame er fragmentene vanlige.`,
      { f: `<div style="display:grid;gap:12px">${rytme11(V1, "Versjon 1: paratakse")}${rytme11(V2, "Versjon 2: hypotakse", OKER11)}${rytme11(V3, "Versjon 3: fragmenter", GRO11)}</div>`, t: "Antall ord i hver setning. Versjon 2 er én eneste setning." },
      `Virkningen kommer ofte av *skiftet*, ikke av lengden i seg selv. Her er en kort tekst på nynorsk, skrevet til denne boka:`,
      { les: "Døra", av: "prosastykke på nynorsk", tekst: DORA },
      `Teksten begynner med to korte setninger. Så tar den fatt på en på 50 ord som ikke klarer å stoppe, akkurat som tanken til den som forteller. De mange kommaene og *og*-ene gjør at vi følger med opp og ned trappa. Så kommer det korte: *Eg svarte ikkje.* Og til slutt et faktum, tre ord, som burde ha avgjort saken fra starten.

Skal du beskrive dette i en analyse, holder det ikke å si at teksten «varierer mellom korte og lange setninger». Det gjør nesten alle. Si *hvor* skiftet kommer, og hva som skjer i teksten akkurat der.

### Larsen en gang til

Skiftet virker i sakprosa også. Husker du Anders Larsen fra forrige kapittel? Slik fortsetter han når han skriver om skolegangen sin:

> «Jeg kan ikke huske noget av hvad min lærer sa i mine første skoleaar, fordi jeg forstod ham ikke, og dog hørte jeg vistnok ikke til de mindst begavede heller. Utbyttet av skolegangen blev saa bedrøvelig litet. Jeg blev aandelig underernært. Jeg tok skade paa min sjæl.»

Den første setningen er lang og full av forbehold: *fordi*, *og dog*, *vistnok*, *heller*. Slik snakker en lærer som vil være rettferdig. Så blir setningene kortere og kortere, og forbeholdene forsvinner. De to siste er bygd likt: *Jeg* + verb + det som skjedde. Når den nøkterne mannen plutselig slutter å forklare seg, tror vi på ham. Legg også merke til *fordi jeg forstod ham ikke*. Etter regelen over skulle det stått *fordi jeg ikke forstod ham*, men Larsen skriver her slik mange snakker.

### Tunge foran, tunge bak

Lange setninger er lettest å lese når det tunge kommer *sist*. Da har leseren alt fått subjektet og verbalet og vet hvor tråden går. Kommer det tunge først, må leseren bære alt sammen mens han venter på verbet:`,
      { feil: "At kommunen, som hadde fått to purringer og en telefon fra en far som selv var elektriker, ikke hadde skiftet pærene i undergangen, var uforståelig.", rett: "Det var uforståelig at kommunen ikke hadde skiftet pærene i undergangen. Den hadde fått to purringer, og en far som selv var elektriker, hadde ringt." },
      `I den øverste er det 23 ord før verbalet *var*. Begge er riktige på norsk. Men den første er skrevet for en som allerede vet hva du vil si. Å begynne med *det* og flytte leddsetningen bakover er et av de enkleste grepene for å lette en tekst.

Det samme gjelder leddsetninger inni leddsetninger. Én er greit. To går an. Ved den tredje har leseren glemt hvem som gjorde hva, og du bør sette punktum. Et godt mål er at du skal kunne lese setningen høyt på ett pust. Bryter du den regelen, som i «Døra», bør det være fordi leseren skal merke at pusten tar slutt. I fagtekster er det nesten aldri slik. Der er en lang setning som regel to tanker som ikke er skilt fra hverandre ennå, og punktumet er skarpere enn saksa til Magnhild.

### Passiv: setningen uten ansikt

**Passiv** er når den som handler, forsvinner eller blir flyttet til slutten: *Saken ble avgjort. Brevet er sendt.* På bokmål lages den med *bli* eller *være*, eller med *-s*: *Søknaden behandles i mai.*

Passiv er ikke feil. *Naboen ble operert i går* er helt naturlig, for det er naboen vi er opptatt av. Men i tekster der noen har ansvar, bør du alltid prøve å sette inn den som mangler:`,
      { tab: [["Passiv", "Hvem?", "Aktiv"], ["Det er besluttet å utsette saken.", "?", "Formannskapet utsatte saken."], ["Det ble ytret bekymring.", "?", "Tre foreldre var bekymret."], ["Taket vil bli utbedret.", "Og når?", "Kommunen skifter taket før jul."]], t: "Når du setter inn hvem, merker du ofte at noe annet mangler også." },
      { eks: "Beskriv setningsbygningen i dette utdraget og hva den gjør: «Vi hadde bodd der i ni år. Vi hadde malt kjøkkenet to ganger. Vi hadde krittstreker på dørkarmen, og så kom det et brev der det sto at tilbudet ble avviklet.»", los: ["*Se på mønsteret:* tre helsetninger som begynner likt (paratakse og anafor), og så en lengre.", "*Finn skiftet:* Det kommer midt i den siste setningen, ved «og så».", "*Se på formen etter skiftet:* «tilbudet ble avviklet» er passiv, og ordene er tørre.", "*Si hva det gjør:* «Gjentakelsen av ‘Vi hadde’ bygger opp et hjem, bit for bit. Så rives det i en leddsetning uten avsender. Kontrasten mellom ‘krittstreker’ og ‘avviklet’ gjør at vi merker hvor lite brevet vet om dem det gjelder.»"] },
      { regel: "Paratakse banker, hypotakse binder, fragmenter glimter, og passiv skjuler. Si alltid hvor skiftet kommer, og hva som skjer i teksten akkurat der.", navn: "Setningsbygning i en analyse" },
      { gjor: "Skriv om en liten hendelse på 60–80 ord, for eksempel at noen glemmer noe på en buss. Skriv den tre ganger: bare med paratakse, som én eneste setning, og bare med fragmenter. Velg den som passer best, og skriv én setning om hvorfor.", navn: "Til mappa" }
    ], oppg: [
      { grad: 2, sp: "Rett ordstillingen, og forklar hvilken regel som er brutt: a) *I fjor vi hadde ingen skilt.* b) *Hun spurte hvorfor de kunne ikke lese brevet.*", svar: "a) *I fjor hadde vi ingen skilt.* V2-regelen: Det bøyde verbet skal være ledd nummer to i en fortellende helsetning. b) *Hun spurte hvorfor de ikke kunne lese brevet.* I en leddsetning står *ikke* foran det bøyde verbet." },
      { grad: 4, sp: "Den lange setningen i «Døra» kunne vært delt med punktum fire steder. Hvor? Hva ville gått tapt?", svar: "For eksempel etter *ein gong til*, etter *redd*, etter *ikkje sa noko* og etter *såg på meg*. Da ville teksten blitt lettere å lese, men uroen ville forsvunnet. Setningen løper fordi tanken gjør det, og fortelleren slipper verken oss eller seg selv før det siste ordet." },
      { grad: 5, sp: "Skriv en melding på 50–70 ord fra en skole om at et tilbud blir lagt ned, der du bruker passiv til å skjule mest mulig. Skriv den så om slik at en forelder får vite hvem, hva, når og hvorfor.", svar: "Et godt svar viser at den andre versjonen ikke bare er tydeligere, men også krever mer av avsenderen. For eksempel blir «Det er besluttet at leksehjelpen tilpasses» til «Fra 1. januar har vi ikke leksehjelp på torsdager. Jeg har bestemt det, for vi mangler en ansatt. Vi håper å starte igjen i mars. Rektor.» Når subjektet kommer på plass, må også grunnen og fristen være med." }
    ], antall: [1, 1, 1, 0, 1] },

    { navn: "Tråden i teksten", ferd: ["s11-sammenheng"], km: "KM14232 KM14233", inn: [
      `Magnhild redigerte med saks. Når et innlegg var uklart, skrev hun det ut, klippte det i setninger og la bitene på pulten. Så flyttet hun på dem til de hang sammen. «Heng dei ikkje saman utan lim», sa hun, «er det tanken det er noko gale med.»

Limet heter **tekstbinding**. Det er alt som viser leseren hvordan en setning hører sammen med den forrige. Se på denne teksten først, uten lim:

> «Biblioteket på Straumneset åpnet i 1961. Det kom få lånere. Bygningen lå bak bensinstasjonen. Bibliotekaren satte opp et skilt. Lånerne kom.»

Du forstår den, for du gjetter på sammenhengene. Men du kan ikke være sikker. Kom det få lånere *fordi* bygningen lå bak bensinstasjonen? Kom lånerne *på grunn av* skiltet? Her er en versjon som svarer:`,
      { f: traad("⟦b:Biblioteket på Straumneset⟧ åpnet i 1961. ⟦o:Likevel⟧ var det nesten ingen som brukte ⟦b:det⟧ de første årene, for ⟦b:bygningen⟧ lå bak bensinstasjonen, og mange visste ikke at ⟦b:den⟧ fantes. ⟦g:Det problemet⟧ løste bibliotekaren med et skilt ved hovedveien. ⟦o:Året etter⟧ var utlånet doblet."), t: "Blått viser til det samme biblioteket. Oransje viser forholdet mellom setningene. Grønt samler opp det som er sagt." },
      `Teksten bruker tre slags lim.

### Referanser: å holde fast i det samme

**Referanser** er ord som viser til noe som alt er nevnt. *Biblioteket – det – bygningen – den* er en kjede på fire ledd om samme hus. Kjeden kan bestå av pronomen (*det, den*), synonymer eller overbegreper (*bygningen*) og bestemt form (*biblioteket* når det først er nevnt).

Kjeden ryker når det er tvil om hva pronomenet viser til:`,
      { feil: "Henry ringte til Odd fordi han var skuffet.", rett: "Henry var skuffet, og derfor ringte han til Odd.\n\n(Eller: Henry ringte til Odd, for Odd var skuffet.)" },
      `Gå gjennom hver *den*, *det*, *han*, *hun* og *dette* i teksten din og spør: *Kan det bety noe annet?* Kan det det, må du gjenta substantivet. Det er bedre å gjenta et ord enn å la leseren gjette.

Et nyttig unntak: Fra en tekst til den neste kan du *bytte* ord med vilje. En ordfører som i første setning er «ordføreren», i neste «Pettersen» og i tredje «kommunens øverste politiker», blir tre litt forskjellige personer. Pass på når andre gjør det. Synonymene er aldri helt like, og valget kan være et virkemiddel.

### Bindeord: å si hva forholdet er

To setninger som står ved siden av hverandre, har alltid et forhold til hverandre i leserens hode. Skriver du ikke hvilket, velger leseren selv.`,
      { tab: [["Forhold", "Bindeord"], ["Tillegg", "dessuten, i tillegg, også, ikke minst"], ["Motsetning", "men, likevel, derimot, på den andre siden"], ["Årsak og følge", "derfor, fordi, for, dermed, følgelig"], ["Innrømmelse", "riktignok, selv om, enda"], ["Tid", "først, deretter, samtidig, senere"], ["Eksempel", "for eksempel, blant annet, som"], ["Presisering", "det vil si, altså, med andre ord"]], t: "Velg etter forholdet, ikke etter hva du har brukt lite." },
      `*Riktignok* er verdt å bli kjent med. Ordet sier: Nå gir jeg deg rett i noe, men vent. Leseren venter på et *men*, så det må komme. «Riktignok er det dyrt, men det er billigere enn å gjøre ingenting.» Bruker du *riktignok … men*, har du drøftet i én setning.

Pass også på *derfor* og *dermed*. De påstår at det ene *fører til* det andre. Skriver du «Antall lånere falt. Derfor ble biblioteket flyttet», må det være sant. I kapittel 3 lærte du navnet på feilen: falsk årsak.

Bindeord kan også bli for mye. Begynner hver setning med *dessuten*, *videre* eller *i tillegg*, er det ikke lenger lim, men gjørme. Er forholdet tydelig av seg selv, trenger du ikke skrive det.

### Samleord: å løfte en hel setning videre

*Det problemet* i teksten om biblioteket er et **samleord**. Det tar alt som er sagt, pakker det i ett ord og bærer det over i neste setning. Andre samleord er *avgjørelsen, utviklingen, kontrasten, forslaget, denne tvilen, påstanden*. De er særlig nyttige i begynnelsen av et nytt avsnitt.

Et samleord *tolker* også. Skriver du «Kommunen utsatte saken. *Dette sviket* …», har du sagt hva du mener om utsettelsen uten å begrunne det. «*Denne utsettelsen*» holder døra åpen.

### Kjent først, nytt sist

Det siste knepet handler om rekkefølge. Leseren har lettest for å følge deg når setningen begynner med noe kjent og slutter med noe nytt. Det nye i den ene setningen blir da det kjente i den neste:

> Skiltet står ved avkjøringen til *Brødvika*. *Der* bor det 212 *mennesker*. De fleste av *dem* har vokst opp med *to navn*. *Det ene* sto på konvoluttene. *Det andre* ble brukt hjemme.

Prøv å snu en av setningene, så merker du hvordan det butter. Forfeltet, som du lærte om i det første delkapitlet, er altså stedet der tråden knyttes.`,
      { regel: "Referanser holder fast i det samme. Bindeord sier hva forholdet er. Samleord løfter alt videre. Kjent først, nytt sist.", navn: "Fire slags lim" },
      { gjor: "Skriv ut et avsnitt du har skrevet, og klipp det i setninger. Bland dem, og la en medelev legge dem i rekkefølge. Der medeleven nøler, mangler det lim. Sett det inn.", navn: "Saksa" }
    ], oppg: [
      { grad: 2, sp: "Bind setningene sammen med bindeord, slik at sammenhengen blir tydelig: *Butikken stenger. Vi har handlet der i tretti år. Vi må kjøre til Straumneset. Butikken der er billigere.*", svar: "For eksempel: *Butikken stenger, enda vi har handlet der i tretti år. Nå må vi derfor kjøre til Straumneset. Riktignok er butikken der billigere, men det hjelper lite for dem som ikke har bil.* Andre løsninger er like gode når forholdene stemmer." },
      { grad: 3, sp: "«Kommunen svarte ikke på brevet. Denne arrogansen er typisk.» Hva gjør samleordet? Bytt det ut med et som ikke tolker.", svar: "*Denne arrogansen* gjør om noe som er skjedd (ikke noe svar), til en egenskap ved kommunen, uten belegg. Det kan jo hende at brevet ble borte. Et nøytralt samleord er *denne tausheten* eller *det manglende svaret*." },
      { grad: 5, sp: "Skriv et avsnitt på 80–100 ord om et sted du kjenner, der hver setning begynner med noe kjent fra setningen før. Merk kjeden med farge. Skriv så om én setning slik at kjeden brytes med vilje. Hva skjer?", svar: "Avsnittet flyter når det siste i en setning blir det første i den neste. Når kjeden brytes, stopper leseren opp. Det kan være en feil, men også et virkemiddel: Et brudd rett før noe viktig gjør at leseren våkner." }
    ], antall: [1, 1, 1, 1, 1] },

    { navn: "Komma, punktum og dine egne feil", ferd: ["s11-setning", "s11-rettskriving"], km: "KM14233 KM14232", inn: [
      `Et komma veier ingenting. Likevel er det tegnet som oftest er feil i elevtekster, og det er det eneste som kan endre hvem en setning handler om.

Du har møtt reglene før. Her er de samlet, slik Språkrådet setter dem opp:`,
      { tab: [["Komma …", "Eksempel"], ["mellom helsetninger bundet med *og, eller, for*", "Bussen gikk, og Emre sto igjen."], ["foran *men*, alltid", "Skiltet er lite, men viktig."], ["etter en leddsetning som står først", "Da avisa kom, ble det stille."], ["etter en innskutt leddsetning", "Den som tier, samtykker ikke alltid."], ["rundt forklarende tillegg", "Magnhild, redaktøren, lo."], ["ved tiltale, svarord og utrop", "Nei, det går ikke, Odd."], ["mellom ledd i oppramsing, men ikke foran *og*", "saks, lim og kaffe"]], t: "De sju reglene du trenger oftest." },
      `### Hvor folk setter komma de ikke skal ha

Mange setter komma der de ville trukket pusten. Det virker av og til, men ikke her:

- *Etter det lange møtet i samfunnssalen gikk de hjem.* Ingen komma. Det første leddet er langt, men det har ikke noe bøyd verb og er derfor ikke en leddsetning.
- *For å bli hørt må du snakke tydelig.* Ingen komma, for *å bli* er infinitiv.
- *Hun leste brevet og la det bort.* Ingen komma. Her er det bare ett subjekt, så det er ikke to helsetninger.

Et triks: Se på det som står foran hovedverbet. Har det sitt eget subjekt *og* sitt eget bøyde verb? Da er det en leddsetning og skal ha komma etter seg.

### Kommaet som endrer mening

Etter en innskutt leddsetning skal det *alltid* være komma. Men skal det også stå komma *foran* den? Det kommer an på hva du mener:`,
      { rad: [{ f: boks11(avsn11("Elevene som hadde glemt boka, fikk låne."), { b: 280 }), t: "Bare noen hadde glemt boka. Leddsetningen er nødvendig for å vite hvem." }, { f: boks11(avsn11("Elevene, som hadde glemt boka, fikk låne."), { b: 280 }), t: "Alle hadde glemt boka. Leddsetningen er en ekstra opplysning." }] },
      `Språkrådet kaller den første en **nødvendig** relativsetning og den andre en **unødvendig**. (*Relativsetning* er et annet navn på som-setning.) Test deg selv ved å stryke leddsetningen. Blir meningen en annen, er den nødvendig, og da skal det ikke stå komma foran. Husk dette til neste delkapittel.

### Punktum, semikolon og limte setninger

To helsetninger kan ikke limes sammen med bare et komma:`,
      { feil: "Novellen er kort, den er vanskelig å tolke.", rett: "Novellen er kort, men den er vanskelig å tolke.\n\nNovellen er kort. Den er vanskelig å tolke.\n\nNovellen er kort; den er vanskelig å tolke." },
      `Alle tre rettingene er riktige, men de sier ikke det samme. *Men* gjør det til en motsetning. Punktumet lar deg tenke selv. **Semikolonet** sier at setningene hører tett sammen, uten å si hvordan. Bruk det sjelden, og bare mellom to helsetninger.

Det motsatte problemet er en setning som ikke er ferdig: *Særlig når læreren ikke hører etter.* I en novelle er det et setningsfragment, brukt med vilje. I en fagartikkel er det en leddsetning som har mistet helsetningen sin. Forskjellen er om leseren tror at du gjorde det med vilje.

### De faste feilene

De fleste skrivefeil i en tekst på videregående er få, og de er de samme hver gang. Her er de som går igjen:`,
      { tab: [["Forveksling", "Slik finner du svaret", "Eksempel"], ["og / å", "Sett i fortid. Endrer begge verbene seg, er det *og*.", "Hun satt og leste. Hun prøvde å lese."], ["om / hvis", "Kan du sette inn *ja eller nei*, er det *om*.", "Han spurte om vi ville bli med."], ["sin / hans, hennes", "*Sin* viser til subjektet i setningen.", "Ali kjørte broren sin. Marta kjørte broren hans."], ["enn / en", "*Enn* ved sammenligning.", "Hun er eldre enn en av lærerne."], ["da / når", "Den gang da, hver gang når.", "Da jeg var ti, … Når det regner, …"], ["ett eller to ord", "Preposisjons\u00aduttrykk skrives ofte i to.", "i dag, til stede, etter hvert, for øvrig"]], t: "Sjekk disse før du leverer." },
      `**Særskriving** er en sjette. På norsk skrives sammensatte ord i ett: *norskbok, fagartikkel, korrekturleser*. Trykket avslører det. Si *lammegryte* og *lamme gryte* høyt. Den første har ett hovedtrykk og er middag. I den andre er det gryta det er noe i veien med. Engelsk skriver mange slike ord i to (*school book*), og det er en av grunnene til at vi blir usikre.

**Dobbel konsonant** hører sammen med vokalen foran. Er vokalen kort, er konsonanten oftest dobbel: *tak* og *takk*. Men i sammensatte og avledede ord kan det være litt av hvert, og da må du slå opp. *Bevissthet, selvfølgelig, overraskelse, karriere, anledning* er ord mange bommer på.

### Din egen liste

Ingen klarer å lete etter alt på en gang. Selam gjorde det slik, og det virker for skoletekster også:`,
      { f: kjede11("Korrektur i fire runder", [["Høyt", "les alt, og merk|der du snubler", BLA11], ["Setning", "bakfra og fram,|én om gangen", OKER11], ["Komma", "finn verbene, og|se etter ledd|setninger".replace("ledd|setninger", "leddsetninger"), GRO11], ["Din liste", "søk etter dine|tre faste feil", ROD11]]), t: "Én ting om gangen. La det helst gå en natt mellom å skrive og å rette." },
      `Se gjennom de tre siste tekstene du har fått tilbake. Hvilke feil går igjen? Skriv ned *tre*, ikke tolv. Skriv også hvordan du finner dem: «Søk etter *og*», «les høyt hvert ord som er satt sammen». Når en av feilene er borte, bytter du den ut med en ny.

Retteprogrammet hjelper deg med ord som ikke finnes. Det hjelper deg ikke med *lamme gryte*, for både *lamme* og *gryte* finnes. Det kan heller ikke vite om det var alle eller bare noen som hadde glemt boka.`,
      `### Når du siterer og skriver replikker

I både fagartikler og fortellinger gjengir du hva andre har sagt, og da kommer det flere tegn på en gang. Norsk bruker **«slike» anførselstegn**. Kommaet står *etter* det siste tegnet når replikken er en vanlig setning. Slutter replikken med spørsmålstegn eller utropstegn, skal det ikke være komma i tillegg:

- «Jeg kommer på fredag», sa hun.
- «Kommer du på fredag?» spurte hun.
- Hun skrev: «Jeg kommer på fredag.»

I det siste eksempelet kommer utsagnet etter et **kolon**. Da får sitatet stor forbokstav når det er en hel setning, og punktumet hører med inne i sitatet. Siterer du bare noen få ord, trenger du verken kolon eller komma: *Hun kalte forslaget «et plaster på feil fot».*

### Tre små ting som går igjen

**Genitiv skrives uten apostrof:** *Selams bord, avisas leder, kommunens svar.* Apostrofen bruker du når ordet slutter på en *s*-lyd som *s*, *x* eller *z*: *Nils’ innlegg.*

**Språk, folk og dager har liten forbokstav:** *norsk, samisk, kvener, tirsdag, oktober.* Navn på steder og institusjoner har stor: *Brødvika, Sametinget, Språkrådet.*

**Forkortelser** med punktum er greie i parenteser og tabeller, men i løpende tekst er det penere å skrive *for eksempel* og *blant annet* helt ut. Da slipper leseren å hoppe.

### Når du er i tvil

Noen ganger finnes det to riktige former: *jenta* og *jenten*, *fram* og *frem*, *kastet* og *kasta*. Da kan du fritt velge den ene, men du bør ikke blande dem i samme tekst. Bestem deg tidlig, og hold deg til det. På ordbøkene.no ser du alle formene som er tillatt på bokmål og nynorsk.

Selam hadde en lapp på skjermen der hun skrev opp valgene sine: *fram, jenta, kastet, selv, bein*. Lappen til Magnhild var tretti år gammel og gjaldt nynorsk: *vere, skule, byrje, vart*. De rettet aldri hverandres lapper. Når en leser skrev *boken* og *kasta* i samme innlegg, lot de det stå. Et leserinnlegg er avsenderens tekst, og der er det bare feil som rettes, ikke valg. I dine egne tekster er det omvendt: Der er det du som velger, og læreren ser om du holder deg til det du har valgt.`,
      { regel: "Komma etter leddsetning som står først eller er skutt inn, mellom helsetninger med og, eller, for, og alltid foran men. Komma *foran* «som» bare når setningen er et tillegg du kan stryke.", navn: "Kommaet på fire linjer" },
      { visste: "Kommareglene er like på bokmål og nynorsk. På engelsk er de andre: Der setter du som regel ikke komma etter en innskutt, nødvendig relativsetning. Skriver du mye engelsk, er det lett å ta med seg vanen hjem." }
    ], oppg: [
      { grad: 1, sp: "Sett inn komma der det mangler: a) *Når du er ferdig kan du gå.* b) *Boka som ligger der er min.* c) *Jeg kommer men jeg blir sen.* d) *Etter en lang natt på bussen sovnet hun.*", svar: "a) *Når du er ferdig, kan du gå.* b) *Boka som ligger der, er min.* c) *Jeg kommer, men jeg blir sen.* d) Ingen komma. Leddet foran *sovnet* har ikke noe bøyd verb." },
      { grad: 3, sp: "Forklar forskjellen: «Lærerne som streiker, får ikke lønn.» «Lærerne, som streiker, får ikke lønn.» I hvilken av dem kan det finnes lærere som jobber?", svar: "I den første kan det finnes lærere som jobber. Der er leddsetningen nødvendig: Bare de som streiker, får ikke lønn. I den andre streiker alle lærerne det er snakk om, og opplysningen er et tillegg." },
      { grad: 4, sp: "En elev skriver: «Novellen har en åpen slutt, dette gjør at leseren må tenke selv.» Hva er feil? Rett den på to måter, og si hvilken du liker best.", svar: "To helsetninger er limt sammen med bare et komma. *Novellen har en åpen slutt. Dette gjør at leseren må tenke selv.* Eller: *Novellen har en åpen slutt, og derfor må leseren tenke selv.* Den siste er litt tettere, for *derfor* viser hva forholdet er." },
      { grad: 5, sp: "Lag en kort tekst på 60–80 ord med akkurat ti feil av de typene du har lært om. Lag fasit med regel til hver. Bytt med en medelev.", svar: "En god feiltekst har feil et retteprogram ikke finner: *og/å*, *sin/hans*, limte setninger, manglende komma etter innskutt leddsetning, særskriving der begge ordene finnes. Fasiten er det viktigste. Klarer du å skrive regelen til hver feil, har du lært dem." }
    ], antall: [1, 1, 1, 1, 0] },

    { navn: "Test deg selv: kommaet som gjaldt halve bygda", km: "KM14232 KM14233 KM14228", inn: [
      `Dette sto på side 14 fredag 7. november, øverst i et innlegg fra Brødvika bygdelag:`,
      { f: boks11(avsn11("Folk i Brødvika, som er imot skiltet, ber nå kommunestyret behandle saken på nytt. Vi er ikke imot noen. Vi er for det navnet bygda har båret i hundre år."), { b: 560 }) },
      `Lørdag morgen lå det et postkort i postkassa til avisa. Noen hadde gått dit med det selv, for det var ikke frimerke på. Det sto:

> «Jeg bor i Brødvika. Jeg er ikke imot. H. Mikkola.»

Mandag var det kommet 31 meldinger. Noen var sinte på bygdelaget. En kvinne spurte når det var holdt avstemning. En annen spurte om hun måtte flytte.

Selam fant fram innlegget slik det var kommet inn. Odd Brødvik hadde skrevet det for hånd, med blyant og linjal under hver linje, slik han skrev alt:

> «Folk i Brødvika som er imot skiltet, ber nå kommunestyret behandle saken på nytt.»

Det var ett komma mindre. Selam hadde satt det inn, for hun husket at det skulle være komma «rundt» slike setninger. Resten av teksten var riktig. Det var bare de færreste som så på resten.

### Hva var det som skjedde?

Prøv å forklare feilen med fagord før du leser videre. Bruk *relativsetning*, *nødvendig* og *subjekt*.

Subjektet i begge setningene er *folk i Brødvika som er imot skiltet*. Uten komma foran *som* er leddsetningen en del av beskrivelsen av hvem det gjelder: bare de som er imot. Med komma blir den et tillegg som gjelder alle: Folk i Brødvika, og de er imot. Ett tegn hadde gitt 212 mennesker den samme meningen.

Hun ringte Odd for å si unnskyld og regnet med at han ville være fornøyd. Han fikk jo flere på sin side enn han hadde bedt om. Det var stille en stund.

«Jeg skrev det uten komma», sa Odd. «Jeg juger ikke på andres vegne.»

### Slik arbeider du med blandede oppgaver

Oppgavene under blander alt i kapitlet. Se etter hva som blir spurt om. *Hvilket ledd* ber om en funksjon: subjekt, objekt. *Hva slags leddsetning* ber om en type. *Hvilken virkning* ber deg si hva formen gjør med leseren. Svarer du med et navn når du blir spurt om en virkning, har du svart på en annen oppgave enn den som står der.

Når du retter en tekst, så rett bare det som er feil. Det er fristende å bytte ut ord du ikke liker. En korrekturleser som gjør det, endrer hva andre har sagt.

### Avgjørelsen

En avis skal rette feil. I Vær Varsom-plakaten står det at feilaktige opplysninger skal rettes og eventuelt beklages snarest mulig. Men *hvordan* du retter, er også et språklig valg. Nymo hadde skrevet et utkast:

> **Rettelse.** I forrige nummer ble det ved en beklagelig inkurie satt inn et komma i et innlegg. Dette kan ha blitt misforstått av enkelte.

Magnhild leste det høyt og la det i skuffen med *Rettast*. «Kven gjorde det? Og kven er *enkelte*?»

Selam fant tre ting. Det er passiv, så ingen har gjort noe. «Beklagelig inkurie» er et vanskelig ord for en feil. Og siste setning gir skylda til dem som leste det som sto der. Hun skrev en ny:`,
      { f: boks11(avsn11(`**Vi tok feil**

Forrige fredag skrev vi at folk i Brødvika er imot skiltet. Det riktige er at noen av dem er det, og at andre er for. Feilen er vår: Vi satte inn et komma som ikke skulle være der, og det endret meningen. Innlegget fra bygdelaget var riktig da vi fikk det. Vi beklager overfor Odd Brødvik og alle andre som plutselig hadde fått en mening.`).replace(/\*\*(.+?)\*\*/, "<b>$1</b>"), { b: 560 }), t: "Trykt øverst på side 14 fredag 14. november. Ikke nederst." },
      `Se på hva hun gjør. Overskriften er en helsetning med subjekt. Den første setningen gjentar feilen, slik at også den som ikke leste forrige avis, forstår hva det gjelder. Den andre sier hva som er riktig, og bruker *noen* og *andre* så ingen blir plassert der de ikke vil stå. Så kommer årsaken, uten fagord. Til slutt blir den som hadde rett hele tida, nevnt med navn. En god rettelse gir fra seg litt verdighet og får tillit igjen. Den er kort, og den kommer på samme sted og like synlig som feilen sto.

«Kan vi skrive det siste?» spurte Selam.

«Det er sant», sa Magnhild. «Og det er litt moro. Folk tilgjev lettare når dei får le.»

Det kom ett postkort til uka etter. «Takk. H. M.» Denne gangen var det frimerke på.`
    ], oppg: [
      { grad: 1, sp: "Finn subjekt og verbal i den første setningen i rettelsen («Forrige fredag skrev vi …»). Hva står i forfeltet?", svar: "Subjektet er *vi*, og verbalet er *skrev*. I forfeltet står adverbialet *Forrige fredag*. Derfor kommer subjektet etter verbalet." },
      { grad: 2, sp: "Rett teksten. Den har seks feil: «Når redaksjonen fikk brevet ble det stille. Selam prøvde og forklare feilen, men ingen hørte på henne. Redaktøren sa at vi kan ikke skylde på leserne. Saken var enkel, avisa hadde satt et komma feil. Kritikken var hardere en hun hadde trodd.»", svar: "«**Da** redaksjonen fikk brevet**,** ble det stille. Selam prøvde **å** forklare feilen, men ingen hørte på henne. Redaktøren sa at vi **ikke kan** skylde på leserne. Saken var enkel**. Avisa** (eller *for avisa*, eller semikolon) hadde satt et komma feil. Kritikken var hardere **enn** hun hadde trodd.»" },
      { grad: 3, sp: "Skriv en setning om en klasse, en familie eller et lag der et komma foran *som* endrer hvem det gjelder. Forklar de to betydningene.", svar: "For eksempel: *Spillerne som var skadet, satt på benken.* (Bare de skadde.) *Spillerne, som var skadet, satt på benken.* (Alle var skadet. Da ble det nok ingen kamp.)" },
      { grad: 4, sp: "Sammenlign de to rettelsene. Bruk minst tre fagord fra kapitlet, og si hvilken som gir avisa best etos.", svar: "Nymos versjon bruker passiv («ble satt inn», «ha blitt misforstått»), et upersonlig subjekt (*det*, *dette*) og en vag gruppe (*enkelte*). Ansvaret forsvinner, og leseren får skylda. Selams versjon har et handlende subjekt (*vi*), aktive verb og korte helsetninger som sier hva som var feil, hva som er riktig, hvem som gjorde det og hvem som ikke gjorde det. Den gir best etos, for den som innrømmer noe tydelig, blir trodd neste gang. Slutten har en mild ironi som treffer avisa selv, ikke leserne." },
      { grad: 5, sp: "Finn en unnskyldning eller rettelse fra en bedrift, en kommune eller en kjent person. Analyser setningene: Hvem er subjekt? Hvor er det passiv? Skriv den så om slik Selam ville gjort.", svar: "Se etter setninger som «dersom noen føler seg krenket» og «det ble gjort feil». I den første ligger problemet hos dem som føler, i den andre mangler den som handlet. En god omskriving har fire deler: hva vi gjorde, hva som er riktig, hvem det gikk ut over, og hva vi gjør nå. Blir den mye kortere enn originalen, er det et funn i seg selv." }
    ] }
  ],
  sam: ["Finn verbalet først. Spør deg så fram til de andre leddene.", "Forfeltet er plassen foran verbalet. Det du setter der, handler setningen om.", "Paratakse, hypotakse, fragmenter og passiv har ulik virkning. Si hvor skiftet kommer.", "Referanser, bindeord og samleord binder teksten. Kjent først, nytt sist.", "Komma etter innskutt leddsetning, alltid. Komma foran «som» bare når du kan stryke setningen.", "Let etter én ting om gangen, og kjenn dine egne tre faste feil."],
  samf: under11(logg11(4), kjede11("Fra ledd til tekst", [["Ledd", "hvem gjør|hva?", BLA11], ["Setning", "banke eller|slynge?", OKER11], ["Tekst", "hva binder|dem sammen?", GRO11], ["Tegn", "hvem gjelder|det?", ROD11]])) }]];
}
