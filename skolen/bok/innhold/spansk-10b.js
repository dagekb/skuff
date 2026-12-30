/* Spansk 10, kapittel 1: Før opptaket (repetisjon og aksent) */
BOKER["spansk-10"].mer = [...(BOKER["spansk-10"].mer || []), () => {
  const { ut, gloser, boy, Sam, lapp, les, Grab, O, OS, ON, W, Feil, Regel, Tenk, Snakk, Visste, Gjor, Eks, B } = BOKER["spansk-10"].verktoy(), radio = BOKER["spansk-10"].verktoy().radio;
  return ut([{
    navn: "Før opptaket", laer: ["hvor trykket ligger, og når et ord skal ha aksent", "å bøye verb i nåtid, også støvelverb og de uregelrette", "å få artikkel, substantiv og adjektiv til å passe sammen", "når du bruker <ser>, <estar>, <hay> og <gustar>", "hvem som er med i lydserien, og hva den handler om"],
    inn: [`Camila Rojas går i tiende klasse i Bogotá. Hun sykler til skolen klokka seks om morgenen, spiller gitar og har en tvillingbror som eier en mikrofon. I høst har hun begynt å gjøre opptak av bestemora si.

Før man trykker på opptaksknappen, sjekker man lyden. Dette kapitlet er lydprøven. Det går gjennom det viktigste fra 8. og 9. trinn: uttale, nåtid, substantiv og adjektiv, og setningene du bruker hver gang du åpner munnen. Sitter det fra før, blar du fort. Sitter det ikke, er det her tida er best brukt, for resten av boka regner med at du kan det.`,
      { rad: ["Camila", "Mateo", "Lucía"].map((n, i) => ({ f: F.esFolk(n, { b: 96 }), t: ["**Camila**, Bogotá. Lager serien.", "**Mateo**, Mexico by. Tegner.", "**Lucía**, Sevilla. Leser inn."][i] })), t: "" },
      { rad: ["Thiago", "Jonas", "Amina"].map((n, i) => ({ f: F.esFolk(n, { b: 96 }), t: ["**Thiago**, Buenos Aires. Klipper.", "**Jonas**, Oslo. Oversetter.", "**Amina**, Oslo. Retter Jonas."][i] })), t: "Alle er femten år. De seks har skrevet sammen siden åttende." }],
    del: [
      { navn: "Trykk og aksent", ferd: ["es10-aksent"], km: "KM12614", antall: 1, inn: [
        `Spansk skrives nesten som det sies. Fem vokaler har fem lyder, og de skifter ikke. <U> sies som norsk o i «bok», og <o> som å i «gått». Resten av reglene får plass i en liten tabell.`,
        { tab: [["Skrives", "Sies omtrent", "Eksempel"], ["<h>", "ingenting", "<ahora>, <historia>"], ["<j>, og <g> foran e, i", "h, langt bak i halsen", "<viejo>, <gente>"], ["<c> foran e, i, og <z>", "th i engelsk «think», s i Latin-Amerika", "<voz>, <cocina>"], ["<ll>, <y>", "j", "<silla>, <ayer>"], ["<ñ>", "nj", "<año>, <señor>"], ["<qu>", "k", "<quién>, <aquí>"], ["<gue>, <gui>", "ge, gi (u-en er stum)", "<guerra>, <seguir>"], ["<b>, <v>", "samme lyd", "<botón>, <volver>"]], t: "Det som er annerledes enn på norsk." },
        `Så er det trykket. Hvert ord har én stavelse som sies sterkest, og med trykket på feil sted kan et kjent ord bli ugjenkjennelig. To regler og ett tegn er nok.`,
        Regel("Hvor ligger trykket?", "1. Ordet slutter på **vokal, n eller s**: nest siste stavelse. <Radio, abuela, hablan, hermanos.>\n2. Ordet slutter på en **annen konsonant**: siste stavelse. <Reloj, contar, verdad.>\n3. Ordet har **aksent**: der aksenten står. <Botón, grabación, teléfono.>"),
        `Aksenten skrives altså bare når ordet bryter regel 1 eller 2. <Boton> ville hatt trykket på bo, for det slutter på n. Men folk sier bo-**tón**, og derfor må streken til. Det gjelder alle ord på <-ción> og <-sión>: <canción, versión, televisión>. I flertall får ordet en stavelse til, og da havner trykket riktig av seg selv: <versiones, canciones, botones>. Aksenten blir borte.

Motsatt vei går det også: <joven> har ingen aksent, men <jóvenes> må ha.`,
        Eks("Skal ordene ha aksent: *jardin, papel, musica, examen, examenes*?", "Jar-DIN slutter på n, og regelen ville gitt JAR-din. Folk sier jar-**dín**. Aksent: <jardín>.", "Pa-PEL slutter på l. Regelen gir trykk på siste, og det stemmer. Ingen aksent: <papel>.", "MU-si-ca har tre stavelser. Regelen ville gitt mu-SI-ca. Aksent: <música>.", "E-XA-men slutter på n. Regelen gir nest siste, og det stemmer: <examen>.", "I e-XA-me-nes ligger trykket tredje bakfra, og det gjør det aldri uten aksent: <exámenes>."),
        `### Aksenten som skiller to ord

Noen små ord sies helt likt, men betyr forskjellige ting. Da får det ene aksent.`,
        { tab: [["Med", "Betyr", "Uten", "Betyr"], ["<sí>", "ja", "<si>", "hvis"], ["<tú>", "du", "<tu>", "din"], ["<él>", "han", "<el>", "artikkel"], ["<sé>", "jeg vet", "<se>", "seg"], ["<más>", "mer", "<mas>", "men (gammelt)"], ["<mí>", "meg", "<mi>", "min"]], t: "Leser du <Tú tienes tu móvil>, ser du begge i samme setning." },
        `Spørreordene har alltid aksent når de spør, også inne i en annen setning: <¿Dónde está la radio?> og <No sé dónde está.> Uten aksent binder de sammen: <La casa donde vivía mi abuela.>

I verbene kan aksenten flytte handlingen fra nå til i går og fra meg til en annen: <hablo> er «jeg snakker», og <habló> er «han eller hun snakket». I en lydserie om hvem som gjorde hva, er det en ganske viktig strek.`,
        Feil("Mange tror at ñ er en n med aksent, og skriver <ano> når de har dårlig tid.", "Ñ er en egen bokstav. <Año> er år, og <ano> er endetarmsåpning. Du *har* femten av det første: <Tengo quince años>."),
        Snakk("Les høyt, og overdriv trykket: <Grabación número uno. Mi abuela habló de la música, del reloj y del jardín. Ella no sé si… Perdón. ¡Otra vez!> Ta det opp. Hør særlig etter <habló>, <reloj> og <jardín>."),
        Tenk("Hvorfor har <inglés> aksent, men ikke <inglesa> og <ingleses>?", "<Inglés> slutter på s, så regelen ville gitt trykk på nest siste, ING-les. Trykket ligger på siste, og da må aksenten til. I <inglesa> og <ingleses> ligger trykket på nest siste, slik regelen sier.")
      ], oppg: [
        O(1, "Skriv av og strek under stavelsen med trykk: a) <cocina> b) <reloj> c) <teléfono> d) <escuchan>", "a) co-**ci**-na b) re-**loj** c) te-**lé**-fo-no d) es-**cu**-chan"),
        O(2, "Sett inn det riktige ordet. a) <(Tú/Tu) abuela es muy simpática.> b) <No (sé/se) la respuesta.> c) <(Él/El) vive en Bogotá.> d) <(Sí/Si) llueve, no salgo.>", "a) <Tu> b) <sé> c) <Él> d) <Si>"),
        O(3, "Ordene mangler aksent der de trenger det. Tre av de sju er riktige allerede: <camion, silla, frances, telefono, ciudad, jovenes, ventanas>. Hvilke fire skal ha aksent, og hvor?", "<Camión, francés, teléfono> og <jóvenes>. <Silla, ciudad> og <ventanas> følger regelen."),
        O(4, "<Esta radio esta en la cocina.> En aksent mangler. Hvor skal den stå, og hva skiller de to ordene?", "<Esta radio está en la cocina.> <Esta> er «denne», og <está> er «er, befinner seg». I verbet ligger trykket på siste stavelse."),
        W(5, "Skriv en melding på fire setninger der aksentene betyr noe. Skriv den så en gang til uten aksenter, og forklar hvor leseren kan bli lurt.", "<Mi tío habló con mi abuela. Él no sabía más. Yo sí sé la verdad. Tú no.> Uten aksenter kan <hablo> leses som «jeg snakker», <el> som artikkel, og <si se> som «hvis … seg».")
      ] },
      { navn: "Nåtid", km: "KM12614 KM12610", inn: [
        `På spansk ligger personen i endelsen. <Escucho> er «jeg hører på», uten at du trenger <yo>. Derfor kan du ikke mumle endelsene. De er det eneste som sier hvem det gjelder.`,
        { ...boy(["grabar", "leer", "vivir"], "presente", "De tre gruppene i nåtid (<presente>). <-er> og <-ir> er like, unntatt i <nosotros> og <vosotros>.") },
        `<Usted> bøyes som <él>, og <ustedes> som <ellos>. I Latin-Amerika brukes <ustedes> til alle, og <vosotros> hører hjemme i Spania. Camila sier <¿Ustedes escuchan?> til vennene sine, og Lucía sier <¿Escucháis?>

### Støvelverbene

Noen verb skifter vokal når trykket ligger på stammen. <Nosotros> og <vosotros> har trykket på endelsen, og der skjer det ingenting. Tegner du en strek rundt formene som skifter, får du en støvel.`,
        { ...boy(["querer", "poder", "pedir"], "presente", "e → ie, o → ue og e → i.") },
        `Som <querer>: <pensar, empezar, entender, preferir, cerrar>. Som <poder>: <dormir, volver, encontrar, contar, costar>. Som <pedir>: <repetir, seguir, vestirse>. <Jugar> er det eneste som går fra u til ue: <juego, jugamos>.

### De uregelrette

De vanligste verbene er de mest uregelrette, for det er de folk har slitt mest på. Lær <yo>-formen først.`,
        { tab: [["Verb", "Betyr", "<yo>", "<él, ella>"], ["<ser>", "være", "<soy>", "<es>"], ["<estar>", "være, befinne seg", "<estoy>", "<está>"], ["<ir>", "dra", "<voy>", "<va>"], ["<tener>", "ha", "<tengo>", "<tiene>"], ["<hacer>", "gjøre, lage", "<hago>", "<hace>"], ["<decir>", "si", "<digo>", "<dice>"], ["<venir>", "komme", "<vengo>", "<viene>"], ["<poner>", "legge, sette", "<pongo>", "<pone>"], ["<salir>", "gå ut", "<salgo>", "<sale>"], ["<saber>", "vite, kunne", "<sé>", "<sabe>"], ["<conocer>", "kjenne", "<conozco>", "<conoce>"]], t: "Flere verb står i 10F." },
        `### Refleksive verb

<Me llamo Ana> betyr egentlig «jeg kaller meg Ana». Slike verb har et lite ord foran som følger personen: <me levanto, te levantas, se levanta, nos levantamos, os levantáis, se levantan>. Etter et annet verb kan det henge bakpå: <Tengo que levantarme.>

### Tre byggesett som gir deg mye igjen

- **Framtid:** <voy a> + infinitiv. <Voy a llamar a mi abuela.> Jeg skal ringe bestemor.
- **Akkurat nå:** <estoy> + formen på <-ando> eller <-iendo>. <Estamos grabando.> Vi holder på å ta opp.
- **Må:** <tengo que> + infinitiv om en person, <hay que> om alle. <Tengo que estudiar. Hay que escuchar.>`,
        Eks("Skriv «Hun vil begynne nå, men vi kan ikke hjelpe» på spansk.", "Vil er <querer>, og hun-formen er i støvelen: <quiere>. Etter den kommer infinitiv: <empezar>.", "Kan er <poder>. Vi-formen er utenfor støvelen: <podemos>.", "Nektelsen står rett foran verbet: <no podemos ayudar>.", "Samlet: <Quiere empezar ahora, pero no podemos ayudar.>"),
        Feil("Mange tror at <estoy grabar> må være riktig, siden det heter <voy a grabar>.", "Etter <estar> kommer <grabando>. Infinitiv står etter <voy a>, <tengo que>, <quiero>, <puedo> og preposisjoner."),
        Snakk("Spør en annen, eller ta begge rollene: <¿Qué estás haciendo? ¿Qué tienes que hacer hoy? ¿Qué vas a hacer el sábado?> Svar med hele setninger. Bytt og ta det en gang til, raskere.")
      ], oppg: [
        O(1, "Skriv <yo>-formen: a) <escuchar> b) <leer> c) <tener> d) <hacer> e) <saber>", "a) <escucho> b) <leo> c) <tengo> d) <hago> e) <sé>"),
        O(2, "Bøy verbet riktig. a) <Mi abuela (contar) historias.> b) <Nosotros (querer) grabar.> c) <Ellos (volver) a las seis.> d) <¿Vosotros (poder) venir?>", "a) <cuenta> b) <queremos> c) <vuelven> d) <podéis>"),
        O(3, "Skriv på spansk: a) Jeg skal ringe Mateo. b) Vi holder på å spise. c) Hun må stå opp klokka seks.", "a) <Voy a llamar a Mateo.> b) <Estamos comiendo.> c) <Tiene que levantarse a las seis.> (eller <Se tiene que levantar a las seis.>)"),
        O(4, "Jonas skriver: <Mi amiga quere venir y yo no sabo la hora.> Rett to feil og forklar dem.", "<Mi amiga quiere venir y yo no sé la hora.> <Querer> er et støvelverb, og <ella>-formen skifter e til ie. <Saber> har uregelrett <yo>-form."),
        W(5, "<Escribe un texto de unas 60 palabras sobre un día normal en tu vida. Usa por lo menos dos verbos reflexivos, tener que y ir a.> (Bruk minst to refleksive verb.)", "<Me levanto a las siete y no desayuno, porque siempre tengo prisa. Voy al instituto a pie con mi vecina. Tenemos clase hasta las dos y media. Por la tarde tengo que hacer los deberes y pasear al perro. Los jueves entreno. Hoy voy a acostarme temprano, porque mañana tengo un examen. Eso digo todos los días.>")
      ] },
      { navn: "Folk, ting og steder", km: "KM12614 KM12616", inn: [
        `Et spansk substantiv har kjønn, og alt som hører til det, må rette seg etter det. Artikkelen, adjektivet, <mi> og <este> følger med som en hale.`,
        { tab: [["", "Hankjønn", "Hunkjønn"], ["en gammel …", "<un reloj viejo>", "<una radio vieja>"], ["den gamle …", "<el reloj viejo>", "<la radio vieja>"], ["de gamle …", "<los relojes viejos>", "<las radios viejas>"], ["denne …", "<este reloj>", "<esta radio>"], ["disse …", "<estos relojes>", "<estas radios>"], ["vår …", "<nuestro reloj>", "<nuestra radio>"]], t: "<Radio> slutter på o, men er hunkjønn i Spania og sør i Sør-Amerika. I Mexico, Mellom-Amerika og Colombia sier mange <el radio> om selve apparatet. I boka sier alle <la radio>, som du kan bruke overalt." },
        `De fleste ord på <-o> er hankjønn, og de fleste på <-a>, <-ción>, <-sión> og <-dad> er hunkjønn. Unntakene er vanlige ord: <el día, el mapa, el problema, el tema, la mano, la foto>. Flertall får <-s> etter vokal og <-es> etter konsonant. <Lápiz> blir <lápices>.

Eiendomsordene er <mi, tu, su, nuestro, vuestro, su>. <Su> betyr både hans, hennes, deres og din når du er høflig. Er det uklart, sier du <la casa de ella>.

### Ser, estar og hay

Norsk har «er». Spansk har tre muligheter.`,
        { tab: [["Bruk", "Om", "Eksempel"], ["<ser>", "hvem, hva, hvordan, hvor fra, klokka", "<Es mi tía. Es alta. Es de Cali.>"], ["<estar>", "hvor, og hvordan det er nå", "<Está en Cali. Está cansada.>"], ["<hay>", "at noe finnes", "<Hay una radio en la mesa.>"]], t: "<Hay> bøyes ikke, og står aldri foran <el> eller <la>." },
        `Noen adjektiv betyr forskjellige ting etter hvilket verb du velger: <es aburrido> er «han er kjedelig», og <está aburrido> er «han kjeder seg». <Es listo> er «smart», <está listo> er «klar». Før et opptak spør Camila om det siste.

### Gustar

<Me gusta la radio> betyr bokstavelig «radioen behager meg». Det du liker, er subjektet, og derfor retter verbet seg etter det: <me gusta> om én ting eller en handling, <me gustan> om flere.`,
        { tab: [["Spansk", "Norsk"], ["<Me gusta la música.>", "Jeg liker musikk."], ["<Me gustan los perros.>", "Jeg liker hunder."], ["<¿Te gusta leer?>", "Liker du å lese?"], ["<A mi abuela le gusta hablar.>", "Bestemor liker å snakke."], ["<No nos gustan las preguntas.>", "Vi liker ikke spørsmålene."]], t: "<Me, te, le, nos, os, les> sier hvem som liker det." },
        `### Sammenligne

<Más alto que> er høyere enn, <menos alto que> mindre høy enn, og <tan alto como> like høy som. <Mejor, peor, mayor, menor> er bedre, verre, eldre og yngre. Den eldste er <el mayor>, med artikkel. Ernesto er <mayor que> Rosalba, og det har han aldri latt henne glemme.`,
        { ...B("es-familia", { navn: ["abuela", "padre", "madre", "tio", "hermano", "prima"], maks: 560 }, "Familien til Lucía. Øv på <mi>, <su> og <es el hermano de …>.") },
        Feil("Mange skriver <Está una radio en la mesa> eller <Hay la radio en la mesa>, fordi norsk bruker «det er» og «det står» om hverandre.", "Noe nytt: <Hay una radio en la mesa.> Noe bestemt som begge kjenner: <La radio está en la mesa.>"),
        Tenk("Hva er forskjellen på <Mi tío es nervioso> og <Mi tío está nervioso>?", "Den første sier hvordan han er som person: Han er en nervøs type. Den andre sier hvordan han har det nå, for eksempel foran en mikrofon.")
      ], oppg: [
        O(1, "Sett inn <el>, <la>, <los> eller <las>: a) <___ problema> b) <___ canciones> c) <___ mano> d) <___ relojes>", "a) <el> b) <las> c) <la> d) <los>"),
        O(2, "Velg <es>, <está> eller <hay>. a) <San Bartolo ___ un pueblo pequeño.> b) <En la plaza ___ una iglesia.> c) <La tienda ___ al lado de la iglesia.> d) <La tienda ___ cerrada hoy.>", "a) <es> b) <hay> c) <está> d) <está>"),
        O(3, "Skriv på spansk: a) disse gamle bildene b) søsteren min er yngre enn meg c) Vi liker ikke fotball.", "a) <estas fotos viejas> (eller <estos cuadros viejos>) b) <Mi hermana es menor que yo.> c) <No nos gusta el fútbol.>"),
        O(4, "Finn og rett tre feil: <A mi tío le gusta las gallinas. Él está muy simpático, pero hoy es enfermo.>", "<A mi tío le gustan las gallinas. Él es muy simpático, pero hoy está enfermo.> Hønene er flertall, simpatisk er en egenskap, og syk er en tilstand."),
        W(5, "<Describe tu cocina para una persona que no la ve. Usa hay, está, están y por lo menos cuatro adjetivos.>", "<Mi cocina es pequeña y un poco oscura. Hay una mesa blanca con cuatro sillas distintas. La nevera está al lado de la puerta, y encima hay una radio vieja que no funciona. Los platos están en un armario alto. Yo no llego.>")
      ] },
      { navn: "La serie", km: "KM12609 KM12610 KM12612", inn: [
        `Dette er meldingen som startet det hele. Camila sendte den til de fem andre en søndag morgen. I Oslo var det ettermiddag: Når klokka er sju i Bogotá, er den fjorten i Oslo om sommeren og tretten om vinteren.`,
        les("Una idea", "Melding fra Camila. Hun skriver <ustedes>, slik man gjør i Colombia.", `Hola a todos. ¿Están despiertos? Tengo una idea y necesito ayuda.

Mi abuela se llama Rosalba y su hermano mayor se llama Ernesto. Los dos son muy simpáticos, pero hay un tema que no pueden tocar: la radio. Es una historia de cuando eran niños. Mi abuela dice: «Fue Ernesto». Mi tío dice: «Fue Rosalba». Llevan más de sesenta años así.

Quiero hacer una serie. Se llama «Dos versiones». Primero grabo a mi abuela, sola. Después grabo a mi tío, solo. No pueden escuchar al otro. Nosotros sí.

Andrés tiene un micrófono bueno. Mateo, ¿puedes dibujar? Thiago, tú sabes editar audio. Lucía, tu voz es perfecta para las introducciones. Jonas y Amina, ¿pueden hacer los subtítulos en noruego?

No busco un culpable. Bueno, un poco sí.`, "<despierto> våken · <llevan … así> de har holdt på slik i … · <editar> klippe, redigere · <los subtítulos> undertekstene · <el culpable> den skyldige"),
        `Legg merke til hvem som gjør hva. Det står i endelsene: <quiero, grabo, busco> er Camila, <pueden> og <están> er hele gruppa, og <puedes> og <sabes> er én person om gangen.

<Mi tío> betyr onkelen min, men Ernesto er bror til bestemora. På norsk er han grandonkel. Mange familier sier bare <tío> likevel.

### Spørsmålene

En som intervjuer, lever av spørreord. Alle har aksent, og setningen har spørsmålstegn i begge ender. Et ja- eller nei-spørsmål har samme ordstilling som en vanlig setning, og bare tonen avslører det: <¿Tu abuela vive en Bogotá?>`,
        { tab: [["Spansk", "Norsk", "Spansk", "Norsk"], ["<¿Qué?>", "hva", "<¿Cuándo?>", "når"], ["<¿Quién?>", "hvem", "<¿Por qué?>", "hvorfor"], ["<¿Dónde?>", "hvor", "<¿Cuánto?>", "hvor mye"], ["<¿Cómo?>", "hvordan", "<¿Cuál?>", "hvilken"]], t: "<¿Quiénes?>, <¿cuáles?> og <¿cuántos?> brukes om flere." },
        { ...Sam([["Mateo", "¿Cómo es la radio? Necesito saberlo para el dibujo."], ["Camila", "Es de madera, bastante grande. Tiene dos botones."], ["Mateo", "¿Dónde está ahora?"], ["Camila", "En mi cuarto. No funciona."], ["Mateo", "¿Y quién la rompió?"], ["Camila", "Mateo, por favor. Para eso hacemos la serie."]], ["Hvordan er radioen? Jeg må vite det til tegningen.", "Den er av tre, ganske stor. Den har to knapper.", "Hvor er den nå?", "På rommet mitt. Den virker ikke.", "Og hvem ødela den?", "Mateo, vær så snill. Det er derfor vi lager serien."], "Mateo spør med tre av de åtte ordene. Hvilke?") },
        { f: F.svg(420, 230, radio(60, 16), { alt: "Tegning av en gammel radio av tre med to knapper", maks: 380 }), t: "<La radio.> Tegning av Mateo." },
        `### Nei på spansk

<No> står rett foran verbet: <No funciona.> Kommer det andre nektende ordet etter verbet, må <no> være med likevel: <No sé nada. No viene nadie. No la escucho nunca.> To nei gjør ikke setningen til et ja, slik det ville gjort på norsk.`,
        Gjor("Lag en protokoll i skriveboka som du fyller ut gjennom hele boka. Tre spalter: *Hvem sier det?*, *Hva sier de nøyaktig?* og *Kan det kontrolleres?* Skriv ordene på spansk, slik de blir sagt. Oversettelser er allerede en tolkning."),
        Tenk("Camila vil at de to ikke skal høre hverandres opptak først. Hvorfor er det lurt?", "Den som har hørt en annen versjon, begynner lett å svare på den eller huske det samme. Hver for seg får man det hver av dem faktisk husker.")
      ], oppg: [
        O(1, "<¿Verdadero o falso?> (Riktig eller galt?) a) <Ernesto es el hermano menor de Rosalba.> b) <Andrés tiene un micrófono.> c) <La radio funciona.>", "a) <Falso.> Han er den eldste. b) <Verdadero.> c) <Falso.>"),
        O(2, "Skriv spørsmålet som passer til svaret. a) <Se llama Rosalba.> b) <Vive en Bogotá.> c) <Porque quiero saber la verdad.>", "a) <¿Cómo se llama (tu abuela)?> b) <¿Dónde vive?> c) <¿Por qué haces la serie?> Andre spørsmål som gir svaret, er like riktige."),
        O(3, "Oversett: a) Jeg vet ingenting. b) Ingen lytter til meg. c) Han svarer aldri.", "a) <No sé nada.> b) <Nadie me escucha.> (eller <No me escucha nadie.>) c) <No contesta nunca.> (eller <Nunca contesta.>)"),
        O(4, "Camila skriver <¿Están despiertos?>. Hva ville Lucía skrevet, og hvorfor?", "<¿Estáis despiertos?> I Spania er <vosotros> vanlig til venner. I Colombia brukes <ustedes> til alle når det er flere."),
        W(5, "Du skal intervjue en eldre slektning om et minne. Skriv seks spørsmål på spansk med minst fem ulike spørreord. Sett dem i en rekkefølge som får folk til å slappe av først.", "<¿Cómo se llama usted? ¿Dónde vive? ¿Cuántos hermanos tiene? ¿Qué recuerda de su pueblo? ¿Quién cocina en su familia? ¿Por qué es importante esa historia?> De lette først, og det du egentlig lurer på, til slutt."),
        O(3, "**Test deg selv.** Uten å bla: a) Hvor ligger trykket i <versiones>? b) Bøy <querer> i <nosotros> og <ellos>. c) Si «Bestemor liker katter». d) Si «Det er ei klokke på kjøkkenet». e) Si «Vi skal ta opp i morgen».", "a) ver-**sio**-nes b) <queremos, quieren> c) <A mi abuela le gustan los gatos.> d) <Hay un reloj en la cocina.> e) <Vamos a grabar mañana.>\n\nFire eller fem riktige: gå videre. Færre: ta delen du bommet på, en gang til i morgen, ikke i kveld.")
      ] }
    ],
    sam: ["Jeg vet hvor trykket ligger, og når et ord må ha aksent.", "Jeg kan bøye vanlige verb, støvelverb og de uregelrette i nåtid.", "Jeg kan si hva jeg skal gjøre, holder på med og må gjøre.", "Jeg får artikkel, substantiv, adjektiv og eiendomsord til å passe sammen.", "Jeg velger riktig mellom <ser>, <estar> og <hay>, og bruker <gustar> i entall og flertall.", "Jeg kan stille spørsmål med åtte spørreord og svare nei på flere måter."]
  }]);
}];
