/* Norsk VG3, kapittel 3: nyromantikk, lyrikk og tese (l13-nyromantikk, l13-lyrikk, s13-tese). Se merknaden øverst i norsk-13.js. */
{
const { BLA13, OKER13, ROD13, GRO13, LIL13, GRA13, SV13, nn, p13, r13, c13, t13, ark13, merk13, kjede13, manus13, tid13, dor13, dorkort13 } = BOKER["norsk-13"].v;

const KRAV13 = [`Ho ligg um Nott i Benken sin
og lyer paa den tunge Vind,
som læt og græt um Stova.
Og Timar sig so smaatt um Senn.
Ho frys og skjelv og stundom brenn,
og aldri fær ho sova.

Som so ho ligg der mod og ør,
det bankar hardt paa Ute-Dør,
og henne just det varar.
Ho upp og ut og kring seg ser.
Er Folk paa Veg i slikt eit Ver?
– Ho spør, men ingen svarar.

Tri Gonger slik ho fara maa;
men inkje Liv der er aa sjaa.
Daa maa ho ottast Faare.
Ho breier seg i Benken ned,
og so med Munnen att ho bed
tri Gonger Fadervaare.

Som der ho ligg i Sveitelaug,
paa Golve blaanar fram ein Draug,
som upp av Jordi skoten.
Han stend og stirer still og kvit.
So hinkar han aat Sengi hit;
tungt dreg han eine Foten.`, `Av Rædsla naami ligg ho kald
og kjenner seg i Daudmanns Vald,
og Halsen inn seg snører.
Den daude med sin valne Arm
famlar seg inn aat strøypte Barm
og ved det Beinbrôt rører.

«D’er mitt, d’er mitt,» han mullar haas;
«du braut den sterke Vigsle-Laas
og stal mi Kneskjel-Spilra;
kom att, kom att, legg Beine ned;
fyrr fær eg ei i Jordi Fred,
men maa som Dauding vildra.»

Han kverv, og smaatt ho vaknar or
og graatande hjaa Gamlemor
i Storeseng seg gøymer.
Til henne alt ho seia maa.
Daa finn ho Ro, daa ser ho Raad.
Og snart i Svevn ho drøymer.

Men ute Vinden strøymer.`];
// Rytmen i en strofe: trykktunge stavelser som fylte sirkler
const takt13 = (() => { const L = [["Som", "so", "ho", "ligg", "der", "mod", "og", "ør", "", "a"], ["det", "ban", "kar", "hardt", "paa", "U", "te-", "Dør", "", "a"], ["og", "hen", "ne", "just", "det", "va", "rar", "", "", "b"]]; return ark13(640, 216, L.map((l, i) => { const y = 34 + i * 62; return l.slice(0, 9).map((s, j) => s ? c13(44 + j * 64, y, 9, j % 2 ? ROD13 : "none", `stroke="${j % 2 ? ROD13 : GRA13}" stroke-width="2.5"`) + t13(44 + j * 64, y + 32, s, { s: 19, v: j % 2 ? 700 : 500 }) : "").join("") + t13(610, y + 32, l[9], { s: 20, v: 700, f: BLA13 }); }).join(""), "Rytmen i tre verselinjer fra Kravsmannen. Annenhver stavelse er trykktung. De to første linjene har fire trykk og rimer, den tredje har tre trykk.", 620); })();

(BOKER["norsk-13"].mer = [...(BOKER["norsk-13"].mer || []), () => [{ navn: "Det banker", f: dor13(3), laer: ["å forklare hva som skjedde med litteraturen rundt 1890", "å analysere rim, rytme, bilder og komposisjon i dikt", "å formulere en tese som andre kan være uenige i", "å ta en innvending på alvor og svare på den"],
  inn: [`Byggmester Halvard Solness er den fremste i sitt fag. Han har arbeidet seg opp fra ingenting, og han holder de unge på kontoret nede så godt han kan. En kveld forklarer han doktor Herdal hvorfor.`,
    { f: manus13([["SOLNESS", "Omslaget kommer. Jeg aner det. Og jeg føler, at det nærmer sig. En eller anden gi’r sig til at kræve: træd tilbage for mig! Og så stormer alle de andre efter og truer og skriger: gi’ plads, – gi’ plads, – gi’ plads! Jo, pas De bare på, doktor. Engang kommer ungdommen her og banker på døren –"], ["DOKTOR HERDAL", "(lér) Nå, herregud, hvad så?"], ["SOLNESS", "Hvad så? Jo, så er det slut med bygmester Solness."], ["", "Det banker på døren til venstre."], ["SOLNESS", "(farer sammen) Hvad er det? Hørte De noget?"]]), t: "Henrik Ibsen: Bygmester Solness (1892), første akt.", stor: true },
    `Inn kommer Hilde Wangel, en ung kvinne med ryggsekk og bergstokk. Publikum ler, og de fryser litt. Er hun ungdommen? Har hun hørt på døra? Eller har Solness på en eller annen måte bedt henne komme? Han tror selv at tankene hans kan få ting til å skje.

I *Et dukkehjem* kunne alle dører forklares. Her er det en som banker akkurat når ordet blir sagt, og stykket gir oss aldri noen grunn. Det er gått tretten år, og Ibsen skriver om noe annet.`,
    { f: dorkort13(3, "Døra til tegnekontoret", [["Verket", "*Bygmester Solness* (1892)"], ["Vil gjennom", "ungdommen, inn"], ["Nøkkelen", "Solness: «Derfor så har jeg låset og stængt mig inde.»"], ["Du står", "inne, sammen med ham som er redd"]]), t: "Det tredje dørkortet." }],
  del: [
    { navn: "Lukkede riker", ferd: ["l13-nyromantikk"], km: "KM14237", inn: [
      `Rundt 1890 var mange forfattere trøtte av problemer under debatt. Kvinnesaken, skolen og kirka var diskutert i tjue år. Mennesket selv var blitt borte, mente de. I bøkene fantes det bare *typer*: den ærgjerrige advokaten, den undertrykte kona, den falske presten.

Knut Hamsun (1859–1952) var 31 år og hadde nettopp gitt ut *Sult*. I 1890 skrev han en artikkel som er blitt stående som et program for den nye litteraturen.`,
      { les: "Fra «Fra det ubevidste Sjæleliv»", tekst: `Hvad om nu Literaturen i det hele taget begyndte at beskæftige sig lidt mere med sjælelige Tilstande, end med Forlovelser og Baller og Landture og Ulykkeshændelser som saadanne? […] Vi fik erfare lidt om de hemmelige Bevægelser, som bedrives upaaagtet paa de afsides Steder i Sjælen, den Fornemmelsernes uberegnelige Uorden, det delikate Fantasiliv holdt under Luppen, disse Tankens og Følelsens Vandringer i det blaa, skridtløse, sporløse Rejser med Hjærnen og Hjærtet, sælsomme Nervevirksomheder, Blodets Hvisken, Benpibernes Bøn, hele det ubevidste Sjæleliv.`, av: "Knut Hamsun i tidsskriftet Samtiden, 1890" },
      `Se hva han gjør med språket i den siste setningen. Den er 52 ord lang og går fra det forståelige («Bevægelser») til det umulige («Benpibernes Bøn»). Han viser det han ber om.

Et annet sted i artikkelen skriver han om en «Stirren ind i lukkede Riger, der slaaes op». Det er et bilde på hele programmet: Dørene som skal åpnes, er inne i mennesket.

### Et nytt syn på mennesket

Retningen kalles *nyromantikken*, og noen kaller den symbolisme eller 1890-årene. Den tok opp noe fra romantikken: naturen, folketroen, lengselen, dikteren som ser mer enn andre. Men den gamle troen på en høyere harmoni var borte. Naturen svarer fortsatt på stemningen i mennesket, men svaret er like urolig som spørsmålet.`,
      { tab: [["Realismen spør", "Nyromantikken spør"], ["Hva gjør samfunnet med oss?", "Hva foregår i oss uten at vi vet det?"], ["Hva burde vært annerledes?", "Hvordan kjennes dette?"], ["Handlingen er ytre: brev, penger, lover.", "Handlingen er indre: stemninger, nerver, drømmer."], ["Personene kan forklares.", "Personene er gåter, også for seg selv."], ["Naturen er et sted.", "Naturen er et speil eller en makt."]], t: "To måter å undre seg på." },
      { f: tid13(1889, 1899, [[1890, "1890|Sult|Hedda Gabler", ROD13, 1], [1891, "1891|Trætte Mænd", OKER13, -1, 8], [1892, "1892|Mysterier|Solness", ROD13, 1, 6], [1893, "1893|Digte", GRO13, -1], [1894, "1894|Pan", ROD13, 1], [1895, "1895|Haugtussa|Flaggermusvinger", OKER13, -1, 14], [1898, "1898|Victoria", ROD13, 1]], { alt: "Tidslinje 1890 til 1898: Sult og Hedda Gabler 1890, Trætte Mænd 1891, Mysterier og Bygmester Solness 1892, Obstfelders Digte 1893, Pan 1894, Haugtussa og Flaggermusvinger 1895, Victoria 1898.", h: 212, m: 104 }), t: "Ni år. Sterke bøker kom tett." },
      `### Seks bøker å kjenne

*Hedda Gabler* (Ibsen, 1890) er en generalsdatter som har giftet seg med en mann hun kjeder seg med. Hun får andre til å handle og brenner et manuskript i ovnen. Hun kan ikke forklare hvorfor.

*Trætte Mænd* (Arne Garborg, 1891) er formet som en dagbok. Gabriel Gram er en dannet, ironisk ungkar som har mistet troen på alt, også på vitenskapen.

*Mysterier* (Hamsun, 1892) handler om Nagel, en fremmed i gul dress som kommer til en småby, lyver, gir bort penger og motsier seg selv. Romanen gir ingen fasit.

*Pan* (Hamsun, 1894) er løytnant Glahns fortelling om en sommer i Nordland. Skogen kjennes sikrere for ham enn menneskene gjør.

*Haugtussa* (Garborg, 1895) er en diktsyklus på nynorsk om Veslemøy, som er *synsk*. Hun ser de underjordiske. Vi skal lese ett av diktene i neste del.

*Flaggermusvinger* (Hans E. Kinck, 1895) har undertittelen «Eventyr vestfra». Novellene følger folk på Vestlandet med drifter og drømmer som bygda ikke har ord for.

*Victoria* (Hamsun, 1898) er en kjærlighetsroman om møllersønnen Johannes og Victoria på Slottet. Klasseskillet er der fortsatt, men fortalt som stemning.`,
      { feil: `«Solness er nyromantisk fordi det handler om kjærlighet.»`, rett: `«Solness har nyromantiske trekk fordi det viktigste foregår i ham: en frykt han ikke kan forklare, og en tro på at tanken kan kalle på noen.» *Romantisk* i betydningen *kjærlighet* og *romantikken* som litterær retning er to forskjellige ord.` },
      `### Verken eller

De fleste verkene fra 1890-årene har mer enn én side. *Sult* har realistiske detaljer om pantelånere og leie, og samtidig et jeg som skifter humør fra setning til setning. *Hedda Gabler* er skrevet med samme teknikk som *Et dukkehjem*. En retning er en merkelapp som andre har satt på etterpå. Du bruker den for å se noe tydeligere. Når merkelappen skjuler noe, sier du fra om det.

*Sult* blir også ofte kalt en forløper for *modernismen*, fordi jeget er oppløst og byen fremmed. Det kommer vi til i kapittel 5. Der skal vi også snakke om hva Hamsun mente og gjorde seinere i livet.` ],
      oppg: [
        { grad: 1, sp: `Hva vil Hamsun at litteraturen skal handle mindre om, og hva vil han ha mer av?`, svar: `Mindre om ytre hendelser som forlovelser, ball og ulykker. Mer om det som skjer i sinnet uten at vi er klar over det.` },
        { grad: 3, sp: `«Der er noget underligt over hende», kunne det ha stått i begge retningene. Forklar hvordan en realist og en nyromantiker trolig ville ha fortsatt.`, svar: `En realist ville vist hva det underlige kommer av: økonomi, oppdragelse, noe hun skjuler. En nyromantiker ville latt det bli stående, eller gått inn i det, for eksempel med en drøm eller en stemning i naturen.` },
        { grad: 4, sp: `Kielland kunne ha skrevet om Hilde, og Ibsen gjorde det. Drøft om scenen der det banker på, er realistisk, nyromantisk eller begge deler. Bruk to belegg.`, svar: `Realistisk: Rommet er et vanlig kontor, språket er dagligdags, og Hilde har en naturlig grunn til å komme (hun traff legen på fjellet og kona på et sanatorium). Nyromantisk: Hun kommer på et ord, og Solness tror at tanker virker. Beste svar er begge deler: Det uforklarlige virker sterkere fordi alt rundt er så vanlig.` },
        { grad: 5, sp: `Hamsun lager i 1890 et program ved å gjøre narr av det som er skrevet før. Skriv et slikt program på 150–200 ord for litteraturen i dag. Hva finnes det for mye av, og hvilket lukket rike skal åpnes?`, svar: `Programmet bør ha en motstander (noe du mener det er for mye av), et forslag og minst én setning der språket gjør det du ber om, slik Hamsuns siste setning gjør. Vurder til slutt: Ville du selv ha orket å lese det du etterlyser?` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Kravsmannen", ferd: ["l13-lyrikk"], km: "KM14237", inn: [
      `Veslemøy er ung og syk av sorg. Søsteren er død, og Veslemøy har begynt å se ting andre ikke ser. For å verne seg har hun tatt med seg en knokkel fra kirkegården og bærer den ved brystet. Denne natta har hun ligget lenge våken.

Diktet er på landsmålet i den tidas rettskriving. Les det høyt, helst to ganger. Første gang skal du bare følge rytmen.`,
      { les: "Kravsmannen", dikt: true, tekst: KRAV13[0], av: "Arne Garborg: Haugtussa (1895)" },
      { les: "Kravsmannen, fortsettelsen", dikt: true, tekst: KRAV13[1], av: "Etter utgaven på bokselskap.no" },
      `*Benk* er her en veggfast seng. *Mod*: matt. *Varar*: varsler. *Naami*: lammet. *Valne*: numne. *Strøypte*: sammensnørte. *Mullar*: mumler. *Vigsle-laas*: vernet som ligger i at jorda er vigslet. *Kneskjel-spilra*: splinten av kneskjellet. *Vildra*: vandre vill. *Kverv*: forsvinner.

### Form du kan høre

Hver *strofe* har seks linjer med rimmønsteret aabccb. To linjer på rad med fire trykk driver fortellingen framover, og så kommer en kortere linje med tre trykk som bremser: «og aldri fær ho sova», «Ho spør, men ingen svarar».`,
      { f: takt13, t: "Trykktunge stavelser er fylte. Annenhver stavelse er trykktung hele veien, som skritt eller hjerteslag." },
      `Den jevne rytmen kalles *jambisk*: svak, sterk, svak, sterk. Her passer den til innholdet, for det banker i den. Se på linja «kom att, kom att, legg Beine ned». Gjentakelsen gjør at vi hører daudingen.

Rimene er helt regelmessige, og slik er det også i mange gamle folkeviser. Garborg låner formen, og med den følger det en forventning: I viser møter mennesker makter de ikke rår over. *Tre* går også igjen, slik det gjør i eventyr. Hun går ut tre ganger, og hun ber Fadervår tre ganger.

### Bilder og bevegelse

Følg hvor alt kommer fra. Vinden er utenfor. Det banker på *Ute-Dør*. Hun går ut og ser, og det er ingen der. Daudingen kommer ikke gjennom døra i det hele tatt. Han «blaanar fram» på golvet, «som upp av Jordi skoten». Så går han «aat Sengi», og handa hans når «inn aat» brystet. Diktet beveger seg innover hele veien, helt til det rører ved det hun har gjemt.

Til slutt er det noe annet som åpner seg: Hun forteller alt til Gamlemor.`,
      { tab: [["Lag", "Spør"], ["Lyd", "Rim, rytme, gjentakelser: Hva hører du, og hvor blir mønsteret brutt?"], ["Oppbygning", "Strofer, vendepunkt, siste linje: Hva har endret seg?"], ["Bilder", "Metafor, besjeling, symbol: Hva blir noe annet enn seg selv?"], ["Jeg og du", "Hvem snakker, til hvem og fra hvor?"], ["Det usagte", "Tomme linjer, pauser, det som ikke forklares"]], t: "Fem lag i et dikt. Du skal ikke bruke alle hver gang." },
      `### Når formen slippes løs

Bare to år før *Haugtussa* kom, ga Sigbjørn Obstfelder (1866–1900) ut *Digte* (1893). Han slapp både rim og fast rytme.`,
      { les: "Kan speilet tale?", dikt: true, tekst: `Kan speilet tale?

Speilet kan tale!

Speilet skal se paa dig hver morgen,
forskende,
se paa dig med det dybe, kloge øie,
– dit eget!
hilse dig med det varme, det mørkeblaa øie:
Er du ren?
Er du tro?`, av: "Sigbjørn Obstfelder: Digte (1893)" },
      `Dette er *frie vers*. Uten rim må noe annet holde diktet sammen. Her er det gjentakelsen av «se paa dig» og linjelengden. Det ene ordet «forskende» får en hel linje, og vi stanser under blikket. Spørsmålene til slutt er korte og like. Speilet er *besjelet*, men øyet er «dit eget». Hvem er det da som spør?

Gjennom 1900-tallet ble de frie versene det vanlige, og diktene fikk færre ord, dristigere bilder og flere hull. Metoden din er den samme for alle: Begynn med det du hører og ser, og spør hva det gjør. Et dikt i dag kan være skrevet for å framføres, og da er pausene en del av teksten. Et *visuelt dikt* må både leses og ses på.` ],
      oppg: [
        { grad: 2, sp: `Hva vil daudingen ha, og hva er det Veslemøy har gjort? Vis til en strofe.`, svar: `Han vil ha tilbake en splint av kneskjellet sitt, som hun har tatt fra kirkegården. Det står i strofen der han snakker: «stal mi Kneskjel-Spilra», «legg Beine ned». Uten den får han ikke fred i jorda.` },
        { grad: 3, sp: `Den siste linja står alene. Hva gjør det med slutten? Nevn både lyd og innhold.`, svar: `Den rimer på de to siste b-linjene (gøymer, drøymer, strøymer) og hører derfor til, men den bryter strofemønsteret. I innholdet fører «Men» oss ut igjen: Hun har fått ro, men vinden fra første strofe går fortsatt. Slutten blir trygg og urolig på samme tid.` },
        { grad: 4, sp: `Sammenlign hvordan «Kravsmannen» og «Kan speilet tale?» lar et blikk eller en stemme komme til jeget utenfra. Skriv 120–160 ord.`, svar: `Et godt svar ser at begge lar noe utenfor personen stille krav: daudingen krever knokkelen, speilet spør om hun eller han er ren og tro. I begge er det uklart om stemmen kommer utenfra. Formen skiller dem: Garborgs faste rytme bærer en lang fortelling, mens Obstfelders korte, ulike linjer gir ett øyeblikk. Speilet sier det rett ut («dit eget»), mens Garborg lar leseren oppdage det.` },
        { grad: 5, sp: `Skriv en strofe til «Kravsmannen» i samme mønster (aabccb, fire–fire–tre trykk) der Gamlemor svarer. Du kan bruke moderne nynorsk. Forklar i to setninger hva du måtte gi avkall på for å få rytmen til å gå opp.`, svar: nn(`Døme: «Å barnet mitt, legg beinet ned / der det kan kvile seg i fred, / så sit eg her og vaker. / Den som har stole seg eit vern, / får aldri lås av stål og jern / som held mot slike saker.»`) + ` Tell trykkene ved å klappe. I kommentaren kan du for eksempel si at rimet tvang fram et ord du ellers ikke ville valgt.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "En påstand å stå for", ferd: ["s13-tese"], km: "KM14239 KM14237", inn: [
      `En *tese* er hovedpåstanden i en tolkning. Den svarer på spørsmålet *hva betyr dette*, og den må kunne møte motstand. Setter du «jeg er uenig i at» foran, skal det fortsatt gi mening.`,
      { tab: [["Setning", "Hva er det?"], ["Diktet har åtte strofer og en enkelt linje.", "*Opplysning.* Ingen kan være uenig. (Tell etter. Er det riktig?)"], ["Veslemøy hører at det banker, og så kommer en dauding.", "*Handlingsreferat.*"], ["Diktet er skummelt og flott.", "*Smaksdom.* Sier noe om deg."], ["Det Veslemøy trenger vern mot, er det hun har tatt for å verne seg.", "*Tese.*"]], t: "Fire setninger om «Kravsmannen». (Opplysningen er feil. Det er sju strofer og en linje. Opplysninger kan kontrolleres.)" },
      `Teser vokser ofte fram av en *men*. «Hun går til døra tre ganger, *men* det farlige kommer opp av golvet.» «Han er redd for at ungdommen skal bryte seg inn, *men* det er han som roper *kom inn*.» Finn to observasjoner som ikke passer sammen, og spør hvorfor.

### Fra tema til tese

Mange stanser ved temaet. «Diktet handler om angst» er riktig, men det er bare en overskrift. Gå tre skritt videre:

1. *Tema:* angst.
2. *Hva sier teksten om temaet?* At angsten kommer om natta, og at den går over når hun får fortelle.
3. *Hva er det uventede?* At vernet hennes er årsaken.

Først i det tredje skrittet har du noe å skrive om. Prøv også å stryke navnet på verket fra tesen. Kan setningen like godt handle om en annen tekst, er den for vid. «Forfatteren viser at livet kan være vanskelig» passer til det meste som er skrevet siden 1850.

En tese kan endre seg mens du skriver. Finner du et sted som sier imot, er det et godt tegn: Du har lest nøye. Juster tesen, og skriv om innledningen til slutt. En leser merker om påstanden i åpningen er den samme som den du faktisk har argumentert for, og en sensor gjør det i hvert fall.

### Fire ledd

Et argument for en tolkning har fire ledd: *tese, belegg, innvending, tilsvar*. Belegg er steder i teksten. Innvendingen er det beste noen kunne si imot deg. Tilsvaret viser at tesen din tåler det, eller at den må justeres.`,
      `Prøv leddene på samtalen mellom Solness og Hilde i slutten av første akt. Da har de sittet og snakket lenge, og hun har nettopp spurt hva han har pint seg med i alle disse årene.`,
      { f: manus13([["SOLNESS", "[…] Jeg skal si’ Dem, – jeg er begyndt at bli’ så ræd, – så rasende ræd for ungdommen."], ["HILDE", "(blæser) Pyh, – er ungdommen noget at bli’ ræd for!"], ["SOLNESS", "Ja, just den. Derfor så har jeg låset og stængt mig inde. (hemmelighedsfuldt) De skal vide, at ungdommen vil komme her og dundre på døren! Bryde ind til mig!"], ["HILDE", "Så synes jeg, De skulde gå ud og lukke op for ungdommen da."], ["SOLNESS", "Lukke op?"], ["HILDE", "Ja. Så ungdommen kunde få slippe ind til Dem. Så’n med det gode."], ["SOLNESS", "Nej, nej, nej! Ungdommen, – det er gengældelsen, det, ser De. Den kommer i spidsen for omslaget. Ligesom under en ny fane."], ["HILDE", "(rejser sig, ser på ham og siger med en dirrende trækning om munden) Kan De bruge mig til noget, bygmester?"]]), t: "Bygmester Solness (1892), første akt. Gengældelse er gjengjeldelse eller hevn. En fane er et flagg folk marsjerer under." },
      { eks: `Fire ledd om Solness`, los: ["*Tese:* Solness er mindre redd for at ungdommen skal komme inn, enn for å måtte lukke opp selv.", "*Belegg:* «Derfor så har jeg låset og stængt mig inde», sier han. Når Hilde foreslår at han kan «gå ud og lukke op for ungdommen», gjentar han bare: «Lukke op?» Tanken er ny for ham.", "*Innvending:* Han snakker jo om at de vil «dundre på døren» og «bryde ind». Det høres ut som frykt for vold.", "*Tilsvar:* Men når det virkelig banker, er det han som roper «Kom ind!». Den som kommer, bryter ingenting. Volden finnes bare i hans egne ord, og det styrker tanken om at faren er noe i ham."] },
      { regel: `**En god innvending** gjelder nettopp denne tesen. «Andre kan mene noe annet» kan sies til alt. Spør: Hvilket sted i teksten passer dårligst for meg?` },
      `### En hel tolkning på nynorsk

Oppgaven var: *Tolk diktet «Kravsmannen» fra «Haugtussa» av Arne Garborg.* Svaret er skrevet for boka og er omtrent så langt som et fyldig avsnitt i en eksamensbesvarelse. Følg de fire leddene.`,
      { f: merk13(nn(`Tre gonger går Veslemøy til døra for å sjå kven som bankar, og tre gonger er det ingen der. Den ho er redd for, kjem opp av golvet. Eg les «Kravsmannen» som eit dikt om skuld: Det som plagar Veslemøy, er alt inne hos henne, og døra kan ikkje hjelpe. [1]

Rørsla i diktet går innover. Fyrst er det vinden «um Stova», så slaga på «Ute-Dør», så draugen på golvet, og til slutt handa som famlar seg «inn aat strøypte Barm». Der ligg beinsplinten ho har teke på kyrkjegarden. Ho har bore han som vern mot vonde makter, og nettopp difor kjem den daude. Han kjem ikkje for å skade henne. Han vil ha att sitt eige: «D’er mitt, d’er mitt». [2] Gjentakinga er enkel, nesten barnsleg, og ho gjer kravet vanskeleg å avvise.

Forma strammar til kring henne på same måte. To linjer på fire trykk driv oss framover, og så kjem ei kortare linje som stengjer: «og aldri fær ho sova», «og Halsen inn seg snører». [3]`), ["Opnar med ein observasjon som skurrar, og endar i ein tese.", "Belegg i rekkjefølgje. Eleven ser at draugen har rett, og då må skulda liggje ein annan stad.", "Forma blir kopla til tesen, ikkje berre nemnd."], { tittel: "Det som alt er inne" }), t: "Nynorsk elevtekst, første del. Sitatene beholder Garborgs egen skrivemåte.", stor: true },
      { f: merk13(nn(`Ein kan innvende at dette er eit dikt om overtru. Folk trudde på draugar, og Garborg gjev att det dei trudde. [1] Det er sant at han byggjer på folketru. Men han kunne ha late draugen kome gjennom døra, slik det ofte går i segner. I staden let han Veslemøy sjå etter på feil stad tre gonger. Ho leitar ute etter noko som er inne. [2]

Løysinga kjem heller ikkje frå bøna. Fadervår blir lese tre gonger, og så kjem draugen. Det som hjelper, er å seie det til nokon: «Til henne alt ho seia maa. / Daa finn ho Ro». Etter ei natt der alle rørsler har gått innover, kjem noko endeleg ut. [3]

Likevel får vinden det siste ordet. «Men ute Vinden strøymer», står det, og linja står åleine. Ho har fått fred i natt, men beinsplinten ligg der enno. Dei neste dikta i syklusen viser at krava kjem att. [4]`), ["Ei innvending som gjeld akkurat dette diktet.", "Tilsvaret: Fyrst gjev eleven motparten rett i noko, så viser han eller ho kva som er att.", "Tolkar vendepunktet, og tesen blir skarpare.", "Endar med det som ikkje går opp, og set diktet inn i verket."], { tittel: "Det som alt er inne, framhald" }), t: "Andre del. Merk at innvendingen gjør tolkningen sterkere.", stor: true },
      `Ordet *skuld* står ikke i diktet. Eleven har funnet et begrep som samler det teksten viser, og det er nettopp det en tese skal gjøre. Samtidig kan en annen elev like gjerne si at diktet handler om sorg, siden Veslemøy har mistet søsteren sin. Begge kan få toppkarakter. Det avgjørende er hvor mye av diktet tesen kan forklare, og hvor ærlig man er om det den ikke forklarer.`],
      oppg: [
        { grad: 2, sp: `Tese, opplysning, referat eller smaksdom? a) *Pan* er fortalt i første person. b) Skogen i *Pan* er mindre et sted enn en unnskyldning. c) Glahn skyter hunden sin. d) *Pan* er Hamsuns fineste bok.`, svar: `a) Opplysning b) Tese c) Referat d) Smaksdom` },
        { grad: 3, sp: `Lag en tese av disse to observasjonene om «Karen» i kapittel 2: Alle flytter seg for henne når hun kommer med brettet. Ingen lurer på hvor hun har vært.`, svar: `Eksempel: «Gjestene viser Karen respekt for å slippe å se at hun trenger hjelp.» Eller: «Beundringen i kroa er en måte å holde avstand på.» Tesen må si noe om forholdet mellom de to observasjonene.` },
        { grad: 4, sp: `Skriv en innvending mot tesen i den nynorske teksten som bygger på at Veslemøy sørger over søsteren. Svar så på den.`, svar: `Innvending: Veslemøy er syk av sorg, og det er de døde hun ikke får slippe. Da handler diktet mer om savn enn om skyld. Tilsvar: Sorgen forklarer hvorfor hun ser de døde, men daudingen snakker ikke om savn. Han snakker om tyveri og krever noe tilbake. Man kan også justere tesen: Skylden er formen sorgen tar.` },
        { grad: 5, sp: `Skriv en tolkning på 250–350 ord av replikkvekslingen mellom Solness og Hilde i dette delkapitlet. Bruk alle fire ledd, men uten å nevne dem ved navn. Skriv den gjerne på sidemålet ditt.`, svar: `Kontroller etterpå: Kan en leser peke på tesen? Er innvendingen skikkelig, eller satt opp for å bli slått ned? Endrer tilsvaret noe? Et godt poeng å bygge på er at «gengældelsen» forteller at Solness har noe å svare for, og at Hilde spør om han kan «bruge» henne til noe. Da er det ikke lenger så klart hvem som er farlig for hvem.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Test deg selv: Genre", km: "KM14237 KM14239", inn: [
      `Et *genrebilde* er et maleri med en hverdagsscene, for eksempel en mor ved vogga. Obstfelder har kalt dette diktet «Genre». Det sto i samme samling som «Jeg ser» og «Kan speilet tale?».`,
      { les: "Genre", dikt: true, tekst: `De sover.
Begge sover.
Den lille deilige i vuggen.
Den store deilige i sengen.

Og natlampen brænder.
Paa oblaten flyder
den lille tande
omkring uskyldigt
i den gule olje.

Rullegardinet skudt tilbage.
En gaslygt udenfor.
Det er alt.

Hvor den flimrer vemodig!`, av: "Sigbjørn Obstfelder: Digte (1893)" },
      { les: "Genre, fortsettelsen", dikt: true, tekst: `Teppet er gledet ned.
Gaslygten strækker hals og glor paa min kones skulder.
Jeg skal dække over dig, min sovende hustru!
Og jeg skal trække rullegardinet ned.
Gaslygten faar ikke se
det hvide, som jeg eier!

Jeg vil trykke to kys paa dine smilehuller,
– som smiler i søvne, –
og paa dine fingre,
og paa trolovelsesringen,
og paa sølvkorset om halsen.

Jeg vil liste mig stilfærdig op til dig,
og bli varm hos dig.

Og glemme,
at vi sommetider ikke er, som vi burde være,
mod hinanden.`, av: "Etter utgaven på bokselskap.no. En oblat er her en flytende holder for veken, tanden" },
      `Diktet «Nocturne» står i den samme samlingen. En *nocturne* er et rolig musikkstykke for natta.`,
      { les: "Nocturne", dikt: true, tekst: `Møllens vinger stanser sin susen,
aaen speiler nattens øie,
blomsternes læber ydmygt beder,
trærnes kroner hvisker, hvisker.

Presterne tænder de blege kjerter,
nonnerne nynner de fromme bønner,
børnene folder de spinkle hænder,
svanerne skjuler sit næb under vingen.

Snart skal de sove, alle de trætte,
hvile hodet mygt paa puden,
glemme de graa, sørgmodige tanker,
slumre, sove, drømme, sove.

Ude i blaaet svæver en kvinde,
Herrens moder, Maria, Maria,
lukker sjælenes øine kjærlig,
træder jordvuggens gjænger varlig.`, av: "Sigbjørn Obstfelder: Digte (1893)" },
      `I «Nocturne» ber hele verden aftenbønn, og alt sover trygt mens jomfru Maria gynger jorda som en vogge. Linjene er nesten like lange, og verbene legger seg til ro ett etter ett. Det er ingen som forstyrrer. Ha det i bakhodet når du går tilbake til «Genre». De to diktene er skrevet av samme mann, og de er to forskjellige netter.

«Genre» ligner også et stille bilde, helt til noe utenfor strekker hals. Merk at ingen har sagt noe høyt, og at den ene av de to voksne sover hele tida.

Før du svarer, kan du bruke de fem lagene fra tabellen. *Lyd:* Hvor er linjene kortest, og hvor lang er den lengste? *Oppbygning:* Når går diktet fra å beskrive til å love («Jeg skal», «Jeg vil»)? *Bilder:* Hva er besjelet? *Jeg og du:* Når blir kona et *du*? *Det usagte:* Hva har skjedd mellom dem før diktet begynner?`,
      { f: kjede13("Fra bilde til tanke", [["Ser", "De sover.|Lampa brenner.", BLA13], ["Forstyrres", "Gasslykten|glor inn.", ROD13], ["Handler", "Trekker ned,|dekker til.", OKER13], ["Tenker", "«som vi burde|være»", LIL13]]), t: "Fire bevegelser i «Genre»." },
      `Diktet kom fjorten år etter *Et dukkehjem*. I de årene hadde gifte kvinner fått råderett over egne penger. Det er ikke sikkert at diktet handler om det i det hele tatt, og du skal ikke tvinge det inn. Men ett av ordene i det andre utdraget er verdt å stoppe ved.

### Når du ikke vet om du har rett

Et dikt som dette kan gjøre en leser usikker. Er mannen kjærlig, eller er han noe annet også? Ikke bestem deg for fort. Skriv begge lesningene ned og finn det sterkeste stedet for hver av dem. Ofte viser det seg at det samme stedet er det beste belegget for begge, og da er det der du bør begynne.

Pass også på å skille mellom *jeget* i diktet og forfatteren. Obstfelder var ikke gift da samlingen kom ut. Vi vet ikke hva han tenkte om ekteskapet, og vi trenger ikke vite det. Diktet har laget en stemme, og det er den vi tolker. Skriv derfor «jeget eier» og ikke «Obstfelder eier». Det er mer enn en formell regel. Når du skiller mellom de to, får du lov til å spørre om diktet er enig med den som snakker i det.` ],
      oppg: [
        { grad: 1, sp: `Hvor mange personer er det i rommet, og hvem er våken?`, svar: `Tre: et barn i vogga, en kvinne i senga og jeget, som er mannen hennes. Bare han er våken.` },
        { grad: 2, sp: `Finn besjelingen i diktet. Hva gjør den med stemningen?`, svar: `«Gaslygten strækker hals og glor». Lykten får kropp og blikk. Det rolige rommet blir plutselig utsatt, som om noen titter inn.` },
        { grad: 3, sp: `Vis med to eksempler hvordan linjelengden henger sammen med innholdet.`, svar: `«De sover.» og «Det er alt.» er korte og stille. Den lengste linja er den der gasslykten strekker hals: Linja strekker seg også. «Og glemme,» får en linje alene, og vi stanser ved det han helst ikke vil tenke på.` },
        { grad: 3, sp: `Plasser diktet i 1890-årene. Hva er nyromantisk, og hva peker mot modernismen?`, svar: `Nyromantisk: stemningen, den indre handlingen, det vemodige lyset. Mot modernismen: frie vers, ufullstendige setninger, byens gasslykt og et jeg som ikke er helt trygt på seg selv.` },
        { grad: 3, sp: `Både «Genre» og «Nocturne» har noen som passer på at andre får sove. Hvem er det, og hvilken forskjell gjør det?`, svar: `I «Nocturne» er det en himmelsk kvinne som lukker øynene til alle, varsomt og uten å kreve noe. I «Genre» er det en mann i et vanlig soverom. Han har tanker om seg selv og sier «eier». Tryggheten i «Nocturne» er for alle. I «Genre» er den avhengig av ett menneske som av og til ikke er slik han burde være.` },
        { grad: 4, sp: `Formuler to ulike teser om «Genre», én om omsorg og én om makt. Gi to belegg til hver.`, svar: `Omsorg: «Jeget vil verne et øyeblikk han vet ikke varer.» Belegg: Han dekker henne til, kysser ringen og korset, og innrømmer til slutt at de ikke alltid er gode mot hverandre. Makt: «Jegets ømhet er også en form for eiendomsrett.» Belegg: «det hvide, som jeg eier», «min sovende hustru», og at hun aldri får si noe.` },
        { grad: 5, sp: `Skriv en tolkning på 300–400 ord av «Genre» der du velger den ene tesen og bruker den andre som innvending.`, svar: `Struktur: tese, avsnitt om bildet i begynnelsen, avsnitt om gasslykten og ordet «eier», innvending, tilsvar, slutt i de tre siste linjene. Velger du makt, må du svare på ømheten og selvkritikken. Velger du omsorg, må du svare på «eier». Et svært godt svar bruker de siste linjene til å vise at jeget selv er i tvil, så diktet rommer begge.` }
      ] }
  ],
  sam: ["Rundt 1890 vendte litteraturen seg innover: stemninger, nerver, drømmer og det ubevisste.", "Nyromantikken lånte natur og folketro fra romantikken, men ikke harmonien.", "I et fast dikt leter du etter mønsteret og stedet der det brytes. I frie vers spør du hva som holder diktet sammen.", "En tese kan møte motstand. En opplysning, et referat eller en smaksdom kan ikke være tese.", "Tese, belegg, innvending, tilsvar.", "En god innvending gjelder nettopp denne tolkningen."],
  samf: kjede13("Et argument for en tolkning", [["Tese", "Hva mener|du?", ROD13], ["Belegg", "Hvor ser|du det?", BLA13], ["Innvending", "Hva taler|imot?", OKER13], ["Tilsvar", "Hvorfor holder|den likevel?", GRO13]])
}]]);
}
