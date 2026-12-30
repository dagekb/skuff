/* Spansk 8, kapittel 6: Slik virker språket (første halvdel: substantiv, adjektiv, ser og tener). Resten ligger i spansk-8f.js. */
BOKER["spansk-8"].mer = [...(BOKER["spansk-8"].mer || []), () => {
  const V = BOKER["spansk-8"].verktoy();
  const { FAG, MORK, GRAA, TERRA, BLAA, GRONN, SENNEP, LILLA, HVIT, r, s, c, p, g, el, tx, fig, Glo, Dia, Les, Boy, setning, arket, O, W, Par, Bygg, Sorter, Rekke, Valg, Feil, Regel, Note, Gjor, To, Eks, Tab, Spm, Kan, ut } = V;
  // Fire utgaver av samme ord: kjønn bortover, tall nedover
  const fire = () => { const K = [["un gato negro", "én, hankjønn", 0, 0, FAG], ["una vaca negra", "én, hunkjønn", 1, 0, TERRA], ["dos gatos negros", "flere, hankjønn", 0, 1, FAG], ["dos vacas negras", "flere, hunkjønn", 1, 1, TERRA]]; return fig(640, 260, r(0, 0, 640, 260, "#f1f6f8") + K.map(([a, b, x, y, f]) => r(20 + x * 306, 20 + y * 114, 294, 104, f, 8) + tx(167 + x * 306, 68 + y * 114, a, { s: 29, f: HVIT }) + tx(167 + x * 306, 102 + y * 114, b, { s: 20, v: 600, f: HVIT })).join(""), "Fire felt: un gato negro, una vaca negra, dos gatos negros, dos vacas negras. Endelsen på negro følger kjønn og tall.", 600); };
  const del1 = [{
    navn: "Hankjønn og hunkjønn", ferd: ["es8-kjonn"], antall: 1, inn: [
      "Norsk har tre kjønn, spansk har to. Alt som har et navn, er enten hankjønn eller hunkjønn: melk, matematikk, lyn og leppestift. Intetkjønn finnes ikke. Bordet er ei dame, <la mesa>, og døgnet er en herre, <el día>.\n\nDet har ingenting med tingen å gjøre. Kjønn på et ord er en sorteringsmåte, som når biblioteket deler bøkene i to hyller. Ingen spør boka.",
      Tab([["", "Hankjønn", "Hunkjønn"], ["bestemt (katten, huset)", "<el gato>", "<la casa>"], ["ubestemt (en katt, et hus)", "<un gato>", "<una casa>"]]),
      "### Artikkelen står foran\n\nPå norsk henger vi *en*, *a* eller *et* bakpå når noe er bestemt: katt-*en*, bok-*a*, hus-*et*. Spansk setter alltid et eget ord foran.",
      { f: setning([[["el", FAG, "-en"], ["gato", null, "katt"]], [["la", TERRA, "-et"], ["casa", null, "hus"]]]), t: "Katten og huset. Endelsen vår er et eget ord hos dem." },
      "### Endelsen røper det meste\n\nDu slipper å gjette. Siste bokstav eller siste stavelse avgjør nesten alltid.",
      Tab([["Som oftest hankjønn", "Som oftest hunkjønn"], ["**-o:** <el queso>, ost", "**-a:** <la silla>, stol"], ["**-or:** <el color>, farge", "**-ción, -sión:** <la canción>, sang"], ["**-aje:** <el viaje>, reise", "**-dad:** <la ciudad>, by"]]),
      "Ordene på <-ción> er en gavepakke. De svarer til norske ord på *-sjon* og engelske på *-tion*, og alle er hunkjønn: <la información, la situación, la estación>. Den siste betyr stasjon, og også årstid.",
      "### De som lyver\n\nNoen få ord bryter regelen, og det er selvsagt de vanligste. Sju holder lenge.",
      Tab([["Slutter på -a, men er hankjønn", "Slutter på -o, men er hunkjønn"], ["<el día> = dag", "<la mano> = hånd"], ["<el mapa> = kart", "<la foto> = bilde"], ["<el problema> = problem", "<la moto> = motorsykkel"], ["<el idioma> = språk", ""]]),
      "<La foto> og <la moto> er forkortelser for <la fotografía> og <la motocicleta>. De har beholdt kjønnet fra det lange ordet. <Problema> og <idioma> er lånt fra gresk, der de verken var han eller hun, og på spansk havnet de i hankjønn.",
      "Ord på **-e** og på de andre **konsonantene** kan være begge deler: <el coche> (bil), men <la noche> (natt). <El pan> (brød), men <la sal> (salt). Derfor har du hele tiden lært ordet *med* artikkel. Den som pugger <noche>, må pugge én gang til. Den som pugger <la noche>, er ferdig.",
      Glo("Nye ord å sortere", "la casa = hus; la ciudad = by; el viaje = reise; la canción = sang; el coche / el carro = bil; la flor = blomst; el mapa = kart; el problema = problem; el idioma = språk; la mano = hånd; la foto = bilde; la puerta = dør; la ventana = vindu; el árbol = tre; la calle = gate; el pueblo = landsby, tettsted"),
      "Kjønnet på folk følger oftest personen: <el profesor, la profesora>. Noen ord er like for begge, og da er det bare artikkelen som skiller: <el artista, la artista>.",
      Feil("Mange skriver <la problema> og <un mano>.", "<El problema, una mano.> De sju unntakene er så vanlige at du møter minst ett av dem hver dag. Skriv dem på en lapp, og la lappen ligge i pennalet til de sitter."),
      Eks("Finn kjønnet på fire ord du aldri har sett: <televisión, equipaje, felicidad, motor>.", ["<Televisión> slutter på -sión: <la televisión> (fjernsyn).", "<Equipaje> slutter på -aje: <el equipaje> (bagasje).", "<Felicidad> slutter på -dad: <la felicidad> (lykke).", "<Motor> slutter på -or: <el motor> (motor)."]),
      Regel("<El, un> = hankjønn. <La, una> = hunkjønn. -o, -or, -aje mot -a, -ción, -dad. Lær alltid ordet med artikkel.")
    ],
    oppg: [
      O(1, "Skriv <el> eller <la> foran.\n\na) ___ mesa\n\nb) ___ libro\n\nc) ___ ventana\n\nd) ___ queso\n\ne) ___ perro", "a) <la> b) <el> c) <la> d) <el> e) <el>"),
      O(2, "Skriv ordet med ubestemt artikkel.\n\na) en sang\n\nb) en by\n\nc) en reise\n\nd) en farge", "a) <una canción> b) <una ciudad> c) <un viaje> d) <un color>"),
      Sorter(3, "Her er bare unntak og nøtter. Sorter dem.", { "<el>": ["día", "problema", "coche", "idioma"], "<la>": ["mano", "moto", "noche", "flor"] }),
      O(4, "Du har aldri sett disse ordene. Bruk endelsen til å sette riktig bestemt artikkel, og gjett hva de betyr.\n\na) <estación>\n\nb) <garaje>\n\nc) <universidad>\n\nd) <actor>", "a) <la estación>, stasjon b) <el garaje>, garasje c) <la universidad>, universitet d) <el actor>, skuespiller"),
      O(5, "En elev skriver: <Tengo un problema. El foto de mi casa está en la coche, y la mapa está en una mochila.>\n\na) Finn de tre feilene og rett dem.\n\nb) Ett av ordene ser galt ut, men er riktig. Hvilket?", "a) <La foto, el coche, el mapa.> b) <Un problema>: Det slutter på -a, men er hankjønn.")
    ]
  }, {
    navn: "Flertall", ferd: ["es8-flertall"], antall: 1, inn: [
      "Norsk er umulig på dette punktet. Én bok, to *bøker*. Ei bok er fri til å gjøre som hun vil. Spansk har én regel med to deler, og den gjelder hele språket:\n\n- Slutter ordet på **vokal**, setter du på **-s**.\n- Slutter det på **konsonant**, setter du på **-es**.",
      { f: setning([[["el gato", null], ["los gato", FAG], ["s", TERRA, "vokal: -s"]], [["la flor", null], ["las flor", FAG], ["es", TERRA, "konsonant: -es"]]]), t: "Katten, kattene. Blomsten, blomstene." },
      "Grunnen er uttalen. *Flors* er tungt å si for en som er vant til vokaler overalt. Med en liten e imellom går det av seg selv.",
      "### Artikkelen må bli med\n\nI flertall får også artikkelen ny form. Bare <el> oppfører seg litt rart.",
      Tab([["Entall", "Flertall", "Eksempel"], ["<el>", "<los>", "<los libros> = bøkene"], ["<la>", "<las>", "<las casas> = husene"], ["<un>", "<unos>", "<unos libros> = noen bøker"], ["<una>", "<unas>", "<unas casas> = noen hus"]]),
      "<Unos> og <unas> betyr «noen» eller «et par». Skal du bare si *bøker* i sin alminnelighet, sløyfer du ofte artikkelen: <Tengo libros en la mochila>, «jeg har bøker i sekken».",
      "### Tre finurligheter\n\n**-z blir -c-.** Spansk liker ikke *ze*. Slutter ordet på -z, bytter du til c før -es: <el lápiz, los lápices> (blyant), <una vez, dos veces> (gang), <el pez, los peces> (fisk). Uttalen er den samme.",
      "**-ción mister aksenten.** <La canción> har aksent fordi trykket ligger på siste stavelse. I flertall kommer det en stavelse til, og da ligger trykket på nest siste, der det skal ligge: <las canciones>. Aksenten har gjort jobben sin og kan gå hjem. Det samme skjer med <el jamón, los jamones> og <el ratón, los ratones>.",
      "**Noen er like.** Ord på -s der trykket ikke er på siste stavelse, forandrer seg ikke: <el lunes, los lunes>, <el cumpleaños, los cumpleaños>, <el paraguas, los paraguas> (paraply).",
      { f: setning([[["lápiz", null, "blyant"], ["lápices", FAG, "z blir c"]], [["canción", null, "sang"], ["canciones", FAG, "aksenten går"]], [["lunes", null, "mandag"], ["lunes", FAG, "ingen endring"]]]) },
      "### Gutter og jenter sammen\n\n<Los amigos> kan være bare gutter, eller både gutter og jenter. <Las amigas> er bare jenter. Slik har det vært i mange hundre år. En del synes det er urimelig at tjue jenter og én gutt blir <los alumnos>, og skriver <los alumnos y las alumnas>, eller velger et ord som passer for alle, som <la clase>. Du møter begge deler, og du kan bruke det du vil.",
      Les("En la mochila de Hugo", `En la mochila de Hugo hay tres libros, dos lápices, unos papeles, una naranja y dos calcetines. Los calcetines no son de Hugo. || I sekken til Hugo er det tre bøker, to blyanter, noen papirer, en appelsin og to sokker. Sokkene er ikke Hugos.`, { ord: "el calcetín = sokk" }),
      Feil("Mange skriver <los flors>, <dos lápizes> og <la canciónes>.", "<Las flores, dos lápices, las canciones.> Spør deg selv tre ting: Hva slutter ordet på? Er det en z der? Har artikkelen fått flertall?"),
      Eks("Sett i flertall: <el examen fácil>.", ["Artikkelen: <el> blir <los>.", "<Examen> slutter på konsonant, altså -es: <exámenes>. Trykket ligger på samme sted, men nå er det den tredje stavelsen fra slutten, så det trengs aksent.", "<Fácil> må også bli med: <fáciles>.", "<Los exámenes fáciles.>"]),
      Regel("Vokal + -s, konsonant + -es. <El> → <los>, <la> → <las>. z → c, og -ción → -ciones uten aksent."),
      Gjor("Gå til kjøkkenet og tell: <tres vasos, seis manzanas, dos …> Si aldri tallet uten tingen. Det er endelsen du øver på.")
    ],
    oppg: [
      O(1, "Skriv i flertall med artikkel.\n\na) <el perro>\n\nb) <la mesa>\n\nc) <el color>\n\nd) <la ciudad>", "a) <los perros> b) <las mesas> c) <los colores> d) <las ciudades>"),
      O(2, "Skriv på spansk.\n\na) to hester\n\nb) tre blomster\n\nc) fem glass\n\nd) noen bilder", "a) <dos caballos> b) <tres flores> c) <cinco vasos> d) <unas fotos>"),
      O(3, "Skriv i entall med artikkel.\n\na) <los lápices>\n\nb) <las estaciones>\n\nc) <los peces>\n\nd) <los limones>\n\ne) <los martes>", "a) <el lápiz> b) <la estación> c) <el pez> d) <el limón> e) <el martes>"),
      O(4, "Sett hele setningen i flertall. Alle ord som kan endres, skal endres.\n\nEksempel: <El gato es negro.> → <Los gatos son negros.>\n\na) <La casa es blanca.>\n\nb) <El examen es difícil.>\n\nc) <La canción es bonita.> (<bonita> = pen)", "a) <Las casas son blancas.> b) <Los exámenes son difíciles.> c) <Las canciones son bonitas.>"),
      O(5, "Forklar med egne ord:\n\na) Hvorfor har <jamón> aksent, men ikke <jamones>?\n\nb) Hvorfor har <joven> (ung) ingen aksent, når <jóvenes> har?\n\nBruk trykkreglene fra 1B.", "a) <Jamón> slutter på n, og da skulle trykket ligge på nest siste stavelse. Det gjør det ikke, og derfor trengs aksenten. I <jamones> ligger trykket på nest siste, slik regelen sier. b) <Joven> slutter på n og har trykk på nest siste, helt etter regelen. <Jóvenes> har fått en stavelse til, og trykket ligger fortsatt på <jo>, som nå er tredje fra slutten. Da må det merkes.")
    ]
  }, {
    navn: "Adjektiv: et hvitt hus", ferd: ["es8-adjektiv"], antall: 1, inn: [
      "Et adjektiv er et ord som beskriver: rød, liten, morsom, norsk. Du har brukt dem siden kapittel 3. Her er hele systemet på ett sted. Det består av to spørsmål: *hvor* skal det stå, og *hvilken endelse* skal det ha?",
      "### Hvor? Etter\n\nNorsk sier *et hvitt hus*. Spansk sier <una casa blanca>, et hus hvitt. Norsk bøyer også adjektivet (*hvit, hvitt, hvite*), så tanken er ikke fremmed. Bare plassen er ny.",
      { f: setning([[["una", TERRA, "hunkjønn"], ["casa", TERRA, "hunkjønn"], ["blanca", TERRA, "hunkjønn"]]]), t: "Alle tre ordene er enige." },
      "### Hvilken endelse?\n\nDet kommer an på hva adjektivet slutter på.\n\n**Gruppe 1: ord på -o.** De har fire former.",
      { f: fire(), t: "Én svart katt, ei svart ku, to svarte katter, to svarte kyr." },
      "**Gruppe 2: ord på -e og på konsonant.** De har bare to former. Kjønnet spiller ingen rolle, men flertallet gjør det.",
      Tab([["", "Én", "Flere"], ["<verde>", "<un coche verde>, <una casa verde>", "<coches verdes>, <casas verdes>"], ["<azul>", "<un libro azul>, <una silla azul>", "<libros azules>, <sillas azules>"], ["<joven>", "<un chico joven>, <una chica joven>", "<chicos jóvenes>, <chicas jóvenes>"]]),
      "**Gruppe 3: nasjonaliteter og ord på -dor.** De slutter på konsonant, men får likevel -a i hunkjønn. Aksenten forsvinner når det kommer en stavelse til.",
      Tab([["Hankjønn", "Hunkjønn", "Norsk"], ["<español>", "<española>", "spansk"], ["<inglés>", "<inglesa>", "engelsk"], ["<francés>", "<francesa>", "fransk"], ["<trabajador>", "<trabajadora>", "flittig"]]),
      "<Noruego, noruega> og <mexicano, mexicana> er helt vanlige ord på -o. Alle nasjonaliteter skrives med liten bokstav, som på norsk.",
      Glo("Adjektiv du får bruk for", "bueno / buena = god, bra; malo / mala = dårlig; nuevo / nueva = ny; viejo / vieja = gammel (om ting); bonito / bonita = pen, fin; feo / fea = stygg; importante = viktig; popular = populær; noruego / noruega = norsk; mexicano / mexicana = meksikansk; español / española = spansk (om ting og folk); inglés / inglesa = engelsk (om ting og folk); argentino / argentina = argentinsk; colombiano / colombiana = colombiansk"),
      "### Regelen gjelder også på avstand\n\nAdjektivet kan stå langt unna, på den andre siden av <es> eller <son>. Det må likevel rette seg etter ordet det beskriver: <Las manzanas de mi abuela son muy buenas>, eplene til bestemoren min er veldig gode. Det er eplene som er gode, så det blir hunkjønn flertall.",
      "### To som får stå foran\n\n<Bueno> og <grande> hopper ofte fram, og da kan de miste halen. <Un libro bueno> og <un buen libro> betyr det samme. <Buen> brukes bare foran hankjønnsord i entall: <un buen día>, men <una buena idea>. <Grande> blir <gran> foran begge kjønn, og da skifter betydningen: <Una ciudad grande> er en *stor* by. <Una gran ciudad> er en *flott* by. Det er ikke alltid den samme byen.",
      Feil("Mange skriver <Las casas son blanco> eller <Mi amiga es español>.", "<Las casas son blancas. Mi amiga es española.> Den vanligste grunnen er at man er lei etter å ha bøyd to ord riktig. Det tredje må også med."),
      Eks("Skriv på spansk: «to små, engelske biler».", ["Biler: <el coche> er hankjønn, og to er flertall: <dos coches>.", "Små: <pequeño> er i gruppe 1: <pequeños>.", "Engelske: <inglés> er i gruppe 3, hankjønn flertall: <ingleses>, uten aksent.", "Nasjonaliteten står nærmest: <dos coches ingleses pequeños>."]),
      Les("Dos ciudades", `Oslo es una ciudad bonita. No es muy grande. Las casas viejas son rojas, amarillas y blancas, y los inviernos son largos y fríos. || Oslo er en fin by. Den er ikke veldig stor. De gamle husene er røde, gule og hvite, og vintrene er lange og kalde.

        La Ciudad de México es muy grande y tiene museos importantes, calles largas y comida mexicana muy buena. Los inviernos son cortos y tranquilos. || Mexico by er veldig stor og har viktige museer, lange gater og veldig god meksikansk mat. Vintrene er korte og rolige.`),
      Regel("Etter ordet, og enig med det. -o: fire former. -e og konsonant: to former. Nasjonaliteter og -dor: også -a.")
    ],
    oppg: [
      O(1, "Velg riktig form.\n\na) una vaca (blanco / blanca)\n\nb) dos perros (negro / negros)\n\nc) la comida (mexicano / mexicana)\n\nd) unas flores (amarillas / amarillos)", "a) <blanca> b) <negros> c) <mexicana> d) <amarillas>"),
      O(2, "Skriv på spansk.\n\na) et nytt hus\n\nb) en blå bil\n\nc) to viktige bøker\n\nd) noen røde epler", "a) <una casa nueva> b) <un coche azul> c) <dos libros importantes> d) <unas manzanas rojas>"),
      O(3, "Skriv om fra gutt til jente.\n\na) <Es un chico inglés muy simpático.>\n\nb) <El profesor nuevo es español.>\n\nc) <Mis primos son trabajadores y tranquilos.>", "a) <Es una chica inglesa muy simpática.> b) <La profesora nueva es española.> c) <Mis primas son trabajadoras y tranquilas.>"),
      O(4, "Hva er forskjellen? Oversett begge.\n\na) <un gran perro> og <un perro grande>\n\nb) <Tengo un amigo viejo> og <Mi abuelo es mayor>\n\nc) <la chica inglesa> og <la clase de inglés>", "a) En flott hund, og en stor hund. b) En venn som er gammel, og at bestefaren min er gammel (<mayor> er det høflige ordet om folk). c) Den engelske jenta, og engelsktimen: <inglés> er her navnet på språket og bøyes ikke."),
      W(5, "Beskriv stedet du bor på med minst seks setninger og åtte adjektiv. Sett strek under hvert adjektiv og pek på ordet det retter seg etter.", "<Vivo en un pueblo pequeño y tranquilo. Las casas son blancas y rojas. La escuela es nueva y muy grande. Hay una calle larga con árboles viejos. Los inviernos son fríos. Las personas son simpáticas, pero un poco tímidas.> (<Las personas> er folk, i hunkjønn også når det er menn med.)")
    ]
  }, {
    navn: "Å være og å ha: ser og tener", ferd: ["es8-ser"], antall: 1, inn: [
      "Du har brukt <soy, eres, es> og <tengo, tienes, tiene> siden første uke. Nå skal du få se resten av familien. Disse to verbene er uregelmessige, og det er fordi de er de mest brukte. Ord som brukes hele tiden, slites skjeve, som en trapp.",
      "### Hvem er det snakk om?\n\nFørst de små ordene for personer. De heter pronomen.",
      Tab([["Entall", "Flertall"], ["<yo> = jeg", "<nosotros, nosotras> = vi"], ["<tú> = du", "<vosotros, vosotras> = dere (Spania)"], ["<él> = han, <ella> = hun", "<ellos, ellas> = de"], ["<usted> = De (høflig)", "<ustedes> = dere"]]),
      "<Nosotras>, <vosotras> og <ellas> brukes når alle er jenter. <Vosotros> brukes nesten bare i Spania. I hele Latin-Amerika sier man <ustedes>, også til venner. Merk hvilken form <usted> og <ustedes> får: samme som *han* og *de*, ikke samme som *du*.",
      { f: Boy("ser", "å være", ["s|oy", "er|es", "|es", "s|omos", "s|ois", "s|on"], ["<Soy Amina.>", "<¿Eres de Oslo?>", "<Es mi abuela.>", "<Somos amigos.>", "<¿Sois hermanos?>", "<Son de Bogotá.>"]), t: "<Ser> må pugges. Det finnes ikke noe mønster å støtte seg til." },
      "<Ser> bruker du til å si hvem noen er, hvor de er fra, hvordan de er, og hva klokka er. Når du skal si hvor noe *befinner seg*, eller hvordan noen *har det*, bruker spansk et annet verb, <estar>. Du har møtt det i <¿Cómo estás?> i 1A og i <está en la mesa>. Resten av <estar> hører til 9. trinn.",
      { f: Boy("tener", "å ha", ["ten|go", "tien|es", "tien|e", "ten|emos", "ten|éis", "tien|en"], ["<Tengo un gato.>", "<¿Tienes hambre?>", "<Tiene seis años.>", "<Tenemos español.>", "<¿Tenéis hermanos?>", "<Tienen dos coches.>"]), t: "<Tener> har mer orden i seg enn det ser ut til." },
      "Se på <tener> én gang til. Endelsene er helt vanlige, bortsett fra i <tengo>. Men inne i ordet blir <e> til <ie> når trykket ligger der: <TIE-nes, TIE-ne, TIE-nen>. I <te-NE-mos> og <te-NÉIS> ligger trykket lenger bak, og da får e-en være i fred.",
      "### Det man har på spansk\n\nEt lite knippe uttrykk har <tener> der norsk har *være*. Du kan de tre første.",
      Tab([["Spansk", "Norsk", "Ordrett"], ["<Tengo trece años.>", "Jeg er 13 år.", "Jeg har tretten år."], ["<Tengo hambre.>", "Jeg er sulten.", "Jeg har sult."], ["<Tengo sed.>", "Jeg er tørst.", "Jeg har tørst."], ["<Tengo frío.>", "Jeg fryser.", "Jeg har kulde."], ["<Tengo sueño.>", "Jeg er trøtt.", "Jeg har søvn."]]),
      "### Slipp pronomenet\n\nFormen forteller hvem det er. <Somos> kan bare være *vi*. Derfor sier man <Somos amigos>, ikke <Nosotros somos amigos>. Pronomenet tar du med når du vil understreke eller sammenligne: <Yo soy de Oslo, pero ella es de Bogotá>.",
      "I Argentina bruker Thiago <vos> i stedet for <tú>, og verbene følger med: <vos sos> (du er) og <vos tenés> (du har). Du trenger bare å kjenne det igjen.",
      Dia(`Camila: ¿Sois hermanos? = Er dere søsken?
        Hugo: Sí, somos hermanos. Lucía tiene trece años y yo tengo diez. = Ja, vi er søsken. Lucía er tretten år, og jeg er ti.
        Lucía: Y tenemos un perro. = Og vi har en hund.
        Camila: ¿Tenéis hambre? = Er dere sultne?
        Hugo: ¡Siempre! = Alltid!`),
      "Camila er fra Bogotá og ville vanligvis ha sagt <¿Son hermanos?> og <¿Tienen hambre?> Hun er høflig og snakker spansk på spanjolenes vis når hun snakker med spanjoler. Det går helt fint å la være.",
      Feil("Mange skriver <Soy trece años> og <Nosotros es amigos>.", "<Tengo trece años.> Alder er noe man har. Og <somos amigos>: <es> er bare for én."),
      Regel("<Soy, eres, es, somos, sois, son.> <Tengo, tienes, tiene, tenemos, tenéis, tienen.> Alder, sult, tørst, kulde og søvn: <tener>."),
      Gjor("Si de seks formene av <ser> i takt mens du går, én per skritt. Så <tener>. Når du kan dem så godt at du kan tenke på noe annet samtidig, er du ferdig.")
    ],
    oppg: [
      Par(1, "Koble form og person.", "soy = jeg / eres = du / tiene = han / somos = vi / tienen = de"),
      O(2, "Skriv riktig form av <ser>.\n\na) Nosotros ___ de Noruega.\n\nb) Los perros ___ negros.\n\nc) ¿Tú ___ Hugo?\n\nd) Mateo y tú ___ amigos.", "a) <somos> b) <son> c) <eres> d) <sois> (Mateo og du er *dere*. I Latin-Amerika: <son>.)"),
      O(3, "Skriv riktig form av <tener>, og oversett.\n\na) Mis padres ___ un coche viejo.\n\nb) Hugo y yo ___ hambre.\n\nc) ¿Vosotros ___ examen hoy?\n\nd) Yo ___ frío.", "a) <tienen>. Foreldrene mine har en gammel bil. b) <tenemos>. Hugo og jeg er sultne. c) <tenéis>. Har dere prøve i dag? d) <tengo>. Jeg fryser."),
      O(4, "Oversett til spansk.\n\na) Vi er tørste.\n\nb) Hun er fra Mexico, og hun er femten år.\n\nc) Er dere trøtte? (til venner i Spania)\n\nd) Bøkene er nye, men de er ikke gode.", "a) <Tenemos sed.> b) <Es de México y tiene quince años.> c) <¿Tenéis sueño?> d) <Los libros son nuevos, pero no son buenos.>"),
      W(5, "Skriv en tekst på seks til åtte setninger om deg og en venn. Bruk <ser> og <tener> i minst fire forskjellige former til sammen. Understrek dem.", "<Mi amigo se llama Ali. Somos de Drammen. Yo tengo trece años y Ali tiene catorce. Ali es alto y muy divertido. Yo soy un poco tímida. Tenemos un perro… no, el perro es de Ali. ¡Pero siempre tenemos hambre!>")
    ]
  }];
  BOKER["spansk-8"].kap6 = del1;
  return [];
}];
