/* Samfunnsfag 9, kapittel 3: Urett vi må kjenne til. Tråden og reglene for hva som er funnet på, står i toppen av samfunn-9.js.
   Holocaust: ingen oppdiktede skildringer av leirene. Virkelige mennesker: Kathe Lasnik, Ruth Maier, Samuel Steinmann, Nina Hasvold, Nic Waal, Gerda Tanberg, familien Plesansky.
   Kilder: SNL, HL-senteret, SSB (Søbye), «Opptalt og solgt» (Eriksen), NOU 2015:7, Sannhets- og forsoningskommisjonen, virksommeord.no (tale 27.1.2012).
   Datoer: arrestasjon i nord 17.–18.6.1941 · menn og inndragning mandag 26.10.1942 · Donau torsdag 26.11.1942 · Gotenland 25.2.1943 · retur onsdag 30.5.1945. */
{
const H = BOKER["samfunn-9"].h, { LYS, tl, kasse: K, pil: P } = H;
// Fra ord til vold: trinn, med det som kan stanse
const trinn = () => { const L = [["Ord", "Vitser, løgner, øknavn", "Noen sier fra med en gang"], ["Skille", "Merking, lister, egne regler", "Ansatte nekter å føre listene"], ["Utestenging", "Uten jobb, skole og eiendom", "Domstoler, naboer og aviser"], ["Vold", "Angrep uten at noen straffes", "Politi som verner alle"], ["Folkemord", "Drap for å utslette gruppen", "Andre land griper inn"]]; return F.svg(640, 412, F.tx(196, 26, "Dette skjer", { s: 18, v: 800 }) + F.tx(500, 26, "Dette kan stanse det", { s: 18, v: 800 }) + L.map(([a, b, c], i) => `<rect x="8" y="${42 + i * 74}" width="352" height="64" rx="8" fill="${[LYS.gul, LYS.oransje, "#f3c3a4", "#e99f88", "#c9766a"][i]}" stroke="var(--ink)" stroke-width="2.2"/>` + F.tx(22, 68 + i * 74, a, { s: 20, a: "start", v: 800 }) + F.tx(22, 93 + i * 74, b, { s: 17, a: "start", v: 600 }) + F.tx(376, 81 + i * 74, c, { s: 17, a: "start", v: 600 })).join(""), { alt: L.map(x => `${x[0]}: ${x[1]}. Det som kan stanse det: ${x[2]}`).join(". ") + ".", maks: 620 }); };
// Tre generasjoner: språk i en familie
const slekt = () => { const L = [["Johan, født 1869", "kvensk og norsk", LYS.gul, LYS.bla], ["Edvin, født 1902", "forstår kvensk, svarer på norsk", LYS.gul, LYS.bla], ["Barna hans, født på 1930-tallet", "bare norsk", "", LYS.bla], ["Maiken, født 2011", "norsk, og kvensk som skolefag", LYS.gul, LYS.bla]]; return F.svg(640, 316, L.map(([n, s, k, no], i) => K(10, 10 + i * 78, 300, 54, n, { s: 18, f: "var(--kort)" }) + `<rect x="330" y="${10 + i * 78}" width="22" height="54" fill="${k || "none"}" stroke="var(--ink)" stroke-width="2" ${k ? "" : `stroke-dasharray="5 5"`}/><rect x="356" y="${10 + i * 78}" width="22" height="54" fill="${no}" stroke="var(--ink)" stroke-width="2"/>` + F.tx(392, 44 + i * 78, s, { s: 17, a: "start", v: 600 }) + (i < 3 ? P(160, 66 + i * 78, 160, 86 + i * 78, { b: 2.4 }) : "")).join(""), { alt: L.map(x => x[0] + ": " + x[1]).join(". ") + ".", maks: 600 }); };

// Et lite kort med ett ord
const K0 = (t, f) => F.svg(150, 70, K(4, 6, 142, 58, t, { f, s: 24, v: 800 }), { alt: t, maks: 150 });

BOKER["samfunn-9"].mer = [...(BOKER["samfunn-9"].mer || []), () => [
/* ==================== 3 URETT VI MÅ KJENNE TIL ==================== */
{
  navn: "Urett vi må kjenne til",
  f: H.gate(1946),
  laer: ["Gjøre rede for holocaust i Europa og i Norge, og for hvem som handlet", "Forklare hva et folkemord er, og hvordan hat og utestenging kan stanses tidlig", "Beskrive hva fornorskingen gjorde med samer, kvener og skogfinner, både med enkeltmennesker og med samfunnet", "Fortelle om de nasjonale minoritetene og uretten staten har beklaget", "Bruke kilder om vonde hendelser med respekt"],
  inn: [
    `I 1946 henger det klesvask på snor utenfor nummer 9. I det gamle butikklokalet er det satt opp skillevegger av papp, og bak hver av dem bor en familie fra Finnmark. Barna deres går på skole i Ternvik på formiddagen og hjelper til på bryggene etterpå.

    Smeden i nummer 11 reparerer biler nå. Peder Nyborg er los igjen. Arne Lorentzen har malt bakeriet, og lykta henger over døra.`,
    { f: H.adresse("1946", [["1", "Dampskipsekspedisjonen. Telegrafen"], ["3", "Lorentzen, A., bakermester"], ["5", "Nyborg, P., los"], ["7", "Folkets Hus"], ["9", "Evakuerte fra Finnmark. Eier: se boet"], ["11", "Heggelund, E., bilverksted"], ["13", "Moe, B., enke, pensjonat"]]), t: "Fra adresseboka for Ternvik i 1946 (laget for øving). *Bo* betyr her det en person eide." },
    `Dette kapitlet handler om det tyngste i pensum: staten som vender seg mot dem den skulle verne. Noe av det hendte i Tyskland og Polen. Mye av det hendte her, og en del av det tok først slutt da besteforeldrene dine var unge.`,
    { regel: "Noe i dette kapitlet er vondt å lese. Det er meningen at det skal gjøre inntrykk, men du skal ikke sitte alene med det. Ta en pause når du trenger det. Snakk med en lærer, helsesykepleieren eller en voksen hjemme. Du kan også ringe Alarmtelefonen for barn og unge, **116 111**, hele døgnet. Har noen i din egen familie opplevd noe av dette, bestemmer du selv om du vil fortelle det i klassen.", navn: "Før du leser" }
  ],
  del: [
  /* ---------- 3A ---------- */
  { navn: "Alltid vært i Norge", ferd: ["sf9-holocaust"], km: "KM14705", antall: [1, 1, 1, 1, 1], inn: [
    `16. november 1942 fylte Kathe Lasnik ut et skjema. Hun var 15 år og bodde i Oslo. Alle jøder i Norge måtte svare på de samme spørsmålene, og på linjen der det ble spurt når hun kom til landet, skrev hun: «Alltid vært i Norge».

    Ti dager senere ble hun og foreldrene arrestert og ført om bord i skipet «Donau». 1. desember 1942 ble de drept i Auschwitz.

    Skjemaet er en av få ting vi har med hennes håndskrift. Dette delkapitlet handler om hvordan et skjema kan bli farlig.`,
    `### Hva var holocaust?
    **Holocaust** er det nazistiske Tysklands drap på omtrent seks millioner europeiske jøder under andre verdenskrig. Rundt halvannen million av dem var barn. Mange jøder bruker det hebraiske ordet *shoah*, som betyr katastrofe.

    Nazistene drepte også andre grupper de mente ikke hadde rett til å leve: flere hundre tusen rom, mennesker med funksjonsnedsettelser, og millioner av polakker og sovjetiske krigsfanger. Homofile, politiske motstandere og Jehovas vitner ble sendt i leir.

    Det begynte ikke med drap. Det begynte med vitser og plakater, og så lover, lister og skilt. Da krigen kom, ble folk stengt inne i **gettoer** eller skutt der de bodde. Fra slutten av 1941 bygde Tyskland **utryddelsesleirer** i det okkuperte Polen. Den største var Auschwitz-Birkenau. Til det trengte de togførere, ingeniører, sekretærer og regnskapsførere. De fleste av dem drepte aldri noen selv. De gjorde jobben sin.`,
    `### I Norge
    I 1940 bodde det omtrent 2100 jøder i Norge, noen av dem flyktninger fra Tyskland og Østerrike. De var bokhandlere, elever, fiolinister og fotballspillere. Så ble livet deres gjort mindre, ett vedtak om gangen.`,
    { tab: [["Når", "Hva", "Hvem gjorde det?"], ["Mai 1940", "Jøder må levere inn radioen", "Politiet, etter tysk ordre"], ["Jan. 1942", "En rød J i legitimasjonskortet", "Norske politikontorer"], ["Vinteren 1942", "Skjema om familie, jobb og eiendom", "Politi og NS"], ["26. okt. 1942", "Menn over 15 år arresteres. Alt jøder eier, blir tatt", "Norsk politi. Quislings regjering"], ["26. nov. 1942", "Kvinner, barn, syke og gamle hentes", "Norsk politi, Hirden, drosjesjåfører"]], t: "J-stemplene ble bestilt i 700 eksemplarer. De kostet 67 øre stykket. Regningen på 469 kroner finnes fortsatt." },
    `Ettermiddagen 26. november 1942 la «Donau» fra kai i Oslo med 529 mennesker om bord. Togene fra Bergen og Trondheim kom for sent. De som var på dem, ble holdt i fengsel og sendt med «Gotenland» i februar 1943.

    I alt ble 773 jøder deportert fra Norge. 37 overlevde. 230 familier ble helt borte.`,
    { f: F.kart("europa", { farg: { NO: "gronn" }, punkt: [STED("Oslo", "rod", "v"), STED("Auschwitz", "rod", "h")], linje: [{ p: [[59.9, 10.7], [57.5, 11.2], [54.6, 13.2], [53.4, 14.6], [50.03, 19.2]], farge: "rod", pil: true }], utsnitt: [47, 0, 64, 30], maks: 420, alt: "Kart med en linje fra Oslo med skip over Østersjøen til byen Stettin og videre til Auschwitz i Polen." }), t: "Veien fra Oslo, med skip til Stettin (nå Szczecin i Polen) og videre med tog.", side: true },
    `### Nummer 9
    Natt til 18. juni 1941, halvannet år tidligere, banket politiet på hos Lubin i Strandgata. I Tromsø og Narvik ble jødiske menn arrestert den samme natten. Herman Lubin var 54 år, sønnen David 18. Lensmannen, som handlet dressene sine i butikken, sto i gangen med lua i hånden. De fikk ti minutter.

    Rosa drev forretningen videre alene med Ester på 12. Herman og David satt i fangeleirer i Norge i sytten måneder. De ble sendt med «Donau» og kom ikke tilbake.

    Onsdag 25. november 1942 fikk Rosa et varsel. Hvem det kom fra, vet vi ikke. Tre dager senere gikk hun og Ester på ski over fjellet til Sverige med en mann de aldri fikk navnet på.`,
    `### De som hjalp, og de som ikke gjorde det
    Omtrent 1200 jøder kom seg til Sverige. Ingen av dem klarte det helt alene. På det jødiske barnehjemmet i Oslo bodde det 14 barn, flyktninger fra Wien og Praha. Bestyreren, Nina Hasvold, var selv jøde. Tidlig om morgenen 26. november hentet barnepsykiateren Nic Waal barna og bestyreren i bilen sin. Hun måtte kjøre flere ganger. De ble gjemt hos Gerda Tanberg, og alle 14 kom over grensen.

    De samme timene satt over 300 norske politifolk og andre i hundre drosjer med navnelister. Noen få varslet dem de skulle hente. De fleste gjorde det ikke. Nesten alle sa etterpå at de ikke visste hva som ventet i den andre enden.`,
    { tenk: "En politimann følger ordre, men ringer først til familien og sier at han kommer om to timer. En annen følger bare ordren. En tredje melder seg syk den dagen. Hva er forskjellen på de tre, for dem selv og for familien?", svar: "For familien kan de to timene være forskjellen på liv og død. Den som ringer, tar en stor risiko og hjelper. Den som melder seg syk, slipper å gjøre det selv, men noen andre henter familien. Han har rene hender, men har ikke hjulpet noen. Den som bare følger ordren, gjør uretten mulig. Alle tre kunne ha sagt at de «bare var en liten del», og det var sant. Det var slik det virket." },
    `### Etterpå
    30. mai 1945 kom fem jødiske overlevende til Oslo med danskebåten. En av dem var Samuel Steinmann, som var 21 år. Musikkorps og taler var det mye av den måneden. Ingen møtte dem på kaia. Når Steinmann fortalte hva han hadde vært med på, merket han at folk ikke helt trodde ham. Etter en stund sluttet han å fortelle. Først femti år senere begynte han igjen, og da reiste han rundt på skoler.

    I januar 2012 sto statsministeren på kaia der «Donau» hadde ligget. Han sa: «Men det var nordmenn som arresterte. Det var nordmenn som kjørte bilene. Og det skjedde i Norge.» Så beklaget han på vegne av landet. Det hadde gått 69 år.`,
    { eks: "Noen bøker skriver at 34 deporterte jøder overlevde, andre 35 eller 37. Betyr det at vi ikke kan stole på historikerne?", los: ["*Hvorfor spriker tallene?* Listene fra 1942 hadde feil. Navn ble stavet på flere måter. Noen ble sendt fra andre land, og noen overlevende flyttet uten at noen skrev det ned.", "*Hva har skjedd?* Forskere har gått gjennom navn for navn og funnet flere. Tallet er endret fordi noen har lett bedre.", "*Hva er likt i alle versjonene?* At over 730 av omtrent 770 ble drept. Uenigheten gjelder tre personer.", "*Konklusjon:* At tall blir rettet, er et tegn på at metoden virker. Den som bruker små avvik til å så tvil om alt sammen, driver ikke forskning. Å benekte holocaust strider mot enorme mengder bevis: dokumenter, bilder, bygninger og vitner."] }
  ], oppg: [
    { grad: 1, sp: "Forklar ordene: a) holocaust b) getto c) deportasjon", svar: "a) Nazistenes drap på omtrent seks millioner jøder. b) Et avstengt område i en by der jøder ble tvunget til å bo. c) At myndighetene sender mennesker ut av landet med tvang." },
    { grad: 2, sp: "Hva var jobben til hver av disse, og hvordan bidro de? a) den som trykte skjemaet b) drosjesjåføren c) den som førte liste over eiendeler", svar: "a) Lagde papir som gjorde det mulig å finne alle. b) Kjørte folk til skipet mot betaling. c) Gjorde det mulig å ta alt de eide, og få det til å se ryddig ut. Hver oppgave var liten, men sammen gjorde de deportasjonen mulig." },
    { grad: 3, sp: "Les de tre setningene fra talen i 2012. Hvorfor gjentar statsministeren «det var nordmenn»? Hvilken fortelling om krigen svarer han på?", svar: "Han svarer på fortellingen om at det var tyskerne som gjorde alt, og at nordmenn sto samlet imot. Gjentakelsen gjør det umulig å høre bare halve setningen. Han plasserer handlingene hos noen og på et sted: nordmenn, i Norge." },
    { grad: 4, sp: "J-stempelet ble bestilt som andre kontorvarer, med stykkpris og regning. Hva forteller regningen, brukt som levning, som en tale av en naziminister ikke gjør?", svar: "Regningen er ikke laget for å overbevise noen. Den viser at forfølgelsen var organisert som vanlig kontorarbeid, at norske kontorer deltok, og at noen telte, bestilte og betalte. En tale viser hva lederne *ville*. Regningen viser at noen *gjorde* det." },
    { grad: 5, sp: "Myndigheter trenger registre for å gi folk skole, trygd og helsehjelp. Skriv tre regler for hva en stat bør få lov til å registrere om innbyggerne. Begrunn dem med det du har lest, og nevn en ulempe ved reglene dine.", svar: "Et godt svar har klare regler med begrunnelse. For eksempel: 1. Tro og etnisk tilhørighet skal ikke stå i offentlige registre uten at personen selv vil. 2. Opplysninger skal bare brukes til det de ble samlet inn for. 3. Alle skal kunne se hva som står om dem, og en uavhengig instans skal kontrollere. En ulempe kan være at det blir vanskeligere å vite om en gruppe blir diskriminert, for eksempel på arbeidsmarkedet." }
  ] },
  /* ---------- 3B ---------- */
  { navn: "Et ord for det ufattelige", km: "KM14705", inn: [
    `I 1944 ga juristen Raphael Lemkin ut en bok med et ord ingen hadde sett før. Han var polsk jøde og hadde flyktet til USA. Nesten hele familien hans ble drept. Som student hadde han lurt på noe som bare ble verre: Hvis en mann dreper sin nabo, blir han straffet. Hvorfor blir ingen straffet når en stat dreper et helt folk?

    Han tenkte blant annet på armenerne i Det osmanske riket, der trolig omkring én million mennesker ble drept fra 1915. Han satte sammen det greske *genos*, folk, og det latinske *-cide*, drap: *genocide*. På norsk sier vi **folkemord**.`,
    `### Hva ordet betyr
    Fire år senere vedtok FN **folkemordkonvensjonen**. En konvensjon er en avtale stater forplikter seg til å følge. Norge sluttet seg til i 1949, og nå har over 150 land gjort det. Der står det at folkemord er handlinger som blir gjort «i den hensikt å ødelegge, helt eller delvis, en nasjonal, etnisk, rasemessig eller religiøs gruppe som sådan».

    Hvert ledd teller. *Hensikt* betyr at det må være planen, ikke bare følgen. *Som sådan* betyr at menneskene blir angrepet fordi de tilhører gruppen, ikke for noe de har gjort. Drap er den mest kjente handlingen, men konvensjonen nevner også å hindre fødsler og å ta barna fra gruppen med tvang.

    Derfor er ikke alle massedrap folkemord, selv om de er like grusomme. Ordet er et juridisk ord. Når folk er uenige om det passer på en bestemt krig, er de ofte uenige om hva som var hensikten, og det er vanskelig å bevise.`,
    { feil: "«Folkemord betyr at veldig mange blir drept.»", rett: "Antallet avgjør ikke. Det som avgjør, er at noen vil ødelegge en gruppe, helt eller delvis. Å bruke ordet om alt som er forferdelig, gjør det svakere når vi trenger det." },
    `### Det går en vei dit
    Forskere som har sammenlignet folkemord, finner at de aldri kommer ut av det blå. De har en forhistorie, og den kan man lære seg å kjenne igjen.`,
    { f: trinn(), t: "Trinnene er en forenkling. De fleste samfunn som har vitser og fordommer, ender ikke i vold. Men ingen folkemord har hoppet over de første trinnene." },
    `Legg merke til hvem som står i høyre spalte. Øverst er det vanlige folk som kan gjøre noe: en venn, en kontoransatt, en avis. Nederst er det bare hærer og stater, og da er det sent. Det er billigst å være modig tidlig.

    I Danmark skjedde det i 1943. Da det lekket ut at de danske jødene skulle arresteres, varslet folk hverandre, åpnet hus og sykehus og fikk tak i fiskebåter. Omtrent 7000 mennesker kom til Sverige i løpet av noen uker.`,
    { eks: "Danmark reddet de fleste, Norge under to tredeler. Var danskene modigere?", los: ["*Tiden:* I Norge skjedde det i 1942, før folk flest visste hva deportasjon betydde. Et år senere visste danskene mer.", "*Varselet:* En tysk diplomat lekket datoen i Danmark. I Norge hadde bare noen få politifolk mulighet til å varsle.", "*Politiet:* Norsk politi utførte arrestasjonene. Dansk politi ble ikke satt til det.", "*Geografien:* Mellom København og Sverige er det en times båttur. Fra Oslo er det skog, snø og grensevakter.", "*Konklusjon:* Forholdene var ulike, og det forklarer mye. Men i begge land var det noen som sto foran et valg, og i begge land gjorde de forskjellige valg."] },
    `### Hva kan gjøres i dag?
    Den som tror at en bestemt gruppe styrer verden, har skylden for alt og må stanses, har en **konspirasjonsteori**. Den er laget slik at ingen kan motbevise den: Finner du bevis imot, er det fordi du er lurt eller med på det. Slike teorier om jøder var utbredt lenge før Hitler, og de lever på nettet ennå, også om muslimer og andre grupper.

    Å bli dratt inn i stadig mer ytterliggående miljøer kalles **radikalisering**. Det starter sjelden med ideologi. Det starter oftere med noen som er ensomme eller sinte og finner et sted der de blir tatt imot.

    I Norge er det ikke lov å si hva som helst. Straffeloven forbyr **hatefulle ytringer** i det offentlige mot folk på grunn av blant annet hudfarge, etnisk opprinnelse, religion, seksuell orientering og funksjonsnedsettelse. Men det aller meste skjer under den grensen og må møtes av folk, ikke av politi.`,
    { rad: [{ f: K0("Spør", LYS.gul), t: "«Hva mener du med det?» Mange har aldri måttet forklare vitsen." }, { f: K0("Si fra", LYS.oransje), t: "Kort, uten å holde tale: «Ikke rundt meg.»" }, { f: K0("Støtt", LYS.gronn), t: "Snakk med den det gjelder, også etterpå." }, { f: K0("Meld", LYS.bla), t: "Til en voksen, nettstedet eller politiet når det er trusler." }], t: "Fire ting en vanlig person kan gjøre på de første trinnene. Er det farlig å si fra, er det lov å hente hjelp i stedet." },
    { snakk: "En i klassen deler en «morsom» video om jøder i en gruppe med 26 medlemmer. To ler, én sletter seg, resten sier ingenting. Hva forteller stillheten den som delte den? Og hva forteller den til en som er jøde?" }
  ], oppg: [
    { grad: 1, sp: "Hvilke deler består ordet *genocide* av, og hva betyr de?", svar: "*Genos* er gresk og betyr folk eller slekt. *-cide* kommer fra latin og betyr drap. Sammen: folkemord." },
    { grad: 2, sp: "Hvorfor er *hensikt* så viktig i konvensjonen, og hvorfor er den så vanskelig å bevise? Hva slags kilder ville du ha lett etter?", svar: "Uten hensikt om å ødelegge gruppen er det andre forbrytelser, for eksempel krigsforbrytelser. Den er vanskelig å bevise fordi få skriver ned slike planer. Kilder kan være ordrer, møtereferater, taler, lister, bestillinger og et mønster der bare én gruppe blir rammet mange steder." },
    { grad: 3, sp: "Plasser hendelsene på riktig trinn i figuren: a) J i legitimasjonskortet b) karikaturer av jøder i en avis i 1930 c) lov som tar formuen fra alle jøder d) angrep på butikker mens politiet ser på", svar: "a) Skille (merking) b) Ord c) Utestenging d) Vold" },
    { grad: 4, sp: "Noen hevder: «Det er best å overse hatprat på nettet, for motstand gir den mer oppmerksomhet.» Finn det som er riktig i påstanden, og det som er galt. Når er det best å svare, og når ikke?", svar: "Riktig: Krangel kan spre innlegget, for plattformer viser det som får mange svar. Galt: Stillhet kan leses som støtte, og den som blir angrepet, står alene. Det er ofte bedre å svare kort for dem som leser, melde innlegget og støtte den som rammes, enn å diskutere i det uendelige med avsenderen. Ved trusler skal man ikke svare, men ta skjermbilde og melde fra." },
    { grad: 5, sp: "Lag en plan med tre tiltak mot fordommer og hat på skolen din. For hvert tiltak: Hvem gjør det, hvilket trinn i figuren virker det på, og hvordan kan dere finne ut om det hjelper?", svar: "Et godt svar er konkret og kan måles. For eksempel: elevrådet lager en fast måte å melde fra på (Ord), klassene besøker et minnested eller møter en fra en minoritet (Ord og Skille), og lærerne avtaler hva de gjør når de hører skjellsord (Ord). Man kan måle med en anonym undersøkelse før og etter. Svaret bør si noe om hva som er vanskelig å måle, for eksempel at flere meldinger kan bety at flere tør, ikke at det er blitt verre." }
  ] },
