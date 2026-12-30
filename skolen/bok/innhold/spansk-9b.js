/* Spansk 9, kapittel 1: Før avreise. Kort repetisjon av 8. trinn. */
BOKER["spansk-9"].mer = [...(BOKER["spansk-9"].mer || []), () => {
  const { ut, gloser, skjema, boy, Sam, D, lapp, O, W, Les, Feil, Regel, Tenk, Snakk, Visste, Eks, B } = BOKER["spansk-9"].verktoy();
  return ut([{
    navn: "Før avreise", laer: ["å lese ukjente ord høyt med riktig uttale og trykk", "å hilse, fortelle hvem du er, og bruke tall og klokke", "hvordan kjønn, flertall og adjektiv henger sammen", "å bøye vanlige verb i nåtid, sammen med <ser> og <tener>", "å si hva du liker, stille spørsmål og svare nei"],
    inn: [`Kofferten er blå, liten og lånt av onkelen til Jonas. Moren hans har skrevet «Jonas, Oslo» på lappen i håndtaket og bedt ham om å skrive telefonnummeret under. Han sier at han skal gjøre det etterpå.

Det er åtte dager til avreise. Klassen til Jonas og Amina i Oslo skal på utveksling til klassen til Lucía Romero i Sevilla. Jonas skal bo hjemme hos Lucía, og Amina to etasjer lenger opp, hos Nerea, som går i samme klasse.

Dette kapitlet er for dem som har glemt litt siden i fjor, og for dem som ikke er sikre på hva de har glemt. Kan du alt, går det fort. Kan du ikke alt, er det her du bør bruke tida, for resten av boka bygger på det.`,
      { rad: [{ f: F.esFolk("Lucía", { b: 100 }), t: "**Lucía**, Sevilla" }, { f: F.esFolk("Jonas", { b: 100 }), t: "**Jonas**, Oslo" }, { f: F.esFolk("Amina", { b: 100 }), t: "**Amina**, Oslo" }], t: "Tre av fire i gruppa. Den fjerde er Nerea, som helst ikke vil tegnes." }],
    del: [
      { navn: "Slik høres det ut", km: "KM12614", inn: [
        `Spansk skrives nesten akkurat slik det sies. Når du kan reglene på denne sida, kan du lese høyt en tekst du ikke forstår et ord av. Det er en merkelig, men nyttig evne.

### Vokalene

Det er fem vokaler, og hver av dem har bare én lyd. De er korte og rene, uansett hvor i ordet de står. <A> er som i «takk». <E> er som i «hest». <I> er som i «liten». <O> er som norsk å i «gått». <U> er som norsk o i «bok». Det er de to siste nordmenn bommer på: <uno> sies omtrent «onå», med norsk o først og å til slutt.

### Konsonantene som er annerledes`,
        { tab: [["Skrives", "Sies omtrent", "Eksempel"], ["<h>", "ingenting", "<hola>, <hermano>"], ["<ñ>", "nj", "<España>, <mañana>"], ["<ll>, <y>", "j", "<llave>, <yo>"], ["<j>, og <g> foran e, i", "h, langt bak i halsen", "<jueves>, <gente>"], ["<c> foran e, i, og <z>", "som th i engelsk «think»", "<cine>, <zapato>"], ["<qu>", "k", "<queso>, <quiero>"], ["<ch>", "tsj", "<churro>, <noche>"], ["<rr>, og r først i ordet", "lang, rullende r", "<perro>, <rojo>"], ["<b> og <v>", "samme lyd, som en myk b", "<bien>, <vivo>"]], t: "Uttalen i det meste av Spania. I Latin-Amerika og deler av Sør-Spania er <c> og <z> som en s." },
        `I Sevilla hører du ofte s der boka sier th. <Gracias> blir «grasias». Mange slipper dessuten s-en på slutten av ordene, så <los dos> kan høres ut som «lo do». Det er ikke slurv. Det er dialekten der, slik vi har dialekter i Norge.

### Trykket

Hvert ord har én stavelse som sies sterkest. To regler og et tegn sier hvilken:

1. Slutter ordet på **vokal, n eller s**, ligger trykket på **nest siste** stavelse: <casa> sies **ca**-sa, <hablan> sies **ha**-blan, og <martes> sies **mar**-tes.
2. Slutter det på en **annen konsonant**, ligger trykket på **siste** stavelse: <hotel>, <Madrid>, <hablar>.
3. Har ordet **aksent**, ligger trykket der: <estación>, <Málaga>, <autobús>.`,
        Eks("Hvor ligger trykket i <maleta>, <Cádiz>, <español> og <jueves>?", "<Maleta> slutter på vokal. Trykket ligger på nest siste: ma-**le**-ta.", "<Cádiz> har aksent, og den bestemmer: **Cá**-diz. Uten aksenten ville trykket ligget til slutt.", "<Español> slutter på l, som verken er vokal, n eller s. Trykket ligger på siste: es-pa-**ñol**.", "<Jueves> slutter på s. Trykket ligger på nest siste: **jue**-ves."),
        `Noen ganger er aksenten bare der for å skille to korte ord som ellers ville vært like: <tú> (du) og <tu> (din), <él> (han) og <el> (bestemt artikkel), <sí> (ja) og <si> (hvis). Spørreordene har alltid aksent: <qué>, <cómo>, <dónde>.`,
        Feil("Mange tror at aksenten er pynt som man kan sette på til slutt, hvis man har tid.", "Aksenten er en del av rettskrivingen. <Papa> er en potet i Latin-Amerika og mange steder i Andalucía, og <papá> er pappa. Skriv den med en gang når du lærer ordet."),
        Visste("Spørsmål og utrop har tegn i begge ender på spansk: <¿Qué tal?> og <¡Hola!> Da vet du allerede i starten av setningen hvordan du skal lese den. Spansk er alene blant de store språkene om å gjøre det slik."),
        Tenk("Navnet <Sevilla> har ingen aksent. Hvor ligger trykket, og hvordan sies <ll>?", "Trykket ligger på nest siste stavelse, for ordet slutter på vokal: Se-**vi**-lla. <Ll> sies som j."),
        Snakk("Les høyt, sakte først og så i vanlig fart: <Hola, me llamo Jonas. Vivo en Oslo. El jueves hablo con Lucía y el lunes viajo a España.> Ta det opp på mobilen. Hør etter tre ting: er <u> og <o> riktige, er h-en i <hola> borte, og ligger trykket på **jue**-ves?")
      ], oppg: [
        O(1, "Hvilken bokstav er stum i <hermano>, <hotel> og <ahora>?", "h"),
        O(2, "Skriv av ordene og strek under stavelsen med trykk: a) <ventana> b) <ciudad> c) <música> d) <comen>", "a) ven-**ta**-na b) ciu-**dad** c) **mú**-si-ca d) **co**-men"),
        O(3, "Tre av ordene mangler aksenten: <estacion>, <trabajar>, <adios>, <joven>, <cafe>. Hvilke tre, og hvor skal den stå?", "<Estación>, <adiós> og <café>. <Trabajar> og <joven> skal ikke ha noen."),
        O(4, "<Joven> har ikke aksent, men flertallet <jóvenes> har det. Forklar hvorfor.", "Trykket ligger på jo i begge. <Joven> slutter på n, så regelen gir trykk på nest siste, og det er jo. <Jóvenes> har tre stavelser, og regelen ville gitt trykk på ve. Derfor må aksenten til for å holde trykket på jo."),
        W(5, "Lag en huskeregel på to setninger som kan forklare spansk trykk til en som aldri har hatt faget. Prøv den på fire ord du velger selv.", "«Vokal, n eller s: trykk på nest siste. Alt annet: siste, og ser du en strek, så vinner den.» Prøvd på <mesa>, <reloj>, <examen> og <lápiz>.")
      ] },
      { navn: "Navn, tall og klokke", km: "KM12609 KM12610", inn: [
        `De første minuttene i et nytt land består av de samme fem setningene. Lær dem så godt at de kommer uten at du tenker. Da har du hodet fritt til å forstå svaret.`,
        Sam([["Lucía", "¡Hola, Jonas! ¿Qué tal?"], ["Jonas", "Muy bien, gracias. ¿Y tú?"], ["Lucía", "Bien también. ¿A qué hora llega el tren?"], ["Jonas", "A las cinco menos veinte."], ["Lucía", "¡Perfecto! Hasta el lunes."]], ["Hei, Jonas! Hvordan går det?", "Veldig bra, takk. Og du?", "Også bra. Når kommer toget?", "Tjue på fem.", "Perfekt! Vi sees mandag."], "Uka før avreise. <Hasta> + tidspunkt betyr «vi sees da»."),
        { tab: [["Spansk", "Norsk"], ["<Me llamo Amina.>", "Jeg heter Amina."], ["<Tengo catorce años.>", "Jeg er fjorten år."], ["<Soy de Noruega.>", "Jeg er fra Norge."], ["<Vivo en Oslo con mi madre.>", "Jeg bor i Oslo med moren min."], ["<Encantado. / Encantada.>", "Hyggelig å møte deg. (gutt / jente)"], ["<Hasta luego.>", "Vi sees senere. Ha det."]], t: "Å fortelle hvem du er." },
        `Legg merke til alderen. På spansk **har** man år: <Tengo catorce años>. Sier du <soy catorce>, sier du at du er tallet fjorten.

### Tallene

Fra 0 til 15 må de pugges. Etterpå er det et system: 16 til 29 skrives i ett ord, og fra 31 settes tier og ener sammen med <y>.`,
        { tab: [["0–9", "10–19", "20–29", "Tierne"], ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => [`<${F.es.tall(i, "m")}>`.replace("<un>", "<uno>"), `<${F.es.tall(10 + i, "m")}>`, `<${F.es.tall(20 + i, "m")}>`.replace("veintiún", "veintiuno"), [20, 30, 31, 40, 50, 60, 70, 80, 90, 100][i] + ` <${i === 2 ? "treinta y uno" : F.es.tall([20, 30, 31, 40, 50, 60, 70, 80, 90, 100][i], "m")}>`])], t: "Se på <sesenta> (60) og <setenta> (70). Én bokstav skiller dem." },
        `### Klokka

<¿Qué hora es?> er spørsmålet. Svaret har <es la> bare når klokka er ett, og ellers <son las>. Det er timene du teller, og de er flere: <Es la una. Son las tres.>

Fra hel til halv legger du til med <y>. Fra halv til neste hele trekker du fra med <menos>. Halv er <y media>, og kvart er <cuarto>. Norsk regner halvtimen mot den timen som kommer. Spansk regner den fra den som har vært.`,
        { rad: [{ f: F.klokke(3, 15), t: "<Son las tres y cuarto.>" }, { f: F.klokke(4, 40), t: "<Son las cinco menos veinte.>" }, { f: F.klokke(1, 30), t: "<Es la una y media.>" }], t: "Kvart over tre, tjue på fem og halv to." },
        Feil("Mange tror at halv fire heter <las cuatro y media>, fordi det står «fire» på norsk.", "Halv fire er tre timer og en halv: <las tres y media>. <Las cuatro y media> er halv fem, og da er du en time for sen."),
        `**Når** noe skjer, sies med <a>: <a la una>, <a las cinco>. Ukedagene er <lunes, martes, miércoles, jueves, viernes, sábado, domingo>. De skrives med liten bokstav, og det gjør månedene også. En dato er <el> + tall + <de> + måned: <el 22 de febrero>.`,
        Tenk("Toget kommer <a las cinco menos veinte>. Lucía må gå hjemmefra tre kvarter før. Når er det? Skriv det på spansk.", "Tjue på fem er 16.40. Tre kvarter før er 15.55: <a las cuatro menos cinco>."),
        Snakk("Ring en venn, eller spill begge rollene: Hils, spør hvordan det går, si hva du heter, hvor gammel du er og hvor du bor, og avtal å snakkes klokka halv åtte. Ta det en gang til uten å se i boka.")
      ], oppg: [
        O(1, "Skriv på spansk: a) Jeg heter Jonas. b) Jeg er fjorten år. c) Jeg er fra Norge.", "a) <Me llamo Jonas.> (eller <Soy Jonas.>) b) <Tengo catorce años.> c) <Soy de Noruega.>"),
        O(2, "Skriv klokkeslettene på spansk: a) 13.00 b) 10.15 c) 7.30 d) 8.45", "a) <Es la una.> b) <Son las diez y cuarto.> c) <Son las siete y media.> d) <Son las nueve menos cuarto.>"),
        O(3, "Skriv tallene med bokstaver: a) 16 b) 22 c) 47 d) 60 e) 71", "a) <dieciséis> b) <veintidós> c) <cuarenta y siete> d) <sesenta> e) <setenta y uno>"),
        O(4, "Jonas skriver: <Soy catorce años y el tren llega a las tres media.> Finn to feil og rett dem.", "<Tengo catorce años y el tren llega a las tres y media.> Man har år på spansk, og <y> må være med foran <media>."),
        W(5, "Skriv en presentasjon av deg selv på minst seks setninger, som du kan bruke første dag i Sevilla. Ta med noe som ikke står i boka.", "<¡Hola! Me llamo Amina y tengo catorce años. Soy de Oslo. Vivo con mi madre y mis dos hermanos. Juego al baloncesto los martes. Hablo noruego, inglés y un poco de español. No me gusta el pescado seco.>")
      ] },
      { navn: "Ting og hvordan de er", km: "KM12614", inn: [
        `Alle substantiv på spansk har et kjønn, også bord og stoler. Det finnes bare to: **hankjønn** (<masculino>) og **hunkjønn** (<femenino>). Kjønnet har ingenting med tingen å gjøre. Det bestemmer hvilken artikkel og hvilke endelser som følger med, og derfor må du vite det. Norsk har det på samme måte: Ingen kan forklare hvorfor det heter *ei* dør og *et* vindu.`,
        { tab: [["", "Hankjønn", "Hunkjønn"], ["en, ei", "<un tren>", "<una maleta>"], ["bestemt", "<el tren>", "<la maleta>"], ["noen", "<unos trenes>", "<unas maletas>"], ["bestemt flertall", "<los trenes>", "<las maletas>"]], t: "Norsk henger «-en» bak ordet. Spansk setter <el> eller <la> foran." },
        `De fleste ord på <-o> er hankjønn, og de fleste på <-a> er hunkjønn. Ord på <-ción> og <-dad> er hunkjønn: <la estación>, <la ciudad>. Noen lurer deg: <el día>, <el mapa>, <el problema>, <la mano>, <la foto>, <la moto>. Lær ordet med artikkelen, så slipper du å gjette.

Et lite særtilfelle er <el agua>. Ordet er hunkjønn, men får <el> fordi <la agua> er tungt å si når trykket ligger på den første a-en. Adjektivet røper kjønnet: <el agua fría>.

### Flertall

Etter vokal kommer <-s>, og etter konsonant <-es>: <casa, casas> og <tren, trenes>. En <z> til slutt blir <c>: <lápiz, lápices>. Aksenten faller bort når trykket havner riktig uten den: <estación, estaciones>.

### Adjektiv

Adjektivet kommer som regel **etter** substantivet, og det får samme kjønn og tall. På norsk sier vi «den blå kofferten». På spansk er rekkefølgen «kofferten blå».`,
        { tab: [["Type", "Entall", "Flertall"], ["på <-o>", "<rojo, roja>", "<rojos, rojas>"], ["på <-e>", "<verde>", "<verdes>"], ["på konsonant", "<azul>", "<azules>"], ["nasjonalitet", "<español, española>", "<españoles, españolas>"]], t: "Stort sett er det bare de på <-o> og nasjonalitetene som har egen form i hunkjønn." },
        Eks("Skriv «to små, blå kofferter» på spansk.", "Koffert er <la maleta>, altså hunkjønn. To kofferter: <dos maletas>.", "Liten er <pequeño>. Hunkjønn flertall: <pequeñas>.", "Blå er <azul>. Flertall etter konsonant: <azules>. Det har ingen egen hunkjønnsform.", "Samlet: <dos maletas pequeñas y azules>. To adjektiv etter hverandre bindes gjerne med <y>."),
        Feil("Mange tror at det holder å bøye artikkelen, og skriver <las maletas azul>.", "Alt som hører til ordet, bøyes: <las maletas azules>. På norsk gjør vi det samme: «de blå koffertene er store»."),
        B("es-clase", { navn: true, maks: 560 }, "Klasserommet. Dekk til navnene og si dem med artikkel."),
        Tenk("Hva er forskjellen på <un amigo noruego> og <una amiga noruega>? Hvor mange steder i hver gruppe ser du kjønnet?", "Den første er en norsk venn som er gutt eller mann, den andre en norsk venn som er jente eller kvinne. Kjønnet vises tre steder: i artikkelen, i substantivet og i adjektivet."),
        { gjor: "Se deg rundt i rommet. Skriv opp åtte ting med artikkel og ett adjektiv: <la silla negra>, <el libro viejo>. Slå opp høyst tre av ordene. Kontroller kjønnet på dem i ordboka, der det står m eller f." }
      ], oppg: [
        O(1, "Sett inn <el> eller <la>: a) ____ mesa b) ____ libro c) ____ ciudad d) ____ mapa", "a) <la mesa> b) <el libro> c) <la ciudad> d) <el mapa>"),
        O(2, "Skriv i flertall: a) <el tren rápido> b) <la calle larga> c) <el lápiz azul>", "a) <los trenes rápidos> b) <las calles largas> c) <los lápices azules>"),
        O(3, "Oversett: a) en rød koffert b) de spanske guttene c) ei grønn dør", "a) <una maleta roja> b) <los chicos españoles> c) <una puerta verde>"),
        O(4, "Finn feilene: <La problema es que las habitaciones son pequeño.>", "<El problema es que las habitaciones son pequeñas.> <Problema> er hankjønn selv om det slutter på a, og <habitaciones> er hunkjønn flertall."),
        W(5, "Beskriv en koffert så nøyaktig at en annen kan kjenne den igjen blant ti. Bruk minst fire adjektiv og fortell hva som er i den.", "<Es una maleta pequeña, gris y bastante vieja. Tiene dos ruedas negras y una pegatina roja. Dentro hay tres camisetas blancas, un libro largo y un pijama gordo.>")
      ] },
      { navn: "Verbene i nåtid", km: "KM12614", inn: [
        `På norsk er verbet likt for alle: jeg bor, du bor, de bor. På spansk forteller endelsen hvem det gjelder. Derfor kan man droppe <yo> og <tú>: <Vivo en Oslo> kan bare bety at **jeg** bor i Oslo.

Infinitiven slutter på <-ar>, <-er> eller <-ir>. Ta bort de to siste bokstavene, så står stammen igjen. Sett på endelsen som passer.`,
        boy(["hablar", "comer", "vivir"], "De tre gruppene. <-er> og <-ir> er like, unntatt hos <nosotros> og <vosotros>."),
        `<Usted> (høflig du) har samme form som <él> og <ella>. <Ustedes> har samme form som <ellos>.

### Ser og tener

To av de aller vanligste verbene følger ikke reglene. Du møter dem i nesten hver eneste setning, så pugg dem nå. <Ser> har beholdt nesten ingenting av infinitiven, mens <tener> har egne former i <yo>, <tú>, <él> og <ellos>.`,
        boy(["ser", "tener"], "<Ser> er å være, <tener> er å ha."),
        `<Tener> brukes også om en del vi sier med «er» på norsk: <tengo hambre> (jeg er sulten), <tengo sed> (jeg er tørst), <tengo sueño> (jeg er trøtt), <tengo frío> (jeg fryser) og <tengo prisa> (jeg har det travelt).`,
        Eks("Hva betyr <Comemos a las tres>, og hvordan vet du hvem det handler om?", "Stammen er <com->, fra <comer>, å spise.", "Endelsen <-emos> hører til <nosotros>.", "Altså: Vi spiser klokka tre. Det trengs ikke noe <nosotros> foran, men det er lov hvis du vil understreke at det er **vi**."),
        Les("El grupo", "Lucía skriver til klassen sin før besøket.", `<¡Hola a todos! El lunes llegan los noruegos. Son catorce alumnos y dos profesores. Jonas vive una semana en mi casa. Tiene catorce años, es de Oslo y habla español bastante bien, pero lee mejor que habla. Amina vive en casa de Nerea, en el quinto piso. Es simpática y juega al baloncesto. Los dos comen de todo, pero Amina no come cerdo.>

<Una cosa importante: en Noruega cenan a las cinco. Tenemos que ser pacientes.>`, "<los noruegos> = nordmennene · <el alumno> = elev · <el quinto piso> = femte etasje · <de todo> = alt mulig · <tenemos que ser> = vi må være · <bastante> = ganske · <lee mejor que habla> = leser bedre enn han snakker · <el cerdo> = svin · <pacientes> = tålmodige"),
        Feil("Mange tror at de må ha med personordet hver gang, og skriver <Yo vivo en Oslo y yo tengo catorce años y yo juego …>", "<Vivo en Oslo, tengo catorce años y juego …> Endelsen sier det allerede. Med <yo> foran hvert verb høres det ut som du retter på noen."),
        Tenk("I teksten står det <cenan>. Hvem er «de», og hvor kan du se det?", "Folk i Norge, nordmenn. Endelsen <-an> sier «de», og setningen begynner med <en Noruega>.")
      ], oppg: [
        O(1, "Bøy verbet: a) yo (hablar) b) tú (comer) c) ella (vivir) d) nosotros (estudiar)", "a) <hablo> b) <comes> c) <vive> d) <estudiamos>"),
        O(2, "Hvem gjør det? a) <Escribes un mensaje.> b) <Bebemos agua.> c) <Leen el periódico.>", "a) du b) vi c) de (eller dere, høflig)"),
        O(3, "Fyll inn <ser> eller <tener> i riktig form: a) Lucía ____ de Sevilla. b) Lucía y Hugo ____ un perro. c) Nosotros ____ hambre. d) ¿Tú ____ noruega?", "a) <es> b) <tienen> c) <tenemos> d) <eres>"),
        O(4, "Rett meldingen: <Yo tene catorce años y vives en Oslo. Mis padres trabaja en un hospital.>", "<Tengo catorce años y vivo en Oslo. Mis padres trabajan en un hospital.>"),
        W(5, "Skriv fem setninger om en du kjenner godt, uten å røpe navnet. En annen skal gjette hvem det er.", "<Tiene quince años y vive cerca de mi casa. Es muy alto. Habla mucho y escucha poco. Come siempre dos bocadillos. Tiene una bici verde.>")
      ] },
      { navn: "Like, spørre og si nei", km: "KM12610 KM12611", inn: [
        `### Me gusta

<Me gusta el fútbol> betyr at jeg liker fotball, men ordrett står det «fotballen behager meg». Det er tingen som gjør noe, og verbet retter seg etter den. Én ting eller et verb gir <gusta>, flere ting gir <gustan>.`,
        { tab: [["Hvem", "Én ting, et verb", "Flere ting"], ["jeg", "<me gusta el mar>", "<me gustan los gatos>"], ["du", "<te gusta leer>", "<te gustan los churros>"], ["han, hun", "<le gusta el té>", "<le gustan las plantas>"], ["vi", "<nos gusta salir>", "<nos gustan los perros>"], ["dere", "<os gusta el sol>", "<os gustan las fiestas>"], ["de", "<les gusta cantar>", "<les gustan los coches>"]], t: "Tingen har artikkel: <Me gusta el fútbol>, ikke <me gusta fútbol>." },
        `Vil du si hvem, legger du til <a>: <A Lucía le gusta el flamenco>. <Le> er med likevel. Hvor godt du liker det, viser du med <mucho> (mye), <bastante> (ganske godt) og <nada> (ikke noe): <No me gusta nada>.

### Å si nei

<No> settes rett foran verbet, og det er alt: <No hablo italiano>. Har setningen et lite ord som <me> eller <le>, står <no> foran det også: <No me gusta el frío>. På spansk kan man ha to nei-ord uten at de opphever hverandre, slik de gjør på norsk: <No como nunca carne>. Ordrett står det «jeg spiser ikke aldri kjøtt», og det betyr helt enkelt at jeg aldri gjør det.

### Spørreordene`,
        { tab: [["Spansk", "Norsk", "Eksempel"], ["<¿qué?>", "hva", "<¿Qué comes?>"], ["<¿quién?>", "hvem", "<¿Quién es?>"], ["<¿dónde?>", "hvor", "<¿Dónde vives?>"], ["<¿cuándo?>", "når", "<¿Cuándo llegas?>"], ["<¿cómo?>", "hvordan", "<¿Cómo estás?>"], ["<¿cuánto?>", "hvor mye", "<¿Cuánto cuesta?>"], ["<¿cuántos? ¿cuántas?>", "hvor mange", "<¿Cuántas maletas hay?>"], ["<¿por qué?>", "hvorfor", "<¿Por qué no vienes?>"]], t: "Svaret på <¿por qué?> begynner med <porque>, i ett ord og uten aksent." },
        `Et ja- og nei-spørsmål lages bare med tegnene og tonen: <Vives en Oslo> blir <¿Vives en Oslo?> Du trenger ikke flytte på noe, og det finnes ikke noe «gjør du», slik som engelsk {en:do you}.`,
        Sam([["Lucía", "¿Te gustan los perros, Jonas?"], ["Jonas", "Sí, me gustan mucho. ¿Por qué?"], ["Lucía", "Porque Churro duerme en tu cama."], ["Jonas", "¿Es un perro grande?"], ["Lucía", "No es grande. Es enorme."]], ["Liker du hunder, Jonas?", "Ja, veldig godt. Hvorfor det?", "Fordi Churro sover i senga di.", "Er det en stor hund?", "Han er ikke stor. Han er enorm."]),
        Feil("Mange tror at <me gusta> bøyes som andre verb, og skriver <yo gusto los perros>.", "Det er hundene som «behager»: <Me gustan los perros>. Tenk på det norske «det smaker meg»."),
        Tenk("Still et spørsmål til dette svaret: <Porque hace frío.>", "For eksempel <¿Por qué llevas abrigo?> eller <¿Por qué no salimos?> Det må begynne med <¿Por qué …?>"),
        { navn: "Test deg selv", gjor: `Kan du svare på disse uten å bla tilbake, er du klar for avreise:

- Si alderen din, klokka nå og datoen i dag på spansk.
- Bøy <vivir> og <tener> i alle seks personer.
- Skriv «de grønne dørene» på spansk.
- Si to ting du liker og én du ikke liker.
- Still tre spørsmål til Lucía, med tre ulike spørreord.` }
      ], oppg: [
        O(1, "Sett inn <gusta> eller <gustan>: a) Me ____ el chocolate. b) Me ____ las naranjas. c) Te ____ bailar.", "a) <gusta> b) <gustan> c) <gusta>"),
        O(2, "Gjør setningene nektende: a) <Vivo en Sevilla.> b) <Me gusta el té.> c) <Tenemos prisa.>", "a) <No vivo en Sevilla.> b) <No me gusta el té.> c) <No tenemos prisa.>"),
        O(3, "Hvilket spørreord mangler? a) ¿____ llega el tren? – A las cinco. b) ¿____ vive Nerea? – En el quinto piso. c) ¿____ hermanos tienes? – Dos.", "a) <Cuándo> (eller <A qué hora>) b) <Dónde> c) <Cuántos>"),
        O(4, "Forklar med egne ord hvorfor det heter <A mis padres les gusta el café> med <gusta>, selv om foreldrene er to.", "Verbet retter seg etter det som blir likt, og det er kaffen, som er én ting. At foreldrene er flere, vises i <les>."),
        W(5, "Lag et intervju med fem spørsmål til en spansk elev, med fem ulike spørreord. Skriv også svarene du tror du får.", "<¿Cómo te llamas? – Me llamo Nerea. ¿Dónde vives? – En Sevilla. ¿Cuántos años tienes? – Catorce. ¿Qué haces los sábados? – Juego al tenis. ¿Por qué estudias inglés? – Porque quiero viajar.>")
      ] }
    ],
    sam: ["Jeg kan lese høyt et spansk ord jeg ikke kjenner, og vet hvor trykket ligger.", "Jeg kan hilse, si hvem jeg er, og avtale et klokkeslett.", "Jeg kan bøye artikkel, substantiv og adjektiv så de passer sammen.", "Jeg kan bøye vanlige verb på <-ar>, <-er> og <-ir>, og dessuten <ser> og <tener>.", "Jeg kan si hva jeg liker, spørre med åtte spørreord og svare nei."]
  }]);
}];
