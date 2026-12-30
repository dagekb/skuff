/* Spansk 10, kapittel 2: Det som skjedde */
BOKER["spansk-10"].mer = [...(BOKER["spansk-10"].mer || []), () => {
  const { ut, gloser, boy, Sam, lapp, tid, les, Grab, O, OS, ON, W, Feil, Regel, Tenk, Snakk, Visste, Gjor, Eks, B } = BOKER["spansk-10"].verktoy();
  return ut([{
    navn: "Det som skjedde", laer: ["å fortelle om noe som skjedde og ble ferdig", "de uregelrette verbene som du bruker mest i fortid", "å si når noe skjedde, hvor lenge siden det er, og i hvilken rekkefølge", "å høre på Rosalba med en blyant i hånda"],
    inn: [`Det første opptaket er av bestemor Rosalba. Hun sitter i gyngestolen med ryggen til vinduet og har kledd seg som til en begravelse. «Bare fortell hva som skjedde», sier Camila.

Det er akkurat det dette kapitlet handler om. Spansk har en egen form for det som skjedde, punktum. Den er lettere enn ryktet, bortsett fra rundt tjue verb.`,
      { f: tid([[14, "Empezó.", "punkt"], [36, "Llegó Ana.", "punkt", 0, 1], [58, "Se fue.", "punkt"]], { alt: "Tidslinje med tre punkter: det begynte, Ana kom, hun gikk" }), t: "<Indefinido> er perler på en snor: først det, så det, så det." },
      gloser("fortid")],
    del: [
      { navn: "Indefinido", ferd: ["es10-indefinido"], km: "KM12614 KM12611", antall: 1, inn: [
        `**Indefinido** (<pretérito indefinido>) er fortid om handlinger som begynte og sluttet. <Ayer hablé con Ana.> I går snakket jeg med Ana. Samtalen er over, og du ser på den utenfra.

I grammatikker fra Latin-Amerika heter den samme formen <pretérito>, og i de nyeste spanske bøkene <pretérito perfecto simple>. Det er tre navn på nøyaktig det samme.`,
        { ...boy(["hablar", "comer", "vivir"], "indefinido", "<-er> og <-ir> har helt like endelser. Du trenger altså bare to sett.") },
        `Se på aksentene i <yo> og <él>. Trykket ligger på endelsen, og det er hele forskjellen på <hablo> (jeg snakker) og <habló> (hun snakket). Sier du det med trykk på feil sted, har du flyttet hendelsen til nå og skiftet hovedperson.

To former er like i nåtid og fortid: <hablamos> og <vivimos>. Da avgjør tidsordet: <Ayer hablamos dos horas.> I <-er>-verbene er de forskjellige: <comemos> er nåtid, <comimos> er fortid.`,
        Eks("Gjør om til fortid: «Escucho la radio y escribo una carta. Mi hermano come.»", "<Escuchar> er et <-ar>-verb. <Yo> får <-é>: <escuché>.", "<Escribir> er et <-ir>-verb. <Yo> får <-í>: <escribí>.", "<Comer> i <él>-formen får <-ió>: <comió>.", "Samlet, med et tidsord foran: <Ayer escuché la radio y escribí una carta. Mi hermano comió.>"),
        `### Skrivemåten som redder uttalen

Noen verb bytter en bokstav i <yo>-formen. Det er ikke uregelrett. Det er rettskrivingen som passer på at lyden blir den samme foran e.`,
        { tab: [["Slutter på", "Blir", "Eksempel"], ["<-car>", "<-qué>", "<buscar: busqué, buscaste>"], ["<-gar>", "<-gué>", "<llegar: llegué, llegaste>"], ["<-zar>", "<-cé>", "<empezar: empecé, empezaste>"]], t: "Bare <yo>-formen endrer seg." },
        `Et verb der stammen slutter på vokal, får y i <él> og <ellos>, for en i mellom to vokaler er vond å si: <leer: leyó, leyeron>, <oír: oyó, oyeron>, <caerse: se cayó, se cayeron>.

Støvelverb på <-ar> og <-er> oppfører seg helt normalt i fortid. Trykket ligger jo på endelsen: <pienso>, men <pensé>. <Vuelve>, men <volvió>.

### Ordene som varsler indefinido

<Ayer, anoche, el lunes, la semana pasada, el año pasado, en 1962, hace dos días> peker på et avsluttet tidspunkt. Forteller du hva som *skjedde* da, er det indefinido du skal ha.`,
        les("Un sábado corriente", "Amina til gruppa, søndag kveld.", `Ayer me levanté tarde y desayuné con mi madre. Después llamé a Jonas, pero no contestó. A las doce empezó el entrenamiento. Jugamos bien y ganamos por dos puntos. Por la tarde estudié una hora y luego busqué mis llaves durante dos. Las encontré en la nevera. No pregunten.`, "<corriente> vanlig · <por dos puntos> med to poeng · <no pregunten> ikke spør"),
        Feil("Mange skriver <yo habló> fordi ó-en høres ut som en fortidsendelse, og den er jo det.", "Den hører til <él> og <ella>. <Yo> får é i <-ar> og í i <-er> og <-ir>: <yo hablé, ella habló; yo comí, ella comió>."),
        Tenk("<Compramos pan.> Er det i dag eller i går?", "Du kan ikke vite det. <Compramos> er lik i nåtid og fortid. Med <ayer> er det fortid, og med <todos los días> er det nåtid."),
        Snakk("Les høyt i par, med trykk der det skal være: <hablo, habló; compro, compró; grabo, grabó; trabajo, trabajó; llamo, llamó>. Be noen gjette hvem og når ut fra det de hører. Klarer de ikke det, er trykket for svakt.")
      ], oppg: [
        O(1, "Skriv i indefinido: a) <yo (cenar)> b) <tú (beber)> c) <ella (escribir)> d) <nosotros (llegar)>", "a) <cené> b) <bebiste> c) <escribió> d) <llegamos>"),
        O(2, "Sett teksten til Amina i <ella>-form. Bruk de fire første setningene: <Ayer me levanté tarde y desayuné con mi madre. Después llamé a Jonas …>", "<Ayer se levantó tarde y desayunó con su madre. Después llamó a Jonas, pero no contestó. A las doce empezó el entrenamiento. Jugaron bien y ganaron por dos puntos.> Husk <se> og <su>."),
        O(3, "Skriv på spansk: a) I går lette jeg etter mobilen. b) Han leste brevet. c) Når begynte du? d) De sov hos meg og spiste frokost sent. (<quedarse a dormir> = overnatte)", "a) <Ayer busqué el móvil.> b) <Leyó la carta.> c) <¿Cuándo empezaste?> d) <Se quedaron a dormir en mi casa y desayunaron tarde.>"),
        O(4, "Forklar hvorfor det heter <llegué> med u, men <llegó> uten.", "Foran e ville g fått h-lyd: <legé> sies «lehe». U-en er stum og holder på g-lyden. Foran o er g alltid hard, så der trengs den ikke."),
        W(5, "<Escribe ocho frases sobre el sábado pasado. Empieza cada frase con un verbo diferente.> (Begynn hver setning med et nytt verb.)", "<Me desperté a las diez. Desayuné pan con queso. Llamé a una amiga. Quedamos en el centro. Compré unos zapatos. Comimos una pizza. Volví a casa en autobús. Perdí un guante.>")
      ] },
      { navn: "De uregelrette", ferd: ["es10-indefuregel"], km: "KM12614 KM12611", antall: 1, inn: [
        `Her kommer de rundt tjue. Det er mye å pugge på én gang, men de faller i fire bunker, og innenfor hver bunke gjør alle det samme.

### Bunke 1: ser og ir

De to er helt like i fortid. <Fui> betyr både «jeg var» og «jeg dro», og sammenhengen avgjør. <Fui a Cali> er en reise. <Fue un error> er en feil. Ingen misforstår.`,
        { ...boy(["ser", "ver", "dar"], "indefinido", "<Ir> bøyes som <ser>. <Dar> later som om det er et <-er>-verb. Ingen av dem har aksent.") },
        `### Bunke 2: ny stamme, felles endelser

Disse verbene har byttet stamme. Endelsene er de samme for alle, og de har **ingen aksent**: <-e, -iste, -o, -imos, -isteis, -ieron>.`,
        { tab: [["Verb", "Stamme", "<yo>", "<él, ella>"], ["<tener>", "<tuv->", "<tuve>", "<tuvo>"], ["<estar>", "<estuv->", "<estuve>", "<estuvo>"], ["<poder>", "<pud->", "<pude>", "<pudo>"], ["<poner>", "<pus->", "<puse>", "<puso>"], ["<saber>", "<sup->", "<supe>", "<supo>"], ["<venir>", "<vin->", "<vine>", "<vino>"], ["<querer>", "<quis->", "<quise>", "<quiso>"], ["<hacer>", "<hic->", "<hice>", "<hizo>"]], t: "<Hizo> har z for å holde på lyden foran o. <Hubo> betyr «det var», om noe som skjedde." },
        `### Bunke 3: stammer på j

<Decir> blir <dij->, <traer> blir <traj->, og verb på <-ducir> får <-duj->: <traducir: traduje>. Endelsene er som i bunke 2, men i <ellos> forsvinner i-en: <dijeron, trajeron, tradujeron>.

### Bunke 4: støvelverb på -ir

De skifter vokal bare i <él> og <ellos>: <pedir: pidió, pidieron>, <dormir: durmió, durmieron>, <sentir: sintió, sintieron>, <morir: murió, murieron>. Resten er regelrett: <pedí, dormí>.`,
        { ...boy(["hacer", "decir", "pedir"], "indefinido", "Én fra hver av bunke 2, 3 og 4.") },
        Eks("Fyll ut: «Anoche mi abuela no ___ (dormir) bien y yo ___ (tener) que hacer el desayuno.»", "<Dormir> er et støvelverb på <-ir>. I <ella>-formen går o til u: <durmió>.", "<Tener> får stammen <tuv->. <Yo> har endelsen <-e> uten aksent: <tuve>.", "<Anoche mi abuela no durmió bien y yo tuve que hacer el desayuno.>"),
        Regel("Aksent eller ikke?", "Regelrette verb har aksent i <yo> og <él>: <hablé, habló>.\nVerb med ny stamme har aldri aksent: <hice, hizo; dije, dijo>."),
        Sam([["Camila", "Abuela, ¿qué hiciste después?"], ["Rosalba", "Fui a la tienda y volví."], ["Camila", "¿Y Ernesto qué te dijo?"], ["Rosalba", "Nada. No pudo decir nada."], ["Camila", "¿Tuviste miedo?"], ["Rosalba", "¿Yo? Tuve hambre."]], null, "Fra lydprøven. <Miedo> er redsel, og <hambre> er sult. Man *har* begge deler på spansk."),
        Feil("Mange lager regelrette former av de uregelrette: <yo hací>, <él ponió>. Småbarn i Madrid gjør det samme.", "Voksne sier <yo hice> og <él puso>. Lær <yo> og <él> sammen, som et par: <hice–hizo, puse–puso, vine–vino>. Resten følger etter."),
        Visste("Ordet <vino> er både «han kom» og «vin». <El vino vino en un barco> er en helt riktig setning."),
        Tenk("<Fueron los niños.> Hva kan det bety? Finn to muligheter.", "«Barna dro», eller «det var barna» (som gjorde det). Den andre er av <ser>, slik Rosalba sier <Fue Ernesto>."),
        Snakk("Øv parene i takt med fingerknips: <fui–fue, tuve–tuvo, estuve–estuvo, pude–pudo, puse–puso, hice–hizo, dije–dijo, vine–vino, quise–quiso, di–dio, vi–vio>. Klarer du alle elleve på femten sekunder, kan du dem.")
      ], oppg: [
        O(1, "Skriv <yo>- og <él>-formen i indefinido: a) <estar> b) <ir> c) <hacer> d) <poder>", "a) <estuve, estuvo> b) <fui, fue> c) <hice, hizo> d) <pude, pudo>"),
        O(2, "Sett inn verbet i fortid. a) <Ellos no me (decir) la verdad.> b) <¿(Ver, tú) el partido?> c) <Mi padre me (dar) la llave.> d) <Nosotros (poner) la mesa.>", "a) <dijeron> b) <Viste> c) <dio> d) <pusimos>"),
        O(3, "Er <fue> av <ser> eller <ir>? a) <Mi hermana fue al médico.> b) <Fue un día muy largo.> c) <¿Quién fue?> d) <La clase fue a Toledo.>", "a) <ir> b) <ser> c) Oftest <ser>, «hvem var det?», men det kan også være «hvem dro?» d) <ir>"),
        O(4, "Rett fire feil: <Anoche yo ponié la radio. Mi tío vinió a las ocho y traió pan. Mis primos dijieron que no.>", "<Anoche yo puse la radio. Mi tío vino a las ocho y trajo pan. Mis primos dijeron que no.>"),
        W(5, "<Cuenta en diez frases algo que te salió mal. Usa por lo menos seis verbos irregulares.> (Fortell om noe som gikk galt.)", "<El domingo quise hacer una tarta para mi padre. Fui a la tienda, pero no tuve bastante dinero. Compré harina y puse los huevos de mi vecina. La tarta estuvo dos horas en el horno. Mi hermana vino y dijo: «¿Qué es eso?». Mi padre fue muy amable. Comió un trozo pequeño. No pudo hablar durante un rato. Al final pidió agua.>")
      ] },
      { navn: "Tidsuttrykk", ferd: ["es10-tidsuttrykk"], km: "KM12614 KM12613", antall: 1, inn: [
        `En fortelling uten tidsuttrykk er ei handleliste. De forteller hvem som kom først, hvor lenge det varte, og hvor lenge siden det er. For den som skal finne ut hva som skjedde en ettermiddag, er de viktigere enn verbene.

### Rekkefølgen`,
        { tab: [["Spansk", "Norsk", "Spansk", "Norsk"], ["<primero>", "først", "<de repente>", "plutselig"], ["<luego, después>", "så, etterpå", "<enseguida>", "med en gang"], ["<entonces>", "da", "<al final>", "til slutt"], ["<más tarde>", "senere", "<al día siguiente>", "dagen etter"]] },
        `### Hace og desde hace

<Hace dos años> er «for to år siden». Da er det ferdig, og verbet står i fortid. <Desde hace dos años> er «i to år», om noe som fremdeles pågår, og da står verbet i **nåtid**. Der sier norsk «har gjort».`,
        { rad: [{ f: tid([[30, "Me mudé.", "punkt"]], { alt: "Et punkt på tidslinja, før nå" }), t: "<Me mudé a Bogotá hace diez años.> Jeg flyttet for ti år siden." }, { f: tid([[30, "Vivo aquí.", "strek", 57]], { alt: "En strek på tidslinja som går helt fram til nå" }), t: "<Vivo en Bogotá desde hace diez años.> Jeg har bodd her i ti år." }], t: "" },
        `En annen måte å si det siste på er <Llevo diez años en Bogotá>. Du leste den hos Camila: <Llevan más de sesenta años así.>`,
        { tab: [["Uttrykk", "Betyr", "Eksempel"], ["<desde>", "fra, siden", "<desde el lunes>"], ["<hasta>", "til", "<hasta las seis>"], ["<dentro de>", "om (framtid)", "<dentro de una hora>"], ["<durante>", "i løpet av, i", "<durante la guerra>"], ["<mientras>", "mens", "<mientras comemos>"], ["<ya>", "allerede", "<Ya son las tres.>"], ["<todavía no>", "ikke ennå", "<Todavía no lo sé.>"], ["<ya no>", "ikke lenger", "<Ya no funciona.>"]], t: "<Durante> står foran et substantiv, <mientras> foran et verb." },
        `### Verb i grunnform etter tidsord

<Antes de>, <después de> og <al> tar infinitiv når det er samme person som gjør begge deler. <Antes de salir, cerré la puerta.> Før jeg gikk, lukket jeg døra. <Al entrar, vi a mi hermano.> Da jeg kom inn, så jeg broren min.

<Acabo de> + infinitiv er «jeg har akkurat»: <Acabo de comer.> Bokstavelig: jeg avslutter å spise.`,
        Eks("Oversett: «Vi har bodd i Oslo i tre år. Før vi kom hit, bodde vi i Lima i ett år.»", "Det første pågår ennå: <desde hace> + nåtid. <Vivimos en Oslo desde hace tres años.>", "«Før vi kom hit» har samme person i begge ledd: <Antes de venir aquí>.", "Året i Lima er ferdig og har en bestemt lengde. Da passer indefinido: <vivimos un año en Lima>.", "Her er <vivimos> brukt to ganger, først som nåtid, så som fortid."),
        Feil("Mange sier <Hace dos años vivo aquí> eller <He vivido aquí para dos años> etter mønster fra engelsk.", "<Vivo aquí desde hace dos años> eller <Llevo dos años aquí>."),
        les("Orden en el estudio", "Andrés har laget en liste på døra til rommet han kaller studioet.", `Antes de entrar, llama a la puerta. Después de grabar, apaga el micrófono. No comas durante la grabación. Mientras la luz roja está encendida, nadie habla. Nuestra gata ya no puede entrar. Acabamos de limpiar el piano.`, "<llamar a la puerta> banke på · <encendida> tent, på (i Colombia ofte <prendida>)"),
        Tenk("<Todavía funciona>, <ya no funciona> og <todavía no funciona>. Forklar de tre om en radio.", "1. Den virker fremdeles. 2. Den virker ikke lenger (den gjorde det før). 3. Den virker ikke ennå (men vi skrur)."),
        Snakk("Fortell om en vanlig morgen med minst seks tidsuttrykk. Ta tida. Den andre skriver ned uttrykkene mens du snakker, og leser dem opp for deg etterpå.")
      ], oppg: [
        O(1, "Hva betyr det? a) <de repente> b) <al día siguiente> c) <dentro de tres días> d) <hace tres días>", "a) plutselig b) dagen etter c) om tre dager d) for tre dager siden"),
        O(2, "Velg riktig. a) <Estudio español (hace / desde hace) tres años.> b) <Empecé (hace / desde hace) tres años.> c) <Cené (antes de / después) salir.> d) <Leí (durante / mientras) el viaje.>", "a) <desde hace> b) <hace> c) <antes de> d) <durante>"),
        O(3, "Skriv på spansk: a) Jeg har akkurat kommet. b) Hun bor ikke lenger i Cali. c) Vi har spilt sammen i to år. d) Da jeg kom inn, så jeg radioen.", "a) <Acabo de llegar.> b) <Ya no vive en Cali.> c) <Tocamos (jugamos) juntos desde hace dos años.> eller <Llevamos dos años tocando (jugando) juntos.> d) <Al entrar, vi la radio.> (eller <Cuando entré, vi la radio.>)"),
        O(4, "Regn ut. <Son las cuatro y media. Hace una hora y cuarto llegó mi tío. Dentro de cuarenta minutos sale su autobús.> Når kom han, og når går bussen? Svar på spansk.", "<Llegó a las tres y cuarto. El autobús sale a las cinco y diez.>"),
        W(5, "<Escribe la historia de un objeto que tienes en casa, en orden. Usa seis expresiones de tiempo.> (Skriv historien til en ting.)", "<Mi bicicleta tiene doce años. Primero fue de mi prima. Hace cinco años me la dio. Al principio me pareció horrible. Después la pinté de negro. Desde entonces voy al instituto en ella. El año pasado perdí la llave y durante un mes fui a pie. Todavía funciona. El freno ya no.>")
      ] },
      { navn: "Rosalbas versjon", km: "KM12609 KM12612 KM12611", inn: [
        `Rosalba var elleve år i 1962. Radioen var ny, og ingen i landsbyen hadde en like stor. Dette opptaket er det første i serien. Les det én gang uten blyant og én gang med.`,
        ...Grab("Grabación 1", "Rosalba", "1:48", "Kjøkkenet hos Rosalba i Bogotá, en lørdag formiddag.", `Fue un domingo, el 3 de junio de 1962. Mis papás salieron temprano y nos dejaron solos. Papá dijo: «Nadie toca la radio». La puso en la cocina, encendida, y se fue.

A las dos empezó el partido: Colombia contra la Unión Soviética. Yo me senté en la cocina a escuchar. En once minutos los rusos marcaron tres goles. ¡Tres! Después la radio se calló. Eso pasó muchas veces aquel año, no me preocupé. Me acerqué un poco. No toqué nada.

Entonces entró Ernesto, me miró y me gritó algo feo. Yo salí corriendo y fui a la tienda de don Gustavo. Me dio un dulce y me quedé allí un ratito.

Volví a casa mojada, porque empezó a llover. En la calle alguien gritó «¡gol!». Entré en la cocina y vi a Ernesto con la mano en el botón. Miré el reloj de la pared: las dos y doce. Nunca olvidé esa hora.

La radio no sonó más. Papá la guardó en un armario. Fue Ernesto. Lo vi yo.`, "<encendida> på, tent · <marcar> skåre · <acercarse> gå nærmere · <algo feo> noe stygt · <un ratito> ei lita stund · <mojada> våt · <guardar> legge bort"),
        `Colombia mot Sovjetunionen er ikke noe Rosalba har funnet på. Kampen ble spilt i Arica i Chile og begynte klokka tre der. Da var klokka to i Colombia. Etter elleve minutter sto det 3–0 til Sovjetunionen, akkurat som hun sier.

Nå begynner protokollen. Skriv ned på spansk, ord for ord, det Rosalba **så**, det hun **hørte**, og det hun **tror**. Det er tre forskjellige ting, og hun blander dem godt.

### Slik får du mer ut av et opptak

Hører du noen fortelle, rekker du ikke å oversette hver setning. Gjør det i tre runder i stedet.

1. **Hvem og hvor?** Hør etter navn og steder. Her: <Rosalba, Ernesto, papá, don Gustavo, la cocina, la tienda, la calle>.
2. **Hva skjedde?** Hør etter verb med trykk på slutten: <salieron, se calló, entró, gritó, salí>. De er skjelettet i fortellingen.
3. **Når, og hvor lenge?** Hør etter tall og tidsord: <a las dos, once minutos, un ratito, las dos y doce>.

Skriv bare stikkord, og la det være hull der du ikke fikk det med deg. Et ærlig hull er bedre enn en gjetning, for gjetningen glemmer du at du gjettet.`,
        { ...Sam([["Camila", "Abuela, ¿cuánto tiempo estuviste en la tienda?"], ["Rosalba", "Poco. Un ratito."], ["Camila", "¿Cinco minutos? ¿Una hora?"], ["Rosalba", "Era una niña con un dulce. No miré el reloj."], ["Camila", "Pero en la cocina sí lo miraste."], ["Rosalba", "Claro. Las dos y doce."]], null, "Etter opptaket. <Era una niña> er «jeg var ei jente». Den formen lærer du i neste kapittel.") },
        Tenk("Rosalba sier: <Eso pasó muchas veces aquel año.> Hva sikter hun til, og hvorfor sier hun det?", "At radioen ble stille. Hun forklarer hvorfor hun ikke ble bekymret med en gang."),
        Snakk("Gjenfortell versjonen til Rosalba på spansk, i <ella>-form, uten å se på teksten. Bruk stikkordene: <domingo – papás – radio – partido – tres goles – Ernesto – tienda – lluvia – reloj>. Et halvt minutt er langt nok.")
      ], oppg: [
        O(1, "<¿Verdadero o falso?>\n a) <Los padres estuvieron en casa todo el día.> b) <Rosalba escuchó el principio del partido.> c) <Fue a la tienda con Ernesto.> d) <Volvió a casa mojada.>", "a) <Falso. Salieron temprano.> b) <Verdadero.> c) <Falso. Fue sola.> d) <Verdadero.>"),
        O(2, "<Contesta en español con frases completas:>\n a) <¿Qué dijo el padre antes de salir?> b) <¿Quién marcó los tres goles?> c) <¿Qué vio Rosalba al volver?>", "a) <Dijo: «Nadie toca la radio».> b) <Los marcó la Unión Soviética.> (eller <Los rusos marcaron tres goles.>) c) <Vio a Ernesto con la mano en el botón (de la radio).>"),
        O(3, "Sett hendelsene i den rekkefølgen Rosalba forteller dem: <Ernesto gritó. – La radio se calló. – Empezó a llover. – Empezó el partido. – Rosalba miró el reloj. – Don Gustavo le dio un dulce.>", "<Empezó el partido. La radio se calló. Ernesto gritó. Don Gustavo le dio un dulce. Empezó a llover. Rosalba miró el reloj.>"),
        O(4, "Rosalba sier <Lo vi yo> til slutt. Hva så hun, og hva så hun ikke? Svar på norsk, og bruk sitater på spansk.", "Hun så <a Ernesto con la mano en el botón>. Hun så ikke at han ødela noe. Radioen var allerede stille før hun gikk: <Después la radio se calló.> At det var hans skyld, er noe hun har sluttet seg til."),
        W(5, "<Escribe cuatro preguntas que quieres hacerle a Rosalba. Usa el indefinido.> Begrunn på norsk hva du er ute etter med hver av dem.", "<¿A qué hora saliste de la tienda? ¿Quién gritó «gol»? ¿Qué hizo Ernesto con la mano? ¿Cuándo guardó tu papá la radio?> Den første skal vise hvor lenge hun var borte, den andre om noen flere kan ha sett eller hørt noe."),
        O(2, "**Test deg selv.** Skriv i indefinido: a) <yo (empezar)> b) <ellos (tener)> c) <usted (pedir)> d) <nosotras (ser)> e) <tú (leer)>. Si så på spansk: f) for ti år siden g) Jeg har bodd her i ti år.", "a) <empecé> b) <tuvieron> c) <pidió> d) <fuimos> e) <leíste> f) <hace diez años> g) <Vivo aquí desde hace diez años.> eller <Llevo diez años aquí.>")
      ] }
    ],
    sam: ["Jeg kan fortelle om en avsluttet hendelse med <-ar>-, <-er>- og <-ir>-verb.", "Jeg husker aksenten i <hablé> og <habló>, og at de uregelrette ikke har noen.", "Jeg kan <yo>- og <él>-formen av elleve uregelrette verb uten å tenke.", "Jeg skiller <hace dos años> fra <desde hace dos años>.", "Jeg kan sette hendelser i rekkefølge og si når de skjedde.", "Jeg kan skille mellom det et vitne så, hørte og tror."]
  }]);
}];
