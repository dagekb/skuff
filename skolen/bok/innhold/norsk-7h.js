/* Norsk 7, kapittel 10. Rammen står øverst i norsk-7.js. Uke 23 (7.–11. juni) og uke 24 (14.–18. juni). Sommerfesten er torsdag 17. juni, og siste avis, nr. 10, kommer fredag 18. juni.
   Her kommer løsningen: Ingen er Sindre. Alle sporene samles i en tabell på siste side. Skrives et spor om i et tidligere kapittel, må tabellen følge med.
   Unnskyldningen går fra passiv til aktiv, og Sindre skriver loggboka i aktiv for første gang når han selv har valgt å si det. */
{
const { PAPIR, BL, OSP, OSP2, GUL, KORK, ROD, BLAA, LILLA, GRONN, ORA, GRAA, MONO, p7, r7, c7, e7, g7, t7, ark7, pil7, maskin, logg, blad, avis, vegg, setn, maskinSvg, kasse, konvolutt, uker7 } = BOKER["norsk-7"].v;
/* Ett bilde på nett: hvem som har det etter fem minutter, en time og en dag */
const spredning10 = (() => { const st = [[70, 1, "Du deler", ""], [225, 23, "Klassen", "på 2 minutter"], [395, 140, "Resten", "på en dag"]]; const pr = (cx, n, R) => Array.from({ length: n }, (_, i) => { const a = i * 2.399963, q = R * Math.sqrt((i + .5) / n); return c7(cx + q * Math.cos(a), 74 + q * Math.sin(a), n === 1 ? 9 : n < 50 ? 5 : 3, n === 1 ? ROD : n < 50 ? ORA : GRAA); }).join("");
  return ark7(470, 176, pr(70, 1, 0) + pr(225, 23, 38) + pr(395, 140, 58) + pil7(92, 74, 172, 74) + pil7(274, 74, 326, 74) + st.map(([x, , a, b]) => t7(x, 150, a, { s: 16 }) + t7(x, 169, b, { s: 14, v: 600 })).join(""), "Én prikk blir til 23 prikker på to minutter og til mange flere på en dag."); })();
/* Lysbilder: ett som hjelper og ett som hindrer */
const lys10 = (inni, alt) => ark7(300, 176, r7(3, 3, 294, 170, "var(--kort)", 6, `stroke="var(--ink)" stroke-width="3"`) + inni, alt);
const daarlig10 = lys10(t7(150, 26, "Prosjekt om det stille rommet på skolen", { s: 13.5 }) + ["Vi har jobbet med et rom i to måneder.", "Det er et rom ved biblioteket som er stille.", "Rommet har tre stoler og en lampe og en regel.", "Vi målte lyden i kantina, og den var 78 dB.", "Det er høyt, og mange synes det er for høyt.", "Vi synes at rommet bør være åpent hver dag.", "Det kom ni svar på leserinnlegget vårt om dette.", "Noen var for, og noen var mot, og noen visste ikke.", "Takk for oss! Har noen spørsmål? Hilsen avisa"].map((l, i) => t7(16, 47 + i * 14.4, "• " + l, { s: 11, a: "start", v: 500 })).join(""), "Lysbilde fullt av små bokstaver");
const god10 = lys10(t7(150, 70, "78 dB", { s: 52, f: ROD }) + t7(150, 100, "Sånn låter kantina klokka 11.40.", { s: 16 }) + t7(150, 158, "Kilde: egen måling, uke 17", { s: 12, v: 500, f: "var(--svak)" }) + Array.from({ length: 23 }, (_, i) => { const h = 6 + 13 * Math.abs(Math.sin(i * 1.7)); return r7(44 + i * 9.4, 126 - h / 2, 5, h, BLAA, 2); }).join(""), "Lysbilde med ett stort tall: 78 dB. Sånn låter kantina klokka 11.40.");
const kapittel10 = { navn: "Den siste utgaven", laer: ["å tenke gjennom hva du deler, og hvordan det virker på andre", "å stille de fire nettvettspørsmålene", "å bearbeide en tekst til den sier det du mener", "å holde en presentasjon for et publikum", "å samle trådene i en lang fortelling"],
  inn: [`Nummer ti skulle bli det siste, og de ga seg selv to uker på å lage det. Etter sommeren skulle de fem på ungdomsskolen, og 6. trinn hadde alt begynt å spørre om de kunne overta kassa.

«Vi lager ei bilderekke på baksiden», sa Vilde. «Klassen fra første til sjuende. Jeg finner bildene.»

Det var mandag 7. juni, og hun ante ingenting. Hun tok med seg nettbrettet, satte seg i vinduskarmen med ospa utenfor og begynte å bla bakover i den gamle klassechatten. Sjette. Femte. Oktober 2024.

Så sluttet hun å bla.`],
  del: [
    { navn: "Oktober 2024", ferd: ["l7-nettbilde"], antall: [0, 1, 0, 1, 1], inn: [
      { f: maskin(`Oldemors maskin

Den kan ikke si å.
Den kan ikke angre.
Når jeg trykker på A to ganger,
høres det ut som hun går i trappa.

Så stopper det.`, { b: 380, rot: 2 }), t: "Et bilde av et ark på en pult" },
      { f: F.chat([["Vilde", "HAHAHA se hva som lå på pulten 😂 den kan ikke si aa"], ["6 stk.", "😂😂😂😂😂😂"], ["Elev", "aa aa aa"], ["Elev", "skriver han med en DINOSAUR"], ["12 stk.", "😂😂😂😂😂😂😂😂😂😂😂😂"], ["Zofia", "Fin slutt."]]), t: "Klassechatten, 16. oktober 2024. Sett av alle. Navnene er tatt bort, unntatt to." },
      `Vilde leste det tre ganger. Så telte hun, alle utenom ham som hadde skrevet det. Tjuetre hadde sett det. Nitten hadde ledd, og hun var den første.

*Tjuetre hadde sett det. Nitten hadde ledd.* Hun kunne de setningene. Hun hadde trykt dem selv, i nummer tre. Hun hadde til og med sagt at det var *litt urealistisk* at noen telte.

Hun husket det nesten ikke. Det var kanskje det verste. For henne var det to minutter i 5. klasse. Noen hadde sagt «aa aa» til ham i gangen etterpå, i noen uker, og så var det glemt. Av alle, unntatt én.

Beviset og skylden lå i det samme bildet. Og bildet var tatt av henne.`,
      `### Fra «ta» til «del»

Et bilde går fortere enn tanken. Her er det som skjer mens du legger fra deg nettbrettet:`,
      { f: spredning10, t: "Slik kan ett bilde spre seg" },
      `Du kan slette det du selv la ut, men ikke det andre har lagret. Derfor er det **før** du deler, du har makt. Etterpå har du bare håp.

Vilde var ikke slem i 5. klasse. Hun var *rask*. Det er en trøst, men ikke en unnskyldning. De fleste som sårer noen på nett, hadde ikke tenkt å gjøre det. De tenkte på bildet, og ikke på den som eide det.

### Når ansiktet mangler

På skrift ser vi ikke hvordan den andre har det. Sindre satt på samme rad den dagen, og ingen så på ham. Tre ting gjør det lettere å misforstå på nett enn i et rom:`,
      { tab: [["Det som mangler", "Hva som kan skje", "Hva du kan gjøre"], ["**stemmen**", "«Ok.» kan bety *fint* eller *jeg er sur*.", "Skriv det du mener: «Ok, det passer bra!»"], ["**ansiktet**", "Du ser ikke at noen blir lei seg.", "Spør: «Var det greit?»"], ["**tida**", "Du svarer mens du er sint.", "Vent. Les den én gang til før du sender."]] },
      `### Den du er på skjermen

Også av deg selv viser du et utvalg. Folk legger ut det tjuende bildet, ikke det første. En **algoritme**, altså reglene som bestemmer hva du får se, plukker så ut det den tror du blir sittende og se på. Den vet ikke hva som er bra for deg. Den vet hva du trykket på i går. Ser du bare de beste dagene til alle andre, er det lett å tro at det er noe galt med dine vanlige.`,
      { eks: "Hva sier de ulike svarene i klassechatten om dem som skrev dem? Er de fire som ikke lo, uten ansvar?", los: ["Vilde startet det. Uten henne hadde det ikke vært noe å le av.", "De nitten lo og ble med på å spre følelsen. Den som ler av noe sårende, gjør det større.", "Tre sa ingenting. De gjorde det ikke verre, men han kunne ikke vite at de var uenige.", "Zofia skrev to ord om *diktet*. Hun så teksten og ikke maskinen. To vanlige ord kan være nok til at noen husker dem i to og et halvt år."] },
      { feil: "Mange tenker: «Alle andre lo også, så jeg gjorde ikke noe spesielt.»", rett: "Det er akkurat det alle de nitten tenkte. For den det gjaldt, ble det nitten ganger så mye. Å være en av mange gjør ikke det du gjorde mindre. Det gjør det han fikk, større." },
      { tenk: "Vilde ser nå hvem Ingen er. Hvilke to linjer i diktet fra 2024 har du møtt før i denne boka, og hvor?", svar: "«Den kan ikke si å»: Også det femte arket, i kapittel 9, handler om en maskin som ikke kunne det. «Så stopper det»: Slik slutter nesten «Tre prikker» i kapittel 3 («Så stoppet de»). Og aa-ene og e-en som hopper, er de samme som i alle tekstene fra Ingen." }],
      oppg: [
        { grad: 1, sp: "Skriv meldingene om, så de ikke kan misforstås: a) *Ok.* b) *Hvorfor kom du ikke* c) *Fin genser…*", svar: "For eksempel: a) Ok, da gjør vi det! b) Vi savnet deg i går. Gikk det bra? c) Så fin genser du hadde! Jeg mener det." },
        { grad: 2, sp: "Hva ville du ha gjort i klassechatten den 16. oktober? Skriv meldingen du ville sendt til a) hele gruppa, b) bare til den som hadde skrevet diktet.", linjer: 4, svar: "For eksempel: a) *Dette er hans. Slett det, da.* b) *Jeg synes diktet var fint. Skal jeg si fra til læreren sammen med deg?*" },
        { grad: 3, sp: "Forklar forskjellen på *slem* og *rask*. Hvorfor er det ikke nok å si «jeg mente det ikke sånn»?", linjer: 5, svar: "For eksempel: Den som er slem, vil såre. Den som er rask, tenker seg ikke om. For den som blir såret, kjennes det likt. Derfor må man også si hva man gjorde, og rydde opp." },
        { grad: 4, sp: "I to dager skal du legge merke til hva en app eller nettside foreslår for deg. Hva tror den om deg? Hva har den misforstått? Skriv 80–100 ord.", linjer: 8, svar: "For eksempel: *Den tror at jeg elsker kattunger fordi lillebroren min så på én video. Den har ikke fått med seg at jeg er allergisk.* Poenget er at en algoritme gjetter ut fra det du gjorde, ikke ut fra hvem du er." },
        { grad: 5, sp: "«Etterpå har du bare håp.» Er det helt sant? Hva *kan* man gjøre etterpå? Drøft, og skriv en liste med tre råd til den som har delt noe dumt.", linjer: 7, svar: "For eksempel: Man får ikke alt tilbake, men man kan gjøre mye. 1. Slett, og be de andre slette. 2. Si unnskyld uten bortforklaring, og spør hva den andre vil. 3. Få hjelp av en voksen med å få det vekk der det har spredt seg." }] },
    { navn: "Møtet uten tavle", ferd: ["s7-nettvett"], antall: [1, 1, 1, 1, 1], inn: [
      `Vilde fortalte det tirsdag, da Sindre var hos tannlegen. Hun viste ikke bildet. Hun sa bare: «Jeg vet hvem det er. Og jeg vet hvorfor. Det er min skyld.»

Zofia, Yusuf og Iŋgá så på hverandre.

«Vi vet hvem», sa Zofia. «Vi har visst det siden torsdag.»

«Hvorfor sa dere ikke noe?»

«Fordi *han* ikke sa noe», sa Iŋgá.

Nå hadde de en sak alle på skolen ville lese: *Vi har funnet Ingen!* Den ville blitt den største i avisas historie. De brukte tjue minutter på å finne ut hvorfor de ikke skulle skrive den.`,
      { tab: [["Spørsmålet", "Svaret i denne saken"], ["**Lov fra andre:** Har den det gjelder, sagt ja?", "Nei. Han har gjort det helt klart at han ikke vil."], ["**Personvern:** Kan dette brukes til å finne eller følge noen?", "Ja. Det forteller hvem han er, og hvor han bor i hvilken uke."], ["**Sannhet:** Stemmer det, og hvordan vet vi det?", "Vi er nesten sikre. Men nesten er ikke nok når det gjelder et navn."], ["**Omtanke:** Hvordan føles dette for den det gjelder?", "Som oktober 2024. En gang til."]], t: "Fire spørsmål før du deler" },
      `Fire av fire svar sa det samme. Da er det ikke vanskelig å velge, bare litt kjedelig.

### Flertallet eier ikke ansiktet ditt

«Hva om vi stemmer over det?» spurte Yusuf. Så svarte han selv. «Nei. Vi kan ikke stemme over noe som er *hans*.»

Dette tar mange feil av. Vil tjuetre av tjuefire ha klassebildet på nettet, er det fortsatt nei for den tjuefjerde. **Hver person bestemmer over sitt eget bilde og sin egen historie.** Loven er på samme side: Som hovedregel må den som er avbildet, ha sagt ja før bildet blir delt. For barn må også de voksne hjemme være med på det. Det gjelder også når bildet er morsomt, og også når det er pent.

### Du lager bilder av andre med ord

Du framstiller folk hver gang du skriver om dem. *Han er så rar* er en dom over et helt menneske. *Han skriver på en gammel maskin* er noe som er sant. Skriv om det folk **gjør**, og la leseren tenke resten selv.

Og bilder kan være laget av ingenting. Med **kunstig intelligens (KI)** kan hvem som helst lage et bilde av en ekte person i en situasjon som aldri har skjedd. Det er å gjøre noen til en figur i en løgn, og det kan være straffbart. Deler du noe som er laget eller endret med KI, sier du fra. Handler det om en ekte person, lar du være.

### Når noe alt er delt

Er det du som er på bildet, og har du ikke sagt ja? Da er det ikke din skyld. Si fra til en voksen med en gang, og be den som delte det, om å slette det. På **slettmeg.no** får du gratis råd om hvordan ting kan fjernes fra nettet.`,
      { eks: "Farmor legger ut bilder av deg på nettet. Du ser rar ut på flere av dem, og på ett kan man lese navnet på skolen. Bruk de fire spørsmålene. Hva gjør du?", los: ["*Lov:* Hun spurte ikke. Du har rett til å si nei, også til familien.", "*Personvern:* Skolenavnet forteller hvor du er hver dag. Det bildet er viktigst å få bort.", "*Sannhet:* Bildene er ekte, så det er ikke problemet.", "*Omtanke:* Hun er stolt av deg og har ikke tenkt på det. Ring henne og si det vennlig: «Kan du ta bort det bildet? Og kan du spørre meg neste gang?»"] },
      `### Veggen kommer ned

De ble enige om å ta ned Veggen. Alle lappene, trådene og piler på kryss og tvers, hele arbeidet siden april. Yusuf løsnet dem én etter én og la dem i en bunke. Til slutt var det bare ett felt igjen, der *HVEM ER INGEN?* hadde stått med store bokstaver.

Zofia hengte opp en ny lapp der.`,
      { f: vegg([["Hvis du vil fortelle det, hører vi etter.", "#fdf3bf"]], ""), t: "Veggen tirsdag 8. juni" },
      `«Og hvis han ikke vil?» spurte Vilde.

«Da vil han ikke», sa Iŋgá. «Da har vi fortsatt fått seks fine tekster.»`,
      { feil: "Mange tror at det er greit å dele når kontoen er lukket: «Det er jo bare vennene mine som ser det.»", rett: "Klassechatten var også lukket. Det tok to minutter. En lukket gruppe er en dør uten lås: Den som er inne, kan bære hva som helst ut." },
      { regel: "**Lov? Personvern? Sannhet? Omtanke?** Er svaret feil på ett av dem, deler du ikke.\n\nHar noen delt noe om deg, eller truer noen med å gjøre det, er det aldri din skyld. Si det til en voksen, eller ring Alarmtelefonen for barn og unge på 116 111.", navn: "Husk" }],
      oppg: [
        { grad: 1, sp: "Hvilket av de fire spørsmålene er viktigst? a) Et rykte om en lærer. b) Et bilde av huset ditt med nummeret synlig. c) En video av en som faller på isen. d) Et bilde av en ukjent på bussen.", svar: "a) Sannhet (og omtanke). b) Personvern. c) Omtanke (og lov). d) Lov fra andre." },
        { grad: 2, sp: "Gjør om fra dom til handling: a) *Hun er så treg.* b) *Han er en taper.* c) *Hun er skikkelig sjefete.*", svar: "For eksempel: a) Hun bruker lang tid på å pakke sekken. b) Laget hans tapte i går. c) Hun fordelte oppgavene uten å spørre oss." },
        { grad: 3, sp: "En i klassen har laget et KI-bilde av rektor som rir på en flodhest. Alle ler, også rektor. Er det greit å dele det? Bruk alle fire spørsmålene.", linjer: 6, svar: "For eksempel: Lov: Rektor lo, men det er ikke det samme som å si ja til å dele. Spør. Personvern: ikke så farlig. Sannhet: Ingen tror på det, men merk at det er KI. Omtanke: Det er snilt ment, men andre kan bruke det på en annen måte. Sier rektor ja, kan det henge på skolen." },
        { grad: 4, sp: "Lag fem regler for klassechatten deres. Hver regel skal ha en grunn. Bruk *fordi*.", linjer: 7, svar: "For eksempel: *Vi spør før vi legger ut bilder, fordi den som er på bildet, bestemmer. Alle er med i gruppa, fordi det synes når noen mangler.*" },
        { grad: 5, sp: "Avisa hadde rett til å mene at saken var viktig for leserne. Likevel lot de være. Når bør ei avis trykke noe selv om den det gjelder, sier nei? Gi et eksempel, og forklar forskjellen.", linjer: 7, svar: "For eksempel: Hvis en ordfører har brukt kommunens penger på seg selv, bør avisa skrive det, for han har makt, og folk trenger å vite det. En elev som har skrevet dikt, har ikke makt over noen, og ingen tar skade av å ikke få vite navnet." }] },
    { navn: "Den tredje versjonen", ferd: ["s7-bearbeiding"], antall: [1, 1, 1, 1, 1], inn: [
      `Vilde ville si unnskyld. Hun ville gjøre det skriftlig, for når hun snakket, kom alt i feil rekkefølge. Hun skrev på fem minutter og viste det til Magnhild.`,
      { f: F.ark("Hei. Det var dumt at det ble delt et bilde i 5. klasse. Det ble nok litt mye tull etterpå. Unnskyld hvis du ble lei deg.", { tittel: "Versjon 1", farge: "bla" }) },
      `Magnhild leste. Så spurte hun bare: «Kven delte det?»

Vilde så på arket. *Det ble delt.* Passiv. Hun hadde lært om det i april: Passiv skjuler hvem som gjør noe. Nå så hun at det gikk an å gjemme seg selv også.

### Mer enn å rette komma

Å **bearbeide** en tekst er å gjøre den bedre, ikke bare riktigere. Du har fire verktøy:

- **Stryk** det som ikke gjør noen jobb. *Liksom, egentlig, på en måte, litt.*
- **Bytt** svake ord mot sterke, og passiv mot aktiv.
- **Flytt** det viktigste dit det hører hjemme.
- **Utdyp** der leseren sitter igjen med et spørsmål.

Ta dem i riktig rekkefølge: først innholdet, så oppbyggingen, så språket og til slutt rettskrivingen. Det er bortkastet å rette komma i et avsnitt du skal stryke.`,
      { f: F.ark("Hei! Unnskyld for det med diktet, men jeg var bare ti, og alle de andre lo også, og jeg mente det egentlig ikke sånn, og jeg visste jo ikke at det var så viktig for deg. Jeg har hatt skikkelig dårlig samvittighet i to dager og nesten ikke sovet.", { tittel: "Versjon 2", farge: "gul" }) },
      `Denne var lengre. Den var også dårligere. «Hvem handler den om?» spurte Magnhild, på bokmål for en gangs skyld, for å være helt sikker på å bli forstått.

Vilde telte. *Jeg* sto fire ganger. Hun hadde skrevet *unnskyld* og så brukt resten av plassen på å forsvare seg.

«Eit *men* rett etter unnskyld er eit viskelêr», sa Magnhild. «Det tek bort det som stod framføre.»`,
      { eks: "Hvordan kommer vi fra versjon 2 til versjon 3? Følg de fire verktøyene.", los: ["**Stryk** alt som forsvarer: *men jeg var bare ti, alle de andre lo, egentlig, dårlig samvittighet*. Det er sant, men det er ikke dette brevet.", "**Bytt** *det med diktet* mot det som skjedde: *Jeg tok bilde av diktet ditt og delte det.* Aktiv, med Vilde som subjekt.", "**Flytt** det viktigste først. Ikke *Hei, du husker kanskje*. Rett på.", "**Utdyp:** Hva var galt? *Uten å spørre deg.* Hva gjør hun nå? Leseren trenger et svar på det."] },
      { f: F.ark("**I oktober i femte tok jeg bilde av diktet ditt og delte det uten å spørre deg. Det var galt.**\n\nJeg lo av noe jeg ikke forsto. Nå har jeg lest det igjen. Den siste linja er den beste jeg vet.\n\nJeg har slettet bildet. Vil du at jeg skal be de andre om det samme, gjør jeg det. Vil du at jeg skal la det ligge, gjør jeg det. Du bestemmer.\n\nDu trenger ikke å svare.\n\nVilde", { tittel: "Versjon 3", farge: "gronn" }) },
      `Versjon 3 er lengre enn versjon 2. Likevel virker den kortere, for hver setning har en jobb.

Hun skrev alt rent for hånd og brettet arket én gang. Så gjorde hun noe lurt. Hun ga det ikke til Sindre. Da ville hun ha sagt at hun visste det, og tatt fra ham det siste han hadde bestemt selv. Hun skrev *Til Ingen* utenpå og la det i den røde kassa.`,
      { f: logg([["Torsdag 10. juni", "Et brev ble hentet i kassa.", "S."]]) },
      { regel: `**Gir du tilbakemelding:** Si først hva du la merke til, så ett spørsmål, så ett forslag. *«Jeg så for meg trappa. Hvem er det som venter der? Kanskje du kan flytte det opp?»*

**Får du tilbakemelding:** Hør ferdig. Spør hvis du ikke forstår. Si takk. Etterpå velger *du* hva du vil bruke. Det er din tekst.`, navn: "Gi og få hjelp" },
      `### Vis det

Får du beskjed om at noe er «litt flatt», hjelper det sjelden å legge til *veldig*. Bytt verbet, eller **vis** det i stedet. *Hun var nervøs* forteller. *Hun leste den samme setningen fire ganger* viser. Se på en av tekstene dine fra i høst, finn tre steder der du har skrevet hva noen *føler*, og prøv å skrive hva de *gjør*.`,
      { feil: "Mange tror at en unnskyldning blir bedre jo flere forklaringer den har.", rett: "En god unnskyldning har tre ting: hva jeg gjorde, at det var galt, og hva jeg gjør nå. Forklaringen kan komme seinere, hvis den andre spør. Og *hvis du ble lei deg* legger skylden på den som ble det." }],
      oppg: [
        { grad: 1, sp: "Stryk ordene som ikke gjør noen jobb: *Jeg synes liksom egentlig at boka på en måte var ganske bra, da.*", svar: "Jeg synes at boka var bra. (Eller: *Boka var bra.*)" },
        { grad: 2, sp: "Bytt til aktiv, og finn på hvem som gjorde det: a) *Vasen ble knust.* b) *Det ble sagt noe dumt.* c) *Beskjeden ble glemt.*", svar: "For eksempel: a) Jeg knuste vasen. b) Jonas sa noe dumt. c) Vi glemte beskjeden." },
        { grad: 3, sp: "Vis det i stedet: a) *Han var sint.* b) *Rommet var rotete.* c) *Hun gledet seg.*", linjer: 4, svar: "For eksempel: a) Han la fra seg gaffelen, helt stille, og gikk. b) Senga var forsvunnet under klærne. c) Hun hadde pakket sekken tre dager for tidlig." },
        { grad: 4, sp: "Forbedre teksten med alle fire verktøyene, og skriv ned hva du gjorde: *Vi var på tur. Det var gøy. Det var litt kaldt. Vi så en veldig stor fugl. Det var egentlig det beste. Så dro vi hjem, og det var gøy.*", linjer: 7, svar: "For eksempel: *Skyggen kom først. Så seilte havørna over oss, så lavt at vi hørte vingene. Ingen sa noe om kalde føtter etter det.* Flyttet fuglen først, strøk *gøy* og *egentlig*, byttet *veldig stor fugl* mot *havørna*, utdypet med lyd." },
        { grad: 5, sp: "Finn en tekst du skrev i høst. Skriv den om på én side, og legg de to versjonene ved siden av hverandre. Hva kan du nå som du ikke kunne da?", linjer: 7, svar: "Dette vurderer du selv. Se etter lengden på setningene, starten, verbene og om du tør å slutte før alt er forklart." }] },
    { navn: "Til dere som sitter bakerst", ferd: ["s7-presentasjon"], antall: [1, 1, 1, 1, 1], inn: [
      `Tirsdag 15. juni åpnet Yusuf loggboka for å skrive om været. Det sto noe der fra før.`,
      { f: logg([["Tirsdag 15. juni", "**Jeg la** en konvolutt i kassa.", "Sindre"]]) },
      `Han leste setningen to ganger. Så forsto han hva som var annerledes. *Jeg la.* Ikke *ble lagt*.`,
      { f: maskin(`Til Ospeløvet

Da jeg gikk i femte, skrev jeg et dikt om oldemors maskin. Alle leste det før jeg hadde rukket å lese det for noen.

I to og et halvt år skrev jeg bare inni hodet. Så hengte dere opp en kasse.

Jeg ville vite hva dere syntes om ordene før dere visste hvem de kom fra. Nå vet jeg det. Dere leste til siste linje.

Jo i novella er ikke meg. Jo er en av dere, slik jeg håpet at dere var.

Hun som eide maskinen, het Agnete. Hun tok den med fra Danmark da hun var 22. Hun sa at den som skriver, aldri er helt alene i rommet.

Jeg jobber forresten hos dere.

Sindre`, { rot: -.5 }), t: "Den siste teksten fra Ingen" },
      `Vilde gråt litt. Yusuf sa at det var pollen, og at det var mye av det i år.

Sindre sto i døra. «Dere kan trykke den», sa han. «Med navn. Og jeg vil lese diktet på torsdag. *Selv.*»

### Hvem skal høre på?

Torsdag 17. juni var det sommerfest. «Stille rom» skulle åpne for godt, og redaksjonen skulle fortelle om det fra scenen, for 400 elever, foreldrene deres og en dame fra kommunen. Yusuf skulle snakke i fire minutter.

Det første han gjorde, var *ikke* å lage lysbilder. Han skrev én setning på en lapp: **Hva skal de huske når de går hjem?** Under skrev han: *At det finnes en dør du kan gå inn i når det blir for mye.* Alt som ikke hjalp den setningen, strøk han.

En presentasjon må passe til dem som hører på. Den samme saken blir helt ulik:`,
      { tab: [["Publikum", "Hva de lurer på", "Slik sa Yusuf det"], ["1. trinn", "Får jeg lov? Er det farlig?", "«Det er et rom med tre stoler. Du kan gå inn der hvis hodet ditt er fullt.»"], ["foreldre", "Virker det?", "«Tolv elever bruker det hver dag.»"], ["kommunen", "Hva koster det?", "«Tre stoler, ei lampe og litt maling. 2 140 kroner.»"]], t: "Samme rom, tre måter å si det på" },
      `### Lysbildet er ikke manuset ditt

Et lysbilde skal **hjelpe** deg, ikke erstatte deg. Står alt på skjermen, leser folk, og da hører de ikke etter.`,
      { rad: [{ f: daarlig10, t: "Første forsøk: Folk leser og slutter å høre." }, { f: god10, t: "Siste forsøk: ett tall, ett bilde, kilden nederst." }] },
      `### Hold tak i dem

Den som hører på, kan ikke bla tilbake. Derfor trenger de **veiskilt**: *Det var problemet. Nå kommer løsningen.* Bruk gjerne ett eller to grep til: et **retorisk spørsmål** (*Når var det sist helt stille rundt deg?*), et **tretall** (*Tre stoler. Ei lampe. En regel.*), eller **snakk rett til dem**: *Dere som sitter bakerst, lukk øynene.*

Øv høyt, stående, minst tre ganger, og ta tida. Lær deg den første og den siste setningen utenat. Resten kan du fortelle ut fra stikkord. Og ha en plan for når strømmen går. Det gjorde den, klokka 18.14. Yusuf la fra seg fjernkontrollen, gikk fram til kanten av scenen og fortalte resten uten et eneste bilde.`,
      { eks: "Lag stikkord til en presentasjon på to minutter om hvorfor blader skjelver på ospa, for 3. trinn.", los: ["Hva skal de huske? *At ospa skjelver fordi stilken er flat.* Én ting.", "Åpning: Ta med et blad. *Hvem tror at dette bladet er redd?*", "Midten: Vis med en linjal. Den bøyer seg lett den ene veien. Stikkord: *linjal – flat – vipper*.", "Slutt: *Neste gang dere ser et tre som skjelver når det nesten ikke blåser, vet dere hva det heter.* Ikke noe latin."] },
      { feil: "Mange begynner med: «Jeg skal liksom snakke litt om noe, og det blir sikkert ikke så bra.»", rett: "Da har du bedt publikum om å lete etter feil. Begynn med saken: et tall, et spørsmål, en lyd. Ingen utenom deg vet hva du hadde tenkt å si, så ingen merker det du glemmer." },
      `### Klokka 18.31

Så var det Sindres tur. Det var fortsatt mørkt i salen, bortsett fra nødlysene. Han hadde et ark i hånda. Skrivemaskinen sto på et bord ved siden av ham, for han ville at de skulle høre den.

«Den som leser, får lese ferdig», sa Vilde i mikrofonen, før hun husket at den ikke virket. Så hun sa det en gang til, høyere.

Han leste. *Den kan ikke si å.* Noen små på første rad fniste, og noen store hysjet, men han løftet hånda og smilte, for det *er* jo litt morsomt. *Når jeg trykker på A to ganger, høres det ut som hun går i trappa.*

Så slo han på tasten. *Tokk. Tokk.*

*Så stopper det.*

Over fire hundre mennesker var stille på en gang.

Så begynte Reidar å klappe, bakerst i salen, med hendene over hodet.`],
      oppg: [
        { grad: 1, sp: "Hva er det? a) *Vil vi virkelig ha det slik?* b) *Det var den første grunnen. Nå til den andre.* c) *Vi kan spare, vi kan dele, vi kan bygge.*", svar: "a) Et retorisk spørsmål. b) Et veiskilt. c) Et tretall." },
        { grad: 2, sp: "Skriv en åpning på to setninger til en presentasjon om søvn, a) for 2. trinn, b) for foreldre.", linjer: 4, svar: "For eksempel: a) *Hvem her har drømt noe rart? Hjernen din jobber mens du sover!* b) *Halv sju i morgen ringer klokka. Hvor mange av dere er sikre på at barnet deres har fått sove nok?*" },
        { grad: 3, sp: "Gjør om det dårlige lysbildet over til tre gode. Tegn dem. Høyst åtte ord på hvert.", linjer: 5, svar: "For eksempel: 1. *78 dB* med en lydstrek. 2. *Tre stoler. Ei lampe. En regel.* med tegning av rommet. 3. *Åpent hver dag* med ei dør på gløtt." },
        { grad: 4, sp: "Lag en presentasjon på tre minutter om et emne fra naturfag eller samfunnsfag. Hold den to ganger: én gang med lysbilder og én gang uten noe. Hva var best, og hvorfor?", linjer: 7, svar: "Skriv én setning om hva publikum skal huske, stikkord, og kilden til fakta. Mange merker at de ser mer på publikum når de ikke har lysbilder." },
        { grad: 5, sp: "Hvorfor lot Sindre de små le, når latter var det han var redd for? Hva er forskjellen på latteren i 2024 og latteren i salen?", linjer: 6, svar: "For eksempel: I salen hadde han valgt selv å lese, og de lo *med* ham av noe som er litt morsomt. I 2024 var han ikke spurt, og de lo *av* ham, før han hadde fått vist hva diktet handlet om." }] },
    { navn: "Siste side", km: "KM14181 KM14179", inn: [
      { f: avis(10, "Fredag 18. juni 2027", "Han som skrev «Skolen klokka sju»", "Det var en av oss. Les den siste teksten hans på side 2.", [["Stille rom", "Åpent hver dag fra august"], ["Neste år", "6. trinn overtar kassa"], ["Osp", "47 blader på matpakka til rektor"]]), t: "Nummer ti" },
      `Du har kanskje visst det lenge. Kanskje du skiftet mening underveis. Her er alt som pekte på ham, og hva det betydde.`,
      { tab: [["Sporet", "Hvor", "Forklaringen"], ["aa for å, og en e som hopper", "1", "Maskinen er dansk og eldre enn 1948. Agnete fikk den til konfirmasjonen i 1945."], ["kjenner skolen klokka sju", "1", "Mamma jobber tidlig. I oddetallsukene er han ofte der når Reidar låser opp."], ["«ble lagt i kassa»", "1–7", "Sindre lyver aldri. Han skrev i passiv for å slippe å si hvem."], ["kort siste linje, tretall, trapper", "2–5", "Slik skriver han. Det gjorde han i 5. klasse også."], ["tjuetre og nitten", "3", "Tallene fra klassechatten i 5. klasse."], ["ingen engelske ord", "2", "På den maskinen bruker han bare ord Agnete ville ha forstått."], ["hodetelefoner uten lyd", "5", "Ledningen var ikke koblet til noe. Han ville bare ha det stille."], ["svar på et strøket spørsmål", "7", "Bare de seks var i rommet, og han var en av dem."], ["frokost klokka halv ett", "1, 8", "Dansk for lunsj. Hos pappa heter det fortsatt det."], ["bare partallsuker", "alle", "Han bor hos pappa annenhver uke, fra fredag til fredag. Der står maskinen, og der skriver han i helga."], ["fire navn og fem ark", "9", "Han leverte sitt eget portrett, men med feil navn. Eller riktig, den dagen."]], t: "Alle sporene" },
      `Det var ett spor til. Vilde, Yusuf, Zofia og Iŋgá fant det aldri. Det var Kristoffer fra 7B som kom løpende med nummer sju i hånda fredag, da halve skolen alt hadde gått hjem. «Har dere sett på *den første bokstaven?*» ropte han.`,
      { f: `<div style="max-width:470px;margin:0 auto;padding:18px 22px;background:${PAPIR};color:${BL};border:1px solid #d8cfb6;font:400 15px/1.75 ${MONO};text-align:left">${["Skoletrappa har tretti trinn.", "I dag talte jeg dem to ganger.", "Nederst har noen tegnet en snegle med kritt.", "Den er paa vei opp.", "Regnet har prøvd aa viske den ut i to dager.", "", "Ennaa gaar den."].map(l => l ? `<b style="display:inline-block;color:#fff;background:${ROD};padding:0 5px;margin-right:2px;line-height:1.35">${l[0]}</b>${escT(l.slice(1))}` : "&nbsp;").join("<br>")}</div>`, t: "Les nedover" },
      `«Du *signerte* det», sa Yusuf. «Du trykte navnet ditt rett foran nesa på hele skolen.»

«Jeg syntes at noen burde få en sjanse», sa Sindre.

### Hva handler boka egentlig om?

Handlingen er at fem elever leter etter en skribent. Men temaet?

Kanskje handler den om å bli **lest ferdig**. Kanskje om at språk er spor: Alt vi skriver, viser litt av hvor vi kommer fra, hvem vi er glad i, og hva vi er redd for. Eller om hvor lite som skal til for å gjøre noen stille, og hvor lite som skal til for å gjøre det godt igjen. *Fin slutt.* To ord.`,
      { eks: "Navnet «Ingen» får ny mening når du vet svaret. Finn setninger som kan leses på to måter.", los: ["Se etter *Ingen* først i en setning, for der får alle ord stor bokstav.", "Kapittel 3: *Ingen svarte* da Vilde kalte novella urealistisk. Ja, Ingen satt der, men svarte ikke. Eller: Ingen av dem svarte.", "Kapittel 9: *Ingen sa noe.* Alle var stille. Og Ingen hadde nettopp sagt noe, på et ark.", "Grammatikken bestemmer: Er *ingen* et pronomen eller et egennavn? Bare den store bokstaven skiller, og først i setningen er den der uansett."] },
      `### Til deg som skal på ungdomsskolen

Dette kan du nå. Kryss av inni deg, og bla tilbake hvis noe skurrer.`,
      { tab: [["Jeg kan …", "Kapittel"], ["lese det som ikke står der, og velge lesemåte etter formålet", "1, 3"], ["tilpasse språk og sjanger til den som skal lese", "1, 5, 9"], ["bruke ord som *subjekt, adverb* og *leddsetning* når jeg snakker om språk", "2"], ["skrive rent, med komma og hermetegn på riktig plass", "3"], ["finne kilder, vurdere dem og vise til dem", "4"], ["si imot på en saklig måte og gi en grunn", "5"], ["forstå bilder, reklame og fagtekster, og skrive egne", "6"], ["lese og lage dikt og leke med virkemidler", "7"], ["lese dansk, svensk og nynorsk, og skrive nynorsk selv", "8"], ["snakke om dialekter, samiske språk og identitet med respekt", "9"], ["dele med omtanke, bearbeide og presentere", "10"]] },
      `På ungdomsskolen får du karakterer for første gang, du skriver mer på sidemål, og tekstene blir lengre. Men verktøyene er de samme. En god setning er en god setning i 10. klasse også.

Skrivemaskinen står nå på bordet i Stille rom, ved siden av lampa. Alle kan bruke den. Regelen er den samme som før: Ingen spør hvorfor du er der.

### August

Den første skoledagen etter ferien lirket en jente på 7. trinn opp lokket på den røde kassa. Hun het Tuva, hun var ny redaktør, og hun ventet egentlig bare støv.

Det lå ett ark der. Aa-ene var på plass, og e-ene hoppet.`,
      { f: maskin(`Er det plass til en til?

Noen`, { b: 320, rot: -1.5 }) },
      `Utenfor vinduet skalv ospa, enda det nesten ikke blåste.`],
      oppg: [
        { grad: 1, sp: "Hvorfor kom tekstene fra Ingen bare i partallsuker?", svar: "Sindre bor hos pappa annenhver uke, og skrivemaskinen står der." },
        { grad: 2, sp: "Hvilket spor oppdaget du først? Hvilket gikk du rett forbi? Bla tilbake og finn det.", linjer: 4, svar: "Det finnes ingen fasit. Mange går forbi loggboka og den første bokstaven i linjene på «Skoletrappa»." },
        { grad: 3, sp: "Hvem i redaksjonen forandret seg mest gjennom boka? Vis det med to steder i teksten.", linjer: 6, svar: "For eksempel Vilde: I starten vil hun vite navnet for enhver pris og spørre til noen blir rød. Til slutt legger hun brevet i kassa uten å si at hun vet det, slik at han kan bestemme selv." },
        { grad: 4, sp: "Skriv en anmeldelse av denne boka på 150–200 ord, på tastatur. Ta med litt om handlingen (uten å røpe slutten), noe som var bra, noe som kunne vært bedre, og hvem den passer for. Grunngi. Skriv stikkordene her først.", linjer: 3, svar: "En god anmeldelse har eksempler: ikke bare *den var spennende*, men *jeg bladde tilbake for å telle ukene*." },
        { grad: 5, sp: "Lag din egen gåte: Skriv en tekst på 200–300 ord der leseren kan finne ut hvem som forteller, uten at det blir sagt. Legg inn minst tre spor: ett i innholdet, ett i språket og ett i formen. Skriv de tre sporene her, og resten på tastatur eller i skriveboka. Test den på noen.", linjer: 3, svar: "Vurder selv: Var sporene *mulige* å finne, men ikke for lette? Går alt opp når man leser en gang til? En god gåte skal gi lyst til å bla tilbake." },
        { grad: 5, sp: "Start ei avis! Skriv en plan: navn, hvem som skal lese den, fire faste spalter, hvem som gjør hva, og tre regler for hvordan dere behandler folk som er med. Bruk brettetrikset i kapittel 6, og lag nummer én.", linjer: 7, svar: "Bruk kapitlene som huskeliste: kilder (4), meninger (5), bilder og instruks (6), dikt (7), nynorsk (8) og nettvett (10)." }] }],
  sam: ["**Før du deler:** Lov? Personvern? Sannhet? Omtanke? Hver person bestemmer over sitt eget bilde og sin egen historie.", "På nett mangler stemmen og ansiktet. Les meldingen én gang til før du sender.", "**Bearbeid** med fire verktøy: stryk, bytt, flytt, utdyp. Innhold først, rettskriving sist.", "En god unnskyldning sier hva jeg gjorde, at det var galt, og hva jeg gjør nå. Uten *men* og *hvis*.", "**Presentasjon:** Bestem hva publikum skal huske. Gi veiskilt. La lysbildene hjelpe, ikke erstatte deg.", "Les alltid ferdig."] };
BOKER["norsk-7"].mer = [...(BOKER["norsk-7"].mer || []), () => [kapittel10]];
}
