/* Spansk 11, kapittel 3: Konjunktiven (uke 3, 13. til 19. juli, og mandag 20. juli) */
BOKER["spansk-11"].mer = [...(BOKER["spansk-11"].mer || []), () => {
  const V = BOKER["spansk-11"].verktoy(), { ut, q, gloser, boy, Sam, nota, oppslag, tid, les, O, OS, ON, W, Feil, Regel, Tenk, Snakk, Visste, Gjor, Eks, B } = V;
  // To spor: slik det er, og slik noen vil, føler eller tviler
  const vei = F.svg(620, 250, `<rect x="16" y="96" width="150" height="58" rx="10" fill="#33566b"/><text x="91" y="132" font-size="20" font-weight="700" text-anchor="middle" fill="#fff">Verbo + que</text><path d="M166 112C210 112 214 56 262 56M166 138C210 138 214 194 262 194" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M254 48l12 8-12 8M254 186l12 8-12 8" fill="none" stroke="var(--ink)" stroke-width="3"/><rect x="268" y="16" width="336" height="82" rx="10" fill="#4a7a3c"/><text x="286" y="48" font-size="19" font-weight="700" fill="#fff">Slik er det (jeg sier det)</text><text x="286" y="78" font-size="18" fill="#fff">Creo que viene. Sé que viene.</text><rect x="268" y="152" width="336" height="82" rx="10" fill="#8a3f5e"/><text x="286" y="184" font-size="19" font-weight="700" fill="#fff">Ønsket, følt eller i tvil</text><text x="286" y="214" font-size="18" fill="#fff">Quiero que venga. Dudo que venga.</text>`, { alt: "To veier etter que: vanlig form når noe sies å være slik, og konjunktiv når det er ønsket, følt eller i tvil", maks: 620 });
  return ut([{
    navn: "Konjunktiven", laer: ["å lage presente de subjuntivo av alle vanlige verb", "å bruke den etter ønsker og håp", "å bruke den etter følelser og vurderinger", "å bruke den når du tviler", "å si hva noen ikke skal gjøre"],
    inn: [`Du har lest ordet <ojalá> noen ganger nå, og sett at verbet etter det ser litt feil ut: <ojalá dejen>, ikke <dejan>. <Ojalá baje>, ikke <baja>. Det er ikke feil. Det er konjunktiv, på spansk <el subjuntivo>.

Norsk har bare rester igjen: «*Leve* kongen», «Gud *bevare* deg», «*koste* hva det koste vil». Der handler det heller ikke om hva som skjer, men om hva noen ønsker. Spansk gjør dette hele dagen, i kassa på butikken og på vei ut av døra.

Ryktet sier at dette er det vanskeligste i språket. Formene tar en kveld. Bruken har tre hovedgrunner, og de får hvert sitt delkapittel. Det er gjort på en uke.`, { f: vei, t: "Kapitlet i ett bilde. Hver gang du møter <que>, kommer du til dette veiskillet." }],
    del: [
      { navn: "Formene", ferd: ["es11-subjform"], km: "KM12623", antall: 1, inn: [
        `Verbene på <-ar> bytter til **e**. Verbene på <-er> og <-ir> bytter til **a**. Det er som om de har lånt hverandres endelser for en kveld.`,
        boy(["hablar", "comer", "vivir"], "subjuntivo", "Første og tredje person er like: <que yo hable, que ella hable>. Derfor tas ofte <yo> og <ella> med her."),
        les("La clase de Nuria", "Tirsdag 14. juli, klokka ti. Skrevet ned av Irene.", `Nuria escribió una palabra en la pizarra: «viene». Luego nos miró.

–Lucía viene a clase. ¿Es verdad?

–Está ahí –dijo Mateo.

–Bien. Entonces digo «viene». Ahora imaginad que Lucía no está. Yo la espero. Yo quiero algo, pero no lo tengo. ¿Qué digo?

Nadie contestó. Lucía levantó la mano.

–Yo digo «venga», claro. «Quiero que venga.» Pero no sé por qué lo digo.

–Exacto –dijo Nuria–. Los que nacieron con esta lengua no lo saben. Los que la estudian, sí. Por eso las preguntas difíciles siempre las hace Jonas.

Jonas se puso rojo y preguntó si «ojalá» también era un verbo. No lo es. Viene del árabe, de una expresión que significa algo como «si Dios quiere». Hace mil años la decían en las calles de Córdoba. Ahora la dice el portero cuando mira el cielo.

–Una palabra de mil años –escribió Amina en su cuaderno– para pedir que no llueva.`, "<la pizarra> tavla · <imaginar> tenke seg, forestille seg · <la expresión> uttrykket · <pedir> be om"),
        Regel("Gå alltid via yo", "Ta yo-formen i nåtid, stryk <-o>, og heng på de nye endelsene. <Tengo → teng- → tenga. Conozco → conozc- → conozca. Digo → dig- → diga.> Slik blir de fleste «uregelrette» helt regelrette."),
        boy(["tener", "hacer", "conocer", "salir"], "subjuntivo", "Alle bygger på <tengo, hago, conozco, salgo>. Her beholdes stammen også i <nosotros> og <vosotros>."),
        `### De seks som ikke hører etter

Seks verb følger ikke regelen. Det er dem med yo-form som ikke slutter på <-o>. De er også blant de vanligste i språket, så du får øvd.`,
        boy(["ser", "ir", "estar", "haber", "saber"], "subjuntivo", "Den sjette er <dar>: <dé, des, dé, demos, deis, den>. Aksenten på <dé> skiller den fra preposisjonen <de>."),
        `### Når lyden må reddes

Noen verb må skifte bokstav for at lyden skal bli den samme. Foran **e** høres <c> ut som i <cena>, og da må <buscar> bli <bus**qu**e>. Dette er ikke uregelrett bøyning, bare rettskriving.`,
        { tab: [["Skifte", "Eksempel"], ["<c> → <qu>", "<buscar, busque; explicar, explique>"], ["<g> → <gu>", "<llegar, llegue; pagar, pague>"], ["<z> → <c>", "<empezar, empiece; cruzar, cruce>"], ["<g> → <j>", "<coger, coja; elegir, elija>"]] },
        `### Støvelverbene

Vokalskiftet følger med, men ikke i <nosotros> og <vosotros>: <quiera, quieras, quiera, **queramos, queráis**, quieran>. Verb på <-ir> skifter likevel litt der: <pedir> blir <pidamos>, og <dormir> blir <d**u**rmamos>.`,
        Eks("Lag <nosotros>-formen i konjunktiv av <poner, llegar> og <pedir>.", "<Poner>: <yo pongo → pong- → pongamos>.", "<Llegar>: <yo llego → lleg-->, men <g> trenger u foran e: <lleguemos>.", "<Pedir>: et <-ir>-verb med skifte e–i i hele konjunktiven: <pidamos>."),
        Feil("Mange skriver <que yo sabo>, <que él haca> eller <que lleges>.", "<Que yo **sepa**> (en av de seks), <que él **haga**> (fra <hago>), <que **llegues**> (u-en redder g-lyden)."),
        Visste("<Ojalá> er ikke alene. Spansk har flere tusen ord fra arabisk etter nesten åtte hundre år med muslimske riker på halvøya: <azúcar> (sukker), <almohada> (pute), <aceite> (olje), <barrio> (bydel), <hasta> (til). Mange begynner på <al->, som er den arabiske artikkelen."),
        Tenk("Hva er likt ved <hablemos> (konjunktiv) og <hablamos> (nåtid), og hva skiller dem når noen snakker fort?", "Bare vokalen: e mot a. Det er derfor spansktalende uttaler vokalene så tydelig. I norsk kan vi slurve med endelsene. I spansk bærer de hele meningen."),
        Gjor("Skriv tolv infinitiver på lapper og seks personer på andre. Trekk én av hver, og si formen i konjunktiv. Under 60 sekunder for alle tolv er bra. Ta tida hver dag i en uke, og skriv den opp. Det går raskere enn du tror.", "Tolv på et minutt")
      ], oppg: [
        OS(1, "Skriv yo-formen i nåtid og i konjunktiv.", "comer | salir | poner | conocer | trabajar", "como, coma | salgo, salga | pongo, ponga | conozco, conozca | trabajo, trabaje"),
        OS(2, "Hvilket verb er det? Skriv infinitiven.", "vaya | sepa | quepamos | sean | haya | traduzcas", "ir | saber | caber | ser | haber | traducir"),
        OS(3, "Skriv i konjunktiv.", "tú, buscar | nosotros, dormir | ellos, pagar | vosotros, querer | ella, empezar | usted, dar", "busques | durmamos | paguen | queráis | empiece | dé"),
        O(3, "Finn og rett feilene: <que tú hables – que nosotros tenamos – que ellos vayan – que yo busce – que vosotros estéis – que ella pode>.", "Tre er feil: <que nosotros **tengamos**>, <que yo **busque**> og <que ella **pueda**>. De andre er riktige."),
        O(4, "I teksten sier Nuria at de som er født med språket, ikke vet hvorfor de sier <venga>. Gi et eksempel på noe du sier riktig på norsk uten å kunne forklare regelen.", "For eksempel når vi sier «liten, lite, lille, små», eller hvorfor det heter «jeg er glad i deg», men «glad *for* gaven». Andre eksempler er tonene som skiller «bønder» og «bønner», eller ordstillingen i «I går *dro jeg*»."),
        W(5, "Skriv en liten vits, et rim eller en regle på spansk som hjelper deg å huske de seks uregelrette: <dé, esté, haya, sepa, sea, vaya>. Den trenger ikke være god, bare til å huske.", "<Vaya, que alguien sepa / dónde esté la puerta, / que haya luz en la escalera / y que el ogro no me vea: / que sea bueno y me dé / un vasito de café.>")
      ] },
      { navn: "Ønsker og håp", ferd: ["es11-onske"], km: "KM12620 KM12623", antall: 1, inn: [
        gloser("folelser"),
        `Første grunn til konjunktiv: Noen **vil** noe, og det er en annen som skal gjøre det.`,
        { tab: [["Samme person", "To personer"], ["<Quiero dormir.> Jeg vil sove.", "<Quiero que **duermas**.> Jeg vil at du skal sove."], ["<Espero aprobar.> Jeg håper jeg består.", "<Espero que **apruebes**.> Jeg håper du består."], ["<Prefiero salir.> Jeg vil helst gå ut.", "<Prefiero que **salgamos**.> Jeg vil helst at vi går ut."], ["<para entender> for å forstå", "<para que **entiendas**> for at du skal forstå"]], t: "Tell personene. Én: infinitiv. To: <que> + konjunktiv." },
        `Norsk skiller også her, bare mindre tydelig: «Jeg vil sove», men «jeg vil *at du skal* sove». Der du må si «at … skal», trenger spansk nesten alltid konjunktiv.

Det samme gjelder etter <pedir que> (be om at), <recomendar que> (anbefale at), <dejar que> (la) og <necesitar que>: <Te pido que me **escuches**. Nuria nos recomienda que **leamos** el periódico.>`,
        les("El paquete", "Ixchel skriver til fetteren Pedro i Guatemala. Det er onsdag 15. juli, rett etter lunsj.", `Vos, Pedro: Llegó el paquete de la abuela. ¡Por fin! Fui a buscarlo a la portería con una chica colombiana. El señor lo tenía detrás de todo, debajo de una bicicleta, y tardó un buen rato en sacarlo.

Mientras tanto, nosotras hablábamos de comida. Ya sabés cómo soy. Le conté a Camila que aquí los aguacates se pagan uno por uno, como joyas. Dicen que los domingos hay un rastro, a las afueras, donde los venden por kilo. Pero queda lejos, con este calor, y vos sin carro no llegás.

–Ojalá alguien con carro vaya el domingo –dije.

–Ojalá –dijo Camila–. Yo quiero que me traigan un mango que sepa a mango.`, "<sacar> få fram · <mientras tanto> i mellomtida · <la joya> smykket, juvelen · <las afueras> utkanten · <sin carro> uten bil · <que sepa a mango> som smaker mango"),
        les("El paquete (sigue)", "", `La directora pasó en ese momento con el teléfono en la oreja y nos hizo una señal con la mano: que habláramos más bajo. El portero me dio el paquete y un papel para firmar. Le grité «¡Gracias!» y me contestó que de nada, que pesaba lo suyo.

Adentro había chocolate, dos bolsas de café, un huipil que tejió ella misma y una carta. La abuela no escribe mucho. Dice: «Espero que comas bien. Quiero que hables k'iche' con alguien, aunque sea con el espejo. Que Dios te cuide».

Hablé con el espejo. Me contestó con acento.

Te pido un favor: decile a la abuela que el huipil me queda perfecto. No quiero que se preocupe. Y vos, mandame más memes. Hay un muchacho de Guinea Ecuatorial que también creció con dos lenguas, el fang y el español. Me pidió que le enseñara a saludar en k'iche'. Le dije: «Saqarik». Ahora se lo dice todas las mañanas al gato, que no existe.`, "<firmar> skrive under · <pesar lo suyo> veie en god del · <la bolsa> posen · <el huipil> vevd bluse, brukt av mayakvinner · <tejer> veve · <aunque sea> om det så er · <el espejo> speilet · <decile, mandame> si til henne, send meg (<vos>-former) · <me queda perfecto> passer meg perfekt"),
        `<Saqarik> betyr omtrent «god morgen» på k'iche', et av de over tjue mayaspråkene i Guatemala. Et par former i brevet, <que habláramos> og <que le enseñara>, er konjunktiv i fortid. Du lærer den på VG2, og her er det nok å skjønne dem: «at vi skulle snakke», «at jeg skulle lære ham».

### Ojalá

<Ojalá> trenger ikke <que> og ikke noe annet verb. Det er et helt ønske i seg selv: <Ojalá **haga** sol. Ojalá no **sea** tarde.> Noen sier <ojalá que>, særlig i Latin-Amerika, og det er like riktig.

### Ønskene du alt kan

Mange hilsener er ønsker der «jeg håper» har falt bort. <Que> foran røper det.`,
        { tab: [["Spansk", "Når"], ["<¡Que aproveche!>", "når noen skal spise (Spania)"], ["<¡Que te mejores!>", "når noen er syk"], ["<¡Que te vaya bien!>", "når noen drar"], ["<¡Que tengas suerte!>", "før en prøve"], ["<¡Que lo paséis bien!>", "når venner skal ut"], ["<¡Que descanses!>", "på kvelden"]], t: "I Latin-Amerika sier man <¡Buen provecho!> ved bordet." },
        `### Decir har to ansikter

Gjengir du hva noen **forteller**, er det vanlig form: <Mi madre dice que **vienes**.> Moren min sier at du kommer. Gjengir du hva noen **ber om**, er det konjunktiv: <Mi madre dice que **vengas**.> Moren min sier at du *skal* komme. Én bokstav skiller en opplysning fra en ordre.`,
        Eks("Skriv «Amparo vil at vi skal vaske opp, men hun vil ikke at Jonas skal gjøre det».", "To personer: Amparo vil, vi gjør. <Amparo quiere que freguemos.> (<Fregar>: <yo friego>, men <nosotros> uten vokalskifte, og g trenger u.)", "Det andre leddet: <no quiere que lo haga Jonas>.", "<Amparo quiere que freguemos, pero no quiere que lo haga Jonas.>"),
        Feil("Mange skriver <Quiero tú vienes> eller <Espero que tienes un buen día>.", "<Quiero **que vengas**> og <Espero que **tengas** un buen día.> Det er engelsk («I want you to come») som spøker i den første."),
        Tenk("<Mi abuela espera que la llame.> Hvem skal ringe til hvem? Kan setningen bety mer enn én ting?", "<Llame> kan være <yo> eller <él/ella>. Uten mer hjelp er det uklart: jeg skal ringe henne, eller en annen skal det. Derfor sier man gjerne <… que **yo** la llame>."),
        Snakk("Gå sammen to og to. Den ene er på vei ut av døra, den andre har bare ønsker: <Quiero que …, espero que …, ojalá …, que te …> Klarer dere ti før døra er lukket?")
      ], oppg: [
        OS(1, "Infinitiv eller konjunktiv? Velg.", "Quiero (ir / que vaya) yo. | Quiero que tú (ir / vayas). | Esperamos (ganar / que ganemos). | Ojalá (viene / venga) Marta.", "ir | vayas | ganar | venga"),
        OS(2, "Hva sier du til noen som …", "come | está enfermo | sale de viaje | tiene un examen mañana", "¡Que aproveche! / ¡Buen provecho! | ¡Que te mejores! | ¡Que tengas buen viaje! / ¡Que te vaya bien! | ¡Que tengas suerte! / ¡Que te salga bien!"),
        ON(3, "Skriv på spansk:", "Jeg vil at du skal høre på meg. | Vi håper at de kommer i morgen. | Bare det ikke regner! | Hun ber oss om å være stille.", "Quiero que me escuches. | Esperamos que vengan mañana. | ¡Ojalá no llueva! | Nos pide que nos callemos. / Nos pide que estemos callados."),
        OS(3, "Sett <decir> på prøve: Er det en opplysning eller en ordre?", "Dice que comes mucho. | Dice que comas más. | Dicen que salimos a las ocho. | Dicen que salgamos ya.", "#opplysning | #ordre | #opplysning | #ordre"),
        O(4, "Les brevet fra bestemoren til Ixchel. Hun skriver tre setninger med ønsker. Finn dem, og forklar hva hun egentlig er redd for.", "<Espero que comas bien. Quiero que hables k'iche' con alguien. Que Dios te cuide.> Hun er trolig redd for at Ixchel skal ha det dårlig, og for at hun skal miste språket langt hjemmefra. Det siste står mellom linjene: Det er bare språket hun sier <quiero> om."),
        W(5, "<Escribe una carta corta a alguien que empieza algo nuevo (un colegio, un trabajo, un país). Dile qué esperas, qué le deseas y qué quieres que no olvide.> (100–120 ord)", "<Querido Emil: Mañana empiezas en el instituto nuevo. Espero que el autobús sea puntual y que te toque un asiento junto a la ventana. Quiero que sepas una cosa: el primer día nadie mira tus zapatos, porque todos están pensando en los suyos. Te pido que hables con alguien antes del recreo, aunque solo sea para preguntar la hora. Ojalá haya una persona que se ría de las mismas cosas que tú. Con una basta. Y no quiero que olvides la llave otra vez, porque no voy a estar en casa. Que te vaya muy bien. Cuéntamelo todo por la noche, también lo aburrido. Tu hermana>")
      ] },
      { navn: "Følelser og vurderinger", ferd: ["es11-folelse"], km: "KM12620 KM12623", antall: 1, inn: [
        `Andre grunn til konjunktiv: Du sier hva du **føler** eller **mener** om det noen gjør. <Me alegra que **estés** aquí.> Jeg er glad for at du er her.

Her stopper mange opp. Du *er* jo her. Det er ingenting usikkert ved det. Nettopp. Konjunktiv betyr ikke «usikkert». Den betyr at setningen **ikke handler om å fortelle** at du er her. Det vet vi begge. Nyheten er gleden min.`,
        { tab: [["Følelsen eller dommen", "+ <que> + konjunktiv"], ["<Me alegra>", "<que **vengas**.>"], ["<Me molesta>", "<que **hagan** ruido.>"], ["<Me da pena>", "<que te **vayas**.>"], ["<Me sorprende>", "<que **sepa** tanto.>"], ["<Es importante>", "<que **duermas**.>"], ["<Es normal>", "<que **estés** nervioso.>"], ["<Es una pena>", "<que no **puedas** venir.>"]], t: "Alle verb av typen <me gusta que> hører hjemme her: <Me gusta que me cuenten historias.>" },
        les("Acta de la reunión", "Referat fra husmøtet torsdag 16. juli kl. 20, skrevet av Camila.", `Asistieron veintiuna personas. Jonas llegó tarde porque estaba en la ducha. Don Eusebio se sentó al fondo con su crucigrama, aunque nadie cree que pueda seguir una reunión.

**1. El ruido.** A Lucía le molesta que la gente ponga música a la hora de la siesta. A Thiago le sorprende que alguien duerma de día. Nuria considera que es importante que nos respetemos. Nadie dijo cómo.

**2. La comida.** Amparo está harta de que le roben los yogures. A Mateo le parece normal que la gente tenga hambre a las dos de la mañana. A Amparo no le parece normal.

**3. Las notas del tablón.** A Irene le encanta que existan. A Yanira le da un poco de miedo que alguien nos observe. Ixchel opina que es raro que el autor no firme. Nuria dice que es bonito que todavía se escriba a mano.`, "<asistir> møte opp · <estar harto de> være lut lei · <robar> stjele · <observar> iaktta · <firmar> skrive under"),
        les("Acta de la reunión (sigue)", "", `**4. Los horarios.** Es una lástima que la biblioteca cierre en agosto por las tardes. Beltrán propone que estudiemos en el patio. A las ocho de la mañana hace fresco. Silencio general.

**5. Otros asuntos.** Amina pregunta si alguien quiere ver el eclipse con ella el 12 de agosto. Es posible que vayamos a un pueblo donde se vea entero, pero hace falta un autobús y es caro. Lo hablaremos.

**Decisiones.** Los yogures llevarán nombre. La música se apagará de tres a cinco. Es probable que esto no funcione.

La reunión terminó a las nueve y diez. Al salir, don Eusebio le dijo a Jonas que el champú verde era el bueno. Jonas todavía no entiende cómo lo sabe.`, "<hace fresco> det er svalt · <el asunto> saken · <hace falta> det trengs · <el champú> sjampoen"),
        `### Når det bare er sant

Noen uttrykk ser ut som vurderinger, men sier bare at noe stemmer. Da er du tilbake i vanlig form.`,
        { tab: [["Sant: vanlig form", "Vurdert: konjunktiv"], ["<Es verdad que **llueve**.>", "<Es una pena que **llueva**.>"], ["<Está claro que lo **sabe**.>", "<Es raro que lo **sepa**.>"], ["<Es evidente que **mienten**.>", "<Es grave que **mientan**.>"], ["<Seguro que **viene**.>", "<Me alegra que **venga**.>"]], t: "Spør deg: Forteller jeg at det er slik, eller sier jeg hva jeg synes om at det er slik?" },
        `### Én person eller ingen

Gjelder det alle, eller er det samme person som føler og gjør, trenger du bare infinitiv: <Es importante **dormir**. Me alegra **estar** aquí.> Kommer det inn en bestemt annen, kommer <que> også: <Es importante que **tú duermas**.>

### Gradene av begeistring

Referatet til Camila er morsomt fordi verbene er så presise. <Me molesta> er irritasjon, <estoy harta de que> er noe helt annet. Samle deg et par i hver retning, så slipper du å si <me gusta> og <no me gusta> resten av livet.`,
        { tab: [["Glad", "Overrasket", "Lei eller sint"], ["<me alegra que>", "<me sorprende que>", "<me molesta que>"], ["<me encanta que>", "<me extraña que>", "<me da rabia que>"], ["<es una suerte que>", "<es increíble que>", "<estoy harto de que>"]] },
        Eks("Slå sammen: <Mi hermano canta en la ducha. Me molesta. Pero canta bien.>", "Følelsen først, så <que>: <Me molesta que mi hermano …>", "<Cantar> i konjunktiv: <cante>.", "Det siste er en opplysning om noe som er sant, og skal ha vanlig form: <aunque canta bien>.", "<Me molesta que mi hermano cante en la ducha, aunque canta bien.>"),
        Feil("Mange skriver <Me molesta que la gente habla en el cine> og <Es importante que dormir>.", "<Me molesta que la gente **hable** en el cine.> Og uten <que> når det gjelder alle: <Es importante **dormir**.>"),
        Visste("<Me extraña> betyr «det overrasker meg» i Spania. I Latin-Amerika betyr <te extraño> «jeg savner deg». En colombianer og en spanjol kan altså være uenige om hvor romantisk en melding er."),
        Tenk("Camila skriver <aunque nadie cree que pueda seguir una reunión>. Hvorfor <pueda> og ikke <puede>?", "<Nadie cree que> er det samme som <no creen que>: De tviler. Tvil gir konjunktiv, og det er den tredje grunnen, som kommer i neste del. Merk at setningen bare forteller hva *folk tror*, ikke hvordan det er."),
        Snakk("Sett dere i ring. Den første sier noe hen gjør ofte. Neste reagerer: <Me sorprende que …, es una pena que …, me encanta que …> og sier så noe selv. Ingen reaksjon kan brukes to ganger.")
      ], oppg: [
        OS(1, "Glad, overrasket eller irritert?", "Me alegra que vengas. | Me molesta que fumen aquí. | Me sorprende que no lo sepas. | Estoy harta de que llueva.", "#glad | #irritert | #overrasket | #irritert (lut lei)"),
        OS(2, "Sett verbet i riktig form. Se etter om det er sant eller vurdert.", "Es una pena que no (poder, tú) venir. | Es verdad que Mateo (roncar). | Me encanta que (hacer, nosotros) cosas juntos. | Está claro que la pared (ganar) siempre.", "puedas | ronca | hagamos | gana"),
        ON(3, "Skriv på spansk:", "Jeg er glad for at du er her. | Det er viktig at alle forstår. | Det er rart at han ikke svarer. | Det er viktig å høre etter.", "Me alegra que estés aquí. / Me alegro de que estés aquí. | Es importante que todos entiendan. | Es raro que no conteste. | Es importante escuchar."),
        O(4, "Gå gjennom punkt 1–3 i referatet. Hvem fikk det som de ville, og hva ble ikke løst? Bruk tre uttrykk med konjunktiv i svaret ditt på spansk.", "For eksempel: <Lucía consiguió que la música se apague de tres a cinco. Es probable que los yogures sigan desapareciendo, aunque lleven nombre. Es raro que nadie proponga una solución para el autor de las notas.>"),
        O(4, "Forklar forskjellen: <Es bueno que lo digas.> – <Es verdad que lo dices.>", "Den første vurderer at du sier det: konjunktiv. Den andre slår fast at du faktisk sier det: vanlig form."),
        W(5, "<Escribe el acta de una reunión familiar o de clase (unas 120 palabras). Por lo menos tres personas están enfadadas y una está contenta sin razón.>", "<Reunión familiar del domingo. Asisten cuatro personas y un perro. 1. El baño. A mi madre le molesta que dejemos las toallas en el suelo. A mi padre le sorprende que sean siempre las suyas. 2. El wifi. Mi hermana está harta de que el router esté en mi cuarto. Propone que se mude al salón. Yo propongo que se mude ella. 3. Vacaciones. Es una lástima que no haya dinero para ir a Canarias. Es importante que nadie mencione Canarias otra vez. 4. El perro. Está contento. No sabemos por qué. Decisiones: las toallas tendrán colores y el router se quedará donde está. Mi hermana pide que conste que no está de acuerdo.>")
      ] },
      { navn: "Tro og tvile", ferd: ["es11-tvil"], km: "KM12620 KM12623", antall: 1, inn: [
        `Tredje grunn: **tvil**. <Creo que viene> er en mening, og du sier fram det du tror er sant. Vanlig form. Setter du <no> foran <creer>, tar du avstand fra det som kommer etter, og verbet bytter form: <**No** creo que **venga**.>`,
        { tab: [["Jeg står inne for det", "Jeg står ikke inne for det"], ["<Creo que **es** ella.>", "<No creo que **sea** ella.>"], ["<Sé que **está** aquí.>", "<Dudo que **esté** aquí.>"], ["<Estoy seguro de que **hay** una razón.>", "<No estoy seguro de que **haya** una razón.>"], ["<Es verdad que **oyen** todo.>", "<No es verdad que **oigan** todo.>"]], t: "Det lille ordet <no> foran det første verbet snur hele setningen." },
        `Pass på *hvor* <no> står. <Creo que **no viene**> er fortsatt en mening du står for: Du tror at hun ikke kommer. Vanlig form. Det er bare når nektingen står foran <creo>, at det blir tvil.

### To nektinger

Noen setninger har <no> på begge sider av <que>. Da må du lese sakte, for de to nektingene opphever hverandre, akkurat som på norsk: <No creo que no lo sepa.> Jeg tror ikke at hun *ikke* vet det. Altså: Jeg tror hun vet det. Folk skriver slik når de er høflige, forsiktige eller advokater.`,
        les("Lista de sospechosos", "Amina ba Nuria om hjelp og fikk svar på en gul lapp fredag 17. juli. Her er svaret.", `Querida detective: Me preguntas qué pienso de tu caso. Te lo digo por puntos, porque tengo una reunión.

No creo que sea una broma. Las bromas buscan risas, y estas notas buscan otra cosa. Dudo que Camila y Thiago mientan: los dos mienten fatal. Es posible que haya más de una persona detrás, pero no lo creo, porque la letra es la misma y la paciencia también.

No pienso que debas buscar a alguien raro. Busca a alguien normal. Quizás sea una persona a la que no has preguntado todavía.

Tampoco es verdad que don Eusebio no oiga, aunque en esta casa lo repite todo el mundo. Y no es cierto que yo me ponga pálida por cualquier cosa.

Puede que nunca lo sepas. No creo que eso sea tan grave. Un abrazo, Nuria.

P. D. ¿Has terminado la redacción sobre los incas?`, "<la broma> spøken · <buscar risas> prøve å få folk til å le · <la paciencia> tålmodigheten · <cierto> sant · <pálido> blek · <la redacción> stilen"),
        les("Lista de sospechosos: las notas de Amina", "Det Amina skrev i notatboka samme ettermiddag, på vei til bussen.", `He hablado con Nuria. Resumen rápido:

No es una broma. Camila y Thiago no mienten. Es una sola persona, seguramente.

**Tachados de la lista:** Jonas (hace faltas), Lucía (ella misma diría «vosotros»), don Eusebio (no oye, me lo ha escrito Nuria), Amparo (cuando quiere algo, lo grita).

**Siguen en la lista:** Mateo, Irene, Beltrán, Ixchel, Yanira y Nuria.

Mateo ha tenido abuelas, vecinas y profesores de medio continente. Irene habla como en Chile, pero lee mucho. Beltrán escribe muy bien a mano, porque en su colegio lo exigían. A lo mejor es él.`, "<tachado> strøket · <hacer faltas> gjøre feil · <medio continente> halve kontinentet · <exigir> kreve"),
        `Legg Aminas sammendrag ved siden av det Nuria faktisk skrev. Å korte ned en tekst er nyttig, og det er også der de fleste misforståelser oppstår. Nuria har en hel rekke uttrykk for hvor sikker hun er. Amina har to: <seguramente> og <a lo mejor>.

### Ordene for «kanskje»

Spansk har flere, og de er kresne på hver sin måte.`,
        { tab: [["Ordet", "Verbet etter", "Eksempel"], ["<a lo mejor>", "alltid vanlig form", "<A lo mejor es él.>"], ["<quizás, tal vez>", "begge går", "<Quizás es él. Quizás sea él.>"], ["<puede que>", "alltid konjunktiv", "<Puede que sea él.>"], ["<es posible que>", "alltid konjunktiv", "<Es posible que sea él.>"]], t: "Med konjunktiv etter <quizás> høres du litt mer usikker ut." },
        `### En skala

Når du skriver om noe du ikke vet sikkert, er det god skikk å vise hvor sikker du er. Det gjelder i norskstilen også.`,
        { f: F.flyt(["Sé que es ella. (100 %)", "Creo que es ella.", "A lo mejor es ella.", "Puede que sea ella.", "Dudo que sea ella.", "No creo que sea ella."], { farger: ["gronn", "gronn", "bla", "bla", "oransje", "rod"] }), t: "Fra sikker til nesten sikker på det motsatte. Plasseringen i midten kan diskuteres." },
        Eks("Skriv tre versjoner av «Hun er hjemme», fra sikker til tvilende.", "Sikker: <Está en casa.>", "Gjetning, fra kapittel 2: <Estará en casa.>", "Tvil: <No creo que esté en casa.>", "Den i midten har <futuro>, ikke konjunktiv. Det er tre ulike verktøy for tre grader av sikkerhet."),
        Feil("Den vanligste: <No creo que es verdad>. Den nest vanligste er å bli så glad i konjunktiv at man skriver <Creo que sea verdad>.", "<No creo que **sea** verdad>, men <Creo que **es** verdad>. Uten <no> foran står du for det, og da holder vanlig form."),
        Tenk("Hva betyr <No dudo que tienes razón>?", "<No dudo> er det motsatte av å tvile: Jeg er sikker på at du har rett. Derfor går vanlig form bra. Noen bruker likevel konjunktiv også her."),
        Snakk("Påstandsrunde. Én sier noe om verden: <Los gatos entienden español.> De andre må plassere seg på skalaen med hele setninger: <Dudo que lo entiendan, pero creo que entienden el tono.>")
      ], oppg: [
        OS(1, "Vanlig form eller konjunktiv?", "Creo que Nuria (tiene / tenga) razón. | No creo que (es / sea) tarde. | Puede que (llueve / llueva). | A lo mejor (está / esté) dormido.", "tiene | sea | llueva | está"),
        OS(2, "Gjør setningen tvilende med <no creo que>.", "Es una broma. | Saben la verdad. | Hay más notas. | Thiago dice mentiras.", "No creo que sea una broma. | No creo que sepan la verdad. | No creo que haya más notas. | No creo que Thiago diga mentiras."),
        ON(3, "Skriv på spansk:", "Jeg tror ikke at han er hjemme. | Kanskje kommer de i morgen. | Det er mulig at jeg tar feil. | Jeg er sikker på at det finnes en grunn.", "No creo que esté en casa. | Quizás vengan mañana. / Quizás vienen mañana. / A lo mejor vienen mañana. / Puede que vengan mañana. | Es posible que me equivoque. | Estoy seguro de que hay una razón. / Estoy segura de que hay una razón."),
        O(4, "Skriv på norsk hva disse betyr, helt presist: a) <No creo que no venga.> b) <Creo que no viene.> c) <No creo que venga.> Hvilke to ligner mest?", "a) Jeg tror ikke at hun lar være å komme (jeg tror hun kommer). b) Jeg tror at hun ikke kommer. c) Jeg tror ikke hun kommer. b) og c) ligner mest. Norsk bruker nesten alltid c) for begge."),
        O(4, "Finn fire steder i brevet fra Nuria der hun viser hvor sikker hun er. Ordne dem fra mest til minst sikker.", "For eksempel: <Dudo que Camila y Thiago mientan> (ganske sikker på det motsatte), <No creo que sea una broma>, <Quizás sea una persona …>, <Es posible que haya más de una persona … pero no lo creo>. Rekkefølgen kan begrunnes ulikt. Det viktige er at du peker på ordene."),
        W(5, "<¿Hay vida en otros planetas? Escribe tu opinión en unas 120 palabras. Usa por lo menos seis expresiones de duda o de seguridad, y que se note la diferencia entre ellas.>", "<Sé que el universo es enorme, y creo que por eso hay vida en algún sitio. No estoy segura de que sea vida interesante. Es posible que sean bacterias, y dudo que las bacterias quieran conocernos. Mi hermano dice que los extraterrestres ya están aquí. No creo que tenga razón: nadie cruza una galaxia para esperar el autobús en Lillestrøm. A lo mejor están demasiado lejos. Quizás nos miren con un telescopio y vean dinosaurios, porque la luz tarda mucho en llegar. Está claro que todavía no lo sabemos. Puede que no lo sepamos nunca. No me parece triste. Me parece una buena razón para seguir mirando.>")
      ] },
      { navn: "Ikke gjør det!", ferd: ["es11-ikkegjor"], km: "KM12619 KM12623", antall: 1, inn: [
        { f: oppslag("En esta cocina", ["No toquen los cuchillos negros.", "No dejen la nevera abierta.", "No pongan los pies en la mesa.", "No me digan que no lo sabían.", "Y no roben los yogures, que los cuento."], { b: 540 }), t: "Amparo har hengt opp sine egne regler. Hun sier <ustedes> til alle hun ikke har lyst til å være venn med ennå." },
        `Å be noen gjøre noe kan du fra før: <¡Ven! ¡Habla! ¡Come!> Skal du be dem la være, trenger du konjunktiv. Det er egentlig logisk: Et forbud er et ønske om at noe *ikke* skjer.`,
        { tab: [["Gjør det", "Ikke gjør det"], ["<Habla.>", "<No hables.>"], ["<Ven.>", "<No vengas.>"], ["<Haz ruido.>", "<No hagas ruido.>"], ["<Di la verdad.>", "<No digas la verdad.>"], ["<Sal.>", "<No salgas.>"]], t: "De korte formene <ven, haz, di, pon, sal, ten, ve, sé> finnes bare uten <no>." },
        `### Hvem snakker du til?

Forbudet har én form for hver gruppe. Her er hele settet, og det er de samme formene som i tabellen i 3A.`,
        { tab: [["Til", "<hablar>", "<comer>", "<ir>"], ["en venn", "<no hables>", "<no comas>", "<no vayas>"], ["flere venner (Spania)", "<no habléis>", "<no comáis>", "<no vayáis>"], ["<usted>", "<no hable>", "<no coma>", "<no vaya>"], ["<ustedes>", "<no hablen>", "<no coman>", "<no vayan>"]], t: "I Latin-Amerika er <no hablen> formen til alle grupper, også venner." },
        `### Småordene flytter seg

Uten <no> henger de bakpå. Med <no> hopper de foran. Det er samme ord, og de har bare byttet side: <Siénta**te**. No **te** sientes. Díme**lo**. No **me lo** digas.>

Mange forbud er egentlig trøst eller råd: <No te preocupes> (ikke vær bekymret), <no pasa nada> (det går bra), <no te rindas> (ikke gi opp), <no le hagas caso> (ikke bry deg om ham).`,
        les("Crónica de una final sin gritos", "Søndag 19. juli. Beltrán fikk oppdraget fordi han var den eneste nøytrale i huset.", `Nuria había puesto una sola norma: «No gritéis». Éramos veinticuatro personas delante de un televisor. La norma duró once minutos.

A la izquierda, Lucía, con la bandera de España en la cara. A la derecha, Thiago, con la camiseta argentina de su padre, que le queda enorme. En medio, yo. Estudio medicina.

–No me hables –dijo Thiago.

–No te he hablado –dijo Lucía.

–No respires tan fuerte, entonces.

Noventa minutos, cero a cero. «No os levantéis, que da mala suerte», decía Lucía. «No se sienten, que da mala suerte», decía Thiago. La mitad de la sala estaba de pie y la otra mitad, sentada. Mateo fue a la cocina a por agua y los dos le gritaron a la vez: «¡No te vayas ahora!».`, "<la bandera> flagget · <la camiseta> drakta · <en medio> i midten · <dar mala suerte> bringe uflaks · <de pie> stående"),
        les("Crónica de una final sin gritos (sigue)", "", `En la prórroga, en el minuto ciento seis, marcó España. No voy a describir el grito. Creo que lo oyeron en Portugal.

Cuando terminó el partido, uno a cero, pasó algo que no esperaba. Lucía no saltó sobre la mesa. Fue a la derecha, se sentó al lado de Thiago y no dijo nada durante un rato largo.

–No me digas que lo sientes –dijo él al final.

–No lo siento –dijo ella–. Pero no quiero que estés solo.

Thiago se rio un poco. Después le dio la mano, como los capitanes.

–No me hables hasta el martes –dijo.

–Vale.

El lunes desayunaron juntos. No hablaron. Se pasaban la mermelada.`, "<la prórroga> ekstraomgangene · <el grito> ropet · <saltar> hoppe · <un rato> en stund · <la mermelada> syltetøyet"),
        `Finalen er ekte: Spania slo Argentina 1–0 etter ekstraomganger i New Jersey søndag 19. juli 2026, og målet kom i det 106. minuttet. Resten er funnet på.

Se hvordan Lucía og Thiago sier det samme på to slags spansk: <No **os levantéis**> og <No **se sienten**>. Hun sier <vosotros>, han sier <ustedes>. Det er ett av de sikreste tegnene på hvor noen kommer fra.`,
        Eks("Gjør om <Ponlo en la mesa> til et forbud, til én venn og til to venner i Spania.", "<Pon> er kortformen av <poner>. Konjunktiv: <pongas>.", "Småordet <lo> flytter seg foran: <No lo pongas en la mesa.>", "To venner i Spania: <No lo pongáis en la mesa.>"),
        Feil("Mange skriver <No haz eso>, <No ven tarde> og <No preocúpate>.", "<No **hagas** eso. No **vengas** tarde. No **te preocupes**.> Kortformene tåler ikke <no>, og småordet skal foran."),
        Tenk("På skilt i Spania står det ofte <No fumar> og <No tocar>. Er det feil?", "Nei. Infinitiv brukes på skilt og i oppskrifter, der man ikke snakker til noen bestemt. Sier du det ansikt til ansikt, heter det <No fumes> eller <No fume>."),
        Snakk("Den ene er på vei til sitt livs første jobb, tur eller date. Den andre er bekymret forelder: bare forbud. <No llegues tarde. No hables con la boca llena.> Bytt, og avslutt med én setning som begynner med <Espero que>.")
      ], oppg: [
        OS(1, "Si at vennen din *ikke* skal gjøre det.", "Abre la ventana. | Come eso. | Sal. | Di algo. (pass på det siste ordet) | Espérame.", "No abras la ventana. | No comas eso. | No salgas. | No digas nada. | No me esperes."),
        OS(2, "Hvem snakker man til: <tú, vosotros, usted> eller <ustedes>?", "No lleguéis tarde. | No se preocupe. | No te enfades. | No pisen la hierba.", "vosotros | usted | tú | ustedes"),
        ON(3, "Skriv på spansk (til en venn):", "Ikke glem nøkkelen. | Ikke si det til noen. | Ikke vær bekymret. | Ikke gå ennå.", "No olvides la llave. / No te olvides de la llave. | No se lo digas a nadie. | No te preocupes. | No te vayas todavía. / No te vayas aún."),
        O(3, "Skriv de fem reglene til Amparo om til <tú> og til <vosotros>.", "<Tú>: <No toques, no dejes, no pongas, no me digas, no robes.> <Vosotros>: <No toquéis, no dejéis, no pongáis, no me digáis, no robéis.>"),
        O(4, "Lucía og Thiago sier begge forbud i teksten. Finn to fra hver, og vis med verbformen hvor de kommer fra. Er det noen av forbudene som ikke er sint ment?", "Lucía: <No os levantéis> (<vosotros>, Spania). Thiago: <No se sienten> (<ustedes> til venner, Latin-Amerika). Til én person, <No me hables>, er formene like. Begge roper <¡No te vayas ahora!> til Mateo (<tú>). Thiagos <No me digas que lo sientes> og <No me hables hasta el martes> er mer stolte enn sinte: Han ber om ro, og han tar henne i hånda først."),
        W(5, "<Escribe diez consejos para alguien que visita tu país por primera vez: cinco cosas que no debe hacer y cinco que sí. Que sean útiles, y que al menos tres sean divertidos.>", "<1. No te sientes al lado de otra persona en el autobús si hay sitios libres. 2. No preguntes «¿qué tal?» si no quieres una respuesta larga. 3. No llegues tarde a cenar, ni tampoco pronto. 4. No confíes en el sol de abril. 5. No digas que nuestro queso marrón es raro antes de probarlo. 6. Quítate los zapatos en la entrada. 7. Lleva siempre una chaqueta. 8. Saluda a la gente en la montaña, pero no en la ciudad. 9. Prueba los gofres. 10. Bebe agua del grifo: es gratis y es mejor que la otra.>")
      ] },
      { navn: "Den tredje mandagen", km: "KM12620 KM12621", inn: [
        { f: nota(["Ojalá alguien con carro", "vaya al rastro el domingo.", "Vos sin carro no llegás, y aquí los", "aguacates se pagan uno por uno."]), t: "Mandag 20. juli." },
        `Nå begynner folk å stå opp før sju på mandager. Det har ikke skjedd siden huset ble bygd.

Denne lappen er lengre enn de to første. Les den en gang til, og se etter tre ting: ordet for bil, ordet for avokado og formen av «du». Hver for seg passer de på mange land. Sammen passer de på få.`,
        les("El debate del desayuno", "Mandag 20. juli, kl. 8.15, rundt bordet. Skrevet ned av Mateo.", `–Es Thiago otra vez –dijo Lucía–. Pone «vos». Pone «llegás».

–No creo que sea él –dijo Irene–. Un argentino no dice «carro». Dice «auto».

–Ni «aguacate» –dijo Thiago, que no había dormido mucho–. Para nosotros es «palta».

–En Chile también –dijo Irene.

–Yo digo «carro» y «aguacate» –dijo Camila–, pero no digo «vos». En algunas partes de Colombia sí, en Medellín o en Cali, pero en mi casa no.

Jonas quería ir al supermercado a buscar un carro. Alguien le explicó que no era un carro de la compra.

Entonces Ixchel dejó la taza en la mesa.

–Vos, carro y aguacate –dijo–. Eso es Guatemala. Es justo lo que yo decía el miércoles. Con las mismas palabras.

Todos la miramos.

–Y no lo escribí yo –dijo–. Ojalá supiera quién fue, para darle un abrazo. O para preguntarle qué más ha oído.`, "<el desayuno> frokosten · <el carro de la compra> handlevogna · <ojalá supiera> jeg skulle ønske jeg visste (VG2-form) · <el abrazo> klemmen"),
        `Ixchel er den første som stiller et nytt spørsmål. Ikke «hvem skriver?», men «hva mer har hen hørt?». De andre har lett etter en som *snakker* slik lappene er skrevet, og det er en annen ting.

Ord er gode spor fordi folk ikke tenker over dem. Her er tre ting i huset som har flere navn.`,
        { tab: [["", "Spania", "Mexico, Colombia, Guatemala", "Argentina, Chile"], ["bil", "<coche>", "<carro>", "<auto>"], ["avokado", "<aguacate>", "<aguacate>", "<palta>"], ["«du»", "<tú>", "<tú, usted, vos>", "<vos> (Arg.), <tú> (Chile)"], ["jordbær", "<fresa>", "<fresa>", "<frutilla>"]], t: "Tabellen er grov. I Colombia alene finnes alle tre måtene å si «du» på, og i Chile hører du også en egen <vos>-form." },
        les("Caso: la letra (3)", "Aminas notatbok, samme kveld.", `Tres notas, tres personas, una letra. Camila, Thiago, Ixchel. Cada uno lo había dicho antes, en voz alta, y cada uno jura que no lo escribió.

Nueva hipótesis: el autor no escribe lo que él o ella desea. Escribe lo que ha oído.

Pregunta: ¿quién estaba allí cada vez? Necesito tres listas. Con Thiago, en el patio, estaban Jonas y Beltrán. Ixchel habló con Camila, y dice que la directora pasó por delante. En la cocina, con Camila, estaban Amparo, Mateo y Yanira.

Problema: no hay ningún nombre en las tres listas. Entonces, o la hipótesis es falsa o falta alguien.

Por cierto: Amparo ha leído la nota. Ha dicho que tiene una furgoneta, que el domingo va al rastro de todos modos y que no piensa esperar a nadie después de las nueve.`, "<jurar> sverge · <en voz alta> høyt · <la hipótesis> hypotesen · <falta alguien> noen mangler · <la furgoneta> varebilen · <de todos modos> uansett"),
        Gjor("Sett opp en tabell med fem kolonner: lapp, hvem som sa det først, dag, sted og hvem som var der. Scenene finner du i 1C, 2D og 3B. Det kommer tre lapper til, så la det være plass nederst.", "Tabellen du kommer til å trenge"),
        `### Tre grunner, én form

Før du går videre, samler vi trådene. Alt i kapitlet kan spørres ut fra det som står **foran** <que>.`,
        { tab: [["Grunn", "Typiske uttrykk", "Uten konjunktiv"], ["ønske", "<quiero que, espero que, ojalá, para que>", "samme person: infinitiv"], ["følelse, vurdering", "<me alegra que, es importante que>", "<es verdad que>, <está claro que>"], ["tvil", "<no creo que, dudo que, puede que>", "<creo que>, <a lo mejor>"], ["forbud", "<no hables, no vengas>", "<habla, ven>"]], t: "Er du i tvil i en samtale: Velg den formen som faller deg inn, og fortsett. Du blir forstått uansett." }
      ], oppg: [
        OS(1, "<¿Verdadero o falso?>", "Jonas entiende la palabra «carro» enseguida. | Thiago dice «palta». | Ixchel escribió la nota. | Amparo tiene una furgoneta.", "Falso. | Verdadero. | Falso. Dice que no la escribió. | Verdadero."),
        O(2, "Skriv lapp nummer tre slik Irene ville sagt det, med chilenske ord, og slik Lucía ville sagt det.", "Irene: <Ojalá alguien con auto vaya a la feria el domingo. Sin auto no llegas, y aquí las paltas se pagan una por una.> Lucía: <Ojalá alguien con coche vaya al rastro el domingo. Sin coche no llegas, y aquí los aguacates se pagan uno por uno.>"),
        O(3, "Finn alle konjunktivformene i de tre lappene (1E, 2E og 3F), og forklar hvorfor de står der. Hvorfor har ikke de andre verbene konjunktiv?", "<Dejen, baje, vaya.> Alle tre står etter <ojalá>, som er et ønske. <Hace, jugás, gana, llegás> og <pagan> er vanlig nåtid, for de forteller bare hvordan det er."),
        O(4, "Aminas nye hypotese er at forfatteren skriver det hen har *hørt*. Hva forklarer den som de gamle ikke kunne, og hva må til for å avkrefte den?", "Den forklarer hvorfor spansken skifter fra uke til uke, hvorfor skriften er den samme, og hvorfor hver av de tre kjenner igjen sine egne ord. Den er avkreftet hvis det kommer en lapp med noe ingen har sagt høyt, eller hvis en av de tre innrømmer at hen skrev lappen."),
        O(3, "**Test deg selv.** Skriv på spansk: a) Jeg håper du har det bra. b) Det er synd at du ikke kan komme. c) Jeg tror ikke det er sant. d) Ikke vær redd. e) Kanskje finnes det en annen forklaring.", "a) <Espero que estés bien.> b) <Es una pena que no puedas venir.> c) <No creo que sea verdad.> d) <No tengas miedo.> e) <Quizás haya otra explicación.> eller <A lo mejor hay otra explicación.>"),
        W(5, "<Escribe tres notas anónimas que empiecen por «Ojalá» para tu casa, tu clase o tu equipo. Cada una debe sonar como una persona distinta.>", "<Ojalá alguien cierre la ventana antes de que entre la gaviota. No es un problema teórico. – Ojalá dejen de mover mi silla, que es la única que no baila. – Ojalá haya exámenes donde nadie mire el reloj, sobre todo el profesor.>")
      ] }
    ],
    sam: ["Jeg kan lage konjunktiv: bytt vokal, og gå via yo-formen.", "Jeg kan de seks uregelrette: sea, vaya, esté, haya, sepa, dé.", "Jeg teller personene: én gir infinitiv, to gir que + konjunktiv.", "Jeg vet at følelser og vurderinger gir konjunktiv, også når det jeg snakker om, er sant.", "Jeg skriver creo que es, men no creo que sea.", "Jeg kan si hva noen ikke skal gjøre, til en venn, til flere og til en fremmed.", "Jeg leser setninger med to nektinger én gang til."],
    samf: vei
  }]);
}];
