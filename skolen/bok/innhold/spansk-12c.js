/* Spansk VG2, kapittel 2: Tenkte situasjoner og fortid. Tråden: telegrammet som holdt på å stoppe reisen, barnet som ble født om bord, og ryktene. Kildene står i faktatabellen i spansk-12.js.
   Telegrammet er kjent fra Nerudas egen fortelling (ART og UNAL), og det står i teksten. Antonia, Tomás, Inés og familien Ermida er laget til boka. */
BOKER["spansk-12"].mer = [...(BOKER["spansk-12"].mer || []), () => {
  const { ut, gloser, boy, Sam, lapp, tid, les, O, OS, ON, W, Feil, Regel, Tenk, Snakk, Visste, Gjor, Eks, B, Modell, Vend, skip } = BOKER["spansk-12"].verktoy();
  return ut([{
    navn: "Tenkte situasjoner og fortid", laer: ["å danne og bruke konjunktiv i fortid", "å snakke om det som ikke er slik, men kunne vært det", "å si hva som ville ha skjedd hvis noe hadde gått annerledes", "å fordele fortidene i en lang fortelling", "å gjengi hva andre har sagt, spurt om og bedt om"],
    inn: [`En av de mest kjente historiene om *Winnipeg* handler om en reise som nesten ikke ble noe av. Ifølge Pablo Neruda var mange alt klare til å gå om bord da det kom et telegram fra regjeringen i Chile. Avisene hjemme skrev om masseinnvandring. Nå måtte han enten benekte det eller avlyse reisen.

Han gjorde ingen av delene. Han fikk utenriksministeren på telefonen, og etter en krise i regjeringen kom det en ny beskjed: Kjør på.`,
      { f: F.svg(640, 230, `<rect x="120" y="14" width="400" height="200" fill="#f4ead4" stroke="#7d7768" stroke-width="2"/><path d="M120 58H520" stroke="#7d7768" stroke-width="2"/><text x="140" y="44" font-size="22" font-weight="800" fill="#25221c" letter-spacing="3">TELEGRAMA</text><text x="500" y="44" font-size="18" text-anchor="end" fill="#25221c">SANTIAGO</text>${["DESMIENTA LA NOTICIA", "O CANCELE EL VIAJE"].map((t, i) => `<rect x="138" y="${80 + i * 48}" width="364" height="34" fill="#fffdf4"/><text x="150" y="${104 + i * 48}" font-size="21" font-weight="700" fill="#25221c" letter-spacing="1">${t}</text>`).join("")}<circle cx="472" cy="186" r="20" fill="none" stroke="#9c3b2a" stroke-width="3"/><path d="M458 186H486" stroke="#9c3b2a" stroke-width="3"/>`, { alt: "Et telegram fra Santiago med to korte linjer: desmienta la noticia o cancele el viaje", maks: 440 }), t: "Innholdet i telegrammet, kort fortalt. Ordlyden og skjemaet er laget til boka. Begge verbene står i <usted>-form." },
      `Hele dette kapittelet ligger i mellomrommet mellom det som skjedde, og det som kunne ha skjedd. Spansk har egne former for begge.`],
    del: [
      { navn: "Det de ba om den gangen", ferd: ["es12-subjimp"], km: "KM12623", antall: 1, inn: [
        `I kapittel 1 sto det stadig former som <viera>, <fuera> og <llamara>. De heter <imperfecto de subjuntivo> og er konjunktiven i fortid. Du kan dem nesten fra før, for de er laget av en form du har brukt i flere år.`,
        { tab: [["<ellos> i indefinido", "ta bort <-ron>", "sett på <-ra>"], ["<hablaron>", "habla-", "<hablara>"], ["<comieron>", "comie-", "<comiera>"], ["<pidieron>", "pidie-", "<pidiera>"], ["<dijeron>", "dije-", "<dijera>"], ["<fueron>", "fue-", "<fuera>"]], t: "Regelen har ingen unntak. Kan du <ellos>-formen, kan du alle de andre." },
        boy(["hablar", "tener", "decir", "ser"], "subjimperfecto", "<Ser> og <ir> er like her også. Aksenten på <nosotros> må være med: <habláramos, fuéramos>."),
        `### Hovedverbet bestemmer

Konjunktiven retter seg etter tida i hovedsetningen. Det heter **tidsfølge**. Står hovedverbet i nåtid, bruker du presens konjunktiv. Står det i fortid eller i kondisjonalis, bruker du den nye formen.`,
        { tab: [["Hovedsetning", "Leddsetning", "Norsk"], ["<Quiero …>", "<que vengas.>", "Jeg vil at du kommer."], ["<Quería …>", "<que vinieras.>", "Jeg ville at du skulle komme."], ["<Me pidió …>", "<que viniera.>", "Hun ba meg komme."], ["<Me gustaría …>", "<que vinieras.>", "Jeg skulle gjerne ha at du kom."]], t: "Nåtid styrer nåtid. De tre andre styrer fortid." },
        les("La respuesta", "Brev laget til boka. Tomás skrev i kapittel 1. Her skriver moren hans, fra en annen leir", `Señores del comité:

Me han enseñado la carta de mi hijo. Les pedía que, si solo quedaba una plaza, me la dieran a mí. Les ruego que no le hagan caso.

Cuando Tomás tenía seis años, quería que lo dejáramos solo en casa para demostrar que no tenía miedo. Lo dejamos media hora. Cuando volvimos, había encendido todas las luces y estaba en la puerta con una sartén. «No ha pasado nada», dijo. Desde entonces sé cómo miente.

A mí me gustaría que él fuera a Chile. Tiene treinta y un años y un oficio. Yo tengo sesenta y cuatro y un reúma. No sería lógico que eligieran el reúma.

Mi hijo les dijo que yo criticaba su pan. Es verdad. Nunca le dije que era bueno, y quizá ese ha sido mi error. Si ustedes lo ven, quisiera que se lo dijeran de mi parte. Pero que no se lo digan antes de que firme, porque entonces sospechará.

Les saluda,

Antonia Goñi, viuda de Arrieta`, "<hacer caso a alguien> hacer lo que esa persona dice o pide · <demostrar> hacer ver que algo es verdad · <la sartén> steikepanna · <el reúma> enfermedad que da dolor en los huesos · <de mi parte> en mi nombre · <la viuda> mujer a la que se le ha muerto el marido"),
        Tenk("Sammenlign de to brevene. Begge vil at den andre skal få plassen. Hvem av dem argumenterer best, og hvorfor er det så vanskelig for komiteen å si nei?", "Antonia er mest direkte: yrke mot revmatisme. Tomás er listigere, for han later som han ikke vil velge. Komiteen har nå to søkere som begge har gitt fra seg plassen. Den som vil følge ønsket til den ene, må avvise ønsket til den andre. Den enkleste løsningen er å finne to plasser."),
        `### <Como si> og <quisiera>

To uttrykk får alltid denne formen. <Como si> betyr «som om»: <Habla como si fuera el capitán.> Og <quisiera> er den høflige utgaven av <quiero>: <Quisiera un billete para Santiago.> Den bruker du i butikken, på banken og i brev. På norsk sier vi det samme med «jeg skulle gjerne ha».`,
        les("Como si nada", "Mateo Hernández, laget til boka", `Mi abuela Carmen fue al médico y el médico le pidió que dejara el café. También le recomendó que caminara media hora al día y que no se enojara.

Lo escuchó como si le hablaran de otra persona. Le dio las gracias. Al salir, me pidió que la acompañara a la cafetería de enfrente.

–Abuela, te acaba de decir que no lo tomes.

–Me pidió que lo dejara. No me dijo cuándo.

Se tomó uno chico, sin azúcar, mirando la puerta del consultorio como si fuera una serie. Luego caminamos media hora exacta, porque dijo que no quería que el doctor la regañara por todo.

–¿Y lo de no enojarse? –le pregunté.

–Eso depende de ti –dijo–. Le prometí que lo intentaría, con tal de que nadie me hiciera preguntas.`, "<enojarse> enfadarse (en América) · <el consultorio> lugar donde trabaja el médico · <chico> pequeño (en América) · <regañar> decir a alguien, enfadado, que ha hecho algo mal"),
        Regel("Den andre formen", `Alle verb har også en form på <-se>: <tuviese, fuese, hablase>. Den betyr det samme og er mest brukt i skrift i Spania. Du trenger bare å kjenne den igjen. Skriv <-ra>, og hold deg til den i hele teksten.`),
        Feil("Mange skriver <me pidió que voy> eller <quería que vienes>.", "<Me pidió que fuera. Quería que vinieras.> På norsk kan «at jeg skal gå» stå uendret etter «ba». På spansk må leddsetningen følge med bakover."),
        Snakk("Hva ville de at du skulle bli? Fortell hverandre hva tre voksne ønsket for dere da dere var små: <Mi abuelo quería que …>, <Mi madre nos pedía que …>, <A mi profesora le habría gustado que …>. Den som lytter, gjentar det viktigste med <Así que querían que tú …>.")
      ], oppg: [
        OS(1, "Lag <yo>-formen i <imperfecto de subjuntivo> av disse <ellos>-formene.", "estuvieron | hicieron | leyeron | pusieron", "estuviera | hiciera | leyera | pusiera"),
        OS(2, "Flytt setningen til fortid.", "Quiero que me escuches. → Quería que … | Te pido que no grites. → Te pedí que … | Nos recomienda que salgamos pronto. → Nos recomendó que … | Es importante que lo sepan. → Era importante que …", "Quería que me escucharas. | Te pedí que no gritaras. | Nos recomendó que saliéramos pronto. | Era importante que lo supieran."),
        ON(3, "Skriv på spansk:", "Hun ba meg vente. | Jeg skulle gjerne hatt at du var her. | Han snakker som om han visste alt. | Vi ville at de skulle lære spansk.", "Me pidió que esperara. | Me gustaría que estuvieras aquí. | Habla como si lo supiera todo. | Queríamos que aprendieran español."),
        O(4, "Skriv svaret fra komiteen til Antonia på 50–70 ord. Du skal verken love for mye eller avsløre for mye. Bruk <nos pidió que> og <nos gustaría que>.", "For eksempel: <Estimada señora: Hemos leído su carta y la de su hijo, en ese orden. Él nos pidió que la eligiéramos a usted. Usted nos pide que lo elijamos a él. Nos gustaría que se pusieran de acuerdo, pero dudamos que lo consigan. Preséntense los dos el 4 de agosto en Trompeloup, con esta carta. Traigan ropa de abrigo. La sartén no es necesaria.>"),
        W(5, "<Escribe unas 130 palabras sobre algo que alguien te pidió y que no hiciste. Usa al menos cinco formas del imperfecto de subjuntivo y, una vez, «como si».>", "<Mi tío me pidió que regara sus plantas durante dos semanas. Me explicó que no les pusiera demasiada agua y que les hablara, como si fueran personas mayores. Yo quería que confiara en mí, así que apunté todo. El primer día las regué. El segundo también, por si acaso. El tercero me invitaron a la playa, y pensé que una planta que ha sobrevivido a mi tío lo aguanta todo. Cuando volví, solo quedaba viva la más fea. Mi tío no me gritó. Me pidió que la cuidara yo desde entonces. La tengo en la ventana. Le hablo poco, pero la riego. El otro día me preguntó un amigo por qué tenía algo tan feo en casa, y me molestó que lo dijera delante de ella.>")
      ] },
      { navn: "Hvis jeg var deg", ferd: ["es12-hvis"], km: "KM12620 KM12623", antall: 1, inn: [
        `På et skip i fire uker har man god tid til å tenke seg ting. Hva ville du gjort hvis du hadde et hus? Hva ville du spist? Det er slike setninger spansk har den nye formen til.`,
        gloser("hvis"),
        { tab: [["Hva slags «hvis»?", "Etter <si>", "I den andre delen", "Norsk"], ["kan godt skje", "<Si tengo tiempo,>", "<iré.>", "Hvis jeg har tid, går jeg."], ["bare en tanke", "<Si tuviera tiempo,>", "<iría.>", "Hvis jeg hadde tid, ville jeg gått."]], t: "Den andre sier også noe du ikke hører: Jeg har ikke tid." },
        { f: F.svg(640, 220, `<path d="M20 110H200" stroke="var(--ink)" stroke-width="4"/><circle cx="210" cy="110" r="34" fill="#c98a1b"/><text x="210" y="118" font-size="24" font-weight="800" text-anchor="middle" fill="#fff">si</text><path d="M240 92Q300 48 356 48M240 128Q300 172 356 172" fill="none" stroke="var(--ink)" stroke-width="4"/><rect x="356" y="16" width="270" height="64" rx="8" fill="#2f6b46" fill-opacity=".18"/><text x="372" y="44" font-size="20" font-weight="800" fill="var(--ink)">puede pasar</text><text x="372" y="68" font-size="18" fill="var(--ink)">si para, bajo</text><rect x="356" y="140" width="270" height="64" rx="8" fill="#0a6a84" fill-opacity=".18"/><text x="372" y="168" font-size="20" font-weight="800" fill="var(--ink)">solo lo imagino</text><text x="372" y="192" font-size="18" fill="var(--ink)">si parara, bajaría</text><text x="24" y="92" font-size="18" fill="var(--ink)">el autobús</text>`, { alt: "Veikryss: etter si går én vei til noe som kan skje, og én til noe man bare tenker seg", maks: 520 }), t: "Samme ord, to veier. Verbet avgjør hvilken du har tatt." },
        `### To ledd, to former

Oppskriften er fast: <si> + <tuviera>, og så <iría>. Leddene kan bytte plass: <Iría si tuviera tiempo.> Da trengs ikke komma. Det viktigste er hva som ikke går: <Si> og <-ría> skal aldri stå i samme ledd.`,
        Feil("Mange skriver <si tendría dinero, viajaría>, fordi de setter <-ría> i begge leddene.", "<Si tuviera dinero, viajaría.> Sjekk ordet rett etter <si>. Ender det på <-ría>, er det feil."),
        les("Juego de cubierta", "Laget til boka", `A los niños les dijeron que se inventaran un juego que no hiciera ruido. Se sentaron en círculo, detrás de unas cajas. Uno pensaba en algo y los demás tenían que adivinarlo.

–Si fuera un animal, ¿qué sería?

–Una vaca.

–Si fuera una hora del día, ¿cuál sería?

–La hora de comer.

–¿Si fuera un ruido?

–Uno muy bajo, todo el rato.

–¡El barco! –gritó una niña, y todos miraron hacia las cajas por si venía el maestro.

Le tocaba a Julia, que tenía siete años y había hablado poco desde Burdeos.

–Si fuera una comida –preguntaron.

–Estaría fría.

–Si fuera una ropa.

–Me quedaría grande.

–Si fuera un sitio de la casa.

Julia lo pensó mucho.

–Estaría debajo de la cama. Y si alguien lo sacara, habría que volver a meterlo.

No lo adivinó nadie. Ella tampoco quiso decirlo. Pero aquella noche la niña de la litera de arriba bajó la mano en la oscuridad y Julia se la cogió un rato.`, "<adivinar> encontrar la respuesta sin saberla · <todo el rato> sin parar · <tocarle a alguien> ser su turno · <quedar grande> ser demasiado grande para alguien"),
        Tenk("Hva tror du Julia tenkte på? Teksten sier det ikke. Hvilke opplysninger har du, og hva forandrer den siste setningen?", "Flere svar er mulige: koffert, redsel, en far som er borte. Noe som ligger under senga, som er for stort, og som man legger tilbake når det kommer fram, ligner på en hemmelighet eller en sorg. Den siste setningen viser at jenta over har forstått nok uten å ha gjettet riktig."),
        `### Råd med <yo que tú>

Når en venn spør hva hen skal gjøre, trenger du ikke hele setningen. <Yo que tú, esperaría.> <Yo en tu lugar, lo aceptaría.> Begge betyr «hvis jeg var deg», og begge får <condicional>. De er mildere enn <deberías>, for du snakker egentlig om deg selv.`,
        Sam([["Camila", "Mi hermano me pide dinero para una moto."], ["Thiago", "Yo que vos, no se lo daría."], ["Camila", "¿Ni aunque me lo devolviera?"], ["Thiago", "Si te lo devolviera, no sería tu hermano."], ["Camila", "¿Y tú qué harías si te lo pidiera yo?"], ["Thiago", "Te prestaría la bici."]], ["Broren min ber meg om penger til en motorsykkel.", "Hvis jeg var deg, ville jeg ikke gitt ham dem.", "Ikke engang om han betalte tilbake?", "Hvis han betalte deg tilbake, ville han ikke vært broren din.", "Og hva ville du gjort hvis jeg ba deg om det?", "Jeg ville lånt deg sykkelen."], "Thiago sier <vos> for <tú>. Verbene etter <si> og i kondisjonalis er like i Argentina og Spania."),
        les("La ventana de enfrente", "Thiago Ferreyra, laget til boka", `Si viviera en el edificio de enfrente, vería mi ventana. Nunca lo había pensado hasta que el lunes me devolvieron un paquete que habían dejado allí por error.

Subí al quinto. Me abrió un señor con un gato. Mientras buscaba el paquete, miré por la ventana y ahí estaba mi casa, del tamaño de una caja de fósforos.

Se veía la lámpara de mi cuarto. Se veía a mi vieja en la cocina, hablando sola. Si yo no supiera quién es, pensaría que está discutiendo con alguien. Se veía también mi silla, vacía, y por un segundo esperé que entrara yo.

–¿Conoce a los de enfrente? –le pregunté al señor.

–De vista. Hay un pibe que toca la guitarra todas las noches.

–¿Y qué tal toca?

–Si tocara peor, llamaría a la policía. Si tocara mejor, compraría entradas. –Me dio el paquete–. Así está bien. Acompaña.

Esa noche toqué más bajo. Después pensé que a lo mejor no me oía, y volví a tocar como siempre.`, "<la caja de fósforos> caja muy pequeña con cerillas · <mi vieja> mi madre (en Argentina, con cariño) · <el pibe> chico (en Argentina) · <la entrada> (aquí) papel que se compra para ver un concierto · <acompañar> hacer compañía"),
        Regel("Når si betyr «om»", `I <No sé si vendrá> og <Me preguntó si iría> betyr <si> «om», ikke «hvis». Da gjelder ikke regelen, og både <futuro> og <condicional> er greit. Prøv med norsk: Kan du si «om», men ikke «hvis»? Da er det denne.`),
        Snakk("Ta runden med leken fra dekket. Én tenker på noe i rommet, på skolen eller i byen. De andre spør <Si fuera …, ¿qué sería?> og får svar med <Sería …>. Hver gjetning må være en hel setning.")
      ], oppg: [
        OS(1, "Kan det skje (k), eller er det bare en tanke (t)?", "Si llueve, nos quedamos en casa. | Si lloviera dentro, me iría. | Te llamo si hay noticias. | Si los gatos hablaran, pedirían silencio.", "#k | #t | #k | #t"),
        OS(2, "Sett verbene i riktig form.", "Si yo (ser) tú, no lo (firmar). | Si mañana (hacer) sol, iremos a la playa. | ¿Qué (hacer, tú) si te (ofrecer, ellos) el trabajo? No es seguro que lo hagan. | No sé si (venir, ella) el lunes.", "fuera, firmaría | hace | harías, ofrecieran | vendrá / viene"),
        ON(3, "Skriv på spansk:", "Hvis jeg hadde tid, ville jeg lest mer. | Hvis jeg har tid, skal jeg hjelpe deg. | Hvis jeg var deg, ville jeg ventet. | Hva ville du gjort hvis du var usynlig?", "Si tuviera tiempo, leería más. | Si tengo tiempo, te ayudaré. | Yo que tú, esperaría. / Yo en tu lugar, esperaría. / Si fuera tú, esperaría. | ¿Qué harías si fueras invisible?"),
        O(4, "Naboen til Thiago sier <Así está bien. Acompaña.> Oversett hele svaret hans til godt norsk. Forklar så hvorfor han trenger to setninger med <si> for å si noe pent.", "«Spilte han dårligere, ville jeg ringt politiet. Spilte han bedre, ville jeg kjøpt billett. Det er fint som det er. Det er selskap i det.» Han setter opp to ting som ikke er slik, og plasserer Thiago midt imellom. Da slipper han å rose, og det han sier til slutt, virker sant fordi han ikke har overdrevet."),
        W(5, "<Elige un objeto de tu cuarto. Si hablara, ¿qué diría de ti? Escribe unas 130 palabras con al menos seis verbos en condicional y cuatro en imperfecto de subjuntivo.>", "<Si mi silla hablara, no empezaría por mí. Hablaría de la ropa. Diría que lleva dos años debajo de un jersey que no es suyo. Si alguien le preguntara por mis estudios, se callaría un momento, como hacen los buenos amigos. Contaría que me siento de lado, que me balanceo y que una vez, en marzo, estuve una hora entera sin moverme con el teléfono en la mano. No sabría por qué, porque las sillas no ven la pantalla. Si pudiera elegir, preferiría la cocina, donde hay más conversación. Pero, si un día la sacaran a la calle y pasara alguien buscando una silla barata, creo que se haría la rota. Me gustaría pensar eso. Si yo fuera ella, no estaría tan segura.>")
      ] },
      { navn: "Hvis telegrammet hadde vunnet", ferd: ["es12-hvishadde"], km: "KM12620 KM12623", antall: 1, inn: [
        `Det er for sent å gjøre noe med fortida. Nettopp derfor snakker vi så mye om den. Hva om han ikke hadde fått tak i ministeren? Hva om skipet hadde dratt en måned senere, midt inn i krigen?`,
        { tab: [["Når?", "Etter <si>", "I den andre delen"], ["kan ennå skje", "<Si sales ahora,>", "<llegarás.>"], ["bare en tanke", "<Si salieras ahora,>", "<llegarías.>"], ["for sent", "<Si hubieras salido antes,>", "<habrías llegado.>"]], t: "Et hakk bakover for hver linje. Norsk gjør det samme: drar, dro, hadde dratt." },
        { tab: [["", "etter <si>", "i hovedsetningen"], ["<yo>", "<hubiera salido>", "<habría llegado>"], ["<tú>", "<hubieras salido>", "<habrías llegado>"], ["<él, ella>", "<hubiera salido>", "<habría llegado>"], ["<nosotros>", "<hubiéramos salido>", "<habríamos llegado>"], ["<vosotros>", "<hubierais salido>", "<habríais llegado>"], ["<ellos, ellas>", "<hubieran salido>", "<habrían llegado>"]], t: "Partisippet er likt hele veien. Det er bare hjelpeverbet som bøyes." },
        les("El telegrama", "Basert på det Neruda selv fortalte. Andre kilder bekrefter at regjeringen nølte", `Era el verano de 1939. El barco estaba casi listo y muchos pasajeros habían llegado ya al puerto. Entonces Neruda recibió un mensaje de su gobierno: la prensa decía que estaba organizando una inmigración masiva, y le pedían que lo desmintiera o que cancelara el viaje.

Había tres salidas. Podía anunciar que todo había sido un error. Podía dimitir y denunciarlo en público. O podía llenar el barco y salir sin permiso, a ver qué pasaba.

Si hubiera elegido la primera, más de dos mil personas habrían vuelto a los campos. Si hubiera elegido la segunda, los periódicos habrían hablado de él, no de ellas. Con la tercera, quizá los hubieran parado en el primer puerto.

Al final buscó un teléfono. Llamar de Francia a Chile no era fácil en 1939. Si la línea se hubiera cortado, tal vez esta historia habría acabado ahí. Pero habló con el ministro de Relaciones Exteriores, el ministro discutió con el presidente, y el permiso volvió.

Así lo contó él, años después. Es una buena historia, y él lo sabía. Otros cuentan que también fue importante la presión de los partidos en Santiago. Si tuviéramos la grabación de aquella llamada, podríamos comparar.`, "<desmentir> decir que algo no es verdad · <dimitir> dejar un cargo por decisión propia · <denunciar> decir en público que algo es injusto · <cortarse la línea> perderse la llamada · <la presión> intento de hacer que alguien cambie de opinión · <la grabación> sonido guardado"),
        Tenk("Hvorfor står det <si tuviéramos …, podríamos> i den siste setningen, og ikke <si hubiéramos tenido …, habríamos podido>?", "Fordi den handler om nå. Vi har ikke opptaket i dag, og vi kan derfor ikke sammenligne i dag. De andre hvis-setningene handler om sommeren 1939, som er over."),
        `### Følger som varer til nå

Noen ganger er årsaken ferdig, men følgen lever. Da får du <hubiera> i det ene leddet og vanlig <condicional> i det andre: <Si el barco no hubiera salido, mucha gente no estaría aquí.> Ordene <ahora> og <hoy> er gode tegn på at du trenger den blandingen.`,
        { f: F.svg(640, 170, `<path d="M20 92H618" stroke="var(--ink)" stroke-width="3"/><path d="M606 84l14 8-14 8" fill="none" stroke="var(--ink)" stroke-width="3"/><circle cx="130" cy="92" r="11" fill="#b3541e"/><path d="M440 76V108" stroke="var(--ink)" stroke-width="4"/><path d="M130 76Q285 14 440 70" fill="none" stroke="#0a6a84" stroke-width="3" stroke-dasharray="7 6"/><text x="130" y="128" font-size="19" font-weight="800" text-anchor="middle" fill="var(--ink)">si hubiera salido</text><text x="130" y="152" font-size="18" text-anchor="middle" fill="var(--ink)">entonces</text><text x="440" y="128" font-size="19" font-weight="800" text-anchor="middle" fill="var(--ink)">estaría aquí</text><text x="440" y="152" font-size="18" text-anchor="middle" fill="var(--ink)">ahora</text>`, { alt: "Tidslinje med en bue fra fortida, si hubiera salido, til nå, estaría aquí", maks: 540 }), t: "Årsaken ligger i fortida, følgen i dag." },
        les("Con hache", "Laget til boka. I kapittel 1 sto det at en familie ikke fikk bli med på grunn av en h", `Mi padre se llamaba Elías Ermida, sin hache. En la lista del barco pusieron Hermida, con hache. El hombre de la mesa buscó por la E y no lo encontró. Mi padre dijo que mirara por la H. El hombre dijo que, si su apellido fuera con hache, lo sabría.

Era un argumento bastante bueno.

Se quedaron en el muelle mi padre, mi madre y tres maletas. Cuando alguien encontró el error, el barco ya estaba en el mar. Mi madre no le habló en dos días. «Si hubieras dicho que eras con hache, estaríamos comiendo caliente», le decía después, durante años. Él contestaba que él no mentía sobre su ortografía.

Encontraron trabajo en una granja, cerca de allí. Aquel invierno fue el peor, y luego vino la guerra, que también fue el peor. En 1943 se escondieron en casa de un maestro. Yo nací en su cocina.

Lo he pensado muchas veces. Si hubieran subido, mi padre habría trabajado en lo suyo. Mi madre habría visto el Pacífico. Quizá habrían tenido una hija en Santiago, y yo no sería ella.

Me llamo Hortensia. Fue idea de mi padre. Dijo que esta vez no nos la iba a quitar nadie.`, "<el apellido> nombre de familia · <comer caliente> tomar comida recién hecha · <la ortografía> forma correcta de escribir las palabras · <la granja> casa en el campo con animales · <en lo suyo> en su profesión"),
        Tenk("Hva er det ingen skal få ta fra dem «denne gangen»? Og hva svarer fortelleren på spørsmålet om det var uflaks?", "H-en. Navnet Hortensia begynner med en h, og den er stum, slik at man bare ser den når det blir skrevet. Hun svarer ikke direkte. Foreldrene ville hatt det bedre, men da hadde ikke hun vært til. Hun lar begge deler stå."),
        `### Anger og bebreidelser

Du trenger ikke <si> for å angre. <Debería haber llamado.> Jeg burde ha ringt. <Podrías haberme avisado.> Du kunne ha sagt fra. Den siste er en klage forkledd som en mulighet, og spanjoler hører forskjellen. I hovedsetningen kan du også møte <hubiera> der du har lært <habría>: <Si lo hubiera sabido, hubiera venido.> Begge er riktige. Rett etter <si> er <habría> alltid galt.`,
        Vend("De haberlo sabido, …=Hadde jeg visst det, …; Tendría que haberme callado.=Jeg skulle ha tidd stille.; Por poco perdemos el tren.=Vi mistet nesten toget.; Menos mal que viniste.=Heldigvis kom du.; A lo hecho, pecho.=Gjort er gjort.; Ya no tiene remedio.=Det er ikke noe å gjøre med.", "<Por poco> står i presens selv om det er over: <Por poco me caigo ayer.>"),
        Feil("Mange skriver <si habría sabido> og <habría hacido>.", "<Si hubiera sabido. Habría hecho.> Etter <si> kommer <hubiera>. Og sjekk partisippet: <hecho, dicho, visto, puesto, escrito, vuelto, roto, abierto>."),
        Snakk("Finn ett lite valg som har ført til at dere sitter her akkurat nå. Følg kjeden bakover: <Si no hubiera elegido español, no …>, <Si mi madre no hubiera …>. Hvor mange ledd klarer dere før noen må finne på noe?")
      ], oppg: [
        OS(1, "Kan det ennå skje (e), eller er det for sent (s)?", "Si hubieras llamado, te habría abierto. | Si llamas, te abro. | Habríamos ganado si hubieras jugado tú. | Si juegas tú, ganaremos.", "#s | #e | #s | #e"),
        OS(2, "Sett verbene i riktig form.", "Si (salir, nosotros) antes, no habríamos perdido el avión. | Si me lo hubieras pedido, te (ayudar). | Si no hubiera comido tanto, ahora no me (doler) el estómago. | (Deber, tú) haberlo dicho ayer.", "hubiéramos salido | habría ayudado / hubiera ayudado | dolería | Deberías"),
        ON(3, "Skriv på spansk:", "Hvis jeg hadde visst det, ville jeg ha ringt deg. | Hvis du hadde lest brevet, ville du ha forstått alt. | Jeg burde ha sagt sannheten. | Hvis de ikke hadde reist, ville jeg ikke vært her i dag.", "Si lo hubiera sabido, te habría llamado. | Si hubieras leído la carta, lo habrías entendido todo. | Debería haber dicho la verdad. | Si no hubieran viajado, yo no estaría aquí hoy. / Si no se hubieran ido, yo no estaría aquí hoy."),
        O(4, "En venn skriver: <Si habrías venido ayer, hubieras visto a Hugo. Podrías haber avisado. Si yo lo sabía, no habría hacido tanta comida.> Rett det som er galt, og la det som er riktig, stå.", "<Si hubieras venido ayer, hubieras visto a Hugo. Podrías haber avisado. Si yo lo hubiera sabido, no habría hecho tanta comida.> Tre ting er endret: <habrías> etter <si>, <sabía> og <hacido>. <Hubieras visto> i hovedsetningen er riktig og skal stå, og det samme gjelder <podrías haber avisado>."),
        W(5, "<Cuenta en unas 150 palabras una decisión pequeña que cambió mucho (real o inventada). Cuenta primero lo que pasó y después lo que habría pasado. Termina en el presente.>", "<Mi hermana perdió un guante rojo en un autobús. Podría haberlo dejado, era barato. Pero volvió a la parada y esperó cuarenta minutos a que pasara el mismo conductor. Hacía dos grados. A los veinte, llegó una mujer con un perro y se sentó a su lado. Hablaron del frío, del perro y de un curso de buceo. El autobús llegó sin guante. Si lo hubiera encontrado enseguida, se habría ido a casa contenta. No habría apuntado el nombre del curso en la mano, ni se habría mudado a Canarias, ni estaría ahora a treinta metros de profundidad contando meros para la universidad. El otro día le mandé unos guantes rojos. Me contestó que allí no hacen falta. Yo ya lo sabía. Pero si no se los hubiera mandado, me habría quedado yo esperando en la parada.>")
      ] },
      { navn: "Fortidene samarbeider", ferd: ["es12-fortider"], km: "KM12620 KM12622", antall: 1, inn: [
        `Tidlig i august, trolig den sjette, ble det født et barn om bord. Foreldrene, Soledad og Eloy, ville kalle henne América, fordi de skulle dit. Kapteinen ba dem gi henne også navnet til kona hans, Agnes, som var død. Slik ble hun Agnes América Winnipeg, og slik fortalte hun det selv sytti år senere.`,
        `For å fortelle dette på spansk trenger du tre fortider. De har hver sin jobb, og ingen av dem kan gjøre jobben til de andre.`,
        { tab: [["Tid", "Jobben", "Eksempel"], ["<imperfecto>", "kulissene: hvordan det var", "<Era agosto y el barco estaba lleno.>"], ["<indefinido>", "handlingen: det som skjer", "<Nació una niña.>"], ["<pluscuamperfecto>", "tilbakeblikket: det som alt var skjedd", "<Los padres habían elegido un nombre.>"]], t: "Tenk på en film. Kulissene står stille, handlingen går, tilbakeblikket forklarer." },
        { f: F.svg(640, 190, `<path d="M20 104H618" stroke="var(--ink)" stroke-width="3"/><path d="M606 96l14 8-14 8" fill="none" stroke="var(--ink)" stroke-width="3"/><rect x="230" y="92" width="300" height="24" rx="12" fill="#0a6a84" fill-opacity=".45"/><circle cx="110" cy="104" r="11" fill="#c98a1b"/><circle cx="340" cy="104" r="11" fill="#b3541e"/><circle cx="450" cy="104" r="11" fill="#b3541e"/><text x="110" y="76" font-size="19" font-weight="800" text-anchor="middle" fill="var(--ink)">habían elegido</text><text x="340" y="76" font-size="19" font-weight="800" text-anchor="middle" fill="var(--ink)">nació</text><text x="450" y="76" font-size="19" font-weight="800" text-anchor="middle" fill="var(--ink)">pidió</text><text x="380" y="146" font-size="19" font-weight="800" text-anchor="middle" fill="var(--ink)">era agosto</text><text x="110" y="146" font-size="18" text-anchor="middle" fill="var(--ink)">antes</text>`, { alt: "Tidslinje: habían elegido ligger lengst til venstre, era agosto er en lang stripe, nació og pidió er punkter på stripa", maks: 560 }), t: "Stripa er bakgrunnen. Punktene er hendelsene. Det gule punktet ligger før dem alle." },
        gloser("fortid"),
        les("Una pasajera más", "Basert på det Agnes América fortalte til nyhetsbyrået AFP i 2009. Det som er usikkert, er sagt med «quizá»", `El barco había salido de Francia hacía pocos días. Todavía no estaba organizado nada: la gente buscaba su litera, su plato, a su marido. Soledad Bollada buscaba sobre todo un poco de silencio, porque estaba a punto de dar a luz.

La niña nació en agosto, quizá el día 6, entre Europa y América. Ni los padres ni nadie sabía muy bien de dónde era. ¿De Francia, que era la bandera del barco? ¿De España, que ya no los quería? ¿De Chile, que aún no los había visto?

Los padres habían pensado en un nombre antes de que naciera: América. Entonces el capitán pidió un favor. Había perdido a su mujer, que se llamaba Agnes, y quería que la niña llevara su nombre. Ellos aceptaron. De tercer nombre le pusieron Winnipeg.

Cuando llegaron a Valparaíso, Agnes América tenía unas cuatro semanas. No recordaba nada, y quizá por eso contó la historia toda la vida: se la habían contado a ella tantas veces que ya era suya.`, "<dar a luz> tener un hijo · <la bandera> tela con los colores de un país · <aceptar> decir que sí"),
        Tenk("Finn tre verb i <pluscuamperfecto>. Hva ville skjedd med rekkefølgen om du byttet dem ut med <indefinido>?", "For eksempel <había salido>, <habían pensado>, <había perdido>. Med <indefinido> ville det sett ut som om skipet dro mens de lette etter køya, at foreldrene først begynte å tenke på navn etter fødselen, og at kapteinen mistet kona om bord. Tida forteller leseren hva som kom først."),
        `### Verb som skifter betydning

Noen verb betyr én ting som tilstand og noe annet som hendelse. <Sabía> er å vite, <supe> er å få vite. <Conocía> er å kjenne, <conocí> er å bli kjent med. <No quería> er å ikke ha lyst, <no quiso> er å nekte. <Tenía> er å ha, <tuve> er ofte å få: <Tuve una idea.>`,
        { rad: [{ f: lapp("Cuando llegué,", ["Ana se iba.", "Ana se fue.", "Ana se había ido."], { b: 300 }), t: "Spansk" }, { f: lapp("Da jeg kom,", ["var Ana på vei ut.", "gikk Ana.", "var Ana gått."], { b: 300, farge: "#eaf1f3" }), t: "Norsk" }], t: "Tre tider, tre kvelder. Bare i den første rakk dere å si hei, og kanskje ikke engang da." },
        Modell([["Hacía calor en Bogotá, cosa rara, y las ventanas estaban abiertas.", "Kulisser: to imperfecto. Ingenting har skjedd ennå."], ["A las nueve y diez se apagó todo.", "Første hendelse. Et klokkeslett og indefinido setter fortellingen i gang."], ["Yo había dejado el arroz en el fuego y no me acordaba.", "Tilbakeblikk: riset sto der før strømmen gikk."], ["Salí al pasillo. Los vecinos ya estaban allí, con velas.", "Hendelse, så kulisser igjen."], ["Una señora a la que solo conocía del ascensor me preguntó si quería sopa.", "Conocía er tilstand. Preguntó er hendelse. Quería står i gjengitt tale."], ["Supe su nombre aquella noche, después de seis años.", "Supe: jeg fikk vite. Med sabía ville hun visst det hele tida."], ["Cuando volvió la luz, nadie se movió.", "To indefinido på rad: først det ene, så det andre."]], "<«El apagón»>, Camila Rojas, laget til boka. Les venstre spalte alene først."),
        Eks("Sett riktig tid: «Jeg sov da telefonen ringte. Jeg hadde glemt å slå den av.»", "**Jeg sov:** varer, er bakgrunn. <Dormía>, eller <estaba durmiendo>.", "**da telefonen ringte:** bryter inn. <cuando sonó el teléfono>.", "**Jeg hadde glemt:** før alt det andre. <Se me había olvidado> eller <había olvidado>.", "<Dormía cuando sonó el teléfono. Había olvidado apagarlo.>"),
        Feil("Mange skriver hele fortellingen i <indefinido>: <Fue de noche y el mar estuvo tranquilo.>", "<Era de noche y el mar estaba tranquilo.> Spør for hvert verb: Kan jeg filme at det begynner og slutter? Hvis ikke, er det som regel <imperfecto>."),
        Regel("Framtid sett fra fortida", `Når fortelleren vet mer enn personene, bruker spansk <condicional> eller <iba a>: <No sabían que la guerra empezaría en un mes.> <Aquella niña iba a contar la historia toda su vida.>`),
        Snakk("Fortell om en gang dere var redde, men i feil rekkefølge: Begynn med det som skjedde, gå så tilbake med <había …>, og beskriv til slutt hvordan det så ut med <era>, <estaba> og <había>. Den andre forteller den på nytt i riktig rekkefølge.")
      ], oppg: [
        OS(1, "Kulisse (k), hendelse (h) eller tilbakeblikk (t)?", "El puerto estaba vacío. | Alguien gritó mi nombre. | Yo había perdido el billete. | Llovía un poco.", "#k | #h | #t | #k"),
        OS(2, "Sett verbene i riktig fortid.", "Cuando (llegar, yo) a la estación, el tren ya (salir). | (Ser) las tres y no (haber) nadie en la calle. | Ayer (conocer, yo) a la directora: nos presentó Lucía. | Mientras (cocinar, ella), se fue la luz.", "llegué, había salido | Eran, había | conocí | cocinaba"),
        ON(3, "Skriv på spansk:", "Det var natt, og alle sov. | Plutselig åpnet noen døra. | De hadde allerede spist da vi kom. | Jeg fikk vite det på mandag.", "Era de noche y todos dormían. | De repente alguien abrió la puerta. | Ya habían comido cuando llegamos. / Ya habían cenado cuando llegamos. | Lo supe el lunes."),
        O(4, "Skriv om så teksten får dybde: <Llegué al hotel. Estuve cansado. Abrí la maleta. La maleta fue de otra persona. Alguien se equivocó en el aeropuerto.> Forklar de tre endringene.", "<Llegué al hotel. Estaba cansado. Abrí la maleta. La maleta era de otra persona. Alguien se había equivocado en el aeropuerto.> <Estaba> og <era> er tilstander, altså bakgrunn. <Se había equivocado> skjedde før han kom til hotellet, og derfor trengs tilbakeblikket."),
        W(5, "<Cuenta un nacimiento, una llegada o una mudanza en unas 150 palabras. Usa las tres formas del pasado y el verbo «saber» dos veces con dos significados diferentes.>", "<El piso nuevo olía a pintura. Era enero, no había cortinas y desde la calle se nos veía comer pizza en el suelo. Mis padres se habían separado en verano, pero nadie había usado todavía esa palabra. Yo sabía que aquello era provisional, porque mi padre había dicho «de momento» siete veces. Esa noche busqué el cargador en una caja y encontré un plato azul. Era de la otra casa. Alguien lo había envuelto en un jersey de mi madre, con mucho cuidado. Se lo enseñé a mi padre. Él lo miró, lo lavó, aunque estaba limpio, y lo puso en el armario vacío. Entonces supe que nos quedábamos. Al día siguiente compramos cinco platos más. Eran blancos. El azul se ha roto hace poco, y todavía no se lo he dicho a nadie.>")
      ] },
      { navn: "Hun sa at han sa", ferd: ["es12-sagt"], km: "KM12620 KM12623", antall: 1, inn: [
        `Det finnes ikke lydopptak fra *Winnipeg*. Alt vi vet om hva folk sa, har gått gjennom minst ett menneske først. Da trenger språket en måte å merke det på: Dette er ikke mine ord, og det er ikke nå.`,
        { tab: [["Ordrett", "Gjengitt", "Hva skjedde?"], ["«<Estoy bien.>»", "<Dijo que estaba bien.>", "nåtid → imperfecto"], ["«<He perdido la llave.>»", "<Dijo que había perdido la llave.>", "fortid → pluscuamperfecto"], ["«<Volveré.>»", "<Dijo que volvería.>", "framtid → condicional"], ["«<Espera.>»", "<Me dijo que esperara.>", "beskjed → konjunktiv i fortid"]], t: "Tidene går ett hakk bakover, akkurat som på norsk. Den siste linja er den norske elever oftest bommer på." },
        `### Spørsmål

Et spørsmål som kan besvares med ja eller nei, får <si>: <¿Tienes hambre?> blir <Me preguntó si tenía hambre.> Har det et spørreord, beholder du det, med aksent: <¿Dónde vives?> blir <Me preguntó dónde vivía.> Spørretegnene forsvinner.`,
        les("El rumor", "Laget til boka", `El martes por la mañana, un marinero le dijo a un carpintero que, si todo iba bien, pararían unas horas en una isla para cargar agua.

El carpintero le contó a su mujer que iban a parar en una isla. Ella le preguntó si se podía bajar. Él respondió que no lo sabía.

La mujer comentó en la cocina que, según la tripulación, no los dejarían bajar. Alguien quiso saber por qué. Una señora de Bilbao sugirió que quizá hubiera una enfermedad.

A mediodía, un estudiante aseguró que había peste en el Caribe. Otro negó que fuera peste y dijo que era el gobierno francés, que se había arrepentido.

Por la tarde, un hombre muy serio reunió a su familia y les pidió que no deshicieran las maletas. Les explicó que el barco daba la vuelta.

A las ocho, el carpintero encontró al marinero y le preguntó, pálido, si era verdad que volvían a Francia.

–¿Quién te ha dicho eso? –preguntó el marinero.

–Me han dicho que lo habías dicho tú.`, "<el marinero> persona que trabaja en un barco · <la tripulación> todos los que trabajan en el barco · <la peste> enfermedad muy grave · <deshacer la maleta> sacar la ropa · <dar la vuelta> volver por el mismo camino · <pálido> sin color en la cara"),
        Tenk("I hvilket ledd blir ryktet usant? Ingen lyver. Hva er det de gjør?", "Alt i andre ledd forsvinner <si todo iba bien>. I tredje ledd blir «jeg vet ikke» til «ifølge mannskapet får vi ikke gå i land». Derfra søker alle etter en grunn. De utelater forbehold, gjør et «vet ikke» til et «nei» og fyller hull. Det er nok."),
        `### Beskjeder i fortid

<Dijo que> + indikativ er en opplysning. <Dijo que> + konjunktiv er en beskjed. Du kjenner forskjellen fra kapittel 1, og nå ligger alt i fortid: <Dijo que venía> (at hun kom) og <Dijo que viniera> (at jeg skulle komme). Med <pedir>, <rogar> og <ordenar> er det alltid konjunktiv.`,
        { tab: [["Da det ble sagt", "Når det blir gjengitt"], ["<hoy>", "<aquel día>"], ["<mañana>", "<al día siguiente>"], ["<ayer>", "<el día anterior>"], ["<esta noche>", "<aquella noche>"], ["<aquí>", "<allí>"], ["<este barco>", "<aquel barco>"], ["<mi litera>", "<su litera>"]], t: "Også tid, sted og eier må flyttes, ellers står «i morgen» igjen i en fortelling fra 1939." },
        `### Hvem har det egentlig fra hvem?

På nettet finnes en fortelling om en gravid kvinne som først ikke fikk bli med *Winnipeg*, fordi fødselen var for nær. Hun skal ha truet med å hoppe i sjøen, og da slapp de henne om bord. Det er en sterk historie. Vi har funnet den ett sted, i en minnefortelling, og ikke hos noen historiker. Skal den fortelles, må verbene vise det.`,
        { tab: [["Hvor sikker er du?", "Slik skriver du"], ["kilden sier det selv", "<Agnes contó que el capitán había pedido el nombre.>"], ["andre har gjengitt det", "<Según un testimonio, la mujer amenazó con tirarse al agua.>"], ["ingen vet", "<Se dice que amenazó con tirarse al agua.>"], ["du tviler", "<Habría amenazado con tirarse al agua.>"]], t: "Nederst: <condicional compuesto> i avisspråk betyr «skal ha», altså noe som ikke er bekreftet." },
        Sam([["Lucía", "Ha llamado Hugo."], ["Amina", "¿Qué dijo?"], ["Lucía", "Que estaba bien y que había hecho amigos."], ["Amina", "¿Y tu madre?"], ["Lucía", "Le preguntó si comía. Él dijo que sí."], ["Amina", "¿Y luego?"], ["Lucía", "Ella le pidió que le dijera qué."]], ["Hugo har ringt.", "Hva sa han?", "At han hadde det bra, og at han hadde fått venner.", "Og moren din?", "Hun spurte om han spiste. Han sa ja.", "Og så?", "Hun ba ham si hva."], "Tre meldinger, ett spørsmål og én beskjed."),
        les("La versión de mi abuelo", "Camila Rojas, laget til boka", `Mi abuelo me contó que había conocido a mi abuela en un baile. Me dijo que ella llevaba un vestido verde y que él no sabía bailar.

Mi abuela me contó que se habían conocido en una fila del banco. Me aseguró que nunca había tenido un vestido verde y que él, en cambio, bailaba muy bien.

Le pregunté a mi abuelo por qué había mentido. Me contestó que no mentía. Me explicó que en la fila del banco no le había dicho nada, por vergüenza, y que había decidido que la próxima vez sería en un baile. Hubo un baile. Ella no fue.

–Entonces, ¿cuándo se conocieron?

–En la fila –admitió–. Pero durante cuatro meses yo la estuve esperando en aquel baile.

Le pregunté a mi abuela si lo sabía. Me dijo que por supuesto. Me pidió que no se lo dijera.

Lo del vestido verde no me lo ha explicado nadie.`, "<la fila> cola · <la vergüenza> lo que se siente cuando uno es tímido · <admitir> aceptar que algo es verdad · <por supuesto> claro que sí"),
        Vend("explicó que=forklarte at; negó que + konjunktiv=benektet at; admitió que=innrømmet at; aseguró que=forsikret at; insistió en que=holdt fast ved at; quiso saber si=ville vite om; contestó que=svarte at; advirtió que=advarte om at", "Bytt ut annethvert <dijo>. <Negó que> får konjunktiv, for påstanden blir avvist."),
        Feil("Mange skriver <me dijo que voy> når de mener «ba meg gå», og <me preguntó que si>.", "<Me dijo que fuera. Me preguntó si iba.> I tale hører du <me preguntó que si>, men i skrift er <si> nok."),
        Snakk("Tre og tre. Den første forteller noe sant på 30 sekunder. Den andre gjengir det for den tredje, med <dijo que>, <preguntó si> og <le pidieron que>. Den tredje forteller det tilbake til den første. Hvilke forbehold forsvant?")
      ], oppg: [
        OS(1, "Opplysning (o), spørsmål (s) eller beskjed (b)?", "Me dijo que tenía frío. | Me dijo que cerrara la ventana. | Me preguntó si tenía frío. | Nos pidió que habláramos más bajo.", "#o | #b | #s | #b"),
        OS(2, "Gjengi det som ble sagt. Begynn med verbet i parentes.", "«Estoy cansada.» (Dijo que …) | «¿Dónde está el pan?» (Me preguntó …) | «No abras la puerta.» (Me pidió que …) | «Mañana llegaremos.» (El capitán dijo que …)", "Dijo que estaba cansada. | Me preguntó dónde estaba el pan. | Me pidió que no abriera la puerta. | El capitán dijo que llegarían al día siguiente."),
        ON(3, "Skriv på spansk:", "Han sa at han hadde mistet nøkkelen. | Hun spurte meg om jeg var sulten. | De ba oss vente utenfor. | Hun lovet at hun skulle skrive.", "Dijo que había perdido la llave. | Me preguntó si tenía hambre. | Nos pidieron que esperáramos fuera. | Prometió que escribiría."),
        O(4, "Gjør om den siste delen av «El rumor» (fra klokka åtte) til en melding carpinteroen sender kona si, uten direkte tale. 40–60 ord.", "For eksempel: <He encontrado al marinero. Le he preguntado si era verdad que volvíamos a Francia. Me preguntó quién me había dicho eso, y yo le contesté que me habían dicho que lo había dicho él. Se rio tanto que tuvo que sentarse. Dice que deshagamos las maletas y que no hable más con nadie.>"),
        W(5, "<Una persona cuenta una historia familiar y otra la corrige. Escribe unas 150 palabras, con las dos versiones en estilo indirecto y sin decir quién tiene razón.>", "<Mi padre cuenta que aprendió a nadar porque su hermano lo tiró al río. Dice que gritó, que tragó agua y que salió solo. Mi tío dice que no lo tiró nadie. Según él, mi padre se cayó por mirar a una chica y fue él, mi tío, quien se metió a buscarlo con los zapatos puestos. Le pregunté a mi padre si era verdad. Me contestó que su hermano siempre quería que le dieran las gracias. Le pregunté a mi tío por qué mi padre no lo contaba así. Me explicó que eran unos zapatos nuevos, que la madre le había preguntado qué había pasado y que mi padre había prometido decírselo. «Le pedí que lo contara», me dijo. «Han pasado cuarenta y dos años. Todavía estoy esperando.»>")
      ] },
      { navn: "Pan, sal og en dør", km: "KM12620 KM12622 KM12623", inn: [
        `*Winnipeg* krysset Atlanteren, stanset ved Guadeloupe og gikk gjennom Panamakanalen. Da passasjerene kom ut på den andre siden, lå et nytt hav foran dem, og Chile lå rett sørover. Noen var begynt å kjenne hverandre. Andre var begynt å gå hverandre på nervene. Og i kjøkkenet ble det bakt hver natt.`,
        les("El pan de a bordo", "Laget til boka. At passasjerene arbeidet i kjøkkenet, er ekte", `Inés no podía dormir, así que siguió el olor. Eran las cuatro de la madrugada. En la cocina había un hombre con harina hasta los codos. Lo reconoció por la voz, porque en la cola del puerto casi no se había atrevido a mirarlo.

–Usted quería una puerta –dijo.

–Y usted preguntaba si nos darían plaza.

Se llamaba Tomás. Le contó que había escrito una carta para que le dieran el sitio a su madre y que su madre había escrito otra para que se lo dieran a él. El comité, al parecer, se había cansado de leer.

–¿Está aquí?

–En la litera cuarenta. Ayer le llevé el primer pan que hacía en siete meses. Le pedí que me dijera la verdad.

–¿Y?

–Me dijo que le faltaba sal.

Inés se rio, y él también, aunque le brillaban los ojos.

–Si me hubiera dicho que estaba bueno –dijo–, me habría tirado al agua.

Al volver, Inés pasó por delante de la puerta del fondo, la que no cerraba. Ahora cerraba. Alguien había cambiado la bisagra y había dejado una nota: «Arreglada. Prueben».

Inés la cerró despacio. Esperó un momento. Luego llamó.`, "<el olor> lo que se nota con la nariz · <la madrugada> horas entre la medianoche y el amanecer · <la harina> polvo blanco para hacer pan · <el codo> parte del brazo que se dobla · <brillar> dar luz · <la bisagra> hengslet"),
        Tenk("Les «La cola» i kapittel 1 om igjen. Hva ønsket mannen seg? Hvem oppfyller ønsket, og på hvilken måte?", "Han ville lukke ei dør, og at noen banket på. Nå er døra i orden, kanskje fordi han selv eller en annen har reparert den. Inés lukker den og banker, selv om hun står på utsiden av et rom der det kanskje ikke er noen. Hun gjør den delen av ønsket som trenger et annet menneske."),
        { f: F.kart("verden", { utsnitt: [-42, -105, 56, 22], farg: { CL: "gronn", FR: "bla" }, linje: [{ p: [[45.2, -1], [40, -20], [16.2, -61.5], [11, -79], [9, -79.8], [3, -81], [-8, -81], [-18.5, -71], [-33, -72.2]], farge: "oransje" }], punkt: [["Trompeloup", 45.2, -0.8, "bla", "v"], ["Guadeloupe", 16.2, -61.5, "oransje", "h"], ["Panamá", 9, -79.6, "oransje", "v"], ["Arica", -18.5, -70.3, "gronn", "h"], ["Valparaíso", -33, -71.6, "gronn", "h"]], maks: 500, alt: "Kart over ruta fra Trompeloup i Frankrike over Atlanteren til Guadeloupe, gjennom Panamakanalen og sørover til Arica og Valparaíso" }), t: "Ruta i grove trekk, tegnet etter stedene som er nevnt i kildene. Linja er ikke målt." },
        `### Tre fortellinger på vent

Fram til nå har du møtt tre slags opplysninger om reisen: det som kan dokumenteres, det noen har fortalt, og det som er laget til boka. Spansk lar deg vise forskjellen i hvert eneste verb. Det er derfor tidene fortjener et helt kapittel.`,
        { tab: [["Hva vil du si?", "Form", "Eksempel"], ["hvordan det var", "imperfecto", "<Eran las cuatro.>"], ["hva som skjedde", "indefinido", "<Inés llamó.>"], ["hva som var skjedd før", "pluscuamperfecto", "<Habían escrito dos cartas.>"], ["hva noen ba om", "subj. imperfecto", "<Le pedí que me dijera la verdad.>"], ["hva du ville gjort", "subj. + condicional", "<Si pudiera, iría.>"], ["hva som kunne skjedd", "hubiera + habría", "<Si hubiera mentido, me habría tirado.>"]], t: "Seks former og ett skip." },
        `### Skriv den selv: en fortelling med fire tider

På eksamen kan du bli bedt om å fortelle. Sensor ser etter at tidene styrer leseren. Bruk denne rekkefølgen som kladd: 1) To setninger i <imperfecto>. 2) Noe skjer, i <indefinido>. 3) Ett tilbakeblikk med <había>. 4) Én replikk i gjengitt tale. 5) En slutt som ikke forklarer.`,
        { tab: [["Et middels svar", "Et godt svar"], ["<Ayer fui a casa de mi abuelo. Mi abuelo estuvo en el jardín. Me dijo que tuvo un perro antes. El perro fue muy bueno. Yo estuve triste.>", "<Mi abuelo estaba en el jardín, hablando con alguien. Me acerqué. No había nadie. «Le decía que entrara», me explicó. El perro había muerto en marzo.>"]], t: "Samme hendelse, omtrent like mange ord. Det venstre svaret er forståelig, men alle verbene er hendelser, og følelsen blir fortalt. Det høyre lar tidene gjøre arbeidet." },
        Snakk("Hvem reparerte døra? Lag hver deres forklaring på fire setninger, med minst én <había> og én <para que>. Gruppa velger den som passer best med teksten, og begrunner valget med et sitat."),
        `### Test deg selv

Alt fra kapittelet, blandet. Spør for hver setning: Er det sant, tenkt, for sent eller gjengitt?`
      ], oppg: [
        OS(1, "Sant (s), tenkt (t), for sent å endre (f) eller gjengitt (g)?", "Si pudiera, dormiría. | Se durmió a las cuatro. | Dijo que no podía dormir. | Si hubiera dormido, no la habría conocido.", "#t | #s | #g | #f"),
        OS(2, "Sett verbet i riktig form.", "Me pidió que no (decir) nada. | Si yo (ser) rica, compraría un barco. | Cuando llegó el médico, la niña ya (nacer). | Si me lo (preguntar, tú) ayer, te lo habría dicho. | (Ser) de noche y nadie (hablar).", "dijera | fuera | había nacido | hubieras preguntado | Era, hablaba"),
        ON(3, "Skriv på spansk:", "Hun spurte om det var plass. | Jeg ville at de skulle høre på meg. | Hvis jeg hadde en båt, ville jeg reist til Chile. | Vi burde ha dratt tidligere. | Mannen hadde reparert døra.", "Preguntó si había sitio. | Quería que me escucharan. | Si tuviera un barco, viajaría a Chile. / Si tuviera un barco, iría a Chile. | Deberíamos haber salido antes. | El hombre había arreglado la puerta."),
        O(4, "Rett de fem feilene: <Cuando llegué a casa, mi madre ya salió. Me dejó una nota. Decía que voy a comprar leche. Si habría visto la nota antes, la habría comprado. Me gustaría que mi madre usa el teléfono, como si fue del siglo XXI.>", "<Cuando llegué a casa, mi madre ya había salido. Me había dejado una nota. Decía que fuera a comprar leche. Si hubiera visto la nota antes, la habría comprado. Me gustaría que mi madre usara el teléfono, como si fuera del siglo XXI.> Setning to er riktig også med <dejó>, men tilbakeblikket er bedre. De fem sikre feilene er <salió, voy, habría visto, usa, fue>."),
        W(5, "<Escribe un relato de unas 200 palabras que empiece con «Eran las cuatro de la madrugada» y que termine con una puerta. Sigue el esquema de cinco pasos.>", "<Eran las cuatro de la madrugada y en la estación de autobuses de Zaragoza solo funcionaba una máquina de café. Yo llevaba una caja de cartón en las rodillas. Un vigilante se acercó y me preguntó qué había dentro. Le dije que nada que se rompiera. Me pidió que la abriera. Había una radio, tres pares de gafas y una zapatilla. Mi tía había muerto el jueves, y en la residencia me habían dado la caja con una hoja para firmar. El vigilante miró la zapatilla mucho rato. Me preguntó si solo había una. Le contesté que eso ponía en la hoja: una. Se fue sin decir nada. Pensé que había terminado su turno. A las cinco menos diez volvió, me dio un café que yo no había pedido y se sentó. Me contó que en los hoteles, los hospitales y las estaciones siempre aparece la otra, aunque a veces tarde semanas. «Si fuera usted, llamaría el lunes», me dijo. Luego anunciaron mi autobús. Él llevó la caja hasta el andén, la dejó en el asiento de al lado del mío, le puso el cinturón y cerró la puerta.>")
      ] }
    ],
    sam: ["Lag <imperfecto de subjuntivo> av et verb du velger, og forklar de tre trinnene.", "Si tre setninger med «hvis» om det samme: mulig, tenkt og for sent.", "Hvorfor kan <si> og <-ría> ikke stå sammen?", "Fortell om Agnes América på spansk med tre fortider.", "Gjengi en beskjed du har fått i dag.", "Hva vet vi sikkert om telegrammet, og hvem har vi det fra?"],
    samf: F.svg(640, 290, `<rect x="2" y="2" width="636" height="286" rx="10" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="320" y="36" font-size="21" font-weight="800" text-anchor="middle" fill="var(--ink)">Si … : ett hakk bakover for hver linje</text>${[["#2f6b46", "puede pasar", "Si tengo tiempo,", "iré."], ["#0a6a84", "solo lo imagino", "Si tuviera tiempo,", "iría."], ["#b3541e", "ya es tarde", "Si hubiera tenido tiempo,", "habría ido."]].map(([c, a, b, d], i) => `<rect x="20" y="${56 + i * 74}" width="600" height="62" rx="8" fill="${c}" fill-opacity=".16"/><rect x="20" y="${56 + i * 74}" width="10" height="62" fill="${c}"/><text x="44" y="${94 + i * 74}" font-size="19" font-weight="800" fill="var(--ink)">${a}</text><text x="232" y="${94 + i * 74}" font-size="20" fill="var(--ink)">${b}</text><text x="490" y="${94 + i * 74}" font-size="20" fill="var(--ink)">${d}</text>`).join("")}`, { alt: "Tre linjer: Si tengo tiempo, iré. Si tuviera tiempo, iría. Si hubiera tenido tiempo, habría ido", maks: 640 })
  }]);
}];
