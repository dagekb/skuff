/* Spansk 10, kapittel 10: Muntlig eksamen (10A–10E), verbtabellene (10F) og brevet (10G) */
BOKER["spansk-10"].mer = [...(BOKER["spansk-10"].mer || []), () => {
  const { ut, gloser, boy, Sam, lapp, tid, les, Grab, O, OS, ON, W, Feil, Regel, Tenk, Snakk, Visste, Gjor, Eks, B, bolge, FARGE } = BOKER["spansk-10"].verktoy();
  const dogn = F.svg(640, 190, [["Velg", "1 t", "#256d85"], ["Samle", "2 t", "#2f8f6b"], ["Kort", "1 t", "#8a6d1b"], ["Si høyt", "2 t", "#b5532c"], ["Spør", "1 t", "#6a4c93"], ["Sov", "8 t", "#4a5560"]].map(([n, t, f], i) => { const x = 8 + i * 105; return `<path d="M${x} 50h88l16 40-16 40h-88l${i ? 16 : 0}-40z" fill="${f}"/><text x="${x + 54}" y="87" font-size="19" font-weight="700" text-anchor="middle" fill="#fff">${n}</text><text x="${x + 54}" y="112" font-size="18" text-anchor="middle" fill="#fff">${t}</text>`; }).join("") + `<text x="8" y="30" font-size="19" fill="var(--ink)">Du får oppgaven</text><text x="632" y="170" font-size="19" text-anchor="end" fill="var(--ink)">Eksamen</text>`, { alt: "Seks trinn i døgnet før eksamen: velg 1 time, samle 2 timer, kort 1 time, si høyt 2 timer, spørsmål 1 time, sov 8 timer", maks: 640 });
  return ut([{
    navn: "Muntlig eksamen", laer: ["hvordan eksamen foregår, og hva som teller", "å bruke det siste døgnet riktig", "å lage en presentasjon du kan holde uten manus", "å klare spørsmålene du ikke har øvd på", "hva som skjedde med radioen"],
    inn: [`Trekkes du ut i spansk, skal du snakke med to voksne som vil at det skal gå bra. Det er greit å vite. De leter etter det du kan, og de har sittet der hele dagen og håper at noen skal si noe de ikke har hørt før.

Kapitlet er laget for å brukes på to måter: rolig gjennom våren, eller fort når du har fått beskjeden. Har du dårlig tid, begynner du med 10B.`],
    del: [
      { navn: "Slik foregår det", ferd: ["es10-eksamen"], km: "KM12610 KM12611 KM12615", antall: 0, inn: [
        `Muntlig eksamen i spansk på 10. trinn er lokal. Det betyr at oppgavene lages der du bor, og ikke av Utdanningsdirektoratet. Noen rammer er like for alle:

- Du får **24 timer** til å forberede deg.
- Selve eksamenen varer **inntil 30 minutter** per elev.
- Du blir prøvd i **kompetansemålene** i læreplanen, ikke i ei bestemt lærebok.
- Læreren din er vanligvis den som snakker med deg. En **sensor** som ikke kjenner deg, er med og vurderer.

Resten kan variere: om du får et tema, et bilde eller en tekst, hvor lang presentasjonen skal være, og hvilke hjelpemidler du får bruke. Spør læreren din, for hen vet hvordan det er hos dere. Reglene kan bli endret, og på udir.no står de som gjelder nå.`,
        gloser("eksamen"),
        `### Vanlig oppbygning

1. **Presentasjonen**, kanskje fem minutter. Du har forberedt den, og du bestemmer farten.
2. **Samtalen om temaet.** Læreren spør om det du sa. Nå må du klare deg uten kort.
3. **Samtalen om noe annet.** Et bilde, en tekst dere har lest, hverdagen din, et land. Her ser de hvor mye du kan utenom det du øvde på i går.

De fleste gruer seg til den første delen og blir overrasket av den andre. Bruk forberedelsen deretter.

### Hva de lytter etter

Ingen teller feil. De spør seg selv om noe annet:`,
        { tab: [["Spørsmålet", "Slik viser du det"], ["Forstår vi hva hen sier?", "Rolig tempo, tydelige endelser, trykk på rett sted"], ["Har hen noe å si?", "Fakta, eksempler, egen mening med grunn"], ["Kan hen snakke **med** oss?", "Svarer på det vi spør om, spør tilbake, ber om gjentakelse"], ["Har hen bredde?", "Fortid, nåtid og framtid; bindeord; ord som passer til temaet"], ["Kan hen noe om språkområdet?", "Navn, steder, sammenligning med Norge"]] },
        Regel("Fire verbformer på ett minutt", "Få inn én setning av hver i løpet av samtalen: **fortid** <El año pasado leí …> · **bakgrunn** <Era …> · **plan** <Voy a …> · **mening** <Creo que … porque …>"),
        `### Fire utveier

Du kommer til å stå fast. Alle gjør det, også på norsk. Lær disse så godt at de kommer av seg selv:`,
        { tab: [["Hva skjer?", "Si"], ["Du skjønte ikke spørsmålet", "<¿Puede repetir la pregunta, por favor?>"], ["Du mangler et ord", "<No me sale la palabra. Es una cosa para …>"], ["Du trenger tid", "<Buena pregunta. A ver …>"], ["Du sa noe feil", "<Perdón, quería decir …>"]], t: "Å rette seg selv trekker ikke ned. Det viser at du hører hva du sier." },
        Eks("Læreren spør: «¿Te gusta viajar?» Svar i tre ledd.", "Svaret: <Sí, mucho.>", "Grunnen: <Porque conoces a gente que piensa de otra manera.>", "Eksempelet, gjerne i fortid: <Por ejemplo, el año pasado fuimos a Lisboa y una señora nos enseñó a pedir café.>", "Tolv sekunder i stedet for ett, og du styrer hva de spør om videre."),
        Feil("Mange tror at de må ha fine ord, og lærer ei oversatt tekst utenat. Glemmer de ett ord, stopper alt.", "Bruk setninger du kunne sagt i dag. Lær rekkefølgen og stikkordene, ikke ordlyden."),
        Tenk("Hvorfor kan det være lurt å si noe litt overraskende i presentasjonen, selv om det ikke er det viktigste?", "Læreren og sensoren spør om det som vekker nysgjerrighet. Legger du ut et agn du kan mye om, får du et spørsmål du er klar for."),
        Snakk("Øv på de fire utveiene. Den ene stiller helt umulige spørsmål på spansk eller tullespråk, og den andre må komme seg ut av hvert enkelt uten et norsk ord.")
      ], oppg: [
        O(1, "Hvilken utvei passer? a) Du har glemt hva «skyskraper» heter. b) Læreren snakker for fort. c) Du sa <yo soy quince años>. d) Du må tenke deg om.", "a) <No me sale la palabra. Es un edificio muy alto.> b) <¿Puede repetir la pregunta, por favor?> (eller <¿Puede hablar más despacio?>) c) <Perdón, quería decir: tengo quince años.> d) <Buena pregunta. A ver …>"),
        O(2, "Hvilken del av en presentasjon hører setningen til? a) <Para terminar, quiero decir que …> b) <Hoy voy a hablar de …> c) <En segundo lugar, …> d) <Gracias por su atención.>", "a) Avslutning b) Innledning c) Hoveddel d) Avslutning"),
        O(3, "Svar i tre ledd på spansk: a) <¿Te gusta tu instituto?> b) <¿Prefieres la ciudad o el campo?>", "For eksempel: a) <Sí, bastante, porque los profesores son amables. Por ejemplo, ayer mi profesora de matemáticas nos explicó todo tres veces.> b) <Prefiero el campo, porque me gusta el silencio. Por ejemplo, en verano duermo en una tienda de campaña en el jardín.>"),
        O(4, "Her er et svar fra en prøveeksamen: <Me gusta España. Es bonito. La comida es buena. Me gusta.> Hva mangler sett fra bordet til sensoren? Skriv det om til et svar som viser bredde.", "Det mangler grunn, eksempel, fortid eller framtid, bindeord og noe konkret om landet. For eksempel: <Me interesa España, sobre todo Andalucía, porque allí se mezclan muchas culturas. Hace dos años estuve en Granada y vi la Alhambra. Era más grande de lo que pensaba. Un día voy a volver, pero no en agosto, porque hacía cuarenta grados.>"),
        W(5, "<Escribe cinco preguntas difíciles que un profesor puede hacerte sobre tu tema favorito. Contesta a la peor en tres partes.>", "Tema: el ajedrez. <¿Por qué hay menos chicas que chicos en el ajedrez? ¿Es un deporte? ¿Quién es un jugador famoso de América Latina? ¿Qué aprendes cuando pierdes? ¿Las máquinas han matado el ajedrez?> <Creo que no, porque la gente todavía quiere jugar con personas. Las máquinas ganan siempre, pero no se ponen nerviosas. Por ejemplo, el mes pasado gané a mi tío porque él miraba mi cara y no el tablero.>")
      ] },
      { navn: "Det siste døgnet", km: "KM12615 KM12611", inn: [
        `Du har fått temaet, og klokka går. De fleste bruker for mye tid på å lese og for lite på å snakke. Planen her snur det. Arbeidet tar rundt sju av de 24 timene. Søvnen skal ha flere timer enn det.`,
        { f: dogn, t: "Tidene er forslag. Rekkefølgen er viktigere." },
        `### 1. Velg (1 time)

Skriv temaet midt på et ark og alt du kan om det rundt, på hvilket språk som helst. Velg så **én vinkel** og **tre punkter**. Temaet «Latin-Amerika» er umulig på fem minutter. «Hvordan tre ungdommer i Bogotá kommer seg til skolen» går fint.

### 2. Samle (2 timer)

Finn to kilder du kan nevne, helst én på spansk. Noter fakta med spansk ord rett ved siden av: «tørke 2024 = <sequía>». Skriv ned høyst femten nye ord. Flere får du ikke lært i dag likevel.

### 3. Lag kort (1 time)

Ett kort til hver del, med stikkord. Ingen hele setninger, bortsett fra den aller første og den aller siste. De skal du kunne i søvne.

### 4. Si det høyt (2 timer, med pauser)

Første gang går det dårlig. Det er derfor du gjør det nå. Ta tida. Ta det opp, hør gjennom og rett **tre** ting. Ikke ti. Gjør det fem ganger før kvelden, gjerne en av dem for et menneske.

### 5. Lag spørsmålene (1 time)

Skriv ti spørsmål du selv ville stilt etter å ha hørt deg. Svar høyt på alle, i tre ledd. Vanlige oppfølgere er <¿Por qué has elegido este tema? ¿Cómo es en Noruega? ¿Qué opinas tú? ¿Has estado allí?>

### 6. Sov

Hjernen lagrer det du øvde på, mens du sover. To timers puging etter midnatt koster mer enn det gir.`,
        { rad: [{ f: lapp("1 · Introducción", ["Buenos días …", "tema: comer juntos", "¿por qué? abuelo, silencio", "3 puntos"], { b: 310, s: 20 }), t: "" }, { f: lapp("2 · España", ["2–3:30, primero / segundo", "la sobremesa", "NO se levanta", "Lucía: 2 horas"], { b: 310, s: 20 }), t: "" }], t: "To av fire kort til presentasjonen i neste delkapittel." },
        Eks("Temaet er «Musikk i den spansktalende verden». Finn en vinkel og tre punkter.", "For bredt: alle sjangre i alle land. Velg det du kan noe om, for eksempel cumbia.", "Vinkel: hvordan en dans fra kysten ble hele landets musikk.", "Tre punkter: 1) <De dónde viene> 2) <Cómo suena y cómo se baila> 3) <Quién la escucha hoy, y yo>", "Sammenligning med Norge: <En Noruega también tenemos bailes antiguos, pero pocos jóvenes los bailan.>"),
        `### På selve dagen

Spis noe. Kom tidlig. Snakk spansk høyt i ti minutter før du går inn, så munnen er i gang: Beskriv været, skoene dine og folk du går forbi. Si <Buenos días> når du kommer inn, og se på dem du snakker til. Skjelver hendene, legger du kortene på bordet.

Er du så nervøs at det går ut over søvn og mat i flere dager, så si det til læreren, helsesykepleieren eller en annen voksen. De har hjulpet andre med det før.`,
        Feil("Mange bruker kvelden på å lage fine lysbilder.", "Et bilde og tre stikkord per lysbilde holder. Ingen får karakter i overganger. Bruk tida på å snakke."),
        Tenk("Hvorfor skal du skrive ned spørsmålene **etter** at du har øvd på presentasjonen, og ikke før?", "Først når du har hørt deg selv, vet du hva som er uklart, og hva som gjør folk nysgjerrige."),
        Snakk("Gjør en miniutgave på førti minutter: ti til å velge, ti til å samle, fem til kort og femten til å si det høyt tre ganger. Tema: <el agua>.")
      ], oppg: [
        O(1, "Sett i rekkefølge: *lage kort, sove, velge vinkel, svare på egne spørsmål, si det høyt, finne kilder*.", "Velge vinkel, finne kilder, lage kort, si det høyt, svare på egne spørsmål, sove."),
        O(2, "Hvilke av disse hører hjemme på et stikkordkort? a) <sequía 2024, 17 %> b) <Bogotá es una ciudad muy grande que está en las montañas y tiene muchos habitantes.> c) <abuela – ollas – balde>", "a) og c). b) er en hel setning og frister deg til å lese opp. Skriv heller <Bogotá: grande, montañas>."),
        O(3, "Temaet er «Mat». Skriv tre ulike vinkler på spansk som er smale nok til fem minutter.", "For eksempel: <Por qué los españoles cenan tarde. – La historia del chocolate, de los mexicas a mi cocina. – El maíz en la vida de una familia mexicana.>"),
        O(4, "En venn har brukt seks timer på å skrive en perfekt tekst på 700 ord, og eksamen er om fire timer. Hva råder du hen til, og hvorfor?", "Å gjøre teksten om til fire kort med stikkord nå, stryke halvparten og bruke resten av tida på å si det høyt. 700 ord er rundt sju minutter i rolig tempo, og en opplest tekst viser ikke at hen kan samtale. Hen bør også lage noen spørsmål og rekke å spise."),
        W(5, "<Haz tu propio plan para las 24 horas en español, con horas exactas. Piensa en tu día normal: deporte, cena y sueño.>", "<Martes. 12:00: recibo el tema y hablo con mi profesora. 13:30–14:30: elijo tres puntos. 15:00–17:00: busco información y escribo quince palabras nuevas. 17:00–18:30: voy a entrenar, porque no puedo estar sentado todo el día. 19:00–20:00: hago las tarjetas. 20:00–21:30: hablo solo, y después con mi hermana. Miércoles. 7:00: desayuno y repito el principio y el final. 8:00–9:00: contesto preguntas. 11:30: agua, un plátano y respirar.>")
      ] },
      { navn: "Presentasjonen", km: "KM12611 KM12616 KM12617", inn: [
        `Her er en hel presentasjon, skrevet ut slik Amina holdt den på en prøveeksamen. Temaet hun fikk, var <La vida cotidiana en un país hispanohablante>. Hun hadde fire kort. Les den høyt, og ta tida. I rolig tempo blir det rundt to og et halvt minutt.`,
        les("Comer juntos", "Amina, 10. trinn.", `**Introducción.** Buenos días. Hoy voy a hablar de algo muy normal: comer juntos. He elegido este tema porque mi abuelo decía siempre: «En esta casa se come en silencio». En España es al contrario. Voy a hablar de tres cosas: la hora, la sobremesa y lo que pasa en Noruega.

**Primero, la hora.** En España la comida importante es a las dos o las tres. Mucha gente come un primero y un segundo. Por la noche cenan tarde, después de las nueve. Mi amiga Lucía, que vive en Sevilla, se ríe de mí cuando ceno a las cinco.

**En segundo lugar, la sobremesa.** Es el tiempo después de comer, cuando nadie se levanta. No hay una palabra noruega para eso. El verano pasado comí con la familia de Lucía. Terminamos a las cuatro y a las seis todavía estábamos en la mesa. Su padre contaba historias y su hermano dormía encima del pan. Al principio yo estaba nerviosa, porque quería ayudar con los platos. Me dijeron: «Los platos no se van».

**En tercer lugar, Noruega.** Aquí comemos más temprano y más rápido, sobre todo entre semana. Muchos tienen entrenamiento o reuniones. No es peor, pero es diferente. En mi familia, que es de Somalia y de Noruega, la mesa es larga los domingos y corta los martes.

**Para terminar,** creo que la comida no es lo más importante de la comida. Lo importante es quedarse. Este año voy a empezar una tradición nueva: los jueves, nadie se levanta durante media hora. Mi hermano ya ha protestado. Gracias por su atención. ¿Tienen alguna pregunta?`, "<al contrario> motsatt · <entre semana> på hverdager · <la reunión> møtet · <quedarse> bli værende · <protestar> protestere"),
        `### Hvorfor virker den?

- **Åpningen er en liten historie,** ikke «jeg skal fortelle om Spania, som har 49 millioner innbyggere».
- **Den sier hva som kommer.** Tre ting, og så kommer akkurat de tre.
- **Den har bredde uten å bli vanskelig.** <Decía, comí, terminamos, estábamos> i fortid, <se ríe> i nåtid, <voy a empezar> som plan, <creo que> som mening og <he elegido> i perfecto.
- **Den sammenligner** uten å gjøre den ene best.
- **Den legger ut agn.** Bestefaren, familien fra Somalia, broren som protesterte. Sensoren kommer til å spørre om minst én av dem, og det vet Amina.

### Byggeklosser`,
        { tab: [["Del", "Spansk", "Norsk"], ["åpne", "<Hoy voy a hablar de …>", "I dag skal jeg snakke om"], ["grunn", "<He elegido este tema porque …>", "Jeg har valgt temaet fordi"], ["plan", "<Voy a hablar de tres cosas: …>", "Jeg skal snakke om tre ting"], ["ordne", "<Primero … En segundo lugar …>", "Først … For det andre …"], ["gå videre", "<Ahora quiero pasar a …>", "Nå vil jeg gå over til"], ["vise", "<En esta foto se ve …>", "På dette bildet ser man"], ["slutt", "<Para terminar, …>", "Til slutt"], ["takk", "<Gracias por su atención.>", "Takk for oppmerksomheten"]] },
        Eks("Gjør om en kjedelig åpning: «Hoy voy a hablar de México. México está en América y tiene 32 estados.»", "Hva er det du egentlig vil fortelle? For eksempel om byen som synker.", "Begynn med ett konkret bilde: <En Ciudad de México hay una iglesia que se hunde.>", "Så temaet: <Hoy voy a hablar de una ciudad construida sobre un lago.>", "Så planen: <Primero, la historia; después, el agua; y para terminar, el futuro.>"),
        Feil("Mange avslutter med <Eso es todo> og ser ned i bordet.", "Lag en siste setning med en mening eller en plan, og si så <Gracias por su atención.> Se opp. Vent."),
        Tenk("Amina sier <la comida no es lo más importante de la comida>. Hvordan kan det være riktig?", "Ordet har to betydninger: maten og måltidet. Maten er ikke det viktigste ved måltidet. Slike ordspill er små, men en sensor legger merke til dem."),
        Snakk("Hold presentasjonen til Amina fra egne kort, med **din** familie i siste del. Ikke lær den utenat. Bytt ut alt som ikke stemmer om deg.")
      ], oppg: [
        O(1, "<Contesta en español:>\n a) <¿Cuáles son los tres puntos de Amina?> b) <¿A qué hora terminaron de comer?> c) <¿Qué día es la tradición nueva?>", "a) <La hora, la sobremesa y Noruega.> b) <A las cuatro.> c) <Los jueves.>"),
        O(2, "Finn i teksten til Amina: ett verb i <indefinido>, ett i <imperfecto>, ett i <perfecto>, én plan og én mening.", "For eksempel: <comí> (eller <terminamos, dijeron>), <estábamos> (eller <decía, contaba, dormía, quería>), <he elegido> (eller <ha protestado>), <voy a empezar una tradición nueva>, <creo que la comida no es lo más importante>."),
        O(3, "Lag de fire kortene til Amina, med høyst fem stikkord på hvert.", "For eksempel: 1) <comer juntos – abuelo: silencio – 3 cosas>. 2) <2 o 3 – primero, segundo – cena 21 – Lucía se ríe>. 3) <sobremesa – verano – 4 a 6 – hermano, pan – platos>. 4) <Noruega: temprano – domingo larga, martes corta – quedarse – jueves>."),
        O(4, "Skriv fem spørsmål på spansk som du ville stilt Amina, og svar på to av dem slik hun kunne ha gjort.", "For eksempel: <¿Qué comisteis en casa de Lucía? ¿Por qué protestó tu hermano? ¿Todos los españoles cenan tarde? ¿Qué coméis los domingos? ¿Cómo se dice «sobremesa» en noruego?> <Mi hermano protestó porque los jueves tiene partido en el ordenador. No, no todos. Algunas familias cenan más temprano, sobre todo si tienen niños pequeños.>"),
        W(5, "<Escribe la introducción y el final de tu propia presentación, con una historia pequeña al principio y una opinión al final. El tema es libre.> Lær de to utenat. Resten skal være stikkord.", "<Buenos días. El verano pasado perdí un autobús en Córdoba y por eso conocí a un señor que hacía guitarras. Hoy voy a hablar de su trabajo. Primero, la historia de la guitarra española; después, cómo se hace; y al final, por qué todavía hay gente que espera un año para tener una.> … <Para terminar, creo que las cosas lentas valen la pena. Voy a volver en junio, porque mi guitarra va a estar lista. Gracias por su atención.>")
      ] },
      { navn: "Samtalen", km: "KM12609 KM12610 KM12615", inn: [
        `Etter presentasjonen kommer spørsmålene. Du kan ikke vite hvilke, men du kan vite hva slags. De fleste er av fem typer: hva, hvorfor, hvordan er det i Norge, hva synes du, og fortell om en gang.

### Spørsmålsbank

Fire spørsmål til hvert av de vanligste temaene. Svar høyt, i tre ledd.`,
        { tab: [["Tema", "Spørsmål"], ["<Familia y amigos>", "<¿Cómo es tu mejor amigo? ¿Has discutido con alguien? ¿Qué haces con tu familia los domingos? ¿Es importante decir siempre la verdad?>"], ["<Instituto>", "<¿Qué asignatura cambiarías por otra? ¿Cómo era tu primera escuela? ¿Necesitamos deberes? ¿Qué vas a estudiar después?>"], ["<Tiempo libre>", "<¿Qué hiciste el fin de semana? ¿Prefieres ver o jugar? ¿Qué canción recomiendas? ¿Qué hacías de pequeño o pequeña?>"], ["<Medios>", "<¿Cuántas horas usas el móvil? ¿Cómo sabes si una noticia es verdad? ¿Subes fotos de otras personas? ¿Podrías vivir sin internet?>"], ["<Viajes>", "<¿Adónde has viajado? ¿Qué pasó? ¿Qué país hispanohablante quieres visitar y por qué? ¿Es malo volar?>"], ["<Medio ambiente>", "<¿Qué problema hay en tu zona? ¿Qué haces tú? ¿Quién debe pagar? ¿Qué pasó en Bogotá o en Valencia?>"], ["<Cultura>", "<¿Conoces un cuadro español o mexicano? ¿De qué trata tu película favorita? ¿Qué fiesta te gustaría ver? ¿En qué se parece a una fiesta noruega?>"]], t: "<¿Cambiarías …?> er «ville du bytta?» og <¿podrías …?> «kunne du?» Du trenger bare å forstå dem." },
        `### Når du er uenig med spørsmålet

Du har lov til å si imot, høflig. <Entiendo la pregunta, pero yo lo veo de otra manera.> <Depende de la persona.> <No tengo experiencia con eso, pero me imagino que …> Vet du ikke svaret, sier du det og tilbyr noe annet: <No lo sé, pero sé algo parecido.> Det siste er ikke å snakke seg vekk, så lenge det faktisk ligner.`,
        `### Slik høres et godt svar ut`,
        Sam([["Profesora", "¿Qué país hispanohablante quieres visitar?"], ["Jonas", "Buena pregunta. A ver … Me gustaría ir a Argentina."], ["Profesora", "¿Por qué Argentina?"], ["Jonas", "Porque tengo un amigo en Buenos Aires, Thiago. Además, me interesan los … no me sale la palabra. Hielo muy grande, en las montañas."], ["Profesora", "¿Los glaciares?"], ["Jonas", "¡Eso! Los glaciares. En Noruega también tenemos, pero son más pequeños."], ["Profesora", "¿Y qué pasa con ellos?"], ["Jonas", "Se están haciendo más pequeños por el cambio climático. Mi abuelo vio uno cuando era joven y hoy ya no llega hasta el lago."], ["Profesora", "Qué triste. ¿Qué podemos hacer?"], ["Jonas", "Creo que los países ricos deben pagar más. ¿Usted qué piensa?"]], null, "Legg merke til hvem som bestemmer hva samtalen handler om fra fjerde replikk."),
        `Jonas manglet et ord, og det ble det beste øyeblikket i hele samtalen. Han gikk rundt det, fikk det, gjentok det og brukte det videre.

### Bildet

Får du et bilde, bruker du samme oppskrift som med et maleri: hva, hvor, hvem gjør hva, stemning, mening. Kan du ikke si hva noe er, sier du hva det ligner.`,
        { ...B("es-tacos", { maks: 520 }, "Øvingsbilde. <¿Qué se ve en el dibujo?>") },
        Eks("Beskriv øvingsbildet, og knytt det til noe du kan.", "Hva: <En el dibujo se ven tacos.>", "Detaljer: <Las tortillas son amarillas y están hechas de maíz.>", "Kunnskap: <El maíz es muy importante en México desde la época de los mayas y los mexicas.>", "Deg selv: <En Noruega muchas familias comen tacos los viernes, pero son diferentes: aquí la tortilla es de trigo.>", "Spørsmål tilbake: <¿Los ha probado usted en México?>"),
        Feil("Mange svarer med det de har øvd på, uansett hva det ble spurt om.", "Gjenta en del av spørsmålet i svaret, så tvinger du deg til å treffe: <¿Qué haces los domingos? –Los domingos normalmente …>"),
        Tenk("Læreren sier bare <Ajá …> og ser på deg. Hva vil hen?", "At du skal fortsette. Legg til et eksempel, en sammenligning eller en mening, eller spør tilbake."),
        Snakk("Åtte minutter: Den ene er lærer og velger tre temaer fra banken uten å si hvilke. Etterpå sier læreren to ting som var bra, og én ting eleven skal øve på. Bytt.")
      ], oppg: [
        O(1, "Hva slags spørsmål er det: hva, hvorfor, sammenligning, mening eller fortelling? a) <¿Qué pasó ese día?> b) <¿Y en Noruega?> c) <¿Qué opinas tú?> d) <¿Por qué lo elegiste?>", "a) Fortelling b) Sammenligning c) Mening d) Hvorfor"),
        O(2, "Svar på spansk i minst to setninger: a) <¿Qué hiciste el fin de semana?> b) <¿Qué vas a hacer este verano?>", "For eksempel: a) <El sábado ayudé a mi tía con una mudanza. El domingo no hice nada y me encantó.> b) <Voy a trabajar tres semanas en una tienda. Después voy a visitar a mi primo en Kirkenes.>"),
        O(3, "Gå rundt ordet på spansk: a) isbre b) arkitekt c) valg (som når man stemmer)", "For eksempel: a) <Es hielo muy grande y muy viejo en las montañas.> b) <Es una persona que dibuja casas y edificios.> c) <Es el día en que la gente vota y elige al gobierno.>"),
        O(4, "Se på samtalen mellom læreren og Jonas. Finn tre ting han gjør som du har lært i denne boka, og én ting han kunne gjort enda bedre.", "For eksempel: Han kjøper tid (<Buena pregunta. A ver …>), går rundt et ord, sammenligner med Norge, bruker både <vio> og <era>, gir en mening og spør tilbake. Han kunne gitt en grunn for at rike land skal betale mer: <… porque han contaminado durante más tiempo>."),
        W(5, "<Elige una pregunta de la tabla. Escribe un diálogo de diez líneas entre una profesora y un alumno que se queda sin palabras dos veces y sale bien de la situación.>", "<–¿Cómo era tu primera escuela? –Era muy pequeña. Tenía solo veinte alumnos. –¿Y te gustaba? –Sí, porque los mayores ayudaban a los pequeños. En el patio había una … no me sale la palabra. Es una casa para gallinas. –¿Un gallinero? –Eso, un gallinero. Cada semana una clase recogía los huevos. –¡Qué bien! ¿Y qué hacíais con ellos? –Perdón, ¿puede repetir? –¿Qué hacíais con los huevos? –Ah, los vendíamos a los padres. Con el dinero compramos una portería. Las gallinas la odiaban.>")
      ] },
      { navn: "Prøveeksamener", km: "KM12610 KM12611 KM12616 KM12617", inn: [
        `Her er fire hele sett. Bruk dem slik: Trekk ett, sett av den tida du har, og gjennomfør det med noen som spiller lærer. Ett sett gjort ordentlig er verdt mer enn fire du har lest gjennom.`,
        { f: lapp("Sett 1 · La juventud", ["Tema: Ser joven en dos países", "1. Presenta el tema en 4–5 minutos.", "2. Compara con Noruega.", "Preguntas: escuela, trabajo, amigos,", "móvil, planes para el futuro"], { b: 560 }), t: "" },
        `**Tips til sett 1:** Velg ett land og én person du kan tenke deg. Bruk delkapitlene om samfunn, drømmer og medier. Nyttige ord: <la edad, votar, independizarse, el paro>. Oppfølging du kan få: <¿A qué edad es uno adulto?>`,
        { f: lapp("Sett 2 · Una obra", ["Tema: Una obra de arte, un libro, una", "película o una canción en español", "1. Describe la obra y a su autor.", "2. Explica por qué es importante.", "Preguntas: ¿Te gusta? ¿Qué te enseña?"], { b: 560, farge: "#eef4f6" }), t: "" },
        `**Tips til sett 2:** Vis verket. Ti sekunders stillhet mens de ser på det, er helt i orden. Handling i nåtid, opphavspersonen i fortid. Oppfølging: <¿Qué parte cambiarías?>`,
        { f: lapp("Sett 3 · Un viaje", ["Tema: Un viaje, real o inventado, por", "un país hispanohablante", "1. Cuenta el viaje con principio y final.", "2. Explica algo sobre la historia del lugar.", "Preguntas: problemas, comida, gente"], { b: 560 }), t: "" },
        `**Tips til sett 3:** Dette er settet for begge fortidene. La noe gå galt på dag to. Kart er et godt lysbilde. Oppfølging: <¿Qué harías de otra manera?> Svar med <Voy a …> eller <La próxima vez …>, så slipper du condicional.`,
        { f: lapp("Sett 4 · El planeta", ["Tema: Un problema ambiental", "1. Explica el problema: dónde, qué, por qué.", "2. Propón una solución.", "Preguntas: ¿Y en tu ciudad? ¿Quién tiene", "la culpa? ¿Qué haces tú?"], { b: 560, farge: "#eef4f6" }), t: "" },
        `**Tips til sett 4:** Ett sted, ett tall med kilde, én følge. Ikke hele kloden. Oppfølging: <¿Por qué es tan difícil cambiar?>

### Vurder deg selv

Etterpå setter du en strek på hver linje, først du og så den som spilte lærer. Der dere er uenige, er det interessant.`,
        { tab: [["", "Ikke ennå", "På vei", "Sitter"], ["Jeg snakket fra stikkord", "leste opp", "så mye ned", "så på dem"], ["Jeg brukte fortid og framtid", "bare nåtid", "én av dem", "begge"], ["Jeg ga grunner og eksempler", "sjelden", "av og til", "nesten hver gang"], ["Jeg kom meg videre når jeg sto fast", "ble stille", "på norsk", "på spansk"], ["Jeg fortalte noe konkret om språkområdet", "nei", "ett navn eller sted", "flere, med sammenligning"]], t: "Kopier tabellen i skriveboka, og fyll den ut på nytt etter hver prøve." },
        `Vær konkret når du gir tilbakemelding til andre også. «Det var bra» hjelper ingen. «Du sa <fui> riktig tre ganger, men du så aldri opp» kan brukes med en gang. Si alltid én ting personen skal **fortsette** med, og én ting hen skal **prøve** neste gang. Mer enn det husker ingen etter en prøve.`,
        Eks("Tre uker igjen, og du får «ikke ennå» på fortid. Hva gjør du?", "Finn ut hva som mangler: Er det formene, eller er det å velge riktig?", "Formene: Lær ti verb i <yo>-form fra tabellene i 10F, to om dagen.", "Valget: Fortell én hendelse hver kveld med begge tidene, i et halvt minutt, inn på mobilen.", "Etter ei uke: Gjør sett 3 på nytt, og se om streken har flyttet seg."),
        Feil("Mange øver bare på det de alt kan, fordi det føles bra.", "Velg settet du har minst lyst på. Der er det mest å hente, og nå er det gratis å bomme."),
        Tenk("Hvorfor er det nyttig at den som spiller lærer, også er elev?", "Den som spør, må høre etter og finne på gode oppfølgere. Da skjønner du hva slags svar som er lette å spørre videre på, og hva som stopper samtalen."),
        Snakk("Ta sett 1 nå, uten forberedelse, i to minutter. Det blir ikke bra. Skriv ned alle ordene du manglet. Det er den ærligste gloselista du noen gang får.")
      ], oppg: [
        O(1, "Hvilket sett passer best til disse stikkordene? a) <Botero, volumen, Medellín> b) <tren, maleta, Cusco> c) <sequía, 17 %, turnos> d) <votar, 16 años, ESO>", "a) Sett 2 b) Sett 3 c) Sett 4 d) Sett 1"),
        O(2, "Lag tre stikkordkort til sett 3 om en reise du har vært på, eller har funnet på. Høyst fem stikkord på hvert.", "For eksempel: 1) <Chile, abril, 10 días, con mi madre>. 2) <Atacama: frío, estrellas – día 2: coche roto – señora, sopa>. 3) <historia: minas – volver: 2030 – recomiendo, chaqueta>."),
        O(3, "Skriv sett 4 om til ett problem i kommunen din. Svar på <dónde, qué, por qué> med én setning på hver.", "For eksempel: <En mi ciudad el aire es malo en enero, sobre todo en el centro. Hay mucho humo y los niños no pueden jugar fuera algunos días. La causa son los coches y las chimeneas cuando hace mucho frío.>"),
        O(4, "Du får spørsmålet <¿Quién tiene la culpa del cambio climático?> Skriv et svar på 50–60 ord som er nyansert og har en grunn og et eksempel.", "For eksempel: <No tiene la culpa una sola persona. Los países ricos han contaminado durante más tiempo, así que tienen más responsabilidad. Por ejemplo, Noruega vende petróleo y gas. Pero nosotros también compramos y viajamos mucho. Para mí, la pregunta importante no es quién tiene la culpa, sino quién puede hacer algo mañana.>"),
        W(5, "<Escribe el examen 2: 150 palabras sobre una obra que te gusta. Después tacha la mitad de las palabras y preséntala solo con lo que queda.> (<Tachar> er å stryke.)", "<Quiero hablar de «Guernica», de Pablo Picasso. Lo pintó en 1937, cuando España estaba en guerra. En abril de aquel año unos aviones bombardearon la ciudad de Gernika un día de mercado. Picasso vivía en París y lo leyó en el periódico. El cuadro mide casi ocho metros y no tiene colores, como un periódico viejo. A la izquierda hay una mujer con un niño muerto. En el centro grita un caballo. No se ve ningún avión y no se ve a ningún enemigo. Eso me llamó la atención. Al principio el cuadro me pareció feo. Ahora creo que tiene que ser feo. Un cuadro bonito sobre una bomba es una mentira. El cuadro estuvo muchos años en Nueva York y llegó a España en 1981, cuando había democracia. Me gustaría verlo en Madrid, porque en la pantalla del móvil mide seis centímetros, y así no da miedo.>")
      ] },
      { navn: "Verbene samlet", km: "KM12614 KM12615", inn: [
        `Dette er sidene du blar opp når du er usikker. Lær ikke tabellene ovenfra og ned. Lær <yo>-formen og <él>-formen av de verbene du bruker mest, for de to dekker det meste av det du kommer til å si om deg selv og andre.

### De regelrette`,
        { ...boy(["hablar", "comer", "vivir"], "presente", "**Presente**, nåtid.") },
        { ...boy(["hablar", "comer", "vivir"], "indefinido", "**Indefinido**, det som skjedde og ble ferdig.") },
        { ...boy(["hablar", "comer", "vivir"], "imperfecto", "**Imperfecto**, hvordan det var, og hva man pleide.") },
        `Legg merke til at <-er> og <-ir> er like i begge fortidene. Du har altså bare to sett med endelser å lære i hver. <Hablamos> og <vivimos> er dessuten like i nåtid og indefinido, og der må sammenhengen si hva som er ment: <Ayer hablamos. Ahora hablamos.>

### De uregelrette i nåtid`,
        { ...boy(["ser", "estar", "ir"], "presente", "") },
        { ...boy(["tener", "hacer", "decir"], "presente", "Mange har en egen <yo>-form på <-go>: <tengo, hago, digo, pongo, salgo, vengo>.") },
        { ...boy(["querer", "poder", "pedir"], "presente", "Støvelverb: e → ie, o → ue, e → i, men ikke i <nosotros> og <vosotros>.") },
        `### De uregelrette i indefinido

De har ny stamme og sine egne endelser, uten aksent. <Ser> og <ir> er helt like.`,
        { ...boy(["ser", "tener", "estar"], "indefinido", "<Fui> er både «jeg var» og «jeg dro».") },
        { ...boy(["hacer", "decir", "poder"], "indefinido", "<Hizo> får z for å beholde lyden. <Dijeron> mister i-en.") },
        { ...boy(["poner", "venir", "dar"], "indefinido", "") },
        `Etter samme mønster: <saber> → <supe>, <querer> → <quise>, <traer> → <traje>, <haber> → <hubo> (det var, det ble).

### I imperfecto er det bare tre`,
        { ...boy(["ser", "ir", "ver"], "imperfecto", "Alle andre verb er regelrette. Det er en av de få gavene grammatikken gir.") },
        `### Perfecto

<Haber> i nåtid og partisipp: <he, has, ha, hemos, habéis, han> + <hablado, comido, vivido>. Ti uregelrette partisipp er verdt å kunne.`,
        { tab: [["Infinitiv", "Partisipp", "Infinitiv", "Partisipp"], ["<abrir>", "<abierto>", "<morir>", "<muerto>"], ["<decir>", "<dicho>", "<poner>", "<puesto>"], ["<escribir>", "<escrito>", "<romper>", "<roto>"], ["<hacer>", "<hecho>", "<ver>", "<visto>"], ["<cubrir>", "<cubierto>", "<volver>", "<vuelto>"]] },
        `### Framtid og ønske

Du klarer deg uten flere bøyninger: <voy a> + infinitiv om planer, <me gustaría> + infinitiv om ønsker, <tengo que> + infinitiv om det du må.

### Slik velger du tid

1. Skjer det nå, eller er det slik til vanlig? **Presente.**
2. Skjer det senere? **Voy a** + infinitiv.
3. Er det fortid, og svarer det på «hva skjedde så?» **Indefinido.**
4. Er det fortid, og svarer det på «hvordan var det?» **Imperfecto.**
5. Har det skjedd i dag, eller en eller annen gang, uten at du sier når? **Perfecto** (i Latin-Amerika ofte indefinido).`,
        Eks("Bøy riktig: «Cuando mi abuela (ser) joven, (vivir) en San Bartolo. Un día (venir) a Bogotá y no (volver) nunca.»", "Hvordan var det? Alder og bosted er kulisser: <era, vivía>.", "Hva skjedde så? <Un día> varsler en hendelse: <vino>, uregelrett.", "Avsluttet for godt: <volvió>, regelrett.", "<Cuando mi abuela era joven, vivía en San Bartolo. Un día vino a Bogotá y no volvió nunca.>"),
        Feil("Mange glemmer aksenten i indefinido og sier noe annet enn de mener: <hablo> er «jeg snakker», <habló> er «hun snakket».", "Legg trykket på siste stavelse når du snakker, så kommer aksenten av seg selv når du skriver."),
        Snakk("Verbstafett: Den ene sier en infinitiv, en person og en tid, <tener, ella, indefinido>. Den andre svarer med en hel setning: <Ella tuvo suerte.> Ti hver.")
      ], oppg: [
        OS(1, "Skriv <yo>-formen i <presente>:", "hacer | querer | ir | decir | salir", "hago | quiero | voy | digo | salgo"),
        OS(2, "Skriv <ella>-formen i <indefinido>:", "tener | ir | hablar | poner | decir | escribir", "tuvo | fue | habló | puso | dijo | escribió"),
        O(3, "Samme verb, fire tider. Skriv <nosotros>-formen av <comer> i <presente, indefinido, imperfecto> og <perfecto>.", "<comemos, comimos, comíamos, hemos comido>"),
        O(4, "Sett inn riktig form, og begrunn de to første: <De pequeño, yo (tener) miedo de los truenos. Una noche (haber) una tormenta horrible y mi hermano (venir) a mi cama. Él (tener) más miedo que yo, pero no lo (decir) nunca.>", "<tenía> (en tilstand over tid), <hubo> (hendelsen den ene natta), <vino, tenía, dijo> (<ha dicho> går også, hvis han fremdeles ikke har sagt det)."),
        W(5, "<Escribe diez frases sobre tu vida con diez verbos irregulares diferentes y por lo menos cuatro tiempos.>", "<Tengo dos hermanas. Ayer hice una tarta. Fui al médico en marzo. Una vez quise dormir en un árbol. Mi abuela era costurera. He visto tres ballenas. Nunca digo que no. Mi padre puso las llaves en la nevera. Este verano voy a poder conducir una moto. No sé cocinar arroz.>")
      ] },
      { navn: "Brevet fra Cali", km: "KM12612 KM12609 KM12611", inn: [
        `Den siste episoden var nesten ferdig da det kom en pakke fra Cali. Avsenderen het Beatriz, og hun er datter av tía Inés, søsteren til moren til Rosalba og Ernesto. Det var hun som hadde sendt lydserien videre til Consuelo.

I pakken lå et brev på to ark, skrevet med blått blekk. Beatriz hadde funnet det i ei skoeske. Ingen i Bogotá eller Medellín visste at det fantes.

Har du skrevet ned teorien din? Gjør det nå. Etterpå er det for sent.`,
        les("San Bartolo, martes 5 de junio de 1962", "Brev fra Teresa til søsteren Inés i Cali.", `Querida Inés:

Gracias por tu carta. Nosotros estamos bien. El café está bien. La radio nueva, no.

El domingo fuimos a ver a mi suegra y dejamos a los niños solos con el partido. Aquí se fue la luz en todo el pueblo, justo después del tercer gol, y no volvió hasta la noche. Lo sé porque tu reloj, el eléctrico que nos regalaste, estaba parado a las dos y doce cuando llegamos. ¡Tanto presumir de que no hay que darle cuerda, y resulta que se para con la luz!

Hacia las nueve volvió la luz. Puse el reloj en hora. Los niños ya dormían. Entonces la radio empezó a hablar sola: funcionaba perfectamente. Repetían el partido. Julio se sentó delante con el volumen muy bajito y lo oyó entero. ¡Cuatro a cuatro! Lloró, Inés. No se lo digas a nadie.

Y ahora lo peor. El lunes, antes de ir al trabajo, quiso limpiar la radio por dentro, para que sonara todavía mejor. La abrió con un cuchillo. Se cortó el dedo, le sobraron dos tornillos y la radio no ha vuelto a decir ni una palabra. Está tan avergonzado que casi no habla. Me ha pedido que no diga nada a los niños. Quiere contárselo él mismo el domingo.

Los niños están muy callados esta semana. No sé qué les pasa. Un abrazo de tu hermana, Teresa.`, "<la suegra> svigermoren · <se fue la luz> strømmen gikk · <justo> akkurat · <parado> stoppet · <presumir de> skryte av · <resulta que> så viser det seg at · <poner en hora> stille (klokka) · <para que sonara> så den skulle låte · <el cuchillo> kniven · <sobrar> bli til overs · <avergonzado> skamfull"),
        `### Slik henger det sammen

Ingen av dem gjorde det. Radioen var ikke ødelagt da noen av dem så den andre stå der. Det var bare strømmen som var borte.`,
        { tab: [["Klokka", "Det som skjedde", "Hvem merket hva"], ["14.12", "Strømmen går. Radioen tier, og klokka stopper.", "Begge hører at det blir stille."], ["14.12", "Rosalba går bort til radioen. Ernesto kommer inn.", "Ernesto ser Rosalba. Sola skinner."], ["rundt 15.23", "Coll skårer. I butikken har de batteriradio.", "Consuelo og Rosalba er der."], ["rundt 15.27", "Rosalba kommer hjem i regnet. Rada skårer.", "Rosalba ser Ernesto. Klokka viser fortsatt 2.12."], ["kvelden", "Strømmen er tilbake. Faren hører reprisen.", "Ernesto hører «cuatro a cuatro» og tror han drømmer."], ["mandag", "Faren åpner radioen, og den går i stykker.", "Rosalba ser to skruer og plasteret."]], t: "Seks øyeblikk. To av dem så like ut på klokka." },
        `Klokka var beviset begge brukte, og det var klokka som lurte dem. Den stoppet samtidig med radioen, og den sa ikke fra, for den tikket aldri. Rosalba og Ernesto så det samme klokkeslettet med over en time imellom. Derfor var det sol i den ene historien og regn i den andre. Begge fortalte sannheten om det de så, og begge tok feil om hva det betydde.

Se på verbene en siste gang. <La radio se calló>: Det skjedde noe. <La radio no sonaba>: Slik var det da jeg kom. Ernesto sa begge deler i det første opptaket, og forskjellen lå der hele tida.

### Resten

Faren het Julio og døde i 1987. Om han noen gang prøvde å fortelle det, vet ingen. Kanskje utsatte han det til neste søndag, og så til neste.`,
        Sam([["Rosalba", "Más de sesenta años, Ernesto."], ["Ernesto", "Ni me mires. Yo pensaba que tú …"], ["Rosalba", "Y yo que tú. Pobre papá. Pero lloró con el empate."], ["Ernesto", "Entonces no era un sueño."], ["Rosalba", "No. Oíste la radio. Funcionaba."], ["Ernesto", "¿Pongo más café?"], ["Rosalba", "Ponlo. Y no toques nada."]], null, "Slutten på siste episode. Opptaket varer i fire minutter til, men de snakker bare om høner."),
        Tenk("Gå tilbake til 4F og 5E. Hvilke to setninger der kunne ha røpet alt sammen om du hadde lagt dem ved siden av hverandre?", "<No había que darle cuerda nunca>: Klokka var elektrisk. <Mi papá tenía una radio pequeña, de pilas>: I butikken virket radioen fordi den gikk på batterier. Sammen peker de på strømmen. Også <Y había mucha luz. No necesitábamos lámparas> forklarer hvorfor ingen la merke til at den var borte."),
        Snakk("Fortell hele historien om radioen på spansk i to minutter, med stikkord på ett kort. Bruk begge fortidene. Det er en god oppvarming til eksamen, og du har alle ordene.")
      ], oppg: [
        O(1, "<¿Verdadero o falso?>\n a) <La radio se rompió el domingo.> b) <El reloj era eléctrico.> c) <El padre se cortó el dedo.> d) <Teresa sabía lo que les pasaba a los niños.>", "a) <Falso. Se rompió el lunes.> b) <Verdadero.> c) <Verdadero.> d) <Falso. No lo sabía.>"),
        O(2, "<Contesta en español:>\n a) <¿Por qué se calló la radio el domingo?> b) <¿Qué oyó Ernesto por la noche?> c) <¿Por qué no se enfadó el padre?>", "a) <Porque se fue la luz (en todo el pueblo).> b) <Oyó el partido en la radio. Lo escuchaba su padre.> c) <Porque la rompió él mismo.>"),
        O(3, "Forklar med ordene <se calló> og <no sonaba> hva Ernesto visste, og hva han bare trodde.", "<Se calló> hørte han fra bakgården. Det skjedde mens han var ute. <La radio no sonaba> er tilstanden han fant da han kom inn. At Rosalba var skyld i det, trodde han fordi hun sto nærmest. Han så aldri at hun gjorde noe."),
        O(4, "Hvem kunne ha oppklart saken i 1962, og hva skulle vedkommende ha sagt eller spurt om? Skriv tre setninger på spansk.", "For eksempel: <La madre podía preguntar: «¿Qué les pasa?». El padre podía decir la verdad el domingo. Rosalba y Ernesto podían hablar del tiempo: uno recordaba sol y la otra lluvia.>"),
        W(5, "<Escribe la carta que Rosalba y Ernesto le mandan hoy a su padre. Unas 100 palabras, con los dos pasados y algo de humor.>", "<Querido papá: Ayer leímos una carta de mamá y ahora lo sabemos todo. No estamos enfadados. Bueno, un poco. Durante más de sesenta años cada uno pensaba que el otro tenía la culpa. Rosalba no me invitó a su boda hasta el último momento, y yo le regalé una radio. No fue un regalo amable. Tú estabas avergonzado y nosotros teníamos miedo, y nadie dijo nada. ¡Qué familia! Lo que más nos gustó de la carta fue que lloraste con el cuatro a cuatro. Nosotros también lloramos, pero más tarde. Los dos tornillos no aparecen. Te queremos. Rosalba y Ernesto>"),
        O(3, "**Test deg selv, siste gang.** a) Si «Kunne De gjenta spørsmålet?» b) Si «I fjor leste jeg ei bok på spansk». c) Si «Da jeg var liten, bodde jeg i Alta». d) Si «Til slutt vil jeg si at det er viktig å høre etter». e) Si takk for oppmerksomheten.", "a) <¿Puede (Podría) repetir la pregunta, por favor?> b) <El año pasado leí un libro en español.> c) <Cuando era pequeño (pequeña), vivía en Alta.> d) <Para terminar, quiero decir que es importante escuchar.> e) <Gracias por su atención.>")
      ] }
    ],
    sam: ["Jeg vet hvordan muntlig eksamen foregår, og hva jeg må spørre læreren om.", "Jeg har en plan for det siste døgnet.", "Jeg kan holde en presentasjon på fire–fem minutter fra stikkord.", "Jeg svarer med svar, grunn og eksempel.", "Jeg kan de fire utveiene utenat.", "Jeg har gjort minst én hel prøveeksamen høyt.", "Jeg kan fortelle på spansk hva som skjedde med radioen til Rosalba og Ernesto."]
  }]);
}];
