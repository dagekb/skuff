/* Norsk VG1, kapittel 2: Å overbevise (l11-appellformer, l11-talens-deler, l11-virkemidler, l11-retorisk-analyse, s11-retorisk-analyse). Folkemøtet onsdag 17. september.
   Talen til Elsa Laula er siste kapittel i «Inför lif eller död?» (1904), etter Litteraturbanken, oversatt og kortet ned til denne boka. Talene fra folkemøtet er skrevet til boka. */
{
const { under11, kjede11, BLA11, OKER11, ROD11, GRO11, LIL11, GRA11, KANT11, r11, p11, c11, t11, ark11, boks11, avsn11, merk11, avis11, skilt11, logg11 } = BOKER["norsk-11"].v;

const HENRY = `God kveld. For dem som ikke kjenner meg: Jeg heter Henry Mikkola, og jeg har vært i kjelleren hos de fleste av dere. Jeg var elektriker i 41 år. [1]

I 1866 kom tippoldefaren min over fjellet fra Tornedalen med kone, to barn og en øks. Han bygde den andre gården i vika. Han sa Leipälahti, og det gjorde barna hans også. På skolen lærte de at det het Brødvika. Slik lærte de at det fantes ett navn til å skrive og ett til å holde munn med. [2]

Nå står det to tomme linjer ved veien. Jeg mener at navnet vårt skal stå på den ene. [3]

Hvorfor? For det første fordi det er i bruk. Jeg sa det i dag, til kona mi, da vi kjørte hjemmefra. For det andre fordi et skilt er det eneste vi har som alle leser. Ingen leser protokollen i bygdelaget, Odd, ikke engang du. Og for det tredje fordi det koster kommunen to klistremerker. [4]

Noen sier at tre navn blir rotete. Jeg har skrudd på sikringsskap i 41 år. Et skap med bare én sikring er veldig oversiktlig. Men når den ryker, blir det mørkt i hele huset. [5]

Så jeg ber ikke om å få bytte navn på noen. Jeg ber ikke om å få ta ned noe. Jeg ber om én linje. Den er alt satt opp. Den er alt hvit. Den mangler bare noe. [6]

Takk for meg. Lyset i gangen blinker, forresten. Jeg ser på det før jeg går.`;
const ODD = `Jeg skal være kort, for det har Henry alt vært, og det kan jeg ikke la ham ha for seg selv.

Jeg har ledet bygdelaget i nitten år. Jeg har hengt opp juletreet og tatt det ned igjen, og jeg har kjørt sekretæren hjem hver gang. Jeg er glad i dette stedet. Det er derfor jeg er bekymret.

Vi er 212 igjen. Da jeg gikk på skolen, var vi 480. I tretti år har jeg prøvd å få folk til å føle at de hører sammen her, enten navnet deres slutter på -sen eller -kola. Vi har ett hus, ett lag og ett navn. Nå vil noen dele navnet i tre.

Jeg vet hva dere tenker: Det er ingen som deler noe, det blir bare lagt til. Men hør hva som skjer. I august snakket vi om taket på skolen. Nå snakker vi om hvem som er hva. Jeg har fått spørsmål i butikken om hvilken linje jeg hører til. Jeg har bodd her i 67 år, og ingen har spurt meg om det før.

Et navn kan være et tak. Alle får plass under det, også når de er uenige. Jeg er redd for hva som skjer den dagen vi skal ha hvert vårt.

Sett opp så mange navn dere vil på kartet, på gravsteinene og i sangboka. Men la det være ett sted vi alle svinger av fra veien.`;
const LAULA = `Mer og mer presser det spørsmålet seg fram: Hva skal vi gjøre nå? Vi kan ikke lenger stole på at folk utenfor saken skal bry seg så mye om vårt folks stilling at de vil verne om retten vår. Og med den beste vilje kan de det ikke. […] Da må lappen ta saken i sin egen hånd. På hvilken måte? spør mange. Det finnes ikke mer enn én. Og det er: en samlet lappisk forening. […]

Når vi står en og en, kan vi utrette lite eller ingenting. Sammen har vi likevel én interesse, og denne interessen må samles og bli en makt. […]

Til dere, unge menn og kvinner, vil jeg si et ord. Vårt folks framtid ligger i deres hender. Med deres kraft skal vårt folk og land holdes oppe. Sky ingen savn når det gjelder folket vårt og foreningsbåndet vi har tenkt oss! […] Derfor fram, brødre og søstre fra Jämtland, Väster- og Norrbotten, opp og virk for de undertrykte! Skaff dere all den dannelsen dere kan få, støtt de svake i kampen for tilværelsen, og tenk på framtidsmålet vårt!

Til dere, gamle, som er herdet av motgang og for tidlig utslitt av strevsomt arbeid: Slutt dere til foreningene våre i flokk. Ikke en eneste lapp må mangle i foreningen vår. Det er de undertrykte som skal føre sin egen sak fram i lyset, og det på en fullt verdig, parlamentarisk måte. […]

Med disse maningsordene til dere, brødre og søstre, slutter jeg. La nå handlingene kraftig følge disse ordene fra meg, lagt fram i en tid da lappens framtid synes truet fra alle kanter, og hans rett til den jorda der vi alle er født til å søke vårt utkomme, blir bestridt. […]

Med søsterlig hilsen
Elsa Laula`;
const etos11 = () => ark11(640, 268, r11(0, 30, 206, 190, "color-mix(in srgb," + GRA11 + " 14%,var(--kort))") + r11(217, 30, 206, 190, "color-mix(in srgb," + BLA11 + " 14%,var(--kort))") + r11(434, 30, 206, 190, "color-mix(in srgb," + GRO11 + " 14%,var(--kort))") + [["Før talen", 103, GRA11], ["Under talen", 320, BLA11], ["Etterpå", 537, GRO11]].map(([n, x, f]) => t11(x, 22, n, { s: 19, v: 700, f })).join("") + p11("M20 168C80 172 160 176 217 166C252 160 262 122 300 118C340 114 352 128 388 108C404 98 414 88 434 84C480 74 520 66 620 58", "none", ROD11, 5) +
  t11(112, 204, "«Han igjen»", { s: 17, v: 500 }) + t11(320, 204, "latter, tall, sikringer", { s: 17, v: 500 }) + t11(537, 204, "fikser lyset i gangen", { s: 17, v: 500 }) + [["innledende", 103], ["avledet", 320], ["endelig", 537]].map(([n, x]) => t11(x, 250, n + " etos", { s: 18, v: 700 })).join(""), "Tilliten til Henry Mikkola før, under og etter talen. Den er lav først, stiger mens han snakker og er høyest etterpå.", 600);
const tolv11 = () => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;max-width:680px;margin:0 auto;text-align:left">${[["Bilder", BLA11, "Noe blir vist som noe annet.", ["metafor", "simile", "personifikasjon, besjeling"]], ["Gjentakelser", OKER11, "Noe kommer igjen, eller settes ved siden av.", ["anafor", "allitterasjon", "kontrast"]], ["Forskyvninger", LIL11, "Ordene sier mer, mindre eller noe annet enn det som er ment.", ["hyperbol", "understatement", "eufemisme", "ironi", "oksymoron", "retorisk spørsmål"]]].map(([n, f, b, L]) => `<div style="border:2px solid ${f};border-radius:8px;overflow:hidden"><b style="display:block;background:${f};color:#fff;padding:5px 12px">${n}</b><div style="padding:8px 12px 10px;line-height:1.4"><p style="margin:0 0 .5em;font-size:.88em">${b}</p>${L.map(x => `<p style="margin:0;font-weight:600">${x}</p>`).join("")}</div></div>`).join("")}</div>`;

BOKER["norsk-11"].mer = [...(BOKER["norsk-11"].mer || []), () => [{ navn: "Å overbevise", f: skilt11(2), laer: ["å kjenne igjen etos, logos og patos, og se hvordan de arbeider sammen", "å bygge en tale i seks deler", "å forklare hva et virkemiddel gjør", "å skrive en retorisk analyse med fagspråk"],
  inn: [`Folkemøtet ble holdt på grendehuset i Brødvika en onsdag i september. Det var satt fram femti stoler, og da de var brukt opp, hentet folk bilputer. Kaffen kom i termoser med tape rundt, der det sto hvem som eide dem.

Selam satt på tredje rad med en opptaker og en notatblokk. Hun hadde vært på mange møter før, men da hadde hun vært ni år og sittet mellom moren og en saksbehandler. «Hva sier hun?» spurte moren. Og Selam hadde funnet ut hva damen sa, og så hva hun *mente*, og så hvordan man sier det på tigrinja til en som er redd.

Det var god trening, viste det seg. Å tolke er å høre etter to ganger.

«Skriv ned kva dei seier», hadde Magnhild sagt. «Og kva som skjer i salen når dei seier det.»`,
    `Dette kapitlet handler om det andre. Du kjenner etos, logos og patos fra før. Nå skal du bruke dem til å forklare hvorfor en elektriker med en lapp i lomma fikk en sal med seg, og hvorfor en kvinne på 26 år kunne skrive en tale i 1904 som fortsatt er til å bli rak i ryggen av.`],
  del: [
    { navn: "Tre veier inn", ferd: ["l11-appellformer"], km: "KM14226", inn: [
      `Ordfører Siv Pettersen åpnet. Hun hadde tatt med seg et ark, men så på det bare én gang.

> «Jeg er fra Straumneset, og jeg vet hva dere tenker om oss derfra. Men jeg har kjørt denne veien hver søndag i tolv år, for svigermoren min bor i det gule huset. Vi har fått inn 86 innspill. 51 av dem kommer fra folk som ikke bor her. I kveld vil jeg høre de andre. I august sto en gammel mann og så på skiltet da jeg kjørte forbi. Han sto der da jeg kjørte hjem også.»

Det er under åtti ord, og alle de tre **appellformene** er i bruk:`,
      { tab: [["Appellform", "Hva den bygger på", "I åpningen til Siv"], ["Etos", "Tilliten til den som snakker", "Hun innrømmer at hun er utenfra, og viser at hun likevel har rett til å snakke her."], ["Logos", "Fornuft: fakta, tall, sammenhenger", "86 innspill, 51 utenfra. Tallene begrunner hvorfor møtet holdes."], ["Patos", "Følelser", "Mannen som fortsatt sto der. Hun sier ikke hva hun følte."]], t: "Aristoteles delte måtene å overbevise på i disse tre, og delingen virker fortsatt etter mer enn 2300 år." },
      `### De arbeider sjelden alene

Det er lett å tro at oppgaven er å dele teksten i tre bunker. Men se på tallet 51. Det er logos. Samtidig er det et knep for etos, for nå vet salen at ordføreren er kommet for å høre på *dem*. Og det er litt patos også: De andre har snakket om oss uten å spørre.

Derfor bør du skrive at noe *bygger på* eller *virker som* en appellform, og si hvordan, i stedet for å si at det *er* den. «Tallet virker først og fremst som logos, men det styrker også etosen hennes, fordi …»

### Etos er en kurve

Den mest undervurderte av de tre er etos. Mange skriver at «taleren har etos fordi hun er lege», og lar det være med det. Men tilliten flytter seg mens noen snakker. Da Henry Mikkola gikk mot talerstolen, hørte Selam en på raden foran si «å nei, han igjen».`,
      { f: etos11(), t: "Tilliten til Henry, slik Selam noterte den. Talen hans får du i neste delkapittel." },
      `De tre delene av kurven har navn:

- **Innledende etos** er det salen tror om deg før du åpner munnen. Du styrer den lite. Henry hadde skrevet brev om det samme siden 1987, og folk var lei.
- **Avledet etos** er den tilliten du bygger mens du snakker: hvor godt du vet hva du snakker om, om du er rettferdig mot motstanderne, om du ser ut til å ville publikum vel.
- **Endelig etos** er det de sitter igjen med. Den blir den innledende etosen neste gang.

Aristoteles mente at avledet etos hviler på tre ting: klokskap, god karakter og velvilje. Oversatt til et folkemøte: Vet du hva du snakker om? Er du til å stole på? Vil du oss vel? Mangler én av dem, faller resten. En ekspert som forakter publikum, taper. Det gjør den snille som ikke har lest saken, også.

### Patos uten sukker

Patos har fått et dårlig rykte, som om følelser var juks. Det er de ikke. Hvis en skole legges ned, *er* det trist, og en tale som later som ingenting, er mindre sann enn en som sier det. Problemet er følelser som ikke har dekning i saken.

En god regel er å vise det som vekker følelsen, og la være å sette navn på den. «Han sto der da jeg kjørte hjem også» virker. «Det var så utrolig rørende å se hvor mye dette betyr for ham» virker dårligere, for nå har taleren tatt følelsen fra oss og kjent den selv.`,
      { regel: "Sett ikke bare navn på appellformen. Si hva i teksten som bygger tillit, begrunner eller vekker følelser, hva det gjør med mottakeren, og hvordan det virker sammen med resten.", navn: "Etos, logos og patos i en analyse" },
      { feil: "«Taleren bruker etos ved å si at hun har kjørt veien i tolv år.»", rett: "«Ordføreren innrømmer at hun er utenfra, men viser at hun har kjørt veien hver søndag i tolv år. Dermed gjør hun en svakhet til en grunn til å høre på henne.»" },
      `### Når balansen er feil

En tale med bare logos blir en rapport. Folk nikker og glemmer den på vei ut. En tale med bare patos blir et rop, og dagen etter spør noen hva det egentlig var du ville. En tale med bare etos blir et selvportrett. Hva som er riktig blanding, kommer an på situasjonen. I en begravelse er tall et brudd på aptum. I et budsjettmøte er mangel på tall det.

Det er også forskjell på hvor i talen de gjør nytte for seg. Etos hører hjemme tidlig, for ingen tar imot tall fra en de ikke stoler på. Patos virker sterkest mot slutten, når saken er lagt fram og salen vet hva følelsen gjelder. Men det er en vane og ikke en lov, og i neste delkapittel hører du en mann som gjør det litt annerledes.`,
      { gjor: "Skriv tre setninger som skal overbevise klassen om det samme, for eksempel at timen bør begynne ti minutter seinere. La én bygge på etos, én på logos og én på patos. Les dem høyt i tilfeldig rekkefølge. Klarer de andre å høre hvilken som er hvilken? Hvilken virket best, og kom det an på hvem som leste?", navn: "Prøv selv" }
    ], oppg: [
      { grad: 3, sp: "«Jeg er fra Straumneset, og jeg vet hva dere tenker om oss derfra.» Hvorfor begynner ordføreren med noe som kan svekke henne? Bruk ordet *innledende etos*.", svar: "Hun vet at den innledende etosen er lav fordi hun kommer utenfra. Ved å si det høyt før noen andre gjør det, viser hun selvinnsikt, og salen slipper å sitte og tenke på det. Slik begynner hun å bygge avledet etos ut av nettopp det som var problemet." },
      { grad: 5, sp: "Finn et sted i åpningen til ordføreren der to appellformer virker samtidig. Forklar i tre–fire setninger hvordan de støtter hverandre.", svar: "For eksempel «51 av dem kommer fra folk som ikke bor her. I kveld vil jeg høre de andre.» Tallet er logos: Det begrunner at møtet trengs. Samtidig viser hun hvem hun er kommet for, og det bygger etos. Uten tallet ville «jeg vil høre dere» vært en vanlig floskel. Uten viljen til å høre ville tallet vært statistikk." }
    ], antall: [1, 1, 1, 1, 1] },

    { navn: "Talens seks deler", ferd: ["l11-talens-deler"], km: "KM14226 KM14225", inn: [
      `Henry kom opp på scenen, brettet ut en lapp, lette etter brillene, fant dem ikke og stakk lappen i lomma igjen.`,
      { les: "Én linje", av: "Henry Mikkola, tale på folkemøtet 17. september", tekst: HENRY.replace(/ \[\d\]/g, "") },
      `Etterpå var det helt stille, og så klappet noen bakerst, og så klappet mange. Odd klappet også, tre ganger, som man gjør når motstanderen har scoret pent.

Siden antikken har det vært vanlig å dele en tale i seks deler. Latinske navn henger ennå ved dem, og du kommer til å møte dem i fagtekster. Slik fordeler de seg i talen til Henry:`,
      { tab: [["Del", "Jobben", "Hos Henry"], ["1 Innledning (exordium)", "Få salen til å ville høre", "En spøk om kjellere og 41 år i yrket"], ["2 Saks\u00adframstilling (narratio)", "Fortelle hva saken gjelder", "Fra 1866 til skolen"], ["3 Påstand (propositio)", "Si hva du mener", "«… skal stå på den ene.»"], ["4 Argumen\u00adtasjon (argumentatio)", "Begrunne", "I bruk, leses av alle, billig"], ["5 Tilbake\u00advisning (refutatio)", "Møte innvendingen", "Sikringsskapet"], ["6 Avslutning (peroratio)", "Samle, og gi salen noe å gå hjem med", "«Den mangler bare noe.»"]], t: "De seks delene. I korte taler er noen av dem bare én setning." },
      `### Rekkefølgen er en tanke

Hvorfor akkurat denne rekkefølgen? Fordi den følger spørsmålene som dukker opp i hodet på en som lytter. *Hvem er du? Hva er det dere snakker om? Hva vil du? Hvorfor det? Ja, men hva med …? Hva skal jeg huske?* Den som svarer på dem før de er stilt, virker klok uten å si det.

Prøv å flytte på delene. Hadde Henry begynt med påstanden, «Navnet Leipälahti skal på skiltet!», hadde halve salen bestemt seg før han kom til 1866. Hadde han tatt tilbakevisningen til slutt, ville det siste folk hørte, vært *motstandernes* argument. Slik kan du bruke talens deler i en analyse: Ikke list dem opp, men spør hva som ville skjedd hvis noe sto et annet sted eller manglet.

Ofte mangler noe. Mange taler hopper over tilbakevisningen, og da sitter motstanderne og tenker på innvendingen sin gjennom hele avslutningen. Andre har en saksframstilling så lang at påstanden drukner. Henry bruker fem setninger på 159 år.

### Kjennetegn du kan se etter

Du finner delene ved å se på hva slags setninger de er laget av. Årstall, «da» og «så» peker mot saksframstilling. «Jeg mener», «vi må» og «skal» peker mot påstand. «For det første» og «fordi» hører til argumentasjonen. «Noen sier» og «jeg vet hva dere tenker» innleder nesten alltid en tilbakevisning. Når setningene blir korte og gjentar seg, er du framme ved avslutningen.

### Fra tanke til talerstol

Retorikerne i antikken delte også arbeidet *før* talen, i fem faser. De passer like godt på en muntlig framføring på VG1:`,
      { f: kjede11("De fem arbeidsfasene", [["Inventio", "finne stoff", BLA11], ["Dispositio", "ordne det", BLA11], ["Elocutio", "finne ordene", OKER11], ["Memoria", "lære det", GRO11], ["Actio", "framføre", ROD11]]), t: "Fasene kommer i denne rekkefølgen, men du går ofte tilbake. Når du øver høyt, oppdager du setninger som må skrives om." },
      `Selam spurte Henry etterpå hvordan han hadde forberedt seg.

«Jeg skrev seks sider», sa han. «Så leste jeg dem for kona. Hun sovnet på side to. Da strøk jeg alt hun hadde sovet gjennom.»

Det er inventio og elocutio på en gang. Så hadde han delt det som var igjen, i seks biter og lært seg den første setningen i hver bit. Da han ikke fant brillene, hadde han likevel seks knagger å henge talen på. **Memoria** handler altså mindre om pugging enn om orden. Husker du rekkefølgen på tankene, kommer ordene.

**Actio** er stemme, blikk, pauser og kropp. Henry er ingen skuespiller, men han gjorde én ting som virket. Etter «den mangler bare noe» sa han ingenting på fire sekunder. Selam telte. Det er lenge i en sal, og alle rakk å se den tomme linja for seg.`,
      { regel: "Innledning, saksframstilling, påstand, argumentasjon, tilbakevisning og avslutning. Spør ikke bare hvor delene er. Spør hva som ville skjedd hvis en av dem ble flyttet eller tatt bort.", navn: "Talens deler" },
      { tenk: "Etter avslutningen sier Henry: «Lyset i gangen blinker, forresten. Jeg ser på det før jeg går.» Hører det med til talen? Hva gjør setningene?", svar: "De står utenfor de seks delene, men de arbeider likevel. De viser at han er den han har sagt at han er: en som fikser ting for andre. Dermed styrker de den endelige etosen. De minner også litt om saken, for også her er det noe som mangler, og som kan ordnes uten bråk. Om han tenkte på det, vet vi ikke." },
      { gjor: "Lag disposisjonen til en tale på to minutter om saken i mappa di. Skriv bare én setning for hver av de seks delene. Lær deg de seks setningene, legg bort arket og hold talen for en annen. Hva manglet, og hva kom av seg selv?", navn: "Til mappa" }
    ], oppg: [
      { grad: 2, sp: "Hvilken av de seks delene er lengst i talen til Henry, og hvilken er kortest? Hva sier det om hva han regner som viktigst å få fram?", svar: "Saksframstillingen er lengst, nesten seksti ord, med argumentasjonen like bak. Påstanden er kortest, bare to setninger. Han regner med at påstanden er lett å forstå, og bruker plassen på å fortelle hvor navnet kommer fra, og hvorfor det bør stå der. Historien er altså like viktig for ham som grunnene." },
      { grad: 4, sp: "Henry svarer på innvendingen om rot med et bilde av et sikringsskap. Vurder tilbakevisningen: Er den god som argument, og virker den i salen? Det er to spørsmål.", svar: "*I salen* virker den godt: Den er morsom, den henger sammen med yrket hans, og alle ser det mørke huset for seg. *Som argument* er den svakere. Et skilt er ikke et sikringsskap, og han svarer egentlig ikke på om tre linjer er vanskeligere å lese i fart. En motstander kunne sagt at det finnes bedre svar, for eksempel at andre steder har slike skilt uten problemer." },
      { grad: 5, sp: "Ta bort saksframstillingen (alt om 1866) og la resten av Henrys tale stå. Hva mister den? Skriv et avsnitt på 80–120 ord.", svar: "Et godt svar viser at påstanden da kommer uten grunn: Salen får vite hva Henry vil, men ikke hvorfor det betyr noe. Navnet blir et ønske og ikke en arv. Bildet av «ett navn til å skrive og ett til å holde munn med» forsvinner også, og det er talens sterkeste patos. Den viser at navnet er blitt holdt utenfor før, slik at den tomme linja blir en sjanse til å rette opp noe. På den andre siden blir talen kortere og kommer raskere til saken, og argumentene om bruk og pris står seg uten historien." }
    ], antall: [1, 1, 1, 1, 1] },

    { navn: "Tolv grep, og hva de gjør", ferd: ["l11-virkemidler"], km: "KM14226 KM14229", inn: [
      `På bussen hjem fra folkemøtet skrev Selam ned setningene hun husket. Det var sju av dem. Hun hadde hørt på elleve talere i to timer. Hvorfor ble akkurat de sju sittende?

Et språklig **virkemiddel** er et valg som gir en bestemt virkning. Du har lært mange av dem på ungdomsskolen. Det finnes over hundre med navn, men du kommer langt med tolv, og de er lettere å huske når du sorterer dem etter hva de gjør:`,
      { f: tolv11(), t: "Tolv virkemidler i tre grupper. Gruppen sier hva slags spørsmål du skal stille." },
      `### Bilder

En **metafor** kaller noe for noe annet: *Et navn kan være et tak.* En **simile** sammenligner åpent, med *som* eller *lik*: *Linjene ser ut som et skjema noen har glemt å fylle ut.* **Besjeling** gir naturen menneskelige trekk (*fjorden holdt pusten*), og **personifikasjon** gjør en ting eller en idé til et helt menneske som handler (*Kommunen klødde seg i hodet*). Skillet mellom de to er ikke skarpt, og du kan bruke det ene ordet for begge.

Når du møter et bilde, spør: Hva er sammenlignet med hva, og **hva følger med på kjøpet?** Et tak beskytter, det er felles, og alle er under det samtidig. Men et tak bestemmer også hvor høyt det er under det. Bildet Odd valgte, sier mer enn han kanskje mente.

### Gjentakelser

**Anafor** er at setninger begynner likt: *Den er alt satt opp. Den er alt hvit.* **Allitterasjon** er at ord begynner på samme lyd: *med båt, bøtte og en bønn om bedre vær*. **Kontrast** setter to ting ved siden av hverandre: *ett navn til å skrive og ett til å holde munn med*.

Her er spørsmålet: **Hva får vekt?** Gjentakelser virker som en finger som banker i bordet på samme sted. Banker du overalt, hører ingen det.

### Forskyvninger

Den største gruppen sier noe annet enn det som er ment, og stoler på at vi skjønner det:

- **hyperbol:** en overdrivelse. *Den saken har ligget i kommunen siden istida.*
- **understatement:** en underdrivelse. *Han var ikke spesielt begeistret* (om en som gikk ut og smelte med døra).
- **eufemisme:** et pent ord for noe ubehagelig. *Tilbudet blir samlokalisert* betyr at skolen legges ned.
- **ironi:** å mene noe annet enn det man sier. *Så flott at vi fikk svar allerede etter ni år.*
- **oksymoron:** to ord som strider mot hverandre. *En øredøvende stillhet.*
- **retorisk spørsmål:** et spørsmål der svaret er gitt. *Hvem bryr seg?*

Spørsmålet nå er: **Hva må leseren vite for å forstå at det er ment slik?** Ironi krever at begge kjenner saken. Derfor virker den på folkemøtet og går galt på nettet.

### Den samme setningen, åtte ganger

Utgangspunktet er flatt: *Kommunen har brukt lang tid på navnesaken.* Se hva som skjer når grepet byttes ut.`,
      { tab: [["Virkemiddel", "Setning", "Hva den gjør"], ["Metafor", "Navnesaken er gått i dvale.", "Den kan våkne igjen, så det finnes håp."], ["Simile", "Navnesaken er som posten til en som har flyttet.", "Ingen har skylden, men ingen åpner den heller."], ["Personifikasjon", "Kommunen lukket øynene og håpet at saken gikk over.", "Nå har kommunen en vilje, og kan klandres."], ["Anafor", "Vi spurte i fjor. Vi spurte i vår. Vi spurte i går.", "Flytter blikket til dem som venter."], ["Hyperbol", "De som reiste saken, har rukket å bli besteforeldre.", "Ler av det. Må ikke tas bokstavelig."], ["Under\u00adstatement", "Det har ikke gått altfor fort.", "Tørt. Virker best muntlig."], ["Eufemisme", "Saken er gitt nødvendig tid til modning.", "Skjuler at ingenting har skjedd."], ["Retorisk spørsmål", "Hvor lenge kan et kart ligge på et bord?", "Leseren svarer selv, og blir enig."]], t: "Meningen er omtrent den samme. Forskjellen er hvem som får skylden, og hva leseren skal føle." },
      `Kolonnen til høyre er analysen. Den til venstre er bare navn. Legg merke til at eufemismen og personifikasjonen peker i hver sin retning: Den ene visker ut den som handler, og den andre maler ham i sterke farger. Slike valg er sjelden tilfeldige i en debatt.`,
      { regel: "Bilder: Hva følger med på kjøpet?\n\nGjentakelser: Hva får vekt?\n\nForskyvninger: Hva må leseren vite for å skjønne det?", navn: "Tre spørsmål til tolv virkemidler" },
      `### Slitte grep

«Vi må løfte i flokk.» «Toget er gått.» «Å tenke utenfor boksen.» Dette er metaforer som er brukt så mye at ingen lenger ser flokken, toget eller boksen. De kalles **døde metaforer** eller klisjeer, og i en tale gjør de lite annet enn å fylle opp. Enda verre er det når to av dem kolliderer: «Nå må vi ta tyren ved hornene før toget går.»

Kuren er å bruke det som finnes i rommet. Henry snakket om sikringer fordi han har skrudd på dem i 41 år. Da ble bildet hans eget, og ingen andre i salen kunne ha sagt det.`,
      { gjor: "Ta setningen «Mobilen ligger alltid framme» og skriv den om med seks av de tolv virkemidlene. Skriv ved siden av hva hver versjon gjør. Velg den du ville brukt i et innlegg der du *forsvarer* mobilen, og den du ville brukt i et innlegg mot.", navn: "Seks av tolv" }
    ], oppg: [
      { grad: 3, sp: "Odd sier: «Et navn kan være et tak.» Hva følger med på kjøpet i bildet? Finn én ting som taler *for* ham, og én som kan brukes *mot* ham.", svar: "*For:* Et tak er felles og beskytter alle like mye, også når de er uenige under det. *Mot:* Et tak holder også noe ute, noen har bestemt hvordan det skal se ut, og et hus kan godt ha flere rom under samme tak. Henry kunne svart: «Et tak med tre strøk maling er fortsatt ett tak.»" },
      { grad: 4, sp: "Kommunen skriver: «Som ledd i en helhetlig kvalitetsheving vil bibliotektilbudet bli tilpasset.» Finn virkemidlet, si hva setningen sannsynligvis betyr, og skriv den om uten å skjule noe.", svar: "Det er eufemisme. «Tilpasset» betyr mest sannsynlig kortere åpningstid eller nedlegging, og «kvalitetsheving» gir det et pent navn. Uten slør: «Vi stenger biblioteket to dager i uka fra nyttår for å spare penger.» Nå går det an å være uenig." },
      { grad: 5, sp: "Skriv et avsnitt (6–8 setninger) der du argumenterer for noe med *én* metafor som du bygger videre på hele veien. Skriv så en setning om hvor bildet slutter å passe.", svar: "Vurder slik: Er bildet valgt fordi det passer til saken, eller fordi det er vanlig? Holder du deg til det samme bildet, uten å skifte til et nytt midtveis? Den siste setningen er viktigst. Alle bilder sprekker et sted, for eksempel: «En klasse er et lag, men på et lag kan treneren sette deg på benken.» Den som vet hvor bildet sprekker, blir ikke tatt på senga i en debatt." }
    ], antall: [1, 1, 1, 1, 1] },

    { navn: "En stemme fra 1904", ferd: ["l11-retorisk-analyse", "s11-retorisk-analyse"], km: "KM14226 KM14234 KM14231", inn: [
      `Torsdag la Magnhild et tynt hefte på pulten, skrevet ut fra nettet og stiftet i hjørnet.

«Du likte talen til Henry», sa hun. «Les denne. Ho var tjueseks.»

I juli 1904 satt Elsa Laula i Västerbotten i Sverige og skrev ferdig *Inför lif eller död?*, et kampskrift på 30 sider. Hun var sørsame, født i 1877 i en familie som drev rein på begge sider av grensen, og hun ble den første samiske kvinnen som ga ut en bok. Skriftet handler om samer som mister jorda si til nybyggere og stat. Det siste kapitlet, «Hvad är att närmast göra?», er bygd som en tale. Her er det meste av det, oversatt fra svensk.`,
      { les: "Hva skal vi gjøre nå?", av: "Elsa Laula, 1904. Oversatt til denne boka. […] viser hvor teksten er kortet", tekst: LAULA },
      { visste: "*Lapp* var det vanlige ordet for same på svensk og norsk i 1904, også når samer skrev selv. I dag oppfatter mange det som nedsettende, og du bruker *same*. I en gammel tekst lar vi ordet stå, for det er en del av det teksten forteller om sin tid." },
      `Tretten år seinere ledet hun an da samer fra Norge og Sverige møttes til det første samiske landsmøtet, i Trondheim 6.–9. februar 1917. Da var hun gift, het Elsa Laula Renberg og bodde i Nordland. Datoen 6. februar er samenes nasjonaldag på grunn av det møtet. Det hun ba om i 1904, var altså ikke bare ord.

### Hva en retorisk analyse skal svare på

En retorisk analyse svarer på ett spørsmål i to deler: **Hvordan prøver avsenderen å overbevise, og hvor godt lykkes det?** Den spør ikke om du er enig. Du skal vurdere håndverket. Det gjelder også når du synes saken er åpenbart rett, og det er faktisk da det er vanskeligst å la være å heie.

Arbeid i denne rekkefølgen:

1. **Situasjonen.** Hvem, til hvem, når og hvorfor?
2. **Påstanden.** Hva er det egentlig hun vil?
3. **Oppbygningen.** Hvilke deler har teksten, og i hvilken rekkefølge?
4. **Appellformer og virkemidler.** Velg to eller tre som betyr noe. Resten kan du la ligge.
5. **Helheten.** Hvor sterk er teksten, for dem den var skrevet til?

Her er notatene Selam gjorde seg:`,
      { tab: [["Trinn", "Notat", "Sitat"], ["Situasjon", "Til samer i Sverige. De er spredt over store områder, og ingen organisasjon samler dem.", "«Når vi står en og en»"], ["Påstand", "Samene må danne én felles forening.", "«en samlet lappisk forening»"], ["Opp\u00adbygning", "Spørsmål, svar, så to tiltaler: først de unge, så de gamle.", "«Til dere …»"], ["Etos", "Hun sier «vi» og «vårt», og skriver under med «søsterlig hilsen».", "«brødre og søstre»"], ["Patos", "Trusselen til slutt, og respekten for de gamle.", "«herdet av motgang»"]], t: "Fem linjer er nok til å begynne. Sitatene er med fra starten, så påstandene har noe å stå på." },
      `### Fra funn til avsnitt

Et avsnitt i en retorisk analyse har fire ledd. Du kjenner tre av dem fra ungdomsskolen (begrep, eksempel, virkning). Det fjerde er det som løfter teksten: **Hva betyr dette for helheten?** Vi kaller dem *påstand, eksempel, virkning, betydning*.

Selam skrev to avsnitt om det samme funnet. Det første ble ferdig på fire minutter:`,
      { f: boks11(avsn11(`Elsa Laula bruker mange virkemidler i teksten. Hun bruker blant annet kontrast mellom unge og gamle. Hun bruker også metaforer som gjør teksten mer levende og fanger leseren. Dette gjør at teksten blir overbevisende. Hun har helt rett i at samene måtte stå sammen, for de ble behandlet veldig dårlig.`), { b: 560 }), t: "Utkast 1. Ingenting er feil, men prøv å bytte ut navnet med et annet. Avsnittet passer like godt til nesten hvilken som helst tale." },
      { f: merk11(`Mot slutten deler Elsa Laula publikum i to og snakker til én gruppe om gangen. [1] «Til dere, unge menn og kvinner», begynner hun, og litt seinere: «Til dere, gamle». [2] De unge får en oppgave: De skal skaffe seg kunnskap og støtte de svake. De gamle får først en anerkjennelse. De er «herdet av motgang og for tidlig utslitt», og nettopp derfor trengs de. [3] Slik får ingen av leserne lov til å tenke at dette gjelder de andre. Tiltalen gjør det samme som foreningen skal gjøre: Den samler folk som står «en og en», til ett «vi». [4]`, ["Påstand: hva hun gjør, sagt i egne ord.", "Eksempel: korte sitater, ikke hele avsnitt.", "Virkning: hva tiltalen gjør med de to gruppene.", "Betydning: grepet blir koblet til hele tekstens budskap."], { tittel: "Utkast 2" }), t: "Det samme funnet, to dager seinere." },
      `Det andre avsnittet er ikke bedre fordi det er lengre. Det er bedre fordi det bare handler om *én* ting, og fordi den siste setningen ikke kunne stått om noen annen tekst. Test dine egne avsnitt slik: Hold hånda over navnet. Kan leseren gjette hvilken tekst det gjelder?

### Referat, analyse, egen mening

De tre blandes lett sammen, særlig når saken er viktig:`,
      { tab: [["", "Setning", "Hører hjemme?"], ["Referat", "Laula skriver at samene bør danne en forening.", "Ja, men kort. Leseren trenger det for å følge med."], ["Analyse", "Ved å si at det «ikke finnes mer enn én» måte, stenger hun døra for dem som vil vente.", "Ja. Dette er selve oppgaven."], ["Egen mening om saken", "Hun hadde helt rett, for samene ble urettferdig behandlet.", "Nei, ikke her."], ["Vurdering av håndverket", "Påstanden er sterk, men hun sier lite om hvem som skal betale.", "Ja. Til slutt, og med begrunnelse."]], t: "Forskjellen på de to siste er viktig: Du skal vurdere talen, ikke saken." },
      `### Verbene som gjør jobben

En analyse blir ofte stiv fordi alle setningene bruker *bruker*: Hun bruker kontrast, hun bruker patos, hun bruker «vi». Bytt det ut med verb som sier hva grepet gjør:

- *understreker, framhever, tydeliggjør* når noe får mer vekt
- *antyder, åpner for, forbereder* når noe bare er på vei
- *tilslører, demper, unngår* når noe holdes tilbake
- *appellerer til, inviterer, forplikter* når noe gjøres med mottakeren
- *bygger på, forutsetter* når du vil vise hva som ligger under

Vær like nøye med det du **ikke** vet. Du kan se at teksten er bygd for å vekke mot. Du kan ikke vite om alle leserne fikk det. Skriv derfor «kan ha virket», «inviterer leseren til» eller «legger opp til», og spar «gjør at alle føler» til den dagen du har spurt alle.

### Å vurdere en tekst i sin egen tid

Vurderingen til slutt gjelder om teksten passet til dem den var skrevet for. For lesere i dag virker «opp og virk for de undertrykte» gammeldags. I 1904 var det slik man skrev når man mente alvor, og det samme språket fantes i arbeiderbevegelsen og kvinnesaken, som Laula kjente fra Stockholm.

Det finnes også noe å innvende. Hun sier at det bare finnes én vei, men begrunner lite hvorfor andre veier er stengt. Hun lover «seier» i en del vi har kuttet ut her, uten å si hva den består i. En god vurdering tar med slike ting, og sier om de svekker teksten for *dette* publikummet. Kanskje var det ikke tvil de trengte.`,
      { eks: "Skriv den siste delen av analysen: en vurdering på fire–fem setninger.", los: ["*Begynn med hovedinntrykket:* «Talen er sterkest når den er konkret.»", "*Gi grunnen:* «Laula nøyer seg ikke med å si at samene må stå sammen. Hun sier hva som skal dannes, og hvem som trengs.»", "*Ta med en svakhet:* «At det bare finnes én vei, blir påstått og ikke vist, og en skeptisk leser får ikke noe svar.»", "*Vei dem mot hverandre, i situasjonen:* «Likevel virker det bevisst. Hun skriver til folk som har fått høre i årevis at ingenting nytter, og da er det trolig viktigere å peke ut en retning enn å drøfte alle.»"] },
      { regel: "Påstand (hva teksten gjør), eksempel (kort sitat), virkning (på denne mottakeren) og betydning (for hele teksten). Ett funn per avsnitt.", navn: "Fire ledd i et analyseavsnitt" },
      `### Overgangene

Når du har tre gode avsnitt, mangler det som binder dem sammen. Den enkleste måten er å la hvert avsnitt begynne i det forrige: «Den samme ‘vi’-formen kommer igjen i avslutningen, men nå med en annen oppgave.» Slike setninger viser at du ser teksten som en helhet. Listeord som «for det første», «for det andre» og «et annet virkemiddel er» viser bare at du teller.

Innledningen kan være kort: hvem, hva, når, til hvem, og hva du vil vise. «I denne analysen undersøker jeg hvordan Elsa Laula gjør spredte lesere til et fellesskap» er bedre enn «Jeg skal nå analysere en tekst». Den første setningen lover noe.`,
      { gjor: "Bruk et avsnitt fra Laula som ikke er brukt her, for eksempel det om de undertrykte som skal føre sin egen sak «på en fullt verdig, parlamentarisk måte». Skriv ett analyseavsnitt med fire ledd (100–140 ord). Stryk alle «bruker» til slutt, og sett inn verb som sier mer.", navn: "Til mappa" }
    ], oppg: [
      { grad: 2, sp: "«Vårt folks framtid ligger i deres hender.» Er setningen referat, analyse eller sitat hvis den står i en elevtekst uten hermetegn? Hva må eleven gjøre?", svar: "Uten hermetegn og uten henvisning ser det ut som elevens egne ord, og da er det plagiat, selv om det bare er én setning. Eleven må enten sette den i hermetegn og si hvem som har skrevet den, eller gjengi innholdet med egne ord og fortsatt vise til Laula." },
      { grad: 4, sp: "Laula skriver at de undertrykte skal føre sin egen sak «på en fullt verdig, parlamentarisk måte». Hvem snakker hun til her, foruten samene? Skriv to–tre setninger analyse.", svar: "For eksempel: «Formuleringen er rettet mot samene, men den er også et svar til dem som leser over skulderen deres. Ved å understreke at det skal skje ‘parlamentarisk’, avviser hun på forhånd forestillingen om at samene ikke kan styre seg selv. Slik styrker hun etosen til hele bevegelsen, ikke bare sin egen.»" },
      { grad: 5, sp: "Sammenlign avslutningen til Elsa Laula («La nå handlingene kraftig følge disse ordene») med avslutningen til Henry Mikkola («Den mangler bare noe»). Hvilken er sterkest i sin situasjon? Skriv 120–150 ord.", svar: "Et godt svar holder de to situasjonene fra hverandre. Laula skriver til mange som er spredt, og hun trenger at de *gjør* noe. Derfor avslutter hun med en direkte oppfordring og høytidelige ord. Henry står i samme rom som dem han vil overbevise. Halvparten er uenig med ham, og han trenger ikke handling, men at motstanden slipper litt. Derfor underdriver han og lar salen fylle ut selv. Konklusjonen kan gå begge veier, eller være at de er like sterke fordi begge passer til formålet, men den må begrunnes med mottaker og formål, ikke med hva du liker best." }
    ], antall: [0, 1, 1, 0, 1] },

    { navn: "Test deg selv: en overskrift", km: "KM14226 KM14234 KM14224", inn: [
      `Odd Brødvik snakket sist. Han hadde ikke lapp, og han tok av seg lua før han begynte.`,
      { les: "Det ene stedet vi svinger av", av: "Odd Brødvik, tale på folkemøtet 17. september", tekst: ODD },
      `Selam hadde kommet for å høre Odd ta feil. Nå skrev hun ned nesten hvert ord, og det irriterte henne.

«Han har eit poeng», sa hun til Magnhild dagen etter, på ekte vestlandsk, for å være morsom.

«Klart han har eit poeng», sa Magnhild. «Dei fleste har det. Det er det som er så slitsamt.»

### Tre spor å følge

Oppgavene under handler om denne talen, og de sier ikke hva du skal bruke. Her er tre innganger når du ikke vet hvor du skal begynne:

- **Se etter det som er gitt bort.** Odd sier: «Jeg vet hva dere tenker: Det er ingen som deler noe.» Når en taler innrømmer noe, er det alltid en grunn til at det skjer akkurat der.
- **Se etter tallene.** 212, 480, 19, 67. Hva slags tall er de, og hva skal de få oss til å tro?
- **Se etter bildet.** Taket kommer to ganger, én gang som et ekte tak på skolen og én gang som noe annet. Er det tilfeldig?

Pass også på deg selv. Hvis du liker Henry best, kommer du til å finne svakheter hos Odd og styrker hos Henry uten å merke det. En nyttig prøve er å lete etter det *beste* ved den talen du er uenig i, og det svakeste ved den du er enig i, før du skriver noe som helst.

### Avgjørelsen

Torsdag ettermiddag hadde redaksjonen tre ting å bestemme.

**Overskriften.** Nymo hadde lest talen til Henry og laget en: «RASER MOT KOMMUNEN». Pressens etiske regler heter **Vær Varsom-plakaten**, og punkt 4.4 sier at overskrifter ikke skal gå lenger enn det er dekning for i stoffet.

«Han raste ikke», sa Selam. «Han fikset lyset.»`,
      { rad: [{ f: avis11("Oterstraum Avis", "19. september", "Raser mot kommunen", "Pensjonist gikk til angrep på folkemøtet i Brødvika.", "«Jeg ber om én linje», sa Henry Mikkola (71) fra talerstolen onsdag.", { b: 320 }), t: "Forslaget til Nymo" }, { f: avis11("Oterstraum Avis", "19. september", "«Den mangler bare noe»", "Henry Mikkola (71) vil ha det kvenske navnet på skiltet.", "«Jeg ber om én linje», sa Mikkola fra talerstolen onsdag.", { b: 320 }), t: "Forslaget til Selam" }], t: "Samme mann, samme sitat. Den ene får flest klikk. Den andre har dekning." },
      `**To påstander.** Ordføreren hadde sagt at Oterstraum var «den første kommunen i landet som vurderer tre språk på skilt». Det tok Selam åtte minutter å finne ut at det ikke stemte. Kåfjord har for eksempel hatt samisk navn på kommuneskiltet siden 1994, og det kvenske kom på i 2016. En annen taler hadde sagt at skiltet kostet «sikkert en halv million». Regningen var på 38 400 kroner.

Hva gjør man med slikt? Man kan rette dem i selve referatet, man kan ringe og spørre om de vil endre det de sa, eller man kan trykke dem uten et ord og la noen andre oppdage det. Magnhild pekte på skuffen i midten.

**Plassen.** Det var plass til én hel tale på side 14. Henry fikk den. Odd fikk et sammendrag på åtte linjer, og ringte ikke for å klage. Det var verre, syntes Selam, enn om han hadde ringt.`
    ], oppg: [
      { grad: 1, sp: "Finn ett eksempel på hver appellform i talen til Odd.", svar: "For eksempel: *Etos:* «Jeg har ledet bygdelaget i nitten år», og juletreet. *Logos:* «Vi er 212 igjen. Da jeg gikk på skolen, var vi 480.» *Patos:* «Jeg har bodd her i 67 år, og ingen har spurt meg om det før.»" },
      { grad: 2, sp: "«Jeg har fått spørsmål i butikken om hvilken linje jeg hører til.» Hva mener han med «linje» her? Hvilket virkemiddel er det?", svar: "Han mener hvilken gruppe han hører til: norsk, samisk eller kvensk. De tre linjene på skiltet er blitt en metafor for å dele folk inn. Det virker fordi alle har de ekte linjene i hodet, og fordi moren hans var kvensk, så spørsmålet er vanskelig å svare på." },
      { grad: 3, sp: "Tallene 212 og 480 er riktige. Hva vil Odd at vi skal tro at de viser, og viser de det?", svar: "Han vil at vi skal tenke at bygda er sårbar, og at den ikke tåler en splittelse. Tallene viser at folketallet har falt. De viser ikke hvorfor, og heller ikke at flere navn på skiltet ville gjort det verre. Tallene er logos, men det de skal støtte, er et *patos*-poeng: Vi er få og må holde sammen." },
      { grad: 4, sp: "Hvor i talen er tilbakevisningen, og hvor god er den? Svar med fire ledd: påstand, eksempel, virkning, betydning.", svar: "For eksempel: «Odd møter den viktigste innvendingen selv: ‘Det er ingen som deler noe, det blir bare lagt til.’ I stedet for å si at det er galt, forteller han hva som alt har skjedd i butikken. Da er det vanskelig å avvise ham, for han hevder ikke noe om framtida, men viser til en erfaring. Slik blir faren han advarer mot, noe leseren kan se for seg, og talen flytter seg fra skiltet til samholdet, der han står sterkest.»" },
      { grad: 5, sp: "Skriv en kort retorisk analyse av talen til Odd (250–350 ord). Begynn i situasjonen, velg to grep og avslutt med en vurdering. Bruk ikke ordet «bruker».", svar: "Et godt svar sier at Odd taler *etter* Henry, til en sal der stemningen har snudd, og at han derfor begynner med å gi Henry en liten honnør. Egnede grep er tallene 212/480, metaforen «et tak», erfaringen fra butikken og den siste setningen, «ett sted vi alle svinger av fra veien». Vurderingen kan være at talen er sterk fordi den tar uenigheten på alvor og gir den en annen forklaring enn uvilje. En svakhet er at han ikke forklarer hvorfor et navn på kartet er greit, men ikke på skiltet. Du skal ikke ta stilling til skiltsaken. Hold fagordene få, og la hvert av dem gjøre en jobb." }
    ] }
  ],
  sam: ["Etos bygger på tillit, logos på fornuft og patos på følelser. De virker som regel sammen.", "Etos er en kurve: innledende, avledet og endelig.", "Talens seks deler følger spørsmålene i hodet på den som lytter. Spør hva som skjer hvis en del mangler.", "Et virkemiddel er ikke analysert før du har sagt hva det gjør.", "Et analyseavsnitt har fire ledd: påstand, eksempel, virkning, betydning.", "Vurder håndverket, ikke saken, og vurder det i situasjonen det ble laget for."],
  samf: under11(logg11(2), kjede11("Fire ledd i et analyseavsnitt", [["Påstand", "hva teksten|gjør", BLA11], ["Eksempel", "kort sitat", OKER11], ["Virkning", "på denne|mottakeren", GRO11], ["Betydning", "for hele|teksten", ROD11]])) }]];
}
