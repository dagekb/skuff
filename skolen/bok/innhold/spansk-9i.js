/* Spansk 9, kapittel 8: søndag. Latin-Amerika, Mexico, musikk og dans, og løsningen. */
BOKER["spansk-9"].mer = [...(BOKER["spansk-9"].mer || []), () => {
  const { ut, gloser, skjema, boy, Sam, D, lapp, lista, O, W, Les, Feil, Regel, Tenk, Snakk, Visste, Eks, B } = BOKER["spansk-9"].verktoy();
  // Pyramiden i Chichén Itzá som regnestykke: ni avsatser og fire trapper
  const trapp = () => F.svg(560, 270, Array.from({ length: 9 }, (_, i) => `<rect x="${60 + i * 21}" y="${212 - i * 20}" width="${440 - i * 42}" height="20" fill="#cbb58a" stroke="#6d5a35" stroke-width="1.6"/>`).join("") + `<rect x="245" y="14" width="70" height="38" fill="#cbb58a" stroke="#6d5a35" stroke-width="1.6"/><rect x="270" y="26" width="20" height="26" fill="#4b3d24"/><path d="M250 232L262 52H298L310 232z" fill="#e9dcbc" stroke="#6d5a35" stroke-width="1.6"/>` + Array.from({ length: 17 }, (_, i) => { const y = 224 - i * 10, a = (232 - y) / 180 * 12; return `<path d="M${250 + a} ${y}H${310 - a}" stroke="#6d5a35" stroke-width="1.1"/>`; }).join("") + `<path d="M20 232H540" stroke="currentColor" stroke-width="2"/><text x="280" y="260" text-anchor="middle" font-size="19" fill="currentColor">4 · 91 + 1 = 365</text>`, { alt: "Skisse av pyramiden El Castillo med ni avsatser, trapp midt på og tempel på toppen. Under står 4 ganger 91 pluss 1 er 365", maks: 520 });
  return ut([{
    navn: "Domingo: klokka elleve", laer: ["om land og natur i Latin-Amerika, og å beskrive et sted på spansk", "om Mexico: historie, fester og ord", "om musikk og dans fra fem land, og å si hva du selv synes", "å lese lengre samtaler uten oversettelse"],
    inn: [Les("Domingo 28 de febrero, 10.40", "Plaza de España, Sevilla. 17 grader, sol.", `Plassen er en halvsirkel på størrelse med flere fotballbaner. Langs hele buen står benkene, tett i tett, kledd med fliser i blått, gult og grønt. Hver benk har navnet på en provins og et bilde fra historien dens. På bakken foran ligger et kart av fliser.

De begynner i den ene enden og leser navnene høyt. <Álava, Albacete, Alicante, Almería …> Turister sitter på hver sin provins og spiser is. Et eldre par diskuterer foran Badajoz. En hund sover foran Cáceres.

– Segovia, sier Lucía og peker. – Der.

De stiller seg foran benken. Klokka er 10.51. Klokka er 10.58. Et sted i byen slår ei kirkeklokke elleve.

Benken til Segovia er tom.

– Vi venter, sier Amina.

De venter. Folk kommer og går, og ingen av dem har solhatt og en blå koffert. Etter ti minutter reiser Jonas seg.`),
      { visste: "Plaza de España ble tegnet av arkitekten Aníbal González til en stor utstilling i 1929, <la Exposición Iberoamericana>. Den skulle vise båndene mellom Spania, Portugal og landene i Amerika. Benkene er laget av fliser fra verksteder i Triana. Det er 48. Kanariøyene deler én benk, og Sevilla har ingen, for byen er jo rundt hele plassen.", navn: "Plaza de España" },
      Tenk("Se på det dere vet om fredag: Lista sa León, men damen sa <Hoy me toca Huesca>. Hvor bør de lete når Segovia er tom?", "Fritt svar før du leser videre. Skriv ned den benken du mener er riktig, med en grunn.")],
    del: [
      { navn: "Latin-Amerika", ferd: ["es9-latin"], km: "KM12612 KM12616", inn: [
        `Utstillingen i 1929 er grunnen til at det ligger flere merkelige bygninger rundt parken. Mange land i Amerika bygde sitt eget hus, og flere av dem står der ennå. Det er en god anledning til å se på kartet.

Spansk er hovedspråk i **18 land** i Latin-Amerika, og dessuten i Puerto Rico, som hører til USA. De fleste som har spansk som morsmål, har altså aldri bodd i Spania.`,
        { rad: [
          { f: F.kart("soramerika", { farg: { CO: "gronn", VE: "gronn", EC: "gronn", PE: "gronn", BO: "gronn", PY: "gronn", CL: "gronn", AR: "gronn", UY: "gronn" }, navn: true }), t: "Sør-Amerika. I de grønne landene er spansk hovedspråk. I Brasil snakker man portugisisk." },
          { f: F.kart("mellomamerika", { farg: { MX: "oransje", GT: "oransje", HN: "oransje", SV: "oransje", NI: "oransje", CR: "oransje", PA: "oransje", CU: "lilla", DO: "lilla" }, navn: ["MX", "GT", "CU", "PA", "DO"] }), t: "<Centroamérica> og <el Caribe>. Oransje: Mexico og Mellom-Amerika. Lilla: øyer i Karibia." }
        ], t: "Sør-Amerika, Mexico, Mellom-Amerika og Karibia. Fargene viser land der spansk er hovedspråk." },
        gloser("latin"),
        `Uttalen: <Lluvia, llama> og <llanura> begynner med j-lyd. <Volcán, glaciar> og <habitante>: Trykket er på <-cán, -ciar> og <-tan->. H-en i <habitante> høres ikke.

### Fire landskap

**Andes** er verdens lengste fjellkjede på land. Den går langs hele vestkysten, fra Venezuela til Ildlandet. Høyt oppe mellom Peru og Bolivia ligger innsjøen Titicaca, 3800 meter over havet. Det er halvannen gang så høyt som Galdhøpiggen.

**Regnskogen**, <la selva>, dekker det meste av landet rundt Amazonas. Den største delen ligger i Brasil, men Peru, Colombia og flere andre land har også store områder.

**Atacama** nord i Chile er en av de tørreste ørkenene på jorda. Noen steder går det flere år mellom hver gang det regner.

**Patagonia** er sletter, vind og isbreer helt i sør, i Argentina og Chile. Byen Ushuaia ligger så langt sør at turister drar derfra til Antarktis.`,
        { rad: [{ f: F.bilde("es-andes", { anim: false }), t: "<Los Andes>: innsjø, lamaer og snø" }, { f: F.bilde("es-machu", { anim: false }), t: "<Machu Picchu>, Peru" }], t: "Inkaene bygde Machu Picchu på 1400-tallet. Etterkommerne deres snakker fortsatt quechua." },
        `### Menneskene

Latin-Amerika var ikke tomt da spanjolene kom. Det fantes store riker, byer og hundrevis av språk. Erobringen på 1500-tallet kostet svært mange liv, mest gjennom sykdommer, men også gjennom krig og tvangsarbeid. Senere ble millioner av afrikanere ført til Amerika som slaver, og på 1800- og 1900-tallet kom det mange innvandrere fra Italia, Spania, Libanon, Japan og andre land. Alt dette hører til når noen spør hvem en latinamerikaner er. Det finnes ikke ett svar.

### Å beskrive et sted

Her får du bruk for det meste fra denne boka på en gang: <hay, está, es, tiene>, retning og sammenlikning.`,
        { tab: [["Du vil si", "Slik"], ["hvor det er", "<Bolivia está en el centro de Sudamérica.>"], ["hva det grenser til", "<Tiene frontera con Perú y Chile.>"], ["hva som finnes", "<Hay montañas, selva y un desierto de sal.>"], ["hvordan det er", "<Es un país alto y seco.>"], ["hva som er størst", "<Es el lago más grande de la región.>"]], t: "Fem setninger som dekker et helt land." },
        Eks("Beskriv Colombia i tre setninger, ut fra kartet og det Camila forteller.", "Hvor: <Colombia está en el norte de Sudamérica.> Verbet er <está>, for det er et sted.", "Kyster: Landet ligger både mot Stillehavet og Karibia. <Tiene costa en dos mares.>", "Camila bor høyt: <Bogotá está a dos mil seiscientos metros de altura, y por eso no hace mucho calor.>"),
        Les("Tres mensajes", "Vennene til Lucía sender hver sin talemelding fra hjemstedet.", `**Camila, Bogotá:** <Los domingos por la mañana cierran muchas calles a los coches. Salimos todos en bicicleta: niños, abuelos y perros. Mi bici es vieja, pero sube muy bien. En Bogotá hay montañas al este, y por eso siempre sé dónde estoy: si veo las montañas, allí está el este.>

**Thiago, Buenos Aires:** <Acá es verano y son las siete de la mañana. ¿Quién manda un mensaje a las siete? Hoy vamos a llegar a treinta grados. Mi ciudad está al lado de un río muy, muy ancho. No ves el otro lado. Los turistas creen que es el mar.>

**Mateo, Ciudad de México:** <Vivo en una ciudad de veintidós millones de personas. Está a dos mil doscientos metros de altura y cerca de dos volcanes. Uno de ellos echa humo. Mi abuela lo saluda por la ventana.>`, "<ancho> = bred · <creer> = tro · <echar humo> = ryke · <lo saluda> = hilser på den"),
        Feil("Mange tror at det snakkes «latinamerikansk» i Latin-Amerika.", "Språket er spansk, <español> eller <castellano>. I Brasil snakkes portugisisk, i Haiti haitisk kreolsk og fransk. I tillegg lever hundrevis av urfolksspråk, som quechua, aymara, guaraní og mapudungun. I Paraguay er guaraní offisielt språk sammen med spansk, og de fleste snakker det."),
        Visste("Når det er søndag klokka 11 i Sevilla i februar, er den 7 i Buenos Aires, 5 i Bogotá og 4 i Mexico by. Tre venner av Lucía har altså sagt fra om at hun ikke trenger å skrive «God morgen» til alle samtidig."),
        Tenk("Camila finner retningen med fjellene, Thiago med elva. Hva bruker folk der du bor? Hva sier det om hvordan landskapet former hverdagen?", "Fritt svar. For eksempel en ås, ei elv, en fjord eller et høyt bygg. Der landskapet er tydelig, bruker folk det også i språket, som når noen i Norge sier at de skal «ut fjorden» eller «opp i dalen»."),
        Snakk("Velg et land uten å si hvilket. Den andre får stille ti spørsmål på spansk: <¿Tiene costa? ¿Está al norte de Perú? ¿Es más grande que Chile?>")
      ], oppg: [
        O(1, "Hvilket land? a) <Es largo y estrecho y tiene costa en el oeste.> b) <Está entre Argentina y Brasil. Es pequeño y su capital es Montevideo.> c) <Es una isla grande en el Caribe. Su capital es La Habana.>", "a) Chile b) Uruguay c) Cuba"),
        O(2, "Svar etter meldingene: a) <¿Qué pasa los domingos en Bogotá?> b) <¿Por qué los turistas se equivocan en Buenos Aires?> c) <¿Quién vive cerca de un volcán?>", "a) <Cierran las calles a los coches y la gente sale en bicicleta.> b) <Porque el río es muy ancho y parece el mar.> c) <Mateo.>"),
        O(4, "Fire av de seks setningene kan sjekkes mot kartene i dette delkapitlet. Hvilke, og er de riktige? a) <Bolivia no tiene costa.> b) <Ecuador está al sur de Perú.> c) <En Paraguay hace calor.> d) <Panamá está entre Colombia y Costa Rica.> e) <La comida de Perú es buena.> f) <Brasil es el país más grande de Sudamérica.>", "a), b), d) og f) kan sjekkes. a) er riktig, b) er galt (Ecuador ligger nord for Peru), d) er riktig, og f) er riktig. c) og e) kan man ikke se på et kart."),
        W(5, "Velg ett av landene. Finn fem fakta i en kilde du stoler på, og skriv en tekst på spansk på minst åtte setninger. Ta med én sammenlikning med Norge, og oppgi kilden.", "<Chile está en el oeste de Sudamérica. Es muy largo y estrecho. En el norte hay un desierto muy seco y en el sur hay glaciares y fiordos. En eso es como Noruega. Pero Chile es dos veces más grande que Noruega y tiene muchos más habitantes: más de dieciocho millones. La capital es Santiago y está cerca de los Andes. En diciembre es verano, y mucha gente celebra la Navidad en la playa.>")
      ] },
      { navn: "Mexico", ferd: ["es9-mexico"], km: "KM12612 KM12616 KM12617", inn: [
        `Mexico er landet med **flest spansktalende** i verden, med rundt 130 millioner innbyggere (2025). Det ligger i Nord-Amerika, og er omtrent seks ganger så stort som Fastlands-Norge.`,
        gloser("mexico"),
        `### Før 1519

I det som nå er Mexico, fantes det store byer lenge før spanjolene kom. **Mayaene** bodde i sør og på Yucatán-halvøya. De hadde eget skriftspråk og en svært nøyaktig kalender. Pyramiden i **Chichén Itzá**, som kalles <El Castillo>, har fire trapper med 91 trinn hver, og ett trinn til på toppen.`,
        { f: trapp(), t: "Trappene i Chichén Itzá, regnet ut. Bygningen er også en kalender." },
        `**Aztekerne**, som kalte seg mexica, bygde hovedstaden **Tenochtitlan** på ei øy i en innsjø. Den var blant de største byene i verden da Hernán Cortés og soldatene hans kom i 1519. To år senere var byen ødelagt. Cortés hadde fått hjelp av andre folk som var fiender av aztekerne, og en koppeepidemi hadde drept svært mange. Mexico by ligger på samme sted i dag. Da den første T-banen ble gravd på 1960-tallet, dukket det opp et lite aztekisk tempel. Det står der ennå, midt i en stasjon.

På det meksikanske flagget sitter en ørn på en kaktus med en slange. Ifølge sagnet var det der, på akkurat det stedet, at aztekerne skulle bygge byen sin.`,
        { f: F.tidslinje([[1325, "Tenochtitlan bygges", "gronn"], [1521, "Byen faller", "rod"], [1810, "Opprøret begynner", "oransje"], [1821, "Mexico blir fritt", "bla"]], { fra: 1300, til: 1900 }), t: "Fire årstall. 1325 er det året sagnet og tradisjonen oppgir." },
        `Kampen for frihet fra Spania begynte 16. september 1810, da presten Miguel Hidalgo ringte med kirkeklokka i byen Dolores og ropte folk sammen. Sent på kvelden 15. september hvert år roper presidenten <¡Viva México!> fra balkongen i hovedstaden, og hele landet svarer.

### Språkene

Folkene ble ikke borte. Mexico regner **68 urfolksspråk** som nasjonale språk, og over sju millioner mennesker snakker et av dem. Fra **náhuatl**, språket til aztekerne, har ord vandret helt til norsk: tomat, sjokolade, avokado og chili.`,
        { tab: [["Mexico", "Spania", "Norsk"], ["<la computadora>", "<el ordenador>", "PC"], ["<el celular>", "<el móvil>", "mobil"], ["<el jugo>", "<el zumo>", "juice"], ["<el camión>", "<el autobús>", "buss"], ["<¿Bueno?>", "<¿Diga?>", "Hallo? (på telefon)"], ["<ustedes>", "<vosotros>", "dere"]], t: "I Spania er <el camión> en lastebil. Ta en ekstra kontroll før du venter på den." },
        `### El Día de Muertos

1. og 2. november minnes mange familier i Mexico sine døde. Hjemme pynter de et alter, <la ofrenda>, med bilder, lys, blomster og det de døde likte å spise og drikke. Mange går til kirkegården, vasker gravene og blir sittende der utover kvelden. Det er mat, musikk og fortellinger. Man gråter gjerne, og ler også.`,
        B("es-muertos", { navn: true, maks: 560 }, "<La ofrenda>. De oransje blomstene kalles <cempasúchil>, et ord fra náhuatl."),
        Les("La silla de mi abuelo", "Mateo skriver til Amina.", `<Me preguntas si el Día de Muertos es como Halloween. No, no es igual. En Halloween tienes miedo de los muertos. En el Día de Muertos los invitas a cenar.>

<En nuestra casa ponemos un altar para mi abuelo. Hay una foto, velas, flores y un vaso de agua, porque el viaje es largo. Mi abuela Carmen cocina mole, que es su plato favorito, y le pone mucho chile. Después dice: «A él le gusta así».>

<Mi abuela siempre habla de él en presente. «Tu abuelo es un hombre muy terco», dice. «No escucha.» Yo pienso que es bonito. Mi gato Taco duerme en la silla de mi abuelo todo el año, pero ese día mi abuela lo quita de allí.>

<No estamos tristes todo el tiempo. Comemos, contamos historias y al final alguien canta mal.>`, "<igual> = lik · <los invitas> = du inviterer dem · <el mole> = tykk saus med chili og krydder · <terco> = sta · <lo quita> = tar den bort · <alguien> = noen"),
        Feil("Mange tror at de dødes dag er meksikansk Halloween, fordi begge har hodeskaller og kommer på samme tid.", "De har ulik historie og ulikt innhold. Den ene er en minnefest med røtter både hos urfolk og i kirken. Den andre er mest maskerade og godteri."),
        Eks("Du skal skrive om en tradisjon på spansk, og bare bruke nåtid. Slik kan du bygge det opp.", "Når: <El 17 de mayo es la fiesta nacional de Noruega.>", "Hva folk gjør: <Los niños cantan y llevan banderas por la calle.>", "Hva man spiser og har på seg: <Comemos helado y mucha gente lleva un traje tradicional.>", "Hva du synes: <A mí me gusta, pero los zapatos son incómodos.>"),
        Tenk("Bestemoren til Mateo snakker om mannen sin i nåtid. Hva gjør det med teksten? Hvorfor tror du Mateo har lagt merke til det?", "Det gjør at han virker til stede, som en det går an å krangle med. Mateo merker det fordi alle andre ville brukt fortid om en som er død. For bestemoren er han ikke ferdig snakket med."),
        Snakk("Fortell på spansk om en tradisjon i din familie. Den må ikke være stor. <En mi casa siempre …, porque …> De som hører på, stiller ett spørsmål hver.")
      ], oppg: [
        O(1, "Hva heter det i Spania? a) <el celular> b) <la computadora> c) <el jugo> d) <¿Ustedes tienen hambre?>", "a) <el móvil> b) <el ordenador> c) <el zumo> d) <¿Vosotros tenéis hambre?> eller bare <¿Tenéis hambre?>"),
        O(2, "Svar etter teksten til Mateo: a) <¿Por qué ponen un vaso de agua en el altar?> b) <¿Qué plato cocina la abuela?> c) <¿Quién duerme en la silla del abuelo?>", "a) <Porque el viaje es largo.> b) <Cocina mole.> c) <El gato, Taco.>"),
        O(4, "Erobringen av Tenochtitlan forklares ofte med at spanjolene hadde bedre våpen. Hvilke to andre grunner står i teksten, og hvorfor er det viktig å ha dem med?", "Andre folk som var fiender av aztekerne, hjalp Cortés, og en koppeepidemi drepte svært mange. Tar man ikke med det, ser det ut som noen få hundre soldater vant alene, og da forsvinner alle de andre fra historien."),
        W(5, "Skriv til Mateo om en person eller et dyr familien din pleier å fortelle historier om. Hvis du vil, kan du finne på en. Bare nåtid, minst åtte setninger.", "<Querido Mateo: En mi familia siempre hablamos de una vaca. Se llama Dagros y vive en la granja de mi bisabuela. Es muy inteligente y abre las puertas con la nariz. Mi abuelo dice que entiende el tiempo mejor que la radio: si Dagros no quiere salir, llueve. En Navidad ponemos una foto de ella en la mesa. No es un altar, pero casi. Un abrazo>")
      ] },
      { navn: "Musikk, dans og en blå koffert", ferd: ["es9-musikk"], km: "KM12612 KM12617", inn: [
        `Under buene på Plaza de España sitter en mann og spiller gitar. En kvinne i rødt danser på ei treplate, og foran dem ligger en hatt med mynter i. Det er flamenco for turister, sier Lucía, men hun stopper likevel. Broren til kvinnen klapper. Skoene slår. Folk som gikk forbi, går ikke lenger.`,
        { f: F.bilde("es-flamenco", { anim: false, maks: 480 }), t: "Sang, gitar, dans og klapping. Alle fire er like viktige." },
        gloser("musikk"),
        `### Fem slags musikk

**Flamenco** kommer fra Andalucía. Den består av sang (<el cante>), dans (<el baile>) og gitar (<el toque>), og klappingen heter <las palmas>. <Los gitanos>, romfolket i Andalucía, har vært helt sentrale i utviklingen. Tekstene er korte og handler ofte om sorg, kjærlighet og urett.

**Tango** vokste fram i Buenos Aires og Montevideo sent på 1800-tallet, i havnestrøk der folk fra mange land bodde tett. Den spilles på <el bandoneón>, et trekkspill som egentlig kommer fra Tyskland.

**Mariachi** er fra Mexico: trompeter, fioliner, en liten gitar (<la vihuela>) og en svært stor (<el guitarrón>). De spiller i bryllup, bursdager og under vinduer.

**Cumbia** er fra kysten av Colombia. Fløytene kommer fra urfolk, trommene fra afrikanere som ble ført dit som slaver, og språket fra Spania.

**Son** er fra Cuba, der spansk gitar møtte afrikanske rytmer. Musikere fra Cuba og Puerto Rico tok den med til New York, og på 1960- og 70-tallet ble det **salsa** av den.`,
        { tab: [["Musikk", "Kommer fra", "Hør etter"], ["<el flamenco>", "<Andalucía>", "gitar, klapping, hese stemmer"], ["<el tango>", "<Argentina, Uruguay>", "bandoneon, brå stopp"], ["<el mariachi>", "<México>", "trompeter og fioliner sammen"], ["<la cumbia>", "<Colombia>", "tromme og jevn, slepende takt"], ["<la salsa>", "<Nueva York>, med røtter i Karibia", "blåsere, piano, congas"]], t: "Finn ett eksempel på hver og hør på dem i rekkefølge. Fem minutter holder." },
        `### Tocar og jugar

Å spille et instrument er <tocar>: <Toco la guitarra>. Å spille fotball eller et spill er <jugar>: <Juego al fútbol>. Blander du dem, forteller du at du leker med gitaren.

### Å si hva du synes

<Me gusta> kan alle. Det som gjør et svar interessant, er grunnen. Bruk minst ett ord om lyden og ett om det den gjør med deg:`,
        { tab: [["Om musikken", "Om deg"], ["<Es rápida, lenta, alegre, triste.>", "<Me pone triste.> gjør meg trist"], ["<Tiene mucho ritmo.>", "<Me da ganas de bailar.> gir meg lyst til å danse"], ["<La letra es bonita.>", "<Me recuerda a mi abuelo.> minner meg om"], ["<La voz es fuerte.>", "<Me aburre.> kjeder meg"]], t: "<Me pone, me da, me recuerda, me aburre> er faste uttrykk, bygd som <me gusta>." },
        Eks("Skriv hva du synes om en flamenco du har hørt, i tre ledd.", "Hva du hørte: <Es una canción lenta con guitarra y una voz muy fuerte.>", "Hva det gjorde med deg: <Al principio no me gusta, porque parece un grito.>", "Hva du tenkte så: <Pero al final me pone triste, y eso es interesante, porque no entiendo la letra.>"),
        Feil("Mange tror at flamenco er noe alle spanjoler danser.", "Den hører først og fremst til i Andalucía og noen områder like ved. Spania har mange andre tradisjoner: I Galicia i nord spiller man sekkepipe, og i Catalonia danser man <sardana> i ring."),
        `### To bygninger lenger borte

I parken like ved plassen ligger huset som Argentina bygde til utstillingen i 1929. I mange år har det vært danseskole. Unge fra Andalucía har altså lært flamenco i et argentinsk hus.

Gaven gikk også andre veien. I en park i Buenos Aires finnes <el Patio Andaluz>, en liten gård med fontene og benker, kledd med fliser fra Triana. Byen Sevilla sendte den over havet i 1929.

Da Jonas og de andre har gått forbi gitaristen, forbi Salamanca og Murcia, ser Amina en solhatt av papir over ryggen på en benk.`,
        Les("Banco de Málaga", "Klokka 11.17. Det er ingen oversettelse her, men du har det du trenger.", `<La señora tiene el pelo blanco, unos anteojos muy grandes y una mancha verde en la nariz. Está sentada en una maleta azul, con un periódico encima. Delante de ella hay dos vasos. En uno hay agua limpia. En el otro hay agua verde.>

<Está pintando.>

<– Perdone, señora –dice Lucía–. ¿Es suya esta maleta?>

<La señora mira el cojín gris en las manos de Jonas. Mira el sombrero. Mira los lápices. Después mira a Jonas.>

<– ¡Vos sos Jonas! –grita–. ¡Jonas, Oslo!>

<– Sí –dice Jonas–. Y usted está sentada en mi ropa.>`, "<los anteojos> = briller · <la mancha> = flekk · <sentado> = sittende · <¿es suya …?> = er … Deres? · <vos sos> = du er (Argentina, for <tú eres>)"),
        Sam([["Elvira", "Me llamo Elvira Sosa. Tengo sesenta y ocho años y soy de Buenos Aires."], ["Amina", "¿Por qué no busca su maleta en la estación?"], ["Elvira", "¡Claro que la busco! Llamo el martes. Digo: «Busco una valija celeste, chica»."], ["Lucía", "Y Rafael busca «maleta azul, pequeña»."], ["Jonas", "Es la misma maleta."], ["Elvira", "Es la misma valija."]], null, "<¡Claro que la busco!> = klart jeg leter etter den! <La misma> = den samme."),
        Sam([["Lucía", "¿Y qué está pintando?"], ["Elvira", "Los bancos. Tengo seis amigas en Buenos Aires. Los abuelos de Pilar son de Barcelona, los de Rosa son de Cádiz, los de Nélida son de Cuenca…"], ["Amina", "¡Una acuarela para cada amiga!"], ["Elvira", "Seis bancos para mis amigas. Y uno para mí. Mi abuela es de Segovia."], ["Jonas", "Pero hoy es Segovia, y usted está en Málaga."], ["Elvira", "Por la lluvia. El jueves no se puede pintar. Todo un día más tarde. Y a las dos y media sale mi tren."]], null, "<La acuarela> = akvarell. <No se puede pintar> = det går ikke an å male."),
        `Klokka er 11.25. Elvira har brukt en time på hver benk hele uka. Málaga er halvferdig, og Segovia er ikke påbegynt. Hun trekker på skuldrene og sier at mormoren hennes var en tålmodig dame.

Jonas åpner den lille kofferten. Han legger fram tolv fargeblyanter. Den blå og den gule er kortest, og nå er det lett å se hvorfor.

– <Con los lápices es más rápido>, sier Elvira sakte. – Med blyant først og vann etterpå. Hele uka har jeg hatt en boks fra en butikk for turister. Fire farger. Alle venninnene mine får **grønne** benker.

De deler arbeidet. Lucía tegner opp flisene på Segovia, for hun har sett dem hele livet. Amina legger det gule. Jonas får det blå. Elvira blir ferdig med Málaga og går mellom benkene med et glass i hver hånd og roper beskjeder. Kvart på ett setter hun seg foran Segovia, på sin egen pute, og gjør resten selv.`,
        { f: F.svg(600, 250, (() => { let s = ""; for (let i = 0; i < 12; i++) for (let j = 0; j < 3; j++) { const x = 60 + i * 40, y = 50 + j * 34, f = ["#2f6fb0", "#f1c84b", "#ffffff", "#4e9a63"][(i * 2 + j) % 4]; s += `<rect x="${x}" y="${y}" width="40" height="34" fill="${f}" stroke="#1d3f66" stroke-width="1.6"/><path d="M${x + 20} ${y + 6}l11 11-11 11-11-11z" fill="${f === "#ffffff" ? "#2f6fb0" : "#ffffff"}" stroke="#1d3f66" stroke-width="1"/>`; } return s + `<rect x="50" y="152" width="500" height="26" rx="4" fill="#d9a441" stroke="#1d3f66" stroke-width="2"/><rect x="50" y="178" width="500" height="46" fill="#2f6fb0" stroke="#1d3f66" stroke-width="2"/><rect x="205" y="72" width="190" height="46" rx="4" fill="#fffdf6" stroke="#1d3f66" stroke-width="2"/><text x="300" y="104" text-anchor="middle" font-size="27" font-weight="700" fill="#1d3f66" letter-spacing="3">SEGOVIA</text><rect x="22" y="40" width="28" height="184" fill="#c9824a" stroke="#1d3f66" stroke-width="2"/><rect x="550" y="40" width="28" height="184" fill="#c9824a" stroke="#1d3f66" stroke-width="2"/>`; })(), { alt: "En tegnet benk med fliser i blått, gult, grønt og hvitt og skiltet Segovia i midten", maks: 560 }), t: "Benken til Segovia, forenklet. Den ekte har også et bilde fra historien og et kart på bakken." },
        Sam([["Elvira", "Jonas, tu queso…"], ["Jonas", "¿Sí?"], ["Elvira", "Al principio pienso que es jabón."], ["Jonas", "No es jabón."], ["Elvira", "No. ¡Es dulce de leche en forma de ladrillo! Está riquísimo. Queda un poquito."]], null, "<El jabón> = såpe. <El dulce de leche> = argentinsk karamellkrem av melk og sukker. <El ladrillo> = murstein. <Riquísimo> = kjempegodt. <Queda un poquito> = det er bittelitt igjen."),
        `### Hva sporene betydde

Alt lå der fra mandag. Det var bare ikke satt sammen.`,
        { tab: [["Sporet", "Hva de trodde", "Hva det var"], ["lista med sju byer", "en reise", "sju benker på én plass"], ["alfabetet", "rart", "slik benkene står"], ["to glass vann", "tørst", "ett til å drikke, ett til å male"], ["avisa", "til å lese", "til å holde kofferten ren"], ["puta", "til å sove", "flisbenker er harde"], ["solhatten", "pynt", "hun satt ute hver dag"], ["<el banco>", "banken", "benken"], ["<Hoy me toca Huesca>", "en feil", "regnet flyttet alt én dag"]], t: "Åtte spor. Hvor mange hadde du?" },
        Tenk("Tre misforståelser holdt koffertene fra hverandre: <maleta/valija>, <sesenta/setenta> og <banco/banco>. Hva slags språkproblem er hver av dem?", "Den første er to ord for samme ting, fra to land. Den andre er to ord som låter nesten likt. Den tredje er ett ord med to betydninger. Alle kunne vært løst med et oppfølgingsspørsmål: Kan du beskrive den? Kan du gjenta? Hvilken?"),
        Les("Domingo, 18.10", "Santa Justa.", `Mormoren til Lucía ventet med maten til klokka tre, og Jonas sovnet ved bordet i halv fem-tida, for han hadde spist to ganger. Hugo fortalte historien om telefonen fem ganger, og for hver gang var han litt modigere.

På perrongen sjekker Jonas lappen på kofferten sin. Den har fått en til. Det står et telefonnummer på den, med siffer og med bokstaver.

– <¿Sesenta o setenta?> sier Lucía.

– <Siete>, sier Jonas. – <Cero.>

Dørene lukker seg. Amina har vindusplassen. Hun leter fram mobilen og skriver til Nerea: <Estoy en el tren. Estoy hablando con la señora de al lado. No la conozco.>`),
        Les("Cuaderno azul, la última página", "Et brev ligger limt inn. Det kom til Oslo tre uker senere, med et stort frimerke.", `<Queridos Jonas, Amina y Lucía:>

<Les escribo desde mi balcón. Acá empieza el otoño y tengo puesta la campera.>

<Mis amigas ya tienen sus bancos. Rosa llora y dice que Cádiz es demasiado verde. Yo le digo que es arte moderno.>

<El mío está en la pared de la cocina, al lado de la ventana. Segovia es el más bonito de los siete. El azul no es perfecto. Se nota que lo hace un chico que tiene prisa. Por eso me gusta.>

<Todos los años viajo a Sevilla con una lista. En esta lista nunca hay personas, solo bancos. El año que viene va a ser diferente.>

<Jonas: busco ese queso en todo Buenos Aires y nadie lo conoce. ¿Podés mandarme uno? Pongo mi dirección abajo. Con todas las letras.>

<Un abrazo grande,>

<Elvira>`, "<les escribo> = jeg skriver til dere · <tengo puesta> = jeg har på meg · <el mío> = min · <se nota> = det merkes · <va a ser diferente> = kommer til å bli annerledes · <¿podés …?> = kan du …? (Argentina) · <la dirección> = adressen"),
        { navn: "Test deg selv", gjor: `- Nevn åtte land der spansk er hovedspråk, og pek dem ut på et kart.
- Forklar <el Día de Muertos> for en som tror det er Halloween.
- Hvor kommer cumbia fra, og hvem har gitt den hva?
- Si hva du synes om en sang, med to grunner.
- Fortell hele historien om kofferten på spansk, i ti setninger i nåtid.` }
      ], oppg: [
        O(1, "<Toco> eller <juego>? a) ____ el piano. b) ____ al tenis. c) ____ a las cartas. d) ____ el tambor.", "a) <Toco> b) <Juego> c) <Juego> d) <Toco>"),
        O(3, "Hvilken musikk? a) <Es de Buenos Aires y Montevideo, y tiene un acordeón pequeño.> b) <Es de Andalucía, con guitarra y palmas.> c) <Es de México, con trompetas y violines.>", "a) <el tango> b) <el flamenco> c) <el mariachi>"),
        O(4, "Elvira bruker <vos sos>, <¿podés?>, <acá>, <campera> og <valija>. Skriv om til spansk fra Spania.", "<tú eres, ¿puedes?, aquí, chaqueta, maleta>"),
        O(4, "Hva mener Elvira med <En esta lista nunca hay personas, solo bancos>? Hva har endret seg?", "Hun har reist til Sevilla hvert år for å male, og planene hennes har handlet om steder. Denne gangen møtte hun noen. Neste år kommer det til å stå navn på lista også."),
        W(5, "Skriv svarbrevet fra Jonas. Han skal takke, fortelle hvordan det går, si noe om været og forklare hvordan osten skal spises. Minst tolv setninger.", "<Querida Elvira: Gracias por su carta. En Oslo hace frío todavía, pero hay sol y la nieve está sucia. Amina habla en el ascensor. Los vecinos bajan ahora por la escalera. Yo estoy aprendiendo los números otra vez. En el paquete hay un queso. No se come con cuchara. Hay que cortar una rebanada muy fina y ponerla en el pan. No es jabón y no es dulce de leche, pero yo ahora pienso que un poco sí. En febrero vamos a volver a Sevilla. ¿Qué bancos hay en su lista? Nosotros podemos llevar los colores. Un abrazo, Jonas>")
      ] }
    ],
    sam: ["**Et kart i hodet:** Spansk er hovedspråk i 18 land i Latin-Amerika. Andes går langs hele vestkysten, og årstidene er omvendt i sør.", "**Et land med lag på lag:** I Mexico lever 68 urfolksspråk ved siden av spansk, og de døde blir bedt på middag 2. november.", "**Musikk med reiserute:** Flamenco, tango, mariachi, cumbia og salsa har alle blitt til der folk fra flere steder møttes.", "**Ett språk, mange ord:** <Maleta> og <valija>, <móvil> og <celular>, <chaqueta> og <campera>. Alle er riktige. Spør når du er i tvil."]
  }]);
}];
