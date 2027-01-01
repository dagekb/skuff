/* Spansk VG2, kapittel 7: Klar for eksamen. Tråden: skipsavisa blir funnet igjen, og hvem som forteller videre. Kildene står i faktatabellen i spansk-12.js.
   Eksamen slik den var ved inngangen til 2027 (udir.no, «Endringer i eksamen», sist endret 3.11.2026, og eksamensplanen for FSP6222): fire timer, ingen forberedelsesdag, heldigital, sikker nettleser,
   lesing 50 % og skriving 50 % på nivå II, leseoppgavene rettes automatisk, antall ord står i oppgaven, og begge delene må være bestått. MÅ SJEKKES HVERT ÅR.
   Ñ: es.wikipedia.org/wiki/Ñ. Garanti i Spania: Real Decreto-ley 7/2021 (cec.consumo.gob.es). Oppgavesettene er laget til boka. */
BOKER["spansk-12"].mer = [...(BOKER["spansk-12"].mer || []), () => {
  const { ut, gloser, boy, Sam, lapp, tid, les, O, OS, ON, W, Feil, Regel, Tenk, Snakk, Visste, Gjor, Eks, B, Modell, Vend, skip } = BOKER["spansk-12"].verktoy();
  return ut([{
    navn: "Klar for eksamen", laer: ["å finne svaret i tale som går fort, også når noen er ironisk", "å ta ordet, holde på det og gi det fra deg", "å holde en presentasjon og svare på det du ikke har øvd på", "å lese og skrive slik eksamen krever", "hvordan eksamen er lagt opp, med to hele oppgavesett", "hvor det ble av ei avis fra 1939"],
    inn: [`Eksamen prøver ikke alt du kan. Den prøver det som lar seg prøve på noen timer: å forstå, å svare og å bli forstått. Dette kapittelet øver på akkurat det, og det gjør det med de samme emnene som resten av boka.

Til slutt får du svaret på et spørsmål som har stått åpent siden første kapittel. Det handler også om å bli lest, bare over ganske lang tid.`,
      { tab: [["Del", "Du øver på", "Brukes på"], ["A, B, C", "å høre, diskutere og presentere", "muntlig"], ["D, E, F", "å lese, skrive og bruke bilder og tall", "skriftlig og muntlig"], ["G", "regler, tid og vurdering", "begge"], ["H, I", "to hele oppgavesett med svar", "skriftlig"], ["J", "skipsavisa, og blandet repetisjon", "deg selv"]], t: "Du kan begynne hvor du vil. Spar H og I til du har fire timer fri." }],
    del: [
      { navn: "Hør etter småordene", ferd: ["es12-lytt"], km: "KM12618 KM12626", antall: 0, inn: [
        `En lyttetekst på dette nivået er sjelden vanskelig på grunn av ordene. Den er vanskelig fordi folk ombestemmer seg. De sier tirsdag, og så sier de «nei, torsdag». Den som stopper opp ved det første svaret, skriver feil dag med stor sikkerhet.

Ei bok kan ikke snakke. Derfor trenger du noen som leser høyt for deg, i vanlig fart og bare to ganger. Dekk til teksten imens.`,
        { tab: [["Ordet", "Hva det varsler", "Eksempel"], ["<no, perdón>", "retting", "<el martes, no, perdón, el jueves>"], ["<sino>", "det andre gjelder", "<no en la sala dos, sino en la cinco>"], ["<ya no>", "ikke lenger", "<ya no quedan plazas>"], ["<todavía no>", "ennå ikke", "<todavía no ha llegado>"], ["<salvo, excepto>", "unntak", "<todos los días, salvo los lunes>"], ["<pensándolo bien>", "ombestemt seg", "<Pensándolo bien, voy en tren.>"]], t: "Seks signaler. Etter hvert av dem kommer det som skal noteres." },
        les("Mensaje de voz", "Les høyt for en medelev. Laget til boka", `Hola, soy Ramón, el fontanero. Le llamo por lo de la ducha. Le dije que iría el martes, pero el martes no puede ser, porque es fiesta. Bueno, aquí; donde usted no sé. Así que voy el miércoles. No, el miércoles tengo el hospital, nada grave, un grifo. El jueves. El jueves por la mañana, entre las nueve y las once, aunque con las nueve no cuente.

La pieza ya ha llegado. Son cuarenta y dos euros, no cincuenta y dos como le dije, que había mirado la de la bañera. La mano de obra es aparte.

Otra cosa. No hace falta que esté usted en casa, con tal de que me deje la llave. Pero no me la deje donde la vecina, que la última vez me tuvo una hora contándome lo de su hijo. Déjemela debajo del tiesto. Ah, y el gato, por favor, en otra habitación. No es que no me gusten los gatos. Es que me ayudan.

Si no me llama, entiendo que le viene bien. Y si le viene mal, tampoco me llame hoy, que estoy debajo de un fregadero. Hasta el jueves.`, "<el fontanero> persona que arregla grifos y tuberías · <el grifo> por donde sale el agua · <la mano de obra> el trabajo, no el material · <el tiesto> donde crece una planta · <el fregadero> donde se lavan los platos"),
        Tenk("Svar etter å ha hørt meldingen to ganger: Hvilken dag kommer rørleggeren? Hva koster delen? Hvor skal nøkkelen ligge? Hvor skal katten være?", "Torsdag mellom ni og elleve, men neppe klokka ni. Delen koster 42 euro, og arbeidet kommer i tillegg. Nøkkelen skal ligge under blomsterpotta. Katten skal være i et annet rom, fordi den hjelper til."),
        `### Notér slik

Skriv aldri hele ord. Lag fire ruter på forhånd: hvem, når, hvor, hvor mye. Stryk når noen ombestemmer seg, men la det gamle stå leselig. Det er ofte nettopp det som blir brukt som galt svaralternativ.`,
        { f: lapp("Ramón, ducha", ["Día: ma. – mi. – JUEVES, 9–11", "Precio: 52 – 42 € + trabajo", "Llave: vecina NO, tiesto", "Gato: otra habitación"], { b: 480 }), t: "Notatene til en som hørte etter. Alt som er forkastet, står der fremdeles." },
        `### Tall som ligner

<Sesenta> og <setenta> skilles av én lyd. <Dieciséis> har trykket på slutten, <sesenta> i midten. <Dos mil doce> og <doscientos doce> blir fort det samme i et øre som er trett. Øv med priser, årstall og telefonnumre, helst fra noen som ikke venter på deg.

### Ironi

Ironi har ikke noe eget tonefall du kan stole på. Den sikreste prøven er innholdet: Kan dette være ment bokstavelig?`,
        les("Informativo de las ocho", "Les høyt. Nyhetsinnslag laget til boka", `Y terminamos en la estación de Valdehondo, que hoy cumple un año. Cumple un año cerrada, se entiende. La reforma iba a durar seis semanas. El ayuntamiento asegura que las obras van según lo previsto, aunque no ha querido decir qué estaba previsto.

Mientras tanto, los vecinos han celebrado el aniversario delante de la puerta. Ha habido tarta, una vela y un discurso. «Estamos muy agradecidos», ha dicho Maruja Cano, que coge el autobús de las cinco y cuarto para llegar a las ocho. «Antes tardaba veinte minutos y no me daba tiempo ni a leer. Ya voy por la tercera novela rusa.»

La empresa constructora ha enviado un comunicado en el que lamenta las molestias. Lo ha enviado por correo. Llegó ayer, con fecha de marzo.`, "<la reforma> obras para mejorar un edificio · <según lo previsto> como se había planeado · <agradecido> que da las gracias · <el comunicado> texto oficial que se envía a la prensa"),
        Tenk("Er Maruja takknemlig? Finn to steder til i teksten der det sagte og det mente er ulike.", "Nei. Hun bruker takken til å vise hvor mye lenger reisen er blitt. To andre steder: Stasjonen «fyller år», men det er stengingen som gjør det. Kommunen sier at alt går etter planen, uten å ville si hva planen var."),
        { f: F.svg(640, 214, `${[["España (centro y norte)", "gracias, cinco", "lyden i engelsk «thin»", "#b3541e"], ["Latinoamérica", "gracias, cinco", "vanlig s", "#2f6b46"], ["Buenos Aires", "yo, calle", "nesten «sj»", "#0a6a84"], ["Andalucía, el Caribe", "los amigos", "s-en blir borte eller til h", "#7a3d6b"]].map(([a, b, c, f], i) => `<rect x="14" y="${8 + i * 50}" width="612" height="42" rx="8" fill="${f}" fill-opacity=".14"/><text x="28" y="${35 + i * 50}" font-size="18" font-weight="800" fill="var(--ink)">${a}</text><text x="262" y="${35 + i * 50}" font-size="18" fill="var(--ink)">${b}</text><text x="398" y="${35 + i * 50}" font-size="18" fill="var(--ink)">${c}</text>`).join("")}`, { alt: "Fire uttalemåter: lyden i gracias i Spania og Latin-Amerika, yo i Buenos Aires og los amigos i Andalucía og Karibia", maks: 620 }), t: "Grovt tegnet. Hør på nyheter og podkaster fra minst to land før en muntlig prøve." },
        Feil("Mange skriver ned det første tallet de hører, og slutter å lytte.", "Vent til setningen er ferdig. Sett ring rundt svaret først når taleren har gått videre til noe annet."),
        Snakk("Les inn en beskjed på 40 sekunder der du ombestemmer deg tre ganger, om tid, sted og pris. De andre hører den to ganger og skriver ned det som gjelder til slutt.")
      ], oppg: [
        OS(1, "Hva gjelder til slutt? Skriv dagen, tallet eller stedet.", "Quedamos a las seis. No, mejor a las siete. | No es en la planta tercera, sino en la cuarta. | Antes costaba quince; ahora, dieciocho. | El lunes ya no; el viernes.", "a las siete | en la cuarta (planta) | dieciocho | el viernes"),
        OS(2, "Bokstavelig (b) eller ironisk (i)?", "Qué bien, otra reunión a las siete de la mañana. | El museo abre todos los días, salvo los martes. | Gracias por avisar, solo te he esperado dos horas. | El tren sale del andén cuatro.", "#i | #b | #i | #b"),
        O(3, "En medelev leser denne høyt: <Buenas, llamo por la habitación. En el anuncio pone 380 euros, pero me han dicho que con gastos son 430. ¿Es así? Puedo ir a verla hoy no, mañana. Salgo a las cinco, o sea que a las cinco y media.> Hva koster rommet med strøm og vann, og når kan personen komme?", "430 euro med utgiftene, hvis det stemmer. Personen kan komme i morgen klokka halv seks."),
        O(4, "Skriv tre gale svaralternativer til spørsmålet <¿Cuándo va a ir el fontanero?> Hvert av dem skal være fristende for en som bare hørte halvparten. Forklar hvorfor.", "For eksempel: <El martes>, fordi det er den første dagen som nevnes. <El miércoles>, for det høres ut som en avgjørelse. <A las nueve en punto>, fordi klokkeslettet blir sagt, men han tar det tilbake."),
        W(5, "<Escribe un mensaje de voz de unas 120 palabras en el que alguien tarda mucho en decir lo importante. Lo importante tiene que estar en una sola frase, y no al final.>", "<Hola, mamá. Nada, que te llamaba por llamar. Aquí todo bien, el tiempo regular. Oye, ¿tú te acuerdas de la receta de las lentejas? La tuya, no la de la tía, que pone comino. Es que las hice el domingo y me salieron como cemento, y vinieron cuatro personas. Bueno, cinco. La quinta es Julia, que al final se queda a vivir aquí, y comió dos platos, así que o es muy educada o está mal del estómago. ¿El chorizo se pone al principio o al final? He leído en internet que al final, pero lo ponía un señor de Finlandia. Llámame cuando puedas. Hoy no, que salimos. Y dile a papá que he encontrado su paraguas. Lo tenía yo.>")
      ] },
      { navn: "Få ordet, og gi det fra deg", ferd: ["es12-debate"], km: "KM12619 KM12620", antall: 0, inn: [
        `I en samtale på et fremmed språk går det et halvt sekund mellom du vet hva du mener, og du vet hvordan det heter. I det halve sekundet tar noen andre ordet. Derfor trenger du setninger som er ferdige på forhånd, og som ikke sier noe som helst.`,
        Vend("A ver, déjame pensar.=La meg tenke.; Es una buena pregunta.=Det er et godt spørsmål.; Perdona que te interrumpa.=Unnskyld at jeg avbryter.; Déjame terminar, por favor.=La meg få snakke ferdig.; ¿A qué te refieres?=Hva sikter du til?; Lo que quiero decir es que …=Det jeg vil si, er at …; Hasta cierto punto.=Til en viss grad.; Ahora te toca a ti.=Nå er det din tur.", "Lær fire av dem så godt at de kommer av seg selv. Resten kan du bytte på."),
        gloser("debatt"),
        les("¿Abrir los domingos?", "Utskrift av en skoledebatt, laget til boka", `#**Moderador**

Hoy discutimos si las tiendas deberían abrir los domingos. En Noruega están casi todas cerradas. Lucía, tienes la palabra.

#**Lucía**

Gracias. Yo creo que deberían abrir. Mi madre trabaja de lunes a sábado. Si cierran el domingo, ¿cuándo compra unos zapatos?

#**Thiago**

Entiendo lo que decís, pero yo lo veo de otra manera. Alguien tiene que vender esos zapatos. Y ese alguien también tiene madre.

#**Lucía**

Hasta cierto punto, sí. Pero hay gente que quiere trabajar los domingos. Mi hermano, por ejemplo, pagó así la universidad.

#**Camila**

Perdona que te interrumpa. No creo que se trate de si alguien quiere. Se trata de si puede decir que no.

#**Lucía**

A ver, déjame pensar. Eso es verdad. Yo pondría una condición: que se pague el doble.

#**Thiago**

¿El doble? Con el doble voy yo.

#**Moderador**

Thiago, ¿has cambiado de opinión?

#**Thiago**

No. He cambiado de precio.`, "<la condición> algo que tiene que cumplirse · <se trata de> lo importante es · <el doble> dos veces más"),
        Tenk("Hvem flytter samtalen fra ett spørsmål til et annet, og hvordan gjør personen det?", "Camila. Hun sier verken ja eller nei til åpne butikker, men skifter spørsmål: fra om noen vil jobbe, til om de kan la være. Det gjør hun med <No creo que se trate de …>, som får konjunktiv, og <Se trata de …>, som ikke får det."),
        { rad: [{ f: F.bilde("es-debate", { anim: false }), t: "<El moderador> deler ut ordet." }], t: "På eksamen er sensor og læreren de andre i samtalen. De prøver ikke å vinne." },
        `### Fire ledd når du er uenig

Ta imot det den andre sa, si hva du mener, gi et eksempel, og send ballen tilbake. Da har du snakket i tjue sekunder uten å ha noe geni på laget.`,
        { f: F.flyt(["Entiendo lo que dices,", "pero yo lo veo de otra manera.", "En mi barrio, por ejemplo, …", "¿Tú qué opinas?"]), t: "<Por ejemplo> er det viktigste av dem. Uten et eksempel er det bare to meninger i samme rom." },
        `### Formen følger meningen

Mener du noe, kommer indikativ: <Creo que es justo.> Avviser du, kommer konjunktiv: <No creo que sea justo.> Vurderer du, kommer også konjunktiv: <Me parece raro que nadie lo diga.> Dette er kapittel 1, bare i høyere tempo.

Mangler du et ord, går du rundt det: <Es una cosa que sirve para …>, <Es lo contrario de …>, <Es como un …, pero más grande.> Det regnes som dyktighet.`,
        { tab: [["Et middels svar", "Et godt svar"], ["<Sí. Pienso que sí. Es bueno porque la gente puede comprar. Y también es malo. No sé cómo se dice … No sé.>", "<Yo diría que depende del trabajo. Un hospital tiene que abrir; una tienda de lámparas, no lo sé. ¿Quién necesita una lámpara un domingo? Bueno, yo, una vez. Pero sobreviví.>"]], t: "Spørsmålet var <¿Deberían abrir las tiendas los domingos?> Den til høyre kan ikke flere ord. Den tenker høyt." },
        Feil("Mange sier <Estoy de acuerdo con ti> og <Yo no pienso que es justo>.", "<Estoy de acuerdo contigo.> <No pienso que sea justo.> Det heter <conmigo> og <contigo>, og en avvist mening får konjunktiv."),
        Snakk("Trekk en påstand: <Los deberes son inútiles. Hay que pagar por entrar en las ciudades bonitas. La gente debería votar a los dieciséis.> Forsvar den i ett minutt. Så bytter dere side midt i setningen når læreren klapper. Den som holder grammatikken gjennom svingen, vinner.")
      ], oppg: [
        OS(1, "Hva gjør du med setningen: bryter inn (b), vinner tid (v), er uenig (u) eller gir ordet videre (g)?", "Yo lo veo de otra manera. | A ver, cómo lo explico. | Perdona, quería añadir una cosa. | ¿Y tú qué opinas?", "#u | #v | #b | #g"),
        OS(2, "Indikativ eller konjunktiv av <ser>?", "Creo que __ una buena idea. | No creo que __ tan fácil. | Me parece injusto que __ obligatorio. | Está claro que __ caro.", "es | sea | sea | es"),
        ON(3, "Skriv på spansk:", "La meg snakke ferdig. | Jeg er enig med deg, til en viss grad. | Jeg tror ikke det er sant. | Hva mener du med det?", "Déjame terminar. | Estoy de acuerdo contigo, hasta cierto punto. | No creo que sea verdad. | ¿Qué quieres decir con eso? / ¿A qué te refieres?"),
        O(4, "Du har glemt ordene for «hengekøye», «kvittering» og «å angre». Forklar dem på spansk uten å bruke norsk eller engelsk.", "For eksempel: <Es una especie de cama de tela que se cuelga entre dos árboles. Es el papel que te dan cuando pagas. Es lo que sientes cuando has hecho algo y querrías no haberlo hecho.> Ordene er <la hamaca, el recibo> og <arrepentirse>."),
        W(5, "<Escribe un debate de diez réplicas sobre si se debería poder dormir en clase. Una persona tiene que cambiar de opinión y otra tiene que interrumpir dos veces, siempre con educación.>", "<–Los cerebros aprenden mientras duermen. Lo dice la ciencia. –Perdona que te interrumpa, pero ¿qué ciencia? –Un artículo. –Hasta cierto punto te creo. Ahora bien, ¿quién paga a un profesor para que le ronquen? –Lo que quiero decir es que veinte minutos bastan. –Perdona otra vez. ¿Veinte minutos en cada asignatura? –No, al día. Después de comer. –Visto así, no me parece tan mala idea. Yo trabajo por las noches. –¿Lo ves? –Sí, pero con una condición: que duerma también el profesor. No creo que sea justo que él esté despierto y lo apunte.>")
      ] },
      { navn: "Fem minutter foran klassen", ferd: ["es12-presentar"], km: "KM12620 KM12625", antall: 0, inn: [
        `En presentasjon blir ikke bedre av å være fullstendig. Publikum husker ett bilde, ett tall og én setning. Planlegg hvilke tre det skal være, og la resten tjene dem.

Her er hele manuset til en presentasjon på knapt to minutter. Den handler om en strek.`,
        Modell([["¿Cuántas letras hay en la palabra «año»? Tres. Pues hubo un momento en que Europa pensó que la segunda sobraba.", "Åpning: et spørsmål og et lite sjokk. Temaet er ennå ikke nevnt."], ["Voy a hablar de la eñe. Mi presentación tiene tres partes: de dónde viene, quién quiso quitarla y por qué sigue aquí.", "Oversikt i én setning. Nå vet vi når det er over."], ["Empecemos por el origen. En los monasterios, el pergamino era caro y el tiempo también. Cuando los copistas encontraban dos enes seguidas, escribían una sola con una rayita encima. O sea que la eñe es, en el fondo, una forma de ahorrar.", "Første del. O sea que gjentar poenget enklere, for lytteren kan ikke bla tilbake."], ["Pasemos ahora al año 1991. Según los artículos que he consultado, la Comunidad Europea apoyó a unos fabricantes que querían vender ordenadores sin la tecla de la eñe. La Real Academia protestó. También protestó Gabriel García Márquez.", "Overgang med årstall, og kilden nevnt i farta."], ["En 1993, España aprobó un decreto: los teclados tenían que llevarla. El argumento era cultural.", "Korte setninger når det er fakta."], ["¿Y por qué importa? Porque sin esa rayita, «año» significa otra cosa. Les dejo que lo busquen.", "Tredje del begynner med et spørsmål. Publikum får noe å gjøre."], ["Para terminar: la eñe nació porque alguien quería escribir menos y sobrevivió porque muchos no quisieron callarse. Gracias. Si tienen preguntas, adelante.", "Setningen du vil at de skal huske, og så stopp."]], "<«Una raya en el aire»>, presentasjon av Amina, laget til boka. Opplysningene om bokstaven er slått opp.", ["Manuset", "Hva hun gjør"]),
        { f: lapp("Guion", ["1. ¿Cuántas letras? «año»", "2. origen: nn, pergamino", "3. 1991 teclado, 1993 decreto", "4. sin rayita, otra palabra", "FIN: escribir menos / no callarse"], { b: 500 }), t: "Denne lappen er alt Amina har i hånda. Manuset ligger hjemme." },
        Vend("Voy a hablar de …=Jeg skal snakke om …; Empecemos por …=La oss begynne med …; Pasemos ahora a …=La oss gå over til …; Según un informe de 2025, …=Ifølge en rapport fra 2025 …; Como se ve en la imagen, …=Som dere ser på bildet …; Esto nos lleva a …=Dette fører oss til …; Me gustaría destacar que …=Jeg vil gjerne framheve at …; Para terminar, …=Til slutt …", "To å åpne med, fire å gå videre med, én til kilden og én til slutten."),
        `### Spørsmålene etterpå

De fleste forbereder det de skal si, og håper at ingen spør. Snu det. Spørsmålene er den delen du kan påvirke mest, for du kan legge igjen et hull i presentasjonen som roper på et bestemt spørsmål.`,
        Sam([["Sensor", "¿Por qué eligió este tema?"], ["Amina", "Porque mi abuela escribe su nombre de una manera y su pasaporte dice otra. Me interesan las letras que se pierden."], ["Sensor", "¿Pasa algo parecido en Noruega?"], ["Amina", "Sí. Las letras æ, ø y å tampoco están en todos los teclados."], ["Sensor", "¿En qué otras lenguas existe la eñe?"], ["Amina", "En gallego y en asturiano. No sé si hay más, pero supongo que en lenguas de América también."]], ["Hvorfor valgte du dette temaet?", "Fordi bestemoren min skriver navnet sitt på én måte, og passet hennes sier noe annet. Jeg er interessert i bokstaver som blir borte.", "Skjer det noe lignende i Norge?", "Ja. Bokstavene æ, ø og å finnes heller ikke på alle tastaturer.", "I hvilke andre språk finnes ñ?", "I galisisk og asturisk. Jeg vet ikke om det er flere, men jeg antar at den finnes i språk i Amerika også."], "Det siste svaret er riktig, og hun sier samtidig hvor sikker hun er. (Den finnes blant annet i quechua og guaraní.)"),
        Tenk("Tenk deg at Amina hadde svart <No sé> og stoppet der. Hva ville sensor ha fått vite, og hva får sensor vite nå?", "Med <No sé> får sensor bare vite at hun ikke kan fakta. Nå viser hun at hun kan avgrense det hun vet (<No sé si hay más>), anta noe (<supongo que>) og knytte det til det hun har lært om Amerika. Det er språket og tenkningen som blir vurdert."),
        { tab: [["Et middels svar", "Et godt svar"], ["<Mi presentación es sobre la eñe. La eñe es una letra. Es muy importante para los españoles. Aquí hay una foto. Ahora voy a leer un texto de internet.>", "<Miren esta tecla, al lado de la ele. En 1991 casi desaparece. Hoy les cuento quién la salvó.>"]], t: "To åpninger på femten sekunder. Den til venstre forteller hva som skal skje. Den til høyre begynner." },
        Feil("Mange oversetter «Jeg skal presentere for dere om …» til <Voy a presentar sobre …>.", "<Voy a hablar de …> eller <Voy a presentarles …> uten <sobre>. Og «på bildet»: <en la imagen>, ikke <sobre la imagen>."),
        Gjor("Øv med klokka på, høyt, tre ganger. Første gang for en vegg, andre gang for et menneske, tredje gang med telefonen som båndopptaker. Hør på opptaket og skriv ned hvert sted du stopper. Der trenger du ikke flere fakta, men en vending."),
        Snakk("Hold en presentasjon på 60 sekunder om en gjenstand i lomma eller sekken. Publikum har plikt til å stille to spørsmål, og ett av dem skal være umulig å svare på. Svar likevel.")
      ], oppg: [
        OS(1, "Åpning (å), overgang (o) eller avslutning (a)?", "Pasemos ahora a las causas. | ¿Han pensado alguna vez en …? | En resumen, son dos cosas. | Esto nos lleva al segundo punto.", "#o | #å | #a | #o"),
        OS(2, "Sett inn ordet som mangler: <para, por, de, según>.", "Voy a hablar __ los volcanes. | Empecemos __ el principio. | __ terminar, una pregunta. | __ el informe, hay más gatos que niños.", "de | por | Para | Según"),
        ON(3, "Skriv på spansk:", "Det som overrasket meg mest, er at … | Jeg fikk tallet fra en rapport. | Jeg vet det ikke sikkert, men jeg antar at … | Presentasjonen min har to deler.", "Lo que más me sorprendió es que … | Saqué el dato de un informe. | No lo sé con seguridad, pero supongo que … | Mi presentación tiene dos partes."),
        O(4, "Gjør denne åpningen bedre, uten å bruke flere ord enn den har: <Hola. Mi presentación es sobre el agua. El agua es muy importante. Sin agua no hay vida. Hay muchos problemas con el agua en el mundo.>", "For eksempel: <Esta mañana he gastado sesenta litros antes de desayunar. En Lima hay familias que esperan esa agua tres días. Hablo de cuánto cuesta abrir un grifo.> Tallene er funnet på. I en ekte presentasjon må du ha en kilde til dem."),
        W(5, "<Prepara una presentación de tres minutos sobre una cosa pequeña que tenga una historia grande. Escribe la apertura, tres palabras clave para cada parte, la última frase y dos preguntas que te dan miedo, con su respuesta.>", "<Apertura: Este botón ha estado en tres guerras. Es de mi bisabuelo, y en mi casa nadie sabe de qué abrigo es. Parte 1, el objeto: latón, ancla, cuatro agujeros. Parte 2, los barcos: marinero, convoy, silencio. Parte 3, la caja: abuela, costurero, fotografía. Última frase: No sé qué abrigo cerraba este botón, pero sé quién lo guardó, y eso también es un dato. Preguntas: ¿Cómo sabe que estuvo en tres guerras? No lo sé. Lo decía mi abuela, y he encontrado papeles de una. ¿Por qué no lo lleva a un museo? Porque en un museo sería un botón.>")
      ] },
      { navn: "Les to ganger, skriv én", ferd: ["es12-lese"], km: "KM12621 KM12624", antall: 1, inn: [
        `Leseoppgavene på eksamen har som regel ett riktig svar. De tre gale er ikke tilfeldige. De er laget av ord som står i teksten, og derfor kjenner du dem igjen. Det er selve fella: Gjenkjenning føles som forståelse.`,
        { tab: [["Slag galt svar", "Slik ser det ut", "Motgift"], ["Riktig ord, feil person", "Det var naboen, ikke forfatteren.", "Spør: hvem sier det?"], ["For sterkt", "<siempre, nunca, todos>", "Let etter <casi, a veces>."], ["Sant, men ikke i teksten", "Du vet det fra før.", "Da er svaret <no se dice>."], ["Motsatt", "Du overså <ya no> eller <sin>.", "Les setningen før og etter."]], t: "Før du velger svar, sett fingeren på linja det står i. Har du ingen linje, har du ikke noe svar." },
        `### Tre runder

Første runde tar ett minutt: overskrift, første og siste setning. Hva slags tekst er dette, og hva vil den? Andre runde leser du spørsmålene og finner stedet. Tredje runde leser du den ene setningen nøye. De fleste bruker for lang tid på første runde og for kort på tredje.`,
        { tab: [["Uttrykk", "Betyr", "Forveksles med"], ["<dejar de trabajar>", "slutte å jobbe", "la noen jobbe"], ["<volver a trabajar>", "jobbe igjen", "komme tilbake til jobben"], ["<acabar de trabajar>", "nettopp ha jobbet", "bli ferdig med å jobbe"], ["<llevar cerrado desde mayo>", "ha vært stengt siden mai", "stenge i mai"], ["<seguir sin saber>", "fortsatt ikke vite", "vite videre"]], t: "Fem små verb som avgjør hele setninger. <Acabar de> i fortid (<acabó de comer>) betyr derimot «ble ferdig med å spise»." },
        les("Se busca dueño", "Notis fra ei lokalavis, laget til boka", `Villalba del Monte. El paraguas lleva colgado en la puerta del ayuntamiento desde noviembre. Es negro, tiene el mango de madera y nadie lo ha reclamado. El alguacil, que lo encontró en un banco, puso al lado un cartel: «¿Es suyo?».

La primera semana, tres personas dijeron que sí. A las tres se les pidió que describieran el mango, y ninguna acertó. Desde entonces nadie ha vuelto a intentarlo, pero los días de lluvia el paraguas desaparece a primera hora y vuelve a estar en su sitio por la tarde, seco y bien cerrado.

El alcalde quiso guardarlo en un armario. Hubo protestas. Una vecina de ochenta y un años presentó una carta con sesenta firmas en la que se pedía «que se quede donde está y que se compre otro». El pleno lo aprobó en enero por unanimidad.

Ahora hay cuatro. El segundo es rojo. Los otros dos no los ha comprado el ayuntamiento, y el alguacil sigue sin saber de quién son.`, "<el alguacil> empleado del ayuntamiento · <reclamar> decir que algo es de uno · <el mango> parte por donde se coge · <acertar> dar la respuesta correcta · <el pleno> reunión del ayuntamiento · <por unanimidad> con el voto de todos"),
        Tenk("Sant, usant eller ikke sagt? 1) Paraplyen har hengt der siden november. 2) Tre personer beskrev håndtaket riktig. 3) Kommunen har kjøpt alle fire paraplyene. 4) Den gamle damen bruker selv paraplyen. Finn linja for hvert svar.", "1) Sant: <lleva colgado … desde noviembre>. 2) Usant: <ninguna acertó>. 3) Usant: <Los otros dos no los ha comprado el ayuntamiento>. 4) Ikke sagt. Hun samlet underskrifter, men vi får ikke vite om hun låner den. Mange svarer sant fordi det er rimelig."),
        `### Det som står mellom linjene

Oppgaver om hva noen egentlig mener, kan også bevises. Se etter det personen gjentar, det de lar være å svare på, og det de gjør i stedet.`,
        les("La silla de al lado", "Kort novelle, laget til boka", `En el cine de mi pueblo los asientos no están numerados, pero todo el mundo sabe que el de al lado de don Matías está ocupado. Él deja allí el sombrero.

El sábado entró una pareja de fuera. La sala estaba llena. La chica preguntó, muy amable, si aquel asiento estaba libre. Se hizo un silencio que se oyó hasta en la taquilla.

–Un momento –dijo don Matías.

Se inclinó hacia el sombrero y le habló en voz baja. Después escuchó. Luego se lo puso en las rodillas.

–Dice que sí –contestó–. Que ya ha visto esta película.

La chica se sentó. A mitad de la película lloró un poco, y don Matías le pasó un pañuelo sin mirarla.

El domingo el sombrero no estaba. El asiento tampoco lo ocupó nadie, pero al salir vi que don Matías sujetaba la puerta unos segundos más de lo necesario, como se hace cuando alguien viene detrás.`, "<numerado> con número · <la taquilla> lugar donde se compran las entradas · <inclinarse> mover el cuerpo hacia delante · <a mitad de> en medio de · <sujetar> mantener con la mano"),
        Tenk("Hvem var setet for? Ordet står ingen steder. Finn minst tre bevis, og forklar hva den siste setningen legger til.", "For en som er død eller borte, trolig kona eller en annen han pleide å gå på kino med. Bevis: Alle vet at det er «opptatt»; stillheten når hun spør; han snakker til hatten og venter på svar; «hun har alt sett filmen», altså har de gått her lenge. Til slutt holder han døra oppe for en som ikke er der. Hatten er borte, men vanen er igjen."),
        Regel("Ordboka til slutt", `Slå ikke opp mens du leser første gang. Strek under ordet og les videre. Halvparten forklarer seg selv. Av resten slår du bare opp dem som står i linja med svaret.`),
        Feil("Mange svarer ut fra det som er rimelig: «En så gammel dame trenger vel en paraply.»", "Svar ut fra teksten. Står det verken at hun gjør det, eller at hun ikke gjør det, er svaret <no se dice>."),
        Snakk("Ta en av tekstene i kapittel 4. Hver lager ett spørsmål med fire svar, der de tre gale er bygd av ord fra teksten. Bytt. Den som lurer flest på ærlig vis, får lage prøve til hele klassen.")
      ], oppg: [
        OS(1, "Hva betyr uttrykket?", "Ha dejado de llover. | Acaban de llegar. | Volvió a llamar. | Sigo sin entenderlo.", "#Det har sluttet å regne. | #De har nettopp kommet. | #Hun eller han ringte igjen. | #Jeg forstår det fortsatt ikke."),
        O(2, "¿Qué quiere la vecina de «Se busca dueño»? a) <Que le devuelvan su paraguas.> b) <Que el paraguas siga en la puerta.> c) <Que el alcalde compre sesenta paraguas.> d) <Que nadie use el paraguas.>", "b) <Que se quede donde está.> Seksti er antallet underskrifter. At paraplyen er hennes, sies ikke."),
        O(3, "<En el pueblo casi todos van al cine los sábados. Antes también abría los miércoles.> Sant, usant eller ikke sagt? a) <Todo el pueblo va al cine.> b) <El cine ya no abre los miércoles.> c) <El cine va a cerrar.>", "a) Usant: <casi todos>. b) Sant: <Antes> forteller at det er slutt. c) Ikke sagt."),
        O(4, "<–¿Te ha gustado la cena? –El pan estaba muy bueno.> Hva mener den som svarer? Skriv tre slike svar til: om en konsert, en ny frisyre og en roman.", "Middagen var ikke god, og personen vil ikke si det. For eksempel: <Las sillas eran muy cómodas. Se te ve muy descansado. La letra es grande, se lee bien.>"),
        W(5, "<Escribe un microrrelato de unas 120 palabras en el que lo más importante no se diga nunca. Después, en dos frases, explica a un compañero qué pistas has dejado.>", "<Mi hermana ha puesto la mesa. Cinco platos. Mi madre los cuenta, no dice nada y guarda uno en el armario. Mi padre llega, abre el armario para coger la sal y se queda mirando el plato. La sal está en la mesa, como siempre. Comemos. Mi hermana pregunta si alguien quiere el último filete y todos decimos que no. Se queda frío en la fuente. Luego suena el teléfono y los cuatro nos levantamos a la vez, pero es una encuesta sobre detergentes. Mi padre contesta a todas las preguntas. «Sí», dice, «cinco. En casa somos cinco». Pistas: los cinco platos, el filete que nadie quiere y el teléfono. El número que dice el padre es el de antes, y el lector tiene que contar a los que se levantan.>")
      ] },
      { navn: "Fra oppgave til tekst", ferd: ["es12-skrive"], km: "KM12622", antall: 0, inn: [
        `I skriveoppgavene står svaret på fire spørsmål allerede i oppgaven: hva slags tekst, til hvem, om hva og hvor lang. Strek dem under før du skriver et eneste ord. Ifølge Utdanningsdirektoratet får en tekst som ikke svarer på oppgaven, ikke uttelling for språket heller, uansett hvor fint det er.`,
        gloser("eksamen"),
        { tab: [["Sjanger", "Leseren", "Slik kjenner du den", "Kapittel"], ["<carta al director>", "avislesere", "standpunkt, eksempel, sterk slutt", "4"], ["<artículo>", "folk som ikke visste det", "opplysninger i rekkefølge, sitat, ingen <yo>", "her"], ["<ensayo>", "nysgjerrige", "et spørsmål sett fra flere sider", "5"], ["<reseña>", "en som lurer på å gå", "fakta, vurdering, råd", "6"], ["<cuento>", "alle", "fortid, replikker, noe endrer seg", "2, 6"], ["<solicitud, queja>", "en du ikke kjenner", "<usted>, kort, ett ønske", "3, 4"]], t: "Hvor i boka du finner modellen til hver sjanger." },
        `### Artikkelen

En artikkel forteller noe leseren ikke visste, og lar andre ha meningene. Du kan godt mene noe. Da siterer du en som sier det.`,
        Modell([["La biblioteca que presta cosas", "Tittel. Sier nesten hva det er, og lar deg lure."], ["En la biblioteca de Sandvika del Río se puede pedir una novela, un taladro o una tienda de campaña.", "Ingress. Tre ting, den siste uventet."], ["El proyecto empezó en 2023, cuando la bibliotecaria, Nora Peral, preguntó a los usuarios qué cosas tenían en casa y no usaban casi nunca. «La respuesta más repetida fue el taladro», explica.", "Hvem, når, hvorfor. Sitat med navn."], ["Hoy el catálogo incluye ciento veinte objetos. Se prestan durante una semana y, según los datos de la biblioteca, el noventa y seis por ciento vuelve a tiempo. Con los libros, el porcentaje es menor.", "Tall med kilde, og en sammenligning."], ["No todo el mundo está contento. La dueña de la ferretería calcula que vende la mitad de taladros que antes. «Ahora vengo yo también a la biblioteca», reconoce. «A pedir la escalera.»", "Motstemmen får komme til orde."], ["El objeto más solicitado este invierno no es una herramienta, sino una máquina de coser. La lista de espera llega hasta mayo.", "Slutter med en opplysning, ikke med en moral."]], "<Un artículo>, laget til boka. Byen, tallene og menneskene er oppdiktet.", ["Artikkelen", "Merknad"]),
        { tab: [["Et middels svar", "Et godt svar"], ["<En mi opinión las bibliotecas son muy importantes. En la biblioteca hay libros y cosas. Una mujer dice que es bueno. Pienso que todos deberían ir a la biblioteca porque es gratis y divertido.>", "<Cada jueves, a las cinco, alguien devuelve una tienda de campaña en la biblioteca. Huele a humo. «No preguntamos», dice la bibliotecaria, que lleva la lista de ciento veinte objetos.>"]], t: "Oppgaven var å skrive en artikkel. Til venstre står et leserinnlegg uten sted, tall eller navn. Språket er nokså riktig. Det er sjangeren som glipper." },
        `### Bruk spansken du har

Det farligste på en skriveprøve er en flott norsk setning. Du begynner å oversette den og kommer ikke ut igjen. Si det enklere på norsk først.`,
        { tab: [["Du tenker", "Du tenker enklere", "Du skriver"], ["Det er hevet over tvil at …", "Det er klart at …", "<Está claro que …>"], ["Hun lot seg ikke rikke.", "Hun skiftet ikke mening.", "<No cambió de opinión.>"], ["Det falt i god jord.", "Alle likte det.", "<A todos les gustó.>"], ["Vi kom til kort.", "Vi klarte det ikke.", "<No lo conseguimos.>"]], t: "Mellomspalten er den viktigste." },
        `### Vis bredden

En god tekst på dette nivået har gjerne fem ting: to ulike fortider, en setning med <aunque> eller <sin embargo>, en konjunktiv, en setning med <si> og minst én setning på fire ord. Den siste glemmer nesten alle.`,
        Eks("Skriv begynnelsen på en fortelling om en som finner et brev. Bruk alle fem.", "**Bakgrunn, imperfecto:** <Vivíamos en una casa que crujía.>", "**Hendelse, indefinido:** <Una noche se cayó una tabla del techo y apareció un sobre.>", "**Kort:** <No llevaba ningún nombre.>", "**Motsetning og konjunktiv:** <Aunque mi madre no quería que lo abriera, me lo metió en el bolsillo.>", "**Det som ikke skjedde:** <Si hubiera estado vacío, lo habríamos olvidado.>"),
        Feil("Mange leverer teksten med det samme de er ferdige.", "De ti siste minuttene gir mer enn de ti foregående. Fire runder: verb, kjønn og tall, preposisjoner, aksenter. Husk <¿> og <¡> i starten."),
        Snakk("Ta overskriften <«Se ha ido la luz»>. Hver får en sjanger på en lapp: artikkel, klage, essay, novelle, leserinnlegg. Skriv tre setninger hver og les høyt. De andre gjetter sjangeren og sier hvilket ord som avslørte den.")
      ], oppg: [
        OS(1, "Hvilken sjanger er åpningen hentet fra?", "Estimados señores: Me dirijo a ustedes para … | Era una tarde de niebla y Clara no encontraba las llaves. | ¿Es posible perdonar a una ciudad? Empiezo a sospechar que no. | Señor director: Leo con asombro su noticia de ayer.", "#formelt brev eller klage | #novelle | #essay | #leserinnlegg"),
        OS(2, "Skriv det enklere på spansk.", "#Han var i fyr og flamme. | #Det gikk i vasken. | #Hun holdt tett. | #De var på bølgelengde.", "Estaba muy contento. | Salió mal. | No dijo nada. | Se entendían muy bien."),
        O(3, "Oppgave: «Skriv en e-post til skolen i Granada der du skal bo i tre uker. Presenter deg, still to spørsmål og si fra om noe de må vite. 100–130 ord.» Finn sjanger, mottaker, innhold og lengde. Skriv så den første og den siste setningen.", "Formell e-post; til en skole, altså <usted> eller <ustedes>; presentasjon, to spørsmål og én opplysning (fire ting i alt); 100–130 ord. For eksempel: <Estimados señores: Me llamo Marte Lie y en febrero pasaré tres semanas en su centro.> og <Quedo a la espera de su respuesta. Un cordial saludo, Marte Lie.>"),
        O(4, "En venn har skrevet: <Ayer fui a la playa y fui cansado porque fui a pie y la playa fue bonita y fui feliz.> Skriv avsnittet på nytt med to fortider, ett bindeord og en setning på høyst fire ord.", "For eksempel: <Ayer fui a la playa a pie. Llegué cansado. El agua estaba fría y no había nadie; sin embargo, me quedé hasta que se hizo de noche. Fue un buen día.>"),
        W(5, "<Escribe un artículo de unas 200 palabras para la revista de tu instituto sobre algo que funciona bien y de lo que nadie habla. Incluye un dato, dos citas y una voz en contra.>", "<El hombre de las ocho menos diez. Todos los días lectivos, a las ocho menos diez, Kjell Myhre abre la puerta de la bicicleta. No es la puerta de las bicicletas, sino de una sola: la suya, que guarda en el cuarto de calderas desde 1998. Después recorre el edificio y toca los radiadores con la mano. Hay ciento cuarenta y tres. «El termómetro dice la temperatura», explica. «La mano dice si hay que levantarse.» Myhre es el conserje, y según la dirección el instituto no ha cerrado por frío ni un solo día en veintiocho años. Los dos centros vecinos cerraron en enero. Hay quien piensa que su método está anticuado. El ayuntamiento quiere instalar sensores en todas las aulas, y la responsable del proyecto asegura que se ahorrará un quince por ciento. «No tengo nada contra los sensores», dice Myhre. «Cuando se estropeen, que me llamen.» Se jubila en junio. En la sala de profesores hay una lista para aprender la ruta de los radiadores. De momento se han apuntado nueve alumnos y una profesora de Física, que quiere comprobar una cosa.>")
      ] },
      { navn: "Bilde, tall og sitat", ferd: ["es12-bilde"], km: "KM12622 KM12620", antall: 0, inn: [
        `Mange oppgaver begynner med noe du skal reagere på. Enten det er et bilde, et diagram eller et sitat, går et godt svar i de samme tre trinnene: Hva ser jeg? Hva tror jeg? Hva mener jeg?`,
        { rad: [{ f: F.bilde("es-estacion", { anim: false }), t: "<En la estación, temprano.>" }], t: "Se på bildet i ett minutt før du leser videre. Tell menneskene." },
        les("Tres maneras de mirar", "Elevsvar laget til boka", `#**Veo**

En la imagen se ve una estación a primera hora de la mañana. En el centro, dos personas se abrazan. Hay un autobús preparado para salir y un panel con los horarios. A la derecha, una mujer espera con dos maletas. A la izquierda, dos personas esperan sentadas en un banco; la más pequeña tiene un osito de peluche en las manos.

#**Supongo**

El abrazo parece una despedida, no un encuentro, porque el autobús todavía no se ha ido. La persona mayor debe de ser la abuela o una tía. Quizá sea la primera vez que el joven se marcha solo.

#**Pienso**

A mí me llama la atención la gente del banco. En las despedidas siempre hay alguien que mira sin querer y que de repente, por educación, encuentra muy interesante el suelo. Yo he sido esa persona muchas veces.`, "<a primera hora> muy temprano · <el panel> tablero con información · <el osito de peluche> juguete con forma de oso · <la despedida> momento de decir adiós · <por educación> para ser amable"),
        Tenk("Hvilke ord viser at eleven gjetter i avsnitt to? Hvilken form får verbet etter <quizá>, og etter <debe de>?", "<Parece, debe de ser, quizá sea.> Etter <quizá> kommer gjerne konjunktiv (<sea>), etter <debe de> kommer infinitiv (<ser>). Uten slike ord ville gjetningen sett ut som en opplysning."),
        { tab: [["Hvor", "Hva skjer", "Hva du tror"], ["<en primer plano>", "<está esperando>", "<parece que …>"], ["<al fondo>", "<está sentado>", "<debe de + infinitivo>"], ["<a la izquierda de>", "<se están abrazando>", "<quizá + subjuntivo>"], ["<en la esquina superior>", "<lleva una mochila>", "<da la impresión de que …>"]], t: "Én fra hver spalte, og du har en setning. <Sentado> er en stilling, ikke en handling: <está sentado>, aldri <está sentando>." },
        `### Tall

Les aldri opp alle tallene. Finn det største, det minste og det som overrasker. Gjør dem om til ord et menneske ville brukt: <la mitad, un tercio, uno de cada diez, el doble, la mayoría>.`,
        { f: F.soyler([["móvil", 46, "#0a6a84"], ["llaves", 23, "#b3541e"], ["un libro", 12, "#2f6b46"], ["comida", 11, "#c98a1b"], ["nada", 8, "#5d6f78"]], { h: 210 }), t: "<¿Qué no puede faltar en tu mochila? Respuestas de 100 alumnos.> Tallene er laget til boka." },
        { tab: [["Et middels svar", "Et godt svar"], ["<46 personas dicen móvil. 23 personas dicen llaves. 12 personas dicen un libro. 11 personas dicen comida. 8 personas dicen nada.>", "<Casi la mitad no saldría de casa sin el móvil, el doble que los que piensan en las llaves. Lo que más me sorprende son los ocho que no necesitan nada. O viven muy cerca o saben algo.>"]], t: "Til venstre leses diagrammet opp. Til høyre blir det brukt." },
        `### Sitat

Forklar det med egne ord, gi et eksempel, og ta stilling. Du har lov til å være uenig, også med folk som er døde og berømte. <Odia el delito y compadece al delincuente>, skrev Concepción Arenal på 1800-tallet: Hat forbrytelsen, og ha medfølelse med forbryteren.`,
        Modell([["La frase separa dos cosas que solemos mezclar: lo que alguien hace y lo que alguien es.", "Forklarer med egne ord."], ["Cuando a mi hermano le robaron la bici, quería que metieran al ladrón en la cárcel. Luego supo que era un chico de su instituto.", "Et eksempel, konkret og kort."], ["No se la perdonó, pero dejó de llamarlo «el ladrón» y empezó a llamarlo por su nombre.", "Eksempelet endrer seg, og da gjør tanken det også."], ["Estoy de acuerdo con Arenal, aunque creo que es más fácil decirlo cuando la bici no es tuya.", "Tar stilling, med et forbehold som er ærlig."]], "<Comentario de una cita>, laget til boka."),
        Feil("Mange skriver <en la foto hay una mujer que es sentada> og <46 por ciento de alumnos>.", "<Hay una mujer que está sentada.> <El 46 por ciento de los alumnos.> Prosent får artikkel foran, og <de los> etter."),
        Snakk("Den ene ser på et bilde, den andre på veggen. Beskriv i to minutter, mens den andre tegner. Sammenlign. Lag så overskriften bildet ville fått i tre ulike aviser.")
      ], oppg: [
        OS(1, "Ser (s), tror (t) eller mener (m)?", "Al fondo hay una puerta. | Deben de ser hermanos. | Me parece una imagen triste. | Lleva un abrigo rojo.", "#s | #t | #m | #s"),
        OS(2, "Si tallet med ord: <la mitad, un tercio, la mayoría, uno de cada diez, el doble>.", "#50 % | #72 % | #10 % | #40 mot 20 | #33 %", "la mitad | la mayoría | uno de cada diez | el doble | un tercio"),
        ON(3, "Skriv på spansk:", "I forgrunnen sitter et barn. | Det er sikkert kaldt. (bruk <debe de>) | En av fire elever sykler. | Det jeg legger mest merke til, er lyset.", "En primer plano está sentado un niño. / En primer plano hay un niño sentado. | Debe de hacer frío. | Uno de cada cuatro alumnos va en bici. | Lo que más me llama la atención es la luz."),
        O(4, "Skriv tre setninger om ryggsekkdiagrammet til tre ulike lesere: a) en som selger telefoner b) en lærer c) en låsesmed", "For eksempel: a) <Casi uno de cada dos jóvenes saldría antes sin llaves que sin móvil.> b) <Doce de cada cien alumnos eligen un libro. Es un principio.> c) <Más de tres cuartas partes no mencionan las llaves. Nos espera un buen año.> Tallene er de samme i alle tre."),
        W(5, "<Comenta este refrán en unas 150 palabras: «A quien madruga, Dios le ayuda». Explícalo, pon un ejemplo propio y di si estás de acuerdo.>", "<El refrán dice que quien se levanta temprano tiene suerte, o quizá que la suerte es, en realidad, trabajo. Mi abuelo lo repetía a las seis de la mañana, cuando ya llevaba una hora despierto y necesitaba compañía. Un verano le hice caso. Me levanté a las cinco y media para ir a pescar. No pescamos nada. Volvimos a las nueve, y mi prima, que se había levantado a las ocho y media, estaba en el muelle con dos peces enormes que le había regalado un vecino. Desde entonces desconfío. Existe otro refrán que dice: «No por mucho madrugar amanece más temprano». Es la ventaja de los refranes: siempre hay uno para cada opinión. Creo que madrugar no trae suerte, pero sí silencio, y que mi abuelo lo sabía. Lo que Dios le daba a las seis no eran peces. Era a mí, medio dormido, sin ganas de discutir.>")
      ] },
      { navn: "Slik er eksamen", ferd: ["es12-eksamen"], km: "KM12622 KM12626", antall: [1, 1, 0, 0, 0], inn: [
        `Her er hovedtrekkene for spansk nivå II, slik reglene var ved inngangen til 2027. De blir endret fra tid til annen. Les eksamensveiledningen på udir.no for det året du selv skal opp, og spør læreren om det du lurer på.`,
        { tab: [["", "Skriftlig", "Muntlig"], ["Tid", "4 timer", "inntil 30 minutter"], ["Forberedelse", "ingen egen dag", "24 timer"], ["Innhold", "lesing og skriving", "samtale, eventuelt med presentasjon"], ["Vekt", "lesing halvparten, skriving halvparten", "samlet vurdering av det du viser"], ["Hvem vurderer", "lesing rettes automatisk, skriving av sensorer", "læreren din og en ekstern sensor"], ["Hvor", "på maskin, i sikker nettleser", "på skolen"]], t: "Status per 1. januar 2027, etter Utdanningsdirektoratets sider. Må sjekkes på udir.no." },
        `Du må bestå både lesingen og skrivingen for å få 2 eller bedre. En strålende stil redder altså ikke en lesedel du hoppet over.

### Hjelpemidler

På den skriftlige er ordbøker og egne notater på papir tillatt, og noen digitale hjelpemidler er lenket i oppgavesettet. Oversettelsesprogrammer og kunstig intelligens er ikke tillatt. På den muntlige er det fylket eller skolen som bestemmer. Øv med det du får bruke, og bare det, den siste måneden. Ellers øver du på noe annet.

### Skrivedelen

Antall ord står i oppgaven. Vanlige oppgaver går ut på å formidle videre noe du har lest, å svare noen, eller å skrive en friere tekst. Du svarer rett i tekstbokser (å kladde i et annet program og lime inn er ikke tillatt), og aksentene må du selv finne på tastaturet: Lær deg hvor de er i god tid. Den første aksenten tar ett minutt når man ikke vet det, og det er ni hundre igjen.`,
        { f: F.svg(640, 128, `${[["oversikt", 10, "#5d6f78"], ["lesing", 105, "#0a6a84"], ["skriving", 115, "#b3541e"], ["rette", 10, "#2f6b46"]].reduce((a, [n, m, f]) => { const b = m * 2.5; a.s += `<rect x="${a.x}" y="34" width="${b}" height="50" fill="${f}" fill-opacity=".25" stroke="${f}" stroke-width="2"/>${b > 60 ? `<text x="${a.x + b / 2}" y="65" font-size="19" font-weight="700" text-anchor="middle" fill="var(--ink)">${n}, ${m} min</text>` : ""}`; a.x += b; return a; }, { x: 20, s: "" }).s}<text x="20" y="24" font-size="18" fill="var(--ink)">oversikt, 10 min</text><text x="620" y="112" font-size="18" text-anchor="end" fill="var(--ink)">retting, 10 min</text>`, { alt: "Fire timer delt i oversikt 10 minutter, lesing 105, skriving 115 og retting 10", maks: 620 }), t: "En plan for 240 minutter. Den er et forslag, ikke en regel." },
        les("Cuatro horas", "Laget til boka. Hedda Lien forteller om en prøveeksamen", `A las nueve en punto abrí el examen y lo primero que hice fue no escribir. Me había prometido diez minutos de lectura. A mi lado, alguien ya tecleaba con rabia.

Leí los enunciados. Había uno que me encantaba y otro que entendía. Elegí el que entendía.

La parte de lectura me llevó hora y media. En una pregunta estuve doce minutos, hasta que me acordé de la regla: si no encuentro la línea, no está. No estaba. Marqué «no se dice» y me comí un plátano.

A las once empecé a escribir. Apunté en un papel el tipo de texto, el lector, los tres puntos obligatorios y el número de palabras. Pegué ese papel delante de mí, porque a mitad de los textos me suelo enamorar de una idea y olvidarme del resto.

A la una menos diez dejé de escribir, aunque me faltaba una frase preciosa. Hice las cuatro vueltas. En la primera encontré tres verbos. En la cuarta, once tildes y una interrogación sin abrir.

La frase preciosa sigue siendo muy buena. La guardo para otro día.`, "<teclear> escribir en un teclado · <el enunciado> texto de la pregunta · <pegar> fijar con pegamento o cinta · <enamorarse de> sentir amor por · <la interrogación> el signo ¿ o ?"),
        Tenk("Hedda tar fire valg underveis som koster noe der og da. Hvilke, og hva tjener Hedda på dem?", "Å lese i ti minutter mens andre skriver; å velge den forståelige oppgaven framfor den fristende; å svare «ikke sagt» og gå videre; å stoppe før teksten er så fin som den kunne blitt. Gevinsten er tid til fire runder, og de avslører minst femten feil."),
        `### Muntlig: en samtale, ikke et forhør

Sensor leter etter det du kan, ikke etter det du mangler, og skal innom så mye av faget som mulig. Gå inn med tre ting fra hvert tema: et menneske, et tall og en sammenligning med Norge. Da har du alltid noe å si videre.`,
        Sam([["Sensor", "Ha hablado del exilio. ¿Conoce algún ejemplo concreto?"], ["Kandidat", "Sí. José Balmes llegó a Chile en 1939, con doce años, y tuvo que irse en 1973."], ["Sensor", "¿Qué le parece interesante de su caso?"], ["Kandidat", "Que volviera al mismo país, Francia. La primera vez, de niño y refugiado; la segunda, lo esperaba una universidad."], ["Sensor", "¿Y en Noruega?"], ["Kandidat", "Aquí también llegaron chilenos después del golpe. A ver, déjeme pensar en la cifra … Unos pocos miles."]], ["Du har snakket om eksil. Kjenner du et konkret eksempel?", "Ja. José Balmes kom til Chile i 1939, tolv år gammel, og måtte reise i 1973.", "Hva synes du er interessant ved ham?", "At han kom tilbake til det samme landet, Frankrike. Første gang som barn og flyktning; andre gang ventet et universitet på ham.", "Og i Norge?", "Hit kom det også chilenere etter kuppet. La meg tenke på tallet … Noen få tusen."], "Navn, årstall, sammenligning og en vending som kjøper tid. Omtrent førti sekunder."),
        `### Kilder

Si hvem, når og hva: <Según un informe de 2025, …> Skriver du av en setning, skal den stå i «anførselstegn» med kilden etter. Gjengir du med egne ord, skal kilden fortsatt nevnes. Det gjelder også på muntlig.`,
        Feil("Mange bruker hele forberedelsesdøgnet på å skrive et manus.", "Bruk en tredel på å finne stoffet, en tredel på å snakke høyt og en tredel på å tenke ut spørsmål. Og sov. Søvn er også tillatt som hjelpemiddel."),
        Snakk("Spill muntlig eksamen i ti minutter. Den som er sensor, får bare stille spørsmål som begynner med <¿Por qué …?>, <¿Cómo …?> eller <¿Y en Noruega?> Bytt roller, og skriv ned de to vendingene dere manglet.")
      ], oppg: [
        OS(1, "Hva ber oppgaven deg om?", "Resume el texto. | Justifica tu respuesta. | Ponle un título. | Señala la opción correcta.", "#Sammenfatt teksten. | #Begrunn svaret. | #Gi den en tittel. | #Merk av det riktige svaret."),
        O(2, "Lag en tidsplan for en prøve på to timer med samme fordeling som på eksamen. Hvor mange minutter får hver del?", "Halvparten av 240 minutter: oversikt 5, lesing ca. 52, skriving ca. 58, retting 5. Rund gjerne av, men behold de siste fem."),
        O(3, "<«La frontera estaba llena de gente con maletas», escribió un periodista en 1939.> (Sitatet er laget til oppgaven.) Gjengi det på spansk på to måter: ordrett med kilde, og med egne ord med kilde.", "For eksempel: <Según un periodista, «la frontera estaba llena de gente con maletas» (1939).> og <Un periodista contó en 1939 que muchas personas esperaban en la frontera con su equipaje.>"),
        O(4, "Skriv tre eksempler du kan ha klare til muntlig om temaet arbeid eller migrasjon fra kapittel 4: et menneske, et tall med år og kilde, og en sammenligning med Norge.", "For eksempel: <Roser Bru, que llegó como refugiada con dieciséis años y trabajó de pintora más de setenta. Según ACNUR, en 2024 había más de 120 millones de personas desplazadas en el mundo. En Noruega muchos jóvenes también se van del pueblo a la ciudad, pero casi siempre pueden volver.>"),
        W(5, "<Escribe una carta de unas 150 palabras a la persona que serás el día del examen. Dale cuatro consejos con cuatro formas distintas (imperativo, subjuntivo, condicional, infinitivo).>", "<Querida yo de mayo: Estás nerviosa. Es normal; yo también lo estoy, y a mí me faltan cuatro meses. Te aconsejo que leas los enunciados dos veces. La última vez que solo los leíste una, escribiste tres páginas sobre la caza cuando preguntaban por la casa. No empieces por la pregunta más bonita. Yo que tú, me llevaría dos bolígrafos y un plátano, aunque el examen sea en el ordenador: el papel tranquiliza y el plátano también. Conviene parar diez minutos antes, aunque te quede una frase. Sobre todo si te queda una frase. Si te quedas en blanco, escribe «a ver» en el borrador. No significa nada, pero es español y ya has empezado. Cuando termines, no preguntes a nadie qué ha puesto en la cuatro. Sal, mira si llueve y llama a la abuela. Ella tampoco te va a preguntar por la cuatro. Un abrazo de la que todavía está a tiempo de estudiar.>")
      ] },
      { navn: "Oppgavesett 1: Det som går i stykker", km: "KM12621 KM12622 KM12624", inn: [
        `Sett av fire timer. Legg fram ordbok, notater på papir og noe å spise. Settet har tre lesetekster og tre skriveoppgaver, og alt er laget til denne boka. Det er litt kortere enn et ekte sett, så du rekker å rette grundig.`,
        { tab: [["Del", "Oppgaver", "Poeng her"], ["Lesing", "tekst 1, 2 og 3", "30"], ["Skriving", "A formidle, B svare, C fri tekst", "30"]], t: "Poengene er bokas egne. Skriv svarene på lesedelen som bokstaver eller korte ord." },
        `### Lesedel

**Tekst 1** hører til oppgavene på nivået Start, **tekst 2** til Øve og **tekst 3** til Trygg.`,
        les("Tekst 1: Café de reparación", "Oppslag på et bydelshus", `Café de reparación «La Segunda». Primer sábado de cada mes, de 10 a 14 h, excepto agosto. Planta baja del centro cultural.

Traiga su aparato, su ropa o su bicicleta y arréglelo con nuestra ayuda. No lo arreglamos por usted: lo arreglamos con usted. La entrada es libre. Las piezas se pagan aparte, a precio de coste, y solo en efectivo.

Cada persona puede traer un máximo de dos objetos. No se admiten microondas ni nada que funcione con gasolina. Para bicicletas hay que pedir hora por teléfono; para el resto, se atiende por orden de llegada. Recomendamos venir antes de las doce y media.

Si no tiene nada roto, venga igualmente. Hay café, y siempre falta gente que sepa coser.`, "<el aparato> máquina pequeña · <a precio de coste> sin ganar dinero · <en efectivo> con monedas y billetes · <pedir hora> reservar un momento · <igualmente> también en ese caso"),
        les("Tekst 2: Una garantía más larga", "Nyhetssak laget til boka. Lovregelen er ekte", `Desde el 1 de enero de 2022, los productos nuevos tienen en España una garantía legal de tres años. Antes eran dos. La misma norma obliga a los fabricantes a guardar piezas de repuesto durante diez años desde que dejan de fabricar el producto, el doble que hasta entonces.

Las asociaciones de consumidores celebraron el cambio, aunque advierten de que muchos clientes no lo conocen. «La gente tira el recibo y, con él, el derecho a protestar», dice Elsa Marcos, que atiende consultas en Zaragoza. Según ella, la pregunta más habitual no es qué dice la ley, sino si merece la pena reclamar por una tostadora.

En el taller de Joaquín Rey, en la misma calle, lo tienen claro. Rey lleva cuarenta años arreglando electrodomésticos y sostiene que el problema no son las piezas. «Piezas hay. Lo que no hay son tornillos», explica. «Ahora los aparatos van pegados. Para abrirlos hay que romperlos, y una vez rotos, claro, ya no funcionan.»

Rey no cree que la ley le traiga más trabajo. Aun así, ha contratado a una aprendiza. Es su primera empleada desde 2009, y el primer día abrió una tostadora pegada con un secador de pelo. Él no quiso saber cómo. Ahora está apuntándolo.`, "<la pieza de repuesto> parte nueva para cambiar una rota · <el consumidor> persona que compra · <merecer la pena> ser útil, compensar · <el tornillo> pieza de metal que se gira · <pegado> unido con pegamento · <el secador de pelo> aparato que seca el pelo con aire caliente"),
        les("Tekst 3: La radio", "Novelle laget til boka", `El hombre puso la radio sobre la mesa con las dos manos, como si durmiera.

–No suena –dijo.

La chica del café de reparación la abrió. Dentro había polvo, un botón de camisa y una hormiga muy antigua. Los cables estaban bien. Cambió un fusible, la enchufó y la radio empezó a hablar del tiempo en la costa.

–Ya está. Eran treinta céntimos.

El hombre no parecía contento. Giró la rueda hacia la izquierda, hacia la derecha, otra vez hacia la izquierda.

–No es esta emisora –dijo.

–¿Cuál busca?

–Una que se oía en la cocina los domingos. Cantaba una mujer, pero bajito, por encima de la música. Se equivocaba siempre en la misma parte.

La chica iba a decir que aquello no era una emisora. Tenía la frase preparada. Miró el botón de camisa, que era blanco, con cuatro agujeros y un poco de hilo azul.

–Esta parte tarda más –dijo–. ¿Puede volver el mes que viene?

–¿Se puede arreglar?

–No lo sé. Pero traiga la camisa.

El primer sábado de marzo, el hombre llegó a las diez en punto. Llevaba la camisa puesta. Le faltaba un botón. Mientras ella cosía, él, para no aburrirse, cantó. Se equivocó en una parte. Se rio, y empezó otra vez.`, "<el polvo> suciedad muy fina · <el fusible> pieza que protege un aparato eléctrico · <enchufar> conectar a la electricidad · <la emisora> canal de radio · <bajito> con poca voz · <el hilo> material para coser"),
        `### Skrivedel

Oppgave A står på nivået Sterk, B og C på Ekspert. Velg et annet eksempel enn det som står i fasiten, og skriv ferdig før du ser der. Mønstersvarene viser én mulig vei. Under hvert av dem står det hva en sensor ville lagt merke til.`,
        { f: lapp("Nabolagets reparasjonskveld", ["Torsdag 11. februar kl. 18–21", "Gymsalen, inngang fra skolegården", "Ta med: maks. én ting og det du har av deler", "Ikke: mobiltelefoner, el-sparkesykler", "Gratis. Vi trenger folk som kan sy!", "Barn under 12 må ha følge."], { b: 600, s: 20 }), t: "Oppslaget til skriveoppgave A. Laget til boka." }
      ], oppg: [
        O(1, "Tekst 1. Sant (s), usant (u) eller ikke sagt (i)? a) <El café abre en agosto.> b) <Las piezas son gratis.> c) <Se puede pagar con tarjeta.> d) <Para arreglar una bici hay que llamar antes.> e) <Hay más hombres que mujeres que ayudan.>", "a) u (<excepto agosto>) b) u (<se pagan aparte>) c) u (<solo en efectivo>) d) s (<pedir hora por teléfono>) e) i. To poeng for hver."),
        O(2, "Tekst 2. Velg riktig. a) <¿Cuántos años había que guardar piezas antes?> (dos, cinco, diez) b) <¿Qué piensa Rey de los aparatos modernos?> (<que son baratos, que no se pueden abrir, que tienen demasiadas piezas>) c) <¿Qué está apuntando Rey al final?> (<la ley nueva, el nombre de un cliente, el método de la aprendiza>) d) <¿Qué se dice del recibo?> (<que es obligatorio, que mucha gente lo tira, que ya no sirve>) e) <¿Cree Rey que tendrá más trabajo gracias a la ley?> (<sí, no, no se dice>)", "a) cinco (<el doble que hasta entonces>) b) <que no se pueden abrir> uten å bli ødelagt c) <el método de la aprendiza> d) <que mucha gente lo tira> e) <no>. To poeng for hver."),
        O(3, "Tekst 3. Svar kort på spansk. a) <¿Qué le pasaba a la radio?> b) <¿Quién cantaba en la cocina?> c) <¿Por qué dice la chica que «esta parte tarda más»?> d) <¿De dónde era el botón?> e) <¿Qué se ha arreglado al final?>", "a) <Tenía un fusible roto.> b) <Una mujer con la que él vivía, seguramente su esposa o su madre. El texto no lo dice.> c) <Porque no quiere decirle que esa voz no estaba en la radio.> d) <De la camisa del hombre.> e) <La camisa, y quizá algo más: él vuelve a cantar la canción, con el mismo error.> To poeng for hver. På b og e godtas andre svar som kan vises i teksten."),
        O(4, "Skriveoppgave A, formidle (10 poeng). Den spanske vennen din er på besøk i februar og har en ødelagt lampe. Skriv en melding på spansk og fortell det viktigste fra oppslaget. Ta med når og hvor, hva som gjelder for vennen, og hvorfor dere bør gå. 60–90 ord.", "For eksempel: <Hola, Nuria: El jueves 11 de febrero hay una noche de reparación en el gimnasio del instituto, de seis a nueve. Se entra por el patio. Puedes traer tu lámpara, pero solo una cosa por persona, así que deja en casa el paraguas. Si tienes una bombilla o un cable, tráelos también. Es gratis y, además, buscan gente que sepa coser. Tú sabes, ¿no? Yo voy a mirar y a comer galletas.> (72 ord) Sensor ser: Alt som er viktig for Nuria, er med, og det som ikke gjelder (barn, mobiler), er utelatt. Å formidle er å velge, ikke å oversette."),
        O(5, "Skriveoppgave B, svare (10 poeng). Du får denne e-posten: <«Hola: Vi tu anuncio de la bicicleta. ¿Todavía la vendes? ¿Por qué? ¿Qué problema tiene el freno? Vivo lejos, ¿me la podrías enviar? Un saludo, Martín.»> Svar på alt Martín spør om, og foreslå en løsning. 80–110 ord.", "For eksempel: <Hola, Martín: Sí, todavía la tengo. La vendo porque he crecido once centímetros en un año y parezco un oso de circo. El freno de atrás funciona, pero hace un ruido que asusta a los perros. Si lo arreglas, te costará unos diez euros; si lo arreglo yo, tendrás que tener paciencia. Enviarla es complicado, porque la caja sería más cara que la bici. Te propongo otra cosa: el sábado voy en tren a ver a mi tía y podría llevártela a la estación. ¿Dónde vives exactamente? Si te viene bien, no hace falta que pagues hasta que la pruebes. Un saludo, Ola> (103 ord) Sensor ser: Alle fire spørsmålene er besvart, tonen passer til <tú>, og forslaget er konkret. Tre <si>-setninger og én konjunktiv kommer helt naturlig."),
        W(5, "Skriveoppgave C, fri tekst (10 poeng). Velg én: 1) En novelle som begynner slik: <«No tenía arreglo, pero nadie se atrevía a decirlo.»> 2) Et leserinnlegg om at skolen bør lære elevene å reparere ting. 200–250 ord.", "<No tenía arreglo, pero nadie se atrevía a decirlo. El reloj de la cocina llevaba parado desde el domingo, y mi abuela lo miraba cada vez que pasaba. «Las cinco y veinte», decía. «Ya es tarde para el café.» Mi padre lo había desmontado dos veces. La segunda le sobró una pieza, y la metió en un cajón sin decir nada. Mi madre propuso comprar uno igual. Todos la miramos como si hubiera propuesto comprar otra abuela. El miércoles vino mi hermano. Escuchó el problema, subió a la silla y movió las agujas con el dedo hasta ponerlas en hora. «Ya está», dijo. «Pero si sigue parado», protesté. «Sí. Ahora da bien las cuatro. Luego vengo y le pongo las cinco.» Nos reímos, menos la abuela, que se sirvió un café. Desde entonces lo hacemos entre todos. Quien pasa por la cocina le pone la hora al reloj. A veces está mal, porque alguien ha comido fuera, y entonces sabemos que ese alguien no ha vuelto todavía. Nunca había funcionado tan bien. Incluso mi padre, que no cree en estas cosas, lo toca al entrar, como otros tocan madera. Ayer vino el relojero con una pieza nueva. Mi abuela le ofreció una galleta y le dijo que se había equivocado de casa.> Sensor ser: Oppgavens setning er brukt, tidene styrer leseren (<llevaba parado, había desmontado, subió>), replikkene er korte, og slutten svarer på begynnelsen. En <como si> med riktig form trekker opp. Her er det brukt anførselstegn i replikkene, og det er tillatt så lenge det er gjennomført.")
      ] },
      { navn: "Oppgavesett 2: Å gjøre plass", km: "KM12621 KM12622 KM12624", inn: [
        `Det andre settet er litt vanskeligere enn det første. Tekstene er lengre, og i den siste mener forfatteren ikke alltid det som står. Samme regler: fire timer, tre tekster, tre skriveoppgaver, 60 poeng.

### Lesedel`,
        les("Tekst 1: Habitación libre", "Annonse på en oppslagstavle", `Se alquila habitación exterior en piso compartido, a diez minutos andando de la facultad. Somos tres: una enfermera, un estudiante de Música y un cocinero. Buscamos a alguien que no fume y a quien no le moleste un violonchelo. A las nueve se calla.

El alquiler son 340 euros al mes, agua e internet incluidos. La luz se paga aparte y se divide entre cuatro. Se pide un mes de fianza, que se devuelve al final. Contrato mínimo de seis meses. Disponible a partir del 15 de septiembre.

La limpieza es por turnos. El cocinero no friega los jueves, pero los jueves cocina para todos. Se aceptan gatos, aunque ya hay uno, y tiene sus opiniones.

Preferimos que vengas a vernos antes de decidir nada. Llama por la tarde; por la mañana duerme media casa.`, "<exterior> con ventana a la calle · <el violonchelo> instrumento grande de cuerda · <la fianza> dinero que se deja como garantía · <fregar> lavar los platos o el suelo · <por turnos> primero uno, después otro"),
        les("Tekst 2: La mujer de las llaves", "Intervju laget til boka", `#**En Arroyo Seco viven nueve personas y hay cuarenta y una casas. Benita Salas, de setenta y cuatro años, guarda las llaves de todas.**

#**¿Cómo empezó esto?**

Con una planta. Los vecinos de enfrente se iban a Bilbao y me pidieron que la regara. Eso fue en 1971. La planta ya no existe, pero la llave sigue aquí.

#**¿Y los demás?**

Fueron viniendo. Nadie decía que se marchaba para siempre. Decían: «Te dejo la llave, por si acaso». Yo la colgaba en un clavo. Cuando se acabaron los clavos, comprendí lo que estaba pasando.

#**¿Entra en las casas?**

Una vez al mes. Abro las ventanas, dejo correr el agua y digo buenos días. No es que esté loca. Es que una casa a la que nadie habla se cae antes.

#**¿Le pagan?**

Me mandan turrón. En diciembre no cabe en el armario.

#**El ayuntamiento quiere ofrecer algunas de las casas a familias de fuera. ¿Qué opina?**

Que ya era hora. Algunos dueños se han enfadado. Dicen que esas casas están llenas de recuerdos. Yo he estado dentro. Están llenas de polvo.

#**¿Dará las llaves, entonces?**

Las de la casa de la planta ya las he dado. Son de Senegal, tienen tres hijos y un tractor pequeño. Ahora somos catorce. El primer día me preguntaron si me devolvían la llave cuando hicieran una copia. Les dije que no. Era la primera que salía de mi pared en la otra dirección.`, "<regar> dar agua a las plantas · <por si acaso> para estar seguro · <el clavo> pieza de metal para colgar cosas · <el turrón> dulce típico de Navidad · <ya era hora> por fin"),
        les("Tekst 3: Elogio de la cola", "Spalte laget til boka", `Me gusta hacer cola. Lo digo con orgullo, porque es lo único que sé hacer sin consultar el teléfono. Bueno, casi.

En una cola todo el mundo es igual. Da lo mismo que seas ministro o fontanero: el número setenta y dos va después del setenta y uno. Claro que los ministros no suelen venir. Seguramente les apasiona tanto la igualdad que prefieren no quitarnos el sitio.

El martes pasé dos horas en una oficina para pedir un papel que demuestra que existo. Fue una experiencia enriquecedora. Conocí a una señora que llevaba tres visitas intentando demostrar que no era viuda. Su marido estaba sentado a su lado, pero, según la funcionaria, eso no era un documento.

Ahora quieren quitar las colas y hacerlo todo por internet. Magnífico. Así la señora podrá discutir con una pantalla, que es más limpio, y el marido se quedará en casa, sin existir, pero cómodo.

Cuando casi me tocaba, le cedí mi número a un chico que tenía el noventa y ocho y un tren a las doce. No me dio las gracias. Me dijo: «Mi madre estuvo aquí ayer, hasta las dos. Guardó sitio para mí y cerraron». Lo dijo sin enfado, como quien explica el tiempo.

No sé qué aplicación va a hacer eso.`, "<el elogio> palabras buenas sobre algo · <enriquecedor> que te hace aprender · <viuda> mujer cuyo marido ha muerto · <la funcionaria> persona que trabaja para el Estado · <ceder> dar algo propio a otra persona · <la aplicación> programa del teléfono"),
        `### Skrivedel

Til oppgave C1 trenger du bildet. Når du er ferdig med alle tre tekstene, går du gjennom lista før du ser i fasiten.`,
        { tab: [["Runde", "Se etter", "Typisk funn"], ["oppgaven", "er alt besvart, og er lengden riktig?", "et spørsmål du glemte"], ["verbene", "rett person, tid og modus", "<no creo que es>"], ["kjønn og tall", "adjektiv og artikkel", "<las casas vacío>"], ["preposisjoner", "<a, de, en, con>", "<veo mi hermana>"], ["tegn", "<¿ ¡>, aksenter og <ñ>", "<manana> for <mañana>"]], t: "Fem runder à to minutter." },
        { f: F.bilde("es-piso", { anim: false }), t: "Bilde til skriveoppgave C1." }
      ], oppg: [
        O(1, "Tekst 1. Sant (s), usant (u) eller ikke sagt (i)? a) <La luz está incluida en el precio.> b) <Se puede alquilar solo por tres meses.> c) <El gato es de la enfermera.> d) <Los jueves, el cocinero prepara la comida para los demás.> e) <El estudiante toca el violonchelo por la noche, después de las nueve.>", "a) u (<se paga aparte>) b) u (<mínimo de seis meses>) c) i d) s (<los jueves cocina para todos>) e) u (<a las nueve se calla>). To poeng for hver."),
        O(2, "Tekst 2. Velg riktig. a) <¿Qué le pidieron los primeros vecinos?> (<que vendiera la casa, que regara una planta, que guardara turrón>) b) <«Cuando se acabaron los clavos, comprendí lo que estaba pasando.» ¿Qué comprendió?> (<que necesitaba más clavos, que el pueblo se estaba quedando vacío, que le robaban>) c) <¿Qué piensa de los dueños enfadados?> (<que tienen razón, que exageran, no se dice>) d) <¿Cuántas personas han llegado?> (<tres, cinco, catorce>) e) <¿Por qué no quiere que le devuelvan la llave?> (<porque está rota, porque ahora la casa tiene dueños que viven en ella, porque tiene una copia>)", "a) <que regara una planta> b) <que el pueblo se estaba quedando vacío> c) <que exageran>: de sier minner, hun sier støv d) <cinco>: fra ni til fjorten e) <porque ahora la casa tiene dueños que viven en ella>. Nøkkelen gikk ut i stedet for inn. To poeng for hver."),
        O(3, "Tekst 3. Svar kort. a) Hva mener forfatteren egentlig om ministrene? b) Hvorfor er det morsomt at mannen sitter ved siden av? c) Er <Magnífico> ment bokstavelig? Begrunn. d) Hvorfor gir forfatteren bort nummeret sitt? e) Hva viser <eso> til i den siste setningen?", "a) At de slipper å stå i kø, og at likheten derfor ikke er ekte. b) Hun skal bevise at hun ikke er enke, og beviset sitter levende på stolen, men godtas ikke. c) Nei. Setningen etter viser følgene: Den gamle damen må krangle med en skjerm. d) Gutten skulle rekke et tog og hadde et høyt nummer. e) Til at mennesker holder av plass for hverandre og gir fra seg plassen. To poeng for hver. Svar på norsk eller spansk; på eksamen står det i oppgaven."),
        O(4, "Skriveoppgave A, formidle (10 poeng). En norsk venn som ikke kan mye spansk, vurderer å flytte til Spania og har bedt deg om å fortelle på enkel spansk hva slags rom dette er (tekst 1). Skriv en melding på 70–100 ord. Ta med pris, fordeler, én ulempe og rådet ditt.", "For eksempel: <Hola, Mari: He visto una habitación para ti. Está cerca de la universidad y tiene una ventana a la calle. Cuesta 340 euros al mes, más la luz. También tienes que pagar un mes al principio, pero te lo devuelven. Viven allí tres personas, y una cocina para todos los jueves. Lo malo: hay un violonchelo y un gato con carácter. Tienes que quedarte seis meses como mínimo. Yo que tú, llamaría por la tarde y pediría una visita el jueves. A la hora de cenar.> (86 ord) Sensor ser: <Fianza> er forklart med enkle ord, for mottakeren kan lite spansk. Rådet er ditt eget og bygger på teksten."),
        O(5, "Skriveoppgave B, svare (10 poeng). Kommunen i Arroyo Seco skriver: <«Estimado vecino, estimada vecina: Queremos ofrecer casas vacías a familias de fuera. ¿Está usted a favor? ¿Qué le preocupa? ¿Qué podría hacer usted para ayudar?»> Du bor i landsbyen. Svar formelt på alle tre spørsmålene. 100–130 ord.", "For eksempel: <Estimados señores: Les agradezco que nos pregunten antes de decidir. Estoy a favor. Un pueblo con más de cuarenta casas y nueve vecinos no es tranquilo, sino silencioso, que es otra cosa. Me preocupa, sin embargo, que las familias lleguen en enero. Aquí el invierno es largo, y quien solo conoce el pueblo nevado no se queda a conocerlo verde. Les ruego que esperen hasta la primavera. También sería necesario que volviera el autobús de los martes. Por mi parte, podría enseñarles a encender la estufa, que no es fácil, y dejarles mi huerto pequeño, que ya no trabajo. No hablo otras lenguas, pero sé hacer pan. Quedo a su disposición. Atentamente, Fermín Ríos> (114 ord) Sensor ser: Tre spørsmål, tre svar. <Usted>-formen holder hele veien, og <les ruego que esperen> og <sería necesario que volviera> viser to ulike konjunktiver."),
        W(5, "Skriveoppgave C, fri tekst (10 poeng). Velg én: 1) Se på bildet av huset. Skriv en novelle som foregår i løpet av én kveld i det huset. 2) Et essay med tittelen <«¿De quién es un pueblo vacío?»> 200–250 ord.", "<¿De quién es un pueblo vacío? En el registro, la respuesta es fácil: de sus dueños. Cada casa tiene un nombre y un número, aunque el nombre viva en Bilbao y el número se haya caído de la pared. Pero no creo que eso sea todo. Cuando era pequeña, pasaba los agostos en un pueblo así. En agosto éramos sesenta. Hacíamos ruido, arreglábamos una puerta y nos sentíamos propietarios. El uno de septiembre cerrábamos y nos llevábamos las llaves, las sillas buenas y la razón. Mi abuelo se quedaba. Si alguien le hubiera preguntado de quién era el pueblo, habría contestado que de las ovejas. Algunos piensan que un pueblo es de quien lo recuerda. La idea es bonita, y a mí me conviene. Sin embargo, los recuerdos no quitan la nieve. Tal vez un pueblo sea, sencillamente, de quien enciende la luz por la noche. Eso significa que puede cambiar de manos sin que nadie lo venda. Significa también que yo perdí el mío hace años, y que no me lo quitó ninguna familia de fuera. Me lo quitó septiembre. Mi abuelo murió en marzo. En su casa viven ahora dos hermanas que hacen queso. Este verano llamé a la puerta. Era la primera vez en mi vida que llamaba. Me abrieron, y me preguntaron si buscaba a alguien.> Sensor ser: Spørsmålet i tittelen blir undersøkt fra tre sider (papirer, minner, lys), ikke bare besvart. <Si … hubiera preguntado, habría contestado>, <no creo que eso sea> og <tal vez … sea> sitter. Slutten drøfter videre uten å forklare.")
      ] },
      { navn: "Avisa som reiste alene", km: "KM12621 KM12620 KM12625", inn: [
        `I kapittel 1 sto det at passasjerene på *Winnipeg* laget ei avis, og at den ble borte. Her er svaret på hvor den var.`,
        les("El viaje de un periódico", "Etter historikeren Josu Chueca og en artikkel i tidsskriftet Ebre 38 (2024)", `Se llamaba *2000 del Winnipeg*. Tenía tres o cuatro páginas, estaba escrito a máquina en un papel muy fino y se colgaba en los tablones del barco para que lo leyera todo el mundo. El primer número salió el 8 de agosto de 1939, cuatro días después de zarpar. Hubo veintiséis.

Contaba lo que pasaba a bordo y también lo que pasaba en el mundo. Las noticias llegaban por la radio del barco, y cada día eran peores.

Después del viaje, los ejemplares fueron enviados a Francia. Allí, cuando empezó la guerra, la policía se quedó con los papeles de muchas organizaciones, y el periódico cayó en la misma caja que los demás. En 1940 los alemanes ocuparon París y se llevaron miles de carpetas a Berlín. En 1945 los soviéticos entraron en Berlín y se las llevaron a Moscú. Nadie buscaba un periódico de un barco. Seguramente nadie sabía que lo tenía.

Hasta los años noventa no volvieron las cajas a París. Y allí, entre fichas de la policía sobre refugiados españoles, lo encontró un historiador vasco, Josu Chueca. En 2021 publicó un libro con veintitrés de los veintiséis números.

Los que lo escribieron lo habían colgado de una pared para dos mil lectores. Lo guardaron, sin querer, los que vigilaban a esos lectores.`.replace(/\*/g, ""), "<el tablón> tabla donde se ponen anuncios · <el ejemplar> cada copia de un periódico · <la carpeta> donde se guardan papeles · <la ficha> papel con los datos de una persona · <vigilar> observar con atención · <sin querer> sin intención"),
        { f: F.kart("europa", { utsnitt: [41, -6, 61, 44], linje: [{ p: [[48.9, 2.3], [52.5, 13.4], [55.8, 37.6]], farge: "#b3541e" }, { p: [[55.8, 37.6], [51.2, 20], [48.9, 2.3]], farge: "#0a6a84", stiplet: true }], punkt: [["París", 48.9, 2.3, "#b3541e", "v"], ["Berlín 1940", 52.5, 13.4, "#b3541e", "v"], ["Moscú 1945", 55.8, 37.6, "#b3541e", "v"]], maks: 480, alt: "Kart over Europa med linje fra Paris til Berlin og Moskva, og stiplet linje tilbake til Paris" }), t: "Ut: hel linje. Tilbake fra 1994: stiplet. Grensene på kartet er dagens." },
        { f: F.kilde("«Pasarán por esta galería, como en desfile cinematográfico, hombres y mujeres del Winnipeg con su carga de cicatrices en la carne […]. En nuestro número de mañana, daremos comienzo a la publicación de estas siluetas.»", { slag: "avis", tittel: "2000 del Winnipeg, número 1", hvem: "sitert i R. Fuertes García, Ebre 38, nr. 14 (2024)", naar: "8. august 1939" }), t: "Ekte. <La cicatriz> er arret, <la silueta> er omrisset av et menneske. Redaksjonen lover korte portretter av folk om bord." },
        Tenk("De lovet portretter av vanlige passasjerer fra dagen etter. Hva forteller det om hvem avisa var til for? Og hva er det ironiske ved hvem som tok vare på den?", "At leserne og de omtalte var de samme. Folk som i månedsvis hadde vært numre i leirer, skulle bli til personer med navn og historie. Det ironiske er at avisa overlevde fordi politi i flere land samlet på papirer om slike folk for å holde øye med dem, ikke for å huske dem."),
        `### Hvem fortalte videre?

Boka begynte med et spørsmål: Hva tar man med seg når man må reise, og hvem forteller det videre? Her er noen av dem du har møtt.`,
        { tab: [["Hvem", "Hva de gjorde", "Hva vi må spørre om"], ["passasjerlista", "ga oss navnene", "Hvem mangler? Hvem står med h?"], ["José Balmes", "fortalte og malte", "Husket en tolvåring riktig?"], ["Roser Bru", "sa aldri noe hjemme", "Hva betyr en stillhet?"], ["barna og barnebarna", "spurte for sent, og skrev likevel", "Hva har de fylt inn selv?"], ["politiet", "arkiverte alt", "Hvorfor samlet de på det?"], ["historikeren", "åpnet esken", "Hva leter man etter for å finne slikt?"]], t: "Ingen av dem har hele historien. Ingen av dem er uten nytte." },
        les("Silueta", "Laget til boka. Avisa og portrettene er ekte, men Inés, Tomás og Antonia er oppdiktet", `La máquina de escribir era francesa y no tenía eñe. Inés se enteró porque fue a pedir papel para su cuaderno y salió con un trabajo. Alguien tenía que ponerlas a mano, una por una, con tinta: España, niño, mañana.

Lo hacía de noche, cuando el panadero ya había encendido el horno. Ponía también las haches. Un señor de la bodega tres le había contado lo que puede costar una.

Al cuarto día, el redactor le dijo que faltaba una silueta.

–Veinte líneas sobre alguien del barco.

–¿Alguien importante?

–Alguien.

Inés escribió:

«Panadero, treinta y un años. Subió con su madre, doña Antonia Goñi, que opina que a este pan le falta sal. En la cola del puerto le preguntaron qué esperaba encontrar en Chile. Dijo que una puerta. Ya ha encontrado una, al fondo de la bodega. Cerraba mal y la ha arreglado él. Ayer llamé. Tardó en abrir. Pidió perdón: hacía siete meses que nadie llamaba.»

Puso la rayita encima de la ene de Goñi y colgó la hoja.

Tomás pasó cuatro veces por delante con la bandeja. A la quinta se paró.

–Treinta y dos –dijo–. Los cumplí el martes.

Inés sacó la pluma y corrigió el número. Él miró un rato más.

–¿Y esto quién lo va a leer?

–Los del barco –dijo ella–. Para qué más.`, "<enterarse> saber algo nuevo · <la tinta> líquido para escribir · <el horno> donde se hace el pan · <la bandeja> para llevar platos o pan · <la pluma> instrumento para escribir con tinta"),
        Tenk("Finn tre ting fra tidligere kapitler som kommer tilbake i denne teksten. Hva vet du som Tomás ikke kan vite i den siste replikken?", "For eksempel: døra fra køen i kapittel 1 og den reparerte døra i kapittel 2, saltet som moren savnet, h-en som kostet en familie plassen, og ñ-en fra delen om presentasjoner. Du vet at avisa kommer til å være innom tre hovedsteder i løpet av over femti år, og at noen gir den ut igjen over åtti år senere."),
        `Tre av de tjueseks numrene mangler i boka fra 2021. Inés og Tomás finner du ikke i noen av dem, for dem har vi funnet på. Men alle ñ-ene i de ekte arkene ble satt dit av noen. Vi vet ikke hvem det var.

### Test deg selv

Siste blanding, fra hele boka. Ingen hint.`
      ], oppg: [
        O(1, "Sett avisas reise i riktig rekkefølge: a) Moskva b) skipets vegg c) en bok d) Berlin e) politiet i Frankrike f) arkivet i Paris igjen", "b, e, d, a, f, c."),
        OS(2, "Sett verbet i riktig form.", "Lo colgaban para que todos lo (leer). | Cuando alguien (encontrar) los tres que faltan, lo publicará. | Si la policía no lo (guardar), se habría perdido. | El periódico (ser) enviado a Francia en 1939. | No había nadie que (saber) dónde estaba.", "leyeran | encuentre | hubiera guardado | fue | supiera"),
        ON(3, "Skriv på spansk:", "Avisa ble funnet i Paris. | Hun sa at hun hadde skrevet tre sider. | Hvis du reiste i morgen, hva ville du ta med? | Takket være et arkiv kan vi lese den.", "El periódico fue encontrado en París. / Se encontró el periódico en París. | Dijo que había escrito tres páginas. | Si viajaras mañana, ¿qué llevarías? / Si te fueras mañana, ¿qué te llevarías? | Gracias a un archivo, podemos leerlo."),
        O(4, "Et barnebarn skriver: <«Mi abuelo vino en el Winnipeg. Lo dirigía Neruda y a bordo iba Machado. Eran exactamente 2200.»> Finn tre påstander en historiker ville reagert på, og skriv setningene slik at de holder.", "1) Neruda organiserte reisen, men førte ikke skipet. 2) Dikteren Antonio Machado døde i februar 1939, og brødrene hans kom med et annet skip. 3) Tallet er usikkert. For eksempel: <Mi abuelo vino en el Winnipeg, el barco que organizó Pablo Neruda. Según la fuente, viajaban entre 2000 y 2500 personas. En mi familia se decía que iba Machado, pero sus hermanos llegaron en el Formosa.>"),
        W(5, "<Escribe la silueta de alguien a quien ves a menudo y de quien nadie ha escrito nunca. Veinte líneas, unas 180 palabras. Un objeto, una frase suya, algo que no sabes. Después, decide si se la enseñas.>", "<Conductora de la línea 14, cincuenta y pico años. Lleva un cojín de flores que no es del autobús. Arranca solo cuando se ha sentado la última persona, aunque vaya con retraso, y por eso siempre va con retraso. En invierno abre las puertas antes de llegar a la parada, medio segundo antes, lo justo para que nadie lo denuncie. Un día se me cayeron las monedas al suelo. Dijo: «Ya las barrerá el lunes». Era martes. No sé cómo se llama. Sé que los viernes lleva una bolsa con una barra de pan y que en diciembre pone un reno muy pequeño al lado del volante, mirando hacia fuera, para que vea la carretera. Cuando llueve mucho, para delante de la residencia, donde no hay parada. Nadie le ha pedido nunca que no lo haga. Una vez nos saltamos un semáforo porque estaba contando algo una niña de la primera fila, y ella quería saber el final. Yo también. El perro se salvaba. Se la he enseñado. La leyó en el semáforo largo del puente. «El cojín es de mi madre», dijo, y cerró las puertas.>")
      ] }
    ],
    sam: ["Hva betyr <no, perdón> når du noterer?", "Hvilke fire ledd har et godt svar når du er uenig?", "Hva slags galt svar lurer deg oftest: feil person, for sterkt, sant men ikke sagt, eller motsatt?", "Hva må du finne i en skriveoppgave før du begynner?", "Hvor ser du etter reglene for eksamen det året du skal opp?", "Hvem ville skrevet silhuetten din, og hva ville stått der?"],
    samf: F.svg(640, 322, `<rect x="2" y="2" width="636" height="318" rx="10" fill="none" stroke="var(--ink)" stroke-width="2"/>${[["Antes", ["¿Qué texto? ¿Para quién?", "¿Qué tres cosas piden?", "¿Cuántas palabras?"], "#5d6f78"], ["Leer", ["La línea, no la memoria", "Cuidado con «siempre»", "Si no está: no se dice"], "#0a6a84"], ["Escribir", ["Simple en la cabeza", "Dos pasados, un «aunque»", "Una frase de cuatro palabras"], "#b3541e"], ["Hablar", ["«A ver, déjame pensar»", "Persona, cifra, Noruega", "Devuelve la pregunta"], "#2f6b46"]].map(([h, l, f], i) => { const x = 20 + (i % 2) * 304, y = 18 + Math.floor(i / 2) * 146; return `<rect x="${x}" y="${y}" width="296" height="136" rx="8" fill="${f}" fill-opacity=".14"/><text x="${x + 14}" y="${y + 32}" font-size="22" font-weight="800" fill="var(--ink)">${h}</text>${l.map((t, j) => `<text x="${x + 14}" y="${y + 62 + j * 27}" font-size="18" fill="var(--ink)">${t}</text>`).join("")}`; }).join("")}`, { alt: "Fire felt med råd på spansk: før, lese, skrive og snakke", maks: 640 })
  }]);
}];
