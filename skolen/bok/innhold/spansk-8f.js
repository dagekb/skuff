/* Spansk 8, kapittel 6, andre halvdel: verbene, gustar, spørsmål og nektelse. Setter sammen kapitlet med delene fra spansk-8e.js. */
BOKER["spansk-8"].mer = [...(BOKER["spansk-8"].mer || []), () => {
  const { FAG, MORK, GRAA, TERRA, BLAA, GRONN, SENNEP, LILLA, HVIT, r, s, c, p, g, el, tx, fig, pil, Glo, Dia, Les, Boy, setning, arket, O, W, Par, Bygg, Sorter, Rekke, Valg, Feil, Regel, Note, Gjor, To, Eks, Tab, Spm, Kan, ut } = BOKER["spansk-8"].verktoy();
  // Stammen og endelsen: ta av, sett på
  const stamme = () => fig(640, 250, r(0, 0, 640, 250, "#f1f6f8") + r(40, 30, 180, 62, FAG, 6) + r(220, 30, 80, 62, GRAA, 6) + tx(130, 72, "cant", { s: 34, f: HVIT }) + tx(260, 72, "ar", { s: 34, f: HVIT }) + tx(330, 70, "å synge", { s: 24, a: "start", v: 600 }) + s("M228 24L292 98", TERRA, 6) + [["o", "jeg synger"], ["amos", "vi synger"]].map(([e, n], i) => r(40, 116 + i * 68, 180, 54, FAG, 6) + r(220, 116 + i * 68, 110, 54, TERRA, 6) + tx(130, 154 + i * 68, "cant", { s: 32, f: HVIT }) + tx(275, 154 + i * 68, e, { s: 32, f: HVIT }) + tx(350, 152 + i * 68, n, { s: 24, a: "start", v: 600 })).join(""), "Verbet cantar er delt i cant og ar. Ar er strøket over. Under står cant pluss o, jeg synger, og cant pluss amos, vi synger.", 560);
  // Gustar: tingen peker på personen
  const gustar = () => { const rad = (y, a, b, d, f, n) => r(24, y, 90, 60, HVIT, 6, `stroke="${GRAA}" stroke-width="2"`) + tx(69, y + 40, a, { s: 28 }) + r(124, y, 160, 60, f, 6) + tx(204, y + 40, b, { s: 28, f: HVIT }) + r(294, y, 322, 60, f, 6) + tx(455, y + 40, d, { s: 28, f: HVIT }) + tx(69, y + 88, "meg", { s: 20, v: 600 }) + tx(204, y + 88, "behager", { s: 20, v: 600 }) + tx(455, y + 88, n, { s: 20, v: 600 }); return fig(640, 250, r(0, 0, 640, 250, "#f1f6f8") + rad(20, "Me", "gusta", "el chocolate", FAG, "sjokoladen") + rad(136, "Me", "gustan", "los churros", TERRA, "churrosene"), "To setninger: Me gusta el chocolate, og Me gustan los churros. Verbet følger det som blir likt: gusta ved én ting, gustan ved flere.", 600); };
  const del2 = [{
    navn: "Verb på -ar", ferd: ["es8-ar"], antall: 1, inn: [
      "På norsk er *snakker* likt for alle: jeg snakker, du snakker, vi snakker. Det er behagelig, men da må vi alltid si hvem det er. På spansk ligger personen i endelsen. Det gir mer å lære og mindre å si.\n\nDe aller fleste spanske verb slutter på **-ar**, og nesten alle bøyes likt. Lærer du ett, kan du flere tusen.",
      { f: Boy("hablar", "å snakke", ["habl|o", "habl|as", "habl|a", "habl|amos", "habl|áis", "habl|an"], ["<Hablo un poco.>", "<¿Hablas inglés?>", "<Habla con Carmen.>", "<Hablamos español.>", "<¿Habláis noruego?>", "<Hablan mucho.>"]), t: "Mønsteret for alle vanlige verb på -ar." },
      "### Ta av, sett på\n\nTa bort <-ar> fra grunnformen. Det som er igjen, heter **stammen**. Sett på endelsen for den det gjelder.",
      { f: stamme(), t: "Stammen er den samme hele veien. Bare halen byttes." },
      "Endelsene er altså <-o, -as, -a, -amos, -áis, -an>. Legg merke til hvor mye a det er. Bare jeg-formen slipper unna. Hør også på trykket: <HA-blo, HA-blas, HA-bla>, men <ha-BLA-mos> og <ha-BLÁIS>.",
      Glo("Verb på -ar", "hablar = snakke; cantar = synge; bailar = danse; cocinar = lage mat; lavar = vaske; escuchar = høre på; estudiar = studere, lære; trabajar = arbeide; comprar = kjøpe; viajar = reise; visitar = besøke; mirar = se på; llevar = ha på seg, bære; ganar = vinne; llegar = komme fram; usar = bruke; echar = helle i, ha i; descansar = hvile"),
      "### Hvem er de til sammen?\n\nNår det står navn i setningen, må du regne ut hvem de er til sammen.",
      Tab([["Det står", "Det er", "Endelse"], ["<Mateo y yo>", "vi", "<cocinamos>"], ["<Lucía y tú>", "dere", "<cocináis> (Latin-Amerika: <cocinan>)"], ["<Hugo y Lucía>", "de", "<cocinan>"], ["<mi familia>", "den, altså én", "<cocina>"]]),
      "Den siste er lumsk. En familie består av flere, men *ordet* er entall. Derfor <Mi familia cocina mucho>, ikke <cocinan>.",
      "### Snakker, eller holder på å snakke?\n\nSpansk nåtid dekker begge deler, akkurat som den norske. <Hablo español> kan bety at du kan spansk, eller at du snakker spansk nå. Du trenger ikke tenke på det engelske *-ing*.",
      Dia(`Jonas: ¿Habláis inglés en casa? = Snakker dere engelsk hjemme?
        Lucía: No, hablamos español. ¿Y tú? = Nei, vi snakker spansk. Og du?
        Jonas: Yo hablo noruego, pero canto en español. = Jeg snakker norsk, men jeg synger på spansk.
        Lucía: ¿Cantas? ¿Qué cantas? = Synger du? Hva synger du?
        Jonas: Canciones de amor. Muy mal. = Kjærlighetssanger. Veldig dårlig.`),
      Les("Un domingo en casa de Mateo", `El domingo mi madre no trabaja. Descansa y escucha música. Mi abuela y yo cocinamos. Ella canta y yo lavo los platos. || På søndag arbeider ikke moren min. Hun hviler og hører på musikk. Bestemor og jeg lager mat. Hun synger, og jeg vasker tallerkenene.

        A las dos llegan mis primas. Hablan, bailan y ganan siempre al ajedrez. || Klokka to kommer kusinene mine. De snakker, danser og vinner alltid i sjakk.`, { ord: "el plato = tallerken" }),
      Feil("Mange skriver <yo hablar> eller <Mateo cocino>.", "Grunnformen er bare for ordboka og for <quiero …> og lignende. Når noen gjør noe, må verbet bøyes: <yo hablo, Mateo cocina>. Og -o er alltid *jeg*, også når det er en gutt."),
      Eks("Skriv på spansk: «Camila og jeg besøker Mateo.»", ["Hvem? Camila og jeg er *vi*. Endelsen er <-amos>.", "Besøke: <visitar>. Stammen er <visit->.", "<Camila y yo visitamos a Mateo.> Den lille <a> kommer med når det er en person som blir besøkt."]),
      Regel("Ta bort -ar. Sett på <-o, -as, -a, -amos, -áis, -an>."),
      "### Arket: hvem gjør hva?",
      { f: arket(6, ["maate"]), t: "De små hullene midt i linjene er på én bokstav hver." },
      "<Lavo, cocino, echo.> Alle er jeg-former. <Echar> er å ha i, og <a fuego lento> betyr «på svak varme». Det er Esperanza som forteller hva *hun* gjør, steg for steg. Vanlige oppskrifter gir ordrer: vask, kok, hell. Denne er skrevet mer som en dagbok.\n\nDen siste linja er nesten hel: <Escondo la a_ _ _ _ _ _a en el arroz.> Amina slår opp <esconder>. Hun ser på svaret en god stund før hun sender det. Det betyr *å gjemme*."
    ],
    oppg: [
      O(1, "Hvem gjør det? Svar på norsk med pronomen.\n\na) <canto>\n\nb) <trabajan>\n\nc) <compras>\n\nd) <viajamos>\n\ne) <estudiáis>", "a) jeg b) de (eller dere, <ustedes>) c) du d) vi e) dere (i Spania)"),
      O(2, "Skriv riktig form.\n\na) Yo ___ (bailar) salsa.\n\nb) Lucía ___ (cantar) flamenco.\n\nc) Nosotros ___ (estudiar) español.\n\nd) Los chicos ___ (escuchar) música.", "a) <bailo> b) <canta> c) <estudiamos> d) <escuchan>"),
      O(3, "Regn ut hvem de er til sammen, og skriv riktig form av <cocinar>.\n\na) Mi madre y yo\n\nb) Hugo y tú (i Spania)\n\nc) La clase\n\nd) Carmen y Mateo", "a) <cocinamos> b) <cocináis> c) <cocina> d) <cocinan>"),
      O(4, "Oversett til spansk.\n\na) Moren min arbeider på lørdager.\n\nb) Snakker du engelsk?\n\nc) Vi kjøper brød og ost.\n\nd) De reiser til Spania om sommeren. (til: <a>, om sommeren: <en verano>)", "a) <Mi madre trabaja los sábados.> b) <¿Hablas inglés?> c) <Compramos pan y queso.> d) <Viajan a España en verano.>"),
      O(5, "Skriv om teksten så den handler om *dere to*, deg og bestemor, og ikke bare deg. Alle verbene må endres.\n\n<El sábado cocino con mi abuela. Compro arroz y leche. Lavo el arroz, canto y escucho música.>\n\nBegynn slik: <El sábado mi abuela y yo …>", "<El sábado mi abuela y yo cocinamos. Compramos arroz y leche. Lavamos el arroz, cantamos y escuchamos música.>")
    ]
  }, {
    navn: "Verb på -er og -ir", ferd: ["es8-erir"], antall: 1, inn: [
      "Det er to grupper igjen, og de er nesten én. Verb på **-er** og **-ir** har like endelser i fire av seks former. Der -ar-verbene hadde a, har disse e.",
      { f: Boy("comer", "å spise", ["com|o", "com|es", "com|e", "com|emos", "com|éis", "com|en"], ["<Como fruta.>", "<¿Comes carne?>", "<Come mucho.>", "<Comemos a las dos.>", "<¿Coméis pescado?>", "<Comen en casa.>"]) },
      { f: Boy("vivir", "å bo, å leve", ["viv|o", "viv|es", "viv|e", "viv|imos", "viv|ís", "viv|en"], ["<Vivo en Oslo.>", "<¿Dónde vives?>", "<Vive en Bogotá.>", "<Vivimos aquí.>", "<¿Vivís en Sevilla?>", "<Viven con Carmen.>"]) },
      "### Hvor er de ulike?\n\nBare i *vi* og *dere*. Der husker verbet hvilken familie det kommer fra: <com**e**mos> med e, <viv**i**mos> med i.",
      Tab([["", "-ar", "-er", "-ir"], ["jeg", "<hablo>", "<como>", "<vivo>"], ["du", "<hablas>", "<comes>", "<vives>"], ["han, hun", "<habla>", "<come>", "<vive>"], ["vi", "<hablamos>", "<comemos>", "<vivimos>"], ["dere", "<habláis>", "<coméis>", "<vivís>"], ["de", "<hablan>", "<comen>", "<viven>"]], "Alle tre gruppene. Les tabellen bortover, og se hvor lite som skifter."),
      "Se på raden med *vi*. Alle slutter på <-mos>. Se på *du*: Alle slutter på <-s>. *De* slutter på <-n>. Det gjelder nesten alle verb på spansk, i alle tider. Når du hører <-mos>, handler det om *oss*.",
      Glo("Verb på -er og -ir", "comer = spise; beber = drikke; leer = lese; correr = løpe; aprender = lære (seg); vender = selge; comprender = forstå; esconder = gjemme; vivir = bo, leve; escribir = skrive; abrir = åpne; recibir = få, motta; compartir = dele"),
      "<Leer> ser rar ut, men følger regelen helt: Stammen er <le->, og så kommer endelsene: <leo, lees, lee, leemos, leéis, leen>. To e-er på rad uttales begge: /LE-e/.",
      "### Når noen spør deg\n\nSpørsmålet kommer med <-es>, og svaret går ut med <-o>. Det er et ballspill.",
      Dia(`Mateo: ¿Qué lees? = Hva leser du?
        Amina: Leo un libro en español. = Jeg leser en bok på spansk.
        Mateo: ¿Comprendes todo? = Forstår du alt?
        Amina: No, comprendo la mitad. = Nei, jeg forstår halvparten.
        Mateo: ¿Y qué escribes? = Og hva skriver du?
        Amina: Escribo la otra mitad. = Jeg skriver den andre halvparten.`),
      Les("El chat de los seis", `Somos seis y vivimos en cinco ciudades. Escribimos mucho. Por la mañana leo los mensajes de Camila. Ella vive en Bogotá y escribe por la noche. || Vi er seks og bor i fem byer. Vi skriver mye. Om morgenen leser jeg meldingene til Camila. Hun bor i Bogotá og skriver om kvelden.

        Aprendemos español, y Mateo, Camila, Lucía y Thiago aprenden un poco de noruego. Comparten fotos y nosotros abrimos el libro. || Vi lærer spansk, og Mateo, Camila, Lucía og Thiago lærer litt norsk. De deler bilder, og vi åpner boka.`, { av: "Amina", ord: "el mensaje = melding; la mitad = halvparten; todo = alt" }),
      "Når det er kveld i Bogotá, er det natt i Oslo. Camila skriver klokka ti, og da er klokka fire om morgenen hos Amina.",
      Feil("Mange skriver <vivemos> og <comimos>.", "Byttet om. <Viv**ir**: vivimos. Com**er**: comemos.> Se på grunnformen, og ta med vokalen derfra."),
      Eks("Skriv på spansk: «Broren min og jeg deler rom.» Å dele er <compartir>, og rommet er <la habitación>.", ["Broren min og jeg er *vi*.", "<Compartir> er et -ir-verb. Vi-formen er <-imos>.", "Spansk har artikkelen med: <Mi hermano y yo compartimos la habitación.>"]),
      Regel("Jeg <-o>, du <-es>, han/hun <-e>, de <-en>. Vi og dere: <-emos, -éis> eller <-imos, -ís>, etter grunnformen."),
      Note("Verb som bryter mønsteret, finnes, og flere av dem er vanlige. Du kan alt <ser>, <tener> og noen former av <jugar> og <querer>. Resten av de uregelmessige kommer på 9. trinn. Hvordan man forteller om noe som *har* skjedd, kommer på 10. Til da klarer du deg fint i nåtid."),
      To("Kast ball. Den ene sier et verb i du-form (<¿Vives?>), den andre svarer i jeg-form (<Vivo.>) og kaster et nytt verb tilbake. Hvem mister ballen først? Alene: Skriv ti verb på lapper, trekk, og si alle seks formene.")
    ],
    oppg: [
      Sorter(1, "Hvilken gruppe hører verbet til?", { "-ar": ["cantar", "comprar"], "-er": ["beber", "leer"], "-ir": ["abrir", "escribir"] }),
      O(2, "Skriv riktig form.\n\na) Yo ___ (leer) por la noche.\n\nb) Tú ___ (comer) mucho pan.\n\nc) Nosotros ___ (vivir) en Noruega.\n\nd) Mis abuelos ___ (beber) café.", "a) <leo> b) <comes> c) <vivimos> d) <beben>"),
      O(3, "Svar på spansk med hel setning.\n\na) <¿Dónde vives?>\n\nb) <¿Qué bebes por la mañana?>\n\nc) <¿Coméis pescado en casa?>\n\nd) <¿Lees mucho?>", "For eksempel: a) <Vivo en Kristiansand.> b) <Bebo agua y leche.> c) <Sí, comemos pescado los martes.> d) <No, no leo mucho.>"),
      O(4, "Finn feilen, og rett den.\n\na) <Mis padres vive en Tromsø.>\n\nb) <Lucía y yo escribemos una carta.> (<la carta> = brev)\n\nc) <¿Tú comprende el libro?>\n\nd) <Mi familia comen a las cinco.>", "a) <viven> b) <escribimos> c) <comprendes> d) <come>, for familien er entall"),
      O(5, "Fyll inn verbene i riktig form: <aprender, vivir, comer, leer, trabajar, compartir>. Hvert verb brukes én gang.\n\n<Mis primos (1) ___ en Barcelona. Mi primo Pau (2) ___ en un café y su hermana (3) ___ noruego en la escuela. Los domingos ellos y mis tíos (4) ___ una paella muy grande. Yo (5) ___ los mensajes de Pau, y nosotros (6) ___ fotos.> (<su> = hans, hennes)", "1 <viven>, 2 <trabaja>, 3 <aprende>, 4 <comen>, 5 <leo>, 6 <compartimos>")
    ]
  }, {
    navn: "Å like: me gusta", ferd: ["es8-gustar"], antall: 1, inn: [
      "På spansk liker du ikke sjokolade. Det er sjokoladen som gjør noe med deg. <Me gusta el chocolate> betyr ordrett «meg behager sjokoladen». Norsk hadde noe lignende før. *Det behager meg* står i gamle bøker.\n\nMer rart er det ikke. Resten følger av det.",
      { f: gustar(), t: "Det er tingen som styrer verbet, ikke du." },
      "### Bare to former\n\nSiden det er tingen som er sjefen, trenger du nesten bare *han/hun*-formen og *de*-formen:\n\n- <gusta> om **én ting**, eller om noe du liker å **gjøre**: <Me gusta el queso. Me gusta bailar.>\n- <gustan> om **flere ting**: <Me gustan los gatos.>",
      "To detaljer. Tingen har **artikkel**: <Me gusta *el* queso>, også når du mener ost i sin alminnelighet. Og verbet du liker å gjøre, står i **grunnform**: <Me gusta leer>, uansett hvor mange ting du liker å gjøre.".replace("*el* queso", "el queso"),
      "### Hvem liker det?\n\nDet lille ordet foran sier hvem. Verbet bryr seg ikke.",
      Tab([["Hvem", "Spansk", "Uttale"], ["jeg", "<me gusta>", "me GOS-ta"], ["du", "<te gusta>", "te GOS-ta"], ["han, hun", "<le gusta>", "le GOS-ta"], ["vi", "<nos gusta>", "nås GOS-ta"], ["dere (Spania)", "<os gusta>", "ås GOS-ta"], ["de, dere", "<les gusta>", "les GOS-ta"]]),
      "<Le> kan være både *han* og *hun*. Skal du si navnet, setter du <a> foran, og <le> blir stående: <A Mateo le gusta dibujar>, «Mateo liker å tegne». Det føles som å si det to ganger. Det *er* å si det to ganger, og det skal være slik. Er det flere, blir det <les>: <A mis padres les gusta el café>.",
      "### Ikke like\n\n<No> settes foran det lille ordet: <No me gusta el café.> <A Hugo no le gustan los exámenes.>",
      { rad: [{ f: setning([[["me encanta", GRONN, "elsker"]], [["me gusta mucho", FAG, "liker veldig godt"]], [["me gusta", FAG, "liker"]]], { b: 420 }) }, { f: setning([[["no me gusta mucho", SENNEP, "liker ikke så godt"]], [["no me gusta", TERRA, "liker ikke"]], [["no me gusta nada", TERRA, "liker ikke i det hele tatt"]]], { b: 420 }) }] },
      "<Me encanta> følger samme regel som <me gusta>. Er det flere ting, blir det <me encantan>: <Me encantan los perros.>",
      "### Jeg også, ikke jeg heller\n\nEr du enig, svarer du <a mí también> (jeg også). Er dere enige om å *ikke* like noe, svarer du <a mí tampoco> (ikke jeg heller). Er du uenig, svarer du <a mí no> eller <a mí sí>.",
      Dia(`Camila: Me gustan los videojuegos. ¿Y a ti? = Jeg liker dataspill. Og du?
        Jonas: A mí también. ¿Te gusta cantar? = Jeg også. Liker du å synge?
        Camila: Sí, me encanta. = Ja, jeg elsker det.
        Jonas: A mí también, pero a mi familia no le gusta. = Jeg også, men familien min liker det ikke.
        Camila: ¿Por qué? = Hvorfor?
        Jonas: Porque canto por la noche. = Fordi jeg synger om natta.`),
      Glo("Å like", "me gusta = jeg liker (én ting, å gjøre); me gustan = jeg liker (flere ting); te gusta = du liker; le gusta = han, hun liker; nos gusta = vi liker; les gusta = de liker; me encanta = jeg elsker; mucho = mye, veldig godt; nada = ingenting, i det hele tatt; también = også; tampoco = heller ikke; a mí también = jeg også; a mí tampoco = ikke jeg heller; ¿y a ti? = og du?"),
      Feil("Mange skriver <Yo gusto el chocolate> og <Me gusta los gatos>.", "<Me gusta el chocolate.> <Yo> har ingenting der å gjøre. Og <me gusta**n** los gatos>, for katter er flere. Du skal ikke tenke på hvor mange som liker, bare på hvor mye det er å like."),
      Eks("Skriv på spansk: «Foreldrene mine liker katter.»", ["Hva er det som likes? Katter, flertall: <gustan los gatos>.", "Hvem liker? De: <les gustan los gatos>.", "Navn på hvem, med <a> foran: <A mis padres les gustan los gatos.>"]),
      Regel("<Gusta> + én ting eller grunnform. <Gustan> + flere ting. <Me, te, le, nos, os, les> sier hvem. <No> helt foran."),
      Gjor("Ti sekunder på hver: Si fem ting du liker, tre du ikke liker, og én du elsker. Så sier du det samme om en i familien, med <a mi …> foran."),
      "### Arket: Han liker risen\n\nNesten nederst på arket står det: <Hoy canta. Le gusta el arroz.> <Hoy> er i dag. *I dag synger han. Han liker risen.*\n\n«Han synger fordi han liker maten?» skriver Lucía.\n\n«Carmen sier at man måtte synge når man fikk den», svarer Mateo. «Den ene <a_ _ _ _ _ _a>. Hver jul. Hun hater å synge, og hun fikk den fem år på rad.»"
    ],
    oppg: [
      O(1, "<Gusta> eller <gustan>?\n\na) Me ___ la fruta.\n\nb) Me ___ las fresas.\n\nc) Me ___ nadar.\n\nd) Me ___ los domingos.", "a) <gusta> b) <gustan> c) <gusta> d) <gustan>"),
      O(2, "Fyll inn det lille ordet som mangler.\n\na) ___ gusta el helado. (jeg)\n\nb) ¿___ gusta la música? (du)\n\nc) A Lucía ___ gusta el fútbol.\n\nd) A mis primos ___ gustan los videojuegos.\n\ne) ___ gusta viajar. (vi)", "a) <Me> b) <Te> c) <le> d) <les> e) <Nos>"),
      O(3, "Svar at du er enig.\n\na) <Me gusta el pescado.>\n\nb) <No me gustan los exámenes.>\n\nc) <Me encantan los lunes.>\n\nd) <No me gusta correr.>", "a) <A mí también.> b) <A mí tampoco.> c) <A mí también.> d) <A mí tampoco.>"),
      O(4, "Skriv på spansk.\n\na) Mateo liker å tegne.\n\nb) Broren min liker ikke grønnsaker.\n\nc) Vi liker veldig godt å lese.\n\nd) Liker du dyr?", "a) <A Mateo le gusta dibujar.> b) <A mi hermano no le gustan las verduras.> (<la verdura> med <gusta> er også riktig.) c) <Nos gusta mucho leer.> d) <¿Te gustan los animales?>"),
      W(5, "Skriv om hva tre personer du kjenner, liker og ikke liker. Minst åtte setninger. Bruk <gusta, gustan, encanta>, både <le> og <les>, og en grunn med <porque> (fordi).", "<A mi hermana le gusta mucho bailar. No le gustan las matemáticas, porque son aburridas. A mis abuelos les encanta el café. Les gusta leer por la mañana. A mi amigo Emil le gustan los videojuegos. No le gusta correr. A mí tampoco. ¡Pero nos encantan los churros!>")
    ]
  }, {
    navn: "Å spørre og å si nei", ferd: ["es8-spor"], antall: 1, inn: [
      "Den som kan spørre, kan holde en samtale gående i timevis uten å si noe selv. Det er en undervurdert ferdighet, både på spansk og på fest.",
      "### Spørsmål man kan svare ja på\n\nNorsk snur: *Du har* blir *Har du*. Engelsk henter inn et *do*. Spansk gjør ingenting. Rekkefølgen er den samme, stemmen går opp på slutten, og på papir setter du tegnene rundt.",
      { f: setning([[["Tienes un perro", null], [".", FAG, "Du har en hund."]], [["¿", TERRA], ["Tienes un perro", null], ["?", TERRA, "Har du en hund?"]]]), t: "To tegn og en ny tone er hele forskjellen." },
      "Det er derfor det opp-ned-tegnet finnes. Uten det ville du ikke visst at det var et spørsmål før du var ferdig med å lese det.",
      "### Spørreordene\n\nAlle har **aksent**. Alle, uten unntak.",
      Tab([["Du vil vite", "Spørreord", "Eksempel"], ["ting", "<¿qué?> = hva", "<¿Qué comes?>"], ["person", "<¿quién?> = hvem", "<¿Quién es ella?>"], ["sted", "<¿dónde?> = hvor", "<¿Dónde vives?>"], ["opphav", "<¿de dónde?> = hvorfra", "<¿De dónde eres?>"], ["tid", "<¿cuándo?> = når", "<¿Cuándo es la fiesta?>"], ["måte", "<¿cómo?> = hvordan", "<¿Cómo te llamas?>"], ["grunn", "<¿por qué?> = hvorfor", "<¿Por qué no comes?>"], ["mengde", "<¿cuánto?> = hvor mye", "<¿Cuánto cuesta?>"], ["antall", "<¿cuántos? ¿cuántas?> = hvor mange", "<¿Cuántas sillas hay?>"]]),
      "Etter spørreordet kommer verbet med en gang, som på norsk: <¿Dónde vive Camila?>, hvor bor Camila? Du slipper altså den vanskeligste delen av engelsk.",
      "<¿Cuántos?> retter seg etter det du teller: <¿cuántos libros?>, men <¿cuántas sillas?> Spør du etter mer enn én person, blir <quién> til <quiénes>: <¿Quiénes son?>",
      "### ¿Por qué? Porque\n\n*Hvorfor* er to ord med aksent: <¿Por qué?> *Fordi* er ett ord uten: <porque>. Forskjellen er liten på papiret og stor i en norskspråklig hjerne.",
      Dia(`Hugo: ¿Por qué estudias español? = Hvorfor lærer du spansk?
        Amina: Porque me gustan los idiomas. = Fordi jeg liker språk.
        Hugo: ¿Hablas francés? = Snakker du fransk?
        Amina: No, no hablo francés. = Nei, jeg snakker ikke fransk.
        Hugo: ¿Cuántos idiomas hablas? = Hvor mange språk snakker du?
        Amina: Cuatro. ¿Y tú? = Fire. Og du?
        Hugo: Uno. Pero hablo mucho. = Ett. Men jeg snakker mye.`),
      "### Å si nei\n\n*Ikke* og *nei* er samme ord på spansk: <no>. Forskjellen er plassen. Som *ikke* står det rett **foran** verbet. På norsk står *ikke* etter: *jeg spiser ikke*.",
      { f: setning([[["No", TERRA, "Nei,"], ["no", TERRA, "ikke"], ["como", FAG, "jeg spiser"], ["carne", null, "kjøtt"]]]), t: "Nei, jeg spiser ikke kjøtt. Det første <no> er *nei*, det andre er *ikke*." },
      "To <no> på rad er helt vanlig og ikke en skrivefeil.",
      "### Dobbelt nei er fortsatt nei\n\nMed ord som <nada> (ingenting), <nadie> (ingen) og <nunca> (aldri) sier spansk ofte nei to ganger: <No veo nada>, ordrett «jeg ser ikke ingenting». I matematikk blir minus ganger minus pluss. På spansk blir det bare et tydeligere minus.",
      Tab([["Med no", "Uten no", "Norsk"], ["<No corro nunca.>", "<Nunca corro.>", "Jeg løper aldri."], ["<No viene nadie.>", "<Nadie viene.>", "Ingen kommer."], ["<No como nada.>", "", "Jeg spiser ingenting."]]),
      "Mønsteret: Står <nunca> eller <nadie> **etter** verbet, må <no> stå foran. Står det **foran** verbet, trengs ikke <no>.",
      Glo("Spørre og nekte", "¿qué? = hva?; ¿quién? = hvem?; ¿dónde? = hvor?; ¿cuándo? = når?; ¿cómo? = hvordan?; ¿por qué? = hvorfor?; porque = fordi; ¿cuánto? = hvor mye?; ¿cuántos? / ¿cuántas? = hvor mange?; ¿cuál? = hvilken?; no = nei, ikke; nada = ingenting; nadie = ingen (person); nunca = aldri; todos = alle; viene = kommer (han, hun)"),
      Feil("Mange skriver <Como no carne> og <Me no gusta>.", "<No como carne. No me gusta.> <No> skal foran hele verbet, også foran de små ordene <me, te, le>."),
      Eks("Lag spørsmålet som passer til svaret: <Viven en Bogotá.>", ["Svaret er et sted, altså <¿dónde?>", "Svaret sier <viven>, de bor. Spørsmålet handler om *de*: <viven>.", "<¿Dónde viven?>", "Hadde svaret vært <Vivo en Bogotá>, ville spørsmålet vært <¿Dónde vives?>"]),
      Regel("Ja/nei-spørsmål: samme rekkefølge, ny tone. Spørreord har aksent. <No> rett foran verbet. <No … nada, no … nunca, no … nadie.>"),
      "### Arket: Han snakker ikke mye spansk\n\nTegnene er på plass, endelsene er på plass, og de siste linjene kan leses fra ende til annen.",
      { f: arket(6, ["bunn"]), t: "Alt unntatt ett navn." },
      "*Vi spiser klokka åtte. Ved bordet: foreldrene mine, broren min Tomás, E og jeg. Paien er bedre. Han snakker ikke mye spansk. I dag synger han. Han liker risen.*\n\n«Han snakker ikke mye spansk», gjentar Jonas. «I Mexico. Altså var han ikke meksikaner. Ikke spanjol heller, ikke colombianer, ikke argentiner.»\n\nDermed faller Enrique og Esteban bort. De er spanske navn. En lys gutt på seksten med vond fot, i en havneby, uten språk og uten familie. «Han kom med en båt», skriver Amina, «og den dro uten ham.»\n\nDet er en god gjetning. Havnene i verden er mange, og de har alle båter. «Én ting til», skriver hun. «Hvorfor står det at *paien* er bedre midt i en setning om folk?»"
    ],
    oppg: [
      O(1, "Fyll inn spørreordet.\n\na) ¿___ te llamas? – Me llamo Ana.\n\nb) ¿___ es tu cumpleaños? – En mayo.\n\nc) ¿___ es él? – Es mi tío.\n\nd) ¿___ años tienes? – Trece.", "a) <Cómo> b) <Cuándo> c) <Quién> d) <Cuántos>"),
      O(2, "Gjør setningene nektende.\n\na) <Hablo francés.>\n\nb) <Me gusta el queso.>\n\nc) <Tenemos un gato.>\n\nd) <Los alumnos leen mucho.>", "a) <No hablo francés.> b) <No me gusta el queso.> c) <No tenemos (un) gato.> d) <Los alumnos no leen mucho.>"),
      O(3, "Lag spørsmålet som passer til svaret.\n\na) <Soy de Noruega.>\n\nb) <Cuesta tres euros.>\n\nc) <Comemos a las dos.>\n\nd) <Porque tengo sueño.> (Du vil vite hvorfor han ikke danser.)", "a) <¿De dónde eres?> b) <¿Cuánto cuesta?> c) <¿A qué hora coméis?> (eller <comen>) d) <¿Por qué no bailas?>"),
      O(4, "Skriv på spansk på to måter der det går.\n\na) Jeg spiser aldri fisk.\n\nb) Ingen snakker norsk her.\n\nc) Jeg forstår ingenting.", "a) <Nunca como pescado. / No como nunca pescado.> b) <Nadie habla noruego aquí. / Aquí no habla nadie noruego.> c) <No comprendo nada.> (<No entiendo nada> er også riktig.)"),
      W(5, "Du skal intervjue Carmen om moren hennes. Skriv åtte spørsmål på spansk. Bruk minst seks forskjellige spørreord, og ett spørsmål der du venter nei.", "<¿Cómo se llama tu madre? ¿De dónde es? ¿Quién es el chico de la foto? ¿Por qué no habla español? ¿Cuándo comen? ¿Dónde está la casa? ¿Cuántas personas hay en la mesa? ¿Tienes otra foto?> Det er greit å spørre i nåtid her. Fortid kommer på 10. trinn.")
    ]
  }];
  return ut([{
    navn: "Slik virker språket",
    laer: ["finne ut om et ord er hankjønn eller hunkjønn", "lage flertall av alt mulig", "få adjektivet til å passe", "bøye <ser>, <tener> og alle vanlige verb i nåtid", "si hva du og andre liker", "spørre om hva som helst, og si nei"],
    inn: [
      "Det er slutt på november, og hullene på arket er blitt små. De fleste er på én eller to bokstaver, midt i eller sist i et verb. Hvis ordboka kunne løst dem, hadde Amina alt gjort det.",
      { f: arket(5, ["bunn"]), t: "Com… hvem da? Habl… hvem?" },
      "«Siste bokstav», sier Carmen når Mateo viser henne. «<En español, todo está al final.>» På spansk er alt på slutten.\n\nHun har rett. På spansk sitter det meste av grammatikken i halen på ordene. <Gato> er én katt, <gatos> er flere. <Hablo> er jeg, <hablas> er du. Den som hører etter siste stavelse, får vite hvem, hvor mange, og om det er en han eller ei hun.\n\nDette er det lengste kapitlet i boka, og det er ment å leses i biter. Du har brukt nesten alt sammen allerede. Nå får du vite hvorfor det virker."
    ],
    del: [...BOKER["spansk-8"].kap6, ...del2],
    samf: Kan("Dette kan jeg nå", "Åtte deler, åtte prøver. Skriv svaret på hver, og sjekk i delen som står foran.", ["6A: Jeg setter <el> eller <la> foran <problema, ciudad, mano> og <viaje>.", "6B: Jeg setter <el lápiz> og <la canción> i flertall.", "6C: Jeg sier «to spanske jenter» på spansk.", "6D: Jeg ramser opp <ser> og <tener> uten å stoppe.", "6E: Jeg bøyer <cantar> i alle seks personene.", "6F: Jeg vet når det heter <-emos>, og når det heter <-imos>.", "6G: Jeg sier hva bestemoren min liker, med begge de små ordene på plass.", "6H: Jeg stiller fem spørsmål med fem ulike spørreord."]),
    sam: ["Hankjønn: <el, un, los>. Hunkjønn: <la, una, las>. Ordet læres med artikkelen.", "Flertall: vokal + -s, konsonant + -es.", "Adjektivet står etter og er enig i kjønn og tall.", "Verb: stammen + endelsen. <-o, -s, -, -mos, -is, -n> går igjen overalt.", "<Me gusta> om én ting, <me gustan> om flere.", "<No> rett foran verbet.", "**Arket:** Alle endelsene er på plass. E snakket ikke mye spansk og kom ikke fra et spansktalende land. Tre ord mangler: <c_ _ _ _a>, <a_ _ _ _ _ _a> og et navn. Og paien er mistenkelig."]
  }]);
}];
