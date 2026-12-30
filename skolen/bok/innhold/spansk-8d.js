/* Spansk 8, kapittel 4 og 5: Skole og fritid. Mat og drikke. */
BOKER["spansk-8"].mer = [...(BOKER["spansk-8"].mer || []), () => {
  const { FAG, MORK, GRAA, TERRA, BLAA, GRONN, SENNEP, LILLA, HVIT, r, s, c, p, g, el, tx, fig, Glo, Dia, Les, setning, arket, O, W, Par, Bygg, Sorter, Rekke, Valg, Feil, Regel, Note, Gjor, To, Eks, Tab, Spm, Kan, ut } = BOKER["spansk-8"].verktoy();
  // Hay og está: ei bok på et bord, to ganger
  const hayesta = () => { const bok = (x, y, f) => g(x, y, 1, p("M-46 0L-34 -26H46L34 0Z", f) + p("M-46 0H34V8H-46Z", "#f3ecdc") + p("M34 0L46 -26V-18L34 8Z", "#e0d6c0")), bord = x => r(x, 128, 220, 14, "#8a5a2b", 3) + r(x + 14, 142, 12, 62, "#8a5a2b") + r(x + 194, 142, 12, 62, "#8a5a2b"); return fig(640, 290, r(0, 0, 640, 290, "#f1f6f8") + bord(50) + bord(370) + bok(160, 120, GRAA) + bok(480, 120, TERRA) + tx(160, 66, "?", { s: 44, f: GRAA }) + s("M480 48V76M472 66L480 78L488 66", TERRA, 5) + tx(160, 240, "Hay un libro.", { s: 24, f: FAG }) + tx(160, 270, "Det finnes en bok.", { s: 19, v: 600 }) + tx(480, 240, "El libro está aquí.", { s: 24, f: TERRA }) + tx(480, 270, "Boka er her.", { s: 19, v: 600 }), "To bord. På det venstre ligger ei bok ingen kjenner fra før: Hay un libro. På det høyre peker en pil på en bestemt bok: El libro está aquí.", 600); };
  // Hvor ofte: en linje fra aldri til alltid
  const ofte = () => fig(640, 130, r(0, 0, 640, 130, "#f1f6f8") + s("M90 50H550", GRAA, 6) + [["nunca", "aldri", 90, GRAA], ["a veces", "noen ganger", 320, SENNEP], ["siempre", "alltid", 550, FAG]].map(([a, b, x, f]) => c(x, 50, 15, f) + tx(x, 92, a, { s: 24, f }) + tx(x, 118, b, { s: 19, v: 600 })).join(""), "En linje fra nunca, aldri, via a veces, noen ganger, til siempre, alltid.", 560);
  // Måltidene på en døgnlinje, Spania og Norge
  const maaltid = () => { const q = t => 40 + (t - 6) * 32.5; return fig(640, 266, r(0, 0, 640, 266, "#f1f6f8") + [["Sevilla", 62, [["desayuno", 7, 9, SENNEP], ["comida", 14, 15.5, TERRA], ["cena", 21, 22, "#27406b"]]], ["Oslo", 158, [["frokost", 7, 8, SENNEP], ["lunsj", 11, 12, GRONN], ["middag", 16, 17, TERRA], ["kvelds", 20, 21, "#27406b"]]]].map(([n, y, l]) => tx(40, y - 18, n, { s: 20, a: "start" }) + r(40, y, 585, 26, "#dfe6ea", 4) + l.map(([t, a, b, f]) => r(q(a), y, (b - a) * 32.5, 26, f, 4) + tx(q((a + b) / 2), y + 48, t, { s: 19, v: 600 })).join("")).join("") + [6, 9, 12, 15, 18, 21, 24].map(t => tx(q(t), 252, String(t), { s: 18, v: 600, f: GRAA })).join(""), "Måltider på en døgnlinje. Sevilla: desayuno klokka 7 til 9, comida 14 til 15.30, cena 21 til 22. Oslo: frokost 7 til 8, lunsj 11 til 12, middag 16 til 17, kvelds 20 til 21.", 640); };
  return ut([{
    navn: "Skole og fritid",
    laer: ["navnet på det som ligger i sekken, og på fagene", "lese og fortelle om en timeplan", "si at noe finnes, og hvor det er", "fortelle hva du gjør i fritida, og hvor ofte", "foreslå noe og svare på et forslag"],
    inn: [
      "«Vi har glemt baksiden», skriver Camila i midten av november. Hun har fulgt med uten å si så mye. Nå har hun tegnet av arket og satt ring rundt tre ord.",
      { f: arket(3, ["bak"]), t: "Baksiden en gang til. Dagene og klokka er på plass. Over lista er det tre hull til." },
      "Tre dager i uka, alltid klokka fire. En som er <Pro___>, og det er <yo>, altså Esperanza selv. En som er <Al___>, og det er E.\n\nThiago spør hva de mangler for å lese det. Svaret er kjedelig: skoleord. Etter de neste sidene ser du det med en gang."
    ],
    del: [{
      navn: "I klasserommet og på timeplanen", ferd: ["es8-skole"], antall: 1, inn: [
        "Begynn med det du kan ta på. Ordene under ligger rundt deg akkurat nå, så lær dem ved å løfte på tingene.",
        { f: F.bilde("es-clase", { navn: true }), t: "Klasserommet til Lucía. Alle ordene står med artikkel, og slik skal de læres." },
        Glo("Ting i klasserommet", "el libro = bok; el cuaderno = skrivebok; el bolígrafo / el boli = penn; el lápiz = blyant; la goma = viskelær; la regla = linjal; las tijeras = saks; el estuche = pennal; la mochila = skolesekk; el papel = papir; la mesa = bord, pult; la silla = stol; la pizarra = tavle; el ordenador / la computadora = datamaskin"),
        "Saksa heter <las tijeras>, i flertall, også når det bare er én. Den har jo to blader. Datamaskinen heter <el ordenador> i Spania og <la computadora> i Latin-Amerika. Den ene ordner, den andre regner. Ingen av dem gjør leksene dine.",
        "### Folk på skolen\n\nUngdomsskole og videregående heter <el instituto> i Spania. Andre steder sier de <la escuela> eller <el colegio>. Læreren er <el profesor> eller <la profesora>, og eleven er <el alumno> eller <la alumna>.",
        Glo("Skolen", "el instituto / la escuela = skole; la clase = klasse, time; el profesor = lærer (mann); la profesora = lærer (kvinne); el alumno = elev (gutt); la alumna = elev (jente); la asignatura = fag; el horario = timeplan; el recreo = friminutt; los deberes / la tarea = lekser; el examen = prøve; la nota = karakter; fácil = lett; difícil = vanskelig; interesante = interessant; aburrido / aburrida = kjedelig; favorito / favorita = favoritt-; necesito = jeg trenger"),
        "### Fagene\n\nMange fag kjenner du igjen på første forsøk. Resten må læres. Språkfagene er de samme ordene som språkene, og de skrives med liten bokstav.",
        Glo("Fag", "las matemáticas = matematikk; la historia = historie; la geografía = geografi; la música = musikk; el arte = kunst og håndverk; las ciencias = naturfag; la educación física = kroppsøving; el noruego = norsk; el inglés = engelsk; el español = spansk"),
        Tab([["", "lunes", "miércoles", "viernes"], ["8.30", "noruego", "inglés", "español"], ["9.30", "matemáticas", "ciencias", "historia"], ["11.00", "español", "música", "noruego"], ["12.00", "arte", "matemáticas", "ed. física"]], "Tre av dagene på timeplanen til Jonas."),
        "Å lese den høyt er god trening. Artikkel foran dagen, <tengo>, faget og klokkeslettet: <El lunes tengo noruego a las ocho y media.> På mandag har jeg norsk klokka halv ni.",
        Dia(`Lucía: ¿Qué clases tienes el viernes? = Hvilke timer har du på fredag?
          Jonas: Tengo español, historia, noruego y educación física. = Jeg har spansk, historie, norsk og kroppsøving.
          Lucía: ¿Cuál es tu asignatura favorita? = Hva er favorittfaget ditt?
          Jonas: El español. ¿Y tu asignatura favorita? = Spansk. Og ditt favorittfag?
          Lucía: La educación física. Las matemáticas son difíciles. = Kroppsøving. Matematikk er vanskelig.
          Jonas: Sí, ¡pero no son aburridas! = Ja, men det er ikke kjedelig!`),
        "Matematikk er flertall på spansk, <las matemáticas>. Derfor heter det <son difíciles> og ikke <es difícil>.",
        "### Hay og está\n\nNorsk bruker *det er* til mye. Spansk deler det i to:\n\n- <Hay> /AI/ betyr «det finnes, det er». Du bruker det når du nevner noe for første gang: <Hay un libro en la mesa.> Det ligger ei bok på bordet.\n- <Está> /es-TA/ sier hvor en **bestemt** ting er: <El libro está en la mesa.> Boka ligger på bordet.",
        { f: hayesta(), t: "Ukjent ting: <hay>. Bestemt ting på et bestemt sted: <está>." },
        "Et triks: Etter <hay> står det <un>, <una>, et tall eller <muchos>, aldri <el> eller <la>. Foran <está> står det nesten alltid <el>, <la> eller et navn. <Hay> er dessuten likt i entall og flertall: <Hay un alumno. Hay treinta alumnos.>",
        Feil("Mange skriver <Es un libro en la mesa> eller <Hay el libro en la mesa>.", "<Hay un libro en la mesa> når boka er ny i samtalen. <El libro está en la mesa> når vi vet hvilken bok det er. <Es> sier hva noe *er*, aldri at det finnes."),
        Eks("Si på spansk at det er to stoler i klasserommet, og at sekken til Lucía ligger på den ene.", ["Stolene nevnes for første gang, så det blir <hay>: <Hay dos sillas en la clase.>", "Sekken til Lucía er bestemt: <la mochila de Lucía>.", "Hvor er den? <La mochila de Lucía está en una silla.>"]),
        Regel("Lær tingen med artikkel. <El lunes tengo … a las …> <Hay> + <un, una>, tall. <El, la> + … + <está> + sted."),
        Gjor("Pakk sekken for i morgen på spansk. Si navnet på hver ting idet den går oppi: <El libro de inglés, el estuche …> Det tar like lang tid som å pakke den på norsk.")
      ],
      oppg: [
        Par(1, "Hva bruker du til hva?", [["<el lápiz>", "å skrive så det kan viskes ut av boka"], ["<las tijeras>", "å klippe"], ["<la regla>", "å måle"], ["<el estuche>", "å ha pennene i"], ["<la pizarra>", "å skrive så alle ser"]]),
        O(2, "Se på timeplanen til Jonas. Svar på norsk.\n\na) <¿Qué clase tiene el lunes a las nueve y media?>\n\nb) <¿Qué día tiene música?>\n\nc) <¿A qué hora tiene español el viernes?>\n\nd) <¿Cuántas clases de matemáticas hay?> (på disse tre dagene)", "a) Matematikk b) Onsdag c) Klokka halv ni d) To: mandag 9.30 og onsdag 12.00"),
        O(3, "Fyll inn <hay> eller <está>.\n\na) ___ una goma en el estuche.\n\nb) El estuche ___ en la mochila.\n\nc) En mi clase ___ veintiocho alumnos.\n\nd) ¿Dónde ___ la profesora?\n\ne) No ___ examen el viernes.", "a) <Hay> b) <está> c) <hay> d) <está> e) <hay>"),
        W(4, "Skriv om skoledagen din med seks setninger. Ta med tre fag, to klokkeslett, favorittfaget og ett ord for hvordan et fag er.", "<El martes tengo inglés a las ocho y media. A las once tengo ciencias. El recreo es a las diez. Mi asignatura favorita es la música. Las ciencias son interesantes. El noruego es un poco difícil.>"),
        O(5, "Se på baksiden av arket igjen.\n\na) Fyll ut <Clase de esp___>, <Pro___> og <Al___>.\n\nb) Skriv en norsk setning som sier hva som skjedde, hvem som gjorde det, hvilke dager og når.\n\nc) I kapittel 1 spurte Jonas hvorfor en som kan spansk, skriver ned at det heter <hola>. Hva er svaret?", "a) <español, Profesora, Alumno> b) Mandag, onsdag og fredag klokka fire hadde E spansktime, og Esperanza var læreren. c) Lista var ikke til henne selv. Hun lagde den til eleven sin, E, som ikke kunne spansk.")
      ]
    }, {
      navn: "Fritid og sport", ferd: ["es8-fritid"], antall: 1, inn: [
        "På norsk spiller man både fotball og gitar. På spansk er det to verb, og de kan ikke byttes. **Jugar** er for sport og spill. **Tocar** er for instrumenter, og det betyr egentlig *å røre ved*. Sier du <Toco el fútbol>, forteller du at du tar på en fotball.",
        { f: setning([[["Lucía", null], ["juega", FAG, "sport"], ["al fútbol", null]], [["Camila", null], ["toca", TERRA, "instrument"], ["la guitarra", null]]]), t: "Lucía spiller fotball. Camila spiller gitar." },
        "### Jugar a\n\nEtter <jugar> kommer den lille <a>. Sammen med <el> smelter den til <al>, på samme måte som <de> + <el> blir <del>: <Juego al tenis>. Jeg-formen er <juego>, du-formen <juegas> og han/hun-formen <juega>. Hvorfor u-en blir til *ue*, lærer du på 9. trinn. Nå holder det å kunne de tre.",
        { f: F.bilde("es-deportes", { navn: true }), t: "Åtte måter å bruke en ettermiddag på." },
        Glo("Sport og ting", "el deporte = idrett; el fútbol = fotball; el baloncesto = basketball; el balonmano = håndball; el tenis = tennis; la natación = svømming; el equipo = lag; el partido = kamp; la bicicleta / la bici = sykkel; la guitarra = gitar; el piano = piano; la película = film; el videojuego = dataspill; el móvil / el celular = mobil; el tiempo libre = fritid"),
        "### Verb i grunnform\n\nSpanske verb slutter på **-ar**, **-er** eller **-ir** i grunnformen, den som står i ordboka. Det er som norsk *å* foran: <bailar> er å danse.",
        Glo("Ting man gjør", "jugar = spille (sport, spill), leke; tocar = spille (instrument); bailar = danse; cantar = synge; dibujar = tegne; leer = lese; nadar = svømme; correr = løpe; esquiar = gå på ski; escuchar música = høre på musikk; ver la tele = se på TV; salir con amigos = være ute med venner; ir al cine = gå på kino; viajar = reise; cocinar = lage mat; descansar = hvile"),
        "### Jeg-formen: -o\n\nSkal du si at *du selv* gjør noe, tar du bort -ar, -er eller -ir og setter på **-o**. Det virker nesten alltid.",
        Tab([["Grunnform", "Jeg …", "Norsk"], ["<bailar>", "<bailo>", "jeg danser"], ["<leer>", "<leo>", "jeg leser"], ["<dibujar>", "<dibujo>", "jeg tegner"], ["<escuchar>", "<escucho>", "jeg hører på"], ["<correr>", "<corro>", "jeg løper"], ["<montar en bici>", "<monto en bici>", "jeg sykler"]]),
        "Hele bøyningen kommer i 6E og 6F. Med -o kan du likevel fortelle ganske mye om deg selv allerede.",
        "### Hvor ofte?",
        { f: ofte() },
        "<Siempre> og <nunca> står gjerne rett foran verbet: <Siempre leo por la noche> (jeg leser alltid om kvelden), <Nunca corro> (jeg løper aldri). <A veces> kan stå først: <A veces juego al ajedrez> (noen ganger spiller jeg sjakk).",
        Glo("Hvor ofte og når", "siempre = alltid; a veces = noen ganger; nunca = aldri; por la tarde = om ettermiddagen; por la noche = om kvelden; ¿quieres …? = vil du …?; quiero = jeg vil; ¡vale! = greit! (Spania); no puedo = jeg kan ikke; el ajedrez = sjakk; juego = jeg spiller; juegas = du spiller; juega = han eller hun spiller; en casa = hjemme"),
        "### Å foreslå noe\n\n<¿Quieres …?> og et verb i grunnform er alt du trenger. Du trenger ikke bøye det andre verbet, og det er en gave.",
        Dia(`Hugo: ¿Quieres jugar al ajedrez? = Vil du spille sjakk?
          Lucía: No, gracias. Tú siempre ganas. = Nei takk. Du vinner alltid.
          Hugo: ¿Quieres ver una película? = Vil du se en film?
          Lucía: ¿Qué película? = Hvilken film?
          Hugo: Una película de tiburones. = En film om haier.
          Lucía: ¡Vale! ¿A qué hora? = Greit! Når?
          Hugo: Ahora. = Nå.`),
        "<¡Vale!> hører du hele tiden i Spania. I Mexico sier de <¡órale!> og i Colombia <¡listo!> eller <¡dale!> Alle betyr omtrent «greit, da gjør vi det».",
        Les("El tiempo libre de Thiago", `En mi tiempo libre juego al baloncesto. Tengo un equipo y jugamos los sábados. A veces hay un partido por la noche. También leo mucho: tengo sesenta y dos libros en casa. || I fritida spiller jeg basketball. Jeg har et lag, og vi spiller på lørdager. Noen ganger er det kamp om kvelden. Jeg leser også mye: Jeg har sekstito bøker hjemme.

          Nunca juego al fútbol. En Argentina eso es un problema. || Jeg spiller aldri fotball. I Argentina er det et problem.`),
        Feil("Mange skriver <Juego el fútbol> og <Juego la guitarra>.", "<Juego **al** fútbol>: <a> må være med. <**Toco** la guitarra>: instrumenter har eget verb.".replace(/\*\*(al|Toco)\*\*/g, "$1")),
        Regel("<Jugar a> + sport, <tocar> + instrument. Jeg-formen slutter på -o. <Siempre, a veces, nunca.> <¿Quieres …?> + grunnform."),
        "### Arket: en skole med én elev",
        { f: arket(4, ["bak"]), t: "Spansktime. Lærer: jeg. Elev: E." },
        "«Hun lærte ham spansk», skriver Camila. «Lista er ikke til henne. Den er til *ham*.»\n\nDermed er det første spørsmålet besvart, og tre nye står i kø. E bodde altså i en by der alle snakket spansk, uten å kunne si hei. Hva gjorde han der? Hvor kom han fra? Og hvorfor sluttet de med spansk og begynte med matlaging akkurat på julaften?\n\nMateo spør Carmen hva slags hus moren vokste opp i. Et lite gjestehus ved havna, svarer hun, med fem senger. Det bodde alltid noen der.",
        Gjor("Spill inn en presentasjon av fritida di på ett minutt. Bruk minst fire verb med -o. Hør på den om en måned. Du kommer til å bli overrasket, og litt flau.")
      ],
      oppg: [
        Sorter(1, "<Jugar> eller <tocar>?", { "<jugar>": ["al tenis", "al ajedrez", "a un videojuego"], "<tocar>": ["el piano", "la guitarra", "un instrumento"] }),
        O(2, "Skriv i jeg-form.\n\na) <cantar>\n\nb) <nadar>\n\nc) <leer un libro>\n\nd) <escuchar música>\n\ne) <jugar al balonmano>", "a) <canto> b) <nado> c) <leo un libro> d) <escucho música> e) <juego al balonmano>"),
        O(3, "Oversett til spansk.\n\na) Jeg spiller alltid basketball på lørdager.\n\nb) Noen ganger lager jeg mat.\n\nc) Jeg synger aldri.\n\nd) Vil du gå på kino?", "a) <Siempre juego al baloncesto los sábados.> (<Los sábados siempre juego al baloncesto> er like riktig.) b) <A veces cocino.> c) <Nunca canto.> d) <¿Quieres ir al cine?>"),
        W(4, "Skriv en samtale der den ene foreslår tre ting, og den andre sier nei til de to første, med en grunn, og ja til den siste. Avtal en tid.", "<– ¿Quieres nadar? – No, gracias. Siempre nado los lunes. – ¿Quieres ver la tele? – No, es aburrido. – ¿Quieres jugar al ajedrez? – ¡Vale! ¿A qué hora? – A las seis y media.>"),
        O(5, "Les teksten om Thiago, og svar på spansk med hele setninger.\n\na) <¿A qué juega Thiago?>\n\nb) <¿Cuándo juegan?>\n\nc) <¿Cuántos libros tiene?>\n\nd) <¿Juega al fútbol?>\n\n<Juegan> er «de spiller». e) Hva er spøken i den siste setningen?", "a) <Juega al baloncesto.> b) <Juegan los sábados> (<y a veces por la noche>). c) <Tiene sesenta y dos libros.> d) <No, nunca juega al fútbol.> e) Fotball er så viktig i Argentina at det nesten er mistenkelig å ikke spille.")
      ]
    }],
    samf: Kan("Dette kan jeg nå", "Sett 1 ved det som sitter, 2 ved det du må tenke over, og 3 ved det du må øve mer på. Begynn neste økt med en treer.", ["Jeg kan navnet på ti ting i sekken og sju fag.", "Jeg kan fortelle hva jeg har på en skoledag, med klokkeslett.", "Jeg kan velge mellom <hay> og <está>.", "Jeg kan velge mellom <jugar> og <tocar>.", "Jeg kan fortelle om fritida mi med fem setninger, og si hvor ofte.", "Jeg kan foreslå noe, og takke nei på en hyggelig måte."]),
    sam: ["<Hay> når noe finnes. <Está> når noe bestemt er et sted.", "<El lunes tengo español a las once.>", "<Juego al fútbol. Toco la guitarra.>", "Jeg-formen: ta bort -ar, -er, -ir og sett på -o.", "<Siempre, a veces, nunca> foran verbet.", "**Arket:** Lista på baksiden er en gloseliste. Esperanza var spansklærer for én elev, E, i et gjestehus ved havna i Veracruz."]
  }, {
    navn: "Mat og drikke",
    laer: ["navnet på mat du spiser og ikke spiser", "si at du er sulten eller tørst", "bestille, spørre om prisen og betale", "sammenligne måltider i Norge, Spania og Latin-Amerika"],
    inn: [
      "Nå kommer vi til saken. Arket er tross alt en oppskrift, og lista over det som skal i, er full av hull med én eller to bokstaver foran.",
      { f: arket(4, ["varer"]), t: "Mengdene er på plass. Hva det er mengder av, vet vi ikke." },
      "«Kan vi ikke bare spørre mormoren din?» skriver Jonas.\n\nMateo spør. Carmen sitter med kaffen og ser fornøyd ut. «<Tú tienes un libro>», sier hun. Du har ei bok.\n\nHun mener kokeboka. Eller kanskje denne."
    ],
    del: [{
      navn: "Mat og drikke", ferd: ["es8-mat"], antall: 1, inn: [
        "Når det gjelder mat, har spansk og norsk mange ord felles, fordi varene har reist med navnet sitt. <Tomate>, <chocolate> og <banana> kommer alle fra andre steder enn Europa. Resten må du lære, og det lønner seg å gjøre det før du står foran en disk.",
        { f: F.bilde("es-fruteria", { navn: true }), t: "Et fruktutsalg. Spania dyrker det meste av dette selv." },
        Glo("Frukt og grønnsaker", "la fruta = frukt; la manzana = eple; la naranja = appelsin; el plátano / la banana = banan; la fresa = jordbær; la uva = drue; el limón = sitron; la sandía = vannmelon; la verdura = grønnsaker; la patata / la papa = potet; el tomate = tomat; la cebolla = løk; la zanahoria = gulrot; la lechuga = salat (bladene)"),
        Glo("Annen mat", "la comida = mat, måltid; el pan = brød; el queso = ost; el jamón = skinke; la carne = kjøtt; el pollo = kylling; el pescado = fisk (som mat); el huevo = egg; el arroz = ris; la sopa = suppe; la ensalada = salat (retten); el azúcar = sukker; la sal = salt; el helado = is; el chocolate = sjokolade; rico / rica = god (om mat)"),
        Glo("Drikke", "el agua = vann; la leche = melk; el zumo / el jugo = juice; el café = kaffe; la bebida = drikke"),
        "To av dem oppfører seg rart. <La sal> er hunkjønn, og <el azúcar> er oftest hankjønn. Og <agua> er hunkjønn, men har likevel <el> foran seg: <el agua fría>, det kalde vannet. Grunnen er lyden. *La agua* er tungt å si, så spansk bytter til <el> når ordet begynner på en sterk a.",
        "### Spise og drikke\n\n<Comer> er å spise, <beber> er å drikke. I Latin-Amerika sier de fleste <tomar> om å drikke. Jeg-formen har -o, slik du vet.",
        Tab([["", "comer", "beber", "tomar"], ["jeg", "<como>", "<bebo>", "<tomo>"], ["du", "<comes>", "<bebes>", "<tomas>"], ["han, hun", "<come>", "<bebe>", "<toma>"]]),
        "Vil du si at du *ikke* spiser noe, setter du <no> foran verbet: <No como carne>, jeg spiser ikke kjøtt. Det er alt. Spansk trenger ikke noe *do* eller *does*.",
        "### De: av og med\n\nHva er det i glasset? Hva er suppa laget av? Begge deler løses med <de>: <un vaso de agua> (et glass vann), <un zumo de naranja> (en appelsinjuice), <un bocadillo de jamón> (en baguett med skinke), <una taza de leche> (en kopp melk).",
        "På norsk setter vi ordene inntil hverandre: *appelsinjuice*, *skinkebaguett*. Spansk kan ikke det. Det må si «juice av appelsin», med hovedsaken først.",
        "### Du har sult\n\nSulten og tørst er ikke noe man er. Det er noe man **har**, akkurat som alder:",
        Tab([["Spansk", "Uttale", "Norsk", "Ordrett"], ["<Tengo hambre.>", "TEN-gå AM-bre", "Jeg er sulten.", "Jeg har sult."], ["<Tengo sed.>", "TEN-gå SED", "Jeg er tørst.", "Jeg har tørst."], ["<Soy alérgico a …>", "SÅI a-LER-khi-kå a", "Jeg er allergisk mot …", "jente: <alérgica>"]]),
        "Den siste er den viktigste setningen i hele kapitlet hvis du er allergisk. Lær den med navnet på det du ikke tåler. Nøtter heter <los frutos secos>.",
        "### Når spiser de?\n\nEn sulten nordmann i Sevilla klokka fem om ettermiddagen møter stengte kjøkken.",
        { f: maaltid(), t: "Vanlige måltider i Sevilla og Oslo. I Spania er det store måltidet midt på dagen, og kvelden begynner sent." },
        Glo("Måltider", "el desayuno = frokost; la comida / el almuerzo = lunsj; la cena = kveldsmat, middag om kvelden; comer = spise; beber / tomar = drikke; tengo hambre = jeg er sulten; tengo sed = jeg er tørst; mucho / mucha = mye; delicioso / deliciosa = deilig"),
        "I Mexico er <la comida> også rundt klokka to eller tre. I Colombia og Argentina heter måltidet midt på dagen <el almuerzo>, og det spises rundt klokka tolv eller ett. Ordet <comida> betyr altså både *mat* og et bestemt måltid, og hvilket måltid kommer an på hvor du er.",
        Dia(`Camila: Tengo hambre. = Jeg er sulten.
          Andrés: ¿Quieres un huevo con arroz? = Vil du ha egg med ris?
          Camila: No, gracias. ¿Hay fruta? = Nei takk. Er det frukt?
          Andrés: Hay una manzana y dos plátanos. = Det er ett eple og to bananer.
          Camila: Una manzana, por favor. ¿Y para beber? = Et eple, takk. Og å drikke?
          Andrés: Hay jugo de naranja. = Det er appelsinjuice.`, "Andrés er tvillingbroren til Camila."),
        Note("Tomat, potet, mais, kakao og chili fantes bare i Amerika før 1492. Risen kom fra Asia, og araberne brakte den til Spania for mer enn tusen år siden. Den bitre appelsinen kom samme vei, og den søte kom noen hundre år senere. Etter 1492 tok spanjolene med seg ris, kyr og sukker over havet. Mye av det du tenker på som spansk mat, og mye av det du tenker på som meksikansk mat, har altså krysset Atlanterhavet."),
        Feil("Mange skriver <Soy hambre> og <un agua vaso>.", "<Tengo hambre>: Du har sult. Og <un vaso de agua>: først glasset, så <de>, så det som er i det."),
        Regel("<Como, comes, come.> <No> foran verbet. <De> mellom beholder og innhold: <un vaso de leche>. <Tengo hambre. Tengo sed.>"),
        Gjor("Skriv neste handleliste hjemme på spansk. Den som handler, må ringe deg og spørre. Det er meningen.")
      ],
      oppg: [
        Sorter(1, "Mat eller drikke?", { "<comer>": ["pan", "queso", "pollo", "huevo"], "<beber>": ["leche", "agua", "zumo"] }),
        O(2, "Skriv på spansk.\n\na) et glass melk\n\nb) en eplejuice\n\nc) en baguett med ost (<un bocadillo>)\n\nd) ei tomatsuppe\n\ne) en kopp kaffe (<una taza>)", "a) <un vaso de leche> b) <un zumo de manzana> (eller <jugo>) c) <un bocadillo de queso> d) <una sopa de tomate> e) <una taza de café>"),
        O(3, "Skriv på spansk.\n\na) Jeg er sulten.\n\nb) Er du tørst?\n\nc) Jeg spiser ikke kjøtt.\n\nd) Mateo drikker appelsinjuice.", "a) <Tengo hambre.> b) <¿Tienes sed?> c) <No como carne.> d) <Mateo bebe zumo de naranja.> (<Toma jugo de naranja>, sier han selv.)"),
        W(4, "Skriv hva du spiser og drikker på en vanlig dag, med klokkeslett. Bruk <como>, <bebo>, <siempre> eller <a veces>, og ett måltidsord.", "<El desayuno es a las siete. Como pan con queso y bebo un vaso de leche. A las once y media como una manzana y una zanahoria. A veces como pescado con patatas a las cinco. Nunca bebo café.>"),
        O(5, "Fyll inn ordene som mangler på arket. Bokstavene foran er dem man kan lese, og strekene er bokstavene under flekken.\n\na) una taza de a _ _ _ _\n\nb) dos tazas de a _ _ _\n\nc) cuatro tazas de l _ _ _ _\n\nd) media taza de az _ _ _ _\n\ne) la cáscara de una n _ _ _ _ _ _\n\nf) un poco de s _ _\n\ng) <La cáscara> er det man tar av før man spiser. Hva betyr det?", "a) <arroz> b) <agua> c) <leche> d) <azúcar> e) <naranja> f) <sal> g) Skall. Det er altså skallet av en appelsin som skal i, ikke appelsinen.")
      ]
    }, {
      navn: "På kafé", ferd: ["es8-kafe"], antall: 1, inn: [
        "En kafé er det beste klasserommet som finnes. Samtalen har alltid samme rekkefølge: hilsen, bestilling, regning, ha det. Kan du den, kan du spise deg gjennom tjue land.",
        { f: F.bilde("es-cafe", { navn: true }), t: "Et kafébord i Sevilla. <La cuenta> er regningen." },
        Dia(`Camarero: Buenas tardes. ¿Qué desea? = God ettermiddag. Hva ønsker du?
          Lucía: Un zumo de naranja, por favor. = En appelsinjuice, takk.
          Camarero: ¿Algo más? = Noe mer?
          Lucía: Sí, un bocadillo de queso. = Ja, en baguett med ost.
          Camarero: Aquí tiene. = Vær så god.
          Lucía: Gracias. ¿Cuánto es? = Takk. Hvor mye blir det?
          Camarero: Son siete euros con cincuenta. = Det blir sju euro og femti cent.
          Lucía: Aquí tiene. ¡Adiós! = Vær så god. Ha det!`, "<Camarero> er servitør i Spania. I Mexico heter det <mesero>, og i Argentina <mozo>."),
        "Legg merke til at Lucía ikke sier et eneste verb når hun bestiller. Tingen og <por favor> er en hel bestilling. Vil du ha en hel setning, sier du <Quiero un zumo, por favor> (jeg vil ha). Vil du være ekstra høflig, sier du <Quisiera un zumo>, «jeg ville gjerne ha».",
        "### Norsk «takk» er to ord\n\nNår du **ber** om noe, sier du <por favor>. Når du har **fått** det, sier du <gracias>. På norsk er begge *takk*, og derfor sier nordmenn <Un café, gracias>. Da takker du for en kaffe du ikke har fått.",
        Glo("På kafé", "el camarero / el mesero = servitør (mann); la camarera / la mesera = servitør (kvinne); la carta / el menú = meny; el bocadillo = baguett med pålegg; la tortilla = omelett (Spania); los churros = friterte deigstenger; la tarta / el pastel = kake; las patatas fritas = pommes frites, chips; el refresco = brus; el vaso = glass; la taza = kopp; el agua con gas = vann med kullsyre; frío / fría = kald; caliente = varm; otro / otra = en til, en annen; para mí = til meg; quiero = jeg vil ha; quisiera = jeg vil gjerne ha; ¿algo más? = noe mer?; nada más = ikke noe mer; aquí tiene = vær så god (når man gir noe)"),
        "<La tortilla> er en felle med to bunner. I Spania er det en tykk omelett av egg og potet. I Mexico er det et tynt, rundt brød av mais. Bestiller du <tortilla> i Sevilla og venter en taco, blir du overrasket, men ikke sulten.",
        "### Å betale\n\nPriser sies slik: euro først, så <con>, så centene. I praksis sier folk bare de to tallene.",
        Tab([["Det står", "Man sier"], ["1,00 €", "<un euro>"], ["3,00 €", "<tres euros>"], ["2,50 €", "<dos euros con cincuenta>, eller bare <dos cincuenta>"], ["12,80 €", "<doce euros con ochenta>, eller <doce ochenta>"]]),
        "Spør om prisen med <¿Cuánto cuesta?> (hvor mye koster det?) når det gjelder én ting, og <¿Cuánto es?> (hvor mye blir det?) når du skal betale.",
        Glo("Betale", "la cuenta = regning; el precio = pris; ¿cuánto cuesta? = hvor mye koster det?; ¿cuánto es? = hvor mye blir det?; el euro = euro; el dinero = penger; la tarjeta = kort (til å betale med); pagar = betale; caro / cara = dyr; barato / barata = billig; la propina = tips"),
        "I Spania er tips frivillig, og mange legger igjen bare litt småpenger. I Mexico er 10 til 15 prosent vanlig, og servitørene regner med det. Pengene heter også noe annet: <pesos> i Mexico, Colombia og Argentina.",
        Tab([["La carta", "€"], ["<Café>", "1,60"], ["<Zumo de naranja>", "3,00"], ["<Agua>", "1,50"], ["<Chocolate caliente>", "2,80"], ["<Bocadillo de jamón>", "4,90"], ["<Tortilla de patatas>", "3,70"], ["<Churros>", "2,40"], ["<Helado>", "2,20"]], "Menyen på en kafé som ikke finnes, med priser som kunne ha vært fra 2026."),
        Eks("Du har 8 euro. Du er tørst og veldig sulten. Bestill, og regn ut summen på spansk.", ["En baguett med skinke koster 4,90 og en appelsinjuice 3,00.", "4,90 + 3,00 = 7,90. Det går akkurat.", "<Quisiera un bocadillo de jamón y un zumo de naranja, por favor.>", "Summen: <siete euros con noventa>."]),
        Les("Un problema", `Jonas tiene hambre. En la carta hay tortilla. «Una tortilla con queso y pollo, por favor», dice Jonas. || Jonas er sulten. På menyen er det tortilla. «En tortilla med ost og kylling, takk», sier Jonas.

          La camarera es muy simpática. «¿Con pollo?» «Sí», dice Jonas, «como en México.» La camarera mira la tortilla. Es de huevos y patatas. || Servitøren er veldig hyggelig. «Med kylling?» «Ja», sier Jonas, «som i Mexico.» Servitøren ser på tortillaen. Den er av egg og poteter.

          «Esto es España», dice la camarera. «Pero tengo pan, tengo pollo y tengo queso. ¿Quieres un bocadillo?» || «Dette er Spania», sier servitøren. «Men jeg har brød, jeg har kylling, og jeg har ost. Vil du ha en baguett?»`, { ord: "dice = sier; mira = ser på; esto = dette; como en = som i" }),
        Feil("Mange sier <Yo quiero un café> med trykk på <yo>, og uten <por favor>.", "Det er riktig grammatikk, men det høres ut som en ordre. Sløyf <yo>, og legg til <por favor>: <Un café, por favor.> Høflighet på spansk ligger mest i stemmen og i de to ordene."),
        Regel("Bestill: ting + <por favor>. Takk: <gracias>, først når du har fått det. Pris: <¿Cuánto cuesta?> <Dos euros con cincuenta.> Regningen: <La cuenta, por favor.>"),
        To("Den ene er servitør med menyen over, den andre er gjest med ti euro. Spill hele besøket, fra hilsen til ha det. Gjesten ombestemmer seg én gang. Servitøren er tom for én ting: <No hay …>"),
        "### Arket: ris, vann, melk",
        { f: arket(5, ["varer"]), t: "Seks av åtte er på plass." },
        "«Ris, vann, melk, sukker, appelsinskall og salt», skriver Jonas. «Jeg tror jeg vet hva det er.»\n\n«Ikke si det», skriver Mateo.\n\nTo linjer gjenstår. <Una rama de c_ _ _ _a> er en kvist eller stang av noe. Amina har slått opp i gloselista og foreslår <cebolla>, løk. Løk i melk med sukker. Ordet er dessuten én bokstav for langt. Ingen liker forslaget, men ingen har et bedre.\n\nDen siste er verre: <una a_ _ _ _ _ _a (¡solo una!)> Bare én! Åtte bokstaver, a først og a sist. Thiago fører ordboka på mobilen og finner <aceituna>, oliven. Åtte bokstaver, a først og a sist. En oliven i dette her?\n\n«<¿Solo una?>» skriver Lucía. «Hvem putter én av noe i en hel gryte?»",
        "Overskriften er for skadet til å leses. Av det siste ordet er bare en stor N igjen, men det er plass til sju bokstaver. <Naranja> har sju, men det skrives med liten n. Lucía mener det er opplagt: Datoen er 24. desember, og jul heter <Navidad>. Sju bokstaver. Jonas skriver det inn med blyant.\n\nOg så er det linja <El pie está mejor.> <Está mejor> betyr «er bedre», det vet Mateo. «Paien er bedre», oversetter Amina. «Så det var pai også?»\n\nMateo leser det høyt for Carmen. Hun ler så hun må sette fra seg koppen, men sier ikke hvorfor."
      ],
      oppg: [
        Rekke(1, "Sett kafébesøket i riktig rekkefølge.", ["<Buenos días. ¿Qué desea?>", "<Un café con leche, por favor.>", "<Aquí tiene.>", "<Gracias. ¿Cuánto es?>", "<Un euro con sesenta.>"]),
        O(2, "<Por favor> eller <gracias>?\n\na) Dos cafés, ___.\n\nb) – Aquí tiene. – Muchas ___.\n\nc) La cuenta, ___.\n\nd) – ¿Otro zumo? – No, ___.", "a) <por favor> b) <gracias> c) <por favor> d) <gracias>"),
        O(3, "Bruk menyen. Skriv prisen på spansk.\n\na) <¿Cuánto cuesta el café?>\n\nb) <¿Cuánto cuesta el helado?>\n\nc) <Una tortilla y un agua. ¿Cuánto es?>\n\nd) <Dos chocolates calientes y dos churros. ¿Cuánto es?> (to porsjoner)", "a) <Un euro con sesenta.> b) <Dos euros con veinte.> c) 3,70 + 1,50 = 5,20: <cinco euros con veinte.> d) 5,60 + 4,80 = 10,40: <diez euros con cuarenta.>"),
        O(4, "Servitøren hører feil. Rett ham høflig på spansk, slik eksemplet viser.\n\nEksempel: <– ¿Un café? – No, un zumo, por favor.>\n\na) <¿Un bocadillo de queso?> Du ville ha skinke.\n\nb) <¿Un agua fría?> Du ville ha en varm sjokolade.\n\nc) <¿Dos helados?> Du ville ha ett.", "a) <No, un bocadillo de jamón, por favor.> b) <No, un chocolate caliente, por favor.> c) <No, un helado, por favor.> (<Solo uno> er også fint: bare én.)"),
        W(5, "Skriv et helt kafébesøk på minst ti replikker. To gjester, én servitør. Den ene gjesten er allergisk mot melk, og noe på menyen er utsolgt.", "<– Buenos días. ¿Qué desean? – Buenos días. Para mí, un chocolate caliente. – Yo soy alérgica a la leche. ¿Hay zumo? – Sí, hay zumo de naranja. – Un zumo, por favor. – ¿Algo más? – Sí, una tortilla. – Lo siento, no hay tortilla. – Un bocadillo de jamón, por favor. – Aquí tienen. – Gracias. ¿Cuánto es? – Son diez euros con setenta.> <Desean> og <tienen> er formen når det er flere gjester.")
      ]
    }],
    samf: Kan("Dette kan jeg nå", "Tenk deg at du står ved en disk i Sevilla. Hva klarer du?", ["Jeg klarer å si hva jeg spiser, og hva jeg ikke spiser.", "Jeg klarer å si at jeg er sulten, tørst eller allergisk.", "Jeg klarer å bestille høflig, med riktig «takk» på riktig sted.", "Jeg klarer å forstå en pris og be om regningen.", "Jeg klarer å forklare når folk spiser i Spania, og hva som er annerledes hos oss."], { tegn: "rund" }),
    sam: ["<Un vaso de agua, un zumo de naranja>: <de> binder dem sammen.", "<Tengo hambre> og <tengo sed>: Man har det.", "<Por favor> når du ber, <gracias> når du har fått.", "<Dos euros con cincuenta.>", "<La tortilla> er omelett i Spania og maisbrød i Mexico.", "**Arket:** Ris, vann, melk, sukker, appelsinskall og salt. To ord mangler: en stang av noe på c, og én eneste a_ _ _ _ _ _a."]
  }]);
}];
