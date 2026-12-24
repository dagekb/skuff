/* KRLE 10, kapittel 5: kjønn, kropp og seksualitet (KM14615). Elvesund bad og kravet om en egen time er diktet opp.
   Kilder: likestillings- og diskrimineringsloven §§ 9 og 11, ekteskapsloven, straffeloven §§ 270, 291, lov om endring av juridisk kjønn, NALSA-dommen (India 2014). */
{
BOKER["krle-10"].mer = [...(BOKER["krle-10"].mer || []), () => { const v = BOKER["krle-10"].v(), { FA, S, INK, SVAK, P, L, C, R, G, TX, TL, fig, pil, lys, sak, stemmer, kort, TEGN } = v;
// Tre porter forskjellsbehandling må gjennom
const porter = () => fig(640, 214, L("M6 150H634", FA.graa, 5) + [["SAKLIG?", ["Er formålet", "godt og ekte?"], FA.fjord], ["NØDVENDIG?", ["Finnes det en", "mildere måte?"], FA.gul], ["RIMELIG?", ["Går det for mye", "ut over andre?"], FA.rod]].map(([t, l, f], i) => { const x = 122 + i * 198; return P(`M${x - 84} 150V54Q${x - 84} 12 ${x} 12T${x + 84} 54V150`, lys(f, .82), 4, f) + TX(x, 60, t, { s: 19, v: 800, f: S }) + TL(x, 88, l, { s: 17, v: 500, f: S, lh: 22 }) + pil(x - 40, 134, x + 40, 134, f, 5) + (i < 2 ? "" : ""); }).join("") + TX(320, 190, "Stopper den i én av portene, er det ulovlig diskriminering.", { s: 17.5, v: 600 }), { maks: 600, alt: "Tre porter etter hverandre. Saklig: Er formålet godt og ekte? Nødvendig: Finnes det en mildere måte? Rimelig: Går det for mye ut over andre? Stopper den i én av portene, er det ulovlig diskriminering." });
// Hva leseren vektlegger: tekst, tradisjon, erfaring
const mikser = () => { const rad = (y, n, a) => TX(180, y + 26, n, { a: "end", s: 18, v: 800 }) + a.map((h, i) => { const x = 206 + i * 146; return R(x, y + 8, 124, 26, "#eae4d3", 13, 1.6, "#cbbf9f") + R(x, y + 8, 124 * h, 26, [FA.natt, FA.rod, FA.fjord][i], 13); }).join(""); return fig(640, 176, ["Teksten selv", "Tradisjonen", "Erfaringen"].map((t, i) => TX(268 + i * 146, 20, t, { s: 18, v: 700 })).join("") + rad(32, "Leser A", [.95, .55, .15]) + rad(80, "Leser B", [.45, .95, .25]) + rad(128, "Leser C", [.6, .25, .9]), { maks: 580, alt: "Tre lesere som vektlegger ulikt. Leser A legger mest vekt på teksten selv, leser B på tradisjonen og leser C på erfaringen." }); };
// Oppsummering: lære, liv og lov i tre saker
const treL = () => { const k = [["LÆREN", "hva man bør", FA.natt], ["LIVET", "hva folk gjør", FA.fjord], ["LOVEN", "hva som er tillatt", FA.rod]], l = [["Skilsmisse", [["Katolsk: varer", "livet ut"], ["Mange katolikker", "er skilt"], ["Alle har rett til", "å skille seg"]]], ["Hijab", [["Muslimer er", "uenige om plikten"], ["Noen bruker den,", "andre ikke"], ["Det er forbudt å", "tvinge noen"]]], ["Ledere", [["Noen trossamfunn:", "bare menn"], ["Kvinner leder på", "mange andre måter"], ["Trossamfunnet", "velger selv"]]]]; return fig(640, 292, k.map(([t, u, f], i) => R(112 + i * 176, 4, 170, 284, lys(f, .86), 7, 2, f) + R(112 + i * 176, 4, 170, 58, f, 7) + TX(197 + i * 176, 28, t, { s: 18.5, v: 800, f: "#fff" }) + TX(197 + i * 176, 51, u, { s: 17, v: 500, f: "#fff" })).join("") + l.map(([n, r], i) => { const y = 72 + i * 74; return (i ? L(`M6 ${y - 5}H634`, "#c9c2b2", 1.6) : "") + TX(6, y + 36, n, { a: "start", s: 18, v: 800 }) + r.map((t, j) => TL(197 + j * 176, y + 25, t, { s: 17, v: 500, f: S, lh: 22 })).join(""); }).join(""), { maks: 640, alt: "Tabell med tre kolonner: læren, livet og loven. Skilsmisse: Den katolske kirke lærer at ekteskapet varer livet ut, mange katolikker er skilt, og alle har rett til å skille seg. Hijab: Muslimer er uenige om den er en plikt eller et valg, noen bruker den og andre ikke, og det er forbudt å tvinge noen. Ledere: Noen trossamfunn har bare menn, kvinner leder på mange andre måter, og trossamfunnet velger selv." }); };
return [
/* ============================== 5 ============================== */
{ navn: "Onsdagstimen", f: sak(5, "Skal Elvesund bad ha en egen svømmetime for kvinner?", ["Ja, fast", "Ja, som et prøveår", "Nei"], TEGN.basseng()),
  laer: ["å drøfte når ulik behandling kan være rettferdig, og når den er diskriminering", "å forklare hvordan troende i samme religion kommer til ulike svar om kjønn og ledelse", "å gjøre rede for ulike syn på samliv, seksualitet og kjønnsidentitet, og for hva norsk lov sier", "å skille mellom hva en religion lærer, hva folk gjør, og hva noen tvinger andre til"],
  inn: [
    { les: "Brev, torsdag 3. desember", av: "Fra Birger Solli, sekretær. Til vara, plass 13", tekst: `Hei.

    41 kvinner har skrevet under på et brev til badet. De ber om halvannen time i uken der bare kvinner har adgang, med gardinene trukket for. Badet er åpent 58 timer i uken. De ber om onsdager klokka 20.

    Saken har fått flere kommentarer i Elvesund Blad enn de fire første til sammen. Jeg har lest alle, så dere andre slipper.

    Omtrent halvparten av dem handler om islam. Jeg ba derfor om å få se underskriftene. Omtrent halvparten av dem er *ikke* muslimer. Jeg vet ikke hva det betyr, men jeg tenkte dere burde vite det.

    Møtet er torsdag 10. desember. Du trenger ikke møte.` },
    `Det første som skjedde på møtet, var at Mahnaz Rahimi sa nei.

    Hun er den eneste i panelet som er muslim. Flere hadde snudd seg mot henne for å høre hvorfor *hun* ville ha dette. «Jeg kommer fra et land der staten delte svømmehallene for oss», sa hun. «Jeg har ikke flyttet halve jorda rundt for å få det en gang til.»

    Det andre som skjedde, var at Wenche Lund sa ja. Hun er 63. «Jeg har hatt brystkreft», sa hun. «Jeg har ikke svømt på fire år.»`,
    { gjor: "Skriv **Sak 5, før**. Skriv også ned hvem du trodde hadde skrevet brevet, før du leste om underskriftene.", navn: "Din stemme, før" }
  ],
  del: [
  { navn: "Likt eller rettferdig?", km: "KM14615 KM14618", inn: [
    `Kravet om en egen time ser enkelt ut: Noen vil bade uten menn til stede. Men bak de 41 navnene var det mange ulike grunner. Kari Falch hadde ringt rundt.`,
    { f: kort([["Troen", ["«Kroppen min er", "ikke for alle. Slik", "leser jeg Koranen.»", "Muslim, 34", "«Bluferdighet er", "en dyd.» Kristen, 70"], FA.natt], ["Kroppen", ["Arr etter kreft", "Pose på magen", "«Jeg er for tung", "til å bli sett på»", "«Jeg er 15 og", "blir stirret på»"], FA.rod], ["Erfaringen", ["«Jeg er blitt tatt", "på i et basseng»", "«Mannen min vil", "ikke at jeg bader", "når det er menn", "der»"], FA.fjord]], { s: 17 }), t: "Noen av svarene Kari Falch fikk. Det siste gjorde at hun ringte en gang til." },
    `Legg merke til det siste svaret. Det er ikke som de andre. Der er det ikke hun som ikke vil. Det er en annen som bestemmer. Den egne timen kan gi henne en vei ut av huset. Den kan også gjøre det lettere for mannen å fortsette. Begge deler er sant, og det gjør saken vanskelig.

    ### To slags likhet
    **Formell likhet** betyr at alle får det samme: like regler, like åpningstider. **Reell likhet** betyr at alle får like god *mulighet*. Trappa opp til et rådhus er formelt lik for alle. Den er bare ikke like nyttig for en som sitter i rullestol.

    Tilhengerne av kvinnetimen sier: Badet er åpent for alle på papiret, men ikke for oss i virkeligheten. Motstanderne sier: Når det felles rommet deles opp etter kjønn, lærer vi at kvinner og menn ikke kan være i samme basseng. Og hvem er de neste som vil ha en egen time?`,
    { tenk: "Finn et eksempel på at noen får *ulikt* for at det skal bli *rettferdig*. Hva må til for at de andre skal synes det er greit?", svar: "For eksempel ekstra tid på en prøve for en som har dysleksi, reserverte plasser på bussen eller billigere billett for barn. De andre må kunne se hvorfor det trengs, at det faktisk hjelper, og at det ikke går mye ut over dem selv." },
    `### Hva loven spør om
    I Norge er det forbudt å diskriminere på grunn av kjønn, religion og livssyn, blant annet. Men **forskjellsbehandling** er ikke alltid diskriminering. Loven stiller tre krav, og alle må være oppfylt:`,
    { f: porter(), t: "Tre spørsmål etter likestillings- og diskrimineringsloven § 9, forenklet" },
    { eks: "Prøv kvinnetimen i de tre portene.", los: ["**Saklig?** Formålet er at flere skal kunne svømme. Norge har mange innbyggere som ikke kan, og svømming redder liv. Formålet er godt.", "**Nødvendig?** Her blir det vanskeligere. Kunne vanntette forheng, badedrakt som dekker, eller egne garderober vært nok? For noen, ja. For andre er det blikkene det handler om.", "**Rimelig?** Menn mister halvannen av 58 timer. Det er lite. Men hva med dem som bare kan bade på onsdager?", "**Svar:** «Det kan trolig være lovlig hvis timen er kort, grunnene er gode og kommunen har undersøkt andre løsninger. Jeg kjenner ikke til at spørsmålet er avgjort i Norge, så jeg er forsiktig med å være sikker.»"] },
    `I Danmark har noen svømmehaller hatt egne timer for kvinner. Også der ble det strid. Uenigheten går altså ikke bare mellom religioner. Den går mellom to gode ting: *et felles rom* og *plass til alle i det*.

    ### Hvem er saken om?
    Terje Krogh sa at han var imot at islam skulle bestemme på badet. Grace Otieno spurte om hun skulle lese opp navnene på dem i pinsemenigheten som hadde skrevet under.

    Slik kan en sak få feil **ramme**. En ramme er det vi tror en sak handler om, før vi har sett på den. Er rammen «islam mot Norge», ser vi ikke Wenche. Er rammen «kvinner som vil svømme», ser vi kanskje ikke hun som har fått beskjed av mannen sin. En god drøfting begynner ofte med å spørre om rammen er riktig.`,
    { regel: "**Er det likt?** og **Er det rettferdig?** er to spørsmål. Spør også: *Hvem har bedt om det? Hvem har ikke blitt spurt? Og hva skjer med den som vil la være?*", navn: "Når noen vil ha en egen ordning" }
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på *formell* og *reell* likhet?", svar: "Formell likhet er at alle får det samme eller har samme regler. Reell likhet er at alle får like god mulighet i praksis." },
    { grad: 2, sp: "Hvilke tre spørsmål må forskjellsbehandling klare for å være lovlig?", svar: "Om formålet er saklig, om det er nødvendig, og om det er rimelig i forhold til hvor mye det går ut over andre." },
    { grad: 3, sp: "Hvilket av svarene Kari fikk, er *ikke* den enkelte kvinnens eget ønske? Hvorfor er det viktig å se forskjellen?", svar: "«Mannen min vil ikke at jeg bader når det er menn der.» Der er det en annen som bestemmer. Ordningen kan hjelpe henne ut, men den kan også støtte en regel hun ikke har valgt. Da bør kommunen også tenke på hvordan hun kan få annen hjelp." },
    { grad: 4, sp: "Mahnaz er muslim og stemmer nei. Wenche er kulturkristen og stemmer ja. Hva kan panelet lære av det om å gjette på folks meninger?", svar: "At religion ikke bestemmer hva en person mener. Mahnaz bygger på erfaringen med en stat som tvang kjønnene fra hverandre. Wenche bygger på erfaringen med sykdom. Den som bare vet religionen, hadde gjettet feil på begge. Det er tryggere å spørre om grunnen." },
    { grad: 5, sp: "Skriv et leserbrev på 120–160 ord som er *mot* kvinnetimen. Det skal ikke handle om islam, det skal vise forståelse for dem som har bedt om den, og det skal foreslå noe annet.", svar: "For eksempel: «Jeg er glad for at 41 kvinner sa fra. Et bad som mange ikke våger seg inn i, er ikke godt nok. Likevel håper jeg kommunen sier nei til en time delt etter kjønn. Jeg er redd for hva barna våre lærer når dørene stenges for halvparten. Og jeg er redd for henne som i dag bader blant alle, og som i morgen får høre hjemme at nå finnes det jo en egen time. La oss heller gjøre badet bedre: egne garderober med dør, høye badekåper ved kanten, dempet lys på onsdager og en regel mot mobil. La alle som vil bade i fred, få komme da, også gutten med arr og mannen med pose på magen. Da løser vi det egentlige problemet: blikkene. De hører ikke til ett kjønn eller én tro.»" }
  ] },

  { navn: "De som leste en gang til", km: "KM14615 KM14623", inn: [
    `Når folk i samme religion er uenige om kjønn, har de som regel ikke ulike bøker. De leser den samme boka og legger vekten på ulike steder. I 9. trinn så du det med Paulus. Her er en enkel måte å tegne det på:`,
    { f: mikser(), t: "Tre lesere av samme tekst. Alle tre bruker alt, men ikke like mye." },
    `Leser A sier: *Hva står det?* Leser B sier: *Hvordan har de som gikk foran oss, forstått det?* Leser C sier: *Hva ser vi nå, som de ikke så?* I de fleste menigheter sitter alle tre på samme benk.

    Her er fire som leste en gang til, i fire religioner.

    ### Rabbineren
    **Regina Jonas** vokste opp i et fattig jødisk hjem i Berlin. I 1930 leverte hun en avhandling med tittelen «Kan en kvinne inneha rabbinerembetet?». Hun svarte ja, og hun brukte de gamle jødiske lovtekstene til å vise det, ikke argumenter utenfra. Det var nesten ingenting i veien, skrev hun, unntatt fordommer og vane. I 1935 ble hun ordinert som rabbiner. Hun tok seg av menigheten i Berlin mens den ble mindre for hver uke, og fortsatte i leiren Theresienstadt. I 1944 ble hun drept i Auschwitz. Historien hennes var nesten glemt til papirene ble funnet i et arkiv omkring 1990.

    ### Professoren
    **amina wadud**, som skriver navnet sitt med små bokstaver, er amerikansk og ble muslim som student. I boka *Qur'an and Woman* leser hun Koranen vers for vers og finner at mennesker er skapt likeverdige, og at mye av ulikheten er kommet til i tolkningen. Den 18. mars 2005 ledet hun fredagsbønn for kvinner og menn sammen i New York. Tre moskeer hadde sagt nei, så det skjedde i et hus som tilhørte en kirke. Mange muslimske lærde sa at bønnen var ugyldig. Noen sa at det var på tide.

    I København åpnet **Sherin Khankan** Mariam-moskeen i 2016, der kvinner er imamer. Fredagsbønnen der er bare for kvinner.

    ### Nonnen
    **Chatsumarn Kabilsingh** var professor i Thailand. I theravadabuddhismen sluttet man for omkring tusen år siden å ordinere kvinner fullt ut. Mange munker mener at rekken av ordinerte nonner er brutt, og at den ikke kan begynne på nytt. Hun reiste til Sri Lanka og ble ordinert i 2003, med navnet *Dhammananda*. «Buddha selv ordinerte kvinner», sier hun. De øverste munkene i Thailand har ikke anerkjent henne. Folk i landsbyen gir henne likevel mat om morgenen.

    ### Paven
    Den fjerde leste en gang til og kom til *det motsatte*. I 1994 skrev **pave Johannes Paul 2.** at Den katolske kirke ikke har myndighet til å vie kvinner til prester, fordi Jesus valgte menn til apostler. Han skrev ikke at kvinner er mindre verd. Han skrev at kirken ikke *kan* endre det. Beata Nowak er katolikk og uenig. «Jeg er sint på det omtrent hver tredje søndag», sa hun. «Og så er jeg der den fjerde.»`,
    { tab: [["Hvem", "Leste", "Sa"], ["Jonas", "Talmud og lovtekster", "Nesten bare vane hindrer det"], ["wadud", "Koranen, vers for vers", "Ulikheten kom med tolkningen"], ["Dhammananda", "Fortellingene om Buddha", "Han gjorde det selv"], ["Johannes Paul 2.", "Evangeliene og tradisjonen", "Kirken kan ikke endre det"]], t: "Fire lesere, fire svar. Alle bygger på egne kilder, og ikke på press utenfra." },
    { feil: "«Religiøse som vil ha likestilling, er egentlig ikke så religiøse.»", rett: "Jonas, wadud og Dhammananda var blant de grundigste i sine tradisjoner. De mente at likeverdet *følger* av troen. De som er uenige med dem, mener også at de tar troen på alvor. Uenigheten handler om hvordan teksten skal leses, ikke om hvem som tror mest." },
    `### Hva med friheten til å holde på det gamle?
    I Norge kan staten ikke bestemme hvem som skal være imam, prest eller rabbiner. Trossamfunnene har egen lære og velger sine ledere selv. Det er en del av **trosfriheten**. Samtidig får de offentlig støtte. Loven sier at støtten kan nektes hvis et samfunn krenker andres rettigheter, for eksempel barns. Om det bør gjelde for dem som bare lar menn lede, er politikere og trossamfunn uenige om.

    To goder står mot hverandre: likestilling og trosfrihet. Du får ikke mer av begge ved å rope høyere på det ene.`,
    { snakk: "Beata er uenig med kirken sin og blir værende. Grace ville ha byttet menighet. Hvilke gode grunner kan det være til å bli i et fellesskap man er uenig med?", navn: "Snakk sammen" }
  ], oppg: [
    { grad: 1, sp: "Hvilke tre ting legger lesere av hellige tekster ulik vekt på?", svar: "Teksten selv, tradisjonen og erfaringen." },
    { grad: 2, sp: "Hvor kom motstanden mot amina wadud og Dhammananda fra?", svar: "Fra andre i deres egen religion: muslimske lærde og moskeer som sa nei, og de øverste munkene i Thailand." },
    { grad: 3, sp: "Regina Jonas brukte bare jødiske kilder i avhandlingen sin. Hvorfor kan det ha vært klokere enn å vise til likestilling i samfunnet?", svar: "Fordi hun ville overbevise folk som bygde på disse kildene. Et argument innenfra viser at endringen passer med troen. Et argument utenfra kan avvises med at det er samfunnet som presser på." },
    { grad: 4, sp: "Sammenlign Dhammananda og Johannes Paul 2. på ett punkt: hvordan de bruker det *grunnleggeren gjorde*.", svar: "Begge viser til det grunnleggeren gjorde. Dhammananda sier at Buddha ordinerte kvinner, og at det derfor er lov. Paven sier at Jesus valgte tolv menn, og at det derfor ikke kan endres. Samme slags argument fører altså til motsatte svar, fordi fortellingene er ulike. Man kan også spørre begge om en handling for to tusen år siden var en regel eller bare det som var mulig den gangen." },
    { grad: 5, sp: "Bør staten gi penger til trossamfunn der bare menn kan være ledere? Skriv ett argument for, ett mot og en egen regel du mener er rettferdig. Prøv regelen på et samfunn du liker.", svar: "For eksempel: For: Staten skal ikke bestemme læren. Tar den fra dem støtten, blir trosfriheten noe bare de moderne får. Medlemmene er med frivillig og betaler skatt som andre. Mot: Fellesskapets penger bør ikke støtte ulikhet, og en jente på ti år lærer noe av det hun ser. Regel: Alle får støtte hvis medlemmene kan gå fritt ut, barn blir hørt, og samfunnet er åpent om reglene sine. Prøve: Regelen må også gjelde for en humanistisk forening og for kirken jeg selv er med i. Er noen redde for å melde seg ut der, ryker støtten der også." }
  ] },

  { navn: "Kropp, kjærlighet og lov", ferd: ["kr10-seksualitet"], antall: [2, 1, 0, 2, 1], km: "KM14615 KM14621", inn: [
    `Mio Berg er 26 og hjelpepleier. Han hadde ikke sagt noe hele kvelden. Så sa han: «Jeg svømmer aldri. Det er ingen som har sagt nei til meg. Jeg vet bare ikke hvilken dør jeg skal gå inn.»

    Mio er *trans*. Det betyr at kjønnet han ble registrert med da han ble født, ikke er det han er. Han fortalte det fordi han selv ville, og bare så mye som saken trengte.

    ### Ord som gjør samtalen lettere
    **Kjønnsidentitet** er hvilket kjønn en person er og kjenner seg som. **Seksuell orientering** er hvem en person blir tiltrukket av. **Kjønnsroller** er det andre venter av en på grunn av kjønn. De tre er uavhengige av hverandre. Mios sak handler om det første, og kvinnene i brevet handler mest om det siste.

    ### Fire spørsmål religioner svarer ulikt på
    **Hva er sex for?** Mange kristne, muslimer, jøder og hinduer har lært at sex hører til i ekteskapet. Der er den ikke noe skammelig, men en gave. Andre troende mener at det viktigste er kjærlighet, trofasthet og samtykke, enten man er gift eller ikke. Noen velger **sølibat**, altså å leve uten sex, som munker, nonner og katolske prester.

    **Hvem kan gifte seg?** Den katolske kirke mener at ekteskapet er for mann og kvinne. Den norske kirke har viet par av samme kjønn siden 2017, men prester kan la være. I islam er det vanlige synet at ekteskapet er mellom mann og kvinne. Noen muslimer argumenterer for noe annet, og det finnes foreninger for skeive muslimer, også i Norge. Reformjødiske rabbinere vier par av samme kjønn. Ortodokse gjør det ikke. Human-Etisk Forbund gjør det.

    **Kan man skilles?** I islam og jødedommen har skilsmisse vært mulig i uminnelige tider, om enn ikke like lett for kvinner. Den katolske kirke regner et gyldig ekteskap som livslangt. De fleste protestantiske kirker godtar skilsmisse.

    **Finnes det bare to kjønn?** I mange religiøse tekster er mann og kvinne skapt som et par. Men ikke alle samfunn har talt på samme måte. I 2014 slo høyesterett i India fast at *hijraer* og andre har rett til å bli anerkjent som et tredje kjønn. I Norge har voksne og ungdom fra 16 år siden 2016 selv kunnet endre det kjønnet de er registrert med. Loven regner med to. Om det bør finnes en tredje mulighet, er det politisk uenighet om.`,
    { feil: "«Det er religiøse mot skeive.»", rett: "Mange skeive er religiøse, og mange religiøse støtter skeives rettigheter. Den skarpeste uenigheten går ofte innenfor den samme kirken, moskeen eller familien. Skriver du som om de er to lag, forsvinner de som står midt i." },
    { tab: [["Spørsmål", "Hva norsk lov sier"], ["Hvem kan gifte seg?", "To voksne. Grensen er 18 år, uten unntak."], ["Hva er samtykke?", "Et ja i ord eller handling. Siden 1. juli 2025 er sex uten det voldtekt."], ["Kan noen tvinges til å gifte seg?", "Nei. Det er straffbart, også utenlands."], ["Kan noen «kureres»?", "Å prøve å få noen til å endre orientering eller kjønnsidentitet kan være straffbart."], ["Kan man omskjære jenter?", "Nei. Kjønnslemlestelse er forbudt i alle former."]], t: "Her gjelder loven likt for alle, uansett tro. *Kilde: ekteskapsloven og straffeloven, 2026.*" },
    `### Lære, liv og lov
    Hold tre ting fra hverandre når du drøfter:

    - **Læren:** hva religionen sier at man *bør*.
    - **Livet:** hva folk faktisk gjør. Mange lever annerledes enn læren sier, og mange leter etter en vei mellom.
    - **Loven:** hva som er tillatt for alle.

    En prest kan mene at sex før ekteskapet er galt. Det har hun lov til. Hun kan si det i en preken. Hun kan ikke tvinge noen. Der går grensen mellom lære og lov, og den går på samme sted for alle.

    ### Når andre bestemmer
    Alle familier har regler. En kveldstid er ikke tvang. **Negativ sosial kontroll** er noe annet. Det er når press, trusler, overvåking eller tvang brukes for at noen skal leve etter familiens eller gruppens normer, og det skjer gang på gang. Det finnes i religiøse og ikke-religiøse miljøer og rammer både jenter og gutter.

    Et **arrangert ekteskap** er at familien foreslår en partner, og at begge kan si nei uten at noe skjer. Et **tvangsekteskap** er at de ikke kan det. Forskjellen er ikke hvor hyggelig middagen er. Forskjellen er hva et nei koster.`,
    { regel: "Skjer noe av dette med deg eller en du kjenner, er det **aldri** din skyld. Du trenger ikke være sikker for å spørre. Snakk med helsesykepleier eller en annen voksen du stoler på, eller ring **116 111**, Alarmtelefonen for barn og unge. Den er gratis og åpen hele døgnet. Røde Kors har en egen telefon om negativ sosial kontroll: **815 55 201**, på dagtid i ukedagene.", navn: "Hjelp" }
  ], oppg: [
    { grad: 2, sp: "Lære, liv eller lov? a) Ekteskapsalderen er 18 år. b) En imam sier at faste gjør en bedre til å tåle. c) Mange katolikker bruker prevensjon.", svar: "a) Lov. b) Lære. c) Liv: det folk gjør, selv om kirken lærer noe annet." },
    { grad: 3, sp: "Hvorfor er spørsmålet «Hva skjer hvis du sier nei?» så nyttig når man skal skille arrangert ekteskap fra tvangsekteskap?", svar: "Fordi begge kan se like ut utenfra, med samme fest og samme smil. Er svaret «ingenting, vi leter videre», er valget fritt. Fører et nei til trusler, utstøting eller vold, er det tvang." },
    { grad: 5, sp: "En klassekamerat sier: «Skolen bør ikke undervise om skeive, for det krenker noens religion.» En annen sier: «Religiøse elever bør holde meningene sine for seg selv.» Vis hva som er galt med begge, og skriv en setning læreren kunne ha sagt til begge.", svar: "For eksempel: Den første glemmer at skeive elever sitter i rommet, og at skolen skal gi kunnskap om lov og virkelighet. Den andre glemmer at trosfrihet og ytringsfrihet også gjelder for dem som mener noe upopulært. Læreren kan si: «Her skal alle få vite hva som finnes og hva loven sier, og alle skal kunne si hva de tror, så lenge ingen gjør en annen i rommet mindre verd.»" }
  ] },

  { navn: "Test deg selv", inn: [
    `Under kaffen satt Terje og plass 7 igjen. Terje hadde vært den sterkeste motstanderen av timen. Plass 7 spurte om han kunne forklare det en gang til.

    «Jeg har sagt det tre ganger», sa Terje.

    «Jeg vet det», sa Sverre Hauan. «Jeg har det nesten.»

    Terje tenkte seg om. Så sa han det bedre enn de tre første gangene, helt uten å nevne islam. Han sa at datteren hans hadde lært å svømme der på onsdager, i en bane ved siden av en gammel mann som alltid lot henne vinne. Det var det han var redd for å miste. Sverre skrev lenge.

    Birger hadde trykt opp seks av kommentarene fra avisen, med navnene klippet bort. Oppgaven deres var å finne ut hvilke som var *argumenter*.`,
    { les: "Seks kommentarer", av: "Fra kommentarfeltet i Elvesund Blad, desember. Diktet opp", tekst: `**1.** «Hvis de ikke liker det her, kan de flytte hjem.»

    **2.** «Kona mi har lagt ut tarmen. Hun gråt da hun så brevet, av glede.»

    **3.** «Skal vi dele på kjønn, må vi også dele på hudfarge, og da er vi tilbake i 1950.»

    **4.** «Halvannen time av 58 er under tre prosent. Er det virkelig verdt å krangle om?»

    **5.** «Det står ikke noe om svømmehaller i Koranen, så dette er bare tull.»

    **6.** «Jeg lurer på hva jentene i sjuende klasse tenker når gardinene trekkes for.»` },
    `Kari Falch ga dem en enkel prøve. Et **argument** har to deler: en påstand og en grunn. Kan du sette *fordi* mellom dem, og blir grunnen stående når du bytter ut hvem det handler om? Da er det et argument. Kommentar 1 har ingen grunn. Den sier bare hvem som ikke er ønsket.

    «Nummer 3 har en grunn», sa Terje. «Det er omtrent det jeg selv sa for en time siden.»

    «Ja», sa Kari. «Og hva synes du om den nå, når det er en annen som sier den?»

    Terje leste den en gang til. «Den er litt dårligere enn jeg husket.»`,
    { les: "Protokoll, sak 5", av: "Ført av Birger Solli, torsdag 10. desember", tekst: `**Til stede:** Alle tolv.

    **Vedtak:** Badet prøver en skjermet time for kvinner onsdager klokka 20 til 21.30 i ett år. Transpersoner velger selv om timen passer for dem. Én torsdag i måneden er skjermet for *alle* som vil bade med dempet lys og uten tilskuere. Etter et år teller badet hvem som faktisk kom, og spør både dem og dem som sluttet å komme.

    **Mindretallet** mot mener at et felles bad er verdt mer enn halvannen time.` },
    { f: stemmer([["Ja, fast", 3], ["Prøveår", 6], ["Nei", 2]]), t: "Resultatet i sak 5" },
    `### Øv til samtalen: mange, noen og jeg
    I dette emnet er det lett å bli forsiktig på feil måte, så man ikke sier noe. Vær heller nøyaktig. Bruk tre slags setninger, og hold dem fra hverandre:

    > «Den katolske kirke **lærer** at ekteskapet er for mann og kvinne.» (lære)

    > «**Mange** katolikker er uenige i det.» (mennesker)

    > «**Jeg** mener at …, **fordi** …» (deg selv, hvis du vil)

    Regn alltid med at det sitter noen i rommet som dette handler om. Det betyr ikke at du må la være å si noe. Det betyr at du skal kunne si det til *dem*.`,
    { eks: "Sensor spør: «Hva mener religionene om likestilling?» Svar med de tre slagene setninger.", los: [
      "**Gjør spørsmålet mindre:** «Religionene mener ikke én ting. Kan jeg ta kristendom og islam, og hvem som kan lede bønnen?»",
      "**Lære:** «Den katolske kirke vier bare menn til prester. De fleste muslimske lærde mener at en mann skal lede bønnen når menn og kvinner ber sammen.»",
      "**Mennesker:** «Den norske kirke har hatt kvinnelige prester siden 1961. I New York ledet amina wadud en felles fredagsbønn i 2005. Noen gledet seg, og mange var uenige.»",
      "**Deg selv, hvis du vil:** «Jeg legger merke til at begge sider viser til den samme boka, i begge religionene.»"] },
    { gjor: "Skriv **Sak 5, etter**. Fant du en ramme du hadde feil? Skriv hva saken *egentlig* handler om, etter ditt syn, i én setning.", navn: "Din stemme, etter" }
  ], oppg: [
    { grad: 3, sp: "Hvilke av de seks kommentarene er argumenter, og hvilke er ikke? Forklar kort.", svar: "2 er en erfaring som støtter timen, og kan bygges ut til et argument. 4 er et argument om at det koster lite. 6 er et argument i form av et spørsmål: hva barn lærer. 3 ligner et argument, men sammenligner to ulike ting uten å begrunne det. 5 bygger på at bare det som står ordrett i en hellig tekst, kan være viktig for troende, og det stemmer ikke. 1 er ikke et argument, men en avvisning, og den treffer heller ikke: Omtrent halvparten av dem som skrev under, er ikke muslimer, og hjemme er Elvesund for dem alle." },
    { grad: 1, sp: "Hva er forskjellen på *kjønnsidentitet* og *seksuell orientering*?", svar: "Kjønnsidentitet handler om hvilket kjønn man er. Seksuell orientering handler om hvem man blir tiltrukket av." },
    { grad: 2, sp: "Nevn én religiøs skikkelse som har argumentert for at kvinner kan lede, og én som har argumentert mot. Hva bygde de på?", svar: "For eksempel Regina Jonas, som bygde på jødiske lovtekster, og pave Johannes Paul 2., som bygde på at Jesus valgte menn til apostler, og på kirkens tradisjon." },
    { grad: 4, sp: "Lag et eksempel på en sak der forskjellsbehandling *stopper* i den andre porten, og forklar hvorfor.", svar: "For eksempel: Et treningssenter nekter kvinner med hijab å bruke tredemølla av hensyn til sikkerheten. Formålet, sikkerhet, er saklig. Men det finnes en mildere måte: en hijab laget for sport. Regelen er derfor ikke nødvendig." },
    { grad: 5, sp: "«I religionene er kjønn viktigere enn mennesket.» Drøft påstanden. Bruk eksempler fra to religioner og ett livssyn, og vis uenighet innenfor minst ett av dem.", svar: "Et godt svar viser at noen religiøse regler skiller etter kjønn, for eksempel hvem som kan være katolsk prest eller hvor man sitter i en ortodoks synagoge. Det viser også at de samme religionene lærer at alle er skapt av Gud og har samme verd, og at Regina Jonas og amina wadud brukte nettopp det. Humanismen legger vekt på enkeltmennesket, men også der har det vært få kvinner blant lederne i lange perioder. En mulig konklusjon er at det ikke er religionen, men hvem som får tolke den, som avgjør." }
  ] }
  ], sam: [
    "**Formell likhet** er like regler. **Reell likhet** er like muligheter.",
    "Troende legger ulik vekt på **teksten**, **tradisjonen** og **erfaringen**. Derfor går uenighet om kjønn ofte *innenfor* religionene.",
    "Regina Jonas, amina wadud og Dhammananda argumenterte for kvinnelige ledere med egne kilder.",
    "**Kjønnsidentitet**, **seksuell orientering** og **kjønnsroller** er tre ulike ting.",
    "Skill mellom **lære**, **liv** og **lov**. Trosfriheten gir rett til å mene, men aldri til å tvinge.",
    "Et **arrangert** ekteskap kan man si nei til. Et **tvangsekteskap** kan man ikke. Hjelp: **116 111**, hele døgnet."
  ], samf: treL() }
]; }];
}
