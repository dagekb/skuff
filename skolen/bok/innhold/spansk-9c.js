/* Spansk 9, kapittel 2: mandag. Hverdagen, refleksive og uregelmessige verb, hus og husarbeid. */
BOKER["spansk-9"].mer = [...(BOKER["spansk-9"].mer || []), () => {
  const { ut, gloser, skjema, boy, Sam, D, lapp, lista, O, W, Les, Feil, Regel, Tenk, Snakk, Visste, Eks, B } = BOKER["spansk-9"].verktoy();
  return ut([{
    navn: "Lunes: feil koffert", laer: ["å fortelle om dagen din fra du våkner til du sover", "å bruke refleksive verb, som <levantarse> og <acostarse>", "de vanligste verbene som skifter vokal eller har rare former", "å beskrive et hjem og si hvor ting er", "å si hva du må gjøre, og hvem sin tur det er"],
    inn: [Les("Lunes 22 de febrero, 16.40", "Santa Justa, Sevilla. 19 grader, sol.", `Toget stopper så mykt at Jonas ikke merker det. Han har sovet siden Córdoba. Alle reiser seg samtidig, Amina roper at han må skynde seg, og han tar den lille, blå kofferten i hylla ved døra.

På perrongen står Lucía med rød genser og et skilt der det står **Oslo**, som om det var byen selv hun skulle hente. Hun kysser alle to ganger på kinnet. Jonas slår hodet i skiltet.

Først klokka seks, på rommet til Hugo, åpner han kofferten for å finne brunosten han har med til foreldrene til Lucía. Det ligger ingen brunost der. Det ligger en pute, en solhatt, et par store solbriller, tolv fargeblyanter i et etui av stoff, og en brettet lapp.

– Dette er ikke mitt, sier Jonas.

Lucía leser lappen høyt. Så ser hun på klokka på veggen.

– Den som eier denne, sier hun, – var på toget til **Sevilla** som kom fram tjue på fem. Og klokka halv seks i dag skulle vedkommende være i Barcelona.`),
      { f: lista(), t: "Lappen fra kofferten. Det står ikke noe navn på den, og ikke noe på baksiden." },
      Tenk("Fra Sevilla til Barcelona er det omtrent 1000 kilometer på vei. Hvor fort måtte eieren ha reist for å rekke avtalen klokka 17.30, hvis vedkommende gikk rett ut av toget 16.40?", "Fra 16.40 til 17.30 er det 50 minutter. 1000 km på 50 minutter er 1200 km i timen. Det er raskere enn et vanlig passasjerfly, og da er ikke turen til og fra flyplassen med. Noe stemmer ikke.")],
    del: [
      { navn: "Me levanto: refleksive verb", ferd: ["es9-refleksiv"], km: "KM12614", inn: [
        `Hjemme hos familien Romero får Jonas låne tannbørste, håndkle og et skjema. Skjemaet er laget av Hugo, som er elleve år, og viser hvem som bruker badet når. Alle verbene på det slutter på noe underlig: <ducharse>, <lavarse>, <peinarse>.

### Hva er et refleksivt verb?

Det er et verb der den som gjør noe, også er den det gjøres med. På norsk sier vi «jeg vasker **meg**» og «hun setter **seg**». Spansk har det samme, men bruker det oftere. Å våkne, å stå opp og å dusje er refleksive på spansk, men ikke på norsk.

I ordboka henger <-se> bakpå infinitiven. Når du bøyer verbet, flytter det lille ordet seg foran og skifter etter person.`,
        boy(["levantarse", "ducharse"], "Endelsene er helt vanlige <-ar>-endelser. Det nye er det lille ordet foran."),
        `Du har kunnet et slikt verb siden første time: <Me llamo Jonas> betyr egentlig «jeg kaller meg Jonas».

### Hvor står det lille ordet?

- Foran det bøyde verbet: <Me ducho>.
- <No> kommer aller først: <No me ducho>.
- Når verbet står i infinitiv, henges det på slutten: <Quiero ducharme>. Ordet følger fortsatt personen: <ducharme, ducharte, ducharse>.

Etter <voy a>, <quiero>, <puedo> og <tengo que> kan du velge. <Voy a ducharme> og <me voy a duchar> betyr det samme, og begge er like gode.`,
        Eks("Skriv «Vi legger oss klokka elleve, men Hugo legger seg klokka ti».", "Verbet er <acostarse>. For «vi» er det lille ordet <nos> og endelsen <-amos>: <nos acostamos>.", "For Hugo er det lille ordet <se>. Stammen skifter fra o til ue, som du får forklart i 2C: <se acuesta>.", "Samlet: <Nos acostamos a las once, pero Hugo se acuesta a las diez.>"),
        `### Med og uten

Mange av verbene finnes i to utgaver. Uten det lille ordet gjør man noe med en annen eller noe annet.`,
        { tab: [["Refleksivt", "Ikke refleksivt"], ["<Me lavo.> Jeg vasker meg.", "<Lavo el coche.> Jeg vasker bilen."], ["<Me despierto.> Jeg våkner.", "<Despierto a Hugo.> Jeg vekker Hugo."], ["<Se acuesta.> Hun legger seg.", "<Acuesta al niño.> Hun legger barnet."], ["<Me llamo Jonas.> Jeg heter Jonas.", "<Llamo a Jonas.> Jeg ringer til Jonas."], ["<Me voy.> Jeg drar herfra.", "<Voy al cine.> Jeg går på kino."]], t: "Den lille <a>-en foran <Hugo> og <Jonas> kommer du til i 2D." },
        `Når det gjelder kroppen eller klær, sier man ikke «min» og «din». Det lille ordet har allerede fortalt hvem det er: <Me lavo las manos> (jeg vasker hendene mine), <Se pone la chaqueta> (hun tar på seg jakka).`,
        Feil("Mange tror at det lille ordet alltid er <se>, fordi det står slik i ordboka, og skriver <Yo se levanto a las siete>.", "Ordboka viser bare grunnformen. Det lille ordet må passe til personen: <Me levanto a las siete>. Tenk på norsk: Man sier ikke «jeg setter seg»."),
        Sam([["Hugo", "¿Quién se ducha primero?"], ["Jonas", "Yo me ducho por la noche."], ["Hugo", "¿Por la noche? ¿Y no te duchas por la mañana?"], ["Jonas", "No. Por la mañana duermo."]], ["Hvem dusjer først?", "Jeg dusjer om kvelden.", "Om kvelden? Og du dusjer ikke om morgenen?", "Nei. Om morgenen sover jeg."]),
        Tenk("Hva er forskjellen på <Lucía se peina> og <Lucía peina a Churro>? Tegn eller forklar.", "I den første grer Lucía sitt eget hår. I den andre grer hun hunden."),
        Snakk("Si bøyningen av <levantarse> høyt i takt, som en regle: <me levanto, te levantas, se levanta …> Ta <ducharse> etterpå uten å se. Får du til <os ducháis> uten å nøle, sitter det.")
      ], oppg: [
        O(1, "Sett inn det lille ordet: a) Yo ____ ducho. b) Tú ____ levantas. c) Nosotros ____ lavamos.", "a) <me> b) <te> c) <nos>"),
        O(3, "Med eller uten lite ord? a) Lucía ____ pone el abrigo. b) Jonas ____ llama a su madre. c) Yo ____ llamo Nerea.", "a) <se pone> b) uten: <Jonas llama a su madre> (han ringer henne) c) <me llamo>"),
        O(4, "Forklar for en på 8. trinn hvorfor det er feil å skrive <Me lavo mis manos>.", "<Me> sier allerede hvem hendene hører til. Med <mis> sier man det to ganger. Spansk bruker artikkelen: <Me lavo las manos>."),
        W(5, "Skriv regler for badet i et hjem med fem personer og ett bad. Bruk minst fem refleksive verb i ulike personer.", "<Los padres se duchan a las seis. Hugo se lava los dientes en la cocina. Jonas se ducha por la noche. Lucía se peina en su habitación. Si no nos levantamos a tiempo, ¡no nos duchamos!>")
      ] },
      { navn: "Dagen min", ferd: ["es9-dagen"], km: "KM12610 KM12611", inn: [
        gloser("dagen"),
        `Uttalen: <Despertarse> og <desayunar> har fire stavelser hver, så ta dem i biter: des-per-**tar**-se, de-sa-yu-**nar**. H-en i <hacer> er stum.

### Å binde sammen en dag

En dag fortalt med «jeg våkner, jeg står opp, jeg spiser» blir ei liste. Det som gjør den til en fortelling, er ordene mellom.`,
        { tab: [["Når", "Hvor ofte", "Rekkefølge"], ["<por la mañana> om morgenen", "<siempre> alltid", "<primero> først"], ["<por la tarde> om ettermiddagen", "<todos los días> hver dag", "<después, luego> etterpå"], ["<por la noche> om kvelden", "<a veces> av og til", "<antes de comer> før jeg spiser"], ["<a las ocho> klokka åtte", "<nunca> aldri", "<al final> til slutt"]], t: "Plukk ett ord fra hver kolonne, så har du en god setning." },
        `Med klokkeslett bytter <por> plass med <de>: <por la mañana>, men <a las siete de la mañana>. Etter <antes de> og <después de> står verbet i infinitiv: <antes de cenar> er «før jeg spiser middag», og også «før du spiser» eller «før vi spiser». Hvem det er, sier resten av setningen.`,
        B("es-dia", { navn: true, maks: 640 }, "Dagen til Lucía. Verbene står i infinitiv. Si dem i jeg-form."),
        Les("Un lunes normal", "Lucía forteller Jonas hvordan uka blir.", `<Me despierto a las siete, pero me levanto a las siete y cuarto, porque la cama es muy buena. Me ducho, me visto y desayuno con Hugo. Desayuno poco: un vaso de leche y una tostada.>

<Salimos de casa a las ocho y diez. Las clases empiezan a las ocho y media y terminan a las dos y media. En el recreo como un bocadillo.>

<Como en casa a las tres, con mi madre. Mi padre come en el trabajo. Después descanso un poco y hago los deberes. Los lunes y los jueves tengo entrenamiento de fútbol y los viernes bailo flamenco. Cenamos a las nueve y media, todos juntos. Me acuesto a las once.>

<Hugo dice que él se acuesta a las diez. No es verdad.>`, "<la tostada> = ristet brød · <el recreo> = friminutt · <el entrenamiento> = trening · <juntos> = sammen · <no es verdad> = det er ikke sant"),
        `### To klokker

Legg merke til tidene. Det store måltidet, <la comida>, kommer klokka tre, etter skolen. Middagen om kvelden, <la cena>, kommer halv ti. En nordmann som har spist frokost klokka sju og venter på middag klokka fire, får en lang dag.`,
        { tab: [["", "Lucía", "Jonas"], ["<desayunar>", "7.45", "7.15"], ["<comer>", "15.00", "11.00 (matpakke)"], ["<merendar>", "18.00", "finnes ikke"], ["<cenar>", "21.30", "16.30"], ["<acostarse>", "23.00", "22.30"]], t: "Samme døgn, to dager." },
        Eks("Bygg ut setningen <Ceno> til den sier når, med hvem og hvorfor.", "Når: <Ceno a las nueve y media>.", "Med hvem: <Ceno a las nueve y media con mi familia>.", "Hvorfor: <Ceno a las nueve y media con mi familia porque mi padre trabaja hasta tarde>.", "Hvor ofte, helt først: <Todos los días ceno …> Nå har den alt."),
        Feil("Mange tror at <tarde> bare betyr ettermiddag, og leser <Me acuesto tarde> som «jeg legger meg om ettermiddagen».", "<La tarde> med artikkel er ettermiddagen. <Tarde> alene er **sent**: Jeg legger meg sent. Det motsatte er <temprano>."),
        Tenk("Hugo sier at han legger seg klokka ti. Hva i teksten til Lucía sier noe om hvorvidt det stemmer, og hvem ville du ha spurt for å få det bekreftet?", "Lucía skriver <No es verdad>. Middagen er halv ti, så det blir knapt tid. En tredje person, for eksempel moren, vet det best. Den som skriver teksten, er ikke nødvendigvis nøytral."),
        Snakk("Fortell om en vanlig tirsdag i ett minutt. Lag bare fem stikkord først, ikke hele setninger. Ta det opp. Bruk minst tre av ordene i tabellen over.")
      ], oppg: [
        O(2, "Svar etter teksten *Un lunes normal*: a) <¿A qué hora se levanta Lucía?> b) <¿Dónde come?> c) <¿Qué hace los viernes?>", "a) <Se levanta a las siete y cuarto.> b) <Come en casa.> c) <Baila flamenco.>"),
        O(3, "Sett inn <por> eller <de>: a) Estudio ____ la tarde. b) El tren sale a las seis ____ la mañana. c) ____ la noche leo un poco.", "a) <por> b) <de> c) <Por>"),
        O(4, "Sammenlign dagen til Lucía med dagen din. Skriv fire setninger på spansk med <pero>.", "For eksempel: <Lucía cena a las nueve y media, pero yo ceno a las cinco. Ella come en casa, pero yo como en el instituto. Las clases de Lucía empiezan a las ocho y media, pero mis clases empiezan a las ocho. Ella se acuesta a las once, pero yo me acuesto antes.>"),
        W(5, "Skriv om den dårligste morgenen du kan tenke deg, på minst åtte setninger i nåtid. Alt skal gå galt i riktig rekkefølge.", "<Son las siete y el despertador no suena. Me despierto a las ocho. Me levanto y no hay luz. Me ducho con agua fría. No encuentro los zapatos. Primero desayuno y después veo que la leche está mala. Salgo de casa a las ocho y media. El autobús sale a las ocho y veintinueve. Al final llego al instituto. Es domingo.>")
      ] },
      { navn: "Støvelen: verb som skifter vokal", ferd: ["es9-vokalskifte"], km: "KM12614", inn: [
        `<¿Puedes dormir en la cama de Hugo?> spør Lucía. Jonas kan svare <puedo>, men han leter etter ordet i ordboka og finner det ikke. Der står det bare <poder>.

Mange vanlige verb skifter vokal i stammen når de bøyes. Endelsene er de du kan fra før. Det er den siste vokalen i stammen som strekker seg.`,
        { tab: [["Skifte", "Infinitiv", "Jeg", "Vi"], ["e blir ie", "<querer> ville", "<quiero>", "<queremos>"], ["o blir ue", "<poder> kunne", "<puedo>", "<podemos>"], ["e blir i", "<pedir> be om", "<pido>", "<pedimos>"], ["u blir ue", "<jugar> spille", "<juego>", "<jugamos>"]], t: "Tre skifter, og <jugar>, som er alene om sitt." },
        `### Hvorfor en støvel?

<Nosotros> og <vosotros> skifter aldri. Skriver du bøyningen i to kolonner og rammer inn de fire formene som skifter, får du omrisset av en støvel. Derfor kalles de støvelverb.`,
        boy(["dormir", "querer"], "Se etter hvor vokalen skifter, og hvor den ikke gjør det."),
        `Det er ikke tilfeldig hvilke former det er. Skiftet kommer når trykket ligger på stammen. Si <duermo> høyt: Trykket er på **duer**, og o-en har strukket seg til ue. Si <dormimos>: Trykket har flyttet seg til endelsen, og da får o-en stå i fred.

Skriv gjerne formene i to kolonner i kladdeboka et par ganger. Det samme skjer i ord som er i slekt: <puerta> (dør) og <portero> (portvakt), <siete> (sju) og <setenta> (sytti).

### Hvilke verb er det?

Du kan ikke se det på infinitiven. <Volver> skifter, <comer> gjør det ikke. Lær derfor alltid to former på en gang: <volver, vuelvo>.`,
        { tab: [["e → ie", "o → ue", "e → i"], ["<empezar, empiezo> begynne", "<volver, vuelvo> komme tilbake", "<pedir, pido> be om, bestille"], ["<pensar, pienso> tenke", "<dormir, duermo> sove", "<repetir, repito> gjenta"], ["<entender, entiendo> forstå", "<encontrar, encuentro> finne", "<servir, sirvo> servere"], ["<preferir, prefiero> foretrekke", "<costar, cuesta> koste", "<vestirse, me visto> kle på seg"], ["<cerrar, cierro> lukke", "<acostarse, me acuesto> legge seg", "<seguir, sigo> fortsette"]], t: "Den siste gruppa har bare verb på <-ir>." },
        Eks("Bøy <volver> i alle personer.", "Stammen er <volv->, og o blir ue inne i støvelen.", "Støvelen: <vuelvo, vuelves, vuelve, vuelven>.", "Utenfor støvelen: <volvemos, volvéis>.", "Kontroll: Endelsene er <-o, -es, -e, -emos, -éis, -en>, helt som i <comer>."),
        Feil("Mange tror at når verbet først skifter, skifter det overalt, og skriver <nosotros quieremos>.", "<Nosotros queremos> og <vosotros queréis>. De to står alltid utenfor støvelen."),
        Sam([["Amina", "¿Cuándo vuelve tu padre?"], ["Lucía", "Vuelve a las nueve. ¿Quieres cenar aquí?"], ["Amina", "Sí, pero mañana empezamos temprano."], ["Lucía", "Entonces cenamos pronto. A las nueve y cuarto."]], ["Når kommer faren din tilbake?", "Han kommer klokka ni. Vil du spise middag her?", "Ja, men i morgen begynner vi tidlig.", "Da spiser vi tidlig. Kvart over ni."]),
        Tenk("Verbet <mostrar> (vise) skifter o til ue. Du har aldri sett det bøyd. Skriv formene for <yo>, <ellos> og <nosotros>, og si hvor sikker du er på hver.", "<Muestro, muestran, mostramos.> Alle er sikre når man vet hvilket skifte det er: De to første er i støvelen, den siste er utenfor."),
        Snakk("Spør og svar med en annen, fort: <¿Quieres …? ¿Puedes …? ¿Prefieres … o …? ¿Entiendes …?> Svar med hele setninger i jeg-form. Hvert spørsmål begynner i støvelen, og det gjør svaret også.")
      ], oppg: [
        O(1, "Hva heter infinitiven? a) <duermes> b) <pienso> c) <pide> d) <juegan>", "a) <dormir> b) <pensar> c) <pedir> d) <jugar>"),
        O(3, "Sett verbet i riktig form: a) Las clases ____ (empezar) a las ocho y media. b) Nosotros no ____ (entender) la lista. c) ¿Cuánto ____ (costar) el billete? d) ¿Vosotros ____ (poder) venir?", "a) <empiezan> b) <entendemos> c) <cuesta> d) <podéis>"),
        O(4, "En elev skriver: <Mi hermano y yo dormimos en el salón y mis padres dormen en el dormitorio.> Hvilken form er feil, og hvorfor er den andre riktig?", "<Dormen> skal være <duermen>, for «de» er i støvelen. <Dormimos> er riktig, for «vi» er utenfor."),
        W(5, "Skriv en dialog på seks replikker der minst fem ulike støvelverb er med, og der minst ett står i <nosotros>.", "<– ¿Quieres jugar al fútbol? – No puedo, prefiero dormir. – ¿Duermes por la tarde? – Sí. Vuelvo a casa y me acuesto. – ¿Y cuándo empezamos el trabajo de inglés? – Pues… pensamos en eso mañana.>")
      ] },
      { navn: "Hago, salgo, digo: uregelmessige verb", ferd: ["es9-uregel"], km: "KM12614", inn: [
        `De verbene som brukes mest, er de mest slitte. Slik er det på norsk også: Ingen kan regne seg fram til at «å gå» blir «gikk». Trøsten er at du møter dem så ofte at de fester seg av seg selv.

### Rare bare i jeg-formen

Den største gruppa har en uvanlig form i <yo>, og resten går etter reglene. Mange av dem får en g.`,
        { tab: [["Infinitiv", "Jeg", "Du", "Betyr"], ["<hacer>", "<hago>", "<haces>", "gjøre, lage"], ["<salir>", "<salgo>", "<sales>", "gå ut, dra"], ["<poner>", "<pongo>", "<pones>", "legge, sette"], ["<traer>", "<traigo>", "<traes>", "ta med hit"], ["<conocer>", "<conozco>", "<conoces>", "kjenne"], ["<saber>", "<sé>", "<sabes>", "vite, kunne"], ["<ver>", "<veo>", "<ves>", "se"]], t: "Lær jeg-formen, så kan du resten." },
        `### Rare på to måter

Tre vanlige verb har både en egen jeg-form **og** vokalskifte.`,
        boy(["tener", "venir", "decir"], "Utenfor støvelen er de helt vanlige."),
        `### Ir

<Ir> (å gå, å dra) likner ikke på infinitiven i det hele tatt: <voy, vas, va, vamos, vais, van>. Det er tre bokstaver på det lengste i entall, og du trenger det hver dag.

### Saber eller conocer?

Norsk har «vite», «kjenne» og «kunne». Spansk deler det annerledes:

- <Saber> er å **vite** noe, eller å **kunne** noe man har lært: <Sé la respuesta. Sé nadar.>
- <Conocer> er å **kjenne** folk, steder og ting: <Conozco Madrid.>
- <Poder> er å kunne fordi det er **mulig** akkurat nå: <Hoy no puedo nadar, tengo fiebre.>`,
        Regel("Den lille a-en", `Når en bestemt person er den det gjøres noe med, settes <a> foran: <Conozco a Lucía. Llamo a mi madre. Busco a la señora.> Foran ting er den borte: <Conozco Sevilla. Busco la maleta.> Norsk har ikke noe slikt, så den er lett å glemme. Kjæledyr får den gjerne også: <Busco a mi perro.>`),
        Eks("<Saber>, <conocer> eller <poder>? «Vi vet ikke hvem hun er, og vi kjenner ingen i Barcelona.»", "«Vet» er kunnskap: <no sabemos quién es>.", "«Kjenner» er folk: <no conocemos>.", "«Ingen» er en person, så a-en må være med: <a nadie>.", "Samlet: <No sabemos quién es y no conocemos a nadie en Barcelona.>"),
        Sam([["Lucía", "¿Sabes el número de teléfono de tu madre?"], ["Jonas", "Sí, claro. ¿Por qué?"], ["Lucía", "Porque tu maleta no está aquí. ¿Está el número en la maleta?"], ["Jonas", "Digo la verdad: no está."]], ["Kan du telefonnummeret til moren din?", "Ja, selvsagt. Hvorfor det?", "Fordi kofferten din ikke er her. Står nummeret på den?", "Jeg sier det som det er: Det står ikke der."]),
        Feil("Mange tror at <sé> og <se> er samme ord, siden de høres like ut.", "<Sé> med aksent er «jeg vet». <Se> uten er det lille ordet i <se levanta>. <No sé> er en av de nyttigste setningene du kan."),
        Tenk("Amina sier: <Conozco a una chica que sabe tocar la guitarra, pero hoy no puede.> Hvorfor bruker hun tre ulike verb?", "Hun **kjenner** ei jente (person, <conocer>), jenta **kan** spille fordi hun har lært det (<saber>), men i dag er det ikke **mulig** (<poder>)."),
        Snakk("Lag en kjede: Den ene sier en infinitiv, den andre svarer med jeg-formen i en hel setning. <Hacer. – Hago los deberes. Salir. – Salgo a las ocho.> Bytt etter ti verb.")
      ], oppg: [
        O(1, "Skriv jeg-formen: a) <hacer> b) <salir> c) <saber> d) <ver> e) <decir>", "a) <hago> b) <salgo> c) <sé> d) <veo> e) <digo>"),
        O(2, "Trengs den lille <a>-en? a) Busco ____ mi hermano. b) Busco ____ mi libro. c) ¿Conoces ____ Nerea? d) Veo ____ la torre.", "a) <a> b) nei c) <a> d) nei"),
        O(3, "<Saber>, <conocer> eller <poder>? a) ¿____ (tú) Triana? b) No ____ (yo) qué hora es. c) Hugo no ____ salir hoy, está enfermo.", "a) <Conoces> b) <sé> c) <puede>"),
        O(4, "Finn tre feil: <Yo hace los deberes y después salo con Lucía. No conozco Nerea muy bien.>", "<Yo hago los deberes y después salgo con Lucía. No conozco a Nerea muy bien.>"),
        W(5, "Skriv hva du vet, og hva du ikke vet, om den som eier den blå kofferten. Bruk <sé que>, <no sé si> (om), <no sé quién> og <conozco>.", "<Sé que la persona viaja en tren. Sé que tiene doce lápices de colores. No sé si es un hombre o una mujer. No sé quién es. No conozco a nadie con un sombrero así.>")
      ] },
      { navn: "Hjemme hos Lucía", ferd: ["es9-hus"], km: "KM12611 KM12612", inn: [
        `De fleste i spanske byer bor i leilighet, <un piso>. Familien Romero bor i tredje etasje uten heis i Triana, bydelen på andre siden av elva. Det tar Lucía to minutter å vise fram alt, og Jonas ti minutter å forstå det.`,
        B("es-casa", { navn: true, maks: 600 }, "Et hus med det meste. Leiligheten til Lucía har verken hage eller garasje."),
        gloser("hus"),
        `Uttalen: <Habitación> har stum h og trykk på slutten. <Silla> og <sillón> har j-lyd: «sija», «sijon». <Estantería> har aksent på i-en, så den sies for seg selv.

### Hvor er tingene?

Skal du si at noe **finnes**, bruker du <hay>: <Hay una silla en el pasillo>. Skal du si **hvor** en bestemt ting er, bruker du <está>: <La silla está en el pasillo>. Mer om forskjellen står i 3B. Her er ordene du trenger etterpå.`,
        { tab: [["Spansk", "Norsk", "Eksempel"], ["<en>", "i, på", "<en la mesa>"], ["<encima de>", "oppå, over", "<encima del armario>"], ["<debajo de>", "under", "<debajo de la cama>"], ["<al lado de>", "ved siden av", "<al lado de la puerta>"], ["<entre>", "mellom", "<entre la mesa y la pared>"], ["<detrás de>", "bak", "<detrás del sofá>"], ["<delante de>", "foran", "<delante de la ventana>"]], t: "<De> og <el> smelter alltid sammen til <del>." },
        Les("Tu casa durante una semana", "Lapp på døra til Hugo. Hugo sover på madrass hos Lucía.", `<Hola, Jonas: esta es mi habitación. Durante una semana es tu habitación. Hay reglas.>

<La cama está al lado de la ventana. Churro duerme debajo de la cama. A veces duerme encima. En el armario hay sitio para tu ropa, a la izquierda. A la derecha están mis cosas. No hay que tocar mis cosas.>

<El baño está al final del pasillo. La luz del baño no está dentro, está fuera, al lado de la puerta. Si apago la luz cuando estás dentro, es un accidente.>

<La llave está encima de la nevera. No pregunto por qué.>

<Hugo>`, "<durante> = i løpet av · <la regla> = regel · <el sitio> = plass · <no hay que tocar> = man skal ikke røre · <al final de> = innerst i · <apagar> = slå av · <si> = hvis"),
        Eks("Beskriv rommet: Lampa står på skrivebordet, og skrivebordet står mellom senga og døra.", "Lampa er bestemt, og vi sier hvor den er: <La lámpara está …>", "Oppå skrivebordet: <encima del escritorio>, for <de> + <el> blir <del>. <En el escritorio> går også bra.", "<El escritorio está entre la cama y la puerta.> <Entre> har ikke <de> etter seg."),
        Feil("Mange tror at <la habitación> bare er soverom, og at <el piso> bare er en leilighet.", "<Habitación> kan være et hvilket som helst rom, men brukes mest om soverom. <Piso> er leilighet, men også etasje: <Vivo en el tercer piso>. I Latin-Amerika er det dessuten ofte gulvet."),
        `Vil du være en god gjest, si noe pent. <¡Qué bonito!> om ting i hankjønn og <¡Qué bonita!> om ting i hunkjønn. <¡Qué grande es tu cocina!> går alltid hjem.`,
        Visste("Mange hjem i Sevilla mangler oppvarming i hvert rom, for vinteren er kort. Derfor kan det være kaldere inne enn ute i februar. Tradisjonen er et rundt bord med varmeovn under og en tykk duk som når til gulvet: <la mesa camilla>. Da er i hvert fall beina varme."),
        Tenk("Hvorfor skriver Hugo <No hay que tocar mis cosas> og ikke <no tienes que tocar mis cosas>? Hva ville det siste betydd?", "<No tienes que> betyr «du trenger ikke». Da ville det vært valgfritt. <No hay que> brukes om det man ikke skal gjøre."),
        Snakk("Beskriv rommet ditt for en som tegner etter det du sier. Tegneren kan bare spørre på spansk: <¿Dónde está …? ¿Hay …?> Sammenlign tegningen med virkeligheten.")
      ], oppg: [
        O(1, "Hvilket rom er det? a) <Aquí cocinamos.> b) <Aquí me ducho.> c) <Aquí duermo.> d) <Aquí vemos la tele.>", "a) <la cocina> b) <el baño> c) <el dormitorio> (eller <la habitación>) d) <el salón>"),
        O(2, "Svar etter lappen til Hugo: a) <¿Dónde está la llave?> b) <¿Dónde duerme Churro?> c) <¿Dónde está la luz del baño?>", "a) <Está encima de la nevera.> b) <Duerme debajo de la cama, y a veces encima.> c) <Está fuera, al lado de la puerta.>"),
        O(4, "Hugo har skrevet en setning som egentlig er en trussel, men som ser ut som et uhell. Finn den, og forklar hva han mener.", "<Si apago la luz cuando estás dentro, es un accidente.> Han later som om det skjer ved et uhell, men han varsler det på forhånd. Da er det med vilje."),
        W(5, "Skriv en annonse for en leilighet som er dårligere enn annonsen gir inntrykk av. Minst seks setninger, og alt som står der, skal være sant.", "<Piso muy tranquilo, lejos de todo. Hay tres habitaciones pequeñas y muy cómodas para personas pequeñas. La cocina está en el pasillo. No necesitas nevera: en invierno la casa es fría. Desde la ventana del baño hay vistas a otra ventana. Tiene muchos vecinos simpáticos y muy despiertos.>")
      ] },
      { navn: "Hjelpe til", ferd: ["es9-hjelpe"], km: "KM12610 KM12613", inn: [
        gloser("hjelpe"),
        `Uttalen: <Fregar> har myk g. <Planchar> har tsj-lyd: «plantsjar». I <justo> er j-en en h langt bak i halsen.

### Jeg må: tener que

<Tener que> + infinitiv er «å måtte». Bare <tener> bøyes: <Tengo que limpiar, tienes que limpiar, tenemos que limpiar>. Ordet <que> har ikke noe tilsvarende på norsk, og det er nettopp derfor det blir glemt.

### Man må: hay que

<Hay que> + infinitiv gjelder alle og ingen: «man må», «det må gjøres». Det er likt hver gang. Forskjellen er nyttig å kunne høre. Når noen sier <Hay que sacar la basura> og ser på deg, er det du som må gå.`,
        { tab: [["Spansk", "Norsk"], ["<Tengo que fregar los platos.>", "Jeg må vaske opp."], ["<Hugo tiene que ordenar su habitación.>", "Hugo må rydde rommet sitt."], ["<Hay que hacer la compra.>", "Noen må handle."], ["<No tienes que cocinar.>", "Du trenger ikke lage mat."], ["<No hay que gritar.>", "Man skal ikke rope."]], t: "Se på de to siste. Med <no> skiller de to seg enda mer. (<No hay que> kan av og til også bety at det ikke trengs.)" },
        `### Hvem sin tur?

<Me toca> betyr «det er min tur». Det virker som <me gusta>: <me toca, te toca, le toca, nos toca, os toca, les toca>. Man kan legge til hvem: <Me toca a mí. Te toca a ti. Le toca a Hugo.> Det brukes i husarbeid, i kø, i kortspill og ellers når noe går på omgang: <Hoy me toca cocinar>.`,
        Sam([["Hugo", "Hoy no me toca a mí."], ["Lucía", "Sí, te toca a ti. Es lunes."], ["Hugo", "Pero tenemos un invitado. El invitado puede ayudar."], ["Jonas", "Claro. ¿Qué tengo que hacer?"], ["Hugo", "¿Lo ves? A él le gusta."]], ["I dag er det ikke min tur.", "Jo, det er din tur. Det er mandag.", "Men vi har en gjest. Gjesten kan hjelpe.", "Selvfølgelig. Hva må jeg gjøre?", "Ser du? Han liker det."]),
        { f: lapp("Tareas de casa", [["lunes · fregar los platos", "Hugo"], ["martes · poner la mesa", "Lucía"], ["miércoles · la compra", "mamá"], ["jueves · la basura", "Hugo"], ["viernes · cocinar", "papá"], ["sábado · limpiar el baño", "¿?"]], { b: 460 }), t: "Lista på kjøleskapet. Lørdag er det plutselig ingen som vet." },
        Eks("Skriv «Lucía og jeg må dekke bordet, men det er ikke vår tur».", "«Må» er <tener que>. «Lucía og jeg» er vi: <Lucía y yo tenemos que>.", "Dekke bordet er <poner la mesa>, i infinitiv.", "Ikke vår tur: <no nos toca>. Du kan legge til <a nosotros>.", "Samlet: <Lucía y yo tenemos que poner la mesa, pero no nos toca (a nosotros).>"),
        Feil("Mange tror at <tengo limpiar> er nok, siden «må» bare er ett ord på norsk.", "<Tengo que limpiar.> Uten <que> har setningen mistet limet. Husk at det er tre biter: <tener>, <que>, infinitiv."),
        Les("Cuaderno azul, página 1", "Lunes por la noche. Skrevet av Amina, med tegninger i margen av Lucía.", `<La maleta no es de Jonas. Es azul, como la maleta de Jonas, y pequeña, como la maleta de Jonas. Pero no hay queso marrón.>

<Dentro hay:>

- <un cojín plano y gris>
- <un sombrero para el sol>
- <unas gafas de sol muy grandes>
- <doce lápices de colores, casi todos cortos. El azul y el amarillo son los más cortos>
- <una lista con siete ciudades>

<No hay ropa de invierno. No hay nombre. No hay teléfono.>

<Lucía dice que la persona trabaja y viaja mucho. Jonas dice que la persona tiene su queso. Yo digo que la lista es muy rara. Mañana tenemos que ir a la estación. Hay una oficina de objetos perdidos.>`, "<el queso marrón> = brunost · <el cojín> = pute · <plano> = flat · <los lápices de colores> = fargeblyanter · <los más cortos> = de korteste · <raro> = merkelig · <la oficina de objetos perdidos> = hittegodskontor"),
        Tenk("Hvilke to ting i lista til Amina passer dårlig sammen med ei reise til León og Segovia i februar? Finn ut eller gjett hvordan været er der, og ta vare på svaret til kapittel 5.", "Solhatten og de store solbrillene, og at det ikke er noen vinterklær der. León og Segovia ligger høyt, og det er kaldt i februar. Været står i 5B."),
        { navn: "Test deg selv", gjor: `Svar uten å bla:

- Fortell om morgenen din med fire refleksive verb.
- Bøy <poder> i alle personer. Hvilke to former står utenfor støvelen?
- Hva er jeg-formen av <hacer>, <salir>, <poner> og <saber>?
- Beskriv hvor senga di står, med to ulike stedsuttrykk.
- Hva er forskjellen på <tengo que> og <hay que>?` }
      ], oppg: [
        O(1, "Sett sammen paret: <hacer>, <poner>, <sacar>, <fregar> med <la basura>, <los platos>, <la cama>, <la mesa>.", "<hacer la cama>, <poner la mesa>, <sacar la basura>, <fregar los platos>"),
        O(2, "Svar etter lista på kjøleskapet: a) <¿A quién le toca fregar los platos?> b) <¿Qué día le toca a Lucía?> c) <¿Qué tiene que hacer papá el viernes?>", "a) <Le toca a Hugo.> b) <El martes.> c) <Tiene que cocinar.>"),
        O(3, "<Tener que> eller <hay que>? a) ____ llevar pasaporte. (alle) b) Amina ____ llamar a su madre. c) (Nosotros) ____ salir a las ocho.", "a) <Hay que> b) <tiene que> c) <Tenemos que>"),
        O(4, "Er det rettferdig at en gjest på ei uke må hjelpe til? Skriv tre setninger for og to imot på spansk.", "For: <Jonas come aquí todos los días. Cinco personas trabajan más rápido que cuatro. Así aprende español.> Imot: <Es un invitado. No sabe dónde están las cosas.>"),
        W(5, "Skriv en uryddig, men høflig melding til familien du bor hos. Du har glemt å gjøre det som var din tur. Forklar hvorfor, og si hva du skal gjøre i stedet.", "<Hola a todos: Lo siento mucho. Hoy me toca a mí poner la lavadora, pero no entiendo la lavadora. Tiene once botones. Tengo que preguntar a Lucía. Hoy friego los platos y mañana lavo la ropa. Un abrazo, Jonas>")
      ] }
    ],
    sam: ["**Kan du fortelle om dagen din?** Da trenger du refleksive verb: <me levanto, te levantas, se levanta>.", "**Kan du bøye støvelverbene?** De skifter vokal overalt unntatt hos <nosotros> og <vosotros>.", "**Kan du jeg-formene?** <Hago, salgo, pongo, tengo, digo, sé, voy.>", "**Kan du vise fram et hjem?** <Hay> om det som finnes, <está> om hvor det er.", "**Kan du si hva som må gjøres?** <Tengo que> om deg, <hay que> om alle, <me toca> når det er din tur."]
  }]);
}];
