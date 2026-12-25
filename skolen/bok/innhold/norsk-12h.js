/* Norsk VG2, kapittel 8: sakprosa 1779–1851 (l12-situasjon, l12-sakprosa). Se merknaden øverst i norsk-12.js. */
{
const { under12, kjede12, BLA12, OKER12, ROD12, GRO12, LIL12, GRA12, BRUN12, nn, p12, r12, c12, t12, ark12, boks12, avsn12, brev12, merk12, manus12, situasjon12, lag12, funn12, vers12, tid12, soyler12 } = BOKER["norsk-12"].v;

/* Avstemningen 4. mai 1814: 110 til stede, 94 for */
const stem12 = (() => { let s = ""; for (let i = 0; i < 110; i++) { const x = 28 + (i % 22) * 27.8, y = 50 + Math.floor(i / 22) * 27; s += i < 94 ? r12(x - 9, y - 9, 18, 18, ROD12, 3) : c12(x, y, 9, GRO12); } return ark12(640, 230, t12(8, 24, "4. mai 1814: 110 til stede", { s: 19, a: "start", v: 700 }) + s + r12(8, 196, 18, 18, ROD12, 3) + t12(34, 211, "94 stemte for forbudet", { s: 18, a: "start" }) + c12(329, 205, 9, GRO12) + t12(346, 211, "16 stemte ikke for", { s: 18, a: "start" }), "Avstemningen 4. mai 1814 med 110 medlemmer til stede. 94 firkanter viser dem som stemte for forbudet, 16 sirkler viser dem som ikke gjorde det.", 560); })();

(BOKER["norsk-12"].mer = [...(BOKER["norsk-12"].mer || []), () => [{ navn: "Åtte ord", f: lag12(8), laer: ["å forklare hvorfor en historisk tekst måtte skrives, og hvem som kunne gjøre noe med saken", "å lese et dikt som et politisk argument", "å analysere sakprosa ut fra det den skulle få til", "å avsløre ord som skjuler mer enn de sier"],
  inn: [`Våren 1814 møttes 112 menn på Eidsvoll for å skrive en grunnlov. Fire av dem kom fra Bergen by: Wilhelm Frimann Koren Christie, Fredrik Meltzer, Jens Rolfsen og presten Jonas Rein. På få uker skrev forsamlingen en av de friere grunnlovene i Europa. Folket skulle velge et storting. Trykkefrihet *bør finde Sted*. Og i paragraf 2, som handler om religion, står det til slutt åtte ord:

*«Jøder ere fremdeles udelukkede fra Adgang til Riget.»*`,
    { f: funn12(8, "Grunnloven, § 2, siste setning", [["Vedtatt", "4. mai 1814, med 94 av 110 stemmer"], ["Av", "Riksforsamlingen på Eidsvoll"], ["Språk", "dansk, som all lov i Norge på den tida"], ["I kraft", "til 1851"], ["Veien hit", "Setningen er strøket fra loven, men den står i originalen. Du finner den ikke hvis du leser Grunnloven i dag."]]) },
    `Kapitlet handler om tekster som skulle få noe til å skje: en lov, et dikt, en artikkel om en epidemi, et krav til kongen og noen taler. De er sakprosa, bortsett fra diktet, og det blander seg inn likevel.`],
  del: [
    { navn: "Hvem kunne stryke setningen?", ferd: ["l12-situasjon"], km: "KM14222 KM14216", inn: [
      { f: stem12, t: "Kildene sier ikke alltid hvordan de siste 16 stemte, eller hvorfor. Flere av dem hadde talt mot forbudet." },
      `Tre biter av den retoriske situasjonen kjenner du fra kapittel 1: et *påtrengende problem*, et *retorisk publikum* som kan gjøre noe med det, og *tvingende omstendigheter* som setter grenser for hva som kan sies. Nå skal du bruke dem på en sak som varte i 37 år.

### Hva mente de på Eidsvoll?

Det fantes et forbud også før 1814. Men jøder kunne få *leidebrev*, en slags innreisetillatelse, og noen grupper fikk handle fritt. Grunnloven gjorde forbudet strengere og mye vanskeligere å endre. Samtidig hadde Frankrike gitt jøder fulle borgerrettigheter, og flere naboland hadde lempet på reglene sine.

Vi vet for lite om hva hver enkelt tenkte, for det meste av flertallet tidde. De som talte for, brukte ikke først og fremst religiøse argumenter. De påsto at jøder var illojale og kom til å danne «en stat i staten», og at de var en fare for handelen. Dette var myter som gikk igjen i hele Europa. Få i salen kan ha kjent noen jøder godt. En lærd mann kan altså være opplyst om det meste og full av fordommer om resten. Det er ubehagelig å oppdage om noen vi feirer hver vår, og nettopp derfor bør det stå i en lærebok.

Ordet *fremdeles* i setningen er verdt et stopp. Det betyr «fortsatt», og det får et vedtak til å se ut som en vane. Lite ord, stor jobb.`,
      `### Problemet får en stemme

Utover i 1830-årene endret stemningen seg. Henrik Wergeland (1808–1845) var dikter, prestesønn og sønn av en av dem som hadde stemt *for* forbudet. I 1839 sendte han inn et forslag om å oppheve det. En grunnlovsendring krevde to tredeler av Stortinget, og et forslag måtte ligge over et valg. Han fikk altså tre år på seg.`,
      { f: situasjon12("Wergelands|kampanje", [["Problem", "forbudet i|Grunnloven"], ["Publikum", "Stortinget|1842"], ["Avsender", "dikter med mange|fiender"], ["Kairos", "ny holdning til|trosfrihet"], ["Omstendigheter", "to tredeler må stemme ja; få har møtt en jøde; faren var med på Eidsvoll"]]), t: "Publikummet er ikke «alle nordmenn», men de omtrent hundre mennene som kunne endre loven." },
      `Se på hva dette gjør med tekstene. Når publikum tror at noen er farlige, og aldri har møtt dem, nytter det lite å si at forbudet er urettferdig. Du må få dem til å *møte* noen. Et innlegg med tall og prinsipper kan ikke det. Derfor skrev Wergeland både et langt sakprosaskrift, *Indlæg i Jødesagen* (1841), og diktsamlingen *Jøden* (1842), som kom ut like før Stortinget skulle stemme.

### Lyktes han?

Stortinget stemte i 1842. Forslaget fikk flertall, men ikke to tredeler. Det samme skjedde i 1845, det året Wergeland døde, og igjen i 1848. Først i 1851 ble setningen strøket.

Er en tekst mislykket når den ikke får viljen sin? Ikke nødvendigvis. *Kairos*, det rette øyeblikket, er ikke alltid et øyeblikk. Noen tekster virker ved at folk blir vant til en tanke. Men det er lett å si for oss. For dem som ble sendt ut av landet i mellomtida, blant annet fra Bergen de første årene etter 1814, var et tiår lenge.`,
      { eks: `Hvorfor kan Wergelands tekster virke overtydelige i dag? Forklar med den retoriske situasjonen.`, los: [
        `**Dagens leser:** Vi er enige med ham før vi begynner. Da virker argumentene unødvendig sterke.`,
        `**Leseren i 1842:** Mange i salen trodde på mytene. Flere av Eidsvollsmennene levde ennå.`,
        `**Følgen:** Han måtte vekke medfølelse der det fantes frykt.`,
        `**Svar:** «At diktene roper, betyr ikke at Wergeland var en grov dikter. De svarte på et problem vi ikke har lenger, og de var skrevet for noen som ikke ville høre.»`] },
      { regel: `1. Hva var galt, og for hvem?
2. Hvem kunne gjøre noe med det? Det er publikummet.
3. Hva trodde de på forhånd?
4. Hva kunne *ikke* sies, og hvem kunne ikke si det?
5. Hvorfor kom teksten akkurat da?`, navn: "Fem spørsmål til en historisk tekst" },
      `Spørsmål 4 er det som oftest blir glemt. I denne saken er svaret tydelig: De det gjaldt, var ikke i salen. De var ikke engang i landet, og ingen på Eidsvoll leste opp et brev fra dem. Når du analyserer en debatt, bør du derfor alltid lete etter den tomme stolen.`
    ], oppg: [
      { grad: 2, sp: `Hva gjør ordet *fremdeles* i setningen fra 1814? Forklar med to setninger.`, svar: `Det sier at forbudet er en videreføring av noe som allerede gjelder. Dermed virker vedtaket mindre dramatisk, selv om det i praksis var strengere enn før.` },
      { grad: 3, sp: `En elev skriver: «Wergelands publikum var det norske folk.» Forklar hvorfor det er for upresist.`, svar: `Et retorisk publikum er de som kan gjøre noe med problemet. Det var bare Stortinget som kunne endre Grunnloven. Folket kunne påvirke indirekte ved valg og gjennom den offentlige meningen, så de er et publikum nummer to. Skiller du mellom de to, kan du forklare hvorfor han skrev både et saklig innlegg og dikt.` },
      { grad: 5, sp: `Drøft på 250–300 ord: *Kan vi felle dom over dem som stemte for forbudet i 1814?* Bruk minst ett argument om tida og ett motargument fra tida selv.`, svar: `Argument om tida: Fordommene var utbredt i hele Europa, også blant lærde, og de fleste på Eidsvoll hadde ikke møtt en jøde. Motargument fra tida selv: Flere land hadde gått motsatt vei, og flere menn i salen talte mot forbudet. Man *kunne* altså tenke annerledes i 1814. Avveining: Å forstå er ikke å unnskylde. Et godt svar skiller mellom å dømme personer, som vi vet lite om, og å dømme vedtaket, som vi kjenner ordlyden og følgene av.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Ti skritt til", ferd: [], km: "KM14222 KM14217", inn: [
      `I diktet «Juleaftenen» går en gammel jødisk kramkar gjennom Tivedskogen i Sverige i snøstorm. Han har med spenner og bånd som bygdejentene venter på til jul. Så hører han noe som skriker.`,
      { les: "Fra «Juleaftenen»", av: "Henrik Wergeland, fra «Jøden» (1842)", dikt: true, tekst: `Ti Skridt endnu! Der rører noget Mørkt sig
paa Sneen, som om Stormen legte med
en Stubbe, der var løsnet lidt i Roden.

„O Jehovah! en Arm! O Jehovah!
et Barn, et Barn! Men dødt! –“

Ak, tænkte Stjernerne i denne Nat,
da Bethlemsstjernen lyste mellem dem,
at intet Godt paa Jorden kunde skee?
Thi ingen af dem saae, at Gamle-Jakob,
saa glad som om en Skat han havde fundet,
flux kasted’ bort sin hele Rigdom: Skræppen,
trak af sin knappe Kjole, hylled’ den
om Barnets Lemmer, blottede sit Bryst,
og lagde saa dets kolde Kind derved,
indtil det vaagned’ af hans Hjertes Slag.` },
      `*Flux* er straks, *Skræppen* er sekken med alle varene hans, og *Kjole* er en frakk. Barnet lever. Jakob bærer det til han finner en hytte, og banker på.`,
      { les: "Fra «Juleaftenen»", av: "Henrik Wergeland, fra «Jøden» (1842)", dikt: true, tekst: `„Jøde!“ skreg forfærdet
en Mands- og Qvinderøst. „Da bliv du ude!
Vi eie ingenting at kjøbe for,
og blot Ulykke vil du bringe Huset
i denne Nat, da Han blev født, du dræbte.“
„Jeg?“
„Ja dit Folk, og det er Synden, som
igjennem tusind’ Led skal straffes.“ „Ak!
Inat da Hunden lukkes ind?“ „Ja Hunden,
men ingen Jøde i et kristent Huus.“` },
      `Neste morgen sitter han der ennå. Mannen tror han prøver å selge noe, for han holder en bylt så fast. De går ut for å se. I armene hans ligger deres egen datter, Margrethe. Hun var satt bort på en annen gård, og hadde gått hjemover alene for å feire jul med foreldrene.

### Et dikt som argumenterer

Diktet nevner ikke Grunnloven. Likevel er det vanskelig å lese det i 1842 uten å tenke på et land som er stengt. Linja *I sligt et Veir* kommer igjen flere ganger i begynnelsen. Uværet kan ingen gjøre noe med. Døra kan de.`,
      { tab: [["", "Et innlegg i Stortinget", "«Juleaftenen»"], ["**Patos**", "holdes nede", "bærer hele teksten"], ["**Logos**", "paragrafer, andre lands lover", "Hvem er kristen her? Den som får stå ute."], ["**Etos**", "talerens anseelse", "Jakob handler. Leseren dømmer selv."], ["**Risiko**", "Ingen føler noe.", "Leseren føler seg lurt."]] },
      `Legg merke til logikken under følelsene. Paret i hytta bruker *akkurat* det argumentet leseren kunne ha brukt: skyld gjennom tusen ledd. Så lar Wergeland det ramme dem selv. Den kollektive straffen går ut over deres eget barn. Han motsier dem ikke. Han lar historien gjøre det.

### Sterkt eller for sterkt?

Du kan godt innvende at diktet er lagt til rette. Jakob er uten feil, paret er iskaldt, og sammentreffet med datteren er usannsynlig. En leser i dag kan også merke seg at Jakob må *dø* og være en helgen for å fortjene en åpen dør. Hva med en helt vanlig mann, litt gretten, med dårlig sangstemme og én sint nabo?

Mot dette kan man si at Wergeland skrev for et bestemt publikum, og at overdrivelse var et virkemiddel de kjente. Begge deler kan være sant. Når du skriver om diktet, bør du få fram både hvor effektivt det er, og hva det koster.`,
      { tenk: `Hvorfor lar Wergeland stjernene spørre om *intet Godt paa Jorden kunde skee*, når ingen av dem ser hva Jakob gjør?`, svar: `Leseren ser det stjernene ikke ser. Det gode skjer altså i det skjulte, og vi blir det eneste vitnet. Da får vi også et ansvar. Bildet av Betlehemsstjernen snur dessuten rollene: Den som handler mest som i juleevangeliet, er jøden, og det er han som ikke får plass i herberget.` },
      { feil: `«Diktet beviser at nordmenn var fremmedfiendtlige i 1842.»`, rett: `Et dikt er ikke en undersøkelse. Det viser at *Wergeland* mente fordommene var så sterke at han måtte skrive slik. For å si noe om holdningene ellers trenger du andre kilder, for eksempel avstemningene på Stortinget, der flertallet faktisk ville oppheve forbudet.` },
      `Hytta i diktet ligger i Sverige. Kanskje var det for å gjøre det lettere for norske lesere å dømme paret, før de oppdaget at det var dem selv det gjaldt. Kanskje var det bare fordi jøder kunne ferdes der. Vi vet det ikke, men du kan se hva plasseringen *gjør*.`
    ], oppg: [
      { grad: 2, sp: `Finn to detaljer i det første utdraget som viser hva Jakob ofrer.`, svar: `Han kaster «sin hele Rigdom: Skræppen», altså alle varene han lever av. Han tar av seg den «knappe» (trange, dårlige) frakken og blotter brystet i snøstormen for å varme barnet.` },
      { grad: 3, sp: `Replikken «Jeg?» er diktets korteste linje i dette utdraget. Hva gjør den?`, svar: `Den stopper anklagen og viser hvor meningsløs den er: Én bestemt, sliten mann blir holdt ansvarlig for noe som skal ha skjedd for 1800 år siden. Ordet er også et spørsmål til leseren. Kan noen svare ja på hans vegne?` },
      { grad: 4, sp: `Skriv en kommentar på 150 ord der du vurderer virkemidlene i diktet ut fra den retoriske situasjonen. Bruk begrepene *patos* og *retorisk publikum*.`, svar: `Eksempel på gang: Det retoriske publikummet var stortingsmenn som i stor grad kjente jøder bare gjennom myter. Wergeland bruker derfor patos: et barn, en juleaften, en dør som ikke åpnes. Han lar parets argument om skyld i «tusind’ Led» ramme deres eget barn. Slik blir følelsene også et resonnement. Svakheten er at Jakob er så god at han ikke ligner et vanlig menneske. En skeptisk leser kunne avfeie diktet som et eventyr. Likevel er det trolig lettere å huske enn et innlegg med paragrafer.` },
      { grad: 5, sp: `Skriv en scene (prosa eller dikt, 200–300 ord) der noen står utenfor en dør i dag. Personen utenfor skal *ikke* være en helgen. Skriv deretter 100 ord om hvordan det forandrer argumentet.`, svar: `Målet er å prøve ut innvendingen mot Wergeland. Er personen utenfor sur, klossete eller delvis skyld i situasjonen, blir det vanskeligere å føle medlidenhet, men argumentet blir sterkere hvis leseren likevel mener at døra bør åpnes. Da handler det om rett og ikke om fortjeneste. Kommentaren bør si noe om akkurat dette valget.` }
    ] },
    { navn: "Frykt og klager", ferd: ["l12-sakprosa"], km: "KM14222 KM14216", inn: [
      `I 1779 truet koppene Bergen igjen. Sykdommen tok særlig barn. I 1741 hadde 743 barn i byen dødd av den. Claus Fasting (1746–1791) ga ut bladet *Provinzialblade*, og i nummer 35 skrev han om epidemien. Slik begynner han:`,
      { les: "Børnekopperne", av: "Claus Fasting i «Provinzialblade», Bergen 1779", tekst: `Børnekopperne, som paa nye true med Død og Ødeleggelse, ere nu Indholden av alle Samtaler. Frygt og Klager hvile paa alle Læber. Med Smerte fødde jeg dig, min Søn, (siger den bedrøvede Moder,) med Smerte forlader jeg dig.` },
      `Så skifter han stil. Resten av artikkelen gjengir en fransk lege, Paulet, som mener at smitten ikke kommer med lufta, men fra syke mennesker og tingene deres:`,
      { les: "Samme artikkel, seinere", av: "Claus Fasting, 1779", tekst: `Man behøver kun Nøyagtighed i at bringe de Syge for sig selv, som har Kopperne; Man behøver Forsigtighed fra deres Side, som opvarte dem, at de ikke give Forgiften Leylighed at omløbe. De som besøge dem, bør bytte Klæder, for at skille sig ved den Gift, der maatte have efterladt sig […].` },
      `Isolere de syke, være forsiktig når man steller dem, skifte klær etterpå. Du trenger ikke mye hjelp med oversettelsen.

### Spør hva teksten skulle få til

Når du leser gammel sakprosa, er det fristende å dele ut karakterer: Dette visste de, dette visste de ikke. Det gir lite. Et bedre spørsmål er: *Hva skulle teksten få til, og hvordan prøvde den?*

Fasting vil at folk i Bergen skal endre atferd. Først må han vise at han vet hvordan de har det. Derfor begynner han med den gråtende moren. Hun er patos, men hun er også en måte å si «jeg er en av dere» på. Så må han få dem til å tro på noe de ikke kan se. Derfor bruker han en autoritet utenfra, en lege med forsøk å vise til. Til slutt må han gjøre det overkommelig: *Man behøver kun* … Ordet *kun* er det viktigste i hele rådet.`,
      { tab: [["Virkemiddel", "Hvor", "Hva det gjør for situasjonen"], ["direkte tale", "«Med Smerte fødde jeg dig»", "Han viser at han forstår sorgen."], ["autoritet", "«siger Hr. P.»", "En redaktør er ikke lege. Han trenger en."], ["gjentakelse", "«Man behøver … Man behøver»", "Rådene blir lette å huske."], ["*kun*", "«Man behøver kun»", "Terskelen blir lav."]] },
      `### Det alle vet, men ingen sier

En tekst regner alltid med at leseren vet noe. Før vaksinen fantes *innpodning*: Friske mennesker ble smittet med litt koppestoff med vilje, i håp om en mild sykdom. Bergens egen stadslege var ivrig tilhenger. Fasting roser metoden høflig og skriver at bladet hans ikke skal være *«for eller imod Indpodningen»*. Så bruker han resten av artikkelen på en lege som vil klare seg uten. Leserne i 1779 skjønte hvor han ville. Vi må slå det opp.

Det er ofte i slike hull den viktigste informasjonen ligger. Når noe *ikke* blir sagt i en gammel tekst, er det enten fordi det var selvsagt, eller fordi det var farlig. Begge deler er interessant for den som leser i dag.`,
      `### Ord som pynter på virkeligheten

Et pent ord for noe stygt heter en *eufemisme*. Den finnes i all sakprosa der noen har noe å skjule, og den er lettest å se når noen andre har brukt den. Kolonimaktene *pasifiserte* folk. Fra 1851 satte Stortinget av penger til å gjøre samer, og seinere kvener, norskspråklige. I 1921 fikk posten et mildere navn: *Særbidrag til folkeskolene i Finmark landdistrikter*. I dag blir folk *frigjort* fra stillingene sine, og busser får *tilpasset frekvens*.

Prøven er enkel: Bytt ut ordet med det som konkret skjer. Blir avsenderen flau, var det en eufemisme.`,
      { eks: `Analyser åpningen til Fasting i tre setninger. Knytt ett virkemiddel til situasjonen.`, los: [
        `**Situasjonen:** Epidemi, redde foreldre, en redaktør uten medisinsk makt.`,
        `**Virkemiddelet:** Han lar en mor snakke direkte til sønnen.`,
        `**Koblingen:** Hvorfor akkurat her? Fordi rådene kommer etterpå.`,
        `**Svar:** «Fasting åpner med en mor som tar farvel med sønnen sin. Replikken er høystemt, men den har en praktisk oppgave: Leseren skal kjenne at redaktøren tar sorgen på alvor. Først da kan han be folk om å skifte klær.»`] }
    ], oppg: [
      { grad: 2, sp: `Skriv rådene til Fasting om til en melding på 40 ord fra Bergen kommune i dag. Hva har du endret, bortsett fra språket?`, svar: `Eksempel: «Er du syk? Hold deg hjemme. Steller du noen som er syke, bør du vaske hendene og skifte klær etterpå. Sammen beskytter vi de yngste.» Moren er borte, avsenderen er en institusjon, og tonen er *du* og *vi* i stedet for *Man behøver*. Patos er dempet, men «de yngste» gjør noe av samme jobb.` },
      { grad: 3, sp: `Bytt ut eufemismene med det som faktisk skjer:

a) «Som følge av restrukturering frigjøres 40 stillinger.»
b) «Elever med utfordrende atferd får et alternativt opplegg.»`, svar: `a) «Vi legger om driften og sier opp 40 personer.» b) For eksempel: «Elever som bråker, blir tatt ut av klassen.» Her må man være forsiktig, for et alternativt opplegg kan også være et godt tilbud. Da er ordet ikke en eufemisme, men bare vagt.` },
      { grad: 5, sp: `Sammenlign åpningen hos Fasting med en tekst fra helsemyndighetene om en epidemi i nyere tid. Skriv 250–300 ord om hvordan patos og autoritet er brukt i de to, og forklar forskjellene med den retoriske situasjonen.`, svar: `Fasting må skaffe seg autoritet ved å sitere en fransk lege og gjøre patos til sin inngangsbillett. Helsemyndighetene har autoriteten i avsenderen og trenger tillit mer enn følelser. Derfor er språket ofte nøkternt, med *vi* og korte råd. Når også de bruker patos («tenk på besteforeldrene dine»), er det fordi rådene koster leseren noe. Et godt svar er nøye med å sitere den moderne teksten riktig, med dato og avsender, og sier hvem som *kunne* følge rådene i de to tilfellene.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Ti krav og 12 833 navn", ferd: [], km: "KM14222 KM14216", inn: [
      `Den 19. mai 1850 fikk stattholderen i Christiania overlevert et bønneskrift til kong Oscar 1. Det var undertegnet av 12 833 mennesker, mange av dem arbeidere, husmenn og håndverkere. De var med i arbeiderforeningene som redaktøren Marcus Thrane (1817–1890) hadde fått i gang på under halvannet år.

Selve teksten ble ført i pennen av juristen Paul Hjelm Hansen.`,
      { f: soyler12("Medlemmer i Thranes arbeiderforeninger", [["juli 1849", 2360, GRA12], ["mars 1850", 11554, OKER12], ["sommeren 1850", 20854, ROD12]], { b: 600, x0: 170 }), t: "Tallene er foreningenes egne." },
      `Bønneskriftet hadde ti krav. Her er de, kort gjengitt på moderne norsk:`,
      { f: boks12(`<ol style="margin:0;padding-left:1.5em;columns:2 15em;column-gap:2em">${["Slutt på tollvern for næringslivet", "Lavere toll på korn og andre nødvendige varer", "Liggedager igjen (folk får kjøpe rett fra båtene før handelsmennene)", "Friere handel på landet", "Husmennenes kår må undersøkes og bedres", "Tiltak mot brennevin", "Bedre allmueskole", "Alminnelig stemmerett", "Reform av rettsvesenet", "Alminnelig verneplikt"].map(x => `<li style="margin:.2em 0;break-inside:avoid">${x}</li>`).join("")}</ol>`, { b: 580 }), t: "De ti kravene i arbeiderforeningenes petisjon (1850), gjengitt med ordene våre. Verneplikten var et rettferdighetskrav, for byrden var ulikt fordelt." },
      `Kravene er ikke spesielt ville. De fleste av dem ville vært vanlig politikk noen tiår seinere. Se også på rekkefølgen. Stemmeretten, det største kravet, kommer som nummer åtte. Først kommer prisen på varer og korn. Du kan lese det som feighet, eller som retorikk: Den som ber kongen om alt på en gang, begynner med det ingen kan være sint for.

### Situasjonen

I 1848 hadde det vært revolusjon i Frankrike og opprør i store deler av Europa. De som styrte i Christiania, fulgte nervøst med. Thrane visste det. I avisa si skriver han 2. februar 1850 at *den galliske hane* har galt for tredje gang, altså at Frankrike har hatt revolusjon igjen. Men i Norge, skriver han, kan man lære av dette uten blod og uten sverd. Han gjør to ting på en gang: Han lokker med store forandringer, og han lover ro. Det er en vanskelig balanse. Er løftet om ro for tydelig, blir ingen med. Er løftet om forandring for tydelig, kommer politiet.`,
      { f: situasjon12("Petisjonen|1850", [["Problem", "dyrt korn, usikre|husmenn"], ["Publikum", "kongen og|regjeringen"], ["Avsender", "12 833, de fleste|uten stemmerett"], ["Kairos", "to år etter|1848"], ["Omstendigheter", "frykten for revolusjon; tonen må være underdanig"]]), t: "De fleste av avsenderne har ikke stemmerett. Et bønneskrift er en av de få veiene de har til makten." },
      `En *petisjon* har en egen etikette. Du ber ydmykt, takker på forhånd og kaller deg undersått. Det er lett å lese det som krypende. Men tallet under teksten er ikke ydmykt. 12 833 navn sier: Vi er mange, og vi kan organisere oss. Etos kommer her ikke fra hvem den enkelte er, men fra hvor mange de er.

### Svaret

Kravene ble avvist i november 1850. I 1851 ble Thrane og mange av lederne arrestert, og flere av dem satt i fengsel i årevis. Thrane selv reiste til Amerika i 1863. Alminnelig stemmerett for menn kom i 1898, og for kvinner i 1913.

Myndighetene samlet inn listene med navn, for de ville vite hvem de hadde med å gjøre. De ligger i Riksarkivet i dag. Mange av menneskene på dem har ikke etterlatt seg noen annen underskrift.

Når du vurderer om en slik tekst lyktes, bør du altså se etter flere svar enn det første. Kongen sa nei. Politiet sa nei med større bokstaver. Men folk som hadde skrevet navnet sitt under et krav én gang, visste nå at det gikk an.`,
      { gjor: `Hvem kunne gjøre noe med det *din* gamle tekst handlet om? Skriv ned det påtrengende problemet, det retoriske publikummet og én omstendighet som satte grenser. Handler teksten ikke om et problem, som når noen skriver et postkort, skriver du hva avsenderen ønsket at mottakeren skulle føle eller gjøre.`, navn: "Din egen tekst: hvem kunne gjøre noe?" },
      { tenk: `Tenk deg at en avis skriver at arbeiderne er blitt *forført* til å skrive under. Hva gjør et slikt ord med avsenderen?`, svar: `Det tar fra dem viljen. Er de forført, har de ikke ment det selv, og da trenger man ikke svare på kravene. Man kan nøye seg med å ta forføreren. Det samme grepet finnes i dag når noen sier at unge som demonstrerer, er «blitt brukt».` },
      `### To måter å be om noe på

Her er et krav fra vår egen tid, laget for boka. Sammenlign tonen.`,
      { les: "Til kommunestyret", av: "Opprop fra lærlinger, skrevet for boka", tekst: `Vi er 214 lærlinger i kommunen. Vi steller barna deres, foreldrene deres og veiene deres.

Vi ber ikke om en gave. Vi ber om det dere vedtok i fjor: at lærlinger skal ha gratis buss til og fra jobb. Vedtaket finnes. Bussen finnes. Det er bare kortet som mangler.

Vi har skrevet før. Svaret var at saken er «til vurdering». Den som begynner på jobb klokka seks, vurderer hver morgen om det er verdt 64 kroner å komme fram.

Vi kommer på møtet onsdag. Vi er de som må gå tidlig, for vi skal opp.` }
    ], oppg: [
      { grad: 2, sp: `Hvorfor kan man si at tallet 12 833 er et argument i seg selv?`, svar: `Det viser at kravene ikke kommer fra noen få bråkmakere. Det gir avsenderen tyngde (etos) og er samtidig en mild trussel: Så mange kan ikke overses, og de er organisert.` },
      { grad: 3, sp: `Hva slags etos har lærlingene i oppropet? Vis til to steder.`, svar: `De bygger på at de er nyttige («Vi steller barna deres, foreldrene deres og veiene deres»), og på at de er rimelige («Vi ber ikke om en gave. Vi ber om det dere vedtok»). Siste avsnitt viser dessuten at de tar jobben alvorlig.` },
      { grad: 4, sp: `Skriv åpningen på en petisjon fra elevene ved din skole i samme tone som i 1850 (underdanig, men mange), og så i samme tone som lærlingene. Hvilken tror du virker best i dag? 150 ord.`, svar: `Den underdanige tonen virker lett ironisk i dag, for vi venter at innbyggere har rett til å be. Den direkte tonen virker best når kravet bygger på noe mottakeren alt har lovet. Et godt svar ser at tonen må passe til maktforholdet: I 1850 kunne en direkte tone gjøre en til opprører.` },
      { grad: 5, sp: `Drøft på 300 ord: *Mislyktes Thranes petisjon?* Bruk begrepene *retorisk publikum* og *kairos*, og sammenlign med Wergelands kamp mot forbudet i Grunnloven.`, svar: `På kort sikt mislyktes den: Publikummet, kongen og regjeringen, avviste kravene, og lederne ble straffet. På lang sikt ble de fleste kravene gjennomført, og måten å organisere seg på ble tatt opp igjen. Wergeland hadde et publikum som kunne overbevises, og flertallet var på hans side alt i 1842. Thrane hadde et publikum som var redd. *Kairos* var tosidig: Uroen i 1848 gjorde kravene aktuelle og farlige på en gang. Et godt svar definerer hva det vil si å lykkes før det konkluderer.` }
    ] },
    { navn: "Test deg selv: to taler", ferd: [], km: "KM14222 KM14216", inn: [
      `Den 17. mai 1835 talte Henrik Wergeland til studentene i Christiania. Grunnloven var 21 år gammel, omtrent like gammel som tilhørerne.`,
      { f: merk12(`Den Dag er kommen, Brødre! som er os den kjæreste fordi den er Fædrelandets skjønneste. [1] […]

Thi sandelig som en ung Moder har Friheden reist sig og vandrer imellem sine Børn. [2] […]

Det er falskt, om vi sige, at Friheden udbredte sin Glands pludseligt og uventet som Meteoret, der gjennembuer den mørke Nat med sin Flammekugle […]. Visselig, den er Himlens Gave og den bedste (thi alle Goder ligge i den); men den nedfalder ikke over de Sovende; [3] […]

Dette Eiendommelige er Frihedens Guddomsglorie – dette, at enhver Slægt, der har Frihed, arbeider mere for de kommende end for sig selv. [4]`, ["*Brødre*: Tilhørerne er mannlige studenter. Kvinner fikk ta artium først i 1882.", "Friheten som ung mor. Bildet er vakkert, og det gjør politikk til familie.", "Meteoren lyser opp natta. Men friheten er ikke slik, sier han. Den må fortjenes.", "Hver generasjon arbeider for den neste."], { tittel: "Tale 17. mai 1835 (utdrag)" }), t: "Trykt i Wergelands samlede skrifter. Skrivemåten er hans." },
      `Ingen av studentene hadde selv vært med i 1814. De var barn av dem som var det. Det er situasjonen, og den er vanskeligere enn den ser ut til. Hvordan taler du til folk som har arvet det de feirer, og som allerede har hørt fem taler om det samme? Wergeland gjør arven til en gjeld. De har fått noe, og det må de gi videre.

Her er en annen tale. Den holdes av en elev på en videregående skole i Bergen 17. mai i vår egen tid.`,
      { les: "Til dere på siste rad", av: "17. mai-tale, skrevet for boka", tekst: `Kjære alle sammen.

Jeg har fått tre minutter, så jeg bruker det første på dere som står bakerst og ikke hører. Hei!

I fjor gikk jeg innom en kiosk på vei til toget. Han som sto der, spurte hva vi feirer. Jeg sa at vi feirer en grunnlov. Han spurte hva som står i den. Da måtte jeg si som sant er, at jeg ikke hadde lest den.

Så nå har jeg lest den. Den er ikke så lang. Det finnes en setning som sto der i 37 år, og som ikke står der nå. Den sa at jøder ikke fikk komme inn i landet. Folk som visste at det var galt, måtte prøve fire ganger før de fikk den vekk.

Jeg syns det er det fineste ved hele loven. Ikke at den var god i 1814. Men at den kunne bli bedre, og at noen gadd å prøve en fjerde gang.

Han i kiosken var på jobb i dag også. Jeg kjøpte en is og sa gratulerer med dagen. Han sa: «I like måte.» Det syns jeg vi skal feire også.

Gratulerer med dagen, også til dere bakerst.` },
      `### Skålen og stikket

En festtale er en egen sjanger. Den skal samle folk som allerede er samlet. Derfor er det lett å bli kjedelig, for alle i salen er enige på forhånd, og det er lett å bli upassende, for ingen kom for å krangle. Gode festtaler gjør gjerne to ting: De gir publikum det de ventet på, og så gir de dem *én* ting de ikke ventet på. Retorikerne kaller den første delen *decorum*, det som passer seg.

Begge talene over har et slikt stikk. Wergeland sier til en sal med festkledde studenter at friheten ikke er noe de eier, men noe de skylder. Eleven sier til en skoleplass full av flagg at loven de feirer, en gang var urettferdig. Begge legger stikket i midten, etter at de har fått folk med seg, og begge slutter vennlig.

Prøv å ta bort stikket fra hver av talene og les det som er igjen. Da ser du hva det betyr for resten.`,
      `### Tre ting å se etter

**Hvem er «vi»?** Wergeland sier *Brødre* og *os*. Eleven begynner med dem som ikke hører. Begge velger hvem som er med, og begge valgene sier noe om tida.

**Hva skal tilhøreren kjenne?** Hos Wergeland er det stolthet og ansvar. Hos eleven er det litt skam, litt humor og så noe som ligner stolthet likevel.

**Hva blir ikke sagt?** Wergeland nevner ikke forbudet mot jøder i 1835. Fire år seinere sendte han inn forslaget om å fjerne det. Vi vet ikke om han tenkte på det da han sto der. Men vi vet at det sto i loven han hyllet.`,
      `En rask kontroll før oppgavene. Kan du svare på disse uten å bla?

- Hva er forskjellen på et publikum og et *retorisk* publikum?
- Hvorfor er en gammel tekst sjelden «dårlig» bare fordi den virker sterk eller rar i dag?
- Hva er en eufemisme, og hvordan avslører du den?
- Hvordan kan et dikt være et argument?`
    ], oppg: [
      { grad: 1, sp: `Hva mener Wergeland med at friheten *«nedfalder ikke over de Sovende»*?`, svar: `At frihet ikke kommer av seg selv. Man må anstrenge seg for den, og de som «sover», altså ikke bryr seg, får den ikke eller mister den.` },
      { grad: 2, sp: `Finn ett språklig bilde i hver av de to talene, og forklar hva det gjør.`, svar: `Wergeland: Friheten er «en ung Moder» som går blant barna sine. Det gjør tilhørerne til søsken og friheten til noe de må ta vare på. Eleven har få bilder, men siste rad blir et bilde på dem som ikke er med, og kiosken blir et bilde på hvem som arbeider mens andre feirer.` },
      { grad: 3, sp: `Forklar hvordan eleven bygger etos. Vis til to steder.`, svar: `Taleren innrømmer å ikke ha lest Grunnloven og gjør noe med det («Så nå har jeg lest den»). Det gir troverdighet fordi det er ærlig. Taleren henvender seg også til dem bakerst, både i begynnelsen og i slutten, og viser dermed omtanke for publikum.` },
      { grad: 4, sp: `Skriv en retorisk analyse på 200 ord av *én* av talene. Begynn med situasjonen, velg to virkemidler, og vurder til slutt om talen passet til øyeblikket.`, svar: `En god analyse knytter hvert virkemiddel til situasjonen. For Wergeland: Tiltalen «Brødre» og familiebildet samler studentene, og kontrasten mellom meteoren og arbeidet gjør arven til et ansvar. Høystemt språk var ventet i 1835. For eleven: Humor og en hverdagslig scene passer til tre minutter på en skoleplass, og den ene setningen om 1814 gir talen tyngde. Innvending: Noen kan synes at det er feil dag å snakke om skammen. Andre vil si at det nettopp er dagen.` },
      { grad: 5, sp: `Skriv din egen tale på tre minutter (omtrent 350 ord) til en dag folk pleier å feire. Ta med én ting som vanligvis ikke blir sagt. Legg ved en kommentar på 100 ord om den retoriske situasjonen.`, svar: `Vurder om talen er laget for øret: korte setninger, gjentakelse, en slutt som går tilbake til starten. Det usagte bør komme et sted der publikum allerede er på din side, ikke i første setning. Kommentaren bør si hvem som er det retoriske publikummet, hva de venter, og hvilken risiko du tok.` }
    ] }
  ],
  sam: ["Spør hva teksten skulle få til, og hvem som kunne gjøre noe med problemet.", "Forbudet mot jøder sto i Grunnloven fra 1814 til 1851. Det ble strøket etter flere forsøk.", "Et dikt kan argumentere. Patos kan bære et resonnement.", "Det en gammel tekst ikke sier, var enten selvsagt eller farlig.", "En eufemisme er et pent ord for noe stygt. Bytt den ut med det som konkret skjer."],
  samf: kjede12("Slik leser du en gammel sakprosatekst", [["Problem", "Hva var|galt?", ROD12], ["Publikum", "Hvem kunne|handle?", BLA12], ["Grep", "Hvilke ord|valgte de?", OKER12], ["Virkning", "Hva skjedde,|nå og seinere?", GRO12]])
}]]);
}
