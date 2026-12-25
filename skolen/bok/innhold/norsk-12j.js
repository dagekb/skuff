/* Norsk VG2, kapittel 10: språksituasjonen (l12-sprakdebatt, l13-sprakpolitikk). Se merknaden øverst i norsk-12.js. */
{
const { under12, kjede12, BLA12, OKER12, ROD12, GRO12, LIL12, GRA12, BRUN12, nn, p12, r12, c12, t12, ark12, boks12, avsn12, brev12, merk12, lag12, funn12, vers12, tid12, soyler12, merket12 } = BOKER["norsk-12"].v;

/* Tre veier ut av dansk, og hvor to av dem endte */
const veier12 = ark12(640, 300, r12(20, 116, 118, 62, GRA12, 8) + t12(79, 142, "1814", { s: 18, f: "#fff", v: 700 }) + t12(79, 164, "Vi skriver dansk", { s: 14.5, f: "#fff" }) +
  [["Munch", "Skriv god dansk", "Ingen egen norsk", 28, GRA12, "Dansk blir værende"], ["Knudsen", "Endre dansken", "litt etter litt", 116, OKER12, "riksmål → bokmål"], ["Aasen", "Bygg nytt av", "dialektene", 204, BLA12, "landsmål → nynorsk"]].map(([n, a, b, y, f, slutt]) => p12(`M138 147C165 147 165 ${y + 31} 190 ${y + 31}`, "none", f, 3) + r12(190, y, 190, 66, f, 8) + t12(285, y + 22, n, { s: 18, f: "#fff", v: 700 }) + t12(285, y + 41, a, { s: 17, f: "#fff" }) + t12(285, y + 58, b, { s: 17, f: "#fff" }) + p12(`M380 ${y + 33}h40`, "none", f, 3) + p12(`M412 ${y + 26}l8 7l-8 7`, "none", f, 3) + t12(430, y + 39, slutt, { s: 18, a: "start", v: 700 })).join(""), "Fra 1814 går tre veier. Munch: skriv god dansk. Knudsen: endre dansken litt etter litt, som ble riksmål og bokmål. Aasen: bygg nytt av dialektene, som ble landsmål og nynorsk.", 600);

(BOKER["norsk-12"].mer = [...(BOKER["norsk-12"].mer || []), () => [{ navn: "Kage eller kake", f: lag12(10), laer: ["å gjøre rede for hvorfor Norge har to norske skriftspråk", "å sammenligne metoden til Ivar Aasen og Knud Knudsen", "å forklare reformene fra 1907 til i dag og begrepet samnorsk", "å skrive en fagartikkel om språkhistorie"],
  inn: [`Sommeren 1841 kom en huslærer fra Sunnmøre til Bergen med fire store pakker pressede planter. Han het Ivar Aasen og håpet at samlingen kunne skaffe ham et annet liv enn det han hadde. I bagasjen lå også en grammatikk over dialekten hjemme, *Den søndmørske Dialekt*. Den viste han til biskop Jacob Neumann. Plantene er det få som snakker om i dag.

I dette kapitlet får du vite hvorfor du har både et hovedmål og et sidemål.`,
    { f: funn12(10, "«Om vort Skriftsprog»", [["Skrevet", "1836"], ["Av", "Ivar Aasen, 22 år, huslærer på Solnør"], ["Språk", "dansk"], ["Omfang", "noen få sider"], ["Veien hit", "Aasen ga den aldri ut. Den ble trykt første gang i 1909, tretten år etter at han døde."]]) },
    `Teksten foreslår et nytt norsk skriftspråk. Den er skrevet på dansk, for det fantes ikke noe annet å skrive den på.`],
  del: [
    { navn: "Tre veier ut", ferd: ["l12-sprakdebatt"], km: "KM14223", inn: [
      `Fram til omkring 1500 hadde Norge et eget skriftspråk. I dansketida overtok dansk, først hos embetsmenn og i kirken, så overalt der noe ble skrevet (kapittel 4 og 5). Folk snakket fortsatt norsk, i hundrevis av varianter. De skrev bare noe annet.

I 1814 ble landet skilt fra Danmark. Grunnloven fra november samme år sier at lover skal skrives *«i det Norske Sprog»*. Hva var det? I praksis den dansken man allerede skrev. Men navnet var satt, og nå måtte noen finne ut hva det skulle bety.`,
      { f: veier12, t: "Tre svar fra 1830- til 1850-årene. To av dem har blitt til skriftspråk du leser hver dag." },
      `### Wergeland blander, Munch freser

Henrik Wergeland ville gjøre dansken rikere med norske ord fra dialektene. I 1830-årene skrev han *Om norsk Sprogreformation*, og i diktene sine tok han seg friheter. Historikeren P.A. Munch (1810–1863) hadde lite til overs for det:`,
      { les: "Norsk Sprogreformation", av: "P.A. Munch i tidsskriftet Vidar, 1832", tekst: `Desuden dannes aldeles nye og hidtil uhørte Ord, hvori især Hr. Wergeland extravagerer. Hvad skal man vel sige om Ord som „Sprudslesly, Ordbladerasel, Tankeqvisteqvasl, Luepill“? De ere næppe forstaaelige for en enkelt Liebhaber, endsige for et heelt Land […].` },
      `Munchs poeng var større enn ergrelsen. Et språk er et *system*, mente han. Strør man norske ord ut over en dansk setning, blir den ikke norsk, bare *«fordærvet Dansk»*. Skulle man først ha et eget språk, måtte man bygge på en dialekt som var i slekt med norrønt. Han mente det som et motargument. Noen år seinere var det noen som gjorde omtrent det.

### Knudsen: Skriv som vi sier det

Knud Knudsen (1812–1895) var husmannssønn og lærer. Han la merke til at skolebarn måtte lese ett ord og si et annet:`,
      { les: "Om Norskhed i vor Tale og Skrift", av: "Knud Knudsen, 1850", tekst: `Der høres hos os en dobbelt Udtale i en hel Mængde Ord, saasom tabe og tape, løbe og løpe, liden og liten, Rod og Rot; Lagen og Laken, bruge og bruke […].` },
      `Løsningen var å la skriften følge talen. Men hvem sin tale? Knudsen valgte *den dannede dagligtale*, altså språket til folk med utdanning i byene, slik de snakket når de ikke leste høyt. Det var likt nok over hele landet, mente han, og makthaverne ville godta det. Det måtte skje litt etter litt. Han kalte det *«Gradvishetens Vej»*, og Aasens linje kalte han *«Bråhastens Vej»*.

### Aasen: Spør bonden

Ivar Aasen (1813–1896) vokste opp på en liten gård på Sunnmøre og var foreldreløs da han var tretten. Han ville lenger tilbake enn Knudsen. Det norske skriftspråket hadde riktignok forsvunnet, men *språket* levde i dialektene. Den som ville finne det, måtte reise og lytte.`,
      { tab: [["", "Knudsen", "Aasen"], ["**Grunnlag**", "talen til utdannede i byene", "dialektene på landsbygda"], ["**Tempo**", "gradvis", "alt på en gang"], ["**Målestokk**", "det vi sier i dag", "det som passer alle dialekter, ofte nær norrønt"], ["**Ble til**", "riksmål, seinere bokmål", "landsmål, seinere nynorsk"]] },
      `### Samme setning, tre veier

Tenk deg at en mann i 1850 skulle skrive at han ikke visste hva gutten het.

- **På dansk, slik alle gjorde:** *Jeg veed ikke, hvad Drengen hedder.*
- **I Knudsens retning:** *Jeg vet ikke, hva Gutten heter.*
- **I Aasens retning:** *Eg veit inkje, kvat Guten heiter.*

Den første setningen ville han forstått uten problemer, for han hadde lest slik hele livet. Den andre lignet mer på det han sa hvis han bodde i en by og hadde gått på skole. Den tredje lignet mer på det han sa hvis han bodde på landet, og det gjorde de aller fleste i Norge. Likevel var det nettopp de fleste som ville få størst problemer med å godta den. De hadde lært at *skrift* så ut som dansk, og at deres egen tale ikke hørte hjemme på papir. Språkstriden handlet derfor om mer enn endelser. Den handlet om hvem som skulle slippe å oversette seg selv.`,
      { feil: `«Knudsen ville ha dansk, mens Aasen ville ha norsk.»`, rett: `Begge ville bort fra dansk. De var uenige om hvor det norske var å finne, og om hvor fort det kunne gå.` },
      `### Fra forslag til vedtak

I noen år var dette en diskusjon mellom folk med penn. Så ble den til lov. Her er årstallene du trenger for å holde orden på de tre leirene:`,
      { tab: [["År", "Hva som skjedde"], ["1814", "Norge får egen grunnlov og skilles fra Danmark."], ["1832", "Munch går til angrep på Wergelands norske ord."], ["1848", "Aasen gir ut grammatikken over dialektene. Ordboka kommer to år etter."], ["1850", "Knudsen vil la skriften følge den dannede dagligtalen."], ["1853", "Aasen viser fram landsmålet i *Prøver af Landsmaalet i Norge*."], ["1885", "Stortinget likestiller landsmålet med det dansk-norske skriftspråket."], ["1892", "Skolene kan velge hovedmål."], ["1907", "Riksmålet får harde konsonanter: *kake* og ikke *kage*."]] },
      `Legg merke til avstanden mellom 1853 og 1892. Det tok nesten førti år fra landsmålet ble vist fram, til en skole kunne velge det. Knudsen døde i 1895 og fikk aldri se *kake* i en rettskrivning. Aasen døde året etter. Da var språket hans vedtatt av Stortinget, men de færreste bøndene han hadde skrevet det for, brukte det når de skrev brev.`
    ], oppg: [
      { grad: 2, sp: `Hva mener Knudsen med *«en dobbelt Udtale»*? Gi to eksempler fra teksten og forklar dem.`, svar: `Samme ord kunne sies på to måter: slik det var skrevet på dansk (tabe, bruge), og slik folk flest sa det (tape, bruke). Dansk hadde b, d, g der norsk hadde p, t, k etter vokal.` },
      { grad: 3, sp: `Både Knudsen og Aasen kom fra små kår på landet. Hvordan kan det ha påvirket dem, og hvorfor bør du være forsiktig med å si at det *forklarer* valgene deres?`, svar: `Begge hadde selv måttet lære et skriftspråk som lå langt fra talen hjemme, og kan ha sett hvor urettferdig det var. Men de trakk helt ulike slutninger av en ganske lik bakgrunn. Da kan bakgrunnen ikke være hele forklaringen.` },
      { grad: 5, sp: `Drøft på 250–300 ord: *Hvem hadde rett, Knudsen eller Aasen?* Du skal ikke bare velge side, men også si hva «rett» betyr i en slik sak.`, svar: `«Rett» kan bety språkvitenskapelig riktig, mest rettferdig eller mest gjennomførbart. Knudsen fikk rett i at gradvise endringer var lettere å få gjennomført: Rundt 90 prosent skriver bokmål i dag. Aasen kan sies å ha hatt rett i at et norsk skriftspråk kunne bygges på dialektene, og at det ga flere anerkjennelse for sitt eget språk. Et godt svar velger et kriterium og holder seg til det.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Mannen som lyttet", ferd: [], km: "KM14223 KM14220", inn: [
      `Aasens tekst fra 1836 er programmet for alt han seinere gjorde. Slik begynner den:`,
      { les: "Om vort Skriftsprog", av: "Ivar Aasen, 1836", tekst: `Efterat vort Fædreneland atter er blevet hvad det engang var, nemlig frit og selvstændigt, maa det være os magtpaaliggende at bruge et selvstændigt og nationalt Sprog, eftersom dette er en Nations fornemste Kjendemærke.` },
      `*Magtpaaliggende* betyr «svært viktig». Resonnementet er nasjonalromantisk: Et folk har et språk, og et fritt folk bør skrive det. Men så kommer noe annet, og her merker du at han skriver om noe han har kjent på kroppen:`,
      { les: "Om vort Skriftsprog", av: "Ivar Aasen, 1836", tekst: `Det har altid smertet mig bittert, naar jeg hørte vort Almuesprog krænkes og belees, enten af velklædt Uvidenhed, eller af en rigtignok velmeent Renselses-Iver.` },
      `*Velklædt Uvidenhed* er en av de fineste fornærmelsene fra 1800-tallet. Bøndene snakket ikke feil. De snakket det som var igjen av landets eget språk:`,
      { les: "Om vort Skriftsprog", av: "Ivar Aasen, 1836", tekst: `Bonden har den Ære at være Sprogets Redningsmand; til hans Tale skulde man altsaa lytte.` },
      `### Metoden

Fra 1842 reiste Aasen gjennom Sør-Norge og et stykke nordover med støtte fra Videnskabers Selskab i Trondheim. Han skrev ned ord og bøyinger. I 1848 kom *Det norske Folkesprogs Grammatik*, og i 1850 ordboka. Så gjorde han det han hadde foreslått i 1836: Ingen enkelt dialekt skulle vinne. Skriftspråket skulle være *«en Sammenligning af, et Grundlag for dem Alle»*.`,
      { tab: [["Dagens bokmål", "Noen dialektformer", "Norrønt", "Aasens valg"], ["sola", "sola, soli, sole", "sólin", "Soli"], ["å kaste", "kasta, kaste, kast", "kasta", "at kasta"], ["jeg", "eg, æ, e, i, jæ", "ek", "eg"], ["hvem", "kven, kem, hokke, åkken", "hverr", "kven"]] },
      `Ser du mønsteret? Når dialektene spriker, leter han etter formen de andre kan være utviklet fra. Den ligger ofte nærmest norrønt. *Soli* var det få som sa i Trondheim eller Christiania, men den viste slektskapet med *sólin*. Aasens landsmål hørtes derfor ikke ut som noen bestemt persons tale. Det var meningen.

Ordet *landsmål* betyr «språk for hele landet», og ikke «språk på landet». Men byene kom dårlig ut av det. Aasen mente at bytalen var for påvirket av dansk til å brukes som kilde. I Bergen sa folk for eksempel *boken* og *solen* og hadde bare to grammatiske kjønn, mens de fleste andre dialekter hadde tre. Språkforskere forklarer det gjerne med all kontakten med tysk i hansatida. Du kan altså kritisere Aasen for det samme som du kan kritisere maleriet i kapittel 9 for: Noen var utenfor rammen da det norske skulle bestemmes. Forskjellen er at Aasen sier det rett ut og begrunner det. Slik kan du diskutere med ham, også nå, og det er mer enn man kan si om et maleri.

### Fra grammatikk til litteratur

Et språk ingen skriver på, er et forslag. Aasen skrev derfor selv: prøver på dialekter, et skuespill og diktsamlingen *Symra* (1863). I åpningsdiktet lar han folk si hva slags viser de vil ha:`,
      { les: "Fra «Fyrestev»", av: "Ivar Aasen, «Symra», 1863", dikt: true, tekst: nn(`«Kom med Visor, og helst av deim,
som kvika og inkje krenkja;
slikt som høver vaar eigen Heim,
og slikt som me sjølve tenkja.»`) },
      `*Kvika* er å live opp, og *inkje* er «ikke». Legg merke til *me sjølve*. Ordene er små, men hele prosjektet ligger der: at folk skulle kunne lese det de selv tenkte, i ord de kjente igjen.`,
      { tenk: `Aasen skriver i 1836 at den nye språkformen *«aldeles ikke [skulde] paabydes eller paanødes»*. Hva ville han sagt om sidemål i skolen, tror du?`, svar: `Teksten taler for frivillighet: Man skulle oppmuntre til bruk og «lade Enhver bruge det Nye eller Gamle efter eget Godtbefindende». Man kan altså bruke ham mot tvang. Samtidig var målet at det nye språket skulle bli hele landets skriftspråk, og i 1836 fantes det ikke to norske språk å velge mellom. Vi kan ikke vite hva han ville ment i dag. Det er et vanlig triks i debatter å verve de døde.` }
    ], oppg: [
      { grad: 2, sp: `Hvilke to begrunnelser gir Aasen for et norsk skriftspråk i utdragene? Den ene handler om nasjonen, den andre om mennesker.`, svar: `Nasjonen: Et fritt land bør ha sitt eget språk, for språket er dets fremste kjennetegn. Mennesker: Språket til vanlige folk blir hånet, og det gjør vondt. Et skriftspråk bygd på dialektene ville gi dem respekt.` },
      { grad: 3, sp: `Forklar hvorfor Aasen valgte *Soli* og ikke *sola*. Bruk tabellen.`, svar: `Dialektene hadde ulike former (sola, soli, sole). Norrønt hadde «sólin», med i i endelsen. Aasen valgte formen som viste den eldste sammenhengen, og som de andre kunne forklares ut fra.` },
      { grad: 4, sp: `Undersøk din egen eller en venns dialekt. Velg fem ord eller former, og sett dem inn i en tabell med dialekt, bokmål, nynorsk og norrønt. Skriv 100 ord om hva du ser.`, svar: `Gode ord å bruke er «jeg», «ikke», «hvem», «vi» og bestemt form av «sol» eller «bok». Se etter diftonger (stein/sten), harde konsonanter (kake/kage) og endelser på -a, -i eller -e. Kommentaren bør si hvor dialekten ligger nærmest nynorsk, og hvor den ikke gjør det. Bruk ordbok for skriftformene.` },
      { grad: 5, sp: `Skriv en fagtekst på 300 ord om Aasens tekst fra 1836 som sakprosa. Hvem prøver han å overbevise, og hvordan? Ta med at teksten ikke ble utgitt.`, svar: `Han skriver til dannede lesere: på dansk, med lange setninger og begreper som «Nationalitet». Logos: landet er fritt, språket finnes, metoden er beskrevet. Patos: «smertet mig bittert», «en hellig Arv». Etos: Han viser at han behersker de lærdes språk. Han møter også innvendinger. At teksten ble liggende, kan bety at han så at den ikke kom til å virke, og at han heller ville bevise det med en grammatikk. Dette bør skrives som en mulig forklaring og ikke som et faktum.` }
    ] },
    { navn: "Hundre år med retting", ferd: ["l13-sprakpolitikk"], km: "KM14223", inn: [
      `Den 12. mai 1885 vedtok Stortinget med 78 mot 31 stemmer at *«det norske Folkesprog»* skulle *«sidestilles med vort almindelige Skrift- og Bogsprog»* i skolen og det offentlige. Dette er *jamstillingsvedtaket*. Fra da av hadde Norge to offisielle skriftspråk. Det ene var i praksis dansk.

På 1900-tallet gjorde staten noe uvanlig: Den endret skriftspråket med vilje, igjen og igjen.

### Den samme hesten

Fortellingen «Vesleblakken» av Jacob Breda Bull (1853–1930) sto i lesebøkene i mange utgaver. Slik så samme setning ut:`,
      { f: merket12([["den frosne sne *tindred hvid* med skarpe *blaalige* skygger … nøster af løs *uldtraad*", "1896", GRA12], ["den frosne sne *tindret hvit* med skarpe *blaalige* skygger … nøster *av* løs *uldtraad*", "1907", OKER12], ["den frosne sne tindret hvit med skarpe *blålige* skygger … nøster av løs *ulltråd*", "1917", ROD12]]), t: "Først harde konsonanter (hvid blir hvit), så å og dobbel konsonant (uldtraad blir ulltråd)." },
      { tab: [["År", "Hva skjedde?"], ["**1907**", "Riksmålet får harde konsonanter: *kake* for *kage*, *tape* for *tabe*. Knudsens linje vinner."], ["**1917**", "Begge målformer får former som nærmer dem til hverandre. *Boka* og *kasta* blir lov i riksmål."], ["**1929**", "Navnene *bokmål* og *nynorsk* blir vedtatt."], ["**1938**", "Et langt skritt mot ett språk. *Boka* og *sola* blir påbudt i bokmål."], ["**1959**", "Mest en justering av reglene fra 1938."], ["**1981**", "Mange tradisjonelle riksmålsformer igjen tillatt."], ["**2002**", "Stortinget gir opp målet om ett språk."], ["**2005 og 2012**", "Ryddigere rettskriving i bokmål og så i nynorsk."]] },
      `### Samnorsk

Bak reformene fra 1917 lå en stor idé: Hvis bokmål og nynorsk nærmet seg hverandre litt om gangen, kunne de til slutt bli ett språk, *samnorsk*. Det var en vennlig tanke. Ingen skulle tape, og landet slapp å trykke alt to ganger. Den hadde bare ett problem, og det var at folk måtte skrive på det nye språket mens det ble laget.

I 1950-årene satt foreldre ved kjøkkenbordet og rettet skolebøkene til barna. De strøk *boka* og skrev *boken*. *Foreldreaksjonen mot samnorsk* samlet over 400 000 underskrifter i 1953. Også noen nynorskfolk var skeptiske. De fryktet at nynorsk, som var minst, skulle bli visket ut på veien.

Tilnærmingen ble gradvis lagt bort, og i 2002 forsvant den fra loven. Men den etterlot seg noe: *valgfriheten*. Du kan skrive *boken* eller *boka*, *kastet* eller *kasta*. Former som ligger nær dialekter og nynorsk, kalles gjerne *radikale*, og former som ligger nær det gamle riksmålet, *moderate* eller *konservative*. Ordene handler her om språk, ikke om hvilket parti du stemmer på, selv om det en gang hang sammen.`,
      `### Hvem bestemmer?

Mange tror at noen har *funnet på* skriftspråket en gang for alle. I virkeligheten er det flere som drar i det. Stortinget lager loven. *Språkrådet* bestemmer hvordan ord skal skrives og bøyes i offentlig norsk, og gjør det synlig i *Bokmålsordboka* og *Nynorskordboka*. Å bestemme slike regler kalles *språknormering*. Kommunene velger målform for seg selv, og skoler kan bytte hovedmål etter en avstemning. Forfattere, aviser og folk flest bestemmer hvilke av de tillatte formene som faktisk blir brukt. En form ingen vil ha, dør ut, uansett hva reformen sier. En form alle bruker, blir før eller siden tillatt. Normen og bruken går i bånd, og det er ikke alltid lett å se hvem som leier hvem.

### Hva loven sier i dag

*Språklova* gjelder fra 1. januar 2022. Der står det:`,
      { les: "Språklova § 4", av: "Vedtatt 21. mai 2021", tekst: nn(`Norsk er det nasjonale hovudspråket i Noreg. Bokmål og nynorsk er likeverdige språk som skal kunne brukast i alle delar av samfunnet. I offentlege organ er bokmål og nynorsk jamstilte skriftspråk.`) },
      `*Likeverdige* og *jamstilte* er ikke det samme. Det første sier at språkene er like mye verdt. Det andre gir rettigheter. Loven sier også at samiske språk er likeverdige med norsk, og at staten har ansvar for kvensk, romani, romanes og norsk tegnspråk. Språkene som skulle bort på 1800-tallet (kapittel 9), har altså fått vern i loven. Det kom sent for mange av dem som snakket dem.`,
      { f: soyler12("Elever med nynorsk som hovedmål, prosent", [["1930-årene", 20, GRA12, "knapt 20"], ["etter 1945", 31, BLA12, "over 30"], ["1965", 20, GRA12, "ca. 20"], ["2001", 14.8, GRA12, "14,8"], ["2021", 11.6, ROD12, "11,6"]], { b: 600, x0: 150 }), t: "Tall fra Store norske leksikon. De eldste er runde tall for folkeskolen." },
      `Å være *jamstilt* i loven er altså ikke det samme som å være like mye brukt. Tallene synker i prosent særlig fordi folk flytter fra nynorskbygder til byer der skolen bruker bokmål.

I dag diskuterer mange også engelsk. Når et språk ikke lenger brukes på et område, for eksempel i forskning eller i ledermøter, kaller vi det *domenetap*.`
    ], oppg: [
      { grad: 2, sp: `Forklar forskjellen på *samnorsk* og *jamstilling*.`, svar: `Samnorsk var målet om at bokmål og nynorsk skulle smelte sammen til ett språk. Jamstilling betyr at begge skal finnes og ha samme rettigheter.` },
      { grad: 3, sp: `Se på de tre versjonene av «Vesleblakken». Hvilke endringer gjør teksten mer lik norsk uttale, og hvilken er bare en ny måte å skrive samme lyd på?`, svar: `«Hvid» til «hvit» og «af» til «av» følger uttalen. Fra «tindred» til «tindret» likeså. Overgangen fra aa til å (blaalige, blålige) er bare et nytt tegn for samme lyd. «Uldtraad» til «ulltråd» gjør begge deler: d-en, som ikke ble uttalt, forsvinner, og aa blir å.` },
      { grad: 5, sp: `Drøft på 300 ord: *Bør staten bestemme hvordan folk skal skrive?* Bruk minst to hendelser fra tabellen.`, svar: `For styring: Uten felles regler blir opplæring og offentlig språk vanskelig, og 1907 gjorde det lettere for barn å lære å skrive. Uten jamstillingsvedtaket hadde nynorsk trolig vært borte. Mot: 1938 og foreldreaksjonen viser at folk ikke godtar et språk de ikke kjenner igjen. Skillet mellom regler for skole og stat og friheten ellers er viktig: Loven bestemmer ikke hva du skriver i en melding.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "En fagartikkel om språk", ferd: [], km: "KM14223 KM14219", inn: [
      `En fagartikkel trenger ikke å handle om et dikt. Her er oppgaven:

*Skriv en fagartikkel der du gjør rede for hvorfor Norge har to norske skriftspråk, og drøft om det er en fordel eller en ulempe i dag.*

Oppgaven har to deler med ulike krav. *Gjør rede for* vil ha en saklig forklaring. *Drøft* vil ha minst to syn og en avveining. Her er et helt svar.`,
      { les: "To språk og ett land", av: "Mønstersvar, skrevet for boka", tekst: `I 1836 skrev Ivar Aasen at et eget språk er «en Nations fornemste Kjendemærke». I dag har Norge to, og ingen av dem ser ut som det han skrev setningen på. I denne artikkelen gjør jeg rede for hvordan det gikk til, og drøfter om de to språkene er en rikdom eller en byrde.

Forklaringen begynner med et tap. I middelalderen skrev nordmenn norrønt, men gjennom unionen med Danmark ble dansk det eneste skriftspråket. Talen fulgte ikke med. Da landet fikk egen grunnlov i 1814, fantes det altså mange norske dialekter og ikke noe norsk skriftspråk.

To menn fant hver sin løsning. Knud Knudsen ville endre dansken gradvis etter uttalen til de utdannede i byene. Han pekte på at folk sa «tape» og «bruke» der de skrev «tabe» og «bruge». Aasen mente at det norske allerede fantes i dialektene, og bygde landsmålet på dem. Forskjellen gjaldt både metode og makt: Knudsen lyttet til dem som hadde utdanning, Aasen til dem som ikke hadde.` },
      { les: "To språk og ett land (fortsatt)", av: "Mønstersvar, skrevet for boka", tekst: `Det avgjørende skjedde i 1885, da Stortinget likestilte landsmålet med det dansk-norske skriftspråket. Ingen av dem ble valgt bort. På 1900-tallet forsøkte staten å føre dem sammen til samnorsk gjennom reformene i 1917 og 1938. Motstanden ble stor, og i 2002 ga Stortinget opp. To språk var blitt den varige løsningen, nærmest fordi ingen annen løsning lyktes.

Er det en fordel? Det sterkeste argumentet mot er praktisk. Lærebøker, skjemaer og lover må finnes på to språk, og elevene må lære begge. For mange oppleves sidemålet som arbeid uten nytte. Det er heller ikke opplagt at nynorsk står trygt: Andelen elever med nynorsk som hovedmål sank fra 14,8 til 11,6 prosent mellom 2001 og 2021.

På den andre siden gir to språk mer enn dobbelt arbeid. De som bruker nynorsk, har et skriftspråk som ligger nær talen deres, og det var nettopp dette Aasen ønsket. Å lese begge gjør det dessuten lettere å forstå dialekter, og trolig også andre nordiske språk. Et tredje argument er historisk: Uten nynorsk ville en stor del av litteraturen vår bli vanskelig tilgjengelig.

Etter min mening er fordelene størst, men ikke fordi historien krever det av oss. De er størst så lenge begge språk faktisk blir brukt. En jamstilling som bare finnes i loven, hjelper få. Språklova sier at bokmål og nynorsk skal kunne brukes «i alle delar av samfunnet». Om det skjer, avgjøres ikke av Stortinget alene, men av hva vi skriver til hverandre.

**Kilder**

Ivar Aasen: «Om vort Skriftsprog» (1836). Knud Knudsen: «Om Norskhed i vor Tale og Skrift» (1850). Lov om språk (språklova), 2021. Store norske leksikon: «jamstillingsvedtaket», «nynorsk» og «samnorsk».` },
      { f: kjede12("Slik er forklaringen bygd", [["Tap", "dansk tar|over", GRA12], ["To svar", "Knudsen|og Aasen", OKER12], ["Vedtak", "1885:|begge", LIL12], ["Forsøk", "samnorsk|mislykkes", ROD12], ["I dag", "fordel eller|ulempe?", BLA12]]), t: "Hvert ledd er en følge av det forrige. De fire første er redegjørelse, det siste er drøfting." },
      `### Hva gjør artikkelen godt?

- **Tesen kommer tidlig:** Leseren vet etter fem linjer hva artikkelen skal gjøre.
- **Årsakene bygger på hverandre:** tap, to løsninger, vedtak, mislykket sammenslåing. Prøv å bytte om på to av avsnittene. Det går ikke.
- **Begrepene blir brukt og ikke bare nevnt:** *landsmål, jamstilling* og *samnorsk* står der de trengs.
- **Motargumentet får plass:** De praktiske problemene står først og blir ikke latterliggjort.
- **Konklusjonen har et vilkår:** *så lenge begge språk faktisk blir brukt*. Det gjør den lettere å tro på.

### Hva kan bli bedre?

Artikkelen sier nesten ingenting om samisk og kvensk. Det er riktig at oppgaven gjelder de *norske* skriftspråkene, men én setning om det kunne vist at skribenten så avgrensningen. Påstanden om at det er lettere å forstå nordiske språk, mangler dessuten kilde. Ordet *trolig* redder den så vidt.`,
      { regel: `1. Startpunkt: Hvordan var det før?
2. Problem: Hvorfor kunne det ikke fortsette?
3. Løsninger: Hvem ville hva, og hvorfor?
4. Vendepunkt: Hva avgjorde saken?
5. I dag: Hva er resultatet, og hvem er uenig?`, navn: "En historisk forklaring i fem steg" }
    ], oppg: [
      { grad: 2, sp: `Finn tre steder i artikkelen der skribenten bruker et ord som gjør påstanden mindre bastant.`, svar: `For eksempel «nærmest fordi ingen annen løsning lyktes», «For mange oppleves», «trolig også andre nordiske språk» og «Etter min mening».` },
      { grad: 3, sp: `Skriv setningen om avgrensning som artikkelen mangler. Foreslå hvor den bør stå.`, svar: `For eksempel: «Jeg holder meg til de to norske skriftspråkene, men minner om at også samiske språk er likeverdige med norsk etter loven.» Den passer best sist i innledningen, der artikkelen forteller hva den skal gjøre.` },
      { grad: 4, sp: `Skriv om drøftingen slik at konklusjonen blir at to skriftspråk er en ulempe. Bruk de samme faktaene, og vær like rettferdig mot motparten.`, svar: `En god versjon lar fordelene komme først og svarer på dem: Nærheten til talen gjelder også mange bokmålsbrukere, og litteratur på nynorsk kan leses uten at alle må skrive den. Så følger kostnaden og nedgangen i elevtall som hovedargument. Konklusjonen bør også ha et vilkår, for eksempel at retten til å bruke nynorsk må bestå.` },
      { grad: 5, sp: `Skriv en egen fagartikkel på 600 ord: *Gjør rede for kampen om samnorsk, og drøft hvorfor den mislyktes.* Bruk minst to kilder og de fem stegene i regelboksen.`, svar: `Startpunkt: to skriftspråk etter 1885. Problem: dyrt og delt land, frykt for at ett språk skulle fortrenge det andre. Løsning: tilnærming gjennom valgfrie former i 1917 og påbudte i 1938. Vendepunkt: Foreldreaksjonen i 1950-årene. I dag: valgfrihet og to språk. Drøftingen bør veie minst to årsaker, for eksempel at folk knytter skrift til identitet, og at reformene kom ovenfra, og ta med at noen tilnærmede former faktisk ble vanlige.` }
    ] },
    { navn: "Test deg selv: skam og skrift", ferd: [], km: "KM14223 KM14222", inn: [
      `Den første teksten er fra samme artikkel av Knud Knudsen som du leste fra i 10A.`,
      { les: "Tekst A", av: "Knud Knudsen: «Om Norskhed i vor Tale og Skrift», 1850", tekst: `De Norske skammer sig derfor ofte ved sin Udtale; man bruger den gjerne hjemme i sit Hus, under sine Forretninger og i Samtale med jevne Folk; derimod opgiver Mange den, naar Sproget skal være mere omhyggeligt, saasom naar de læser op af en Bog, holder Foredrag eller endog blot befinder sig i bedre Selskab end sædvanligt.` },
      { les: "Tekst B: Åtte minutter i telefonen", av: "Skrevet for boka", tekst: `Jeg jobber på kundesenter for et strømselskap. Vi har opplæring i alt, også i å puste.

Første uka satt sjefen ved siden av meg med hodetelefoner. Etterpå sa hun at jeg var flink, men at noen kunder kanskje ville «slite litt med dialekten». Hun sa det snilt. Hun er fra samme sted som meg, tre kilometer lenger inn i fjorden.

Så nå har jeg to stemmer. Den ene sier «ikke» og «hvordan kan jeg hjelpe deg». Den andre sier «ikkje» og ringer mamma i pausen.

I forrige uke ringte en gammel mann om fakturaen. Etter åtte minutter sa han plutselig: «Du er ikke fra Oslo, du?» Jeg spurte hvordan han kunne vite det. «Du ble så blid da jeg sa hvor jeg bodde», sa han.

Vi snakket ferdig på dialekt. Fakturaen var fortsatt for høy, men han klaget ikke.` },
      { f: kjede12("Hvem bestemmer hva som høres riktig ut?", [["1850", "boka og|embetsfolk", GRA12], ["1885", "Stortinget", BLA12], ["1938", "staten og|skolen", OKER12], ["I dag", "sjefen?|kunden? du?", ROD12]]), t: "Presset har flyttet på seg. Er det borte?" },
      `### Se på begge tekstene

Tekst A er sakprosa. Knudsen beskriver noe han har observert, og bruker det i en argumentasjon for en ny rettskriving. Tekst B er en kort fortelling. Den har ingen tese, men den *viser* omtrent det samme som Knudsen skriver.

Noe er annerledes. I 1850 var det skriften som var fremmed, og folk la om talen for å ligne den. Fortelleren på kundesenteret legger om talen fordi noen tror at kundene vil ha det slik. Ingen lov krever det, og sjefen mener det godt. Ordet *kanskje* i tilbakemeldingen hennes er verdt en kommentar. Hvem er det egentlig som sliter her?

Norge regnes ofte som et land der dialekter står sterkt, også i fjernsyn og på Stortinget. Teksten sier ikke at det er feil. Den viser et unntak, og unntak er nyttige når du skal nyansere en påstand.

### Fra skrift til tale og tilbake

Prøv å forklare hele utviklingen i omvendt rekkefølge, fra kundesenteret og bakover. Hvorfor finnes det en stemme som virker *nøytral*? Fordi mange forbinder bokmål med det vanlige. Hvorfor gjør de det? Fordi rundt 90 prosent skriver bokmål, og fordi talen til utdannede i byene var grunnlaget for det. Hvorfor ble den talen valgt? Fordi Knudsen mente at makthaverne ville godta den. Hvorfor måtte noe velges i det hele tatt? Fordi dansk hadde fortrengt det gamle norske skriftspråket.

Fem spørsmål bakover, og du er i middelalderen. En slik kjede av *hvorfor* er en god måte å planlegge en redegjørelse på. Etterpå snur du den, og da har du allerede bindeordene: *derfor, dermed* og *følgelig*.

### Fagstoffet du bør ha på plass

- hvorfor Norge manglet et eget skriftspråk da landet fikk grunnlov i 1814
- grunnlaget og metoden til Knudsen og til Aasen, uten å blande dem
- hva jamstillingsvedtaket i 1885 gikk ut på, og hva det ikke endret med en gang
- hva reformene i 1907, 1917 og 1938 ville, og hvorfor samnorsk ble oppgitt
- hva språklova sier om bokmål, nynorsk, samiske språk og kvensk, og når den trådte i kraft
- forskjellen på talemål, dialekt, skriftspråk og målform, med ett eksempel på hver

De siste fire ordene blir ofte brukt om hverandre. *Talemål* og *dialekt* er det du sier. *Skriftspråk* er et system, og *målform* er bokmål eller nynorsk. Ingen snakker altså bokmål.`,
      { gjor: `Finn tre former i din gamle tekst som ikke ville blitt skrevet slik i dag. Er de danske, eldre norske, dialekt eller skrivefeil? Prøv å tidfeste teksten med tabellen i 10C.`, navn: "Din egen tekst: hva røper skrivemåten?" }
    ], oppg: [
      { grad: 1, sp: `Når bruker folk sin egen uttale ifølge tekst A, og når legger de den bort?`, svar: `De bruker den hjemme, på jobb og med vanlige folk. De legger den bort når de leser høyt, holder foredrag eller er i finere selskap enn vanlig.` },
      { grad: 2, sp: `Hva røper fortelleren for den gamle mannen i tekst B, og hvorfor er det et viktig punkt?`, svar: `Stemmen ble blidere da han nevnte hjemstedet. Han hører ikke dialekten, men gleden. Punktet viser at fortelleren savner å snakke som seg selv.` },
      { grad: 3, sp: `Rett denne elevsetningen, og forklar feilene: «Knudsen fant opp bokmål i 1850, og Aasen fant opp nynorsk ved å blande alle dialektene likt.»`, svar: `Knudsen fant ikke opp bokmål: Han argumenterte for en gradvis fornorsking av dansk, og navnet bokmål kom i 1929. Aasen blandet ikke dialektene likt. Han sammenlignet dem og valgte former som kunne forklare de andre, ofte nær norrønt. Bedre: «Knudsens linje la grunnlaget for bokmål, og Aasen bygde landsmålet, som seinere ble nynorsk, på en sammenligning av dialektene.»` },
      { grad: 4, sp: `Skriv en kort sammenligning (200 ord) av tekst A og B. Bruk temaet skam, og forklar en forskjell med språkhistorien.`, svar: `Felles: Folk skifter språk etter hvem som hører på. Forskjell i form: Knudsen skriver om «de Norske» under ett, mens fortellingen viser ett menneske. Forskjell i tid: I 1850 fantes det ikke noe skriftspråk som lignet på talen, så skriften trakk talen mot dansk. I dag finnes det to norske skriftspråk, og presset kommer fra forestillinger om hva kunder tåler. En god avslutning peker på sjefen, som selv snakker samme dialekt.` },
      { grad: 5, sp: `Skriv en artikkel eller et kåseri på 400 ord med tittelen *Mine to stemmer*. Ta med minst ett poeng fra språkhistorien.`, svar: `Teksten kan handle om dialekt og bokmål, om hjemmespråk og skolespråk, eller om hvordan du skriver til ulike folk. Språkhistorien bør gjøre en jobb, for eksempel ved å vise at noen har skammet seg før deg, eller at formen du bruker, en gang var ulovlig i skolen. Tonen kan gjerne være lett, men én passasje bør være presis nok til å stå i en fagartikkel.` }
    ] }
  ],
  sam: ["I 1814 hadde Norge mange dialekter, men ikke noe eget skriftspråk.", "Knudsen ville fornorske dansken gradvis. Det førte til riksmål og bokmål.", "Aasen bygde landsmålet på dialektene. Det ble nynorsk.", "I 1885 ble de to språkene jamstilt. Forsøket på å lage samnorsk ble oppgitt i 2002.", "En historisk fagartikkel går fra problem til løsninger, vendepunkt og drøfting."],
  samf: tid12(1808, 2026, [[1814, "1814|Grunnlov,|dansk skrift", GRA12, 1, 22], [1848, "1848|Aasens|grammatikk", BLA12, -1, 0], [1885, "1885|Jamstilling", LIL12, 1, 0], [1907, "1907|kake,|ikke kage", OKER12, -1, 0], [1938, "1938|Mot|samnorsk", LIL12, 1, 0], [1953, "1953|Foreldre-|aksjonen", GRA12, -1, 0], [2002, "2002|Samnorsk|oppgis", LIL12, 1, -10], [2022, "2022|Språklova", BLA12, -1, -30]], { alt: "Tidslinje over språkhistorien fra 1814 til 2022.", h: 186, m: 98 })
}]]);
}
