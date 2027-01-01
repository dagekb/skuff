/* Spansk VG2, kapittel 6: Litteratur, film og kunst. Kildene til Machado-brødrene (EMOL 2005), Roser Bru (ARA 2025, Memoria Chilena) og Balmes står i faktatabellen i spansk-12.js.
   Diktene er falt i det fri, og ordlyden er den samme som i skolen/fag/spansk-12f.js, der kildene står: Bécquer rime XXI, Machado Proverbios y cantares XXIX, Storni «Hombre pequeñito» (1919), Lorca «Canción de jinete» (1927), Sor Juana «Hombres necios» (1689).
   Machados siste verselinje (Collioure 1939) ble funnet av broren José. Neruda: bare titler og omtale. Filmene: La lengua de las mariposas (1999), El laberinto del fauno (2006), La historia oficial (1985), Machuca (2004), Roma (2018).
   Andre tekster er laget til boka. */
BOKER["spansk-12"].mer = [...(BOKER["spansk-12"].mer || []), () => {
  const { ut, gloser, boy, Sam, lapp, tid, les, Dikt, O, OS, ON, W, Feil, Regel, Tenk, Snakk, Visste, Gjor, Eks, B, Modell, Vend } = BOKER["spansk-12"].verktoy();
  return ut([{
    navn: "Litteratur, film og kunst", laer: ["å snakke og skrive om bøker, dikt, bilder og film på spansk", "å lese et dikt i fire steg", "å finne det en novelle ikke sier", "å skrive en anmeldelse og en novelle", "å tolke forsiktig og vise hvor du har det fra"],
    inn: [`Den siste diktlinja til Antonio Machado lå i en frakkelomme. Han døde i fiskerlandsbyen Collioure i Frankrike 22. februar 1939, noen uker etter at han hadde gått over grensen med moren og broren José. Noen dager senere fant José en krøllete papirlapp i frakken hans. På den sto det: <Estos días azules y este sol de la infancia.>

José Machado var maler. Året etter kom han til Chile med skipet *Formosa*, med andre spanske flyktninger om bord. I bagasjen hadde han brev, tegninger og et manuskript om broren. Alt ble liggende i ei kiste i Santiago. Da etterkommerne åpnet den for en utstilling i 2005, hadde den vært lukket i over trettifem år.`,
      { f: lapp("Lo que queda de un viaje", ["un verso en un bolsillo", "un baúl cerrado 35 años", "un cuadro que no se pintó", "una pregunta"], { b: 440, farge: "#eef1ea", s: 22 }), t: "<El baúl> er kista. Maleriet som ikke ble malt, kommer i siste del." },
      `Kunst er også en kilde til historien, men den svarer på andre spørsmål enn et arkiv gjør. I dette kapittelet lærer du å stille dem.`],
    del: [
      { navn: "Fra Cervantes til Nobelprisen", ferd: ["es12-literatura"], km: "KM12625 KM12621", antall: 1, inn: [
        `Spansktalende forfattere har fått Nobelprisen i litteratur elleve ganger, fem fra Spania og seks fra Latin-Amerika (til og med 2026). Den mest leste av alle som har skrevet på spansk, levde tre hundre år før prisen fantes. Miguel de Cervantes skrev den første delen av mesterverket sitt etter å ha vært både soldat, fange hos pirater og skatteoppkrever.`,
        gloser("litteratur"),
        { f: F.tidslinje([[1605, "Don Quijote", "oransje"], [1689, "Sor Juana", "lilla"], [1907, "Machado", "gronn"], [1945, "Mistral: Nobel", "bla"], [1967, "Cien años de soledad", "rod"]], { fra: 1580, til: 2010, alt: "Tidslinje: Don Quijote 1605, Sor Juana 1689, Machado 1907, Mistral får Nobelprisen 1945, Cien años de soledad 1967" }), t: "Fire hundre år, sterkt forkortet." },
        `### Ni navn å kunne si noe om`,
        { tab: [["Forfatter", "Land", "Verk", "Én setning"], ["Miguel de Cervantes", "Spania", "*Don Quijote* (1605, 1615)", "En mann leser for mye og rir ut for å bli ridder."], ["Sor Juana Inés de la Cruz", "Mexico", "«Hombres necios»", "En nonne spør menn om logikken deres."], ["Antonio Machado", "Spania", "*Campos de Castilla*", "Landskap, minner og veier."], ["Gabriela Mistral", "Chile", "*Desolación* (1922)", "Læreren fra fjellet som fikk prisen først."], ["Federico García Lorca", "Spania", "*Romancero gitano*", "Måne, hester og død. Drept i 1936."], ["Jorge Luis Borges", "Argentina", "*Ficciones* (1944)", "Noveller som er labyrinter."], ["Gabriel García Márquez", "Colombia", "*Cien años de soledad* (1967)", "Én familie, én landsby, hundre år."], ["Carmen Laforet", "Spania", "*Nada* (1945)", "Ei ung kvinne i et sultent hus etter krigen."], ["Isabel Allende", "Chile", "*La casa de los espíritus* (1982)", "En familie og landet den bor i."]], t: "Isabel Allende har også skrevet romanen *Largo pétalo de mar* (2019), om et par som reiser med *Winnipeg*." },
        `### To som ser på det samme

<Don Quijote> handler om mer enn vindmøller, men møllene er et godt sted å begynne. Herren ser kjemper, væpneren ser møller, og lenge virker det enkelt å avgjøre hvem som har rett. Etter noen hundre sider begynner Sancho å drømme, og don Quijote blir klokere. I andre del møter de folk som har lest første del, og som lurer dem for moro skyld. Da må leseren spørre seg hvem som egentlig er gal.`,
        `### Det umulige uten utropstegn

I <realismo mágico> skjer det umulige midt mellom oppvask og skattemelding. Fortelleren forklarer det ikke og blir ikke forbauset. Det som forbauser folkene i boka, er ofte det vi synes er vanlig, som is eller et gebiss. Teksten under er skrevet på den måten.`,
        les("El año en que llovió hacia arriba", "Laget til boka", `El martes que empezó a llover hacia arriba, mi tía Remedios estaba tendiendo la ropa y dijo que así no había manera.

El agua salía de los charcos, de los cubos y de la sopa, y subía muy recta, gota a gota, hasta las nubes. El alcalde mandó poner tapas a los pozos. El cura pidió paciencia. A los niños nos ataron piedras en los bolsillos, por si acaso, y durante meses fuimos a la escuela con paso de gente importante.

Al principio fue incómodo; después fue caro. Un vendedor de paraguas llegó de la capital y se arruinó en dos días, porque nadie sabía por dónde cogerlos. El único contento era don Aurelio, que llevaba cuarenta años sin hablarse con su hermano, el del piso de arriba. Una mañana lloró en la cocina, con las ventanas cerradas, y las lágrimas subieron, atravesaron el techo y fueron a dar en la cara del otro, que dormía.

El hermano bajó en zapatillas.

–Me has mojado –dijo.

–Ya era hora –dijo don Aurelio, y puso café.

En octubre volvió a llover hacia abajo. Nadie lo comentó. Mi tía recogió la ropa, que llevaba siete meses tendida, y dijo que por fin olía a limpio.`, "<tender la ropa> colgar la ropa para que se seque · <el charco> agua en el suelo después de la lluvia · <el cubo> recipiente para llevar agua · <la tapa> lo que cierra una cosa por arriba · <el pozo> agujero de donde se saca agua · <por si acaso> para estar preparado · <arruinarse> perder todo el dinero"),
        Tenk("Finn to steder der folk reagerer helt praktisk på det umulige. Hva er det de egentlig ikke snakker om i denne landsbyen?", "Tanten klager over klesvasken, og ordføreren får satt lokk på brønnene. Det de ikke snakker om, er at to brødre ikke har snakket sammen på førti år. Regnet gjør det brødrene ikke får til. Ingen kommenterer det, heller ikke etterpå."),
        `### Å si noe om en bok

To bindeord er nyttige, og begge får konjunktiv: <sin que> (uten at) og <con tal de que> (så sant). Du kan dem fra kapittel 1. Det samme gjelder etter følelser: <Me sorprendió que fuera tan corto.>`,
        Vend("La novela trata de …=Romanen handler om …; Está ambientada en …=Handlingen er lagt til …; Está contada en primera persona.=Den er fortalt i førsteperson.; El protagonista es un chico que …=Hovedpersonen er en gutt som …; Sin desvelar el final, …=Uten å røpe slutten …; Lo que más me ha gustado es cómo …=Det jeg likte best, er hvordan …; Lo que menos me convence es …=Det som overbeviser meg minst, er …; Se la recomiendo a quien tenga paciencia.=Jeg anbefaler den til den som har tålmodighet.", "Byggesteiner til en bokpresentasjon. <A quien tenga>: konjunktiv, fordi du ikke vet hvem det er."),
        `### Sjangeren: anmeldelse

En anmeldelse, <una reseña>, skal hjelpe noen å velge. Leseren vil vite hva slags bok det er, hva som er bra og mindre bra, og hvem den passer for. Slutten skal leseren få ha i fred.`,
        Modell([["#**Tittel:** <Una casa con demasiadas puertas>", "Et bilde, ikke «Anmeldelse av …»."], ["«La llave de mi abuela» (2024), de Irene Montalbán, es una novela corta sobre una mudanza que dura treinta años.", "Tittel, år, forfatter, sjanger og tema i én setning. (Boka er funnet på.)"], ["La narra Julia, una niña que no entiende lo que ve. El lector, en cambio, lo entiende todo, y ahí está la tensión.", "Hvem forteller, og hva det gjør med oss."], ["Lo mejor son los objetos. Una sola llave explica más que tres capítulos de historia.", "Påstand med et eksempel."], ["Lo que menos me convence es la parte central: hay dos cartas que dicen lo mismo.", "Innvending, også med eksempel."], ["Sin desvelar el final, diré que nadie abre la puerta que esperábamos.", "Lokker uten å røpe."], ["Se la recomiendo a quien haya preguntado algo en una comida familiar y se haya arrepentido.", "Hvem den passer for. Presist og med et smil."]], "En kort anmeldelse med merknader."),
        les("Elevsvar 1: middels", "Laget til boka. Oppgaven: <Escribe una reseña de un libro o de un cuento para la revista del instituto.>", `El libro que leí se llama «Nada» de Carmen Laforet. Trata de una chica Andrea que va a Barcelona para estudiar. Ella vive con su familia y ellos son muy raros. El libro es muy interesante y bueno. Me gustó mucho porque es bueno escrito. Al final ella va a Madrid. Yo recomiendo este libro a todos porque es un libro para todos.`),
        `Vi får vite hva boka heter, og hva den handler om. Men <interesante y bueno> kunne stått om en ordbok, slutten blir røpet, og en bok for alle er en bok for ingen. Rett også <una chica, Andrea,> og <está bien escrito>.`,
        les("Elevsvar 2: godt", "Laget til boka", `**Hambre en la calle Aribau**

Andrea llega a Barcelona de noche, con una maleta llena de libros, y nadie la espera en la estación. Así empieza «Nada», la novela que Carmen Laforet publicó en 1945, con veintitrés años.

La guerra ha terminado hace poco, pero en la casa de la calle Aribau sigue, entre tíos que gritan, un piano y muy poca comida. La narradora casi nunca dice que tiene hambre. Cuenta, en cambio, que se bebe el agua de cocer la verdura. Ese tipo de frases me gustó más que cualquier explicación.

Reconozco que me costó entrar. Hay muchos personajes enfadados y, durante cincuenta páginas, no sabía por qué. Luego comprendí que Andrea tampoco lo sabía.

No la recomiendo a quien busque aventuras. Se la recomiendo a quien esté a punto de irse de casa y piense que la libertad empieza en la estación.`, "<cocer> preparar comida en agua caliente · <costar> (aquí) ser difícil · <estar a punto de> ir a hacer algo muy pronto"),
        `Her er det ett konkret eksempel som bærer hele dommen: vannet fra grønnsakene. Skribenten innrømmer en svakhet, snur den til en innsikt og vet nøyaktig hvem boka er for.`,
        `### Om å lese folk som har gjort gale ting

Pablo Neruda fikk over to tusen mennesker til Chile og Nobelprisen i 1971. Han har også skrevet hyllest til Stalin, og i memoarene forteller han selv om et overgrep mot en kvinne på Ceylon da han var ung diplomat. Datteren Malva Marina, som var alvorlig syk, sluttet han å støtte. Da det i 2018 ble foreslått å oppkalle flyplassen i Santiago etter ham, protesterte mange.`,
        Sam([["Camila", "¿Seguimos leyendo a Neruda en clase?"], ["Lucía", "Yo sí. Los poemas no han cambiado."], ["Camila", "Pero nosotros sí. Me molesta que se hable del barco y no de lo demás."], ["Thiago", "¿Y si se cuentan las dos cosas el mismo día?"], ["Lucía", "Con tal de que no nos digan lo que tenemos que pensar."], ["Camila", "Eso lo firmo."]], ["Skal vi fortsette å lese Neruda i timen?", "Jeg vil det. Diktene har ikke forandret seg.", "Men det har vi. Det plager meg at man snakker om skipet og ikke om resten.", "Hva om man forteller begge deler samme dag?", "Så lenge de ikke sier hva vi skal mene.", "Det skriver jeg under på."], "To konjunktiver: <que se hable> og <con tal de que no digan>. <Tenemos> står i indikativ fordi det kommer etter <lo que>."),
        Feil("Mange skriver <la novela se trata de una familia> og <una novela de tres páginas>.", "<La novela trata de una familia.> Ikke noe <se> når det er boka som er subjekt. Tre sider er <un cuento>."),
        Snakk("Presenter en bok du ikke likte, på to minutter. Forbudt: <es aburrido>. De andre skal gjette hvem den likevel passer for, med <Se lo recomendaría a alguien que …> og riktig form av verbet.")
      ], oppg: [
        OS(1, "Hvem er det?", "Vio gigantes donde había molinos. | Escribió sobre la lógica de los hombres desde un convento. | Fue maestra y ganó el primer Nobel latinoamericano de literatura. | Lo mataron en 1936.", "#Don Quijote | #Sor Juana Inés de la Cruz | #Gabriela Mistral | #Federico García Lorca"),
        OS(2, "Sett verbet i riktig form.", "Me sorprendió que el final (ser) tan tranquilo. | Te presto el libro con tal de que me lo (devolver). | Leyó toda la noche sin que nadie (darse) cuenta. | Se lo recomiendo a quien (querer) reírse.", "fuera | devuelvas | se diera | quiera"),
        ON(3, "Skriv på spansk:", "Romanen handler om to søsken. | Den er fortalt i førsteperson. | Slutten overrasket meg. | Handlingen er lagt til Barcelona etter krigen.", "La novela trata de dos hermanos. / La novela trata sobre dos hermanos. | Está contada en primera persona. / Está escrita en primera persona. | El final me sorprendió. / Me sorprendió el final. | Está ambientada en Barcelona después de la guerra."),
        O(4, "Skriv tre setninger i stilen til <El año en que llovió hacia arriba>: Noe umulig skjer på skolen din, og ingen synes det er rart. Uten <increíble>, <mágico> eller utropstegn.", "For eksempel: <El lunes, las sillas de la clase 2B amanecieron en el techo. La profesora de matemáticas miró el reloj y nos pidió que empezáramos por el ejercicio cuatro. Solo protestó el conserje, porque tuvo que barrer dos suelos.>"),
        W(5, "<Escribe una reseña de unas 150 palabras de un libro, un cuento o una serie que conozcas. Incluye un ejemplo concreto, una crítica y una recomendación con «a quien» + subjuntivo. No cuentes el final.>", "<«El principito», de Antoine de Saint-Exupéry, es un libro pequeño que se regala demasiado pronto. A mí me lo dieron a los ocho años y pensé que trataba de un niño que viajaba por planetas. Lo he vuelto a leer a los diecisiete y trata de un piloto que se ha quedado solo. Lo mejor son los adultos de los planetas: uno cuenta estrellas para ser rico y nunca las mira. Reconocí a dos familiares y, lo que es peor, me reconocí a mí misma con el móvil. Lo que menos me convence es la rosa, que se queja mucho y a la que el libro perdona todo. Está escrito con frases muy sencillas, de esas que parecen fáciles hasta que intentas copiarlas. Se lo recomiendo a quien lo leyera de niño y crea que ya lo conoce. Son noventa páginas y se leen en una tarde, pero conviene que sea una tarde sin prisa.>")
      ] },
      { navn: "Dikt: les det høyt først", ferd: ["es12-poesia"], km: "KM12625 KM12621", antall: [1, 1, 0, 1, 1], inn: [
        `Et dikt er ikke en gåte med ett svar bak i boka. Det er heller ikke slik at alle svar er like gode. En tolkning er god når du kan sette fingeren på et sted i teksten og si: Her.`,
        gloser("dikt"),
        { f: F.flyt(["Les høyt", "Hva står der?", "Hvordan er det laget?", "Hva gjør det med deg?"]), t: "Fire steg. De fleste hopper rett til det siste." },
        Dikt("Rima XXI", "Gustavo Adolfo Bécquer (1836–1870)", `¿Qué es poesía?, dices mientras clavas
en mi pupila tu pupila azul.
¿Qué es poesía? ¿Y tú me lo preguntas?
Poesía… eres tú.`, "<clavar> meter con fuerza · <la pupila> centro del ojo"),
        `Hva står der? To mennesker ser hverandre i øynene, og den ene stiller et spørsmål. Hvordan er det laget? Spørsmålet kommer to ganger, så tre prikker, så svaret. Prikkene får oss til å vente. Hva gjør det med deg? Noen synes det er vakkert. Andre synes han burde svart på spørsmålet. Begge deler kan begrunnes.`,
        `### Ordene du trenger

<El verso> er én linje. Det vi kaller et vers, heter <la estrofa>. Den feilen gjør nesten alle nordmenn.`,
        { tab: [["Virkemiddel", "Eksempel", "Slik sier du det"], ["<la metáfora>", "<Tu casa es un barco.>", "<Compara la casa con un barco sin usar «como».>"], ["<la comparación>", "<Duerme como un tronco.>", "<Usa «como» para comparar.>"], ["<la personificación>", "<El viento me llamó.>", "<Trata el viento como a una persona.>"], ["<la repetición>", "<Nadie, nadie, nadie.>", "<Repite una palabra para insistir.>"], ["<el encabalgamiento>", "<dices mientras clavas / en mi pupila …>", "<La frase sigue en el verso siguiente.>"]], t: "Det er ikke nok å finne virkemiddelet. Si hva det gjør: <La repetición da sensación de prisa.>" },
        Dikt("Caminante", "Antonio Machado (1875–1939)", `Caminante, son tus huellas
el camino, y nada más;
caminante, no hay camino,
se hace camino al andar.
Al andar se hace camino,
y al volver la vista atrás
se ve la senda que nunca
se ha de volver a pisar.
Caminante, no hay camino,
sino estelas en la mar.`, "<la huella> marca que deja el pie · <la senda> camino pequeño · <pisar> poner el pie encima · <la estela> lo que deja un barco en el agua"),
        Visste(`Diktet kom ut i 1910-årene, lenge før noen skip med flyktninger. Likevel er det vanskelig å lese de to siste linjene uten å se et kjølvann for seg når man vet hvor Josés bagasje endte. Skriv i så fall at det er du som tenker på det, og ikke at Machado gjorde det.`),
        `### Takten i språket

Les høyt og tell stavelser. Når et ord slutter på vokal og det neste begynner med en, smelter de sammen: <no‿hay>. Slutter linja på trykksterk stavelse, teller man én ekstra.`,
        { tab: [["Linje", "Stavelser", "Antall"], ["<Caminante, no hay camino,>", "ca-mi-nan-te-no‿hay-ca-mi-no", "8"], ["<se hace camino al andar.>", "se‿ha-ce-ca-mi-no‿al-an-dar", "7 + 1 = 8"]], t: "Åtte stavelser er den vanligste linja i spanske folkeviser. Derfor lar Machado seg synge." },
        Dikt("Canción de jinete", "Federico García Lorca (1898–1936)", `Córdoba.
Lejana y sola.

Jaca negra, luna grande,
y aceitunas en mi alforja.
Aunque sepa los caminos
yo nunca llegaré a Córdoba.

Por el llano, por el viento,
jaca negra, luna roja.
La muerte me está mirando
desde las torres de Córdoba.

¡Ay qué camino tan largo!
¡Ay mi jaca valerosa!
¡Ay, que la muerte me espera,
antes de llegar a Córdoba!

Córdoba.
Lejana y sola.`, "<el jinete> persona que va a caballo · <la jaca> caballo pequeño · <la aceituna> fruto del que se saca aceite · <la alforja> bolsa que se lleva sobre el caballo · <el llano> terreno sin montañas · <valeroso> valiente"),
        Eks("Hvordan kommer man fra «skummelt» til en tolkning?", "**Hva merket du?** At det blir verre. Si det enkelt: <El ambiente cambia.>", "**Hvor i teksten?** Månen er <grande> i andre strofe og <roja> i tredje. Den er den samme, men vi ser den på en ny måte.", "**Hva kan det bety?** Rødt er blod: <La luna roja podría anunciar la muerte.>", "**Passer det med resten?** Ja, i samme strofe kikker døden på ham fra tårnene, og den er blitt et menneske: <La muerte está personificada.>", "**Si det samlet:** <Al principio la luna es grande; después es roja. Este cambio podría anunciar la muerte, que en la misma estrofa mira al jinete desde las torres.> To setninger, to steder i diktet, ett <podría>."),
        les("Elevsvar 1: middels", "Laget til boka. Oppgaven: <Presenta un poema y explica cómo lo entiendes.>", `Este poema es de Federico García Lorca que fue un poeta español y murió en 1936. El poema es sobre un hombre en un caballo que va a Córdoba. Hay una luna y el caballo es negro. Lorca usa repetición y personificación. El poema es triste y muy bonito. Creo que el mensaje es que todos vamos a morir.`),
        les("Elevsvar 2: godt", "Laget til boka", `Lo primero que me llamó la atención es que el jinete conoce el camino. No está perdido. Tiene comida, tiene caballo y sabe adónde va, y aun así dice que nunca llegará. Eso me inquieta más que la luna.

El nombre de la ciudad aparece cinco veces, y siempre está igual de lejos. El poema empieza y termina con los mismos dos versos, como si no hubiera avanzado nada. Lorca escribe «aunque sepa los caminos», con subjuntivo: saberlo no le sirve.

No creo que el jinete tenga miedo. Dice «ay», pero lo dice por el camino y por su caballo, no por él. Me recuerda a mi bisabuelo, que hablaba de su muerte como quien habla del tiempo.

No sé quién lo espera en Córdoba ni por qué va. Al principio me molestaba que el poema no lo dijera. Ahora creo que, si lo dijera, yo ya lo habría olvidado.`),
        `Det første svaret lister opp. Alt i det er riktig, og <un hombre en un caballo> heter bare <un jinete>. Det andre svaret begynner med noe som skurrer, viser hvor det står, og tør å si hva det ikke vet. Merk <como si no hubiera avanzado>, <no creo que tenga> og <me molestaba que no lo dijera>.`,
        Vend("El poema consta de tres estrofas.=Diktet består av tre strofer.; El yo del poema se dirige a …=Jeget i diktet henvender seg til …; Lo primero que llama la atención es …=Det første man legger merke til, er …; … podría simbolizar …=… kan stå for …; Da la sensación de que …=Det gir følelsen av at …; Me inquieta. Me conmueve.=Det uroer meg. Det rører meg.; Me recuerda a …=Det minner meg om …", "Vendinger for dikt. Jeget i diktet er en stemme, ikke nødvendigvis forfatteren."),
        Dikt("Hombre pequeñito", "Alfonsina Storni (1892–1938)", `Hombre pequeñito, hombre pequeñito,
suelta a tu canario que quiere volar…
Yo soy el canario, hombre pequeñito,
déjame saltar.

Estuve en tu jaula, hombre pequeñito,
hombre pequeñito que jaula me das.
Digo pequeñito porque no me entiendes,
ni me entenderás.

Tampoco te entiendo, pero mientras tanto
ábreme la jaula que quiero escapar;
hombre pequeñito, te amé media hora,
no me pidas más.`, "<soltar> dejar libre · <el canario> pájaro amarillo que canta · <la jaula> casa de un pájaro preso"),
        Tenk("Storni sier tre ganger hva hun vil, med tre ordrer. Finn dem. Hvordan endrer tonen seg fra den første til den siste strofen?", "<Suelta a tu canario>, <déjame saltar>, <ábreme la jaula> (og <no me pidas más>). I første strofe snakker hun om fuglen som om det var en annen, og det er nesten lekende. I den siste er det hun selv som vil ut, og avskjeden er kort og spydig: en halv time."),
        Feil("Mange skriver <el poema es dicho por …> og <el poeta es triste> når de mener hovedpersonen.", "<El yo del poema está triste.> Skill mellom jeget og forfatteren, og bruk <estar> om humøret."),
        Snakk("Velg ett av diktene og lær fire linjer utenat. Si dem tre ganger: som en hemmelighet, som en værmelding og som en trussel. De andre sier hvilken som passet best, og hvilket ord i diktet som avgjorde det.")
      ], oppg: [
        OS(1, "Hvilket virkemiddel er det?", "La luna entró por la ventana y se sentó. | Su voz era como el café frío. | La memoria es un cajón. | Lejos, lejos, lejos.", "la personificación | la comparación | la metáfora | la repetición"),
        OS(2, "Sett inn riktig form.", "No creo que el jinete (tener) miedo. | El poema (constar) de tres estrofas. | La muerte mira como si (ser) una persona. | Me (inquietar) las últimas palabras.", "tenga | consta | fuera | inquietan"),
        ON(3, "Skriv på spansk:", "Månen kan stå for døden. | Diktet minner meg om bestefaren min. | Den første strofen har fire linjer. | Dikteren gjentar navnet på byen fem ganger.", "La luna podría simbolizar la muerte. | El poema me recuerda a mi abuelo. | La primera estrofa tiene cuatro versos. | El poeta repite el nombre de la ciudad cinco veces."),
        O(4, "Les <Hombre pequeñito> ved siden av disse linjene av Sor Juana fra 1689: «<Hombres necios que acusáis> / <a la mujer sin razón, …>» Hvem snakker de til, og hva er forskjellen på måten de gjør det på? Svar på spansk, omtrent 60 ord.", "For eksempel: <Las dos hablan directamente a los hombres, pero Sor Juana habla a todos, en plural, y argumenta como una abogada. Storni habla a uno solo y no quiere convencerlo de nada: quiere que abra la jaula. Sor Juana usa la lógica; Storni usa la ironía y un diminutivo. Entre los dos poemas hay más de doscientos años, y ninguna de las dos pide perdón.>"),
        W(5, "<Presenta uno de los poemas de esta parte en unas 150 palabras. Empieza por lo primero que te llamó la atención, cita un verso, explica un recurso y su efecto, y di algo que no entiendas del todo.>", "<En «Caminante» hay un ruido que no se nombra: el de los pasos. La palabra «camino» vuelve una y otra vez, siempre con ocho sílabas por verso, y cuando lo leo en voz alta acabo andando por la habitación. Machado dice que el camino no existe antes: «se hace camino al andar». Es una metáfora de la vida, y mucha gente la pone en tazas y camisetas. Sin embargo, el final no es nada alegre. En los últimos versos ya no hay tierra, sino mar, y las huellas se convierten en estelas, que desaparecen enseguida. Me parece que el poema consuela y quita el consuelo en la misma frase. Lo que no entiendo del todo es el «nunca»: la senda que nunca se ha de volver a pisar. ¿Es una pena o una suerte? Supongo que depende de la edad. A los diecisiete me alegra. Mi abuela, que lo sabe de memoria, baja la voz justo ahí.>")
      ] },
      { navn: "Noveller: det som ikke blir sagt", ferd: ["es12-cuento"], km: "KM12621 KM12625", antall: 1, inn: [
        `En roman kan fortelle om et helt liv. En novelle har noen få sider og må la være. Det gode er at leseren fyller hullene selv, og det leseren har funnet ut selv, tror hen på.`,
        gloser("novelle"),
        { f: F.flyt(["Hva skjer?", "Hvem forteller?", "Hva forandrer seg?", "Hva blir ikke sagt?"]), t: "Fire spørsmål til en novelle. Det siste er det viktigste." },
        { tab: [["Hvem forteller", "Kjennetegn", "Slik kan det høres ut"], ["<en primera persona>", "«jeg», kan ta feil eller lyve", "<Yo no rompí el jarrón. Bueno, no del todo.>"], ["<en tercera persona>", "ser utenfra", "<Miró el jarrón y luego la puerta.>"], ["<omnisciente>", "vet hva alle tenker", "<Él temía la pregunta. Ella ya sabía la respuesta.>"], ["<sin narrador>", "bare replikker, brev eller lister", "<–¿Y el jarrón? –¿Qué jarrón?>"]], t: "Det samme uhellet fortalt på fire måter. I den siste må leseren gjøre alt arbeidet." },
        les("El buzón de la señora Abril", "Novelle, laget til boka", `En nuestro edificio cada uno recoge su correo, menos la señora Abril, del cuarto, que ya no baja. Se lo subo yo, los martes y los viernes. Ella me da una mandarina y yo finjo que me gustan.

No recibe casi nada: el banco, la luz, un folleto de una residencia que ella usa para encender la cocina. Y una postal. Todos los meses llega una postal de su hijo, que trabaja en un barco. Son de ciudades con puerto: Hamburgo, Cartagena, Bergen. Ella se pone las gafas, la lee dos veces y la pega en la nevera con las demás. «Escribe poco», dice siempre, «pero escribe».

En noviembre me rompí el tobillo y estuve tres semanas sin salir de casa. Le pedí a mi madre que subiera el correo del cuarto.

–Solo había cartas del banco –dijo.

La primera tarde que pude bajar, abrí el buzón. No había postal. Era día veintiocho. Nunca había llegado tan tarde.

La señora Abril tardó mucho en abrir. Le di la carta de la luz. Ella me miró el pie, después las manos.

–¿Qué tal el tobillo?

–Mejor.

–Me alegro –dijo–. Ya sé que las escaleras son muchas.

Me dio dos mandarinas. Cuando me iba, añadió, sin volverse:

–La de Bergen te quedó muy bien. Pero mi hijo escribe Navidad con be.`, "<el buzón> caja para las cartas · <el folleto> papel con publicidad · <la residencia> (aquí) casa para personas mayores · <la nevera> lugar frío donde se guarda la comida · <el tobillo> parte entre el pie y la pierna · <fingir> hacer como si algo fuera verdad"),
        Tenk("Hvem skrev postkortene? Finn tre spor som lå der før siste linje. Og hva sier de to mandarinene?", "Det var fortelleren. Sporene: Det kom ikke noe kort mens fortelleren var skadd. Moren fant bare brev fra banken. Fru Abril ser på hendene. Fortelleren legger merke til datoen, som om det var en frist. To mandariner i stedet for én er takken hun ikke sier høyt. Hun har visst det lenge og har latt det fortsette, fordi det var fint for dem begge."),
        `### Vis det heller

Det finnes to måter å fortelle at noen er nervøs. Den ene sier det: <Estaba nerviosa.> Den andre viser det: <Dobló la servilleta nueve veces.> Den første er kortest, og noen ganger er det det du trenger. Men den andre får leseren til å tenke ordet selv.`,
        { tab: [["<Decir>", "<Mostrar>"], ["<Era muy tacaño.>", "<Guardaba las servilletas de los bares.>"], ["<Se querían.>", "<Él le quitaba las aceitunas; ella fingía no verlo.>"], ["<Tenía miedo.>", "<Encendió la luz del pasillo, y luego la de la cocina.>"], ["<Habían discutido.>", "<Cenaron con la televisión muy alta.>"]], t: "Dekk til høyre spalte og finn på din egen." },
        `### Slik skriver du en novelle

Til eksamen kan du få velge å skrive <un relato>. Da har du ikke plass til mye: ett sted, to personer, én ting, og noe som er annerledes på slutten.`,
        Modell([["La última maleta", "Tittelen peker på tingen."], ["Nadie la había reclamado. Llevaba nueve días dando vueltas en la cinta número tres, verde y con una cuerda.", "Rett inn i situasjonen. Ikke «en gang var det en koffert»."], ["Ramiro la apartaba cada noche y volvía a ponerla por la mañana. «Por si acaso», decía.", "Én person, én vane. Imperfecto."], ["El décimo día se acercó un hombre con traje. Miró la maleta un buen rato.", "Noe skjer. Indefinido."], ["–¿Es suya? –preguntó Ramiro. –Lo fue –dijo el hombre.", "Dialogen sier mindre enn vi vil vite."], ["La puso derecha, le ajustó la cuerda y se fue hacia la salida con las manos vacías.", "En handling i stedet for en forklaring."], ["A la mañana siguiente, Ramiro no la puso en la cinta. Se compró un billete.", "Noe har forandret seg. Hvorfor, må leseren finne ut."]], "En hel novelle på sju trinn. Under 100 ord.", ["Teksten", "Grepet"]),
        les("Elevsvar 1: middels", "Laget til boka. Oppgaven: <Escribe un relato que empiece así: «La puerta estaba abierta».>", `La puerta estaba abierta. Yo entraba en la casa y tenía mucho miedo porque estaba muy oscuro. De repente escuché un ruido. Estaba muy muy nervioso. Subí las escaleras y vi a una persona. ¡Era mi hermano! Él quería hacer una broma. Yo estaba enfadado pero después reímos mucho. Entonces desperté y todo era un sueño.`),
        les("Elevsvar 2: godt", "Laget til boka", `La puerta estaba abierta. Mi abuelo la dejaba así los domingos, por si venía alguien.

Aquel domingo no había puesto la mesa. Estaba sentado en el pasillo, con el abrigo puesto y el sombrero en las rodillas, como en la sala de espera de un médico.

–¿Vas a salir? –le pregunté.

–Estoy esperando a tu abuela. Siempre tarda.

Miré el reloj. Miré la foto de la abuela, que llevaba cuatro años en la misma pared. Podía decirle la verdad. Ya se la habíamos dicho en abril, y en mayo, y cada vez había llorado como la primera.

Me quité la mochila y me senté a su lado.

–Ya sabes cómo es –dije.

–Con los zapatos –dijo él.

Estuvimos allí hasta que se hizo de noche. Luego me levanté, puse la mesa para dos y cerré la puerta.`, "<la sala de espera> lugar donde se espera al médico · <tardar> necesitar mucho tiempo · <hacerse de noche> oscurecer"),
        `Det første svaret har tempo, men sier <miedo> og <nervioso> i stedet for å vise det, og drømmeslutten stryker ut alt leseren har brakt med seg. Rett også: <entré>, for det er en hendelse. Det andre svaret nevner verken <demencia> eller <triste>. Det har én dør som er åpen i første setning og lukket i den siste.`,
        Vend("Da la impresión de que …=Det virker som …; El narrador no dice que …, pero …=Fortelleren sier ikke at …, men …; Lo que no se dice es que …=Det som ikke blir sagt, er at …; El final cambia el sentido de …=Slutten endrer meningen med …; Al releerlo, me di cuenta de que …=Da jeg leste det om igjen, så jeg at …; … podría representar …=… kan stå for …", "Vendinger når du skriver om en novelle."),
        Feil("Mange skriver <de repente estaba oyendo un ruido> i en spennende scene.", "<De repente oyó un ruido.> Etter <de repente>, <entonces> og <en ese momento> kommer det som skjer, altså indefinido. Imperfecto stanser filmen."),
        Snakk("Fortell novella om fru Abril på nytt, denne gangen fra henne: <Yo supe desde el principio que …> Når oppdaget hun det? Hvorfor sa hun ikke noe? Sammenlign med den andre gruppa. Dere har funnet på hver sin forklaring, og teksten tillater begge.")
      ], oppg: [
        OS(1, "Hvilken forteller er det: <primera persona>, <tercera persona>, <omnisciente> eller <sin narrador>?", "–Has llegado. –Eso parece. | Cerré la carta sin leerla. | Ella sonrió. Nadie sabía que estaba furiosa, y el que menos, su marido. | Un hombre cruzó la plaza y dejó una llave en el banco.", "sin narrador | primera persona | omnisciente | tercera persona"),
        OS(2, "Indefinido eller imperfecto?", "De repente (sonar) el teléfono. | La casa (oler) a café. | Ella (abrir) la carta y la (romper). | Todos los días (esperar) al cartero.", "sonó | olía | abrió, rompió | esperaba"),
        O(3, "Gjør <decir> til <mostrar>, én setning hver: a) <Era un hombre muy ordenado.> b) <La niña tenía hambre.> c) <Hacía mucho calor.>", "For eksempel: a) <Tenía los calcetines numerados.> b) <La niña leyó el menú tres veces y pidió un vaso de agua.> c) <El perro no se levantó ni para ladrar al cartero.>"),
        O(4, "Les de tre siste replikkene til fru Abril én gang til. Hvorfor sier hun ikke rett ut at hun vet det? Svar på spansk i to–tre setninger med <da la impresión de que> og <para que>.", "For eksempel: <Da la impresión de que no quiere avergonzar a la persona que le escribe. Lo dice hablando de una falta de ortografía, para que las postales puedan continuar. En realidad le está dando las gracias y una instrucción.>"),
        W(5, "<Escribe un relato de unas 180 palabras que empiece con «Nadie preguntó de quién era». Un lugar, dos personas, un objeto. No expliques los sentimientos.>", "<Nadie preguntó de quién era. El paraguas estaba en el paragüero de la clínica desde marzo, rojo, con el mango de madera. Los días de lluvia, los pacientes se llevaban cualquiera, pero ese no. Marisa, la de recepción, le quitaba el polvo los viernes. Una tarde de octubre entró un hombre empapado. No tenía cita. –¿Puedo esperar a que pare? –preguntó. Se sentó en la tercera silla, la que está junto a la planta, y Marisa dejó de escribir. Llovió durante una hora. El hombre leyó los carteles de la pared, todos, también el de las vacunas. A las siete ella apagó el ordenador. –Ahí tiene uno –dijo, y señaló el paragüero. –No es mío. –Ya lo sé. El hombre lo cogió como se coge algo caliente. En la puerta lo abrió y miró dentro, hacia arriba, mucho rato. Luego salió sin decir adiós. A la mañana siguiente, el paraguas estaba otra vez en su sitio, mojado. Al lado había otro, pequeño y azul.>")
      ] },
      { navn: "Bilder og film", ferd: ["es12-cinearte"], km: "KM12625 KM12620", antall: 1, inn: [
        `Foran et kjent bilde på et museum står folk i gjennomsnitt under et halvt minutt. Mye av tida går med til å lese skiltet. Prøv det motsatte: Se på bildet under i ett minutt før du leser videre.`,
        { f: F.kunstverk("manuel", { maks: 320, alt: "Goyas maleri av en liten gutt i rød drakt med ei skjære i snor, tre katter og et fuglebur" }), t: "Francisco de Goya: *Manuel Osorio Manrique de Zúñiga*, 1787–88. Metropolitan Museum of Art, New York. Gutten er tre eller fire år." },
        gloser("film"),
        `### Fire steg fra å se til å mene

Begynn med det alle kan være enige om, og slutt med deg selv. Går du rett på følelsen, har sensor ingenting å følge.`,
        { tab: [["Steg", "Om maleriet"], ["1 Fakta", "<Es un retrato de Goya, pintado hacia 1788, de un niño de familia noble.>"], ["2 Det du ser", "<En el centro hay un niño vestido de rojo. En primer plano, una urraca atada con un cordel. A la izquierda, tres gatos. A la derecha, una jaula.>"], ["3 Det kan bety", "<Los gatos miran al pájaro, no al niño. Podrían representar los peligros que él todavía no ve.>"], ["4 Det gjør med deg", "<Me inquieta que nadie, excepto nosotros, se haya dado cuenta.>"]], t: "<La urraca> er skjæra. Den holder kortet til Goya i nebbet, så han har signert med hjelp av en fugl." },
        Visste(`Gutten het Manuel Osorio Manrique de Zúñiga. Han døde i 1792, åtte år gammel. Det visste ikke Goya da han malte kattene. Opplysningen gjør noe med måten vi ser bildet på, og derfor hører den til i steg fire og ikke i steg tre.`),
        `### Den det skjer med

Et bilde gjør noe med deg. På spansk er bildet subjekt, og du er <me>: <Los gatos me inquietan.> Verbet retter seg etter kattene. Det samme mønsteret har <me gusta>, <me conmueve>, <me llama la atención> og <me recuerda a>.`,
        { tab: [["Det som virker", "", "Hva det gjør", "Norsk"], ["<Los ojos de los gatos>", "<me>", "<inquietan>", "uroer meg"], ["<La luz>", "<me>", "<da sensación de frío>", "gir meg en følelse av kulde"], ["<El rojo>", "<nos>", "<llama la atención>", "fanger blikket vårt"], ["<Que esté solo>", "<me>", "<entristece>", "gjør meg trist"]], t: "Nederst er det en hel setning som virker: <Me entristece que esté solo.> Konjunktiv, som alltid etter følelser." },
        `### Vegger som snakker

Etter revolusjonen i Mexico var det mange som ikke kunne lese. Staten betalte kunstnere for å male landets historie på veggene i skoler og departementer. Diego Rivera, José Clemente Orozco og David Alfaro Siqueiros er de mest kjente. Frida Kahlo, som var gift med Rivera, malte smått og om seg selv, og er i dag mer kjent enn alle tre.

Den spanske republikken hadde samme tanke. I 1937 ba den Pablo Picasso om et bilde til verdensutstillingen i Paris. Han malte *Guernica* på rundt fem uker: nesten åtte meter bredt, bare svart, hvitt og grått. Diktatoren nevnes ikke, og det finnes ikke et eneste fly på bildet. Det er fortsatt vernet, så her må du lete det opp selv. Gjør det, og bruk de fire stegene.`,
        B("es-mural", { navn: true, alt: "En person på et stillas maler et stort veggmaleri på en husvegg" }, "Veggmaleri i en by i Latin-Amerika i dag. Kunsten henger der den ikke kan kjøpes."),
        `### Fem filmer om det du har lest

Alle fem handler om historien i kapittel 5, og i alle ser vi den gjennom et barn eller noen som ikke vil vite. Sjekk aldersgrensen først. Den fjerde er for eksempel både eventyr og svært voldelig.`,
        { tab: [["Film", "Fra", "Handler om"], ["*La lengua de las mariposas* (1999)", "Spania", "en sjenert gutt og læreren hans våren 1936"], ["*La historia oficial* (1985)", "Argentina", "en historielærer som begynner å lure på hvor adoptivdatteren kommer fra"], ["*Machuca* (2004)", "Chile", "to gutter fra hver sin bydel i 1973"], ["*El laberinto del fauno* (2006)", "Spania, Mexico", "ei jente, en kaptein og en labyrint i 1944"], ["*Roma* (2018)", "Mexico", "en hushjelp i Mexico by rundt 1970"]], t: "Regissører, i samme rekkefølge: José Luis Cuerda, Luis Puenzo, Andrés Wood, Guillermo del Toro, Alfonso Cuarón." },
        `### Å se hvor kameraet står

Når du skriver om en film, er det lett å bare gjenfortelle handlingen. Velg heller én scene og si hva kameraet gjør. I filmscenen under, som er funnet på, er det kameraet som forteller at noe er galt.`,
        les("Plano fijo", "Laget til boka", `La escena dura un minuto y cuarenta segundos, y la cámara no se mueve.

Vemos una cocina. En primer plano hay una mesa con cuatro platos. Al fondo, por una ventana pequeña, se ve la calle. Una madre corta pan. Dos niños discuten por una cuchara. Todo está bien iluminado, casi demasiado.

A los cuarenta segundos, un coche se para al fondo, en la ventana. Nadie en la cocina lo ve. Nosotros sí, aunque la imagen está un poco borrosa. Bajan dos hombres. Uno mira un papel.

La directora podría haber puesto música, o un primer plano de los hombres, o la cara asustada de la madre. No hace nada de eso. Los niños siguen con la cuchara. La madre se ríe de algo.

Llaman a la puerta. La madre cuenta los platos, mira el reloj y sonríe, porque cree que es su marido.

Ahí corta. La película no enseña nunca lo que pasó después. La siguiente escena es la misma cocina, de día, con tres platos.`, "<el plano fijo> cuando la cámara no se mueve · <borroso> que no se ve con claridad · <el primer plano> (en cine) imagen de una cara, de cerca · <cortar> (aquí) terminar la escena"),
        Tenk("«En primer plano» betyr to ulike ting i denne teksten og i teksten om Goya. Hvilke? Og hvorfor er tre tallerkener bedre enn en scene med arrestasjon?", "Om et bilde er <en primer plano> det som er nærmest oss. I film er <un primer plano> et nærbilde av et ansikt. Tre tallerkener lar oss telle selv. Regissøren viser savnet, ikke volden, og vi vet like lite som familien om hvor faren er."),
        les("Elevsvar: en presentasjon av et bilde", "Laget til boka. Muntlig, omtrent ett og et halvt minutt", `Buenos días. Les pido que miren este cuadro durante diez segundos antes de que yo hable. Gracias.

Seguramente han visto primero al niño. Goya quería eso: el rojo sobre un fondo gris no se puede ignorar. Es Manuel, tiene unos cuatro años y su familia pagó el retrato.

Ahora miren abajo, a la izquierda. Hay tres gatos en la sombra. Uno de ellos casi no se ve, solo los ojos. No miran al niño ni nos miran a nosotros. Miran la urraca, que está atada a la mano de Manuel.

Es decir, el niño es al mismo tiempo el dueño y el cebo. Tiene al pájaro preso, y el pájaro trae a los gatos. Yo creo que Goya pintó un retrato muy caro con una advertencia escondida dentro. Puede que la familia no la viera. Puede que sí, y que por eso les gustara.

A mí me inquieta porque está a punto de pasar algo, y lleva más de doscientos años a punto de pasar. ¿Tienen alguna pregunta?`, "<el fondo> lo que está detrás · <el dueño> persona a la que pertenece algo · <el cebo> comida para atraer a un animal · <la advertencia> aviso de un peligro"),
        `Merk grepene: et spørsmål om stillhet først, øyet som blir ledet (<miren abajo, a la izquierda>), én tanke i stedet for fem (<el dueño y el cebo>), og forsiktighet der det ikke finnes kilder (<puede que no la viera>).`,
        Vend("En primer plano se ve …=I forgrunnen ser man …; La mirada se va hacia …=Blikket går mot …; La luz viene de …=Lyset kommer fra …; El contraste entre … y …=Kontrasten mellom … og …; El director elige no mostrar …=Regissøren velger å ikke vise …; La banda sonora crea …=Filmmusikken skaper …; Da sensación de …=Det gir en følelse av …", "Vendinger for bilder og film."),
        Feil("Mange skriver <la película es muy bonita y los actores son buenos>.", "Pek på noe: <La escena de la cuchara me puso nervioso, porque nosotros vemos el coche y ellos no.> Ett sted i filmen er mer verdt enn tre adjektiver."),
        Snakk("Den ene ser på et bilde i boka uten å vise det og beskriver det i to minutter. Den andre tegner. Sammenlign. Hvilket ord manglet dere: <encima>, <detrás>, <al lado>, <al fondo>?")
      ], oppg: [
        O(1, "Hvor er det? Se på maleriet av Goya og fullfør. a) … <hay tres gatos.> b) … <hay una jaula verde.> c) … <hay un niño vestido de rojo.> d) … <está oscuro.>", "a) <A la izquierda>  b) <A la derecha>  c) <En el centro>  d) <Al fondo>"),
        OS(2, "Bøy verbet etter det som virker på deg.", "Los grises me (inquietar). | La música me (conmover). | Me (llamar) la atención las manos. | A mi abuela no le (gustar) los finales abiertos.", "inquietan | conmueve | llaman | gustan"),
        ON(3, "Skriv på spansk:", "I forgrunnen er det et bord med fire tallerkener. | Kattene ser på fuglen, ikke på gutten. | Filmen er lagt til Chile i 1973. | Det uroer meg at ingen ser bilen.", "En primer plano hay una mesa con cuatro platos. | Los gatos miran al pájaro, no al niño. | La película está ambientada en Chile en 1973. | Me inquieta que nadie vea el coche."),
        O(4, "Skriv om, så setningen peker på noe i bildet: a) <El cuadro es muy bonito.> b) <La escena es triste.> c) <Los colores son buenos.>", "For eksempel: a) <La luz cae solo sobre la cara del niño, y parece que el resto del mundo no importa.> b) <En la mesa hay tres platos donde antes había cuatro.> c) <El rojo del traje es el único color fuerte, así que no puedo mirar otra cosa.>"),
        W(5, "<Elige una película o una serie y describe una sola escena en unas 150 palabras: qué se ve, dónde está la cámara, qué no se muestra y qué efecto tiene en ti.>", "<En una película que vi este invierno hay una escena en un andén. Dos hermanas se despiden. La cámara está dentro del tren, así que oímos el motor, pero no lo que dice la que se queda. Solo vemos que mueve la boca. La otra apoya la mano en el cristal y asiente como si hubiera entendido. Yo estaba convencida de que se trataba de un «te quiero». Mucho más tarde, en otra escena, sabemos que era «te has dejado las llaves». Me hizo reír y después me dio pena, porque la hermana del tren había vivido un año entero con una frase que nadie le había dicho. La directora podría habernos dado el sonido y todo habría sido más claro. Habría sido también una escena más. Ahora, cuando me despido de alguien a través de un cristal, hablo más despacio.>")
      ] },
      { navn: "Maleriet som ikke finnes", km: "KM12625 KM12621 KM12620", inn: [
        `Roser Bru var seksten år om bord på *Winnipeg* og passet de små barna. Hun ble en av Chiles mest kjente malere. Det barnebarnet sier om henne, kan leses som en opplysning om kunst, og også som et spørsmål om kilder.`,
        les("Lo que Roser no pintó", "Basert på en artikkel i avisa ARA og på Memoria Chilena", `Roser Bru había empezado a estudiar pintura a los trece años, en Barcelona. Poco después empezó también la guerra. En febrero de 1939 cruzó los Pirineos, y seis meses más tarde vio Valparaíso de noche: miles de luces en los cerros, como luciérnagas colgadas sobre el mar. Así lo contaba.

En Chile estudió en la Escuela de Bellas Artes y trabajó durante más de setenta años. Dejó más de cinco mil obras. Cuando llegó la dictadura de Pinochet, no se fue. Había tenido ya dos exilios y no quería un tercero. Se quedó en Santiago, y en sus obras de aquellos años habló de los desaparecidos.

Su nieta, que es actriz, ha hecho una obra de teatro sobre ella. Dice que su abuela nunca le habló de la guerra de España, y que no hay ningún cuadro sobre los bombardeos de Barcelona. El *Winnipeg* tampoco aparece. «Supongo que pintarlo lo habría hecho parte de su vida», viene a decir.

Sin embargo, en la entrada de la casa de Lola Patau, una de las niñas que Roser cuidó en el barco, hay una litografía colgada. Es de Roser Bru. Se ve una cara que mira hacia el horizonte, una fotografía del *Winnipeg* y un texto: cincuenta años.`, "<el cerro> montaña pequeña · <la luciérnaga> insecto que da luz · <la obra> (aquí) trabajo de un artista · <viene a decir> dice más o menos · <la litografía> imagen impresa de la que se hacen varias copias · <colgado> puesto en la pared"),
        Tenk("Barnebarnet sier at skipet aldri dukker opp i verkene. I samme avisartikkel står det om et trykk med et fotografi av skipet. Lyver noen? Gi to forklaringer som gjør at begge kan ha rett.", "Nei, det trenger ikke å være noen som lyver. Barnebarnet kan mene maleriene og ikke regne med et trykk laget til et jubileum, kanskje på bestilling. Eller hun kjenner ikke trykket, eller har glemt det, for det finnes over fem tusen verk. Motsetningen viser at man må lese hele artikkelen og spørre hva ordene dekker."),
        `### Å tolke en stillhet

Det er fristende å si at Bru ikke malte krigen fordi den var for vond. Det kan være sant. Men når noe mangler, finnes det alltid flere forklaringer, og kunstneren er ikke lenger her til å svare. Da hjelper spansken deg med en hel skala.`,
        { f: F.svg(560, 236, `${[["Fue por el dolor.", 100, "#b3541e", "du vet det"], ["Seguramente fue por el dolor.", 82, "#c9822b", "du er nesten sikker"], ["Puede que fuera por el dolor.", 56, "#0a6a84", "du holder det åpent"], ["No sabemos por qué fue.", 30, "#5d6f78", "du sier hvor det stopper"]].map(([t, b, f, n], i) => `<rect x="10" y="${10 + i * 56}" width="${b * 1.9}" height="40" rx="6" fill="${f}" fill-opacity=".3" stroke="${f}" stroke-width="2"/><text x="214" y="${28 + i * 56}" font-size="19" font-weight="700" fill="var(--ink)">${t}</text><text x="214" y="${49 + i * 56}" font-size="17" fill="var(--ink)">${n}</text>`).join("")}`, { alt: "Fire setninger fra sikker til åpen: Fue por el dolor. Seguramente fue por el dolor. Puede que fuera por el dolor. No sabemos por qué fue.", maks: 560 }), t: "Fra sikker til åpen. <Puede que> får konjunktiv, <seguramente> får indikativ." },
        `José Balmes, som var tolv år på det samme skipet, laget derimot flere utstillinger om det femti år senere. To barn på det samme dekket, to svar. Hvis noen spør deg <¿Cómo marca el exilio a un artista?>, kan du bruke dem begge og slippe å late som om det finnes én regel.`,
        les("El baúl", "Basert på en avissak fra 2005 om Machado-brødrene", `José Machado fue el secretario de su hermano Antonio y el ilustrador de muchos de sus libros. Lo acompañó al exilio y estuvo a su lado hasta el final. En Chile pintó retratos, que era de lo que se podía vivir, y escribió un libro sobre los últimos años del poeta. Murió en Santiago en 1958.

Su hija y el marido de ella copiaron aquel libro a máquina y repartieron unos pocos ejemplares. Lo demás se quedó en un baúl: cartas, lápices, paisajes, cajas de pintura y el manuscrito, en un sobre atado con hilo. Cuando se abrió, los visitantes de la exposición buscaban a Antonio. Encontraron a José. En España casi nadie sabía quién era.`, "<el ilustrador> persona que hace los dibujos de un libro · <el ejemplar> cada copia de un libro · <el sobre> lo que se pone alrededor de una carta · <atado con hilo> cerrado con una cuerda muy fina"),
        `### Test deg selv

Blandet fra hele kapittelet. Slå gjerne opp i tekstene, men ikke i tabellene.`
      ], oppg: [
        OS(1, "Roman, dikt, novelle eller film? Skriv ordet på spansk.", "Consta de cuatro estrofas. | Se estrenó en 2018 y está en blanco y negro. | Tiene quinientas páginas y cinco generaciones. | Tiene tres páginas y un final abierto.", "el poema | la película | la novela | el cuento / el relato"),
        OS(2, "Sett verbet i riktig form.", "Puede que Roser no (querer) recordarlo. | Seguramente la nieta no (conocer) la litografía. | Me sorprende que nadie (preguntar) antes. | El poema termina como si no (haber) pasado nada. | De repente, el anciano (levantarse) y (cerrar) la puerta.", "quisiera / quiera | conocía / conoce | haya preguntado / preguntara | hubiera | se levantó, cerró"),
        O(3, "Ranger fra sikrest til mest åpen: a) <Podría ser un símbolo de la libertad.> b) <Es un símbolo de la libertad.> c) <Quizá el autor no pensó en nada de esto.> d) <Seguramente es un símbolo de la libertad.>", "b, d, a, c. Den siste er mest åpen, for der tviler du på om det er en mening der i det hele tatt."),
        O(4, "I denne tolkningen er det fire feil. Finn og rett dem: <«La novela se trata de dos hermanas. Me sorprendió que al final están contentas. El poeta es triste, pero a mí me gustan la última página.»>", "<La novela trata de dos hermanas. Me sorprendió que al final estuvieran contentas. El narrador está triste, pero a mí me gusta la última página.> (<poeta> er rett om et dikt, ikke om en roman; det er en femte ting du kunne rettet.)"),
        W(5, "<«El arte no cambia nada.» Escribe unas 180 palabras a favor, en contra o entre las dos cosas. Usa dos obras de este capítulo y, como mínimo, una expresión de duda.>", "<Es verdad que ningún cuadro ha parado un avión. Picasso terminó «Guernica» en junio de 1937 y la guerra duró casi dos años más. Si medimos el arte así, no cambia nada, pero tampoco lo cambian la mayoría de las reuniones. Pienso, sin embargo, en otra clase de cambio. La gente que hoy sabe que en Guernica hubo un bombardeo lo sabe, en gran parte, por un cuadro. Durante cuarenta años la dictadura negó lo que había pasado, y mientras tanto el lienzo estaba en Nueva York, enorme y callado, esperando. Puede que el arte sea eso: un testigo que no se cansa. Con Storni pasa algo parecido. Su poema no abrió ninguna jaula en 1919. Pero quizá una chica lo leyó, dejó a alguien y nunca supo que había una relación entre las dos cosas. Tampoco lo sabremos nosotros. Lo único que puedo asegurar es que a mí un poema me cambió un martes. No el mundo, solo el martes. Me parece bastante para doce versos.>")
      ] }
    ],
    sam: ["Hva heter ei linje i et dikt, og hva heter det vi kaller et vers?", "Kan du gå fra <me inquieta> til et bestemt sted i teksten på to setninger?", "Anbefal noe med <a quien> og riktig form av verbet.", "Nevn én film og én bok som handler om det samme som kapittel 5.", "Skriv <Estaba enfadado> uten å bruke ordet <enfadado>.", "Når sier du <es>, og når sier du <podría ser>?"],
    samf: F.svg(640, 300, `<rect x="2" y="2" width="636" height="296" rx="10" fill="none" stroke="var(--ink)" stroke-width="2"/>${[["El cuento", "¿Qué no se dice?", "#b3541e"], ["El poema", "¿Qué verso lo prueba?", "#7a3d6b"], ["El cuadro", "¿Adónde va la mirada?", "#0a6a84"], ["La película", "¿Dónde está la cámara?", "#2f6b46"]].map(([a, b, f], i) => { const x = 22 + (i % 2) * 304, y = 20 + Math.floor(i / 2) * 134; return `<rect x="${x}" y="${y}" width="292" height="120" rx="8" fill="${f}" fill-opacity=".13"/><rect x="${x}" y="${y}" width="8" height="120" fill="${f}"/><text x="${x + 26}" y="${y + 50}" font-size="23" font-weight="800" fill="var(--ink)">${a}</text><text x="${x + 26}" y="${y + 84}" font-size="20" fill="var(--ink)">${b}</text>`; }).join("")}`, { alt: "Fire spørsmål: novellen, hva blir ikke sagt? Diktet, hvilken linje viser det? Maleriet, hvor går blikket? Filmen, hvor er kameraet?", maks: 640 })
  }]);
}];
