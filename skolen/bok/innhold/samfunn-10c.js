/* Samfunnsfag 10, kapittel 3: Makt og folkestyre. Hode, tegninger og ordliste står i samfunn-10.js. Politisk nøytralt: ingen nåværende politikere som gode eller dårlige. */
{
const K = BOKER["samfunn-10"].K, { LYS, tl, kasse, pil } = K;
// Stortinget 2025: 169 mandater, flertallet er 85
const storting = () => K.liggende([["Arbeiderpartiet", 53, "rod"], ["Fremskrittspartiet", 47, "bla"], ["Høyre", 24, "bla"], ["SV", 9, "rod"], ["Senterpartiet", 9, "gronn"], ["Rødt", 9, "rod"], ["MDG", 8, "gronn"], ["KrF", 7, "gul"], ["Venstre", 3, "gronn"]], { nb: 210, alt: "Mandater etter stortingsvalget i 2025: Arbeiderpartiet 53, Fremskrittspartiet 47, Høyre 24, SV 9, Senterpartiet 9, Rødt 9, MDG 8, KrF 7 og Venstre 3." });
// Tre slags makt
const treslag = () => F.svg(640, 232, [["Avgjøre", ["Ja eller nei", "til saken"], LYS.bla], ["Sette dagsorden", ["Hva vi i det hele", "tatt snakker om"], LYS.gul], ["Forme tankene", ["Hva alle tar", "for gitt"], LYS.rod]].map(([n, t, f], i) => { const y = 6 + i * 76, b = 300 + i * 160; return `<path d="M${320 - b / 2} ${y + 70}L${320 - b / 2 + 60} ${y}H${320 + b / 2 - 60}L${320 + b / 2} ${y + 70}Z" fill="${f}" stroke="var(--ink)" stroke-width="2.400"/><g style="--ink:#1d1a24">${i ? tl(320 - b / 4 + 34, y + 36, i === 1 ? ["Sette", "dagsorden"] : ["Forme", "tankene"], { s: 20, v: 800 }) + tl(320 + b / 4 - 28, y + 36, t, { s: 17, v: 500 }) : tl(320, y + 24, n, { s: 20, v: 800 }) + tl(320, y + 52, "ja eller nei til saken", { s: 17, v: 500 })}</g>`; }).join(""), { alt: "En pyramide med tre lag. Øverst og minst: avgjøre, ja eller nei til saken. I midten: sette dagsorden, hva vi i det hele tatt snakker om. Nederst og størst: forme tankene, hva alle tar for gitt.", maks: 600 });
// En kommentartråd der tre skriver mest
const traad = () => { const N = [["Bruker A", 61], ["Bruker B", 44], ["Bruker C", 35], ["De 48 andre", 72, "graa"]]; return K.liggende(N, { nb: 170, alt: "Kommentarer i en tråd med 212 kommentarer: bruker A har skrevet 61, bruker B 44, bruker C 35, og de 48 andre har skrevet 72 til sammen." }); };

// Regnestykket bak mandatene
const rdtab = () => F.svg(640, 236, (() => { const R = [["", "delt på 1,4", "delt på 3", "delt på 5"], ["A: 40 000", "28 571", "13 333", "8 000"], ["B: 30 000", "21 429", "10 000", "6 000"], ["C: 14 700", "10 500", "4 900", "2 940"], ["D: 8 000", "5 714", "2 667", "1 600"]], V = { "1,1": 1, "2,1": 1, "1,2": 1, "3,1": 1, "2,2": 1 }, X = [24, 210, 360, 510]; return R.map((r, i) => r.map((t, j) => (V[i + "," + j] ? `<rect x="${X[j] - 8}" y="${10 + i * 44}" width="122" height="36" rx="5" fill="${LYS.gronn}" stroke="var(--ink)" stroke-width="2"/><g style="--ink:#1d1a24">` : "<g>") + F.tx(X[j] + (j ? 53 : 0), 35 + i * 44, t, { s: i && j ? 20 : 18, a: j ? "middle" : "start", v: i && j ? 700 : 800 }) + "</g>").join("")).join(""); })(), { alt: "Tabell med stemmene delt på 1,4, 3 og 5. A: 28 571, 13 333 og 8000. B: 21 429, 10 000 og 6000. C: 10 500, 4900 og 2940. D: 5714, 2667 og 1600. De fem høyeste tallene er merket.", maks: 560 });

BOKER["samfunn-10"].mer = [...(BOKER["samfunn-10"].mer || []), () => [
/* ==================== 3 MAKT OG FOLKESTYRE ==================== */
{
  navn: "Makt og folkestyre",
  f: K.rad([11, 12, 13, 14]),
  laer: ["Regne ut hvordan stemmer blir til mandater, og forklare hvordan mandater blir til en regjering", "Beskrive utfordringer for velferdssamfunnet og veie løsninger mot hverandre", "Finne ut hvem som har makt i en sak, og hvordan de begrunner det de mener", "Drøfte hvor langt staten kan gå for å verne folk", "Forklare hvordan plattformer og kunstig intelligens former debatten, og svare saklig"],
  inn: [
    { f: K.brev(["Hvem bestemte?", "Og hva gjorde dere når de tok feil?"]), t: "Mottakerens spørsmål til kapittel 3." },
    `Det finnes to raske svar på det første spørsmålet. «Folket», sier læreboka. «De rike», sier onkelen din. Begge er for korte.

    I *Samfunnsfag 8* lærte du hvordan staten er delt i tre, og hvordan en lov blir til. Her går vi videre: til regnestykket bak valget, til dem som påvirker uten å stå på noen liste, og til spørsmålet som er vanskeligst når det haster: Hvem passer på dem som bestemmer?`
  ],
  del: [
  /* ---------- 3A ---------- */
  { navn: "En papirlapp i en boks", ferd: ["sf10-valg"], km: "KM14716 KM14712", antall: [1, 1, 1, 0, 0], inn: [
    { f: K.ting(11), t: "Ting 11: en stemmeseddel.", side: true },
    `Den veier noen få gram. Du bretter den, får et stempel og slipper den i en boks. Ingen får vite hva du valgte, og ingen kan kreve å få vite det. Etterpå kan det hende at en regjering må gå.

    Mandag 8. september 2025 var det stortingsvalg. 80 prosent av dem som hadde stemmerett, brukte den. Blant førstegangsvelgere under 22 år var det 76 prosent. Fire av ti som stemte også i 2021, hadde byttet parti siden sist. Politikere kan altså ikke ta noen for gitt.

    Er du født i 2011, kan du stemme ved stortingsvalget 10. september 2029. Du må fylle atten i løpet av valgåret.`,
    `### Fra stemmer til mandater
    Stortinget har 169 plasser, som kalles **mandater**. Landet er delt i 19 valgdistrikter. 150 av plassene fordeles der. De siste 19 er **utjevningsmandater**. De går til partier som fikk færre plasser i distriktene enn stemmene i hele landet skulle tilsi. For å få være med på dem må partiet ha minst 4 prosent av stemmene i landet. Det er **sperregrensen**.

    Mandatene i et distrikt deles ut med et regnestykke. Stemmene til hvert parti deles på 1,4, så på 3, 5, 7 og videre. De høyeste tallene får plassene.`,
    { eks: "Et valgdistrikt har fem mandater. Parti A fikk 40 000 stemmer, B fikk 30 000, C fikk 14 700 og D fikk 8000. Hvem får plassene?", f: rdtab(), los: ["Del stemmene på 1,4, 3 og 5, og rund av.", "Finn de fem høyeste tallene: 28 571 (A), 21 429 (B), 13 333 (A), 10 500 (C) og 10 000 (B).", "*Resultat:* A får to mandater, B får to, C får ett og D får ingen.", "*Sjekk om det er rettferdig:* A fikk 43 prosent av stemmene og 40 prosent av plassene. C fikk 16 prosent av stemmene og 20 prosent av plassene. D hadde nesten 9 prosent, men ingen plass.", "Når det er få plasser å dele, blir det grovt. Utjevningsmandatene retter noe av dette etterpå."] },
    { tenk: "Hvorfor er det første tallet 1,4 og ikke 1?", svar: "Det gjør det litt vanskeligere for små partier å få det første mandatet. Med 1 ville D ha hatt tallet 8000 mot 5714, og flere små partier hadde kommet inn. Det ville ha gitt flere stemmer til valg, men kanskje gjort det vanskeligere å danne regjering." },
    `### Fra mandater til regjering
    Flertall er 85 av 169. Ingen partier har det alene. Derfor må de samarbeide, og det kan de gjøre på to måter. Flere partier kan gå sammen i en **koalisjon**. Eller et parti kan regjere alene og finne støtte fra sak til sak. Det kalles en **mindretallsregjering**, og det har Norge ofte hatt.`,
    { f: storting(), t: "Mandater på Stortinget etter valget i 2025. Kilde: Valgdirektoratet. Hvilke partier kan sammen nå 85?" },
    `Etter valget i 2025 ble Arbeiderpartiet sittende alene i regjering. For å få gjennom budsjettet trengte det støtte fra fire andre partier. Små partier får dermed mer makt enn størrelsen skulle tilsi. Noen kaller det en svakhet ved systemet. Andre sier at det er meningen: Den som vil styre, må snakke med noen som er uenige.

    ### Regningen
    **Velferdssamfunnet** bygger på at de som jobber, betaler for skole, sykehus og pensjon til dem som ikke gjør det nå. Det har vært mulig fordi mange jobbet. Så endrer befolkningen seg.

    Statistisk sentralbyrå regner med at det i 2032 for første gang blir flere over 65 år enn under 20 i Norge. Andelen over 80 år vil omtrent dobles, fra 5 til 10 prosent, fram mot 2050. Samtidig fødes det færre barn enn før: under 1,5 per kvinne i 2024, mot nesten 3 i 1960. Flere skal ha hjelp, og færre skal gi den.

    Det finnes ingen løsning som ikke koster noen noe:`,
    { tab: [["Løsning", "Fordel", "Pris"], ["Jobbe lenger", "Flere betaler skatt, færre får pensjon", "Tungt for dem med slitne kropper"], ["Høyere skatt eller mer fra oljefondet", "Tjenestene kan bestå", "Mindre til folk selv eller til dem som kommer etter"], ["Færre eller enklere tjenester", "Lavere utgifter", "Familien må gjøre mer. Forskjellene kan øke"], ["Flere i arbeid", "Bruker folk som står utenfor", "Krever opplæring og tilrettelegging"], ["Ny teknologi", "Færre hender per pasient", "Dyrt å starte. Kan bli ensomt"]], t: "Fem svar på samme regning. Partiene er sjelden uenige om tallene. De er uenige om hvem som skal ta prisen." },
    { regel: "Når politikere er uenige, kan du spørre: Er de uenige om *fakta*, om *hva som virker*, eller om *hva som er viktigst*? De to første kan undersøkes. Den siste må velgerne avgjøre. Det er derfor vi har valg og ikke bare eksperter.", navn: "Tre slags uenighet" }
  ], oppg: [
    { grad: 1, sp: "Hvor mange mandater har Stortinget, hvor mange trengs for å ha flertall, og hva er sperregrensen?", svar: "169 mandater. 85 gir flertall. Sperregrensen er 4 prosent og gjelder utjevningsmandatene." },
    { grad: 2, sp: "Bruk diagrammet. Finn to ulike grupper av partier som til sammen har minst 85 mandater. Er det sikkert at de ville ha samarbeidet?", svar: "For eksempel Arbeiderpartiet, SV, Senterpartiet, Rødt og MDG: 53 + 9 + 9 + 9 + 8 = 88. Eller Arbeiderpartiet og Fremskrittspartiet: 53 + 47 = 100. Den siste gruppen har flertall på papiret, men partiene er uenige om svært mye. Mandatene sier hva som er mulig, ikke hva som er sannsynlig." },
    { grad: 3, sp: "Samme valgdistrikt som i eksemplet får ett mandat til, så det blir seks. Hvem får det? Vis hvordan du fant det.", svar: "De neste tallene er 8000 (A delt på 5), 6000 (B delt på 5), 5714 (D delt på 1,4) og 4900 (C delt på 3). Det høyeste er 8000, så A får det sjette mandatet." },
    { grad: 4, sp: "Ta tre påstander og avgjør hva slags uenighet det er (fakta, hva som virker, hva som er viktigst): a) «Det blir flere eldre.» b) «Høyere pensjonsalder får flere til å jobbe lenger.» c) «Det er mer rettferdig at unge betaler mer enn at gamle får mindre.» Lag så én egen av hvert slag om skolen din.", svar: "a) Fakta. b) Hva som virker. c) Hva som er viktigst. Egne eksempler kan være: «40 prosent av oss spiser ikke frokost» (fakta), «Gratis frokost gir bedre konsentrasjon» (hva som virker) og «Skolen bør bruke penger på mat før nye maskiner» (hva som er viktigst)." },
    { grad: 5, sp: "Bør stemmerettsalderen ved stortingsvalg være 16 år? Skriv en drøfting på 200 ord. Ta med argumentene på begge sider i sin beste form, og bruk ett tall fra delkapitlet.", svar: "For: Saker som klima og statsgjeld gjelder unge lengst, befolkningen blir eldre, og ungdom kan mye om det de er opptatt av. Mot: Stemmerett bør følge andre plikter og rettigheter ved 18, og mange på 16 føler seg ikke klare. Tallet kan være at det fra 2032 er flere over 65 enn under 20, eller at 76 prosent av de yngste stemte i 2025. En god drøfting ender med et standpunkt og sier hva som kunne ha endret det." }
  ] },
  /* ---------- 3B ---------- */
  { navn: "Den som lager sakslista", ferd: ["sf10-makt"], km: "KM14712", antall: [1, 1, 1, 1, 0], inn: [
    { f: K.ting(12), t: "Ting 12: en saksliste.", side: true },
    `Se for deg årsmøtet i et idrettslag. Sak 1 er nytt kunstgress, og den tar en time og førti minutter. Sak 9 er garderoben til jentene, der dusjen har vært kald i to år. Klokka er ti på ti. «Den tar vi neste gang», sier lederen.

    Ingen stemte mot garderoben. Ingen var imot den. Likevel ble den ikke noe av, og det var ikke tilfeldig: Noen hadde laget rekkefølgen.

    **Makt** er å få noe til å skje som ellers ikke ville ha skjedd, eller å hindre at det skjer. Den som bare ser etter hvem som rekker opp hånda, finner den minste delen av den.`,
    { f: treslag(), t: "Tre slags makt. De nederste er størst og vanskeligst å få øye på." },
    `Den øverste makten er lett å se: vedtak, dommer, avstemninger. Den midterste er å sette **dagsorden**, altså å bestemme hva som blir en sak. Den nederste er å forme det folk tar for gitt, så ingen kommer på å spørre. Fram til 1970-årene lurte få på hvorfor nesten alle sjefer var menn. Det var ikke et vedtak. Det var bare slik.

    ### Hvem har makt i Norge?`,
    { tab: [["Aktør", "Makten kommer fra", "Slik begrunner de den"], ["Storting og regjering", "Velgerne", "«Folket har valgt oss»"], ["Domstolene", "Loven og Grunnloven", "«Reglene gjelder for alle»"], ["Direktorater og fagfolk", "Kunnskap", "«Vi vet hva som virker»"], ["Organisasjoner", "Medlemmer", "«Vi taler for mange»"], ["Bedrifter", "Penger og arbeidsplasser", "«Vi skaper verdiene»"], ["Mediene", "Oppmerksomhet", "«Folk har rett til å vite»"], ["Plattformene", "Data og algoritmer", "«Vi gir folk det de vil ha»"]], t: "Sju slags aktører. Alle begrunnelsene er delvis sanne. Det er derfor de virker." },
    `### En sak, mange stemmer
    18. desember 2026 sendte regjeringen et lovforslag til Stortinget: Sosiale medier skal ikke få gi kontoer til barn før 1. januar det året de fyller 16. Loven er ikke vedtatt når dette skrives. Planen er at den skal gjelde fra juli 2027.

    Alle i saken sier at de vil det beste for barna. Se hvordan de likevel lander ulikt:`,
    { eks: "Finn aktørene i saken om aldersgrense. Hva vil de, hvilken makt har de, og hva kan de ha interesse av?", los: ["*Regjeringen* sier at staten må verne barn mot avhengighet og skadelig innhold, slik den gjør med alkohol. Makt: den foreslår loven. Interesse: å vise foreldre som er bekymret, at den handler.", "*Selskapene* sier at de alt har grenser, og at et forbud kan sende barn til verre steder. Makt: de lager produktet og må gjennomføre loven. Interesse: brukere er inntekt.", "*Noen barneorganisasjoner* er for vern, men minner om at barn også har rett til informasjon og til å ytre seg. Makt: tillit og kunnskap om barn. Interesse: medlemmer og støtte.", "*Personvernfolk* spør hvordan alderen skal kontrolleres uten at alle må vise fram hvem de er. Makt: fagkunnskap og lov.", "*Du* er den saken handler om. Makt: høringssvar, ungdomsråd, elevråd og avisinnlegg.", "*Konklusjon:* En interesse er ikke en løgn. Selskapene kan ha rett selv om de tjener på det. Men du må vite om interessen for å vite hva du bør kontrollere."] },
    `### Lobby
    Å påvirke politikere utenfor valgkampen kalles **lobbyvirksomhet**. En bonde, en miljøorganisasjon og et oljeselskap kan alle be om et møte med en stortingsrepresentant. Det er lovlig og ofte nyttig, for representanter kan ikke vite alt.

    Problemet er at vi sjelden vet hvem som har hatt møte med hvem. Noen vil ha et **lobbyregister**, en åpen liste. Andre sier at det blir mye papir, og at vanlige folk vil kvie seg for å ta kontakt. I april 2026 vedtok Stortinget å få utredet saken. Et slikt register er ikke innført.

    ### Den fjerde makten
    Pressen har fått tilnavnet «den fjerde statsmakt». I indeksen til Reportere uten grenser lå Norge i 2026 på første plass for tiende år på rad. Under 1 prosent av verdens befolkning bor i et land der situasjonen kalles god.

    En fri presse er ikke alltid behagelig. Den skriver om saker makthavere ville ha løst i stillhet, og den tar feil av og til. Da kan den klages inn for Pressens faglige utvalg og må trykke kritikken selv.`,
    { regel: "Fire spørsmål til enhver som vil overbevise deg:\n- **Hva** vil de?\n- **Hvor** kommer makten deres fra?\n- **Hva** tjener de på det?\n- **Hvem** er ikke i rommet?\n\nDet siste er det viktigste. Den som ikke er der, kan ikke protestere på sakslista.", navn: "Maktspørsmålene" },
    `### Makten du har
    Alle kommuner må ha et **ungdomsråd** eller noe tilsvarende. Det har rett til å uttale seg i saker som gjelder ungdom. Du kan også be om innsyn i brev til og fra kommunen, møte på åpne møter og skrive til avisen. En ordfører får mange e-poster, men få fra tiendeklassinger. Det er en fordel.

    Be om å få saken på lista. Og be om å få den tidlig.`
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på å *avgjøre* en sak og å *sette dagsorden*? Bruk idrettslaget som eksempel.", svar: "Å avgjøre er å stemme ja eller nei. Å sette dagsorden er å bestemme hva som tas opp, og når. Lederen stemte ikke mot garderoben, men satte den sist, og da ble den ikke behandlet." },
    { grad: 2, sp: "Velg tre aktører fra tabellen. Hvordan kunne hver av dem ha påvirket prisen på skolemat eller kollektivbilletter der du bor?", svar: "For eksempel: Kommunestyret kan vedta gratis skolemat. En avis kan skrive om elever som ikke spiser. En bedrift kan tilby seg å levere billig mot reklame. En organisasjon kan samle underskrifter. Svaret bør si hva slags makt aktøren bruker." },
    { grad: 3, sp: "Lag en saksliste med fem saker til neste møte i elevrådet. Lag så en ny rekkefølge der den viktigste saken helt sikkert *ikke* blir behandlet. Hva har du lært om møteledere?", svar: "I den første lista står det viktigste først, med tid til hver sak. I den andre kommer det viktigste sist, etter noe alle har en mening om. Lærdommen er at rekkefølge og tid er makt, og at medlemmene bør få se og endre lista før møtet." },
    { grad: 4, sp: "Et selskap sier: «Vi støtter en aldersgrense, men foreldrene bør ha ansvaret for å kontrollere den.» Bruk de fire maktspørsmålene på utsagnet.", svar: "Hva: en grense uten at selskapet selv må kontrollere. Makt: det lager produktet og sitter på data om alder og bruk. Tjener på det: slipper kostnader og mister færre brukere. Ikke i rommet: foreldre som ikke har tid eller kunnskap, og barna selv. Utsagnet kan likevel ha noe for seg, for foreldre kjenner barna sine best." },
    { grad: 5, sp: "«Internettselskapene har i dag mer makt enn den norske staten.» Drøft påstanden med de tre slagene makt fra figuren. Hvor har staten mest, og hvor har selskapene mest?", svar: "Avgjøre: Staten har mest, for den lager lover, krever skatt og kan gi bøter. Dagsorden: Selskapene styrer mye av hva folk får se, men redaksjoner og politikere setter også saker på kartet. Forme tankene: Begge gjør det, staten blant annet gjennom skolen, selskapene gjennom hva som virker normalt på nettet. Et godt svar tar med at en liten stat er svakere enn mange stater sammen, som i EU." }
  ] },
  /* ---------- 3C ---------- */
  { navn: "Klistremerket på gulvet", km: "KM14712 KM14716 KM14715", inn: [
    { f: K.ting(13), t: "Ting 13: et klistremerke fra 2020.", side: true },
    `Det var rundt, og det satt på gulvet i hver eneste butikk: *Hold avstand*. Det finnes sikkert ett igjen der du handler, halvt slitt bort. Født i 2011 var du åtte eller ni år da det ble satt opp. Mottakeren vil tro at det var en lek.

    Torsdag 12. mars 2020 sto statsminister Erna Solberg fram og sa: «I dag kommer regjeringen med de sterkeste og mest inngripende tiltakene vi har hatt i Norge i fredstid.» Skoler, barnehager og svømmehaller ble stengt. Frisører fikk ikke arbeide. En **pandemi**, en sykdom som sprer seg over store deler av verden, hadde nådd Norge.

    Noen dager senere var det forbudt å overnatte på sin egen hytte i en annen kommune.`,
    `### Når det haster
    I vanlige tider tar en lov måneder. Forslaget sendes ut så alle kan si sin mening, fagfolk uttaler seg, og Stortinget behandler det to ganger. Det er tregt med vilje.

    18. mars 2020 ba regjeringen om noe uvanlig: en **fullmaktslov** som lot den lage regler på Stortingets vegne, nesten uten grenser, i seks måneder. Jurister slo alarm samme dag. Få trodde at regjeringen ville misbruke makten. De spurte hva den neste regjeringen kunne gjøre, hvis dette ble normalt.

    Stortinget vedtok loven, men gjorde den mindre. Den skulle vare i én måned, bare gjelde bestemte lover, og en tredel av representantene kunne stoppe en regel. Allerede den første uken brukte et mindretall denne retten og stoppet deler av fem forskrifter.`,
    { regel: "Et folkestyre i krise kan ikke la være å handle. Men det kan stille fire krav:\n- **Lov:** Finnes det en regel som gir lov til dette?\n- **Nødvendig:** Virker det, og finnes det noe mildere?\n- **Tid:** Når tar det slutt?\n- **Kontroll:** Hvem kan stoppe det?\n\nKravene er de samme for en pandemi, et terrorangrep og en krig.", navn: "Fire krav til unntak" },
    `### Hvordan gikk det?
    Regjeringen satte ned en kommisjon som gransket den mens pandemien ennå pågikk. I april 2021 kom den første rapporten. Der sto det at håndteringen alt i alt hadde vært god. Norge hadde hatt få dødsfall og lite nedstengning sammenlignet med de fleste andre land i Europa, og folk hadde hatt høy **tillit** til myndighetene.

    Så kom kritikken. Myndighetene hadde visst i årevis at en pandemi var den mest sannsynlige krisen. «Likevel var de ikke forberedt», skrev kommisjonen. Det var riktig å stenge 12. mars, men beslutningen var dårlig utredet, og ingen hadde skrevet ned om den fulgte Grunnloven. Barn og unge bar en stor del av byrden, enda de var minst utsatt for sykdommen.

    I Norge ble 459 dødsfall knyttet til covid-19 i 2020, og 979 i 2021. I hele verden er over sju millioner dødsfall meldt inn til Verdens helseorganisasjon. Det virkelige tallet er mye høyere.`,
    { eks: "Var det riktig å holde skolene stengt våren 2020? Bruk de fire kravene, og husk hva de visste *da*.", los: ["*Lov:* Smittevernloven gir adgang til å stenge skoler.", "*Nødvendig:* 12. mars visste ingen hvor mye barn smittet. Sykehusene i Italia var overfylt. Å stenge var å være på den sikre siden. Noen uker senere tydet mer på at barn smittet lite, og de yngste fikk komme tilbake fra slutten av april.", "*Tid:* Stengningen varte i seks til åtte uker for de fleste. Senere stenginger rammet særlig ungdom og de store byene.", "*Kontroll:* Vedtaket ble gjort raskt og lite skriftlig, så det var vanskelig å etterprøve.", "*For hvem var det verst?* Barn med det vanskelig hjemme mistet et trygt sted. Det var ikke synlig i smittetallene.", "*Konklusjon:* Man kan mene at den første stengningen var forsvarlig, og samtidig at skolene burde ha åpnet før eller blitt skjermet mer senere. Å dømme med det vi vet i dag, er lett. Det er ikke det samme som å forstå valget."] },
    `### Lov, regel og norm
    På noen uker lærte fem millioner mennesker nye regler. Noen var **lover** med straff. Den som brøt karantenen, kunne få 20 000 kroner i bot. Andre var råd uten straff, som å holde en meter avstand. Og noen ble **normer** ingen hadde vedtatt: Det ble uhøflig å håndhilse.

    Regler virker bare når folk synes de er rettferdige. I 2021 fikk statsministeren selv en bot på 20 000 kroner fordi familien hennes hadde vært for mange til bords. Noen mente at det viste at ingen er hevet over loven. Andre mente at tilliten fikk en sprekk. Begge deler kan være sant.`,
    { tab: [["Når en regel brytes", "Kort sikt", "Lang sikt"], ["For den enkelte", "Bot, skam eller ingenting", "Merke på rullebladet, tapt tillit fra venner"], ["For samfunnet", "Smitte, uro, arbeid for politiet", "Færre følger regler når de tror at andre ikke gjør det"], ["Når *staten* bryter den", "Noen mister en rettighet", "Folk tror ikke på neste beskjed"]], t: "Brudd på regler har følger i flere lag. Den siste raden glemmes ofte." },
    { tenk: "Kommisjonen skrev at tillit var en viktig grunn til at det gikk bra. Hvordan får en stat tillit *før* en krise?", svar: "Ved å holde det den lover, fortelle når den tar feil, behandle folk likt og la andre kontrollere den. Tillit kan ikke lages samme dag som den trengs. Den bygges i alle de små møtene folk har med lege, skole, skattekontor og politi." }
  ], oppg: [
    { grad: 1, sp: "Er dette en *lov med straff*, et *råd* eller en *norm*? a) bryte karantenen b) holde en meter avstand c) ikke håndhilse på besøk d) overnatte på hytta i en annen kommune våren 2020", svar: "a) Lov med straff. b) Råd. c) Norm. d) Lov med straff, mens forbudet gjaldt." },
    { grad: 2, sp: "Hvilke tre endringer gjorde Stortinget i fullmaktsloven, og hva skulle hver av dem hindre?", svar: "Kortere tid (én måned) hindret at unntaket ble normalt. Færre lover hindret at regjeringen kunne endre hva som helst. At en tredel kunne stoppe en regel, ga mindretallet kontroll når regjeringen hadde mye makt." },
    { grad: 3, sp: "Intervju noen om våren 2020: Hva husker du best, hva savnet du, og hva tror du folk har glemt? Skriv svarene som tre setninger til Mottakeren.", svar: "Et godt svar er konkret: en lyd, et sted, en regel, en person. «Mormor sto i vinduet, og vi sto på plenen» sier mer enn «det var rart». Skriv hvem som husker, og hvor gammel vedkommende var." },
    { grad: 4, sp: "Et land får en ny farlig sykdom. Regjeringen vil at alle skal ha en app som viser hvor de har vært, i to år. Bruk de fire kravene, og skriv et svar til regjeringen.", svar: "Lov: Det må stå i en lov, og folk må vite hva som lagres. Nødvendig: Kan en frivillig app eller anonyme data gjøre samme nytte? Tid: To år er lenge. Hver måned bør Stortinget måtte si ja på nytt. Kontroll: Datatilsynet må kunne se inn og stoppe den. Norge stanset sin egen første smitteapp sommeren 2020 etter kritikk av at den samlet for mye." },
    { grad: 5, sp: "Hvem hadde *makt* i Norge våren 2020? Bruk minst fire aktører fra tabellen i 3B, og begrunn hvem du mener hadde mer enn vanlig, og hvem som hadde mindre.", svar: "Mer: regjeringen, fagfolkene i helsedirektoratet og folkehelseinstituttet, og dem som styrte sykehusene. Mindre: Stortinget de første dagene, domstolene, små bedrifter og folk flest, særlig barn. Mediene fikk stor oppmerksomhet, men hadde problemer med å stille kritiske spørsmål i starten. Et godt svar viser at makten flyttet seg tilbake, og hvorfor." }
  ] },
  /* ---------- 3D ---------- */
  { navn: "212 kommentarer", ferd: ["sf10-debatt"], km: "KM14713", antall: [1, 1, 1, 1, 0], inn: [
    { f: K.ting(14), t: "Ting 14: et bilde av en kommentartråd.", side: true },
    `Kommunen har foreslått å legge ned en badeplass. Under saken på nettet står det 212 kommentarer. «Folk er rasende», skriver avisen neste dag.

    Så teller noen etter.`,
    { f: traad(), t: "Hvem skrev kommentarene om badeplassen? Eksemplet er laget for øving, men mønsteret er vanlig: Få skriver mye, og de fleste skriver ingenting." },
    `Tre personer har skrevet 140 av dem. 51 har skrevet noe i det hele tatt. 9000 har lest. Hva de 9000 mener, står ikke noe sted.

    I *Samfunnsfag 9* så du hvordan en **algoritme** velger ut det som får folk til å bli værende. Her er neste spørsmål: Hva gjør det med *samtalen*?

    ### Rommet former det som blir sagt
    I et møterom må du se den du svarer. På nettet er det andre regler, og de er bygd inn:`,
    { tab: [["Slik er rommet", "Slik blir samtalen"], ["Korte videoer med tall under", "Det som er morsomt eller sint, slår det som er nøyaktig"], ["Kommentarfelt uten navn", "Flere tør. Flere er også stygge"], ["Lukket gruppe", "Trygt å spørre, men få retter feil"], ["Avis med redaktør", "Roligere. Noen har ansvar og sletter"], ["KI-robot som svarer", "Vennlig, rask og skråsikker, også når den tar feil"]], t: "Fem digitale rom. Ingen av dem er bare bra eller bare dårlige." },
    `### Ung på nettet i 2026
    Medietilsynet spurte 1750 barn og unge i 2026. 69 prosent av dem mellom 13 og 18 år hadde sett nyheter de mistenkte var falske, det siste halve året. I 2024 var det 66. Oftest skjedde det i sosiale medier.

    Hva gjorde de da? En tredel gjorde ingenting. En tredel søkte på nettet. En firedel spurte noen de stoler på. 24 prosent sammenlignet med andre kilder, og 6 prosent brukte en faktasjekk.

    De fleste gjør altså noe, og det er bra. Men se på den største enkeltgruppen. Den som ikke gjør noe, blir ikke nødvendigvis lurt. Hen blir bare litt mer usikker på alt. Det er også en virkning, og noen er ute etter akkurat den.`,
    `### Når bilder ikke er bevis
    **Desinformasjon** er falsk informasjon som spres med vilje for å villede. Kunstig intelligens, **KI**, har gjort den billig. En **deepfake** er et bilde, en video eller en lyd der noen ser ut til å si eller gjøre noe de aldri har gjort. Det krevde et filmstudio for tjue år siden. Nå kan det gjøres på en telefon.

    Det har en bakside som er lett å overse. Når alle vet at bilder kan være falske, kan den som er tatt på fersk gjerning, si at *det ekte* bildet er laget av KI. Forskere kaller det løgnerens gevinst.

    Siden august 2026 krever EU at deepfakes skal merkes. Norge har planlagt en egen lov, men per desember 2026 er den ikke vedtatt. Merking hjelper mot dem som følger reglene.`,
    { eks: "I november 2024 vant en nesten ukjent kandidat første runde av presidentvalget i Romania etter en stor kampanje på TikTok. 6. desember opphevet landets forfatningsdomstol valget. Var det riktig?", los: ["*Hva skjedde:* Etterretningen mente at tusenvis av kontoer var styrt samlet, trolig med hjelp fra Russland. Valget ble holdt på nytt i mai 2025, og kandidaten fikk ikke stille.", "*For å oppheve:* Et valg der velgerne er blitt lurt i det skjulte, er ikke fritt. Å la det stå ville ha belønnet jukset.", "*Mot å oppheve:* Folk hadde stemt selv, i ekte bokser. Når dommere kan stryke et valg på grunn av noe på nettet, hvem hindrer at det blir gjort neste gang noen ikke liker resultatet?", "*Hva trenger vi å vite?* Hvor sterke bevisene var, og om de ble vist fram. Mange kritiserte at det gikk raskt.", "*Konklusjon:* Begge sider forsvarte demokratiet, slik de så det. Den som vil verne et valg, må gjøre jobben *før* folk stemmer."] },
    `### Hva er lov å si?
    I Grunnloven § 100 står det: «Frimodige ytringer om statsstyret og hvilken som helst annen gjenstand er tillatt for enhver.» **Ytringsfriheten** verner også det som er dumt, sårende og feil. Uten den kunne ingen si fra når de som bestemmer, tar feil.

    Men den har grenser. Det er straffbart å true noen, og å komme med **hatefulle ytringer** offentlig om noen på grunn av hudfarge, religion, funksjonsnedsettelse, kjønnsuttrykk eller hvem de er glad i. Å dele andres private bilder er heller ikke lov.

    Mellom det du *har lov til*, og det du *bør*, er det et stort rom. Det er der de fleste av oss oppholder oss. Den som blir hetset ut av debatten, har også mistet noe av ytringsfriheten sin, uten at noen brøt loven.`,
    { feil: "«Du er sikkert betalt av kommunen. Folk som deg burde holde kjeft om ting dere ikke har greie på.»", rett: "«Jeg er uenig. Du skriver at badeplassen er dyr i drift, men tallene gjelder begge plassene til sammen. Hva koster den ene?»" },
    `Pass på **stråmannen**. Det er å gjøre meningen til den andre dummere enn den er, og så angripe den: «Så du synes det er greit at barn drukner?» Det er lett å vinne over noe ingen har sagt. Den som leser, merker det.`,
    { regel: "Slik svarer du så noen kan ha nytte av det:\n- Gjenta det beste de sa.\n- Svar på **saken**, ikke på hvem de er.\n- Kom med noe nytt: et tall, et eksempel, et spørsmål.\n- Si hva som kunne få deg til å skifte mening.\n- La det siste ordet være deres, hvis du merker at du skriver for å vinne.\n\nHusk de 9000 som leser. Det er dem du skriver til.", navn: "Å svare" },
    `### Til kapselen
    Hvem bestemte, og hva gjorde dere når de tok feil? Se på de fire tingene. Hvilken viser det best?`,
    { tab: [["Ting", "Forteller", "Skjuler"], ["3A Stemmeseddelen", "At alle hadde én stemme hver", "Alt som ble bestemt mellom valgene"], ["3B Sakslista", "Hva noen syntes var viktig", "Det som aldri kom med"], ["3C Klistremerket", "At vi kunne endre oss på en uke", "Hvor ensomt det var"], ["3D Tråden", "Hva noen få ropte", "Hva de 9000 tenkte"]], t: "Velg høyst to. Legg gjerne ved en lapp om det som er skjult." }
  ], oppg: [
    { grad: 1, sp: "Hvor mange prosent av 13–18-åringene hadde sett nyheter de mistenkte var falske? Hva gjorde de vanligst, og hva gjorde de sjeldnest?", svar: "69 prosent. Vanligst var å ikke gjøre noe eller å søke på nettet, omtrent en tredel hver. Sjeldnest var å bruke en faktasjekk, 6 prosent." },
    { grad: 2, sp: "«Folk er rasende», skrev avisen. Skriv en ny overskrift som passer med tallene i diagrammet.", svar: "For eksempel: «Tre personer står bak de fleste kommentarene om badeplassen» eller «Få skriver, mange leser: Vi vet ikke hva folk mener om badeplassen»." },
    { grad: 3, sp: "Skriv om kommentaren «Ungdommen i dag gidder ingenting» til et innlegg det går an å svare på. Skriv så svaret.", svar: "For eksempel: «Idrettslaget får ikke nok frivillige under 18 år. Hvorfor?» Svar: «Vi er seks fra klassen som gjerne tar kiosken, men vaktlisten ligger bare på en foreldregruppe. Kan vi få være med i den?» Innlegget peker på noe konkret, og svaret kommer med en opplysning og et forslag." },
    { grad: 4, sp: "Lag to versjoner av samme sak: kommunen vil åpne en ny sykkelvei. Den ene skal få flest mulig til å reagere. Den andre skal få flest mulig til å forstå. Hva har du valgt bort i hver av dem?", svar: "Den første har gjerne én følelse, én skyldig og et utrop: «Nå stjeler de parkeringen din». Der mangler tall, grunner og det andre synet. Den andre sier hva som skal bygges, hva det koster, hvem som er for og imot, og når det avgjøres. Der mangler det som får folk til å stoppe opp. Et sterkt svar foreslår hvordan man kan få til litt av begge." },
    { grad: 5, sp: "Bør kommentarfelt kreve fullt navn? Drøft for tre ulike personer: en ungdom som vil fortelle om mobbing, en ordfører som får hatmeldinger, og en forsker som vil forstå hva folk mener.", svar: "Ungdommen kan trenge å være anonym for å tørre. Ordføreren kan få færre hatmeldinger hvis folk må stå fram, men mange skriver stygt også med navn. Forskeren vil gjerne vite om 212 kommentarer kommer fra 212 personer. En løsning kan være at redaksjonen kjenner navnet, men at leserne ikke ser det. Et godt svar viser at samme regel virker ulikt på ulike folk." },
    { grad: 3, sp: "**Test deg selv.** Svar uten å bla, og sjekk i fasiten: a) Hva er en mindretallsregjering? b) Hvorfor blir velferden vanskeligere å betale framover? c) Hva er dagsorden? d) Nevn to av de fire kravene til unntak. e) Hva er løgnerens gevinst?", svar: "a) En regjering som ikke har flertall på Stortinget alene og må finne støtte hos andre. b) Det blir flere eldre og færre i arbeid per person som trenger hjelp. c) Det som blir tatt opp og snakket om. d) To av disse: lov, nødvendig, tid, kontroll. e) At den som er tatt på ekte, kan skylde på at bildet er laget med KI." }
  ] }
  ],
  sam: ["169 mandater deles ut etter stemmene i hvert distrikt, og utjevningsmandatene retter på det grove. 85 gir flertall.", "Politisk uenighet kan gjelde fakta, hva som virker, eller hva som er viktigst. Bare det siste må avgjøres ved valg.", "Makt er å avgjøre, å sette dagsorden og å forme det folk tar for gitt. Spør hvem som ikke er i rommet.", "En interesse er ikke en løgn, men du må kjenne til den.", "I en krise må tiltak ha hjemmel i lov, være nødvendige, ha en slutt og kunne stoppes.", "Formen på det digitale rommet former debatten. Få skriver, mange leser. Svar på saken."],
  samf: K.sjekkliste("Hvem har makt i saken?", ["Hvem avgjør til slutt?", "Hvem har satt saken på lista?", "Hva tar alle for gitt?", "Hvem tjener på hvert utfall?", "Hvem er ikke i rommet?"])
}
]];
}
