/* Spansk 11, kapittel 6: Kunne bruke det (uke 6, 3. til 9. august, og mandag 10. august) */
BOKER["spansk-11"].mer = [...(BOKER["spansk-11"].mer || []), () => {
  const V = BOKER["spansk-11"].verktoy(), { ut, q, gloser, boy, Sam, nota, oppslag, tid, les, O, OS, ON, W, Feil, Regel, Tenk, Snakk, Visste, Gjor, Eks, B } = V;
  return ut([{
    navn: "Kunne bruke det", laer: ["å få med deg det viktige når noen snakker lenge", "å holde en samtale i gang uten å ha forberedt den", "å fortelle en historie høyt", "å lese fem sjangre og se hva forfatteren vil", "å skrive til en bestemt leser", "å lage fem ord av ett", "hva som teller når du blir vurdert"],
    inn: [`Nå har du delene. Dette kapitlet handler om å sette dem i gang samtidig, i fart, med andre mennesker til stede.

Uka begynte med at alle rettet på alle. Det gikk over onsdag, da Thiago og Yanira hadde kranglet i førti minutter om hva en banan heter. (<Banana, plátano, guineo> og <cambur> finnes alle, og ingen ga seg.) Torsdag kom det en ny husregel på tavla: <Corregimos a quien lo pide. Una vez. Con cariño.>`, { f: F.flyt(["Høre", "Snakke", "Fortelle", "Lese", "Skrive"], { farger: ["bla", "gronn", "oransje", "rod", "bla"] }), t: "Fem ferdigheter. Den sjette, å lære nye ord av gamle, trenger du i alle sammen." }],
    del: [
      { navn: "Lytte til lengre tale", ferd: ["es11-lytt"], km: "KM12618 KM12626", antall: 0, inn: [
        `Det vanskeligste med å lytte er ikke ordene. Det er å tåle at noen av dem går forbi. Den som stopper ved et ukjent ord, mister de tre neste, og det var gjerne i dem forklaringen lå.

### Bestem deg før det begynner

Det finnes tre måter å lytte på. Velg én om gangen.`,
        { tab: [["Du lytter etter", "Spørsmålet ditt", "Passer til"], ["hovedsaken", "Hva vil de?", "første gang"], ["en detalj", "Når? Hvor? Hvor mye?", "togstasjoner, værmeldinger"], ["tonen", "Hva mener de egentlig?", "talemeldinger, familie"]] },
        `### Veiskiltene

Du hører ofte på småordene hva slags setning som kommer. Kan du dem, rekker du å gjøre deg klar.`,
        { tab: [["Hører du …", "… kommer det"], ["<pero, sin embargo, en cambio>", "noe som snur"], ["<o sea, es decir>", "det samme, sagt enklere"], ["<además, también>", "mer av det samme"], ["<por cierto>", "et nytt tema"], ["<total, en resumen>", "konklusjonen"]], t: "Hører du <o sea>, får du en gratis sjanse til: Det viktige kommer én gang til." },
        `### Skrevet og sagt

I rask tale gnis ordene ned. <Para> blir ofte <pa'>, <está cansado> høres ut som <está cansao>, og <¿qué has hecho?> blir ett eneste ord. Det er ikke slurv. Norsk gjør det samme: «Hva sa du?» blir «håsadu?».

### Tre tekster til å høre på

Tekstene her er laget for å bli **lest høyt**. La en medelev lese, lukk boka, og lytt to ganger. Første gang svarer du på hvem som snakker, og hvorfor. Andre gang tar du detaljene. Er du alene, les teksten høyt for deg selv, legg boka bort og fortell hva den handlet om.`,
        les("Lydmelding fra Thiago", "Til Beltrán, tirsdag 4. august. Les i vanlig fart, med trafikk i bakgrunnen hvis dere får det til.", `Che, Beltrán, ¿me escuchás? Hay mucho ruido acá. Mirá, estoy en la ferretería, la que está al lado del cine, no la otra. Vine a buscar una red para la cesta, porque la que hicimos con la bolsa de patatas ya no aguanta más. Hay dos. Una cuesta nueve euros y es blanca, normal. La otra cuesta veintidós y es de cadena, de metal, y cuando encestás suena como un aplauso. O sea, vos me entendés. Pero no sé. Por un lado, es cara. Por otro lado, nos quedan diez días. Total, que compré la de cadena. Vos me debés cinco euros, y Jonas también. Ah, y por cierto: la señora de la tienda me habló del eclipse. Dice que en Toro no queda una cama libre desde marzo. Decíselo a Amina. Bueno, nada, te dejo, que me miran. Chau.`, "<la ferretería> jernvarehandelen · <la red> nettet · <aguantar> holde, tåle · <la cadena> kjetting · <encestar> treffe kurven · <deber> skylde"),
        les("En la radio: el cielo del día 12", "Radioinnslag, onsdag 5. august. Programmet er laget til boka, men opplysningene om formørkelsen er ekte.", `–Buenos días, son las nueve y diez. Dentro de una semana, el miércoles 12 de agosto, el cielo nos va a dar un espectáculo que mucha gente no volverá a ver en su vida. Está con nosotros Pilar, que es astrónoma. Pilar, ¿qué va a pasar?

–Buenos días. Pues muy sencillo: la Luna pasará por delante del Sol. En una franja que cruza el norte y el centro de España, lo tapará del todo. Será de noche durante un minuto o dos, según el sitio.

–¿Y en Salamanca?

–En la ciudad será parcial. La Luna tapará más del noventa y nueve por ciento. Empezará hacia las ocho menos veinticinco y el máximo será sobre las ocho y media.

–Entonces casi lo veremos entero.

–Mire, mucha gente dice eso. Y yo siempre contesto lo mismo: entre un noventa y nueve y un cien por cien hay la misma diferencia que entre casi saltar al agua y saltar.`, "<la franja> beltet · <tapar> dekke · <del todo> helt · <el máximo> høydepunktet · <sobre las ocho> rundt klokka åtte"),
        les("En la radio: el cielo del día 12 (sigue)", "", `–¿Y qué hay que hacer para verlo bien?

–Primero, viajar un poco. Toro, por ejemplo, en la provincia de Zamora, está a una hora en autobús y allí será total, aunque durará menos de un minuto. Segundo, buscar un lugar alto, sin casas ni árboles hacia el oeste, porque el Sol estará muy bajo, casi en el horizonte. Y tercero, lo más importante: no miren nunca al Sol sin gafas especiales para eclipses. Las gafas de sol normales no valen. Solo se pueden quitar las gafas durante la oscuridad total.

–¿Es verdad que los animales lo notan?

–Muchos sí. Los pájaros se callan. Las vacas vuelven al establo. Hay textos de 1905, el último gran eclipse total aquí, que cuentan cosas así.

–¿Y las personas?

–Las personas hablan mucho antes y mucho después. Pero en ese minuto, no. Es lo que más me gusta de mi trabajo.`, "<total> her: fullstendig · <durar> vare · <el oeste> vest · <no valen> duger ikke · <notar> merke · <el establo> fjøset"),
        `I Salamanca dekket månen 99,7 prosent av sola, og i Toro ble det helt mørkt i knapt ett minutt. Så er det sagt, for resten av kapitlet handler det om hvem som får være med.

### Det som ikke blir sagt

Folk sier sjelden rett ut at de er skuffet, redde eller lei. Lytt etter pausene, etter <bueno …> og <ya …>, og etter det som *ikke* kommer. Spør noen <¿Te gusta el regalo?>, og svaret er <Es … muy grande>, så har du fått svaret.`,
        Sam([["Nuria", "Podríamos alquilar un autobús para ir a Toro."], ["Amina", "¿De verdad? ¿Todos?"], ["Nuria", "Caben veinticinco. Somos veinticuatro, con Amparo y conmigo."], ["Amparo", "¿Y don Eusebio?"], ["Nuria", "Ya. Alguien tiene que quedarse en la puerta."], ["Amparo", "Ya."]], ["Vi kunne leie en buss til Toro.", "Er det sant? Alle?", "Det er plass til tjuefem. Vi er tjuefire, med Amparo og meg.", "Og don Eusebio?", "Ja. Noen må jo passe døra.", "Ja."], "Kjøkkenet, fredag 7. august. Det siste <ya> betyr ikke «ja»."),
        Eks("Du hører: <El tren de las ocho no sale hoy. Bueno, sí sale, pero a las nueve y media.> Hva gjør du?", "Første setning sier at toget ikke går. Mange slutter å lytte her.", "<Bueno, sí sale> snur det. <Bueno> og <pero> er veiskilt: Noe blir rettet.", "Toget går 21.30. Du har halvannen time og bør spise noe."),
        Regel("To ganger, to oppgaver", "Hør aldri en tekst to ganger med samme oppgave. Første gang: hvem, til hvem og hvorfor? Andre gang: det du ikke fikk med deg. Skriv stikkord på spansk, ikke setninger på norsk."),
        Snakk("Les en av tekstene høyt for hverandre i tre farter: langsom, vanlig og altfor fort. Den som lytter, skriver bare verb. Sammenlikn. Hvilke ord falt ut i den raskeste?")
      ], oppg: [
        OS(1, "Hvilket veiskilt er det? Hva kommer etterpå?", "Es bonito, pero … | No me gusta, o sea, … | Por cierto, … | Total, que …", "#noe som snur: en innvending | #det samme, sagt på en annen måte | #et nytt tema | #konklusjonen"),
        OS(2, "<Contesta según el mensaje de Thiago:>", "¿Dónde está? | ¿Qué compró al final? | ¿Cuánto dinero le debe Beltrán? | ¿Qué tiene que decirle Beltrán a Amina?", "En la ferretería que está al lado del cine. | La red de cadena (la de veintidós euros). | Cinco euros. | Que en Toro no queda ninguna cama libre."),
        OS(2, "<Contesta según la radio:>", "¿A qué hora será el máximo? | ¿Cuánto tapará la Luna en Salamanca? | ¿Por qué hay que buscar un lugar alto? | ¿Cuándo se pueden quitar las gafas?", "Sobre las ocho y media. | Más del noventa y nueve por ciento. | Porque el Sol estará muy bajo. | Solo durante la oscuridad total."),
        O(3, "Skriv innholdet i radiosendingen på norsk til en venn som ikke kan spansk, på høyst 60 ord.", "For eksempel: Onsdag 12. august blir det solformørkelse. I Salamanca dekker månen over 99 prosent av sola rundt halv ni om kvelden. Vil du se den total, må du til for eksempel Toro, en time unna med buss. Finn et høyt sted med fri sikt mot vest, og bruk formørkelsesbriller, ikke vanlige solbriller. (49 ord)"),
        O(4, "Hva mener Amparo med det siste <ya> på kjøkkenet? Begrunn med det som kommer før.", "Det er ikke enighet. Hun har spurt om don Eusebio får være med, og svaret er at han må passe døra. Et kort <ya> uten noe etter betyr omtrent «det var det jeg tenkte», og i det ligger det at hun synes det er urettferdig."),
        O(4, "Astronomen sammenlikner 99 og 100 prosent med <casi saltar al agua y saltar>. Forklar bildet, og lag ditt eget på spansk.", "Å nesten hoppe i vannet gjør deg ikke våt: Det som mangler, er selve opplevelsen. Eget bilde, for eksempel: <Es la misma diferencia que entre casi aprobar y aprobar.>"),
        W(5, "<Escribe un mensaje de voz de unas 120 palabras. Tiene que haber un problema, un cambio de idea y algo importante que se dice solo al final, como si nada. Después léelo en voz alta a un compañero.>", "<Hola, mamá, soy yo. No te preocupes. Bueno, un poco sí. Mira, estoy en la parada y el autobús no viene. O sea, vino, pero yo estaba al otro lado de la calle mirando un perro. Era un perro muy bueno. Total, que voy a ir andando. Son cuatro kilómetros. Ah, no, espera, que viene Lars en bici. Me va a llevar detrás. Ya sé que no te gusta. Iremos despacio. ¿Hay algo de cenar? Si hay sopa, caliéntala, por favor, que tengo los pies como dos pescados. Por cierto, me han dado el papel. El principal. Empezamos a ensayar el lunes. Bueno, ya te cuento. Lars dice que hola. ¡Chao!>")
      ] },
      { navn: "Samtale på sparket", ferd: ["es11-samtale"], km: "KM12619 KM12626", antall: 1, inn: [
        gloser("samtale"),
        `De som virker flinke i en samtale, har sjelden flere ord enn du har. De har noen faste vendinger som fyller pausene mens de leter. <A ver, déjame pensar> gir deg tre sekunder. Det er lenge.

### Fem ting du må kunne gjøre`,
        { tab: [["Du vil …", "Si"], ["ha tid", "<A ver … Pues … Es que …>"], ["ha ordet", "<Perdona, ¿puedo decir una cosa?>"], ["være uenig", "<Yo no lo veo así.>"], ["rydde opp", "<Me he explicado mal. Quería decir que …>"], ["avslutte", "<Bueno, te dejo, que es tarde.>"]], t: "Lær én i hver rad så godt at den kommer av seg selv." },
        `### Uenig, men hørt

Du kommer lenger hvis du først viser at du har hørt etter. Da slipper den andre å gjenta seg.`,
        { tab: [["Vis at du har hørt", "Si så ditt"], ["<Entiendo lo que dices, pero …>", "<… yo lo haría de otra manera.>"], ["<En eso tienes razón. Sin embargo, …>", "<… no es tan fácil.>"], ["<Puede ser. Lo que pasa es que …>", "<… no tenemos dinero.>"], ["<Ya, pero no creo que …>", "<… sea una buena idea.>"]], t: "Den siste trenger konjunktiv. Den første kan du bruke til alt, også til oppvask." },
        `I neste samtale mangler Jonas et helt vanlig ord. Tell hvor mange måter han prøver på før noen skjønner ham, og legg merke til hva han aldri gjør: gå over til engelsk.`,
        les("La palabra que faltaba", "En samtale i gården, onsdag 5. august, skrevet ned av Irene, med alle pausene.", `–¿Me pasas la … la cosa esa? –dijo Jonas.

–¿Qué cosa?

–A ver. Es una cosa que … se usa cuando … Es de metal. No, de plástico. Bueno, puede ser de las dos cosas.

–Eso puede ser todo el mundo, Jonas –dijo Lucía.

–Sirve para que no entren las moscas. Cuando la mesa está fuera.

–¿Un matamoscas?

–No, no las mata. Las … desanima.

–¿Una mosquitera?

–¡Eso! No. Más pequeña. Para la comida. Como un sombrero para el queso.

Silencio. Lucía lo miraba con la boca abierta. Ella tampoco sabía cómo se llamaba.

–Un cubreplatos –dijo Amparo desde la ventana.

–Yo lo llamo «eso» –dijo Mateo.

–Pues pásame eso –dijo Jonas–. Es lo que dije al principio.`, "<la mosca> flua · <el matamoscas> fluesmekkeren · <desanimar> ta motet fra · <la mosquitera> myggnettet · <el cubreplatos> matlokket (ordrett: tallerkendekkeren)"),
        `Jonas klarte det uten ordet. Han brukte tre verktøy fra kapittel 4: <una cosa que>, <sirve para que> + konjunktiv og en sammenlikning. At Lucía ikke kunne ordet hun heller, er vanligere enn man skulle tro.`,
        Eks("Noen sier: <Los jóvenes ya no leen.> Vær uenig, men vennlig, i tre setninger.", "Vis at du har hørt: <Entiendo por qué lo dices.>", "Si ditt, med riktig form: <Pero no creo que sea verdad.>", "Gi et eksempel og spør tilbake: <Yo leo cada noche, aunque sea en el móvil. ¿Qué lees tú?>"),
        `### Når det går galt

Misforståelser er ikke et tegn på at du er dårlig i spansk. De er en del av det å snakke. Det viktige er å reparere fort og uten å be om unnskyldning i tre minutter.`,
        Sam([["Camila", "¿Nos vemos ahorita?"], ["Jonas", "Vale, ya bajo."], ["Camila", "(veinte minutos después) ¿Qué hace ahí solo?"], ["Jonas", "Esperarte. Dijiste «ahorita»."], ["Camila", "Ah, no, me expliqué mal. Ahorita es … luego."], ["Jonas", "¿Cuándo es luego?"], ["Camila", "Después de ahorita."], ["Jonas", "Entonces traigo una silla."]], null, "<Ahorita> kan bety nå, snart eller aldri, avhengig av land og person. Camila sier <usted> til Jonas (<hace>), Jonas sier <tú>."),
        les("Lo que no se dijo en la reunión", "Lørdag 8. august. Husmøte om bussen til Toro. Referat av Beltrán. Legg merke til hvordan de holder orden på hvem som snakker.", `Nuria abrió la reunión. El autobús está reservado. Sale el miércoles a las cinco y vuelve a medianoche. Aplausos.

–¿Puedo decir una cosa? –dijo Yanira–. ¿Qué llevamos de comer?

–Un momento, que no había terminado –dijo Nuria–. Las gafas las paga la casa. Ahora sí.

–Como decía –siguió Yanira–, ¿qué llevamos?

Hablamos cuarenta minutos de tortillas. Amparo dijo que haría nueve. Thiago preguntó si podía llevar el balón. Le dijimos que no. Dijo que lo entendía, pero que no estaba de acuerdo.

–Por cierto –dijo Lucía, cuando ya nos levantábamos–, ¿alguien le ha preguntado a don Eusebio si quiere venir?

–Él dijo que no le importaba –contestó Nuria.

–¿Lo dijo así?

Nuria se quedó pensando.

–Dijo: «Alguien tiene que abrir la puerta».

–Eso no es lo mismo –dijo Lucía.

Y nadie supo qué contestar, que también es una manera de contestar.`, "<reservado> bestilt · <como decía> som jeg sa · <ya nos levantábamos> vi var i ferd med å reise oss · <no le importa> det gjør ham ikke noe · <quedarse pensando> bli sittende og tenke"),
        Feil("Mange sier <¿Qué?> når de ikke har hørt, og <Estoy de acuerdo no>.", "<¿Cómo?> eller <¿Perdona?> er mykere enn <¿Qué?>. I Mexico sier mange <¿Mande?> Og <no> står foran verbet: <**No** estoy de acuerdo.>"),
        Tenk("Nuria gjengir don Eusebio med <Él dijo que no le importaba>. Hva er problemet med gjengivelsen, og hvilket problem fra kapittel 3 ligner det på?", "Hun har gjort om det han *sa*, til det hun *trodde* han mente. «Noen må åpne døra» sier ingenting om hva han selv vil. Det ligner på da Amina kortet ned brevet fra Nuria: Noe av det viktigste forsvant i oppsummeringen."),
        Snakk("Samtale med sperre. To snakker i tre minutter om et tema fra hatten. Ingen får si bare <sí> eller <no>, og hvert svar må slutte med et spørsmål. En tredje teller hvor mange faste vendinger dere bruker. Under åtte? Ta en runde til.")
      ], oppg: [
        OS(1, "Hva gjør du når du sier dette?", "Bueno, te dejo. | A ver, déjame pensar. | Perdona que te interrumpa. | Me he explicado mal.", "#avslutter samtalen | #kjøper tid | #tar ordet på en høflig måte | #rydder opp i noe"),
        OS(2, "Forklar tingen på spansk uten å si navnet.", "el paraguas | la nevera | el despertador | el puente", "Es una cosa que usas cuando llueve para no mojarte. | Es un mueble frío donde guardas la comida. | Es una cosa que hace ruido por la mañana para que te levantes. | Es una construcción que sirve para cruzar un río."),
        ON(3, "Skriv på spansk:", "Jeg skjønner hva du mener, men jeg er ikke enig. | Det var ikke det jeg mente. | Forresten, har du sett nøkkelen min? | Jeg har ombestemt meg.", "Entiendo lo que dices, pero no estoy de acuerdo. | No es eso lo que quería decir. | Por cierto, ¿has visto mi llave? | Me lo he pensado mejor. / He cambiado de opinión."),
        O(3, "Skriv ferdig samtalen. Den andre misforstår, og du må reparere:\n\n<–¿Me dejas el libro? –¿Quieres que me vaya? –…>", "For eksempel: <–No, no, me he explicado mal. Quería decir: ¿me prestas el libro? –¡Ah! Pensé que querías estar solo. –Un poco también, pero primero el libro.> (<Dejar> betyr både «låne bort» og «forlate».)"),
        O(4, "I referatet til Beltrán er det to som avbryter, og én som får ordet tilbake. Finn replikkene, og si hva som gjør dem høflige eller uhøflige.", "Yanira avbryter med et spørsmål: <¿Puedo decir una cosa?> Nuria tar ordet tilbake: <Un momento, que no había terminado.> Det er bestemt, men hun gir ordet videre: <Ahora sí.> Yanira bruker så <Como decía> for å fortsette der hun slapp. Begge sier fra at de vet hva de gjør, og da blir det ikke uhøflig."),
        W(5, "<Escribe una conversación entre dos personas que no están de acuerdo sobre algo pequeño (el lado de la ventana, la última galleta, la temperatura). Las dos tienen un poco de razón. Terminan con una solución rara. Usa seis expresiones del vocabulario.> (130–150 ord)", "<–Perdona que te interrumpa, pero ¿puedes cerrar la ventana? –Es que tengo calor. –Ya, pero estamos en noviembre. –Entiendo lo que dices. Sin embargo, aquí huele a pescado. –¡Qué va! Huele a mi cena. –Por eso mismo. –A ver, hagamos una cosa. Cinco minutos abierta y cinco cerrada. –¿Y quién se levanta? –Tú. –¿Yo? No me digas. –Pues … uno cada vez. –Depende. ¿Qué hacemos cuando duermas? –No es eso lo que quería decir. –Ya. Bueno, me lo he pensado mejor. Te dejo mi bufanda y la ventana se queda abierta. –¿En serio? –Sí, pero me das la mitad del pescado. –En eso tienes razón: con frío, sabe mejor. –Por cierto, ¿tú quién eres? –Tu vecina de abajo. Me equivoqué de piso. –Ah. ¿Quieres limón?>")
      ] },
      { navn: "Fortelle høyt", ferd: ["es11-fortelle"], km: "KM12620", antall: 0, inn: [
        `Å fortelle høyt er en annen sport enn å skrive. Leseren kan bla tilbake. Den som lytter, kan ikke det. Derfor må historien ha få personer, korte setninger og ett sted der alt snur.

### Tre deler

1. **Scenen:** hvor, når og hvordan det var. <Era de noche y llovía.> Her brukes <imperfecto>.
2. **Vendingen:** det som skjer. <De repente se paró el ascensor.> Her brukes <indefinido>.
3. **Slutten:** hva det førte til. <Al final cantamos hasta las once.>

Det holder med seks–åtte setninger. Er historien lengre, er det som regel scenen som er for lang.`,
        { tab: [["Hvor du er", "Uttrykk å låne"], ["start", "<¿Sabes lo que me pasó el otro día? Una vez …>"], ["videre", "<Entonces … Y yo, claro, …>"], ["rett før vendingen", "<Y de repente … Y en ese momento …>"], ["slutt", "<Total, que … Y desde entonces …>"]], t: "Spørsmålet i første rad er det vanligste i Spania. Ingen svarer på det, men alle hører etter." },
        les("La cola del pan", "Manuset til Jonas, skrevet fredag 7. august. Han skulle ikke fortelle historien for klassen før mandag ettermiddag, og til da holdt han den for seg selv. Strekene er pauser.", `¿Sabéis lo que me pasó el jueves? | Fui con Lucía a la panadería de la esquina. Eran las ocho y había una cola enorme. Delante de mí, una madre tenía un bebé en brazos, y el bebé dormía. | Todo el mundo hablaba así, bajito, como en una iglesia.

Yo iba practicando mi frase. «Una barra y dos magdalenas, por favor.» La repetí doce veces. Cuando me tocó, respiré y la dije. | Perfecta. Sin un solo error. Y la panadera me sonrió y me dijo: | «Here you are. Three euros, please».

Me quise meter dentro del pan.`, "<la esquina> hjørnet · <en brazos> på armen · <la iglesia> kirken · <la barra> loffen · <la magdalena> muffinsen · <tocarle a uno> bli ens tur · <meterse dentro de> krype inn i"),
        les("La cola del pan (sigue)", "", `En la calle no: todavía en la tienda, le dije a Lucía al oído: «Ojalá la gente no me contesta en inglés. Hablo despacio, pero hablo». Y ella me dijo, también al oído: «Conteste. Ojalá no me conteste».

Entonces alguien se rio detrás de nosotros. Muy poco, así, por la nariz. | Me di la vuelta y solo vi a un señor con un paraguas que miraba los pasteles. |

La panadera cambió la cara. Me había oído. Creo que me habían oído todos, hasta el bebé. Dijo: «Perdona, cielo. ¿Quieres que te los ponga en una bolsa?». Despacio. En español. | Y yo, que tenía doce frases preparadas, no tenía ninguna para eso. Dije: «Sí». |

Solo «sí». Pero fue el mejor «sí» de mi vida.

Desde entonces voy todos los días. Hoy me ha contado que su hijo estudia en Noruega y que allí nadie le contesta en noruego.`, "<al oído> i øret · <por la nariz> gjennom nesa · <darse la vuelta> snu seg · <el pastel> kaken · <cambiar la cara> skifte uttrykk · <cielo> vennen min (ordrett: himmel) · <la bolsa> posen"),
        `### Hvorfor den virker

Jonas gjør fem ting som er lette å kopiere:

- Han åpner med et **spørsmål**.
- Han har **én detalj** man ser for seg: babyen som sover, så alle hvisker.
- Han lar folk **snakke selv**. Direkte tale er lettere grammatikk og bedre underholdning.
- Han tar **pause rett før** det morsomme, ikke etter.
- Han slutter med noe **lite**. «Det beste ja-et i mitt liv» er bedre enn en moral.

### Planer og drømmer

Skal du fortelle om noe som *ikke* har skjedd ennå, trenger du andre verb: <voy a> når det er bestemt, <me gustaría> når det er et ønske, og <si puedo, iré> når det avhenger av noe. Det er også en historie: først hvordan det er nå, så hva som må til, så hva du ser for deg.

### Fortell den to ganger

Den andre gangen går det fortere, og du hører selv hva som kan bort. Skuespillere kaller det å øve. Folk med gode historier kaller det «jeg kom tilfeldigvis på noe».`,
        Eks("Gjør denne om til en muntlig historie: <Ayer perdí el móvil. Lo encontré en la nevera.>", "Scenen: <Ayer por la mañana buscaba el móvil por toda la casa. Ya llegaba tarde.>", "Vendingen, med pause: <Entonces oí mi canción. | Muy baja. | Venía de la cocina.>", "Slutten: <Estaba en la nevera, al lado del queso. Total, que llegué tarde, pero con el móvil fresquito.>"),
        Feil("Mange begynner med å si at historien er morsom: <Es una historia muy graciosa …> Og mange forteller alt i <indefinido>.", "La publikum avgjøre om den er morsom. Og la kulissene stå i <imperfecto>: <**Había** una cola enorme y todo el mundo **hablaba** bajito.>"),
        Regel("Stikkord, ikke manus", "Skriv høyst åtte ord på en lapp: ett for scenen, ett for hver person, ett for vendingen, og siste setning helt ut. Leser du opp et manus, hører alle det. Glemmer du et ord, fortell rundt det."),
        Tenk("Jonas hvisket til Lucía i øret. Hvem i butikken hørte ham likevel, og hvordan vet du det?", "Lucía, selvsagt. Bakeren, for hun skiftet til spansk og tonefall. Noen bak dem lo lavt gjennom nesa rett etter at Lucía hadde rettet på ham. Babyen er det mer usikkert med."),
        Snakk("Historier på ett minutt. Hver tenker ut noe lite som har skjedd: en kø, et dyr, en feil dør. Fortell den til én, bytt partner, og fortell den en gang til. Den andre versjonen skal ha minst én pause og én replikk som ikke var med i den første.")
      ], oppg: [
        OS(1, "Scene, vending eller slutt?", "De repente se apagó la luz. | Era verano y estábamos en el lago. | Total, que volvimos a pie. | Había un perro en la puerta.", "#vending | #scene | #slutt | #scene"),
        OS(2, "Sett verbet i riktig tid.", "(Ser) de noche y (nevar). | De pronto alguien (llamar) a la puerta. | Yo (estar) solo en casa. | Al final (resultar) ser mi abuela.", "Era, nevaba | llamó | estaba | resultó"),
        OS(2, "Sett historien i rekkefølge:", "Total, que ahora tengo un gato. | Una tarde volvía a casa con una pizza. | De repente oí un ruido detrás de mí. | Hacía frío y la calle estaba vacía. | Era un gato que seguía la pizza, no a mí.", "b, d, c, e, a. Man kan også begynne med d."),
        O(3, "Skriv åtte stikkord på spansk til historien om bakeriet, slik at du kan gjenfortelle den. Fortell den så til noen, sett fra bakerens side.", "For eksempel: <cola – bebé – bajito – frase – inglés – al oído – bolsa – «sí»>. Fra bakerens side: <Ayer entró un chico alto, muy serio. Pidió el pan en un español perfecto y yo, tonta, le contesté en inglés …>"),
        O(4, "Gjør om to av replikkene i historien til indirekte tale. Hva vinner og taper historien på det?", "For eksempel: <La panadera me preguntó si quería que me los pusiera en una bolsa.> (VG2-form) eller enklere: <Me dijo el precio en inglés.> Teksten blir kortere, men rytmen og stemmene forsvinner. «Here you are» er morsomt bare når vi hører det."),
        W(5, "<Prepara una historia de un minuto sobre una vez que te equivocaste y salió bien. Escribe el guion completo con las pausas marcadas.> (130–150 ord)", "<¿Os he contado lo del entierro? | Mi tía me había mandado la dirección de la iglesia. Yo llegué tarde, mojado y con flores. Me senté en la última fila. Todo el mundo lloraba, y yo también, porque quería mucho a mi tío abuelo. | El cura empezó a hablar de un hombre que había sido marinero, que tocaba el violín y que había tenido nueve hermanas. | Yo pensé: qué poco conocemos a la gente. | Porque mi tío abuelo era dentista. | Y no tenía hermanas. Estaba en la iglesia equivocada. Quise salir, pero la puerta hacía un ruido terrible, así que me quedé hasta el final. Después una señora muy vieja me cogió la mano y me dijo: «Gracias por venir. Él hablaba mucho de ti». | Total, que no le dije nada. | Cada año, en noviembre, le llevo flores a los dos.>")
      ] },
      { navn: "Fem sjangre", ferd: ["es11-lese"], km: "KM12621 KM12626", antall: [0, 1, 1, 1, 1], inn: [
        `Du leser ikke en busstabell som et dikt. (Gjør du det, kommer du for sent, men kanskje i bedre humør.) Før du leser på spansk, bør du derfor bruke ti sekunder på å finne ut **hva slags** tekst det er. Da vet du hva du skal lete etter.`,
        { tab: [["Sjanger", "Se etter", "Typiske ord"], ["<la noticia>", "hva, hvem, hvor, når", "<según, ayer, anunciar>"], ["<la carta al director>", "meningen og kravet", "<pido que, no es justo que>"], ["<el cuento>", "vendingen", "<de repente, entonces>"], ["<el folleto>", "tider, priser, råd", "<abierto, gratis, se recomienda>"], ["<el poema>", "bildene, lyden, det som mangler", "gjentakelser"]] },
        `Nå kommer én av hver. Alle er skrevet til boka. Les dem med de tre spørsmålene fra før: Hvem skriver? Til hvem? Hva vil de?

### 1. Nyheten`,
        les("Un pueblo se queda sin sillas", "La Gaceta del Duero, torsdag 6. august. Avis og landsby er oppdiktet.", `**FUENTELMONTE.** El Ayuntamiento de Fuentelmonte, de 318 habitantes, pidió ayer a los pueblos vecinos que le prestaran sillas. Según la alcaldesa, Pura Lobo, se espera que el próximo miércoles lleguen más de dos mil personas para ver el eclipse.

«Tenemos cielo para todos, pero solo noventa sillas», explicó. Los vecinos ya han sacado las suyas a la calle. También se usarán las de la iglesia, las del bar y una de dentista.

El pueblo no tiene hotel. La familia Arroyo alquila su pajar por ocho euros la noche, con derecho a desayuno y a gallina. «La gallina se llama Paca y no molesta», asegura el dueño.

No todos están contentos. «Llevamos veinte años pidiendo un médico dos días por semana», dice un vecino de 79 años. «Y ahora resulta que para mirar arriba sí hay autobuses.»`, "<prestaran> at de skulle låne bort (VG2-form) · <la alcaldesa> ordføreren · <el vecino> innbyggeren, naboen · <el pajar> høyloftet · <tener derecho a> ha rett til · <asegurar> forsikre · <ahora resulta que> nå viser det seg at"),
        `Nyheten er morsom, helt til siste avsnitt. Journalisten sier ikke selv at noe er urettferdig. Hen lar en mann på 79 si det, og slutter der. Det er et valg.

### 2. Leserbrevet

Et leserbrev vil ha noe. Finn kravet først, og se så etter hva brevskriveren egentlig savner.`,
        les("Quiten el cartel", "Leserbrev i samme avis", `Señora directora:

Le escribo por el cartel nuevo de la biblioteca: «Prohibido hablar». Tengo setenta y cuatro años y voy allí todos los días. No voy por los libros. Los libros ya los he leído.

Voy porque a las once llega don Anselmo, que no oye bien, y me pregunta qué dice el periódico. Yo se lo cuento. A veces opinamos. Nadie se había quejado nunca, excepto un estudiante, y él venía a dormir.

Entiendo que una biblioteca necesita silencio. Pero no es justo que el silencio sea solo para los que tienen con quién hablar en casa.

Pido que quiten el cartel de la sala pequeña. Solo de la pequeña. Y pido que alguien arregle la calefacción, ya que escribo.

Atentamente,

Teodora Vicente`, "<el cartel> skiltet · <opinar> si sin mening · <quejarse> klage · <excepto> unntatt · <justo> rettferdig · <quitar> ta bort · <ya que escribo> når jeg først skriver"),
        `Det viktigste står ett sted: <no es justo que el silencio sea solo para los que tienen con quién hablar en casa>. Hun sier aldri at hun er ensom. Merk også formen: <pido **que quiten**>, et krav med konjunktiv.

### 3. Fortellingen`,
        les("El ascensor", "Mikrofortelling", `Vivíamos en el noveno y el ascensor llevaba roto desde antes de que yo naciera. En la puerta había un papel: «Vuelvo en cinco minutos». Lo había puesto el técnico en 1998.

Nadie lo quitó nunca. Mi madre le limpiaba el polvo. Los niños hacíamos apuestas. Mi abuelo, que ya no podía bajar, decía que había que tener paciencia, porque cinco minutos son cinco minutos.

Un martes de marzo sonó el timbre del portal. Yo tenía diecisiete años. Abajo había un hombre muy mayor con una caja de herramientas.

–Perdonen el retraso –dijo–. Había cola.

Trabajó toda la tarde. A las siete se encendió una luz amarilla que no habíamos visto en la vida. Subimos a buscar al abuelo. Se había puesto la corbata.

Bajó solo. Nosotros corrimos por la escalera para llegar antes, nueve pisos, gritando. Cuando se abrieron las puertas, el ascensor estaba vacío.

En el espejo había un papel. Lo leo todos los días. Dice: «Vuelvo en cinco minutos».`, "<estar roto> være i ustand · <antes de que yo naciera> før jeg ble født (VG2-form) · <el polvo> støvet · <la apuesta> veddemålet · <el timbre> ringeklokka · <el portal> inngangen · <la herramienta> verktøyet · <la corbata> slipset · <el espejo> speilet"),
        `Noe umulig skjer, og ingen forklarer det. Slike tekster tåler mer enn én lesning, og da er jobben din å peke på **ordene** som støtter din: papiret, slipset, gjentakelsen.

### 4. Brosjyren`,
        les("Cielo de Salamanca", "Informasjonsark for besøkende. Stedet og opplysningene er ekte. Åpningstidene må du sjekke selv før du drar.", `**Qué es.** Una pintura del siglo XV que representa el cielo de una noche: constelaciones, signos del zodiaco, el Sol y Mercurio en sus carros. Se atribuye al pintor Fernando Gallego.

**Dónde estaba.** En el techo de la antigua biblioteca de la Universidad. Los estudiantes levantaban la vista y veían las estrellas a mediodía.

**Dónde está.** Solo se ha conservado alrededor de un tercio. Se trasladó a una sala del Patio de Escuelas Menores, a dos minutos de la fachada de la rana.

**Consejos.** La sala es muy oscura. Espere unos minutos hasta que sus ojos se acostumbren. No use *flash*. Se recomienda hablar en voz baja.

**¿Sabía que …?** Según un estudio reciente, los planetas están pintados en la posición que tenían en agosto de 1475.`, "<la constelación> stjernebildet · <el carro> vogna · <atribuirse a> tilskrives · <levantar la vista> se opp · <conservarse> bli bevart · <trasladar> flytte · <hasta que sus ojos se acostumbren> til øynene Deres venner seg til det"),
        `### 5. Diktet`,
        les("Lo que queda en la puerta", "Dikt fra veggavisa, uten navn", `Un felpudo con arena de tres playas.

Un paraguas que no es de nadie.

Una carta para alguien que se fue.

El olor del pan, que entra sin llamar.

La voz de una madre en un teléfono ajeno.

Un hueco en la pared, del tamaño de un hombro,

donde se apoya siempre la misma espera.

Y nosotros, que pasamos,

y decimos hasta luego,

y es verdad.`, "<el felpudo> dørmatta · <ajeno> en annens · <el hueco> fordypningen · <apoyarse> lene seg · <la espera> ventingen · <hasta luego> ha det (ordrett: til senere)"),
        `Diktet har nesten ingen verb før mot slutten. Det er en liste, og lista gjør jobben. Hvem eller hva er <la misma espera> som lener seg mot veggen? Det står ikke. Du har lov til å mene noe, så lenge du kan peke på hvorfor.

### Når du møter et ord du ikke kan

1. **Ligner det?** <Dimitir> → demisjonere. <Representar> → representere.
2. **Hva slags ord er det?** <-ción> og <-dad> er substantiv, <-mente> er adverb, <-ó> er noe som skjedde.
3. **Trenger jeg det?** Forstår du setningen uten, les videre.`,
        Eks("Hva betyr <la gallina no molesta>, hvis du ikke vet hva <gallina> er?", "Slags ord: <la> + ord på -a, altså et substantiv. Hun har et navn, Paca.", "Hun følger med rommet på et høyloft på landet. Et dyr, trolig et gårdsdyr.", "<No molesta> betyr «er ikke til bry». Et lite, rolig gårdsdyr. Høne er en god gjetning, og mer trenger du ikke."),
        Regel("Det som ikke står", "Spør en oppgave <¿Verdadero, falso o no se dice?>, betyr det tredje svaret at teksten verken bekrefter eller avkrefter. Da hjelper det ikke at det høres sannsynlig ut. Pek på linja. Finner du ingen linje, er svaret <no se dice>."),
        Tenk("I nyheten står det at sillene også kommer fra <una de dentista>. Hvorfor har journalisten tatt med det?", "Fordi det er en konkret og litt absurd detalj som viser hvor desperat landsbyen leter. Én slik detalj sier mer enn <faltan muchas sillas>. Den gjør dessuten at slutten treffer hardere."),
        Snakk("Les mikrofortellingen for hverandre, og stopp før siste avsnitt. Alle gjetter på spansk: <Creo que el ascensor … Puede que el abuelo …> Les så slutten. Hvem var nærmest, og er det noen som likte sin egen bedre?")
      ], oppg: [
        OS(2, "<¿Verdadero, falso o no se dice?>", "Fuentelmonte tiene menos de quinientos habitantes. | La gallina duerme en la iglesia. | El pueblo tiene médico dos días por semana. | La alcaldesa irá a ver el eclipse.", "Verdadero. | Falso. Está en el pajar. | Falso. Llevan veinte años pidiéndolo. | No se dice."),
        O(2, "Hvilken av de fem tekstene har som mål å a) endre noe, b) informere praktisk, c) fortelle hva som har skjedd, d) undre? Flere kan passe.", "a) Leserbrevet. b) Brosjyren. c) Nyheten. d) Fortellingen og diktet. Nyheten har også litt av a) i siste avsnitt."),
        O(3, "Hva ber Teodora om, og hva er den egentlige grunnen? Skriv én setning om hver, på spansk.", "<Pide que quiten el cartel de la sala pequeña (y que arreglen la calefacción).> <Necesita hablar con alguien, porque en casa seguramente no tiene con quién.>"),
        O(4, "Gi to ulike tolkninger av slutten i <El ascensor>. Støtt hver av dem med minst to ord eller setninger fra teksten.", "1) Bestefaren er død: Han <se había puesto la corbata>, <bajó solo>, heisen er tom. Lappen betyr at de venter på å møtes igjen. 2) Han har endelig kommet seg ut og nyter friheten: Han har ikke kunnet gå ned på mange år og skriver spøkefullt det samme som teknikeren. At fortelleren <lee todos los días> lappen, støtter helst den første."),
        O(4, "Diktet heter <Lo que queda en la puerta>. Plukk ut to av bildene, og forklar hva de forteller om huset. Skriv på spansk hvis du kan.", "For eksempel: <La carta para alguien que se fue muestra que en la casa la gente cambia mucho.> <El hueco en la pared muestra que alguien se ha apoyado allí durante años.> Begge bildene handler om tid."),
        W(5, "Velg én av de fem tekstene og skriv den om til en *annen* sjanger på spansk (120–140 ord). For eksempel: fortellingen som nyhet, eller nyheten som dikt.", "<(El ascensor, como noticia.) MADRID. Un técnico terminó el martes la reparación de un ascensor que había empezado en 1998. El hombre, que prefiere no dar su nombre, había dejado un papel en la puerta que decía: «Vuelvo en cinco minutos». «Había cola», explicó ayer a este periódico. Según los vecinos del edificio, de nueve plantas, nadie había llamado para quejarse. «Nos dijo cinco minutos», recuerda una mujer del cuarto. El primer viaje lo hizo el vecino más antiguo del noveno. Bajó solo y, cuando se abrieron las puertas, el ascensor estaba vacío. La policía no busca a nadie. «No ha desaparecido», dice su nieto. «Ha dejado una nota.» La compañía de ascensores ha anunciado que no cobrará el retraso. Tampoco ha querido decir cuándo llegará la factura.>")
      ] },
      { navn: "Skrive til noen", ferd: ["es11-skrive"], km: "KM12622", antall: 0, inn: [
        gloser("tekst"),
        `Før du skriver ett ord, må du vite to ting: **Hvem skal lese dette? Og hva vil jeg at de skal gjøre, føle eller vite etterpå?** Svaret bestemmer hilsenen, ordene, lengden og om det er plass til en vits.`,
        { tab: [["Til hvem", "Start", "Slutt"], ["en venn", "<Hola, Mateo: / ¡Hola, Mateo!>", "<Un abrazo, / Besos,>"], ["en voksen du kjenner litt", "<Hola, Nuria:>", "<Un saludo,>"], ["noen du ikke kjenner", "<Estimada señora Gil:>", "<Un cordial saludo,>"], ["en avis", "<Señora directora:>", "<Atentamente,>"]], t: "Etter hilsenen er det kolon på spansk, ikke komma. Det er en liten ting som gjør stort inntrykk." },
        `Nå følger fire modelltekster, med merknader under hver. Lån alt du vil av oppbyggingen. Setningene bør være dine egne.

### Modell 1: Fortellingen`,
        les("La maleta equivocada", "Oppgave: Skriv en fortelling der noen får noe som ikke er deres.", `La maleta era azul, como la mía. Tenía la misma rueda rota y la misma pegatina de un cactus. Por eso no me di cuenta hasta que la abrí en casa. Dentro había once relojes, todos parados, y un vestido de novia.

Mi madre dijo que llamara al aeropuerto. Llamé. Me contestó una máquina que hablaba muy bien y no decía nada. Esperé tres días. Cada noche les daba cuerda a los relojes, no sé por qué. Hacían un ruido como de lluvia.

El cuarto día sonó el teléfono. Era una mujer mayor.

–Creo que tengo su maleta –dijo–. Hay un pijama con dinosaurios y un libro que no he podido dejar. ¿Le importa que lo termine?

–No –le dije–. ¿Y a usted le importa que los relojes funcionen?

Hubo un silencio largo.

–¿Funcionan? –preguntó ella.`, "<la pegatina> klistremerket · <parado> stoppet · <el vestido de novia> brudekjolen · <que llamara> at jeg skulle ringe (VG2-form) · <dar cuerda a> trekke opp · <la máquina> maskinen"),
        `**Hva som er gjort:** Kulissene står i <imperfecto> (<era, tenía, había>) og handlingen i <indefinido> (<abrí, llamé, sonó>). Detaljene er få og rare: elleve klokker, ikke «mange ting». Dialogen får stå alene. Og slutten stopper ett skritt før forklaringen.

### Modell 2: Blogginnlegget`,
        les("Cinco cosas que nadie me dijo sobre hablar español", "Oppgave: Skriv et blogginnlegg om noe du har lært.", `¿Alguna vez has dicho «estoy bien» cuando te preguntaban la hora? Yo sí. Por eso escribo esto.

**Uno.** La gente habla a la vez. No es una pelea. Es una conversación.

**Dos.** «Ya voy» no quiere decir que alguien venga. Quiere decir que te ha oído.

**Tres.** Puedes vivir tres semanas con «vale», «claro» y «¿en serio?». Lo he probado.

**Cuatro.** Cuando te equivocas, nadie se ríe tanto como tú crees. Y si se ríen, luego te invitan a algo.

**Cinco.** Un día sueñas en español. No pasa nada especial en el sueño. Estás comprando cebollas. Pero te despiertas contentísimo.

¿Y a vosotros? ¿Qué os habría gustado saber antes? Os leo en los comentarios.`, "<a la vez> samtidig · <la pelea> krangelen · <la cebolla> løken · <contentísimo> kjempeglad · <os habría gustado> dere skulle ønske dere"),
        `**Hva som er gjort:** Den snakker rett til leseren, med <tú> og spørsmål. Korte punkter, én idé i hvert. Det personlige (<yo sí, lo he probado>) gjør rådene troverdige. Slutten inviterer til svar.

### Modell 3: Leserbrevet`,
        les("Una hora más", "Oppgave: Skriv et leserbrev der du ber om en endring.", `Señor director:

La biblioteca de mi barrio cierra a las dos en verano. Creo que debería abrir más horas, al menos hasta las cinco.

Muchos estudiantes compartimos habitación. En casa hay hermanos, televisión y cuarenta grados. La biblioteca es el único lugar fresco, tranquilo y gratis de todo el barrio. A las dos nos echan a la calle, justo cuando hace más calor.

Sé que abrir más horas cuesta dinero y que el personal también tiene derecho a vacaciones. Sin embargo, el año pasado el Ayuntamiento encontró dinero para una fuente nueva en la plaza. Es muy bonita. No se puede estudiar en ella.

Por eso propongo que la biblioteca abra hasta las cinco en julio y agosto, aunque sea solo una sala. Muchos la cuidaríamos como si fuera nuestra. Lo es.

Atentamente,

Hugo Romero, 16 años`, "<echar a la calle> kaste ut · <justo cuando> akkurat når · <el personal> de ansatte · <la fuente> fontenen · <como si fuera> som om den var (VG2-form)"),
        `**Hva som er gjort:** Meningen kommer i første avsnitt. Hver grunn er konkret. Motargumentet får plass og blir svart på (<Sé que … Sin embargo …>). Forslaget er tydelig og har konjunktiv: <propongo que … abra>. Humoren ligger i én setning.

### Modell 4: E-posten

Den formelle har du alt sett i 5C. Her er den uformelle, der du takker og spør om noe.`,
        les("Correo a Carmen", "Lucía skriver til bestemoren til Mateo", `#**Asunto:** <¡Gracias por las recetas!>

Querida Carmen:

Soy Lucía, la sevillana, la que grita en las videollamadas. Mateo me ha enseñado su receta de mole y hoy la hemos hecho. Ha salido negro, espeso y buenísimo, aunque faltaban tres chiles que aquí no existen. Amparo ha repetido. Dos veces.

Quería darle las gracias y pedirle un favor. Usted escribe «un puñado» de todo. ¿Un puñado de quién? Mateo tiene unas manos como sartenes y yo no.

Cuídese mucho. Ojalá venga un día a vernos.

Un abrazo muy fuerte,

Lucía`, "<espeso> tykk · <el chile> chilien · <repetir> forsyne seg igjen · <el puñado> neven (en neve full) · <la sartén> stekepanna · <cuídese> ta vare på Dem"),
        `**Hva som er gjort:** Hun sier hvem hun er, takker *konkret*, og stiller ett tydelig spørsmål. <Usted>, fordi Carmen er eldre, men varmt: <querida, un abrazo>. Formelt og kjølig er ikke det samme.

### Avsnittet som overbeviser

Et avsnitt med en mening har tre ledd: **mening, grunn, følge**. <Creo que el recreo debería ser más largo. Con diez minutos no da tiempo a comer y salir. Por eso muchos llegan a clase con hambre.>

### Sjekklista

Les teksten tre ganger til slutt, med ett ærend hver gang:

1. **Verbene.** Passer personen? Passer tida? Er det konjunktiv der det skal være det?
2. **Samsvaret.** <Las casas blancas>, ikke <las casas blanco>.
3. **Aksentene og tegnene.** <Hablo> er ikke <habló>. Står <¿> og <¡> foran?`,
        Eks("Gjør avsnittet bedre: <Tengo una vecina. La vecina canta. La vecina canta muy bien. Me gusta la vecina.>", "Slå sammen med <que>: <Tengo una vecina que canta muy bien.>", "Unngå gjentakelse med småord: <La escucho cada noche.>", "Legg til noe konkret: <Tengo una vecina que canta muy bien. La escucho cada noche, cuando friega los platos, y a veces friego los míos para acompañarla.>"),
        Feil("Mange oversetter setning for setning fra norsk: <En el fin de semana pasado yo y mi amigo fuimos en cine.>", "Tenk i spanske biter du kan: <El fin de semana pasado mi amigo y yo fuimos **al** cine.> Og <yo> står sist av høflighet."),
        Snakk("Byttelesing. Les teksten til en medelev, og gi tre tilbakemeldinger på spansk: <Lo mejor es … No entiendo bien … Yo cambiaría …> Ikke rett opp noe. Sett bare en strek under to steder som bør ses på én gang til.")
      ], oppg: [
        OS(1, "Hvilken hilsen og avslutning passer til …", "tu prima | el director de un museo que no conoces | un periódico", "Hola, Ana: … Un abrazo, | Estimado señor: … Un cordial saludo, | Señor director: … Atentamente,"),
        O(2, "Finn fire uttrykk i modellteksten «Una hora más» som du kan bruke i et helt annet leserbrev. Skriv dem opp med prikker der innholdet skal inn.", "For eksempel: <Creo que … debería …>, <Sé que … Sin embargo, …>, <Por eso propongo que …>, <aunque sea solo …>, <… es el único lugar …>."),
        W(3, "<Escribe un correo de 90–110 palabras para dar las gracias por algo concreto a una familia con la que has vivido una semana. Incluye un recuerdo y una pregunta.>", "<Querida familia Ortega: Llegué bien a casa, aunque mi maleta prefirió ir a Oporto. Quería daros las gracias por la semana, y sobre todo por la tarde en que Abuela Pili me enseñó a pelar una naranja sin romper la piel. Lo he intentado aquí con toda la clase mirando. Casi. Mi madre pregunta cómo hacéis las lentejas, porque no dejo de hablar de ellas. ¿Le echáis laurel o es otra cosa? Aquí ya ha nevado dos veces. He puesto vuestra foto en la nevera, al lado de la lista de la compra. Un abrazo para todos y otro más largo para el perro, Ingvild>"),
        O(4, "Her er et avsnitt fra et elevsvar. Skriv det bedre, uten å endre innholdet: <Yo pienso que los móviles son malos en la escuela. Los móviles son malos porque los alumnos mirar los móviles. Los alumnos no escucha. Y también los móviles son caros.>", "For eksempel: <En mi opinión, los móviles no deberían estar en clase. Cuando los alumnos los miran, no escuchan al profesor. Además, son caros y es fácil que se pierdan o se rompan. Por eso propongo que los dejemos en una caja hasta el recreo.>"),
        O(4, "«La maleta equivocada» stopper før vi får vite hvem kvinnen er. Skriv tre setninger på spansk som *kunne* vært forklaringen. Synes du at teksten ville blitt bedre med dem?", "For eksempel: <Mi marido era relojero. Cuando murió, todos los relojes se pararon el mismo día. El vestido es mío.> Mange vil si at teksten blir svakere, fordi leseren da ikke har noe igjen å gjøre. Andre vil gjerne vite det."),
        W(5, "<Escribe un texto de 180–220 palabras. Elige una de las tres tareas>.\n\na) <Un cuento que empiece con «Nadie había abierto aquella puerta en años».>\n\nb) <Una carta al director sobre algo que te parece injusto.>\n\nc) <Una entrada de blog titulada «Lo que no sale en las fotos».>", "<(b) Señora directora: Le escribo por el banco de la parada del autobús número 20. Lo quitaron en octubre y en su lugar pusieron una barra de metal inclinada. Según el Ayuntamiento, «permite un descanso breve». Tengo dieciséis años, estoy sano y juego al balonmano. En esa barra me canso. Cada mañana comparto la parada con una señora que lleva un bastón y dos bolsas. Antes se sentaba y me contaba cómo era el barrio cuando había vacas. Ahora se queda de pie y no cuenta nada, porque necesita el aire para otra cosa. Sé que el banco se cambió para que nadie durmiera en él por la noche. Entiendo que algunos vecinos tuvieran miedo. Sin embargo, me parece triste que la solución a que alguien no tenga cama sea que nadie tenga banco. Las dos cosas se pueden arreglar, pero no con una barra. Propongo que vuelvan a poner el banco antes de que llegue el invierno. Si no hay dinero, mi clase de taller puede construir uno. Ya lo hemos dibujado. Tiene respaldo y cabe una señora, dos bolsas y alguien que escucha. Atentamente, Jens Dahl>")
      ] },
      { navn: "Ett ord blir fem", ferd: ["es11-laereord"], km: "KM12621 KM12626", antall: 1, inn: [
        `Et ordforråd vokser ikke bare ett ord om gangen. Kan du <mover> (bevege), har du nesten gratis <el movimiento, el móvil, inmóvil, removible> og <la movilidad>. Trikset er å kjenne endelsene.

### Endelsene

Endelsen røper to ting: hva slags ord det er, og om det er hankjønn eller hunkjønn.`,
        { tab: [["Endelse", "Lager", "Eksempel"], ["<-ción, -sión>", "en handling (<la>)", "<invitar → la invitación>"], ["<-dad, -eza>", "en egenskap (<la>)", "<feliz → la felicidad>"], ["<-miento>", "en handling (<el>)", "<pensar → el pensamiento>"], ["<-dor, -ista, -ero>", "en person", "<nadar → el nadador>"], ["<-ería>", "et sted", "<pan → la panadería>"], ["<-mente>", "en måte", "<lento → lentamente>"], ["<-ble>", "noe som er mulig", "<comer → comestible, leer → legible>"]], t: "<-Mente> settes på hunkjønnsformen: <lento, lenta, lentamente>." },
        `### Forstavelsene

<Des-> og <in-> snur ordet: <aparecer → **des**aparecer, útil → **in**útil>. Foran p og b blir det <im->: <imposible>. Foran l og r: <ilegal, irreal>. <Re-> betyr «om igjen»: <leer → **re**leer>. <Ante-> er «før»: <anteayer>, i forgårs.

### En familie på besøk`,
        { f: F.flyt(["pan: brød", "panadero: baker", "panadería: bakeri", "panecillo: rundstykke", "empanada: pai med fyll", "compañero: kamerat"], { farger: ["oransje", "gronn", "gronn", "bla", "bla", "rod"] }), t: "Den siste overrasker mange: <Compañero> kommer av latin <cum panis>, den man deler brød *med*." },
        `### Små og store ord

<-Ito> og <-ita> gjør ting små, men oftest bare vennligere. <Un momentito> varer akkurat like lenge som <un momento>. I Mexico og Colombia brukes endelsen hele tida, også på ord du ikke skulle tro kunne bli mindre: <ahorita, igualito, solito>. Den motsatte, <-ón>, gjør ting store: <una silla, un sillón> (en lenestol).`,
        les("El diccionario de Amparo", "Amparo hjelper Jonas med leksa, onsdag 5. august. Skrevet ned av ham.", `Le pregunté a Amparo por qué no usa nunca un diccionario. «Porque en la cocina no hace falta», dijo. «Aquí las palabras se ven.» Y me lo demostró.

Cogió la sal. –Sal –dijo–. Lo que lleva sal está salado. Donde se guarda, el salero. Si pones demasiada, salas la sopa. Y si alguien tiene gracia, también tiene salero. Como Lucía.

Cogió un cuchillo. –Esto corta. Un corte. Lo que es corto lo has cortado. Y cuando alguien se corta hablando, es que le da vergüenza. Como tú.

Cogió un huevo. –Huevo. La que lo pone no se llama «huevera», se llama gallina. ¿Ves? Las reglas están muy bien hasta que llega una gallina.

Apunté quince palabras en diez minutos. Después me dio un plato de sopa. Le dije que estaba un poco salada. Me miró.

–¿Salada o sabrosa?

–Sabrosa –dije enseguida.

–Muy bien –dijo Amparo–. Ya hablas español.`, "<demostrar> vise, bevise · <el salero> saltbøssa; sjarm, humor · <cortarse> skjære seg; bli forlegen · <la huevera> eggeglasset · <la gallina> høna · <sabroso> smakfull"),
        `### Falske venner

Noen ord ser ut som gamle kjente og er helt fremmede. <Carpeta> kjenner du alt. Her er resten av gjengen.`,
        { tab: [["Spansk", "Betyr", "Betyr ikke"], ["<el éxito>", "suksess", "utgang (exit): <la salida>"], ["<sensible>", "følsom", "fornuftig: <sensato>"], ["<actualmente>", "for tida", "faktisk: <en realidad>"], ["<embarazada>", "gravid", "flau (embarrassed)"], ["<largo>", "lang", "stor (large): <grande>"], ["<la librería>", "bokhandel", "bibliotek (library)"], ["<realizar>", "gjennomføre", "innse (realize): <darse cuenta de>"], ["<el constipado>", "forkjølelsen", "forstoppelsen"]], t: "De fleste av dem lurer deg via engelsk, ikke via norsk. Det er engelsken du skal være mistenksom mot." },
        `### Å spørre et hjelpemiddel

Ordbok, oversetter og kunstig intelligens er gode til å svare hvis spørsmålet er godt. «Hva heter *bane* på spansk?» gir ti svar: <pista, cancha, vía, carril, órbita …> Spør heller slik:

- Hva slags bane? **Gi sammenhengen:** en setning, ikke et ord.
- Hvor? **Gi landet:** <cancha> i Argentina, <pista> i Spania.
- Til hvem? **Gi tonen:** til en venn eller i en rapport.
- Stemmer det? **Slå opp det spanske ordet tilbake** til norsk, og se om du kommer hjem igjen.

Da Thiago sa at han savnet <la cancha>, slo Jonas det opp og skrev i dagboka at Thiago savnet tennis. Oversetteren hadde ikke løyet. Den hadde bare ikke vært der.`,
        Eks("Du kjenner <peligro> (fare). Gjett <peligroso, peligrosamente> og <peligrosidad>.", "<-Oso> lager adjektiv: <peligroso> = farlig.", "<-Mente> på hunkjønnsformen: <peligrosa + mente> = farlig (på en farlig måte).", "<-Dad> er en egenskap: <la peligrosidad> = farligheten, hvor farlig noe er."),
        Feil("Mange skriver <rápidomente> og <la problema>.", "<Rápid**a**mente>, for endelsen vil ha hunkjønn, og aksenten blir med. Og <**el** problema, **el** tema, **el** sistema, **el** idioma> er hankjønn selv om de slutter på -a. De kommer fra gresk."),
        Visste("<Aficionado> (tilhenger, fan), <el rompecabezas> (puslespill, ordrett: hodeknekker) og <el sacacorchos> (korketrekker) er satt sammen på måter som er lette å gjennomskue. <El limpiabotas>? Den som pusser støvler. <El aguafiestas>? Den som heller vann på festen, altså gledesdreperen."),
        Tenk("Hvorfor er <la invitación> hunkjønn når <el movimiento> er hankjønn? Begge er jo handlinger.", "Fordi det er endelsen som bestemmer, ikke betydningen. Alle ord på <-ción> er hunkjønn, og alle på <-miento> er hankjønn. Kan du endelsene, slipper du å pugge artikkelen for hvert ord."),
        Snakk("Ordstafett. Lærer eller medelev sier et grunnord: <flor, libro, trabajar, color>. Lagene har to minutter på seg til å finne så mange i familien som mulig. Feil ord som *burde* ha funnes, får et halvt poeng hvis dere kan forklare hva det skulle betydd.")
      ], oppg: [
        OS(1, "Lag substantiv.", "crear | feliz | nadar (personen) | sentir | flor (stedet)", "la creación | la felicidad | el nadador / la nadadora | el sentimiento | la floristería"),
        OS(2, "Lag det motsatte med en forstavelse.", "posible | aparecer | legal | útil | hacer", "imposible | desaparecer | ilegal | inútil | deshacer"),
        OS(2, "Finn de falske vennene og rett setningene:", "Estoy embarazado, he olvidado tu nombre. | El concierto fue un gran salida. | He comprado un libro en la biblioteca.", "a) <Me da vergüenza, he olvidado tu nombre.> (<Embarazado> er «gravid».) b) <El concierto fue un gran **éxito**.> c) <He comprado un libro en la **librería**.>"),
        O(3, "Gjett hva ordene betyr, og si hva du bygde på: <la zapatería, inolvidable, el pescador, rápidamente, releer, la tristeza>.", "Skobutikken (<zapato> + sted), uforglemmelig (<in-> + <olvidar> + <-ble>), fiskeren (<pescar> + person), raskt (<-mente>), å lese om igjen (<re->), tristheten (<triste> + egenskap)."),
        O(4, "Amparo lager en ordfamilie av <sal> og en av <cortar>. Lag en slik liten forestilling selv på spansk, med én ting du holder i hånda, og fem ord.", "For eksempel med en bok: <Libro. Quien los vende es librero. Los compras en la librería. Un libro pequeño es un librito, aunque a veces pesa. Y una libreta es un libro que todavía no ha empezado.>"),
        W(5, "<Inventa cinco palabras que deberían existir en español. Usa prefijos y sufijos de verdad y escribe una definición de diccionario para cada una.>", "<Desdesayunar: volver a la cama después del desayuno como si no hubiera pasado nada. Lunesino: persona que tiene cara de lunes todos los días. Calcetinería: lugar donde están todos los calcetines que faltan. Antesiesta: momento en que alguien dice «solo voy a cerrar los ojos». Releíble: libro que se puede leer muchas veces; también, mensaje de una persona que te gusta.>")
      ] },
      { navn: "Hvordan du blir vurdert", km: "KM12622 KM12626", inn: [
        `Ingen lærer et språk for karakterens skyld, men det er greit å vite hva læreren ser etter. Det sparer deg for å bruke tid på feil ting.

### Rammene

Spansk nivå II går over VG1 og VG2. Karakterene underveis viser hvor du er. **Standpunktkarakteren** får du når faget er ferdig, altså etter VG2 for de fleste. Du har én standpunktkarakter, og den bygger på både det skriftlige og det muntlige. I tillegg kan du bli trukket ut til eksamen: **skriftlig**, som lages sentralt og gjennomføres på datamaskin, eller **muntlig**, som lages lokalt og har en forberedelsesdel.

Slik er ordningen i 2026. Reglene blir justert, så sjekk alltid **udir.no** (søk på «fremmedspråk nivå II») og spør læreren din. Der ligger også eksempler på oppgaver og en veiledning som forklarer hva som skal til for lav, middels og høy måloppnåelse.

### Hva som teller`,
        { tab: [["Det teller", "Det betyr i praksis"], ["at du blir forstått", "Budskapet kommer fram, også med feil."], ["at du svarer på oppgaven", "Sjanger, lengde og alle punktene er med."], ["at teksten henger sammen", "Avsnitt, bindeord, rød tråd."], ["at språket er variert", "Mer enn <es, hay, me gusta>."], ["at formene stort sett er riktige", "Verb, samsvar, rettskriving."], ["at du vet noe om verden der spansk snakkes", "Konkrete eksempler, ikke klisjeer."]], t: "En feilfri tekst på femti ord slår sjelden en rik tekst med noen feil." },
        `### To svar på samme oppgave

Oppgaven var: <Escribe sobre un lugar que es importante para ti. Explica por qué (120–150 palabras).> Her er to svar. Begge elevene har gjort jobben sin.`,
        les("Svar A (middels)", "Feilene står slik eleven skrev dem.", `Mi lugar importante es la cabaña de mis abuelos. La cabaña es en la montaña. Es pequeño y rojo. Yo voy a la cabaña en invierno y en verano. En invierno yo esquío y en verano yo nado en el lago. Me gusta mucho la cabaña porque es tranquilo. No hay internet, pero no es un problema.

Mi abuelo hace café en la mañana y mi abuela lee libros. Yo juego a las cartas con mi hermano. Él siempre gana. El año pasado nosotros vemos un alce cerca de la casa. Fue muy grande.

La cabaña es importante porque toda mi familia es allí. Cuando soy triste, pienso en la cabaña. Espero que voy a la cabaña en el verano otra vez.`, "<la cabaña> hytta · <esquiar> gå på ski · <el alce> elgen"),
        `**Det som er bra:** Alt er forståelig. Teksten har tre avsnitt, svarer på spørsmålet og har en fin detalj (broren som alltid vinner). Ordforrådet holder.

**Det som trekker ned:** Samme mønster i nesten hver setning (<la cabaña es, yo voy, yo esquío>). <Ser> og <estar> blandes: <**está** en la montaña, toda mi familia **está** allí, cuando **estoy** triste>. Samsvar: <pequeñ**a** y roj**a**>. Fortid: <**vimos** un alce, **era** muy grande>. Konjunktiv: <espero **ir**>, for det er samme person.`,
        les("Svar B (høy)", "", `Hay un banco delante de la biblioteca de mi pueblo. Es feo, está roto y todos los años el Ayuntamiento promete cambiarlo. Ojalá no lo cambie nunca.

Empecé a sentarme allí cuando tenía doce años, porque mi padre siempre llegaba tarde a buscarme. Al principio me enfadaba. Después me di cuenta de que desde ese banco se ve todo: quién corre para no perder el autobús, quién llora un poco antes de entrar en casa, quién ha comprado flores.

Un día se sentó a mi lado una señora a la que no conocía. Me preguntó qué leía. Le enseñé el libro. «Yo lo leí aquí mismo», me dijo, «pero entonces el banco era verde».

Ahora mi padre llega puntual, pero yo sigo yendo media hora antes. No es que el banco sea cómodo. Es que es el único lugar donde nadie me pide nada.`, "<prometer> love · <puntual> presis · <aquí mismo> akkurat her · <cómodo> behagelig"),
        `**Det som løfter:** Begynnelsen overrasker. Verbtidene samarbeider (<empecé, llegaba, me di cuenta>). Det er variert setningsbygning: <a la que no conocía, sigo yendo, no es que … sea>. Detaljene er valgt, ikke samlet. Slutten sier noe som ikke var sagt.

**Har den feil?** Nei, men den ville tålt tre–fire. Det er ikke feilene som skiller A og B. Det er at B *vil* noe med leseren.

### Fra A til B på tre grep

1. **Bytt to av «er»-setningene** med et annet verb: <La cabaña **se esconde** detrás de dos pinos.>
2. **Slå sammen to setninger** med <que, donde> eller <aunque>: <Voy a la cabaña **donde** mi abuelo hace el café más fuerte de Noruega.>
3. **Legg inn én ting som skjedde én gang**, med <indefinido>.

### Muntlig

Her teller det at samtalen *går*. Du skal kunne legge fram noe du har forberedt, og så svare på noe du ikke har forberedt. Fire ting hjelper mer enn uttalen:

- Si noe mer enn svaret: <Sí, y además …>
- Rett deg selv og gå videre: <Fue … no, era de noche.>
- Spør når du ikke skjønner: <¿Puede repetir la pregunta con otras palabras?>
- Ha tre konkrete eksempler klare fra land du vet noe om.`,
        Gjor("Ta en tekst du har skrevet tidligere i år. Bruk de tre grepene over, og ikke gjør noe annet. Legg de to versjonene ved siden av hverandre. Hva måtte du kunne for å gjøre det, som du ikke kunne da du skrev den første?", "Før og etter"),
        Tenk("Svar A har kanskje seks–sju feil, og læreren retter alle med rødt. Hva er faren med det?", "At eleven bare ser feilene og ikke ser at teksten er forståelig og har gode detaljer, og at neste tekst blir kortere for å unngå feil. To–tre ting å jobbe med er bedre enn sju.")
      ], oppg: [
        O(1, "Hvilke av disse bør du sjekke på udir.no eller med læreren før eksamen, og ikke stole på en bok om? a) hvor lenge eksamen varer, b) at <ojalá> tar konjunktiv, c) hvilke hjelpemidler som er tillatt, d) hvordan karakterene settes.", "a), c) og d). Slike regler endres. Grammatikken i b) står seg lenger."),
        O(2, "Rett de seks feilene som er nevnt i svar A, og skriv setningene helt ut.", "<La cabaña **está** en la montaña. Es **pequeña y roja**. El año pasado **vimos** un alce cerca de la casa. **Era** muy grande. Toda mi familia **está** allí. Cuando **estoy** triste, pienso en la cabaña. Espero **ir** a la cabaña en verano otra vez.>"),
        O(3, "Skriv første avsnitt av svar A på nytt med de tre grepene. Behold innholdet.", "For eksempel: <Mis abuelos tienen una cabaña roja que se esconde detrás de dos pinos, en la montaña. Voy en invierno, cuando se puede esquiar hasta la puerta, y en verano, cuando el lago ya no duele. No hay internet. El verano pasado intenté encontrar cobertura subido a una mesa, hasta que mi abuela me preguntó si buscaba pájaros.>"),
        O(4, "Gi svar B tre spørsmål du ville stilt eleven i en muntlig samtale etterpå. Ett skal handle om teksten, ett om språket og ett om noe større.", "For eksempel: <¿Por qué dices que nadie te pide nada en ese banco? ¿Qué diferencia hay entre «empecé a sentarme» y «me sentaba»? ¿Crees que en las ciudades modernas faltan lugares así? ¿Cómo son las plazas en los países donde se habla español?>"),
        W(5, "<Contesta a la misma tarea: un lugar que es importante para ti, 120–150 palabras. Después escribe en noruego dos cosas que has hecho bien y una que quieres mejorar.>", "<Mi lugar no existe en el mapa. Es el asiento de atrás del coche de mi madre, a la derecha, en los viajes largos. Allí aprendí a leer, porque no había otra cosa que hacer entre Hamar y Trondheim. Allí supe que mis padres se separaban, y también allí, dos años después, me di cuenta de que ya no me dolía. El cristal está frío y, si apoyas la cabeza, oyes el coche por dentro. De noche las luces pasan por el techo como peces. Ahora tengo diecisiete años y puedo sentarme delante. Me preguntan si quiero. Digo que no, que voy mejor atrás. Mi madre me mira por el espejo y no dice nada. Creo que ella también tiene un asiento. – Bra: Jeg bruker både <indefinido> og nåtid, og jeg har ett bilde som går gjennom. Vil bli bedre: flere bindeord.>")
      ] },
      { navn: "Lappen med en feil", km: "KM12620 KM12621", inn: [
        { f: nota(["Ojalá la gente no me contesta en inglés.", "Hablo despacio, pero hablo."], { b: 560 }), t: "Mandag 10. august." },
        `Lucía leste den først. Hun lo. Så sluttet hun å le.

– <Aquí hay un error>, sa hun.

Det er det. Etter <ojalá> skal det stå <conteste>. I seks uker har lappene vært skrevet i feilfri colombiansk, feilfri argentinsk, feilfri guatemalansk, feilfri spansk fra Spania og feilfri chilensk. Nå er det plutselig noen som gjør en typisk VG1-feil.`,
        les("El error", "Mandag 10. august, kl. 8.20. Skrevet ned av Mateo.", `–Entonces es Jonas –dijo Thiago–. Por fin. El vikingo.

–No soy yo –dijo Jonas–. Yo ya no digo «contesta». Lucía me lo corrigió el jueves. «Conteste.» Lo he escrito veinte veces. –Enseñó la mano. Lo llevaba escrito en la mano.

–¿Y dónde lo dijiste?

–En la panadería. Al oído de Lucía. Con un bebé durmiendo al lado.

Amina había dejado de comer.

–Repite eso –dijo–. ¿Lo dijiste bajito?

–Bajísimo.

–Entonces el que escribe oyó el error, pero no lo corrigió –dijo Amina, despacio–. Lo copió. Podía corregirlo. Todas las otras notas están perfectas. ¿Por qué copia alguien un error?

–Porque no sabe español –dijo Thiago.

–Sabe cinco –dijo Ixchel.

–Porque le parece importante que sea exacto –dijo Irene–. Porque no son sus palabras. Son de Jonas.`, "<el vikingo> vikingen · <al oído> i øret · <durmiendo> sovende · <copiar> skrive av, kopiere · <exacto> nøyaktig"),
        `Irene sier det viktigste, og hun sier det nesten i forbifarten. Den som skriver av en feil uten å rette den, har bestemt seg for noe: Dette er ikke mine ord, og jeg skal ikke tukle med dem.

Det er uvanlig. De fleste av oss retter litt når vi gjengir hva andre har sagt, ofte uten å merke det. Vi pynter på setningen, vi kutter den, eller vi husker meningen og glemmer ordene. Nuria gjorde det på husmøtet lørdag.

Journalister og historikere prøver å la være. Siterer du noen, skal feilen være med. Skal du vise at du har sett den, skriver du <(sic)> etter, som er latin for «slik».`,
        les("Caso: la letra (6)", "Aminas notatbok, mandag 10. august, om kvelden.", `Hechos nuevos:

1. El autor oye muy bien. Oyó una frase dicha al oído en una tienda.

2. El autor copia, no corrige.

3. El autor estaba en la panadería el jueves a las ocho.

Le he preguntado a Jonas quién había en la cola. Una madre, un bebé, Lucía, la panadera, dos chicas con maletas y un señor con un paraguas.

He vuelto a la página de la Plaza Mayor. «Un señor con un paraguas.»

–Mateo –le he dicho–, ¿quién lleva paraguas en agosto?

Mateo ha dejado de lavarse los dientes.

No lo escribo todavía. Nuria me enseñó una cosa: primero se comprueba. Mañana, a las siete menos cuarto, voy a estar despierta. Y voy a releer este cuaderno desde la primera página, pero esta vez voy a leer solo lo que hacen los que no hablan.`, "<dicho al oído> hvisket i øret · <la maleta> kofferten · <comprobar> sjekke · <releer> lese om igjen"),
        Gjor("Gjør det samme som Amina før du leser kapittel 7. Bla gjennom boka fra 1A, og les bare det de gjør som *ikke* snakker. Skriv opp alt du finner, med sidetall. Skriv navnet på et ark, brett det og legg det bakerst i boka.", "Det brettede arket"),
        `### Hva du kan nå

Dette er ikke en prøve. Det er en liste du kan gå til en medelev med, og si «spør meg».`,
        { tab: [["Jeg kan …", "Prøv med"], ["få med meg hovedsaken i to minutter tale", "Lydmeldingen i 6A"], ["forklare en ting jeg ikke vet navnet på", "tre ting i rommet"], ["fortelle noe på ett minutt med pause og replikk", "køen, døra, dyret"], ["kjenne igjen fem sjangre på ti sekunder", "en spansk nettavis"], ["skrive til en fremmed og til en venn", "samme beskjed, to ganger"], ["lage fem ord av ett", "<flor, sol, mar>"]] }
      ], oppg: [
        OS(1, "<¿Quién lo dice?>", "Sabe cinco. | El vikingo. | Son de Jonas. | Aquí hay un error.", "#Ixchel | #Thiago | #Irene | #Lucía"),
        O(2, "Skriv lapp nummer seks uten feilen, og forklar regelen for en som går på 10. trinn.", "<Ojalá la gente no me **conteste** en inglés. Hablo despacio, pero hablo.> Etter <ojalá> står verbet i konjunktiv, for det er et ønske. Verb på <-ar> bytter a til e."),
        O(3, "Hva betyr <sabe cinco>, og hvorfor er det et godt svar?", "At den som skriver, «kan fem» slags spansk. Thiago mener at feilen betyr at personen ikke kan språket, men de fem første lappene viser at hen hører og gjengir fem varianter helt nøyaktig."),
        O(4, "Amina skriver opp tre nye fakta. Hvilket av dem er en slutning, og hvor sikker er den?", "Alle tre er egentlig slutninger. Nummer 2 er sikrest: Lappen har den samme feilen som Jonas gjorde. Nummer 1 og 3 forutsetter at ingen har fortalt det videre. Jonas holdt historien for seg selv til mandag, men Lucía kan ha fortalt den til noen, så helt sikkert er det ikke. Men lappen har feilen slik den ble sagt i butikken, ikke rettelsen."),
        O(3, "**Test deg selv.** Skriv på spansk: a) La meg tenke litt. b) Det var ikke det jeg mente. c) Plutselig gikk lyset. d) Jeg foreslår at vi spør ham. e) Det er en ting man bruker for å åpne flasker.", "a) <A ver, déjame pensar.> b) <No es eso lo que quería decir.> c) <De repente se apagó la luz.> d) <Propongo que le preguntemos.> e) <Es una cosa que se usa para abrir botellas.>"),
        W(5, "<Cuenta la historia de las seis notas a alguien que no la conoce. Tienes 150 palabras. No des ninguna solución, pero termina con una pregunta que no deje dormir.>", "<En una casa de Salamanca viven veintidós jóvenes que hablan la misma lengua y no siempre se entienden. Un lunes de julio aparece una nota en el tablón. Empieza con «ojalá» y pide café. El lunes siguiente pide alguien para jugar al baloncesto. Después, un coche, un poco de silencio, una corrección. Seis lunes, seis deseos, la misma letra. Lo raro es la voz: cada nota habla un español distinto, como si la misma mano tuviera seis bocas. Lo más raro es que cada deseo ya lo había dicho alguien en voz alta, o en voz baja. Todos lo reconocen. Nadie lo ha escrito. Mientras tanto, la casa cambia. Hay una cesta en la pared, aguacates los domingos y dos horas de silencio. Alguien ha escuchado a todos. Y a esa persona, ¿quién la ha escuchado?>")
      ] }
    ],
    sam: ["Jeg bestemmer meg for hva jeg lytter etter, og bruker småordene som veiskilt.", "Jeg kan kjøpe meg tid, ta ordet, være uenig og rydde opp.", "Jeg forteller i tre deler: scene, vending, slutt. Pausen kommer før det morsomme.", "Jeg ser på sjangeren først og spør hvem som skriver, til hvem og hvorfor.", "Jeg velger hilsen, tone og ord etter hvem som skal lese.", "Jeg kan gjette ord ut fra endelser og familie, og jeg kjenner de vanligste falske vennene.", "Jeg vet hva som teller når jeg blir vurdert, og hvor jeg finner reglene."],
    samf: F.flyt(["Hvem?", "Til hvem?", "Hvorfor?", "Hvordan?"], { farger: ["bla", "gronn", "oransje", "rod"] })
  }]);
}];
