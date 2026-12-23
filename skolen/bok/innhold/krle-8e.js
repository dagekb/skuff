/* KRLE 8, kapittel 5: Religion i endring. Medlemstallene er fra SSB, tabell 06929 og 07459 (hentet desember 2026). */
BOKER["krle-8"].mer = [...(BOKER["krle-8"].mer || []), () => {
const v = BOKER["krle-8"].v(), { FA, S, INK, SVAK, SERIF, P, L, C, R, TX, TL, rd, fig, mork, lys, toning } = v;
// Døra til rom 114 sett fra gangen, med spor etter det gamle skiltet
const dorskilt = () => { return fig(640, 400, toning("#efe9dc", "#ddd5c3", f => R(0, 0, 640, 344, f, 0)) + R(0, 344, 640, 56, "#a9b299") + R(0, 330, 640, 14, "#c9c0ad") + R(150, 48, 214, 296, "#6b4a30") + toning("#a9774f", "#8a5a38", f => R(162, 60, 190, 284, f, 2)) + R(180, 84, 154, 104, "none", 3, 2, "#7a4f30") + R(180, 210, 154, 112, "none", 3, 2, "#7a4f30") + R(324, 214, 12, 40, "#cfcac0", 3) + R(300, 224, 34, 8, "#b8b2a6", 4) +
  R(250, 38, 76, 16, "#8d8a84", 3) + L("M262 38L206 24L176 46", "#8d8a84", 6) +
  R(420, 96, 170, 116, "#f7f3ea", 4) + [[430, 106], [580, 106], [430, 202], [580, 202]].map(([x, y]) => C(x, y, 4, "#b7ad9a")).join("") + R(436, 122, 138, 64, "#4d5a5e", 4) + TX(505, 150, "114", { s: 24, v: 800, f: "#fff" }) + TX(505, 175, "STILLEROM", { s: 18, v: 700, f: "#fff", ls: 1 }) + L("M476 262L520 232", SVAK, 1.6) + L("M0 344H640", "#8f8775", 2) + TL(500, 286, ["lysere maling og", "fire skruehull"], { s: 18, f: S, v: 500 }), { maks: 580, alt: "Døra til rom 114 sett fra gangen. Skiltet sier Stillerom. Rundt det er malingen lysere, med fire skruehull etter et større skilt." }); };
// Påvirkningen går begge veier
const beggeveier = () => { const b = (x, f, t, l) => R(x, 60, 190, 190, f, 10) + TX(x + 95, 102, t, { s: 21, v: 800, f: "#fff" }) + TL(x + 95, 138, l, { s: 17, v: 500, f: "#fff", lh: 26 }); return fig(640, 310, b(8, "#3c6e71", "SAMFUNNET", ["lover og penger", "teknologi", "flytting", "krig og kriser"]) + b(442, "#83492a", "RELIGIONEN", ["tro og fortellinger", "regler", "ritualer", "fellesskap"]) + L("M206 116H420", FA.oker, 6) + P("M436 116l-24 -13v26z", FA.oker) + L("M434 200H220", FA.oker, 6) + P("M204 200l24 -13v26z", FA.oker) + TL(320, 74, ["Bilen gjør at folk", "reiser til en annen kirke."], { s: 16.5, v: 500, lh: 21 }) + TL(320, 232, ["Konfirmasjonen gjør at", "alle må lære å lese."], { s: 16.5, v: 500, lh: 21 }), { maks: 610, alt: "To bokser, samfunnet og religionen, med piler begge veier." }); };
// Hvem fikk lov til å utøve troen sin i Norge? Stolpene begynner når det ble lov
const lov = () => { const l = [["Statskirken", 1814, "alltid"], ["Andre kristne", 1845, "1845"], ["Jøder", 1851, "1851"], ["Munkeordener", 1897, "1897"], ["Jesuitter", 1956, "1956"], ["Alle, i Grunnloven", 1964, "1964"]], X = 176, B = 452, t = a => X + B * (a - 1814) / 212; return fig(640, 312, [1814, 1850, 1900, 1950, 2000].map(a => L(`M${rd(t(a))} 30V304`, "#d6cfbf", 1.4) + TX(t(a), 20, a, { s: 16, v: 500, f: SVAK })).join("") + l.map(([n, a, s], i) => { const y = 38 + i * 45; return TX(X - 12, y + 23, n, { a: "end", s: 17, v: 700 }) + (a > 1814 ? R(X, y, t(a) - X, 34, "#ddd5c6") : "") + R(t(a), y, t(2026) - t(a), 34, FA.sjo) + TX(t(a) + 10, y + 23, s, { a: "start", s: 18, v: 800, f: "#fff" }); }).join(""), { maks: 610, alt: "Stolpediagram fra 1814 til i dag. Grått er forbudt, blågrønt er lov: andre kristne fra 1845, jøder fra 1851, munkeordener fra 1897, jesuitter fra 1956. Religionsfrihet i Grunnloven fra 1964." }); };
// Andelen som er medlem i Den norske kirke, SSB
const linje = () => { const l = [[2005, 84.9], [2007, 81.8], [2009, 79.2], [2011, 77.2], [2013, 75.2], [2015, 72.9], [2017, 70.6], [2019, 68.7], [2021, 65], [2023, 62.6], [2025, 61]], X = 62, Y = 16, B = 556, H = 220, x = a => X + B * (a - 2005) / 20, y = p => Y + H * (100 - p) / 100; return fig(640, 290, [0, 25, 50, 75, 100].map(p => L(`M${X} ${rd(y(p))}H${X + B}`, "#cfc7b6", 1.2) + TX(X - 8, y(p) + 6, p + " %", { a: "end", s: 16, v: 500, f: SVAK })).join("") + [2005, 2010, 2015, 2020, 2025].map(a => TX(x(a), 262, a, { s: 16.5, v: 600 })).join("") + L("M" + l.map(([a, p]) => `${rd(x(a))} ${rd(y(p))}`).join("L"), "#b0683f", 4) + l.map(([a, p]) => C(x(a), y(p), 5, "#b0683f")).join("") + TX(x(2005) + 6, y(84.9) - 10, "85 %", { a: "start", s: 19, v: 800 }) + TX(x(2025), y(61) + 30, "61 %", { a: "end", s: 19, v: 800 }), { maks: 590, alt: "Linjediagram. Andelen av befolkningen som er medlem i Den norske kirke, sank jevnt fra 85 prosent i 2005 til 61 prosent i 2025." }); };
// Etasjeplanen fra 1974: gangen med rom på begge sider, nord er opp. 17,7 punkter per meter: rom 114 er 5 x 6 meter
const etasje = () => { const X = 14, G = 146, st = "#4a443c", rom = (x, b, n, t, f = "#fffdf8", opp) => R(x, opp ? 40 : G + 44, b, 106, f, 0, 3, st) + TL(x + b / 2, (opp ? 40 : G + 44) + 50, [n, ...t].filter(Boolean), { s: 16.5, v: 600, f: S, lh: 21 }), dor = (x, opp) => R(x, opp ? G - 3 : G + 41, 22, 6, "#fffdf8") + L(opp ? `M${x} ${G}l16 -17` : `M${x} ${G + 44}l16 17`, st, 2.4); return fig(640, 356, R(X, G, 612, 44, "#ece6d8", 0, 3, st) + rom(14, 150, "", ["Røntgen"], "#fffdf8", 1) + rom(164, 130, "", ["Lager"], "#fffdf8", 1) + rom(294, 126, "", ["Skiftestue"], "#fffdf8", 1) + rom(420, 206, "", ["Operasjon"], "#fffdf8", 1) + rom(14, 260, "Vestibyle", ["venteplass for", "pårørende"], "#f3ecdc") + rom(274, 88, "108", ["Kontor"]) + rom(362, 88, "110", ["Lager"]) + rom(450, 88, "112", ["Bad"]) + rom(538, 88, "114", ["Kapell"], "#f7e9c4") + dor(66, 1) + dor(210, 1) + dor(338, 1) + dor(559, 1) + dor(290) + dor(378) + dor(466) + dor(559) + R(80, G + 40, 68, 8, "#ece6d8") + TX(290, G + 28, "gangen", { s: 17, f: "#5d564c", v: 500 }) + `<g transform="translate(606 330)">` + P("M0 -22L9 6L0 0L-9 6Z", FA.rust) + `</g>` + TX(580, 336, "N", { s: 18, v: 800, f: FA.rust }) + L("M14 326H191M14 319v14M191 319v14", INK, 1.6) + TX(102, 350, "10 meter", { s: 16 }) + TX(14, 24, "Skarvik sykehus, 1. etasje, 1974", { a: "start", s: 17, v: 700 }), { maks: 620, alt: "Etasjeplan fra 1974. Nord for gangen: Røntgen, Lager, Skiftestue og Operasjon. Sør for gangen: Vestibyle med venteplass for pårørende, 108 Kontor, 110 Lager, 112 Bad og 114 Kapell." }); };
return [
{ navn: "Religion i endring", f: dorskilt(),
  laer: ["å forklare at påvirkningen mellom religion og samfunn går begge veier", "å finne flere årsaker til at en religion endrer seg", "å gjøre rede for veien fra tvang til religionsfrihet i Norge", "å skille mellom det som skjer samtidig, og det som er en årsak"],
  inn: [
    { les: "Referat, møte 5", av: "Rom 114, tirsdag 6. april. Til stede: Teodor, Sumaya, Elias, Lidia og Vetle. Bergljot kom kvart over, det var et rør", tekst: `**Sak 1: Når forsvant lyset?** Vetle har talt alle de 412 linjene i gjesteboka. Slike linjer finnes fra det første året, som regel noen få i året, og så slutter det brått. Den siste er fra 14. oktober 2008: «Det er ikke noe lys her lenger.» Etterpå er det seks linjer til i boka. Ingen av dem nevner lys.

    **Sak 2: Hva skjedde i 2008?** Elias hadde svaret klart. Det var da skiltet ble byttet, fra Kapell til Stillerom, og korset ble båret på lager. «De tok ut det hellige, og så ble lyset borte.» Han sa at han ikke mente det som et bevis. Han så ut som om han mente det litt.

    **Sak 3:** Vetle sa at det er kjedelig å være den som alltid spør om datoer, men når ble skiltet byttet? Ingen visste det. Bergljot skal se i vaktmesterboka.` },
    `Rommet på Skarvik har skiftet navn én gang. Religionene som er knyttet til det, har skiftet form hundrevis av ganger, og for mange av dem som er med, er de likevel de samme.

    Når noe endrer seg, vil vi gjerne ha *én* grunn. Det var skiltet. Det var Luther. Det var mobiltelefonen. I dette kapitlet er det nesten alltid flere, og de drar i ulike retninger.`
  ],
  del: [
  { navn: "Begge veier", km: "KM14623", inn: [
    `Tenk på et sykehus. Det ligner lite på en kirke: blått tøy, maskiner og et parkeringshus. Men tar du sykehuset og går bakover i tid, kommer du til munker, nonner, prester, imamer og kloke koner. Religionene var med på å *lage* sykehuset. Siden har sykehuset vært med på å endre religionene.

    Forskere kaller det **gjensidig påvirkning**. Skal du forklare en endring, må du derfor spørre to ganger.`,
    { f: beggeveier(), t: "To spørsmål til enhver endring: Hva gjorde samfunnet med religionen? Hva gjorde religionen med samfunnet?" },
    `### Fra religion til sykehus
    Omtrent i år 372 bygde biskopen *Basilios* et stort anlegg utenfor byen Cæsarea, i dagens Tyrkia. Der fikk syke, fattige og reisende hjelp. Det regnes som et av de første sykehusene vi kjenner til. Tanken bak ligner den i lignelsen om samaritanen i kapittel 2. Et annet sted i Det nye testamentet sier Jesus at den som besøker en syk, besøker ham selv (etter Matt 25,36–40).

    I den muslimske verden vokste det fram store sykehus fra 800-tallet. De het *bimaristan*. Et av dem åpnet i Bagdad rundt år 981 og hadde omtrent 25 leger, egne avdelinger og opplæring av nye leger. Å gi til de syke var en god gjerning, og rike muslimer betalte driften. I Bagdad oversatte muslimer, kristne og jøder dessuten gamle greske bøker om medisin. Forholdet mellom dem var ikke alltid fredelig. Uten samarbeidet hadde likevel mye kunnskap gått tapt.

    I Norge i middelalderen lå hospitalene ofte ved klostre og kirker. Og den første utdannede sykepleieren i landet, *Cathinka Guldberg*, startet sykepleierskole i 1868 på et kristent *diakonissehus*. **Diakoni** betyr kirkens hjelpearbeid. Hun mente at hun gjorde Guds arbeid, og at det måtte gjøres med rene hender. Begge deler satte spor.

    ### Fra sykehus til religion
    Så snudde pila. Da legene fant bakterier, medisiner og narkose, fikk religionene nye spørsmål å svare på. Er det lov å gi bort et hjerte? Når er et menneske dødt, når maskinen puster? Er det rett å bruke medisin laget av svin? Rabbinere, imamer, biskoper og etikere måtte tenke ut svar som ikke sto i noen bok.

    Sykehusene fikk også prester som gjorde noe annet enn å holde gudstjeneste. En **sykehusprest** er ansatt for å snakke med alle, også dem som ikke tror. Noen sykehus har i tillegg fått en humanist eller en muslimsk samtalepartner. Presten på sykehuset er altså blitt en annen slags prest, fordi stedet krevde det.`,
    { eks: "Hvorfor finnes det i dag humanister ansatt på norske sykehus for å snakke med pasienter?", navn: "Spør to ganger", los: ["**Hva gjorde samfunnet med religionen?** Flere mennesker sto utenfor kirken, og flere hadde et annet livssyn. Da var ikke prestens tilbud nok for alle.", "**Hva gjorde religionen med samfunnet?** Kirken hadde i lang tid vist at syke trenger noen å snakke med, ikke bare medisin. Ideen om en slik samtale kom derfra.", "**Sammen:** Et kristent tilbud ble til en ordning for alle. Det er både en endring og en fortsettelse."] },
    `### Hva setter i gang endring?
    Ofte er det flere av disse på én gang:`,
    { tab: [["Årsak", "Eksempel"], ["krise", "Tempelet i Jerusalem blir ødelagt i år 70, og synagogen tar over."], ["makt", "Keiseren blir kristen, og kirken får penger og innflytelse."], ["teknologi", "Boktrykkerkunsten gjør at folk kan lese Bibelen selv."], ["flytting", "Unge menn fra Pakistan tar med seg islam til Oslo."], ["ny tolkning", "Noen leser en gammel tekst på nytt og kommer til et annet svar."]], t: "Fem vanlige årsaker" },
    { feil: "Mange tror at en religion som endrer seg, er i ferd med å forsvinne, eller at den gamle formen er den ekte.", rett: "En religion som ikke svarte på nye spørsmål, ville vært borte for lenge siden. For dem som er med, er både det gamle og det nye ofte ekte. Hva som *er* den riktige formen, er noe de troende selv er uenige om. Det avgjør ikke forskeren." }
  ], oppg: [
    { grad: 1, sp: "Hva betyr *gjensidig påvirkning*?", svar: "At to ting påvirker hverandre. Samfunnet endrer religionen, og religionen endrer samfunnet." },
    { grad: 2, sp: "Hvilken årsak passer best: krise, makt, teknologi, flytting eller ny tolkning? a) Gudstjenester blir strømmet på nett. b) En kirke finner ut at kvinner kan være prester. c) Vietnamesiske flyktninger bygger et buddhistisk tempel i Norge.", svar: "a) teknologi b) ny tolkning (og endringer i samfunnet) c) flytting (og krise, for de flyktet)" },
    { grad: 3, sp: "Under pandemien i 2020 ble mange gudshus stengt. Bruk de to spørsmålene: Hva gjorde samfunnet med religionen? Hva kan religionen ha gjort med samfunnet?", svar: "Samfunnet stengte rommene, så bønn og gudstjenester ble flyttet til nettet, og noen fortsatte med det etterpå. Religionen: Menigheter kjørte ut mat, ringte til ensomme og spredte råd om smittevern på mange språk. Noen få brøt også reglene, og det skapte debatt." },
    { grad: 4, sp: "Finn eksempler på at islam og kristendom har påvirket den samme tingen i samfunnet: sykehus. Hva var likt i begrunnelsen, og hva var forskjellig?", svar: "Likt: Å hjelpe syke er en god gjerning som Gud vil, og de rike bør betale. Forskjell: Kristne viste til Jesus, som sa at det man gjør mot en syk, gjør man mot ham. Muslimer viste til Koranen og til Muhammeds ord og til plikten til å gi." },
    { grad: 5, sp: "Velg noe du bruker hver uke: kalenderen, en ferie, et ord, en matrett eller en sang. Finn ut om religion har formet det, og om det har forandret seg siden. Skriv en halv side og oppgi kildene dine.", svar: "For eksempel uka på sju dager, søndag som fridag, juleferien, ordet «adjø» (til Gud) eller lussekatter. Et godt svar viser *begge* veier: hva religionen ga, og hva samfunnet har gjort med det siden." }
  ] },

  { navn: "Makt, trykk og nye steder", ferd: ["kr8-endring"], km: "KM14623", inn: [
    `### En sekt blir en stat
    De første kristne var få og hadde ingen makt. I perioder ble de forfulgt av romerske keisere. I år **313** ble kristendommen lovlig i Romerriket. I **380** ble den statens religion. På under hundre år gikk kirken fra å gjemme seg til å bestemme.

    Det ga penger, store bygninger og tid til å tenke. Men kirken kunne nå også være med på å forfølge andre, både jøder og kristne som trodde litt annerledes. Den som har vært liten og redd, blir ikke automatisk raus når den blir stor.

    ### En maskin
    Rundt 1450 bygde Johann Gutenberg en trykkpresse med løse bokstaver i Tyskland. Den ble ikke laget for å endre kirken. Pave og prester brukte den gladelig selv.

    Så kom Martin Luther i 1517. Før trykkpressen ville tankene hans ha blitt kjent i én by, og kanskje i en til. Nå ble de trykt opp og spredt på uker. Luther oversatte Bibelen til tysk, og da kunne folk lese selv og bli uenige med presten på egen hånd. Det var reformasjonen, som du leste om i kapittel 2. Hadde trykkpressen skylden? Nei. Hadde reformasjonen blitt like stor uten? Neppe.`,
    { tenk: "Hva er forskjellen på en *årsak* og noe som gjør en endring *mulig*?", svar: "En årsak setter noe i gang, for eksempel at Luther var sint på avlatshandelen. Noe som gjør endringen mulig, lager ikke endringen alene, men uten det ville den blitt mindre eller ikke skjedd, for eksempel trykkpressen." },
    `### Et møte
    Endring kan også komme innenfra. Fra 1962 til 1965 holdt Den katolske kirke et stort kirkemøte i Roma, **Det andre vatikankonsil**. Over to tusen biskoper deltok. De bestemte blant annet at messen kunne feires på folkets eget språk og ikke bare på latin, og at kirken skulle snakke med respekt om andre religioner. Noen katolikker savnet latinen, og noen gjør det ennå. Det som er en befrielse for én, er et tap for en annen, selv i samme kirkebenk.

    ### Mennesker som tok med seg troen
    Religion har vært brukt på begge sider av store spørsmål. Da slaveriet skulle avskaffes, siterte motstanderne Bibelen. Det gjorde forsvarerne også.

    På 1900-tallet hentet *Mahatma Gandhi* i India kraft til ikke-voldelig kamp fra sin hinduistiske tradisjon, og han leste også Bergprekenen. Presten *Martin Luther King* leste om Gandhi og brukte metoden mot rasediskrimineringen i USA. Biskop *Desmond Tutu* brukte den mot apartheid i Sør-Afrika. Her gikk en idé fra én religion til en annen og tilbake til politikken, over tre verdensdeler.`,
    { f: F.bilde("krle8-tretider", { navn: true, anim: false }), t: "Den samme kirken i tre tider. Hva er nytt, og hva er likt?" },
    `### Og nå
    Verdens kristne flytter tyngdepunktet. I 2020 bodde 31 prosent av dem i Afrika sør for Sahara og 22 prosent i Europa, ifølge det amerikanske forskningssenteret Pew. Ti år tidligere var det flest i Europa. Når noen sier «den typiske kristne», bør du altså se for deg en kvinne i Nigeria eller Kongo før du ser for deg en mann i Trondheim.

    I mange land i Europa går det en annen vei. At religion får mindre plass i samfunnet og i folks liv, kalles **sekularisering**. Ordet sier ikke om det er bra eller dårlig. Det er en beskrivelse, ikke en dom.`,
    { regel: "**Spør to ganger:** Hva gjorde samfunnet med religionen? Hva gjorde religionen med samfunnet? **Se etter flere årsaker:** krise, makt, teknologi, flytting, ny tolkning. **Sjekk rekkefølgen:** En årsak må komme *før* det den forklarer.", navn: "Redskap 4: Å forklare en endring" }
  ], oppg: [
    { grad: 1, sp: "Hva skjedde med kristendommen i Romerriket i 313 og i 380?", svar: "I 313 ble den lovlig. I 380 ble den statens religion." },
    { grad: 3, sp: "Noen mener at strømming av gudstjenester er det samme som å gå i kirken. Andre er uenige. Bruk minst tre av de sju dimensjonene til å vise hva som er likt, og hva som mangler.", svar: "Læren og fortellingene er like. Ritualet er delvis likt: Man kan be med, men ikke få nattverd eller stå i samme røykelse. Fellesskapet er svakere, for ingen ser om du er der. For den som er syk, kan strømmingen likevel være det som gjør fellesskapet mulig." },
    { grad: 4, sp: "«Uten trykkpressen, ingen reformasjon.» Skriv ett argument for og ett mot påstanden, og si hva du selv mener.", svar: "For: Tankene kunne spre seg raskt og til mange, og folk kunne lese Bibelen selv. Mot: Andre hadde kritisert kirken før, og mange var misfornøyde. Fyrster ville dessuten ha makt og penger fra kirken. Et rimelig svar er at pressen gjorde reformasjonen mye større, men ikke var den eneste årsaken." }
  ] },

  { navn: "Norge: fra tvang til frihet", km: "KM14623 KM14612", inn: [
    `Du kan sitte i Rom 114 og tro hva du vil. Hadde du sittet på samme sted i 1750, kunne du blitt straffet for å lese høyt fra Bibelen for naboene uten at presten visste om det.

    Kristendommen ble innført i Norge rundt år 1000, delvis med overbevisning og delvis med sverd. I **1537** innførte den danske kongen reformasjonen. Nordmenn gikk til sengs som katolikker og våknet som lutheranere, i hvert fall på papiret. Kongen bestemte over kirken, og alle måtte være med.

    Fra 1736 måtte alle konfirmeres, og for å bli konfirmert måtte man kunne kristendom. Da måtte man også kunne lese. I 1739 kom loven om skole for alle barn på landet. Skoleveien din begynte altså med en religiøs regel.

    ### Hauge
    I 1741 kom **konventikkelplakaten**, en lov som forbød religiøse møter uten at presten hadde godkjent dem. Bondesønnen *Hans Nielsen Hauge* holdt møter likevel. Han gikk til fots gjennom store deler av landet, strikket mens han gikk, og snakket med folk om tro og om å starte bedrifter. Han ble arrestert flere ganger. I 1804 ble han fengslet for alvor, og det skulle gå ti år før han fikk den endelige dommen. Loven ble opphevet i 1842. Bevegelsen hans lærte vanlige folk å lese, skrive, organisere seg og ta ordet, og det fikk betydning langt utenfor kirkene.`,
    { f: lov(), t: "Hvem fikk lov til å utøve troen sin i Norge? Grått: forbudt. Blågrønt: lov. For jøder gjaldt forbudet å være i landet. Den nederste raden viser når Grunnloven fikk en setning om fri religionsutøvelse for alle." },
    `Legg merke til hvor lang tid det tok. Friheten kom ikke med ett stort vedtak, men gruppe for gruppe, etter at noen hadde bedt om den mange ganger. I **1964**, da Grunnloven fylte 150 år, kom det inn at alle innbyggere har fri religionsutøvelse. Først i **2012** ble det slutt på at staten hadde en offisiell religion. Siden 2017 er Den norske kirke en egen organisasjon og ikke en del av staten.

    I dag kan den som er fylt 15 år, melde seg inn i og ut av trossamfunn på egen hånd. Det står i trossamfunnsloven fra 2020. Også før det har barn rett til å bli hørt.

    ### Kirken endrer seg innenfra
    Den første kvinnelige presten i Den norske kirke var *Ingrid Bjerkås* i 1961. Mange protesterte, også biskoper. I dag er det helt vanlig. Siden 2017 kan par av samme kjønn vie seg i kirken, og presten kan si nei til å gjøre det. Den 16. oktober 2025 ba lederen for biskopene, *Olav Fykse Tveit*, skeive om unnskyldning for det kirken hadde påført dem. Han gjorde det på London Pub, utestedet som ble angrepet i 2022. Noen mente at det var på høy tid. Noen mente at det ikke var nok. Andre kristne mente at det var feil.

    ### Tallene`,
    { f: linje(), t: "Medlemmer i Den norske kirke, i prosent av befolkningen. Kilde: SSB. Fra 2021 er bare medlemmer talt med, ikke barn som står oppført uten å være døpt." },
    `Samtidig har medlemstallet i trossamfunn *utenfor* Den norske kirke vokst til over 800 000 ved starten av 2026. Norge er altså på vei i to retninger samtidig: mindre religiøst og med flere religioner.`,
    { eks: "I 2016 meldte 41 000 mennesker seg ut av Den norske kirke. Året før var det 15 500, og året etter 15 400. Hvorfor?", navn: "Redskap 4 i bruk", los: ["**Første gjetning:** Folk sluttet å tro i 2016. Men tro slutter sjelden i ett bestemt år, for så å ta seg opp igjen.", "**Hva kom rett før?** I august 2016 åpnet kirken en nettside der man kunne sjekke medlemskapet sitt og melde seg ut med noen få klikk. Tidligere måtte man sende det inn skriftlig.", "**Var det noe mer?** Samme år diskuterte kirken vigsel av par av samme kjønn, og avisene skrev mye om utmeldinger.", "**Forklaringen:** Mange hadde nok vært på vei ut lenge. Nettsiden gjorde det lett, og oppmerksomheten minnet dem på det. Det er flere årsaker, og bare én av dem handler om tro."] },
    { visste: "Julaften går fortsatt over 450 000 til gudstjeneste i Den norske kirke (2025). I 2020 var tallet 118 000. Nordmenn hadde ikke mistet troen det året. De hadde fått avstandsregler." }
  ], oppg: [
    { grad: 1, sp: "Hva skjedde i Norge? a) 1537 b) 1845 c) 1851 d) 1964 e) 2012", svar: "a) Reformasjonen ble innført. b) Andre kristne trossamfunn ble lovlige (dissenterloven). c) Jøder fikk adgang til landet. d) Religionsfrihet kom inn i Grunnloven. e) Slutt på statsreligionen." },
    { grad: 2, sp: "Bruk diagrammet over medlemmer. a) Omtrent hvor mange prosentpoeng sank andelen fra 2005 til 2025? b) Hvor mange av ti var medlem i 2025?", svar: "a) Omtrent 24 prosentpoeng (fra 85 til 61). b) Omtrent seks av ti." },
    { grad: 3, sp: "Forklar hvordan konfirmasjonen førte til at nordmenn lærte å lese. Hvilken vei går påvirkningen her?", svar: "Alle måtte konfirmeres, og da måtte de kunne kristendom og lese katekismen. Derfor trengtes det skoler. Påvirkningen går fra religion til samfunn. Senere gikk den andre veien: Folk som kunne lese, begynte å tolke selv og å starte egne grupper." },
    { grad: 4, sp: "En kommentar på nett: «Diagrammet viser at 39 prosent av nordmenn er ateister i 2025.» Hva er galt? Bruk det du kan om medlemskap, tro og tilhørighet.", svar: "Diagrammet viser medlemskap i *én* kirke. De 39 prosentene omfatter muslimer, katolikker, humanister, buddhister, folk uten medlemskap som tror, og folk som ikke tror. Noen medlemmer er også ateister. Medlemskap måler ikke tro." },
    { grad: 5, sp: "Bør et land ha en kirke eller religion som staten støtter spesielt? Skriv to sterke argumenter for hver side, og velg ett du synes er vanskelig å svare på.", svar: "For: Kirken har en lang historie, tar vare på bygninger og ritualer mange bruker, og støtte gir staten innsyn. Mot: Staten skal behandle alle likt, tro er en privat sak, og penger kan gi makt over kirken. Et godt svar gjengir begge sider slik at tilhengerne ville kjenne seg igjen." }
  ] },

  { navn: "Test deg selv", inn: [
    `Bergljot fant svaret i vaktmesterboka. Teodor har ført inn det som står om 2008, i den rekkefølgen det skjedde.`,
    { les: "Vedlegg 8: fra vaktmesterboka og gjesteboka, 2008", av: "Oppdiktet kilde. Satt sammen av Teodor Lie", tekst: `**3. mars.** Dørpumpe 114 koblet fra igjen. Ikke av meg. Koblet til.

    **9. april** (gjesteboka). «Lyser. Kl. 21.40.»

    **2. juni.** Ny strøm i nordfløya ferdig.

    **28. august** (gjesteboka). «Slukna 14.05. Det gikk bra!!!»

    **15.–22. september.** Flytting. Operasjon, oppvåkning og skiftestue til ny fløy. Rom i gammel gang blir kontorer.

    **14. oktober** (gjesteboka). «Det er ikke noe lys her lenger.»

    **1. november.** Skilt byttet på 114. Kors, alterduk og salmebøker til lager B. Pianoet til skolen.` },
    { f: etasje(), t: "Vedlegg 9: etasjeplanen fra 1974. Den lå i samme mappe som tegningen av kapellet." },
    `«Der har vi det», sa Vetle og la fingeren på to av datoene. «Den siste linja kom *før* skiltet. Atten dager før. En årsak kan ikke komme etter det den forklarer.»

    Elias så lenge på papiret. Så sa han at da var det i hvert fall ikke korset som tok med seg lyset, og at det egentlig var en lettelse.

    Det Vetle gjorde, er enkelt og kraftig. Når to ting skjer omtrent samtidig, frister det å si at den ene førte til den andre. Forskere kaller det å blande sammen *samtidighet* og *årsak*. Rekkefølgen avgjør ikke hva som *er* årsaken, men den kan avgjøre hva som *ikke* er det. Skiltet er ute av saken.

    Det gjør ikke skiltet uviktig. Navnet på døra bestemte hvem som følte seg velkommen. Etter 2008 turte kanskje Hanna å gå inn, mens den pårørende i vedlegg 3 ikke lenger visste om hun fikk be høyt. Et skilt er en liten religiøs endring i seg selv: Noen bestemte at rommet skulle være for alle, og noen opplevde at det ble et rom for ingen. Bak vedtaket lå både en ny tid, nye pasienter og en leder som ville gjøre det riktige.

    Se også på det som *ikke* endret seg. Folk satt i det samme hjørnet på samme måte i over tretti år, med korset på veggen og salmebøkene i hylla, enten de brukte dem eller ikke. Presten, arkitekten og direktøren skiftet. Stolene ble båret bort til døra likevel, igjen og igjen. Når noe holder seg så stabilt mens alt rundt endrer seg, er det grunn til å tro at det dekker et behov ingen har skrevet ned.

    ### Fire redskaper
    Nå har du fire redskaper i kassa. Du kan se etter de *sju sidene* ved en religion. Du kan spørre hva et *tall* egentlig måler. Du kan stille fem spørsmål til en *kilde*. Og du kan forklare en *endring* uten å gripe den første og beste årsaken. Prøv dem på noe utenfor boka. «Ungdom i dag er mer religiøse enn før» er en overskrift du kan komme til å møte. Hvem er spurt? Hva er de spurt om: tro, medlemskap eller konfirmasjon? Mer enn *når*? Og hvis det stemmer, hva kom først?

    Overskriften kan være sann. Den kan også handle om tolv personer i en podkast. Du vet det ikke før du har spurt, og det er en helt grei ting å si høyt.

    Før neste møte ba Teodor alle om å lese vedlegg 8 og 9 én gang til, sakte. Det rådet gir vi videre.`
  ], oppg: [
    { grad: 1, sp: "Når ble skiltet på rom 114 byttet, og når ble den siste linja om lys skrevet?", svar: "Skiltet ble byttet 1. november 2008. Linja ble skrevet 14. oktober 2008." },
    { grad: 2, sp: "Hvorfor kan ikke det nye skiltet være grunnen til at linjene om lys tok slutt?", svar: "Fordi linja om at det ikke var noe lys lenger, ble skrevet 18 dager *før* skiltet ble byttet. En årsak må komme før det den forklarer." },
    { grad: 3, sp: "Finn tre endringer på sykehuset i 2008, og skriv én mulig følge av hver.", svar: "For eksempel: Ny strøm i nordfløya: Lamper og ledninger kan være byttet. Operasjonsavdelingen flyttet: Andre folk gikk i gangen, og det ble stillere der. Nytt skilt: Andre følte seg velkomne eller ikke velkomne." },
    { grad: 3, sp: "Finn feilen i hver slutning: a) «I 1998 fikk jeg mobil, og siden har færre gått i kirken. Mobilen ødela kirken.» b) «Sekularisering betyr at religion er blitt forbudt.» c) «Hauge var kristen, så da var det ikke noe problem for myndighetene.»", svar: "a) Samtidighet er ikke årsak, og nedgangen begynte tidligere. b) Sekularisering betyr at religion får mindre plass. Den er ikke forbudt. c) Problemet var ikke at han var kristen, men at han holdt møter uten at presten godkjente det, og utfordret makten." },
    { grad: 4, sp: "Fortell historien om rom 114 i 2008 to ganger, med fem setninger hver gang: som et *tap* og som en *forbedring*. Bruk bare opplysninger fra boka. Hva måtte du utelate hver gang?", svar: "Tap: Korset ble båret bort, folk visste ikke om de kunne be, linjene tok slutt. Forbedring: Rommet ble åpnet for alle uansett tro, slik mange mente at tida krevde. I begge fortellingene må du utelate det som passer dårlig. Det er slik de fleste fortellinger om religion og endring blir laget." },
    { grad: 5, sp: "Hvor mye av en religion kan endres før den er en annen religion? Drøft med ett eksempel fra jødedommen (år 70), ett fra kristendommen (reformasjonen eller 380) og ett fra islam. Hvem mener du har rett til å avgjøre det?", svar: "For eksempel: Jødedommen mistet tempelet og offeret og ble likevel den samme for dem som levde med den. Protestanter og katolikker kjenner igjen hverandre som kristne, men var lenge uenige om det. Mange vil si at de som er med, må avgjøre det, men de er sjelden enige. En forsker kan beskrive uenigheten uten å velge side." }
  ] }
  ],
  sam: ["Religion og samfunn påvirker hverandre. Det kalles **gjensidig påvirkning**.", "Kriser, makt, teknologi, flytting og nye tolkninger kan få en religion til å endre seg. Ofte er det flere årsaker på én gang.", "Kristendommen ble lovlig i Romerriket i 313 og statens religion i 380. Trykkpressen gjorde reformasjonen større. **Det andre vatikankonsil** (1962–1965) endret Den katolske kirke.", "Religioner var med på å lage de første sykehusene. Medisinen har siden gitt religionene nye spørsmål.", "I Norge kom religionsfriheten trinn for trinn: 1842 (Hauges venner), 1845 (andre kristne), 1851 (jøder), 1964 (Grunnloven). Statsreligionen ble avviklet i 2012.", "**Sekularisering** betyr at religion får mindre plass i samfunnet. Andelen medlemmer i Den norske kirke sank fra 85 prosent i 2005 til 61 prosent i 2025.", "At to ting skjer samtidig, er ikke nok til å si at den ene er årsaken. En årsak må komme *før* det den forklarer."] }
]; }];
