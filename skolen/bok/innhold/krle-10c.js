/* KRLE 10, kapittel 3: samer, andre urfolk og nasjonale minoriteter i nåtid (KM14614, KM14623). Bassevárri og Varden Opplevelser er diktet opp.
   Kilder: sameloven kap. 4, kulturminneloven § 4, SNL (Kautokeino-opprøret, Læstadius, rom i Norge, kvener, skogfinner), NOU 2015: 7, Sannhets- og forsoningskommisjonen 2023. */
{
BOKER["krle-10"].mer = [...(BOKER["krle-10"].mer || []), () => { const v = BOKER["krle-10"].v(), { FA, S, INK, SVAK, P, L, C, R, G, TX, TL, fig, pil, lys, sak, stemmer, tidslinje, kort, TEGN } = v;
// Fjellet sett fra fire kanter
const fjellet = () => { const b = (x, y, w, t, l, f) => R(x, y, w, 30 + l.length * 21, "#fffefa", 7, 2.2, f) + TX(x + w / 2, y + 23, t, { s: 17.5, v: 800, f }) + TL(x + w / 2, y + 45, l, { s: 16.5, v: 500, f: S, lh: 21 }); return fig(640, 330, P("M30 300Q150 262 232 164T330 62Q352 46 372 74T452 176T614 300Z", "#8b98a0", 3, S) + P("M296 100Q330 62 344 58Q360 58 376 82L398 112L372 104L350 122L330 104L308 116Z", "#fff", 2, S) + P("M20 300H620", "none", 3, S) + b(6, 8, 190, "Selskapet", ["Utsikt for 40 000", "gjester i året"], FA.gul) + b(446, 8, 188, "Reindriften", ["Kalvingsland om", "våren, må ha ro"], FA.fjord) + b(6, 118, 178, "Eldre i bygda", ["Der oppe er man", "stille. Slik lærte", "vi det."], FA.rod) + b(462, 118, 172, "Turfolk", ["Fint fjell. Var", "det noe spesielt", "med det?"], FA.natt), { maks: 600, alt: "Et fjell med fire snakkebobler. Selskapet: utsikt for 40 000 gjester i året. Reindriften: kalvingsland om våren, må ha ro. Eldre i bygda: Der oppe er man stille, slik lærte vi det. Turfolk: Fint fjell, var det noe spesielt med det?" }); };
// Fire ledd i en god unnskyldning
const ledd = () => { const l = [["1", "SI HVA", "Konkret, uten «hvis»"], ["2", "SI HVEM", "«Vi gjorde», ikke «det ble gjort»"], ["3", "LYTT", "De som ble rammet, får svare"], ["4", "GJØR NOE", "Det skal kunne merkes etterpå"]]; return fig(640, 232, l.map(([n, t, u], i) => { const y = 6 + i * 57, f = [FA.natt, FA.fjord, FA.gul, FA.rod][i]; return R(20 + i * 26, y, 594 - i * 26, 48, lys(f, .82), 7, 2, f) + C(48 + i * 26, y + 24, 16, f) + TX(48 + i * 26, y + 30, n, { s: 18, v: 800, f: "#fff" }) + TX(80 + i * 26, y + 31, t, { a: "start", s: 18.5, v: 800, f: S }) + TX(214 + i * 26, y + 31, u, { a: "start", s: 17.5, v: 500, f: S }); }).join(""), { maks: 600, alt: "Fire ledd: 1 Si hva, konkret, uten «hvis». 2 Si hvem: «vi gjorde», ikke «det ble gjort». 3 Lytt: De som ble rammet, får svare. 4 Gjør noe: Det skal kunne merkes etterpå." }); };
return [
/* ============================== 3 ============================== */
{ navn: "Fjellet og rampa", f: sak(3, "Skal kommunen si ja til en utsiktsrampe på Bassevárri?", ["Ja", "Nei"], TEGN.fjell()),
  laer: ["å gjøre rede for hva hellige steder betyr for samer og andre urfolk i dag, og hvem som får bestemme over dem", "å forklare hvordan læstadianismen både utfordret kirken og ble en del av den", "å fortelle hva kirke og stat har gjort mot de nasjonale minoritetene", "å drøfte hva en offentlig unnskyldning er verdt"],
  inn: [
    { les: "Brev, torsdag 22. oktober", av: "Fra Birger Solli, sekretær. Til vara, plass 13", tekst: `Hei.

    Selskapet Varden Opplevelser vil bygge en rampe av stål og glass på toppen av Bassevárri. Den skal stikke elleve meter ut i luften. De regner med 40 000 gjester i året og fjorten arbeidsplasser. Kommunen eier grunnen og må si ja eller nei.

    Fjellet står på norske kart som «Storvarden». Det navnet kom i 1896. Det samiske navnet er eldre, og jeg spurte Máret Olsen på plass 4 hva det betyr. «Hellig fjell», sa hun. Så spurte hun om noen i kommunen hadde tenkt på det før nå.

    Jeg har lett i arkivet. Det har ingen.

    Du trenger ikke møte.` },
    { f: fjellet(), t: "Det samme fjellet. Ingen av de fire lyver." },
    `Máret er bygningsingeniør. Hun har regnet på stålet og sier at rampa er trygg. «Det er ikke det som er i veien med den.»

    Johannes Pedersen er 67 og har fisket under fjellet hele livet. Bestemoren hans var sjøsamisk. «Hun ba på samisk og solgte fisk på norsk», sa han. «Vi fikk beskjed om å holde kjeft når vi gikk forbi den siden. Ingen sa hvorfor. Jeg trodde det var for steinras.»`,
    { gjor: "Skriv **Sak 3, før**. Skriv også hva du ville ha spurt Johannes om, hvis du hadde fått ett spørsmål.", navn: "Din stemme, før" }
  ],
  del: [
  { navn: "Hvem svarer for et fjell?", km: "KM14614", inn: [
    `I 9. trinn lærte du om *sieidi*, hellige steder i den samiske religionen, og om Uluru, som ble stengt for klatring i 2019. Du trenger ikke lære det på nytt. Nå skal du bruke det på et spørsmål som er vanskeligere enn det høres ut som: Når noe er hellig for noen, hva kan de da kreve av alle andre?

    ### Hellig nå, eller hellig før?
    De fleste samer i dag er kristne eller ikke religiøse. Få ofrer på fjellet. Da er det fristende å si at stedet *var* hellig, og at saken er grei.

    Men det er mer enn to muligheter. Noen samer henter fram eldre skikker igjen. Mange kristne samer hilser på en stein eller går stille forbi et sted uten å kalle det religion. Andre bryr seg ikke. For noen er fjellet viktig fordi det *var* hellig for dem de kommer fra, og fordi så mye annet er tatt. Et sted kan altså bety noe uten at noen ber der hver uke. Slik er det også med Kråkvåg kirke.

    ### Papirene spør etter ting
    Loven beskytter samiske **kulturminner**. Spor etter mennesker fra 1917 eller tidligere, som graver, boplasser og offerplasser, er fredet automatisk. På Bassevárri har arkeologene ikke funnet noe. Varden Opplevelser skriver derfor: «Det er ikke registrert hellige steder i området.»`,
    { tenk: "Setningen til selskapet er sann. Hvorfor kan den likevel villede?", svar: "«Ikke registrert» betyr at det ikke er *funnet* spor. Det kan være fordi ingen har lett, fordi det aldri var spor der, eller fordi fjellet selv var det hellige. Folk kan ha latt være å fortelle om det. Setningen svarer på om det er kulturminner der, ikke på om stedet er hellig for noen." },
    `Det er et ekte problem og ikke et som bare finnes i Elvesund. Fjellet **Rástigáisá** i Finnmark er kjent som et hellig fjell. Et selskap har i mange år ønsket å bygge et stort vindkraftverk i området. I utredningene står det at det ikke er funnet offersteiner eller andre spor. Samerådet, som er en organisasjon for samer i flere land, mener at fjellet er hellig likevel. Tidlig i 2026 sa Norges vassdrags- og energidirektorat nei til vindkraftverket. I september samme år opphevet departementet vedtaket og sendte saken tilbake. Den var ikke avgjort da boka ble skrevet.

    ### Retten til å bli spurt
    Hva kan loven gjøre når det ikke finnes noe å frede? Den kan si hvem som skal spørres.

    I 1990 var Norge det første landet som godtok **ILO-konvensjon nr. 169**, en avtale mellom land om rettighetene til urfolk. Sameloven sier i dag at staten, fylkene og kommunene har **plikt til å konsultere** samene i saker som kan få betydning for dem direkte. For kommunene kom plikten i 2021. Å konsultere er mer enn å sende et skjema. Begge parter skal snakke sammen for å prøve å bli *enige*, før noe er bestemt. Men blir de ikke enige, er det fortsatt den andre parten som avgjør.

    I Kråkvåg eide soknet huset. På Bassevárri eier kommunen fjellet, men det var folk der før det fantes noen kommune.`,
    { f: kort([["Høring", ["«Her er planen.", "Har du merknader?»", "Frist på seks uker", "Den som vil, svarer"], FA.graa], ["Konsultasjon", ["«Hva må vi vite før", "vi lager en plan?»", "Møter til man er enige", "eller har prøvd ordentlig"], FA.fjord], ["Samtykke", ["«Er det greit?»", "Et nei betyr nei", "Det sterkeste kravet,", "og det mest omstridte"], FA.natt]], { alt: "Tre måter å spørre på. Høring: Her er planen, har du merknader? Konsultasjon: Hva må vi vite før vi lager en plan? Møter til man er enige eller har prøvd ordentlig. Samtykke: Er det greit? Et nei betyr nei. Det sterkeste kravet, og det mest omstridte." }), t: "Tre måter å spørre på" },
    `### Et fjell på den andre siden av jorda
    På Hawaii ligger **Mauna Kea**, 4207 meter over havet. Luften er så klar at astronomer regner det for et av verdens beste steder å se på stjerner fra. For mange *kanaka maoli*, urfolket på Hawaii, er toppen hellig, et sted der himmel og jord møtes. Det står alt flere teleskoper der. I 2019 satte flere hundre mennesker seg på veien for å stanse et nytt, med et speil på 30 meter. De eldste satt fremst, på campingstoler.

    Her er det som gjør saken interessant: Noen av astronomene var enige med dem. Noen fra urfolket ville ha teleskopet, blant annet på grunn av arbeidsplassene. Og mange av dem som satt på veien, sa at de ikke var imot vitenskap. De var imot at andre bestemte. Ved slutten av 2026 var det ennå ikke bygd.`,
    { feil: "«Samene mener at fjellet er hellig.»", rett: "Hvem av dem? Noen samer vil ha arbeidsplassene. Noen er mot rampa på grunn av reinen, noen på grunn av det hellige og noen på grunn av utsikten. Skriv «mange samer i området» eller «Sametinget mener», og vis at det er uenighet. Du ville ikke skrevet at «nordmenn mener at hytter er fint»." },
    { regel: "Tre spørsmål når noe er hellig for andre: **Hvem** er det hellig for, i dag? **Hva** ber de om: å bli spurt, at noe ikke gjøres, eller å bestemme selv? **Hva koster det** hver av partene å gi seg?", navn: "Spør før du svarer" }
  ], oppg: [
    { grad: 1, sp: "Hva betyr det at staten og kommunene har *plikt til å konsultere* samene?", svar: "At de må snakke med dem som representerer samene, tidlig og med mål om å bli enige, når en sak kan få direkte betydning for samer." },
    { grad: 2, sp: "Hva er forskjellen på høring, konsultasjon og samtykke?", svar: "I en høring får folk si hva de mener om en ferdig plan. I en konsultasjon møtes partene og prøver å bli enige før planen er bestemt. Krever man samtykke, kan den som blir spurt, stanse saken ved å si nei." },
    { grad: 3, sp: "Varden Opplevelser skriver i brosjyren: «Storvarden er et urørt fjell.» Hva er problemet med ordet *urørt*, når du vet det Johannes og reindriften forteller?", svar: "Fjellet er brukt på andre måter: til kalving, til fiske under det og som et sted med egne regler. «Urørt» gjør dem som har brukt det, usynlige. Det ser ut som om ingen har noe der å gjøre før turistene kommer." },
    { grad: 4, sp: "Skriv det beste argumentet *for* rampa, slik en same som støtter den, kunne ha sagt det.", svar: "For eksempel: «Ungdommen flytter fordi det ikke finnes jobber. Et fjell uten folk er ikke til hjelp for noen. Får vi være med og bestemme hvordan stedet skal vises fram, kan gjestene høre navnet og historien fra oss, ikke fra en brosjyre. Besteforeldrene mine brukte fjellet til å leve. Det gjør jeg også.»" },
    { grad: 5, sp: "Bør et urfolk kunne si nei til bygging på et sted som er hellig for dem, også når det ikke finnes spor der? Drøft med minst to argumenter på hver side, og foreslå en regel som kunne vært brukt i flere saker.", svar: "For eksempel: For: Spor mangler ofte fordi steder ble ødelagt eller holdt hemmelig. Å måtte bevise det for dem som ødela det, er urimelig. Mot: Andre trenger å vite hva som gjelder, og hvem som helst kunne si at noe er hellig. Bygda trenger arbeid. En mulig regel: Et nei fra dem som kan vise at stedet betyr noe gjennom navn, fortellinger eller bruk, må respekteres hvis det finnes et annet sted å bygge. Finnes det ikke, må saken avgjøres av noen som ikke tjener på den. Den må også prøves mot andre: Ville regelen vært riktig for en kristen eller muslimsk gravplass?" }
  ] },

  { navn: "Vekkelsen som snakket språket", ferd: ["kr10-urfolk"], antall: [2, 1, 1, 1, 2], km: "KM14614 KM14623", inn: [
    `Johannes er **læstadianer**. Det sa han på det tredje møtet, da noen spurte hvorfor han aldri tok seg en øl med de andre etterpå. Han sa det omtrent som om han fortalte at han brukte størrelse 44 i sko.

    Den kristne bevegelsen han hører til, begynte med en prest som var interessert i planter.

    ### Presten og Milla
    **Lars Levi Læstadius** (1800–1861) vokste opp i Nord-Sverige i en fattig familie med samisk slekt og en far som drakk. Han ble botaniker og prest. I 1844 møtte han en ung samisk kvinne, **Milla Clementsdotter**, som fortalte om sin egen vei til troen. Etterpå sa han at det var hun som lærte ham hva kristendom er. Han kalte henne Maria.

    Så begynte han å preke på en ny måte. Han talte finsk og samisk, brukte bilder fra reindrift og fjøs, og var så rett på sak at folk både gråt og ble rasende. Han tordnet mot brennevin og mot handelsmennene som tjente på det. Vekkelsen spredte seg raskt til Nord-Norge, særlig blant samer og kvener.`,
    { tenk: "Hvorfor kunne det bety så mye at noen talte om Gud på samisk og finsk? Finn to grunner.", svar: "For eksempel: Folk forsto det som ble sagt, og kunne selv be og preke. Og det viste at språket deres var godt nok for Gud, i en tid da skole og myndigheter etter hvert behandlet det som et problem." },
    `### Kautokeino, 8. november 1852
    Noen av de vakte i Kautokeino gikk lenger enn Læstadius selv. De avbrøt gudstjenester og krevde at alle skulle omvende seg. 22 av dem ble dømt til harde straffer. Presten, lensmannen og handelsmannen holdt sammen mot dem, og handelsmannen solgte brennevinet.

    Den 8. november 1852 gikk en gruppe på rundt 35 voksne og en del barn til angrep. Handelsmannen og lensmannen ble drept, og presten ble pisket. Andre samer stanset opprøret. To av lederne, **Aslak Hætta** og **Mons Somby**, ble halshugget i 1854. Hodene deres ble sendt til universitetet for å bli forsket på.

    Var det et religiøst opprør? Et sosialt? Et opprør mot norsk styre? Historikerne har vært uenige i over hundre år. Prøv verktøyet fra forrige kapittel: Troen ga dem mot og språk. Brennevinet og fattigdommen ga dem grunn. De harde dommene var den utløsende årsaken.

    I 1997 ble hodeskallene gitt tilbake til slekten og gravlagt i Kåfjord. Det tok 143 år.`,
    { f: tidslinje([["1844", "Læstadius|møter Milla", .03], ["1852", "Opprøret i|Kautokeino", .22], ["1854", "To menn|henrettes", .41], ["1997", "Hodeskallene|gravlegges", .72], ["2023", "Kommisjonen|legger fram rapport", .95]], { alt: "Tidslinje. 1844: Læstadius møter Milla. 1852: opprøret i Kautokeino. 1854: to menn henrettes. 1997: Hodeskallene gravlegges. 2023: Kommisjonen legger fram rapport." }), t: "Fra vekkelse til kommisjon. Avstandene er ikke i samme målestokk." },
    `### Mot kirken og i kirken
    Staten begynte på denne tiden å gjøre samer og kvener norske. **Fornorskingen** varte i omtrent hundre år, og barna møtte den på skolen. Kirken holdt til norsk de fleste steder, og ble et redskap for staten. På læstadianske samlinger talte lekpredikantene fortsatt samisk og finsk. For mange var det det eneste offentlige stedet der språket levde.

    Samtidig hadde bevegelsen sin egen brems. Mange læstadianere så på *joik* som synd, fordi den hang sammen med den gamle religionen og med drikking. Noen gjør det fortsatt. Slik kunne den samme vekkelsen både berge et språk og stilne en sang.

    I dag er læstadianismen delt i flere retninger, med menigheter i Norge, Sverige, Finland og USA. Noen holder strengt på gamle regler om klær, TV og familie. Andre gjør det ikke. De fleste er medlemmer i Den norske kirke. «Folk tror vi har gardinforbud», sa Johannes. «Kona har strødd dem over hele huset.»`,
    { eks: "Er læstadianismen en samisk religion? Svar slik du ville gjort muntlig.", los: ["**Rydd i ordene:** Den er en retning innenfor luthersk kristendom, ikke en egen religion og ikke det samme som den tradisjonelle samiske religionen.", "**Hvem:** Den begynte blant samer og ble stor blant både samer, kvener, finner og nordmenn.", "**Hva den betydde:** Den ga plass til samisk språk og egne ledere, men mange i bevegelsen tok avstand fra eldre skikker som joik.", "**Svar:** «Nei, men den har betydd svært mye for mange samer. Den er en kristen bevegelse som i stor grad ble båret av samer og kvener.»"] },
    { visste: "Læstadius skrev selv en bok om den samiske mytologien omkring 1840, for en fransk ekspedisjon. Manuskriptet kom på avveier, og det gikk over hundre år før det ble gitt ut. Det er en av de viktigste kildene vi har. Han som ble kjent for å omvende folk, tok altså også vare på det de forlot." }
  ], oppg: [
    { grad: 3, sp: "Hvordan kunne læstadianismen både ta vare på og svekke samisk kultur? Gi ett eksempel på hver.", svar: "Den tok vare på språket, fordi det ble talt og bedt på samisk. Den svekket andre deler, for eksempel joiken, som mange regnet som synd." },
    { grad: 5, sp: "Skriv to korte avsnitt om opprøret i Kautokeino. Det første skal kunne ha stått i en norsk avis i 1852, det andre i en lærebok i dag. Forklar etterpå hvilke ord du byttet ut, og hvorfor.", svar: "For eksempel 1852: «Fanatiske finner har på det grusomste myrdet handelsmannen og lensmannen.» I dag: «En gruppe samer fra den læstadianske vekkelsen drepte handelsmannen og lensmannen. Bak lå blant annet strid om brennevin, harde dommer og makten til embetsmennene.» Jeg byttet ut *finner*, som er et eldre ord for samer, og *fanatiske*, som dømmer uten å forklare. Drapene er fortsatt med. Å forklare er ikke det samme som å unnskylde." }
  ] },

  { navn: "Fem folk til", km: "KM14614 KM14623", inn: [
    `Samene er **urfolk**. I tillegg har Norge fem **nasjonale minoriteter**. Det er grupper som har holdt til i landet i minst hundre år og har sin egen historie, kultur og ofte sitt eget språk: jøder, kvener/norskfinner, rom, romanifolket/taterne og skogfinner. De fikk en egen status etter en avtale i Europarådet på slutten av 1990-årene.

    Sverre Hauan leste listen høyt på møtet. «Jeg er 71 år», sa han. «Jeg har bodd her hele livet og har hørt om to av dem.»`,
    { tab: [["Folk", "Kort om dem", "Tro i dag, svært kort"], ["Jøder", "Fikk ikke komme før 1851", "Jødedom, og mange som ikke er religiøse"], ["Kvener/norskfinner", "Finsktalende, i nord fra 1500-tallet", "Mange lutheranere, mange læstadianere"], ["Rom", "Taler romanes", "Katolikker, og mange pinsevenner"], ["Romanifolket/tatere", "Reisende fra 1500-tallet", "Mest kristne, mange pinsevenner"], ["Skogfinner", "Ryddet Finnskogen fra 1600-tallet", "Mest lutheranere"]], t: "De fem nasjonale minoritetene. Unntak finnes overalt." },
    { feil: "«Nasjonale minoriteter er innvandrere.»", rett: "De har vært her i hundrevis av år. Mange av familiene kom før forfedrene til folk som i dag spør dem hvor de er fra." },
    `### Skipet het «Donau»
    I 1942 bodde det omtrent 2100 jøder i Norge. Den 26. november samme år seilte skipet «Donau» fra Oslo med 529 av dem. Det var norske politifolk som hadde hentet de fleste. I alt ble 773 deportert, og færre enn førti overlevde. *Kilde: HL-senteret.* Mange nordmenn hjalp jøder over grensen til Sverige. Noen anga dem.

    Kirkens ledere sendte et protestbrev til Quisling i november 1942 som ble lest opp i kirkene. Det kom før skipet dro, men etter at mennene var arrestert og jødene hadde mistet alt de eide.

    I dag er de jødiske menighetene i Oslo og Trondheim små. Synagogen i Oslo ble skutt på i 2006, og det må fortsatt være vakthold der. «Jeg går i en kirke uten å tenke på døra», sa Wenche Lund. «Det hadde jeg aldri tenkt på.»

    ### Stoppet på grensen
    **Rom** har levd i Norge siden 1800-tallet. I 1927 fikk Norge en lov som sa at «sigøynere» skulle nektes adgang. I 1934 ville en gruppe på 68 mennesker hjem. De fleste var født her, og familiene hadde norske pass. De ble stanset på grensen til Danmark fordi Norge ikke ville ha dem. Under krigen ble 66 norske rom sendt til tyske leirer. Fire overlevde. De som prøvde å komme hjem etterpå, ble først avvist en gang til. *Kilde: Store norske leksikon.*

    ### Det som skulle være godt
    Historien om **romanifolket**, som også kalles taterne, er vanskelig på en annen måte. Der var det en kristen organisasjon som gjorde det.

    **Norsk misjon blant hjemløse** ble stiftet i 1897 av en prest. Målet var å hjelpe de reisende til et bedre liv. Staten ga penger og makt. Barn ble tatt fra foreldrene sine og satt i barnehjem. Fra 1908 ble familier sendt til Svanviken, en arbeidskoloni på Nordmøre, der de skulle lære å bli bofaste. Hver time var planlagt. Språket, håndverket og hestene skulle bort. Mellom 1949 og 1970 ble omtrent 40 prosent av kvinnene på Svanviken sterilisert, det vil si gjort ute av stand til å få barn. *Kilde: NOU 2015: 7.*

    De som arbeidet der, mente trolig at de gjorde noe godt. Det er det mest ubehagelige i hele historien, og det mest nyttige. Folk som er sikre på at de hjelper, slutter lett å spørre dem de hjelper.`,
    { regel: "**Assimilering** er å presse en gruppe til å bli lik flertallet. **Integrering** er at alle får delta samtidig som de kan beholde det som er deres. Spør: *Hvem må endre seg, og hvem har bestemt det?*", navn: "To ord å holde fra hverandre" },
    `### Religion som gjemmested
    I alle de fem historiene finnes også det motsatte. Jødiske familier tente lys på fredagskvelden i hundre år i et land der nesten ingen visste hva det var. Kvener ba på finsk hjemme hos hverandre. Mange romanifolk og rom har funnet et fellesskap i pinsebevegelsen, der de selv er forkynnere og musikere. En religion kan være redskapet til dem som vil gjøre folk like. Den kan også være stedet der de får være ulike.

    **Skogfinnene** hadde med seg både lutherdom og eldre tro på kraften i ord, vann og skog. De bygde røykstuer og badstuer, brente ned skog og sådde rug i asken. I 2026 er det et eget museum på Finnskogen, og flere enn før leter etter finske navn i slekten.`,
    { snakk: "Den 16. mars er kvenfolkets dag. Er en egen dag en god måte å huske på? Hva skiller en slik dag fra en dag på skolen der alle smaker på vafler og går hjem?", navn: "Snakk sammen" }
  ], oppg: [
    { grad: 1, sp: "Hvilke fem grupper er nasjonale minoriteter i Norge?", svar: "Jøder, kvener/norskfinner, rom, romanifolket/tatere og skogfinner." },
    { grad: 2, sp: "Hvorfor er ikke samene på listen over nasjonale minoriteter?", svar: "Samene er anerkjent som urfolk. Det gir en sterkere stilling, blant annet et eget Sameting og rett til konsultasjon." },
    { grad: 3, sp: "Er dette assimilering eller integrering? a) Barn på Svanviken får ikke snakke romani. b) En skole tilbyr kvensk som fag. c) En arbeidsplass lar en jødisk ansatt bytte fri på sabbaten med en annen dag. d) En familie får hjelp bare hvis de selger hesten og blir boende.", svar: "a) Assimilering. b) Integrering. c) Integrering. d) Assimilering: Hjelpen gis bare hvis de slutter å leve som før." },
    { grad: 4, sp: "«De mente det jo godt.» Hvordan bør den setningen brukes når vi snakker om Norsk misjon blant hjemløse? Skriv 4–6 setninger.", svar: "For eksempel: Setningen kan være sann og er nyttig som *forklaring*: Den viser hvordan vanlige folk kan gjøre urett uten å se det. Den duger dårlig som *unnskyldning*, for foreldrene sa hele tiden fra at de ville ha barna hjem. De gode hensiktene gjorde det kanskje verre, fordi ingen følte at de måtte lytte. Man bør derfor si begge deler: De mente det godt, og det var et overgrep." },
    { grad: 5, sp: "Kirken protesterte da jødene ble forfulgt i 1942, men hadde selv vært med på overgrep mot romanifolket. Hva kan forklare at samme type institusjon ser den ene uretten og ikke den andre?", svar: "For eksempel: Overgrepene mot jødene ble gjort av en fiende, og da er det lettere å se dem. Overgrepene mot romanifolket ble gjort av kirkens egne folk, med støtte fra staten, og ble kalt hjelp. Mange delte også fordommer om reisende, så uretten så ut som orden. Og ofrene hadde få talspersoner med makt. Det viser at det ofte er vanskeligst å se det man selv er en del av." }
  ] },

  { navn: "Hva er en unnskyldning verdt?", km: "KM14614 KM14623", inn: [
    `Kong Harald åpnet Sametinget den 7. oktober 1997. Han sa at den norske stat er grunnlagt på territoriet til to folk, nordmenn og samer, og beklaget den urett staten hadde gjort mot samene gjennom en hard fornorskingspolitikk. Johannes så det på TV. «Jeg var på kjøkkenet», sa han. «Jeg måtte sette meg. Så gikk jeg ut og hogg ved.»

    Siden er det kommet flere. Kirkemøtet, den øverste forsamlingen i Den norske kirke, sa samme høst at kirken hadde vært med på overgrepene. Regjeringen beklaget til romanifolket i 1998, til jødene i 2012 og til rom i 2015. I 2023 la **Sannhets- og forsoningskommisjonen** fram en rapport på omtrent 700 sider om fornorskingen av samer, kvener, norskfinner og skogfinner. Den 12. november 2024 ba Stortinget om unnskyldning.`,
    { f: tidslinje([["1997", "Kongen til|samene", .03], ["1998", "Regjeringen til|romanifolket", .24], ["2012", "Regjeringen til|jødene", .46], ["2015", "Regjeringen|til rom", .66], ["2024", "Stortinget til samer,|kvener og skogfinner", .93]], { alt: "Tidslinje over offentlige beklagelser i Norge. 1997: kongen til samene. 1998: regjeringen til romanifolket. 2012: regjeringen til jødene. 2015: regjeringen til rom. 2024: Stortinget til samer, kvener og skogfinner." }), t: "Fem offentlige beklagelser. Alle kom lenge etter at uretten var begått." },
    `### Et gammelt ord på nytt sted
    **Forsoning** er et ord fra religionen. I kristendommen handler det om at forholdet mellom Gud og mennesker blir satt i stand igjen. I jødedommen kommer *jom kippur*, forsoningsdagen, hver høst, og der er regelen streng: Det du har gjort mot et annet menneske, må du ordne med *det mennesket* først. Gud kan ikke tilgi på vegne av naboen din.

    Når stater bruker ordet, låner de noe fra denne tradisjonen. Da følger også spørsmålene med. Hvem kan be om unnskyldning for noe andre har gjort? Hvem kan ta imot den når de som ble rammet, er døde? Og kan man bestemme at noe er tilgitt, på vegne av noen?

    ### Fire ledd
    I de fleste tradisjoner finner man igjen omtrent de samme kravene:`,
    { f: ledd(), t: "En unnskyldning kan stoppe på hvert trinn. De fleste gjør det mellom to og tre." },
    { eks: "Sammenlign to unnskyldninger etter en krangel, og bruk det på en stat.", los: ["**A:** «Beklager hvis noen ble støtt.»", "**B:** «Jeg sa at du lukter fisk, foran alle. Det var slemt gjort. Jeg har sagt det til de andre også.»", "**Forskjellen:** A sier ikke hva som ble gjort, hvem som gjorde det, eller om det skjedde. *Hvis* flytter problemet over på den som ble lei seg. B har alle leddene unntatt å lytte, og kan ennå få svar.", "**En stat:** «Det ble begått feil» er A med slips på. «Staten tok språket fra barna deres i skoler vi bygde og betalte» er B."] },
    `### Når ordene møter et fjell
    På **Fosen** i Trøndelag ble det bygd vindkraft på vinterbeitet til reinen. I oktober 2021 sa en enstemmig Høyesterett at tillatelsen var ugyldig. Den krenket samenes rett til å utøve kulturen sin, etter FNs konvensjon om sivile og politiske rettigheter. Vindmøllene gikk videre. Etter 500 dager satte unge samer og miljøvernere seg ned i et departement i Oslo. Høsten 2023 og våren 2024 ble partene enige om en ordning, der møllene blir stående og reindriften får nytt beite og penger.

    Noen mener det viser at rettsstaten virker, bare sent. Andre mener det viser at en unnskyldning er lett å gi så lenge den ikke koster strøm.`,
    { tenk: "Kommisjonens rapport heter «Sannhet og forsoning». Hvorfor tror du *sannhet* står først?", svar: "For eksempel: Man kan ikke forsones om noe man ikke er enige om har hendt. Den som ble rammet, trenger ofte først og fremst å bli trodd. Kommer forsoningen først, kan det kjennes som et krav om å slutte å snakke om det." },
    `Kommisjonen spurte også folk flest. Mange visste lite. Det er kanskje den delen av jobben som er din. Du kan ikke be om unnskyldning for det som skjedde i 1905. Du kan vite om det.`,
    { snakk: "«Jeg har ikke gjort noe galt. Hvorfor skal staten beklage på mine vegne?» Finn det beste svaret du kan gi på det, og det beste argumentet for at personen har et poeng.", navn: "Snakk sammen" }
  ], oppg: [
    { grad: 1, sp: "Hva betyr *forsoning*?", svar: "At et forhold som er ødelagt, blir satt i stand igjen, slik at partene kan leve videre sammen." },
    { grad: 2, sp: "Hvilke ledd mangler i denne unnskyldningen: «Vi beklager det som skjedde på 1900-tallet, hvis noen opplevde det som vanskelig»?", svar: "Alle fire: Den sier ikke hva som skjedde, eller hvem som gjorde det. *Hvis* sår tvil om det var ille. Ingen er spurt, og det står ikke hva som skal gjøres." },
    { grad: 3, sp: "Hva sier regelen om jom kippur om hvem som kan tilgi? Hva betyr det for en stat som beklager noe som hendte for hundre år siden?", svar: "At urett mot et menneske må gjøres opp med det mennesket. En stat som beklager etter hundre år, kommer derfor for sent til å bli tilgitt av de fleste som ble rammet. Den kan likevel be etterkommerne om unnskyldning og rette opp det som fortsatt virker, som tapt språk." },
    { grad: 4, sp: "Lag en unnskyldning på 60–80 ord som Elvesund kommune kunne gitt fordi den skrev «Storvarden» på kartet og lot det samiske navnet forsvinne. Ha med alle fire ledd.", svar: "For eksempel: «I 1896 byttet vi navnet på Bassevárri uten å spørre dem som brukte det. I hundre år sto det gale navnet i skolens kart, og barn lærte at stedet begynte med oss. Det var kommunen som gjorde det. Vi har snakket med den samiske foreningen om hva vi bør gjøre nå. Fra nyttår står Bassevárri først på alle skilt og kart. Vi vil gjerne høre om det er flere navn vi har tatt.»" },
    { grad: 5, sp: "Kan en stat bli tilgitt? Bruk minst én religiøs og én ikke-religiøs måte å tenke på.", svar: "For eksempel: I jødisk tradisjon må uretten gjøres opp med dem som ble rammet, og når de er døde, kan ingen andre tilgi for dem. En kristen kan mene at tilgivelse er noe man gir uten at den andre fortjener det, men også da må det være et menneske som gir den. En humanist kan si at det ikke er tilgivelse vi trenger, men rettferdighet: at folk får språk, land og respekt. En stat er dessuten ikke et menneske med samvittighet. Jeg tror den kan bli *trodd på nytt*. Det skjer ikke med en tale, men når løftene holdes i lang tid." }
  ] },

  { navn: "Test deg selv", inn: [
    `Varden Opplevelser delte ut en brosjyre på møtet. Den var trykt på tykt papir. Oskar Dahl-Nguyen leste den høyt, og Máret noterte et tall hver gang hun hørte noe som var galt. Hun kom til seks.`,
    { les: "Storvarden: Møt naturfolkets magi!", av: "Brosjyre fra Varden Opplevelser. Diktet opp, men ikke langt unna", tekst: `Langt mot nord ligger et urørt fjell der tiden har stått stille.

    Her levde samene, et mystisk naturfolk som levde i ett med naturen. De tilba fjellet og trodde på alt mulig.

    I dag er samene kristne, og ingen har noe forhold til fjellet lenger.

    På toppen kan du slå på en ekte sjamantromme (plast) og ta bilde med joikende guide i drakt (kostyme fra Tyskland).

    Vi har sendt ut et brev til Sametinget om at byggingen starter i mai, og har dermed oppfylt plikten til å konsultere.

    Det er ikke registrert hellige steder i området.` },
    `«Jeg har et spørsmål til dere», sa Máret til mannen fra Varden. «Navnet på fjellet. Hva tenkte dere da dere hørte hva det betyr?»

    «At det var veldig bra for markedsføringen», sa han.

    Det var et ærlig svar, og det avgjorde flere stemmer enn noe annet den kvelden. Johannes stemte likevel ja. «Sønnen min trenger jobb», sa han. «Han kan holde kjeft på toppen like godt som jeg gjorde ved foten.» Máret nikket. Hun var ikke enig.`,
    { les: "Protokoll, sak 3", av: "Ført av Birger Solli, torsdag 29. oktober", tekst: `**Til stede:** Alle tolv.

    **Vedtak:** Panelet råder kommunen til å si nei til rampa på toppen. Selskapet inviteres til å snakke med reindriften og den samiske foreningen om et annet sted, *før* det lages nye tegninger. Kommunen søker om at fjellet får igjen navnet sitt på kartet.

    **Mindretallet** mener at fjorten arbeidsplasser også er noe å ta vare på.` },
    { f: stemmer([["Ja", 4], ["Nei", 7]]), t: "Resultatet i sak 3" },
    { les: "Til vara", av: "Skrevet for hånd nederst på protokollen", tekst: `Blank igjen. Jeg har sett på håndskriften, men det er jo ingen.

    B.S.` },
    `### Øv til samtalen: når du snakker om andre
    Når du snakker om en gruppe du ikke hører til, er det lett å si for mye. Når du snakker om en gruppe du *selv* hører til, kan andre vente at du svarer for alle. Begge deler løses på samme måte: Si hvem du snakker om, og hvor du har det fra.

    > «Mange samer i dag er kristne. Noen henter fram eldre tradisjoner, og andre er ikke religiøse. Dette vet jeg fra læreboka. Det finnes nok forskjeller innenfor Sápmi som jeg ikke har lest om.»

    Den siste setningen er ikke et tegn på at du kan for lite. Den viser at du vet hvor grensen går for det du kan, og det er noe av det en god samtalepartner legger merke til først. Den gir deg også en vei videre: Får du et spørsmål om det du ikke har lest, har du alt sagt det høyt, og kan heller si hvor du ville ha lett.`,
    { gjor: "Skriv **Sak 3, etter**. Ville du ha svart annerledes hvis det sto en offerstein på toppen? Hvis navnet hadde vært glemt? Skriv hva det sier om hva du la vekt på.", navn: "Din stemme, etter" }
  ], oppg: [
    { grad: 1, sp: "Hva var de læstadianske samlingene viktige for, i tillegg til troen, i årene med fornorsking?", svar: "Språket. Der ble det talt og bedt på samisk og finsk da skolen og ofte også kirken brukte norsk." },
    { grad: 3, sp: "Finn minst fire feil eller dårlige ordvalg i brosjyren, og forklar hva som er galt.", svar: "For eksempel: *Urørt* og *der tiden har stått stille* gjør folk som bruker fjellet, usynlige. *Levde* og *naturfolk* setter samene i fortiden og er en stereotypi. *Trodde på alt mulig* er nedlatende og sier ingenting. *Ingen har noe forhold til fjellet lenger* er ikke sant. Tromme av plast og kostymer gjør identitet og religion til pynt. Et brev om at byggingen starter, er ikke konsultasjon. At det ikke er registrert noe, betyr ikke at stedet ikke er hellig for noen." },
    { grad: 2, sp: "Hvilken gruppe hører opplysningen til? a) Svanviken b) «Donau» c) Stanset på grensen i 1934 d) Rug i asken på Finnskogen e) 16. mars", svar: "a) Romanifolket/tatere. b) Jøder. c) Rom. d) Skogfinner. e) Kvener/norskfinner." },
    { grad: 4, sp: "Sammenlign Bassevárri og Kråkvåg kirke på ett punkt: Hvem bør bestemme over et hellig sted når få bruker det til bønn? Bruk ordene *både* og *derimot*.", svar: "For eksempel: «Både kirken og fjellet betyr noe for folk som ikke ber der. Kirken er derimot bygd og eid av et sokn som fortsatt finnes, og soknet kan selv bestemme å gi den fra seg. Fjellet er eid av kommunen, og de som det er hellig for, har ikke noe papir på det. Derfor trenger de en rett til å bli spurt, mens soknet alt sitter med svaret.»" },
    { grad: 5, sp: "Forbered et svar på to minutter: «Hvorfor henger religion, språk og rettigheter sammen for samer og andre urfolk?» Bruk ett eksempel fra Norge og ett fra et annet land.", svar: "Et godt svar viser sammenhengen: Når troen ble forbudt eller kalt hedensk, forsvant også ord, sanger og steder. Når språket forsvant fra skolen, ble det vanskeligere å føre fortellingene videre. Og uten rettigheter til land kan man ikke verne stedene. Eksempler: fornorskingen, Rástigáisá eller Fosen i Norge, og Mauna Kea på Hawaii, internatskolene i Canada eller Uluru i Australia." }
  ] }
  ], sam: [
    "Et sted kan være hellig **uten spor** som kan registreres. Spør hvem det er hellig for, hva de ber om, og hva det koster hver part.",
    "Staten, fylkene og kommunene har **plikt til å konsultere** samer i saker som angår dem direkte. ILO-konvensjon 169 er fra 1989, og Norge godtok den først, i 1990.",
    "**Læstadianismen** er en luthersk vekkelse fra 1840-årene. Den berget samisk og finsk språk mange steder, men så ofte på joik som synd.",
    "**Kautokeino-opprøret** i 1852 hadde både religiøse, sosiale og politiske årsaker.",
    "**Nasjonale minoriteter**: jøder, kvener/norskfinner, rom, romanifolket/tatere og skogfinner. Kirke og stat har begått overgrep mot flere av dem.",
    "**Assimilering** presser folk til å bli like. **Integrering** lar dem delta og beholde sitt eget.",
    "En **god unnskyldning** sier hva og hvem, lytter og fører til noe. **Forsoning** krever at sannheten kommer først."
  ] }
]; }];
}
