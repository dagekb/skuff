/* Norsk VG3, kapittel 9: minoritetsspråk og språkkontakt (l13-minoritet, l13-sprakkontakt). Se merknaden øverst i norsk-13.js. */
{
const { BLA13, OKER13, ROD13, GRO13, LIL13, GRA13, SV13, nn, p13, r13, c13, t13, ark13, merk13, kjede13, tid13, dor13, dorkort13 } = BOKER["norsk-13"].v;

// Ordfamilien til dør
const slekt13 = (() => { const O = [["norrønt dyrr", "dør", BLA13], ["engelsk", "door", BLA13], ["tysk", "Tür", BLA13], ["gresk", "thyra", OKER13], ["russisk", "dver", GRO13], ["latin", "foris", ROD13]];
  let s = r13(220, 8, 200, 48, SV13, 5) + t13(320, 38, "samme urgamle ord", { s: 18, v: 700, f: "#fff" });
  O.forEach(([a, b, f], i) => { const x = 58 + i * 105; s += p13(`M320 56 L${x} 104`, "none", "var(--mut)", 1.8) + r13(x - 48, 104, 96, 60, f, 5) + t13(x, 128, b, { s: 21, v: 700, f: "#fff" }) + t13(x, 152, a, { s: 14.5, f: "#fff" }); });
  s += p13("M583 164 V196", "none", ROD13, 2.4) + p13("M577 188 L583 198 L589 188", "none", ROD13, 2.4) + t13(630, 218, "foris «utenfor døra» → foreign", { s: 18, v: 700, a: "end" });
  s += r13(20, 236, 150, 44, LIL13, 5) + t13(95, 265, "uksa", { s: 21, v: 700, f: "#fff" }) + t13(184, 265, "nordsamisk: en annen språkfamilie", { s: 18, a: "start" });
  return ark13(640, 288, s, "Ordet dør og slektningene: norrønt dyrr, engelsk door, tysk Tür, gresk thyra, russisk dver og latin foris. Fra foris i betydningen utenfor døra kommer engelsk foreign. Nordsamisk uksa hører til en annen språkfamilie.", 620); })();

(BOKER["norsk-13"].mer = [...(BOKER["norsk-13"].mer || []), () => [{ navn: "Uksa", f: dor13(9), laer: ["å gjøre rede for språkene i Norge og hvilken status de har", "å forklare fornorsking, språkbytte og revitalisering", "å skille lånord, avløserord, kodeveksling og pidgin", "å lese en gammel instruks kritisk"],
  inn: [`*Uksa* er nordsamisk og betyr dør. I gammel samisk tro bor det en kvinne ved den, *Uksáhkká*, dørkona. Hun vokter det som går ut og inn, og hun tar seg av mor og barn etter fødselen.

Det er en uvanlig dørvakt. Hos Kafka vokter mannen døra mot den som vil inn. Uksáhkká vokter for den som nettopp er kommet.`,
    { f: dorkort13(9, "Skoledøra", [["Verket", "instruksen fra 1898, i 9C"], ["Vil gjennom", "barn som måtte"], ["Nøkkelen", "norsk"], ["Du står", "i gangen, der språket ble hengt igjen"]]), t: "Det niende dørkortet." },
    `Dette kapitlet handler om hvem som har fått snakke, og om ord som reiser. I kapittel 4 så du dialekter forandre seg uten at noen hadde bestemt det. Her ser du også språk som ble presset ut med vilje.`],
  del: [
    { navn: "Hvor mange språk er norske?", ferd: ["l13-minoritet"], km: "KM14241", inn: [
      `Norsk er hovedspråket i Norge. Det er ikke det eneste. Språkloven, som gjelder fra 2022, sier at samiske språk er *urfolksspråk*, og at kvensk, romani og romanes er *nasjonale minoritetsspråk*. Norsk tegnspråk er det nasjonale tegnspråket.`,
      { tab: [["Status", "Språk", "Hvem"], ["Urfolksspråk", "nordsamisk, lulesamisk, sørsamisk, pitesamisk, skoltesamisk", "samer"], ["Nasjonale minoritetsspråk", "kvensk, romani, romanes", "kvener/norskfinner, romanifolket/tatere, rom"], ["Nasjonalt tegnspråk", "norsk tegnspråk", "døve og andre tegnspråklige"], ["Nordiske språk", "svensk, dansk, færøysk, islandsk", "alle kan bruke svensk eller dansk til det offentlige"], ["Nyere innvandrerspråk", "polsk, urdu, tamil, tyrkisk, vietnamesisk og mange flere", "familier fra hele verden"]], t: "Språk i Norge etter status. Nord-, lule- og sørsamisk er offisielle språk." },
      `Et *urfolk* er et folk som levde i området før dagens statsgrenser ble trukket, og som har tatt vare på noe av sin egen kultur. En *nasjonal minoritet* har lang tilknytning til landet. Folkegruppene har ofte flere navn, og ikke alle liker de samme. Bruk det navnet folk selv bruker.

### Tell til tre

Språkslektskap har ingenting med statsgrenser å gjøre. Tall røper mye, for de lånes sjelden.`,
      { tab: [["Språk", "1", "2", "3", "Språkfamilie"], ["norsk", "en", "to", "tre", "indoeuropeisk"], ["hindi", "ek", "do", "tin", "indoeuropeisk"], ["romanes", "jekh", "duj", "trin", "indoeuropeisk"], ["kvensk", "yksi", "kaksi", "kolme", "uralsk"], ["nordsamisk", "okta", "guokte", "golbma", "uralsk"]], t: "Romani og romanes har røtter i India. Samisk og kvensk er i slekt med finsk." },
      `Noen nordsamiske ord det er fint å kunne: *beana* (hund), *guolli* (fisk), *beaivi* (sol eller dag), *čáhci* (vann), *muohta* (snø), *áhčči* (far), *eadni* (mor), *mun* (jeg), *bures* (hei) og *giitu* (takk).

### Fornorskingen

Fra omkring 1850 førte staten en politikk der samer og kvener skulle bli norske. Den kalles *fornorsking*, og virkemiddelet var først og fremst skolen. Lærere i nord kunne få ekstra lønn av et eget fond, Finnefondet, som fantes fra 1851 til 1921. I 1898 kom instruksen du skal lese i 9C. Mellom 1900 og 1940 bygde staten 50 skoleinternater i Finnmark. Der bodde barn langt fra dem de snakket språket med. En lov fra 1902 krevde at den som skulle kjøpe statens jord i Finnmark, brukte norsk til daglig.

Begrunnelsen var blandet. Noen mente at norsk ga barna muligheter. Andre fryktet for grensen i nord eller trodde at noen folk sto over andre. Resultatet for mange familier var *språkbytte*: Besteforeldrene snakket samisk eller kvensk, foreldrene kunne begge språkene, og barna fikk bare norsk. Mange foreldre valgte det for å skåne barna mot skammen de selv hadde kjent. Da forsvinner et språk på tre generasjoner uten at noen i familien har villet det.`,
      { f: tid13(1840, 2030, [[1851, "1851|Finnefondet", ROD13, 1, 8], [1898, "1898|instruksen", ROD13, -1, 0], [1963, "1963|ute av bruk", GRA13, 1, -26], [1987, "1987|sameloven", GRO13, -1, -30], [1989, "1989|Sametinget", GRO13, 1, -2], [2005, "2005|kvensk|eget språk", BLA13, -1, 16], [2022, "2022|språkloven", OKER13, 1, 8]], { alt: "Tidslinje: 1851 Finnefondet, 1898 instruksen, 1963 instruksen ute av bruk, 1987 sameloven, 1989 Sametinget, 2005 kvensk anerkjent som eget språk, 2022 språkloven trer i kraft.", h: 220, m: 106 }), t: "Fra fornorsking til språklov." },
      `### Tilbake til språket

*Revitalisering* er arbeidet med å få et språk i bruk igjen. En barnehage kan bruke bare sørsamisk hele dagen. Voksne går på kurs i språket besteforeldrene lot være å snakke. Stedsnavn kommer opp på skilt. Stortinget vedtok sameloven i 1987, og Sametinget ble åpnet i 1989. I 2024 behandlet Stortinget rapporten fra Sannhets- og forsoningskommisjonen og ba om unnskyldning for sin rolle i fornorskingen av samer, kvener/norskfinner og skogfinner.

Å være *tospråklig* er ikke et tegn på at et språk er i ferd med å forsvinne. Det er bare et problem når det ene språket ikke har noe sted å være.

### Språk eller dialekt?

Hvor går grensa mellom et språk og en dialekt? Norsk og svensk er to språk, men en nordmann og en svenske forstår hverandre stort sett. Kvensk ligner på finsk, og lenge var det mange som regnet det som en finsk dialekt. Så ble det bestemt at det er noe annet. Resonnementet er verdt å følge ledd for ledd.`,
      { eks: `Er kvensk et eget språk?`, los: ["*Det som taler imot:* Kvensk og finsk har samme opphav og mye felles grammatikk. Setter du dem ved siden av hverandre, ser du slektskapet med en gang.", "*Det som taler for:* Kvensk har lang historie i Norge og har utviklet seg i en annen retning enn finsk i Finland. En bil heter *piili* på kvensk og *auto* på finsk. Et sykehus er *siukhuusi* på kvensk. En kven og en finne kan ha vansker med å forstå hverandre når de snakker om moderne liv.", "*Vedtaket:* I 2005 bestemte regjeringen at kvensk er et eget språk. Siden er det kommet en skriftnorm og en grammatikk.", "*Konklusjonen:* «Likhet alene avgjør ikke hva som er et språk. Historie, bruk og politikk teller også. Kvensk er et eget språk fordi det har utviklet seg for seg selv, og fordi det er anerkjent som det.»"] },
      `### Litteratur på samisk og kvensk

Johan Turi skrev den første boka på samisk av en same, *Muitalus sámiid birra* (1910), en fortelling om samene. Han ville at myndighetene skulle forstå. Den første romanen på samisk kom i 1912 og var skrevet av læreren Anders Larsen. *Nils-Aslak Valkeapää* (1943–2001) var forfatter, joiker og billedkunstner. For *Beaivi, áhčážan* («Solen, min far») fikk han Nordisk råds litteraturpris i 1991, som første samiske forfatter. Boka blander dikt og gamle fotografier av samer, bilder som ofte var tatt av andre til andre formål. Hos ham blir de et familiealbum. *Rawdna Carita Eira* skriver på både nordsamisk og norsk. Debutsamlingen fra 2011 har to titler på omslaget, *ruohta muzetbeallji ruohta* og *løp svartøre løp*. Hvilket av dem er originalen? Kanskje er det spørsmålet som er feil. *Alf Nilsen-Børsskog* (1928–2014) fra Børselv ga ut bøker på kvensk fra 2004 og var viktig for at språket fikk en skriftnorm.` ],
      oppg: [
        { grad: 2, sp: `Hvilket begrep passer? a) Et teater setter opp stykker på kvensk for første gang på femti år. b) Farfar snakket sørsamisk, far forstår det, og Even kan bare telle til tre. c) Sana snakker punjabi hjemme og norsk på jobben.`, svar: `a) revitalisering b) språkbytte c) tospråklighet` },
        { grad: 3, sp: `Bruk talltabellen til å forklare for en på 8. trinn at romanes og norsk er i slekt, mens nordsamisk ikke er det. Skriv 80–120 ord.`, svar: `Vis at *tre* og *trin*, *to* og *duj* ligner, og at hindi har samme mønster. *Golbma* ligner derimot på kvensk *kolme*. Husk en liten advarsel: Tre ord er et hint, ikke et bevis. Språkforskere sammenligner hundrevis av ord og lydene i dem.` },
        { grad: 4, sp: `Mange foreldre valgte selv å snakke norsk til barna. Drøft om språkbytte da kan kalles frivillig. Bruk begrepene *status*, *skam* og *domene*.`, svar: `Et godt svar viser at valget ble tatt innenfor rammer andre hadde laget. Språket hadde lav status og var stengt ute fra skole, kirke og kontor (domener). Å skåne barna var kjærlighet, og virkningen var likevel tap. Unngå å gjøre foreldrene til skurker eller viljeløse.` },
        { grad: 5, sp: `Forbered et foredrag på tre minutter om ett minoritetsspråk i Norge. Finn minst to kilder, og ta med ett ord på språket, ett årstall og ett spørsmål du ikke fikk svar på.`, svar: `Gode kilder: Store norske leksikon, Språkrådet, Kvensk institutt, Sametinget. Vurder deg selv: Er tall og år sjekket i to kilder? Sier du riktig navn på folkegruppen? Snakker du om et levende språk, ikke bare om historie?` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Ord på reise", ferd: ["l13-sprakkontakt"], km: "KM14241", inn: [
      `Slå opp *dør* i en ordbok, og du finner en stor familie.`,
      { f: slekt13, t: "Dør er et arveord. Det har vært med oss hele tida." },
      `På latin betydde *foris* «utenfor døra». Derfra kommer det engelske *foreign*. Den fremmede er altså den som står utenfor. Men ordene går begge veier. Det norrøne *vindauga*, vindøye, ble til *window* på engelsk. Vi ga dem et vindu, og de ga oss *jobb*.

### Lånord og avløserord

Et *lånord* er hentet fra et annet språk og brukt så lenge at det føyer seg etter våre regler. *Sjåfør* er fransk med norsk skrivemåte. *Teip* bøyes teipen, teiper. *Herre*, *betale* og *begynne* kom fra tysk i middelalderen, og ingen merker det lenger. Et *avløserord* er et norsk ord som skal ta plassen til et utenlandsk. Noen vinner, og noen taper.`,
      { tab: [["Engelsk", "Avløserord", "Engelsk", "Avløserord"], ["hashtag", "emneknagg", "brain drain", "hjerneflukt"], ["touchscreen", "berøringsskjerm", "cloud", "nettsky"], ["screenshot", "skjermbilde", "crowdfunding", "folkefinansiering"], ["update", "oppdatering", "smartwatch", "smartklokke"], ["tablet", "nettbrett", "", ""]], t: "Ni avløserord. Hvilke bruker du?" },
      nn(`Her er ein tekst som tek ordspørsmålet inn på kjøkenet.`),
      { les: "Gjester", tekst: nn(`Eg et frukost som om språket mitt var norsk. Te kom frå Kina, sukker frå arabisk, og sjokoladen på brødskiva har namn frå Mexico. Sofaen er arabisk. Vindauget er så norsk at engelskmennene lånte det.

Så kjem bror min ned og seier at øvinga er cancelled. Eg blir irritert. Kvifor det? Han gjer det same som oldefar, som sa adjø, og tippoldemor, som drøymde om å bli gift med ein sjåfør. Eit lånord er ein gjest vi har slutta å leggje merke til.

Men éin ting uroar meg. Når far kjem heim, spør eg kva han har gjort på jobben. Han byrjar på norsk og endar på engelsk. Etter kvart har eg slutta å spørje, og han har slutta å svare. Då har vi ikkje fått ein gjest. Då har eit heilt rom flytta ut.`), av: "Skriven for boka" },
      `Det siste avsnittet beskriver *domenetap*. Et språk mister et *domene*, et område der det pleide å bli brukt. Når forskning, spill eller arbeid bare foregår på engelsk, slutter vi å lage norske ord for det. Et lånord utvider språket. Et domenetap krymper det. Skillet er viktig når du drøfter påvirkning fra engelsk, for mange blander dem.

### To språk i én setning

*Kodeveksling* er å skifte språk i samme samtale eller setning: «Jeg kommer snart, but don’t wait for me.» Den som gjør det, må kunne begge språkene. Kodeveksling har funksjoner. Den kan sitere noen, vise nærhet eller skille mellom lek og alvor. Når Anjali går fra tamil til norsk ved middagsbordet, kan det være fordi skoledagen skjedde på norsk.

*Multietnolekt* er noe annet. Det er en måte å snakke norsk på, med trekk som «I går jeg så ham» der standardnorsk har «I går så jeg ham». Du møtte den i kapittel 4 og hos Shakar i kapittel 8. Den viser hvem man hører sammen med. Den sier ikke at noen mangler norskkunnskaper.

### Et språk uten barn

Fra omkring 1740 til 1917 kom russiske skip til Nord-Norge hver sommer med mel og dro hjem med fisk. Folk som ikke hadde noe språk felles, laget ett: *russenorsk*. Det kalles også *moja på tvoja*, av de russiske ordene for *min* og *din*. Omkring 400 ord er kjent, og de fleste handler om kjøp og salg. *På* gjorde jobben til nesten alle preposisjonene.

Et slikt hjelpespråk heter *pidgin*. Det har få ord og enkel grammatikk, og det er ingens morsmål. Da handelen stoppet, forsvant språket. Ingen barn hadde lært det av foreldrene sine.

Sammenlign med nordsamisk. Der er det barna som avgjør om språket lever. Et språk dør ikke når den siste taler det, men når den nest siste blir borte, for da er det ingen å snakke med.`,
      { eks: `Skriv et drøftende avsnitt: Er engelsk en trussel mot norsk?`, los: ["*Del spørsmålet:* Handler det om enkeltord eller om hele områder? Uten det skillet blir svaret *både og*.", "*Finn det som taler mot:* Lånord som *teip* og *jobb* bøyes på norsk og har gjort ordforrådet større.", "*Finn det som taler for:* Når fagfolk bare lærer ordene på engelsk, får andre ikke være med i samtalen.", "*Skriv:* «Engelske ord i norsk er neppe en trussel i seg selv. *Teip* og *jobb* bøyes som andre norske ord, og ingen savner dem de erstattet. Det er mer alvorlig når et helt område skifter språk. Kan ingeniøren ikke lenger forklare faren sin på norsk hva hun gjør på jobben, er det ikke et ord som mangler, men et rom. Da har norsk mistet et domene. Trusselen ligger altså mindre i det vi låner, enn i det vi slutter å bruke.»", "*Kontroller:* Avsnittet nevner et fenomen for hver side, skiller mellom dem og lander på et svar. Ordet *trussel* er ikke bare gjentatt. Det er gjort mindre og mer nøyaktig."] },
      { regel: `*Lånord*: ett ord kommer inn. *Kodeveksling*: én person skifter språk. *Multietnolekt*: en gruppe får sin egen norsk. *Pidgin*: to grupper lager et nødspråk. *Domenetap*: et språk mister et område.`, navn: "Fem ord for språkkontakt" } ],
      oppg: [
        { grad: 2, sp: `Finn riktig begrep: a) En russisk skipper og en fisker fra Vardø avtaler prisen på et språk ingen av dem snakker hjemme. b) Emneknagg. c) En doktorgrad i fysikk som ingen kan forklare på norsk. d) «Mamma sa ‘yalla’, så vi gikk.»`, svar: `a) pidgin b) avløserord c) domenetap d) kodeveksling i form av et sitat. Er *yalla* fast i språket til en gruppe, kan det også regnes som et trekk ved multietnolekt.` },
        { grad: 3, sp: `Hva mener teksten «Gjester» med «eit heilt rom flytta ut»? Forklar bildet, og si hvor i teksten holdningen til fortelleren snur.`, svar: `Huset er språket. Et lånord er en gjest i et rom, et domenetap er at rommet forsvinner. Vendepunktet er «Men éin ting uroar meg». Før det er fortelleren selvironisk og avslappet, etterpå alvorlig. At de slutter å spørre og svare, viser at tapet også gjelder forholdet mellom dem.` },
        { grad: 4, sp: nn(`Skriv eit svar til bror min i «Gjester» på nynorsk, 150–200 ord. Bruk minst tre fagord, og ta stilling til om *cancelled* er eit problem.`), svar: nn(`Eit godt svar skil mellom lånord, kodeveksling og domenetap. *Cancelled* er eitt ord og kan bytast ut med *avlyst*. Problemet oppstår først når heile samtalar blir flytta over. Sjekk at du held deg til anten *bli* eller *verte*, og at *ikkje*, *noko* og *kva* er på plass.`) },
        { grad: 5, sp: `Samle ti lånord eller engelske uttrykk du hører i løpet av en dag. Lag en tabell med ordet, situasjonen og et mulig norsk ord. Skriv 200 ord om hva materialet ditt kan si noe om, og hva det ikke kan si noe om.`, svar: `Vurder om du har skrevet ned hvem som sa ordet og hvor, om du skiller mellom lånord og kodeveksling, og om du tar forbehold: Ti ord fra én dag viser ikke en utvikling i språket. De viser hva du la merke til.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Test deg selv: Instruksen", km: "KM14241 KM14242", inn: [
      `Den 18. april 1898 sendte Kirke- og undervisningsdepartementet ut en instruks til lærere i nord. Den er oppkalt etter kirkeministeren og kalles gjerne Wexelsenplakaten. Den gjaldt på papiret til 1963. *Lappisk* er en eldre betegnelse på samisk, som mange oppfatter som nedsettende. Den står her fordi den sto der.`,
      { les: "Fra instruksen, § 3", tekst: `Skolens undervisning foregaar i det norske sprog. Det lappiske eller kvænske sprog bruges kun som hjælpemiddel til at forklare, hvad der er uforstaaeligt for børnene.`, av: "Kirke- og undervisningsdepartementet, 1898, etter norgeshistorie.no" },
      { les: "Fra § 4", tekst: `Selv om i en kreds flerheden af børnene ikke forstaar norsk, maa læreren dog altid have de ovenfor givne bestemmelser for øie og saaledes lade sig det være magtpaaliggende, at det lappiske eller kvænske sprog ikke bruges i videre udstrækning, end forholdene gjør uomgjængelig fornødent.` },
      { les: "Fra § 12", tekst: `Læreren skal nøie iagttage, at han altid under omgang og samtaler med børnene udenfor undervisningstimerne følger den samme hovedregel, som ved nærværende instruks § 3 er fastsat for undervisningen, og saaledes bruger væsentlig det norske sprog som meddelelsesmiddel. Tillige bør han, saa ofte leilighet gives, forestille de ældre og navnlig de forældre, hvis børn han underviser, vigtigheden af at kunne tale og læse norsk.` },
      `*Flerheden*: flertallet. *Magtpaaliggende*: svært viktig. *Uomgjængelig fornødent*: helt nødvendig. *Iagttage*: passe på. *Forestille*: gjøre klart for. *Navnlig*: særlig.

### Å lese en regel

En instruks er sakprosa med makt. Den forteller ikke hvordan verden er, men hvordan den skal bli. Likevel har den både stil, bilder og et syn på menneskene den handler om. Noen spørsmål hjelper deg å finne dem.

- *Hvem snakker, og hvem blir snakket om?* Hvem får aldri ordet?
- *Hvilke verb brukes?* Skill mellom *skal*, *maa*, *bør* og *kan*.
- *Hva kalles tingene?* Se på ordet *hjælpemiddel*. Hva er et morsmål når det blir et hjelpemiddel?
- *Hvor langt går regelen?* Følg den fra timen til friminuttet og hjem til kjøkkenbordet.
- *Hva står det ikke noe om?* En tekst kan være høflig og tie om det viktigste.

### Å lese med historien i hånda

Prøv å holde to tanker samtidig. Du skal forstå hvorfor teksten virket fornuftig på dem som skrev den, og du skal se hva den gjorde. En forklaring er ikke et forsvar. Lærerne var heller ikke like. Noen fulgte reglene til punkt og prikke, og andre lot være.

Vær også nøyaktig. Mange tror at instruksen forbød samisk. Det gjør den ikke med rene ord. Den tillater samisk og kvensk der det er «uomgjængelig fornødent». Historikere mener likevel at virkningen var at norsk ble det eneste undervisningsspråket nesten overalt. Skillet mellom det en tekst *sier*, og det den *gjør*, er kanskje det viktigste du kan ta med deg fra retorikken.

### Svarene som kom

Instruksen ble ikke stående uten svar. Avisa *Sagai Muittalægje*, «Nyhetsfortelleren», kom ut på samisk fra 1904 til 1912 og angrep fornorskingen. Samiske lærere, som selv var utdannet for å gjøre barna norske, var blant de skarpeste kritikerne. De hadde nøkkelen til begge språk og brukte den motsatt vei av det staten hadde tenkt.

### Når du skriver om en slik tekst

Gammelt embetsspråk kan se nøytralt ut fordi det er så tørt. Gi leseren hjelp. Si først hva slags tekst det er, hvem som sendte den, og hvem som skulle følge den. Forklar så ett eller to ordvalg grundig i stedet for å liste opp mange. Oversett det du siterer, til vanlig språk, men ikke gjør teksten verre enn den er. Den tåler godt å bli gjengitt korrekt. Bruk *samisk* når du skriver selv, og det gamle ordet bare i sitat.

Pass til slutt på tiden i verbene. Instruksen *sier* fremdeles det samme når vi leser den. Det den *gjorde*, hører til i fortid. Virkningene kan du ikke alltid plassere like trygt.`,
      { eks: `Analyser uttrykket «uomgjængelig fornødent» i § 4`, los: ["*Oversett først:* Samisk og kvensk skal ikke brukes mer enn det som er helt nødvendig.", "*Spør hvem som avgjør:* Teksten sier ikke når noe er nødvendig. Det må læreren finne ut selv, i hver eneste time.", "*Spør hva det gjør med mottakeren:* Den som er redd for å bryte regelen, bruker heller for lite enn for mye.", "*Skriv:* «Instruksen forbyr ikke samisk, men den gjør læreren ansvarlig hver gang språket blir brukt. ‘Uomgjængelig fornødent’ er et strengt uttrykk uten tydelig grense, og da er det tryggest å la være. Slik kan en tekst virke som et forbud uten å være det.»"] },
      { f: kjede13("Hvor langt rekker regelen?", [["Timen", "§ 3: norsk|er språket", BLA13], ["Friminuttet", "§ 12: også|utenfor timene", OKER13], ["Hjemmet", "§ 12: foreldrene|skal overtales", ROD13]]), t: "Tre rom i samme instruks." },
      { snakk: `Hva tror du et barn på sju år oppfattet av denne instruksen, som det aldri fikk lese?` } ],
      oppg: [
        { grad: 1, sp: `Når er det lov å bruke samisk og kvensk etter instruksen?`, svar: `Når noe er uforståelig for barna, og ikke mer enn det som er helt nødvendig.` },
        { grad: 2, sp: `Finn tre ord eller uttrykk som viser hvor viktig avsenderen synes regelen er.`, svar: `For eksempel *kun*, *altid*, *magtpaaliggende*, *uomgjængelig fornødent*, *skal nøie iagttage*.` },
        { grad: 3, sp: `Forklar den retoriske virkningen av å kalle et morsmål for et *hjælpemiddel*.`, svar: `Ordet gjør språket til et redskap som kan legges bort når jobben er gjort. For barna er det språket de tenker og trøstes på. Valget skjuler tapet og får regelen til å virke praktisk, ikke politisk.` },
        { grad: 4, sp: `Skriv et kortsvar på 200–300 ord: Gjør rede for formålet med instruksen, og forklar hvordan språket i den bidrar til å skape autoritet.`, svar: `Formål: å gjøre norsk til språket i skolen og helst også utenfor. Autoritet: paragrafer, avsender, påbud (*skal*, *maa*), tunge ord og ingen begrunnelse for barna. Et godt svar har korte sitater, bruker begreper som *avsender*, *mottaker*, *logos* og *etos*, og kommer raskt i gang.` },
        { grad: 5, sp: `Sammenlign instruksen med dette fra språkloven § 5: «Samiske språk og norsk er likeverdige språk.» Drøft hva en lov kan gjøre for et språk, og hva den ikke kan gjøre. Skriv 400–500 ord.`, svar: `Mulige punkter: Begge er korte og bestemte, men den ene snakker om *hjelpemiddel*, den andre om *likeverd*. En lov kan gi skilt, undervisning og penger og dermed status og domener. Den kan ikke alene få en bestefar til å begynne å snakke. Det tok tre generasjoner å miste språket. Vis at du vet forskjell på formell og reell likestilling.` }
      ] }
  ],
  sam: ["Samiske språk er urfolksspråk. Kvensk, romani og romanes er nasjonale minoritetsspråk.", "Fornorsking førte til språkbytte. Revitalisering er arbeidet med å få språket i bruk igjen.", "Lånord utvider et språk. Domenetap krymper det.", "Kodeveksling krever at man kan begge språkene.", "Spør både hva en tekst sier, og hva den gjør."],
  samf: kjede13("Språkbytte på tre generasjoner", [["Besteforeldre", "snakker|samisk", GRO13], ["Foreldre", "kan begge,|velger norsk", OKER13], ["Barn", "kan bare|norsk", GRA13]])
}]]);
}
