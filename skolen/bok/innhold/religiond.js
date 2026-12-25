/* Religion og etikk VG3, kapittel 4: Urfolk, minoriteter og fordommer. Hode og tegnehjelpere står i religion.js.
   Tall om holdninger: HL-senteret 2017, 2022 og 2024, gjengitt i regjeringens handlingsplaner mot antisemittisme, muslimfiendtlighet og samehets (2025). */
{
const K = BOKER["religion"].K, { I, LYS, FA, st, re, ci, te, tl } = K;
// Tolv måneder med én plass hver: hva får plass, og hva faller utenfor (datoer i 2027)
const plasser = () => { const M = [["Jan", "Holocaustdagen"], ["Feb", "Samefolkets dag"], ["Mars", "Påske", "Id al-fitr"], ["April", "", "Pesach"], ["Mai", "17. mai", "Id al-adha, vesak"], ["Juni", "Pride"], ["Juli", "22. juli"], ["Aug", "Klokkedagen"], ["Sep", ""], ["Okt", "Diwali", "Rosh hashana"], ["Nov", "Allehelgen"], ["Des", "Jul", "Hanukka"]];
  return F.svg(640, 330, M.map(([m, a, b], i) => { const x = 6 + i % 4 * 158, y = 8 + Math.floor(i / 4) * 108; return te(x + 6, y + 16, m, { s: 17, a: "start", v: 800 }) + re(x, y + 24, 152, 34, a ? LYS.gronn : "#fffdf8", 6, 2) + (a ? te(x + 76, y + 47, a, { s: 17 }) : "") + (b ? re(x, y + 62, 152, 30, "#f7d9d2", 6, 2) + te(x + 76, y + 83, b, { s: 16.5, v: 500 }) : ""); }).join(""),
    { alt: "Tolv måneder med plass til én linje hver. På plassene står Holocaustdagen, Samefolkets dag, påske, 17. mai, Pride, 22. juli, Klokkedagen, diwali, allehelgen og jul. April og september er tomme. Utenfor plassene ligger id al-fitr i mars, pesach i april, id al-adha og vesak i mai, rosh hashana i oktober og hanukka i desember.", maks: 620 }); };

BOKER["religion"].mer = [...(BOKER["religion"].mer || []), () => [
/* ==================== 4 URFOLK, MINORITETER OG FORDOMMER ==================== */
{
  navn: "Urfolk, minoriteter og fordommer",
  f: K.blad(4, "22. september", 2, 6, ["Samenes", "nasjonaldag"], K.bilder.samedag(), "Utsikt mot kirka en vinterdag i februar. Et samisk flagg vaier på kaia, og sola står lavt over fjellene."),
  laer: ["Gjøre rede for samisk religion før og nå, og for hvordan misjon og fornorsking har virket", "Analysere hvordan det er å høre til en minoritet, og en minoritet i minoriteten", "Forklare hvordan stereotypier og fordommer blir til, og hva som kan endre dem", "Bruke begreper om rasisme og diskriminering presist, og vite hvor man får hjelp"],
  inn: [
    `Holmvær Tidende har skrevet om utvalget. Bildet på forsiden viser fem mennesker foran en tavle. Geir har lukkede øyne. Bak dem kan man lese det Ida skrev for to uker siden: *Hvem spør vi?*

    Tirsdag 22. september ligger det et brev på bordet. Konvolutten er skrevet for hånd, med den typen løkkeskrift som bare finnes hos folk som har rettet mange stiler.

    «Den er fra Miriam Berg,» sier Lisa. «Jeg hadde henne i matte i tre år.»

    «Jeg hadde henne i norsk,» sier Yusuf.

    Ragnhild åpner og leser. Etter to setninger setter hun seg.`,
    { les: "Brev til Kalenderutvalget", tekst: "Dere spør på tavla hvem dere skal spørre. Dere kan spørre meg. Jeg er jøde, så vidt jeg vet den eneste i Holmvær. Jeg har bodd her i 43 år, og ingen har spurt før nå, så jeg har heller ikke sagt det.\n\nDet er ingen hemmelighet. Det er bare det at når man først har svart ja på om man har hatt en fin jul i ti år, er det litt sent å begynne på forklaringen.\n\nJeg vet hva dere har tenkt å skrive om oss: 27. januar. Skriv det. Men jeg ber dere om én ting til. Finn også en dag da ingen dør.", av: "Miriam Berg, 71 år, pensjonert lærer. Laget for boka." },
    `Ingen sier noe på en stund.

    «Hun hadde matprøve på mandager,» sier Lisa til slutt. «*Matte*prøve. Herregud. Tre år.»

    Dette kapitlet handler om hva som skjer når de fleste er like, og noen ikke er det. Det handler om hvem som blir sett, hva de blir sett *som*, og hvem som får bestemme det.`
  ],
  del: [
  /* ---------- 4A ---------- */
  { navn: "Hun byttet tema", ferd: ["re-sapmi"], km: "KM1904", antall: [1, 1, 1, 1, 0], inn: [
    `Februar er tomt. Alle ser på Lisa.

    «Jeg vet ikke om jeg har lov,» sier hun. Hun var 19 da hun fant ut at familien var lulesamisk. Det sto i en folketelling. Hun spurte mormoren, som het Inga. «Hun ble ikke sint. Hun sa: ‘Ja, det var vi vel.’ Så spurte hun om jeg ville ha mer kaffe.»

    Å forstå hvorfor man sier «det *var* vi vel», krever litt historie.

    ### Før kristendommen
    **Sápmi** strekker seg over deler av Norge, Sverige, Finland og Russland. Samene er et **urfolk**: De holdt til i området lenge før statsgrensene ble trukket. Den førkristne samiske religionen hadde ingen felles lærebok og ingen felles ledelse. Navn, guder og skikker varierte fra sted til sted. Vanlige trekk var respekt for sola, *Beaivi*, for *Máttaráhkká* og døtrene hennes, som vernet hjem og fødsel, og for de døde. Steder i landskapet kunne være hellige. En **sieidi** var gjerne en særpreget stein eller et fjell der man la igjen gaver for lykke i jakt og fiske.

    **Noaidien** var religiøs spesialist, rådgiver og helbreder. Med tromme og **joik** søkte han, og noen ganger hun, kontakt med andre deler av virkeligheten. Mange fraråder ordet «sjaman» om noaidien, for det er hentet fra andre folk og får alt til å ligne.

    Dette er skrevet i fortid. Pass på at du ikke skriver om *samer* i fortid.`,
    { f: K.tidslinje([["1691", ["Trommen til Anders Poulsen blir tatt fra", "ham i Nesseby."], "rod"], ["1692", ["Han må forklare seg for retten i Vadsø,", "og blir drept før dommen er endelig."], "rod"], ["", ["Trommen blir sendt til København, til", "kongens samling og siden til museum."], "graa"], ["1979", "Den kommer til Karasjok som lån.", "gul"], ["2022", "Eiendomsretten blir ført over til samene.", "gronn"]]), t: "Én tromme i 331 år. Å gi tilbake det som er tatt, kalles restitusjon." },
    `### Kildene er skrevet av motstanderen
    På 1600-tallet ble også samer dømt og brent i trolldomsprosessene. Fra 1716 ledet presten Thomas von Westen en organisert **misjon** blant samene. Trommer ble samlet inn og brent. Det meste vi vet om den gamle religionen, ble skrevet ned av folk som ville utrydde den.

    Hva gjør vi med slike kilder? Vi kan ikke kaste dem, for det finnes få andre. Vi kan lese dem mot formålet: Hva røper skribenten uten å ville det? Når en misjonær klager over at folk *fortsatt* legger gaver ved en stein, får vi vite at de gjorde det, og at trusselen ikke hadde virket. Gjenstander, stedsnavn og det som er fortalt i familiene, kan prøves mot det skrevne.

    Ikke alt blir fortalt videre, heller. Noen familier vet hvor steder ligger, og sier det ikke. Det er også et svar.

    ### En vekkelse på eget språk
    I 1840-årene begynte presten Lars Levi **Læstadius** å preke på en ny måte i Karesuando på svensk side. Han hadde samiske forfedre og talte både samisk og finsk. Han brukte bilder fra reindrift og fjøs, og han gikk løs på brennevinet, som handelsmenn tjente godt på. **Læstadianismen** ble en luthersk vekkelse med stor kraft blant samer og kvener, også i de lulesamiske bygdene i Nordland.

    I 1852 endte strid om brennevin, øvrighet og tro i et opprør i Kautokeino. To menn ble drept av opprørerne, og to av lederne ble senere henrettet.

    Læstadianismen er blitt kritisert for strenge regler og for å gjøre joik til synd. Samtidig var forsamlingen ofte det ene stedet der språket ble holdt i hevd mens skolen forsøkte å få det bort.`,
    { regel: "**Fornorsking** var norsk politikk fra omkring 1850 til langt ut på 1900-tallet: Samer og kvener skulle bli norske i språk og kultur. Skolen var det viktigste verktøyet. Barn på internat fikk ikke bruke språket sitt.\n\nKirkemøtet i Den norske kirke erkjente i **1997** at kirken hadde deltatt i uretten.\n\nSannhets- og forsoningskommisjonen la fram rapporten sin i **2023**. 12. november **2024** uttrykte Stortinget «sin dypeste beklagelse» for overgrepene politikken innebar for samer, kvener/norskfinner og skogfinner.", navn: "Fornorskingen" },
    `### Tro i Sápmi i dag
    En same i dag kan være med i Den norske kirke, være læstadianer, pinsevenn, muslim, humanist eller ingenting. Bibelen og salmene finnes på flere samiske språk. Noen steder høres joik i kirkerommet. Der er folk uenige: For noen er det å hente hjem noe som ble stjålet, for andre bryter det med troen de vokste opp i.

    Noen finner inspirasjon i den førkristne religionen. Det kalles gjerne **revitalisering**. Det er noe nytt som bruker noe gammelt, og ikke en uavbrutt linje.

    Lisa har spurt onkelen sin hvorfor mormor alltid sto fremst på Klokkedagen, hun som aldri gikk i den kirka. «Han sa at fiskekassa var det eneste stedet i Holmvær der hun hadde hørt noen tale samisk høyt.» Ida skriver det på et nytt kort og fester det til garnet. *Fritt ord. For alle?*`,
    { feil: "Mange tror at ekte samisk religion er den førkristne, og at læstadianere derfor er mindre samiske.", rett: "Da er det en utenforstående som bestemmer hva som er ekte. Kristendommen har vært en del av samisk liv i flere hundre år, både som tvang og som egen tro. En religion kan komme utenfra og likevel bli ens egen. Det gjelder for nordmenn også: Den kom med båt, og noen av dem som tok den imot, gjorde det med øks mot halsen." },
    { f: K.utkast([{ l: "Geir", m: 2, d: 6, navn: "Samenes nasjonaldag", t: ["Samene feirer med joik og reinkjøtt."], ut: true }, { l: "Ragnhild", m: 2, d: 6, navn: "Samenes nasjonaldag", t: ["Vi feirer samene våre."], ut: true }, { l: "Vedtatt 22. september", m: 2, d: 6, navn: "Samenes nasjonaldag", t: ["Samer feirer at de er ett folk i fire land.", "Vuorbbe biejvijn!"], ok: true }]), t: "Lisa skrev den siste. «Vuorbbe biejvijn» er lulesamisk og betyr «gratulerer med dagen»." },
    `«Hva er galt med ‘våre’?» spør Ragnhild. Så hører hun det selv.

    Dagen er valgt fordi samer fra Norge og Sverige møttes til landsmøte i Trondheim 6. februar 1917. Elsa Laula Renberg var en av dem som hadde kalt inn. Hun hadde fartet rundt og snakket for saken i årevis, på språket hun var vokst opp med.

    «Mormor ville ha byttet tema,» sier Lisa. «Men hun ville ha beholdt kalenderen.»`
  ], oppg: [
    { grad: 2, sp: "Hva er forskjellen? a) førkristen samisk religion og kristendom i Sápmi b) misjonen på 1700-tallet og læstadianismen c) lån og restitusjon", svar: "a) Den første er religionen før misjonen, den andre er kristent liv blant samer, også i dag. b) Misjonen kom utenfra og brukte tvang. Læstadianismen vokste fram i Sápmi, på folks egne språk, og folk sluttet seg til selv. c) Ved lån eier museet fortsatt gjenstanden. Restitusjon betyr at eiendomsretten går tilbake." },
    { grad: 3, sp: "Les notatet kritisk: «Lapperne ofrer endnu til en sten ved fiordens munding, skjøndt jeg har formanet dem haardeligen.» (Laget for boka, i stilen til en misjonær.) a) Hva vil skriveren fortelle? b) Hva får vi vite mot skriverens vilje?", svar: "a) At skikken er gal, og at skriveren gjør jobben sin. b) At skikken var levende, hvor stedet omtrent lå, at folk holdt fast ved den tross press, og at misjonæren hadde begrenset makt. Ordet «lapper» viser dessuten hvem som bestemte navnet. Vi får ikke vite hva gaven betydde for dem som ga den." },
    { grad: 4, sp: "Et turistfirma vil tilby «sjamankveld i lavvo med ekte samisk ritual». Drøft hva som er problematisk, og hva som eventuelt kunne gjort tilbudet bedre.", svar: "Problematisk: «Sjaman» er lånt utenfra, «ekte» lover en uavbrutt tradisjon som ikke finnes, og en religion som folk ble straffet for, blir underholdning. Det kan være *eksotisering*. Hvem som tjener på det, er også et spørsmål. Bedre: Samer som selv leder og eier tilbudet, tydelig skille mellom historie, nåtid og nytolkning, og at noe får være i fred. Et motargument å ta på alvor: Samiske bedrifter lever av turisme, og de må selv kunne velge hva de viser fram." },
    { grad: 5, sp: "«En beklagelse er ord. Ord koster ingenting.» Drøft påstanden med Stortingets beklagelse i 2024 som eksempel. Bruk minst ett etisk begrep.", svar: "For påstanden: Ord gir ikke språket tilbake til dem som mistet det, og de som gjorde uretten, er døde. En beklagelse kan bli en billig avslutning. Mot: Å si høyt hva som ble gjort, endrer hva som regnes som sant. Den som er blitt fortalt at skammen var egen skyld, får høre at den hørte til et annet sted. Beklagelsen forplikter også: Den som ber om unnskyldning og fortsetter, mister troverdighet. Begreper: ansvar på tvers av generasjoner, oppreisning, anerkjennelse, plikt. Mulig konklusjon: Ordene er en begynnelse. Verdien avgjøres av hva som følger, for eksempel språkopplæring og rett til land." }
  ] },
  /* ---------- 4B ---------- */
  { navn: "Den eneste i Holmvær", ferd: ["re-minoritet"], km: "KM1904", antall: [1, 1, 1, 1, 0], inn: [
    `Miriam kommer klokka sju, etter at Yusuf har ringt. Hun setter seg på den sjette stolen uten å spørre hva den er til.

    «Hvordan er det å være den eneste?» sier Tharsini. Hun er den eneste tannpleieren som er spurt om hinduer får lov til å bore.

    «Det er mye informasjonsarbeid,» sier Miriam.

    ### Ikke noe nytt
    Norge blir ofte omtalt som et land som var kristent og likt, og så fikk mangfold rundt 1970. Det stemmer dårlig. Det har alltid vært noen som ikke passet inn. Det nye er at de har rettigheter.`,
    { les: "Grunnloven av 17. mai 1814, § 2", tekst: "Den evangelisk-lutterske Religion forbliver Statens offentlige Religion. De Indvaanere, der bekjende sig til den, ere forpligtede til at opdrage deres Børn i samme. Jesuitter og Munkeordener maae ikke taales. Jøder ere fremdeles udelukkede fra Adgang til Riget." },
    { f: K.tidslinje([["1845", ["Dissenterloven: Kristne utenfor statskirken", "får danne egne menigheter"], "gul"], ["1851", ["Forbudet mot jøder blir opphevet etter en", "lang kamp ledet av Henrik Wergeland"], "bla"], ["1942–43", ["773 jøder blir deportert fra Norge.", "38 overlever. Norsk politi arresterte dem"], "graa"], ["1956", "Jesuittene får adgang", "lilla"], ["1964", "Religionsfrihet kommer inn i Grunnloven", "gronn"], ["1998", ["Fem grupper får status som nasjonale", "minoriteter"], "oransje"]]), t: "Fra forbud til vern. Wergeland døde i 1845 og fikk ikke se at forbudet ble opphevet." },
    `Norge har fem **nasjonale minoriteter**, grupper med lang tilknytning til landet: jøder, kvener/norskfinner, skogfinner, rom og romanifolket/taterne. Samene hører ikke til her, for de er et urfolk og har egne rettigheter. Jøder er den eneste av de fem som også er knyttet til en religion.

    For **taterne**, romanifolket, kom overgrepene ofte i kristen innpakning. En organisasjon som het Norsk misjon blant hjemløse, fikk ansvar fra staten for å gjøre dem bofaste. Barn ble tatt fra foreldrene. På arbeidskolonien Svanviken ble 40 prosent av kvinnene sterilisert i årene 1949–1970. Et offentlig utvalg kalte i 2015 politikken for **assimilering**. Mange tatere er selv kristne og har levd med tro, sang og reising hele tiden.

    ### Tre måter å møte forskjell på`,
    { f: K.spalter([["Assimilering", [["«Bli som oss.»"], ["Minoriteten skal bort", "som gruppe"], ["Fornorskingen er", "eksemplet"]], "rod"], ["Segregering", [["«Hver for seg.»"], ["Egne skoler, egne", "bydeler"], ["Kan være tvang eller", "eget ønske"]], "graa"], ["Integrering", [["«Bli med, og ta med", "deg det du har.»"], ["Like rettigheter og", "rom for forskjell"], ["Vanskeligst å få til"]], "gronn"]]), t: "Assimilering blir ofte solgt som integrering. Spør hvem som må forandre seg." },
    `Etter 1960-årene kom flere religioner til gjennom innvandring. Et trossamfunn som lever spredt utenfor det gamle hjemlandet, kalles **diaspora**. Der forandrer religionen seg. Moskeen og tempelet blir språkskole, møteplass og rådgivningskontor. Høytider flyttes til helgen. Ungdommene stiller spørsmål på norsk som foreldrene bare kan svare på med et annet språk.

    Men den største gruppen utenfor Den norske kirke er ikke muslimer, men andre *kristne*: 391 292 i 2026 (SSB). Mange er katolikker fra Polen, Litauen og Filippinene. Dem ser man ikke så lett.

    ### Å svare for alle
    Den som hører til **majoriteten**, får være seg selv. Den som hører til minoriteten, blir ofte gjort til en prøve på hele gruppen. «Hva mener dere om …?» Miriam har fått spørsmål om Israel av folk som ikke har spurt henne om noe annet på 43 år.

    «Hva svarer du?» spør Geir.

    «At jeg har mange meninger om det, og at jeg ikke er ambassade.»

    Andre har fått livet delt i flere roller. En sikh kan være sønn i tempelet, han med turbanen på skolen og venstreback på trening. Når alt dette får være én person, snakker forskere om en **hybrid identitet**. De som har den, kaller det gjerne tirsdag.

    ### Minoriteter i minoriteten
    Inne i minoriteten finnes det også noen som er få. *Ahmadiyya*-muslimer blir ikke regnet som muslimer av mange andre muslimer og blir forfulgt i flere land. Skeive i konservative miljøer, konvertitter og folk som slutter å tro, kan få press fra egen gruppe og mistenksomhet fra samfunnet utenfor. Når press hindrer noen i å velge selv, kalles det **negativ sosial kontroll**. Det finnes i religiøse og ikke-religiøse miljøer, i storbyer og i bygder med 4812 innbyggere.

    Her blir den liberale staten satt på prøve. Støtter den gruppen, kan den svikte den enkelte. Støtter den bare den enkelte, kan gruppen forsvinne. En vanlig løsning er å gi trossamfunn frihet og støtte, og samtidig kreve at medlemmene fritt kan gå ut, og at barn blir hørt.`,
    { eks: "En videregående skole legger heldagsprøven i norsk til 11. oktober 2027. Det er yom kippur. En jødisk elev ber om en annen dag. Rektor sier: «Vi kan ikke ta hensyn til alle.» Drøft.", los: ["*Fakta:* Skoleruta følger de kristne høytidene. Ingen legger prøver til 1. juledag. Noen blir altså alt tatt hensyn til, uten at det kalles hensyn. Trossamfunnsloven § 18 gir den som hører til andre samfunn, rett til to fridager i året for høytider, men man må si fra i god tid.", "*Rektors beste argument:* Med mange livssyn blir kalenderen full. Prøver må holdes en dag, og regler bør være like for alle.", "*Elevens beste argument:* Dette er den ene dagen som ikke kan flyttes. Å få en utsatt prøve koster skolen lite og eleven mye om den blir nektet.", "*Prinsippet:* Like regler er ikke alltid lik behandling. Spørsmålet er om forskjellen har en saklig grunn, og om det finnes en løsning som ikke er urimelig dyr.", "*Konklusjon:* Utsatt prøve er en rimelig tilpasning. Rektor har rett i at alt ikke kan imøtekommes. Derfor trengs en fast måte å avgjøre det på, så eleven slipper å be om en tjeneste."] },
    { feil: "Mange tror at mangfold betyr at det finnes mange grupper ved siden av hverandre, omtrent som fargene i en paraply.", rett: "Gruppene er også uenige innad, de overlapper, og folk hører til flere samtidig. Et mangfold der hver får sin farge og ingen får blande seg, er nærmere segregering." },
    { tenk: "Miriam sa ingenting på 43 år. Er det hennes ansvar, de andres eller ingens?", svar: "Hennes: Hun kunne ha sagt det, og folk kan ikke spørre om noe de ikke aner. De andres: «God jul» er vennlig ment, men viser hva som blir tatt for gitt. Hver gang det skjer, blir det litt dyrere å rette på det. Ingens: Hun eide opplysningen og hadde ingen plikt til å dele den. Et sterkt svar ser at spørsmålet om *skyld* kanskje er feil, og at det mer nyttige er hva som gjorde at det ble lettere å tie. Historien etter 1942 hører med i det svaret." }
  ], oppg: [
    { grad: 1, sp: "Urfolk, nasjonal minoritet eller nyere minoritet? a) skogfinner b) samer c) norsk-vietnamesere d) rom e) kvener", svar: "a) Nasjonal minoritet. b) Urfolk. c) Nyere minoritet. d) Nasjonal minoritet. e) Nasjonal minoritet." },
    { grad: 3, sp: "Les § 2 fra 1814 på nytt. a) Hvilke tre grupper blir utestengt eller bundet? b) Hva sier ordet «fremdeles»? c) Grunnloven blir feiret 17. mai. Kan man feire og kritisere den samtidig?", svar: "a) Jesuitter og munkeordener tåles ikke, jøder har ikke adgang, og lutheranerne selv er forpliktet til å oppdra barna i troen. b) At forbudet ikke var nytt. Det var eldre rett som ble ført videre, selv om forsamlingen ellers var stolt av frihetsidealene. c) Ja. Man kan feire at grunnloven ga folket makt, og at den lot seg endre. Å kunne kritisere den er noe av det den etter hvert har gitt rom for. Noen vil likevel oppleve feiringen annerledes, og det er verdt å vite." },
    { grad: 4, sp: "En muslimsk forening og Human-Etisk Forbund vil leie samme kommunale lokale fredag kl. 13. Foreningen har bønn hver uke, forbundet et årlig møte. Drøft hva som er rettferdig, og bruk ordene *likebehandling* og *hensyn*.", svar: "Streng likebehandling kan være «den som spør først» eller loddtrekning. Da ser man bort fra at tidspunktet betyr noe ulikt: Fredagsbønnen er knyttet til tid, mens årsmøtet kan flyttes. Hensyn taler for å la foreningen få lokalet og finne en annen dag til møtet. Mot det kan man innvende at ukentlig bruk stenger alle andre ute, og at kommunen ikke bør vurdere hvilke behov som er mest religiøse. En god løsning kan være faste kriterier: Kan tidspunktet flyttes? Finnes det andre lokaler? Gode svar viser at rettferdighet kan bety både å behandle likt og å ta relevante forskjeller med i vurderingen." },
    { grad: 5, sp: "Drøft: Bør staten gi støtte til trossamfunn som ikke lar kvinner bli religiøse ledere? Finn det beste argumentet på begge sider før du konkluderer.", svar: "Ja: Trosfrihet betyr at samfunnene selv avgjør læren. Medlemmene har valgt det og kan gå. Støtten er lik for alle og skal ikke brukes til å styre teologi. Kravet ville også ramme Den katolske kirke, ortodokse kirker og ortodokse jøder. Nei: Offentlige penger bør ikke gå til forskjellsbehandling. Å kunne gå er ikke lett når familie og venner er i samme fellesskap, og stillhet fra staten er også et signal. Mulige mellomposisjoner: støtte så lenge ingen blir tvunget og alle kan melde seg ut, krav om barns rettigheter, eller ingen støtte til noen. Konklusjonen må svare på det sterkeste argumentet mot seg." }
  ] },
  /* ---------- 4C ---------- */
  { navn: "Ordene på veggen", ferd: ["re-fordommer"], km: "KM1911", antall: [1, 1, 1, 1, 0], inn: [
    `Ida har spart på noe. Fra det første møtet har hun skrevet opp hvert ord utvalget har brukt om ulike grupper, og hengt lappene på baksiden av tavla. Nå snur hun den.`,
    { f: K.kort([["Kristne", ["jul, tvil, kor, dugnad, kaffe,", "bestemor, skam, trøst, salmer,", "krangel om prester, håp"], "gul"], ["Muslimer", ["faste, bønn"], "gronn"], ["Jøder", ["holocaust, synagoge"], "bla"], ["Samer", ["joik, rein"], "rod"]], { n: 2 }), t: "Ordene fra tre møter. Ragnhild teller. Hun kommer til elleve i den første ruta." },
    `«Men vi *kjenner* jo flere kristne,» sier Geir.

    «Du kjenner Yusuf,» sier Ida. «Du har kjøpt brød av ham hver dag i tolv år.»

    Yusuf ser i kaffekoppen. «Jeg synger i dusjen,» sier han. «Om det hjelper.»

    ### Hjernen deler inn
    Et menneske som måtte vurdere hver ting helt på nytt, ville ikke ha kommet seg ut av senga. Vi trenger kategorier. Problemet begynner når kategorien blir viktigere enn mennesket.

    - En **stereotypi** er et forenklet og fastlåst bilde av en gruppe. Den kan være vennlig: «Buddhister er så rolige.»
    - En **fordom** er en vurdering vi har på forhånd, uten godt grunnlag.
    - **Diskriminering** er en handling: Noen blir behandlet dårligere.

    Man kan ha en stereotypi uten å mislike noen, og man kan diskriminere uten å mene det. Derfor hjelper det lite å spørre om folk er snille.

    ### Vi er ulike, de er like
    Ordene på veggen viser det forskere kaller **inngruppeeffekten**. Vi ser variasjon i vår egen gruppe, **inngruppen**, og likhet i de andres. Det skal svært lite til. I 1970 delte psykologen Henri Tajfel skolegutter i to grupper etter noe så likegyldig som hvor mange prikker de trodde det var på en skjerm. Guttene kjente ikke hverandre og fikk ikke vite hvem som var i hvilken gruppe. Likevel ga de mer penger til dem som var i samme gruppe som dem selv.

    Når gruppen først er der, sørger **bekreftelsesfellen** for resten. Vi legger merke til det som passer med bildet, og glemmer unntakene. Går noe galt, kan en gruppe bli gjort til **syndebukk**. Ordet kommer fra 3. Mosebok, der en bukk ble sendt ut i ørkenen med folkets synder på seg. I de nyere utgavene er det alltid noen som ikke har fått være med i møtet.`,
    { f: F.flyt(["Vi deler i «oss» og «dem»", "Vi ser det som passer med bildet", "Unntakene blir glemt", "Bildet blir kunnskap", "Folk blir behandlet etter bildet"], { farger: ["bla", "oransje", "gul", "rod", "lilla"] }), t: "Kjeden kan brytes på hvert ledd. Det er lettest tidlig." },
    `### Bilder med makt
    Litteraturviteren Edward Said beskrev i boka *Orientalism* (1978) hvordan Europa skapte et bilde av «Østen» som mystisk, sanselig og tilbakeliggende. Bildet fortalte mest om dem som laget det. Det gjorde det lettere å mene at Østen måtte styres. **Orientalisme** kan også være beundrende. Å si at asiater har «en egen visdom» plasserer dem trygt utenfor hverdagen. Det kalles **eksotisering**.

    Sosiologen Erving Goffman brukte ordet **stigma** om et kjennetegn som gjør at en person blir sett ned på. En sykdom, et smykke eller et navn kan være nok. Den som bærer det, må hele tiden velge: vise det, skjule det eller spøke med det først.

    Fordommer går ikke bare fra flertallet til mindretallet. Det finnes fordommer mot ateister i religiøse miljøer og mot konservative kristne i liberale. Den som selv blir utsatt, kan ha sine egne. Men makten er ikke likt fordelt. Et flertall med fordommer kan gjøre dem til regler.`,
    { visste: "Statistikk kan også lyve om grupper uten at noe tall er galt. En avis som bare skriver navn og religion når gjerningspersonen er fra en minoritet, kan ha hver eneste sak riktig og likevel gi et usant bilde. Spør om utvalget, ikke bare om saken." },
    `### Hva hjelper?
    Psykologen Gordon Allport kom i 1954 med **kontakthypotesen**: Kontakt demper fordommer når partene er *likestilte*, har *felles mål*, må *samarbeide* og får *støtte* fra dem som bestemmer. Senere forskning har i hovedsak støttet ham. Kontakt uten vilkårene kan virke motsatt. En mangfoldsdag der noen lager mat og andre smaker, oppfyller ingen av dem.

    Et utvalg som må bli enige om tolv linjer før en frist, oppfyller faktisk alle fire. Ida har ikke sagt det høyt. Hun har skrevet det i referatet.`,
    { eks: "En elev sier: «Det er ingen fordom, det er statistikk.» Hvordan skiller du en faglig generalisering fra en stereotypi?", los: ["*Se på formen:* «41 prosent i undersøkelsen svarte …» sier hvor mange, hvem og når. «De er sånn» sier ingenting om noen av delene.", "*Se på variasjonen:* En faglig generalisering nevner spredning og unntak. En stereotypi behandler unntak som juks.", "*Se på bruken:* Et gjennomsnitt kan ikke brukes på én person. At mange på Vestlandet er medlem i kirken, sier ikke om *du* er det.", "*Se på årsaken:* Statistikken viser et mønster, ikke en egenskap. Forskjeller kan skyldes alder, utdanning, fattigdom eller hvordan det er spurt.", "*Svar til eleven:* «Tallet kan være riktig. Fordommen er det du gjør med det etterpå.»"] },
    { feil: "Mange tror at man blir kvitt fordommer ved å få nok fakta om en gruppe.", rett: "Fakta hjelper litt. Men fordommer handler også om følelser, vaner og hvem man vil høre sammen med. Kunnskap om høytider kan til og med gjøre folk mer til «de som gjør slik». Kunnskap som viser *uenighet* innenfor gruppen, virker bedre. Rutiner virker også: å skjule navn på søknader, å la flere vurdere, å spørre hvem som mangler." }
  ], oppg: [
    { grad: 1, sp: "Stereotypi, fordom eller diskriminering? a) «Alle humanister er skeptiske og triste.» b) En utleier svarer ikke når navnet er utenlandsk. c) «Jeg kommer ikke til å like henne. Hun er jo prest.»", svar: "a) Stereotypi. b) Diskriminering. c) Fordom." },
    { grad: 2, sp: "Gå til veggen: Skriv ned de fem første ordene du kommer på når du hører *munk*, *imam* og *humanist*. Hvor har du ordene fra?", svar: "Svarene er dine. Se etter tre ting: Er noen av ordene fra film eller nyheter og ikke fra noen du kjenner? Er det bare utseende? Har du flest ord for den gruppen du kjenner best? Det viktige er å oppdage kilden, ikke å ha fine ord." },
    { grad: 3, sp: "Tajfels skolegutter hadde ingen grunn til å mislike hverandre. Hva viser forsøket, og hva viser det *ikke*?", svar: "Det viser at det å bli delt i grupper kan være nok til at vi favoriserer våre egne, uten konflikt og uten historie. Det viser ikke at hat er naturlig eller uunngåelig: Guttene ga mer til sine egne, men de angrep ikke de andre. Det sier heller ikke noe om hvorfor bestemte grupper blir valgt som syndebukker. For å forklare det må vi se på historie og makt." },
    { grad: 4, sp: "En film har en vis, gammel buddhistmunk som sier tre setninger og gir den vestlige helten indre ro. Analyser figuren med ordene *eksotisering*, *orientalisme* og *stereotypi*. Er det noe galt i det, når figuren er så snill?", svar: "Munken er en stereotypi: rolig, vis, uten navn, familie eller problemer. Han er eksotisert fordi fremmedheten er hele poenget. Orientalismen ligger i rollefordelingen: Østen finnes for å gi Vesten noe. Det gale er ikke at han er snill, men at han ikke er et menneske. Vennlige bilder gjør det også vanskeligere for virkelige buddhister å være sinte, morsomme eller uenige uten å bli «feil». Et motargument: Filmen er en fortelling med mange typer, og også helten er en. Da kan man spørre hvem som får være hovedperson." },
    { grad: 5, sp: "Kontakthypotesen har fire vilkår. Lag et opplegg for to klasser fra ulike skoler som fyller alle fire, og forklar så hva som kan gå galt likevel.", svar: "Eksempel: Elevene lager i blandede grupper en guide til trygg kollektivtrafikk som kommunen har lovet å trykke. Likestilling: like roller og ingen vertsskole. Felles mål: guiden. Samarbeid: hver har en del de andre trenger. Støtte: rektorene og kommunen. Det kan likevel gå galt: Språk kan gi noen mer makt, én dårlig opplevelse kan bli bekreftelse, elevene kan se de andre som unntak («du er ikke som de andre»), og virkningen kan forsvinne når prosjektet er over. Gode svar foreslår tiltak, for eksempel flere møter og at uenighet er lov." }
  ] },
  /* ---------- 4D ---------- */
  { navn: "En regel som er lik for alle", ferd: ["re-rasisme"], km: "KM1911", antall: [1, 1, 1, 1, 0], inn: [
    `Yusuf har ventet i to uker. Nå legger han to kort foran Ragnhild. 9. mars og 28. mars.

    «Regelen sier én linje for hver måned,» sier han. «Mars er tatt.»

    «Regelen er lik for alle,» sier Ragnhild. Hun sier det ikke strengt. Hun sier det som en som har skrevet havnereglement.

    Ida har tegnet hva som skjer.`,
    { f: plasser(), t: "Med én plass i hver måned i 2027. Grønt fikk plass, rødt falt utenfor. Se hvem de røde tilhører." },
    `Ingen har ønsket det. Ingen har sagt noe stygt. Likevel er det muslimer, jøder og buddhister som havner utenfor, hver gang. Fagordet er **indirekte diskriminering**: En regel som er lik for alle, rammer noen hardere uten god nok grunn. Hadde Ragnhild sagt «ingen muslimske dager», ville det ha vært **direkte**.

    ### Ordene i rekkefølge
    Mennesker lar seg ikke dele inn i raser biologisk. Forskjellene i gener er størst *innenfor* det folk har kalt raser. Likevel har ideen formet lover, skolebøker og folkemord. **Rasisme** er å gi mennesker mindre verdi eller faste egenskaper på grunn av hudfarge, opprinnelse, kultur eller religion, og å behandle dem deretter.

    Rasismen kan være *individuell*, som et skjellsord på bussen. Den kan være **strukturell**: Vaner og systemer gir noen dårligere muligheter selv om ingen vil det. Forskere sendte i en undersøkelse fra 2012 ut rundt 1800 jobbsøknader der bare navnet var forskjellig. Et utenlandsk navn ga omtrent 25 prosent mindre sjanse for å bli kalt inn. **Hverdagsrasisme** er de små stikkene: «Du snakker jammen godt norsk.» «Takk. Du også.»

    ### Det eldste hatet
    **Antisemittisme** er hat mot og fordommer mot jøder. I middelalderens Europa fikk jøder skylden for pest og for Jesu død. De ble holdt utenfor mange yrker, og siden hatet for de yrkene de fikk ha. På 1800-tallet ble hatet kledd i vitenskapelige ord om rase.

    I 1903 ble et skrift utgitt i Russland som påsto å være referatet fra et hemmelig møte der jøder planla å styre verden. I 1921 ble det bevist at teksten var en forfalskning, og at store deler var skrevet av fra en gammel bok som ikke handlet om jøder. Den ble trykt videre likevel. Hitler brukte den. Den ligger på nettet i dag. Slik virker en **konspirasjonsteori**: Beviset mot den blir nytt bevis for hvor lurt alt er skjult.

    Nazistene drev **avhumanisering**. De omtalte jøder som skadedyr, og det gjorde drap til renhold. Når noen kaller mennesker for dyr, sykdom eller søppel, er det derfor en grunn til å våkne.`,
    { f: K.liggende([["Mot muslimer, 2017", 34.1, FA.lilla], ["2022", 30.7, FA.lilla], ["2024", 31.3, FA.lilla], ["Mot jøder, 2017", 8.3, FA.bla], ["2022", 9.3, FA.bla], ["2024", 11.5, FA.bla]], { enhet: " %", tittel: "Andel med utpregede fordommer" }), t: "Undersøkelser fra HL-senteret. Bak «utpregede fordommer» ligger svar på flere påstander." },
    `I 2024 svarte 30 prosent at Israels krigføring i Gaza hadde gjort dem mer negative til jøder generelt. Litt over en tredel sa at Hamas' terrorangrep 7. oktober 2023 hadde gjort dem mer negative til muslimer generelt. Dette er syndebukken igjen, med to hoder. En lærer i Holmvær og en baker i Holmvær får skylden for noe andre har gjort svært langt borte.

    **Muslimfiendtlighet** er fordommer mot, frykt for eller hets av muslimer *fordi* de er muslimer. I rapporten fra 2022 sa en tredel av muslimene som ble spurt, at de noen ganger unngår å vise hvilken religion de har. I august 2019 skjøt en mann seg inn i en moské i Bærum. Han hadde drept stesøsteren sin samme dag. Motivet var rasisme.

    **Samehets** er også dokumentert. I en undersøkelse fra 2022 hadde bare 3 prosent et negativt inntrykk av samer, men 30 prosent sa at de visste lite eller ingenting. I en undersøkelse blant unge samer hadde en fjerdedel opplevd diskriminering én gang, og 41 prosent opplevde det noen ganger i året.`,
    { regel: "**Kritikk av ideer:** «Jeg er uenig i det Koranen sier om arv.» «Paven tar feil om prevensjon.» Det er lov, og det er viktig.\n\n**Hets mot mennesker:** «Slike som dem kan ikke oppføre seg.» Her er det folk som blir angrepet, for hvem de er.\n\n**Prøven:** Bytt ut gruppen med en du selv hører til. Er setningen fortsatt et argument, eller er den blitt en fornærmelse?", navn: "Religionskritikk eller hets?" },
    `### Vernet og grensene
    Likestillings- og diskrimineringsloven forbyr diskriminering på grunn av blant annet etnisitet, religion og livssyn. Straffeloven § 185 rammer hatefulle ytringer, men terskelen er høy. Det skal den være, mener mange, for ytringsfriheten verner også minoriteter som sier noe flertallet ikke liker. Andre mener at terskelen er så høy at de som blir hetset, slutter å ytre seg. Da er det *deres* ytringsfrihet som forsvinner.`,
    { gjor: `**Den som blir utsatt,** har ikke skylden og trenger ikke finne på et godt svar. Skriv ned hva som skjedde, eller ta skjermbilde. Snakk med noen du stoler på.

**Den som ser det,** trenger ikke ta en duell. Still deg ved siden av den det gjelder, snakk til den personen og ikke til den som hetser, og spør etterpå: Går det bra?

**Skolen** har plikt til å gripe inn når du ikke har det trygt og godt. Si fra til en lærer, rådgiver eller helsesykepleier.

**Likestillings- og diskrimineringsombudet** gir gratis råd. Trusler og hatefulle ytringer kan anmeldes til politiet.

**Alarmtelefonen 116 111** er for barn og unge, hele døgnet. **Mental Helse 116 123** er for alle.`, navn: "Når det skjer" },
    `### Regelen blir endret
    «Jeg var havnesjef i 31 år,» sier Ragnhild. Hun ser på tegningen til Ida. «En kai som bare passer til én sort båt, er ikke en kai. Det er brygga til noen.»

    Hun foreslår det selv: fortsatt tolv linjer, men de kan stå hvor som helst i året. To i mars. To i oktober. April kan være tom. Forslaget blir vedtatt med fem stemmer. Ida skriver i referatet at mandatet er endret, og hvorfor. Hun setter to streker under *hvorfor*.`,
    { f: K.utkast([{ l: "Miriam og Ragnhild", m: 1, d: 27, navn: "Holocaustdagen", t: ["773 jøder ble sendt fra Norge til leirene.", "38 av dem overlevde."], ok: true }, { l: "Yusuf", m: 3, d: 9, navn: "Id al-fitr", t: ["Muslimer feirer at fastemåneden er over.", "Noen feirer dagen etter, for månen avgjør."], ok: true }, { l: "Miriam", m: 10, d: 2, navn: "Rosh hashana", t: ["Jøder dypper epler i honning og ønsker", "hverandre et godt og søtt nytt år."], ok: true }]), t: "Ragnhilds første utkast til 27. januar var «Vi skal aldri glemme». Miriam strøk det. «Dere har glemt det før,» sa hun. «Skriv tallene.»" },
    `Sju linjer er ferdige. Miriam tar på seg kåpen. I døra snur hun seg.

    «Matteprøvene,» sier hun til Lisa. «Dem lagde jeg fordi dere var flinke.»`
  ], oppg: [
    { grad: 2, sp: "**Test deg selv.** Direkte eller indirekte diskriminering, eller ingen av delene? a) «Vi leier ikke ut til folk av din tro.» b) Alle ansatte må jobbe hver lørdag, uten unntak. c) En menighet lar bare medlemmer stemme på årsmøtet.", svar: "a) Direkte. b) Kan være indirekte, siden regelen rammer for eksempel jøder og adventister hardere. Det avgjørende er om arbeidsgiveren har en saklig grunn og har vurdert andre løsninger. c) Ingen av delene. Det er saklig at medlemmene styrer foreningen." },
    { grad: 3, sp: "**Test deg selv.** Forklar hvordan forfalskningen fra 1903 kunne leve videre etter at den var avslørt i 1921. Bruk ordene *konspirasjonsteori* og *bekreftelsesfelle*.", svar: "En konspirasjonsteori er bygd slik at motbevis kan tolkes som en del av skjulingen: «Selvsagt sier de at den er falsk.» Den som allerede hadde fordommer, la merke til det som passet, og så bort fra avsløringen. Teksten ga dessuten en enkel forklaring på vanskelige tider og en syndebukk. Avsløringen nådde heller ikke alle som hadde lest teksten." },
    { grad: 3, sp: "**Test deg selv.** Assimilering, segregering eller integrering? Begrunn. a) En skole får beholde morsmålslæreren og ansetter en til. b) En kommune forbyr andre språk enn norsk i barnehagen. c) To menigheter bygger hver sin fotballbane og spiller aldri mot hverandre.", svar: "a) Integrering: Språket får plass i fellesskapet. b) Assimilering: Forskjellen skal bort. c) Segregering, her selvvalgt. Begrunnelsen er viktigere enn ordet, for eksemplene kan ha flere sider." },
    { grad: 4, sp: "**Test deg selv.** Se på grafen fra HL-senteret. a) Hva sier den, og hva sier den ikke? b) Noen mener at ytringer mot Israel er antisemittisme. Andre mener at beskyldninger om antisemittisme brukes for å stanse kritikk. Hvor går grensen, etter ditt syn?", svar: "a) Den viser andelen med utpregede fordommer etter senterets mål i tre år. Den viser ikke hvor sterke fordommene er, hva folk gjør, hvordan det er for dem som blir utsatt, eller hvorfor tallet endrer seg. b) En stat kan kritiseres som andre stater, og mange jøder gjør det selv. Det blir antisemittisk når jøder som gruppe får ansvaret, når gamle motiver om hemmelig makt eller blod blir brukt, eller når jøder må ta avstand før de får være med. Beskyldningen kan også misbrukes, og derfor må hver ytring vurderes for seg. Gode svar gir konkrete eksempler på begge sider av grensen." },
    { grad: 5, sp: "**Test deg selv.** Ragnhild ønsket ingen noe vondt. Var hun likevel ansvarlig for at regelen diskriminerte? Drøft forskjellen på *skyld* og *ansvar*.", svar: "Skyld handler gjerne om å ha gjort noe galt med vilje eller av uaktsomhet. Ragnhild visste ikke, og regelen var dessuten kommunens. Ansvar kan også være å svare på noe når man får vite det. Etter at Yusuf har vist hva som skjer, er det ikke uskyldig å la regelen stå. Man kan også mene at den som sitter med makt, har plikt til å undersøke virkningene *før* noen klager. Slik blir det ikke alltid minoritetens jobb å si fra. En innvending er at ingen kan forutse alt. Da blir kravet å ha en måte å oppdage det på. Kapittel 9 gir deg teorier du kan bruke: En konsekvensetiker ser på virkningen, en pliktetiker på hva hun visste og ville." }
  ] }
  ],
  sam: ["Førkristen samisk religion, kristendom i Sápmi og nyere revitalisering er tre ulike ting. Kildene til den første er ofte skrevet av motstanderne.", "Fornorskingen var assimilering. Stortinget uttrykte sin beklagelse 12. november 2024.", "Jøder, kvener/norskfinner, skogfinner, rom og romanifolket/taterne er nasjonale minoriteter. Samene er et urfolk.", "Den som hører til en minoritet, blir ofte bedt om å svare for alle. Også innenfor minoriteten finnes det noen som er få.", "Stereotypi, fordom og diskriminering er bilde, vurdering og handling. Kontakt hjelper når partene er likestilte, har felles mål, samarbeider og får støtte.", "En regel som er lik for alle, kan være indirekte diskriminering. Kritikk av ideer er noe annet enn hets mot mennesker."],
  samf: K.kort([["Hvem?", ["Urfolk: samer", "Fem nasjonale minoriteter", "Nyere minoriteter"], "bla"], ["Hvordan møtes de?", ["Assimilering: «Bli som oss.»", "Segregering: «Hver for seg.»", "Integrering: «Bli med.»"], "gul"], ["Hva skjer i hodet?", ["Inngruppe, bekreftelse,", "syndebukk"], "oransje"], ["Hva skjer med folk?", ["Hets, avhumanisering,", "direkte og indirekte", "diskriminering"], "rod"], ["Hva hjelper?", ["Kontakt på like fot,", "regler, vitner som sier fra"], "gronn"], ["Prøven", ["Angriper setningen en idé", "eller et menneske?"], "lilla"]], { n: 2 })
}
]];
}
