/* Norsk VG2, kapittel 2: norrøn litteratur (l12-norron, l12-norron-les, l12-norron-sammenlign). Se merknaden øverst i norsk-12.js. */
{
const { under12, kjede12, SV12, BLA12, OKER12, ROD12, GRO12, LIL12, GRA12, SERIF12, nn, p12, r12, c12, t12, ark12, boks12, avsn12, brev12, merk12, setn12, runer12, lag12, funn12, vers12, merket12 } = BOKER["norsk-12"].v;

const nidstang12 = ark12(560, 300, r12(0, 0, 560, 300, "#cfdadb") + p12("M0 190L70 160L150 176L238 142L330 172L430 150L560 178V214H0z", "#8da3a6") + r12(0, 200, 560, 60, "#6f93a3") + p12("M40 220h70M160 234h90M300 218h60M420 238h80M80 248h50", "none", "#a9c3cd", 2) + p12("M0 300V262Q60 240 130 250L190 226L262 232L300 262Q420 268 560 256V300z", "#5f6157") + p12("M190 226L262 232L252 252L214 262z", "#74766b") +
  p12("M226 240L232 70", "none", "#7a5630", 9) + p12("M226 240L232 70", "none", "#a47a49", 4) + `<g transform="translate(222 218) rotate(-88)">${runer12("eirik:gunhildi", 0, -5, 11, "#2c1c10", 1.6)[0]}</g>` +
  p12("M214 70Q210 44 236 36Q262 30 286 48L338 74Q350 84 340 94Q326 100 306 94L268 88Q246 92 232 86Q216 82 214 70z", "#efe8d6", "#5c5444", 2.4) + p12("M214 58Q204 44 212 28Q222 40 228 40", "#efe8d6", "#5c5444", 2.2) + c12(258, 58, 7, "#3a352b") + p12("M326 82q8 -2 12 4", "none", "#3a352b", 3) + p12("M276 90q6 12 26 14l32 0q6 -2 4 -8", "#e2d9c3", "#5c5444", 2) + p12("M290 97v6M300 98v7M310 98v7M320 98v7M330 97v7", "none", "#5c5444", 1.6) +
  t12(420, 56, "hestehodet vendes", { s: 18, f: "#24211d", v: 600 }) + t12(420, 78, "mot land", { s: 18, f: "#24211d", v: 600 }) + p12("M352 88L430 128M430 128l-14 -1M430 128l-9 -11", "none", "#24211d", 2.4) + t12(92, 126, "stang av hassel", { s: 18, f: "#24211d", v: 600 }) + p12("M160 122L222 130", "none", "#24211d", 2) + t12(92, 284, "bergkløft", { s: 18, f: "#fff", v: 600 }) + p12("M136 278L216 250", "none", "#fff", 2), "Tegning av nidstanga: en stang av hassel med et hestehode på toppen og runer langs siden, satt ned i en kløft i berget ved sjøen. Hodet er vendt mot land.", 560);

(BOKER["norsk-12"].mer = [...(BOKER["norsk-12"].mer || []), () => [{ navn: "Fe dør", f: lag12(2), laer: ["å skille mellom Edda-dikt, skaldedikt og sagaer", "å forklare hva kasus gjør i en norrøn setning", "å lese det en saga lar være å si", "å sammenligne norrøne verdier med vår egen tid uten å gjøre fortida enklere enn den var"],
  inn: [`Pinnene fra Bryggen var korte og praktiske. På samme tid ble det skrevet noe helt annet på skinn: lange fortellinger om konger, bønder, guder og feider. De fleste av skriverne vi kjenner til, var islendinger, men mye av det de skrev om, skjedde i Norge, og flere av bøkene kom hit.

En av dem kalles *Kringla* etter de første ordene i teksten, *kringla heimsins*, «verdens krets». Den inneholdt sagaene om de norske kongene, verket vi i dag kaller *Heimskringla*, og som man regner med at Snorre Sturlason sto bak. Bruken av skinn gjorde slike bøker svært kostbare. Et stort verk kunne kreve huden av mange kalver.`,
    { f: funn12(2, "Kringla, en bok med kongesagaer", [["Skrevet", "på Island på 1250- eller 1260-tallet"], ["Av", "en skriver vi ikke vet navnet på. Verket regnes som Snorre Sturlasons (1179–1241)"], ["Til", "folk som hadde råd til skinnbøker, og som ville ha kongehistorie"], ["I Bergen", "Mattis Størssøn, lagmann i Bergen 1540–1569, brukte den trolig da han oversatte kongesagaene til dansk"], ["Veien hit", "Boka havnet i København og brant i bybrannen i 1728. Ett blad er igjen. Resten kjenner vi fordi noen hadde skrevet den av."]]) },
    `Mattis Størssøn var dommer. Oversettelsen hans ble trykt i 1594, uten navnet hans på, og var den første trykte boka i verden med tekst fra de norrøne sagaene. På hans tid kunne ikke folk flest i Norge lese norrønt lenger. Han måtte altså oversette norske kongers historie til dansk for at nordmenn skulle forstå den. Hvordan det gikk til, kommer i kapittel 4.`],
  del: [
    { navn: "Dikt, saga og fire kasus", ferd: ["l12-norron"], km: "KM14215 KM14220", inn: [
      { f: vers12(`Deyr fé,
deyja frændr,
deyr sjalfr it sama,
en orðstírr
deyr aldregi,
hveim er sér góðan getr.`, nn(`Døyr fe;
døyr frendar;
døyr sjølv det same.
Men ordet um deg
aldri døyr
vinn du eit gjetord gjævt.`), ["Norrønt", "Nynorsk ved Ivar Mortensson-Egnund, 1928"]), t: "Håvamål, strofe 76. *Um* er eldre nynorsk for *om*. *Gjetord* betyr omdømme." },
      `*Fé* er husdyr, og dermed rikdom. *Frændr* er slektninger. Alt du eier, alle du hører til, og du selv kommer til å dø. Det eneste som kan bli stående, er *orðstírr*, det folk sier om deg.

Strofen står i *Håvamål*, «den høyes tale», et dikt på 164 strofer der Odin er tenkt å snakke. Det er satt sammen av flere dikt som trolig ikke hørte sammen fra begynnelsen. Vi vet ikke hvem som laget dem, eller når. Vi kjenner dem fra en liten islandsk skinnbok, *Codex Regius*, skrevet av rundt 1270 og kjent for omverdenen først i 1643.`,
      `### Tre slags litteratur`,
      { tab: [["Sjanger", "Hva det er", "Eksempel"], ["**Edda-dikt**", "dikt om guder (*gudedikt*) og helter (*heltedikt*). Ukjente opphavsfolk, enkelt språk", "om guder: Voluspå, Håvamål, Trymskvida. Om helter: diktene om Sigurd som drepte dragen Fåvne, og om Volund smed"], ["**Skaldedikt**", "vanskelige, kunstferdige dikt av navngitte skalder, ofte til ære for en konge", "versene til Egil Skallagrimsson"], ["**Saga**", "fortelling på prosa. *Kongesagaer* handler om norske konger, *islendingesagaer* (ættesagaer) om slekter på Island", "Sverres saga, Njåls saga, Egils saga, Laksdøla saga"]] },
      `I tillegg kommer lover, prekener og lærebøker. *Kongespeilet*, en norsk bok fra midten av 1200-tallet, er en samtale mellom en far og en sønn om handel, høflighet, isfjell og alt annet en ung mann burde vite noe om.

Handlingen i islendingesagaene foregår mest i tida rundt 900–1030. De ble skrevet på 1200- og 1300-tallet. Mellom hendelsene og bøkene ligger altså to til tre hundre år, og et religionsskifte. Forfatterne var kristne og skrev om forfedre som ikke var det. Å lese en saga er å lese middelalderens bilde av vikingtida.`,
      `### Sagastilen

En sagaforteller er sjelden inne i hodet på noen. Vi får vite hva folk gjør og sier, og må slutte oss til resten. Personene presenteres med slekt og et par ord om utseendet. De store følelsene ligger i korte replikker, ofte i form av *underdrivelser* (litoter): «Det var ikke lite han hadde å gjøre den dagen» kan bety at han slo i hjel seks mann.`,
      { regel: `- **Edda-dikt:** guder og helter, ukjent dikter.
- **Skaldedikt:** navngitt dikter, kenninger, fast form.
- **Saga:** prosa, sett utenfra, få ord om følelser.`, navn: "Norrøne sjangrer" },
      `### Skaldene og gåtene

I Egils saga kommer Egil til en gård der datteren er alvorlig syk. En nabogutt har ristet runer for å hjelpe, og det har gjort henne verre. Egil finner runene i senga, skraper dem vekk, brenner dem og kveder:`,
      { f: vers12(`Skalat maðr rúnar rísta,
nema ráða vel kunni.
Þat verðr mǫrgum manni,
es of myrkvan staf villisk.

Sák á telgðu talkni
tíu launstafi ristna.
Þat hefr lauka lindi
langs ofrtrega fengit.`, `Ingen skal riste runer
som ikke kan tyde dem vel.
Det hender mange menn
at de går vill i mørke staver.

Jeg så på skavet hvalbein
ti lønnstaver ristet.
De har gitt løkenes lind
en lang og altfor tung sorg.`), t: "Fra Egils saga, kapittel 72. Oversatt for boka. *Lønnstaver* er hemmelige tegn." },
      `*Løkenes lind* er en *kenning*. Skaldene bruker gjerne navn på trær når de mener mennesker, og løk er en av tingene de knytter til kvinner. Et tre blant løkene er altså en kvinne. En kenning har to ledd: et grunnord som ikke passer (*lind*), og et kjenneord som hjelper deg på vei (*løk*).`,
      { f: kjede12("Slik løses en kenning", [["bølgenes", "Hvor er vi?|På havet.", OKER12], ["hest", "Hva rir man på?|Noe som bærer.", BLA12], ["skip", "Det som bærer folk|over havet", GRO12]]), t: "Ordet *hest* mener ikke hest. Det mener «noe man rir på»." },
      `Andre kjente kenninger er *Frøyas tårer* (gull), *Odins drikk* (diktning), *våpnenes ting* (kamp) og *Ymes blod* (havet). Noen krever at du kan mytene. Den som ikke visste at gudene laget havet av blodet til jotnen Yme, sto igjen utenfor. Slik fungerer mye humor på nettet i dag også: Meningen er åpen, men bare for dem som kjenner referansen.`,
      `### Fire kasus

I norsk avgjør rekkefølgen hvem som gjør hva. *Kongen ga Gunnar en hest* betyr noe annet enn *Gunnar ga kongen en hest*. På norrønt sto det i endelsene. Ordets form viste hvilken oppgave det hadde i setningen, og formen kalles *kasus*.`,
      { f: under12(setn12([["Konungr", "nominativ: den som gir", BLA12], ["gaf", ""], ["Gunnari", "dativ: den som får", GRO12], ["hest", "akkusativ: det som gis", OKER12]]), setn12([["Hest", "akkusativ", OKER12], ["gaf", ""], ["konungr", "nominativ", BLA12], ["Gunnari", "dativ", GRO12]])), t: "«Kongen ga Gunnar en hest.» Ordene kan bytte plass uten at meningen snur, fordi endelsene følger med. Setningene er laget for boka." },
      { tab: [["Kasus", "Oppgave", "Entall", "Flertall"], ["Nominativ", "den som gjør noe", "hest**r**", "hest**ar**"], ["Akkusativ", "det handlingen gjelder", "hest", "hest**a**"], ["Dativ", "mottaker, og etter mange preposisjoner", "hest**i**", "hest**um**"], ["Genitiv", "eier og tilhørighet", "hest**s**", "hest**a**"]], t: "Bøyningen av *hestr* (hest) uten artikkel." },
      `Rester av dette bruker du hver dag. *Jeg/meg*, *hun/henne* og *de/dem* er kasus: Vi sier *hun så meg*, ikke *hun så jeg*. Uttrykk som *til fots*, *til sengs* og *til havs* har en gammel genitiv etter *til*. *I live* og *av gårde* har en gammel dativ. I noen dialekter i innlandet på Østlandet, i Trøndelag og på Nordvestlandet er dativ fortsatt levende.`,
      { eks: `Finn kasus i de tre substantivene: *Úlfr gaf hestinum mat* betyr «Ulv ga hesten mat». Hjelp: *hestinum* er «hesten» i bestemt form.`, los: [
        `**Hvem gjør noe?** Ulv gir. *Úlfr* har endelsen **-r**, som er nominativ entall i mange hankjønnsord.`,
        `**Hvem får?** Hesten får. *Hestinum* er dativ. Du kan kjenne igjen **-i** fra *hesti* og den bestemte endelsen *-num*.`,
        `**Hva blir gitt?** Mat. *Mat* (av *matr*) har mistet **-r** og er akkusativ.`,
        `**Prøv å bytte om.** *Hestinum gaf Úlfr mat* betyr fortsatt at Ulv ga. Hesten har ikke fått noen ny jobb.`] },
      { feil: `«Norrønt hadde fri ordstilling, så det var tilfeldig hvor ordene sto.»`, rett: `Ordstillingen var friere enn i dag, men ikke tilfeldig. Verbet sto som regel tidlig, og et ord som ble flyttet fram, fikk trykk: *Hest gaf konungr Gunnari* framhever at det var en *hest* han fikk.` }
    ], oppg: [
      { grad: 2, sp: `Bruk tabellen over bøyningen av *hestr*, og velg riktig form:

a) *Ek á ___* (jeg eier en hest, akkusativ entall)
b) *Tveir ___ hlaupa* (to hester løper, nominativ flertall)
c) *með tveim ___* (med to hester, dativ flertall)`, svar: `a) hest. b) hestar. c) hestum. Preposisjonen *með* styrer dativ her.` },
      { grad: 3, sp: `Lag to kenninger for ting fra ditt eget liv, og skriv løsningen under. Begge leddene må ha en grunn til å være der.`, svar: `Eksempel: «lommens lanterne» er en mobiltelefon. «Vinterens ku» er en brøytebil? Den siste virker ikke, for en brøytebil ligner ikke på en ku på noen måte. En god kenning har et grunnord som *ligner* i funksjon (lyser, bærer, eter) og et kjenneord som sier hvor vi er.` },
      { grad: 4, sp: `I Mortensson-Egnunds nynorsk er *orðstírr* blitt til *ordet um deg* og *gjetord*. På bokmål har andre brukt *ettermæle*. Drøft hva som går tapt og hva som blir tydeligere med hvert av ordene.`, svar: `*Ordet um deg* er nært det norrøne og viser at det gjelder noe folk sier. *Gjetord* betyr omdømme, men er uvant for mange i dag. *Ettermæle* gjør det klart at det gjelder etter døden, mens *orðstírr* også kan være noe du har mens du lever. Et godt svar viser at oversetteren må velge, og at valget styrer tolkningen: Handler strofen om å bli husket, eller om å oppføre seg slik at folk har noe godt å si nå?` },
      { grad: 5, sp: `*«Islendingesagaene er like upålitelige som romaner, og derfor uten verdi for den som vil vite noe om vikingtida.»* Skriv et svar på 120–180 ord. Bruk minst to av begrepene *samtid*, *avskrift*, *muntlig*, *kristen* og *sjanger*.`, svar: `Et godt svar går midt imellom. Sagaene er skrevet to–tre hundre år etter hendelsene, av kristne forfattere, og replikker og scener er formet av noen som kunne sjangeren. De kan derfor ikke brukes som referat. Men de bygger også på muntlig overlevering, på skaldevers som kan være eldre enn prosaen, og på god kjennskap til steder, slekter og lover. Dessuten er de sikre kilder til noe annet: hva folk på 1200-tallet mente om fortida. Påstanden blander sammen to spørsmål, om sagaen er en kilde til vikingtida, og om den er en kilde i det hele tatt.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Nidstanga på Herdla", ferd: ["l12-norron-les"], km: "KM14215", inn: [
      `Herdla er en flat øy nordvest for Bergen. I Egils saga har Egil nettopp drept flere menn der ute etter en strid om arv, og en av dem var kongens sønn. Kong Eirik og dronning Gunnhild har gjort ham fredløs, og nå skal han hjem til Island. Skipet er lastet, og vinden er god. Men han går i land én gang til:`,
      { les: "Fra Egils saga, kapittel 57", av: "Skrevet på Island på 1200-tallet. Oversatt for boka", tekst: `Da de var klare til å seile, gikk Egil opp på øya. Han tok en hasselstang i hånda og gikk ut på en bergknaus som vendte inn mot land. Så tok han et hestehode og satte det opp på stanga.

Deretter talte han fram en formel og sa: «Her setter jeg opp en nidstang, og jeg vender dette nidet mot kong Eirik og dronning Gunnhild.» Han snudde hestehodet inn mot land. «Jeg vender dette nidet mot landvettene som bor i dette landet, så de alle farer vill, og ingen av dem finner hjem før de har drevet kong Eirik og Gunnhild ut av landet.»

Så stakk han stanga ned i en bergkløft og lot den stå. Han vendte hodet inn mot land, og han ristet runer på stanga, og de sier hele denne formelen.

Etter det gikk Egil om bord.` },
      { f: nidstang12, t: "Nidstanga slik sagaen beskriver den. *Nid* er en grov, offentlig hån. *Landvetter* er vesener som ble tenkt å verne et land. Runene er vår gjetning: Sagaen gjengir ikke selve innskriften." },
      `Tre ting er verdt å legge merke til.

**Egil er rasende, og det står ikke noe sted.** Vi får se en mann som finner fram en stang, et hestehode og en kniv, og som gjør alt i rekkefølge. Raseriet ligger i hvor grundig han er. Sagaen lar handlingen være følelsen.

**Han truer ikke kongen direkte.** Forbannelsen går til landvettene. De skal bli så forvirret at de jager kongen selv. Det er en omvei, og den sier noe om hva en sagaforfatter på 1200-tallet regnet med at leserne ville forstå om eldre tro.

**Skriften er en del av handlingen.** Runene gjør at ordene blir stående når Egil har seilt. På Bryggen brukte folk runer til å merke sekker. I sagaen brukes de til å jage en konge. Begge deler kan være sant om den samme skriften. Vi bør likevel huske at det ene er en gjenstand vi har, og det andre er en fortelling.`,
      { regel: `1. **Hva gjør de?** Følg handlingene, også de små.
2. **Hva sier de?** Korte replikker er ofte de viktigste.
3. **Hva mangler?** Der fortelleren tier, skal du lete.
4. **Hva står på spill?** Ære, ætt, et løfte, en lov.
5. **Finnes det varsler?** Drømmer, snublende hester og ord som kommer for lett.`, navn: "Fem spørsmål til en norrøn tekst" },
      `### Bergtora går inn igjen

*Njåls saga* regnes som den største av islendingesagaene. Mot slutten har fiendene til sønnene hans omringet gården og satt fyr på den. Lederen, Flose, lar kvinner, barn og tjenere gå ut. Han vil også slippe ut Njål, som er gammel, og kona hans, Bergtora:`,
      { les: "Fra Njåls saga, kapittel 129", av: "Skrevet på Island omkring 1280. Oversatt for boka", tekst: `Flose sa: «Jeg vil by deg å gå ut, Njål bonde, for du fortjener ikke å brenne inne.»

Njål sa: «Jeg vil ikke gå ut, for jeg er en gammel mann og lite i stand til å hevne sønnene mine, og jeg vil ikke leve med skam.»

Da sa Flose til Bergtora: «Gå ut, du, for jeg vil ikke for noen pris at du skal brenne inne.»

Bergtora sa: «Jeg ble gitt til Njål da jeg var ung, og jeg har lovet ham at ett og det samme skulle gå over oss begge.»

Så gikk de inn igjen begge to.

Bergtora sa: «Hva skal vi nå finne på?»

«Vi går til sengs og legger oss,» sier Njål. «Jeg har lenge vært glad i å hvile.»` },
      `Her er det lett å lese for fort. Njål avslår av hensyn til æren: Lever han videre uten å kunne ta hevn, lever han i skam. Bergtora avslår av en annen grunn. Hun viser til et løfte.

Ordet *gitt* er et hint om samfunnet. Hun ble *giftet bort*, og hun valgte det neppe alene. Løftet er derimot hennes eget, og hun holder det når ingen krever det av henne. Så stiller hun et helt praktisk spørsmål, og Njål svarer med noe som ligner en vits om at han er lat. Avstanden mellom det de sier, og det som kommer til å skje, er så stor at leseren må fylle den selv. Det er *underdrivelsen* på sitt beste.`,
      { tenk: `Hva mister teksten hvis vi legger til denne setningen etter replikken til Njål: «Han tok hånda hennes, og begge visste at de var redde, men de elsket hverandre»?`, svar: `Setningen gjør jobben for leseren. Da slutter vi å lete, og scenen blir mindre. Den sier også mer enn sagaen vet: Kanskje var de redde, kanskje var de rolige. Den originale teksten lar oss tenke begge deler på én gang.` },
      `### Verden går under og kommer opp igjen

Edda-diktene bruker et annet språk enn sagaene. De kan være både store og kompakte. I *Voluspå*, «det volven spår», forteller en spåkvinne Odin om verdens begynnelse og slutt:`,
      { f: vers12(`Sól tér sortna,
sígr fold í mar,
hverfa af himni
heiðar stjǫrnur;
geisar eimi
ok aldrnari,
leikr hár hiti
við himin sjalfan.

Sér hon upp koma
ǫðru sinni
jǫrð ór ægi
iðjagræna;
falla forsar,
flýgr ǫrn yfir,
sá er á fjalli
fiska veiðir.`, nn(`Sol mun svartne,
sig jord i hav,
av himmelen kverv
klåre stjernur.
Eimen gøyser,
og elden sleikjer.
Logar leikar
lukt til himmels.

Ser ho upp koma
andre gongen
jord or havet
atter grønklædd.
Fossane fell,
flyg ørn yver,
ho som på fjell
fisken veider.`), ["Norrønt", "Nynorsk ved Mortensson-Egnund, 1928"]), t: "Voluspå, strofe 57 og 59. *Kverv* betyr forsvinner, *eimen* er røyken, og *lukt* betyr her rett." },
      `Hør hvordan linjene henger sammen to og to. Den første *s*-en i *Sól* svarer på *sortna* og på *sígr* i neste linje. Rimet sitter i begynnelsen av trykktunge ord og kalles *bokstavrim*. Oversetteren har beholdt mye av det: *Sol … svartne … sig*, *Logar leikar lukt*.

Mellom de to strofene ligger ragnarok. Så kommer jorda opp av havet, grønn en gang til. En ørn flyr over fossen og fisker. Etter alle gudene er det en fugl på jakt etter mat som får vise at verden er i gang igjen. Noen forskere mener at de siste strofene er påvirket av kristne forestillinger om en ny himmel og en ny jord. Diktet kan ha blitt til i en tid da begge verdensbildene fantes ved siden av hverandre.`,
      { eks: `Skriv et tolkningsavsnitt om Bergtora-replikken. Du har notatene *løfte*, *gitt bort*, *kort replikk*, *ære*.`, los: [
        `**Velg én påstand.** Alle fire notatene er for mye. «Replikken viser at Bergtora forstår troskap som noe hun selv har bestemt.»`,
        `**Sitér det som trengs, og ikke mer.** Hun sier at hun «ble gitt til Njål», men at hun «har lovet» ham noe.`,
        `**Forklar forskjellen.** Det første verbet er passivt: noe ble gjort med henne. Det andre er aktivt: Hun lovet.`,
        `**Sett det i sammenheng.** Njål avslår tilbudet på grunn av æren. For Bergtora er grunnen et løfte. Sagaen lar dem dø sammen, men av hver sin grunn.`,
        `**Ta et forbehold.** Vi leser en scene som ble skrevet rundt 270 år etter brannen den forteller om. Det er forfatterens Bergtora vi møter.`] },
      { gjor: `Fortell en hendelse fra ditt eget liv i sagastil, 100–150 ord. Regler: tredjeperson, ingen ord for følelser, minst to replikker, og ett varsel. Les den høyt for noen, og spør hva de tror personene følte.`, navn: "Din egen saga" }
    ], oppg: [
      { grad: 1, sp: `Finn i utdraget fra Egils saga:

a) to ting Egil trenger for å lage nidstanga
b) hvem forbannelsen skal virke på først
c) hvordan ordene blir værende på øya når Egil har dratt`, svar: `a) En hasselstang og et hestehode (og noe å riste runer med). b) Landvettene, som så skal drive bort kongen og dronningen. c) Han rister dem i stanga med runer.` },
      { grad: 2, sp: `Njål og Bergtora får det samme tilbudet og svarer nei begge to. Skriv én setning om grunnen til hver av dem.`, svar: `Njål vil ikke leve i skam når han er for gammel til å hevne sønnene. Bergtora har lovet Njål at de skal dele skjebne.` },
      { grad: 4, sp: `Sammenlign ordet *gitt* i Bergtoras replikk med ordet *sier* i «Gyda sier at du skal gå hjem». Hva forteller de to verbene om kvinnene i tekstene, og hva forteller de ikke?`, svar: `«Gitt» viser at andre bestemte over ekteskapet til Bergtora. «Sier» viser at Gyda ga en beskjed og regnet med å bli hørt. Sammen viser de at kvinner kunne være både under andres makt og ha ordet selv. Men den ene teksten er en saga skrevet lenge etter, trolig av en mann, og den andre er en ekte beskjed på seks ord. Ingen av dem forteller hvordan kvinner flest hadde det. Et godt svar sier fra om at kildene er av ulikt slag.` },
      { grad: 5, sp: `Skriv en ny strofe på åtte korte linjer om noe som går under, eller kommer tilbake, der du bruker bokstavrim i minst fire av linjene. Skriv så tre setninger om hva bokstavrimet gjorde med ordvalget ditt.`, svar: `Eksempel: «Neon nikker / over nattbutikken, / regnet renner / fra reklametaket. / Så blir det mørkt. / En måke våkner, / trår i en pytt / og tar en potet.» Kommentaren bør være konkret: at rimet tvang deg til korte ord, til å bytte *butikk* med *nattbutikk*, eller til å stryke noe som ikke passet. Bokstavrimet skal sitte på trykktunge stavelser. *Beskjed* rimer derfor på *skjell* og ikke på *bil*.` }
    ], antall: [0, 1, 1, 1, 0] },
    { navn: "Kongen ber om måtehold", ferd: ["l12-norron-sammenlign"], km: "KM14215 KM14222", inn: [
      `Våren 1186 lå det skip fra mange land på Vågen i Bergen. Tyske kjøpmenn hadde ført med seg så mye vin at den var like billig som øl. En krangel om en vinkanne endte med våpen og døde på begge sider. Etter enda flere slagsmål, også blant kongens egne menn, kalte kong Sverre byen til ting og holdt en tale. Den er gjengitt i *Sverres saga*:`,
      { les: "Kong Sverres tale i Bergen, 1186", av: "Sverres saga, kapittel 104. Oversatt av Gustav Storm og Alexander Bugge, 1914", tekst: `«Vi vil takke alle engelske mænd, fordi de er kommet hit, dem, som har bragt hvete og honning, hvetemel eller klæde […]. Men de tyske mænd, som er kommet hit i stor mængde og med store skibe, vil flytte herfra smør eller skreid […], men i stedet kommer vin, som folk har git sig til at kjøpe, baade mine mænd, bymænd og kjøbmænd. Av dette kjøp er kommet meget ondt, men intet godt. […]

Det er en anden følge av drikken, at den dræper alt minde, og at en glemmer alt det, som skulde mindes. Det er den tredie, at en blir ivrig efter alle uretfærdige ting; en ræddes da ikke for at ta med uret gods eller kvinder. […]

Tænk nu paa, hvor ulikt dette liv er, hvad det skulde være; ti i alle ting skulde det være maatehold. Hærmænd skulde i fred være stilfærdige som lam, men i ufred stridbare som løven.»` },
      `Oversettelsen er over hundre år gammel og har rettskrivingen fra 1907: *mænd*, *skulde*, *git*. *Ti* betyr «for».

Kongen gjør flere ting på én gang. Han takker noen for å kunne kritisere andre. Han regner opp følgene, én etter én, som en liste folk kan huske på vei hjem. Og han gjør et økonomisk problem til et moralsk: Landet mister smør og tørrfisk og får fyll igjen. At han legger skylda på de tyske kjøpmennene, er praktisk for en konge som må fordele den på noen. Det var hans egne menn som sloss sist.`,
      { regel: `Spør om tre ting:

- **Hva er likt?**
- **Hva er ulikt?**
- **Hvorfor?** Det siste spørsmålet er det viktigste.`, navn: "Å sammenligne to tider" },
      `### Den samme gata, 840 år seinere

Denne teksten er skrevet for boka. Avsenderen er oppdiktet, men natteravner finnes i mange norske byer:`,
      { les: "Klokka halv tre", av: "Lesarinnlegg, skrive for boka", tekst: nn(`Klokka er halv tre, og eg har delt ut fjorten flasker vatn. Vi er fire vaksne med refleksvest. Ingen av oss held tale.

Eg trur ikkje folk drikk fordi dei manglar opplysningar. Han som sit på kantsteinen og leitar etter ein sko han har på seg, veit godt at alkohol er usunt. Han fekk det forklart på ungdomsskulen, med plansje.

Det som manglar, er som regel nokon som ser han. Ein kamerat som ringjer. Ein bartendar som seier at no held det. Ein drosje som stoppar.

Byen tener godt på helga. Då er det rimeleg at byen òg er med når ho er slutt. Vi treng ikkje strengare ord. Vi treng to toalett til, betre nattbuss og fleire som gidd å stå her.`) },
      { tab: [["", "Kong Sverre, 1186", "Natteravnen i dag"], ["**Problemet**", "slagsmål, tapte varer, tapt ære", "folk som er alene og sårbare"], ["**Skylda**", "kjøpmennene, og den som ikke styrer seg", "ingen enkeltperson, men byen har et ansvar"], ["**Løsningen**", "hver mann må holde måte", "vann, toaletter, buss, folk som bryr seg"], ["**Makten**", "kan true med livet og eiendelene deres", "kan dele ut vann"]] },
      `Likheten er problemet. Ulikheten er hvem som skal løse det. For Sverre er *måtehold* noe en mann skylder kongen, ætta og Gud. For natteravnen er det noe en by kan gjøre lettere eller vanskeligere. Bak det ligger et samfunn med kommuner, skatt og helsevesen, og en tanke om at det offentlige har ansvar for den enkelte. Når du har funnet det, har du svart på *hvorfor*.`,
      `### Fem verdier som går igjen`,
      { tab: [["Verdi", "I norrøne tekster", "Hvorfor den var viktig"], ["**Ære**", "Njål vil heller dø enn å leve i skam", "Uten politi var ryktet et vern. Den som ble sett på som svak, kunne bli angrepet."], ["**Ætt**", "*deyja frændr*. Slekta nevnes før personen", "Slekta hjalp deg på tinget, betalte bot og tok hevn."], ["**Skjebne**", "varsler, drømmer, norner", "Når utfallet er gitt, blir det viktige hvordan du møter det."], ["**Gjest\u00adfrihet**", "«Ild trenger den som kommer inn», sier Håvamål", "Lange avstander og kaldt vær. Neste gang var det du som banket på."], ["**Måtehold**", "Sverres tale, Håvamål om øl", "Den fulle taler over seg og blir et lett bytte."]] },
      `Ingen av disse er borte. Vi snakker om omdømme, familie, flaks, dugnad og balanse. Forskjellen ligger ofte i hva som sto på spill, og i hvem som tar ansvaret nå. Hevn er et godt eksempel. I sagaene er den gjerne en plikt. I dag er den forbudt, fordi staten har overtatt retten til å straffe.`,
      `### Hvem snakker i kildene?

Det finnes en felle her. Vi sier lett «vikingene mente», når vi burde si «i denne teksten». Tekstene handler mest om de mektige. Trellene, som eide lite og ofte ikke ble regnet med, kommer sjelden til orde. Og noen har betalt for skinnet.

I Sverres saga står det rett ut. Prologen forteller at den islandske abbeden Karl Jónsson skrev den første delen av boka, mens kong Sverre selv satt over ham og bestemte hva som skulle skrives. Talen om måtehold står lenger ute i sagaen, og forskerne er uenige om hvor langt kongens kontroll rakk. Uansett er dette en saga på kongens side. Vi har ingen kjøpmanns versjon av hva som skjedde den våren.`,
      { visste: `I *Kongespeilet* gir faren sønnen et råd som er blitt mye sitert: *nemdu allar mállyzkur, en allra helzt latínu ok vǫlsku, þvíat þær tungur ganga víðast; en þó týndu eigi at heldr þinni tungu.* Lær alle språk, men aller helst latin og fransk, for de rekker lengst, men mist likevel ikke ditt eget språk. Boka er norsk, fra midten av 1200-tallet, og ble trolig skrevet i miljøet rundt kongen.` },
      { f: merk12(`Både kong Sverre og natteravnen i «Klokka halv tre» skriver om fyll i Bergen, men de er uenige om hvor problemet sitter. [1] Kongen regner opp hva drikken gjør med den enkelte: Den «dræper alt minde» og gjør en «ivrig efter alle uretfærdige ting». [2] Natteravnen avviser at slike opplysninger hjelper. Mannen på kantsteinen fikk det forklart «på ungdomsskulen, med plansje». [3]

Forskjellen henger sammen med hva avsenderne har å rutte med. En konge i 1186 kunne true og formane, men han hadde ingen nattbuss å sette inn. [4] Når natteravnen i stedet ber om toaletter og busser, er det fordi vi i dag regner med at noen har ansvaret for slikt. Måteholdet er flyttet fra mannen til byen. [5]`, ["Påstand som gjelder begge tekstene, med en forskjell i samme setning.", "Korte sitater, bygd inn i egne setninger.", "Sitatet på nynorsk står på nynorsk. Slik skal det være.", "Kontekst som forklarer valget. Litt tørr humor er lov, så lenge det er riktig.", "Avsnittet ender i en betydning, ikke i en oppsummering."], { tittel: "Fra en sammenligning, skrevet for boka" }) },
      { feil: `«Før var folk opptatt av ære, men i dag er vi mer opptatt av oss selv.»`, rett: `Skriv om tekstene i stedet for om «folk». «I Njåls saga er ære noe andre gir deg, og som du kan miste på ett øyeblikk. I leserinnlegget er det ingen som vurderer mannen på kantsteinen. Det er de forbipasserende som blir målt.»` }
    ], oppg: [
      { grad: 2, sp: `Finn i talen til Sverre et sted der han

a) bruker en kontrast mellom to grupper
b) regner opp
c) bruker et bilde fra dyreriket`, svar: `a) De engelske mennene blir takket, de tyske blir kritisert. b) «Det er en anden følge … Det er den tredie …» c) Hærmenn skal være stille som lam i fred og stridbare som løven i ufred.` },
      { grad: 3, sp: `Strofe 47 i Håvamål lyder slik på nynorsk:

*Ung var eg fordom, eg einsaman fór, vegvill då eg vart. Rik eg tottest når eg råka einkvar; mann er manns gaman.*

Hva er rikdom her? Sammenlign med rikdommen i «Fe dør».`, svar: `Rikdom er å møte et annet menneske når du har gått deg vill. I «Fe dør» er rikdom (fe) noe du mister uansett. Begge strofene setter det som er mellom mennesker, høyere enn eiendom, men på ulik måte: Den ene handler om selskap mens du lever, den andre om det folk sier om deg etterpå.` },
      { grad: 4, sp: `En medelev vil skrive at *måtehold er det samme i dag som i norrøn tid*. Finn ett argument for og ett mot, og skriv en nyansert versjon av påstanden.`, svar: `For: Både Håvamål, Sverres tale og dagens helseråd advarer mot det samme, at for mye gjør deg dårligere til å dømme. Mot: Grunnene er ulike. Hos Sverre står ære, eiendom og sjelens frelse på spill, i dag er det oftest helse og trygghet. Nyansert: «Rådet om måtehold har overlevd nesten uendret, men begrunnelsen har skiftet fra ære og frelse til helse.»` },
      { grad: 5, sp: `Skriv talen de tyske kjøpmennene aldri fikk gjengitt, 120–180 ord. De svarer Sverre på tinget. Skriv så 3–5 setninger om hva det gjør med vårt bilde av hendelsen at bare den ene siden er bevart.`, svar: `Gode svar lar kjøpmennene ha rimelige argumenter: De selger det folk vil kjøpe. Byen tjener på handelen. Det var nordmenn som ville bryte opp boden da tjeneren nektet å hente mer vin, slik sagaen selv forteller. Kommentaren kan ta med at sagaen faktisk gir dem et lite forsvar uten å si det, og at vi leser konflikten gjennom en tekst som er på kongens side.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Test deg selv: råd fra Den høye", km: "KM14215 KM14219", inn: [
      `Her er tre strofer fra Håvamål som du ikke har fått forklart. Les dem på norrønt først, og se hvor mange ord du kjenner igjen før du ser på den nynorske teksten.`,
      { f: vers12(`Vin sínum
skal maðr vinr vera,
þeim ok þess vin;
en óvinar síns
skyli engi maðr
vinar vinr vera.

Haltr ríðr hrossi,
hjǫrð rekr handar vanr,
daufr vegr ok dugir,
blindr er betri
en brenndr séi,
nýtr manngi nás.

Bú er betra,
þótt lítit sé,
halr er heima hverr;
þótt tvær geitr eigi
ok taugreftan sal,
þat er þó betra en bæn.`, nn(`Venen sin
skal ein vera ven,
honom og hans ven.
Men med uvens ven
venskap halde
høver ’kje fagna folk.

Er du halt, kann du ride,
handlaus gjæte,
er du dauv, kann du duga i strid.
Blind er betre
enn brend å vera;
daud mun ein lite duga.

Eit lite bu
er betre enn inkje,
heime er kvar mann herre.
Hev du geiter tvo
og ein tausperra sal,
då tarv du ikkje tigge.`), ["Norrønt", "Nynorsk ved Mortensson-Egnund, 1928"]), t: "Håvamål, strofe 43, 71 og 36. *Brend* betyr brent, altså død. *Tausperra sal* er et hus med tak av tau i stedet for skikkelige bjelker." },
      `### Et svar til Den høye

Dette diktet er skrevet for boka. Det bruker formen fra Håvamål og snur på noe av innholdet:`,
      { les: "Råd frå Den låge", av: "Skrive for boka", dikt: true, tekst: nn(`Vennen din
skal du svare i dag.
I morgon har han sett
at du las det.

Ta ikkje telefonen
med til middag.
Han blir ikkje mett,
og det blir ikkje du.

Eit lite rom
er betre enn utsikt
når husleiga
forfell den femtande.

Batteriet døyr,
abonnementet døyr,
sjølv døyr du ein gong.
Bileta blir liggande
hos nokon
som sel plass.`) },
      `### Å skrive når du ikke har fasiten

Oppgavene under ber deg tolke. Da er det lett å bli stående mellom to dårlige valg: å skrive noe så forsiktig at det ikke sier noe, eller å si noe du ikke kan vise. Her er en framgangsmåte som pleier å hjelpe:

1. **Oversett til din egen norsk**, linje for linje, også når det blir stygt. *Haltr ríðr hrossi*: «Halt rir hest.» *Hjǫrð rekr handar vanr*: «Flokk driver en som mangler hånd.»
2. **Finn mønsteret.** Tre mennesker som mangler noe, og tre ting de likevel kan gjøre. Så en bråstopp: den døde, som ikke kan noe.
3. **Si hva mønsteret mener.** Strofen måler mennesker etter hva de kan brukes til. Den rommer flere enn man skulle tro, og den gjør det av praktiske grunner.
4. **Spør hva vi reagerer på.** Mange i dag vil si at et menneske har verdi uansett hva det er i stand til. Strofen sier noe annet, men den avviser også tanken om at den som er halt, døv eller blind, ikke hører til.
5. **Skriv påstanden til slutt, og flytt den først.**

Punkt 5 høres bakvendt ut, men de færreste vet hva de mener før de har skrevet litt. Leseren trenger ikke få vite det.`,
      { les: "Hva kan en død brukes til?", av: "Et kort svar om strofe 71, skrevet for boka", tekst: `Strofe 71 i Håvamål er en liste som ender i ingenting. Den halte kan ri, den håndløse kan gjete, og den døve kan duge i strid. Så kommer den døde, og han duger ikke til noe. Poenget er enkelt: Det er bedre å være skadet enn å være død.

Det påfallende er hvordan strofen måler. Den spør ikke hvordan mennesket har det, men hva det kan gjøre. I et samfunn der gårder skulle drives og forsvares, var det antagelig en trøst. Den som hadde mistet en hånd, var fortsatt til nytte, og derfor hørte han til. I dag ville mange snu på det og si at han hører til uansett. Helt fremmed er tankegangen likevel ikke. Også vi spør gjerne om hva folk gjør før vi spør om hvordan det går.

Den siste linja er kortest og hardest: *nýtr manngi nás*. Ingen har nytte av et lik. Oversetteren har mildnet den til at en død «mun … lite duga». Det norrøne ordet *manngi* betyr «ingen», og det er ikke noe «lite» i det.

Diktet er samlet av flere kilder, og vi vet ikke hvem som sa dette først. Men den som gjorde det, hadde tenkt over hvor lite som skal til for å være med.` },
      `Svaret er på litt under 200 ord. Det har én påstand (strofen måler mennesker etter nytte), viser den i teksten, bruker samfunnet til å forklare den og vender den mot vår egen tid. Det legger også merke til noe i oversettelsen. Det siste er mulig for deg også, så lenge du har originalen ved siden av og en norrøn ordbok på nett. Prøv det i oppgavene.`
    ], oppg: [
      { grad: 1, sp: `Hvilken norrøn verdi handler hver av strofene mest om?

a) «Venen sin skal ein vera ven»
b) «Eit lite bu er betre enn inkje»`, svar: `a) Troskap og ære i vennskap. Vennskap var også et forbund mot fiender. b) Selvstendighet: å være herre i eget hus og slippe å tigge. Det henger sammen med ære.` },
      { grad: 2, sp: `Finn tre ord i de norrøne strofene som er nesten like på norsk i dag, og ett som er helt annerledes.`, svar: `Eksempler på like: *vinr* (venn), *blindr* (blind), *betri/betra* (bedre), *heima* (hjemme), *geitr* (geiter), *ríðr* (rir). Annerledes: *hjǫrð* (flokk, men jf. *hjord*), *nás* (av *nár*, lik), *halr* (mann), *hross* (hest, men jf. engelsk *horse*).` },
      { grad: 3, sp: `Ordet *vinr* står i tre former i den første strofen: *vin*, *vinr* og *vinar*. Hvilket kasus har *vinar* i «óvinar síns … vinar vinr», og hvordan ser du det?`, svar: `Genitiv entall. «Óvinar vinar vinr» betyr «venn av uvennens venn», og genitiv viser hvem noe eller noen hører til. (*Vin* i første linje er dativ entall, og *vinr* er nominativ.)` },
      { grad: 4, sp: `Sammenlign «Råd frå Den låge» med Håvamål, i en tekst på 150–200 ord. Ta med ett trekk ved formen og ett ved innholdet, og svar på spørsmålet *hvorfor*.`, svar: `Form: Begge har korte linjer og korte råd i du-form, og den siste strofen etterligner «Deyr fé» med tre ledd som dør. Innhold: Håvamål slutter med at ordet om deg lever videre. I det nye diktet er det bilder som blir igjen, og de ligger hos «nokon som sel plass». Ettermælet er altså ikke lenger noe folk sier, men noe et firma lagrer. Hvorfor: Diktene er laget i samfunn der minnet tas vare på på ulik måte, i det ene muntlig, i det andre digitalt. Pass på at du ikke bare skriver at det ene er alvorlig og det andre morsomt.` },
      { grad: 5, sp: `*«Norrøne tekster er viktigst for dem som vil vite hvor vi kommer fra.»* Drøft påstanden i 250–300 ord. Bruk minst to tekster fra kapitlet, og ta med hvem som ikke kommer til orde i dem.`, svar: `Se etter dette: 1) Det påstanden har rett i: Språk, navn, lover og fortellinger henger sammen med norrøn tid. 2) Et motargument: Tekstene har verdi for alle som leser dem, fordi de handler om svik, sorg og løfter (Bergtora, Håvamål). «Vi» er dessuten et vidt ord i et land der folk har røtter mange steder. 3) Kildekritikk: Sagaene ble skrevet på Island, av kristne, om de mektige. Treller og fattige er det lite av, og samene er oftest sett utenfra. 4) En konklusjon som velger noe, for eksempel at tekstene sier mest om hvem *de* ville være, og at det er like interessant.` }
    ] }
  ],
  sam: ["Edda-dikt handler om guder og helter, skaldedikt er kunstferdige dikt med kjent skald, og sagaer er fortellinger på prosa.", "Norrønt hadde fire kasus. Endelsen viste hvilken oppgave ordet hadde, så ordene kunne flyttes.", "En kenning er en omskriving med et grunnord som ikke passer, og et kjenneord som hjelper.", "Sagaen ser personene utenfra. Let etter følelsene i handlinger, replikker og det som ikke sies.", "Når du sammenligner to tider, spør du hva som er likt, hva som er ulikt, og hvorfor.", "Spør alltid hvem som skrev, hvem som betalte, og hvem som ikke kom til orde."],
  samf: kjede12("Slik leser du en norrøn tekst", [["Handling", "Hva gjør|de?", BLA12], ["Replikk", "Hva sies,|og hva ikke?", OKER12], ["Verdi", "Hva står|på spill?", GRO12], ["Kilde", "Hvem skrev,|og når?", LIL12]])
}]]);
}
