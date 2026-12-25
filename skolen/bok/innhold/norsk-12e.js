/* Norsk VG2, kapittel 5: renessanse og barokk i Bergen (l12-1500-1800, l12-eldre-tekst, l12-originaltekst, s12-sitat). Se merknaden øverst i norsk-12.js. */
{
const { under12, kjede12, BLA12, OKER12, ROD12, GRO12, LIL12, GRA12, BRUN12, nn, p12, r12, c12, t12, ark12, boks12, avsn12, brev12, merk12, lag12, funn12, vers12, tid12, merket12 } = BOKER["norsk-12"].v;

/* Domsdokumentet: hvem snakker gjennom hvem */
const mel12 = (() => {
  const K = [["Elina", "husker noe", LIL12], ["Vitnemålet", "sagt for retten", BLA12], ["Skriveren", "skriver på dansk", OKER12], ["Dommen", "gjentar et utvalg", BRUN12], ["Du", "leser i dag", GRO12]];
  return ark12(640, 262, K.map(([n, f, k], i) => { const x = 20 + i * 24, b = 560 - i * 48, y = 10 + i * 49; return r12(x, y, b, 40, `color-mix(in srgb,${k} 20%,var(--kort))`, 6, `stroke="${k}" stroke-width="2.4"`) + t12(x + 16, y + 26, n, { s: 20, a: "start", v: 700, f: k }) + t12(x + b - 16, y + 26, f, { s: 18, a: "end", v: 500 }); }).join(""), "Fem lag mellom hendelsen og leseren: det Elina husker, vitnemålet i retten, skriveren som noterer på dansk, dommen som gjentar et utvalg, og du som leser i dag. For hvert lag blir det mindre igjen.");
})();

(BOKER["norsk-12"].mer = [...(BOKER["norsk-12"].mer || []), () => [{ navn: "Dagboka", f: lag12(5), laer: ["hva som kjennetegner renessanse, barokk og opplysningstid", "å lese tekster fra 1500- og 1600-tallet i original", "å tolke en eldre tekst både i sin egen tid og i vår", "å sitere eldre tekster nøyaktig og bruke sitatet til noe"],
  inn: [`Den 24. juli 1571 skriver en lærer i Bergen i dagboka si: *«Same dag lerde min dotter sin abcbog vd, hafde hun da gongit xij vger til Schole.»* Datteren hans er ferdig med ABC-en etter tolv uker på skolen. Han må ha vært stolt, for han har talt ukene.

Nitten år seinere blir moren til denne jenta dømt til døden av retten i Bergen.

Faren het Absalon Pederssøn Beyer. Moren het Anne Pedersdotter. Han skrev selv. Om henne skrev andre.`,
    { f: funn12(5, "Bergens kapitelsbok", [["Skrevet", "1552–1572"], ["Av", "Absalon Pederssøn Beyer (1528–1575), lærer og prest"], ["Innhold", "vær, dødsfall, bråk, pest, bryllup, priser, skoleteater"], ["Språk", "dansk med norske innslag, og en del latin"], ["Veien hit", "Boka kom til København. Der ligger den i Det Kongelige Bibliotek. Hele teksten ble trykt første gang i 1858."]]) },
    `I dette kapitlet er byen den samme, men skriftspråket er blitt dansk, og bøkene er blitt trykte. Du møter en dagbok, en dom, en aftensalme og et sint dikt til en boktrykker.`],
  del: [
    { navn: "En by som må straffes", ferd: ["l12-1500-1800"], km: "KM14216 KM14223", inn: [
      { les: "Fra dagboka", av: "Absalon Pederssøn Beyer, januar 1567", tekst: `O Bergen Bergen naar viltu een sinne lade aff at bruge Hord, skørleffnit, druckenskab, mandslecht, ieg frøchter dette høge fiel som fløien paa staar, lucker dine øgen til, saa at mand skal sige om dig, Et rudera vbi Berginum fuit.` },
      `På dagens norsk: «Å Bergen, Bergen, når vil du en gang slutte med hor, løst levnet, drukkenskap og drap? Jeg frykter at dette høye fjellet som Fløyen står på, lukker øynene dine, så man skal si om deg: Her er ruinene der Bergen en gang lå.» De siste ordene er på latin og låner tonen fra antikke forfattere. Læreren truer altså hjembyen med å bli et nytt Troja.

Der har du renessansen i Bergen på fem linjer: en kristen moralpreken, skrevet av en som kan sine klassikere, om en by han helt tydelig er glad i.`,
      `### Tre perioder på tre hundre år

Fra 1536 til 1814 ble Danmark og Norge styrt sammen fra København, og de hadde felles skriftspråk. Forfattere født i Norge skrev for lesere i begge land, og de fleste bøkene ble trykt i København. Tida kalles gjerne *fellestida*. Eldre bøker sier *dansketida*.`,
      { f: tid12(1530, 1820, [[1567, "Om Norgis Rige|Absalon Pederssøn", BLA12, 1, 40], [1632, "Norriges Bescriffuelse|Peder Claussøn Friis", BLA12, 0, -10], [1678, "Siælens Sang-Offer|D. Engelbretsdatter", ROD12, 1, -6], [1739, "Nordlands Trompet|Petter Dass", ROD12, 0, -48], [1748, "Epistler|Ludvig Holberg", OKER12, 1, 20], [1772, "Komedien|til Wessel", OKER12, 0, 22]], { alt: "Tidslinje over verk fra fellestida: Om Norgis Rige 1567, Norriges Bescriffuelse 1632, Siælens Sang-Offer 1678, Nordlands Trompet 1739, Epistler 1748 og Kierlighed uden Strømper av Wessel 1772.", h: 190 }), t: "Blått er renessanse, rødt er barokk, gult er opplysningstid. *Nordlands Trompet* ble trykt lenge etter at Petter Dass døde i 1707." },
      `**Renessansen og humanismen** (1500-tallet) betyr gjenfødelse, og det som skulle fødes på nytt, var antikken. Humanistene studerte latinske og greske forfattere, samlet gamle håndskrifter og ble nysgjerrige på sitt eget lands historie. I Bergen og Oslo oversatte lærde menn kongesagaer som få lenger kunne lese. Absalon skrev *Om Norgis Rige* i 1567 og sørget over et land som en gang hadde vært stort. Peder Claussøn Friis beskrev norsk natur og oversatte Snorre. I skolen ble det spilt teater. *«Agerede her Jon Scholemester Comoediam Phormionem»*, noterer Absalon 12. mars 1567. Det var en komedie av romeren Terents, og den var om lag 1700 år gammel.

**Barokken** (1600-tallet) er stor i ordene. Alt på jorda er forgjengelig: Skjønnhet, rikdom og helse kan være borte i morgen, og bare Gud varer. Diktene viser det gjennom kontraster, oppramsinger og kraftige bilder. De viktigste norske navnene er Dorothe Engelbretsdatter i Bergen og Petter Dass på Helgeland.

**Opplysningstida** (1700-tallet) stiller to spørsmål til alt mulig: Er det fornuftig? Er det nyttig? Autoriteter må forklare seg. Man bekjemper dumhet, snobberi og overtro med kunnskap, og gjerne med latter. Ludvig Holberg fra Bergen er det store navnet, og du møter ham i neste kapittel, med komedier, romanen om Niels Klim og korte tekster om alt mulig. Noen av de korte tekstene står i *Moralske Tanker* fra 1744. I 1772 gjorde Johan Herman Wessel fra Vestby narr av tidas høytidelige tragedier i *Kierlighed uden Strømper*, der helten ikke kan gifte seg fordi han mangler strømper.`,
      { tab: [["", "Renessanse", "Barokk", "Opplysningstid"], ["**Spør**", "Hva kan vi lære av de gamle?", "Hvordan blir jeg frelst?", "Er det fornuftig og nyttig?"], ["**Skriver**", "historie, topografi, skoleteater", "salmer, leilighetsdikt", "komedier, essay, avhandlinger"], ["**Tone**", "lærd, med latin", "voldsom, full av kontraster", "klar, ironisk"], ["**Hvem kan skrive?**", "prester og lærere", "det samme, og noen få kvinner", "flere, særlig i byene"]] },
      { regel: `En periode er et **mønster forskere har laget etterpå**. Bruk den til å stille spørsmål til teksten, ikke til å svare for den.

- Svakt: «Diktet er fra barokken, og derfor handler det om døden.»
- Bedre: «Diktet setter dagslys mot natt og liv mot død. Slike kontraster er vanlige i barokken.»`, navn: "Bruk perioden riktig" },
      `### Hva vet vi om det folk tenkte?

Dagboka gir innsyn i hodet på én mann. I pestårene teller han døde i byen, dag for dag, og sannsynligvis var det mange som tolket pesten som Guds straff. Men vi vet ikke at alle gjorde det. Bøndene, tjenestefolkene og fiskerne skrev så å si ingenting om seg selv. Når vi sier «på 1500-tallet mente man», bygger vi oftest på prester, lærere og embetsmenn.

Dagbøker er heller ikke bare private. Absalon skrev om vær, politikk og priser, omtrent slik en lokalavis ville gjort. Kanskje tenkte han at boka skulle leses av etterfølgerne hans på skolen. Kanskje var det bare en vane.`,
      { eks: `Vis at utdraget fra 1567 både er kristent og humanistisk. Skriv to setninger med sitat.`, los: [
        `**Hva er kristent?** Syndene på rad: «Hord, skørleffnit, druckenskab, mandslecht», og trusselen om straff.`,
        `**Hva er humanistisk?** Avslutningen på latin og tanken på ruinene, slik man skrev om antikke byer.`,
        `**Sett det sammen.** «Absalon lister opp byens synder som i en preken, men trusselen kommer på latin: *Et rudera vbi Berginum fuit*. Dermed plasserer han Bergen ved siden av antikkens ødelagte byer.»`] }
    ], oppg: [
      { grad: 2, sp: `Skriv om til dagens norsk: *«Same dag lerde min dotter sin abcbog vd, hafde hun da gongit xij vger til Schole.»* Hvilke to ord er mer norske enn danske?`, svar: `«Samme dag lærte datteren min ABC-boka si ferdig. Da hadde hun gått tolv uker på skolen.» *Dotter* og *gongit* peker mot norsk talemål, for dansk hadde helst *datter* og *ganget*. *Same* er også et godt svar.` },
      { grad: 3, sp: `Forklar hvorfor teateroppsetningen 12. mars 1567 er typisk for renessansen. Bruk ordet *antikken*.`, svar: `Skolen satte opp en komedie av den romerske forfatteren Terents. Humanistene mente at antikken var et forbilde for språk, tanke og dannelse, og elever lærte latin ved å spille roller. At det skjedde i Bergen, viser at byen var en del av en europeisk skolekultur.` },
      { grad: 4, sp: `Absalon klager over drukkenskap, vold og umoral i Bergen. Kan vi bruke dagboka som bevis på at Bergen var verre enn andre byer? Skriv 100–150 ord.`, svar: `Nei, ikke uten videre. Dagboka viser hva én lærer og prest la merke til og mislikte. Klager over umoral var dessuten en vanlig sjanger i kirken, og en preken skal helst overdrive. For å sammenligne trenger vi kilder av samme slag fra andre byer, for eksempel bøter og rettsprotokoller. Dagboka kan derimot brukes som bevis på hva slike folk *mente* om byen, og på enkelthendelser han forteller om med dato og navn.` },
      { grad: 5, sp: `«Fellestida» eller «dansketida»? Drøft hvilket navn som er best på perioden 1536–1814, på 200–250 ord. Hva får du øye på med hvert av navnene?`, svar: `*Dansketida* får fram at makten, språket og pengene lå i København, og at Norge manglet egne institusjoner som universitet lenge. Navnet stammer fra 1800-tallet, da man trengte å skille det norske fra det danske, og det kan få alle nordmenn til å virke undertrykt. *Fellestida* får fram at forfattere som Holberg og Wessel virket i en felles offentlighet og neppe så seg som ofre. Til gjengjeld kan det skjule at det var ett sted som bestemte. Et godt svar velger ett, men sier hva det skjuler.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "En kvinne ingen spurte", ferd: [], km: "KM14216 KM14222", inn: [
      `Absalon døde i 1575. Samme år ble enken hans, Anne Pedersdotter, anklaget for trolldom og frikjent. Femten år seinere, i mars 1590, sto hun for retten igjen. 48 personer vitnet. Naboer, håndverkere og en tidligere tjenestejente fortalte om folk som var blitt syke etter en krangel med henne. Tjenestejenta, Elina, sa at Anne hadde ridd henne som en hest til fjellet Lyderhorn tre julenetter, og at det der ble lagt planer om å senke skipene, brenne byen og drukne den.`,
      { f: merk12(`Der till suaret nu forne Anna Absolonns, och sagde till Ellina reidt ieg deg till Lægderhornn, wor du icke kranck, och annamit sacramentit […] [1]

Ther hos sagde Anna Absollonns, att forne Ellinna saugde wsant bode paa henner och seg sielff, [2] och seg aldrig att haffue werit paa Laugdehornn, icke eller widste huor dett fieldt wor, [3] huilckett dog huer manndt her wdj byen dagligenn kanndt sæ. [4]

[…] Da haffuer honn jnngenn kunde berobe seg paa, emodt thesse forne widnisbyrdt, vdenn sagde seg wskyldig were, [5]`, ["Annes spørsmål til Elina: Var du ikke syk, og tok du ikke nattverden den dagen? Hun prøver å vise at historien ikke henger sammen.", "Hun sier at Elina lyver både om henne og om seg selv.", "Hun har aldri vært på Lyderhorn og vet ikke hvor det er.", "Her snakker *retten*, ikke Anne. Alle kan se fjellet fra byen. Altså må hun lyve.", "Hun hadde ingen å vise til, sier dommen, men sa bare at hun var uskyldig."], { tittel: "Fra dommen over Anne Pedersdotter, 1590" }), t: "*Forne* er forkortelse for «fornevnte», altså den som er nevnt før. *W* brukes ofte for *u* og *v*: *wsant* er *usant*. Anne kalles «Anna Absalons» etter mannen." },
      `Anne Pedersdotter ble dømt til døden og brent på Nordnes 7. april 1590. Hun var rundt seksti år.

### Å lese en dom

Les note 3 og 4 én gang til. Anne sier noe som skal hjelpe henne, og i samme setning bruker skriveren det mot henne. Der er hele saken i miniatyr. Du får aldri høre henne direkte. Du får høre dem som dømte henne, fortelle hva hun sa.`,
      { f: mel12, t: "Fem ledd mellom det som skjedde, og det du leser. For hvert ledd er det noen som velger hva som skal bli med." },
      `Samtidig er det bare på grunn av dommen vi vet at hun svarte i det hele tatt. Hun stilte et presist motspørsmål til hovedvitnet. En løgner som ikke vet hva hun gjør, spør ikke slik. Protokollen skulle felle henne, men den har også bevart forsvaret hennes.

Et retorisk blikk hjelper. *Avsenderen* er retten i Bergen, med 38 segl under dokumentet. *Mottakeren* er myndighetene, kanskje også ettertiden. *Formålet* er å vise at dommen er riktig. Derfor er vitnene mange, enige og «sandferdige», mens forsvaret får få linjer. En rettsprotokoll ser nøytral ut, men også den er en tekst med en hensikt.`,
      { regel: `Når du leser om folk uten egen stemme, spør du:

1. Hvem holder pennen?
2. Hva vil skriveren oppnå?
3. Hvor siteres personen, og hva sies rett etterpå?
4. Hva måtte skriveren ta med, selv om det ikke passet?`, navn: "Å lese mot teksten" },
      `### Hvorfor nettopp henne?

Omtrent 770 personer ble anklaget for trolldom i Norge mellom 1560 og 1700, og rundt 300 ble henrettet. De fleste var kvinner. Det er fristende å forklare det med at folk var dumme. Det var de ikke. Dommerne i Bergen var utdannede menn, og de fulgte loven slik de forsto den. Djevelen og trolldom var en del av virkelighetsbildet for svært mange, også for lærde. Når noe gikk galt, og en nabo var kjent for å være skarp i munnen, fantes det en forklaring som passet.

Lover og tid spiller også inn. Dommerne viste til Landsloven fra 1200-tallet og siterte den på norrønt. Språket er så forvansket at skriveren neppe forsto alt han skrev av. En gammel lov om folk som *«fremia sua hedinj»* (driver med hedenskap) ble dermed brukt på en enke som gikk til nattverd i Domkirken.

At mannen hennes hadde trodd på trolldom, vet vi. I peståret 1566 noterte han at en *«trolkone»* tok livet av seg i fengselet, og at det ble funnet et bånd med tre knuter og jord på hodet hennes. Han skriver det like nøkternt som værmeldingen.

Dokumentene fra saken kom for dagen igjen i danske arkiver i 1890. Siden har Anne Pedersdotter fått både skuespill, film og opera etter seg, og på Nordnes står det en minnestein over dem som ble brent.`,
      { feil: `«I dokumentet innrømmer Anne at hun ikke vet hvor Lyderhorn ligger, og det viser at hun var skyldig.»`, rett: `Da gjør du rettens tolkning til din egen. Skriv heller hvem som mener hva: «Anne nekter for å ha vært på fjellet. Retten bruker svaret mot henne og hevder at enhver kan se Lyderhorn fra byen.»` },
      { snakk: `Finnes det tekster i dag der en person bare får komme til orde gjennom andre? Tenk på nyhetsartikler, saksdokumenter og kommentarfelt. Hva ville du sett etter for å finne ut om gjengivelsen er rettferdig?` }
    ], oppg: [
      { grad: 1, sp: `Skriv om til dagens norsk: *«att forne Ellinna saugde wsant bode paa henner och seg sielff»*.`, svar: `«at den nevnte Elina sa usant (løy) både om henne og om seg selv».` },
      { grad: 3, sp: `Finn ordet *huilckett dog* i utdraget. Hva gjør det lille ordet *dog* med setningen?`, svar: `*Dog* betyr «likevel» eller «enda». Det setter Annes utsagn opp mot noe alle vet, og får svaret hennes til å virke som en løgn. Uten ordet ville det bare vært en opplysning om at fjellet er synlig. Skriveren argumenterer altså midt i referatet.` },
      { grad: 4, sp: `Skriv et avsnitt på 100–130 ord om hvordan Anne Pedersdotter framstilles i utdraget. Bruk ett sitat, og skill mellom det hun sier, og det retten sier.`, svar: `Eksempel: «Anne framstår som en kvinne som svarer for seg. Hun peker på hull i Elinas historie og sier at vitnet ‘saugde wsant bode paa henner och seg sielff’. Likevel er det retten som får det siste ordet. Når hun hevder at hun ikke vet hvor Lyderhorn er, føyer skriveren til at alle i byen kan se fjellet hver dag. Tillegget er ikke en del av svaret hennes, men en kommentar som gjør henne til løgner. Teksten viser dermed både en kvinne som forsvarer seg, og en rett som allerede har bestemt seg.»` },
      { grad: 5, sp: `Skriv en ny versjon av utdraget på 120–180 ord der Anne holder pennen. Bruk moderne norsk eller nynorsk, og hold deg til det dokumentet gir grunnlag for. Forklar så på tre linjer hva du måtte finne på.`, svar: `Et godt svar tar med spørsmålet om sykdommen og nattverden, at hun nekter for å ha vært på Lyderhorn, og at hun sier seg uskyldig. Det du *må* finne på, er tanker, følelser og hvorfor hun krangler med folk. I kommentaren bør du si tydelig hva som er funnet på, for det er skillet mellom historisk fiksjon og sakprosa.` }
    ] },
    { navn: "Glasset renner", ferd: ["l12-eldre-tekst"], km: "KM14216", inn: [
      `I 1678 kom det ut en salmebok som ble en av de store salgssuksessene på 1600-tallet. Den het *Siælens Sang-Offer* og kom i mange opplag. Forfatteren var Dorothe Engelbretsdatter (1634–1716), prestedatter og prestekone i Bergen. Her er de tre første versene av aftensalmen hennes, ved siden av et dikt fra vår egen tid:`,
      { f: vers12(`DAgen viger og gaar bort,
Lufften bliffver tyck og sort,
Solen har alt Dalet plat,
Det gaar ad den mørcke Nat.

Tiden sagte lister sig,
Glaset rinder hastelig,
Døden os i Hælen gaar,
Evigheden forestaar.

Nu een Dag jeg eldre bleff,
Det er som mit Tancke-Breff,
At jeg med min vandrings Staff,
Nærmer helder til min Graff.`, `Dagen legger seg til lading.
Vinduene slukner, ett og ett.
Jeg er femten timer eldre
enn da jeg sto opp og var trett.

Det står en mann på Fisketorget
og spyler bort det som var sild.
Alt blir rent. Alt kommer tilbake.
Ingen spør om det er det han vil.

Telefonen teller skrittene mine,
seks tusen to hundre og ni.
Den sier ikke hvor jeg er på vei.
Den sier bare: forbi.`, ["Afften Psalme (1678)", "Varsel kl. 22.40 (skrevet for boka)"]), t: "*Viger*: viker. *Dalet plat*: gått helt ned. *Glaset*: timeglasset. *Rinder*: renner. *Tancke-Breff*: huskelapp. *Helder*: også, stadig." },
      `Aftensalmen har tolv vers. Etter de tre første ser jeg-personen på dagen som har gått, finner ut at den ikke var syndfri, og ber Gud passe på. Mot slutten kommer et vers du bør lese sakte: *«Min Hosbond med Børn og Slect, / Tag og i din Vare-tect.»* Dorothe Engelbretsdatter fødte ni barn. Da hun ble gammel, var to av dem i live.`,
      `### Med to briller

Eldre tekster kan virke fremmede fordi *verdiene* er andre, ikke bare ordene. Les derfor med to briller. Den ene spør hva teksten betydde da. Den andre spør hva den sier oss nå. Tar du bare på deg den første, blir teksten et museum. Bruker du bare den andre, hører du bare deg selv.`,
      { rad: [{ f: boks12(`<p style="margin:0 0 .4em;font-weight:700;color:${BLA12}">Da</p>` + avsn12(`Mørket var virkelig mørkt. Et lys kostet penger, og natta var farlig: brann, sykdom, tyver.

Å våkne neste dag var ikke selvsagt. Salmen er et daglig oppgjør, i tilfelle det ikke blir en dag til.

Tidas gang er alvorlig, men ikke meningsløs. *Evigheden forestaar*.`), { b: 300 }) }, { f: boks12(`<p style="margin:0 0 .4em;font-weight:700;color:${OKER12}">Nå</p>` + avsn12(`Vi slår på lyset. Mørket er blitt noe vi kan velge bort.

Vi teller fortsatt: skritt, timer søvn, uleste meldinger. Kontrollen er flyttet fra Gud til en telefon.

Følelsen av at tida *lister sig* og *rinder* på samme gang, er den samme.`), { b: 300 }) }], t: "To lesninger av de samme linjene. Ingen av dem er hele sannheten." },
      `### Hvordan diktet virker

**Rytmen** er rask og jevn: fire trykk i hver linje, og første stavelse er alltid sterk. *DA-gen VI-ger OG gaar BORT.* Det går som en klokke. Parrimet *(bort – sort, plat – Nat)* lukker hver andre linje med et lite smell.

**Kontrasten** ligger i verbene. Tiden *lister sig*, altså går den på tå. Men glasset *rinder hastelig*. Tida er stille og fort på en gang, og akkurat det gjør den skummel. Så kommer Døden, og han går *os i Hælen*, som en forfølger. Han er ikke et begrep, men noen som er like bak deg. Det heter *personifikasjon* eller besjeling.

**Oppramsingen** er litt mer skjult: dag, luft, sol, natt, tid, glass, død, evighet. Hver linje tar for seg én ting til, og de blir større for hver gang. Barokken elsker slike trapper.

Diktet til høyre i ruta har noen av de samme byggesteinene. Det har kveld, telling og noe som *kommer tilbake*. Men trappa mangler siste trinn. Der Dorothe ender i evigheten, ender det moderne diktet i ett ord: *forbi*.`,
      `### Petter Dass inviterer til middag

Barokken er ikke bare død og grav. Petter Dass (1647–1707) gikk på latinskolen i Bergen og ble prest i Alstahaug. *Nordlands Trompet* beskriver landsdelen på vers. Den åpner med en hilsen til omtrent alle:`,
      { les: "Fra «Nordlands Trompet»", av: "Petter Dass, trykt 1739", dikt: true, tekst: `Vær hilset I Nordlands bebyggende Mænd/
Fra Værten i Huuset/ til trællende Svend/
Vær hilset I Kofte-klæd Bønder;
Ja samtlig/ saavel ud til Fiære som Field/
Saa vel den der bruger med Fisken paa Gield/
Som salter Graa-Torsken i Tønder.` },
      `Skråstrekene er tidas komma. Dass hilser fra *Værten i Huuset* til *trællende Svend*, fra fjære til fjell. Oppramsingen er barokk, men bruken er ny: Den gir plass til folk som ellers ikke sto i bøker, torskesalteren iberegnet. Seinere ber han på middag og unnskylder seg for at det ikke blir fasan. Det blir utbløtt sei, flatbrød og så mye smør man vil ha.

Boka ble først trykt i 1739, over tretti år etter at han var død. Fram til da ble den lest i avskrifter. Folk skrev den av for hånd fordi de ville ha den.`,
      { eks: `Vis hvordan Dorothe Engelbretsdatter gjør tida levende i andre vers. Bruk ett sitat og ett fagbegrep.`, los: [
        `**Finn verbene.** *Lister sig, rinder, gaar, forestaar.*`,
        `**Se etter noe uventet.** Tiden *lister sig*. Det gjør vanligvis bare noen med dårlig samvittighet.`,
        `**Sett begrepet på.** Tid og død handler som mennesker, altså besjeling/personifikasjon.`,
        `**Skriv.** «I andre vers er tida ikke noe man måler, men noen man må passe seg for. Den ‘sagte lister sig’, mens Døden går ‘os i Hælen’. Personifikasjonen gjør natta befolket: Jeg-personen er ikke alene i mørket, og det er nettopp det som er skremmende.»`] },
      { regel: `- **Saga og folkevise:** replikker, gjentakelser, omkved
- **Barokk:** kontraster, oppramsinger, forgjengelighet
- **Opplysningstid:** fornuft, nytte, ironi
- **Romantikk:** natur, lengsel, noe usynlig bak det synlige`, navn: "Epokens fingeravtrykk" },
      `Bruk lista som en huskelapp, ikke som en mal. De beste tekstene har ofte noe som *ikke* passer med perioden, og det er gjerne der analysen din begynner.`
    ], oppg: [
      { grad: 2, sp: `Skriv de fire første linjene i aftensalmen om til dagens norsk uten rim. Hva forsvinner?`, svar: `For eksempel: «Dagen viker og går bort. Lufta blir tykk og svart. Sola har allerede gått helt ned. Det går mot den mørke natta.» Innholdet er med, men rytmen og parrimet er borte, og dermed også følelsen av at noe ubønnhørlig tikker videre.` },
      { grad: 3, sp: `Finn to kontraster i utdraget fra *Nordlands Trompet*. Hva sier de om hvem Dass skriver til?`, svar: `*Værten i Huuset* mot *trællende Svend* (rik og fattig, herre og tjener), *Fiære* mot *Field* (kyst og innland). Kontrastene viser at hilsenen gjelder alle, uansett rang og bosted.` },
      { grad: 5, sp: `Skriv en kort tolkning (250–300 ord) av de tre versene fra aftensalmen sammen med «Varsel kl. 22.40». Bruk begge brillene, og ha med minst to sitater fra hver tekst.`, svar: `Et godt svar har en felles påstand, for eksempel at begge tekstene bruker kvelden til å gjøre opp status, men at de har ulik adresse for regnskapet. Dorothe har en mottaker («Evigheden forestaar», og seinere Gud), mens jeg-et i det moderne diktet bare har en telefon som «teller skrittene mine». Forklar kontekst: hverdagen med død på 1600-tallet, og målingen av alt i dag. Avslutt med noe som skiller, ikke bare med at temaet er tidløst.` }
    ], antall: [1, 0, 0, 1, 0]},
    { navn: "Pund og pølser", ferd: ["l12-originaltekst"], km: "KM14216 KM14220", inn: [
      `Da *Siælens Sang-Offer* skulle trykkes, måtte biskopen i Bergen gå god for den. Han skrev et forord, datert 16. januar 1677. Etter ham skrev Dorothe Engelbretsdatter sitt eget.`,
      { rad: [{ f: brev12(`[…] befindendis baade udi Sangene den reene Lærdoms oc Christelige Trois rette Øffvelse, saa oc udi Componisten oc Sangersken den Hellig Aands kraftige Naade […] ved et skrøbeligt Qvindeligt Redskab.`, { topp: "Biskop Randulff, 1677", b: 300 }) }, { f: brev12(`Jt lidet Pund har Jeg og faat
Aff samme Naade-Gaffve,
Dog er det for mig meged gaat,
Mon Jeg det skulde grafve
J Jorden saa det puttis ned?
O! ney, Jeg med min Tunge
Vil prise HErrens Miskundhed,
Som lærdte mig at siunge.`, { topp: "Dorothe Engelbretsdatter", b: 300 }) }], t: "*Pund* er en stor pengesum, og i Bibelen et bilde på evnene du har fått. I lignelsen er det den dårlige tjeneren som graver pundet ned." },
      `Biskopen roser diktene og kaller henne samtidig *«et skrøbeligt Qvindeligt Redskab»*. Hun er verktøyet, og Den hellige ånd gjør jobben. Dorothe svarer ikke imot. Hun kaller seg selv *«En skrøbelig Qvinde Hierne»* noen linjer lenger nede. Men les spørsmålet i midten: Skulle hun grave det ned? *O! ney.* Hun bruker Bibelen til å forklare hvorfor hun må få synge, og den er det vanskelig for en biskop å si imot.

Det så du bare fordi du leste originalen. I en oversettelse ville *skrøbelig* og *liten* fort blitt til vanlig beskjedenhet.`,
      `### Tre trinn inn i en gammel tekst

1. **Les høyt.** *Naade-Gaffve* er *nådegave*, *siunge* er *synge*, *gaat* er *godt*. Øret skjønner det før øyet.
2. **Bytt om bokstavene.** *J* kan være *i*. *Aa* er *å*. *Ff* og *ck* er bare *f* og *k*. *V* og *u* kan bytte plass. *Oc* er *og*.
3. **Finn verbet.** Setningene er lange, og verbet kan stå langt ute. Finner du verbet og hvem som gjør det, faller resten på plass.

At alle substantiver har stor bokstav, er ikke til bry. Det er til hjelp. Du ser straks hva som er ting og personer, og hva som bare er pynt.

Når du har kommet gjennom teksten, gjør du en runde til og ser etter ord som ligner på moderne norsk uten å bety det samme. *Snart* kan bety «raskt». *Artig* kan bety «høflig». *Rar* kan bety «sjelden» og dermed «verdifull». De er vanskeligere enn de ukjente ordene, for du slår dem ikke opp. Bokmålsordboka har ofte den eldre betydningen med som «foreldet», og Det Norske Akademis ordbok på naob.no viser eksempler fra eldre bøker.`,
      { tenk: `Dorothe Engelbretsdatter ble beskyldt for at det egentlig var menn som hadde skrevet diktene. Hva i forordet kan ha gjort beskyldningen lettere å tro, og hva taler mot den?`, svar: `At både biskopen og hun selv kaller henne skrøpelig, og at hun er omtalt som et redskap, kan ha gjort det lett å tenke at noen andre sto bak. Mot dette taler nettopp det bevisste argumentet med pundet, og at hun skrev mange tekster over flere tiår, også dikt der hun svarte på kritikken. Beskjedenheten var dessuten en vanlig sjanger i forord, også for menn, om enn ikke med de samme ordene.` },
      `### Prøv trinnene på en pølse

Dorothe Engelbretsdatter skrev ikke bare salmer. Hun skrev også bryllupsdikt, svar til kritikere og takkebrev på vers. En gang gjaldt det en gave med gåsepølse:`,
      { f: merk12(`Hr. Præsis indtag slig Resept
Saa raaber ieg paa tysch Danchett [1]
Og byder hannem Vale. [2]
Nu Gaaße pølßers Lyste bid
Udkræfver Arbejd denne tid
Sært spraag er en sand tale. [3]

Wöst paa tydsch
Pöelß paa Jydsch
Farcimen de Lattiner hende kalde
Kurf paa Norsch
Pudings paa Skosch
Saa heder de pølßer alle. [4]`, ["*Danchett*: Danket, «takk» på tysk.", "*Vale* er latin og betyr «farvel».", "«Rart språk er sann tale.» Hun varsler at nå kommer det mange språk.", "Tysk, jysk, latin, norsk og skotsk. *Kurv* er fortsatt et navn på pølse i mange dialekter."], { tittel: "Takk for maten (utdrag)", dikt: true }), t: "Fra leilighetsdiktene til Dorothe Engelbretsdatter. Tittelen på utdraget er satt av boka." },
      `**Les høyt:** *Wöst, Pöelß, Kurf*. Hun etterligner uttalen, så stavemåten er halve vitsen. **Bytt om bokstavene:** *tydsch, Jydsch, Norsch, Skosch* rimer to og to. **Finn verbet:** *kalde* og *heder*. Setningen er bare «latinerne kaller den farcimen, og slik heter alle pølsene».

Først når du har kommet så langt, kan du spørre hva teksten vil. Fem språk på seks linjer er ikke tilfeldig i en by der tyskere, dansker, skotter og nordmenn handlet på samme torg. Det er Holbergs *«Blanding af allehaande Slags Nationer»* på et fat. Diktet viser også en side av forfatteren som salmene ikke slipper fram. Hun som fant seg i å bli kalt et skrøpelig redskap, må ha vært blant de aller morsomste i hele byen.`,
      { feil: `«Forfatteren var dårlig til å skrive, for hun staver samme ord på flere måter.»`, rett: `Det fantes ingen fast rettskriving på 1600-tallet. *Pølßer* og *pølßers*, *spraag* og *Sprog* var alle i orden. Ulik stavemåte sier noe om tida, men så godt som ingenting om evnene.` }
    ], oppg: [
      { grad: 2, sp: `Skriv om til moderne rettskriving: *«Hvi skal min Mund da stille staa, / Og ey det samme voffve?»*`, svar: `«Hvorfor skal min munn da stå stille / og ikke våge det samme?» *Hvi* er «hvorfor», *ey* er «ikke», *voffve* er «våge».` },
      { grad: 3, sp: `Forklar bildet med pundet. Hva er pundet, hvem har gitt det, og hva ville det bety å grave det ned?`, svar: `Pundet er evnen til å skrive og synge. Hun har fått det av Gud («Aff samme Naade-Gaffve»). Å grave det ned ville være å skjule evnen, slik den dårlige tjeneren i Bibelen gjør, og det blir han straffet for. Spørsmålet er retorisk, for svaret er gitt.` },
      { grad: 5, sp: `Biskopen kaller Dorothe Engelbretsdatter *Componisten oc Sangersken* og *et skrøbeligt Qvindeligt Redskab* i samme setning. Drøft på 200 ord om forordet hjelper eller hindrer henne.`, svar: `Hjelper: Uten godkjenning fra biskopen kunne boka knapt ha blitt trykt, og han sammenligner henne med kvinner i Bibelen. Det gir autoritet (etos). Hindrer: Ordet *Redskab* tar fra henne æren, og *skrøbeligt Qvindeligt* sier at det er overraskende at en kvinne kan noe slikt. Det kan ha gjort det lettere å tro at menn sto bak. En god avveining peker på at begge deler er sant: Anbefalingen åpnet døra, men på vilkår av at hun ikke gikk inn med rak rygg.` }
    ], antall: [1, 0, 0, 1, 0]},
    { navn: "Bokstav for bokstav", ferd: ["s12-sitat"], km: "KM14219 KM14221", inn: [
      `Når du siterer, låner du en annens stemme. Da må du levere den tilbake i samme stand. Står det *Jt lidet Pund*, skriver du *Jt lidet Pund*, selv om stavekontrollen protesterer. Din egen tekst rundt sitatet er på moderne norsk.`,
      { tab: [["Tegn", "Betyr", "Eksempel"], ["« »", "Ordene er hentet rett fra kilden.", "Hun skal prise «HErrens Miskundhed»."], ["[…]", "Noe av teksten er utelatt.", "«Jt lidet Pund har Jeg og faat […] / Dog er det for mig meged gaat»"], ["[ord]", "Den som siterer, har føyd til eller endret noe.", "«[Glasset] rinder hastelig»"], ["/", "Her begynner en ny verselinje.", "«Tiden sagte lister sig, / Glaset rinder hastelig»"], ["(s. 28)", "Stedet i kilden der sitatet står.", "«O! ney» (Engelbretsdatter, 1678, s. 28)"]], t: "Sidetallet i siste rad er et eksempel. Bruk tallet i den utgaven du har lest." },
      `Tre feil går igjen i elevtekster, og alle tre kan ødelegge et ellers godt poeng:`,
      { tab: [["Feil", "Slik ser den ut", "Slik skal det være"], ["**Endret ordlyd**", "Tiden «lister seg stille».", "Tiden «sagte lister sig»."], ["**Mangler markering**", "Døden går os i Hælen i dette diktet.", "Døden går «os i Hælen» i dette diktet."], ["**Mangler sted**", "Hun kaller seg «skrøbelig».", "Hun kaller seg «skrøbelig» (s. 29)."]] },
      { regel: `- **Kort sitat:** Flett det inn i din egen setning, med anførselstegn.
- **Langt sitat (mer enn omtrent tre linjer):** Eget avsnitt med innrykk, uten anførselstegn. Bruk det bare når du skal si noe om flere detaljer i akkurat det avsnittet.
- **Etter sitatet:** Si hva du ser. Et sitat uten kommentar er et bilde på veggen i feil rom.`, navn: "Kort eller langt" },
      { eks: `Bruk domsteksten om Anne Pedersdotter i en setning. Du vil ha med at hun nekter for å ha vært på fjellet.`, los: [
        `**Kilden:** «och seg aldrig att haffue werit paa Laugdehornn, icke eller widste huor dett fieldt wor».`,
        `**Første forsøk:** Hun sier at «hun aldri har vært på Lyderhorn». Det er feil, for ordene er dine.`,
        `**Andre forsøk:** Hun sier seg «aldrig att haffue werit paa Laugdehornn». Ordlyden er riktig, og setningen henger sammen.`,
        `**Med forklaring:** Hun sier seg «aldrig att haffue werit paa Laugdehornn [Lyderhorn]». Hakeklammen hjelper leseren uten å forfalske.`,
        `**Med tolkning:** «Hun sier seg ‘aldrig att haffue werit paa Laugdehornn [Lyderhorn]’, men retten bruker nektelsen mot henne.»`] },
      `### Hvor mye skal du sitere?

Elever er ofte redde for å sitere for lite og ender med å sitere for mye. En god regel er at sitatet bare skal inneholde det du faktisk skal snakke om. Vil du si noe om ordet *dog* i dommen, trenger du ikke hele vitnemålet. Ta med nok til at leseren skjønner setningen, og stopp der.

Utelat aldri noe som endrer meningen. *«Hun fant boka god […]»* er juks dersom resten av setningen lyder *«til å tenne opp med»*. Er du i tvil, tar du med litt mer. Og siterer du noe fordi du er uenig i det, må det være like nøyaktig som når du er enig. Da er det faktisk enda viktigere, for motstanderen din kommer til å kontrollere.`,
      `### Oversette eller sitere?

Norrøne tekster må de fleste av oss lese i oversettelse. Da siterer du oversettelsen og oppgir oversetteren, for det er den du har lest. Tekster på eldre dansk siterer du derimot i original, fordi leseren kan forstå dem. Er et ord umulig, forklarer du det i hakeklammer eller i setningen etter.

Husk også utgaven. De fleste som leser Petter Dass i dag, leser en tekst en forsker har satt sammen av flere avskrifter. Skriv hvilken utgave du har brukt. På nettstedet bokselskap.no står det hvem som har gjort arbeidet, og hva som er endret.`,
      { gjor: `Ta fram den gamle teksten fra ditt eget sted som du valgte i kapittel 1.

1. Velg to steder som sier noe viktig, og skriv dem av bokstav for bokstav.
2. Få en annen til å kontrollere avskriften mot originalen eller et bilde av den.
3. Skriv tre setninger der du fletter inn det ene sitatet, med kilde.
4. Noter hvor mange feil den andre fant. De fleste finner minst én.`, navn: "Din egen tekst: avskriften" }
    ], oppg: [
      { grad: 3, sp: `Hva er galt i disse to elevsetningene? Rett dem.

a) Dorothe Engelbretsdatter skriver at «dagen viker og går bort» i aftensalmen.
b) I andre vers hører vi at Glaset rinder hastelig, og det betyr at livet er kort.`, svar: `a) Endret ordlyd. Rett: … skriver at «DAgen viger og gaar bort». Vil du bruke moderne språk, må du ta bort anførselstegnene. b) Mangler markering. Rett: I andre vers hører vi at «Glaset rinder hastelig», og … Begge bør også ha vers eller sidetall.` },
      { grad: 4, sp: `Skriv et avsnitt på 120–150 ord om hvordan Dorothe Engelbretsdatter begrunner at hun skriver. Bruk ett kort sitat fra biskopen og ett fra henne, og flett begge inn.`, svar: `Eksempel: «Biskopen anbefaler salmene, men han gir ikke Dorothe Engelbretsdatter æren selv. Nåden virker, skriver han, ‘ved et skrøbeligt Qvindeligt Redskab’. Hun protesterer ikke mot ordene, men hun snur dem. Riktignok har hun bare fått ‘Jt lidet Pund’, altså et lite talent, men så spør hun om hun skulle grave det ned. Spørsmålet viser til lignelsen i Bibelen, der tjeneren som gjemmer pengene sine, blir straffet. Dermed blir det synd å la være å skrive. Argumentet er smart fordi det bruker den eneste autoriteten som står over biskopen.»` },
      { grad: 5, sp: `Noen utgivere moderniserer gamle tekster for å få flere lesere. Drøft fordeler og ulemper på 200–250 ord. Bruk minst ett eksempel fra kapitlet der ordlyden er viktig for tolkningen.`, svar: `Fordel: Flere leser, og innholdet kommer fram uten at man snubler i *haffuer* og *oc*. Ulempe: Utgiveren må velge én betydning, og leseren ser ikke valget. I dommen fra 1590 er *dog* et lite ord som avslører hvem som argumenterer. I forordet er *skrøbelig* brukt av både biskopen og Dorothe, og den forbindelsen forsvinner dersom den ene oversettes med «skrøpelig» og den andre med «svak». Avveining: Moderniser for lesing, men ha originalen ved siden av når du skal analysere.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Test deg selv: en bok på avveie", ferd: [], km: "KM14216 KM14219", inn: [
      `*Siælens Sang-Offer* solgte så godt at andre ville tjene på den. I 1680 ble boka ettertrykt av boktrykkeren Christian Cassuben, uten at forfatteren hadde sagt ja. Det fantes ingen åndsverklov. Dorothe Engelbretsdatter skrev dette, men det ble ikke trykt i hennes levetid:`,
      { f: merk12(`Et glubsk, vanartig, skam-løøs Spog [1]
Har hemmelig trykt denne Bog
Og saa, beviist sit Mester-Stykke,
Hand burde faa dend onde Lykke. [2]

[…] Profiten ligger dig i sinde
Saa trykkes Guds oord hen i blinde. [3]

[…] Dit Navn er skiult, kom det ihu,
O! arme ting, hvor skiemmes du, [4]

[…] Der veed om alting god Beskeed,
At vende Versen op og need,
Og riime efter galne griller,
Kand ingen laane dig to briller.

At see herefter bedre til,
Og læse over om du vil,
Saa du i Konster ej fallerer,
Naar Penge-Soeten opererer. [5]`, ["*Glubsk*: grådig, vill. *Vanartig*: som har dårlig natur.", "*Dend onde Lykke*: ulykke. Det er en forbannelse.", "Du tenker på fortjenesten, og så trykkes Guds ord på måfå.", "Trykkeren hadde ikke satt navnet sitt på boka.", "*Fallerer*: mislykkes. *Penge-Soeten*: pengesyken. *Soet* er «sott», sykdom."], { tittel: "Om boktrykkeren (1680, utdrag)", dikt: true }), t: "Fra utgaven på bokselskap.no. En gammel merknad til verset sier at det ikke ble publisert." },
      `Tonen er en annen enn i aftensalmen, men håndverket er det samme. Hun låner vers og rim fra salmene og bruker dem som kjepp. Legg merke til at hun har *to* klager: Han har stjålet, og han har gjort det dårlig. Den siste ser ut til å gjøre mest vondt.`,
      `Hun ga seg ikke med ett dikt. I et takkedikt til en venn sammenligner hun boka med et barn: *«Een Moder faar jo klage sig, / Hvis Foster mand angriber»*. En mor må få klage når noen angriper barnet hennes. Trykkeren har *«Tiufve Labber»*, tyvelabber, og hører hjemme i galgen, *«Een half snees Trin fra Jorden»*. Et halvt snes er ti. Hun har altså regnet på høyden.

Trusselen er så overdreven at den er morsom, men sinnet er ekte. I dag ville vi sagt at hun krevde å bli behandlet som en opphavsperson. Ordet fantes ikke, og heller ikke rettigheten. Først i 1741 kom det en forordning i Danmark-Norge som gjorde det ulovlig å ettertrykke bøker andre hadde rett til.

Her er en sak fra vår egen tid. Navnene er oppdiktet.`,
      { les: "Til den som la ut låta mi", av: "Åpent brev, skrevet for boka", tekst: `Hei.

Du kaller deg musikkbank1999, så jeg vet ikke hva du heter. Du har lastet opp «Askøybroen» under ditt eget navn. Den har nå 41 000 avspillinger. Min har 612.

Jeg kunne skrevet mye om opphavsrett. Det har du sikkert hørt før. Jeg har meldt fra, og plattformen har svart meg med et skjema.

Men én ting må jeg få si. Du har klippet av de åtte siste sekundene. Der hører man at bestefar kremter og sier «var det alt?». Det er hele poenget med låta. Du har altså ikke bare tatt den. Du har ikke hørt den.

Vennlig hilsen

Henrik Tufteland, som skrev den` },
      `Prøv å stille de samme fire spørsmålene til begge tekstene før du leser videre:

1. Hvem er avsenderen, og hva kan leserne vite om vedkommende?
2. Hvem er mottakeren på papiret, og hvem er mottakeren egentlig?
3. Hva er det påtrengende problemet?
4. Hvilket argument kommer til slutt, og hvorfor akkurat der?

Skriv stikkord i to kolonner. Der kolonnene er ulike, har du begynnelsen på en drøfting. Der de er like, har du noe å binde artikkelen sammen med. Er alt likt, har du trolig ikke sett godt nok etter. Les en gang til.

### Fra en sammenligning

Slik kan et avsnitt i en fagartikkel om de to tekstene se ut. Legg merke til at hvert sitat brukes til *ett* poeng.`,
      { les: "Fra et svar", av: "Mønstersvar laget for boka", tekst: `Både Dorothe Engelbretsdatter og Henrik Tufteland klager over tyveri, men i begge tekstene er det slurven som får det siste ordet. Dorothe skriver at trykkeren er styrt av «Profiten», og at Guds ord derfor «trykkes […] hen i blinde». Uttrykket *i blinde* peker mot det som kommer: Trykkeren trenger «to briller» for å lese korrektur. Fornærmelsen er morsom, men den bygger på et alvorlig poeng. En salme med feil kan føre folk vill.

Tufteland truer ikke og bruker ingen skjellsord. Likevel er oppbygningen den samme. Først kommer tallene, og så kommer det som gjør vondt: «Du har altså ikke bare tatt den. Du har ikke hørt den.» Setningen bytter ut *tatt* med *hørt*, og dermed flyttes saken fra penger til respekt.

Forskjellen ligger i hva de har å vise til. Tufteland kan nevne opphavsrett, selv om det ikke hjelper stort. Dorothe hadde ingen lov i ryggen. Det hun hadde, var rim.` }
    ], oppg: [
      { grad: 1, sp: `Hva mener Dorothe Engelbretsdatter med at trykkeren trenger å låne *to briller*?`, svar: `At han ikke har lest ordentlig det han har trykt. Boka er full av feil, og han burde ha lest korrektur.` },
      { grad: 2, sp: `Hvilke trekk i diktet passer til barokken? Finn to, med eksempel.`, svar: `Kraftige ord og oppramsing: *glubsk, vanartig, skam-løøs*. Sykdom som bilde: *Penge-Soeten*. Tanken på straff: *dend onde Lykke*. Overdrivelsen er typisk for den svulstige stilen.` },
      { grad: 3, sp: `Sitatet «trykkes […] hen i blinde» i mønstersvaret har en utelatelse. Sjekk mot diktet: Hva er utelatt, og er meningen den samme?`, svar: `Linja er *Saa trykkes Guds oord hen i blinde.* Utelatt er *Guds oord*. Eleven har nevnt Guds ord i setningen foran, så meningen er bevart. Utelatelsen er derfor riktig brukt og riktig markert.` },
      { grad: 4, sp: `Beskriv den retoriske situasjonen i «Til den som la ut låta mi». Hvem er brevet egentlig skrevet til? Skriv omtrent 120 ord.`, svar: `Brevet er stilet til musikkbank1999, men det er åpent, og derfor er de egentlige leserne alle andre som kan reagere: plattformen, andre musikere, folk som hører på låta. Det påtrengende problemet er at tyveriet pågår, og at den vanlige veien (skjemaet) ikke virker. Tvingende omstendigheter er at han ikke vet hvem mottakeren er, og at han ikke kan true med noe. Derfor velger han en rolig tone og en detalj om bestefaren som gir sympati (patos) og viser at han kjenner låta si (etos).` },
      { grad: 5, sp: `Skriv en kort fagartikkel på 350–450 ord om de to tekstene med tittelen «Tyven som ikke leste». Ha med innledning, to hoveddeler og avslutning, minst tre sitater og én opplysning om konteksten i 1680.`, svar: `Vurder: Kommer det fram i innledningen hva artikkelen skal vise? Er sitatene nøyaktige, med skråstrek mellom verselinjene? Er opplysningen om 1680 brukt til å forklare noe (for eksempel mangelen på vern), eller står den bare der? Svarer avslutningen på innledningen uten å gjenta den?` }
    ] }
  ],
  sam: ["Renessansen ser til antikken, barokken til evigheten og opplysningstida til fornuften. Alle tre finnes i tekster fra Bergen.", "Danmark og Norge hadde felles skriftspråk og bokmarked fra 1536 til 1814.", "Den som omtales i en kilde, er ikke den som skriver den. Spør hvem som holder pennen.", "Les eldre tekster med to briller: Hva betydde det da, og hva sier det oss nå?", "Et sitat er en nøyaktig kopi. Endringer markeres med hakeklammer, og stedet oppgis."],
  samf: kjede12("Fra gammel tekst til avsnitt", [["Les høyt", "Øret forstår|først", BLA12], ["To briller", "Da, og nå", OKER12], ["Skriv av", "Bokstav for|bokstav", BRUN12], ["Bruk det", "Ett sitat,|ett poeng", GRO12]])
}]]);
}
