/* Norsk 10, kapittel 3: Høye fjell (l10-dikt, s10-tolkning, romantikken, utkast 3). Wergeland etter Samlede Skrifter (Runeberg), Welhaven, Vinje og Sivle etter Bokselskap. */
{
const { nn, r10, c10, p10, t10, ark10, aapner10, boks10, avsn10, merk10, setn10, igjen10, saaLangt10, SV10, ROD10, NES10, BOTN10, GRO10, GRA10, LIL10, KANT10, SERIF10, ARK10 } = BOKER["norsk-10"].v;
const MIG = `Naar jeg lugter til et grønt Blad, glemmer jeg bedøvet Fattigdom, Rigdom, Fiender og Venner.
Min Kats Strygen mod min Kind udglatter alle Hjertesaar.
I min Hunds Øje sænker jeg mine Sorger som i en dyb Brønd.

[…]

Jeg hade? Naar en Fugl flyver over mit Hoved, er mit Had flux tusind Alen borte.
Det flyder hen med Sneen, det gaaer med de første Bølger fra Land og langt ud i Havet.`;
const AAND = `Hvad ei med Ord kan nævnes
i det rigeste Sprog,
det Uudsigelige,
skal Digtet røbe dog.

Af Sprogets strenge Bygning,
af Tankeformers Baand
stiger en frigjort Tanke,
og den er Digtets Aand.`;
const VAAR1 = `Enno ein Gong fekk eg Vetren at sjaa for Vaaren at røma;
Heggen med Tre som der Blomar var paa eg atter saag bløma.
Enno ein Gong fekk eg Isen at sjaa fraa Landet at fljota,
Snjoen at braana, og Fossen i Aa at fyssa og brjota.
Graset det grøne eg enno ein Gong fekk skoda med Blomar;
enno eg høyrde at Vaarfuglen song mot Sol og mot Sumar.`;
const VAAR2 = `Alt dette Vaarliv eg atter fekk sjaa, som sidan eg miste.
Men eg er tungsam og spyrja meg maa: tru det er det siste?
Lat det so vera: Eg myket av Vænt i Livet fekk njota.
Meire eg fekk enn eg havde fortent, og Alting maa trjota.`;
const SONGEN = `Dan fyrste songen, eg høyra fekk,
var mor sin song atmed vogga;
dei mjuke vék til mit hjarta gjekk,
dei kunde gråten min stogga;

dei sullad meg so undarleg,
so stilt og mjukt til å sova,
dei synte meg ein fager veg
upp frå vår vesla stova.

Dan vegen ser eg no endå tidt,
når eg fær augat mitt kvila,
dar stend ein engel og smilar blidt,
som berre ei kan smila,

og når eg sliten trøytnar av
i strid mot alt, som veilar,
eg høyrer stilt frå mor si grav
den song, som alting heilar.`;
const UTKAST3 = `O du tause linoleum! Hvor ofte har ikke mitt blikk hvilt på din grønne flate, mens høstsolen sank bak gymsalen og malte melkedisken i gull! Fire meter er du bred, og dog synes du meg bredere enn fjorden der seilene drar mot fremmede kyster.

På hin side sitter de, de ukjente. Deres latter når meg som klokkeklang fra en sunken kirke. Hva ler de av? Hvilke hemmeligheter bærer de i sine matbokser? Å, den som var en måke og kunne sveve over, og ikke bli ropt til av en lærer!

Så brøt solen gjennom, og et bord sto der, brunt som skogens bunn, midt i alt det hvite. Hvem hadde satt det der? Var det menneskehender, eller var det tidens egen ånd, som vet hva hjertene tier om?`;
// To måter å bygge et dikt på: linjelengdene i de to diktene
const formfigur = () => { const lengde = s => s.replace(/\[…\]/g, "").split("\n").filter(x => x.trim()).map(x => x.length); const A = lengde(MIG), B = lengde(AAND), k = 3.05; const rad = (L, x, f, h) => L.map((n, i) => r10(x, 40 + i * h, n * k, h * .56, f, 3)).join("");
  return ark10(640, 262, t10(4, 24, "Wergeland: linjer som renner over", { s: 18, a: "start", v: 700 }) + rad(A, 4, NES10, 20) + `<g transform="translate(0 146)">` + t10(4, 14, "Welhaven: linjer som er målt opp", { s: 18, a: "start", v: 700 }) + rad(B.slice(0, 4), 4, BOTN10, 20).replace(/y="(\d+)"/g, (_, y) => `y="${+y - 12}"`) + rad(B.slice(4), 260, BOTN10, 20).replace(/y="(\d+)"/g, (_, y) => `y="${+y - 12}"`) + "</g>", "Linjelengdene i utdragene. Wergelands fem linjer er lange og svært ulike. Welhavens åtte linjer er korte og nesten like lange.", 620); };

BOKER["norsk-10"].mer = [...(BOKER["norsk-10"].mer || []), () => [
{ navn: "Høye fjell", f: aapner10(3), laer: ["å se et dikt i lys av tida det ble til i", "å sammenligne to diktere som var uenige om hva et dikt er", "å skrive en tolkning som forklarer, i stedet for å gjenfortelle", "å låne en gammel stil, og å merke når den blir til parodi"],
  inn: [`Torsdag 15. oktober gikk hele tiendetrinnet opp på Storenuten for å få romantiske følelser. Det sto i ukeplanen. Åsne mente at man ikke kan lese dikt fra 1840-åra i et rom med lysrør, og at 612 meter over havet burde holde.

Det var tåke. De så ryggen til den som gikk foran, og en sau. På toppen sto det en varde og en benk med innskriften *Her er det utsikt*.

«Jeg føler ingenting», sa Iben.

«Romantikarane hadde òg tåke», sa Åsne. «Dei skreiv om det dei ikkje såg.»

Halvard hadde satt seg på benken. Etter en stund satte Iben seg også. Etter en stund til spurte Hodan om noen hadde mer mat. Så ble de sittende der og se inn i det hvite, og ingen av dem kom på at det var første gang de satt sammen uten et bord.`],
  del: [
    { navn: "En katt mot kinnet", ferd: ["l10-dikt"], km: "KM14197 KM14193", inn: [
      `**Romantikken** var en retning i kunst og litteratur i Europa fra slutten av 1700-tallet. I Norge regner vi den gjerne fra rundt 1830 til 1850-åra. Romantikerne var lei av fornuft. De mente at følelser, fantasi og natur kunne fortelle sannheter som ikke lot seg måle, og at dikteren hadde en egen evne til å høre dem.

Så langt var de enige. Det var omtrent det eneste.

### To som ikke kunne fordra hverandre

**Henrik Wergeland** (1808–1845) og **Johan Sebastian Welhaven** (1807–1873) var studenter i Christiania samtidig og kranglet i avisene fra 1830 av. Studentene delte seg i to leire, og i 1838 endte det med slagsmål i teateret. Midt mellom dem sto Camilla, søsteren til Wergeland. Hun var forelsket i Welhaven og kunne ikke si det til noen. Du har alt møtt henne. Det var hun som siden het Collett.

Krangelen handlet blant annet om hva et dikt skal være. Her er Wergeland i 1841. Avisa *Morgenbladet* hadde skrevet at han var i dårlig humør. Han svarte med et dikt:`,
      { les: "Fra Mig Selv", av: "Henrik Wergeland, 1841", dikt: true, tekst: MIG },
      `Og her er Welhaven. Diktet heter *Digtets Aand*, altså ånden i diktet, og sto i samlingen *Nyere Digte*, som kom høsten 1844:`,
      { les: "Fra Digtets Aand", av: "Johan Sebastian Welhaven, 1844", dikt: true, tekst: AAND },
      `Språket er dansk, slik alle skrev i Norge da. Bytt ut *aa* med å, *lugter* med lukter, *flux* med straks og *Alen* med et stykke på litt over 60 centimeter, så er du nesten i mål. *Uudsigelige* er det som ikke kan sies, og *røbe* er å røpe.

### Hva formen røper`,
      { f: formfigur(), t: "Hver stripe er en linje. Lengden viser hvor mange tegn det er i den." },
      `Se på formen før du leser etter meningen. Wergeland har verken rim eller fast rytme. Linjene er så lange som tanken er, og bildene kommer hulter til bulter: blad, katt, hund, brønn. Det var svært uvanlig i 1841. Diktet er skrevet på **frie vers**, lenge før det ble vanlig her i landet.

Welhaven bygger strofer på fire linjer, nesten like lange, med rim i annenhver. I andre strofe forklarer han hvorfor. Språket er en «streng Bygning», og det er *av* den strengheten tanken stiger fri. For ham er ikke formen et bur. Den er stigen.`,
      { tab: [["", "Wergeland", "Welhaven"], ["**Formen**", "frie vers, lange linjer", "faste strofer og rim"], ["**Bildene**", "mange, nære og litt rare: en katt", "få og luftige: en tanke som stiger"], ["**Dikteren**", "står midt i det og roper", "tar et skritt tilbake og former"], ["**Meningen**", "blir til mens han skriver", "finnes under ordene og må lokkes fram"]] },
      `Hvem har rett? Du har sikkert et svar på magefølelsen. Ta vare på det, men gjør noe mer med det: Finn stedet i diktet som ga deg den følelsen.

### Diktet i sin tid, og i din

Et dikt møter to slags lesere. Den første leste det i 1841 og visste hvem *Morgenbladet* var. Den andre er deg. Begge lesningene er gyldige, men de er ikke like, og en god tolkning holder dem fra hverandre:

- **Den gang:** «Mig Selv» var et svar i en feide. Da Wergeland skrev at hatet hans ble borte, kunne mange av leserne gjette hvem han hadde hatet.
- **Nå:** Feiden er glemt. Det som er igjen, er en mann som får skjellsord på trykk og klapper katten sin. Det trenger ingen fotnote.`,
      { eks: "Forklar bildet i linja «I min Hunds Øje sænker jeg mine Sorger som i en dyb Brønd», og si hva som er typisk for romantikken ved det.", f: null, los: ["**Hva er bildet?** En simile, for ordet *som* er med: Øyet til hunden er som en brønn.", "**Hva har de to til felles?** Begge er mørke, blanke og dype. Det man slipper ned i en brønn, blir borte og høres ikke mer.", "**Hva gjør det med oss?** Hunden spør ikke. Den tar imot. Sorgen blir borte fordi noen *ser* på ham uten å mene noe.", "**Romantisk?** Ja, fordi naturen (her: et dyr) trøster og forstår mer enn menneskene. Men bildet er også uhøytidelig. Mange romantikere hadde valgt en ørn.", "**Skriv det:** «Når Wergeland senker sorgene i hundens øye ‘som i en dyb Brønd’, gjør han dyret til et sted der sorg kan bli borte. At naturen kan trøste, er en vanlig tanke i romantikken, men han henter den ned fra fjellet og setter den foran peisen.»"] },
      { feil: "Diktet er skrevet i 1841, så det er fast rim og høytidelig språk.", rett: "Diktet er fra 1841, og likevel har det verken rim eller fast rytme.\n\nEn epoke er et mønster, ikke en regel. Se først på diktet og så på årstallet. Det som bryter med mønsteret, er ofte det beste du kan skrive om." },
      { regel: "Når du leser et eldre dikt:\n1. **Les høyt**, og bytt ut skrivemåten i hodet.\n2. Se på **formen**: linjer, rim, rytme, gjentakelser.\n3. Finn **ett bilde**, og spør hva de to tingene har til felles.\n4. Spør hva diktet betydde **da**, og hva det kan bety **nå**.\n5. Legg merke til hva som **ikke** passer med epoken.", navn: "Husk" },
      { tenk: "Wergeland skriver «Jeg hade?» med spørsmålstegn. Hva er det spørsmålstegnet gjør?", svar: "Det viser at noen andre har sagt det. Han gjentar beskyldningen, som om han smaker på den og undrer seg. Det er et svar i en samtale vi bare hører halvparten av. Uten spørsmålstegnet ville han ha innrømmet det." }
    ], oppg: [
      { grad: 1, sp: "Hvem passer det på: Wergeland, Welhaven eller begge?\na) Skriver på dansk.\nb) Bruker rim i utdraget over.\nc) Skriver om dyr.\nd) Mener at diktet kan si noe vanlige ord ikke klarer.", svar: "a) Begge. b) Welhaven. c) Wergeland. d) Welhaven sier det rett ut. Man kan mene at Wergeland viser det samme ved å prøve." },
      { grad: 2, sp: "Finn ordene som rimer hos Welhaven. Hvilke linjer rimer *ikke*?", svar: "Sprog – dog, og Baand – Aand. Linje 2 og 4 rimer i hver strofe. Linje 1 og 3 gjør det ikke (nævnes – Uudsigelige, Bygning – Tanke)." },
      { grad: 3, sp: "Forklar bildet «Min Kats Strygen mod min Kind udglatter alle Hjertesaar». Hvilke to ting blir satt sammen?", svar: "At katten stryker seg mot kinnet, blir satt sammen med å glatte ut noe, omtrent slik man stryker en skrukkete duk eller smører et sår. Sårene er inni ham, men berøringen er utenpå. Bildet sier at noe lite og mykt hjelper mot noe stort og vondt." },
      { grad: 4, sp: "Skriv et avsnitt på 100–130 ord der du sammenligner hvordan de to diktene er laget. Bruk ord som *mens, derimot* og *begge*, og sitater fra begge.", svar: "Et godt svar har en felles overskrift for sammenligningen (hva et dikt kan romme) og sier noe om likhet før forskjell: Begge vil si noe som er vanskelig å si. Wergeland gjør det med bilder på rad og linjer uten mål, mens Welhaven bruker rim og «streng Bygning». Begge får et kort sitat, og avsnittet slutter med hva forskjellen betyr." },
      { grad: 5, sp: "Du skal svare en avis som har skrevet at du er sur. Skriv to dikt på åtte linjer: ett slik Wergeland ville gjort det, og ett slik Welhaven ville gjort det. Skriv til slutt tre linjer om hvilken form som passet deg best, og hvorfor.", svar: "Wergeland-diktet har lange linjer uten rim og en rekke konkrete, uventede bilder fra hverdagen din. Welhaven-diktet har to strofer på fire linjer, rim i annenhver og færre, mer abstrakte bilder. Et godt svar i refleksjonen sier hva formen *gjorde med det du ville si*, for eksempel at rimet tvang deg til å velge et annet ord enn du hadde tenkt." }
    ], antall: 1 },
    { navn: "Ja vel, og hva så?", ferd: ["s10-tolkning"], km: "KM14193 KM14194 KM14191", inn: [
      `Tåka lettet ikke, og på bussen ned leste Halvard et dikt høyt. Det var ingen som hadde bedt ham om det. Han stammet på det første ordet i hver linje, og i midten av hver linje fløt det. Etterpå var det en stund bare motoren å høre.

«Når man leser vers, er det takten som drar», sa han senere til Iben. Hun merket at han hadde sagt det på bokmål, og at hun ikke visste om det var for å være grei eller for å være morsom.

Diktet var *Vaaren*. **Aasmund Olavsson Vinje** (1818–1870) var fra Telemark og en av de første som skrev landsmålet, det som nå heter nynorsk. Her er begynnelsen, og fire linjer fra slutten:`,
      { les: "Fra Vaaren", av: "Aasmund Olavsson Vinje, her etter Diktsamling, 1864", dikt: true, tekst: VAAR1 },
      { les: "Fra Vaaren (mot slutten)", av: "Aasmund Olavsson Vinje", dikt: true, tekst: VAAR2 },
      `*Røma* er å rømme, *braana* er å smelte, *fyssa* er å fosse, *skoda* er å se, *myket av Vænt* er mye vakkert, og *trjota* er å ta slutt.

### Fra gjenfortelling til tolkning

En **tolkning** sier hva teksten kan bety, og viser hvordan du kom fram til det. Fra niende trinn kjenner du byggeklossen: et avsnitt med **påstand, bevis og forklaring**. Prøven er spørsmålet i overskriften. Etter hver setning du skriver, spør du: *Ja vel, og hva så?* Kan leseren spørre det, mangler forklaringen.`,
      { rad: [{ f: boks10(`<b>Etter beviset</b><p style="margin:.4em 0 0">Vinje skriver «Enno ein Gong» mange ganger. Det viser at han bruker gjentakelse.</p>`), t: "Ja vel, og hva så?" }, { f: boks10(`<b>Etter forklaringen</b><p style="margin:.4em 0 0">Vinje skriver «Enno ein Gong» mange ganger. Hver vår blir en gave han ikke hadde regnet med, og for hver gjentakelse tenker vi mer på at det finnes en siste gang.</p>`), t: "Nå er det sagt noe." }] },
      `Verbene du bruker, gjør mye av jobben. *Diktet handler om* åpner for gjenfortelling. Skriv heller at diktet *viser, antyder, stiller opp, snur* eller *røper* noe. Da må du si hva.

### En hel tolkning

Et avsnitt er én tanke. En tolkning er flere tanker som peker mot det samme. Her er teksten til Iben. Hun skrev den fire ganger, og de tre første begynte med når Vinje ble født.`,
      { f: merk10(`I «Vaaren» ser en mann at våren kommer enda en gang, og han blir både glad og redd. Diktet er en takk, men jeg mener at det også er en avskjed som ikke vil si at den er det. [1]

Takken hører vi i gjentakelsen. «Enno ein Gong fekk eg» står først i linje etter linje. Ordet *fekk* er viktig. Man får en gave. Våren er ikke noe han har krav på, og derfor teller han opp alt den har med seg: hegg, is, snø, foss, gras. [2]

Avskjeden kommer seinere, og den er kort. «Men eg er tungsam og spyrja meg maa: tru det er det siste?» [3] Etter så mange lange linjer om blomster er dette det eneste spørsmålet, og han svarer nesten før han har spurt: «Lat det so vera.» Han klager ikke. Han sier at han fikk mer enn han hadde fortjent. [4]

Man kunne si at diktet bare er lykkelig, siden nesten alle linjene er fulle av vår. [5] Men det er nettopp mengden som røper ham. Ingen teller våren så nøye hvis han er sikker på at det kommer en til. [6]`, ["Påstand i to ledd. Den kan diskuteres.", "Bevis og forklaring, helt ned på ett ord.", "Vendepunktet i diktet blir vendepunktet i tolkningen.", "Sier hva svaret *gjør*, ikke bare hva det er.", "Tar med det som taler mot henne …", "… og bruker det som bevis for seg selv."], { tittel: "En som teller vårer" }), t: "Tolkning av Iben, 10. trinn." },
      `Det er to ting å lære av denne som du ikke hadde bruk for i niende.

**Motbeviset hører med.** I niende lærte du at den beste tolkningen forklarer mest av teksten. Da må du også ta med det som ikke passer. Iben gjør det i siste avsnitt, og hun gjør det ikke for å være høflig. Motbeviset er det som får påstanden hennes til å holde.

**Rekkefølgen følger tanken din.** Avsnittene går ikke linje for linje gjennom diktet. De går fra det lette til det vanskelige. Det tillater deg å hoppe over det du ikke har noe å si om.

### Tida som hører med

Iben kuttet fødselsåret til Vinje, og det var riktig. Men én opplysning om tida *hjelper* tolkningen: Diktet er på landsmål. Da det ble skrevet, var det nesten ingen som brukte det skriftspråket, og mange mente at det passet til vitser og ikke til store tanker. Vinje svarte med å skrive et dikt på det som mange fortsatt regner blant de vakreste i landet. Tar du med bakgrunn, så still den samme prøven som ellers: *Ja vel, og hva så?*`,
      { eks: "Her er et avsnitt fra et av Ibens første utkast. Hvor stopper det, og hva mangler?\n\n«I linje fire skriver Vinje ‘Fossen i Aa at fyssa og brjota’. Her er det bokstavrim på f. Bokstavrim er når to eller flere trykksterke ord begynner på samme lyd. Det er et virkemiddel som forfattere bruker for å skape stemning.»", f: null, los: ["**Beviset er bra.** Sitatet er kort og riktig, og bokstavrimet er der: *Fossen – fyssa*.", "**Så kommer en definisjon.** Den hører hjemme i en ordliste. Leseren vet hva bokstavrim er.", "**«Skape stemning» er et tomt svar.** Hvilken stemning? Hvordan?", "**Les linja høyt.** F og s bruser. Vi hører vann som presser seg fram.", "**Ny utgave:** «I ‘Fossen i Aa at fyssa og brjota’ lager lydene f og s et brus som ligner det linja forteller om. Etter en vinter med is er det første vi hører, vann.»"] },
      { feil: "Jeg syns at diktet er veldig fint, og det kan tolkes på mange måter.", rett: "Diktet kan leses som en takk, men også som en avskjed.\n\n«Mange måter» er et løfte om noe du ikke har skrevet. Nevn to måter og si hvilken du mener er best." },
      { regel: "Slik skriver du en tolkning:\n- Åpne med en **påstand** som noen kunne vært uenig i.\n- Ett avsnitt, én tanke: påstand, **bevis**, **forklaring**.\n- Korte sitater. Gå gjerne helt ned på ett ord.\n- Ta med det sterkeste **motbeviset**, og svar på det.\n- Bakgrunn bare når den svarer på *Ja vel, og hva så?*", navn: "Husk" },
      { gjor: "Les en tolkning du har skrevet før. Sett et spørsmålstegn i margen hver gang leseren kunne spurt: *Ja vel, og hva så?* Velg to av stedene og skriv én ny setning på hvert." }
    ], oppg: [
      { grad: 1, sp: "Påstand, bevis eller forklaring?\na) «Eg myket av Vænt i Livet fekk njota»\nb) Diktet er en takk for alt han har fått oppleve.\nc) Ordet «njota» viser at han ikke bare har sett våren, men gledet seg over den.", svar: "a) Bevis (et sitat). b) Påstand. c) Forklaring." },
      { grad: 2, sp: "Skriv av de to første linjene i «Vaaren» med dagens nynorsk så godt du kan. Hvilke bokstaver og former er endret?", svar: "For eksempel: «Enno ein gong fekk eg vinteren å sjå for våren å røma; / heggen med tre som der blomar var på eg atter såg bløma.» Stor forbokstav i substantivene er borte, *aa* er blitt å, *at* er blitt *å*, og *Vetren* heter nå oftest *vinteren* (*vetter* finnes også i nynorsk). Rytmen blir litt dårligere. Derfor synger folk den gamle formen." },
      { grad: 3, sp: "Skriv forklaringen som mangler: «I Vinjes dikt er det bare én linje med spørsmålstegn. ‘Tru det er det siste?’»", svar: "For eksempel: «Spørsmålet kommer brått etter alle linjene som bare beskriver. Det viser at frykten har ligget under hele tida, og at han ikke klarer å holde den unna lenger. At han svarer selv, uten å vente, kan bety at han har tenkt på dette mange ganger før.»" },
      { grad: 4, sp: "Skriv et avsnitt på 120–150 ord der du tolker en strofe eller noen linjer fra en sang du kjenner godt. Bruk påstand, bevis og forklaring, og ta med ett motbevis.", svar: "Et godt svar har en påstand om hva linjene *betyr*, ikke om at de er gode. Sitatet er kort. Forklaringen peker på et ord, en lyd eller en gjentakelse. Motbeviset kan være at melodien er glad mens teksten er trist, eller at refrenget sier det motsatte av verset." },
      { grad: 5, sp: "Skriv en egen tolkning av utdragene fra «Vaaren» eller «Mig Selv» på 300–350 ord. Den skal ha en annen påstand enn Iben, minst tre bevis og ett motbevis som du svarer på.", svar: "Det finnes mange gode påstander. Om «Vaaren»: at den som takker, prøver å overtale seg selv, eller at diktet egentlig handler om å se nøye. Om «Mig Selv»: at han påstår at han ikke hater, men nevner hatet så grundig at vi tviler. Sjekk at hvert avsnitt tåler «Ja vel, og hva så?», og at motbeviset er et ekte sitat." }
    ], antall: 1 },
    { navn: "Linoleum og lengsel", km: "KM14187 KM14197 KM14192", inn: [
      `Så var det Ibens tur til å ta i. Åsne hadde bedt om et utkast der alt var stort. Det var det ingen grunn til å be Iben om to ganger.`,
      { les: "Utkast 3 (utdrag)", av: "Iben", tekst: UTKAST3 },
      `Hodan leste det og lo så hun måtte legge seg fram over bordet. Det brune bordet. «Det er heilt sant», sa hun etterpå. «Det er berre skrive feil.»

Hun hadde rett i begge deler.

### Slik høres romantikken ut

Åsne lot dem finne trekkene selv. De brukte malerier også, for romantikerne malte slik de skrev. Det mest kjente norske er *Brudeferd i Hardanger* fra 1848. Adolph Tidemand malte menneskene, og Hans Gude malte fjellene. Vannet er blankt, sola skinner på breen, og alle har på seg finstasen.`,
      { tab: [["Trekk", "Hos romantikerne", "Hos Iben"], ["naturen føler med oss", "fossen synger, fjellet venter", "høstsolen maler melkedisken"], ["lengsel mot noe langt borte", "havet, middelalderen, det tapte", "den andre siden av kantina"], ["utrop og tiltale", "«Å, du …!»", "«O du tause linoleum!»"], ["det hemmelighetsfulle", "ruiner, tåke, huldra", "en sunken kirke, tidens ånd"]] },
      `### Pastisj og parodi

Når du skriver i en annens stil, kan du gjøre det på to måter. En **pastisj** hermer med respekt. En **parodi** hermer for å gjøre narr, og da overdriver den det som er typisk. Forskjellen ligger sjelden i ordene. Den ligger i avstanden mellom stilen og det den blir brukt på. «Høstsolen sank» er en pastisj. «Høstsolen sank bak gymsalen og malte melkedisken i gull» er en parodi, fordi melkedisken ikke er vant til slikt.

Men se hva som hender midt i spøken: *Fire meter er du bred, og dog synes du meg bredere enn fjorden.* Stryk pynten, og det står igjen noe som er helt riktig. Det *var* lenger over det gulvet enn over fjorden. En parodi kan komme til å si noe sant, fordi den som tøyser, tør mer.

### Det maleriet ikke viste

Romantikerne i Norge hadde det travelt med å finne ut hva som var norsk. Landet hadde fått egen grunnlov i 1814, men skrev dansk og var i union med Sverige. Da begynte dikterne, malerne og samlerne å lete: i dalene, i eventyrene, i folkevisene og i språket. Mye av det vi kaller norsk i dag, ble valgt ut da. Det var et stort arbeid, og vi har mye å takke dem for.

Men å velge ut er også å velge bort. I bildene av Norge fra 1840-åra finner du gården, fjorden og folkedrakten. Du finner sjelden husmannen som måtte flytte, og enda sjeldnere samene, kvenene og romanifolket, som bodde i det samme landet. Fra 1851 brukte staten skolen til å få samiske barn til å bytte språk. Mens noen samlet på de norske ordene for å redde dem, ble andre ord altså motarbeidet. Begge deler ble gjort i samme navn.

Når du leser en tekst som sier «vi», kan du derfor alltid spørre: Hvem er med, og hvem er utenfor bildet?`,
      { f: merk10(`**Vi** er et folk av fjell og hav. [1] I våre årer bruser fossens sang, [2] og den som har hørt den i sin barndom, glemmer den aldri. [3]`, ["Hvem blir regnet med? Hva med dem som vokste opp på flatlandet, eller i en annen verdensdel?", "Naturen er blitt en del av kroppen. Da kan ingen lære seg å høre til. Man må være født til det.", "En sannhet uten bevis. Den virker fordi den er vakker."], { tittel: "Åpning på en 17. mai-tale" }), t: "Vakkert språk kan stenge folk ute uten at noen merker det." },
      { eks: "Gjør om setningen til romantisk stil, først som pastisj og så som parodi: «Det regnet da vi ventet på bussen.»", f: null, los: ["**Hva slags følelse skal naturen dele?** Lengsel passer til venting.", "**Pastisj:** «Himmelen gråt stille over veien der vi sto, og langt borte, bak åsen, hørte vi den som skulle føre oss hjem.» Naturen føler med, og målet er fjernt.", "**Parodi:** «Himmelen gråt stille over leskuret, og langt borte, bak rundkjøringen, sukket 14.35-bussen som et såret dyr.» Leskuret, rundkjøringen og klokkeslettet ødelegger høytiden.", "**Sjekk:** Er det bare ett sted som bryter i parodien, holder det ikke. Er det fem, blir det slitsomt."] },
      { feil: "En parodi er en dårlig etterligning.", rett: "En parodi er en *god* etterligning som overdriver med vilje.\n\nDen som ikke kjenner stilen, kan ikke parodiere den. Leseren må heller ikke være i tvil om at overdrivelsen er ment." },
      { regel: "- **Pastisj** hermer med respekt. **Parodi** overdriver for å gjøre narr.\n- Stilen må sitte, ellers er det ingenting å le av.\n- Legg merke til det som *ikke* er morsomt når du har ledd ferdig. Det er kanskje det du ville si.\n- Når en tekst sier **vi**: Hvem er med?", navn: "Husk" },
      { f: igjen10(3) },
      { gjor: "**Din setning nr. 3.** Skriv et utkast på romantisk vis om noe svært lite romantisk på skolen din. Ta i. Stryk alt unntatt den ene setningen som er sann også uten pynt." }
    ], oppg: [
      { grad: 1, sp: "Hvilket romantisk trekk er det?\na) «Vinden visket navnet ditt.»\nb) «O, du stolte tind!»\nc) «Bak de blånende åsene lå alt jeg savnet.»", svar: "a) Naturen føler med eller snakker (besjeling). b) Utrop og tiltale. c) Lengsel mot noe langt borte." },
      { grad: 2, sp: "Finn tre steder i utkast 3 der det høytidelige kolliderer med det hverdagslige.", svar: "For eksempel: «tause linoleum», «malte melkedisken i gull», «hvilke hemmeligheter bærer de i sine matbokser», «sveve over, og ikke bli ropt til av en lærer»." },
      { grad: 3, sp: "Skriv om åpningen på 17. mai-talen slik at flere kan være med i «vi», men uten at den blir kjedelig.", svar: "For eksempel: «Noen av oss lærte å gå i en bakke, noen i en blokk, og noen i et annet land. I dag går vi i samme tog.» Et godt svar bytter ut noe man må være født til, med noe man *gjør* sammen, og er like konkret som originalen." },
      { grad: 4, sp: "Velg et bilde, en reklamefilm eller en plakat for et norsk sted eller en norsk vare. Hvilke romantiske trekk finner du? Hvem og hva er utelatt? Skriv 120–150 ord.", svar: "Et godt svar nevner bestemte ting i bildet: fjorden uten biler, treverket, ullgenseren, at det alltid er sol eller vakker tåke. Utelatt er ofte vei, plast, regn på tvers, byer, og folk som ikke ser ut som i maleriet fra 1848. Vurder også om det gjør noe. Reklame må velge, men valgene kan legges merke til." },
      { grad: 5, sp: "Skriv den samme hendelsen to ganger, 100 ord hver gang: først i sagastil (kapittel 2) og så i romantisk stil. Skriv til slutt hvilken av dem som fortalte *mest*, og hvilken som fortalte *riktigst*.", svar: "Sagaversjonen har navn, sted, replikk og ingen følelser. Den romantiske har natur som føler med, utrop og lengsel. Mange oppdager at den romantiske bruker flest ord på følelsen, mens den i sagaen er tydeligst. Andre mener det motsatte. Begrunnelsen må vise til setninger i dine egne tekster." }
    ] },
    { navn: "Test deg selv", km: "KM14197 KM14193 KM14194", inn: [
      `**Per Sivle** (1857–1904) vokste for det meste opp på Stalheim ved Voss. Han mistet moren sin mens han var så liten at han neppe kunne huske henne. Dette diktet sto i avisa *Fedraheimen* 24. november 1877, da han var tjue år. Det er på landsmål, og avisa trykte det med små bokstaver i substantivene og med *å* i stedet for *aa*. Da var de fleste andre avisene i landet på dansk.`,
      { les: "Dan fyrste songen", av: "Per Sivle, 1877", dikt: true, tekst: SONGEN },
      `*Atmed* er ved siden av, *vék* er myke, *stogga* er å stanse, *sullad* er sang lavt, *synte* er viste, *endå tidt* er ennå ofte, *trøytnar* er blir trett, og *heilar* er leger. (*Veilar* er vanskeligere. Det handler om alt som svikter eller er skrøpelig.)

### Før du svarer

Diktet er blitt en sang som mange kan utenat, og det er en liten felle. Det man kjenner godt, leser man fort. Prøv å lese det som om det var nytt.

Den første halvdelen handler om **da**: vogga, gråten, stua. Den andre handler om **nå**: Han er voksen og sliten. Ordet *veg* binder dem sammen. I den første halvdelen er veien noe sangen viste ham. I den andre ser han den fremdeles, og det står noen der.

Linjene i *Vaaren* er lange og bølger av gårde. Disse er kortere og fastere. Rimene kommer annenhver linje, og rytmen er nesten som den man vugger etter. Formen er altså ikke bare en ramme rundt sangen. Den *er* en slags sang.`,
      { f: setn10([["vogga", "da: et barn gråter", NES10], ["veg", "binder sammen", GRO10], ["strid", "nå: en voksen er sliten", BOTN10], ["grav", "nå vet vi hvor hun er", GRA10]]), t: "Fire ord som viser hvordan diktet er bygd." },
      `### Da og nå

I 1877 døde mange mødre unge, og et dikt om å miste mor traff svært mange hjem. I dag er det færre som opplever det så tidlig, men de fleste kan huske en stemme som gjorde dem rolige. Skriver du om hvordan diktet virker i dag, så si hva som *har* endret seg, og hva som ikke har det. Da får du brukt tida til noe.

### To åpninger

> «Diktet ‘Dan fyrste songen’ er skrevet av Per Sivle i 1877. Han ble født i 1857. Diktet handler om en mor som synger for barnet sitt.»

> «I ‘Dan fyrste songen’ er moren død, men sangen hennes er det ikke. Diktet begynner med en sang som får et barn til å slutte å gråte, og slutter med den samme sangen, som nå må trøste en voksen.»

Begge er korrekte. Den andre har funnet noe: at den samme sangen står i hver sin ende av diktet og gjør den samme jobben. Nå har hun som skrev det, en retning å gå i, og leseren vil vite mer.`
    ], oppg: [
      { grad: 1, sp: "Finn to rimpar i den første strofa.", svar: "*fekk – gjekk* og *vogga – stogga*." },
      { grad: 2, sp: "Når får vi vite at moren er død? Hvordan forberedes det tidligere i diktet?", svar: "Vi får det rett ut først i nest siste linje: «frå mor si grav». Det er forberedt med «Dan fyrste songen», som peker bakover, og med engelen som smiler «som berre ei kan smila». Engelen er altså moren. Den som leser diktet på nytt, ser det alt der." },
      { grad: 3, sp: "Sammenlign hva naturen eller omgivelsene gjør i «Dan fyrste songen» og i «Vaaren».", svar: "I «Vaaren» fyller naturen nesten hele diktet, og det er den mannen takker for. I «Dan fyrste songen» er det knapt noe natur. Der er det ei stue, en vei og en grav. Trøsten kommer fra et menneske og en stemme. Begge diktene ser tilbake på noe som er i ferd med å bli borte eller er det." },
      { grad: 4, sp: "Hvorfor tror du Sivle lar engelen være så lite konkret? Skriv et avsnitt med påstand, bevis og forklaring.", svar: "For eksempel: Påstand: Engelen er vag fordi han ikke kan huske henne. Bevis: Han skriver «ein engel», og smilet er «som berre ei kan smila», uten at vi får vite hvordan. Forklaring: Den som har mistet noen svært tidlig, sitter igjen med en følelse og ikke med et ansikt. Man kan også mene at det skal være plass til leserens egen mor i bildet." },
      { grad: 5, sp: "Skriv en tolkning av «Dan fyrste songen» på 250–300 ord. Ta med formen, ett motbevis og én setning om tida, men bare hvis den tåler spørsmålet *Ja vel, og hva så?*", svar: "Et godt svar har en påstand (sangen overlever den som sang; trøst er noe man arver; diktet gjør seg selv til voggesang). Formen kan brukes som bevis: jevn rytme, annethvert rim. Motbevis kan være «i strid mot alt, som veilar», som ikke er særlig rolig. Tida kan være med hvis den forklarer noe, for eksempel at diktet er på landsmål, det nærmeste skriften kom til mors egen stemme." }
    ] }
  ],
  sam: ["Romantikerne stolte på følelser, fantasi og natur. Men de var ikke enige om hva et dikt er.", "Epoken er et mønster, ikke en regel. Se etter det som bryter.", "Et dikt møter to lesere: dem som leste det først, og deg.", "Tolkning: påstand, bevis, forklaring, og et motbevis du svarer på.", "Spør etter hver setning: *Ja vel, og hva så?*", "Når en tekst sier *vi*, spør hvem som er med."],
  samf: saaLangt10(3) }
]];
}
