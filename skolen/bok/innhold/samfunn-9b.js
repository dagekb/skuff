/* Samfunnsfag 9, kapittel 2: Fra krise til verdenskrig. Tråden og reglene for hva som er funnet på, står i toppen av samfunn-9.js.
   Datoer: Hitler rikskansler 30.1.1933 · fullmaktsloven 23.3.1933 (444 mot 94) · München 30.9.1938 · Polen 1.9.1939 · Norge tirsdag 9.4.1940 · statsråd på Trysil 10.4. ·
   Kirkenes 25.10.1944 · fred i Norge tirsdag 8.5.1945 · Hiroshima 6.8., Nagasaki 9.8.1945. */
{
const H = BOKER["samfunn-9"].h, { LYS, tl, kasse: K, pil: P } = H;
// Fire lover og vedtak: vinduer som lukkes etter hverandre
const nedtelling = () => { const L = [["30. januar 1933", "Hitler blir rikskansler", "Presidenten utnevner ham etter reglene"], ["28. februar", "Ytringsfriheten oppheves", "Riksdagen har brent natten før"], ["23. mars", "Fullmaktsloven", "Regjeringen får lage lover alene"], ["14. juli", "Bare ett parti er lov", "Resten er forbudt eller oppløst"], ["2. august 1934", "Presidenten dør", "Hitler tar over embetet også"]]; return F.svg(640, L.length * 66 + 4, L.map(([d, t, u], i) => `<rect x="6" y="${4 + i * 66}" width="628" height="58" rx="8" fill="${[LYS.gul, LYS.oransje, LYS.oransje, LYS.rod, LYS.graa][i]}" stroke="var(--ink)" stroke-width="2"/>` + F.tx(20, 39 + i * 66, d, { s: 18, a: "start", v: 800 }) + F.tx(196, 28 + i * 66, t, { s: 19, a: "start", v: 700 }) + F.tx(196, 51 + i * 66, u, { s: 17, a: "start", v: 500 })).join(""), { alt: L.map(x => x.join(": ")).join(". ") + ".", maks: 600 }); };
// Tre land, samme krise
const plakat = () => F.svg(420, 470, `<rect x="4" y="4" width="412" height="462" fill="#f2e6c8" stroke="#2b2a33" stroke-width="3"/><path d="M4 330L416 250V466H4Z" fill="#a9432f"/><circle cx="318" cy="112" r="62" fill="#e2a33b"/>${[60, 104, 148].map((x, i) => `<path d="M${x} 330V${252 - i * 14}q0 -26 20 -26t20 26V322Z" fill="#6f6a62"/><circle cx="${x + 20}" cy="${212 - i * 14}" r="13" fill="#6f6a62"/>`).join("")}<path d="M214 306V150q0 -44 42 -44t42 44V290Z" fill="#2b2a33"/><circle cx="256" cy="78" r="26" fill="#2b2a33"/><path d="M290 150L372 96" stroke="#2b2a33" stroke-width="22" stroke-linecap="round"/><text x="210" y="392" font-size="40" font-weight="900" text-anchor="middle" fill="#fff8e6">HAN VET VEIEN</text><text x="210" y="434" font-size="21" font-weight="700" text-anchor="middle" fill="#fff8e6">De andre bare snakker</text>`, { alt: "En plakat i rødt, gult og svart. En stor, mørk mannsskikkelse peker mot en gul sol. Bak ham står tre små, grå skikkelser helt like hverandre. Teksten er: Han vet veien. De andre bare snakker.", maks: 330 });

BOKER["samfunn-9"].mer = [...(BOKER["samfunn-9"].mer || []), () => [
/* ==================== 2 FRA KRISE TIL VERDENSKRIG ==================== */
{
  navn: "Fra krise til verdenskrig",
  f: H.gate(1936),
  laer: ["Forklare hvordan et demokrati kan bli til et diktatur uten at noen storme parlamentet", "Kjenne igjen grepene i propaganda", "Gjøre rede for årsakene til andre verdenskrig og drøfte om den kunne ha vært hindret", "Beskrive hvordan folk i Norge gjorde motstand, tilpasset seg og samarbeidet under okkupasjonen", "Vurdere hvem som ble glemt da freden kom"],
  inn: [
    `I 1936 har Strandgata fått strøm, en lastebil og to butikkvinduer med lys i. Telegrafen er der fortsatt. Arbeiderforeningen har bygd på en etasje og kaller seg Folkets Hus, og på veggen inne henger det bilder av menn med bart.

    I nummer 9 er det gamle pakhuset blitt klesbutikk. Herman Lubin kom til Norge fra Litauen i 1908, da landet var en del av det russiske riket og jøder ble forfulgt der. De første årene gikk han fra gård til gård med en ryggsekk full av knapper, tråd og kjoletøy. I 1921 kunne han og Rosa åpne egen forretning. De har to barn: David, som er 13 og spiller venstre ving på guttelaget, og Ester på 7, som er innom bakeriet hver dag etter skolen og aldri har med penger.

    De er den eneste jødiske familien i byen. Det er det ikke mange som snakker om. Det er mer snakk om at Lubin gir kreditt.`,
    { f: H.adresse("1936", [["1", "Dampskipsekspedisjonen. Telegrafen"], ["3", "Lorentzen, E. og A., bakere"], ["5", "Nyborg, P., los"], ["7", "Folkets Hus"], ["9", "Lubin, H., manufaktur"], ["11", "Heggelund, J., smed. Heggelund, E., mekaniker"], ["13", "Moe, B., enke, pensjonat"]]), t: "Fra adresseboka for Ternvik i 1936 (laget for øving). *Manufaktur* betyr klær og stoffer." },
    { gjor: "Legg adressebøkene fra 1906 og 1936 ved siden av hverandre. Hvem bor på samme sted? Hvem er nye? Én av familiene har bodd der hele tiden, men ser ut til å være byttet ut. Finn den, og skriv ned en hypotese om hva som kan ha skjedd. Den kommer du til å få bruk for i kapittel 3.", navn: "Les som en historiker" }
  ],
  del: [
  /* ---------- 2A ---------- */
  { navn: "Når et demokrati gir seg", ferd: ["sf9-mellomkrig"], km: "KM14699 KM14700", antall: [1, 1, 1, 1, 1], inn: [
    `23. mars 1933 holdt Otto Wels den siste frie talen i den tyske riksdagen. Utenfor sto det menn i uniform og ropte. Noen av vennene hans var alt arrestert. Forslaget de skulle stemme over, ga Hitlers regjering rett til å lage lover uten riksdagen.

    «Freiheit und Leben kann man uns nehmen, die Ehre nicht», sa Wels. Friheten og livet kan de ta fra oss, men ikke æren.

    Så stemte de. 94 sosialdemokrater sa nei. 444 sa ja. En folkevalgt forsamling hadde stemt bort folkestyret, og alt hadde gått riktig for seg etter møtereglene.`,
    `### Fra håp til hat
    Fjorten år tidligere var Tyskland et av verdens mest moderne demokratier. **Weimarrepublikken** hadde frie valg, og både kvinner og menn kunne stemme. Hvorfor falt den?

    Den hadde dårlige odds fra starten. Mange forbandt demokratiet med tapet i krigen og med den harde freden i Versailles. En løgn gikk landet rundt: at hæren aldri var slått, men ble sviktet av politikere, sosialister og jøder hjemme. Den kalles **dolkestøtlegenden**, fordi hæren angivelig ble stukket i ryggen.

    I 1923 mistet pengene all verdi. Da staten trykte stadig flere sedler, steg prisene fra time til time, og folk som hadde spart et helt liv, satt igjen med papir. Så fulgte noen gode år. I oktober 1929 raste aksjekursene i New York. Amerikanske banker krevde tilbake pengene de hadde lånt ut til Tyskland, fabrikker stengte, og arbeidsledigheten eksploderte.`,
    { tab: [["Riksdagsvalg", "Arbeidsledige", "Stemmer til nazistene"], ["1928", "1,5 millioner", "3 %"], ["1930", "3 millioner", "18 %"], ["sommeren 1932", "5,5 millioner", "37 %"]], t: "Avrundede tall. To ting som skjer samtidig, trenger ikke å henge sammen. Her er det gode grunner til å tro at de gjør det." },
    `### Hva sto nazistene for?
    **Nazismen** bygde på tanken om at mennesker er delt i raser, at noen er mer verdt enn andre, og at tyskerne måtte vernes mot dem de kalte fiender. Den største fienden var ifølge dem jødene. Hat mot jøder kalles **antisemittisme** og var mye eldre enn nazismen. Det nye var at en stat gjorde det til sitt program.

    De ville også ha én **fører** i stedet for et storting, og de ville ha mer land østover. I Italia hadde Benito Mussolinis **fascister** styrt siden 1922. Fascismen satte også staten og lederen over den enkelte, men rasehatet sto ikke like sentralt fra starten av.

    Jødene var under én prosent av befolkningen i Tyskland. De kunne ikke ha skylden for verken krigen, inflasjonen eller børskrakket. Men en **syndebukk** trenger ikke å være skyldig. Han trenger bare å være få, kjent og uten makt til å svare.`,
    `### Atten måneder
    Nazistene fikk aldri flertall i et fritt valg. I januar 1933 ble Hitler likevel utnevnt til **rikskansler**, altså statsminister, av presidenten. Noen konservative politikere mente at de kunne bruke ham og styre ham.`,
    { f: nedtelling(), t: "Slik ble Tyskland et diktatur. Se på venstre side: Det tok halvannet år." },
    { eks: "«Hitler kom til makten fordi Tyskland var i krise.» Holder forklaringen?", los: ["*Det som taler for:* Stemmetallene stiger sammen med ledigheten. Før krisen fikk partiet 3 prosent.", "*Sammenlign:* USA og Norge ble også hardt rammet. Der valgte folk regjeringer som satte i gang arbeid og beholdt demokratiet. Krisen kan altså ikke være hele forklaringen.", "*Det som var annerledes i Tyskland:* et ungt demokrati mange aldri hadde likt, en tapt krig, væpnede partigrupper i gatene, og motstandere som hatet hverandre mer enn de fryktet Hitler.", "*Og valgene:* Presidenten måtte ikke utnevne ham. Partiene som stemte ja 23. mars, kunne ha stemt nei.", "*Bedre setning:* Krisen gjorde nazistene store. Men de fikk makten fordi mektige menn ga dem den, og beholdt den fordi for få sa nei i tide."] },
    `### Steg for steg
    I 1935 kom **Nürnberglovene**, som tok statsborgerskapet fra jødene og forbød dem å gifte seg med andre tyskere. I november 1938 ble synagoger brent og butikker knust over hele landet. Den natten kalles **novemberpogromen**. En *pogrom* er et voldelig angrep på en minoritet, ofte med myndighetene i ryggen.

    For hvert steg var det noen som tenkte at nå måtte det være nok. Mange fant seg i det første fordi det var lite, og i det neste fordi de alt hadde funnet seg i det første.`,
    { snakk: "Lag en liste over fem ting som må være på plass for at et land skal være et demokrati. Hvilken av dem ble fjernet først i 1933? Hvorfor tror du de begynte der?" }
  ], oppg: [
    { grad: 1, sp: "Forklar ordene med én setning hver: a) syndebukk b) antisemittisme c) fører d) rikskansler", svar: "a) En som får skylden for noe den ikke har skyld i. b) Hat mot jøder. c) En leder som ingen kan velge bort eller si imot. d) Lederen for den tyske regjeringen." },
    { grad: 2, sp: "Hvorfor var fullmaktsloven så viktig for Hitler? Bruk ordet *maktfordeling*.", svar: "I et land med maktfordeling lager nasjonalforsamlingen lovene, mens regjeringen styrer etter dem. Med fullmaktsloven kunne regjeringen gjøre begge deler. Da var det ingen igjen som kunne stanse den på lovlig vis." },
    { grad: 3, sp: "Tegn en årsakskjede fra børskrakket i New York i oktober 1929 til valget i Tyskland sommeren 1932. Ha med minst fem ledd, og marker det leddet du tror hadde vært lettest å bryte.", svar: "For eksempel: aksjer faller → amerikanske banker vil ha lånene tilbake → tyske bedrifter mister penger → fabrikker stenger → millioner blir arbeidsledige → folk mister troen på partiene som styrer → flere stemmer på nazistene. Leddet mellom ledighet og mistillit kunne kanskje ha vært brutt med hjelp til de arbeidsledige og partier som samarbeidet." },
    { grad: 4, sp: "En klassekamerat sier: «Siden Hitler kom lovlig til makten, var det tyskerne valgte, demokratisk.» Svar med to presiseringer og ett motargument.", svar: "Presiseringer: Han ble *utnevnt*, ikke valgt, og partiet fikk aldri flertall i et fritt valg. Kommunistene var arrestert eller holdt utenfor da fullmaktsloven ble vedtatt. Motargument: Demokrati er mer enn regler for avstemning. Et flertall kan ikke stemme bort retten til å velge om igjen, for den tilhører også mindretallet og dem som skal stemme senere." },
    { grad: 5, sp: "Se på de fem stegene i figuren. Velg det steget der du mener motstand hadde hatt størst sjanse for å virke. Hvem måtte ha handlet, og hva måtte det ha kostet dem?", svar: "Et godt svar er konkret om hvem. Før 30. januar: Presidenten og de konservative kunne ha latt være å utnevne ham, og det hadde kostet dem en allianse. 28. februar: Domstoler, embetsmenn og aviser kunne ha nektet, men risikerte jobben eller fengsel. 23. mars: De andre partiene kunne ha stemt nei, men mange ble truet. Svaret bør se at det ble farligere å si nei for hvert steg." }
  ] },
  /* ---------- 2B ---------- */
  { navn: "En avtale og en plakat", km: "KM14700 KM14701 KM14716", inn: [
    `Vinteren 1933 var hver tredje fagorganiserte arbeider i Norge uten arbeid. I Ternvik lå halve fiskeflåten i ro, for fisken var knapt verdt oljen. Banken hadde stengt. Hos Lorentzen solgte de brød fra dagen før til halv pris, og på disken lå det en bok med navn på dem som skulle betale senere.`,
    { f: F.soyler([["1920", 2], ["1921", 18], ["1932", 31], ["1933", 33], ["1934", 31]], { b: 460, h: 220 }), t: "Prosent arbeidsledige blant fagorganiserte i Norge. Legg merke til hoppet i aksen: Årene 1922–1931 mangler. Tallene gjelder bare medlemmer av fagforeninger, for ingen telte alle.", side: true },
    `Dette var et land med nok sinne til å gå galt. I juni 1931 slåss streikende arbeidere og politi ved Menstad i Skien, og forsvarsministeren sendte soldater og marinefartøyer. Han het Vidkun Quisling. I 1933 stiftet han partiet **Nasjonal Samling**, etter mønster fra Italia og Tyskland.

    Ved valget samme høst fikk NS 2,2 prosent av stemmene. Tre år senere fikk det 1,8. Partiet fikk aldri en eneste plass på Stortinget.

    Hva var det nordmenn valgte i stedet?`,
    `### Kriseforliket
    I mars 1935 ble to partier som ikke tålte hverandre, enige. Arbeiderpartiet hadde nettopp sluttet å snakke om revolusjon. Bondepartiet hadde hatt Quisling som minister. Men arbeiderne trengte lønn for å kjøpe mat, og bøndene trengte folk som hadde råd til å kjøpe den.

    **Kriseforliket** gikk ut på at staten skulle bruke mer penger, både på arbeid til ledige og på støtte til jordbruk og fiske. Johan Nygaardsvold ble statsminister. Samme år ble arbeidsgiverne og LO enige om **Hovedavtalen**, med regler for hvordan man forhandler og streiker. Året etter kom alderstrygden.

    Ledigheten forsvant ikke av dette. Den var høy helt til krigen. Men folk så at det gikk an å få til noe uten å kaste folkestyret.`,
    { regel: "Et **kompromiss** er en løsning der begge parter får noe og ingen får alt. I et diktatur trengs det ikke. Derfor kan et land der politikerne stadig må gi etter for hverandre, være et friskere land enn det ser ut til.", navn: "Kompromiss" },
    `### Hvordan ser løgnen ut når den er ny?
    I Berlin hadde Joseph Goebbels fått sitt eget departement. Aviser, film, teater, skolebøker og radio skulle si det samme. Staten sørget for billige radioapparater, slik at budskapet nådde kjøkkenbordet.

    Å påvirke mange med ensidige budskap, følelser og gjentakelse kalles **propaganda**. All reklame og alle valgkamper prøver også å påvirke. Forskjellen er om den andre siden får svare.

    Se på plakaten. Den er tegnet til denne boka, men den bruker grep som ble brukt på ordentlig i mange land i mellomkrigstiden.`,
    { f: plakat(), t: "Plakat (laget for øving). Hva legger du merke til først? Det er det tegneren har bestemt." },
    { eks: "Analyser plakaten. Hvilke grep blir brukt, og hva er det plakaten ikke sier?", los: ["*Størrelse:* Lederen er fire ganger så stor som de andre. Han har form, de er grå og like.", "*Farge og lys:* Sola er dit han peker. Rødt gir fart. Ingenting av dette er et argument.", "*Ord:* «Han vet veien» sier ikke hvor den går. «De andre bare snakker» gjør debatt til noe dumt. Men å snakke sammen er det et demokrati består av.", "*Det som mangler:* Hva han vil gjøre, hva det koster, hvem som taper på det, og hvem som har laget plakaten.", "*Prøven:* Bytt ut mannen med en hvilken som helst annen. Passer teksten fortsatt, har den ikke sagt noe."] },
    `### De som advarte
    I Haugesund satt kjøpmannen Moritz Rabinowitz. Han var flyktning fra det russiske riket, jøde og eier av en stor konfeksjonsforretning. Gjennom hele 1930-tallet skrev han i avisene om hva som var i ferd med å skje i Tyskland. Noen syntes han overdrev. Tyskerne var ikke i tvil om at han var farlig: De begynte å lete etter ham kort tid etter at de kom til Norge i 1940. Han ble drept i Sachsenhausen i 1942.

    Norge var heller ikke uten **antisemittisme**. En del aviser trykte vitser og påstander om jøder. Flyktninger fra Tyskland fikk ofte nei. Den som sier at «det var sånn alle tenkte», bør få høre om Rabinowitz.`,
    { f: H.dokument([["H. LUBIN MANUFAKTUR", 34, 800], ["Strandgaten 9", 22, 600], ["-"], ["Arbeidsklær · Kåpestoffer · Konfirmasjon", 21, 500], ["Avbetaling uten rente til folk vi kjenner.", 21, 500], ["Vi kjenner de fleste.", 21, 500], ["-"], ["Åpent til kl. 7. Se efter lykten.", 21, 600]], { alt: "Avisannonse: H. Lubin Manufaktur, Strandgaten 9. Arbeidsklær, kåpestoffer, konfirmasjon. Avbetaling uten rente til folk vi kjenner. Vi kjenner de fleste. Åpent til klokka 7. Se efter lykten.", maks: 500 }), t: "Annonse i Ternvik Avis, november 1936 (laget for øving)." },
    { snakk: "Også annonsen prøver å påvirke. Hvilke grep bruker den? Hva kan den fortelle om tiden og om byen, brukt som kilde? Er den propaganda?" }
  ], oppg: [
    { grad: 1, sp: "Hva fikk hver av partene ut av kriseforliket? a) arbeiderne b) bøndene c) Arbeiderpartiet", svar: "a) Penger til arbeid for ledige. b) Støtte til jordbruket og folk som hadde råd til å kjøpe varene deres. c) Regjeringsmakten, med Nygaardsvold som statsminister." },
    { grad: 2, sp: "Bruk tallene i diagrammet. a) Når kom den første store økningen? b) Hvorfor kan ikke børskrakket ha vært årsak til den? c) Hvorfor sier tallene ikke hvor mange prosent av *alle* nordmenn som var ledige?", svar: "a) Fra 1920 til 1921, fra 2 til 18 prosent. b) Børskrakket kom i 1929, åtte år senere. c) De gjelder bare fagorganiserte. Fiskere, bønder, hushjelper og uorganiserte er ikke med." },
    { grad: 3, sp: "Lag en saklig versjon av plakaten: samme parti, samme størrelse, men med opplysninger velgeren kan bruke. Skriv teksten.", svar: "Et godt svar har konkrete opplysninger: hva partiet vil gjøre, hva det koster, hvem som står bak og hvor man kan lese mer. For eksempel: «Vi vil bruke 30 millioner kroner på veiarbeid i vinter. Det betaler vi med høyere skatt på formuer. Les programmet, og kom på møte fredag. Alle partier kan stille spørsmål.»" },
    { grad: 4, sp: "NS fikk under 30 000 stemmer i 1933, nazistene i Tyskland over 17 millioner. Kan vi slutte at nordmenn var «bedre mennesker» enn tyskere? Gi en forklaring som ikke handler om hvordan folk *er*.", svar: "Nei. Forklaringen ligger i forholdene: Norge hadde hatt folkestyre lenge og hadde ikke tapt en krig, partiene inngikk kompromiss, og få var organisert i væpnede grupper. I andre forhold kunne flere ha valgt annerledes. Dessuten meldte over 40 000 nordmenn seg inn i NS da partiet hadde makten i ryggen under krigen." },
    { grad: 5, sp: "Finn en plakat, et nettinnlegg eller en reklame fra i dag. Analyser den med de fem punktene i eksemplet. Hvor går grensen mellom ærlig påvirkning og propaganda etter din mening?", svar: "Et godt svar går gjennom blikkfang, farge og lys, ordvalg, det som mangler, og bytteprøven. Grensen kan begrunnes på flere måter: om avsenderen er tydelig, om påstandene kan sjekkes, og om den andre siden får svare. Svaret bør vurdere materialet, ikke bare si om man liker avsenderen." }
  ] },
  /* ---------- 2C ---------- */
  { navn: "Et papir i hånden", ferd: ["sf9-andre"], km: "KM14699 KM14702", antall: [1, 1, 1, 1, 1], inn: [
    `30. september 1938 gikk den britiske statsministeren Neville Chamberlain ut av et fly med et papir i hånden. Han hadde vært i München og latt Hitler få en del av Tsjekkoslovakia. Til gjengjeld skulle det være fred. Folk jublet i gatene. Under et år senere var det krig.

    Det er lett å le av Chamberlain. Da må vi først huske hva folkene i gata husket: Somme, gassen og de tomme stolene ved middagsbordet. Alt var bedre enn det en gang til.`,
    `### Årsaker, igjen
    Det vi lærte om 1914, gjelder her også. Vi leter etter langsiktige årsaker, valg og en utløsende hendelse.

    - **Versailles** hadde etterlatt et sinne nazistene kunne bruke.
    - **Den økonomiske krisen** gjorde land mer opptatt av seg selv.
    - **Ideologi:** Hitler ville ha land i øst og mente at krig var et middel som andre.
    - **Japan** ville ha råvarer og kolonier og angrep Kina for alvor i 1937.
    - **Ettergivenhet:** Hver gang Tyskland brøt en avtale og ingen gjorde noe, ble neste brudd lettere.
    - **Splittelse:** I august 1939 ble Hitler og Stalin enige om ikke å angripe hverandre. I en hemmelig del av avtalen delte de Øst-Europa mellom seg.

    1. september 1939 angrep Tyskland Polen. To dager senere var Storbritannia og Frankrike i krig med Tyskland.`,
    { eks: "Kunne andre verdenskrig ha vært hindret?", los: ["*Velg et tidspunkt.* «Hvis ting hadde vært annerledes» er for vagt. Ta 1936, da tyske soldater gikk inn i Rhinland, der de etter avtalen ikke skulle være.", "*Hva kunne ha vært gjort?* Frankrike hadde en større hær og kunne ha jaget dem ut.", "*Hvorfor ble det ikke gjort?* Franskmennene fryktet en ny storkrig, og britene mente at tyskerne bare gikk inn i sin egen bakhage.", "*Hva kunne ha hendt?* Et nederlag kunne ha svekket Hitler hjemme. Eller det kunne ha gjort ham til helt. Vi vet ikke.", "*Konklusjon med forbehold:* Det var trolig lettere å stoppe ham i 1936 enn i 1939. Men de som valgte, visste ikke hva alternativet ville koste. Vi vet det."] },
    { f: F.tidslinje([[1939, "Polen", "rod"], [1940, "Norge, Frankrike", "rod"], [1941, "Sovjet og USA", "oransje"], [1944, "Normandie", "bla"], [1945, "Fred", "gronn"]], { b: 640 }), t: "I 1941 ble den europeiske krigen til en verdenskrig: Tyskland angrep Sovjetunionen i juni, og Japan angrep USA i desember." },
    `### Vendepunktene
    De tre første årene vant Tyskland, Italia og Japan, **aksemaktene**, nesten overalt. Fra slutten av 1942 snudde det. Ved Stalingrad ble en hel tysk hær omringet og måtte gi seg i februar 1943. 6. juni 1944 gikk **de allierte** i land i Normandie i Frankrike. I april 1945 møttes sovjetiske og amerikanske soldater midt i Tyskland. Hitler tok livet sitt, og 8. mai var krigen i Europa over.

    I Asia fortsatte den. 6. august slapp et amerikansk fly én bombe over byen Hiroshima. Tre dager etter ble Nagasaki truffet. I Hiroshima døde omtrent 140 000 mennesker før året var over. Japan ga seg.`,
    { f: H.liggende([["Sovjetunionen", 27, FARGE.rod], ["Kina", 15, FARGE.oransje], ["Polen", 6, FARGE.lilla], ["Tyskland", 6, FARGE.graa], ["Storbritannia", 0.45, FARGE.bla]], { enhet: " mill.", nb: 190 }), t: "Døde i andre verdenskrig, avrunda anslag. I alt døde rundt 70 millioner. Tallene er usikre, særlig for Kina. Langt over halvparten var sivile." },
    `### Teknologi i fart
    Krigen satte fart på oppfinnelser som ellers kunne ha brukt tiår. Britene hadde bygd **radar** langs kysten og så de tyske flyene før de kom. Matematikere i Bletchley Park brukte maskiner for å knekke tyske koder, et av stegene på veien mot datamaskinen. Penicillin ble laget i store mengder fordi hæren trengte det. Etterpå reddet det barn med lungebetennelse.

    Samme krig ga verden atomvåpen. Teknologi er et svar på det noen er villig til å betale for. I krig er noen villig til å betale nesten hva som helst.

    Noe av det skjedde i Norge. På Rjukan lagde Norsk Hydro **tungtvann**, som kunne brukes i forsøk med atomkraft. Natt til 28. februar 1943 sprengte en gruppe norske soldater som var trent i Storbritannia, produksjonen uten at noen ble drept. Et år senere ble ferja med resten av tungtvannet senket på Tinnsjå. Da døde 14 nordmenn og 4 tyskere. De som la bomben, visste at sivile kom til å være om bord.`,
    { tenk: "I dag vet vi at tyskerne var langt fra å lage en atombombe. Var det riktig å senke ferja? Hva må du skille mellom når du svarer?", svar: "Mellom det sabotørene visste da, og det vi vet nå. De trodde at tungtvannet kunne gi Hitler et våpen som kunne drepe hundretusener. Med den kunnskapen er det mulig å forsvare valget. Det gjør ikke de 14 mindre døde, og det er lov å mene at de burde ha blitt advart. Et annet spørsmål er om faren kunne ha vært avverget på en annen måte." },
    `### Etterpå
    Verden hadde sett to verdenskriger på tretti år. I oktober 1945 trådte pakten for **De forente nasjoner**, FN, i kraft. Og i Nürnberg ble nazistiske ledere stilt for en domstol og anklaget for noe det først nå fantes et navn på: forbrytelser mot menneskeheten. Mer om det i kapittel 3 og 4.`
  ], oppg: [
    { grad: 1, sp: "Hvilket år? a) Tyskland angriper Polen b) Japan angriper USA c) landgangen i Normandie d) atombombene over Japan", svar: "a) 1939 b) 1941 c) 1944 d) 1945" },
    { grad: 2, sp: "Hvorfor er 1941 et bedre svar enn 1939 på spørsmålet «Når ble krigen en *verdenskrig*?» Finn også et argument for 1939.", svar: "I 1941 kom Sovjetunionen og USA med, og krigene i Europa og Asia ble knyttet sammen. For 1939 taler det at Storbritannia og Frankrike hadde kolonier og allierte i flere verdensdeler, så soldater derfra ble med fra starten." },
    { grad: 3, sp: "Regn på tapene. a) Norge hadde omtrent 3 millioner innbyggere og mistet rundt 10 000 i krigen. Hvor mange prosent er det? b) Polen hadde omtrent 35 millioner og mistet 6 millioner. Hvor mange prosent? c) Hva sier prosentene som antallet ikke sier?", svar: "a) 10 000 : 3 000 000 ≈ 0,3 prosent. b) 6 : 35 ≈ 17 prosent, omtrent hver sjette innbygger. c) De viser hvor stor del av samfunnet som ble rammet. I Polen må nesten alle ha mistet noen de kjente." },
    { grad: 4, sp: "Sammenlign juli 1914 og september 1939. Bruk ordene *allianse*, *valg* og *ansvar*. Hvilken av krigene er det lettest å si hvem som startet?", svar: "I 1914 dro allianser flere land inn, og mange valg i flere land førte til krigen, så ansvaret er delt og omstridt. I 1939 angrep Tyskland etter en plan, mens motpartene hadde prøvd å unngå krig. Ansvaret er derfor mye tydeligere, selv om Sovjetunionen var med på å dele Polen og andre kunne ha stanset Hitler tidligere." },
    { grad: 5, sp: "Var det rett å slippe atombomben over Hiroshima? Skriv to avsnitt: ett med det beste argumentet for og ett med det beste imot. Avslutt med det du ville ha trengt å vite for å bestemme deg.", svar: "For: De som bestemte, mente at en invasjon av Japan ville koste enda flere liv, også japanske, og at bomben ville gi rask fred. Mot: De fleste som døde, var sivile, og Japan var alt nær nederlag. En advarsel eller en prøve et sted uten folk kunne ha vært forsøkt. Det man kunne ha trengt å vite: hvor nær Japan var ved å gi seg, hva beslutningstakerne visste om stråling, og om de vurderte andre muligheter. Et godt svar gjør begge sidene sterke." }
  ] },
  /* ---------- 2D ---------- */
  { navn: "Fem år med blending", ferd: ["sf9-okkupasjon"], km: "KM14699", antall: [1, 1, 1, 1, 1], inn: [
    `Natt til 9. april 1940 seilte tyske krigsskip mot norske havner fra Oslo til Narvik. Skipet «Blücher» skulle ta Oslo før frokost. Oberst Birger Eriksen på Oscarsborg hadde ikke fått ordre om å skyte. Han skjøt likevel, og skipet gikk ned. Det ga kongen, regjeringen og Stortinget noen timer til å komme seg ut av byen.

    De timene ble viktige. Tyskland krevde at kongen skulle godta Vidkun Quisling som statsminister. Kvelden samme dag hadde han tatt ordet i radio og utnevnt seg selv.

    Statsrådet møttes på Trysil 10. april. Protokollen er tørr: «Statsrådet tilrådde Kongen å meddele avslag på det ultimatum som Tyskland i framlagt utkast har stilt om å utnevne major Quisling til Statsminister. Kongen bifalt Statsrådets tilråding.» Det er **kongens nei**. Kampene varte i to måneder. Så dro kongen og regjeringen til London.`,
    `### Et land på tysk
    Fram til 1945 sto det flere hundre tusen tyske soldater i et land med tre millioner innbyggere. **Okkupasjon** betyr at et annet land tar kontrollen med makt. Josef Terboven styrte på vegne av Hitler. Fra september 1940 var alle partier forbudt unntatt NS. Quisling fikk kalle seg ministerpresident i 1942, men det var tyskerne som bestemte.

    For folk i Strandgata kom krigen i form av regler. Kaffe, sukker, mel og sko fikk man bare på **rasjoneringskort**. Avisene skrev det de fikk lov til. Høsten 1941 måtte alle levere inn radioen, unntatt medlemmer av NS. Og om kvelden skulle det være **blending**: svarte gardiner foran alle vinduer og ikke et lys mot gata, så allierte fly ikke kunne finne byen. I mørketiden gikk folk med hånden langs husveggen.`,
    { les: "Fra Strandgata", tekst: `Arne Lorentzen hadde overtatt bakeriet. Han bakte det han fikk mel til, og det var stort sett grått. Hver torsdag kjørte han ut brød på sykkel, i tolv trekasser med lokk. Under brødene i kasse nummer 7 lå det av og til noe annet: fire maskinskrevne sider med nyheter fra London.

    Å lage eller dele ut **illegale aviser** kunne gi fengsel, leir og i verste fall dødsstraff. Arne ble aldri tatt. Etter krigen sa han lite om det. Kassen finnes fortsatt. Den står i kafeen, og noen har satt en blomsterpotte i den.` },
    `### Hva kunne man gjøre?
    Vi deler gjerne folk i to: de gode som gjorde motstand, og de onde som var med tyskerne. De fleste levde et sted imellom.`,
    { tab: [["Holdning", "Eksempler", "Risiko"], ["Væpnet motstand", "Milorg, sabotasje, Kompani Linge", "Døden, også for andre"], ["Sivil motstand", "Lærere, idrettslag, kirken, illegale aviser", "Fengsel og leir"], ["Tilpasning", "Gå på jobb, holde seg unna, bygge veier for tyskerne", "Liten"], ["Samarbeid", "Melde seg inn i NS, angi naboer, tjene på det", "Straff etterpå"]], t: "Samme person kunne høre hjemme på flere linjer. Sommeren 1941 arbeidet over 100 000 nordmenn på tyske anlegg. Mange av dem trengte lønna." },
    `**Den sivile motstanden** er kanskje det mest særpregede ved Norge. I februar 1942 bestemte NS at alle lærere måtte bli med i et nytt lærerlag, og at alle mellom 10 og 18 år skulle i NS' ungdomstjeneste. Svaret kom i posten. Rundt 11 000 av landets 14 000 lærere sendte omtrent det samme brevet, der de skrev at de ikke kunne være med på det, «da dette strider mot min samvittighet». Departementet stengte skolene. 1100 lærere ble arrestert, og omtrent 650 ble sendt til tvangsarbeid i Kirkenes.

    Ingen av dem hadde våpen. De vant: Ungdomstjenesten ble aldri noe av.`,
    { regel: "Mange små nei på samme tid er vanskelig å straffe. Ett alene er lett. Derfor er organisasjoner, som en fagforening, et idrettslag eller en menighet, noe av det første et diktatur prøver å ta kontroll over.", navn: "Hvorfor det virket" },
    `### Nord brenner
    Høsten 1944 rykket den sovjetiske hæren inn i Øst-Finnmark. Kirkenes ble fritt 25. oktober. Tyskerne trakk seg tilbake vestover og brente det de forlot, så fienden ikke skulle finne et tak over hodet. Mer enn 37 000 mennesker i Finnmark og 12 000 i Nord-Troms ble tvunget sørover. Rundt 23 000 gjemte seg, noen i huler og gammer, vinteren igjennom. For samer og kvener forsvant ikke bare husene, men også bygninger, båter og gjenstander som fortalte hvem de var.

    12. november kom den første båten med evakuerte til Ternvik. Kommunen satte inn køyesenger i alle bygninger som sto tomme.`,
    { f: F.kart("norge", { punkt: [STED("Oslo", "rod", "h"), STED("Trondheim", "bla", "h"), STED("Narvik", "rod", "h"), STED("Tromsø", "gronn", "v"), STED("Kirkenes", "oransje", "v"), STED("Rjukan", "lilla", "v")], maks: 360, alt: "Norgeskart med Oslo, Rjukan, Trondheim, Narvik, Tromsø og Kirkenes merket." }), t: "Steder i kapitlet. Tromsø var landets hovedstad noen uker våren 1940, og slapp å bli brent i 1944.", side: true },
    `### Tirsdag 8. mai
    Klokka tre om ettermiddagen talte den britiske statsministeren i radio: Krigen i Europa var over. I Norge var det fortsatt over 300 000 tyske soldater, og ingen visste om de ville gi seg. De gjorde det. Folk rev ned blendingsgardinene og brente dem i gata.

    I Ternvik skrudde Arne Lorentzen klokka ti den kvelden på lykta over bakerdøra. Et fotografi viser tretti–førti mennesker som ser opp på den. De fleste ler.`,
    { snakk: "Hva tror du folk i Strandgata tenkte på da de så opp på lykta? Prøv å finne fem forskjellige svar, for fem forskjellige mennesker." }
  ], oppg: [
    { grad: 1, sp: "Hva betyr ordene? a) okkupasjon b) blending c) rasjonering d) illegal avis", svar: "a) At et land tar kontroll over et annet med makt. b) Å dekke til vinduer og slukke lys så fly ikke kan se byen. c) At varer deles ut etter kort, så alle får litt. d) En avis som er forbudt og blir laget og delt ut i hemmelighet." },
    { grad: 2, sp: "Hvorfor var det viktig at kongen og regjeringen kom seg ut av Oslo 9. april? Finn minst to grunner.", svar: "De kunne ikke tvinges til å godta Quisling, så Norge fikk aldri en lovlig regjering som samarbeidet. Fra London kunne de styre handelsflåten og de norske styrkene, og folk hjemme hadde noen å lytte til." },
    { grad: 3, sp: "Skriv brevet på nytt: Du er lærer i februar 1942 og skal svare departementet med tre setninger. Du skal si nei uten å true, og uten å nevne andre. Forklar etterpå hvorfor det var lurt å skrive likt med alle andre.", svar: "For eksempel: «Jeg viser til påbudet om medlemskap i Lærersambandet. Jeg kan ikke oppdra elevene mine etter partiets linjer, for det strider mot min samvittighet. Jeg regner meg derfor ikke som medlem.» Likt innhold gjorde at ingen kunne pekes ut som leder, og at alle tok den samme risikoen." },
    { grad: 4, sp: "En baker selger hver dag brød til en tysk forlegning, fordi han må. Med pengene betaler han mel til brødene han kjører ut de illegale avisene i. Hvor i tabellen hører han hjemme? Drøft.", svar: "Han står på minst to linjer. Salget er tilpasning, kanskje tvang, og det hjelper okkupantene med mat. Avisene er sivil motstand med stor risiko. Et godt svar ser at de samme folkene kan gjøre begge deler, at det ene kan gjøre det andre mulig, og at tabellen beskriver handlinger bedre enn mennesker." },
    { grad: 5, sp: "«Norge kunne ha unngått krigen hvis landet hadde vært bedre forberedt.» Vurder påstanden. Ha med både det Norge kunne styre, og det landet ikke kunne styre.", svar: "Norge kunne styre: størrelsen på forsvaret, mobiliseringen, og om advarslene de siste dagene ble tatt på alvor. Et sterkere forsvar kunne ha gjort angrepet dyrere eller forsinket det. Norge kunne ikke styre at kysten og malmen fra Narvik var viktig for begge sider. Danmark, Nederland og Belgia ble også angrepet. En rimelig konklusjon er at bedre beredskap kunne ha endret *hvordan* det gikk, men neppe fjernet grunnen til å angripe." }
  ] },
  /* ---------- 2E ---------- */
  { navn: "Hvem fikk være med på freden?", km: "KM14699 KM14700", inn: [
    `Berit Lorentzen ble født 12. april 1944 i leiligheten over bakeriet. Moren, Randi, var nettopp fylt tjue. Faren het Karl og var telegrafist i den tyske hæren. Han ble flyttet til Finland før hun ble født, og ingen har funnet ut hva som hendte med ham.

    Da lykta ble tent 8. mai 1945, sto ikke Randi i gata. Hun satt bak gardinen med et barn på ett år på fanget. To dager før hadde noen skrevet et ord på døra.

    Landet var fritt. Men det var noen som ikke ble regnet med da folk sa «vi».`,
    `### Barna
    Mellom 10 000 og 12 000 barn i Norge fikk en norsk mor og en tysk far under krigen. De kalles **krigsbarn**. Mange ble mobbet, også av voksne. Noen vokste opp på institusjon. Barna hadde ikke gjort noe. Myndighetene drøftet likevel på alvor å sende alle sammen ut av landet.

    Først etter 55 år kom det en unnskyldning. Statsministeren nevnte krigsbarna i nyttårstalen da år 2000 begynte, og Stortinget fulgte etter i 2002.`,
    `### Mødrene
    Det var ikke forbudt å være kjæreste med en tysk soldat. Et sted mellom 30 000 og 120 000 norske jenter og kvinner hadde vært det i kortere eller lengre tid. At anslagene spriker så mye, sier litt om hvor lite man ville vite.

    Våren 1945 fikk mange av dem håret klippet av på åpen gate, og mange ble satt i leir uten dom. De som hadde *giftet* seg med en tysker, mistet statsborgerskapet, og mange ble sendt ut av landet. Norske menn som giftet seg med tyske kvinner, fikk ingen slik straff. I 2018 sa statsministeren unnskyld på vegne av staten, fordi den hadde brutt regelen om at ingen kan straffes uten lov og dom.`,
    { eks: "Hvorfor gikk det så hardt ut over kvinnene? Finn flere forklaringer, og skill mellom forklaring og unnskyldning.", los: ["*Sinne:* Folk hadde levd fem år med frykt og sult og ville at noen skulle betale.", "*Enkelt mål:* Kvinnene var kjente og lette å finne. Den som hadde tjent formuer på å bygge flyplasser for tyskerne, sto ikke på torget.", "*Synet på kvinner:* Mange mente at kvinnens kropp på en måte tilhørte landet. Samme regel gjaldt ikke for menn.", "*En forklaring er ingen unnskyldning.* Å forstå hvorfor folk gjorde det, betyr ikke at det var i orden. Og feilen lå hos dem som klipte og fengslet."] },
    `### Oppgjøret
    De som hadde samarbeidet med okkupantene, skulle dømmes. **Landssvikoppgjøret** ble det største rettsoppgjøret i norsk historie. Politiet undersøkte over 92 000 saker, og rundt 46 000 personer fikk straff, de fleste en bot. Rundt 17 000 måtte i fengsel. 25 nordmenn ble henrettet, blant dem Quisling.

    Oppgjøret var grundig sammenlignet med mange andre land. Det var også skjevt. Det var straffbart å være medlem av NS, også for dem som bare hadde betalt kontingent. Mange som hadde tjent godt på å bygge for tyskerne, slapp billig unna. Og politimannen som hadde ledet arrestasjonene av jødene i Norge, Knut Rød, ble *frikjent*. Retten la vekt på at han også hadde hjulpet motstandsbevegelsen. Han fikk jobben i politiet tilbake.`,
    { f: H.liggende([["Saker undersøkt", 92805, FARGE.bla], ["Fikk straff", 46085, FARGE.oransje], ["Fengsel el. lignende", 17000, FARGE.rod], ["Henrettet", 25, FARGE.graa]], { nb: 210 }), t: "Landssvikoppgjøret i Norge. Kilde: Store norske leksikon. Tallet 17 000 er avrundet." },
    `### Sjøfolkene
    Over 30 000 norske sjøfolk seilte for de allierte. De fraktet olje, mat og våpen gjennom farvann fulle av ubåter. Omtrent 3700 av dem døde. Pengene de hadde tjent ekstra for risikoen, ble lagt i et fond, og etter krigen nektet staten å betale dem ut. **Krigsseilerne** måtte vente til 1972 på et oppgjør, og mange slet med alkohol, mareritt og et land som helst snakket om gutta på skauen. Det finnes et ord for det nå: **posttraumatisk stresslidelse**. Den gangen kalte man det nerver.

    ### Fangene
    Omtrent 100 000 sovjetiske krigsfanger ble sendt til Norge for å bygge vei og jernbane. Rundt 13 000 døde, altså flere enn alle nordmenn som mistet livet i krigen. I de fleste minnetaler ble de ikke nevnt.`,
    { regel: "Når du leser om en krig, still spørsmålet: *Hvem har fått en statue, og hvem har fått en fotnote?* Forskjellen handler sjelden om hvor mye folk opplevde. Den handler om hva etterpåtiden hadde bruk for.", navn: "Statue eller fotnote" },
    { snakk: "Berit er 82 år i 2026 og bor fortsatt i Ternvik. Hun står bakerst når lykta blir tent hvert år. En journalist spør hvorfor. Hva tror du hun svarer?" }
  ], oppg: [
    { grad: 1, sp: "Hvem er det snakk om? a) seilte for de allierte b) hadde norsk mor og tysk far c) bygde jernbane som tvangsarbeidere d) ledet arrestasjonene av jøder og ble frikjent", svar: "a) krigsseilerne b) krigsbarna c) sovjetiske krigsfanger d) Knut Rød" },
    { grad: 2, sp: "Bruk tallene i figuren. a) Omtrent hvor stor del av de undersøkte sakene endte med straff? b) Hvor stor del av de straffede måtte i fengsel eller lignende?", svar: "a) 46 085 av 92 805, altså omtrent halvparten. b) 17 000 av 46 085 ≈ 37 prosent, litt over en tredel." },
    { grad: 3, sp: "Skriv et forslag til minnetavle ved en jernbanestrekning i Nordland som ble bygd av krigsfanger. Høyst 60 ord. Hvem skal nevnes, og hvem gjorde hva? Unngå setninger der ingen gjør noe, som «det ble bygd».", svar: "Et godt svar har handlende personer og tall. For eksempel: «Sovjetiske krigsfanger bygde denne jernbanen mellom 1942 og 1945. Den tyske hæren tvang dem til det og ga dem for lite mat. Rundt 13 000 av de 100 000 fangene i Norge døde. Nordmenn i bygda gjemte brød til dem langs veien. Vi reiser på linjen deres hver dag.» Opplysninger om akkurat dette stedet må sjekkes." },
    { grad: 4, sp: "Hvorfor er setningen «Kvinnene mistet statsborgerskapet» mindre presis enn «Staten tok fra dem statsborgerskapet»? Finn ett eksempel til på en slik setning i en lærebok, en avis eller på nettet.", svar: "Den første høres ut som noe som bare skjedde, som å miste en vott. Den andre viser hvem som handlet, og hvem som har ansvaret. Andre eksempler kan være «det ble begått feil», «folk omkom» og «bygda ble brent». Man spør: Av hvem?" },
    { grad: 5, sp: "Var landssvikoppgjøret rettferdig? Skriv en drøfting på 150–200 ord. Bruk minst tre opplysninger fra delkapitlet og vis at du har tenkt over hva alternativet kunne ha vært.", svar: "Et godt svar har kriterier: Var det lover og domstoler? Ble like tilfeller behandlet likt? For taler at folk fikk sin sak for retten i stedet for å bli drept i gata, som i flere andre land. Mot taler at små medlemmer ble straffet mens noen som tjente store penger, slapp lett, at Rød ble frikjent, og at kvinner ble internert uten dom. Alternativer kunne være ingen straff, full hevn eller et oppgjør begrenset til de verste handlingene. Konklusjonen kan variere, men må henge sammen med kriteriene." }
  ] }
  ],
  sam: ["Demokratiet i Tyskland ble bygd ned i steg fra januar 1933 til august 1934. Krise, frykt og splittede motstandere gjorde det mulig.", "Propaganda bruker følelser, gjentakelse, syndebukker og enkle svar, og lar ikke den andre siden slippe til.", "Norge ble rammet av den samme krisen. Kriseforliket i 1935 viste at partier kunne samarbeide.", "Andre verdenskrig startet i september 1939 og ble en verdenskrig i 1941. Rundt 70 millioner mennesker døde.", "Norge ble okkupert 9. april 1940. Folk gjorde motstand, tilpasset seg eller samarbeidet, og mange gjorde mer enn én av delene.", "Da freden kom, ble krigsbarn, kvinner, krigsseilere og krigsfanger holdt utenfor fortellingen i mange år."],
  samf: H.sjekkliste("Når noen prøver å påvirke deg", ["Hvem står bak, og sier de det selv?", "Hva får du vite, og hva blir ikke nevnt?", "Hvem får skylden? Kan de svare?", "Blir du redd eller sint før du har fått en opplysning?", "Finnes det andre kilder som er uenige?"])
}
]];
}
