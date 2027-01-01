/* Spansk 11, kapittel 2: Framtid, ønsker og høflighet (uke 2, 6. til 12. juli, og mandag 13. juli) */
BOKER["spansk-11"].mer = [...(BOKER["spansk-11"].mer || []), () => {
  const V = BOKER["spansk-11"].verktoy(), { ut, q, gloser, boy, Sam, nota, oppslag, tid, les, O, OS, ON, W, Feil, Regel, Tenk, Snakk, Visste, Gjor, Eks, B } = V;
  const lag = (l, t) => { const b = 600 / l.length, h = 96; return { f: F.svg(620, h, l.map(([a, c, f], i) => `<rect x="${10 + i * b + 4}" y="8" width="${b - 8}" height="${h - 16}" rx="10" fill="${f}"/><text x="${10 + i * b + b / 2}" y="44" font-size="${Math.min(24, Math.floor((b - 24) / a.length / .57))}" font-weight="700" text-anchor="middle" fill="#fff">${q(a)}</text><text x="${10 + i * b + b / 2}" y="71" font-size="17" text-anchor="middle" fill="#fff">${q(c)}</text>`).join(""), { alt: l.map(x => x[0] + ": " + x[1]).join(", "), maks: 620 }), t }; };
  return ut([{
    navn: "Framtid, ønsker og høflighet", laer: ["å snakke om framtida og gjette om nåtida med futuro", "å gi råd, be om noe og drømme med condicional", "å lage planer og regler med si", "å fortelle hva som alt hadde skjedd"],
    inn: [`Uke to. Alle har funnet sin plass ved bordet og holder seg til den, slik folk gjør. Kaffetrakteren står på til klokka ett. Ingen vet hvem de skal takke.

Til nå har du snakket om det som er, og det som var. Nå kommer det som *skal* skje, det som *ville* skjedd, og det som alt *hadde* skjedd da du kom for sent. Det er tre former, og to av dem deler stamme. Lærer du den ene ordentlig, får du nesten den andre gratis.`, lag([["había ido", "hadde dratt", "#7a5230"], ["fui", "dro", "#a5532c"], ["voy", "drar", "#4a7a3c"], ["iré", "skal dra", "#256d85"], ["iría", "ville dra", "#5b4a86"]], "Kapitlet på én linje: fra lengst tilbake til det som bare er tenkt.")],
    del: [
      { navn: "Framtid og gjetninger", ferd: ["es11-futuro"], km: "KM12620 KM12623", antall: 1, inn: [
        gloser("framtid"),
        `<Futuro> lages på den enkleste måten spansk har: Du tar **hele** infinitiven og henger på en endelse. Det er samme endelser for <-ar>, <-er> og <-ir>, og alle unntatt <nosotros> har aksent.`,
        boy(["hablar", "comer", "ir", "tener", "hacer"], "futuro", "De to siste har kort stamme. Endelsene er de samme."),
        { tab: [["Hva skjer med stammen", "Verbene"], ["får en d", "<tendré, pondré, vendré, saldré, valdré>"], ["mister en e", "<podré, sabré, habré, querré, cabré>"], ["blir helt kort", "<haré, diré>"]], t: "Tolv verb. Det finnes ikke flere vanlige, bortsett fra de som er laget av disse, som <mantendré>." },
        les("Predicciones desde el patio", "Irenes blogg, onsdag 8. juli. Hun skriver chilensk spansk med norsk humor.", `Hoy le pregunté a toda la casa por el futuro. Nadie lo conoce, pero todos tienen una opinión.

**Lucía** dice que España ganará el Mundial. «Lo sé», dice, y no acepta preguntas. **Thiago** dice que lo ganará Argentina, y que Lucía llorará en el baño.

**Beltrán** cree que dentro de cincuenta años viviremos hasta los ciento veinte. «¿Y quién pagará las pensiones?», preguntó Yanira. Beltrán dijo que él será médico, no economista.

**Yanira** no es tan optimista. En su isla habrá más huracanes, las ranas cantarán en otro tono y algunas ya no cantarán. Después hubo un silencio bastante largo.

**Ixchel** trabaja con una lengua maya, el k'iche', y está segura de que no desaparecerá. «Mi abuela la habla, yo la hablo y mi primo hace memes en ella. Una lengua con memes no se muere.»`, "<el Mundial> VM i fotball · <la pensión> pensjonen · <el huracán> orkanen · <desaparecer> forsvinne · <el meme> memen"),
        les("Predicciones desde el patio (sigue)", "", `**Amina** tiene una predicción con hora. El 12 de agosto, a las ocho y media de la tarde, habrá un eclipse. En una parte de España el cielo se pondrá negro. Aquí, en Salamanca, la Luna tapará casi todo el Sol, pero no todo. Ella lo verá desde el patio con unas gafas especiales. «Casi no es lo mismo», dijo, y apuntó algo en su libreta.

También le pregunté al portero, a gritos. ¿Dónde estaría él ese día? No levantó la vista del periódico. «Yo estaré aquí», me dijo. «Alguien tendrá que abrir la puerta.»

¿Y yo? Yo terminaré el colegio, viajaré a Valparaíso y aprenderé por fin a hacer las empanadas de mi abuela. Mi mamá dice que me saldrán mal las primeras cien. Tendré paciencia. O comeré muchas empanadas malas.`, "<ponerse negro> bli svart · <tapar> dekke · <las gafas> brillene · <a gritos> ropende · <levantar la vista> se opp · <salir mal> mislykkes"),
        `Legg merke til <se pondrá, tendrá, saldrán, habrá>. De korte stammene er også de vanligste, og det er derfor de er blitt korte. Ord som brukes mye, slites.

### Tre måter å si det på

Til daglig bruker folk sjelden <futuro> om noe som skjer om en halvtime. Valget sier noe om hvor nært og hvor bestemt det er.`,
        { tab: [["Spansk", "Når det passer"], ["<Te llamo esta noche.>", "avtalt og nært"], ["<Voy a llamarte.>", "en plan, vanligst i tale"], ["<Te llamaré.>", "et løfte, eller lenger fram"]], t: "Alle tre er riktige. I Latin-Amerika er <voy a …> enda vanligere enn i Spania." },
        `### Å gjette

Så kommer det som gjør deg bedre enn de fleste på VG1. <Futuro> brukes også om **nåtida**, når du ikke vet, men gjetter. Norsk trenger småord som «vel», «nok» og «mon tro». Spansk bytter bare form på verbet.`,
        Sam([["Camila", "¿Quién será?"], ["Mateo", "Será alguien de tu cuarto. Conoce tus palabras."], ["Camila", "Somos tres. Irene duerme como una piedra."], ["Mateo", "¿Y Yanira?"], ["Camila", "Ella diría «café», no «tinto»."], ["Mateo", "Entonces tendrás un fantasma colombiano."]], ["Hvem er det, tro?", "Det er vel noen på rommet ditt. Hen kan ordene dine.", "Vi er tre. Irene sover som en stein.", "Og Yanira?", "Hun ville sagt «café», ikke «tinto».", "Da har du nok et colombiansk spøkelse."], "Kjøkkenet kl. 0.40, over hver sin <tinto>. <Será> og <tendrás> er gjetninger."),
        { tab: [["Jeg vet det", "Jeg gjetter"], ["<Son las ocho.>", "<Serán las ocho.> Den er vel åtte."], ["<Está dormida.>", "<Estará dormida.> Hun sover nok."], ["<Tiene hambre.>", "<Tendrá hambre.> Han er vel sulten."], ["<¿Dónde está?>", "<¿Dónde estará?> Hvor kan hun være?"]] },
        Regel("Det kommer til å være", "«Det kommer til å være» er alltid <habrá>, i entall: <Habrá problemas. Habrá mucha gente.> Akkurat som <hay> aldri får flertall."),
        Eks("Hvordan sier du «Hun svarer ikke. Hun er vel i dusjen, eller så har hun lagt mobilen på kjøkkenet»?", "Det første er noe du vet: <No contesta.>", "Det neste gjetter du: <estará en la ducha>.", "«Har lagt» er også en gjetning. <Haber> får futuro: <habrá dejado el móvil en la cocina>.", "<No contesta. Estará en la ducha o habrá dejado el móvil en la cocina.>"),
        Feil("Mange skriver <teneré, poneré, haceré> og <habrán tres exámenes>.", "Lær de korte stammene: <tendré, pondré, haré>. Og <habrá> tåler ikke flertall: <**Habrá** tres exámenes.>"),
        Tenk("<Será las tres> eller <Serán las tres>? Og hva betyr setningen?", "<Serán las tres>, for klokka er flertall fra to og oppover, også når du gjetter. Den betyr «den er vel tre»."),
        Snakk("Spå hverandre om ti år. Bruk ti verb i <futuro>, minst fire av dem med kort stamme. Den som blir spådd, kan protestere: <¡Qué va! Yo nunca …>")
      ], oppg: [
        OS(1, "Skriv i <futuro>.", "yo, viajar | nosotros, comer | tú, poder | ellos, venir | ella, decir", "viajaré | comeremos | podrás | vendrán | dirá"),
        OS(2, "Er det framtid eller en gjetning om nå?", "¿Qué hora será? | Mañana saldremos temprano. | Jonas tendrá sueño, por eso bosteza. | Algún día sabré cocinar.", "#gjetning | #framtid | #gjetning | #framtid"),
        ON(3, "Skriv på spansk med <futuro>:", "Det kommer til å bli mye folk. | Jeg skal aldri gjøre det igjen. | Hvem kan det være? | Om ti år kommer vi til å le av dette.", "Habrá mucha gente. | Nunca lo volveré a hacer. / No lo haré nunca más. | ¿Quién será? | Dentro de diez años nos reiremos de esto. / En diez años nos vamos a reír de esto."),
        OS(3, "<Lee las predicciones de Irene. ¿Quién lo piensa?>", "España será campeona del mundo. | Una lengua antigua seguirá viva. | La gente vivirá mucho más. | Algunos animales desaparecerán.", "#Lucía | #Ixchel | #Beltrán | #Yanira"),
        O(4, "Irene spurte hele huset om framtida og fikk ulike slags svar. Hvem spår noe som kan kontrolleres, og hvem sier noe som bare er et håp? Begrunn med ord fra teksten.", "Aminas spådom kan kontrolleres: Den har dato og klokkeslett, og himmelen følger faste regler. Fotballspådommene kan også kontrolleres, men de bygger på ønsker: <Lo sé>, sier Lucía, og nekter å svare på spørsmål. Beltrán og Ixchel snakker om så lang tid at ingen i huset får sjekket det. Ixchel gir likevel en grunn: Bestemora, hun selv og fetteren bruker språket."),
        W(5, "<Escribe seis predicciones para tu pueblo o tu ciudad en 2050: dos probables, dos tontas y dos que te dan un poco de miedo.>", "<En 2050 habrá menos coches y más bicicletas en el centro. Los autobuses irán solos, sin conductor. El alcalde será un perro, y nadie se quejará. Las gaviotas hablarán inglés para pedir patatas a los turistas. Lloverá más, y el río subirá hasta la biblioteca. Mi escuela estará vacía, porque habrá muy pocos niños.>")
      ] },
      { navn: "Ville, kunne og burde", ferd: ["es11-condicional"], km: "KM12619 KM12623", antall: 1, inn: [
        `<Condicional> er norsk «ville», «kunne» og «burde». Du har alt brukt den i <me gustaría>. Oppskriften: stammen fra <futuro>, endelsene fra <comía>.`,
        boy(["hablar", "ser", "tener", "poder", "hacer"], "condicional", "Har verbet kort stamme i <futuro>, har det den her også: <tendré, tendría>."),
        `Fire ting kan du gjøre med den. Ta dem én om gangen.

### 1. Gi råd som folk tåler

<Tienes que dormir más> er riktig, og ingen liker å høre det. Med <condicional> blir det samme rådet lettere å ta imot.`,
        { tab: [["Spansk", "Norsk"], ["<Yo que tú, hablaría con ella.>", "Hvis jeg var deg, ville jeg snakket med henne."], ["<Yo en tu lugar esperaría.>", "I ditt sted ville jeg ventet."], ["<Deberías descansar.>", "Du burde hvile."], ["<Podrías probar otra cosa.>", "Du kunne prøve noe annet."]], t: "Etter <yo que tú> kommer det aldri infinitiv, men hva *du* ville gjort: <yo que tú, iría>." },
        les("Consultorio La Higuera", "En skoeske i fellesstua, for spørsmål uten navn. Nuria henger opp svarene på fredager. Dette er fredag 10. juli.", `**Pregunta.** Hola. Llevo casi dos semanas aquí. Yo hablo español en las tiendas, con frases preparadas y todo. Y entonces la persona me mira, sonríe y me contesta en inglés. Siempre. ¿Qué harían ustedes? *Uno del norte*

**Respuesta 1.** Yo que tú, seguiría en español como si nada. Ellos en inglés, tú en español. Al final alguien se cansará, y no deberías ser tú.

**Respuesta 2.** No lo hacen para molestar. Piensan que te ayudan. Yo les diría con una sonrisa: «Estoy aprendiendo, ¿le importaría hablarme en español?». A mí me funcionaría.

**Respuesta 3.** Podrías hablar más bajo. Cuando gritas con acento extranjero, la gente se asusta y cambia de idioma.

**Respuesta 4.** Yo no haría nada. En Oslo me pasa lo mismo con el noruego y nací allí.`, "<como si nada> som ingenting · <cansarse> bli lei · <funcionar> virke · <asustarse> bli skremt · <cambiar de idioma> bytte språk"),
        `Den siste er kort, og den treffer hardest. Legg merke til hvordan: ingen klage, ingen forklaring, bare en opplysning.

### 2. Be om noe

Jo lenger bort fra virkeligheten verbet er, jo høfligere blir det. Derfor er <condicional> formen for hotell, lege og fremmede på gata.`,
        { tab: [["Spansk", "Norsk", "Til hvem?"], ["<Dame agua.>", "Gi meg vann.", "søsken, på en dårlig dag"], ["<¿Me das agua?>", "Får jeg vann?", "venner, familie, baren"], ["<¿Podrías darme agua?>", "Kunne du gi meg vann?", "noen du ikke kjenner så godt"], ["<¿Le importaría darme agua?>", "Ville De ha noe imot å gi meg vann?", "en fremmed, en eldre, en lege"]], t: "Fra ordre til silkehansker. I Spania er <¿Me das …?> helt vanlig og ikke uhøflig." },
        Sam([["Amina", "Perdone, ¿podría decirme dónde hay una farmacia?"], ["Señora", "Sí, hija. Sigue recto y a la derecha."], ["Amina", "¿Le importaría repetirlo un poco más despacio?"], ["Señora", "Claro. Recto. Y luego, a la derecha."], ["Amina", "Muchas gracias. Es usted muy amable."], ["Señora", "¡Qué educada! ¿De dónde eres?"]], null, "Damen sier <tú> og <hija>, og Amina sier <usted>. Begge deler er høflig når aldersforskjellen er stor."),
        `### 3. Drømme

<Me gustaría, me encantaría, preferiría> + infinitiv. Husk at de to første virker som <gustar>: Det heter <**me** gustaría>, aldri <yo gustaría>.

<Viviría en una isla, pero no demasiado lejos de un hospital. No trabajaría los lunes. Tendría tres gatos y ninguna reunión.> Dette skrev Yanira i samme skoeske. Hun fikk ingen svar, for det var ikke et spørsmål.

### 4. Det noen sa at de skulle

<Amparo dijo que **apagaría** la cafetera a la una.> Hun sa det i går, om noe som da lå foran. Norsk gjør akkurat det samme: «Hun *sa* at hun *skulle* …»

Og slik <serán las ocho> gjetter om nå, gjetter <**serían** las ocho> om fortida: Klokka var vel åtte.`,
        Eks("En turist spør deg på gata om noe du ikke vet. Svar høflig, gi et råd, og kom deg videre.", "Si det som det er: <Lo siento, no soy de aquí.>", "Gi et råd i <condicional>: <Yo que usted, preguntaría en la oficina de turismo.>", "Gjør det konkret: <Está en la Plaza Mayor. Podría ir andando, son cinco minutos.>", "Avslutt: <¡Que tenga un buen día!> Den siste formen forklares i kapittel 3."),
        Feil("Mange skriver <Yo gustaría un café> og <¿Poderías ayudarme?>", "<**Me** gustaría un café> og <¿**Podrías** ayudarme?> Stammen er <podr->, som i <podré>."),
        Visste("<Querría> og <quisiera> betyr begge «jeg skulle gjerne hatt». <Quisiera> er en gammel konjunktiv som har blitt stående i butikker og på kafeer. Du kan trygt bruke den som et fast uttrykk: <Quisiera dos entradas, por favor.>"),
        Tenk("Det tredje svaret i skoeska er frekt, men det er skrevet i høflig form. Hva skjer når form og innhold ikke passer sammen?", "Da blir det gjerne morsomt eller spydig. <Podrías hablar más bajo> er mildt som råd, men grunnen som følger, er ikke det. Slik fungerer mye spansk (og norsk) ironi: pen innpakning, skarpt innhold."),
        Snakk("Én har et problem, de andre gir råd. Hvert råd må begynne på en ny måte: <yo que tú, deberías, podrías, yo en tu lugar>. Problemene kan være ekte eller ikke: <Mi compañero de cuarto canta dormido.>")
      ], oppg: [
        OS(1, "Skriv i <condicional>.", "yo, ser | tú, tener | nosotros, hacer | ellos, vivir | usted, poder", "sería | tendrías | haríamos | vivirían | podría"),
        OS(2, "Gjør det høfligere.", "Cierra la ventana. | Quiero un café. | Repite, por favor. | ¿Dónde está el baño?", "¿Podrías cerrar la ventana? | Querría un café, por favor. / Me gustaría un café, por favor. | ¿Te importaría repetir? / ¿Podrías repetirlo, por favor? | ¿Podría decirme dónde está el baño?"),
        ON(3, "Skriv på spansk:", "Hvis jeg var deg, ville jeg ringt henne. | Du burde lese teksten en gang til. | Jeg skulle gjerne bodd i Chile. | Han sa at han skulle ta med brødet.", "Yo que tú, la llamaría. | Deberías leer el texto otra vez. | Me gustaría vivir en Chile. | Dijo que traería el pan."),
        O(4, "Hvilket av de fire svarene i skoeska ville du selv fulgt? Skriv grunnen på spansk, og bruk <condicional> minst to ganger.", "For eksempel: <Yo seguiría el segundo consejo, porque explicaría el problema sin enfadar a nadie. El primero sería divertido, pero también un poco terco.>"),
        O(4, "Finn og rett tre feil: <Yo que tú, decir la verdad. Yo gustaría ir contigo, pero no tenería tiempo.>", "<Yo que tú, **diría** la verdad. **Me** gustaría ir contigo, pero no **tendría** tiempo.>"),
        W(5, "<Escribe una carta educada para quejarte de algo: un hotel, un curso o un producto. Explica el problema y pide una solución. Usa usted y cuatro verbos en condicional.> (90–110 ord)", "<Estimados señores: La semana pasada compré en su tienda una tienda de campaña para cuatro personas. La monté el viernes. Cabemos dos, si uno duerme de pie. Entiendo que un error lo tiene cualquiera, pero me gustaría recibir la tienda que pagué. ¿Podrían decirme cuándo sería posible cambiarla? También querría saber quién pagaría el envío. No sería justo pagar dos veces. Si no hay más tiendas grandes, aceptaría el dinero. Les agradecería una respuesta antes del viernes, porque salimos de viaje el sábado y mi padre ronca. Un cordial saludo, Ingrid Moe>")
      ] },
      { navn: "Hvis …", ferd: ["es11-siuno"], km: "KM12620 KM12623", antall: 1, inn: [
        { f: oppslag("Normas de La Higuera", ["Si llega después de las 24 h, llame a la directora.", "Si usa la cocina, déjela limpia.", "Si se ducha más de diez minutos, sus", "compañeros se ducharán con agua fría.", "Si algo se rompe, dígalo. Si no lo dice,", "lo sabremos igual."], { b: 560 }), t: "Husreglene, undertegnet direktøren. De gjelder fremdeles. Setning nummer to er den eneste som har virket." },
        `«Hvis» heter <si>, uten aksent. Med aksent er det «ja», og det er en forskjell man bare glemmer til man får en gal sms.

Handler det om noe som **kan** skje, står verbet etter <si> i **nåtid**. Det er som på norsk, og det er hele regelen.`,
        { f: F.flyt(["Si llueve, (nåtid)", "iremos al museo. (følgen)"], { farger: ["bla", "gronn"] }), t: "Betingelsen først, følgen etterpå. Snur du dem, faller kommaet bort: <Iremos al museo si llueve.>" },
        `### Hva kan stå i den andre delen?

Der er du friere. Det kommer an på hva du vil med setningen.`,
        { tab: [["Etter <Si tienes tiempo, …>", "Hva du gjør"], ["<… iremos al río.>", "lager en plan"], ["<… vamos al río.>", "foreslår noe nå"], ["<… ven al río.>", "ber noen om noe"], ["<… podrías venir al río.>", "ber pent"], ["<… puedes venir al río.>", "gir lov"]] },
        les("Plan para el sábado", "Lucía har laget et opplegg for lørdag 11. juli. Hun har vært i Salamanca én gang før og regner seg som ekspert.", `Salimos a las diez, si Jonas encuentra los zapatos. Si no los encuentra, saldremos a las diez y va descalzo.

Primero vamos a la fachada de la Universidad. Entre cientos de figuras de piedra hay una rana sobre una calavera. Dicen que si la encuentras sin ayuda, aprobarás todos los exámenes. Si te la enseña otra persona, no vale. O sea: si alguien dice «está ahí», me enfado de verdad.

Después iremos a la Catedral Nueva. Si miráis bien la Puerta de Ramos, veréis un astronauta. No, los canteros del siglo XVI no sabían nada del futuro. Lo pusieron en 1992, cuando restauraron la puerta. Si un guía os dice que es un misterio, no le deis propina.

Si tenemos hambre, comeremos hornazo, que es un pan relleno de carne. Ojo: Amina no come cerdo y Yanira no come carne. Para ellas hay tortilla.`, "<descalzo> barbeint · <la fachada> fasaden · <la calavera> hodeskallen · <no vale> det gjelder ikke · <el cantero> steinhoggeren · <la propina> tips · <relleno de> fylt med · <ojo> pass på"),
        les("Plan para el sábado (sigue)", "", `Por la tarde hay dos opciones. Si hace menos de treinta y cinco grados, cruzaremos el puente romano y nos sentaremos junto al río. Si hace más, nos quedaremos en la biblioteca pública, la de la Casa de las Conchas, que tiene más de trescientas conchas en la pared y unos muros muy gruesos.

Si os perdéis, no llaméis a Nuria. Llamadme a mí. Si yo no contesto, preguntad a cualquier persona por la Plaza Mayor. En esta ciudad todas las calles terminan allí, como los ríos en el mar.

Si volvemos después de las nueve, no quedará cena. Amparo no guarda platos. Lo ha dicho tres veces, y la tercera vez tenía un cucharón en la mano.`, "<el puente romano> den romerske brua · <la concha> skjellet · <el muro> muren · <grueso> tykk · <guardar> ta vare på · <el cucharón> øsa"),
        `Frosken, astronauten og skjellene finnes. Frosken er så slitt at den like gjerne kan være en padde, og forskere mener den var en advarsel mot synd, ikke en eksamenshjelp. Studentene foretrekker den andre forklaringen.

### Det som alltid stemmer

Er det en regel som gjelder hver gang, står begge deler i nåtid: <Si mezclas azul y amarillo, sale verde. Si no riegas la planta, se muere.>

### «Om» er også si

<No sé **si** vendrá> betyr «jeg vet ikke *om* hun kommer». Da er det ingen betingelse, og <futuro> er lov. Kan du bytte ut med «hvorvidt» på norsk, er det denne.`,
        Eks("Er disse riktige? a) <Si lloverá, no iremos.> b) <No sé si lloverá.>", "a) «Hvis det regner»: en betingelse. Etter betingelses-<si> skal det være nåtid. <Si **llueve**, no iremos.>", "b) «Om det kommer til å regne»: ikke en betingelse, men noe du lurer på. Da er <lloverá> riktig."),
        Feil("Den klassiske: <Si tendré tiempo, iré.> Den er lett å lage, for begge deler ligger jo i framtida.", "<Si **tengo** tiempo, iré.> Bare følgen får <futuro>. Regelen gjelder også <condicional>: aldri rett etter <si>."),
        Regel("Det du ikke lærer nå", "Vil du si «hvis jeg *hadde* tid, ville jeg reist», handler det om noe som ikke er slik. Det trenger en konjunktiv i fortid, og den kommer på VG2. Til da: <Me gustaría viajar, pero no tengo tiempo.> Det sier det samme."),
        Gjor("Lag en kjede. Første person: <Si me levanto tarde, pierdo el autobús.> Neste: <Si pierdo el autobús, …> Fortsett til noen blir president, blir arrestert eller får en geit. Skriv den ned, og strek under verbet etter hvert <si>.", "Dominobrikker"),
        Tenk("Lucía skriver <Si no los encuentra, saldremos a las diez y va descalzo>. Hva sier det om henne at begge planene begynner klokka ti?", "At <si> bare er pynt. Hun har bestemt seg for tidspunktet, og skoene til Jonas endrer ikke på det. En betingelse uten virkning er en vits."),
        Snakk("Planlegg en dag i byen din for en gjest. Bruk minst seks setninger med <si>, også én for dårlig vær og én for en gjest som ikke liker noe.")
      ], oppg: [
        OS(1, "Sett verbet i riktig form.", "Si (tener, tú) hambre, hay fruta. | Si (hacer) sol, iremos a la playa. | Si (querer, vosotros), podéis venir. | Si no (estudiar, ella), no aprobará.", "tienes | hace | queréis | estudia"),
        OS(2, "Er det «hvis» eller «om»?", "Pregúntale si tiene tiempo. | Si tiene tiempo, vendrá. | No sé si me gusta. | Avísame si te pierdes.", "#om | #hvis | #om | #hvis"),
        ON(3, "Skriv på spansk:", "Hvis du finner nøkkelen, så ring meg. | Hvis det regner, blir vi hjemme. | Jeg vet ikke om butikken er åpen. | Hvis du vil, kan jeg hjelpe deg.", "Si encuentras la llave, llámame. | Si llueve, nos quedaremos en casa. / Si llueve, nos quedamos en casa. | No sé si la tienda está abierta. | Si quieres, puedo ayudarte. / Si quieres, te puedo ayudar."),
        OS(3, "<Contesta según el plan de Lucía:>", "¿Qué pasa si encuentras la rana sin ayuda? | ¿Qué harán si hace cuarenta grados? | ¿Quién no comerá hornazo? | ¿Qué pasa si llegan tarde a cenar?", "Dicen que aprobarás todos los exámenes. | Se quedarán en la biblioteca (de la Casa de las Conchas). | Amina y Yanira. | No quedará cena."),
        O(4, "Skriv om husreglene til <tú>-form og gjør dem vennligere, uten at de mister innholdet. Ta med minst fire.", "For eksempel: <Si llegas después de medianoche, llama a Nuria. Si cocinas, ¿podrías dejar la cocina limpia? Si te duchas rápido, todos tendremos agua caliente. Si rompes algo, dínoslo: no pasa nada.>"),
        W(5, "<Escribe un plan para un día perfecto y un plan B para cada parte. Usa si por lo menos cinco veces.> (100–120 ord)", "<Nos levantaremos a las nueve, si alguien se acuerda de poner el despertador. Si hace sol, desayunaremos en el muelle. Si llueve, nos quedaremos en la cocina y haremos gofres, que es casi mejor. Después remaremos hasta la isla. Si hay demasiado viento, no saldremos del puerto, porque mi primo se marea hasta en la bañera. Por la tarde veremos una película. Si no estamos de acuerdo, elegirá la abuela. Si la abuela elige otra vez la del submarino, fingiremos que no la conocemos. Para cenar habrá gambas. Si no quedan en la tienda, compraremos pizza y diremos que era el plan A.>")
      ] },
      { navn: "Hadde gjort", ferd: ["es11-hadde"], km: "KM12620 KM12623", antall: 1, inn: [
        `Noen ganger må fortellingen ett skritt tilbake. Du kom til stasjonen, og toget **hadde gått**. Spansk gjør det på nøyaktig samme måte som norsk: «hadde» pluss partisipp. Formen har et navn som skremmer folk, <pluscuamperfecto>, og det er det vanskeligste med den.`,
        boy(["salir", "comer", "ver", "decir"], "pluscuamperfecto", "Bare <haber> bøyes. Partisippet slutter alltid på <-o> her."),
        { f: tid([[10, "se había ido", "punkt"], [50, "llegué", "punkt"]], { lapp: "ahora" }), t: "<Cuando llegué, ya se había ido.> To hendelser i fortid, og den ene ligger bak den andre." },
        { tab: [["Setningen", "Hva skjedde egentlig?"], ["<Cuando llegué, cenaron.>", "Jeg kom, og så spiste de."], ["<Cuando llegué, cenaban.>", "De holdt på å spise da jeg kom."], ["<Cuando llegué, habían cenado.>", "De var ferdige. Ingen hadde spart noe."]], t: "Tre former, tre ulike kvelder." },
        `Ordene <ya> (allerede), <todavía no> (ikke ennå), <nunca> og <antes> trives sammen med denne formen: <Nunca había visto una rana tan famosa.>`,
        les("Diario de Jonas: la noche del jueves", "Torsdag 9. juli. Jonas har bedt Nuria om å ikke rette så mye, og det har hun respektert.", `Hacía demasiado calor para dormir. Cuando bajé al patio, Thiago ya había puesto una cesta vieja en la pared, a tres metros, con dos clavos que había encontrado en el sótano. Tiraba el balón solo. Pum. Pum. Pum.

Nos sentamos Beltrán y yo debajo de la higuera. Don Eusebio la regaba de espaldas a nosotros, muy despacio, como todas las noches.

–En mi barrio siempre había alguien en la cancha –dijo Thiago–. Bajabas y ya habían empezado. Acá no baja nadie. Jugás solo contra la pared, y la pared siempre gana. Ojalá baje alguien un día.

Yo le dije que jugaría con él, pero que nunca había tocado un balón de baloncesto. Me lo pasó. Se me cayó en el pie.`, "<la cesta> kurven · <el clavo> spikeren · <el sótano> kjelleren · <tirar> kaste · <regar> vanne · <de espaldas a> med ryggen til · <la cancha> banen (Lat.-Am.) · <se me cayó> jeg mistet den"),
        les("Diario de Jonas: la noche del jueves (sigue)", "", `Nuria ya había cerrado su ventana, así que hablábamos bajito. Entonces Beltrán, que siempre parece muy serio, nos contó un chiste casi al oído:

–Doctor, doctor, nadie me escucha.

–¡El siguiente!

Thiago se rio, yo me reí y, detrás de nosotros, también se rio don Eusebio. Lo miramos los tres.

–El gato –dijo él, y señaló el muro con la manguera–. Casi se cae.

Yo no había visto ningún gato. La verdad es que no había visto ninguno desde que llegamos. Pero estaba oscuro, y los gatos son rápidos.

Cuando subí a la habitación, Mateo ya se había dormido. Ya había empezado a roncar también.`, "<el chiste> vitsen · <casi al oído> nesten inn i øret · <el siguiente> neste · <señalar> peke på · <la manguera> hageslangen"),
        `Finn de ni stedene der Jonas går et skritt tilbake i tid. Alle svarer på det samme spørsmålet: Hva hadde alt skjedd, eller ikke skjedd? <Thiago ya había puesto una cesta> betyr at kurven hang der da Jonas kom ned. Hadde han skrevet <puso>, ville vi sett Thiago gjøre det.

### Småordene igjen

<Lo, la, me> og <no> står alltid foran hele pakka: <No **lo** había visto. **Me** había dormido.> Ingenting får stå mellom <había> og partisippet.`,
        { tab: [["Infinitiv", "Partisipp", "Infinitiv", "Partisipp"], ["<hacer>", "<hecho>", "<escribir>", "<escrito>"], ["<decir>", "<dicho>", "<abrir>", "<abierto>"], ["<ver>", "<visto>", "<volver>", "<vuelto>"], ["<poner>", "<puesto>", "<romper>", "<roto>"], ["<morir>", "<muerto>", "<descubrir>", "<descubierto>"]], t: "De uregelrette er de samme som etter <he, has, ha>." },
        Eks("Slå sammen til én setning: Filmen begynte kl. 20. Vi kom kl. 20.15.", "Det som skjedde sist i tid, er fortellingens nåtid: <Cuando llegamos>.", "Det som var gjort fra før, får <había>: <la película ya había empezado>.", "<Cuando llegamos, la película ya había empezado.>"),
        Feil("Mange skriver <Cuando llegué, ella ha salido> eller <Ellas habían salidas>.", "I fortid blir «har» til «hadde»: <ella **había** salido>. Og partisippet bøyes ikke etter <haber>: <Ellas habían salid**o**.>"),
        Tenk("Hvorfor trenger du ikke <pluscuamperfecto> i <Me levanté, me duché y desayuné>?", "Fordi hendelsene kommer i rekkefølge. <Pluscuamperfecto> trengs først når du forteller i «feil» rekkefølge og må hoppe tilbake."),
        Snakk("Fortell om en gang du kom for sent, med fire ting som alt hadde skjedd: <Cuando llegué, ya …> Den andre spør: <¿Y qué hiciste?>")
      ], oppg: [
        OS(1, "Skriv i <pluscuamperfecto>.", "yo, comer | ellos, volver | tú, escribir | nosotros, abrir", "había comido | habían vuelto | habías escrito | habíamos abierto"),
        OS(2, "Sett verbet i riktig tid.", "Cuando llamaste, yo ya (acostarse). | No quería ver la película porque ya la (ver). | Estaba contenta porque (aprobar). | Nunca (estar, nosotros) en España antes de ese verano.", "me había acostado | había visto | había aprobado | habíamos estado"),
        ON(3, "Skriv på spansk:", "Toget hadde alt gått. | Jeg hadde glemt navnet hans. | Da vi kom hjem, hadde noen spist kaka. | Hun hadde aldri sett snø.", "El tren ya había salido. / El tren ya se había ido. | Había olvidado su nombre. | Cuando llegamos a casa, alguien se había comido la tarta. / Cuando llegamos a casa, alguien había comido la tarta. | Nunca había visto la nieve. / No había visto nunca la nieve."),
        O(3, "Sett hendelsene fra torsdagskvelden i riktig rekkefølge: Jonas går ned i gården – Thiago finner spiker – Mateo sovner – Beltrán forteller vitsen – Nuria lukker vinduet.", "Thiago finner spiker, Jonas går ned i gården, Nuria lukker vinduet, Beltrán forteller vitsen, Mateo sovner. Vinduet kan også ha vært lukket før Jonas kom ned. Teksten sier bare at det var gjort før de begynte å snakke lavt. At Mateo alt sov da Jonas kom opp, viser <ya se había dormido>."),
        O(4, "<Cuando entré, todos se callaron. Cuando entré, todos se habían callado.> Hvilken av de to kveldene ville du helst kommet til? Forklar forskjellen.", "I den første ble de stille *fordi* eller idet jeg kom inn, og det er ubehagelig. I den andre var det alt stille, og det trenger ikke ha noe med meg å gjøre. Forskjellen ligger bare i verbtida."),
        W(5, "<Empieza una historia por el final: «Cuando abrí la puerta, todo había cambiado». Cuenta después qué había pasado.> (100–120 ord)", "<Cuando abrí la puerta, todo había cambiado. Había dejado una cocina normal, con platos en la mesa y una planta medio muerta. Ahora olía a limón. Alguien había fregado los platos, había puesto flores en un vaso y había regado la planta, que parecía sorprendida. Yo vivía solo. Nadie tenía llave. Entonces vi una nota junto al pan: «Perdone. Ayer me equivoqué de piso. Su puerta estaba abierta y entré a dormir. Cuando me desperté, me dio tanta vergüenza que limpié. Falta un huevo. El vecino del cuarto». Subí con tres huevos y llamé a su puerta. Desde entonces cenamos juntos los jueves.>")
      ] },
      { navn: "Mandag igjen", km: "KM12620 KM12621", inn: [
        { f: nota(["Ojalá alguien baje a la cancha.", "Jugás solo contra la pared,", "y la pared siempre gana."]), t: "Mandag 13. juli. Samme papir, samme hånd." },
        `En lapp kan være tilfeldig. To er et mønster. Skriften er den samme, blekket er det samme, og tegnestiften er fra samme eske. Men den som skrev <dejen prendida> forrige uke, skriver nå <jugás>.`,
        les("Caso: la letra (2)", "Aminas notatbok, mandag 13. juli.", `**Hechos.** La nota estaba en el tablón cuando Amparo llegó, a las siete menos cuarto. Ayer a medianoche no estaba. Lo comprobé yo misma.

**El idioma.** «Jugás» es la forma de vos. Lucía diría «juegas». «Cancha» es la palabra de casi toda América. En España se dice más «pista». La primera nota era colombiana. Esta no lo es.

**Sospechoso número uno:** Thiago, claro. Lo llamé a las ocho y todavía no se había despertado. Leyó la nota dos veces. «Pero esto es justo lo que yo decía el otro día», dijo. «Che, ¿quién me copió?» Después escribió lo mismo en mi cuaderno. Es zurdo y escribe como un sismógrafo. No es su letra.

**Sospechosa número dos:** Nuria. Quiere que hablemos entre nosotros, siempre lo dice. ¿Y si las notas son un ejercicio? Se lo pregunté. Me contestó que le habría gustado tener la idea.

**Pregunta abierta.** ¿Será una persona que ha vivido en varios países?`, "<comprobar> sjekke · <zurdo> venstrehendt · <el sismógrafo> jordskjelvmåleren · <le habría gustado> hun skulle gjerne hatt · <copiar> skrive av"),
        les("Pared, 21 – La Higuera, 14", "Kampreferat av Mateo, hengt opp ved siden av lappen tirsdag 14. juli.", `Ayer alguien pidió ayuda en el tablón. Hoy, a las ocho de la tarde, bajamos nueve.

Thiago había dibujado las líneas con tiza. Yanira llegó con una cinta en el pelo y dijo que había jugado tres años en su escuela. No había mentido. Camila no había jugado nunca, pero protestaba muy bien. Beltrán mide un metro noventa y dos y, sin embargo, tiene miedo del balón. La directora apareció con zapatos de tacón, tiró una vez, encestó y se fue sin decir nada.

Perdimos contra la pared, veintiuno a catorce. Mañana habrá revancha. Si vienes, trae agua.

Thiago no paró de reír en toda la tarde. Cuando terminamos, don Eusebio ya había barrido la tiza, pero había dejado las líneas.`, "<la tiza> krittet · <la cinta> båndet · <los zapatos de tacón> høyhælte sko · <encestar> treffe kurven · <la revancha> omkampen · <barrer> feie"),
        `Se på det siste avsnittet. <Ya había barrido la tiza, pero había dejado las líneas>: To handlinger er gjort før noen la merke til det. Det er nettopp slike ting <pluscuamperfecto> er god til.

### Tre typer spor

Amina har ordnet det hun vet, i tre. Gjør det samme i saksmappa di.`,
        { tab: [["Spor", "Lapp 1", "Lapp 2"], ["ordene", "<prendida, tinto>", "<cancha>"], ["formene", "<dejen> (flere, <ustedes>)", "<jugás> (<vos>)"], ["hvem sa noe lignende?", "Camila", "Thiago"], ["hva kom ut av det?", "kaffe til kl. 1", "ni på banen"]] },
        Tenk("Thiago sier <Es justo lo que yo decía>. Camila sa det samme for en uke siden. Hva kan man slutte av at begge sier det?", "At lappene ligner på noe de selv har sagt, og at ingen av dem innrømmer å ha skrevet dem. Enten lyver begge, eller så har noen hørt dem. Det første er mulig, men det er ganske mange tilfeldigheter."),
        `### Kan du dette?

Fire ting er nye i kapitlet. Les setningen til venstre og si hva som er poenget, før du ser til høyre.`,
        { tab: [["Setning", "Poenget"], ["<Serán las once.>", "en gjetning, ikke framtid"], ["<Yo que tú, lo haría.>", "råd, ikke virkelighet"], ["<Si llueve, iremos en metro.>", "nåtid etter <si>"], ["<Ya se había ido.>", "ferdig før noe annet skjedde"]] }
      ], oppg: [
        OS(1, "<¿Verdadero, falso o no se sabe?>", "Amparo vio la segunda nota antes de las siete. | Thiago escribe con la mano derecha. | Nuria encestó. | Don Eusebio jugó al baloncesto en su juventud.", "Verdadero. | Falso. Es zurdo. | Verdadero. | No se sabe."),
        O(2, "Skriv lapp nummer to om til spansken i Spania, og deretter til flertall: <Jugáis …>", "<Ojalá alguien baje a la pista. Juegas solo contra la pared, y la pared siempre gana.> Flertall: <Jugáis solos contra la pared …>"),
        O(3, "Finn alle verbene i <pluscuamperfecto> i kampreferatet, og skriv dem på norsk. Hva felles sier de om når det skjedde?", "<Había dibujado> (hadde tegnet), <había jugado> (hadde spilt), <no había mentido> (hadde ikke løyet), <no había jugado nunca> (hadde aldri spilt), <ya había barrido> (hadde alt feid), <había dejado> (hadde latt bli igjen). Alt skjedde før det øyeblikket referatet forteller om."),
        O(4, "Amina tenker seg tre forklaringer: Camila og Thiago lyver, det er en øvelse fra Nuria, eller det er noen som har bodd i flere land. Hvilken er svakest? Begrunn på norsk eller spansk.", "For eksempel: At begge lyver, er svakt fordi skriften er lik på de to lappene og ulik deres egen. At Nuria står bak, passer med at hun vil at de skal snakke sammen, men hun ble blek av ordet <tinto>, og da skulle hun vært en svært god skuespiller. Den tredje forklarer ordene, men ikke hvorfor lappene gjentar akkurat det noen har sagt."),
        O(3, "**Test deg selv.** Skriv på spansk: a) Hun er vel trøtt. b) Kunne du hjelpe meg? c) Hvis det er sol, går vi ut. d) Da jeg kom, hadde de allerede spist. e) Det kommer til å bli tre kamper.", "a) <Estará cansada.> b) <¿Podrías ayudarme?> c) <Si hace sol, salimos.> eller <saldremos.> d) <Cuando llegué, ya habían comido.> (Om kvelden: <cenado>.) e) <Habrá tres partidos.>"),
        W(5, "Skriv et referat på spansk fra en kamp eller konkurranse som ingen andre enn du tok på alvor (110–130 ord). Bruk <pluscuamperfecto> minst fire ganger.", "<Campeonato familiar de parchís, sexta edición. Mi tío había entrenado. Lo sabíamos porque había dejado las reglas en el baño, con notas en los márgenes. Mi prima había traído su propio dado, pero mi abuela se lo quitó: ya habíamos visto ese dado el año pasado. A las nueve empezamos. A las nueve y diez mi tío ya se había enfadado. La abuela no decía nada. Comía uvas y movía sus fichas como si nada. Cuando por fin miramos el tablero, había metido tres en casa. Ganó a las diez menos cuarto, dobló la servilleta y dijo: «En el pueblo jugábamos con dinero». Mi tío ha pedido la revancha para Navidad.>")
      ] }
    ],
    sam: ["Jeg kan lage futuro av alle verb, også de tolv med kort stamme.", "Jeg kan gjette om nåtida: serán las ocho, estará en casa.", "Jeg kan gi råd, be pent og drømme med condicional.", "Jeg bruker nåtid etter si når det er en betingelse, og jeg kjenner igjen si som betyr «om».", "Jeg kan gå et skritt tilbake i en fortelling med había + partisipp.", "Jeg kan se på ordene i en tekst og si noe om hvor den som skriver, kommer fra."],
    samf: lag([["tendré", "jeg skal ha", "#256d85"], ["tendría", "jeg ville hatt", "#5b4a86"], ["si tengo", "hvis jeg har", "#4a7a3c"], ["había tenido", "jeg hadde hatt", "#7a5230"]]).f
  }]);
}];
