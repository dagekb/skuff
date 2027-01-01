/* Spansk 12, kapittel 5: Historien. Kildene til Winnipeg, Balmes, Pey og tallene for eksilet står i faktatabellen i spansk-12.js.
   Tall i kapitlet: falne og drepte 1936–39 er runde anslag fra historikere (Casanova, Preston). Guernica: dødstallet er omstridt, 150–300 i nyere forskning.
   Chile: Rettig (1991) og Valech (2004, 2011). Argentina: CONADEP (1984) og menneskerettighetsgruppene. Abuelas: 140 barnebarn funnet, juli 2025.
   Spania: amnestiloven oktober 1977, minnelovene 2007 og 2022. Mexico: Porfirio Díaz 1876–1911, grunnloven 1917, rundt 20 000 spanske flyktninger tatt imot. Cuba: Mariel 1980 ca. 125 000. */
BOKER["spansk-12"].mer = [...(BOKER["spansk-12"].mer || []), () => {
  const { ut, gloser, boy, Sam, lapp, tid, les, O, OS, ON, W, Feil, Regel, Tenk, Snakk, Visste, Gjor, Eks, B, Modell, Vend } = BOKER["spansk-12"].verktoy();
  return ut([{
    navn: "Historien", laer: ["å fortelle historie på spansk med riktig fortid og nøytrale ord", "hovedlinjene i Spania fra republikken til demokratiet", "hva som skjedde i Chile og Argentina, og hvem som krevde svar", "å lese om Mexico og Cuba fra flere sider", "å skrive et essay som undersøker et spørsmål"],
    inn: [`José Balmes var tolv år da han kom til Chile, og førtiseks da han måtte dra derfra. Faren hadde vært borgermester i en liten by i Katalonia, på republikkens side. Sønnen ble maler og leder for kunstfakultetet i Santiago, på Allendes side. Begge tapte landet sitt på grunn av et kupp, med trettisju år imellom.

Som gammel pleide Balmes å si at han hadde hatt tre eksil. Det første var Frankrike i 1939, og det var forferdelig. Det andre var Chile, «det beste vi kunne ha fått». Det tredje var Frankrike en gang til, og det var mye bedre enn det første.`,
      { f: F.tidslinje([[1936, "kupp i Spania", "rod"], [1939, "El Winnipeg", "oransje"], [1973, "kupp i Chile", "rod"], [1990, "demokrati i Chile", "gronn"]], { fra: 1928, til: 1996, perioder: [[1939, 1975, "Franco", "bla"], [1973, 1990, "Pinochet", "lilla"]], alt: "Tidslinje med kuppet i Spania i 1936, Winnipeg i 1939, kuppet i Chile i 1973 og demokratiet i Chile i 1990. Franco styrte 1939 til 1975 og Pinochet 1973 til 1990" }), t: "To diktaturer som nesten avløste hverandre. Balmes rakk begge." },
      `Dette kapittelet handler om det som ligger bak de tre reisene, og om to revolusjoner som peker andre veier. Mye av det er vondt. Det fortelles her så nøkternt som mulig, for slik forteller også de beste historikerne det.`],
    del: [
      { navn: "Republikken og krigen", ferd: ["es12-republica"], km: "KM12624 KM12621", antall: 1, inn: [
        `Tirsdag 14. april 1931 gikk folk ut i gatene i Spania og feiret at landet var blitt republikk. Kongen dro i eksil samme kveld. Fem år og tre måneder senere gjorde en del av hæren opprør, og i 1939 var både republikken og nærmere en halv million mennesker borte fra landet.`,
        gloser("borgerkrig"),
        `### Hva republikken ville

Landet var delt før krigen. Nesten halve befolkningen levde av jorda, og mange eide den ikke. Den nye regjeringen ville gjøre nesten alt samtidig.`,
        { tab: [["Hva", "Hvem var for", "Hvem var imot"], ["<escuelas públicas>, tusenvis av nye", "lærere, arbeidere", "mange katolske skoler"], ["<el voto femenino> (1931)", "flertallet i parlamentet", "deler av både venstre og høyre"], ["<el divorcio> (1932)", "liberale", "kirken"], ["<la reforma agraria>", "jordløse", "godseierne, og de som syntes det gikk for sakte"]], t: "Republikken fikk fiender på begge kanter. Noen syntes den gjorde for mye, andre for lite." },
        `Det var streiker, politiske drap og brente kirker. I februar 1936 vant venstresiden valget. 17. og 18. juli samme år forsøkte en gruppe generaler å ta makta med et kupp. Det lyktes i halve landet. Derfor ble det ikke et kupp, men en krig.`,
        { tab: [["La República", "Los sublevados"], ["den valgte regjeringen, mange arbeidere og bønder", "en stor del av hæren, godseiere, mye av kirken"], ["våpen fra <la URSS>, støtte fra <México>", "fly og soldater fra <Alemania> og <Italia>"], ["frivillige: <las Brigadas Internacionales>, over 200 av dem fra Norge", "general Francisco Franco fikk ledelsen i 1936"], ["innbyrdes uenige: kommunister, sosialister, anarkister, liberale", "samlet under én leder"]], t: "Storbritannia og Frankrike valgte å ikke blande seg inn." },
        { f: F.kart("europa", { utsnitt: [35.5, -10, 47, 6], farg: { ES: "oransje" }, navn: ["ES", "FR", "PT"], punkt: [["Guernica", 43.3, -2.7, "rod", "h"], ["Madrid", 40.4, -3.7, "bla", "h"], ["Argelès", 42.5, 3, "rod", "h"], ["Trompeloup", 45.2, -0.8, "gronn", "h"]], maks: 440, alt: "Kart over Spania og Sør-Frankrike med Guernica, Madrid, leiren i Argelès og havna Trompeloup" }), t: "Fra Barcelona gikk flukten over Pyreneene til strendene ved Argelès, og for noen videre til Trompeloup." },
        `Ofrene må nevnes på begge sider, og tallene må nevnes sammen. I republikkens sone ble rundt 50 000 sivile drept, særlig de første månedene, og mange av dem var prester og folk med eiendom. I opprørernes sone ble minst 100 000 drept, og der fortsatte henrettelsene i flere år etter krigen. Mandag 26. april 1937, på markedsdagen, bombet tyske og italienske fly byen Guernica for Franco.`,
        Regel("Ord som tar side", `<El bando sublevado> er siden som gjorde opprør, og <el bando republicano> er siden til regjeringen. <Los nacionales> var det opprørerne kalte seg selv, «de nasjonale». <Los rojos> var det de kalte alle andre. Bruk de to siste bare når du siterer, og si hvem som sier det.`),
        `### Tre fortider i én fortelling

Du kan dem fra kapittel 2. I en historisk tekst er arbeidsdelingen streng.`,
        { tab: [["Oppgave", "Tid", "Eksempel"], ["det som skjedde", "indefinido", "<Los sublevados entraron en Barcelona en enero.>"], ["slik var det", "imperfecto", "<Hacía frío y nadie tenía zapatos.>"], ["det som var skjedd før", "pluscuamperfecto", "<Muchos ya habían perdido a alguien.>"], ["det som ble følgen", "indefinido", "<Cerca de medio millón cruzó la frontera.>"]], t: "I lærebøker ser du også presens: <En 1939 termina la guerra.> Det er lov, hvis du holder deg til det hele veien." },
        les("La Retirada", "Basert på historiske framstillinger", `En enero de 1939, Barcelona cayó sin apenas resistencia. Quien tenía motivos para temer a los vencedores cogió lo que pudo y empezó a andar hacia el norte. La carretera se llenó de soldados sin fusil, de abuelas, de colchones y de mulas. Por el camino se iban quedando las cosas: primero las máquinas de coser, después las maletas, al final las mantas.

La frontera estuvo cerrada hasta finales de enero. Cuando Francia la abrió, dejó pasar primero a las mujeres, a los niños y a los heridos, y luego a los soldados, que tenían que entregar las armas. En pocas semanas cruzó cerca de medio millón de personas.

Nadie había preparado nada para tanta gente. En las playas de Argelès y de Saint-Cyprien, el gobierno francés puso alambre de espino alrededor de la arena y llamó a aquello campo. No había barracones. Las familias fueron separadas. Muchos cavaron un agujero para dormir y se taparon con arena. El agua era salada y el viento no paraba.

El 1 de abril, una voz anunció por la radio que la guerra había terminado. Para los de la playa no había terminado nada. Volver era peligroso, quedarse era imposible y, para ir a otro sitio, hacía falta que algún país los quisiera.`, "<caer> (aquí) ser tomada por el enemigo · <el fusil> gevær · <la mula> muldyr · <la manta> lo que te pones encima para dormir · <el alambre de espino> piggtråd · <el barracón> casa de madera para soldados · <cavar> hacer un agujero en la tierra · <taparse> cubrirse"),
        Tenk("«… puso alambre de espino alrededor de la arena y llamó a aquello campo.» Hva oppnår forfatteren med «llamó a aquello»? Ville det blitt annerledes med «construyó un campo»?", "«Llamó a aquello campo» sier at det ikke var en leir i vanlig forstand, bare sand med gjerde. Avstanden mellom ordet og virkeligheten blir synlig uten at forfatteren sier at hen er sint. «Construyó un campo» ville hørtes ut som om noe var bygd."),
        les("Carta desde la arena", "Brev laget til boka. Forholdene er hentet fra kilder om leirene", `Argelès, 3 de marzo de 1939

Querida madre:

Estoy bien. Pongo esto primero porque sé que usted lee las cartas empezando por el final.

Vivimos en la playa. Sí, ya sé. Usted siempre decía que el mar me vendría bien. Aquí hay mar de sobra. Hemos hecho una casa con dos mantas y el marco de una puerta que alguien había traído desde Figueras. Nadie sabe por qué lo trajo, pero ahora somos los únicos de la fila que llaman antes de entrar.

Un maestro de Lérida da clase por las mañanas. Escribimos en la arena mojada y borra el viento. Dice que así nadie conserva sus faltas de ortografía.

Ayer un hombre dijo que hay un país que busca gente. Otro preguntó cuál. El primero contestó que no importaba, y nos reímos mucho, no sé de qué.

Si ve a Pilar, dígale que no me espere. Si no la ve, búsquela y dígaselo.

Su hijo,

Julián`, "<el marco> lo que hay alrededor de una puerta o de un cuadro · <la fila> cosas o personas puestas una detrás de otra · <borrar> hacer que algo escrito desaparezca · <la falta de ortografía> error al escribir"),
        `### Diktaturet, og en lang stillhet

Franco styrte til han døde i 1975. De første årene var det sult og rasjonering, og fangene satt i titusener. I 1960-årene kom fabrikkene og turistene, og mange fikk det bedre uten å få det friere. Kvinner måtte spørre om lov, katalansk og baskisk hørte til på kjøkkenet, og sensuren klippet kyssene ut av filmene. De som hadde tapt, sa sjelden noe til barna. Den stillheten finnes i mange spanske familier, og i Chile også: «Jeg tror ikke faren vår ville huske», sier Carmen García. Foreldrene hennes kom med *Winnipeg*. De hadde mistet en datter på flukten.`,
        `### Å forklare en årsak muntlig

På muntlig får du kanskje spørsmålet <¿Por qué hubo una guerra civil en España?> Det er umulig å svare fullstendig. Her er to forsøk.`,
        { rad: [{ f: F.kilde("Porque Franco quería ser dictador. Él era malo y hizo un golpe. Entonces hay guerra tres años y Franco ganó porque Hitler ayudó.", { slag: "tale", tittel: "Svar 1: middels", tenkt: true }), t: "" }, { f: F.kilde("Hubo varias causas. El país estaba muy dividido y la República había hecho reformas que unos temían y otros encontraban lentas. En julio de 1936, parte del ejército se sublevó. Como el golpe solo triunfó en la mitad del país, se convirtió en una guerra.", { slag: "tale", tittel: "Svar 2: godt", tenkt: true }), t: "" }], t: "Det første er ikke feil, men det gjør en krig til én manns skyld, og verbene hopper mellom tider. Det andre begynner med <varias causas> og forklarer hvorfor et kupp ble til en krig." },
        Vend("Hubo varias causas.=Det var flere årsaker.; A largo plazo, … A corto plazo, …=På lang sikt … På kort sikt …; … se convirtió en …=… ble til …; Lo que provocó … fue …=Det som utløste …, var …; No hay acuerdo sobre …=Det er ikke enighet om …; Según la mayoría de los historiadores, …=Ifølge de fleste historikere …", "Vendinger for årsaker. <Se convirtió en> trenger du oftere enn du tror."),
        Feil("Mange skriver <la guerra era en 1936> og <Franco era muerto en 1975>.", "<La guerra empezó en 1936. Franco murió en 1975.> Hendelser trenger et handlingsverb i indefinido. Skal du bruke «være», heter det <La guerra fue larga>."),
        Snakk("Velg én tekst fra delen og gjenfortell den på to minutter for en som ikke har lest den. Den som lytter, skal telle hvor mange ganger du sier <y después>. Prøv en gang til med <al cabo de unas semanas>, <mientras tanto> og <por eso>.")
      ], oppg: [
        OS(1, "Hvem passer det på: <la República> eller <los sublevados>?", "Recibieron aviones de Alemania. | Era el gobierno elegido en las urnas. | La ayudaron las Brigadas Internacionales. | Tenían un solo jefe desde 1936.", "los sublevados | la República | la República | los sublevados"),
        OS(2, "Sett verbet i riktig fortid.", "En enero de 1939 (caer) Barcelona. | En la playa (hacer) frío y no (haber) agua dulce. | Cuando llegaron, ya (perder) las maletas. | Aquel invierno (cruzar) la frontera medio millón de personas.", "cayó | hacía, había | habían perdido | cruzó / cruzaron"),
        ON(3, "Skriv på spansk:", "I 1931 ble Spania en republikk. | En del av hæren gjorde opprør mot regjeringen. | Kuppet lyktes bare i halve landet. | Det ble begått overgrep på begge sider.", "En 1931 España se convirtió en una república. | Una parte del ejército se sublevó contra el gobierno. | El golpe solo triunfó en la mitad del país. | Hubo abusos en los dos bandos. / Se cometieron abusos en ambos bandos."),
        O(4, "Julián skriver «Estoy bien» først. Finn tre steder i brevet der du kan se at det ikke stemmer helt, og si hvorfor han skriver det likevel.", "For eksempel: De bor under to tepper på ei strand. Han bruker humor om alt som er vondt (<Aquí hay mar de sobra>). Han ber Pilar slutte å vente, altså tror han ikke at han kommer hjem. Han skriver til moren, som leser slutten først fordi hun er redd for dårlige nyheter, og vil skåne henne. Brevet kan også ha blitt lest av andre."),
        W(5, "<Una enciclopedia de 1950, publicada en España, dice: «En 1939 los nacionales liberaron Barcelona». Explica en unas 100 palabras qué dos palabras toman partido, por qué, y escribe una versión neutral.>", "<Las palabras son «nacionales» y «liberaron». La primera era el nombre que se daban a sí mismos los sublevados. Si unos son los nacionales, parece que los otros no son de la nación. La segunda supone que la gente de Barcelona esperaba que la salvaran. Algunos lo esperaban, sin duda, pero cientos de miles huyeron. Hay que pensar además en la fecha: en 1950 había censura y nadie podía publicar otra cosa. Una versión neutral sería: «En enero de 1939, las tropas del bando sublevado entraron en Barcelona». La frase es menos emocionante, pero sirve para todos los lectores, también para los que ya no estaban allí.>")
      ] },
      { navn: "Veien til demokrati", ferd: ["es12-transicion"], km: "KM12624 KM12621", antall: 1, inn: [
        `Torsdag 20. november 1975 døde Franco i ei sykehusseng. Noen gråt i kø for å se kista. Andre åpnet en flaske som hadde ligget i kjelleren siden 1939. Mange gjorde ingen av delene, men fylte badekaret med vann og kjøpte ekstra ris. De visste ikke hva som kom nå.`,
        gloser("overgang"),
        { f: F.tidslinje([[1975, "Franco dør", "rod"], [1977, "frie valg", "gronn"], [1978, "grunnlov", "gronn"], [1981, "kuppforsøk", "rod"], [1982, "nytt parti vinner", "bla"]], { fra: 1974, til: 1983, alt: "Tidslinje: Franco dør i november 1975, frie valg i juni 1977, grunnlov i desember 1978, kuppforsøk i februar 1981, maktskifte etter valget i 1982" }), t: "<La Transición> på sju år. At makta skiftet fredelig etter et valg i 1982, regnes ofte som slutten på den." },
        `### Et kompromiss på godt og vondt

Spania ble et demokrati uten ny krig. Det skyldtes at folk som hatet hverandre, satte seg ved samme bord. Kongen og regjeringssjefen kom fra det gamle regimet og åpnet for frie valg. Kommunistpartiet ble lovlig i april 1977 og godtok til gjengjeld kongen og flagget. I oktober samme år vedtok det nye parlamentet en amnestilov. Den slapp de politiske fangene fri, og den gjorde at heller ingen fra diktaturet kunne stilles for retten.

Mandag 23. februar 1981 stormet en oberstløytnant i politistyrken Guardia Civil nasjonalforsamlingen med pistol i hånda. Representantene la seg på gulvet, unntatt noen få. Utpå natta holdt kongen tale på TV og tok avstand fra kuppet. Neste dag var det over. Kulehullene i taket er der ennå.`,
        `### Ønsker og frykt i fortid

Ingen visste hvordan det ville gå. Derfor er språket fra denne tida fullt av det som i kapittel 2 heter <imperfecto de subjuntivo>.`,
        { tab: [["Følelse eller krav", "Eksempel", "Norsk"], ["<tener miedo de que>", "<Tenían miedo de que volviera la guerra.>", "De var redde for at krigen skulle komme tilbake."], ["<pedir que>", "<Pedían que hubiera elecciones.>", "De krevde at det ble valg."], ["<esperar que>", "<Esperaban que el ejército se quedara en casa.>", "De håpet at hæren ble hjemme."], ["<antes de que>", "<Votaron antes de que nadie pudiera impedirlo.>", "De stemte før noen kunne hindre det."], ["<como si>", "<Hablaban como si alguien escuchara.>", "De snakket som om noen lyttet."]], t: "<Como si> gir alltid denne formen, også i dag: <Habla como si supiera algo.>" },
        les("Dos sillas vacías", "Lucía Romero, laget til boka", `En mi familia, la guerra se sienta a la mesa los domingos. No dice nada. Se nota porque mi abuelo cambia de tema.

El padre de mi abuelo, Anselmo, era alcalde de un pueblo de la sierra. En agosto de 1936 se lo llevaron en un camión con otros once, y nadie volvió a verlo. El hermano de mi abuela, Curro, tenía diecinueve años y quería ser cura. Lo mataron tres semanas antes, los del otro lado, contra la pared de una huerta.

De Curro hay una placa en la iglesia desde 1941. De Anselmo había una cuneta, pero nadie sabía en qué kilómetro.

Hace dos años, unos arqueólogos pidieron muestras de ADN a las familias del pueblo. En la mesa hubo silencio, y luego hubo ruido. Mi tío dijo que ya no servía de nada, que todos estaban muertos y que no había que abrir heridas. Mi madre dijo que una herida que se abre a los ochenta años es que nunca se había cerrado.

Mi abuelo no opinó. Se levantó, fue al baño y volvió con su cepillo de dientes dentro de una bolsa.

–¿Esto les vale? –preguntó.

Mi abuela, que es la hermana de Curro, le quitó la bolsa de la mano. La miró. Después le hizo un nudo, para que no se abriera por el camino.`, "<el cura> sacerdote católico · <la placa> trozo de metal o de piedra con un nombre · <la cuneta> zanja al lado de la carretera · <la muestra> (aquí) prøve · <el ADN> lo que dice de quién eres hijo (norsk: DNA) · <valer> servir · <el nudo> knute"),
        Tenk("Bestemoren knyter knuten. Hva sier handlingen som hun ikke sier høyt? Hvorfor er det viktig at det er akkurat hun?", "Hun mistet selv en bror, og han ble drept av folk fra den andre siden. Ved å hjelpe til med posen sier hun at det er riktig å lete etter Anselmo også, og at den ene sorgen ikke tar plassen til den andre."),
        `### Det som ikke ble tatt opp

Titusener ligger fortsatt i umerkede graver. I 2007 og 2022 kom det lover som sier at staten skal hjelpe til med å lete, og i 2019 ble Franco flyttet fra det store mausoleet han selv hadde latt bygge. Spanjoler er uenige om dette, og uenigheten følger ikke alltid hvem man er i slekt med.`,
        { tab: [["Argument", "Norsk", "Et mulig svar"], ["<No hay que abrir heridas.>", "Man må ikke rive opp sår.", "<¿Y si nunca se cerraron?>"], ["<Hubo víctimas en los dos bandos.>", "Det var ofre på begge sider.", "<Es cierto. Unas tuvieron tumba y otras no.>"], ["<Las familias tienen derecho a saber.>", "Familiene har rett til å vite.", "<Sí, pero no todas lo desean.>"], ["<Sin amnistía no habría habido democracia.>", "Uten amnesti hadde det ikke blitt demokrati.", "<Quizá. ¿Tenía que durar para siempre?>"]], t: "Fire argumenter du møter, med fire innvendinger. Ingen av dem avslutter saken." },
        `### Sjangeren: essay

Et leserinnlegg vil overbevise. Et essay vil finne ut. Det begynner gjerne med noe konkret, stiller et spørsmål, prøver to eller tre svar og slutter et annet sted enn det begynte. Du har lov til å være i tvil, så lenge du er det presist.`,
        Modell([["#**Tittel:** <La radio de mi bisabuela>", "Konkret, ikke «Om minner»."], ["Mi bisabuela bajaba el volumen de la radio cuando había visita. Siguió haciéndolo en 1990, cuando ya no había nada que esconder.", "Åpning med en ting og en vane. Ingen definisjon."], ["¿Cuándo termina una dictadura: el día que muere el dictador o el día que alguien sube el volumen?", "Spørsmålet som bærer teksten."], ["Los libros dan una fecha. Tienen que darla. En 1978 hubo una constitución, y eso se puede tocar.", "Første svar, tatt på alvor."], ["Sin embargo, las costumbres no leen el boletín oficial. Se aprende a callar en una tarde y se olvida en treinta años.", "Andre svar. Besjeling: vanene «leser ikke»."], ["Tal vez por eso me molesta que digan «eso ya pasó». Pasó para quien no tenía la radio baja.", "Forfatteren er til stede: <me molesta que> + konjunktiv."], ["Ayer puse una canción en su cocina, muy alta. Ella ya no está. La vecina dio un golpe en la pared, y me alegré.", "Slutter med et bilde, ikke et sammendrag."]], "Et kort essay, laget til boka, med merknader."),
        les("Elevsvar 1: middels", "Laget til boka. Oppgaven: <¿Hay que recordar las cosas malas? Escribe un ensayo.>", `En este ensayo voy a hablar sobre recordar cosas malas. Es un tema muy importante en la sociedad. Por un lado es bueno recordar porque podemos aprender de la historia. Por otro lado es malo porque nos pone tristes. En España hubo una guerra civil y muchas personas murieron. Hay personas que quieren olvidar. Yo pienso que es importante recordar para que no pasa otra vez. En conclusión hay cosas buenas y malas.`),
        `Ryddig, lett å følge og med både for og mot. Men det kunne vært skrevet om hva som helst. «Et viktig tema i samfunnet» sier ingenting, eksempelet blir nevnt uten å bli brukt, og konklusjonen trekker alt tilbake. Dessuten: <para que no pase>.`,
        les("Elevsvar 2: godt", "Laget til boka", `En mi pueblo hay un árbol con un cartel. El cartel dice que debajo del árbol, en 1942, los alemanes detuvieron a un cartero. No dice nada más.

Paso por allí todos los días y hace años que no lo leo. Me pregunto si eso es recordar. Quizá un cartel sirva justo para lo contrario: una vez que está puesto, podemos pensar en otra cosa.

En España buscan todavía a personas enterradas en cunetas. Al principio me pareció extraño. ¿Qué cambia después de ochenta años? Luego leí que una mujer de noventa y dos años había enterrado a su padre, y que por primera vez pudo llevarle flores a un sitio concreto. Ahí cambió algo, y no fue el pasado.

No creo que haya que recordarlo todo. Sería insoportable. Pero me gustaría que lo decidieran los que perdieron a alguien, y no los que tienen prisa.

Ayer leí el cartel otra vez. El cartero se llamaba Nils.`, "<el cartero> persona que reparte las cartas · <enterrar> poner a un muerto bajo la tierra · <insoportable> que no se puede aguantar"),
        `Ingen «i dette essayet skal jeg». Teksten følger én tanke, låner et spansk eksempel og slutter med et navn. Merk <quizá sirva>, <no creo que haya que> og <me gustaría que lo decidieran>: tre konjunktiver som alle har en jobb.`,
        Vend("Me pregunto si …=Jeg lurer på om …; Al principio me pareció …, pero luego …=Først syntes jeg …, men så …; Tal vez …=Kanskje … (ofte konjunktiv); Dicho de otro modo, …=Sagt på en annen måte …; Lo que me inquieta es que …=Det som uroer meg, er at …; No tengo una respuesta, pero …=Jeg har ikke noe svar, men …", "Vendinger å låne i et essay."),
        Feil("Mange skriver <después Franco murió, todo cambió>.", "<Después de que Franco muriera, todo cambió. Después de la muerte de Franco, todo cambió.> Foran et helt utsagn må det stå <de que>, foran et substantiv <de>."),
        Snakk("Ta stilling to ganger: <¿Es mejor una paz con silencio o un conflicto con preguntas?> Den første gangen snakker du som en av dem rundt bordet i 1977. Den andre gangen som deg selv i dag. Bruk <Tenía miedo de que …> i den første runden.")
      ], oppg: [
        OS(1, "Sett hendelsene i riktig rekkefølge.", "se aprueba la Constitución | muere Franco | un teniente coronel entra en el Parlamento con una pistola | primeras elecciones libres en 41 años", "#3 (1978) | #1 (1975) | #4 (1981) | #2 (1977)"),
        OS(2, "Sett inn imperfecto de subjuntivo.", "Tenían miedo de que los militares (salir) a la calle. | Pedían que la ley (proteger) a todos. | Mi abuela hablaba como si alguien la (oír). | Querían votar antes de que (ser) tarde.", "salieran | protegiera | oyera | fuera"),
        ON(3, "Skriv på spansk:", "De var redde for at krigen skulle komme tilbake. | Hva ville ha skjedd hvis kuppet hadde lyktes? | Familiene har rett til å vite sannheten. | Kommunistpartiet ble lovlig i 1977.", "Tenían miedo de que volviera la guerra. | ¿Qué habría pasado si el golpe hubiera triunfado? | Las familias tienen derecho a saber la verdad. | El Partido Comunista fue legalizado en 1977. / Se legalizó el Partido Comunista en 1977."),
        O(4, "Skriv om innledningen i elevsvar 1, så den begynner med en ting, et sted eller en vane i stedet for «En este ensayo voy a hablar sobre …». To–fire setninger. Forklar hva du har vunnet.", "For eksempel: <En el armario de mi abuelo hay una caja que nadie abre. Todos sabemos que está ahí. Cuando le pregunté qué había dentro, me contestó que hacía buen tiempo.> Leseren får noe å se for seg og et spørsmål å lure på, og temaet er der likevel."),
        W(5, "<Escribe un ensayo de unas 170 palabras a partir de esta pregunta: ¿Quién decide lo que se recuerda? Empieza con un objeto. No uses «en conclusión».>", "<En el salón de mis abuelos hay once fotos y un clavo. El clavo está entre la boda de mi tía y el barco de mi abuelo. Nadie ha colgado nada en él desde que yo nací. Una vez pregunté. Mi abuela dijo que la foto se había caído. Mi abuelo dijo que se había roto el marco. Las dos cosas pueden ser verdad, pero un clavo no se queda solo diecisiete años por casualidad. Supongo que en todas las casas alguien decide qué se cuelga. En los países también. Hay calles con nombre de general y cunetas sin nombre de nadie. Lo curioso es que el hueco también informa. Si hubieran quitado el clavo, yo nunca habría preguntado. Quizá los que quieren que olvidemos algo deberían tener más cuidado con los clavos. Y quizá mi abuela lo dejó ahí a propósito, para que un día alguien fuera lo bastante maleducado como para insistir. Este verano voy a insistir. No sé si quiero saberlo, pero sí quiero que ella sepa que lo he visto.>")
      ] },
      { navn: "Chile og Argentina: de som ble borte", ferd: ["es12-dictaduras"], km: "KM12624 KM12621", antall: 1, inn: [
        `Tirsdag 11. september 1973 var José Balmes på vei til presidentpalasset La Moneda, til en mottakelse for gjester fra Mexico. En militær veisperring fikk ham til å snu. Noen timer senere bombet flyvåpenet palasset. President Salvador Allende døde der inne samme dag.

Trettifire år etter at et kupp i ett land hadde sendt Balmes til Chile, måtte han søke tilflukt i en ambassade for å komme seg ut av det landet også.`,
        gloser("diktatur"),
        `### Hva som skjedde

Chile hadde valgt en sosialist til president i 1970. Landet var dypt delt, varene manglet i butikkene, streikene gikk slag i slag, og USA hjalp motstanderne hans med penger. Militæret sa at de reddet landet fra kommunisme og kaos. I Argentina var det politisk vold fra flere kanter før hæren tok makta 24. mars 1976, og juntaen brukte det samme argumentet.

Det de gjorde etterpå, kan ikke forklares med uro. En stat som kidnapper, torturerer og skjuler likene til sine egne innbyggere, bryter de grunnleggende menneskerettighetene. Det har domstolene i begge landene slått fast.`,
        { tab: [["", "Chile", "Argentina"], ["Årene", "1973–1990", "1976–1983"], ["Hvem styrte", "general Augusto Pinochet", "<una junta militar>"], ["Ofre", "over 3200 drept eller forsvunnet, over 38 000 fengslet av politiske grunner eller torturert (statlige kommisjoner)", "nesten 9000 forsvunne dokumentert i 1984; menneskerettighetsgruppene sier 30 000"], ["Slik endte det", "<el plebiscito> 5. oktober 1988: nei fikk rundt 56 prosent", "tap i krigen om Falklandsøyene, valg i 1983, dommer mot generalene i 1985"]], t: "To tall for Argentina, fra to kilder. Man regner ikke ut et gjennomsnitt. Man sier hvem som har telt, og hvordan." },
        `### Et verb som ble et substantiv

<Desaparecer> er vanligvis noe katter og nøkler gjør: <El gato desapareció.> I 1970-årene ble det brukt om mennesker som noen hadde tatt. Slektningene fikk ikke vite om de levde, og myndighetene svarte at de ikke visste noe. Slik oppsto <los desaparecidos>. Noen ganger hører du til og med <lo desaparecieron>, «de forsvant ham», med objekt. Det er gal grammatikk, og det er meningen, for noen gjorde det.`,
        Regel("Én gang eller hver uke", `<Su hijo desapareció un martes.> Én hendelse, indefinido. <Ella iba a la plaza todos los jueves.> En vane, imperfecto. To korte setninger med hver sin tid kan fortelle et helt liv.`),
        B("es-panuelos", { navn: true, alt: "Plaza de Mayo i Buenos Aires med hvite skaut malt på bakken rundt en liten pyramide og et rosa bygg bak" }, "Plaza de Mayo i Buenos Aires. De hvite skautene er malt i en ring rundt pyramiden."),
        les("Los jueves a las tres y media", "Basert på historiske fakta", `El 30 de abril de 1977, catorce mujeres se encontraron en la Plaza de Mayo de Buenos Aires. Cada una buscaba a un hijo o a una hija. En los cuarteles les habían dicho que volvieran otro día. En los ministerios les habían dicho que quizá el chico se había ido con una novia.

Un policía les ordenó que circularan, porque estaba prohibido que se reunieran más de dos personas. Así que circularon. Empezaron a caminar de dos en dos alrededor de la pirámide, agarradas del brazo. Como no estaban paradas, no era una reunión.

Unos meses después se pusieron un pañuelo blanco en la cabeza para reconocerse. Al principio era un pañal de tela, de los que habían guardado de cuando sus hijos eran pequeños.

Algunos periódicos las llamaban «las locas». Tres de las primeras madres fueron secuestradas en diciembre de ese mismo año y asesinadas. Las demás volvieron el jueves siguiente.

Exigían una sola cosa: que les dijeran dónde estaban. Hoy, medio siglo más tarde, todavía hay madres, hijos y nietos que dan vueltas a la pirámide los jueves a las tres y media. Caminan despacio. Algunas van en silla de ruedas, y alguien las empuja.`, "<el cuartel> edificio donde viven los soldados · <circular> moverse, no quedarse parado · <el pañal> lo que llevan los bebés · <la tela> material para hacer ropa · <dar vueltas> caminar en círculo"),
        Tenk("Politimannen ga en ordre, og kvinnene adlød. Hvordan kunne det bli en protest?", "De gjorde nøyaktig det han sa: De gikk. Ordren skulle få dem bort, men de gikk i ring og ble der. De brukte ordene til makta mot makta, og det var vanskelig å arrestere noen for å adlyde."),
        Visste(`Noen av de arresterte kvinnene var gravide. Barna deres ble født i fangenskap og gitt bort, ofte til familier med bånd til militæret. Organisasjonen <Abuelas de Plaza de Mayo> leter fortsatt. I juli 2025 hadde de funnet barnebarn nummer 140, med hjelp av DNA. Den som blir funnet i dag, er nærmere femti år og får vite at navnet sitt er et annet.`),
        `### Winnipeg for andre gang

Kuppet rammet også noen som hadde trodd at de var trygge. Víctor Pey, ingeniøren fra *Winnipeg*, eide avisa *Clarín*, som soldatene stengte samme dag. Han måtte i eksil. Carmelo Soria, en spanjol som hadde kommet til Chile etter borgerkrigen, arbeidet for FN i Santiago. Det hemmelige politiet drepte ham i juli 1976.

Hvor mange som måtte ut av Chile, vet ingen nøyaktig. Anslagene går fra 200 000 til over 400 000, etter hvem man regner med. Passene til dem som ikke fikk komme tilbake, hadde en stemplet L. Til Norge kom det rundt 5700 chilenere i årene 1973–1990, ikke alle som flyktninger. Den norske ambassadøren Frode Nilsen hjalp mange ut, noen av dem i sin egen bil.`,
        { f: F.kart("verden", { utsnitt: [-52, -110, 68, 40], farg: { CL: "rod", ES: "oransje", NO: "bla" }, linje: [{ p: [[45, -1], [16, -61], [9, -80], [-33, -72]], farge: "oransje" }, { p: [[-33, -70], [0, -30], [48, 2]], farge: "rod" }, { p: [[-36, -68], [-5, -22], [59, 8]], farge: "rod", stiplet: true }], punkt: [["Valparaíso 1939", -33, -71.6, "oransje", "v"], ["Oslo", 59.9, 10.7, "bla", "h"], ["París", 48.9, 2.3, "rod", "h"]], alt: "Kart med skipsruten fra Frankrike via Panama til Chile i 1939 og piler fra Chile til Paris og Oslo etter 1973" }), t: "Oransje: *Winnipeg* i 1939. Rødt: to av mange veier ut av Chile etter 1973. Balmes dro til Paris." },
        les("Cuatro sillas", "Amina har intervjuet en nabo, laget til boka", `–¿Cuándo llegó a Noruega?

–El 9 de enero de 1977, a las cuatro de la tarde. Era de noche. Pensé que el avión se había retrasado.

–¿Qué trajo?

–Un abrigo de verano, un diccionario y la llave de mi casa de Antofagasta. La llave pesa lo suyo. Todavía la tengo.

–¿Por qué la trajo?

–Porque íbamos a volver en marzo. Siempre íbamos a volver en marzo. Mi mujer no quiso comprar sillas hasta 1980. Comíamos sobre una maleta, con mantel.

–¿Y cuándo dejaron de esperar?

–No lo sé. Un día mi hija soñó en noruego y se lo contó a su madre durante el desayuno. Ella se puso a buscar sillas.

–En 1990 pudieron volver.

–Fuimos. Mi hermano nos enseñó Santiago como si fuéramos turistas. Las calles tenían otros nombres, y yo hablaba un español antiguo, de 1976. La gente era muy amable conmigo. Eso fue lo peor.

–¿Y la casa?

–Vivía otra familia. No llamé. Me quedé un rato delante de la puerta y pensé que la llave, a lo mejor, todavía abría.`, "<retrasarse> llegar más tarde de lo previsto · <pesar lo suyo> pesar bastante · <el mantel> tela que se pone encima de la mesa · <soñar en> ver cosas mientras duermes, en esa lengua · <a lo mejor> quizá (siempre con indicativo)"),
        `### Krav og ordrer i fortid

Ordrene og kravene i disse tekstene er skrevet på samme måte: et verb i fortid, <que>, og imperfecto de subjuntivo. Det du sier i dag med <exigen que digan>, blir <exigían que dijeran>.`,
        { tab: [["I dag", "Da"], ["<Exigen que les digan la verdad.>", "<Exigían que les dijeran la verdad.>"], ["<Está prohibido que se reúnan.>", "<Estaba prohibido que se reunieran.>"], ["<No hay nadie que responda.>", "<No había nadie que respondiera.>"], ["<Quieren que vuelvan vivos.>", "<Querían que volvieran vivos.>"]], t: "Lag andre spalte selv før du ser på den." },
        Feil("Mange skriver <las Madres fueron a la plaza cada jueves durante años> og mener vanen.", "<Las Madres iban a la plaza cada jueves.> <Fueron … durante años> kan forsvares hvis du ser på hele perioden som ferdig, men de går der fremdeles."),
        Snakk("Den ene har lest om Chile, den andre om Argentina. Forklar for hverandre på tre minutter: hvordan det begynte, hva familiene krevde, og hvordan det sluttet. Den som lytter, må stille ett spørsmål som begynner med <¿Cómo se sabe que …?>")
      ], oppg: [
        OS(1, "Chile eller Argentina?", "Una junta militar tomó el poder en 1976. | Un plebiscito decidió el final de la dictadura. | Las madres llevaban un pañuelo blanco. | El palacio presidencial fue bombardeado.", "#Argentina | #Chile | #Argentina | #Chile"),
        OS(2, "Velg fortid.", "Las madres (se reunían / se reunieron) por primera vez en 1977. | Después (iban / fueron) todos los jueves. | El hijo de Azucena (desaparecía / desapareció) en noviembre. | Nadie les (decía / dijo) nunca nada claro.", "se reunieron | iban | desapareció | decía"),
        ON(3, "Skriv på spansk:", "De krevde at de skulle få vite sannheten. | Generalene ble dømt i 1985. | Ifølge familiene forsvant 30 000 mennesker. | Mange chilenere flyktet til Europa etter kuppet.", "Exigían que les dijeran la verdad. | Los generales fueron condenados en 1985. | Según las familias, desaparecieron 30 000 personas. | Muchos chilenos huyeron a Europa después del golpe. / Muchos chilenos huyeron a Europa tras el golpe."),
        O(4, "I intervjuet går det an å følge eksilet gjennom fire ting: nøkkelen, duken på kofferten, stolene og drømmen. Forklar på spansk hva hver av dem viser, i én setning hver.", "For eksempel: <La llave significa que pensaban volver pronto. El mantel sobre la maleta muestra que querían vivir con dignidad, aunque fuera provisional. Las sillas significan que aceptaron quedarse. El sueño de la hija enseña que para ella Noruega ya era su casa.>"),
        W(5, "<Una fuente dice que hubo casi 9000 desaparecidos en Argentina y otra dice que fueron 30 000. Explica en unas 110 palabras cómo usarías los dos números en un trabajo escolar y qué no harías.>", "<Usaría los dos números y diría de dónde vienen. El primero es de la comisión oficial que publicó su informe en 1984: son casos que se pudieron documentar entonces, con nombre y testigos. El segundo es la cifra que dan las organizaciones de derechos humanos, que recuerdan que muchas familias no denunciaron por miedo y que los responsables nunca entregaron sus archivos. No haría la media, porque el resultado no lo defiende nadie. Tampoco elegiría el número que más me conviene sin avisar. Y añadiría una frase: la duda existe porque alguien escondió las pruebas. Si los militares hubieran dicho la verdad, hoy no discutiríamos sobre números.>")
      ] },
      { navn: "To revolusjoner", ferd: ["es12-revoluciones"], km: "KM12624 KM12621", antall: 1, inn: [
        `*Winnipeg* var ikke det eneste skipet. I 1939 gikk også *Sinaia*, *Ipanema* og *Mexique* over Atlanteren med spanske flyktninger, tusenvis av dem, til Mexico. Landet tok imot flere enn noe annet i Latin-Amerika. Presidenten der, Lázaro Cárdenas, var selv et resultat av en revolusjon: Som attenåring hadde han vært soldat i den.`,
        gloser("revolusjon"),
        `### Mexico 1910: jord og frihet

Porfirio Díaz hadde styrt Mexico i over tretti år. Han bygde jernbaner og fikk fabrikker til landet. Samtidig eide noen få familier nesten all jorda, og valgene var teater. Da han i 1910 satte motkandidaten sin i fengsel og lot seg gjenvelge, begynte opprøret. Det trakk i hver sin retning:

- **Francisco Madero** ville ha ekte valg: <sufragio efectivo, no reelección>.
- **Emiliano Zapata** i sør ville ha jorda tilbake til landsbyene: <tierra y libertad>.
- **Pancho Villa** i nord ledet en hær av gjetere, gruvearbeidere og folk på flukt.
- **Las soldaderas** lagde mat, bar våpen, pleide sårede og sloss. De står i sangene og sjelden i registrene.

Kampene varte i ti år. Hundretusener døde, mange av sult og sykdom. Alle tre mennene på lista ble skutt. I 1917 fikk landet en grunnlov med rett til jord, skole og åtte timers arbeidsdag, og i 1930-årene delte Cárdenas ut mer jord enn alle før ham. Partiet som kom ut av revolusjonen, satt så ved makta i sju tiår.`,
        { f: F.tidslinje([[1910, "opprøret i Mexico", "gronn"], [1917, "ny grunnlov", "gronn"], [1939, "Mexico tar imot spanjoler", "oransje"], [1959, "Castro tar makta", "rod"], [1980, "Mariel", "bla"]], { fra: 1900, til: 1990, alt: "Tidslinje: opprøret i Mexico 1910, ny grunnlov 1917, Mexico tar imot spanske flyktninger 1939, Castro tar makta på Cuba 1959, utvandringen fra Mariel 1980" }), t: "<Mariel> er havna som rundt 125 000 cubanere reiste fra i 1980." },
        `### Cuba 1959: én øy, to fortellinger

Natt til 1. januar 1959 flyktet diktatoren Fulgencio Batista fra Cuba. Uka etter kjørte Fidel Castro og geriljaen inn i Havanna, og gatene var fulle av folk som jublet. Det er begge fortellingene enige om.

I 1961 reiste over 100 000 unge frivillige ut på landsbygda og lærte hundretusener å lese. Skole og helsevesen ble gratis. Samme år støttet USA en mislykket invasjon, og året etter kom den amerikanske embargoen, som fortsatt gjelder. Det er også sant at valget Castro hadde lovet, ikke kom. Andre partier ble forbudt, avisene ble statens, og folk ble fengslet for det de mente. Homofile og troende ble i 1960-årene sendt til arbeidsleirer. Over en million mennesker har forlatt øya, mange i båter som ikke var laget for det.`,
        { tab: [["For", "Nøytralt", "Mot"], ["<el triunfo>", "<la toma del poder>", "<el comienzo de la dictadura>"], ["<el bloqueo>", "<el embargo>", "<las sanciones>"], ["<los gusanos> (skjellsord)", "<los emigrantes>", "<los exiliados>"], ["<el Comandante>", "<Fidel Castro>", "<el dictador>"]], t: "Fire ting, tolv ord. Den midterste spalten er ikke alltid sannere, men den kan leses av alle. At Cuba er en ettpartistat uten frie valg, er et faktum og ikke et ordvalg." },
        les("La misma calle", "To stemmer, laget til boka. Forholdene er ekte", `#**Nélida, 78, La Habana**

Yo tenía doce años cuando me fui a las montañas con una lámpara y un cuaderno. Enseñé a leer a un hombre de sesenta. Se llamaba Eusebio. El día que escribió su nombre, lo miró mucho rato y me preguntó si podía quedárselo. Mi hija es médica y no he pagado nunca un libro. Cuando oigo en la televisión de afuera que aquí todo fue mentira, pienso en Eusebio. También pienso que hace once días que no hay luz por la noche, y que mi nieto habla de Madrid como mi madre hablaba del cielo.

#**Rolando, 76, Miami**

Vivíamos en la misma calle, tres puertas más abajo. Mi padre tenía una imprenta. Un día vinieron a decirle que ya no era suya, y otro día vinieron por él. Estuvo cuatro años preso por un poema que ni siquiera había escrito: lo había imprimido. Yo salí en 1970 con una muda de ropa. Me llamaron gusano en el aeropuerto. Tenía veinte años, y la mujer que me lo gritó me había dado clase de piano. Cuando oigo que allá al menos todos saben leer, pienso: sí, pero ¿qué?

#**Los dos**

Nélida dice que Rolando tocaba fatal el piano. Rolando dice que Nélida tenía la mejor letra del barrio. Hace cuarenta años que no se hablan, y los dos han preguntado por el otro.`, "<la imprenta> lugar donde se hacen libros y periódicos · <la muda de ropa> ropa para cambiarse una vez · <la letra> (aquí) manera de escribir a mano · <fatal> muy mal"),
        Tenk("Hvem av dem har rett? Forklar hvorfor spørsmålet er dårlig stilt, og still et bedre.", "Begge forteller om ting som kan ha hendt samtidig i samme gate: at folk lærte å lese, og at folk ble fengslet for det de trykte. Det ene opphever ikke det andre. Bedre spørsmål: Hva kostet det, og hvem betalte? Hva nevner hver av dem ikke av seg selv? (Nélida nevner ikke fangene, Rolando innrømmer lesingen med to ord.)"),
        `### Lovet, ønsket, forbød

Tre verb og tre ulike former. Et løfte handler om framtid og får **condicional**. Ønsker og forbud får **konjunktiv**.`,
        { tab: [["Verb", "Etterpå", "Eksempel"], ["<prometer que>", "condicional", "<Prometió que habría elecciones.>"], ["<decir que> (opplyse)", "condicional eller fortid", "<Dijo que no quería el poder.>"], ["<querer que>", "konjunktiv", "<Querían que hubiera elecciones.>"], ["<prohibir que>", "konjunktiv", "<Prohibió que hubiera otros partidos.>"], ["<decir que> (be om)", "konjunktiv", "<Les dijo que se fueran.>"]], t: "<Decir> står to ganger: Det kan både være en opplysning og en ordre." },
        Eks("Skriv én nøytral setning av dette: «Diktatoren lovet fine ting, men det var bare løgn.»", "Hvem? Et navn er bedre enn en merkelapp: <Castro>.", "Hva var løftet? <Prometió que habría elecciones libres.>", "Hva skjedde? Det kan kontrolleres: <No se celebraron.>", "Sammen: <En 1959 Castro prometió que habría elecciones libres, pero no se celebraron.> Leseren kan trekke slutningen selv, og det er sterkere enn <mentira>."),
        Sam([["Chica", "¿Sabes quién es el de tu camiseta?"], ["Jonas", "Che Guevara. Era médico y guerrillero, argentino."], ["Chica", "Para mi abuelo es un héroe. Mi otro abuelo estuvo en una cárcel que dirigía él."], ["Jonas", "No lo sabía. ¿Te molesta que la lleve?"], ["Chica", "Me molesta más que la gente la lleve sin preguntar."], ["Jonas", "Entonces pregunto. ¿Tienes tiempo?"]], ["Vet du hvem han på T-skjorta di er?", "Che Guevara. Han var lege og geriljasoldat, argentiner.", "For bestefaren min er han en helt. Den andre bestefaren min satt i et fengsel som han ledet.", "Det visste jeg ikke. Plager det deg at jeg har den på?", "Det plager meg mer at folk går med den uten å spørre.", "Da spør jeg. Har du tid?"], "<Me molesta que> gir konjunktiv: <que la lleve>. Guevara ledet fengselet La Cabaña i 1959, der mange fra det gamle regimet ble henrettet."),
        Feil("Mange skriver <la gente cubana tiene educación gratis porque Castro era bueno>.", "Skill mellom hva et styre gjorde, og om det var et godt styre: <El gobierno hizo gratuita la educación. Al mismo tiempo, prohibió los demás partidos.> <Al mismo tiempo> er ofte ærligere enn <pero>."),
        Snakk("Den ene får kortet <For>, den andre <Mot>, fra tabellen over. Fortell de samme tre årene på Cuba (1959–1961) med bare dine ord. Bytt så kort. Til slutt forteller dere sammen, med ord som begge kan godta.")
      ], oppg: [
        OS(1, "Mexico eller Cuba?", "tierra y libertad | el embargo de Estados Unidos | las soldaderas | la campaña de alfabetización de 1961", "#Mexico | #Cuba | #Mexico | #Cuba"),
        OS(2, "Condicional eller konjunktiv?", "Prometió que (devolver) las tierras. | Los campesinos querían que la tierra (ser) de quien la trabajaba. | El gobierno prohibió que se (publicar) otros periódicos. | Dijo que (haber) elecciones pronto.", "devolvería | fuera | publicaran | habría"),
        ON(3, "Skriv på spansk:", "Bøndene gjorde opprør fordi de ikke hadde jord. | Over en million mennesker har forlatt øya. | Han lovet at det skulle bli valg. | Skolen ble gratis, men avisene ble kontrollert av staten.", "Los campesinos se sublevaron porque no tenían tierra. / Los campesinos se rebelaron porque no tenían tierra. | Más de un millón de personas han abandonado la isla. / Más de un millón de personas ha dejado la isla. | Prometió que habría elecciones. | La escuela pasó a ser gratuita, pero los periódicos eran controlados por el Estado."),
        O(4, "<Compara estas dos frases y di qué deja fuera cada una: «La Revolución enseñó a leer a todo un pueblo.» «La dictadura decidió qué podía leer el pueblo.»> Skriv så én setning som tar med begge deler.", "<La primera no dice que había censura. La segunda no dice que antes muchos no sabían leer. Una frase completa podría ser: «En pocos años casi todos los cubanos aprendieron a leer, mientras el Estado decidía qué se podía publicar».>"),
        W(5, "<Explica la Revolución mexicana en unas 130 palabras a alguien que solo conoce los bigotes de las películas. Incluye una causa, tres grupos con objetivos distintos y un resultado.>", "<En 1910 México tenía trenes nuevos y un presidente viejo. Porfirio Díaz llevaba más de treinta años en el poder, y casi toda la tierra pertenecía a unas pocas familias. Cuando metió en la cárcel a su rival y volvió a ganar las elecciones, mucha gente se cansó a la vez. Pero no todos querían lo mismo. Madero pedía que los votos contaran. Zapata exigía que se devolvieran las tierras a los pueblos. En el norte, los hombres y mujeres que seguían a Villa luchaban por salir de la miseria. Por eso, cuando cayó Díaz, no terminó la guerra: empezó la discusión. Duró diez años y costó cientos de miles de vidas. En 1917 hubo una constitución que hablaba de tierra, escuela y trabajo. Cumplirla fue otra historia. Los bigotes, eso sí, eran auténticos.>")
      ] },
      { navn: "Tre eksil", km: "KM12624 KM12620 KM12621", inn: [
        `José Balmes fikk komme hjem til Chile først på 1980-tallet. Han malte videre, fikk landets fineste kunstpris i 1999 og døde i Santiago i 2016, åttini år gammel. Den siste teksten i kapittelet er om ham. Les den først uten å stoppe.`,
        les("El papel de los pasteles", "Basert på intervjuer med José Balmes og artikler om ham", `La madre de José Balmes tenía una tienda en Montesquiu, un pueblo de Cataluña. El padre, que era alcalde, quería que su hijo fuera músico y le puso clases de piano y de violín. El niño quería otra cosa. A los nueve años robaba en la tienda el papel de envolver los pasteles y pintaba acuarelas en él.

En 1939 tuvieron que huir. Pasaron seis meses en Francia, donde la policía perseguía a los refugiados. Después llegó el barco. Un decorador que viajaba a bordo pintó un retrato enorme del presidente de Chile, para colgarlo del mástil al entrar en el puerto, y dicen que aquel niño de doce años lo ayudó. Si es verdad, su primera exposición en Chile la vieron miles de personas a la vez.

La última noche, casi nadie se movió de la cubierta. Toda la bahía estaba iluminada. Los catalanes decían que Valparaíso se parecía a Barcelona.

A los veinte años pidió la nacionalidad chilena. Estudió Bellas Artes, se casó con una pintora, tuvo una hija y llegó a ser decano. Habría podido contar su vida como una historia con final feliz, y durante mucho tiempo lo fue.

En septiembre de 1973, otra vez hubo que decidir deprisa qué cabía en una maleta. Volvió a Francia, al mismo país de la primera vez, pero ya no era un niño al que vigilaba la policía. Ahora lo esperaba una universidad.

Decía que había tenido tres exilios y que el segundo fue el mejor. El segundo duró treinta y cuatro años. Casi todo el mundo lo llamaría de otra manera: vida.`, "<envolver> poner papel alrededor de algo · <la acuarela> pintura con agua · <perseguir> seguir a alguien para detenerlo · <el mástil> palo alto de un barco · <la cubierta> parte de arriba del barco, al aire libre · <el decano> jefe de una facultad · <vigilar> observar con atención"),
        Tenk("Teksten sier «dicen que» og «si es verdad» om portrettet av presidenten. Hvorfor? Og hva er vitsen i setningen om hans første utstilling?", "Opplysningen kommer fra én artikkel, og forfatteren vil ikke love at den stemmer. Vitsen er at bildet hang i masta mens tusener sto på kaia. De færreste malere får så mange tilskuere første gang."),
        Visste(`Roser Bru malte i over sytti år. Ifølge barnebarnet finnes det ikke et eneste bilde av krigen i Spania blant alt hun laget, og heller ikke av skipet. Hun snakket aldri om krigen hjemme. Det er også en måte å fortelle på, og i kapittel 6 møter du bildene hennes igjen.`),
        `### Tre måter å gjengi en erindring på

Når du skriver om noen som husker, må leseren kunne se hva som er personens ord, hva som er sikkert, og hva som er dine tanker. På spansk gjør du det med få ord.`,
        { tab: [["Hva det er", "Slik skriver du", "Eksempel"], ["personens ord", "<decía que>, <recordaba que> + fortid", "<Decía que había tenido tres exilios.>"], ["sikkert", "indefinido, med dato", "<En 1947 pidió la nacionalidad chilena.>"], ["fortalt av andre", "<dicen que>, <según>", "<Dicen que ayudó a pintar el retrato.>"], ["din egen tanke", "<tal vez>, <se podría pensar que>", "<Tal vez ya sabía lo que quería ser.>"]], t: "Bruk alle fire i samme tekst, så stoler leseren på deg." },
        Eks("Gjør om til indirekte tale i fortid: «He tenido tres exilios. El segundo fue el mejor. No quiero otro.» (Det siste er funnet på.)", "<He tenido> ligger bak i tid, altså pluscuamperfecto: <Dijo que había tenido tres exilios>.", "<Fue> kan stå, eller bli <había sido>: <que el segundo había sido el mejor>.", "<Quiero> blir imperfecto: <y que no quería otro>.", "<Dijo que había tenido tres exilios, que el segundo había sido el mejor y que no quería otro.> Pass på <que> hver gang."),
        `### Test deg selv

Blandet fra hele kapittelet, uten hjelp om hvilken regel som gjelder.`
      ], oppg: [
        O(1, "Sant, usant eller ikke sagt i teksten om Balmes? a) Faren ville at han skulle bli maler. b) Han var tolv år på båten. c) Kona var også maler. d) Han var lykkelig i Frankrike etter 1973.", "a) Usant, faren ville ha en musiker. b) Sant. c) Sant. d) Ikke sagt. Der står det bare at et universitet ventet på ham."),
        OS(2, "Sett verbet i riktig form.", "Su padre quería que (ser) músico. | Cuando llegó a Chile, ya (pintar) muchas acuarelas. | Los militares prohibieron que la gente (reunirse). | Si no (haber) golpe, no habría vuelto a Francia. | Cada jueves, las madres (caminar) alrededor de la pirámide.", "fuera | había pintado | se reuniera | hubiera habido | caminaban"),
        O(3, "Ett ord i hver setning tar parti. Finn det, og skriv en nøytral setning. a) <En 1939 los nacionales salvaron Madrid.> b) <Los gusanos abandonaron la isla en 1980.> c) <Las locas de la plaza pedían información.>", "a) <nacionales> og <salvaron>: <En 1939 las tropas de Franco entraron en Madrid.> b) <gusanos>: <Unas 125 000 personas salieron de la isla en 1980.> c) <locas>: <Las Madres de Plaza de Mayo pedían información.>"),
        ON(3, "Skriv på spansk:", "Faren ville at han skulle spille piano. | De var redde for at noen skulle høre dem. | Han sa at han hadde hatt tre eksil. | Hun lovet at hun skulle skrive hver uke.", "Su padre quería que tocara el piano. | Tenían miedo de que alguien los oyera. | Dijo que había tenido tres exilios. | Prometió que escribiría cada semana. / Prometió que escribiría todas las semanas."),
        O(4, "<En la frontera, una familia puede llevar una sola cosa grande. Discuten: la máquina de coser o la caja de fotos. Escribe la discusión en seis réplicas. Cada uno tiene que dar una razón buena.>", "For eksempel: <–La máquina. Con ella comemos. –Sin las fotos, dentro de veinte años nadie sabrá cómo era tu madre. –Si no comemos, dentro de veinte años no habrá nadie. –Con una máquina serás costurera en cualquier sitio. Con las fotos serás de alguna parte. –Coge las fotos, pero sin la caja. –¿Y dónde las meto? –En la máquina. Hay un cajón para los hilos.>"),
        W(5, "<Escribe unas 200 palabras: compara dos momentos de este capítulo en los que alguien tuvo que irse o alguien desapareció. ¿En qué se parecen? ¿En qué no? Usa nombres, fechas y por lo menos una fuente.>", "<En febrero de 1939, casi medio millón de personas cruzó a pie la frontera francesa. Treinta y cuatro años después, miles de chilenos saltaron los muros de las embajadas de Santiago. Las dos huidas empiezan igual: un golpe contra un gobierno elegido y una lista con nombres. También se parecen en la maleta, que siempre es demasiado pequeña, y en la idea de que se trata de unos meses. Julián y el vecino de Amina son personajes inventados, pero los dos llevan algo inútil que no quieren soltar. Sin embargo, hay una diferencia importante. En 1939 nadie esperaba a los refugiados, y el primer techo de muchos fue la arena. En 1973 existía ya un derecho de asilo escrito, precisamente porque Europa había aprendido algo de la guerra anterior. El pintor José Balmes vivió las dos cosas. Según él, su tercer exilio fue mucho mejor que el primero, aunque fuera en el mismo país. No creo que los franceses de 1973 fueran mejores personas. Pienso que tenían mejores leyes, y que recordaban. Eso me parece una buena noticia, porque las leyes se pueden escribir y la memoria se puede entrenar.>")
      ] }
    ],
    sam: ["Skriv «En 1936 …» og fortsett i fem setninger. Har du brukt tre fortider og ingen skjellsord?", "Forklar en venn hvorfor amnestiloven i Spania både roses og kritiseres.", "Si høyt: <exigían que les dijeran>, <tenían miedo de que volviera>, <prohibió que hubiera>. Hvilket verb utløser hva?", "Hva gjør du når to kilder har hvert sitt tall?", "Finn et nøytralt ord for <los rojos>, <los nacionales> og <los gusanos>.", "Skriv første setning i et essay uten å nevne temaet."],
    samf: F.svg(640, 330, `<rect x="2" y="2" width="636" height="326" rx="10" fill="none" stroke="var(--ink)" stroke-width="2"/>${[["España", "1936 golpe", "1939 dictadura", "1975 muere Franco", "1978 Constitución"], ["Chile", "1970 Allende", "1973 golpe", "1988 plebiscito", "1990 democracia"], ["Argentina", "1976 golpe", "1977 las Madres", "1983 elecciones", "1985 condenas"], ["Cuba", "1959 Revolución", "1962 embargo", "1965 partido único", "1980 Mariel"]].map(([h, ...l], i) => { const x = 22 + (i % 2) * 304, y = 22 + Math.floor(i / 2) * 148; return `<rect x="${x}" y="${y}" width="292" height="138" rx="8" fill="${["#b3541e", "#0a6a84", "#2f6b46", "#7a3d6b"][i]}" fill-opacity=".13"/><text x="${x + 14}" y="${y + 28}" font-size="21" font-weight="800" fill="var(--ink)">${h}</text>${l.map((t, j) => `<text x="${x + 14}" y="${y + 54 + j * 24}" font-size="18" fill="var(--ink)">${t}</text>`).join("")}`; }).join("")}`, { alt: "Fire felt med årstall for Spania, Chile, Argentina og Cuba", maks: 640 })
  }]);
}];
