/* Musikk 8, slutten av kapittel 5: ungdomskultur, dans og spor 5. Settes inn av musikk-8d.js gjennom BOKER["musikk-8"].k5(). */
{
const { S, PAPIR, ROD, BLA, GRONN, C, R, G, TX, strek, fig, seri, sang, O, to, stabel, ark, SKRIFT } = BOKER["musikk-8"].v();
const setliste = () => ark(560, 500, `<g ${SKRIFT}>` + TX(56, 78, "Kaldt vann", { s: 34, a: "start" }) + strek("M56 90H232", S, 1.6) + ["Johnny B. Goode", "Hound Dog", "Blowin’ in the Wind", "No Woman, No Cry", "I Will Survive  (raskere!)", "Rapper’s Delight  (bare første vers)", "Sámiid ædnan  (husk munnspill)", "Under gata  (vår)"].map((t, i) => TX(60, 134 + i * 40, i + 1 + ".  " + t, { s: 24, a: "start", v: 500 })).join("") + "</g>" + G(486, 440, 1, seri(3, i => strek(`M${-30 + i * 7} ${-16 + i * 5}C-10 ${-30 + i * 9} 12 ${8 + i * 3} 26 ${-10 + i * 6}`, "#b7a98a", 2.4))), "En håndskrevet låtliste med overskriften Kaldt vann og åtte låter: Johnny B. Goode, Hound Dog, Blowin’ in the Wind, No Woman, No Cry, I Will Survive, Rapper’s Delight, Sámiid ædnan og til slutt Under gata, merket vår", { f: "#f3ead2" });
const brev = () => ark(600, 300, TX(56, 74, "GRUNNVIK KOMMUNE", { s: 20, a: "start", k: 'letter-spacing="1.5"' }) + TX(544, 74, "18. august 1986", { s: 18, a: "end", v: 500 }) + TX(56, 122, "Til brukerne av tilfluktsrommet, Torgveien 8", { s: 19, a: "start" }) + TX(56, 162, "Fra 1. september 1986 er rommet stengt for band.\nLåsen byttes samme dag, og hylle til arkivet\nskrus opp langs bakveggen i uke 36.", { s: 19, a: "start", v: 500 }) + TX(56, 262, "Utstyr som ikke er hentet, blir kastet.", { s: 19, a: "start", v: 500 }), "Brev fra Grunnvik kommune, datert 18. august 1986: Fra 1. september 1986 er rommet stengt for band. Låsen byttes samme dag, og hylle til arkivet skrus opp langs bakveggen i uke 36. Utstyr som ikke er hentet, blir kastet", { f: "#fbfbf8", bak: ["#8a6544", "#74532f"] });
BOKER["musikk-8"].k5 = () => [
  { navn: "Musikk og ungdomskultur 1950–1980", ferd: ["mu8-ungdomskultur"], km: "KM13733", antall: [1, 2, 2, 1, 1], inn: [
    `Før 1950 gikk du stort sett rett fra å være barn til å være en liten voksen. Du fikk de samme klærne, den samme musikken og ofte den samme jobben som foreldrene dine.

Så skjedde det noe. Etter andre verdenskrig vokste økonomien. Flere gikk lenger på skole. Tenåringer fikk **fritid** og **egne penger**, og platespillere og plater ble billigere. For første gang fantes det en stor gruppe som verken var barn eller voksne, og bransjen begynte å lage musikk til dem.

En **ungdomskultur** er lyd, klær, ord og steder som unge deler, gjerne på en måte som får voksne til å spørre om det *må* være så høyt. En mindre gruppe med sin helt egen stil, litt på siden av resten, kalles en **subkultur**. Punkerne ble en av dem.

### 1950-tallet: rock 'n' roll

I september 1956 gikk en amerikansk rockefilm på kino i Oslo. Etterpå var det bråk i gatene flere kvelder på rad. Avisene skrev om ville tilstander. Musikken ble kalt farlig, og noen mente den burde forbys. To år senere kom noen av de første norske rockeplatene. En av artistene kalte seg **Rocke-Pelle**.

### 1960-tallet: viser og protest

I USA sang **Bob Dylan** og **Joan Baez** om krig og borgerrettigheter. «Blowin' in the Wind» (1963) stiller ni spørsmål og svarer ikke på noen av dem. I Norge kom **visebølgen**: en stemme, en gitar og tekster på norsk om ting som betydde noe. Åse Kleveland, Lillebjørn Nilsen og mange andre samlet unge på små, røykfylte klubber.

Bandene begynte også å skrive låtene selv. Tekstene handlet om livet deres, ikke om det en låtskriver på et kontor trodde de tenkte på.`,
    { f: F.musikktid({ kun: ["rock", "pop", "disko", "punk", "hiphop"], per: 5 }), t: "Fem stiler på under tretti år. På 1970-tallet levde nesten alle samtidig." },
    `### 1970-tallet: mange scener på en gang

**Reggae** kom fra Jamaica rundt 1968. Tekstene handlet om urettferdighet, tro og frihet. **Bob Marley** ble verdensstjerne, blant annet med «No Woman, No Cry» (1974). Gitaren hogger på «og», og basstromma venter til slag 3. Det kalles **one drop**: Den første er sluppet.

**Disco** vokste fram på klubber i New York og andre byer, der svarte, latinamerikanere og skeive kunne danse i fred. Basstromma gikk på alle fire slagene, så ingen kunne miste takten. «I Will Survive» med **Gloria Gaynor** (1978) ble en sang for alle som hadde fått nok.

**Punken** smalt i New York og London rundt 1976. Den var kort, rask og rå, og budskapet var **gjør det selv**: Tre akkorder holder. Kan du ikke trykke et blad, kopierer du et. Slike hjemmelagde blader heter *fanziner*.

**Hiphopen** begynte i Bronx i New York. 11. august 1973 holdt **DJ Kool Herc** fest i bygget der familien bodde. Han brukte to platespillere til å gjenta det stedet i låta der bare trommene spilte, for det var da folk danset villest. I 1979 kom den første raplåta som ble en stor hit: «Rapper's Delight».`,
    { f: stabel(F.trommer({ basstromme: "........x.......", kantslag: "........x.......", hihat: "x.x.x.x.x.x.x.x." }, { spill: true, bpm: 76 }), F.trommer({ basstromme: "x...x...x...x...", skarptromme: "....x.......x...", hihat: "..x...x...x...x." }, { spill: true, bpm: 118 }), F.trommer({ basstromme: "x.....x.x.x.....", skarptromme: "....x.......x...", hihat: "x.x.x.x.x.x.x.x." }, { spill: true, bpm: 172 })), t: "♪ Hør på nettsiden. Øverst reggae (76 bpm), i midten disco (118), nederst punk (172). Se hvor basstromma står. Det er nesten hele forskjellen." },
    { tab: [["Stil", "Møtested", "Tegn", "For eller imot"], ["Rock 'n' roll", "kino, kafé", "hår og dongeri", "mot å være liten voksen"], ["Viser", "viseklubb", "kassegitar", "for fred, for norsk språk"], ["Reggae", "gata, dansefest", "rødt, gult, grønt", "mot urettferdighet"], ["Disco", "klubb", "glitter", "for å få være den du er"], ["Punk", "kjeller", "nåler og tusj", "mot flinke folk"], ["Hiphop", "park, gård", "joggesko", "for å få plass"]], t: "Grovt tegnet. Folk var ikke bare én ting, og mange gikk på både disco og punk." },
    `### Teknologien i lomma

I 1963 kom **kompaktkassetten**. Nå kunne du ta opp selv, kopiere fra en venn og lage din egen rekkefølge. Bransjen var redd for at ingen ville kjøpe plater. Den samme redselen kom igjen med CD-brenneren, fildelingen og nettet. Hver gang ble musikken værende, mens måten å tjene penger på måtte byttes ut.`,
    { regel: "Når du forklarer en ungdomskultur, spør du:\n1. **Hvem** laget den, og for hvem?\n2. **Hvor** møttes de?\n3. **Hva** var de for eller imot?\n4. **Hvilken teknologi** gjorde det mulig?", navn: "Fire spørsmål" },
    { eks: "Bruk de fire spørsmålene på hiphopen i Bronx på 1970-tallet.", los: ["**Hvem?** Unge i bydelen, mange av dem svarte og latinamerikanere, laget den for hverandre.", "**Hvor?** På fester i fellesrom, skolegårder og parker. Klubbene inne i byen var dyre og langt unna.", "**For eller imot?** Mest *for*: å få plass, å bli sett og å konkurrere med dans og rim i stedet for å slåss.", "**Teknologi?** To platespillere og en mikser. Da kunne trommestedet gjentas så lenge folk ville danse.", "**Samlet:** Hiphopen ble til fordi unge uten penger til klubber og instrumenter hadde plater, et rom og noen å imponere."] },
    { feil: "Å tro at hvert tiår hadde én lyd. Det er de kjente låtene som blir husket. I 1977 hørte de fleste i Norge på helt andre ting enn punk, og mange punkere ble kjent for ettertida fordi noen tok bilder." }
  ], oppg: [
    O(1, "Hva betyr «gjør det selv» i punken?", "Du trenger ikke å være ekspert eller vente på et plateselskap. Lag musikk, plakater og blader med det du har."),
    O(2, "Hva måtte være på plass før det kunne bli en egen ungdomskultur? Nevn to ting.", "For eksempel fritid, egne penger, lengre skolegang, billige plater og platespillere."),
    O(3, "Hvorfor gjentok DJ Kool Herc det stedet der bare trommene spilte? Hva har det med dagens beater å gjøre?", "Folk danset mest der. Han forlenget det med to plater. Dagens beater er ofte bygd på samme idé: et trommemønster som gjentas."),
    O(4, "Sammenlign reaksjonene på rock i 1956 med noe voksne bekymrer seg for i dag. Hva er likt, og hva er ulikt?", "Likt: De voksne kjenner det ikke fra innsiden, og enkelte episoder får stå for alt. Ulikt: Teknologien og hvor raskt noe sprer seg. Et godt svar tar også med at noen bekymringer kan være riktige."),
    O(5, "Lag en ny ungdomskultur på papir: lyd, sted, klær og én ting den er for eller imot. Velg tempo og trommemønster, og forklar hvorfor de passer.", "Et godt svar henger sammen: Lyden, stedet og meningen begrunner hverandre.")
  ] },
  { navn: "Dans: trinn og samfunn", ferd: ["mu8-dans"], km: "KM13730 KM13733", antall: [1, 1, 1, 0, 1], inn: [
    `Med tomt rom er det endelig plass. Juni setter telefonen på gulvet og rydder bort en skrue.

### Finn takten med føttene

**Firetakt** passer til to bein. Høyre, venstre, høyre, venstre, og du er tilbake der du begynte. **Tretakt** gjør ikke det. Du begynner annenhver takt med motsatt fot, og derfor *snurrer* så mange danser i tre.`,
    { f: F.dansetrinn("vals", { rolle: "forer" }), t: "Grunntrinnet i vals: fram, side, samle – bak, side, samle. Eneren er tyngst. Den som følger, gjør det samme speilvendt." },
    `Noen ting gjelder i nesten all pardans: Den ene **foreslår** retningen, og den andre **svarer**. Det er ikke bestemt hvem som skal gjøre hva. Hold armene spenstige, ikke stive. Se på partneren, ikke på gulvet. Bøy og strekk knærne i takt, så hele kroppen går mykt opp og ned. Det kalles **svikt**.

Og **spør før du tar på noen**. Et nei trenger ingen forklaring. Alle pardanser kan danses side om side uten å holde i hverandre.

### Danser som sjokkerte

**Vals** kom til dansesalene i Europa rundt 1800. Før det hadde folk danset i rekker og bare holdt hender. Nå holdt paret rundt hverandre og snurret! Aviser og prester var opprørt. I dag danser vi den i bryllup, og besteforeldre feller en tåre.

**Lindy hop** ble til i Harlem i New York rundt 1928, skapt av svarte ungdommer. På **Savoy Ballroom** danset svarte og hvite på samme gulv i et land der de ellers ofte ikke fikk sitte på samme benk.

**Twist** kom rundt 1960. Plutselig danset folk *sammen* uten å holde i hverandre og uten at noen førte. Det gjorde det mulig å danse alene også.`,
    ...sang("cancan", { deler: [[1, 8]], akk: false, t: "Fra «Orfeus i underverdenen». ♪ Hør på nettsiden. I Paris på 1800-tallet var cancan en vill dans med høye spark, og politiet likte den ikke. Offenbachs musikk ble brukt til den etterpå." }),
    { regel: "En ny dans blir ofte til blant unge på et sted de har for seg selv. Så blir voksne sjokkert. Så lager danseskolene regler. Til slutt danses den i bryllup.", navn: "Det gjentar seg" },
    `### Halling og breaking

Hallingen er norsk, gammel og danses mest alene. Danseren viser styrke og spenst, og toppen er å sparke hatten av en stang. **Breaking** vokste fram i Bronx på 1970-tallet, på gulv av papp. Danseren viser styrke og spenst, og toppen er en **frys** i en umulig stilling.

Begge har en ring av tilskuere, en utfordrer og egne trinn som man ikke skal stjele. Begge er blitt konkurranse: halling på kappleiken og breaking i OL i Paris i 2024.

### Lag din egen: tenk i åttere

Dansere teller til åtte, altså to takter i 4/4. En **åtter** er en setning. To åttere som er ulike, kan settes sammen som en låt: **ABAB** eller **AABA**.

Her er en åtter vi har laget til boka. Den er ikke gammel, og den har ikke noe navn ennå.`,
    { f: F.koreografi(["steg", "steg", "klapp", "snurr", "lav", "lav", "hopp", "frys"], { takt: "4/4" }), t: "To takter: steg, steg, klapp, snurr – ned, vent, hopp, frys. Laget til boka." },
    { eks: "Et refreng er på 8 takter i 4/4 og går i 100 bpm. Hvor mange åttere trenger dere, og hvor lenge varer det?", los: ["Tellinger: 8 · 4 = 32.", "Åttere: 32 : 8 = **4**. Det passer nøyaktig til ABAB, så dere trenger bare å lære to ulike.", "Ett slag varer 60 : 100 = 0,6 sekunder. 32 · 0,6 = **19 sekunder**.", "Kommer refrenget tre ganger, danser dere i nesten ett minutt med bare to åttere. Endre slutten den siste gangen, så ingen kjeder seg."] },
    { gjor: "1. Lær åtteren sakte uten musikk. Tell høyt.\n2. Gjør den til 80 bpm, så til 100.\n3. Lag en B-del i gruppa. Den skal være *ulik*: Er A høy og rask, er B lav og langsom.\n4. Sett sammen ABAB. Bestem hvor dere står, og hvem som begynner.\n5. Ta bort **én** bevegelse i hver åtter, og stå stille i stedet. Se på en film av dere selv, hvis alle vil være med på den. Slett den etterpå.\n6. Vis den for en annen gruppe, og få én ting som virket og én ting å prøve.", navn: "Slik gjør dere" },
    `Alle kan ha en rolle. Sitter noen i rullestol, er hjulene bein og armene resten, og en åtter kan lages derfra. Vil noen ikke bli sett på, trengs det folk til å telle inn, styre lyden og bestemme formasjonene. En dans med noen som *måtte* være med, ser akkurat slik ut.`,
    { feil: "Å fylle alle tellingene. En pause på 8 gjør at publikum ser det du gjorde på 7. En frys er det folk husker når de går hjem." }
  ], oppg: [
    O(1, "Hva er en *åtter*?", "Åtte tellinger med bevegelser, altså to takter i 4/4."),
    O(2, "En låt på 32 takter i 4/4 skal fylles med åttere. Hvor mange trenger dere, og hvor mange ganger rekker dere ABAB?", "32 : 2 = 16 åttere. ABAB er fire åttere, altså fire ganger."),
    O(3, "Hvorfor ble valsen sett på som umoralsk, og hvorfor er den ikke det i dag?", "Paret holdt tett rundt hverandre, og det var uvant. Synet på nærhet mellom mennesker er endret, og dansen er blitt vanlig."),
    O(4, "Hva fortalte dansegulvet på Savoy Ballroom om samfunnet rundt? Sammenlign med et sted unge møtes i dag.", "Ute var det skiller mellom svarte og hvite. Inne talte det hvor godt du danset. Et godt svar finner et sted i dag der andre regler gjelder enn ellers, og sier hva som likevel kan stenge noen ute."),
    O(5, "Lag en koreografi på 16 takter der én del kan danses sittende og én del uten å se. Forklar hvordan danserne vet når de skal bytte.", "Et godt svar bruker hørbare tegn: et klapp, et brekk i trommene eller en som teller. Formen er tydelig, for eksempel AABA med åtte åttere.")
  ] },
  { navn: "Fra årstall til bevis, og spor 5", oppg: [
    O(1, "En låtliste har låter fra 1958, 1974 og 1980. Hva er det tidligste året den kan være skrevet?", "1980. Den nyeste låta avgjør."),
    O(2, "Sett i rekkefølge: «Rapper's Delight», «Hound Dog» med Big Mama Thornton, «Johnny B. Goode», «Sámiid ædnan».", "Hound Dog (1953), Johnny B. Goode (1958), Rapper's Delight (1979), Sámiid ædnan (1980)."),
    O(3, "Hvorfor kan du ikke bruke den *eldste* låta på en liste til å finne ut når den ble skrevet?", "Gamle låter kan spilles når som helst. Bare den nyeste setter en grense."),
    O(4, "Finn en likhet mellom samleren som skrev ned slåtter på 1800-tallet, og en DJ som gjentar et trommebrekk. Hva gjør de begge med musikken, og hva er forskjellen?", "Begge velger ut noe andre har laget og gir det videre i en ny form. Samleren vil bevare det slik det var. DJ-en vil bruke det til noe nytt. Begge bør si hvor det kommer fra."),
    O(5, "Velg to musikkformer fra kapitlet. Skriv en kort tekst om hvordan samfunnet rundt formet dem, og hvordan de formet samfunnet tilbake.", "Et godt svar går begge veier, for eksempel: Raseskillet formet hvem som fikk spille rock på radio, og musikken fikk svarte og hvite unge på samme dansegulv.")
  ], inn: [
    `Hvordan finner du ut når noe er laget, når ingen har skrevet datoen på? Musikkhistorikere gjør det hele tida, med to spørsmål:

1. **Tidligst når?** Finn det *nyeste* sporet i det. En låtliste med en låt fra 1980 kan ikke være skrevet i 1979. Den kan godt være skrevet senere.
2. **Senest når?** Finn noe som må ha skjedd *etterpå*. Ligger et brev under et gulv som ble lagt i 1920, er brevet eldst.

Mellom de to svarene ligger sannheten et sted. Noen ganger er det femti år mellom dem, og noen ganger ett.`,
    { eks: "Et notehefte uten årstall inneholder «Maple Leaf Rag». Det ligger i en koffert som ble sendt fra New York med et skip i 1912. Når ble heftet laget?", los: ["**Tidligst:** «Maple Leaf Rag» ble utgitt i 1899.", "**Senest:** Kofferten ble lukket i 1912.", "Heftet er laget mellom 1899 og 1912.", "**Kan det snevres inn?** Se etter andre titler, prisen på omslaget eller navnet på forlaget."] },
    `### Hvem har skrevet det?

Neste spørsmål er *hvem*. En signatur er fint, men den kan mangle. Da ser du på:

- **Håndskriften:** Hvordan ser s, g og 7 ut? Heller den?
- **Feilene:** Folk gjør de samme skrivefeilene hele livet.
- **Kunnskapen:** Hva måtte den som skrev, kunne?
- **Mulighetene:** Hvem var i live, gammel nok og på stedet?

Det siste er det kjedeligste, og det som oftest avgjør saken. En briljant teori hjelper lite hvis personen ikke var født.

### Skriv ned hva du *vet*

Når du bygger på flere spor, blir det fort rot mellom det du vet, og det du tror. Del arket i tre: *Vet*, *Tror* og *Må sjekke*. Flytt noe fra Tror til Vet bare når to ulike kilder sier det samme. Det gjelder for låtlister, for sitater på nettet og for det Ravi har hørt av en i 9A.

### Spor 5

Arket bak hylla er gulnet i den ene kanten, der lyset har sluppet til.`,
    { f: setliste(), t: "Låtlista som satt klemt bak hylla. Teip på toppen, og skjolder fra noe som kan ha vært kaffe." },
    `Sanna har hentet det andre arket, det fra gitarkassa. Hun legger dem ved siden av hverandre på gulvet og sier ingenting. Den samme u-en. Den samme lange streken under g. Blyanten er en annen, og hånda er blitt litt roligere.

«Det er samme person», sier Eirik.

«Og det står *vår*», sier Juni. «Nummer åtte. De skrev den *selv*.»

«Men det er jo ... gammelt?» sier Eirik. «Hvor gammelt?»

Reidar kommer ned med en perm. Han har passet på papirene i bygget i mange år, og papirer er noe Reidar tar på alvor. Han blar til et brev og legger det på gulvet ved siden av de to andre.`,
    { f: brev(), t: "Brevet fra permen." },
    `«Hylla har stått der siden da», sier han. «Jeg har aldri hatt noen grunn til å flytte den.»

Borghild ser på arkene, på brevet og på nøkkelkortene. «Nå har dere noe som ikke kan snakke seg bort», sier hun.`,
    { tenk: "**Spor 5.** Finn årstallet til hver av de sju første låtene i kapitlet. Hva er det tidligste året lista kan være skrevet? Hva er det seneste, når du bruker brevet? Se på fødselsårene på nøkkelkortene. Stryk ett navn, og skriv hvorfor.", svar: "Den nyeste låta gir det tidligste året. Hylla og låsen gir det seneste. Regn ut hvor gamle de seks var da. Én av dem kan ikke ha skrevet en låtliste. Komiteens svar kommer i kapittel 7." }
  ] }
];
}
