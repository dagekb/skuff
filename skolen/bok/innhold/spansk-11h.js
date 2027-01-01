/* Spansk 11, kapittel 7: Den spansktalende verden (uke 7, 10. til 14. august). 7H er løsningen på tråden. */
BOKER["spansk-11"].mer = [...(BOKER["spansk-11"].mer || []), () => {
  const V = BOKER["spansk-11"].verktoy(), { ut, q, gloser, boy, Sam, nota, oppslag, tid, les, O, OS, ON, W, Feil, Regel, Tenk, Snakk, Visste, Gjor, Eks, B } = V;
  const VERK = (id, t, maks = 380) => ({ f: F.kunstverk(id, { tittel: true, maks }), t });
  return ut([{
    navn: "Den spansktalende verden", laer: ["å snakke om tjue land uten å gjøre dem til ett", "å forklare hvorfor Spania har flere språk enn spansk", "å fortelle om folkene som var der før 1492, og som er der ennå", "å beskrive en fest og si hva den betyr for dem som feirer", "å anmelde en film uten å røpe slutten", "å beskrive, tolke og oppleve et kunstverk"],
    inn: [`Siste uke. På tavla henger et skjema for bussen til Toro, og under det har noen skrevet «gafas!!!» med tre utropstegn. Det er Amparo.

La Hoja skal komme med ett nummer til. Det skal handle om stedene de kommer fra, og alle har fått samme beskjed av Amina: Ikke skriv det som står i en brosjyre. Skriv det en som bor der, ville nikket til.

Det er en god regel for dette kapitlet også. Et land er ikke en flaggfarge og en rett med ris.`, { tab: [["I stedet for", "Skriv"], ["<Los españoles son alegres.>", "<En mi calle la gente cena fuera en verano.>"], ["<En México comen picante.>", "<Mi abuela pone tres chiles; mi hermana, ninguno.>"], ["<Es un país pobre.>", "<Muchos jóvenes de mi pueblo trabajan fuera.>"]], t: "Det som står til høyre, er mindre og derfor sannere." }],
    del: [
      { navn: "Ett språk, mange land", ferd: ["es11-hispano"], km: "KM12624 KM12623", antall: 1, inn: [
        gloser("hispano"),
        `Spansk er offisielt språk i tjue selvstendige land, og på Puerto Rico, som hører til USA. Rundt 520 millioner mennesker har det som morsmål (Instituto Cervantes, 2026). Mindre enn én av ti av dem bor i Spania.`,
        { tab: [["Hvor", "Land"], ["Europa", "España"], ["Nord- og Mellom-Amerika", "México, Guatemala, Honduras, El Salvador, Nicaragua, Costa Rica, Panamá"], ["Karibia", "Cuba, República Dominicana (+ Puerto Rico)"], ["Sør-Amerika", "Colombia, Venezuela, Ecuador, Perú, Bolivia, Paraguay, Chile, Argentina, Uruguay"], ["Afrika", "Guinea Ecuatorial"]], t: "Tell etter: 1 + 7 + 2 + 9 + 1 = 20." },
        B("es-mapasur", { maks: 430 }, "Kartet er ikke opp ned. Jorda har ingen side som er opp, og i 1943 tegnet den uruguayanske kunstneren Joaquín Torres García Sør-Amerika slik."),
        `### Hvem får ordet «du»?

Det er «du» og «dere» som skiller landene mest. Du kjenner formene fra 1A. Her er de samlet, så du kan se hvor lite som egentlig er forskjellig.`,
        { tab: [["", "<ser>", "<tener>", "<vivir>"], ["<tú>", "eres", "tienes", "vives"], ["<vos>", "sos", "tenés", "vivís"], ["<vosotros>", "sois", "tenéis", "vivís"], ["<ustedes>", "son", "tienen", "viven"]], t: "<Vos> er vanlig blant annet i Argentina, Uruguay og store deler av Mellom-Amerika. <Vosotros> brukes i det meste av Spania." },
        { tab: [["", "buss", "T-skjorte", "popkorn", "kult"], ["Spania", "autobús", "camiseta", "palomitas", "guay"], ["Mexico", "camión", "playera", "palomitas", "chido"], ["Argentina", "colectivo", "remera", "pochoclo", "copado"], ["Colombia", "bus", "camiseta", "crispetas", "chévere"]] },
        les("El país que nadie encuentra en el mapa", "Beltrán i siste nummer av La Hoja", `Mi país cabe en Galicia. Una parte está en el continente africano y la otra son islas. La ciudad de Malabo está en una isla, Bioko, y delante tiene un volcán que casi siempre está escondido entre las nubes. Cuando se ve entero, la gente lo comenta como si fuera una noticia.

En mi casa se habla fang. En la escuela, español. En el mercado, muchas veces, un inglés que los ingleses no entienden. El francés también es oficial, y el portugués. Cuando alguien me pregunta cuál es «mi» lengua, no sé qué contestar. Es como preguntar cuál es mi pierna.

El español llegó con los colonos y se quedó cuando ellos se fueron, en 1968. Hay quien dice que por eso no es nuestro. Yo no lo veo así. Mi abuelo contaba chistes en español. Una lengua en la que tu abuelo ha contado chistes es tuya.

Somos casi dos millones. En el mapa de la clase, mi país estaba debajo de una chincheta. He quitado la chincheta.`, "<caber en> få plass i · <escondido> gjemt · <el colono> kolonisten · <la pierna> beinet · <la chincheta> tegnestiften · <como si fuera> som om det var (VG2-form)"),
        `### Spanglish

I USA hadde 62 millioner mennesker latinamerikansk bakgrunn i folketellingen i 2020. Det er flere enn det bor i hele Colombia. Mange bytter språk midt i setningen: <Te llamo p'atrás> (jeg ringer deg tilbake) er bygd på det engelske *call back*. Noen rister på hodet. Språkforskere pleier heller å påpeke at man må kunne to språk godt for å veksle så raskt.

### Hvilken spansk skal du snakke?

Velg én, og hold deg til den når du snakker. Da blir verbene dine lettere å følge. Men forstå så mange du kan. Og når du står der med feil ord for «buss», finnes det en setning som virker i alle tjue landene:`,
        Sam([["Panadera", "¡Buenos días! ¿Qué te pongo?"], ["Jonas", "Una barra, por favor. Bueno, no. Un … ¿cómo se dice aquí?"], ["Panadera", "¿Esto? Bollo."], ["Jonas", "Pues dos bollos."], ["Panadera", "¿Y cómo se dice en noruego?"], ["Jonas", "«Bolle»."], ["Panadera", "¡Anda! Entonces ya hablo noruego."]], ["God morgen! Hva skal det være?", "En loff, takk. Vel, nei. En … hva heter det her?", "Dette? Bollo.", "Da tar jeg to bollos.", "Og hva heter det på norsk?", "«Bolle».", "Nei, se der! Da snakker jeg jo norsk."], "Bakeriet, tirsdag 11. august. Ikke et ord på engelsk."),
        Eks("Skriv setningen <¿Tienes tiempo? Ven aquí, que te enseño una camiseta guay.> slik Thiago ville sagt den.", "<Tienes> blir <tenés>, og <ven> blir <vení>.", "<Aquí> blir oftest <acá>, <enseño> blir <muestro>, <camiseta> blir <remera>, og <guay> blir <copada>.", "<¿Tenés tiempo? Vení acá, que te muestro una remera copada.>"),
        Feil("Mange skriver <en Sudamérica hablan español> og <los Estados Unidos es grande>.", "I Brasil snakker man portugisisk, og det bor nesten halvparten av folk i Sør-Amerika. Skriv <en la mayoría de los países de Sudamérica>. Og <Estados Unidos **es** grande> (uten artikkel) eller <**los** Estados Unidos **son** grandes>."),
        Tenk("Beltrán skriver <Una lengua en la que tu abuelo ha contado chistes es tuya>. Hva slags argument er dette, og hvem svarer han?", "Han svarer dem som mener at språket er kolonistenes. Argumentet er ikke historisk, men personlig: Et språk tilhører dem som lever i det. Man kan være uenig, men det er vanskelig å si til ham at bestefaren tok feil språk."),
        Snakk("Velg hvert deres land i tabellen. Dere har fem minutter med et atlas eller nettet til å finne tre ting som *ikke* er mat, dans eller fotball. Fortell dem med presens og minst ett <muchos> eller <en algunas zonas>.")
      ], oppg: [
        OS(1, "Hvilket land kommer de fra?", "Viajo en colectivo. | Esta playera está chida. | ¿Queréis palomitas? | Compré crispetas en el cine.", "#Argentina | #Mexico | #Spania | #Colombia"),
        OS(2, "Skriv setningen med <ustedes> i stedet for <vosotros>.", "¿Tenéis hambre? | ¿Dónde vivís? | Sois muy amables. | ¿Os gusta?", "¿Tienen hambre? | ¿Dónde viven? | Son muy amables. | ¿Les gusta?"),
        ON(3, "Skriv på spansk:", "Rundt 520 millioner mennesker har spansk som morsmål. | I landet mitt snakkes det to språk. | Colombia grenser til Peru. | Hva heter dette her?", "Unos 520 millones de personas tienen el español como lengua materna. | En mi país se hablan dos lenguas. | Colombia limita con Perú. | ¿Cómo se dice esto aquí? / ¿Cómo se llama esto aquí?"),
        O(4, "Hva vil et kart med sør øverst få leseren til å oppdage? Nevn to ting.", "For eksempel: at «opp» er noe noen har bestemt, og at vi er vant til å se Europa øverst og i midten. Og at man ser på et kjent kontinent på nytt: Man må lete, og da legger man merke til formen, avstandene og hvem som er naboer."),
        W(5, "<Presenta un país o un territorio donde se habla español a alguien que solo conoce los tópicos. No uses las palabras «playa», «fiesta», «fútbol» ni «comida».> (130–150 palabras)", "<Uruguay tiene menos habitantes que Noruega y más vacas que personas: más de tres por cada una. Muchas personas piensan que es una provincia de Argentina. No lo digas allí. Limita también con Brasil, y en el norte hay familias que empiezan una frase en español y la terminan en portugués. Más de un tercio de la población vive en Montevideo, una ciudad larga que mira a un río tan ancho que parece el mar. Los uruguayos discuten sobre si es río o mar. En la calle se ve a gente con un termo debajo del brazo, no porque vaya de excursión, sino porque va a comprar el pan. Dentro llevan agua caliente para el mate. Es un país bastante laico: en el calendario, la Semana Santa se llama Semana de Turismo. Me gusta que un país cambie los nombres con tanta calma.>")
      ] },
      { navn: "Regioner og språk i Spania", ferd: ["es11-regiones"], km: "KM12624 KM12621", antall: 1, inn: [
        gloser("regioner"),
        { f: F.kart("europa", { farg: { ES: "oransje" }, utsnitt: [35.2, -10, 44.4, 4.6], punkt: [["Santiago", 42.9, -8.5], ["Bilbao", 43.3, -2.9], ["Barcelona", 41.4, 2.2], ["Madrid", 40.4, -3.7], ["Salamanca", 41, -5.7], ["Valencia", 39.5, -.4], ["Sevilla", 37.4, -6]], alt: "Kart over Spania med sju byer" }), t: "Kanariøyene, Ceuta og Melilla er utenfor utsnittet." },
        `Spania er delt i 17 selvstyrte regioner, <comunidades autónomas>. I tillegg kommer byene Ceuta og Melilla i Nord-Afrika. Hver region har eget parlament og egen regjering, og de bestemmer blant annet over skoler og sykehus. Staten har forsvaret og utenrikspolitikken.

Slik har det ikke alltid vært. Under diktaturet til general Franco (1939–1975) ble alt styrt fra Madrid, og katalansk, galisisk og baskisk ble holdt ute av skole, offentlige kontorer og det meste av mediene. Folk fortsatte å snakke dem hjemme. Grunnloven fra **1978** ga regionene selvstyre og språkene en plass igjen.`,
        { tab: [["Språk", "Hvor", "«Velkommen»"], ["katalansk / valenciansk", "Katalonia, Balearene, Valencia", "Benvinguts!"], ["galisisk", "Galicia", "Benvidos!"], ["baskisk", "Baskerland, deler av Navarra", "Ongi etorri!"], ["aranesisk", "Arandalen i Katalonia", "–"]], t: "Hilsenene på katalansk og galisisk kjenner du igjen. Det gjør du ikke med den baskiske. Baskisk er ikke i slekt med noe annet kjent språk." },
        les("Cuatro postales", "La Hoja ba fire tidligere beboere skrive et postkort hjemmefra. De skulle ikke nevne flamenco.", `**Galicia.** Aquí la lluvia tiene muchos nombres, porque hay muchas lluvias. La mejor es la que no se ve: sales a comprar el pan y vuelves mojada. Mi abuela me habla en gallego y yo le contesto en castellano. Ninguna de las dos se ha dado cuenta. Uxía

**Aragón.** En mi pueblo vivimos treinta y una personas. El panadero viene los martes y los viernes, y toca la bocina. En invierno, desde mi ventana, se ve la nieve, dos tejados con humo y nada más. Dicen que esto está vacío. Está lleno de silencio. Jorge

**País Vasco.** En clase todo era en euskera, menos las peleas. Mi padre llegó de Extremadura y no lo hablaba. Lo aprendió con cuarenta y seis años, con mis libros de primero. Todavía dice «gato» cuando quiere decir «sal». Nerea

**Murcia.** Aquí vivimos mirando al cielo, pero al revés que los gallegos: para pedirle agua. Se cultivan limones, lechugas y tomates que comen ustedes en Oslo en enero. Piénsenlo la próxima vez que abran la nevera. Paco`, "<mojado> våt · <el castellano> spansk (kastiljansk) · <tocar la bocina> tute · <el tejado> taket · <la pelea> krangelen · <al revés que> motsatt av · <cultivar> dyrke · <la lechuga> salaten"),
        `På baskisk heter salt <gatz> og katt <katu>, så faren til Nerea er unnskyldt.

Mange i de tospråklige regionene sier <castellano> og ikke <español> når de mener spansk. Da sier de samtidig at katalansk, galisisk og baskisk også er spanske språk. Begge ordene er riktige, og begge blir brukt i hele den spansktalende verden.

### Hvor mye skal en region bestemme?

Det er folk i Spania dypt uenige om. Noen vil ha mer selvstyre, noen vil ha egen stat, noen synes det er bra som det er, og noen mener at staten burde bestemme mer. I 2017 holdt regionstyret i Katalonia en folkeavstemning om løsrivelse, som forfatningsdomstolen på forhånd hadde stanset. Politiet grep inn ved flere valglokaler, og flere av lederne ble senere dømt og deretter benådet. Uenigheten går ikke bare mellom Katalonia og Madrid. Den går også gjennom Katalonia, og noen ganger tvers over et middagsbord.`,
        les("La cena de los Puig", "Tekst av Mercè, tidligere beboer. Familien er oppdiktet, samtalen er det ikke helt.", `En mi casa somos cuatro y tenemos cinco opiniones.

Mi madre votó en 2017 con un paraguas y una bolsa de magdalenas, por si la cola era larga. Quiere un Estado catalán. «No es contra nadie», dice. «Es que quiero decidir aquí lo que pasa aquí.»

Mi padre no fue. Dice que una votación tiene que ser legal para valer, y que él se siente catalán y español, las dos cosas, como quien tiene dos manos.

Mi hermano cree que todo eso les conviene a los políticos, porque así nadie habla del precio de los alquileres.

Yo cambio de opinión según quién esté friendo las croquetas. Me molesta que en la tele digan «los catalanes quieren». ¿Cuáles? En esta mesa no nos ponemos de acuerdo ni sobre la sal.

Al final, mi abuela dice siempre lo mismo, en catalán: «Mengeu, que es refreda». Comed, que se enfría. Es lo único que se aprueba por unanimidad.`, "<la votación> avstemningen · <valer> gjelde · <convenir a> være praktisk for · <freír> steke · <la croqueta> kroketten · <ponerse de acuerdo> bli enige · <por unanimidad> enstemmig"),
        Regel("Slipp «alle»", "Når du skriver om en region eller et land, bytt ut <los andaluces son …> med <muchos andaluces …>, <en algunas zonas …>, <suele hacer frío> eller <según una encuesta …>. Det er høfligere, og det er riktigere."),
        Eks("Rett opp setningen: <En el norte de España llueve siempre y los vascos hablan euskera.>", "<Siempre> stemmer ikke: <En el norte de España **suele llover** más que en el sur.>", "«Baskerne» er ikke én gruppe. Mange snakker bare spansk: <**Muchos** vascos hablan euskera, y casi todos hablan castellano.>"),
        Feil("Mange skriver <hablan catalán, un dialecto del español> og <la Constitución del 1978>.", "Katalansk er et **eget språk**, utviklet fra latin ved siden av spansk. Og årstall får bare <de>: <la Constitución **de** 1978>."),
        Tenk("Mercè skriver <Me molesta que en la tele digan «los catalanes quieren». ¿Cuáles?> Hvorfor er spørsmålet hennes så godt?", "Fordi det viser at «katalanerne» ikke er én person med én mening. Hun har nettopp beskrevet fire katalanere med ulike syn rundt ett bord. Det samme spørsmålet kan stilles hver gang noen skriver «nordmenn mener»."),
        Snakk("Fire roller rundt et middagsbord: én vil ha mer selvstyre, én mindre, én er lei av hele saken, og én vil bare at folk skal spise. Dere har lov til å være uenige, men ingen får si noe uten først å gjenta det forrige person mente: <Tú dices que … Yo, en cambio, …>")
      ], oppg: [
        OS(1, "<¿Qué lengua se habla también en …?>", "Galicia | Bilbao | Barcelona | Valencia", "el gallego | el euskera | el catalán | el valenciano"),
        OS(2, "<¿Verdadero o falso? Corrige las falsas.>", "España tiene diecisiete comunidades autónomas. | El euskera viene del latín. | La Constitución es de 1975. | Ceuta está en África.", "Verdadero. | Falso. No viene de ninguna otra lengua conocida. | Falso. Es de 1978. | Verdadero."),
        ON(3, "Skriv på spansk, uten å si «alle»:", "I innlandet pleier det å være kaldt om vinteren. | Mange i Galicia snakker to språk. | Regionen har eget parlament. | Ikke alle er enige.", "En el interior suele hacer frío en invierno. | Muchas personas en Galicia hablan dos lenguas. / Muchos gallegos hablan dos lenguas. | La comunidad autónoma tiene su propio parlamento. | No todos están de acuerdo."),
        O(3, "Hvem av de fire postkortskriverne har et problem med a) for mye vann, b) for lite vann, c) for lite folk? Hva skriver den fjerde egentlig om?", "a) Uxía i Galicia (hun klager ikke så mye). b) Paco i Murcia. c) Jorge i Aragón, men han er ikke enig i at det er et problem. Nerea skriver om en far som lærte seg et nytt språk som voksen for å høre til."),
        O(4, "Finn de fem meningene i <La cena de los Puig>. Er teksten nøytral? Begrunn.", "Moren vil ha egen stat. Faren mener at avstemningen måtte være lovlig, og føler seg både katalansk og spansk. Broren mener at saken passer politikerne. Mercè skifter mening. Bestemoren vil at de skal spise. Teksten tar ikke stilling i hovedspørsmålet, men den har en mening: at ingen kan snakke på vegne av «katalanerne»."),
        W(5, "<Escribe una postal larga desde tu región, sin nombrar el tópico más conocido. Incluye el tiempo, una costumbre pequeña, una lengua o un dialecto y algo que la gente de fuera no entiende.> (110–130 palabras)", "<Querida Uxía: Te escribo desde Finnmark, donde el sol se fue el 25 de noviembre sin despedirse. No es de noche: es azul. En la tienda los carteles están en tres lenguas, noruego, sami y kven, y las señoras hablan en una cuarta, que es el silencio. Mi vecino me saludó ayer con la cabeza. Aquí eso es una conversación. La gente de fuera cree que nos aburrimos. No nos aburrimos. Esperamos, que es distinto. Esperamos el barco, la nieve buena, al hijo que estudia en el sur. Cuando vuelva el sol, en enero, comeremos bollos en la calle a cinco bajo cero y estaremos contentísimos durante los cuatro minutos que dura. Ven cuando quieras. Trae bollos. Un abrazo, Elle>")
      ] },
      { navn: "Før og etter 1492", ferd: ["es11-civilizaciones"], km: "KM12624 KM12621", antall: 1, inn: [
        gloser("kulturer"),
        `«De oppdaget Amerika» er en underlig setning. Det bodde titalls millioner mennesker der. De visste hvor de var.

Tre av folkene er særlig kjent, og de blandes ofte sammen. De levde på ulike steder og for en stor del til ulik tid.`,
        { tab: [["Folk", "Hvor", "Storhetstid", "Kjent for"], ["mayaene", "Guatemala, Yucatán", "ca. 250–900", "skrift, tallet null, astronomi"], ["mexica", "sentrale Mexico", "1325–1521", "byen i innsjøen"], ["inkaene", "Andesfjellene", "ca. 1438–1533", "veier, terrasser, quipu"]], t: "«Aztekerne» er et navn de fikk senere. Selv kalte de seg mexica, og det er derfor landet heter Mexico." },
        VERK("mayaskaal", "Mayaene drakk kakao av slike kar. Den var skummende og ikke søt.", 300),
        `### Mayaene: aldri ett rike

De hadde titalls bystater som handlet, giftet seg og kriget med hverandre. De skrev med tegn som forskere først fra 1950-årene og framover lærte å lese ordentlig. Rundt år 900 ble mange av byene i sør forlatt, blant annet etter tørke og krig. Folket forsvant ikke. Det er millioner av mayaer i dag.`,
        les("Mi abuela no es una ruina", "Ixchel i siste nummer av La Hoja", `Cuando digo que soy maya, hay gente que me contesta: «¡Pero si desaparecieron!». Me toco el brazo, por si acaso. Sigo aquí.

Cada verano llegan a mi país autobuses llenos de personas que quieren ver pirámides. Las pirámides son impresionantes. Pero las piedras no hablan. Mi abuela sí. Vive a dos horas del templo más famoso de la zona, habla k'iche', teje, discute por teléfono y tiene cuenta en una red social, que usa para vender huipiles y opinar.

Cada huipil lleva el dibujo de su pueblo. Quien sabe leerlo sabe de dónde viene una mujer antes de que ella diga una palabra. Es una escritura. Nadie la descifró en una universidad, porque nunca estuvo perdida.

De niña me daba vergüenza que mi mamá hablara k'iche' en la parada del bus. Ahora lo estudio en Salamanca, a ocho mil kilómetros. Tuve que venir hasta aquí para que alguien me dijera que mi lengua era interesante.

No me molesta que vengan a ver ruinas. Me gustaría que, al bajar del autobús, preguntaran también por los vivos.`, "<por si acaso> for sikkerhets skyld · <el huipil> den vevde blusen · <descifrar> tyde · <la red social> det sosiale mediet · <de niña> da jeg var liten · <que preguntaran> at de spurte (VG2-form) · <los vivos> de levende"),
        `### Mexica: byen i vannet`,
        B("es-tenochtitlan", { maks: 560 }, "Tenochtitlan, slik byen kan ha sett ut omkring 1500. Den var trolig større enn de fleste byene i Europa."),
        les("La ciudad del lago", "Kort fagtekst. Se hvor mange verb som står i passiv.", `Tenochtitlan fue fundada hacia 1325 en una isla. Como había poca tierra, los habitantes construyeron huertos en el agua: las chinampas. Allí cultivaban maíz, tomates, chiles y flores. La ciudad estaba unida a la orilla por caminos con puentes, que se podían quitar si llegaba el enemigo.

El mercado de Tlatelolco era visitado cada día por miles de personas. Se vendían plumas, sal, cuchillos de obsidiana y cacao, que también servía como dinero. El imperio era poderoso y tenía enemigos: los pueblos conquistados tenían que pagar tributos, y muchos prisioneros eran sacrificados.

En 1519 llegó Hernán Cortés con unos quinientos hombres. Dos años después la ciudad fue destruida. ¿Cómo fue posible? No lo hicieron quinientos hombres solos. Con ellos luchaban decenas de miles de guerreros de Tlaxcala y de otros pueblos que no querían seguir pagando. Además, la viruela había matado a muchísima gente.

Hoy, debajo de Ciudad de México, se encuentran todavía templos cuando se hace una obra en la calle o en el metro.`, "<fundar> grunnlegge · <la orilla> bredden · <la pluma> fjæra · <la obsidiana> obsidian (vulkansk glass) · <el prisionero> fangen · <sacrificar> ofre · <luchar> kjempe · <la obra> byggearbeidet"),
        VERK("chalchiuhtlicue", "Vanngudinnen. En by på en innsjø hadde god grunn til å holde seg inne med henne.", 300),
        `### Passiv

I fagtekster står det ofte <ser> + partisipp. Partisippet bøyes som et adjektiv: <La ciudad **fue destruida**. Los templos **fueron destruidos**.> Med <por> sier du hvem som gjorde det. I vanlig tale bruker folk heller <se>: <**Se destruyó** la ciudad.>

### Inkaene: et regneark av snor`,
        B("es-quipu", { maks: 520 }, "Enerne står nederst, tierne over og hundrerne øverst. En tom plass betyr null."),
        `Inkariket strakte seg langs Andesfjellene, over det som i dag er seks land. De hadde mer enn 30 000 kilometer vei, budbringere i stafett og lagre med mat langs veien. De hadde ikke hjul på veiene, ikke hester og ikke alfabet. Regnskapet ble ført i <quipus>, snorer med knuter. Da Francisco Pizarro kom i 1532, var riket svekket av borgerkrig og av koppene, som hadde spredt seg foran spanjolene.`,
        VERK("inkatunika", "En tunika fra inkatida. Rutemønsteret kan ha vært en slags uniform.", 300),
        `### Hvem forteller?

Det finnes spanske kilder, og det finnes kilder på náhuatl, skrevet ned i tiårene etter. De sier ikke det samme. Spanske prester, blant dem Bartolomé de las Casas, protesterte høylytt mot behandlingen av urfolkene mens det pågikk. Andre forsvarte den. Spør alltid: Hvem skrev dette, når, og for hvem?

Og avslutt gjerne i presens. Mer enn halvannen million snakker náhuatl, og millioner snakker quechua og mayaspråk. Du bruker selv ord derfra: <chocolate, tomate, aguacate> og <chicle> kommer fra náhuatl, <papa, cóndor> og <pampa> fra quechua.`,
        Eks("Gjør om til passiv: <Los incas construyeron la ciudad.>", "Det som ble bygd, blir subjekt: <La ciudad …>", "<Ser> i riktig tid + partisipp i samsvar: <… **fue construida** …>", "Hvem: <… **por los incas**.>"),
        Feil("Mange skriver <los mayas eran muy inteligentes> og <los templos fue construido>.", "Det første er sagt om alle folk og sier ingenting. Skriv hva de *gjorde*: <calcularon el año solar con gran precisión>. Det andre må samsvare: <los templos **fueron construidos**>."),
        Visste("En ny by i innsjøen er umulig i dag, for innsjøen er nesten borte. Den ble tappet ut over flere hundre år. Mexico by står derfor på gammel sjøbunn, og noen strøk synker mange centimeter i året."),
        Tenk("Ixchel skriver <Nadie la descifró en una universidad, porque nunca estuvo perdida>. Hva er det hun snur på hodet?", "Ideen om at kunnskap først finnes når forskere har funnet den. Mønstrene i vevingen er et tegnspråk som kvinnene alltid har kunnet lese. At andre ikke visste det, betyr ikke at det var glemt."),
        Snakk("Museet har plass til én gjenstand fra dette delkapitlet og én fra i dag. Gruppa må bli enige om hvilke, og hva som skal stå på skiltet (høyst tretti ord, på spansk). Ordet <misterioso> er forbudt.")
      ], oppg: [
        OS(1, "<¿Mayas, mexicas o incas?>", "Usaban quipus. | Vivían en una ciudad en un lago. | Escribían con signos y usaban el cero. | Tenían terrazas en los Andes.", "#inkaene | #mexica | #mayaene | #inkaene"),
        OS(2, "Gjør om til passiv.", "Los mexicas fundaron la ciudad. | Cortés destruyó los templos. | Una familia encontró la escultura. | Los incas construyeron los caminos.", "La ciudad fue fundada por los mexicas. | Los templos fueron destruidos por Cortés. | La escultura fue encontrada por una familia. | Los caminos fueron construidos por los incas."),
        O(3, "Les <quipu>-en: På en snor er det tre knuter øverst, ingen i midten og fem nederst. Hvilket tall er det? Hvordan ville 240 sett ut?", "305: tre hundrere, ingen tiere, fem enere. 240: to knuter øverst, fire i midten og tomt nederst."),
        O(3, "<Explica con tres causas por qué cayó Tenochtitlan. Usa «porque», «además» y «por eso».>", "For eksempel: <Tenochtitlan cayó porque muchos pueblos indígenas lucharon al lado de los españoles. Además, la viruela había matado a una gran parte de la población. Por eso la ciudad no pudo resistir el ataque de 1521.>"),
        O(4, "Finn to steder i «La ciudad del lago» der forfatteren sier noe ubehagelig om mexica, og to der hen gjør det om spanjolene. Er teksten balansert?", "Mexica: De krevde skatt av erobrede folk, og mange fanger ble ofret. Spanjolene: De ødela byen, og de sto ikke alene bak seieren slik det ofte er blitt fortalt. Teksten prøver å vise flere årsaker uten å unnskylde noen. Et argument mot: Den sier ikke mye om hvordan det gikk med folkene etterpå."),
        W(5, "<Escribe el texto de una guía de museo para uno de los objetos de este capítulo. Empieza con una pregunta, cuenta quién lo usaba y termina en el presente.> (130–150 palabras)", "<¿Cuántas llamas caben en una cuerda? En esta, cuatrocientas doce. Lo que ve usted no es un collar ni una fregona, aunque más de un visitante lo ha pensado. Es un quipu. Fue hecho hace unos quinientos años por un especialista que había estudiado para esto igual que un contable de hoy. Cada cuerda cuenta algo: animales, mantas, personas. Cada nudo es un número y su posición lo cambia todo. Cuando un mensajero llegaba corriendo desde las montañas, no llevaba una carta. Llevaba esto. Muchos quipus fueron destruidos después de la conquista. Se conservan algo más de mil, y de algunos todavía no sabemos si cuentan números o historias. Mire bien los nudos. Alguien los hizo con las manos, comprobó el resultado y, seguramente, lo volvió a comprobar. En algunos pueblos de Perú todavía se guarda un quipu como se guarda la foto de un abuelo.>")
      ] },
      { navn: "Høytider og tro", ferd: ["es11-fiestas"], km: "KM12624 KM12620", antall: [1, 1, 1, 1, 0], inn: [
        gloser("fester"),
        `En høytid kan være tro, familie, identitet eller bare en fridag. Som regel er den alt sammen på én gang, og det varierer fra person til person rundt samme bord. Derfor er dette et bedre spørsmål enn «hva feirer dere?»: <¿Qué significa esta fiesta **para ti**?>`,
        B("es-muertos", { navn: true, maks: 560 }, "<La ofrenda>, alteret til de døde. Alt som står der, er valgt fordi *de* likte det."),
        les("Pan para los que no están", "Mateo i siste nummer av La Hoja", `El 1 de noviembre mi abuela se levanta a las cinco y hace pan. Hace demasiado. Siempre hace demasiado, y siempre dice lo mismo: «Es que vienen muchos».

Los que vienen son mi abuelo, dos tías, un perro que se llamaba Ministro y un vecino sin familia. Ponemos sus fotos, velas y flores amarillas de cempasúchil, para que encuentren el camino. A mi abuelo le ponemos un café y el periódico. A Ministro, un zapato.

La gente de fuera piensa que es una fiesta triste o una fiesta de disfraces. No es ninguna de las dos. En mi casa se ríe y se llora, a veces en la misma frase. Contamos las historias de siempre y corregimos a quien se equivoca. Yo no conocí a mi abuelo. Pero sé cómo se enfadaba con la radio.

¿Creo que vienen de verdad? Mi abuela sí lo cree. Yo no lo sé. Lo que sé es que al día siguiente el pan está duro y el café está frío, y que mi abuela, cuando quita las fotos, les dice: «Hasta el año que viene. Pórtense bien».`, "<el cempasúchil> fløyelsblomsten · <para que encuentren> så de finner · <el disfraz> kostymet · <duro> hard · <pórtense bien> oppfør dere pent"),
        `Dødens dag, <el Día de Muertos>, er knyttet til de katolske helgedagene 1. og 2. november, men har også røtter i hvordan folk i Mexico minnes de døde fra før spanjolene kom. Det er typisk for mange fester i Amerika: Noe gammelt, noe som kom med kirken, og noe som er lagt til siden.`,
        { tab: [["Fest", "Hvor", "Når"], ["<Inti Raymi>, solfesten", "Cusco, Peru", "24. juni"], ["<Día de la Pachamama>, Moder jord", "Andesfjellene", "1. august"], ["<Carnaval de Oruro>", "Bolivia", "februar/mars"], ["<Virgen de Guadalupe>", "Mexico", "12. desember"], ["<Las Fallas>", "Valencia, Spania", "til 19. mars"]], t: "På Moder jords dag graver man et hull og gir jorda mat og drikke. Gjester får også." },
        les("Lo que se quema en Valencia", "Irene intervjuer en tidligere beboer fra Valencia på telefon", `**¿Qué es una falla?** Una escultura enorme, a veces más alta que una casa, llena de figuras que se ríen de todo: de los famosos, de la moda, de nosotros mismos. En marzo hay cientos en las calles.

**¿Y qué pasa después?** La noche del 19 las quemamos.

**¿Todas?** Casi. Cada año el público salva una figura grande y una pequeña, y se guardan en un museo.

**¿Cuánto tiempo se tarda en hacer una?** Casi un año.

**¿Y no te da pena?** Claro que me da pena. Mi padre es carpintero. Trabajó once meses en unas manos gigantes. Ardieron en cuatro minutos. Él estaba a mi lado con la cara roja por el fuego, y le pregunté lo mismo que tú. Me dijo: «Si se quedaran, nadie las miraría».`, "<quemar> brenne · <de nosotros mismos> av oss selv · <salvar> redde · <el carpintero> snekkeren · <arder> brenne · <si se quedaran> hvis de ble stående (VG2-form)"),
        `### Hvor religiøst er det?

Det kommer an på hvem du spør. I en spørreundersøkelse fra det spanske instituttet CIS i 2026 kalte 54 prosent seg katolikker, men bare 16 prosent sa at de praktiserte. Rundt 40 prosent var ateister, agnostikere eller likegyldige. Spania har også mange muslimer og protestanter. I Latin-Amerika er bildet sammensatt: Den katolske kirken står sterkt mange steder, og evangeliske kirker vokser.

Man kan godt bære en tung helgenfigur gjennom gatene i Sevilla i påskeuka uten å tro på Gud. Mange gjør det fordi faren deres gjorde det. Spør man dem om det er tro eller tradisjon, får man ofte et langt svar.

### Si noe fint

Mange ønsker lages med <que> + konjunktiv. Du kjenner mønsteret fra 3B.`,
        { tab: [["Når", "Spansk"], ["før maten", "<¡Que aproveche!>"], ["til en som er syk", "<¡Que te mejores!>"], ["før en fest", "<¡Que lo pases bien!>"], ["bursdag", "<¡Que cumplas muchos más!>"], ["når noen har mistet en de er glad i", "<Lo siento mucho. Te acompaño en el sentimiento.>"]], t: "Den siste er fast og høytidelig. En hånd på skulderen og <lo siento mucho> holder også." },
        `### Når tradisjoner blir omstridt

Særlig de med dyr. Tyrefekting er borte fra Kanariøyene og Katalonia, og i Colombia blir den forbudt i løpet av 2027. Andre steder har den fortsatt mange tilhengere, som kaller den kunst og viser til jobber og historie. Motstanderne sier at smerte ikke er kultur. Skal du skrive om det, få fram begge sider så godt at de selv ville kjent seg igjen, og si *så* hva du mener.`,
        Eks("Skriv tre setninger om en høytid du kjenner: hva folk gjør, hva det betyr for noen, og hva du selv synes.", "Hva man gjør: <**Se** encienden velas y **se** comen mandarinas.>", "Hva det betyr for noen: <Para mi abuela es una fiesta religiosa.>", "Din egen mening: <A mí me importa más que estemos todos juntos.> <Importar que> tar konjunktiv."),
        Feil("Mange skriver <celebramos a Navidad> og <en la Nochebuena es el 24>.", "<Celebramos **la** Navidad.> Ingen <a>, men artikkel. Og dagen er subjekt: <**La** Nochebuena es el 24 de diciembre.> Om kvelden: <**en** Nochebuena cenamos …>"),
        Tenk("Faren i Valencia sier <Si se quedaran, nadie las miraría>. Hva mener han? Passer det på noe du kjenner?", "At vi ser bedre på ting vi vet skal forsvinne. Det gjelder mye: siste skoledag, en solnedgang, en som skal flytte. Og motsatt: Det som alltid står der, slutter vi å legge merke til."),
        Snakk("Forklar 17. mai til en fra Mexico på to minutter, på spansk. Lytteren avbryter hver gang noe er uforståelig: <¿Por qué caminan los niños? ¿Contra quién?> Bytt og ta julaften eller id.")
      ], oppg: [
        OS(1, "Hva sier du?", "Alguien empieza a comer. | Tu amigo tiene fiebre. | Tu prima va a un concierto. | Ha muerto el abuelo de un compañero.", "¡Que aproveche! | ¡Que te mejores! | ¡Que lo pases bien! | Lo siento mucho."),
        OS(2, "Sett verbet i riktig form.", "Ponemos flores para que los muertos (encontrar) el camino. | Ojalá (hacer) buen tiempo en la procesión. | Mi abuela quiere que (encender, nosotros) una vela. | Creo que la fiesta (empezar) a las ocho.", "encuentren | haga | encendamos | empieza"),
        ON(3, "Skriv på spansk:", "For meg er det først og fremst en familiefest. | Folk kler seg ut og går i tog. | Vi minnes dem som er døde. | Ikke alle som er med, er troende.", "Para mí es sobre todo una fiesta familiar. | La gente se disfraza y desfila. | Recordamos a los que han muerto. / Recordamos a los difuntos. | No todos los que participan son creyentes."),
        O(4, "Les tallene fra CIS. Hvor mange av dem som kaller seg katolikker, praktiserer? Regn i prosent, og forklar hvorfor ordet «katolikk» kan bety to ting.", "16 av 54 er omtrent 30 prosent, altså knapt én av tre. «Katolikk» kan bety at man tror og går i kirken, men også at man er døpt, hører til en kultur og vil ha bryllup og begravelse der."),
        W(4, "Skriv to korte avsnitt på spansk om tyrefekting: ett der du forklarer tilhengernes syn slik at de ville kjent seg igjen, og ett der du gjør det samme for motstanderne. Skriv ikke hva du selv mener.", "<Para sus defensores, la corrida es un arte con siglos de historia. Dicen que el toro vive cuatro años en libertad, mejor que muchos animales de granja, y que miles de familias trabajan en ese mundo. Para sus críticos, nada de eso justifica que un animal sufra delante de un público que ha pagado por verlo. Creen que una tradición puede ser antigua y, al mismo tiempo, un error.>"),
        W(5, "<Inventa una fiesta para un pueblo pequeño. ¿Qué se celebra, desde cuándo, qué se hace y qué discuten los vecinos cada año? Debe parecer verdad.> (130–150 palabras)", "<En Villasorda, el segundo sábado de febrero, se celebra la Noche del Error. Según la tradición, en 1754 el cura tocó las campanas a las tres de la mañana porque había leído mal el reloj. Todo el pueblo se levantó, desayunó y salió al campo. Cuando se dieron cuenta, ya estaban todos juntos en la plaza, con pan, en la oscuridad. Nadie quiso volver a la cama. Desde entonces, cada año suenan las campanas a las tres. La gente sale en pijama, se desayuna sopa y cada vecino cuenta en voz alta el error más grande del año. El mejor gana un reloj que no funciona. El alcalde propone siempre que la fiesta empiece a las diez, por los turistas. Siempre pierde la votación. Los jóvenes dicen que es una tradición absurda. Los jóvenes no faltan nunca.>")
      ] },
      { navn: "Film og serier", ferd: ["es11-cine"], km: "KM12625 KM12620", antall: 1, inn: [
        gloser("film"),
        B("es-rodaje", { navn: true, maks: 580 }, "I Spania sier man <rodar>. I store deler av Latin-Amerika heter det <filmar>."),
        `Film er den raskeste veien inn i et land der du ikke kjenner noen. Du hører hvordan folk avbryter hverandre, du ser hva som står på kjøkkenbenken, og du får det gratis med en historie på kjøpet.

### Å fortelle handlingen

Handlingen fortelles i **presens**, på spansk som på norsk. Det går i tre skritt: hvem og hva, det som setter alt i gang, og så stopp.`,
        { tab: [["Skritt", "Uttrykk"], ["hvem og hva", "<Trata de una profesora que …> / <Cuenta la historia de …>"], ["det som setter i gang", "<Un día descubre que …> / <Todo cambia cuando …>"], ["stopp", "<No os cuento más.>"]], t: "Det tredje skrittet er det vanskeligste og det mest verdifulle." },
        `### Å mene noe

Begynn med <lo>: <lo mejor es …, lo peor es …, lo que más me gustó fue …> Og husk hva som skjer når du snur meningen: <Creo que **es** buena. No creo que **sea** buena.>

### Fem filmer å begynne med`,
        { tab: [["Film", "Regi, land, år", "Inngang"], ["<La historia oficial>", "Luis Puenzo, Argentina 1985", "en historielærer begynner å tvile"], ["<También la lluvia>", "Icíar Bollaín, Spania 2010", "en film om Columbus, og vannet i Bolivia"], ["<Ixcanul>", "Jayro Bustamante, Guatemala 2015", "en ung mayakvinne ved foten av en vulkan"], ["<Una mujer fantástica>", "Sebastián Lelio, Chile 2017", "en sanger som mister kjæresten sin"], ["<Alcarràs>", "Carla Simón, Spania 2022", "en familie og den siste ferskenhøsten"]], t: "Sjekk aldersgrensen først. <Ixcanul> er stort sett på kaqchikel, og <Alcarràs> på katalansk." },
        les("Actores con sed", "Modelltekst: anmeldelse av También la lluvia. Skrevet av Irene for La Hoja.", `Un equipo de cine llega a Cochabamba, en Bolivia, para rodar una película sobre Cristóbal Colón. ¿Por qué en Bolivia, si Colón nunca estuvo allí? Porque es barato. Los extras indígenas cobran dos dólares al día y la cola es larguísima.

Daniel, que hace de líder de los taínos, es el mejor actor de todos y el más difícil. Cuando se quita el traje, sale a la calle a protestar, porque una empresa quiere controlar el agua de su ciudad. Esa parte es real: pasó en el año 2000.

Lo más inteligente de la película es que las dos historias se miran como dos espejos. Los actores denuncian en español antiguo la injusticia de hace quinientos años, y luego regatean el sueldo de los extras. Nadie lo explica. Lo ves tú.

Lo peor es que al final todo va un poco deprisa, y no creo que fuera necesario tanto violín. Pero Juan Carlos Aduviri, que hace de Daniel, tiene una mirada que se queda en la sala cuando se encienden las luces.

Os la recomiendo, sobre todo si pensáis que la historia es algo que ya ha terminado. No os cuento más. Llevad agua.`, "<el extra> statisten · <cobrar> få betalt · <hacer de> spille (en rolle) · <el traje> kostymet, drakten · <denunciar> avsløre, fordømme · <regatear> prute på · <el sueldo> lønna · <deprisa> fort · <fuera> var (konjunktiv i fortid, VG2)"),
        `**Merk deg:** Handlingen står i presens. Hun sier hva som er *intelligent*, ikke bare at filmen er «bra». Hun har noe å utsette på den, og begge meningene har en grunn. Slutten røpes ikke, og siste setning peker tilbake til tittelen hennes.

### Lyd, tekst og dubbing

I Spania er det fortsatt vanlig å **dubbe** utenlandske filmer på kino og TV, så mange har aldri hørt de virkelige stemmene til stjernene. Se filmene på originalspråket. Første gang med norsk tekst, andre gang med spansk tekst, og en scene på tre minutter helt uten.`,
        Sam([["Yanira", "¿Qué tal la película?"], ["Jonas", "Lo mejor fue el silencio. Nadie habla durante diez minutos."], ["Yanira", "¿Y lo entendiste?"], ["Jonas", "Por eso. Lo entendí todo."], ["Thiago", "A mí me pareció lenta. Pasa una cabra, y otra cabra."], ["Jonas", "No me parece que sea lenta. La segunda cabra es importante."], ["Thiago", "No me digas. ¿Vuelve?"], ["Jonas", "No te cuento más."]], null, "Etter filmkvelden i fellesstua, mandag 10. august. Filmen er ukjent, geita også."),
        Eks("Skriv om en film du har sett, i fire setninger, uten å røpe slutten.", "Hvem: <Trata de un niño que vive en un aeropuerto.>", "Igangsetter: <Un día encuentra una maleta que se mueve.>", "Stopp: <No os cuento más.>", "Mening med grunn: <Lo que más me gustó fue el sonido, porque oyes el aeropuerto como lo oye él.>"),
        Feil("Mange skriver <La película trata sobre de> og <el carácter principal>.", "<La película **trata de** …> eller <**es sobre** …>. Og hovedpersonen er <**el protagonista**>. <El carácter> er personligheten, en ny falsk venn."),
        Tenk("Irene begynner anmeldelsen med et spørsmål og svaret «fordi det er billig». Hva oppnår hun?", "Hun gir handlingen og temaet på én gang: Filmfolkene vil fortelle om utnytting, og gjør det billig ved å utnytte. Leseren skjønner konflikten før noen har forklart den."),
        Snakk("Selg en film du har sett til en som aldri vil se den. Du har ett minutt, du må bruke <trata de> og <lo mejor>, og du må innrømme én svakhet. Den andre avgjør med <Me has convencido, porque …> eller <No creo que me guste, porque …>.")
      ], oppg: [
        OS(1, "Hvem eller hva er det?", "la persona que dirige una película | el texto debajo de la imagen | la música de la película | el primer día en los cines", "el director / la directora | los subtítulos | la banda sonora | el estreno"),
        OS(2, "Snu meningen. Begynn med <No creo que>.", "Es demasiado larga. | El final está bien contado. | Los actores son conocidos. | Merece la pena.", "No creo que sea demasiado larga. | No creo que el final esté bien contado. | No creo que los actores sean conocidos. | No creo que merezca la pena."),
        ON(3, "Skriv på spansk:", "Filmen handler om en familie som dyrker fersken. | Det beste er musikken. | Den er basert på en sann historie. | Jeg forteller ikke mer.", "La película trata de una familia que cultiva melocotones. | Lo mejor es la música. | Está basada en una historia real. | No cuento más. / No te cuento más."),
        O(4, "Finn én setning i anmeldelsen som er fakta, én som er handling, og én som er vurdering. Hvilket ord avslører vurderingen?", "For eksempel. Fakta: <pasó en el año 2000>. Handling: <Un equipo de cine llega a Cochabamba>. Vurdering: <Lo más inteligente de la película es que …>, avslørt av <lo más inteligente>."),
        W(5, "<Escribe la crítica de una película o serie que NO te gustó, pero de manera que el director pueda leerla sin llorar.> (130–150 palabras)", "<La última luz trata de un farero que no habla con nadie y de una gaviota que lo visita. Un día llega un barco sin gente. Hasta aquí, todo bien. Lo mejor son las imágenes: el mar parece una persona de mal humor. También me gustó la gaviota, que actúa con una naturalidad que ya quisieran otros. Sin embargo, no creo que la historia necesite tres horas. El farero sube la escalera, baja la escalera y vuelve a subirla. Conté once veces. Entiendo que la directora quiera que sintamos la soledad, y la sentí, sobre todo en el minuto 140. Lo peor es que el final explica con palabras algo que ya habíamos entendido sin ellas. Aun así, al salir del cine miré el mar de otra manera. Recomiendo verla en invierno, con una manta, y levantarse en la sexta escalera a por un té.>")
      ] },
      { navn: "Kunst og arkitektur", ferd: ["es11-arte"], km: "KM12625 KM12620", antall: 1, inn: [
        gloser("kunst"),
        `Foran et kunstverk blir de fleste enten tause eller sier «fint». Her er en vei videre. Den har tre trinn, og det går galt når man hopper over det første.`,
        { tab: [["Trinn", "Spørsmål", "Språk"], ["1. Beskriv", "Hva kan alle se?", "<hay, se ve, al fondo, en primer plano>"], ["2. Tolk", "Hva kan det bety?", "<quizás, podría, parece que>"], ["3. Opplev", "Hva gjør det med deg?", "<me transmite, me inquieta, me recuerda a>"]], t: "Trinn 2 trenger alltid et bevis fra trinn 1: <lo digo por los gatos>." },
        VERK("manuel", "Francisco de Goya malte Manuel da han var tre–fire år gammel.", 400),
        les("El niño y los tres gatos", "Camila øver på de tre trinnene. Modelltekst.", `En el centro hay un niño de unos cuatro años, vestido de rojo, con un cinturón blanco brillante. Está de pie y nos mira, pero no sonríe. En la mano tiene una cuerda, y al final de la cuerda hay un pájaro blanco y negro: una urraca. A la derecha se ve una jaula con pájaros pequeños. A la izquierda, en la sombra, hay tres gatos. El fondo está casi vacío.

El niño parece un muñeco caro. La urraca tiene en el pico una tarjeta con el nombre del pintor. Los gatos no miran al niño. Miran el pájaro. Quizás representen el peligro que siempre espera en la oscuridad. Podría ser un cuadro sobre la inocencia, o sobre lo poco que dura. Lo digo por los gatos: el más negro casi no se ve, solo los ojos.

A mí me inquieta. Cuanto más lo miro, menos me fijo en el rojo y más en la esquina oscura. Me gustaría decirle al niño que se dé la vuelta. Pero lleva más de doscientos años mirando hacia el otro lado.`, "<el cinturón> beltet · <la urraca> skjæra · <la jaula> buret · <el muñeco> dukka · <el pico> nebbet · <la inocencia> uskylden · <cuanto más …, menos …> jo mer …, jo mindre … · <fijarse en> legge merke til · <darse la vuelta> snu seg"),
        `### Plassordene`,
        { tab: [["Foran og bak", "Side og høyde"], ["<en primer plano> i forgrunnen", "<a la izquierda> til venstre"], ["<en segundo plano> lenger bak", "<a la derecha> til høyre"], ["<al fondo> i bakgrunnen", "<arriba / abajo> oppe / nede"], ["<en el centro> i midten", "<en la esquina> i hjørnet"]] },
        `### Bilder som ikke kan flyttes`,
        B("es-mural", { maks: 540 }, "Et veggmaleri blir til. Motivet er oppdiktet."),
        `Et veggmaleri kan verken henges i stua eller gjemmes i et hvelv. Fra 1920-årene betalte staten i Mexico malere som Diego Rivera, José Clemente Orozco og David Alfaro Siqueiros for å fortelle landets historie på offentlige vegger, så også de som ikke kunne lese, kunne følge med. I dag males det på husvegger fra Valparaíso til Bogotá, noen ganger med tillatelse.

### Kunst før 1492`,
        VERK("moche", "Krukke fra mochekulturen i Peru, 600–700 e.Kr. Den ligner trolig på et bestemt menneske.", 280),
        `Den som laget denne, hadde sett nøye på noen. Det er rundt 800 år før Columbus. Kunsten i Amerika begynte ikke da noen europeere kom for å se på den.

### Et hus er også et verk`,
        VERK("alhambra", "Løvegården i Alhambra, fotografert i 1857–58. Gården er fra siste del av 1300-tallet.", 440),
        les("Ciento veinticuatro columnas", "Lucía om Alhambra. Hun var der på skoletur og hadde vondt i føttene.", `La Alhambra está en Granada, encima de una colina. Por fuera parece una fortaleza: muros rojos, torres cuadradas, nada más. El secreto está dentro. Fue construida por los reyes de la dinastía nazarí, los últimos reyes musulmanes de la península, que gobernaron Granada hasta 1492.

El Patio de los Leones es pequeño. Hay ciento veinticuatro columnas, tan finas que parece que no sujetan nada. En el centro, doce leones de mármol llevan una fuente. Las paredes están cubiertas de letras. Creíamos que eran adornos. La guía nos dijo: «Son poemas. Estáis dentro de un libro».

Lo que más me impresionó fue el agua. Está en todas partes y casi no se oye. La guía nos pidió que calláramos un minuto. Veintiocho alumnos, un minuto. Oí el agua, luego un pájaro y luego la barriga de Hugo.

Me dolían los pies, pero me quedé la última. Me transmitía algo que no sé explicar. Calma, quizás, con un poco de tristeza. Alguien lo hizo todo perfecto y después tuvo que irse.`, "<la colina> høyden · <la fortaleza> festningen · <la dinastía nazarí> nasride-dynastiet · <sujetar> holde oppe · <el mármol> marmoren · <el adorno> pynten · <que calláramos> at vi skulle tie (VG2-form) · <la barriga> magen"),
        `### Et gulv av våpen

I Bogotá ligger <Fragmentos>, et verk fra 2018 av Doris Salcedo. Det består av et gulv. Etter fredsavtalen i Colombia i 2016 leverte FARC-geriljaen fra seg våpnene sine. Omtrent 37 tonn av dem ble smeltet om til metallfliser. Kvinner som selv hadde opplevd vold under krigen, var med på å lage dem. Besøkende går oppå. Det finnes ingenting å se opp på.

Beskriv, tolk, opplev: <Es un suelo gris. Quizás quiera decir que … Me hace pensar en …>`,
        Eks("Bruk de tre trinnene på krukka fra Peru, med én setning til hvert.", "Beskriv: <Es una cabeza de barro con una mirada seria.>", "Tolk, med bevis: <Podría ser una persona importante. Lo digo por el tocado.> (<El tocado> = hodeplagget.)", "Opplev: <Me sorprende que alguien de hace 1400 años parezca tan vivo.>"),
        Feil("Mange skriver <En la pintura es un niño> og <En el fondo> når de mener «i bakgrunnen».", "Noe som *finnes* i bildet, tar <hay>: <En el cuadro **hay** un niño.> Bakgrunnen er <**al** fondo>. <**En el** fondo> betyr «innerst inne»."),
        Tenk("På hvilken måte er gulvet i Bogotá og veggene i Alhambra like?", "Begge er steder man er *inne i*, ikke ting man ser på. Og begge bærer på noe man ikke oppdager med en gang: at mønstrene er dikt, og at gulvet er våpen. Du må få vite det, og da ser du noe annet enn før."),
        Snakk("Blindguide: Den ene sitter med ryggen til et bilde, den andre beskriver det med <hay, al fondo, a la izquierda>. Den som ikke ser, tegner. Sammenlikn etterpå. Hva ble glemt? Det er som regel det viktigste."),
        `### Verkene i kapitlet`,
        { f: F.kunstkilder(["manuel", "alhambra", "moche", "chalchiuhtlicue", "inkatunika", "mayaskaal"]) }
      ], oppg: [
        OS(1, "Trinn 1, 2 eller 3?", "A la derecha hay una jaula. | Me recuerda a mi infancia. | Podría representar la libertad. | Al fondo se ve una puerta.", "#1: beskriver | #3: opplever | #2: tolker | #1: beskriver"),
        OS(2, "<Contesta según el texto sobre la Alhambra:>", "¿Cómo es por fuera? | ¿Quién la construyó? | ¿Qué hay escrito en las paredes? | ¿Por qué callaron los alumnos?", "Parece una fortaleza, con muros rojos y torres. | Los reyes de la dinastía nazarí. | Poemas. | Porque la guía se lo pidió (para oír el agua)."),
        ON(3, "Skriv på spansk:", "I forgrunnen er det en kvinne i blått. | Kanskje hun venter på noen. | Jeg sier det på grunn av kofferten. | Bildet gjør meg rolig.", "En primer plano hay una mujer de azul. / En primer plano hay una mujer vestida de azul. | Quizás espere a alguien. / Quizás esté esperando a alguien. | Lo digo por la maleta. | El cuadro me transmite calma."),
        O(4, "Se på Goyas maleri igjen. Skriv en tolkning som er *uenig* med Camila, og støtt den med minst to ting i bildet. Norsk eller spansk.", "For eksempel: Bildet er ikke truende, men stolt. Gutten står midt i lyset i dyre klær, og fuglen bærer kunstnerens visittkort: Det er et oppdrag for en rik familie og en spøk fra maleren. Kattene kan være vanlige husdyr. <Lo digo por la tarjeta y por el traje.>"),
        W(5, "<Describe un edificio normal de tu barrio como si fuera una obra de arte importante: un supermercado, una gasolinera, tu escuela. Usa los tres pasos.> (130–150 palabras)", "<El supermercado de mi calle fue construido en 1983 y nadie sabe por quién. En primer plano vemos un aparcamiento gris, interrumpido por once carros abandonados. La fachada es de metal ondulado, del color de un cielo que no se decide. A la izquierda, una máquina devora botellas y da las gracias. Al fondo, siempre, una luz blanca. Quizás el artista quería hablar de la espera. Lo digo por el banco de la entrada, donde un perro mira la puerta desde hace años; no siempre es el mismo perro. Podría representar también la esperanza: las puertas se abren solas ante cualquiera, sin preguntar quién es. A mí me transmite una extraña calma. Aquí me perdí con cuatro años, al lado de las mermeladas, y una desconocida me dio la mano. Todavía huele igual. Le doy cinco estrellas. Cierra a las once.>")
      ] },
      { navn: "Ditt eget oppslag, og en prøve", km: "KM12624 KM12622 KM12625", inn: [
        `Du har nå vært innom det meste. Her er to ting å avslutte med: en større oppgave der du velger alt selv, og et prøvesett der du ikke velger noe.

### La Hoja, ditt nummer

Lag én side om **ett** sted der spansk snakkes. Ikke hele landet, men noe man kan stå midt i: et marked, en buss, en innsjø, en gate. Siden skal ha fire deler, og til sammen 300–400 ord på spansk:

1. **Et hovedoppslag** i nyhets- eller reportasjeform (150–200 ord). Hva skjer der på en vanlig tirsdag?
2. **En faktaboks** med fem opplysninger. Tre av dem skal ha tall, og alle tallene skal ha år og kilde.
3. **En stemme:** et kort, oppdiktet intervju med en som bor der. Skriv at det er oppdiktet.
4. **Et bilde** du har laget selv, med bildetekst på spansk.

Arbeid i denne rekkefølgen: Les først, på spansk, og samle tjue ord. Skriv stikkord. Skriv utkastet uten å slå opp. Slå opp det du manglet. Les tre ganger etter sjekklista i 6E. Bytt med en medelev.`,
        { tab: [["Spør deg selv", "Hvis svaret er nei"], ["Ville en som bor der, nikket?", "Bytt ut minst to setninger."], ["Har jeg skrevet «alle» eller «alltid»?", "Bra. Hvis ja: <muchos, suele>."], ["Kan jeg vise hvor tallene er fra?", "Ta dem bort."], ["Er det én ting leseren vil huske?", "Flytt den til slutten."]], t: "I rad to er det omvendt. Det er lov å lese tabeller to ganger." },
        `Et godt oppslag begynner ikke med «X er et land i Y». Det begynner med noe man kan se. Les hvordan Camila gjør det. Hun har funnet én time på én buss, eller rettere sagt i én taubane, og holder seg der. Alt leseren trenger å vite om byen, kommer inn gjennom vinduet.`,
        les("Martes en la línea 1", "Modelltekst: et hovedoppslag skrevet av Camila. Mi Teleférico i La Paz finnes. Menneskene er oppdiktet.", `LA PAZ. Son las siete y cinco de la mañana y una gallina viaja en teleférico. Va en una caja, encima de las rodillas de doña Nieves, que la lleva al mercado. «No es la primera vez», dice. «Ella ya no mira por la ventana. Yo sí.»

La cabina roja sube desde la antigua estación de trenes hasta El Alto, la ciudad vecina, a más de cuatro mil metros sobre el nivel del mar. Abajo queda el tráfico. Antes, este viaje podía durar una hora. Ahora dura unos diez minutos.

En la cabina caben diez personas. Hoy van siete, y la gallina. Un estudiante repasa Química en voz baja. Dos albañiles duermen apoyados el uno en el otro, aunque no se conocen. Una niña saluda a los tejados.

«Desde aquí se ve quién ha lavado la ropa», dice doña Nieves. «Y quién ha puesto techo nuevo. Antes yo no sabía nada de esta ciudad. Vivía en ella, pero no la había visto.»

La puerta se abre. Hace frío. La gallina, por fin, mira.`, "<el teleférico> taubanen · <la rodilla> kneet · <el tráfico> trafikken · <repasar> repetere, lese over · <el albañil> mureren · <el techo> taket"),
        `**Hva hun har gjort:** Første setning har et klokkeslett og en høne. Faktaene (høyden, reisetida, hvor mange det er plass til) er spredt utover, ett i hvert avsnitt. Den som bor der, får si det viktigste. Og høna fra begynnelsen kommer tilbake på slutten, så teksten lukker seg.

### Prøvesett

Sett av to ganger førtifem minutter. Bruk de hjelpemidlene læreren sier er tillatt. Fasit og mønstersvar står bak i boka.

**Del 1. Les.** Les «Martes en la línea 1» og svar på de to første oppgavene under.

**Del 2. Skriv kort.** Skriv meldingen til hittegodskontoret: 60–80 ord.

**Del 3. Skriv langt.** Velg leserbrevet eller fortellingen: 180–220 ord.

**Del 4. Snakk.** Forbered den muntlige oppgaven i femten minutter, og snakk i fem.`,
        Regel("Når tida er knapp", "Les oppgaven to ganger og understrek *hva du skal gjøre*: fortelle, forklare, drøfte? Bruk fem minutter på en plan med tre ord per avsnitt. Spar ti minutter til slutt til verb, samsvar og aksenter. Det er de ti minuttene som gir mest igjen.")
      ], oppg: [
        OS(1, "<Contesta según el texto de Camila:>", "¿Adónde va doña Nieves? | ¿Cuánto dura el viaje ahora? | ¿Cuántas personas van en la cabina? | ¿Qué hacen los albañiles?", "Al mercado. | Unos diez minutos. | Siete. | Duermen (apoyados el uno en el otro)."),
        O(3, "<¿Qué quiere decir doña Nieves con «Vivía en ella, pero no la había visto»? Explícalo con tus palabras en dos o tres frases.>", "For eksempel: <Antes solo conocía su calle y el camino al trabajo. Desde arriba ve cómo viven los demás y entiende que la ciudad es mucho más grande. Vivir en un lugar no es lo mismo que conocerlo.>"),
        W(3, "<Has olvidado algo importante en una cabina del teleférico. Escribe un mensaje a la oficina de objetos perdidos: qué es, cómo es, cuándo y dónde lo perdiste, y qué pides.> (60–80 palabras)", "<Buenas tardes: Esta mañana, sobre las siete y diez, me dejé una mochila verde en una cabina de la línea roja, en dirección a El Alto. Dentro hay un libro de Química, unas gafas y un sándwich que ya pueden tirar. El libro tiene mi nombre en la primera página. ¿Podrían decirme si alguien la ha encontrado? Puedo pasar a buscarla cualquier día después de las cuatro. Muchas gracias por su ayuda. Un cordial saludo, Mario Quispe>"),
        W(5, "<Elige una de las dos tareas>.\n\na) <Una carta al director: «Lo que mi ciudad podría aprender de otra».>\n\nb) <Un cuento que termine con la frase «La puerta se abrió sola».> (180–220 palabras)", "<(b) Mi bisabuela tenía una tienda de botones. Solo botones: de madera, de nácar, de abrigo de general. Cuando murió, nadie en la familia quiso la tienda. Estaba en una calle por donde ya no pasaba nadie. Mi madre me dio la llave y me dijo que tirara todo antes del viernes. Empecé el miércoles. Abría un cajón, lo vaciaba en una bolsa negra y abría otro. En cada cajón había un papel con su letra. «Azul marino, para camisas de domingo.» «Verde, lo pidió Aurora y no volvió.» Tardé toda la tarde en vaciar tres cajones, porque leía. El jueves había cuarenta y una bolsas vacías y una llena. Por la noche entró un hombre con un abrigo viejo. No encendí la luz. Me enseñó el hueco de un botón. «Hace años que lo busco», dijo. Era negro, con cuatro agujeros y un borde dorado. Fui directa al cajón, no sé cómo. Le quedaba perfecto. No me dejó darle el cambio. El viernes vino mi madre. Miró las estanterías, llenas, y luego me miró a mí. Yo había cerrado con llave, estoy segura. Pero antes de que ella pudiera decir nada, sonó la campanilla. La puerta se abrió sola.>"),
        O(4, "Muntlig, fem minutter: <Habla de un aspecto de la cultura o la sociedad de un país hispanohablante que te parezca interesante, y compáralo con algo de Noruega.> Skriv stikkordene dine, høyst femten ord, og tre spørsmål du tror du får.", "Eksempel på stikkord: <Día de Muertos – abuela – pan – ofrenda – historias / Noruega: velas – cementerio – Navidad – silencio / parecido: recordar – diferente: reír>. Spørsmål: <¿Por qué crees que en Noruega se habla poco de la muerte? ¿Es una fiesta religiosa? ¿Te gustaría celebrarla?>")
      ] },
      { navn: "Det ingen hadde sagt høyt", km: "KM12620 KM12621", inn: [
        `Har du et brettet ark bakerst i boka? Ta det fram, men ikke brett det ut ennå.`,
        les("Martes, siete menos cuarto", "Aminas notatbok, tirsdag 11. august", `Anoche releí el cuaderno entero. Leí solo lo que hacen los que no hablan. Tardé hasta las dos.

En la cocina, cuando Camila pidió su tinto, alguien llenaba una regadera. En el patio, cuando Thiago habló de la cancha, alguien regaba la higuera de espaldas. En la portería, cuando Ixchel habló del rastro, alguien le dio un paquete. En la escalera, alguien cambiaba una bombilla. En la plaza, alguien hacía un crucigrama. En la panadería, alguien miraba los pasteles.

Seis veces. Siempre la misma persona. La apunté yo misma, seis veces, y no la vi.

Después busqué la carta de Nuria. Yo había escrito en mi lista: «No oye, me lo ha escrito Nuria». Pero Nuria no escribió eso. Escribió: «Tampoco es verdad que don Eusebio **no oiga**». Leí tres palabras y me inventé las demás.

A las siete menos cuarto he bajado. Él estaba en su silla, con el periódico. Me he quedado en la puerta y he dicho, tan bajo que casi no me he oído yo:

–Buenos días, don Eusebio.

–Buenos días, hija –ha dicho él, sin levantar la vista–. Hoy no hay nota. Es martes.`, "<la regadera> vannkanna · <de espaldas> med ryggen til · <la bombilla> lyspæra · <yo misma> jeg selv · <sin levantar la vista> uten å se opp"),
        les("Nunca dije que no oía", "Samme morgen. Amina skrev det ned etterpå, mens hun ennå husket det ordrett.", `Me he sentado. Detrás de la oreja, medio escondido por el pelo blanco, tiene un aparato pequeño, del color de la piel. Lo lleva desde hace once años.

–Funciona muy bien –ha dicho–. Nunca dije que no oía. Ustedes empezaron a gritar. La primera fue una chica de Burgos, en 2015. Me vio el aparato y gritó. Y luego gritaron todos. Gritaban tan amables que me dio pena corregirlos.

–¿Y por qué no nos lo dijo este verano?

–Porque a un sordo la gente le habla fuerte, y delante de un sordo habla normal. –Ha doblado el periódico–. Uno se entera de muchas cosas. De quién llora. De quién no tiene dinero para el tren. Durante treinta y un años, cuando oía algo, lo arreglaba yo. Una bombilla, un plato de sopa, una llamada. Sin decir nada. Es lo que hace un portero.

–¿Y las notas?

–En junio me dijeron que en agosto terminaba. Y pensé: ¿quién va a oírlos ahora? Una cerradura no oye. Tenían que aprender a oírse ustedes.`, "<la oreja> øret · <el aparato> apparatet · <la piel> huden · <el sordo> den døve · <doblar> brette sammen · <enterarse de> få med seg · <la cerradura> låsen"),
        les("Nunca dije que no oía (sigue)", "", `–Pero son nuestras palabras –he dicho yo.

–Claro. Yo no escribo lo que quiero. Yo escribo lo que oigo. Camila dijo «tinto», pues «tinto». Jonas dijo «contesta», pues «contesta». ¿Quién soy yo para corregirle el deseo a nadie?

–Me dio una muestra de su letra. En mayúsculas. No servía.

–Me la pidió usted y yo se la di como escribo en el libro. Nadie me preguntó si sabía escribir de otra manera. –Ha sonreído–. Mi madre me enseñó. Con pluma.

Hemos estado un rato callados. Entonces le he hecho la pregunta que no le había hecho nadie en siete semanas.

–¿Y usted, don Eusebio? ¿Usted qué quiere?

Ha mirado la ventana. Ha tardado.

–Mi abuela lo vio. En Burgos, con ocho años. Me lo contó tantas veces que a veces creo que me acuerdo. La noche a mediodía. Las gallinas. –Ha cogido las llaves–. Mañana está a una hora de aquí. Pero alguien tiene que abrir la puerta.`, "<la muestra> prøven · <la mayúscula> den store bokstaven · <la pluma> fyllepennen · <un rato> en stund · <tardar> bruke tid, drøye"),
        `Felisa var åtte år 30. august 1905. Dattersønnen var også åtte da hun fortalte ham om det første gang. Han hadde sagt det høyt til Yanira i intervjuet i 4C, og hun hadde skrevet det ned og trykt det. Alle hadde lest det.

Sporene har ligget der hele veien. Her er de.`,
        { tab: [["Lapp", "Hvem sa det", "Hvem sto der også", "Delkapittel"], ["1", "Camila, kjøkkenet", "han fylte vannkanna", "1C"], ["2", "Thiago, gården", "han vannet fikentreet", "2D"], ["3", "Ixchel, losjen", "han ga henne pakken", "3B"], ["4", "Lucía, trappa", "han skiftet lyspæra", "4E og 4F"], ["5", "Irene, Plaza Mayor", "paraply og kryssord", "5G"], ["6", "Jonas, bakeriet", "paraply, lo lavt", "6C"]], t: "Paraplyen var kona hans sin. Regnet har han ventet på siden 4C: <Algún día acertaré.>" },
        { tab: [["Spor på at han hører", "Hvor"], ["Døra gikk opp med en gang Jonas rørte ved den.", "1B"], ["Han lo av en hvisket vits og skyldte på en katt som ikke finnes.", "2D"], ["Han visste om den grønne sjampoen etter husmøtet.", "3C"], ["Nuria skrev at det *ikke* er sant at han ikke hører.", "3D"], ["Irene: Han har aldri bedt oss gjenta noe.", "4B"], ["Portnerboka: <Han llamado muy bajito. Abro.>", "4F"], ["Yanira hvisket at hun var svimmel. Han sto der med en stol.", "5B"], ["Lucía rørte så vidt ved glasset, og døra gikk opp.", "5D"], ["Camila takket lavt, og han nikket.", "5F"]], t: "Og i 5C ropte de et spørsmål til ham og trodde at han hadde misforstått. Det hadde han ikke. Han ville bli astronom." },
        `### Lapp nummer sju

Amina fortalte det til de andre ved frokosten. Det ble stille så lenge at Amparo kom ut for å se etter hva som var galt.

– <Le gritamos>, sa Lucía. – <Siete semanas. Le gritábamos los buenos días.>

– <Yo dije que era mayor>, sa Thiago. – <Delante de él.>

Nuria satte fra seg koppen. Bussen hadde tjuefem plasser. De var tjuefire. Hun hadde telt det mange ganger, og hver gang hadde hun latt være å tenke på den siste.

Klokka elleve om kvelden satt de rundt kjøkkenbordet med ett ark. De brukte to timer på tre linjer. Ixchel passet på verbene.`,
        { f: nota(["Ojalá venga con nosotros, don Eusebio.", "La puerta ya tiene", "quien la abra."], { b: 580 }), t: "Onsdag 12. august, klokka 6.20. Den hang der før han kom." },
        `Under sto det tjuetre navn. Og helt nederst, med en annen penn: <Yo me quedo en la puerta. N. Vega>`,
        les("Toro, 12 de agosto", "Skrevet av Mateo, Camila, Thiago, Irene, Ixchel, Beltrán, Yanira, Lucía, Jonas og Amina, én setning hver, på bussen hjem.", `El autobús salió a las cinco, y don Eusebio se sentó delante, con traje, con el paraguas y con una bolsa de higos.

En Toro había miles de personas en los campos de las afueras, mirando todas hacia el mismo lado, como girasoles.

Beltrán repartió las gafas, Amparo repartió la tortilla y nadie hablaba de otra cosa.

Hacia las ocho menos veinte, el sol perdió un trocito.

La luz se puso rara, como cuando te acuerdas de un color en vez de verlo, y empezó a hacer frío.

Entonces alguien dijo «ya» y todo se apagó, y en el cielo quedó un agujero negro con pelo blanco.

Miles de personas dijeron «oh», y después nada.

En ese silencio don Eusebio, que se había quitado el sombrero, dijo muy bajito:

«¿Lo oyen? Se han callado los pájaros.»

Lo oímos todos.`, "<el higo> fikenen · <las afueras> utkanten · <el girasol> solsikken · <un trocito> en liten bit · <en vez de> i stedet for · <apagarse> slukne · <el agujero> hullet"),
        `Det varte i knapt ett minutt. Så kom det en lysende prikk i kanten, og noen begynte å klappe, slik man gjør når man ikke vet hva man ellers skal gjøre. Don Eusebio klappet ikke. Han holdt hånda mot øret, og først trodde Jonas at han skrudde på høreapparatet. Han tørket bare noe bort.

– <¿Qué tal, don Eusebio?> spurte Jonas. Han spurte med helt vanlig stemme.

– <Mi abuela tenía razón. Pero no me dijo que hacía frío.>

### Fredag

Kodelåsen kom. Slike ting kommer, selv om noen har hørt etter. Men på tavla henger det nå en liste med overskriften <LA SILLA>. Hver kveld fra ti til midnatt sitter en av beboerne på stolen i losjen. De har ikke noe de må gjøre. De skal bare være der i tilfelle noen kommer inn og sier noe lavt.

Fredag 14. august klokka sju var don Eusebio gått. Nøkkelen lå på bordet, oppå portnerboka. Den siste linja var skrevet med store bokstaver, slik han alltid gjorde: <VIE 14 · 6.50. TODO EN ORDEN.>

På tavla hang det en lapp til. Samme hånd som de seks første. Men ingen av dem hadde sagt dette, verken på kjøkkenet, i gården eller i trappa. Det var ikke colombiansk, argentinsk eller guatemalansk. Det var heller ikke <usted>, som han hadde brukt til dem hele sommeren.`,
        { f: nota(["Ojalá os acordéis", "de cerrar la puerta.", "Y de abrirla."], { b: 540 }), t: "Fredag 14. august. Den eneste han skrev for seg selv." },
        Tenk("Den siste lappen har <os acordéis>, ikke <se acuerden>. Hva har skjedd, og hvorfor er det ikke bare grammatikk?", "Hele sommeren har han sagt <usted> og <ustedes> til beboerne, høflig og på avstand. Nå skriver han <vosotros>, slik man gjør til familie og venner i Spania. Det er også første gang han skriver med sin egen stemme: Alle de andre lappene gjengir noen andre. <Ojalá> er hans eget ønske."),
        Tenk("Amina løste saken til slutt ved å lese *én* setning på nytt. Hvilken, og hvilken regel fra kapittel 3 sto på spill?", "<Tampoco es verdad que don Eusebio no oiga.> <No es verdad que> + konjunktiv avviser det som kommer. To nektelser opphever hverandre: Det er ikke sant at han ikke hører, altså hører han. Hun hadde lest bare «don Eusebio no oiga».")
      ], oppg: [
        O(1, "Brett ut arket. Hadde du rett? Skriv på spansk hva du trodde, og hva som fikk deg til å tro det: <Yo creía que …, porque …>", "For eksempel: <Yo creía que era Nuria, porque tenía llave y dijo que la nota olía a café. No pensé en don Eusebio porque todos decían que no oía.> Eller: <Sabía que era él desde el chiste de la higuera.>"),
        OS(2, "<Contesta según los textos:>", "¿Desde cuándo lleva don Eusebio el aparato? | ¿Por qué no corrigió a la primera chica? | ¿Por qué escribió «contesta»? | ¿Quién se quedó en la puerta el miércoles?", "Desde hace once años. | Porque le dio pena (ella gritaba tan amable). | Porque Jonas lo dijo así, y él escribe lo que oye. | La directora, Nuria."),
        O(3, "Skriv den siste lappen slik Camila, Thiago og Jonas kunne ha sagt den. (Jonas er blitt bedre.)", "Camila: <Ojalá se acuerden de cerrar la puerta.> Thiago, til flere: <Ojalá se acuerden …>, for <vos> har ikke egen flertallsform. Til én: <Ojalá te acuerdes de cerrar la puerta.> Jonas kan velge: Han har lært av dem alle, men mest av Lucía fra Sevilla, så gjerne <Ojalá os acordéis …>."),
        O(4, "Var det riktig av don Eusebio å la dem tro at han ikke hørte? Drøft med ett argument for og ett mot, og si hva du mener.", "For: Han løy aldri, han hjalp dem stille, og lappene gjorde at de begynte å høre etter hverandre. Mot: Folk snakket om private ting i den tro at ingen hørte det, og det burde de ha visst. Man kan også peke på at det var *de* som aldri spurte. Det viktige er at du begrunner."),
        O(4, "Alle hadde lest om formørkelsen i 1905 i intervjuet i 4C. Hvorfor var det likevel ingen som spurte ham om han ville være med?", "De leste det som en fin historie fra gamle dager, ikke som et ønske. Da han sa <alguien tiene que abrir la puerta>, hørte de et svar på et praktisk spørsmål. De hørte ordene, men ikke hva han sa. Det er nettopp det lappene handlet om."),
        W(5, "<Alguien en tu escuela, en tu familia o en tu calle siempre está ahí y nadie le pregunta nada. Escribe lo que crees que diría si alguien le preguntara. Empieza con «Ojalá».> (100–150 palabras)", "<Ojalá alguien cierre la puerta de atrás, que hay corriente. Eso es lo que digo todos los días y es lo único que la gente sabe de mí. Limpio este instituto desde hace catorce años. Sé quién come solo en la escalera del tercero. Sé que el profesor de Física canta muy bien cuando cree que no queda nadie. En el aula 204 hay un corazón debajo de una mesa, con dos letras y la fecha de 2016. No lo he borrado nunca. Ellos ya tendrán hijos, o no se hablarán. Me gustaría que un día alguien me preguntara qué libro llevo en el carro. Siempre llevo uno. Hoy es de poemas. No quiero que me den las gracias en diciembre con una caja de bombones. Quiero que me digan: «¿Qué lees?». Y que se queden hasta que conteste.>")
      ] }
    ],
    sam: ["Jeg kan nevne de tjue landene, velge én variant og forstå flere.", "Jeg kan forklare hvorfor Spania har flere språk, og skrive muchos i stedet for todos.", "Jeg kan skille mayaene, mexica og inkaene, og jeg vet at etterkommerne lever i dag.", "Jeg spør hva en fest betyr for den jeg snakker med.", "Jeg kan fortelle handlingen i presens, mene noe med en grunn, og stoppe før slutten.", "Jeg beskriver først, så tolker jeg, og så sier jeg hva jeg opplever.", "Jeg hører etter dem som ikke sier noe."],
    samf: F.flyt(["Se", "Spørre", "Høre etter", "Fortelle"], { farger: ["bla", "gronn", "oransje", "rod"] })
  }]);
}];
