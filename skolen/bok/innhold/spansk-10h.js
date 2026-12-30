/* Spansk 10, kapittel 7: Høre og svare, og kapittel 8: Lese og skrive */
BOKER["spansk-10"].mer = [...(BOKER["spansk-10"].mer || []), () => {
  const { ut, gloser, boy, Sam, lapp, tid, les, Grab, O, OS, ON, W, Feil, Regel, Tenk, Snakk, Visste, Gjor, Eks, B } = BOKER["spansk-10"].verktoy();
  return ut([{
    navn: "Høre og svare", laer: ["å få tak i det viktigste når noen snakker fort", "å holde en samtale i gang når du mangler ord", "å fortelle noe så folk vil høre slutten", "hva som skjer når de to endelig sitter i samme rom"],
    inn: [`Å snakke et språk består for det meste av å høre etter. Den som bare venter på sin tur, svarer på noe annet enn det ble spurt om, og det merkes, også på eksamen.

Dette kapitlet kan du ikke lese deg gjennom i stillhet. Finn en medelev, en forelder som later som, eller en opptaker.`],
    del: [
      { navn: "Lytte", ferd: ["es10-lytt"], km: "KM12609 KM12615", antall: 0, inn: [
        `Når spansk høres fort ut, er det ikke bare farten. Ordene henger sammen. Slutter ett ord på samme vokal som det neste begynner med, blir de til én lyd: <la abuela> blir «labuela», og <va a hablar> blir «vablar». Slutter et ord på konsonant og det neste begynner på vokal, flytter konsonanten over: <los amigos> høres ut som «lo samigos».

Du hører altså sjelden mellomrommene. De finnes bare på papiret. Derfor hjelper det å lære hele uttrykk og ikke bare enkeltord.

### Før, under og etter

1. **Før:** Les spørsmålene først. Gjett hvilke ord som kommer. Handler det om en togreise, venter du på <andén, retraso, billete> og et klokkeslett.
2. **Under:** Lytt etter hvem, hvor, når og hva. Skriv tall og navn med en gang, for de forsvinner først. Går du glipp av noe, slipp det.
3. **Etter:** Fyll ut mens du husker. Hør en gang til, og let bare etter det du mangler.

### Ordene som snur alt

Folk ombestemmer seg når de snakker. Svaret er ofte det **siste** forslaget, ikke det første.`,
        { tab: [["Hører du …", "… så kommer"], ["<pero, sin embargo>", "det som egentlig teller"], ["<no …, sino …>", "rettelsen til slutt"], ["<al final>", "det de landet på"], ["<mejor …>", "et bedre forslag"], ["<ya no, todavía no>", "nei, med tidspunkt"], ["<todos menos …>", "alle unntatt …"]], t: "Hold ekstra godt øre når du hører et av disse." },
        `### Lyder fra ulike steder

Lucía fra Sevilla slipper ofte s-en på slutten av ordene, så <los niños> blir omtrent «lo niño». Thiago fra Buenos Aires sier <ll> og <y> som «sj»: <yo me llamo> blir «sjo me sjamo». Hos Camila og Mateo er <z> og <c> foran e og i en vanlig s. De fleste synes Bogotá og Mexico by er lettest å begynne med. Lytt gjerne til dine egne favoritter i øvingene på Skolen til øret er varmt.

### Tekst til opplesing

Be noen lese denne høyt to ganger i vanlig fart. Dekk til teksten mens du hører. Er du alene, leser du den inn på mobilen og hører den i morgen.`,
        les("Un mensaje de voz", "Fra Lucía til Amina.", `¡Hola, Amina! Soy Lucía. Oye, lo del sábado: íbamos a quedar a las cinco, ¿no? Pues mejor a las seis y media, porque tengo partido y termina a las seis menos cuarto. No quedamos en la estación, sino en la puerta del cine, que está enfrente. Van todos menos Hugo, que está malo del estómago. Se comió once churros. Trae la bufanda azul, que hace frío por la noche. La película ya no es la de miedo, porque no quedan entradas. Vamos a ver la de los pingüinos. Un beso.`, "<lo del sábado> det på lørdag · <enfrente> rett overfor · <estar malo> være syk (Spania)"),
        Eks("Når skal de møtes? Se hvordan svaret flytter på seg.", "<Íbamos a quedar a las cinco>: De *skulle* møtes klokka fem. <Imperfecto> røper at planen er gammel.", "<Mejor a las seis y media>: Her kommer det nye forslaget.", "<Termina a las seis menos cuarto>: Det er kampen som slutter kvart på seks, ikke møtetidspunktet.", "Svar: halv sju, 18.30."),
        Feil("Mange stopper ved det første ordet de ikke forstår, og går glipp av de neste to setningene.", "Slipp ordet. Viktige ting blir ofte sagt to ganger, og oftere blir de forklart etterpå."),
        Tenk("Camila sier alltid <¿Aló?> når hun tar telefonen, og Lucía sier <¿Diga?> eller <¿Sí?> Hvordan kan slike småting hjelpe deg når du lytter?", "De forteller hvor den som snakker, kommer fra, og hva slags situasjon det er. Da vet du hva slags ord og lyder du kan vente deg."),
        Snakk("Les en av tekstene i boka for en annen. Bytt ut fem ord med noe som ikke passer. Den andre roper <¡Alto!> hver gang.")
      ], oppg: [
        O(1, "Dekk til beskjeden fra Lucía, og svar etter å ha hørt den: a) Hvilken dag gjelder det? b) Hvor skal de møtes? c) Hva skal Amina ta med?", "a) Lørdag. b) Foran inngangen til kinoen. c) Det blå skjerfet."),
        O(2, "<¿Verdadero o falso?>\n a) <Hugo va al cine.> b) <El cine está enfrente de la estación.> c) <Van a ver una película de miedo.>", "a) <Falso. Está malo del estómago.> b) <Verdadero.> c) <Falso. Van a ver la de los pingüinos.>"),
        O(3, "Skriv ordene fra hverandre slik de skal være: a) «vaaempezarelpartido» b) «losotrosamigosdeana» c) «quéhoraesahora»", "a) <va a empezar el partido> b) <los otros amigos de Ana> c) <¿Qué hora es ahora?>"),
        O(4, "Finn tre steder i beskjeden der Lucía retter på en plan. Skriv ordet som varsler rettelsen.", "<Mejor> a las seis y media. No quedamos en la estación, <sino> en la puerta del cine. La película <ya no> es la de miedo."),
        W(5, "<Escribe un mensaje de voz de unas 80 palabras con tres cambios de plan y dos horas falsas.> Les det høyt for en annen, og lag tre spørsmål som avslører om hen hørte etter.", "<Hola, Pau: soy yo. Íbamos a comer a las dos, pero mi madre trabaja, así que mejor a las tres. No traigas pan, trae postre. Bueno, no, trae pan también. Mi clase de guitarra es a las cinco y dura una hora. Luego no vamos a la piscina, sino al parque, porque la piscina cierra los lunes. ¡Hasta luego!> Spørsmål: <¿A qué hora comen? ¿Qué tiene que traer Pau? ¿Adónde van después?>")
      ] },
      { navn: "Samtale", ferd: ["es10-samtale"], km: "KM12610 KM12615", antall: [1, 1, 0, 0, 1], inn: [
        `En samtale er som bordtennis. Slår du ballen i nettet hver gang med <Sí> eller <No>, er kampen kort. Oppskriften er **svar + litt til + spørsmål tilbake**.`,
        { ...Sam([["Thiago", "¿Te gusta la música?"], ["Jonas", "Sí."], ["Thiago", "¿Te gusta la música?"], ["Jonas", "Sí, mucho. Toco la batería. ¿Y tú? ¿Tocas algo?"]], null, "Første og andre forsøk. <Tocar la batería> er å spille trommer.") },
        `### Vis at du hører etter

Små reaksjoner koster ingenting og gjør deg til en bedre samtalepartner enn grammatikken gjør.`,
        { tab: [["Glad", "Overrasket", "Trist", "Høflig interesse"], ["<¡Qué bien!>", "<¿En serio?>", "<¡Qué pena!>", "<¿Ah, sí?>"], ["<¡Me alegro!>", "<¡No me digas!>", "<Lo siento.>", "<¿Y qué pasó?>"], ["<¡Genial!>", "<¡Qué raro!>", "<Vaya.>", "<Claro.>"]] },
        `### Når ordet mangler

Det kommer til å skje. Forskjellen på dem som klarer seg, og dem som stopper, er at de første går rundt.

- **Hva brukes det til?** <Es una cosa para abrir botellas.>
- **Hva ligner det på?** <Es como un paraguas, pero para el sol.>
- **Hva er det motsatte?** <Es lo contrario de barato.>
- **Hvor finnes det?** <Está en la cocina y es muy frío.>
- **Spør rett ut:** <¿Cómo se dice «fyrstikk» en español?>

Forstår du ikke, sier du <¿Puede repetir, por favor?>, <¿Puede hablar más despacio?> eller <¿Qué significa «taquilla»?> Det er ikke et nederlag. Det viser at du kan styre en samtale på et språk du fremdeles lærer.`,
        Eks("Forklar «brannstige» uten å kunne ordet.", "Begynn med noe stort du kan: <Es una escalera.>", "Hvor og hvorfor: <Está fuera de la casa y es para salir cuando hay fuego.>", "Sjekk at den andre er med: <¿Me entiende?>", "Nå får du sannsynligvis ordet tilbake: <¡Ah, una escalera de incendios!> Gjenta det, så har du lært det."),
        `### Høflig nei, og høflig slutt

<Me gustaría, pero no puedo.> Jeg skulle gjerne, men jeg kan ikke. <Gracias, pero prefiero …> Takk, men jeg vil heller … <Bueno, tengo que irme.> Vel, jeg må gå. På spansk pakker man ofte et nei inn i en grunn. Et bart <no> kan lyde hardere enn du mente.

### På telefonen

<¿Diga?> (Spania) eller <¿Aló?> (Colombia) svarer den som tar den. <¿Está Camila?> spør du. <Ahora se pone> betyr «hun kommer nå», og <¿De parte de quién?> er «hvem kan jeg hilse fra?» Du svarer <De Jonas>, og ikke <Soy de Jonas>, for da er du enten fra Jonas eller hans eiendom.`,
        Feil("Mange sier <¿Qué?> når de ikke hørte.", "Mellom venner går det. Til en lærer sier du <¿Perdón?> eller <¿Cómo dice?> I Mexico sier mange <¿Mande?>"),
        Tenk("Hva er galt med denne replikken? <–Mi abuela está en el hospital. –¡Qué bien! ¿Y tú?>", "Den bruker en ferdig reaksjon uten å høre etter. Det skulle vært <Lo siento. ¿Está mejor?> Skal du bruke fyllord, må de passe til det som blir sagt."),
        Snakk("Ett minutt, ett tema, ingen norske ord. Er det tolv sekunder stille, begynner klokka på nytt. Temaer: <la comida, el invierno, una serie, tu barrio.> Øk til to minutter neste dag, og til tre den tredje.")
      ], oppg: [
        O(1, "Hva svarer du? Velg: <¡Qué pena! – ¡Me alegro! – ¿En serio?>\n a) <He aprobado todo.> b) <Mi gato ha desaparecido.> c) <Mi tío tiene treinta gallinas.>", "a) <¡Me alegro!> b) <¡Qué pena!> c) <¿En serio?>"),
        O(2, "Utvid svarene med litt til og et spørsmål tilbake: a) <¿Tienes hermanos? –Sí.> b) <¿Te gusta el invierno? –No.>", "For eksempel: a) <Sí, tengo una hermana mayor que estudia en Bodø. ¿Y tú?> b) <No mucho, porque siempre tengo frío. ¿A ti te gusta?>"),
        O(3, "Forklar ordene på spansk uten å si dem: a) <el paraguas> b) <el dentista> c) <la nevera>", "For eksempel: a) <Es una cosa para la lluvia.> b) <Es una persona que trabaja con los dientes.> c) <Es una cosa grande de la cocina. Dentro hace frío.>"),
        O(4, "En venn ber deg på konsert på torsdag, men du har ikke lyst. Skriv to avslag på spansk: ett som stenger døra, og ett som holder den åpen.", "For eksempel: <No, gracias. No me gusta esa música.> Og: <¡Qué pena! El jueves no puedo, porque entreno. ¿Quedamos el sábado?>"),
        W(5, "<Escribe una conversación de doce líneas entre dos personas que se conocen en un tren. Una de ellas olvida una palabra importante.>", "<–Perdone, ¿está libre? –Sí, claro. ¿Va usted a Valencia? –No, a Cuenca. Voy a ver una … una cosa muy alta de una iglesia. –¿Una torre? –¡Eso, una torre! Soy estudiante de arquitectura. –¡No me diga! Mi hija también. –¿En serio? ¿Dónde estudia? –En Sevilla. ¿Y usted de dónde es? –De Noruega. –Pues habla muy bien. –Gracias. Solo me faltan las torres. –¡Buen viaje!>")
      ] },
      { navn: "Fortelle", ferd: ["es10-fortelle"], km: "KM12611 KM12613", antall: [0, 1, 1, 0, 0], inn: [
        gloser("fortelle"),
        `Alle har en onkel som forteller den samme historien hver jul, og som likevel får folk til å le. Han følger en oppskrift, enten han vet det eller ikke. Den har fem biter.`,
        { tab: [["Bit", "Spørsmål", "Tid", "Eksempel"], ["1", "Hvem, hvor, når?", "<imperfecto>", "<Tenía ocho años y estaba en casa de mi tía.>"], ["2", "Hvordan var det?", "<imperfecto>", "<Era de noche y llovía.>"], ["3", "Hva skjedde?", "<indefinido>", "<De repente oí pasos en el techo.>"], ["4", "Hvordan gikk det?", "<indefinido>", "<Subí con una sartén. Era un gato.>"], ["5", "Hva så?", "<presente>", "<Todavía me dan miedo los gatos.>"]], t: "<La sartén> er stekepanna, og <el techo> taket." },
        `Bit 5 er den folk glemmer. Den sier hvorfor du forteller dette til akkurat meg, i dag.

### Holde på tilhøreren

- **Vent med å røpe.** <Entonces abrí la puerta … y no vas a creer lo que vi.>
- **Bruk replikker.** <Me dijo: «Eso no es un perro».> Etter verb som <decir> og <preguntar> kommer kolon og anførselstegn, og du slipper en vanskelig bisetning.
- **Kjøp tid med spanske fyllord.** <Pues …, bueno …, a ver …, es que …> Et norsk «eh» avslører deg, mens <pues> gir deg to sekunder gratis.

### Stikkord, ikke manus

Skriver du ned hele teksten, leser du den opp, og da lyder du som en bruksanvisning. Skriv fem til åtte stikkord på et kort. Verb og navn er bedre enn substantiv, for verbet drar setningen med seg.`,
        { rad: [{ f: lapp("La sartén", ["8 años, casa de tía", "de noche, llovía", "¡pasos! techo", "subí, sartén", "gato", "hoy: miedo"], { b: 330 }), t: "Kortet. Resten har du i hodet." }], t: "" },
        les("La primera vez en bici", "Camila forteller til episode 6. Avskrift, med nølingen igjen.", `A ver … yo tenía seis años y mi hermano también, claro, somos mellizos. Vivíamos cerca de un parque con una cuesta enorme. Mi papá nos compró una bici. Una. Para los dos.

Andrés dijo: «Yo primero». Yo dije: «No, yo». Papá dijo que había que lanzar una moneda, y mientras buscaba la moneda, yo me subí. Era demasiado grande para mí y, bueno, no sabía frenar. Bajé la cuesta gritando, pasé entre dos señoras y terminé en un lago pequeño. Con patos.

¿Y saben qué? No me dolió nada. Salí del agua y dije: «Otra vez». Todavía voy en bici todos los días. Andrés todavía dice que le tocaba a él.`, "<mellizos> tvillinger · <la cuesta> bakken · <lanzar una moneda> kaste mynt · <frenar> bremse · <el pato> anda"),
        Eks("Gjør om «Jeg mistet telefonen på bussen, og en mann fant den» til en fortelling med fem biter.", "Hvem, hvor, når: <El martes volvía a casa en autobús.>", "Hvordan: <Iba lleno y yo estaba cansada.>", "Hva skjedde: <Al bajar, me di cuenta de que no tenía el móvil.>", "Hvordan gikk det: <Llamé a mi número y contestó un señor. ¡Estaba en mi calle!>", "Hva så: <Desde entonces saludo a todos los señores de mi calle.>"),
        Feil("Mange forteller alt i <indefinido>: <Fui pequeño, estuve en casa, llovió, oí un ruido.>", "Da er alt like viktig, og tilhøreren får ingen kulisser. Bakgrunnen skal i <imperfecto>: <Era pequeño, estaba en casa y llovía cuando oí un ruido.>"),
        Tenk("Hvor er vendepunktet i historien til Camila, og hvilken setning er bit 5?", "Vendepunktet er <mientras buscaba la moneda, yo me subí>. Bit 5 er <Todavía voy en bici todos los días>, og Andrés får siste ord."),
        Snakk("Fortell din egen historie med fem biter fra et kort. Ta den opp. Tell hvor mange ganger du sier «eh» og «liksom», og ta den en gang til med <pues> og <bueno>.")
      ], oppg: [
        O(1, "Hvilken bit (1–5) er dette? a) <Era un día de mucho viento.> b) <Desde aquel día no como setas.> c) <De repente se abrió la puerta.> (<Las setas> er sopp.)", "a) 2 (den kan også stå i 1) b) 5 c) 3"),
        O(2, "Sett setningene i rekkefølge: <Pero no era un ladrón, era mi abuelo. – Una noche estaba sola en casa. – Ahora siempre llama antes de venir. – De repente oí un ruido en la cocina. – Cogí un paraguas y bajé.> (<El ladrón> = tyven.)", "<Una noche estaba sola en casa. De repente oí un ruido en la cocina. Cogí un paraguas y bajé. Pero no era un ladrón, era mi abuelo. Ahora siempre llama antes de venir.>"),
        O(3, "Lag et kort med seks stikkord til historien om sykkelen, og gjenfortell den i <ella>-form.", "For eksempel: <6 años – una bici – moneda – cuesta – lago, patos – «otra vez»>. <Camila tenía seis años. Su papá compró una bici para los dos. Mientras él buscaba una moneda, ella se subió. Bajó una cuesta enorme y terminó en un lago con patos. Salió y dijo: «Otra vez».>"),
        O(4, "Forbedre fortellingen. Den mangler tre av de fem bitene: <Un perro me robó el bocadillo. Corrí detrás de él. Lo perdí en el bosque.>", "Det mangler hvem, hvor og når, hvordan det var, og hva så. For eksempel: <El sábado estaba en el parque con mi hermana. Hacía sol y teníamos mucha hambre. De repente, un perro me robó el bocadillo. Corrí detrás de él, pero lo perdí en el bosque. Al día siguiente vi al mismo perro. Me miró y movió la cola.> Her er bit 5 at hunden husker det."),
        W(5, "<Cuenta por escrito una historia de tu familia que todos conocen. Usa las cinco partes, un diálogo corto y por lo menos tres expresiones de tiempo. Unas 120 palabras.>", "<Mi abuelo siempre cuenta la historia del salmón. Tenía veinte años y vivía al lado de un río. Aquel verano no pescaba nadie, porque el agua estaba muy baja. Un domingo, después de comer, fue al río con los zapatos buenos. De repente vio un salmón enorme en un agujero. No tenía caña, así que se quitó la chaqueta y saltó. Luchó con el pez durante diez minutos. Al final salió del agua con el salmón en la chaqueta. Mi abuela, que pasaba por el puente, le dijo: «Tienes un zapato en el río». Así se conocieron. El zapato no apareció nunca. Cada Navidad el salmón pesa un kilo más.>")
      ] },
      { navn: "I samme rom", km: "KM12609 KM12610 KM12611", inn: [
        `Søndag ettermiddag sitter de to ved kjøkkenbordet til Rosalba. Camila har lagt mikrofonen mellom dem, som et salatfat. Etter en halvtime om helsa, været og prisen på busser begynner det.`,
        ...Grab("Grabación 5", "Rosalba y Ernesto", "3:10", "Bogotá. Camila stiller bare tre spørsmål, og de er skrevet med C.", `C: Tío, ¿tú la viste tocar la radio?

E: No la vi tocarla. La vi delante. ¿Qué hacías tú delante de la radio?

R: Escuchar. No se oía nada y me acerqué. ¿Y tú? Yo te vi con la mano en el botón.

E: ¡Claro! ¡Intentaba arreglarla! Llevaba allí toda la tarde.

R: No, señor. Eso fue enseguida. Eran las dos y doce.

E: A las dos y doce entré yo. Tú saliste corriendo.

R: A las dos y doce entré yo, mojada como un pato.

E: ¿Mojada? Si hacía sol.

R: Llovía, Ernesto.

C: Un momento. ¿Quién miró el reloj?

R y E: ¡Yo!

(Silencio. Alguien pone café.)

R: De todas formas, tú la abriste. Por la mañana había dos tornillos en el cenicero de papá. Pequeñitos. Los vi al limpiar la mesa.

E: ¿Dos tornillos? Yo no tenía destornillador. No abrí nada. Yo pensaba que tú …

C: ¿Y qué hizo su papá?

E: Nada. Eso es lo raro. Papá se enfadaba por un plato roto. Aquella vez, nada. Se fue al trabajo sin desayunar.

R: Con una curita en el dedo. Le dije: «Papá, ¿qué te pasó?». Y me dijo: «Nada, hija. Come».

E: Yo tuve miedo toda la semana. Esperaba el castigo.

R: Yo también.

E: Pues nunca llegó.`, "<arreglar> reparere · <de todas formas> uansett · <el tornillo> skruen · <el cenicero> askebegeret · <el destornillador> skrutrekkeren · <la curita> plasteret (<la tirita> i Spania) · <el castigo> straffen"),
        `Dette er en ekte samtale, i den forstand at ingen av dem svarer på det de blir spurt om, før de må. Les den høyt med fordelte roller, og legg merke til hvordan de avbryter, gjentar og utsetter.

### Det folk sier uten å si det

- <Eso es lo raro.> Det er det som er rart. Ernesto har lagt merke til noe og aldri tenkt det ferdig.
- <Yo pensaba que tú …> Han stopper midt i. <Pensaba> i imperfecto betyr at han *trodde* det helt til nå.
- <Yo también.> To ord, og mer enn seksti år for sent.

Nå har du nesten alle brikkene. Før du blar videre, bør du sette opp en tidslinje i skriveboka fra klokka 14.00 den søndagen til neste morgen. Legg inn det som er sagt, med navn på hvem som sa det. Se etter opplysninger som ikke kan stå på samme sted.`,
        Tenk("Hva er forskjellen på <No la vi tocarla. La vi delante.>? Hvorfor er setningen viktig?", "Han så henne ikke røre den, han så henne stå foran den. Han skiller for første gang mellom det han så, og det han sluttet seg til."),
        Snakk("Spill scenen i grupper på tre. Etter siste replikk fortsetter dere på egen hånd i ett minutt. Hva sier de når mikrofonen er slått av?")
      ], oppg: [
        O(1, "<Contesta en español:>\n a) <¿Qué había en el cenicero?> b) <¿Qué tenía el padre en el dedo?> c) <¿Desayunó el padre?>", "a) <(Había) dos tornillos.> b) <(Tenía) una curita / una tirita.> c) <No, se fue sin desayunar.>"),
        O(2, "Hvem sier det, Rosalba eller Ernesto? a) <Hacía sol.> b) <Llovía.> c) <Había dos tornillos.> d) <No tenía destornillador.>", "a) <Ernesto> b) <Rosalba> c) <Rosalba> d) <Ernesto>"),
        O(3, "Forklar formene: a) <Intentaba arreglarla.> b) <Llevaba allí toda la tarde.> c) <al limpiar la mesa>", "a) <Imperfecto>, noe som pågikk: Han holdt på å prøve å reparere den. b) <Llevar> + tid, her i fortid: Han hadde vært der hele ettermiddagen. c) <Al> + infinitiv: da hun tørket av bordet."),
        O(4, "Camila stiller bare tre spørsmål. Velg det beste, og begrunn. Skriv så et fjerde på spansk som du mener hun burde stilt.", "For eksempel <¿Quién miró el reloj?>, for det får dem til å oppdage at de begge gjorde det. Et fjerde spørsmål kan være <¿Cuándo empezó a llover?> eller <¿Qué hacía su papá por la noche?>"),
        W(5, "<¿Qué pasó de verdad? Escribe tu teoría en unas 90 palabras. Usa los dos pasados y menciona por lo menos cuatro cosas que han dicho los testigos.> Legg den i skriveboka til du har lest 10G.", "Det finnes ingen fasit her ennå. En god teori forklarer både det de er enige om, og det de er uenige om, uten at noen må lyve uten grunn. Begynn gjerne slik: <Creo que … Rosalba dice que … y Ernesto dice que … Las dos cosas son posibles si …>"),
        O(3, "**Test deg selv.** Si på spansk: a) Kan De snakke saktere? b) Så synd! c) Det er en ting til å åpne dører med. d) Hva skjedde så? e) Jeg var åtte år, og det var natt.", "a) <¿Puede hablar más despacio, por favor?> b) <¡Qué pena!> (<¡Qué lástima!>) c) <Es una cosa para abrir puertas.> d) <¿Y qué pasó (después)?> e) <Tenía ocho años y era de noche.>")
      ] }
    ],
    sam: ["Jeg leser spørsmålene før jeg lytter, og slipper ord jeg ikke får tak i.", "Jeg kjenner igjen ordene som varsler at planen endres.", "Jeg svarer med mer enn ja og nei, og spør tilbake.", "Jeg kan forklare et ord jeg ikke kan.", "Jeg kan fortelle en historie med fem biter fra et kort med stikkord.", "Jeg kan be om at noe gjentas eller sies saktere, på en høflig måte."]
  }]);
}];
