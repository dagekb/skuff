/* Spansk 11, kapittel 4: Bygge bedre setninger (uke 4, 20. til 26. juli, og mandag 27. juli) */
BOKER["spansk-11"].mer = [...(BOKER["spansk-11"].mer || []), () => {
  const V = BOKER["spansk-11"].verktoy(), { ut, q, gloser, boy, Sam, nota, oppslag, tid, les, O, OS, ON, W, Feil, Regel, Tenk, Snakk, Visste, Gjor, Eks, B } = V;
  const brikke = (x, y, t, f, b) => `<rect x="${x}" y="${y}" width="${b}" height="46" rx="8" fill="${f}"/><text x="${x + b / 2}" y="${y + 31}" font-size="22" font-weight="700" text-anchor="middle" fill="#fff">${q(t)}</text>`;
  const seLo = F.svg(600, 196, `${brikke(20, 34, "Le", "#8a3f5e", 76)}${brikke(106, 34, "lo", "#256d85", 76)}${brikke(192, 34, "doy a Marta.", "#5f6b6f", 190)}<path d="M16 24L390 90M16 90L390 24" stroke="#c4372c" stroke-width="5" opacity=".75"/>${brikke(20, 124, "Se", "#8a3f5e", 76)}${brikke(106, 124, "lo", "#256d85", 76)}${brikke(192, 124, "doy a Marta.", "#5f6b6f", 190)}<text x="404" y="66" font-size="19" fill="var(--ink)">to l-er på rad går ikke</text><text x="404" y="154" font-size="19" fill="var(--ink)">så den første blir se</text>`, { alt: "Le lo doy a Marta er strøket over. Se lo doy a Marta er riktig.", maks: 600 });
  return ut([{
    navn: "Bygge bedre setninger", laer: ["å bruke to småord samtidig: me lo, te la, se lo", "å binde sammen med que, quien, donde og lo que", "å si at noe begynner, slutter, pleier å skje eller nettopp har skjedd", "å vise sammenheng med bindeord", "å bruke todo, otro, ninguno, cada og demasiado"],
    inn: [`Hittil har du lært former. Nå lærer du å sette dem sammen. Forskjellen på en elev som kan spansk, og en som *høres ut* som om hen kan spansk, ligger ofte i de små leddene: <se lo dije>, <lo que pasa es que>, <acabo de>, <sin embargo>.

Uke fire er også uka da folk i huset slutter å være høflige og begynner å kjenne hverandre. Det er mer lyd, flere våte håndklær og lengre setninger.`, { f: F.flyt(["Ordene", "Småordene", "Leddene", "Avsnittet"], { farger: ["bla", "gronn", "oransje", "rod"] }), t: "Slik er kapitlet bygd: fra de minste delene til hele avsnitt." }],
    del: [
      { navn: "To småord samtidig", ferd: ["es11-dobbel"], km: "KM12619 KM12623", antall: 1, inn: [
        `«Gir du meg den?» Spansk legger både <me> og <la> foran verbet: <¿**Me la** das?> Regelen er kort: **Personen først, tingen etterpå.** Rekkefølgen endrer seg aldri, samme hvor de står.`,
        { tab: [["Tingen", "Gir du meg …?", "Jeg gir deg …"], ["<el pan>", "<¿Me lo das?>", "<Te lo doy.>"], ["<la sal>", "<¿Me la das?>", "<Te la doy.>"], ["<los vasos>", "<¿Me los das?>", "<Te los doy.>"], ["<las llaves>", "<¿Me las das?>", "<Te las doy.>"]], t: "Småordet for tingen følger kjønn og tall, akkurat som ellers." },
        { f: seLo, t: "Regelen som ikke har noen unntak." },
        `### Le blir se

<Le> og <les> kan ikke stå foran <lo, la, los> eller <las>. Da blir de til <se>. Dette <se> har ingenting med <se llama> å gjøre. Det er bare <le> i forkledning.

<Le doy el libro **a Marta**. → **Se lo** doy.> Blir det uklart hvem <se> er, legger du til personen: <Se lo doy **a ella**, no **a él**.>`,
        les("Las muestras", "Aminas notatbok, tirsdag 21. juli.", `Necesitaba muestras de letra. Les pedí a todos la misma frase, escrita a mano: «Mañana lloverá en el patio». Algunos me la dieron con gusto. A otros tuve que pedírsela tres veces.

Camila me la escribió en un papel rosa. Redonda. No es. Thiago me la dio en una servilleta. Ilegible. No es. Mateo dibujó la lluvia y se olvidó de la frase. Se la pedí otra vez y me dibujó un paraguas.

Beltrán escribe como un libro del siglo XIX. Me puse nerviosa y se lo enseñé a Irene. Ella comparó las letras con una lupa y negó con la cabeza: las «eles» no son iguales.

Nuria no quiso dármela. «¿También yo?», dijo. Al final me la dio, con tres faltas que había puesto a propósito. No es.

Don Eusebio me la dio enseguida, en mayúsculas, como escribe todo en el libro de la portería. Con las mayúsculas no se puede comparar nada. No sirve.

Me faltan Yanira e Ixchel. Se lo diré mañana.`, "<la muestra> prøven · <la servilleta> servietten · <ilegible> uleselig · <la lupa> forstørrelsesglasset · <negar con la cabeza> riste på hodet · <a propósito> med vilje · <las mayúsculas> store bokstaver · <no sirve> duger ikke"),
        `Finn alle småordparene: <me la dieron, pedírsela, me la escribió, se la pedí, se lo enseñé, dármela, me la dio, se lo diré>. For hvert par spør du: Hvem? Hva?

### Foran eller bakpå

De samme to stedene som før: foran et bøyd verb, eller bakpå infinitiv, <-ndo>-form og oppfordring. Henger de bakpå, skrives alt i **ett ord**, og da trengs nesten alltid aksent, fordi trykket ellers ville flyttet seg.`,
        { tab: [["Foran", "Bakpå"], ["<Te lo voy a explicar.>", "<Voy a explicártelo.>"], ["<Se la quiero pedir.>", "<Quiero pedírsela.>"], ["<Me lo está contando.>", "<Está contándomelo.>"], ["<No me lo digas.>", "<Dímelo.>"]], t: "Oppfordring uten <no>: bakpå. Med <no>: foran. Det er samme regel som i 3E." },
        Sam([["Yanira", "¿Dónde está mi sudadera gris?"], ["Jonas", "Se la presté a Mateo."], ["Yanira", "¡Pero si es mía!"], ["Jonas", "Ya. Me la dejaste tú a mí."], ["Yanira", "Te la dejé a ti. ¿Me la puedes devolver?"], ["Jonas", "Se la pido a Mateo. Él se la ha dejado a Thiago."]], ["Hvor er den grå hettegenseren min?", "Jeg lånte den bort til Mateo.", "Men den er jo min!", "Ja. Du lånte den til meg.", "Jeg lånte den til deg. Kan du gi meg den tilbake?", "Jeg spør Mateo om den. Han har lånt den bort til Thiago."], "<Prestar> og <dejar> er begge «låne bort». Genseren kom tilbake etter ni dager."),
        Eks("Skriv «Jeg kjøpte dem (skoene) til henne» og «Kjøp dem til henne!» med to småord.", "Hvem: henne, altså <le>. Hva: skoene, altså <los>.", "<Le> foran <los> blir <se>: <Se los compré.>", "Oppfordring: bakpå, i ett ord, med aksent: <¡Cómpraselos!>"),
        Feil("Mange skriver <Le lo dije> eller <Lo te doy>.", "<**Se** lo dije> og <**Te lo** doy>. Personen først, og aldri to l-ord på rad."),
        Tenk("<Se lo di.> Hvor mange ulike personer kan <se> være her?", "Fire: ham, henne, dem og Dem (<usted> og <ustedes>). Sammenhengen må avgjøre, eller du legger til <a él, a ella, a ellos, a usted>."),
        Snakk("Send fem ting rundt i gruppa, og fortell hele tida hva som skjer: <Se lo doy a Nora. Nora me lo devuelve. ¿Me lo pasas?> Den som sier <le lo>, får alle fem.")
      ], oppg: [
        OS(1, "Bytt ut ordene i kursiv med to småord.", "Te doy *el pan*. | Me traes *las fotos*. | Nos enseñan *la casa*. | Te mando *los apuntes*.", "Te lo doy. | Me las traes. | Nos la enseñan. | Te los mando."),
        OS(2, "Bytt ut alt som kan byttes.", "Doy el libro a Marta. | Mandé las fotos a mis padres. | Explico la regla a Jonas. | Devuelvo las llaves a la directora.", "Se lo doy. | Se las mandé. | Se la explico. | Se las devuelvo."),
        OS(2, "Flytt småordene til det andre stedet de kan stå.", "Te lo quiero decir. | Voy a mandárselo. | Me la está enseñando. | ¿Puedes dármelas?", "Quiero decírtelo. | Se lo voy a mandar. | Está enseñándomela. | ¿Me las puedes dar?"),
        ON(3, "Skriv på spansk:", "Kan du gi meg den? (boka) | Jeg sa det til henne i går. | Ikke si det til ham! | Forklar det for meg.", "¿Me lo das? / ¿Me lo puedes dar? / ¿Puedes dármelo? | Se lo dije ayer. / Se lo dije a ella ayer. | ¡No se lo digas! | Explícamelo."),
        O(4, "Hvem har hettegenseren til Yanira nå, og hvem har hatt den? Tegn veien med piler, og skriv hvert ledd på spansk med <se la>.", "Yanira → Jonas → Mateo → Thiago. Thiago har den. <Yanira se la dejó a Jonas. Jonas se la prestó a Mateo. Mateo se la ha dejado a Thiago.>"),
        W(5, "<Inventa una cadena de rumores en una escuela: cinco personas y una noticia que cambia un poco cada vez. Usa se lo o se la en cada paso.>", "<El lunes, la profesora de Música llegó con una mano vendada. Se lo dije a Ola. Ola se lo contó a su hermana, pero le dijo que era el brazo. Ella se lo explicó a toda la clase de Química: la profesora se había roto los dos brazos. Un chico se lo escribió a su madre, que es enfermera. La madre se lo preguntó a la profesora en el supermercado. «Me corté con un pan», dijo ella, y se lo enseñó. Era un pan muy duro.>")
      ] },
      { navn: "Som, der og det som", ferd: ["es11-relativ"], km: "KM12622 KM12623", antall: 1, inn: [
        `Norsk har et ord som ofte forsvinner: «boka (som) jeg leser». På spansk forsvinner det aldri: <el libro **que** leo>. <Que> brukes om både folk og ting, og det er ordet som gjør to korte setninger til én ordentlig.`,
        { tab: [["To setninger", "Én setning"], ["<Tengo un amigo. Toca el bajo.>", "<Tengo un amigo **que** toca el bajo.>"], ["<Es la casa. Vivimos en ella.>", "<Es la casa **en la que** vivimos.>"], ["<Es la chica. Viajo con ella.>", "<Es la chica **con quien** viajo.>"], ["<Es el pueblo. Nací allí.>", "<Es el pueblo **donde** nací.>"]] },
        `### Preposisjonen skal foran

Norsk henger «med», «i» og «på» på slutten: «jenta jeg snakker *med*». Det går ikke på spansk. Preposisjonen må stå **foran** <que>, og da får <que> gjerne artikkelen til det ordet det gjelder: <la chica **con la que** hablo, los amigos **en los que** pienso>. Om mennesker kan du bruke <quien>: <la chica **con quien** hablo>.`,
        les("Gente de La Higuera", "Irenes blogg, onsdag 22. juli. Hun nevner ingen ved navn, for det ville vært uhøflig.", `Llevo casi cuatro semanas en una casa donde nadie se parece a nadie. Hoy los describo, sin nombres. El que se reconozca, que se calle.

Hay un chico que piensa tanto antes de hablar que a veces ya hemos cambiado de tema. Lo que dice es casi siempre bueno.

Hay una chica a la que le encanta tener razón, y lo peor es que la tiene. Duerme cuatro horas y quiere que los demás duerman dos por la tarde.

Hay una mujer que grita en la cocina y deja galletas en el pasillo por la noche. Cree que no sabemos quién es.

Hay un muchacho con quien se puede hablar de todo, menos de serpientes. Dice que en medicina no son necesarias.`, "<parecerse a> ligne på · <el que se reconozca> den som kjenner seg igjen · <lo peor> det verste · <los demás> de andre · <la galleta> kjeksen · <la serpiente> slangen"),
        les("Gente de La Higuera (sigue)", "", `Hay una señora que dice que todo va bien. Lo dice tantas veces que da miedo.

Hay un hombre que lleva paraguas los días en que no llueve. Es un señor al que todos gritan y que, ahora que lo pienso, nunca nos ha pedido que repitamos nada.

Hay una estudiante que habla una lengua en la que se escribió un libro famoso hace casi quinientos años, y que llora con los anuncios de champú.

Y luego está la persona de la que no sé nada, la que escribe. Lo que más me gusta de ella es que no pide cosas grandes. Lo que no entiendo es por qué no firma. Lo que me pregunto cada lunes, cuando bajo la escalera, es si algún día pedirá algo que yo pueda darle.`, "<ahora que lo pienso> nå når jeg tenker på det · <el anuncio> reklamen · <firmar> skrive under"),
        `### Det som

<Lo que> betyr «det (som)» og peker på en hel tanke, ikke på en ting med kjønn: <**Lo que** dice es casi siempre bueno. No entiendo **lo que** pasa.> Det er også en fin måte å åpne en setning på når du vil at folk skal høre etter: <**Lo que** me molesta es el ruido.>

### Redningen når du mangler et ord

Det er her relative setninger virkelig lønner seg. Kan du ikke ordet, forklar det.`,
        { tab: [["Mal", "Eksempel", "Ordet"], ["<Es una cosa que …>", "<… sirve para abrir botellas.>", "<el abridor>"], ["<Es una cosa con la que …>", "<… se corta el pan.>", "<el cuchillo>"], ["<Es un sitio donde …>", "<… se compran medicinas.>", "<la farmacia>"], ["<Es una persona que …>", "<… arregla grifos.>", "<el fontanero>"], ["<Es lo que …>", "<… sientes antes de un examen.>", "<los nervios>"]], t: "Med fem maler kan du snakke om alt du ikke kan navnet på." },
        Eks("Slå sammen: <Este es el banco. Siempre me siento en este banco.>", "Hva har de felles? <El banco>.", "Hvilken preposisjon trenger verbet? <Sentarse **en**>.", "<En> + artikkel + <que>: <en el que>. Om steder kan du også bruke <donde>.", "<Este es el banco en el que siempre me siento.> Eller: <… donde siempre me siento.>"),
        Feil("Mange skriver <La película vimos ayer> og <La chica que hablo con>.", "<La película **que** vimos ayer> og <La chica **con la que** hablo>. Du kan ikke kutte <que>, og du kan ikke la preposisjonen stå igjen alene til slutt."),
        Regel("Quien eller que?", "Uten preposisjon er det <que>, også om folk: <la mujer **que** grita>. Med preposisjon kan du velge: <la mujer **con quien** hablo> eller <**con la que** hablo>. I skriftspråket møter du også <la cual>, som betyr det samme."),
        Tenk("Irene skriver <El que se reconozca, que se calle>. Hvorfor konjunktiv to ganger?", "<Que se calle> er et ønske eller en ordre til en tredje person: «la ham tie». <El que se reconozca> handler om en person hun ikke vet hvem er. Den siste bruken lærer du mer om på VG2."),
        Snakk("Spill alias. Forklar ti ord uten å si dem og uten å bruke hendene: <Es una cosa que …, es un sitio donde …, es lo que …> Forklar også én person i klassen, men bare med noe fint.")
      ], oppg: [
        OS(1, "Sett inn <que>, <donde> eller <lo que>.", "El libro ___ leo es aburrido. | La ciudad ___ vivo es pequeña. | No entiendo ___ dices. | La señora ___ cocina se llama Amparo.", "que | donde | lo que | que"),
        OS(2, "Hva er det? Svar med ett ord.", "Es una cosa con la que abres la puerta. | Es una persona que escribe libros. | Es un sitio donde duermes cuando viajas. | Es lo que bebes cuando tienes sed.", "la llave | el escritor / la escritora | el hotel / el albergue | el agua"),
        OS(3, "Slå sammen til én setning.", "Tengo una prima. Vive en Chile. | Es el chico. Juego con él. | Esta es la mesa. Estudio en ella. | Me dio un regalo. Me gustó mucho.", "Tengo una prima que vive en Chile. | Es el chico con el que juego. / Es el chico con quien juego. | Esta es la mesa en la que estudio. / Esta es la mesa donde estudio. | Me dio un regalo que me gustó mucho."),
        ON(3, "Skriv på spansk:", "Læreren jeg liker best, er fra Peru. | Det jeg trenger, er kaffe. | Det er vennene jeg reiser med. | Huset vi bodde i, var gammelt.", "El profesor que más me gusta es de Perú. / La profesora que más me gusta es de Perú. | Lo que necesito es café. | Son los amigos con los que viajo. / Son los amigos con quienes viajo. | La casa en la que vivíamos era vieja. / La casa donde vivíamos era vieja."),
        O(4, "Hvem i huset beskriver Irene? Sett navn på minst fire, og skriv hvilket ledd med <que> som avslører dem.", "Jonas (<que piensa tanto antes de hablar>, det sto alt i e-posten til Mateo), Lucía (<quiere que los demás duerman dos por la tarde>), Amparo (<que grita en la cocina>), Beltrán (<en medicina no son necesarias>), Nuria (<que dice que todo va bien>), don Eusebio (<que lleva paraguas>), Ixchel (<que habla una lengua …>)."),
        W(5, "<Describe a cinco personas de un lugar que conoces bien, sin nombres, como hace Irene. Usa que, con quien, al que y lo que.> (110–130 ord)", "<En mi autobús hay un conductor que saluda a todos, incluso a los perros. Hay una señora con quien hablo del tiempo desde hace dos años y de la que no sé ni el nombre. Hay un chico al que siempre se le cae el móvil en la misma curva. Lo que no entiendo es por qué no lo guarda antes. Hay una niña que lleva una trompeta más grande que ella y que nunca ha tocado para nosotros. Y hay un hombre que lee el mismo libro desde enero. Lo que más me gusta es que nadie habla. Lo que más me gustaría es que un día alguien lo hiciera.>")
      ] },
      { navn: "Begynne, slutte og pleie", ferd: ["es11-perifrasis"], km: "KM12620 KM12623", antall: 1, inn: [
        `Spansk har en samling verbpar som sier hvor i handlingen du er: rett før, midt i, nettopp ferdig, eller i gang igjen. Norsk bruker ofte småord som «nettopp», «fremdeles» og «igjen». Spansk legger det i verbet.`,
        { tab: [["Spansk", "Norsk", "Eksempel"], ["<acabar de> + inf.", "nettopp ha gjort", "<Acabo de llegar.>"], ["<volver a> + inf.", "gjøre igjen", "<Volvió a llover.>"], ["<dejar de> + inf.", "slutte å", "<Dejé de fumar.>"], ["<ponerse a> + inf.", "sette i gang å", "<Se puso a llorar.>"], ["<soler> + inf.", "pleie å", "<Suelo madrugar.>"], ["<seguir> + <-ndo>", "fortsette å", "<Sigue lloviendo.>"], ["<llevar> + tid + <-ndo>", "ha gjort i så lang tid", "<Llevo un mes estudiando.>"]], t: "Lær mellomordet sammen med verbet. Det lar seg ikke gjette." },
        `Det er verdt å merke seg at <acabo de llegar> står i **nåtid**, selv om det skjedde for litt siden. I fortid blir det <**acababa** de llegar>: jeg hadde nettopp kommet.

<Llevar> er også i nåtid der norsk sier «har»: <**Llevo** tres años jugando.> Vil du si det motsatte, bruker du <sin>: <Llevo dos días **sin** dormir.>`,
        { f: tid([[6, "llevo esperando", "strek", 82]], { lapp: "ahora" }), t: "<Llevo una hora esperando.> Det begynte før og pågår ennå, derfor nåtid." },
        les("Entrevista: el hombre de la puerta", "Fra veggavisa La Hoja, torsdag 23. juli. Yanira stilte spørsmålene, så høyt at de er trykt med store bokstaver.", `**DON EUSEBIO, ¿CUÁNTO TIEMPO LLEVA AQUÍ?** No grite, hija, que despierta a la higuera. Llevo treinta y un años abriendo esta puerta. Empecé en septiembre de 1995. Entonces no había ordenadores. Había una lista, y yo solía perderla.

**¿NO SE ABURRE?** Dejé de aburrirme el segundo día. Una puerta es como un teatro. Unos acaban de llegar, otros están a punto de irse. Yo sigo sentado en la misma silla y el mundo pasa por delante con maletas.

**¿QUÉ HA CAMBIADO EN ESTOS AÑOS?** Antes la gente volvía a las tres de la mañana y se ponía a cantar debajo de la ventana. Ahora vuelve a las tres y se pone a mirar el móvil. Yo prefería lo otro. Cantaban mal, pero cantaban juntos.`, "<estar a punto de> være like ved å · <la maleta> kofferten · <debajo de> under · <juntos> sammen"),
        les("Entrevista: el hombre de la puerta (sigue)", "", `**¿POR QUÉ LLEVA PARAGUAS CUANDO HACE SOL?** Era de mi mujer. Ella ya no lo necesita, y yo no he dejado de llevarlo. Además, algún día acertaré.

**CUÉNTENOS ALGO QUE NO SEPAMOS.** Mi abuela Felisa, que era de un pueblo de Burgos, me contaba que una vez, cuando ella tenía ocho años, se hizo de noche a mediodía. Las gallinas se fueron a dormir y los pájaros dejaron de cantar. Yo también tenía ocho años cuando me lo contó, y se lo volvía a pedir todas las noches. Nunca he vuelto a oír una historia mejor.

**¿Y QUÉ VA A HACER AHORA?** Regar. Son casi las nueve. Y después, ya veremos. Acaban de decirme que en agosto termino.

**¿QUÉ?** Nada, hija. Que hace calor.`, "<acertar> treffe, ha rett · <hacerse de noche> bli natt · <la gallina> høna · <el pájaro> fuglen · <regar> vanne · <ya veremos> vi får se"),
        `Yanira hørte ikke det siste ordentlig. Hun var opptatt med å skrive.

Legg merke til hvor mye verbparene bærer av fortellingen: <no he dejado de llevarlo> sier noe annet enn <lo llevo>. Det første sier at han kunne sluttet, og at han har valgt å la være.

### Nesten, men ikke helt

To uttrykk til: <estar **a punto de**> (være like ved å), som står i intervjuet, og <**tratar de**> (prøve å). Begge tar infinitiv: <El tren está a punto de salir. Trata de dormir.>`,
        Eks("Skriv «Jeg har akkurat sluttet å spille fotball, men jeg trener fremdeles» på spansk.", "«Har akkurat» + «sluttet å»: to verbpar etter hverandre. <Acabo de dejar de …>", "«Spille fotball» i infinitiv: <jugar al fútbol>.", "«Trener fremdeles»: <sigo entrenando>, med <-ndo>.", "<Acabo de dejar de jugar al fútbol, pero sigo entrenando.>"),
        Feil("Mange skriver <Sigo a vivir aquí, dejé fumar> eller <suelo de comer>.", "<Sigo **viviendo** aquí> (<-ndo>), <dejé **de** fumar>, <suelo **comer**> (ingenting imellom)."),
        Visste("<Dejar> alene betyr «la», «forlate» eller «låne bort». <Dejar **de**> er «slutte å». Derfor er <Dejé a mi novio> (jeg gjorde det slutt) og <Dejé de ver a mi novio> (jeg sluttet å treffe kjæresten min) to nokså ulike beskjeder."),
        Tenk("Don Eusebio sier <Una puerta es como un teatro>. Forklar bildet med to eksempler fra teksten.", "Folk kommer inn og går ut som på en scene: <Unos acaban de llegar, otros están a punto de irse.> Han sitter på samme plass som en tilskuer: <Yo sigo sentado en la misma silla y el mundo pasa por delante.>"),
        Snakk("Fortell hvem du er, bare med verbparene: <Llevo … -ndo, suelo …, acabo de …, he dejado de …, sigo …, quiero volver a …> Den andre gjentar det viktigste: <O sea, llevas …>")
      ], oppg: [
        OS(1, "Oversett til norsk.", "Acabo de comer. | Sigue lloviendo. | Volveré a llamar. | Suelen cenar tarde. | Se pusieron a bailar.", "a) Jeg har nettopp spist. b) Det regner fremdeles. c) Jeg skal ringe igjen. d) De pleier å spise kveldsmat sent. e) De satte i gang å danse."),
        OS(2, "Sett inn <a, de> eller ingenting.", "Dejó ___ hablar. | Suelo ___ correr. | Volvimos ___ perder. | Acaba ___ salir. | Me puse ___ leer.", "de | #(ingenting) | a | de | a"),
        ON(3, "Skriv på spansk:", "Jeg har bodd her i fire år. (med <llevar>) | Hun sluttet å spille piano. | Vi venter fremdeles. | De har nettopp dratt. | Jeg har ikke sovet på to dager.", "Llevo cuatro años viviendo aquí. | Dejó de tocar el piano. | Seguimos esperando. | Acaban de irse. / Se acaban de ir. | Llevo dos días sin dormir."),
        OS(3, "<Contesta según la entrevista:>", "¿Desde cuándo trabaja don Eusebio en La Higuera? | ¿De quién era el paraguas? | ¿Qué hicieron las gallinas? | ¿Qué hacía antes la gente a las tres de la mañana?", "Desde septiembre de 1995. | Era de su mujer. | Se fueron a dormir (a mediodía). | Se ponía a cantar debajo de la ventana."),
        O(4, "Regn ut: Don Eusebio er født i 1961. I hvilket år fortalte bestemoren historien første gang? Hun var født i 1897. Hvilket år handler historien om?", "Han var åtte år i 1969 (eller 1970, avhengig av bursdagen). Hun var åtte i 1905. Historien handler altså om 1905, mer enn seksti år før han hørte den."),
        W(5, "<Haz una entrevista inventada a alguien que lleva muchos años haciendo lo mismo: un árbitro, una conductora, un profesor de natación. Cuatro preguntas y cuatro respuestas, con seis perífrasis.>", "<–¿Cuánto tiempo lleva enseñando a nadar? –Llevo veintiséis años mojada. –¿Sigue teniendo paciencia? –Sigo teniendo una, pero la uso poco. –¿Qué suele decir el primer día? –Suelo decir que el agua no muerde. Un niño me contestó una vez que yo tampoco, y dejé de decirlo. –¿Qué ha aprendido? –Que los que se ponen a llorar en el borde son los que después no quieren salir. Acabo de despedirme de un señor de ochenta años. Ayer cruzó la piscina por primera vez. Hoy ha vuelto a hacerlo, para estar seguro.>")
      ] },
      { navn: "Bindeord", ferd: ["es11-binde"], km: "KM12622 KM12623", antall: [1, 0, 1, 1, 1], inn: [
        gloser("binde"),
        `Uten bindeord er en tekst en haug med setninger. Leseren må selv gjette hvordan de henger sammen, og gjetter gjerne noe annet enn du mente. Med bindeord holder du hånda på styret.

### Årsak og følge

Det er samme sak, sett fra hver sin side. Spørsmålet er hva som kommer **etter** bindeordet.`,
        { tab: [["Etter bindeordet kommer …", "Eksempel"], ["årsaken: <porque, ya que, como>", "<Me quedo **porque** llueve.>"], ["følgen: <así que, por eso, por lo tanto>", "<Llueve, **así que** me quedo.>"], ["en ting, ikke en setning: <por, debido a, gracias a>", "<Me quedo **por** la lluvia.>"]], t: "<Como> (siden, ettersom) står helt først: <Como llueve, me quedo.>" },
        `### Motsetning

<Pero> er hverdagsordet. <Sin embargo> er sterkere og står gjerne først i en ny setning, med komma etter. <Aunque> bygger motsetningen inn i setningen. <En cambio> setter to ting side om side.`,
        { tab: [["Bindeord", "Eksempel"], ["<pero>", "<Es caro, pero bueno.>"], ["<sin embargo>", "<Es caro. Sin embargo, todos lo compran.>"], ["<aunque> + faktum", "<Aunque **es** caro, lo compro.>"], ["<aunque> + «skulle være»", "<Aunque **sea** caro, lo compraré.>"], ["<en cambio>", "<Yo duermo. Lucía, en cambio, no.>"], ["<no … sino>", "<No es vino, sino café.>"]], t: "<Sino> retter noe som er feil. Kommer det et bøyd verb etter, heter det <sino que>." },
        `### To leserbrev

Veggavisa *La Hoja* spurte: Skal vi lete etter den som skriver lappene? Her er to svar, trykt fredag 24. juli. Bindeordene er uthevet.`,
        les("Sí: queremos dar las gracias", "Leserbrev av Thiago", `Hace once días jugaba solo. Ahora somos doce, **así que** no soy neutral.

**En primer lugar**, no buscamos a un ladrón. Buscamos a alguien que nos ha hecho un favor, y dar las gracias es lo mínimo. **Además**, si sabemos quién es, podremos preguntarle qué necesita. Quizás nadie lo ha hecho todavía.

Sé que algunos piensan que así se rompe la magia. Los entiendo. **Sin embargo**, la magia me parece una excusa para no hacer preguntas. **En cambio**, una conversación puede durar más que una nota.

**Por lo tanto**, propongo que sigamos buscando. Con cariño, pero con lupa.`, "<el ladrón> tyven · <lo mínimo> det minste · <la excusa> unnskyldningen · <con cariño> med omtanke"),
        les("No: que siga escribiendo", "Leserbrev av Irene", `**Como** soy curiosa, también quiero saberlo. **Aunque** me muera de ganas, creo que es mejor no buscar.

**Por un lado**, quien no firma tiene una razón. A lo mejor es tímido, a lo mejor le gusta estar tranquilo. Nosotros no tenemos derecho a decidir por esa persona. **Por otro lado**, las notas funcionan **porque** no sabemos de quién son. Cuando leo «ojalá» en el tablón, pienso: ¿podría hacerlo yo? **Si** supiera que es de Mateo, pensaría: que lo haga Jonas.

No digo que no importe quién es, **sino que** importa más lo que pide.

**En resumen**, dejemos de mirar la letra y leamos las palabras.`, "<curioso> nysgjerrig · <morirse de ganas> dø av lyst · <tímido> sjenert · <tener derecho a> ha rett til · <si supiera> hvis jeg visste (VG2-form)"),
        `Begge er korte, og begge er gode. Begge tar med hva motparten mener, og svarer på det. Det er det som skiller en drøfting fra en klage.

### Oppskrift på en drøfting

1. Si hva saken er, og hvor du står: <En mi opinión, … Creo que …>
2. Første grunn: <En primer lugar, …>
3. En grunn til: <Además, …>
4. Det andre sier: <Es verdad que … Sin embargo, …>
5. Trekk slutningen: <Por lo tanto, … En resumen, …>`,
        Eks("Bind sammen med to ulike bindeord: <El autobús es lento. Es barato. Lo cojo todos los días.>", "Treg og billig er en motsetning: <Aunque el autobús es lento, es barato>.", "At du tar det, er en følge: <así que lo cojo todos los días>.", "<Aunque el autobús es lento, es barato, así que lo cojo todos los días.> I Latin-Amerika: <lo tomo>."),
        Feil("Mange skriver <No es mi hermano, pero mi primo> og begynner hver setning med <Y>.", "Når du retter noe som er feil, er det <**sino**>: <No es mi hermano, **sino** mi primo.> Og bytt ut annenhver <y> med <además> eller et punktum."),
        Tenk("Irene skriver <dejemos de mirar la letra y leamos las palabras>. Hva slags form er <dejemos> og <leamos>, og hva betyr setningen?", "Det er <nosotros> i konjunktiv, brukt som oppfordring: «la oss slutte å se på skriften, og la oss lese ordene». Slik sier du «la oss» på spansk. <Vamos a dejar …> går også."),
        Snakk("Debatt med kort. Skriv åtte bindeord på kort og del dem ut. Temaet er <¿Deben las casas de estudiantes tener portero?> Du får bare snakke når du legger et kort og bruker ordet riktig.")
      ], oppg: [
        OS(1, "Årsak, følge, motsetning eller tillegg?", "sin embargo | además | por lo tanto | ya que | incluso", "#motsetning | #tillegg | #følge | #årsak | #tillegg"),
        OS(2, "Velg riktig bindeord.", "Estoy cansado, (así que / porque) me voy a la cama. | (Como / Porque) no había pan, comimos arroz. | No es difícil, (pero / sino) largo. | Me gusta el mar. (Además / Sin embargo), no sé nadar.", "así que | Como | sino | Sin embargo"),
        OS(3, "Skriv om med ordet i parentes.", "Hace frío, pero salimos. (aunque) | No fui porque estaba enferma. (como) | Estudió mucho. Aprobó. (por eso) | Yo cocino. Él no cocina. (en cambio)", "Aunque hace frío, salimos. | Como estaba enferma, no fui. | Estudió mucho, por eso aprobó. / Estudió mucho. Por eso aprobó. | Yo cocino. Él, en cambio, no cocina. / Yo cocino. Él, en cambio, no."),
        O(3, "Les de to leserbrevene. Skriv på norsk det beste argumentet hos hver av dem, og hvilket motargument hver av dem tar med.", "Thiago: Å takke er det minste man kan gjøre, og da kan man spørre hva personen selv trenger. Han tar med at magien kan bli borte. Irene: Lappene virker fordi alle føler seg truffet når de ikke vet hvem de er fra. Hun innrømmer at hun selv er nysgjerrig."),
        O(4, "Sett teksten sammen med fire bindeord, så den henger sammen: <Mi hermano toca la batería. Toca bien. Toca a las once de la noche. Los vecinos no están contentos. Mis padres compraron una batería electrónica. Hace menos ruido.>", "For eksempel: <Mi hermano toca la batería y toca bien. **Sin embargo**, toca a las once de la noche, **así que** los vecinos no están contentos. **Por eso** mis padres compraron una batería electrónica, **ya que** hace menos ruido.>"),
        W(5, "<Escribe una carta a La Hoja (unas 130 palabras) sobre este tema: «En esta casa la música debe apagarse de tres a cinco». Di si estás a favor o en contra, da dos razones y contesta a un argumento de los otros.>", "<En mi opinión, la norma es buena, aunque a mí me gusta la música a todas horas. En primer lugar, hay personas que duermen mal por la noche debido al calor. Para ellas la siesta no es un lujo, sino una necesidad. Además, dos horas no son mucho: en el patio o con auriculares se puede escuchar lo que uno quiera. Es verdad que por la tarde la casa se queda un poco triste sin canciones. Sin embargo, el silencio también es una cosa que se puede compartir. Como vivimos juntos, tenemos que ceder todos un poco. Por lo tanto, propongo que respetemos la norma durante una semana y que luego hablemos otra vez. En resumen: música sí, pero no en la oreja de los demás.>")
      ] },
      { navn: "Alle, ingen, noe, for mye", ferd: ["es11-mengde"], km: "KM12619 KM12623", antall: 1, inn: [
        `Noen ord forteller hvor mange eller hvor mye, uten tall. De er blant de vanligste i språket, og norske elever gjør de samme fire feilene med dem år etter år.`,
        { tab: [["", "Ting", "Folk"], ["noe, noen", "<algo>", "<alguien>"], ["ingenting, ingen", "<nada>", "<nadie>"], ["alt, alle", "<todo>", "<todo el mundo>, <todos>"]], t: "<Todo el mundo> er entall: <Todo el mundo **sabe**.>" },
        `### Dobbel nekting er riktig

På norsk blir to nektinger til et ja. På spansk må de være to når <nada, nadie, nunca> eller <ninguno> står **etter** verbet: <**No** veo **nada**. **No** viene **nadie**.> Står det nektende ordet **foran** verbet, trengs ikke <no>: <**Nadie** viene.>

Dette er noe annet enn de to nektingene i 3D. Der sto de i hver sin setning, på hver sin side av <que>, og da opphevet de hverandre. Her er de i samme setning, og da forsterker de hverandre.

Et råd: Finn verbet først. Kommer det noe nektende etter det, må det også stå noe nektende foran.`,
        les("Aquí no duerme nadie", "Lucía skriver til broren Hugo i Sevilla, fredag 24. juli kl. 16.40.", `Hugo, no me vas a creer. Son casi las cinco y todavía no he dormido nada.

En esta casa todo el mundo es muy simpático, pero nadie sabe lo que es una siesta. A las tres y media Thiago puso música. A las cuatro alguien se puso a practicar con la trompeta. ¿Quién trae una trompeta a una residencia? A las cuatro y cuarto Jonas subió y bajó la escalera catorce veces «para hacer ejercicio». Las conté todas.

Así que salí al rellano en pijama. Allí estaban Amina y Yanira, sentadas en un escalón, comiendo pipas. El portero estaba subido a una escalera de mano y cambiaba la bombilla del techo. Dije, bastante alto, a nadie y a todos:

–¡Ojalá bajéis la música a la hora de la siesta! Sois muy simpáticos, ¡pero no estáis solos!

Yanira dijo que ella no tenía ninguna música. Amina lo apuntó. Ninguna de las dos bajó nada.`, "<simpático> hyggelig · <el rellano> trappeavsatsen · <el escalón> trappetrinnet · <las pipas> solsikkefrøene · <la escalera de mano> stigen · <la bombilla> lyspæra · <el techo> taket"),
        les("Aquí no duerme nadie (sigue)", "", `Me volví a la cama con una almohada en cada oreja. Demasiado calor para dos almohadas. Demasiada gente para una sola escalera.

¿Sabes qué es lo peor? Que mañana me lo voy a pasar bien con ellos otra vez. Cada día dicen alguna tontería y cada noche me río hasta que me duele la tripa. El otro día Jonas me preguntó si «siesta» se escribe con ce. Le dije que sí. Todavía no ha descubierto nada.

Dile a mamá que como bien, que hay muchas lentejas y que no tengo ningún problema. No le digas lo de la trompeta. Y dile a papá que ganamos el Mundial, por si no se ha enterado. Un beso.`, "<la almohada> puta · <la tontería> tøyset · <la tripa> magen · <descubrir> oppdage · <por si> i tilfelle · <enterarse> få med seg"),
        `### De som retter seg etter ordet

<Todo, mucho, poco, demasiado, otro> og <alguno> bøyes etter det ordet de hører til. <Cada> bøyes aldri.`,
        { tab: [["", "Entall", "Flertall"], ["hele, alle", "<todo el día, toda la casa>", "<todos los días, todas las casas>"], ["for mye, for mange", "<demasiado ruido, demasiada sal>", "<demasiados coches>"], ["en annen, andre", "<otro café, otra vez>", "<otros, otras>"], ["hver", "<cada noche>", "finnes ikke"]], t: "Foran et adjektiv er <demasiado> alltid likt: <demasiado caras>." },
        `<Todo el día> er «hele dagen», og <todos los días> er «hver dag». Det er en liten forskjell i skrift og en stor forskjell i arbeidstid.

### Noen, ingen

<Alguno> og <ninguno> mister <-o> foran hankjønn entall: <alg**ún** día, ning**ún** problema>. I hunkjønn skjer ingenting: <alguna vez, ninguna nota>. Alene har de hele formen: <¿Tienes problemas? No, **ninguno**.>

Og ett ord du skal slutte å si: <un otro>. Det heter bare <otro>: <¿Me pones **otro** café?>`,
        Eks("Oversett «Ingen sa noe, og hun så ingen hun kjente».", "«Ingen» foran verbet trenger ikke <no>: <Nadie dijo …>", "Men etter et nektende ord blir «noe» til <nada>: <Nadie dijo **nada**>.", "«Så ingen»: etter verbet, altså <no … a nadie>. <A> fordi det er en person.", "«Hun kjente»: Det finnes ingen slik person, så her trengs en konjunktiv i fortid: <que conociera>. Den lærer du på VG2.", "Med det du kan nå: <Nadie dijo nada, y no vio a nadie conocido.>"),
        Feil("Fire klassikere: <Un otro día. Todo el mundo saben. Veo nadie. Cada los días.>", "<**Otro** día. Todo el mundo **sabe**. **No** veo **a** nadie. **Todos** los días> eller <**Cada** día.>"),
        Tenk("<Alguien ha llamado.> – <¿Ha llamado alguien?> – <No ha llamado nadie.> Hvorfor bytter ordet i den siste?", "Fordi setningen er nektende. I nektende setninger blir <alguien> til <nadie>, <algo> til <nada> og <alguno> til <ninguno>."),
        Snakk("Beskriv rommet ditt, kjøleskapet hjemme eller sekken din med minst åtte av ordene: <todo, nada, nadie, ningún, algún, demasiado, otro, cada>. Den andre gjetter hvilke to opplysninger som er løgn.")
      ], oppg: [
        OS(1, "Sett inn <algo, alguien, nada> eller <nadie>.", "No tengo ___ en la nevera. | ¿Hay ___ en casa? | No conozco a ___ aquí. | ¿Quieres beber ___?", "nada | alguien | nadie | algo"),
        OS(2, "Sett riktig form av <demasiado>.", "___ gente | ___ caro | ___ higos | ___ horas | ___ lejos", "demasiada | demasiado | demasiados | demasiadas | demasiado"),
        ON(3, "Skriv på spansk:", "Jeg har ingen søsken. | Alle vet det. | Vil du ha en kaffe til? | Hun sa aldri noe. | Jeg leser hver dag.", "No tengo ningún hermano. / No tengo hermanos. | Todo el mundo lo sabe. / Todos lo saben. | ¿Quieres otro café? | Nunca dijo nada. / No dijo nunca nada. | Leo todos los días. / Leo cada día."),
        O(4, "Finn og rett fem feil: <Cada los lunes hay un otro papel en el tablón. Todo el mundo lo leen, pero nadie no sabe quién es. Yo tampoco sé algo.>", "<**Todos** los lunes hay **otro** papel en el tablón. Todo el mundo lo **lee**, pero nadie sabe quién es. Yo tampoco sé **nada**.> De fem: <todos los> (eller <cada lunes>), <otro>, <lee>, <no> må bort etter <nadie>, og <nada>."),
        O(4, "Forklar forskjellen på <No dijo nada> og <No creo que no dijera nada>. Du trenger ikke kunne den siste verbformen for å svare.", "I den første forsterker to nektinger hverandre: Han sa ingenting. I den andre står nektingene i hver sin setning og opphever hverandre: Jeg tror ikke at han lot være å si noe. Jeg tror altså at han sa noe."),
        W(5, "<Escribe un mensaje de queja que también sea cariñoso, como el de Lucía. Usa nadie, nada, ningún, todo el mundo, demasiado y cada.> (100–120 ord)", "<Querida familia: En esta casa nadie cierra el champú. Cada mañana encuentro la botella tumbada, como un animal muerto, y todo el mundo dice que no ha sido. Tenemos demasiados zapatos en la entrada. Ayer conté diecinueve, y somos cuatro. Ningún par estaba junto. Papá canta demasiado alto, pero no me molesta cuando se sabe la letra. No se sabe ninguna letra. No pido nada imposible: una botella cerrada, un camino hasta la puerta y una canción terminada. A cambio prometo no dejar más vasos en mi habitación. Sé que hay siete. Cada uno tiene su historia. Os quiero. Kaia.>")
      ] },
      { navn: "Den fjerde mandagen", km: "KM12620 KM12621", inn: [
        les("El domingo del rastro", "Camila til Andrés i Bogotá, søndag 26. juli. Hun har nettopp spist to avokadoer.", `Andrés: le cuento. Hoy fuimos once al rastro. En la furgoneta de Amparo caben nueve, así que Beltrán y Jonas fueron en bici.

Salimos a las nueve en punto. Amparo no es de las que esperan: Mateo corrió media calle con un zapato en la mano. Ixchel iba delante, con la ventanilla abierta, y no decía nada. Llevaba un mes soñando con aquello.

El rastro está a las afueras, en La Aldehuela, al lado del río. Hay de todo: camisetas, loros, destornilladores, sandías y un señor que vende solo llaves viejas. Ixchel encontró los aguacates enseguida. Costaban tres euros el kilo. Cogió uno, lo apretó un poco y lo olió. Después abrazó a la vendedora, que no entendía nada.

Compramos nueve kilos. En la furgoneta nadie podía moverse. Por la tarde hizo guacamole para toda la casa, con sal, limón y cilantro, nada más. Amparo lo probó, esperó un momento y dijo: «Está bien». Aquí eso es una declaración de amor.`, "<caber> få plass · <en punto> presis · <la ventanilla> bilvinduet · <el loro> papegøya · <el destornillador> skrutrekkeren · <la sandía> vannmelonen · <apretar> trykke, klemme · <oler> lukte · <la declaración> erklæringen"),
        `Prisen og selgeren er oppdiktet. Markedet i La Aldehuela er ekte og holdes på søndager.

Så ble det mandag.`,
        { f: nota(["Ojalá bajéis la música", "a la hora de la siesta.", "Sois muy simpáticos, pero no estáis solos."], { b: 560 }), t: "Mandag 27. juli." },
        `Lucía leste den tre ganger. «Vosotros», sa hun. Så så hun på Amina, og Amina begynte å bla.

Lappen svarer på noe Lucía ropte i trappa tre dager før. Ordene er nesten de samme. I lappen er utropstegnene borte. Det gjør mer enn man skulle tro. Det Lucía sa i trappa, var en klage fra en som ikke hadde fått sove. Det som henger på tavla, er et ønske fra en man får lyst til å hjelpe. Samme setning, annen stemme.

Musikken var av fra klokka tre samme dag. Den hadde egentlig vært forbudt siden husmøtet, men det var ingen som hadde brydd seg om *vedtaket*. Thiago hengte en lapp på høyttaleren sin: <**Duermo de tres a cinco. Firmado: el altavoz.**> Trompeten flyttet ned til elva, der den fant et publikum av ender.`,
        { f: oppslag("LIBRO DE LA PORTERÍA", [["LUN 20 · 23.50", "JONAS SIN LLAVE. OTRA VEZ."], ["MAR 21 · 16.00", "PAQUETE PARA BELTRÁN. PESA."], ["JUE 23 · 21.30", "REGADA LA HIGUERA."], ["VIE 24 · 16.15", "CAMBIADA LA BOMBILLA DEL 2.º."], ["SÁB 25 · 22.10", "HAN LLAMADO MUY BAJITO."], ["", "ABRO. ES CAMILA. LLORABA UN POCO."], ["", "LE HE DADO UN HIGO. YA NO LLORA."]], { b: 620, s: 18 }), t: "En side fra boka som ligger i losjen. Alle kan bla i den, og nesten ingen gjør det." },
        les("Caso: la letra (4)", "Aminas notatbok, mandag 27. juli.", `Cuarta nota. Esta vez yo estaba allí. Lucía lo dijo el viernes, a las cuatro y pico, en la escalera. Estábamos Yanira y yo. Lo apunté y todo.

O sea: o fue Yanira o fui yo. Yo no fui, creo.

He hablado con Yanira. Dice que no, y que además estaba en la cocina cuando Camila pidió su tinto, pero que nunca ha estado en la portería con Ixchel. Es verdad. Tiene coartada.

Mi hipótesis sigue siendo la misma: alguien escribe lo que oye. Pero nadie ha podido oír las cuatro cosas. He repasado las listas dos veces. Hay algo que no veo.

Irene me ha dicho una cosa rara esta noche: «Amina, tú siempre apuntas quién habla. ¿Apuntas también quién está callado?».

Le he dicho que claro que sí. Después he mirado el cuaderno.

No lo apunto.`, "<y pico> og litt til · <la coartada> alibiet · <repasar> gå gjennom · <callado> stille, taus"),
        Tenk("Hva er det Amina har oppdaget om sin egen metode?", "At listene hennes ikke er fullstendige. Hun har skrevet opp dem som snakker, og regnet med at det er alle som er der. Det er en feil mange gjør, også historikere: De stilleste kommer ikke med i kildene."),
        `### Skjøteverktøyet samlet

Alt i kapitlet gjør samme jobb: Det fester noe til noe annet.`,
        { tab: [["Hva du vil", "Verktøyet"], ["vise til hvem og hva", "<me lo, te la, se los>"], ["beskrive en ting nærmere", "<que, con quien, donde, lo que>"], ["si hvor i handlingen du er", "<acabo de, sigo -ndo, dejo de>"], ["vise hvorfor og likevel", "<por lo tanto, sin embargo, aunque>"], ["si hvor mye", "<todo, ningún, demasiado, cada>"]] }
      ], oppg: [
        OS(1, "<¿Verdadero, falso o no se sabe?>", "Once personas fueron al rastro. | Los aguacates eran muy caros. | Amparo odió el guacamole. | Camila lloraba el sábado porque echaba de menos a su familia.", "Verdadero. | Falso. Costaban tres euros el kilo. | Falso. Dijo que estaba bien. | No se sabe. El libro no lo explica."),
        O(2, "Hvilke tre ord i lapp nummer fire viser at den er skrevet slik de snakker i Spania?", "<Bajéis, sois, estáis>: alle tre er <vosotros>-former. Kommaet og resten kunne vært skrevet hvor som helst."),
        O(3, "Skriv siden fra portnerboka om til vanlige, hele setninger i fortid. Begynn slik: <El lunes, a las doce menos diez, …>", "For eksempel: <El lunes, a las doce menos diez, Jonas volvió a llegar sin llave. El martes llegó un paquete para Beltrán que pesaba mucho. El jueves regó la higuera. El viernes cambió la bombilla del segundo piso. El sábado por la noche alguien llamó muy bajito. Abrió y era Camila, que lloraba un poco. Le dio un higo y dejó de llorar.>"),
        O(4, "Oppdater tabellen din fra kapittel 3 med lapp nummer fire. Hvilke av de fire grunnene til å mistenke noen er sterke, og hvilke er svake: a) snakker slik, b) har sagt det, c) var til stede, d) har lignende skrift?", "a) er svak, for spansken skifter hver gang. b) er svak, for det er alltid en ny person. c) er sterk, hvis hypotesen om at noen skriver det de hører, stemmer. d) ville vært sterkest, men ingen av prøvene ligner, og én av dem kunne ikke brukes."),
        O(3, "**Test deg selv.** Skriv på spansk: a) Jeg ga den (boka) til ham. b) Det er venninna jeg bor sammen med. c) Vi har nettopp spist. d) Det er dyrt. Likevel kjøper alle den. e) Jeg kjenner ingen her.", "a) <Se lo di.> b) <Es la amiga con la que vivo.> eller <con quien vivo.> c) <Acabamos de comer.> d) <Es caro. Sin embargo, todo el mundo lo compra.> e) <No conozco a nadie aquí.>"),
        W(5, "<Escribe una página de tu propio «libro de la portería» sobre un día normal en tu casa: ocho notas cortísimas con hora. Después cuenta una de ellas como una historia de verdad (60–80 palabras).>", "<07.10: PAPÁ BUSCA LAS GAFAS. 07.12: LAS LLEVA PUESTAS. 07.40: FALTA UN GUANTE. 16.00: EL GATO EN LA NEVERA. 16.01: EL GATO FUERA DE LA NEVERA. 18.30: SOPA. 21.00: NADIE HA ENCONTRADO EL GUANTE. 23.00: LUZ EN LA COCINA. – A las once bajé a beber agua y vi luz en la cocina. Mi padre estaba sentado en el suelo, con una linterna, buscando debajo del armario. «¿Qué haces?», le pregunté. «Mañana tienes frío», contestó. Encontró el guante detrás de la comida del gato. Me lo dio sin decir nada más. Estaba un poco mordido. Todavía lo llevo.>")
      ] }
    ],
    sam: ["Jeg setter personen først og tingen etterpå: me lo, te la. Le blir til se foran lo og la.", "Jeg bruker que der norsk kan kutte «som», og setter preposisjonen foran.", "Jeg kan forklare et ord jeg mangler: es una cosa con la que …", "Jeg kan si at noe nettopp har skjedd, fortsetter, slutter eller pleier å skje.", "Jeg velger bindeord etter hva setningene gjør med hverandre: årsak, følge, motsetning eller tillegg.", "Jeg bruker dobbel nekting når nada, nadie eller nunca står etter verbet.", "Jeg kan skrive en kort drøfting som tar med hva de uenige mener."],
    samf: F.flyt(["Påstand", "Grunn", "Motargument", "Svar", "Slutning"], { farger: ["bla", "gronn", "oransje", "gronn", "bla"] })
  }]);
}];
