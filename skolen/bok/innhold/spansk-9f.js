/* Spansk 9, kapittel 5: torsdag. Vær, sammenlikning, framtid og planer. */
BOKER["spansk-9"].mer = [...(BOKER["spansk-9"].mer || []), () => {
  const { ut, gloser, skjema, boy, Sam, D, lapp, lista, O, W, Les, Feil, Regel, Tenk, Snakk, Visste, Eks, B } = BOKER["spansk-9"].verktoy();
  // Tre byer i februar: snitt av høyeste og laveste temperatur i døgnet
  const temp = () => { const l = [["Sevilla", 18.1, 7], ["Segovia", 10.4, 1.1], ["León", 9.5, 0]], y = t => 230 - t * 9.5; return F.svg(560, 290, `<rect width="560" height="290" fill="none"/>` + [0, 5, 10, 15, 20].map(t => `<path d="M56 ${y(t)}H545" stroke="currentColor" stroke-opacity=".22"/><text x="46" y="${y(t) + 6}" text-anchor="end" font-size="18" fill="currentColor">${t}°</text>`).join("") + l.map(([n, a, b], i) => { const x = 135 + i * 160; return `<rect x="${x - 24}" y="${y(a)}" width="48" height="${y(b) - y(a)}" rx="4" fill="${i ? "#3f7fae" : "#d9822b"}"/><text x="${x + 34}" y="${y(a) + 8}" font-size="19" font-weight="700" fill="currentColor">${String(a).replace(".", ",")}</text><text x="${x + 34}" y="${y(b) + 4}" font-size="19" font-weight="700" fill="currentColor">${String(b).replace(".", ",")}</text><text x="${x}" y="270" text-anchor="middle" font-size="21" font-weight="700" fill="currentColor">${n}</text>`; }).join(""), { alt: "Vanlig temperatur i februar. Sevilla fra 7 til 18,1 grader, Segovia fra 1,1 til 10,4 og León fra 0 til 9,5", maks: 560 }); };
  const taarn = () => { const l = [["Torre del Oro", 36, "#c99a2e"], ["la Giralda", 104, "#b5623c"], ["Torre Sevilla", 180, "#5b7f8f"]]; return F.svg(560, 300, `<path d="M20 250H540" stroke="currentColor" stroke-width="2"/>` + l.map(([n, h, f], i) => { const x = 110 + i * 170, H = h * 1.15; return `<rect x="${x - 26}" y="${250 - H}" width="52" height="${H}" fill="${f}"/><text x="${x}" y="${240 - H}" text-anchor="middle" font-size="20" font-weight="700" fill="currentColor">${h} m</text><text x="${x}" y="278" text-anchor="middle" font-size="20" fill="currentColor">${n}</text>`; }).join(""), { alt: "Tre tårn i Sevilla: Torre del Oro 36 meter, Giralda 104 meter og Torre Sevilla 180 meter", maks: 560 }); };
  return ut([{
    navn: "Jueves: regn", laer: ["å snakke om vær, temperatur og årstider", "å sammenlikne med <más que>, <menos que> og <tan … como>", "å si hva som skal skje, med <ir a> + infinitiv", "å invitere, takke ja eller nei og avtale tid og sted"],
    inn: [Les("Jueves 25 de febrero, 08.05", "Triana, Sevilla. 12 grader, regn.", `Det regner ikke i Sevilla. Det er i hvert fall det alle har sagt. Klassen fra Oslo har pakket for det, og Amina har lagt regnjakka igjen hjemme for å få plass til et par sko til.

Klokka fem over åtte torsdag morgen renner vannet nedover gata som en liten elv. Turen til Giralda er avlyst. Fotballtreninga er avlyst. En liten hund går forbi med en gul regnfrakk på og ser fornærmet ut.

– Baren er stengt i dag, sier Lucía. – Turen er avlyst. Hva gjør dere i Norge når det regner?

– Vi går ut, sier Jonas. Det er det første han har sagt på et døgn, og det kommer ut som en rusten dør.

De blir inne. Og fordi de ikke har noe annet å gjøre, tar de fram den blå kofferten og ser en gang til, ordentlig denne gangen. I lokket er det en lomme med glidelås som ingen har lagt merke til.`)],
    del: [
      { navn: "Været", ferd: ["es9-vaer"], km: "KM12609 KM12612", inn: [
        B("es-tiempo", { navn: true, maks: 600 }, "Åtte slags vær. Spansk vær er substantiver: sol, regn, varme, kulde."),
        gloser("vaer"),
        `Uttalen: <Lluvia> og <llueve> begynner med j-lyd: «jobia», «joebe». <Paraguas> har fire deler og heter det samme i flertall: <un paraguas, dos paraguas>.

### Hace, hay, está

Norsk sier «det er» om alt vær. Spansk har tre måter, og dessuten to verb som klarer seg helt alene.`,
        { tab: [["<hace>", "<hay>", "<está>", "eget verb"], ["<hace sol>", "<hay niebla>", "<está nublado>", "<llueve>"], ["<hace calor>", "<hay tormenta>", "<está despejado>", "<nieva>"], ["<hace frío>", "<hay nubes>", "", ""], ["<hace viento>", "<hay hielo>", "", ""]], t: "<Despejado> = klart, uten skyer. <Llover> og <nevar> er støvelverb, men brukes bare i én person." },
        `### Mucho, ikke muy

<Calor, frío, sol> og <viento> er substantiver her. Du sier egentlig at det gjør «mye varme». Derfor heter det <Hace mucho calor>. <Muy> brukes foran adjektiv: <La sopa está muy caliente>.

Det skiller seg også hvem som er varm:`,
        { tab: [["Spansk", "Norsk"], ["<Hace frío.>", "Det er kaldt ute."], ["<Tengo frío.>", "Jeg fryser."], ["<El agua está fría.>", "Vannet er kaldt."], ["<Estamos a doce grados.>", "Det er tolv grader."], ["<Estamos a cinco grados bajo cero.>", "Det er fem minusgrader."]], t: "Tre måter å være kald på, og to måter å måle det." },
        Les("El tiempo para mañana", "Fra radioen på kjøkkenet. Oppdiktet melding.", `<Buenos días, Sevilla. Hoy llueve en toda la ciudad y va a llover hasta la noche. La temperatura máxima es de trece grados y la mínima de nueve. Hace bastante viento, sobre todo cerca del río.>

<Mañana, viernes, por la mañana hay nubes, pero no llueve. Por la tarde sale el sol. El sábado hace buen tiempo y el domingo, mejor todavía: sol y diecinueve grados.>

<Si hoy no tiene que salir de casa, no salga. Si tiene que salir, lleve un paraguas. Si no tiene paraguas, tenemos una canción para usted.>`, "<máxima, mínima> = høyeste, laveste · <sobre todo> = særlig · <mejor todavía> = enda bedre · <no salga> = ikke gå ut · <lleve> = ta med"),
        Eks("Skriv værmeldinga for i dag på spansk: «Kaldt, mye vind, fire grader, og det snør i fjellet.»", "Kaldt: <Hace frío>. Mye vind: <mucho viento>. Bindes sammen: <Hace frío y mucho viento.>", "Fire grader: <Estamos a cuatro grados.>", "Det snør i fjellet: <Nieva en la montaña.>", "Samlet: <Hace frío y mucho viento. Estamos a cuatro grados y nieva en la montaña.>"),
        `### Årstidene

<La primavera, el verano, el otoño, el invierno>. Sør for ekvator er de motsatt: Når Jonas fryser i februar, er det sensommer hos Thiago i Buenos Aires, og jula feires i shorts. Nær ekvator er forskjellen på årstidene liten. I Bogotá, som ligger på 2600 meter, er det omtrent like kjølig hele året, og man snakker om regntid og tørketid i stedet.`,
        Feil("Mange tror at <el tiempo> alltid er «tida», og blir forvirret av <¿Qué tiempo hace?>", "<Tiempo> er både vær og tid. Verbet avgjør: <Hace buen tiempo> er vær, <No tengo tiempo> er tid."),
        Tenk("Radioen sier at det regner **hasta la noche** i dag. Hvem i boka får arbeidsdagen eller planen sin ødelagt av det? Skriv alle du kommer på.", "Klassen, som ikke får gå opp i Giralda. Lucía, som ikke får trene. Alle som har noe de skal gjøre ute. Den siste gruppa kan være større enn man tror."),
        Snakk("Les værmeldinga som en radiostemme: rolig, tydelig og litt for blid. Lag så din egen for stedet du bor, og ta den opp. Høyst ett minutt.")
      ], oppg: [
        O(1, "<hace>, <hay> eller <está>? a) ____ mucho sol. b) ____ niebla. c) ____ nublado. d) ____ viento.", "a) <Hace> b) <Hay> c) <Está> d) <Hace>"),
        O(2, "Svar etter værmeldinga: a) <¿Cuál es la temperatura máxima hoy?> b) <¿Cuándo sale el sol?> c) <¿Qué día hace el mejor tiempo?>", "a) <Trece grados.> b) <Mañana, viernes, por la tarde.> c) <El domingo.>"),
        O(3, "<muy> eller <mucho>? a) Hace ____ frío. b) El té está ____ caliente. c) Tengo ____ calor. d) Hoy está ____ nublado.", "a) <mucho> b) <muy> c) <mucho> d) <muy>"),
        O(4, "En elev skriver: <Soy frío porque está mucho viento.> Rett setningen og forklar begge feilene.", "<Tengo frío porque hace mucho viento.> Å fryse er noe man **har** på spansk, og vind går med <hace>."),
        W(5, "Skriv et kort brev til Thiago om en februardag der du bor. Forklar tre ting ved vinteren som en i Buenos Aires neppe vet.", "<Querido Thiago: Hoy estamos a ocho grados bajo cero. Eso no es mucho frío aquí. Los niños duermen la siesta fuera, en el carrito, porque es bueno para ellos. Llevo zapatos especiales, porque hay hielo en la calle. A las cinco ya es casi de noche. Lo mejor es la nieve: cuando nieva, la ciudad está en silencio. ¿Tú estás en la playa? No quiero saber la respuesta. Un abrazo, Jonas>")
      ] },
      { navn: "Kaldere enn, like høy som", ferd: ["es9-sammenlign"], km: "KM12614", inn: [
        `Lucía holder solhatten i den ene hånda og lista i den andre. – León og Segovia, sier hun. – I februar.

Hun finner fram tallene. De viser hva som er vanlig på dagen og om natta i de tre byene.`,
        { f: temp(), t: "Vanlig høyeste og laveste temperatur i døgnet i februar. Snitt for 1981–2010 (Segovia 1988–2010). Kilde: AEMET, det spanske værinstituttet." },
        `### Mer og mindre

Spansk har ingen endelser som «-ere» og «-est». Alt lages med <más> (mer) og <menos> (mindre):`,
        { tab: [["Mønster", "Eksempel", "Norsk"], ["<más … que>", "<León es más fría que Sevilla.>", "kaldere enn"], ["<menos … que>", "<Sevilla es menos fría que León.>", "mindre kald enn"], ["<tan … como>", "<Soy tan alta como tú.>", "like høy som"], ["<no … tan … como>", "<Segovia no es tan grande como Sevilla.>", "ikke så stor som"]], t: "Adjektivet følger den som står først i setningen." },
        `### De fire som er annerledes

<Bueno> blir <mejor> (bedre), <malo> blir <peor> (verre), <grande> blir <mayor> om alder (eldre), og <pequeño> blir <menor> (yngre). <Más bueno> finnes, men brukes om folk som er snille, og om mat i dagligtale. Om størrelse sier man vanligvis <más grande>.

### Like mye og like mange

Teller du ting, bruker du <tanto … como>, og det bøyes: <tanto frío, tanta lluvia, tantos días, tantas nubes>. Foran et adjektiv er det alltid bare <tan>.

### Aller mest

Den høyeste graden kalles superlativ, og lages slik: <el más …, la más …> med artikkel foran og <de> etter: <Lucía es la más rápida del equipo>. Norsk sier «på laget», spansk sier «av laget».`,
        { f: taarn(), t: "Tre tårn i Sevilla. Torre del Oro er fra 1200-tallet, Giralda ble bygd på slutten av 1100-tallet og fikk klokketårnet på 1500-tallet, og Torre Sevilla stod ferdig i 2015." },
        Eks("Skriv tre setninger om tårnene, med ett mønster i hver.", "Mer enn: <La Giralda es más alta que la Torre del Oro.> <Alta>, for <la Giralda> er hunkjønn.", "Ikke så … som: <La Torre del Oro no es tan antigua como la Giralda.>", "Aller mest: <La Torre Sevilla es la más alta de las tres.> Etter <de> kommer gruppa."),
        `### Más de foran tall

Foran et tall blir «mer enn» til <más de>: <más de cien metros, menos de veinte euros>. Dette er en av de små tingene som skiller dem som har lest boka, fra dem som gjetter.`,
        Sam([["Hugo", "Yo soy más alto que Jonas."], ["Lucía", "Hugo, estás encima de una silla."], ["Hugo", "Pues con la silla soy el más alto de la casa."]], ["Jeg er høyere enn Jonas.", "Hugo, du står på en stol.", "Vel, med stolen er jeg den høyeste i huset."]),
        Feil("Mange tror at <más mejor> er sterkere enn <mejor>.", "<Mejor> er allerede «bedre». <Más mejor> blir «mer bedre». Vil du forsterke, sier du <mucho mejor>: mye bedre."),
        Visste("Man kommer opp i Giralda nesten uten trapper. Inne i tårnet går det 35 ramper, så brede at man kunne ri opp. Tårnet ble bygd som minaret til byens store moské, og ble klokketårn for katedralen etterpå."),
        Les("¿Qué ciudad es mejor?", "Lucía og Amina krangler vennlig.", `**Amina:** <Oslo es más pequeña que Sevilla, ¿no?>

**Lucía:** <¡No! Las dos tienen unos setecientos mil habitantes. Oslo tiene un poco más.>

**Amina:** <Pero en Sevilla hay más gente en la calle.>

**Lucía:** <Porque aquí hace menos frío. Hoy no cuenta.>

**Amina:** <En Oslo hay más nieve, más bosque y menos ruido.>

**Lucía:** <¿Y eso es bueno o malo?>

**Amina:** <El ruido es lo mejor de Sevilla. Lo peor es la hora de cenar.>`, "<unos setecientos mil> = omtrent 700 000 · <no cuenta> = teller ikke · <el ruido> = bråk · <lo mejor de> = det beste ved"),
        Tenk("Se på temperaturene og på det som ligger i kofferten. Hva slags dager har eieren pakket til? Skriv svaret som en sammenlikning på spansk.", "For eksempel: <La ropa de la maleta es para un lugar con más sol que León y Segovia.> Solhatt og solbriller, men ingen vinterklær, passer til en by som Sevilla. Lista og bagasjen peker i hver sin retning."),
        Snakk("Sammenlikn to ting dere er uenige om: to lag, to steder, to slags mat. Fire setninger hver, med fire ulike mønstre. Den som sier <más mejor>, må begynne på nytt.")
      ], oppg: [
        O(1, "Fullfør: a) El tren es ____ rápido ____ el autobús. (mer) b) Hugo es ____ alto ____ Lucía. (mindre) c) Soy ____ alta ____ mi madre. (like)", "a) <más … que> b) <menos … que> c) <tan … como>"),
        O(2, "<que> eller <de>? a) más ____ cien personas b) más alto ____ yo c) la más joven ____ la clase", "a) <de> b) <que> c) <de>"),
        O(4, "Folketallet i Sevilla var 689 423 i 2025, og i Segovia 52 375. Skriv to setninger som sammenlikner byene, og bruk <más de> i minst én.", "For eksempel: <Sevilla es mucho más grande que Segovia. En Sevilla viven más de seiscientas mil personas. Segovia no tiene tantos habitantes como Sevilla.>"),
        W(5, "Skriv en reklame for hjemstedet ditt der du sammenlikner det med Sevilla og alltid vinner, uten å si noe som ikke er sant.", "<Mi pueblo es más tranquilo que Sevilla. Tiene menos turistas, menos coches y menos restaurantes: solo uno. En verano no hace tanto calor. En invierno tenemos la mejor nieve de la región. No hay cola en el museo, porque no hay museo. Es el pueblo más cómodo para dormir.>")
      ] },
      { navn: "Hva skal skje?", ferd: ["es9-framtid"], km: "KM12614", inn: [
        `I lomma i lokket ligger det en pakkeliste med skråskrift og grønt blekk. Amina tar bilde av den og sender det i gruppechatten. Det går to minutter før Thiago svarer.`,
        { f: lapp("Para el viaje", ["campera", "remeras (4)", "medias", "anteojos de sol", "lápices", "almohadón (¡muy importante!)", "regalos para las chicas"], { b: 420, farge: "#f4f8ef" }), t: "Pakkelista i lokket. <El almohadón> = pute, <los regalos> = gaver." },
        Les("El chat", "Torsdag, 11.20 i Sevilla.", `**Thiago:** <¿«Campera»? ¡Esa señora es de acá!>

**Lucía:** <¿De dónde?>

**Thiago:** <De Argentina. O de Uruguay. Nosotros decimos campera, remera, medias y anteojos. Vos decís chaqueta, camiseta, calcetines y gafas.>

**Mateo:** <Yo digo chamarra, playera, calcetines y lentes.>

**Camila:** <Yo digo chaqueta, camiseta, medias y gafas. ¿Cómo nos entendemos?>

**Thiago:** <Hablando mucho.>

**Jonas:** <Voy a escribir esto en el cuaderno.>`, "<de acá> = herfra (Argentina) · <vos decís> = du sier (Argentina, for <tú dices>) · <¿cómo nos entendemos?> = hvordan forstår vi hverandre? · <hablando> = ved å snakke"),
        `### Ir a + infinitiv

Å si hva som skal skje, er noe av det enkleste på spansk. Du trenger tre biter: <ir> i riktig form, <a>, og et verb i infinitiv.`,
        { tab: [["Hvem", "<ir>", "<a>", "infinitiv"], ["jeg", "<voy>", "<a>", "<comer>"], ["du", "<vas>", "<a>", "<salir>"], ["han, hun", "<va>", "<a>", "<llover>"], ["vi", "<vamos>", "<a>", "<buscar>"], ["dere", "<vais>", "<a>", "<ver>"], ["de", "<van>", "<a>", "<llegar>"]], t: "Bare <ir> bøyes. Bland gjerne kolonnene." },
        `Det likner på engelsk {en:going to}. På norsk er det bare «skal» eller «kommer til å»: <Va a llover> er «det kommer til å regne».

Skal du si nei, står <no> foran hele rekka: <No voy a salir>. Har verbet et lite ord, kan det stå på to steder: <Voy a ducharme> eller <Me voy a duchar>.

### Når?`,
        { tab: [["Spansk", "Norsk"], ["<ahora mismo>", "akkurat nå, med en gang"], ["<esta tarde>", "i ettermiddag"], ["<mañana por la mañana>", "i morgen tidlig"], ["<pasado mañana>", "i overmorgen"], ["<el sábado que viene>", "førstkommende lørdag"], ["<dentro de dos días>", "om to dager"], ["<el año que viene>", "neste år"]], t: "<Mañana> er både «i morgen» og «morgen». <Mañana por la mañana> er altså ikke en skrivefeil." },
        Eks("Skriv: «I morgen skal vi ikke gå på baren. Vi skal ringe damen.»", "«Skal vi ikke»: <no vamos a>.", "«Gå på baren»: <ir al bar>. Da får du <no vamos a ir al bar>, med <ir> to ganger. Det er helt riktig.", "«Ringe damen»: <llamar a la señora>. Hun er en person, så <a> må med.", "Samlet: <Mañana no vamos a ir al bar. Vamos a llamar a la señora.>"),
        Feil("Mange tror at <a> kan droppes, siden det ikke finnes noe ord for det på norsk, og skriver <Voy comer>.", "<Voy a comer.> Når du hører noen si det fort, blir <voy a> til nesten ett ord, og a-en er vanskelig å høre. Den er der likevel."),
        `Om det nærmeste som skal skje, kan du også bruke vanlig nåtid, akkurat som på norsk: <Mañana salimos a las ocho> (i morgen drar vi klokka åtte).`,
        Tenk("Lista sier at damen skal være i Huesca klokka 11 i dag. Klokka 11 i dag regner det i Sevilla. Skriv to setninger med <va a> om hva du tror hun gjør i dag, og hva du tror hun skal gjøre i morgen.", "Fritt svar. For eksempel: <Hoy va a quedarse en casa porque llueve. Mañana va a desayunar en el bar.> Baren åpner igjen fredag, og Lucía og de andre tror hun kommer dit."),
        Snakk("Fortell om helga som kommer: tre ting du skal, og to ting du ikke skal. Den andre må stille ett spørsmål til hver: <¿Con quién? ¿A qué hora? ¿Por qué no?>")
      ], oppg: [
        O(1, "Lag framtid: a) Yo ____ (comer). b) Ellos ____ (llegar) tarde. c) ¿Tú ____ (venir)? d) Mañana ____ (llover).", "a) <voy a comer> b) <van a llegar> c) <vas a venir> d) <va a llover>"),
        O(3, "Skriv på spansk: a) Vi skal ikke gå ut i kveld. b) Neste uke skal jeg lese boka. c) Når skal dere spise?", "a) <No vamos a salir esta noche.> b) <La semana que viene voy a leer el libro.> c) <¿Cuándo vais a comer?> (i Latin-Amerika <¿Cuándo van a comer?>)"),
        O(4, "Hva er forskjellen på <Voy al cine> og <Voy a ver una película>? Begge kan handle om i kveld. Forklar hva <voy a> gjør i hver av dem.", "I den første er <ir> et vanlig verb: Jeg går til kinoen. <A> peker på et sted, og smelter sammen med <el>. I den andre peker <a> på et verb i infinitiv, og hele uttrykket betyr «skal»."),
        W(5, "Skriv planen din for året etter ungdomsskolen: hva du skal, hva du kanskje skal, og hva du ikke under noen omstendighet skal. Bruk <voy a>, <quizás voy a> og <no voy a … nunca>.", "<El año que viene voy a cambiar de instituto. Voy a estudiar música y quizás voy a vivir en otra ciudad. Voy a levantarme a tiempo todos los días, o casi todos. Quizás voy a aprender a conducir. No voy a comer nunca más pescado seco.>")
      ] },
      { navn: "Lage planer", ferd: ["es9-planer"], km: "KM12610 KM12613", inn: [
        gloser("planer"),
        `Uttalen: <Quizás> har trykk på slutten. <Juntos> begynner med h-lyden bak i halsen. <Cumpleaños> er ett ord, og det slutter på s også når det bare er én bursdag.

### Å foreslå noe`,
        { tab: [["Spansk", "Norsk"], ["<¿Quieres ir al cine?>", "Vil du gå på kino?"], ["<¿Te apetece salir?>", "Har du lyst til å gå ut?"], ["<¿Vamos a la playa?>", "Skal vi dra på stranda?"], ["<¿Por qué no jugamos a las cartas?>", "Hva med å spille kort?"]], t: "Etter <quieres> og <te apetece> står verbet i infinitiv. <Te apetece> brukes mest i Spania." },
        `### Å svare

Ja er lett: <¡Vale! ¡Claro! ¡Qué buena idea!> Nei krever litt mer. Et bart <no> kan høres surt ut på spansk, akkurat som på norsk. Oppskriften er beklage, grunn, nytt forslag: <Lo siento, no puedo. Tengo entrenamiento. ¿Y el sábado?>

### Quedar

<Quedar> er å avtale å møtes, og det finnes ikke noe helt tilsvarende norsk ord. <¿A qué hora quedamos? ¿Dónde quedamos?> er de to spørsmålene som skal til. Svaret er kort: <A las seis en la puerta del cine.> Vær obs på at <quedarse>, med det lille ordet, er å bli værende: <Me quedo en casa>.

### El viernes, los viernes

Ukedager har artikkel, men ikke noe ord for «på»: <el viernes> er på fredag, <los viernes> er hver fredag.`,
        Sam([["Lucía", "¿Os apetece ir a la Giralda mañana?"], ["Amina", "Sí, pero mañana hay desayuno en el instituto."], ["Lucía", "¿Y por la tarde? ¿Quedamos a las cuatro?"], ["Amina", "Vale. ¿Dónde?"], ["Lucía", "En la puerta de la catedral. ¡A las cuatro en punto!"], ["Amina", "Yo soy noruega. Siempre soy puntual."]], ["Har dere lyst til å gå opp i Giralda i morgen?", "Ja, men i morgen er det frokost på skolen.", "Og om ettermiddagen? Skal vi møtes klokka fire?", "Greit. Hvor?", "Ved inngangen til katedralen. Klokka fire presis!", "Jeg er norsk. Jeg er alltid presis."]),
        { f: lapp("Mi semana (Amina)", [["lunes", "llegada 16:40"], ["martes", "estación, ropa"], ["miércoles", "Bar El Pato"], ["jueves", "Giralda   → lluvia"], ["viernes", "desayuno, 16:00 Giralda"], ["sábado", "partido 10:00"], ["domingo", "abuela 14:00, tren 18:10"]], { b: 480, alt: "Uka til Amina: mandag ankomst 16.40, tirsdag stasjon og klær, onsdag Bar El Pato, torsdag Giralda strøket på grunn av regn, fredag frokost og Giralda klokka 16, lørdag kamp klokka 10, søndag hos bestemor klokka 14 og tog 18.10" }), t: "Planen slik den ser ut torsdag kveld. Den har sett bedre ut." },
        Eks("Du blir invitert på konsert på fredag, men skal passe lillebroren din. Svar høflig og foreslå noe annet.", "Beklage: <Lo siento mucho>, eller <¡Qué pena!>", "Grunn: <El viernes no puedo, tengo que cuidar a mi hermano.>", "Nytt forslag: <¿Por qué no vamos el sábado?>", "Avtal: <¿Quedamos a las siete en la parada?>"),
        Feil("Mange tror at «på fredag» heter <en viernes>.", "<El viernes.> Artikkelen gjør hele jobben: <El viernes voy al concierto.>"),
        Les("Cuaderno azul, página 4", "Jueves. Skrevet av Jonas, som fortsatt ikke skal snakke.", `<Hoy no hay sol, no hay Giralda y no hay voz. Pero tenemos cosas nuevas:>

<1. La señora es de Argentina o de Uruguay. Thiago está seguro.>

<2. No lleva ropa para el frío. León y Segovia son mucho más frías que Sevilla.>

<3. Amina dice: «Las ciudades están en orden alfabético». Es verdad. B, C, C, H, L, M, S. ¿Quién viaja por España en orden alfabético?>

<El plan: mañana vamos a volver al bar. La señora va a tener mi número y va a llamar. El sábado vamos a ver el partido de Lucía. El domingo a las seis y diez sale el tren, con maleta o sin maleta.>

<Lucía dice que los planes son para los noruegos. Dice que en Sevilla el tiempo decide.>`, "<seguro> = sikker · <el orden alfabético> = alfabetisk rekkefølge · <con … o sin> = med eller uten · <decidir> = bestemme"),
        Tenk("Skriv ned din egen teori: Hvor går damen klokka ti på elleve, og hva er de sju stedene på lista? Hvilke spor passer med teorien, og hvilke passer ikke?", "Fritt svar. En god teori må forklare minst dette: alfabetisk rekkefølge, klokkeslettet 11.00, to glass vann, avisa, puta, solhatten, blyantene, og at hun er i Sevilla hele uka."),
        { navn: "Test deg selv", gjor: `- Si hvordan været er nå, med tre setninger og minst to av <hace, hay, está>.
- Sammenlikn i dag med i går.
- Bøy <ir a comer> i alle seks personer.
- Avslå en invitasjon så høflig at du blir invitert en gang til.
- Avtal tid og sted med <quedar>.` }
      ], oppg: [
        O(1, "Hva passer? a) ¿____ a las seis? (Quedamos / Quedo) b) Lo siento, no ____ . (puedo / poder) c) ¿Te apetece ____ ? (sales / salir)", "a) <Quedamos> b) <puedo> c) <salir>"),
        O(2, "Svar etter uka til Amina: a) <¿Qué hay el sábado?> b) <¿A qué hora comen en casa de la abuela?> c) <¿Por qué no van a la Giralda el jueves?>", "a) <Hay un partido, a las diez.> b) <A las dos.> c) <Porque llueve.>"),
        O(3, "Oversett: a) På lørdag skal jeg på kamp. b) Hver lørdag spiller jeg kamp. c) Jeg blir hjemme i kveld.", "a) <El sábado voy a un partido.> b) <Los sábados juego un partido.> c) <Me quedo en casa esta noche.>"),
        O(4, "Skriv chatten der tre venner prøver å finne en dag som passer. To ganger må noen si nei med en grunn, og til slutt må de bli enige.", "For eksempel: <– ¿Vamos al cine el viernes? – No puedo, tengo que cuidar a mi hermana. ¿Y el sábado? – El sábado tengo partido. – ¿El domingo a las cinco? – ¡Vale! – De acuerdo. ¿Dónde quedamos? – En la puerta del cine.>"),
        W(5, "Skriv en invitasjon til en fest som ingen kan ha lyst til å gå på, men som er skrevet med stor begeistring.", "<¡Hola a todos! El domingo a las siete de la mañana hay una gran fiesta en mi garaje. Vamos a limpiar el garaje juntos y después vamos a escuchar a mi tío, que toca el acordeón desde ayer. Hay agua y pan. No hay sillas, pero hay mucho sitio de pie. ¡Quedamos a las siete en punto! Trae guantes.>")
      ] }
    ],
    sam: ["Om været: <Hace frío, hay niebla, está nublado, llueve.> Og <mucho calor>, aldri <muy calor>.", "For å sammenlikne: <más … que, menos … que, tan … como>, og <mejor, peor, mayor, menor>.", "Om framtida: <voy a, vas a, va a, vamos a, vais a, van a> + infinitiv.", "For å invitere: <¿Quieres …? ¿Te apetece …? ¿Vamos …?>", "For å si nei: <Lo siento, no puedo. ¿Y el sábado?>"]
  }]);
}];
