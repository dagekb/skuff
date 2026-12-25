/* Religion og etikk VG3, kapittel 6: Politikk og trosfrihet. Hode og tegnehjelpere står i religion.js.
   Lovene er sitert slik de var i desember 2026. Høyesterett om Jehovas vitner: HR-2026-1009-A, 29. april 2026. */
{
const K = BOKER["religion"].K, { I, LYS, FA, st, re, ci, te, tl, pil } = K;
// Fire måter å ordne stat og religion på, som to sirkler med ulik avstand
const sirkler = () => { const par = (x, d, navn, land) => ci(x - d, 76, 36, LYS.bla, 2.5) + `<circle cx="${x + d}" cy="76" r="36" fill="${LYS.gul}" fill-opacity=".72" stroke="${I}" stroke-width="2.5"/>` + te(x, 146, navn, { s: 19, v: 800 }) + land.map((l, i) => te(x, 171 + i * 23, l, { s: 17, v: 500 })).join("");
  return F.svg(640, 206, par(76, 8, "Teokrati", ["Vatikanstaten,", "delvis Iran"]) + par(232, 21, "Statsreligion", ["Danmark,", "England"]) + par(392, 33, "Samarbeid", ["Norge,", "Tyskland"]) + par(558, 41, "Strengt skille", ["Frankrike"]) + te(20, 22, "Blå: staten", { s: 17.5, a: "start" }) + te(620, 22, "Gul: religionen", { s: 17.5, a: "end" }),
    { alt: "Fire par av sirkler. Blå er staten, gul er religionen. Teokrati: nesten full overlapping. Statsreligion: delvis overlapping. Samarbeid: de overlapper så vidt. Strengt skille: de er skilt fra hverandre.", maks: 640 }); };
// Domstolens fire spørsmål som porter på rad
const porter = () => { const p = [["1", "Er religions-", "friheten berørt?"], ["2", "Har inngrepet", "grunnlag i lov?"], ["3", "Verner det noe", "viktig?"], ["4", "Er det", "nødvendig?"]], f = [LYS.bla, LYS.lilla, LYS.oransje, LYS.gronn], ned = [["Da er det ikke", "en sak om dette"], ["Da er det", "et brudd"], ["Da er det", "et brudd"], ["Da er det", "et brudd"]];
  return F.svg(640, 262, p.map((o, i) => { const x = 10 + i * 158; return re(x, 34, 142, 92, f[i], 8, 2) + ci(x + 71, 30, 17, PAPIR, 2) + te(x + 71, 36, o[0], { s: 18, v: 800 }) + te(x + 71, 78, o[1], { s: 17.5, v: 600 }) + te(x + 71, 102, o[2], { s: 17.5, v: 600 }) + (i < 3 ? st(`M${x + 143} 80h11`, "none", 3) + st(`M${x + 149} 74l6 6l-6 6`, "none", 2.5) : "") + st(`M${x + 71} 128v44`, "none", 2.5, FA.rod) + st(`M${x + 65} 165l6 8l6 -8`, "none", 2.5, FA.rod) + te(x + 81, 155, "nei", { s: 17, a: "start", f: FA.rod }) + te(x + 71, 198, ned[i][0], { s: 17, v: 500 }) + te(x + 71, 220, ned[i][1], { s: 17, v: 500 }); }).join("") + te(630, 252, "Fire ja: Inngrepet er lovlig.", { s: 17.5, a: "end", v: 700 }),
    { alt: "Fire ruter på rad med pil fra den ene til den neste. 1: Er religionsfriheten berørt? 2: Har inngrepet grunnlag i lov? 3: Verner det noe viktig? 4: Er det nødvendig? Nei på den første betyr at det ikke er en sak om religionsfrihet. Nei på en av de andre betyr at det er et brudd. Fire ja betyr at inngrepet er lovlig.", maks: 640 }); };
const PAPIR = K.PAP || "#fdfaf2";

BOKER["religion"].mer = [...(BOKER["religion"].mer || []), () => [
/* ==================== 6 POLITIKK OG TROSFRIHET ==================== */
{
  navn: "Politikk og trosfrihet",
  f: K.blad(6, "6. oktober", 5, 17, ["Grunnlovsdagen"], K.bilder.syttendemai(), "Et barnetog med flagg går langs kaia i Holmvær på 17. mai."),
  laer: ["Vise med eksempler hvordan religion både kan støtte og utfordre makt", "Gjøre rede for ulike måter å ordne forholdet mellom stat og religion på", "Forklare hva trosfrihet omfatter, og når staten kan gripe inn", "Vurdere en konflikt der to rettigheter står mot hverandre"],
  inn: [
    `Den niende linja burde vært lett. Alle er enige om 17. mai. Så lenge ingen sier hva dagen handler om.

    Det ligger to e-poster på bordet. Ida har skrevet dem ut.`,
    K.replikker([["Ordføreren", "Forslag til linja: «Vi feirer at Norge er et fritt land, bygd på kristne verdier.» Se Grunnloven § 2."], ["En innbygger", "Skriv heller: «Vi feirer at Norge er et fritt land der religion er en privatsak.» Se Grunnloven § 16."]]),
    `«Den ene vil ha Gud inn, og den andre vil ha ham ut,» sier Lisa.

    «Begge vil at vi skal ta stilling for dem på vegne av 1400 kopier,» sier Geir.

    Ida slår opp i Grunnloven og leser høyt. § 2: *Verdigrunnlaget forblir vår kristne og humanistiske arv.* § 16: *Alle innbyggere i riket har fri religionsutøvelse.* Hun blar et hakk tilbake, til § 4: *Kongen skal alltid bekjenne seg til den evangelisk-lutherske religion.*

    Yusuf løfter blikket. «Så det finnes én mann i Norge uten religionsfrihet?»

    «Ja,» sier Ragnhild. «Og han bor på Slottet.»

    Grunnloven er skrevet av mennesker som var uenige, og det kan man se. Dette kapitlet handler om hva religion gjør med makt, hva makt gjør med religion, og hvor grensene går for den friheten alle på møtet mener at de er for.`
  ],
  del: [
  /* ---------- 6A ---------- */
  { navn: "Gud og makta", ferd: ["re-politikk"], km: "KM1907", antall: [1, 1, 1, 1, 0], inn: [
    `Det nye testamentet har to setninger om øvrigheten som ikke bor godt sammen.`,
    { les: "To setninger fra den samme boka", tekst: "Enhver skal være lydig mot de myndigheter han har over seg.\n\nMan skal lyde Gud mer enn mennesker.", av: "Paulus i brevet til romerne 13,1 og Peter i Apostlenes gjerninger 5,29. Gjengitt for boka" },
    `Konger har likt den første best. Å **legitimere** er å gi makt rett til å gjelde, og i mange hundre år styrte europeiske konger «av Guds nåde». I Japan ble keiseren regnet som etterkommer av solgudinnen. Den som gjorde opprør mot en slik hersker, gjorde også opprør mot himmelen.

    Den andre setningen er like gammel. Profetene i Det gamle testamentet skjelte ut konger som stjal jord fra fattige. I februar 1942 la de norske biskopene ned embetene sine i protest mot nazistyret, og i påsken gjorde de aller fleste prestene det samme. Da var det Peter som ble sitert.

    Martin Luther King var baptistprest. Hundre år før ham sto andre prester på andre prekestoler i det samme landet og forsvarte slaveriet med den samme boka. Det lønner seg derfor sjelden å spørre om en religion *er* undertrykkende eller frigjørende. Spør heller: Hvem leser, for hvem, og hvem har makt i rommet?

    ### Fire måter å ordne det på`,
    { f: sirkler(), t: "Modellene er grove, og de fleste land er blandinger. Kongen av England er for eksempel også overhode for kirken der." },
    `- I et **teokrati** har religiøse ledere den øverste makten. Iran har valgt president, men en religiøs lærd over ham.
    - Med **statsreligion** har én religion en særstilling.
    - Ved **samarbeid** er stat og trossamfunn atskilt, men staten støtter dem. Norge har gått fra den andre modellen til den tredje. I 2012 ble Grunnloven endret, og fra 2017 var ikke prestene lenger statsansatte. Den norske kirke heter fortsatt «Norges folkekirke» i § 16.
    - Ved **strengt skille** holder staten avstand. Fransk **laïcité** (lov fra 1905) betyr at republikken ikke anerkjenner eller lønner noen religion. Siden 2004 kan elever på offentlige skoler der ikke bære tydelige religiøse symboler.

    Hver modell har sin pris. I Norge kan noen spørre hvorfor skattepengene går til samfunn de er dypt uenige med. I Frankrike kan en jente med hijab spørre hva slags nøytralitet det er som begynner med å be henne ta av seg klær.`,
    { feil: "Mange tror at statsreligion betyr ufrihet, og at en stat uten religion er en fri stat.", rett: "Danmark har statskirke og er blant de frieste landene i verden. Albania forbød all religion i 1967 og stengte hver kirke og moské i landet. Det avgjørende er hva mindretallet har lov til, og om noen kan si imot." },
    `### Når nasjonen får en tro
    **Religiøs nasjonalisme** knytter nasjonen til én religion. Det begynner gjerne med noe uskyldig og sant.`,
    { f: F.flyt(["«Landet vårt er formet av vår tro.»", "«Ekte borgere deler den.»", "«De andre er gjester.»", "«Gjester kan bes om å gå.»"], { farger: ["gronn", "gul", "oransje", "rod"] }), t: "Det første leddet er historie og kan sjekkes. Hvert ledd etter det er et politisk valg som blir kledd ut som en følge." },
    `I den indiske byen Ayodhya rev tusenvis av hindunasjonalister en moské fra 1500-tallet i desember 1992. De mente at guden Rama var født på stedet. Et par tusen mennesker ble drept i urolighetene etterpå, de fleste muslimer. Etter en lang rettssak ble det bygd et tempel der, og i januar 2024 innviet statsminister Narendra Modi det foran kameraene. For mange hinduer var det en stor og lykkelig dag. For mange muslimer var det beskjeden om hvem landet tilhører. Begge deler hører med når du skal gjøre rede for saken.

    I Istanbul ble Hagia Sofia moské igjen i 2020 etter å ha vært museum siden 1934. I Myanmar har buddhistiske munker hisset til hat mot rohingyaer. I Russland har kirkens overhode velsignet krigen mot Ukraina. I USA og flere europeiske land bruker politikere kristendommen for å skille mellom «oss» og «dem». Ingen religion er vaksinert. I alle disse landene finnes det også troende som protesterer, ofte med større risiko enn vi har.

    ### Er religion årsak til krig?
    Den kan være tre ting. Som **årsak** er religionen det partene faktisk strides om. Som **merkelapp** viser den hvem som hører til hvilken side, uten å være det striden gjelder. Som **redskap** blir den brukt av ledere for å samle folk.

    I Nord-Irland ble mer enn 3500 mennesker drept i årene fra 1968. Partene ble kalt katolikker og protestanter. Men ingen skjøt på grunn av synet på nattverden. Striden sto om hvilken stat området skulle høre til, og om stemmerett, jobber og boliger. Prøven er å spørre: Hva ville vært igjen av konflikten om alle ble medlem av samme kirke i morgen?

    ### Troen som sier fra
    *Frigjøringsteologien* vokste fram i Latin-Amerika på 1960- og 70-tallet. Gustavo Gutiérrez og andre leste Bibelen fra de fattiges plass ved bordet og snakket om **strukturell synd**: Urett kan ligge i ordninger, og ikke bare i enkeltmennesker. Du husker strukturell diskriminering fra kapittel 4. Tanken er beslektet.

    I Liberia gikk Leymah Gbowee i 2002 og 2003 sammen med tusenvis av kristne og muslimske kvinner. De var kledd i hvitt og satte seg ned til presidenten gikk med på å forhandle. Gbowee fikk Nobels fredspris i 2011. I Sør-Afrika ledet erkebiskop Desmond Tutu sannhets- og forsoningskommisjonen fra 1995. Den som fortalte hele sannheten om det han hadde gjort, kunne få amnesti. Noen ofre fikk endelig vite hva som hadde skjedd. Andre sa at de hadde fått sannhet og blitt snytt for rettferdighet.

    Og i Iran gikk folk ut i gatene i september 2022 etter at Mahsa Jina Amini døde i moralpolitiets varetekt. «Kvinne, liv, frihet» ble ropt av folk uten tro og av troende som mente at staten hadde stjålet religionen deres.`,
    { eks: "Et stortingsmedlem sier: «Jeg stemte mot loven om selvbestemt abort til uke 18, for livet er hellig.» Bør en politiker begrunne en lov med tro?", los: ["*Nei:* Loven gjelder alle. Den som ikke deler troen, kan ikke vurdere et argument som hviler på den. En begrunnelse må være offentlig, altså mulig å prøve for alle.", "*Ja:* Alle politikere har verdier de ikke kan bevise. Det er urimelig at bare de troende skal skjule sine. Åpenhet er dessuten bedre enn påskudd.", "*Habermas prøver å bygge en bro:* I den åpne debatten kan enhver snakke sitt eget språk. Men når det skal bli lov, må argumentet *oversettes* til et språk alle kan prøve. «Livet er hellig» kan for eksempel oversettes til «et menneske har verdi før det kan forsvare seg selv».", "*Innvending mot broen:* Noe går tapt i oversettelsen, sier mange troende. Og arbeidet blir ulikt fordelt: Bare den ene parten må lære to språk.", "*Habermas svarer* at også de sekulære har en plikt. De må lytte etter om det er noe å lære. Du trenger ikke å bli enig med ham, men du bør kjenne tanken til eksamen."] },
    { tenk: "Er 17. mai et religiøst ritual?", svar: "Bruk de sju dimensjonene fra kapittel 1. Faner, kranser på gravene, salme eller nasjonalsang, faste klær, en fortelling om opphavet og en stemning få vil bryte. Forskere snakker om **sivilreligion**: felles ritualer som gir nasjonen noe hellig preg uten at noen gud trenger å være med. Innvendingen er at ordet *religion* da blir så vidt at det mister kraft. Se om du kan finne noe 17. mai har, som en vanlig fest mangler." }
  ], oppg: [
    { grad: 2, sp: "Årsak, merkelapp eller redskap? a) To nabolag er i strid om vannrettigheter og blir kalt opp etter hver sin religion. b) En presidentkandidat som aldri går i kirken, holder opp en bibel på valgmøtet. c) To grupper slåss om retten til å be ved det samme stedet.", svar: "a) Merkelapp. b) Redskap. c) Årsak, i hvert fall delvis. Også her bør man spørre om land og makt ligger under." },
    { grad: 3, sp: "Finn leddet i kjeden om religiøs nasjonalisme der du mener at noe går galt. Skriv en setning som gir det første leddet rett, og som likevel stanser resten.", svar: "For eksempel: «Landet er formet av kristendom, og også av dem som brøt med den, av samer, jøder og sjøfolk, og ingen blir mer eller mindre borger av hvordan fortiden var.» Bruddet kommer mellom første og andre ledd: Fra hvordan noe *ble til*, følger det ikke hvem som *hører til*. Dette ligner den genetiske feilslutningen, der opphavet blir brukt som bevis." },
    { grad: 4, sp: "Høyere legitimitet eller farligere makt? Drøft påstanden: «En leder som svarer for Gud, er tryggere enn en leder som bare svarer for velgerne.»", svar: "For: Den som tror at han skal stå til regnskap for noe høyere enn flertallet, kan våge upopulære og rette valg. Profetene og kirkekampen er eksempler. Mot: Hvem tolker hva Gud vil? Hvis lederen selv gjør det, finnes det ingen klageinstans. Da er ingen makt farligere. Et mulig skille er om lederen bruker troen til å begrense *seg selv* eller andre. Demokratiets svar er at alle ledere, også de fromme, må kunne kastes." },
    { grad: 5, sp: "«Uten religion hadde verden hatt færre kriger.» Gi påstanden den sterkeste formen du kan, og svar på den.", svar: "Sterkeste form: Religion kan gjøre en konflikt absolutt. Jord kan deles, men ikke hellig jord. Den kan love belønning etter døden og gjøre motstanderen til Guds fiende, og den holder grupper adskilt gjennom generasjoner. Svar: 1900-tallets største drap ble utført av regimer med verdslige ideologier. Nasjon, klasse og ressurser gjør samme jobb. Religion har dessuten bidratt til fred (Liberia, Sør-Afrika). Rimelig konklusjon: Religion er sjelden nødvendig for å få krig, men kan gjøre den vanskeligere å avslutte, og noen ganger lettere. Et godt svar innrømmer at vi ikke kan kjøre historien om igjen uten religion for å se." }
  ] },
  /* ---------- 6B ---------- */
  { navn: "Retten til å tro og til å la være", ferd: ["re-trosfrihet"], km: "KM1907 KM1914", antall: [1, 1, 1, 1, 0], inn: [
    `«Den er jo fra 1814, friheten,» sier Lisa. Ida rister på hodet.

    På Eidsvoll hadde de faktisk blitt enige om fri religionsøvelse for alle kristne. Setningen falt ut da teksten ble skrevet ferdig, visstnok ved en feil. Det tok 150 år å få den inn igjen. Forbudet mot jøder falt ikke ut.

    Ida har laget en liste over resten.`,
    { f: K.tidslinje([["1741", ["Forbudt å holde religiøse møter uten at", "presten har godtatt det"], "rod"], ["1814", ["Grunnloven: luthersk statsreligion. Jøder,", "jesuitter og munkeordener stenges ute"], "rod"], ["1842", ["Lekfolk får holde møter"], "gul"], ["1845", ["Dissenterloven: Andre kristne kan danne", "egne menigheter"], "gul"], ["1851", ["Jøder får komme til landet"], "gul"], ["1956", ["Jesuitter også"], "gul"], ["1964", ["Grunnloven: fri religionsøvelse for alle", "innbyggere"], "gronn"], ["2012", ["Staten har ikke lenger en offisiell", "religion"], "gronn"]]), t: "Trosfriheten i Norge kom i porsjoner. Rød: stengt. Gul: åpnet for noen. Grønn: åpnet for alle." },
    `### Fire ord du trenger
    FNs verdenserklæring fra 1948 sier i artikkel 18 at retten til tanke-, samvittighets- og religionsfrihet også omfatter friheten til å *skifte* religion. Uten den siste biten er resten lite verdt.

    - **Positiv religionsfrihet** er retten til å utøve: be, bygge, bære, forkynne.
    - **Negativ religionsfrihet** er retten til å slippe: ikke delta, ikke svare, gå ut.
    - Den **indre** friheten er det du tror og tenker. Den kan ingen stat begrense.
    - Den **ytre** friheten er det du gjør fordi du tror. Den kan begrenses, men det må gode grunner til.

    ### Når kan staten si nei?
    Den europeiske menneskerettskonvensjonen (EMK) gjelder som lov i Norge. Artikkel 9 sier at friheten til å vise sin religion bare kan begrenses når det står i loven og er «nødvendig i et demokratisk samfunn» for å verne ting som sikkerhet, helse og andres rettigheter. Domstolene går gjennom det i en fast rekkefølge.`,
    { f: porter(), t: "Domstolsprøven, forenklet. Et inngrep må gjennom alle portene. «Nødvendig» betyr også at det ikke går lenger enn det må." },
    `Ordet for det siste er **forholdsmessig**. Hvis en mildere løsning virker like godt, er den strenge ulovlig. *Den europeiske menneskerettsdomstolen* (EMD) i Strasbourg har siste ord, men gir statene et visst **skjønnsrom**, fordi landene er ulike. To skolesaker viser det:

    - **Folgerø-saken (2007).** Norske foreldre fra Human-Etisk Forbund klaget over KRL-faget på 1990-tallet. Kristendommen dominerte, og fritaksordningen var tungvint og tvang foreldrene til å røpe livssynet sitt. Norge tapte med ni mot åtte stemmer. KRLE-faget du hadde på ungdomsskolen, er formet av den dommen.
    - **Lautsi-saken (2011).** En mor ville ha krusifiksene ned fra veggene i italienske klasserom. Hun fikk medhold i første omgang og tapte i den siste. Domstolen kalte krusifikset et *passivt* symbol som lå innenfor skjønnsrommet.

    ### Tre mot to
    I januar 2022 nektet staten Jehovas vitner tilskudd. Senere samme år mistet de også registreringen. Grunnen var måten trossamfunnet behandler dem som blir utstøtt eller melder seg ut. Medlemmene slutter å være sammen med dem. Slektninger som ikke bor i samme hus, holder bare kontakt når noe i familien gjør det nødvendig. Kan man da gå fritt ut?

    Staten mente nei, og viste også til døpte barn. Jehovas vitner svarte at hvem et trossamfunn vil omgås, er en del av religionsfriheten, og at staten ikke skal dømme over lære. Tingretten ga staten medhold, lagmannsretten ga trossamfunnet medhold. 29. april 2026 falt dommen i Høyesterett. Alle fem dommerne var enige om at staten ikke hadde bevist at barns rettigheter ble krenket. Om retten til å gå ut var de uenige. Tre mente at loven ikke ga grunnlag for å nekte, og to mente det motsatte. Det ble altså avgjort av én stemme blant landets fremste jurister. Du har lov til å synes at saken er vanskelig.`,
    { eks: "Holmvær havn krever hjelm for alle på kaia. Harjit er nyansatt, sikh og bærer turban. Han får ikke hjelmen over den. Havnesjefen sier: «Regler er regler.» Bruk domstolsprøven.", los: ["*Er religionsfriheten berørt?* Ja. For mange sikher er turbanen en plikt og en del av hvem de er. Den er en ytre handling, så den kan begrenses.", "*Grunnlag i lov?* Ja. Arbeidsgiveren har plikt til å sørge for sikkerheten på jobben.", "*Viktig formål?* Ja. Hjelmen verner liv, også Harjits. Den verner dessuten kolleger som må hjelpe ham.", "*Nødvendig?* Her avgjøres det. Må alle ha hjelm *overalt* på kaia, eller bare under kranen? Finnes det hjelmer som passer over en mindre turban? Kan han bytte oppgave ved lossing? Bare hvis svaret er nei på alt, er et fullt krav forholdsmessig.", "*Løsning:* De deler kaia i soner. Harjit bruker en liten turban og hjelm under kranen, og sin vanlige turban ellers. Han må gi noe, og havna må gi noe. Ragnhild, som var havnesjef i 31 år, kaller det å lese tidevannstabellen i stedet for å krangle med havet."] },
    { regel: "- **Hvem** har hvilken rettighet?\n- **Hva står på spill** for hver av dem, med deres egne ord?\n- **Hva sier loven**, og hva er dens formål?\n- **Hva finnes mellom** ja og nei?", navn: "Når to rettigheter kolliderer" },
    { feil: "Mange tror at religionsfrihet er retten til ikke å få troen sin krenket.", rett: "Menneskerettighetene verner *mennesker* og ikke religioner. Du kan kritisere, le av og forlate en religion. **Blasfemi** (gudsbespottelse) har ikke vært straffbart i Norge siden 2015. Det er forbudt å true og trakassere mennesker og å spre hets mot dem for det de tror." },
    `### Der friheten er liten
    I mange land er **frafall**, altså å forlate en religion, straffbart eller livsfarlig. Blasfemilover rammer ofte minoriteter og folk som har en konflikt med naboen. Kristne, muslimer, jøder, bahá'íer, ahmadiyyaer, hinduer og ateister blir forfulgt, hver av dem et sted. Den samme gruppen kan ha makten i nabolandet. Derfor er trosfrihet et av de få politiske spørsmålene der alle har en egen grunn til å mene det samme.

    I 2007 skrev Islamsk Råd Norge og Mellomkirkelig råd for Den norske kirke under på en felles erklæring om retten til å konvertere. De var uenige om hvilken vei folk burde gå, og enige om at døra måtte være åpen.

    Ingen har rett til å true deg til å bli i en religion eller til å gå ut av den. Det gjelder også i familien. Blir du presset, kan du ringe Alarmtelefonen 116 111 eller spørre på skolen etter en minoritetsrådgiver eller helsesykepleieren.

    ### Den niende linja
    Det er blitt sent. De to e-postene ligger der fortsatt.

    «Vi kan ikke skrive at landet er kristent, for da nikker ikke jeg,» sier Tharsini. «Og vi kan ikke skrive at religion er en privatsak, for da nikker ikke Ragnhild.»

    «Hva gjør folk på 17. mai?» spør Ida. Hun har begynt å spørre om det hver gang.

    «Går i tog,» sier Lisa. «Spiser is til de blir dårlige.»`,
    { f: K.utkast([{ l: "Ordføreren", m: 5, d: 17, navn: "Grunnlovsdagen", t: ["Vi feirer at Norge er et fritt land,", "bygd på kristne verdier."], ut: true }, { l: "En innbygger", m: 5, d: 17, navn: "Grunnlovsdagen", t: ["Vi feirer at Norge er et fritt land der", "religion er en privatsak."], ut: true }, { l: "Vedtatt 6. oktober", m: 5, d: 17, navn: "Grunnlovsdagen", t: ["Barn går i tog for Grunnloven fra 1814.", "Religionsfrihet for alle kom inn i den i 1964."], ok: true }]), t: "Ni av tolv. Den siste setningen er Yusufs. «Det er en god dag med en lang hale,» sier han." },
    `I 2027 er 17. mai også andre pinsedag. Skolene i Holmvær har nettopp oppdaget at de mister en fridag. Det har kommet elleve e-poster om det, og to om religionsfriheten.`,
    { snakk: "Finn en regel på skolen eller i idrettslaget som kunne komme i konflikt med noens tro eller livssyn. Gå gjennom de fire portene. Hvor stopper dere?" }
  ], oppg: [
    { grad: 1, sp: "Hvilken port stopper saken i? a) En kommune forbyr bønnerop, men finner ingen lov som gir dem rett til det. b) En skole vil forby smykker med kors «fordi de er stygge». c) En lufthavn nekter en sikh å ta med kniv om bord.", svar: "a) Port 2, grunnlag i lov. b) Port 3, det verner ikke noe viktig (og trolig port 2). c) Ingen. Forbudet har lovgrunnlag, verner liv og er nødvendig." },
    { grad: 2, sp: "**Test deg selv.** Positiv eller negativ, indre eller ytre? a) Å slippe å svare på om du tror. b) Å bygge et tempel. c) Å tvile på alt sammen.", svar: "a) Negativ. Den verner det indre, fordi ingen skal tvinges til å røpe det. b) Positiv og ytre. c) Indre. Ingen kan forby det. Den kan regnes som både positiv (å ha en overbevisning) og negativ (å slippe en)." },
    { grad: 3, sp: "**Test deg selv.** Forklar forskjellen på Folgerø-saken og Lautsi-saken. Hvorfor tapte Norge da Italia vant?", svar: "I Folgerø gjaldt det *undervisning* som barna måtte delta i, og et fritak som var vanskelig å bruke uten å røpe livssynet. I Lautsi gjaldt det et symbol på veggen som ikke krevde noe av elevene, og som domstolen kalte passivt. Man kan mene at skillet er tynt: Et symbol som alltid henger der, sier også noe om hvem som er hjemme. Begge sakene var omstridt også blant dommerne." },
    { grad: 4, sp: "**Test deg selv.** Skriv ned det beste argumentet for staten og det beste for Jehovas vitner i saken fra 2026. Skriv dem slik at begge parter ville ha sagt: «Ja, det er det vi mener.»", svar: "Staten: Retten til å gå ut må være reell. Hvis prisen er å miste foreldre og venner, er døra bare åpen på papiret, og det er særlig alvorlig for barn og unge. Fellesskapet bør ikke betale for det. Jehovas vitner: Den som døper seg, kjenner reglene. Å velge hvem man omgås ut fra tro, er selve religionsfriheten. En stat som trekker støtten når den misliker læren, er ikke nøytral. Svaret er godt når det ikke er mulig å se hvilken side du selv er på." },
    { grad: 5, sp: "**Test deg selv.** Danmark forbød i desember 2023 å behandle skrifter med stor religiøs betydning på en utilbørlig måte offentlig, for eksempel ved å brenne dem. Drøft loven med begreper fra kapitlet.", svar: "For: Brenning kan være hets mot en gruppe mer enn kritikk av en idé, det kan true sikkerheten, og ytringen kan komme fram på andre måter. Inngrepet er altså lite. Mot: Menneskerettighetene verner mennesker og ikke bøker, forbudet ligner en blasfemilov, og trusler fra andre stater kan føre til at grensen flyttes videre. Den som brenner sin egen hellige bok i protest mot å ha blitt undertrykt av den, rammes også. Bruk portene: Lov finnes. Formålet kan være sikkerhet. Spørsmålet er *nødvendig*. Skill også mellom hva som er lovlig, og hva som er klokt. Man kan forsvare retten til å gjøre noe og samtidig mene at det er galt å gjøre det." }
  ] }
  ],
  sam: ["Religion kan både legitimere makt og utfordre den, ofte med tekster fra samme bok.", "Stat og religion ordnes som teokrati, statsreligion, samarbeid eller strengt skille, og alle løsningene har en pris.", "Religiøs nasjonalisme gjør historie til et krav om hvem som hører til. Den finnes i alle de store religionene.", "I en konflikt kan religion være årsak, merkelapp eller redskap.", "Trosfrihet er retten til å tro, la være og skifte. Den indre friheten kan aldri begrenses.", "Et inngrep i den ytre friheten må ha grunnlag i lov, verne noe viktig og være nødvendig."],
  samf: K.kort([["Religion og makt", ["støtter: «av Guds nåde»", "utfordrer: profeter, King, Tutu"], "gul"], ["Stat og religion", ["teokrati, statsreligion,", "samarbeid, strengt skille"], "bla"], ["I konflikter", ["årsak, merkelapp", "eller redskap"], "rod"], ["Trosfrihet", ["positiv og negativ,", "indre og ytre"], "gronn"], ["Fire porter", ["berørt? lov? viktig?", "nødvendig?"], "lilla"], ["Verner", ["mennesker, og ikke", "ideer eller bøker"], "graa"]], { n: 2 })
}
]];
}
