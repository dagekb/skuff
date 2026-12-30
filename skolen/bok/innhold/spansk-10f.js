/* Spansk 10, kapittel 5: Folk rundt deg */
BOKER["spansk-10"].mer = [...(BOKER["spansk-10"].mer || []), () => {
  const { ut, gloser, boy, Sam, lapp, tid, les, Grab, O, OS, ON, W, Feil, Regel, Tenk, Snakk, Visste, Gjor, Eks, B } = BOKER["spansk-10"].verktoy();
  return ut([{
    navn: "Folk rundt deg", laer: ["å snakke om vennskap, krangel og kjærlighet", "å fortelle om mobil og medier, og spørre etter kilden", "å si hva folk arbeider med, og hva du kan tenke deg", "å snakke om planer og drømmer"],
    inn: [`Serien har fått lyttere. Ikke mange, men flere enn slekta. De skriver kommentarer, og noen av dem er til og med vennlige.

Dette kapitlet handler om det folk oftest snakker om når de først har fått opp munnen: hverandre, skjermen, jobben og det de skal bli. Alt er vanlige temaer til eksamen. Les ordlistene med eksamen i bakhodet, og merk av de ti ordene i hver som passer til ditt liv.`],
    del: [
      { navn: "Vennskap", ferd: ["es10-venner"], km: "KM12610 KM12611", antall: 1, inn: [
        gloser("venner"),
        `<Llevarse bien> er uttrykket du får mest bruk for: <Me llevo bien con mi hermana.> Jeg kommer godt overens med søsteren min. Det er refleksivt, så <me> og <nos> må være med: <Nos llevamos fatal.> Vi går veldig dårlig sammen.

Legg merke til de små ordene bak verbene. De er sjelden de samme som på norsk: <enamorarse **de**> (bli forelsket **i**), <salir **con**> (være sammen **med**), <confiar **en**> (stole **på**), <acordarse **de**> (huske).

I Spania savner man noen med <echar de menos>, i Latin-Amerika med <extrañar>. <Te echo de menos. Te extraño.>`,
        Sam([["Amina", "¿Qué te pasa, Jonas?"], ["Jonas", "He discutido con Emil. No me habla."], ["Amina", "¿Qué ha pasado?"], ["Jonas", "Le conté un secreto suyo a otra persona."], ["Amina", "Uf. ¿Ya le has pedido perdón?"], ["Jonas", "Todavía no. No sé qué decir."], ["Amina", "Di la verdad. Es más corta."]], ["Hva er det med deg, Jonas?", "Jeg har kranglet med Emil. Han snakker ikke med meg.", "Hva har skjedd?", "Jeg fortalte en hemmelighet han hadde, til en annen.", "Au. Har du bedt om unnskyldning ennå?", "Ikke ennå. Jeg vet ikke hva jeg skal si.", "Si sannheten. Den er kortere."], "De øver ved å snakke spansk sammen. Krangelen er dessverre ekte."),
        `### Unnskyld på tre nivåer

<Perdón> sier du når du dulter borti noen. <Lo siento> er «jeg beklager» og passer når noe er alvorlig eller trist. <Me equivoqué y lo siento mucho> er en ordentlig unnskyldning: først hva du gjorde, så at du er lei for det. Skriver du <Lo siento si te ha molestado>, har du bedt om unnskyldning for den andres følelser. Det merker folk på alle språk.

### Å beskrive en venn

Bruk <ser> om egenskaper, og gi alltid et eksempel. «Han er snill» sier lite. <Es muy fiel: cuando estuve enfermo, me llamó todos los días.> Den setningen har både <ser>, et objekt og et eksempel fra fortida.

- <Nos conocimos en la guardería.> Vi ble kjent i barnehagen.
- <Lo que más me gusta de ella es su humor.> Det jeg liker best ved henne, er humoren.
- <Podemos hablar de todo.> Vi kan snakke om alt.`,
        { ...B("es-emociones", { navn: true, maks: 560 }, "Humøret: <estar> + adjektiv. <Está enfadado, pero no es un chico enfadado.>") },
        Eks("Lag en omtale av bestevennen din på fire setninger, der hver setning gjør én jobb.", "Hvem: <Mi mejor amiga se llama Live y nos conocemos desde hace nueve años.>", "Hvordan: <Es graciosa y un poco impaciente.>", "Eksempel: <El año pasado me esperó dos horas bajo la lluvia y solo se enfadó un poco.>", "Hvorfor det betyr noe: <Confío en ella porque siempre me dice lo que piensa.>"),
        les("Una carta de 1964", "Fra skoeska til Rosalba. Hun var tretten og hadde kranglet med venninna Lucrecia. Brevet ble aldri sendt.", `Lucrecia: Ya no quiero estar enojada. Tú dijiste que mi pelo parecía un nido y yo le conté a todo el mundo que tenías miedo de las vacas. Las dos cosas eran verdad, pero no eran necesarias.

Mi hermano dice que las amigas de verdad no discuten. Mi hermano no tiene amigas. ¿Vienes el sábado? Mamá va a hacer buñuelos. Tu amiga (si quieres), Rosalba.`, "<enojada> sint (i Spania <enfadada>) · <el nido> reiret · <de verdad> ekte · <el buñuelo> ei lita frityrstekt bolle, i Colombia ofte med ost"),
        Feil("Mange skriver <Mi amigo y yo nos gustamos> når de mener at de liker hverandre som venner.", "Det betyr at dere er interessert i hverandre på en annen måte. Skriv <Nos llevamos muy bien.>"),
        Tenk("<Novio> kan bety kjæreste, men også brudgom. Hvordan ser du forskjellen i <Los novios bailaron el primer vals>?", "Det er den første valsen, altså et bryllup. <Los novios> er brudeparet. Sammenhengen avgjør."),
        Snakk("Fortell om en krangel du har hatt, som er over: <Discutí con … porque … Al final …> Tre minutter hver. Du bestemmer selv hvor alvorlig den skal være, og du kan godt finne den på.")
      ], oppg: [
        OS(1, "Hva er det motsatte?", "la verdad | llevarse bien | salir con alguien | el amigo sincero", "la mentira | llevarse mal | romper con alguien | #en som lyver, for eksempel <el amigo mentiroso> eller <falso>"),
        OS(2, "Sett inn riktig preposisjon: <con>, <de> eller <en>.", "Me llevo bien ___ mis vecinos. | Se enamoró ___ su profesora de piano. | No confío ___ él. | Rompió ___ su novia.", "con | de | en | con"),
        ON(3, "Skriv på spansk:", "Jeg savner deg. | Vi ble venner igjen. | De kranglet hele kvelden. | Hun ba meg om unnskyldning.", "Te echo de menos. / Te extraño. | Hicimos las paces. | Discutieron toda la noche. / Discutieron toda la tarde. | Me pidió perdón."),
        O(4, "Les brevet til Lucrecia en gang til. Hva sier Rosalba unnskyld for, og hva sier hun *ikke* unnskyld for? Hva røper den siste parentesen?", "Hun sier at begge har sagt unødvendige ting, men ikke direkte unnskyld, og hun fastholder at det var sant. <Si quieres> viser at hun er usikker på om de fremdeles er venner. En ordentlig unnskyldning kunne vært: <Siento haber contado tu secreto.>"),
        W(5, "<Un amigo te escribe: «He visto a mi mejor amiga copiando en un examen. ¿Qué hago?». Contesta con consejos en unas 80 palabras.> (<Copiar> er å jukse ved å skrive av.)", "<Hola, Álex: Entiendo tu problema. Primero, no digas nada delante de los demás. Habla con ella a solas. Pregúntale qué le pasa, porque quizás tenía miedo de suspender. Luego dile lo que piensas: que te parece injusto. No tienes que contárselo al profesor, pero tampoco tienes que mentir por ella. Si es una buena amiga, va a estar enfadada una semana y agradecida después. Un abrazo.>")
      ] },
      { navn: "Mobil og medier", ferd: ["es10-medier"], km: "KM12610 KM12611 KM12613", antall: 1, inn: [
        gloser("medier"),
        `Verbene er de du bruker hver dag, og nesten alle er regelrette: <Subo una foto. La comparto. Alguien la borra.> På spansk legger man bilder «opp» (<subir>) og laster dem «ned» (<descargar>, i Latin-Amerika også <bajar>).

Lucía sier <el móvil>, og Camila sier <el celular>. Datamaskinen er <el ordenador> i Spania, <el computador> i Colombia og <la computadora> i Mexico og Argentina. «Video» skrives <vídeo> i Spania og <video> i Latin-Amerika. Trykket flytter seg sammen med aksenten.

### Å si nei på nett

Noen setninger er greie å ha klare før du trenger dem.`,
        { tab: [["Spansk", "Norsk"], ["<¿Puedo subir esta foto?>", "Kan jeg legge ut dette bildet?"], ["<Prefiero que no.>", "Helst ikke."], ["<¿La puedes borrar, por favor?>", "Kan du slette det, er du snill?"], ["<No le doy mi contraseña a nadie.>", "Jeg gir ikke passordet mitt til noen."], ["<Eso no tiene gracia.>", "Det der er ikke morsomt."], ["<¿Cuál es la fuente?>", "Hva er kilden?"]] },
        `Blir du eller en du kjenner plaget på nett, er det ikke deres skyld. Ta vare på meldingene, fortell det til en voksen, og blokker den som gjør det. I Norge kan du ringe Alarmtelefonen for barn og unge på 116 111, hele døgnet. På spansk heter mobbing <el acoso>, og på nett <el ciberacoso>.`,
        les("Comentarios al episodio 3", "Under episoden om kjøkkenet, gjengitt slik de sto.", `#**<Marta_78:>** <¡Qué historia! Mi madre también tenía una radio grande. Creo que Rosalba dice la verdad.>

#**<elprofe:>** <¿Cuál es la fuente del partido? No me creo ese 3 a 0.>

#**<Camila (Dos versiones):>** <Colombia–URSS, Arica, 3 de junio de 1962. Lo puedes buscar en cualquier periódico de la época.>

#**<Anónimo:>** <Que aburrido. Dos viejos y una radio.>

#**<Lucía (Dos versiones):>** <Gracias por escuchar los tres episodios.>`, "<no me creo> jeg tror ikke på · <cualquier> hvilken som helst"),
        `Se på hva de gjør. Elprofe spør etter kilden, og det er lov å gjøre selv om det irriterer. Camila svarer med noe som kan kontrolleres. Den anonyme gir en mening uten grunn, og Lucía svarer på det eneste i kommentaren som kan brukes.

### Tre spørsmål til alt du leser

1. <¿Quién lo dice?> Er det en person, en avis, en bedrift eller ingen?
2. <¿Cómo lo sabe?> Så de det selv, eller har de hørt det?
3. <¿Quién más lo dice?> Finnes det en kilde til som ikke har det fra den første?`,
        Eks("Er dette en nyhet, en reklame eller en mening? «¡Tu móvil es lento! Descarga gratis nuestra aplicación y olvida tus problemas.»", "Se etter hvem som snakker: <nuestra aplicación>, appen *vår*. Avsenderen vil noe.", "Se etter bydeform: <descarga, olvida>. Nyheter ber deg sjelden om å gjøre noe.", "Se etter noe som kan kontrolleres. <Tu móvil es lento> kan de ikke vite.", "Det er reklame: <un anuncio>."),
        Feil("Mange sier <Estoy en mi móvil> for «jeg er på mobilen».", "Det høres ut som om du er inni den. Si <Estoy con el móvil> eller <Estoy mirando el móvil.>"),
        Tenk("Avisoverskriften lyder: <Un estudio dice que los jóvenes ya no leen.> Hvilke to spørsmål vil du stille på spansk før du deler den?", "For eksempel <¿Qué estudio? ¿Quién lo hizo?> og <¿Qué quiere decir «leer»? ¿Libros o también en la pantalla?>"),
        Snakk("Intervju hverandre: <¿Cuántas horas al día usas el móvil? ¿Qué aplicación usas más? ¿Has borrado alguna vez una cuenta? ¿Por qué?> Regn ut gjennomsnittet i gruppa, og si det på spansk.")
      ], oppg: [
        ON(1, "Skriv verbet på spansk:", "slette | dele | søke | legge ut | følge", "borrar | compartir | buscar | subir | seguir"),
        OS(2, "Hvem er det?", "Escribe noticias para un periódico. | Mira todas las fotos que subes. | Tiene una cuenta en una aplicación.", "el periodista / la periodista | el seguidor / la seguidora | el usuario / la usuaria"),
        ON(3, "Skriv på spansk:", "Jeg har glemt passordet. | Ikke del dette bildet, takk. | Hvem har sendt deg meldingen? | Jeg har slettet den.", "He olvidado la contraseña. / Olvidé la contraseña. | No compartas esta foto, por favor. | ¿Quién te ha enviado el mensaje? / ¿Quién te envió el mensaje? | Lo he borrado. / Lo borré."),
        O(4, "Skriv om den anonyme kommentaren så den blir en saklig mening med grunn: <Qué aburrido. Dos viejos y una radio.> Hva mangler dessuten i den opprinnelige <Que aburrido>?", "For eksempel: <A mí no me gustó el episodio, porque la descripción de la cocina es muy larga. Prefiero los episodios con más acción.> Det mangler aksent på <qué> i utropet."),
        W(5, "<¿Debe el instituto prohibir los móviles? Escribe tu opinión en unas 90 palabras. Da dos razones a favor y una en contra.> (<A favor> er for, <en contra> er mot.)", "<En mi opinión, los móviles deben estar apagados en clase, pero no en el recreo. Por un lado, es difícil concentrarse cuando la pantalla se enciende. Además, los profesores pierden mucho tiempo. Por otro lado, a veces usamos el móvil para buscar palabras o grabar nuestra pronunciación. También hay alumnos que lo necesitan por razones de salud. Por eso creo que una prohibición total es demasiado. Es mejor tener una regla clara: en la mochila, y fuera solo si el profesor lo dice.>")
      ] },
      { navn: "Jobb og yrker", ferd: ["es10-jobb"], km: "KM12610 KM12612", antall: 1, inn: [
        gloser("jobb"),
        `Yrker står **uten artikkel** etter <ser>, akkurat som på norsk: <Mi madre es ingeniera.> Moren min er ingeniør. Sier du hvordan hun er, kommer artikkelen: <Es una ingeniera muy conocida.>

De fleste yrker har to former: <el cocinero, la cocinera; el profesor, la profesora>. De på <-ista> og <-ante> er ofte like: <el/la periodista, el/la cantante>.

### Tre måter å spørre på

<¿En qué trabaja tu padre? ¿A qué se dedica tu madre? ¿Qué hace tu hermana?> Svarene: <Trabaja en un hospital. Se dedica a la música. Es fontanera. Está en paro. Está jubilado.> Det siste er «han er pensjonist», og det sier Ernesto aldri om seg selv.

Merk forskjellen på <trabajar **de**> og <trabajar **en**>: <Trabajo de camarero en un hotel.> Jeg jobber som servitør på et hotell.`,
        Sam([["Mateo", "¿A qué se dedicaba usted, don Ernesto?"], ["Ernesto", "Era conductor de autobús. Treinta y ocho años."], ["Mateo", "¿Le gustaba?"], ["Ernesto", "Me encantaba. Conocí el país entero."], ["Mateo", "¿Y qué era lo peor?"], ["Ernesto", "Los pasajeros que silbaban."]], null, "Mateo sier <usted>. <Silbar> er å plystre. Legg merke til bruken av <era> og <conocí>."),
        les("Se busca", "To oppslag fra nettet.", `#**<HELADERÍA LA NUBE, SEVILLA>**

Buscamos dependiente o dependienta para los fines de semana de junio, julio y agosto. Dieciséis horas a la semana. No necesitas experiencia, pero sí paciencia. Imprescindible hablar español y un poco de inglés. Edad mínima: 16 años. Envía tu currículum a empleo@lanube.example antes del 15 de mayo.

#**<ALBERGUE LOS CÓNDORES, CUSCO>**

Necesitamos una persona responsable para la recepción, turno de noche. Contrato de seis meses. Ofrecemos habitación, desayuno y un sueldo pequeño. Idiomas: español e inglés; quechua es una ventaja. Entrevistas por videollamada.`, "<imprescindible> helt nødvendig · <el turno> skiftet · <ofrecer> tilby · <el contrato> kontrakten"),
        `### Jobbintervjuet

Til intervju sier du <usted>. Fortell hva du kan, og vis det med et eksempel.`,
        { tab: [["Spørsmål", "Svar du kan bygge på"], ["<¿Por qué quiere trabajar aquí?>", "<Porque me gusta tratar con la gente.>"], ["<¿Tiene experiencia?>", "<He trabajado en la cafetería del instituto.>"], ["<¿Cómo es usted?>", "<Soy puntual y bastante trabajador(a).>"], ["<¿Cuándo puede empezar?>", "<A partir del uno de junio.>"], ["<¿Tiene alguna pregunta?>", "<Sí. ¿Cuál es el horario?>"]], t: "<Tratar con> er å ha med folk å gjøre, og <a partir de> er «fra og med»." },
        Eks("Skriv «Jeg har jobbet som barnevakt, og jeg vil tjene penger til en reise» på spansk.", "«Har jobbet» er erfaring: <He trabajado>. I Latin-Amerika også <Trabajé>.", "«Som» er <de>: <de canguro> i Spania, <de niñero> eller <de niñera> i Latin-Amerika.", "Penger *for* en reise er et mål: <para>.", "<He trabajado de canguro y quiero ganar dinero para un viaje.>"),
        Feil("Mange sier <Soy un camarero en el verano>, etter engelsk mønster.", "<Trabajo de camarero en verano.> Artikkelen faller bort, og <trabajar de> passer bedre når det er en sommerjobb."),
        Visste("<Canguro> er også kenguru. En barnevakt i Spania har altså navn etter dyret som bærer ungene med seg."),
        Tenk("Hvilken av de to jobbene kan en norsk 16-åring uten spansk som morsmål søke på? Finn grunnene i teksten.", "Iskremkiosken: Aldersgrensen er 16, og erfaring trengs ikke. Hen må snakke spansk og litt engelsk. Vandrerhjemmet er nattskift i seks måneder og krever trolig en voksen, selv om alderen ikke står der."),
        Snakk("Spill intervjuet til iskremkiosken, tre minutter. Sjefen må stille ett uventet spørsmål: <¿Qué helado es usted?> Bytt.")
      ], oppg: [
        ON(1, "Hva heter yrket?", "Hun reparerer rør. | Han slukker branner. | Hun lager mat på restaurant. | Han dyrker poteter.", "fontanera / plomera | bombero | cocinera | agricultor"),
        O(2, "<Lee los dos anuncios. ¿Verdadero o falso?>\n a) <En la heladería se trabaja todos los días.> b) <En Cusco pagan mucho.> c) <En el albergue es bueno saber quechua.>", "a) <Falso. Solo los fines de semana.> b) <Falso. El sueldo es pequeño.> c) <Verdadero.>"),
        ON(3, "Skriv på spansk:", "Hva jobber søsteren din med? | Hun er brannkonstabel. | Jeg jobbet i en butikk i fjor sommer. | Jobben er stressende, men lønna er god.", "¿En qué trabaja tu hermana? / ¿A qué se dedica tu hermana? | Es bombera. | El verano pasado trabajé en una tienda. | El trabajo es estresante, pero el sueldo es bueno."),
        O(4, "Hvorfor sier Ernesto <Era conductor>, men <Conocí el país entero>?", "<Era conductor> beskriver hva han var, en tilstand over tid. <Conocí> er resultatet sett som en avsluttet helhet: Han ble kjent med hele landet."),
        W(5, "<Escribe un correo a la heladería. Preséntate, di por qué te interesa el trabajo y haz una pregunta. Usa usted.>", "<Estimados señores: Me llamo Sander Lie, tengo diecisiete años y vivo en Bergen, pero voy a pasar el verano en Sevilla con mi tía. Me interesa mucho el trabajo de dependiente. Hablo noruego, inglés y español. No tengo experiencia en heladerías, pero he trabajado dos veranos en una panadería y soy puntual. ¿Podrían decirme cuál es el horario de los domingos? Les envío mi currículum. Un cordial saludo, Sander Lie>")
      ] },
      { navn: "Drømmer og planer", ferd: ["es10-drommer"], km: "KM12611 KM12613", antall: 1, inn: [
        gloser("drommer"),
        `«Hva vil du bli?» er et spørsmål voksne stiller når de har gått tom for andre. På muntlig eksamen kan du være ganske sikker på at det kommer, i en eller annen form. Du trenger ikke vite svaret, men du må kunne snakke om det.

### Fra sikkert til drømmende

Alle disse tar infinitiv.`,
        { tab: [["Hvor sikkert?", "Spansk", "Norsk"], ["bestemt", "<Voy a estudiar en Bergen.>", "Jeg skal studere i Bergen."], ["plan", "<Pienso viajar un año.>", "Jeg har tenkt å reise et år."], ["ønske", "<Quiero vivir sola.>", "Jeg vil bo alene."], ["håp", "<Espero aprobar.>", "Jeg håper å bestå."], ["drøm", "<Me gustaría ser actor.>", "Jeg skulle gjerne vært skuespiller."], ["lyst", "<Tengo ganas de descansar.>", "Jeg har lyst til å hvile."]], t: "Og reserven: <Todavía no lo tengo claro.> Jeg er ikke helt sikker ennå." },
        `<Me gustaría> er <gustar> i en verbtid du lærer senere. Lær den som et ferdig uttrykk. Den er høflig, forsiktig og trygg å bruke.

<Cuando sea mayor> (når jeg blir stor) har også en form du ikke har lært å lage selv. Ta den med på kjøpet, men ikke lag nye etter samme mønster ennå. Vil du unngå den, sier du <en el futuro> eller <dentro de diez años>.

### Når?

<El año que viene> er neste år, <este verano> til sommeren, <después del instituto> etter ungdomsskolen eller videregående, <dentro de cinco años> om fem år, og <algún día> en vakker dag.

I Spania er <independizarse>, å flytte hjemmefra, et stort ord. Leie er dyrt, og folk flytter i snitt først når de er rundt tretti. En norsk 19-åring på hybel vekker derfor oppsikt.`,
        les("¿Y ustedes?", "Camila spurte de andre hva de skal om ti år. Svarene er klippet av Thiago.", `**Lucía:** Quiero ser entrenadora. Sueño con llevar a un equipo de chicas a la primera división. Mi madre dice que primero tengo que aprobar matemáticas.

**Mateo:** Me gustaría vivir de mis dibujos. Si no puede ser, pienso estudiar arquitectura. Mi abuela Carmen quiere un nieto dentista.

**Thiago:** Todavía no lo tengo claro. Espero terminar el colegio, trabajar un año y viajar. Después, no sé. No me preocupa.

**Amina:** Voy a estudiar medicina. Lo sé desde hace años.

**Jonas:** Tengo ganas de dormir.`, "<la primera división> øverste divisjon · <si no puede ser> hvis det ikke går"),
        Eks("Svar på «¿Qué quieres hacer en el futuro?» uten å vite det.", "Innrøm det: <Todavía no lo tengo claro.>", "Si noe du vet likevel: <Me gustan los idiomas y no me gusta estar sentado.>", "Trekk en foreløpig slutning: <Por eso pienso que un trabajo con gente es bueno para mí.>", "Send ballen tilbake: <¿Usted siempre lo tuvo claro?>"),
        Feil("Mange sier <Quiero estar médico>.", "Yrke og identitet er <ser>: <Quiero ser médico.> Etter <ser> kommer yrket uten artikkel."),
        Tenk("Hvem i gruppa er sikrest, og hvem er minst sikker? Vis hvilke ord som røper det.", "Amina er sikrest: <Voy a> og <Lo sé>. Thiago er minst sikker: <Todavía no lo tengo claro> og <no sé>. Han virker likevel som den roligste."),
        Snakk("Fortell om drømmen din i ett minutt. Bruk minst fire av uttrykkene i tabellen. Den som hører på, stiller tre spørsmål etterpå: <¿Por qué? ¿Cómo? ¿Y si no puede ser?>")
      ], oppg: [
        OS(1, "Oversett til norsk:", "Espero viajar. | Tengo ganas de bailar. | Sueño con vivir en una isla. | Pienso estudiar.", "a) Jeg håper å reise. b) Jeg har lyst til å danse. c) Jeg drømmer om å bo på en øy. d) Jeg har tenkt å studere (eller: å lese)."),
        OS(2, "Sett inn det som mangler: <de, con, ser> eller <a>.", "Voy ___ sacarme el carné. | Sueño ___ tener un barco. | Tengo ganas ___ aprender chino. | Quiero ___ profesora.", "a | con | de | ser"),
        ON(3, "Skriv på spansk:", "Neste år skal vi flytte. | Jeg skulle gjerne snakket fem språk. | Om ti år vil jeg ha en hund. | Hun håper å få et stipend.", "El año que viene vamos a mudarnos. / El próximo año nos vamos a mudar. | Me gustaría hablar cinco idiomas. | Dentro de diez años quiero tener un perro. | Espera conseguir una beca. / Espera recibir una beca."),
        O(4, "Ranger fra mest til minst sikkert, og begrunn: <Me gustaría vivir en Chile. – Voy a vivir en Chile. – Pienso vivir en Chile. – Quiero vivir en Chile.>", "<Voy a> (bestemt), <pienso> (planlagt), <quiero> (ønsket), <me gustaría> (drømt om). <Quiero> kan sies så bestemt at det bytter plass med <pienso>. Begrunnelsen teller."),
        W(5, "<Escribe una carta a ti mismo o a ti misma, para abrir dentro de diez años. Unas 90 palabras.>", "<Hola: Tengo quince años y tú tienes veinticinco. Espero que … no, mejor: quiero saber si todavía tocas la batería. Yo pienso estudiar algo con animales, pero no lo tengo claro. Me gustaría vivir cerca del mar. ¿Has aprendido a cocinar? Mamá dice que es importante. Sueño con viajar a la Patagonia con Ola. Si ya has ido, mándame una foto. Si trabajas demasiado, llama a la abuela y ve a comer con ella. Un abrazo de tu versión más joven.>")
      ] },
      { navn: "En lytter skriver", km: "KM12612 KM12609 KM12615", inn: [
        `En uke etter episoden om kjøkkenet kom det en melding som ikke lignet på de andre. Den var lang, hadde punktum på riktig sted og var undertegnet med fullt navn.`,
        les("Un recuerdo de la tienda", "Melding fra Consuelo Prieto, Cali. Hun er datter av don Gustavo.", `Estimada Camila: Me llamo Consuelo Prieto y soy la hija menor de don Gustavo, el de la tienda de San Bartolo. Una amiga me envió tu programa y no pude dormir.

Yo tenía ocho años en 1962 y aquel domingo estaba en la tienda. Me acuerdo de Rosalba. Se sentó en una caja, comió un dulce y no quería hablar con nadie. Estuvo allí mucho rato, creo que más de una hora, porque mi mamá me dijo: «Dale otro dulce a esa niña».

La tienda estaba llena de hombres. Mi papá tenía una radio pequeña, de pilas, encima de los sacos de café, y la escuchaban todos. Cuando Colombia marcó el segundo gol, aquel gol tan raro, desde la esquina, un señor tiró una botella de alegría. Yo la recogí.

Rosalba se fue poco después. Llovía muchísimo. No sé nada de la radio de ustedes. Un saludo cordial, Consuelo.`, "<el dulce> godteriet · <mucho rato> en god stund · <de pilas> som går på batterier · <el saco> sekken · <la esquina> hjørnet · <de alegría> av glede · <recoger> plukke opp"),
        `Consuelo er den første kilden utenfor familien. Hun var der, men hun var åtte år, og det er lenge siden. Hun vet hva hun vet, og hun sier fra om det hun ikke vet: <No sé nada de la radio de ustedes.>

### Hvor sikker er kilden?

Folk røper selv hvor sikre de er. Lytt etter disse.`,
        { tab: [["Sikker", "Mindre sikker"], ["<Lo vi.>", "<Creo que …>"], ["<Estoy segura.>", "<Me parece que …>"], ["<Me acuerdo perfectamente.>", "<Si no recuerdo mal, …>"], ["<Lo pone aquí.>", "<Alguien me dijo que …>"]], t: "<Lo pone aquí> er «det står her». Å være sikker er ikke det samme som å ha rett." },
        `Se etter én ting til: Har kilden noe å tjene på det hun sier? Rosalba og Ernesto vil begge gjerne ha rett. Consuelo får ikke noe igjen for å ta parti, og det gjør henne ikke ufeilbarlig, men litt lettere å stole på.`,
        { f: F.flyt(["<¿Quién lo dice?>", "<¿Cómo lo sabe?>", "<¿Se puede comprobar?>"].map(x => x.replace(/<([^>]+)>/, "{es:$1}")), { farger: ["bla", "gronn", "oransje"] }), t: "<Comprobar> er å kontrollere. Bruk de tre på Consuelo." },
        Gjor("Før protokollen videre. Consuelo gir deg et tidsrom, en gjenstand og et mål i kampen. Finn ut selv når det målet kom. Det står i leksikon og i gamle aviser, eller lenger ute i boka hvis du er tålmodig."),
        Tenk("Rosalba sa at hun var i butikken <un ratito>. Consuelo sier <mucho rato>. Må en av dem lyve?", "Nei. Et barn som er lei seg eller kjeder seg, merker tida annerledes, og ingen av dem så på klokka i butikken. Men begge kan ikke ha rett om hvor lenge det var."),
        Snakk("Fortell den samme hendelsen fra i går på to måter, først som en som er helt sikker, så som en som ikke er det. Bruk uttrykkene i tabellen.")
      ], oppg: [
        O(1, "<Contesta en español:>\n a) <¿Quién es Consuelo?> b) <¿Cuántos años tenía en 1962?> c) <¿Qué comió Rosalba en la tienda?>", "a) <Es la hija (menor) de don Gustavo.> b) <Tenía ocho años.> c) <Comió un dulce (o dos).>"),
        O(2, "<¿Verdadero, falso o no se sabe?>\n a) <La tienda estaba vacía.> b) <La madre de Consuelo estaba allí.> c) <Don Gustavo jugaba al fútbol.> d) <Llovía cuando Rosalba salió.>", "a) <Falso. Estaba llena de hombres.> b) <Verdadero.> c) <No se sabe.> d) <Verdadero.>"),
        O(3, "Finn tre ting Consuelo sier hun er sikker på, og én hun er mindre sikker på. Siter.", "Sikker, for eksempel: <Me acuerdo de Rosalba. Mi papá tenía una radio pequeña. Llovía muchísimo.> Mindre sikker: <creo que más de una hora>."),
        O(4, "Skriv svaret fra Camila på spansk, 50–70 ord. Hun er høflig, takker og stiller to spørsmål til.", "For eksempel: <Estimada señora Prieto: Muchas gracias por su mensaje. Mi abuela lo leyó y se acordó de usted y de los sacos de café. ¿Puedo hacerle dos preguntas? ¿Recuerda usted si Rosalba habló con alguien en la tienda? ¿Y a qué hora volvieron los hombres a casa? No importa si no está segura. Un saludo cordial, Camila Rojas>"),
        W(5, "Skriv på norsk eller spansk: Hva har Consuelo gitt oss som de to søsknene ikke kunne gi? Vurder hvor mye du ville stolt på henne, med tre argumenter.", "Hun er utenforstående og har ingenting å vinne på at en av dem får skylda. Hun knytter minnet til noe som kan kontrolleres, nemlig det andre målet. På den andre siden var hun åtte år, og «mer enn en time» er bygd på noe moren sa. Jeg stoler på rekkefølgen, men mindre på hvor lenge det var."),
        O(3, "**Test deg selv.** Si på spansk: a) Jeg kommer godt overens med broren min. b) Kan du slette bildet? c) Hun er rørlegger. d) Jeg skulle gjerne bodd i Mexico. e) Hva er kilden?", "a) <Me llevo bien con mi hermano.> b) <¿Puedes borrar la foto?> c) <Es fontanera.> d) <Me gustaría vivir en México.> e) <¿Cuál es la fuente?>")
      ] }
    ],
    sam: ["Jeg kan fortelle om en venn med egenskaper og eksempler.", "Jeg kan be om unnskyldning på en måte som virker.", "Jeg kan snakke om mobil og nett, si nei til å bli delt og spørre etter kilden.", "Jeg kan spørre og svare om yrker, og skrive en enkel jobbsøknad.", "Jeg kan snakke om framtida også når jeg ikke vet hva jeg vil.", "Jeg kan vurdere hvor sikker en kilde er, ut fra ordene den bruker."]
  }]);
}];
