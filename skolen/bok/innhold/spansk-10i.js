/* Spansk 10, kapittel 8: Lese og skrive */
BOKER["spansk-10"].mer = [...(BOKER["spansk-10"].mer || []), () => {
  const { ut, gloser, boy, Sam, lapp, tid, les, Grab, O, OS, ON, W, Feil, Regel, Tenk, Snakk, Visste, Gjor, Eks, B } = BOKER["spansk-10"].verktoy();
  const mx = m => 30 + m * 5.3 + (m > 45 ? 90 : 0);
  const kamp = F.svg(640, 150, `<path d="M${mx(0)} 76H${mx(45)}M${mx(45.01)} 76H${mx(90)}" stroke="var(--ink)" stroke-width="4"/><path d="M${mx(45)} 76H${mx(45.01)}" stroke="var(--ink)" stroke-width="3" stroke-dasharray="3 8"/><text x="${mx(45) + 45}" y="66" font-size="19" text-anchor="middle" fill="var(--ink)">pausa</text>` + [[0, "0–0", 0], [11, "0–3", 0], [21, "1–3", 1], [57, "1–4", 0], [68, "2–4", 1], [76, "3–4", 1, 72], [87, "4–4", 1, 86]].map(([m, t, c, vis]) => `<circle cx="${mx(m)}" cy="76" r="9" fill="${c ? "#c4472f" : "#6b7a80"}"/><text x="${mx(m)}" y="46" font-size="20" font-weight="700" text-anchor="middle" fill="var(--ink)">${t}</text><text x="${mx(m)}" y="112" font-size="19" text-anchor="middle" fill="var(--ink)">${vis || m}</text>`).join(""), { alt: "Tidslinje for kampen: 0–3 i minutt 11, 1–3 i minutt 21, pause, 1–4 i minutt 57, 2–4 i minutt 68, 3–4 i minutt 72 og 4–4 i minutt 86", maks: 640 });
  return ut([{
    navn: "Lese og skrive", laer: ["å lese en lang tekst uten å slå opp hvert ord", "å finne fram i skilt, menyer og rutetabeller", "å skrive en tekst, en melding og en formell e-post", "å bruke ordbok og oversetter uten å bli lurt", "hva avisa skrev mandag 4. juni 1962"],
    inn: [`Camila har funnet et avisutklipp, Jonas skal skrive til et vandrerhjem, og Amina har oppdaget at oversetteren på telefonen lyver med rak rygg. Dette kapitlet er for alt som står skrevet.`, gloser("tekst")],
    del: [
      { navn: "Lese lengre tekster", ferd: ["es10-lese"], km: "KM12612 KM12616", antall: [1, 0, 1, 0, 0], inn: [
        `En tekst på spansk med tjue ukjente ord ser uleselig ut. Oftest er den ikke det. Du trenger kanskje fem av de tjue, og resten er tapet. Kunsten er å finne ut hvilke fem.

### Tre runder

1. **Oversikt, ett minutt.** Tittel, bilde, navn, tall, første setning i hvert avsnitt. Spør: Er dette en fortelling, en faktatekst eller en mening? Når og hvor?
2. **Innhold, uten ordbok.** Les hele. Sett strek under ordene du ikke kan, men ikke stopp. Gjett ut fra ordene rundt.
3. **Detaljer, med ordbok.** Slå opp bare de ordene som kommer igjen, eller som du må ha for å svare på et spørsmål.

Prøv det på denne. Ikke se på ordhjelpen før i tredje runde.`,
        les("La escuela que hablaba", "Faktatekst om radio i Colombia.", `En 1947 un cura joven, José Joaquín Salcedo, llegó a Sutatenza, un pueblo pequeño en las montañas de Boyacá. La mayoría de los campesinos no sabía leer. No había suficientes escuelas y los caminos eran malos. Salcedo no tenía maestros, pero sí tenía un transmisor de radio.

La idea era sencilla. Por la tarde, cuando terminaba el trabajo en el campo, los vecinos se reunían en una casa donde había un aparato. Una voz daba la clase. Un vecino que sabía un poco más ayudaba a los demás con la pizarra. Así aprendieron a leer, a escribir y a contar, y también a cuidar la tierra y la salud.

Radio Sutatenza creció hasta llegar a todo el país. Se calcula que varios millones de campesinos estudiaron con ella. La escuela contestó más de un millón de cartas. Hoy ya no emite, pero sus grabaciones y muchas cartas se conservan en una biblioteca de Bogotá. Imagina una que empieza así: «Esta es la primera que escribo».`, "<el cura> presten · <el campesino> bonden · <suficiente> nok · <el transmisor> senderen · <sencilla> enkel · <reunirse> samles · <el aparato> apparatet · <la pizarra> tavla · <se calcula> man regner med · <emitir> sende"),
        `### Gjett med system

Fire steder å lete før du åpner ordboka:

- **Ordet ligner.** <Transmisor, aparato, millones, conservar> har slektninger på engelsk eller norsk.
- **Ordet har familie.** Kan du <campo> (land, åker), er <campesino> en som arbeider der. Kan du <pan>, er <panadería> et sted med brød.
- **Setningen forklarer.** <La idea era sencilla> kommer rett før en kort beskrivelse. Da betyr det neppe «genial».
- **Motsetning.** <No tenía maestros, pero sí tenía …> Etter <pero sí> kommer noe han hadde i stedet.

### Falske venner

Noen ord ligner på feil ting. De er verre enn ukjente ord, for du slår dem ikke opp.`,
        { tab: [["Spansk", "Betyr", "Betyr ikke"], ["<largo>", "lang", "stor (<grande>)"], ["<el éxito>", "suksessen", "exit, utgang (<la salida>)"], ["<asistir a>", "være til stede på", "assistere (<ayudar>)"], ["<el rato>", "stunden", "rotte (<la rata>)"], ["<la carpeta>", "mappa", "teppet (<la alfombra>)"], ["<constipado>", "forkjølet", "det engelsk får deg til å tro"]], t: "En setning som ikke gir mening, skyldes ofte en falsk venn." },
        `### Det som ikke står der

På en eksamen spør de gjerne om noe som **ikke** står direkte. Det heter å lese mellom linjene, men svaret må likevel kunne bevises med noe **på** linjene. Pek på setningen som fikk deg til å tro det. Kan du ikke peke, har du diktet.`,
        Eks("Hvorfor er setningen «Esta es la primera que escribo» viktig i teksten? Det står ikke forklart.", "Hvem skriver? Elevene, for det er <cartas> til radioen.", "Hva viser <la primera> til? <La carta>, det første brevet de skriver.", "Voksne folk som aldri hadde skrevet et brev før, kunne det nå.", "Setningen viser med seks ord hva skolen gjorde for folk, og forfatteren lar den stå sist fordi den sier mer enn tallet på millioner."),
        Feil("Mange oversetter ord for ord og leser så oversettelsen. Da forstår de den norske teksten, og den er ofte rar.", "Oppsummer hvert avsnitt med **én** norsk setning i margen. Kan du ikke det, må du lese avsnittet en gang til."),
        les("La vecina del sexto", "En helt kort fortelling.", `Mi vecina del sexto pone siempre dos platos en la mesa. Los veo desde mi ventana. A las nueve se sienta, come despacio y habla. A veces se ríe. Después lava un plato y guarda el otro, limpio, en el armario.

Ayer la encontré en el ascensor. Llevaba una bolsa con dos manzanas. «Hoy viene mi hijo», me dijo. «De verdad», añadió, y me miró como si yo supiera algo.

Esta noche hay tres platos en la mesa. El tercero, creo, es para mí.`, "<el ascensor> heisen · <añadió> la til · <como si yo supiera algo> som om jeg visste noe"),
        Tenk("Hvorfor sier naboen i sjette <De verdad>? Pek på setningen som viser det.", "Hun har skjønt at fortelleren har sett henne snakke til en tom plass. <Lava un plato y guarda el otro, limpio>: Den andre tallerkenen har aldri vært brukt."),
        Snakk("Les den siste fortellingen høyt for hverandre. Lag så slutten: Hva sier de tre rundt bordet? Fire replikker.")
      ], oppg: [
        O(1, "<¿Verdadero o falso? La escuela que hablaba:>\n a) <Salcedo era cura.> b) <Las clases eran por la mañana.> c) <La escuela todavía emite.>", "a) <Verdadero.> b) <Falso. Eran por la tarde.> c) <Falso. Ya no emite.>"),
        O(2, "<Contesta en español:>\n a) <¿Qué tenía Salcedo?> b) <¿Quién ayudaba en las casas?> c) <¿Qué aprendían, además de leer?>", "a) <Tenía un transmisor de radio.> b) <Un vecino que sabía un poco más.> c) <A escribir y a contar, y a cuidar la tierra y la salud.>"),
        O(3, "Skriv én norsk setning per avsnitt som oppsummerer «La escuela que hablaba».", "For eksempel: 1) En prest uten lærere, men med en radiosender, kom til en landsby der få kunne lese. 2) Naboer samlet seg om kvelden og fikk undervisning over radio, med hjelp av en som kunne litt mer. 3) Skolen nådde hele landet, og brevene fra elevene er tatt vare på."),
        O(4, "Finn tre steder i «La vecina del sexto» som tyder på at naboen er ensom, og ett som tyder på at fortelleren også er det. Begrunn.", "Hun dekker til to, men bare den ene tallerkenen blir brukt. Hun snakker uten at noen andre er nevnt. Hun understreker at sønnen kommer <de verdad>. Fortelleren sitter i vinduet og følger med hver kveld, og håper at den tredje tallerkenen er til hen."),
        W(5, "<Escribe el final de la historia de la vecina en unas 80 palabras. Usa los pasados.>", "<A las nueve llamaron a mi puerta. Era ella. Llevaba un delantal y tenía harina en la nariz. «Se enfría», dijo. Subí sin zapatos. En la mesa había un hombre alto con cara de cansado. Era su hijo, que trabajaba en un barco y no volvía desde hacía dos años. Comimos tortilla y manzanas. Él habló poco, pero ella nos contó la semana entera. Al final lavamos tres platos. El cuarto se quedó en el armario.>")
      ] },
      { navn: "Skilt, menyer og tabeller", ferd: ["es10-autentisk"], km: "KM12612 KM12616", antall: [1, 0, 1, 0, 0], inn: [
        `Det meste av det du kommer til å lese på spansk, er ikke skrevet for deg. Det er skrevet for folk som har dårlig tid og kan spansk fra før: skilt, menyer, billetter, beskjeder på ei dør. Setningene er korte, verbene mangler, og ingen har tenkt på ordlista.

### Skilt

Tre mønstre dekker de fleste.`,
        { tab: [["Mønster", "Eksempel", "Norsk"], ["<Prohibido> + infinitiv", "<Prohibido aparcar>", "Parkering forbudt"], ["<No> + infinitiv", "<No tocar>", "Ikke rør"], ["<Se> + verb", "<Se vende. Se alquila. Se habla inglés.>", "Til salgs. Til leie. Vi snakker engelsk."], ["bydeform", "<Empuje. Tire.>", "Skyv. Trekk."]], t: "<Tire> på ei dør har ingenting med engelsk «tired» å gjøre. Du skal trekke." },
        `Andre du vil møte: <cerrado por vacaciones> (feriestengt), <fuera de servicio> (ute av drift), <salida de emergencia> (nødutgang), <aseos> eller <servicios> (toalett i Spania; i Latin-Amerika ofte <baños>), <hasta agotar existencias> (så lenge lageret rekker).

### Meny

<El menú del día> er en fast lunsj med forrett, hovedrett, brød, drikke og dessert til én pris. Sier du bare <el menú> i Spania, er det den du får. Lista med alt de har, heter <la carta>.`,
        { f: lapp("CASA MARISA · Menú del día", [["PRIMEROS", ""], ["Gazpacho", ""], ["Ensalada mixta", ""], ["SEGUNDOS", ""], ["Merluza a la plancha", ""], ["Pollo asado con patatas", ""], ["Berenjenas rellenas (v)", ""], ["Postre o café", ""], ["Pan y bebida incluidos", "13,50 €"], ["De lunes a viernes, 13:00–16:00", ""]], { b: 480 }), t: "<Primeros> er forretter og <segundos> hovedretter. <La merluza> er lysing, en torskefisk, og <la berenjena> er aubergine." },
        `Legg merke til kommaet i prisen. Spania skriver **13,50 €**, mens Mexico og Mellom-Amerika bruker punktum: **13.50**. I tusener er det omvendt, så <1.200 €> i Spania er tolv hundre euro og ikke én komma to.

### Rutetabell`,
        { tab: [["<Destino>", "<Salida>", "<Llegada>", "<Observaciones>"], ["Cádiz", "08:15", "09:55", "<diario>"], ["Cádiz", "10:45", "12:25", "<laborables>"], ["Cádiz", "11:30", "13:20", "<festivos>"], ["Córdoba", "09:00", "10:20", "<diario, excepto domingos>"]], t: "Fra Sevilla (oppdiktede tider). <Laborables> er mandag til lørdag eller mandag til fredag, <festivos> er søndager og helligdager." },
        `Les alltid spalten lengst til høyre først. Det er der det står at bussen du hadde tenkt å ta, ikke går i dag.`,
        Eks("Du er i Sevilla en søndag og skal være i Cádiz før klokka ett. Hvilken avgang tar du?", "Søndag er <festivo>. 10.45 går bare på <laborables>, så den er ute.", "11.30 går på søndager, men er framme 13.20. For sent.", "08.15 er <diario>, hver dag, og framme 09.55.", "Du må opp tidlig."),
        les("Aviso a los vecinos", "Oppslag i oppgangen til Lucía.", `Se informa a los vecinos de que el jueves 12 de marzo, de 9:00 a 14:00, no habrá agua en el edificio por obras en la calle. Se recomienda guardar agua para beber y cocinar.

El ascensor seguirá fuera de servicio hasta nuevo aviso. Rogamos no dejar bicicletas en la entrada. La bicicleta verde sin sillín lleva ahí desde Navidad: su dueño tiene que recogerla antes del domingo.

Gracias por su colaboración. La presidenta.`, "<no habrá> det blir ikke · <las obras> arbeidet, veiarbeidet · <seguirá> kommer til å fortsette å være · <rogamos> vi ber om · <el sillín> setet · <el dueño> eieren"),
        Feil("Mange tror at <Entrada libre> betyr at det er ledig, og at <Entrada gratuita> er noe annet.", "Begge betyr gratis inngang. Er det ledig bord, står det <mesa libre>, og på en drosje <libre>."),
        Tenk("Hvorfor skriver presidenten i borettslaget <Se informa a los vecinos> i stedet for <Les informo>?", "<Se> gjør meldingen upersonlig. Det er stilen i oppslag. Merk at tonen glipper litt når hun kommer til sykkelen."),
        Snakk("Den ene er servitør på Casa Marisa. Den andre er allergisk mot fisk, vil ikke ha brød og har bare fjorten euro. Bestill.")
      ], oppg: [
        OS(1, "Hva betyr skiltet?", "Prohibido fumar | Se alquila piso | Fuera de servicio | Cerrado los lunes", "#Røyking forbudt | #Leilighet til leie | #Ute av drift | #Stengt på mandager"),
        O(2, "Se på menyen til Casa Marisa. a) Hva kan en vegetarianer velge til hovedrett? b) Koster vannet ekstra? c) Kan du spise dette en lørdag?", "a) <Berenjenas rellenas>, fylte auberginer (merket v). b) Nei, <pan y bebida incluidos>. c) Nei, bare mandag til fredag."),
        O(3, "<Lee el aviso a los vecinos y contesta:>\n a) <¿Cuántas horas van a estar sin agua?> b) <¿Funciona el ascensor?> c) <¿Dónde está la bicicleta ahora, y quién la tiene que recoger?>", "a) <Cinco horas, de nueve a dos.> b) <No, está fuera de servicio.> c) <Está en la entrada. La tiene que recoger su dueño (antes del domingo).>"),
        O(4, "Se på rutetabellen. Lag tre spørsmål på spansk til en medelev, der minst ett krever at hen leser <observaciones>. Skriv svarene.", "For eksempel: <¿A qué hora llega el primer autobús a Cádiz? –A las 9:55. ¿Puedo ir a Córdoba el domingo? –No, no hay autobús los domingos. ¿Cuánto dura el viaje a Córdoba? –Una hora y veinte minutos.>"),
        W(5, "<Escribe un aviso para la puerta de tu clase sobre algo que os molesta. Usa «se», «rogamos» y un infinitivo. Sé amable, pero no demasiado.>", "<AVISO. Se informa a todos los alumnos de que la planta de la ventana está viva. Rogamos no tirar café en ella. No tocar las hojas. Se recomienda hablarle los viernes. El calcetín negro que está detrás de la puerta lleva ahí desde octubre: su dueño puede recogerlo sin dar explicaciones. Gracias por su colaboración.>")
      ] },
      { navn: "Skrive egne tekster", ferd: ["es10-skrive"], km: "KM12613 KM12614", antall: [1, 0, 0, 1, 0], inn: [
        `Den vanligste feilen når noen skriver på spansk, er å tenke ut en fin setning på norsk først. Så står man der med «Jeg har alltid hatt et litt anstrengt forhold til gymtimene» og en ordbok, og ingenting av det lar seg oversette.

**Skriv med det du har.** <No me gusta la clase de gimnasia. Nunca me ha gustado.> To korte setninger, riktige begge to, og leseren skjønner nøyaktig det samme.

### Tre byggesett

Velg ett før du begynner. Da vet du hva som kommer etterpå.`,
        { tab: [["Fortelle", "Beskrive", "Argumentere"], ["<Una vez … / El verano pasado …>", "<Voy a describir …>", "<Hoy en día muchas personas …>"], ["<Era … y hacía …>", "<Está en … y tiene …>", "<En mi opinión, …, porque …>"], ["<De repente … / Entonces …>", "<Lo que más me gusta es …>", "<Por un lado … Por otro lado …>"], ["<Al final …>", "<Lo recomiendo porque …>", "<Por eso creo que …>"]], t: "Fire linjer i hvert byggesett. Hver linje blir ett avsnitt." },
        `### Avsnitt

Ett avsnitt, én ting. Første setning sier hva det handler om, og resten utdyper. Begynner du på noe nytt, bytter du linje. Det gjør teksten lettere å lese, og det gjør den lettere å skrive også, for du trenger bare å tenke på fire setninger om gangen.

### Fire gjennomlesninger

Ikke let etter alle feil på én gang. Ingen klarer det. Les fire ganger, med ett øye hver gang.

1. **Verbene.** Hvem gjør det, og når? Passer endelsen?
2. **Kjønn og tall.** <Las casas blancas>: tre ord som er enige.
3. **Småordene.** <A, de, en, por, para>, <a> foran personer, <que> som mangler.
4. **Tegnene.** <¿ ¡>, aksenter, ñ, og liten bokstav i <lunes, marzo, español>.

Før deretter ei liste over feilene **du** gjør mest. De fleste har tre som går igjen. Den som kjenner sine tre, retter halve teksten på ett minutt.`,
        Eks("Rett utkastet: «El verano pasado yo era en Tenerife con mi hermano mayor. Las playas es negro. Nos comíamos helados todos los días y un día vimos un delfín, estaba muy feliz porque nunca antes he visto uno.»", "Verbene: <estuve en Tenerife> (være et sted, avsluttet). <Las playas son.> <Comíamos> er riktig, for det er en vane, og <nos> trengs ikke. <Nunca antes había visto> er en tid du ikke har lært, så skriv det enklere: <Era mi primer delfín.>", "Kjønn og tall: <Las playas son negras.>", "Småord: Hvem var glad, delfinen eller du? <Yo estaba muy feliz.>", "Tegn: Punktum mellom to hele setninger, ikke komma. <… vimos un delfín. Yo estaba muy feliz: era mi primer delfín.>"),
        les("Un lugar que ya no existe", "Mateo skrev denne til en skoleavis. Se etter byggesettet.", `En la esquina de mi calle había una tienda de discos. Era tan estrecha que solo cabían tres personas y un gato. El dueño, don Beto, sabía qué música necesitabas antes que tú.

Cuando tenía once años entré por primera vez, porque llovía. Él me miró, puso un disco de boleros y no dijo nada. Escuché la canción entera de pie. Después volví todos los sábados.

El año pasado la tienda cerró. Ahora venden fundas de móvil. No están mal, pero ninguna suena.`, "<estrecha> trang · <caber> få plass · <el bolero> en langsom, romantisk sangtype · <de pie> stående · <la funda> dekselet"),
        `Mateo har 80 ord og ikke ett vanskelig verb. Det som gjør teksten god, er detaljene: tre personer og en katt. Det er noe du kan få til med spansken du har nå.`,
        Feil("Mange skriver lange setninger med komma, slik: <Me gusta mi barrio, es tranquilo, hay un parque, vivo allí con mi madre.>", "Sett punktum, eller bruk et bindeord: <Me gusta mi barrio porque es tranquilo. Hay un parque, y vivo allí con mi madre.>"),
        Tenk("Hvor skifter teksten til Mateo fra imperfecto til indefinido, og hvorfor akkurat der?", "I andre avsnitt: <Cuando tenía once años entré …> Før det beskrives butikken slik den alltid var. <Entré> er første gang noe skjer."),
        Gjor("Skriv teksten du ga opp i fjor. Du har helt sikkert en: noe du begynte på og ikke hadde ord til. Sett klokka på tjue minutter, skriv uten ordbok, og la det stå hull der ordene mangler. Fyll hullene etterpå.")
      ], oppg: [
        O(1, "Hvilket byggesett? a) <Muchos creen que los exámenes son injustos.> b) <Una vez, en Trondheim, perdí un zapato.> c) <Mi habitación es pequeña y está en el tercer piso.>", "a) Argumentere b) Fortelle c) Beskrive"),
        O(2, "Rett åtte feil: <mi hermana se llama Sofía y tiene quince año. Ella vive en noruega con mis padres y dos gatos negras. En Lunes juega al fútbol. Le gusta los libros de miedo. Que cosa mas rara.>", "<Mi hermana se llama Sofía y tiene quince años. Vive en Noruega con mis padres y dos gatos negros. Los lunes juega al fútbol. Le gustan los libros de miedo. ¡Qué cosa más rara!> Rettet: <Mi> med stor bokstav, <años>, <Noruega>, <negros>, <los lunes>, <gustan>, <qué> og <más>. Utropstegnene er ikke påbudt, men passer godt. <Ella> er ikke feil, men unødvendig."),
        O(3, "Skriv setningene enklere på spansk, med ord du kan: a) «Jeg er ikke noen stor tilhenger av fisk.» b) «Hun har en tendens til å komme for sent.» c) «Det gikk meg hus forbi at det var prøve.»", "For eksempel: a) <No me gusta mucho el pescado.> b) <Casi siempre llega tarde. / Suele llegar tarde.> c) <No sabía que había un examen.>"),
        O(4, "Les teksten til Mateo en gang til. Finn tre detaljer som gjør at du ser butikken for deg. Skriv så ett avsnitt på spansk om et sted du kjenner, med tre like konkrete detaljer.", "Detaljer: tre personer og en katt, plata med boleroer, at han sto hele sangen, dekslene. Eget avsnitt, for eksempel: <La cocina de mi abuelo olía a café y a gasolina. En la pared había un calendario de 1998. Nadie lo quitaba, porque la foto era bonita.>"),
        W(5, "<Escribe un texto de 120 palabras: «Un lugar que ya no existe» o «Algo que ha cambiado». Haz después las cuatro lecturas y apunta tus tres errores más frecuentes.>", "<Detrás de mi escuela había un bosque pequeño. Para nosotros era enorme. Teníamos una cabaña entre dos árboles, y la llave era una piedra roja. Quien tenía la piedra, mandaba. En invierno el techo se caía casi todas las semanas y siempre lo arreglábamos. Un día de abril, cuando yo tenía diez años, llegaron unas máquinas amarillas. En una mañana no quedó nada. Al principio nos enfadamos mucho. Luego hicieron una pista de hielo y, la verdad, la usamos. Hoy vivo cerca y paso por allí todos los días. Los niños patinan y gritan. Ninguno sabe que debajo del hielo estaba nuestra casa. Yo todavía tengo la piedra.> Vanlige feil å notere: <ser/estar>, kjønn på adjektiv, <a> foran personer.")
      ] },
      { navn: "Meldinger og e-post", ferd: ["es10-melding"], km: "KM12613 KM12612", antall: 1, inn: [
        `Du skriver annerledes til bestemora di enn til rektor, også på norsk. På spansk er forskjellen bygd inn i grammatikken: Velger du <tú> eller <usted>, har du valgt verbformer, pronomen, hilsen og avslutning for hele brevet.`,
        { tab: [["", "Til en venn (<tú>)", "Formelt (<usted>)"], ["Åpning", "<¡Hola, Lucía! / Querida Lucía:>", "<Estimada señora Ruiz:>"], ["Første linje", "<¿Qué tal? Te escribo porque …>", "<Le escribo para …>"], ["Be om noe", "<¿Me puedes mandar …?>", "<¿Podría enviarme …? / Quisiera saber …>"], ["Takk", "<¡Gracias!>", "<Gracias de antemano.>"], ["Avslutning", "<Un abrazo, / Un beso,>", "<Un cordial saludo, / Atentamente,>"]], t: "Etter åpningen står det kolon på spansk, ikke komma. <De antemano> er «på forhånd»." },
        `<Estimado> retter seg etter den du skriver til: <estimado señor, estimada señora, estimados señores> når du ikke vet hvem som leser. <Señor> og <señora> forkortes <Sr.> og <Sra.>, og de brukes med etternavnet: <Sra. Ruiz>, ikke <Sra. Carmen>. Til fornavnet hører <don> og <doña>.

### Fem deler i en formell e-post

1. **Emne** (<asunto>): kort og konkret. <Reserva del 3 al 6 de julio.>
2. **Hvem du er:** <Me llamo … y soy una alumna noruega de quince años.>
3. **Hvorfor du skriver:** <Le escribo para preguntar si …>
4. **Det du trenger svar på,** gjerne som liste hvis det er flere ting.
5. **Takk og hilsen.**`,
        les("Reserva para tres personas", "Jonas skriver til vandrerhjemmet Los Cóndores.", `#**<Asunto:>** <Reserva del 3 al 6 de julio>

Estimados señores:

Me llamo Jonas Haugen y les escribo desde Noruega. Mi familia y yo vamos a viajar a Perú en julio y quisiéramos reservar una habitación para tres personas del 3 al 6 de julio, es decir, tres noches.

Tengo dos preguntas. ¿Está incluido el desayuno? ¿Y podrían decirme a qué hora hay agua caliente? He leído una reseña en internet.

Muchas gracias de antemano. Un cordial saludo,

Jonas Haugen`, "<quisiéramos> vi ville gjerne · <es decir> det vil si"),
        `Se hvordan han holder seg til <ustedes> hele veien: <les escribo, podrían decirme>. Hadde han skrevet <¿Puedes decirme …?> i siste avsnitt, ville det lydd som om han plutselig la armen om skulderen på resepsjonisten.

### Kort og uformelt

I meldinger mellom venner forkorter folk: <q> for <que>, <tb> for <también>, <xq> for <porque>, <bss> for <besos>. Lær deg å lese dem, og la være å skrive dem i en tekst som skal vurderes. Latter staves <jajaja>, for j uttales som h.`,
        Sam([["Lucía", "¿Vienes mañana o no?"], ["Mateo", "No puedo, estoy en México jajaja."], ["Lucía", "Perdón, era para Hugo."], ["Mateo", "Dile que sí."]], null, "Skriftlig, men muntlig i tonen."),
        Eks("Gjør om til formelt: «Hola, soy Amina. ¿Me mandas el programa? Gracias, un beso.»", "Åpning: <Estimado señor Vidal:>", "Hvem og hvorfor: <Me llamo Amina Warsame y le escribo para pedirle el programa del curso.>", "Spørsmålet: <¿Podría enviármelo por correo electrónico?>", "Avslutning: <Gracias de antemano. Un cordial saludo,> og fullt navn. Ingen kyss."),
        Feil("Mange blander: <Estimada señora Ruiz: ¿Cómo estás? Le escribo porque quiero tu ayuda.>", "Velg én og hold deg til den: <¿Cómo está? Le escribo porque necesito su ayuda.> <Tu> blir <su>, <te> blir <le>, og verbet går i <él>-form."),
        Tenk("En lærer i Sevilla signerer e-posten til klassen med <Un beso, Marta>. Hva betyr det?", "At tonen er vennlig og helt vanlig. I Spania skriver mange <un beso> eller <besos> til folk de kjenner litt. Det er ikke en kjærlighetserklæring, men svar gjerne med <Un saludo> hvis det føles rart."),
        Snakk("Ring og bestill det samme rommet som Jonas, på telefon. Den andre er resepsjonist og har dessverre bare plass i to netter.")
      ], oppg: [
        O(1, "Uformelt eller formelt? a) <Un abrazo> b) <Atentamente> c) <Querido tío:> d) <¿Podría informarme …?>", "a) Uformelt b) Formelt c) Uformelt d) Formelt"),
        OS(2, "Gjør om til <usted>:", "¿Cómo estás? | Te escribo para preguntar algo. | ¿Me puedes ayudar? | Gracias por tu carta.", "¿Cómo está? | Le escribo para preguntar algo. | ¿Me puede ayudar? / ¿Podría ayudarme? | Gracias por su carta."),
        ON(3, "Skriv på spansk, formelt:", "Kjære herr Molina: | Jeg skriver for å spørre om prisen. | Kunne De sende meg et kart? | Takk på forhånd.", "Estimado señor Molina: | Le escribo para preguntar el precio. / Le escribo para preguntar por el precio. | ¿Podría enviarme un mapa? / ¿Podría mandarme un mapa? | Gracias de antemano."),
        O(4, "Finn og rett alle bruddene på tonen: <Estimado Carlos Vega, Hola, qué tal. Quiero una habitación barata. Dime el precio. Besos, Sander.>", "For eksempel: <Estimado señor Vega: Le escribo para preguntar si tienen habitaciones libres para el fin de semana. Quisiera una habitación económica. ¿Podría decirme el precio? Gracias de antemano. Un cordial saludo, Sander Lie.> Brudd: komma etter åpningen, <hola, qué tal>, <quiero> uten høflighet, <dime> og <besos>. Datoen mangler også."),
        W(5, "<Escribe dos correos sobre el mismo problema: has olvidado una chaqueta en un hotel. Uno es para el hotel y el otro para el amigo que viajó contigo. Unas 60 palabras cada uno.>", "<Estimados señores: Me llamo Ella Dahl y dormí en su hotel el 8 de agosto, en la habitación 214. Creo que olvidé una chaqueta amarilla en el armario. ¿Podrían decirme si la han encontrado? En ese caso, quisiera saber cuánto cuesta enviarla a Noruega. Gracias de antemano. Un cordial saludo, Ella Dahl> Og: <¡Hola, Iben! No te lo vas a creer: me he dejado la chaqueta en el hotel. Sí, la amarilla. La de mi hermana. ¿La viste cuando salimos? He escrito a la recepción, pero todavía no contestan. No le digas nada a mi hermana. ¡Un abrazo!>")
      ] },
      { navn: "Ordbok, oversetter og egne metoder", ferd: ["es10-verktoy"], km: "KM12615 KM12614", antall: 1, inn: [
        `Du skal lære spansk videre når boka er ferdig, enten det blir på videregående, på reise eller fordi du ikke orker undertekster lenger. Da er metoden viktigere enn ordene. Dette delkapitlet handler om å bli sin egen lærer.

### Ordboka

En ordbok gir deg ikke svaret, den gir deg et valg. Slår du opp «lett», får du <fácil> (enkel) og <ligero> (veier lite). Slår du opp <llevar>, får du ti betydninger. Les eksemplene, og velg den som passer i **din** setning. Tre vaner:

- **Slå opp grunnformen.** <Hicimos> står ikke der. <Hacer> gjør. Hankjønn entall for adjektiv, infinitiv for verb.
- **Se etter kjønnet.** <m> er hankjønn og <f> hunkjønn. Skriv alltid artikkelen sammen med ordet.
- **Slå opp motsatt vei** før du bruker et ord du ikke kjenner. Kommer du tilbake til det du mente?

Den spanske ordboka til Real Academia Española ligger gratis på dle.rae.es. Der er alt forklart på spansk, og det er god trening.

### Oversetteren og KI

Automatiske oversettere er blitt gode, og nettopp derfor er de farlige. Feilene er få, men de ser riktige ut. Oversetteren vet ikke om du snakker til en venn eller en rektor, om «vi» er bare jenter, eller om «bank» er et sted med penger eller en benk. Du vet det.

**Tre sjekker:** 1) Er det riktig **person** og tone (<tú/usted>)? 2) Er det riktig **betydning** av ordet? 3) Ville **du** kunne forklare hver form hvis læreren spurte? Er svaret nei på den siste, er det ikke din tekst.

En språkmodell kan forklare en regel, lage øvinger og spille resepsjonist i det uendelige. Den kan også finne på ting og høres like sikker ut. Skriv aldri inn navn, adresser eller private ting om andre. Og spør læreren hva dere har lov til å bruke, både til daglig og til eksamen.`,
        Eks("Oversett «Vi var spente før kampen» med ordbok.", "«Spent» gir <tenso> (stram, anspent), <emocionado> (forventningsfull) og <nervioso>.", "Hva mener du? Litt redd og veldig glad. <Nervioso> dekker mye, <emocionado> mer av gleden.", "Tilstand, altså <estar>, og bakgrunn, altså imperfecto: <Estábamos nerviosos antes del partido.>", "Sjekk motsatt vei: <nervioso> = nervøs, urolig. Godkjent. Var det bare jenter på laget? <Nerviosas.>"),
        `### Språk du alt kan

Du begynner ikke på null. Mange ord følger faste mønstre fra norsk og engelsk.`,
        { tab: [["Norsk / engelsk", "Spansk", "Kjønn", "Eksempel"], ["-sjon / -tion", "<-ción>", "f", "<la información>"], ["-tet / -ty", "<-dad>", "f", "<la universidad>"], ["-isme / -ism", "<-ismo>", "m", "<el turismo>"], ["-ist / -ist", "<-ista>", "m/f", "<el/la artista>"], ["-ly", "<-mente>", "–", "<normalmente>"]], t: "Kan du disse fem, kan du flere hundre ord. Vær likevel på vakt mot falske venner." },
        `Kan du et språk til, som arabisk, tyrkisk, urdu, polsk eller fransk, så bruk det. Fransk og italiensk er nære slektninger av spansk. Fra arabisk vil du kjenne igjen <azúcar, aceite> og <almohada>.

### Metoder som virker

- **Litt og ofte.** Ti minutter fem dager slår én time på søndag.
- **Dekk til og husk.** Å prøve å huske er mer verdt enn å lese lista en gang til.
- **La det gå tid.** Øv i dag, om to dager, om en uke og om en måned.
- **Hele setninger.** <Tengo ganas de dormir> er nyttigere enn «ganas = lyst».
- **Lytt til det du liker.** Fotballkommentatorer, matprogrammer, musikk. Forstår du halvparten, er det akkurat passe.
- **Snakk med deg selv.** Kommenter det du gjør mens du lager mat. Ingen retter deg, og ingen ler.`,
        Feil("Mange lærer lister fra norsk til spansk i samme rekkefølge hver gang. Da husker de rekkefølgen.", "Bland dem, og øv begge veier. Skriv ordene på lapper, og legg de du kan, i en egen bunke som du tar fram sjeldnere."),
        Tenk("En oversetter foreslo <Estoy lleno> for «Jeg er full». Hva kunne gå galt?", "<Lleno> er full som i «mett» eller fylt opp. Beruset er <borracho>. Oversetteren kan ikke vite hvilken av dem du mente."),
        Snakk("Velg én metode fra lista. Forklar den på spansk til en som aldri har lært et språk: <Primero … Después … No olvides …>")
      ], oppg: [
        OS(1, "Hvilken form slår du opp i ordboka?", "fuimos (vi dro) | las blancas | tuvo | dijeron", "ir | blanco | tener | decir"),
        O(2, "Lag det spanske ordet ut fra mønsteret, med artikkel: a) <situation> b) <reality> c) <optimism> d) <pianist>", "a) <la situación> b) <la realidad> c) <el optimismo> d) <el/la pianista>"),
        O(3, "«Tid» kan være <el tiempo>, <la hora> eller <la época>. Hvilket passer? a) Jeg har ikke tid. b) Det er tid for lunsj. c) På Goyas tid.", "a) <No tengo tiempo.> b) <Es la hora de comer.> c) <En la época de Goya.>"),
        O(4, "En elev har brukt oversetter og leverer: <Estimada señora: ¿Puedes darme un rato para enviar la tarea?> Hen mente «Kan jeg få litt mer tid til å levere oppgaven?» Finn to problemer, og skriv det bedre.", "Tonen er blandet: <Estimada señora> og <puedes>. <Darme un rato> betyr «gi meg ei lita stund». Bedre: <¿Podría darme un poco más de tiempo para entregar la tarea?>"),
        W(5, "Lag en språkplan for de neste fire ukene på spansk: hva, når, hvor lenge og hvordan du skal merke at det virker. Bruk <voy a> og <tengo que>.", "<Voy a practicar español diez minutos todos los días menos el domingo. Los lunes y los jueves tengo que repetir palabras con tarjetas. Los martes voy a escuchar un episodio de un pódcast y escribir cinco frases sobre él. Los miércoles voy a hablar sola en la cocina. Los viernes voy a escribir un mensaje a Ana, que también estudia español. Después de cuatro semanas voy a escuchar otra vez el primer episodio. Si entiendo más, funciona. Si no, tengo que cambiar algo.>")
      ] },
      { navn: "Utklippet", km: "KM12612 KM12616 KM12609", inn: [
        `Camila fant det på biblioteket, blant gamle aviser. Kampen var ekte, og det er alle målene også. Selve teksten er skrevet for boka, i den stilen sportssidene hadde i 1962.`,
        les("¡Cuatro a cuatro en Arica!", "Mandag 4. juni 1962.", `Arica, 3 de junio. Quien apagó la radio en el minuto once no va a creer lo que sigue. A esa hora Colombia perdía tres a cero contra la Unión Soviética, con dos goles de Ivanov y uno de Chislenko, y muchos aficionados ya se iban a dormir la siesta.

Hacia el minuto 21 marcó Germán Aceros, y así llegaron los equipos al descanso: tres a uno. En la segunda parte, hacia el minuto 57, Ponedelnik hizo el cuarto para los soviéticos. Todo parecía perdido.

Entonces, hacia el minuto 68, Marcos Coll sacó un córner. El balón entró directamente en la portería de Lev Yashin, el mejor portero del mundo, sin tocar a nadie. Cuatro a dos. Cuatro minutos después marcó Antonio Rada. Y hacia el final, cuando los relojes ya no tenían paciencia, Marino Klinger consiguió el empate.

Es el primer punto de Colombia en un Mundial. Hoy hay sueño en las oficinas y nadie pide perdón.`, "<el aficionado> tilhengeren · <hacia> rundt, mot · <el descanso> pausen · <sacar un córner> ta et hjørnespark · <la portería> målet (som man skyter på) · <el portero> keeperen · <conseguir> klare, få til · <el empate> uavgjort"),
        `Målet til Marcos Coll er fremdeles, så vidt man vet, det eneste i et VM for menn som har gått rett inn fra et hjørnespark (per 2026). På spansk heter et slikt mål <un gol olímpico>.

### Avisspråk

Avisa bruker <indefinido> om alt som skjedde på banen, og <imperfecto> om stemningen: <Colombia perdía. Todo parecía perdido.> <Hacia> foran et klokkeslett eller minutt betyr at det er omtrentlig. Kildene er faktisk uenige om noen av minuttene, og derfor står det slik her.

### Fra kamptid til klokketid

Vil du vite hva klokka var da noe skjedde i en kamp, må du legge til pausen for alt som skjer i andre omgang. Regn med et kvarter.`,
        { f: kamp, t: "Målene til Colombia står først og er røde. Tallene under linja er kampminutter, og de er omtrentlige." },
        Eks("Kampen begynte klokka 14.00 colombiansk tid. Hva var klokka i Colombia da Aceros skåret?", "Minutt 21 er i første omgang, så det er ingen pause å legge til.", "14.00 + 21 minutter = 14.21.", "Et mål i minutt 57 er i andre omgang: 14.00 + 57 + 15 = 15.12."),
        Gjor("Hent fram protokollen. Sett klokketid på alt du kan: radioen som ble stille, det andre colombianske målet som Consuelo husket, og ropet Rosalba hørte i gata. Skriv så inn det hun leste på veggklokka. Se på arket i ett minutt uten å si noe."),
        Tenk("Avisa skriver <Quien apagó la radio en el minuto once no va a creer lo que sigue.> Hvem i boka passer det på, og hvorfor ikke helt?", "Rosalba og Ernesto mistet også resten av kampen, men de slo ikke av radioen. Den ble stille av seg selv, sier begge to."),
        Snakk("Vær kommentator. Les andre og tredje avsnitt høyt som om det skjer nå, i nåtid: <¡Coll saca un córner! ¡El balón entra!> Hold på o-en i <gol> så lenge du har luft.")
      ], oppg: [
        O(1, "<Contesta en español:>\n a) <¿Quién marcó el primer gol de Colombia?> b) <¿Quién era el portero soviético?> c) <¿Cómo terminó el partido?>", "a) <Germán Aceros.> b) <Lev Yashin.> c) <Terminó cuatro a cuatro. / Empataron.>"),
        O(2, "<¿Verdadero o falso?>\n a) <En el descanso Colombia ganaba.> b) <Coll marcó directamente desde el córner.> c) <Colombia tenía ya puntos de otros mundiales.>", "a) <Falso. Perdía tres a uno.> b) <Verdadero.> c) <Falso. Fue el primero.>"),
        O(3, "Regn ut omtrent hva klokka var i Colombia da målet kom: a) Coll, 2–4 b) Rada, 3–4", "a) 14.00 + 68 + 15 = rundt 15.23. b) 14.00 + 72 + 15 = rundt 15.27."),
        O(4, "Bruk svaret i forrige oppgave og det Consuelo skrev. Når kan Rosalba tidligst ha kommet hjem? Hva er det som ikke stemmer med opptaket hennes?", "Consuelo så henne i butikken da det andre målet kom, altså rundt 15.23, og sier at hun gikk like etter. Rosalba leste likevel <las dos y doce> på veggklokka da hun kom inn. Det er over en time feil. Hvorfor får du ikke vite her."),
        W(5, "<Escribe una noticia de unas 90 palabras sobre un partido, un concierto o una fiesta de tu instituto. Título, quién, cuándo, dónde y qué pasó. Usa los dos pasados.>", "<¡Empate en el último segundo! El viernes jugaron los alumnos de décimo contra los profesores en el gimnasio. Hacía mucho calor y había más de cien personas. Los profesores ganaban seis a cinco cuando sonó la alarma de incendios. Todos salieron a la nieve en pantalones cortos. No había fuego: alguien quemó un sándwich en la cafetería. Al volver, el director perdió el balón y Aksel marcó el empate. «Es injusto», dijo el director. «Es el fútbol», contestó Aksel.>"),
        O(3, "**Test deg selv.** a) Hva betyr <el éxito>? b) Hva betyr <Se alquila>? c) Skriv en formell åpning til fru Ruiz. d) Hvilken form av <tuvimos> står i ordboka? e) Skriv enklere på spansk: «Jeg er ikke særlig begeistret for matte.»", "a) Suksessen. b) Til leie. c) <Estimada señora Ruiz:> d) <Tener.> e) <No me gustan mucho las matemáticas.>")
      ] }
    ],
    sam: ["Jeg leser en lang tekst i tre runder og slår opp bare det jeg trenger.", "Jeg kan begrunne det jeg leser mellom linjene, med noe som står på dem.", "Jeg finner fram i en meny, en rutetabell og et oppslag.", "Jeg velger byggesett før jeg skriver, og leser gjennom fire ganger.", "Jeg kan skrive både til en venn og til et hotell uten å blande tonen.", "Jeg kan bruke ordbok og oversetter og forklare hver form i min egen tekst."]
  }]);
}];
