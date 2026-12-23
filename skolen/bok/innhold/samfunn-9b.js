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
