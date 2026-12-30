/* Spansk 10, kapittel 9: Den spansktalende verden */
BOKER["spansk-10"].mer = [...(BOKER["spansk-10"].mer || []), () => {
  const { ut, gloser, boy, Sam, lapp, tid, les, Grab, O, OS, ON, W, Feil, Regel, Tenk, Snakk, Visste, Gjor, Eks, B } = BOKER["spansk-10"].verktoy();
  // Las Meninas som skisse med tall: bare plassering, ikke et forsøk på å male det av
  const pers = (x, y, s, kjole, haar = "#5a4030") => `<path d="M${x - 9 * s} ${y + 18 * s}q9-8 18 0l${16 * s} ${46 * s}h${-50 * s}z" transform="translate(0 0)" fill="${kjole}"/><circle cx="${x}" cy="${y}" r="${11 * s}" fill="#e6c3a0"/><path d="M${x - 12 * s} ${y + 5 * s}a${12 * s} ${13 * s} 0 0 1 ${24 * s} 0l${-4 * s} ${-9 * s}h${-16 * s}z" fill="${haar}"/>`;
  const nr = (n, x, y) => `<circle cx="${x}" cy="${y}" r="15" fill="#fffdf6" stroke="#25221c" stroke-width="2.5"/><text x="${x}" y="${y + 7}" font-size="20" font-weight="800" text-anchor="middle" fill="#25221c">${n}</text>`;
  const meninas = F.svg(520, 430, `<rect width="520" height="430" fill="#4b3f33"/><path d="M0 430L90 290H440L520 430Z" fill="#6d5a45"/><path d="M520 0L440 60V290L520 430Z" fill="#5d4d3d"/><path d="M462 80l38-24v150l-38-8z" fill="#c9bd95"/><rect x="90" y="60" width="350" height="230" fill="#574838"/>
    <rect x="120" y="76" width="120" height="70" fill="#3b3128" stroke="#2c241c" stroke-width="4"/><rect x="262" y="76" width="120" height="70" fill="#3b3128" stroke="#2c241c" stroke-width="4"/><rect x="205" y="168" width="58" height="66" fill="#b9c6c8" stroke="#2c241c" stroke-width="6"/><circle cx="224" cy="196" r="8" fill="#e6c3a0"/><circle cx="244" cy="196" r="8" fill="#e6c3a0"/><path d="M212 230q12-24 24 0zM232 230q12-24 24 0z" fill="#7c3b33"/>
    <rect x="318" y="166" width="54" height="124" fill="#e9d9a4"/><path d="M336 212q9-8 18 0l6 56h-30z" fill="#26211d"/><circle cx="345" cy="202" r="9" fill="#d9b794"/>
    <path d="M0 40L78 60V400L0 430Z" fill="#8a6b48"/><path d="M8 60L70 76V380L8 404Z" fill="#a38259"/>
    ${pers(128, 190, 1.35, "#211d1a", "#1e1813")}<path d="M150 250l26-14" stroke="#c9a77d" stroke-width="5"/>
    ${pers(200, 268, 1.1, "#7f8a7a")}${pers(262, 262, 1.3, "#f1ead8", "#d9b45e")}${pers(330, 262, 1.1, "#8d8f86")}${pers(400, 286, 1.15, "#39465a")}${pers(446, 318, .9, "#8d3f33")}
    <path d="M352 392q6-34 48-34 44 0 50 34z" fill="#b08a56"/><circle cx="356" cy="374" r="15" fill="#b08a56"/><path d="M346 364l-6 16 12-4z" fill="#7c5d36"/>
    ${nr(1, 262, 384)}${nr(2, 128, 340)}${nr(3, 234, 150)}${nr(4, 392, 190)}${nr(5, 402, 408)}`, { alt: "Skisse av maleriet Las Meninas med tall: 1 prinsessen i midten, 2 maleren til venstre, 3 speilet på veggen bak, 4 mannen i døra og 5 hunden til høyre foran", maks: 520 });
  const FL = (kode, navn) => ({ f: F.flagg(kode, { b: 110 }), t: navn });
  return ut([{
    navn: "Den spansktalende verden", laer: ["å fortelle om historien til Spania og Latin-Amerika uten å pynte på den", "å beskrive et maleri og en bygning", "å anbefale en bok, en film og en sang", "hvor det snakkes spansk, og hvilke språk som lever ved siden av", "å sammenligne hverdagen din med hverdagen til en på samme alder"],
    inn: [`Protokollen får hvile et kapittel. Gruppa har fått et annet oppdrag: Hver av dem skal lage en episode om noe fra stedet de bor. Lucía tok et palass, Mateo et maleri, Thiago en roman, og Camila en sang hun ikke får ut av hodet.

Dette er stoffet du henter temaer til muntlig eksamen fra. Du trenger ikke alt. Velg to eller tre ting du faktisk synes er interessante, og lær dem ordentlig.`],
    del: [
      { navn: "Historie", ferd: ["es10-historie"], km: "KM12616 KM12612", antall: 1, inn: [
        gloser("historie"),
        `### Før 1492

I år 711 kom hærer fra Nord-Afrika over stredet til den iberiske halvøya. I nesten åtte hundre år fantes det muslimske riker der, i et område som het **al-Andalus**. Byer som Córdoba var blant de største og lærdeste i Europa. Kristne, muslimer og jøder levde side om side, noen ganger i fred og noen ganger ikke. Arabisk satte spor i språket: <azúcar, aceite, almohada, ojalá>.

På den andre siden av havet bodde det mange millioner mennesker. **Mayaene** bygde byer som Chichén Itzá på Yucatán og hadde skrift og kalender. **Mexicaene**, ofte kalt aztekerne, styrte et rike fra Tenochtitlan, en by på ei øy i en innsjø. **Inkaene** hadde hovedstad i Cusco og bandt sammen Andesfjellene med veier, bruer og budbringere.`,
        { ...B("es-alhambra", { navn: true, maks: 560 }, "Alhambra i Granada, palasset til de siste muslimske herskerne i Spania.") },
        les("El año 1492", "Lucía til episoden sin.", `En 1492 pasaron tres cosas. En enero los Reyes Católicos entraron en Granada, el último reino musulmán de la península. En primavera ordenaron a los judíos convertirse al cristianismo o irse. Miles de familias perdieron su casa y su país.

Y el 12 de octubre Cristóbal Colón llegó a una isla de las Bahamas. Creía que estaba cerca de Asia. En la isla vivía gente que ya tenía un nombre para ella: Guanahaní.

En mi colegio aprendimos primero la tercera. Yo creo que las tres cuentan la misma historia: quién podía quedarse, y quién no.`, "<los Reyes Católicos> dronning Isabel og kong Fernando · <el reino> kongeriket · <la península> halvøya · <el judío> jøden · <convertirse a> gå over til"),
        `### Erobring og koloni

I 1521 falt Tenochtitlan for Hernán Cortés. Han hadde noen hundre spanjoler, men titusener av allierte, først og fremst tlaxcaltekerne, som var fiender av mexicaene. I 1532 tok Francisco Pizarro inkaen Atahualpa til fange, og året etter ble han henrettet.

Det som drepte flest, var likevel sykdommer som kopper og meslinger, som folk i Amerika aldri hadde møtt før. De som overlevde, ble tvunget til å arbeide, blant annet i sølvgruvene i Potosí i dagens Bolivia. Mennesker ble også fraktet fra Afrika og solgt som slaver. På Cuba varte slaveriet til 1886.

### Frihet

Mellom 1810 og 1825 rev det meste av kolonien seg løs. **Simón Bolívar**, født i Caracas i 1783, ledet krigen i nord. **José de San Martín** førte en hær over Andesfjellene i 1817. I 1898 mistet Spania også Cuba og Puerto Rico.

### Spania på 1900-tallet

Fra 1936 til 1939 var det borgerkrig. General **Franco** vant og styrte som diktator til han døde i 1975. Da han var borte, gikk Spania over til demokrati, og grunnloven kom i 1978.`,
        { f: F.tidslinje([[1492, "Granada og Guanahaní"], [1521, "Tenochtitlan faller"], [1898, "Spania mister Cuba"], [1978, "ny grunnlov"]], { fra: 1450, til: 2030, perioder: [[1521, 1810, "la colonia", "oransje"], [1810, 1825, "la independencia", "gronn"], [1939, 1975, "la dictadura", "rod"]] }), t: "Fem hundre år på ei linje. Kolonitida varte lenger enn tida etter." },
        `### Si det på spansk

Historie forteller du i <indefinido>: <llegó, conquistó, murió, empezó, ganó>. Bakgrunnen kommer i <imperfecto>: <En Tenochtitlan vivían muchas personas.> Årstall leses som vanlige tall: 1492 er <mil cuatrocientos noventa y dos>, aldri «fjorten nittito». Århundrer skrives med romertall: <el siglo XX>.`,
        Eks("Si «Bolívar ble født i Caracas i 1783 og kjempet for selvstendigheten» på spansk.", "«Ble født» er ett verb: <nació>.", "Sted og år med <en>: <en Caracas en 1783> (<mil setecientos ochenta y tres>).", "«Kjempet for» er <luchó por>, årsaken han brant for.", "<Bolívar nació en Caracas en 1783 y luchó por la independencia.>"),
        Feil("Mange skriver <Colón descubrió América>, «Columbus oppdaget Amerika».", "Det bodde folk der. <Llegó a América> sier det som skjedde, uten å glemme dem."),
        Tenk("Hvorfor sier Lucía at de tre hendelsene forteller <la misma historia>?", "Alle tre handler om makt over hvem som skal få bo et sted, og hvilken tro som er lov. Det er hennes tolkning, og hun markerer det med <yo creo que>."),
        Snakk("Velg en person eller en hendelse fra delkapitlet. Fortell om den i ett minutt med fem årstall eller verb på et kort.")
      ], oppg: [
        O(1, "Skriv årstallet med tall: a) <mil ochocientos diez> b) <mil novecientos setenta y ocho> c) <mil quinientos veintiuno>", "a) 1810 b) 1978 c) 1521"),
        O(2, "<¿Verdadero o falso?>\n a) <Los incas vivían en Yucatán.> b) <Cortés tenía aliados indígenas.> c) <Franco ganó la guerra civil.> d) <La Constitución es de 1939.>", "a) <Falso. Vivían en los Andes. En Yucatán vivían los mayas.> b) <Verdadero.> c) <Verdadero.> d) <Falso. Es de 1978.>"),
        ON(3, "Skriv på spansk:", "Francisco Franco døde i 1975. | Columbus kom til Amerika i 1492. | Inkaene bygde bruer og veier. | Krigen begynte i 1936.", "Francisco Franco murió en 1975. | Colón llegó a América en 1492. | Los incas construyeron puentes y caminos. / Los incas construían puentes y caminos. | La guerra empezó en 1936."),
        O(4, "Hvorfor er det misvisende å si at «noen hundre spanjoler slo aztekerriket»? Gi to grunner, og prøv å si den ene på spansk.", "De hadde mange tusen allierte blant andre urfolk, og sykdommene de hadde med, svekket befolkningen. <Cortés no ganó solo: miles de indígenas lucharon con él.>"),
        W(5, "<Elige un año de la historia de España o de América Latina y escribe unas 90 palabras: qué pasó, por qué, y por qué es importante hoy.>", "<En 1810 empezaron las guerras de independencia en América Latina. Los reyes de España estaban lejos y tenían problemas con Napoleón. Muchas personas nacidas en América querían decidir ellas mismas sobre su país y su comercio. En México, un cura, Miguel Hidalgo, llamó al pueblo a luchar. La independencia llegó en 1821. Hoy los mexicanos celebran su fiesta nacional el 16 de septiembre, el día en que empezó la lucha y no el día en que terminó. Para los pueblos indígenas, sin embargo, la vida no cambió mucho.>")
      ] },
      { navn: "Kunst og arkitektur", ferd: ["es10-kunst"], km: "KM12617 KM12611", antall: 1, inn: [
        gloser("kunst"),
        `Et bilde er en gave til muntlig eksamen. Det står stille, det klager ikke, og du kan snakke om det i to minutter bare ved å gå fra forgrunn til bakgrunn.

### Slik beskriver du et bilde

1. **Hva er det?** <Es un cuadro de Diego Velázquez, de 1656.>
2. **Hva ser du?** <En primer plano hay … Al fondo se ve … A la izquierda está …>
3. **Hva gjør de?** Bruk <estar> + <-ando/-iendo>: <Una chica está mirando al pintor.>
4. **Hvordan er stemningen?** <Los colores son oscuros. El ambiente es tranquilo.>
5. **Hva synes du?** <Me llama la atención … porque …> Det som fanger meg, er … fordi …`,
        { f: meninas, t: "Skisse av hvor alt er i <Las Meninas> (1656). Se maleriet selv på nettsidene til Pradomuseet i Madrid." },
        les("¿A quién mira la niña?", "Mateo om Las Meninas.", `En el centro (1) está la infanta Margarita, una princesa de cinco años. A su lado hay dos chicas: son las meninas, sus damas. A la izquierda (2) vemos al pintor, Velázquez, con un pincel. Está delante de un cuadro enorme, pero no sabemos qué está pintando.

Al fondo hay un espejo (3) con dos personas: son el rey y la reina. ¿Dónde están? Quizás exactamente donde estás tú. En la puerta (4) hay un hombre que entra, o que sale. Y a la derecha (5), un perro que no mira a nadie.

He dibujado este cuadro doce veces. Todavía no sé quién es el protagonista. Me gusta por eso.`, "<la infanta> prinsessen (datter av den spanske kongen) · <la dama> hoffdamen · <el pincel> penselen · <el espejo> speilet · <el protagonista> hovedpersonen"),
        `### Fem navn å kjenne

- **Francisco de Goya** (1746–1828) malte både kongefamilien og krigens grusomheter. <El tres de mayo en Madrid> (1814) viser franske soldater som skyter forsvarsløse mennesker. En mann i hvit skjorte løfter armene.
- **Antoni Gaudí** (1852–1926) var arkitekt i Barcelona. Basilikaen <La Sagrada Familia> har vært under bygging siden 1882. Han dekket flater med biter av knuste fliser, <trencadís>.
- **Pablo Picasso** (1881–1973), født i Málaga, malte <Guernica> i 1937, etter at tyske og italienske fly hadde bombet den baskiske byen Gernika under borgerkrigen. Bildet er nesten åtte meter bredt, uten farger. Han ville ikke at det skulle til Spania før landet var demokratisk. Det kom i 1981.
- **Frida Kahlo** (1907–1954) fra Mexico by ble hardt skadd i en bussulykke som attenåring og begynte å male i senga. Mange av bildene er selvportretter. Barndomshjemmet, <la Casa Azul>, er museum.
- **Fernando Botero** (1932–2023) fra Medellín malte og formet mennesker, katter og frukt med svært store former. Selv sa han at han ikke malte tykke folk, men volum.`,
        { ...B("es-sagrada", { navn: true, maks: 520 }, "<La Sagrada Familia> i Barcelona (forenklet).") },
        Eks("Beskriv bildet av Sagrada Familia med fem setninger etter oppskriften.", "<Es una iglesia de Antoni Gaudí y está en Barcelona.>", "<En el centro se ven varias torres muy altas.>", "<Todavía están trabajando en ella, más de 140 años después.>", "<Las formas parecen de la naturaleza: árboles, piedras y frutas.>", "<Me llama la atención porque el arquitecto sabía que no iba a verla terminada.>"),
        Feil("Mange sier <Es un cuadro por Picasso>, etter engelsk «by».", "<Es un cuadro **de** Picasso.> Skal du bruke «malt av», blir det <pintado por Picasso>."),
        Tenk("Goya malte <El tres de mayo> seks år etter hendelsen. Soldatene har ingen ansikter, men ofrene har det. Hva oppnår han med det?", "Vi kjenner oss igjen i ofrene og ser angsten deres, mens soldatene blir en maskin. Det er et valg fra kunstneren og ikke en nøytral gjengivelse."),
        Snakk("Den ene har et bilde, og den andre har et blankt ark. Beskriv bildet på spansk i to minutter mens den andre tegner. <Más a la derecha. Más grande. No, más triste.>")
      ], oppg: [
        OS(1, "Hvor i bildet?", "en primer plano | al fondo | a la izquierda | en el centro", "#i forgrunnen | #i bakgrunnen | #til venstre | #i midten"),
        O(2, "Hvem er det? <Picasso, Kahlo, Gaudí, Goya>\n a) <Nació en México y pintó muchos autorretratos.> b) <Era arquitecto en Barcelona.> c) <Pintó «Guernica».> d) <Pintó a soldados sin cara.>", "a) <Kahlo> b) <Gaudí> c) <Picasso> d) <Goya>"),
        O(3, "Se på skissen av <Las Meninas>. Svar på spansk: a) <¿Dónde está el perro?> b) <¿Quién está en la puerta?> c) <¿Qué se ve en el espejo?>", "a) <Está a la derecha, en primer plano.> b) <(Hay) un hombre.> c) <Se ve(n) el rey y la reina.>"),
        O(4, "<Compara «Las Meninas» y «Guernica»: época, tema y colores.> Fire setninger.", "For eksempel: <«Las Meninas» es del siglo XVII y «Guernica» es del siglo XX. El primer cuadro muestra la vida en el palacio, mientras que el segundo trata del sufrimiento en la guerra. «Guernica» no tiene colores, en cambio en «Las Meninas» hay luz y ropa elegante. Los dos son muy grandes.>"),
        W(5, "<Elige una obra de arte o un edificio del mundo hispanohablante. Descríbelo en unas 100 palabras y di por qué te gusta o no te gusta.>", "<Quiero describir una escultura de Fernando Botero en Medellín. Es un pájaro de bronce, enorme y redondo, en un parque. En 1995 pusieron una bomba en él y murieron más de veinte personas. Botero no quiso quitar el pájaro roto. Hizo otro igual y lo puso al lado. Hoy se ven los dos: uno está entero y el otro tiene un agujero en el cuerpo. Al principio el pájaro me pareció gracioso, porque es muy gordo. Cuando leí la historia, me quedé callada. Me gusta porque el artista no limpió el pasado, pero tampoco le dejó la última palabra.>")
      ] },
      { navn: "Bøker, film og musikk", ferd: ["es10-kultur"], km: "KM12617 KM12610", antall: 1, inn: [
        `På eksamen blir du kanskje spurt om en bok, en film eller en sang på spansk. Da holder det ikke at den var <muy buena>. Du må kunne si hva den handler om, hvem som er med, og hva du mener, og det kan du gjøre med åtte setninger som passer på nesten alt.`,
        { tab: [["Jobb", "Spansk"], ["tittel og slag", "<Es una película mexicana de 2018.>"], ["handling", "<Trata de una mujer que trabaja en una casa.>"], ["sted og tid", "<La historia tiene lugar en los años setenta.>"], ["person", "<La protagonista se llama Cleo.>"], ["det beste", "<Lo que más me gustó fue el final.>"], ["det verste", "<Lo peor es que es un poco lenta.>"], ["anbefale", "<La recomiendo a todos los que tienen paciencia.>"], ["ærlig", "<No la he visto entera.>"]], t: "Filmen er <Roma> av Alfonso Cuarón. Fortell handlingen i nåtid, også på spansk." },
        `### Bøker

<Don Quijote de la Mancha> kom i to deler, i 1605 og 1615. Miguel de Cervantes skrev om en mann som har lest så mange ridderromaner at han tror han er ridder selv. Han rir ut med naboen Sancho Panza og angriper vindmøller som han tar for å være kjemper. Romanen begynner slik:

<En un lugar de la Mancha, de cuyo nombre no quiero acordarme …>

På et sted i La Mancha, hvis navn jeg ikke har lyst til å huske … Fortelleren lar oss altså vite på første linje at han holder noe tilbake.

Flere spanskspråklige forfattere har fått Nobelprisen i litteratur, blant dem **Gabriela Mistral** (Chile, 1945), **Pablo Neruda** (Chile, 1971), **Gabriel García Márquez** (Colombia, 1982) og **Octavio Paz** (Mexico, 1990). García Márquez er mest kjent for <Cien años de soledad> (1967), der det underlige skjer like selvfølgelig som at noen koker kaffe. Det kalles <realismo mágico>. **Isabel Allende** fra Chile skrev <La casa de los espíritus> (1982), om en familie og et land gjennom flere generasjoner.

### Et dikt

José Martí (1853–1895) fra Cuba var forfatter og kjempet for å løsrive landet fra Spania. Dette er begynnelsen på et dikt fra <Versos sencillos> (1891).`,
        { f: F.kilde("*{es:Cultivo una rosa blanca,}*\n*{es:En julio como en enero,}*\n*{es:Para el amigo sincero}*\n*{es:Que me da su mano franca.}*", { slag: "dikt", hvem: "José Martí", naar: "1891" }), t: "<Cultivar> er å dyrke, og <franca> betyr her åpen og ærlig. I noen utgaver står det <junio> i stedet for <julio>." },
        `Jeg dyrker ei hvit rose, i juli som i januar, for den trofaste vennen som rekker meg ei åpen hånd. I resten av diktet får også fienden ei hvit rose. Les verset høyt, og hør hvilke linjer som rimer: første med fjerde, andre med tredje.

### Musikk`,
        { tab: [["Sjanger", "Hører til", "Kjennetegn"], ["<el flamenco>", "Andalucía, særlig romfolket der", "sang, gitar, dans og håndklapp"], ["<el tango>", "Buenos Aires og Montevideo", "bandoneon, tett dans"], ["<el son>", "Cuba", "opphav til mye av salsaen"], ["<la cumbia>", "Colombia", "trommer og fløyte, fra kysten"], ["<el reguetón>", "Panama og Puerto Rico", "fast trommerytme"]], t: "<El bandoneón> er et slags trekkspill med knapper." },
        { rad: [{ f: F.bilde("es-flamenco", { anim: false, maks: 300 }), t: "<El flamenco>" }, { f: F.bilde("es-tango", { anim: false, maks: 300 }), t: "<El tango>" }], t: "" },
        Sam([["Camila", "Tengo una canción en la cabeza desde el lunes."], ["Thiago", "¿De qué trata?"], ["Camila", "De un hombre que espera un barco."], ["Thiago", "¿Y llega?"], ["Camila", "No lo sé. Solo me sé el estribillo."]], null, "<El estribillo> er refrenget. <Me sé> betyr «jeg kan utenat»."),
        Eks("Anbefal «Don Quijote» på fire setninger til en som ikke leser bøker.", "Slag og år: <Es una novela española de 1605.>", "Handling i nåtid: <Trata de un hombre que ha leído demasiado y cree que es un caballero.>", "Mening med grunn: <Es larga, pero es graciosa porque su amigo Sancho siempre le dice la verdad.>", "Mottakeren: <La recomiendo a los que piensan que los clásicos son aburridos. Podéis empezar con los molinos.>"),
        Feil("Mange sier <La película es sobre de un chico>.", "Velg én: <La película **trata de** un chico> eller <Es una película **sobre** un chico>."),
        Snakk("<Dos verdades y una mentira:> Fortell om tre filmer eller sanger. To er ekte, og én har du funnet på. De andre stiller spørsmål på spansk til de er sikre.")
      ], oppg: [
        O(1, "Bok, film eller musikk? a) <Volver> (2006) b) <La casa de los espíritus> (1982) c) <la cumbia> d) <Ficciones> (1944), av Borges", "a) Film (av Pedro Almodóvar) b) Bok (den er også filmet) c) Musikk (og dans) d) Bok, noveller"),
        OS(2, "Sett inn: <trata, protagonista, recomiendo, tiene lugar>", "La novela ___ en Chile. | La película ___ de una familia. | La ___ es una niña de diez años. | La ___ a todos.", "tiene lugar | trata | protagonista | recomiendo"),
        ON(3, "Skriv på spansk:", "Det jeg likte best, var musikken. | Boka handler om en krig. | Jeg anbefaler den ikke. (filmen) | Hvem har skrevet den? (romanen)", "Lo que más me gustó fue la música. | El libro trata de una guerra. | No la recomiendo. | ¿Quién la ha escrito? / ¿Quién la escribió?"),
        O(4, "Fortelleren i <Don Quijote> sier <no quiero acordarme>, «jeg har ikke lyst til å huske». Sammenlign med Rosalba og Ernesto. Hva er forskjellen på <no me acuerdo> og <no quiero acordarme>?", "<No me acuerdo> betyr at minnet er borte. <No quiero acordarme> betyr at det er der, men at man velger å la være. Rosalba og Ernesto husker veldig gjerne, og hver av dem er sikker. Fortelleren hos Cervantes vet mer enn han sier."),
        W(5, "<Escribe una crítica de unas 100 palabras de una canción, película, serie o libro en español. Usa por lo menos cinco frases de la tabla.>", "<«El laberinto del fauno» es una película de Guillermo del Toro de 2006. La historia tiene lugar en España en 1944, después de la guerra civil. La protagonista es Ofelia, una niña que va a vivir con el nuevo marido de su madre, un capitán muy cruel. En el bosque encuentra a un ser extraño que le da tres misiones. No sabemos si es verdad o si ella lo imagina. Lo que más me gustó fue que los monstruos dan menos miedo que las personas. Lo peor es la violencia: hay escenas muy duras. No la recomiendo a los niños, pero sí a los que creen que los cuentos son para dormir.>")
      ] },
      { navn: "Språkene", ferd: ["es10-sprakene"], km: "KM12616 KM12615", antall: 1, inn: [
        `Rundt 520 millioner mennesker har spansk som morsmål (Instituto Cervantes, 2025). Bare en liten del av dem bor i Spania. Mexico har flest, og Colombia og Spania er omtrent jevnstore med rundt femti millioner innbyggere hver. I USA snakker rundt 45 millioner spansk hjemme (2024).`,
        gloser("sprak"),
        { f: F.kart("verden", { farg: Object.fromEntries(["ES", "MX", "GT", "HN", "SV", "NI", "CR", "PA", "CU", "DO", "PR", "CO", "VE", "EC", "PE", "BO", "CL", "AR", "UY", "PY", "GQ"].map(k => [k, "oransje"])), alt: "Verdenskart med landene der spansk er offisielt språk: Spania, Mexico, det meste av Mellom- og Sør-Amerika, Cuba, Den dominikanske republikk og Ekvatorial-Guinea" }), t: "Spansk er offisielt språk i tjue selvstendige land, og i Puerto Rico. I Afrika gjelder det Ekvatorial-Guinea." },
        `### Samme språk, ulik lyd

En fra Madrid, en fra Lima og en fra Buenos Aires forstår hverandre uten problemer, omtrent som en trønder og en sørlending. Tre forskjeller hører du fort:

- **Seseo.** I Latin-Amerika, på Kanariøyene og i deler av Andalucía uttales <z> og <c> foran e/i som s. <Casa> og <caza> (jakt) høres like ut. I det meste av Spania sier de en lyd som den engelske i «think».
- **Dere.** I Spania er <vosotros> vanlig mellom venner. I Latin-Amerika sier alle <ustedes>.
- **Vos.** I Argentina, Uruguay og flere andre land sier de <vos> i stedet for <tú>: <vos tenés, vos sos, ¿de dónde sos?>

Ingen av dem er mer riktig enn de andre. Velg en du trives med, og prøv å holde deg til den.`,
        { tab: [["Norsk", "Spania", "Mexico", "Argentina"], ["mobil", "<móvil>", "<celular>", "<celular>"], ["buss", "<autobús>", "<camión>", "<colectivo>"], ["potet", "<patata>", "<papa>", "<papa>"], ["jordbær", "<fresa>", "<fresa>", "<frutilla>"], ["kjøre bil", "<conducir>", "<manejar>", "<manejar>"]], t: "I Spania er <camión> en lastebil, så følg med når noen i Mexico sier at de skal ta en." },
        `### Språkene ved siden av

I Spania er <el castellano>, altså spansk, offisielt i hele landet. I noen regioner er det ett offisielt språk til: **katalansk** (i Valencia kalt valenciansk), **galisisk** og **baskisk**. Baskisk er ikke i slekt med noe annet kjent språk. Under Franco ble de presset ut av skole og offentlighet. I dag undervises det på dem.

I Latin-Amerika lever hundrevis av urfolksspråk. **Quechua** har over 3,7 millioner brukere bare i Peru (folketellingen 2017). **Náhuatl**, som mexicaene snakket, har over halvannen million i Mexico (2020). I Paraguay er **guaraní** offisielt sammen med spansk og brukes av de fleste, også av folk uten urfolksbakgrunn. Ord som <chocolate, tomate> og <aguacate> kommer fra náhuatl.`,
        les("La palabra de mi abuela", "Mateo om språket som nesten forsvant i familien.", `Mi abuela Carmen nació en un pueblo de Puebla. De niña hablaba náhuatl en casa. En la escuela estaba prohibido: el maestro castigaba a los niños que lo usaban. Por eso ella no se lo enseñó a sus hijos. «No quería problemas para ellos», dice.

Yo solo sabía una palabra: «xocoyote», el hijo más pequeño. Así me llama ella. Hace un año le pedí más. Ahora tenemos una lista en la nevera. Cada domingo escribe una palabra nueva y yo hago un dibujo al lado.

Ya tenemos cuarenta y tres. No es una lengua. Pero ya no es silencio.`, "<enseñar> lære bort · <la nevera> kjøleskapet · <el silencio> stillheten"),
        Eks("Sammenlign situasjonen for náhuatl med samisk, på spansk.", "Det som er likt: <En Noruega también estaba prohibido hablar sami en muchas escuelas.>", "Tida: <Fue así durante unos cien años, hasta mediados del siglo XX.>", "Følgen: <Muchas familias dejaron de hablarlo.>", "I dag: <Hoy el sami es lengua oficial y hay escuelas en sami.>"),
        Feil("Mange skriver <Hablo Español> og <Soy Noruego>.", "Språk og nasjonalitet har liten bokstav på spansk, akkurat som på norsk: <Hablo español. Soy noruego.> Landet har stor: <Noruega>."),
        Tenk("Mateo skriver: <No es una lengua. Pero ya no es silencio.> Hva mener han?", "Førtitre ord er ikke nok til å snakke et språk. Men de snakker om det nå, i stedet for å tie, og det er i seg selv en endring."),
        Snakk("<¿Qué lenguas se hablan en tu clase, en tu familia o en tu calle?> Lag ei liste på spansk, og finn ut hva «snø» eller «bestemor» heter på alle sammen.")
      ], oppg: [
        O(1, "Hvor snakkes det? Velg mellom Perú, Paraguay, Galicia og Baskerland: a) <el guaraní> b) <el gallego> c) <el quechua> d) <el euskera>", "a) Paraguay b) Galicia c) Perú d) Baskerland"),
        O(2, "Skriv om til den formen Thiago (<vos>) bruker, eller omvendt til <tú>: a) <¿De dónde eres?> b) <Vos tenés razón.> c) <Tú hablas mucho.>", "a) <¿De dónde sos?> b) <Tú tienes razón.> c) <Vos hablás mucho.>"),
        ON(3, "Skriv på spansk:", "Spansk er offisielt språk i Peru. | Mange snakker to språk. | Morsmålet mitt er norsk. | I Spania sier de «móvil», mens de sier «celular» i Mexico.", "El español es lengua oficial en Perú. / El español es lengua oficial en el Perú. | Muchas personas hablan dos idiomas. / Mucha gente habla dos lenguas. | Mi lengua materna es el noruego. | En España dicen «móvil», mientras que en México dicen «celular»."),
        O(4, "<¿Por qué no enseñó la abuela náhuatl a sus hijos? ¿Tenía razón?> Svar på spansk med to setninger om grunnen og to om hva du mener.", "For eksempel: <En la escuela castigaban a los niños que lo hablaban. Ella quería proteger a sus hijos. Yo la entiendo, porque pensaba en su futuro. Sin embargo, la culpa no era de la lengua, sino de la escuela.>"),
        W(5, "<¿Debe un país proteger las lenguas pequeñas aunque cueste dinero? Escribe tu opinión en unas 90 palabras con un ejemplo de Noruega y otro del mundo hispanohablante.> (<Aunque cueste> er «selv om det koster».)", "<Creo que sí. Una lengua no es solo palabras, sino también historias, canciones y nombres de lugares. En Paraguay casi todos entienden el guaraní, porque se usa en casa, en la calle y en la escuela. En Noruega, en cambio, muchas familias sami perdieron su idioma y ahora es caro recuperarlo. Algunos dicen que es mejor gastar el dinero en inglés. Pero podemos aprender las dos cosas: hay niños que hablan tres idiomas sin problemas. Además, proteger una lengua cuesta menos que resucitarla.>")
      ] },
      { navn: "Samfunn og hverdag", ferd: ["es10-samfunn"], km: "KM12616 KM12610", antall: 1, inn: [
        gloser("samfunn"),
        `### Skolen

I Spania går man på <primaria> fra seks til tolv år og på <ESO> fra tolv til seksten. Etterpå velger man <bachillerato> eller <formación profesional>, som studieforberedende og yrkesfag her. Karakterene går fra 0 til 10, og 5 er bestått. En seksten år gammel elev i Sevilla som stryker i mange fag, kan måtte gå året om igjen.

I Mexico og flere andre land har mange skoler to skift. Noen går om morgenen, <turno matutino>, og andre om ettermiddagen, <turno vespertino>, i de samme klasserommene. Skoleuniform er vanlig i store deler av Latin-Amerika, og i Argentina går de yngste med hvit frakk, <guardapolvo>.

### Døgnet

Spanjoler spiser lunsj mellom to og halv fire, et mellommåltid (<merienda>) rundt seks og middag etter ni. Etter maten blir man sittende og prate. Det har sitt eget ord, <la sobremesa>, og norsk har ikke noe tilsvarende. I Colombia og Mexico er rytmen en annen, så ikke si «spansktalende spiser sent». Si hvem du snakker om.

### Navn

De fleste har to etternavn, vanligvis det første fra hver av foreldrene. Lucía heter Lucía Romero Vega, fordi faren heter Romero og moren Vega. Ingen bytter navn når de gifter seg.

### Merkedager

Nyttårsaften spiser folk i Spania tolv druer, <las doce uvas>, én for hvert klokkeslag ved midnatt. Gavene kommer mange steder først 6. januar, med <los Reyes Magos>. I Mexico og flere andre land er femtenårsdagen til jenter en stor fest, <los quince años>.`,
        { ...B("es-reyes", { navn: true, maks: 520 }, "<Los Reyes Magos>, de tre vise menn.") },
        `### Å sammenligne uten å dømme`,
        { tab: [["Mal", "Eksempel"], ["<más / menos … que>", "<Aquí cenamos más temprano que en España.>"], ["<tan … como>", "<El recreo es tan corto como el nuestro.>"], ["<igual que>", "<Celebran la Navidad igual que nosotros.>"], ["<en cambio / mientras que>", "<En Noruega se vota a los 18; en Argentina, en cambio, a los 16.>"], ["<lo mismo>", "<En los dos países pasa lo mismo.>"]], t: "Med minst én av disse i hvert tema har du en sammenligning klar til eksamen. Stemmerettsaldrene gjelder 2026." },
        `Pass deg for <los españoles son …> og <los mexicanos siempre …> Det bor 49 millioner mennesker i Spania, og noen av dem legger seg klokka ni. Skriv <muchos, en general, en algunas familias>, og fortell gjerne om én bestemt person.`,
        les("Un martes de Camila", "Bogotá, midt i skoleåret.", `Me levanto a las cinco. Sí, a las cinco: las clases empiezan a las seis y media. Andrés y yo vamos en bici si no llueve. En Bogotá hay más de quinientos kilómetros de ciclorrutas, pero también hay muchos carros con prisa.

Salimos a las dos y almorzamos en casa de la abuela: sopa, arroz, algo de carne y jugo. Por la tarde hago tareas o ensayo con la guitarra. Cenamos poco y temprano, a las siete.

Mis amigos de Sevilla no lo pueden creer. Cuando yo ya estoy en la cama, dice Lucía, ella todavía no ha cenado. Pero para ella son las cuatro de la mañana. No hemos hecho bien la cuenta.`, "<la ciclorruta> sykkelveien (Colombia) · <el carro> bilen (Latin-Amerika) · <almorzar> spise lunsj · <las tareas> leksene · <ensayar> øve · <la cuenta> regnestykket"),
        Eks("Sammenlign lunsjen til Camila med din egen på spansk, tre setninger.", "Fakta om henne: <Camila almuerza a las dos en casa de su abuela.>", "Fakta om deg med <en cambio>: <Yo, en cambio, como un bocadillo en el instituto a las once.>", "Vurdering uten å rangere folk: <Su comida es más caliente que la mía, pero ella se levanta dos horas antes.>"),
        Feil("Mange sier <Es más grande como Noruega>, fordi «som» frister.", "Ulikt: <más grande **que**>. Likt: <**tan** grande **como**>."),
        Tenk("Lucía mener at hun ikke har spist middag når Camila legger seg. Hvorfor stemmer det ikke?", "Tidsforskjellen. Når klokka er ni om kvelden i Bogotá, er den fire om morgenen i Sevilla om sommeren (tre om vinteren). Lucía sover for lengst."),
        Snakk("Fortell om tirsdagen din på ett minutt. Etterpå finner den andre to ting som er likt, og to som er ulikt med Camilas: <Los dos … En cambio, …>")
      ], oppg: [
        O(1, "<¿Verdadero o falso?>\n a) <En España un cinco es aprobado.> b) <Los Reyes Magos llegan el 6 de enero.> c) <Las uvas se comen en Navidad.>", "a) <Verdadero.> b) <Verdadero.> c) <Falso. Se comen en Nochevieja (el 31 de diciembre).>"),
        OS(2, "Sett inn <que> eller <como>.", "Madrid es más grande ___ Sevilla. | Mi clase es tan ruidosa ___ la tuya. | Dormimos menos ___ nuestros padres.", "que | como | que"),
        ON(3, "Skriv på spansk:", "I Norge spiser vi middag tidligere enn i Spania. | Hun strøk i matte. | Mange unge vil flytte hjemmefra. | Argentina er større enn Norge.", "En Noruega cenamos más temprano que en España. | Suspendió matemáticas. | Muchos jóvenes quieren independizarse. | Argentina es más grande que Noruega."),
        O(4, "Skriv om så setningen blir riktigere: a) <Los españoles duermen la siesta.> b) <Los noruegos son fríos.> Forklar hva du endret.", "For eksempel: a) <Algunas personas en España duermen la siesta, sobre todo en verano o el fin de semana.> b) <Muchos noruegos no hablan con desconocidos en el autobús, pero son amables cuando los conoces.> Generaliseringen er byttet ut med hvem, når og hva de gjør."),
        W(5, "<Compara tu vida con la de un joven de un país hispanohablante en unas 100 palabras: escuela, comidas y tiempo libre. Usa cuatro comparaciones y evita los estereotipos.>", "<Camila vive en Bogotá y yo vivo en Tromsø. Ella se levanta a las cinco, mientras que yo me levanto a las siete y media. Su día en el instituto es tan largo como el mío, pero termina antes. Ella almuerza sopa y arroz con su abuela; yo, en cambio, como pan con queso en la cafetería. Los dos vamos en bici, aunque en enero yo necesito ruedas con clavos. Tocamos la guitarra igual de mal, dice ella. En Bogotá anochece a las seis todo el año. Aquí en diciembre no sale el sol y en junio no se va. En general, nuestros problemas se parecen: exámenes, sueño y hermanos.>"),
        O(3, "**Test deg selv.** a) Si 1978 på spansk. b) Hvem malte <Las Meninas>? c) Si «Filmen handler om en familie». d) Nevn to språk i Spania i tillegg til spansk. e) Sett inn: <Bogotá es más alta ___ Oslo.>", "a) <Mil novecientos setenta y ocho.> b) <Velázquez.> c) <La película trata de una familia.> d) To av disse: <catalán (valenciano), gallego, euskera>. e) <que>")
      ] }
    ],
    sam: ["Jeg kan fortelle om en historisk hendelse med årstall og riktige fortider.", "Jeg kan snakke om kolonitida uten å glemme dem som bodde der.", "Jeg kan beskrive et bilde i fem trinn.", "Jeg kan si hva en bok, film eller sang handler om, og anbefale den til noen.", "Jeg vet at spansk varierer, og kan nevne andre språk i Spania og Latin-Amerika.", "Jeg kan sammenligne hverdag i to land uten å si at alle er like."]
  }]);
}];
