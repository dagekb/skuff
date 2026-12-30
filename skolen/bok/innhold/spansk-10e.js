/* Spansk 10, kapittel 4: Mene, be og forklare */
BOKER["spansk-10"].mer = [...(BOKER["spansk-10"].mer || []), () => {
  const { ut, gloser, boy, Sam, lapp, tid, les, Grab, O, OS, ON, W, Feil, Regel, Tenk, Snakk, Visste, Gjor, Eks, B, radio } = BOKER["spansk-10"].verktoy();
  // Kjøkkenet slik Mateo tegner det: vindu mot bakgården, veggklokke på 2.12, radio på hylla
  const v = (t, r) => [Math.sin(t) * r, -Math.cos(t) * r], [tx, ty] = v((2 + 12 / 60) / 12 * 2 * Math.PI, 17), [mx, my] = v(12 / 60 * 2 * Math.PI, 25);
  const kjokken = F.svg(640, 380, `<rect width="640" height="380" fill="#efe3c8"/><rect y="290" width="640" height="90" fill="#b98a5a"/><g stroke="#a1764a" stroke-width="2"><path d="M0 320H640M0 350H640"/></g>
    <rect x="40" y="70" width="150" height="130" fill="#a9d3ea" stroke="#6b4a2c" stroke-width="8"/><path d="M44 170q30-22 70-6t72-10v42H44z" fill="#7fae62"/><path d="M115 74V196M44 135H186" stroke="#6b4a2c" stroke-width="5"/>
    <circle cx="300" cy="92" r="38" fill="#fffdf6" stroke="#5a3a20" stroke-width="7"/>${Array.from({ length: 12 }, (_, i) => { const [a, b] = v(i / 6 * Math.PI, 31), [c, d] = v(i / 6 * Math.PI, 27); return `<path d="M${300 + a} ${92 + b}L${300 + c} ${92 + d}" stroke="#5a3a20" stroke-width="2.5"/>`; }).join("")}<path d="M300 92L${(300 + tx).toFixed(1)} ${(92 + ty).toFixed(1)}" stroke="#222" stroke-width="5" stroke-linecap="round"/><path d="M300 92L${(300 + mx).toFixed(1)} ${(92 + my).toFixed(1)}" stroke="#222" stroke-width="3" stroke-linecap="round"/>
    <rect x="390" y="196" width="220" height="12" fill="#6b4a2c"/>${radio(415, 70, .62)}
    <rect x="240" y="236" width="180" height="12" fill="#7a5230"/><path d="M256 248V320M404 248V320" stroke="#7a5230" stroke-width="10"/><rect x="196" y="250" width="44" height="8" fill="#8a6139"/><path d="M202 258V318M234 258V318M200 250V206" stroke="#8a6139" stroke-width="6"/><circle cx="330" cy="228" r="16" fill="#c96f3b"/><path d="M314 224h32" stroke="#a5562a" stroke-width="3"/>
    <rect x="520" y="222" width="90" height="98" fill="#d9d2c2" stroke="#8b8370" stroke-width="3"/><circle cx="545" cy="222" r="10" fill="#4a4a4a"/><circle cx="585" cy="222" r="10" fill="#4a4a4a"/><rect x="534" y="248" width="62" height="42" fill="#b9b19e"/>
    ${[["la ventana", 115, 226], ["el reloj", 300, 156], ["la radio", 508, 56], ["la mesa", 330, 278], ["la cocina", 565, 342]].map(([t, x, y]) => `<text x="${x}" y="${y}" font-size="20" font-weight="700" text-anchor="middle" fill="#25221c" stroke="#efe3c8" stroke-width="5" paint-order="stroke">${t}</text>`).join("")}`, { alt: "Tegning av et gammelt kjøkken med vindu, veggklokke, radio på en hylle, bord, stol og komfyr", maks: 640 });
  return ut([{
    navn: "Mene, be og forklare", laer: ["å si hva du mener, og hvorfor, og være uenig uten å krangle", "å bruke de små ordene for den, det, ham og meg", "å be noen gjøre noe, vennlig eller bestemt", "å velge mellom <por> og <para>", "å binde setninger sammen til noe som henger på greip"],
    inn: [`To versjoner er lagt ut, og gruppa er delt på midten. Lucía holder med Rosalba. Thiago holder med Ernesto, for han klippet ham. Mateo vil se kjøkkenet før han mener noe som helst.

Å være uenig er det beste du kan øve på før en muntlig eksamen. Den som bare sier <sí>, får ikke vist hva hen kan.`, gloser("mening")],
    del: [
      { navn: "Meninger", ferd: ["es10-mening"], km: "KM12611 KM12610", antall: 1, inn: [
        `En mening på spansk har tre deler: innledning, påstand og grunn. Mangler den tredje, er det bare et utrop.`,
        { tab: [["Innledning", "Norsk"], ["<Creo que …>", "Jeg tror at / synes at"], ["<Pienso que …>", "Jeg mener at"], ["<Me parece que …>", "Det virker som / jeg synes at"], ["<En mi opinión, …>", "Etter min mening"], ["<Para mí, …>", "For meg"], ["<No estoy seguro, pero …>", "Jeg er ikke sikker, men (<segura> om en jente)"]], t: "<Que> kan aldri sløyfes, slik «at» kan på norsk." },
        `Grunnen kommer med <porque>, og et eksempel med <por ejemplo>: <Creo que Rosalba tiene razón, porque se acuerda de muchos detalles. Por ejemplo, la lluvia.>

### Verb som gustar

Du kan <me gusta>. Flere nyttige verb oppfører seg på samme måte: Det du mener noe om, er subjektet, og <me, te, le, nos, os, les> sier hvem som mener det.`,
        { tab: [["Verb", "Eksempel", "Norsk"], ["<encantar>", "<Me encanta esta voz.>", "Jeg elsker denne stemmen."], ["<interesar>", "<¿Te interesa el tema?>", "Er du interessert i temaet?"], ["<parecer>", "<Nos parece raro.>", "Vi synes det er rart."], ["<molestar>", "<Le molestan los ruidos.>", "Lyder irriterer henne."], ["<aburrir>", "<Me aburren los expertos.>", "Eksperter kjeder meg."]], t: "Flertall når det er flere ting: <me encantan los perros>." },
        `<Encantar> er allerede så sterkt at du ikke setter <mucho> bak. For å svare på andres smak trenger du to ord: <también> når du er enig i noe positivt, og <tampoco> når du er enig i noe negativt.

- <Me gusta el episodio. –A mí también.> Det gjør jeg også.
- <No me gusta el final. –A mí tampoco.> Ikke jeg heller.
- <No me gusta. –A mí sí.> Men det gjør jeg.

### Enig og uenig`,
        Sam([["Lucía", "Para mí, Rosalba dice la verdad."], ["Thiago", "No estoy de acuerdo. Ernesto estaba en el patio."], ["Lucía", "Eso dice él."], ["Mateo", "Tienes razón, Lucía, pero ella también estaba sola."], ["Amina", "Depende. ¿Quién tiene más detalles?"], ["Thiago", "No lo creo. Los detalles no son pruebas."]], ["Spør du meg, sier Rosalba sannheten.", "Jeg er ikke enig. Ernesto var i bakgården.", "Det er det han sier.", "Du har rett, Lucía, men hun var også alene.", "Det kommer an på. Hvem har flest detaljer?", "Det tror jeg ikke. Detaljer er ikke bevis."], "Seks setninger som du kan bruke om alt fra radioer til skoleuniform."),
        { tab: [["Enig", "Uenig", "Midt imellom"], ["<Estoy de acuerdo.>", "<No estoy de acuerdo.>", "<Depende.>"], ["<Tienes razón.>", "<No lo creo.>", "<Sí, pero …>"], ["<Claro que sí.>", "<Al contrario.>", "<No lo tengo claro.>"], ["<Yo también lo pienso.>", "<Yo lo veo de otra manera.>", "<Me da igual.>"]], t: "Den siste, <me da igual>, betyr at du ikke bryr deg. Bruk den med måte på eksamen." },
        Eks("Si at du synes skoleuniform er en dårlig idé, med grunn og eksempel.", "Innledning: <Me parece que …>", "Påstand: <… el uniforme es una mala idea>", "Grunn: <porque todos somos diferentes>", "Eksempel: <Por ejemplo, yo siempre tengo frío y mi hermano siempre tiene calor.>", "Motargument, som gjør deg troverdig: <Por otro lado, es práctico por la mañana.>"),
        Feil("Mange sier <Yo soy de acuerdo> og <Yo soy quince años>, fordi begge har «er» på norsk.", "<Estoy de acuerdo.> <Tengo quince años.> Og «du har rett» er <tienes razón>, der det faktisk er likt."),
        Feil("Mange prøver seg på <No creo que es …>. Etter <no creo que> bruker spansk konjunktiv, som du lærer senere.", "Gå rundt: <Creo que no es …> Da trenger du ingen ny verbform."),
        Snakk("Ta standpunkt til tre påstander, med grunn og eksempel: <Los deberes son necesarios. Los gatos son mejores que los perros. Es mejor vivir en el campo.> Den andre skal være uenig hver gang, uansett hva hen mener.")
      ], oppg: [
        OS(1, "Enig, uenig eller midt imellom?", "Tienes razón. | No lo creo. | Depende. | Claro que sí.", "a) enig b) uenig c) midt imellom d) enig"),
        OS(2, "Sett inn riktig form av verbet.", "Me (encantar) las historias de tu tío. | A mis padres les (interesar) la política. | ¿Os (molestar) el ruido? | A mí me (parecer) aburrido.", "encantan | interesa | molesta | parece"),
        ON(3, "Skriv på spansk:", "Jeg er ikke enig. | Vi synes det er interessant. | Han liker ikke fotball. Ikke jeg heller. | Etter min mening har hun rett.", "No estoy de acuerdo. | Nos parece interesante. / Pensamos que es interesante. | No le gusta el fútbol. A mí tampoco. | En mi opinión, tiene razón."),
        O(4, "En elev svarer på eksamen: <Me gusta mucho Bogotá.> Læreren venter på mer. Utvid svaret til fire setninger, med grunn, eksempel og et forbehold.", "For eksempel: <Me gusta mucho Bogotá, porque tiene montañas muy cerca. Por ejemplo, puedes subir a Monserrate por la mañana y estar en un museo por la tarde. Por otro lado, hay mucho tráfico. Pero para mí las montañas son más importantes.>"),
        W(5, "<¿Es mejor saber la verdad o estar en paz con la familia? Escribe unas 80 palabras con dos opiniones diferentes y la tuya al final.>", "<Muchas personas piensan que la verdad es lo más importante, porque sin verdad no hay confianza. Otras creen que en una familia es mejor no hablar de todo. Dicen que una discusión de hace muchos años ya no interesa a nadie. En mi opinión, depende del tema. Si es una radio, podemos reírnos. Si es algo serio, hay que hablar. Para mí, es peor el silencio que una mala noticia.>")
      ] },
      { navn: "Den, det, ham og meg", ferd: ["es10-objekt"], km: "KM12614 KM12613", antall: 1, inn: [
        `«Radioen sto på hylla. Faren flyttet radioen. Ernesto prøvde å reparere radioen.» Slik snakker ingen. På norsk sier vi «den», og på spansk <la> eller <lo>. Slike ord heter **objektspronomen**, og de gjør deg kjapp.`,
        { tab: [["Hvem", "Direkte: den, det, ham", "Indirekte: til den"], ["jeg", "<me>", "<me>"], ["du", "<te>", "<te>"], ["han, den, det", "<lo>", "<le>"], ["hun, den", "<la>", "<le>"], ["vi", "<nos>", "<nos>"], ["dere", "<os>", "<os>"], ["de, dem", "<los, las>", "<les>"]], t: "Bare i tredje person er det forskjell på de to. Sier du <ustedes> til flere, bruker du <los, las> og <les>." },
        `**Direkte objekt** er det handlingen går rett ut over. <¿Dónde está la radio? –La tengo yo.> Den har jeg. <Lo> og <la> følger kjønnet på ordet de erstatter: <el reloj → lo>, <la carta → la>.

**Indirekte objekt** er den som får noe, eller som noe blir sagt til. <Le escribo a mi tío.> Jeg skriver til onkelen min. Legg merke til at <le> og <a mi tío> står der begge to. Det er vanlig på spansk og ikke dobbelt opp.

### Plassen

Pronomenet står **rett foran det bøyde verbet**: <La veo. No la veo. Nunca la he visto.> Er det en infinitiv eller en <-ando>-form (<gerundio>) der, kan det henge bakpå i stedet: <La quiero ver> eller <Quiero verla>. Begge er like gode. Midt imellom, <Quiero la ver>, finnes ikke.`,
        Eks("Erstatt det som er understreket: «Ernesto apaga *la radio*. Ernesto no quiere vender *los discos*. Camila escribe *a Ernesto*.»", "<La radio> er hunkjønn entall: <La apaga.>", "<Los discos> er hankjønn flertall. Infinitiv i setningen gir to muligheter: <No los quiere vender> eller <No quiere venderlos.>", "<A Ernesto> er mottakeren: <Le escribe.>"),
        `### To på en gang

Når begge er med, kommer personen først: <Me lo da.> Han gir meg det. <Te la mando.> Jeg sender deg den. <Le lo> og <les la> er vonde å si, så der blir <le> til <se>: <Se lo doy.> Jeg gir det til ham, henne eller dem.

### A foran personer

Er det direkte objektet et menneske, skal det <a> foran: <Vi a Ernesto. Vi la radio.> Uten den kan det være uklart hvem som så hvem.`,
        Sam([["Andrés", "¿Dónde está el micrófono?"], ["Camila", "Lo tiene Mateo. No, perdón, lo tengo yo."], ["Andrés", "¿Me lo das?"], ["Camila", "Te lo doy mañana. Hoy lo necesito."], ["Andrés", "¿Y las pilas?"], ["Camila", "Las puse en tu cama."], ["Andrés", "Las encontró la gata."]], null, "Finn hva <lo>, <las> og <me> viser til."),
        Feil("Mange setter pronomenet der det står på norsk: <Veo la>, <Doy te el libro>.", "Foran det bøyde verbet: <La veo. Te doy el libro.>"),
        Visste("I Spania hører du ofte <le> om en mann som direkte objekt: <A tu hermano le vi ayer.> Det godtas. I Latin-Amerika sier de fleste <lo vi>, og det er alltid trygt."),
        Tenk("<Lo vi yo>, sa Rosalba. Hva viser <lo> til der? Det er ingen mann eller hankjønnsting i setningen.", "<Lo> kan også vise til en hel hendelse, som norsk «det»: Jeg så det. <Lo sé, lo creo, lo siento> er samme bruk."),
        Snakk("Pek på ting i rommet. <¿Dónde está el libro? –Lo tengo aquí. ¿Me das las llaves? –Te las doy mañana.> Seks runder uten å si tingen to ganger.")
      ], oppg: [
        OS(1, "Lo, la, los eller las? Hva passer for", "el dibujo | las gallinas | la verdad | los vecinos", "lo | las | la | los"),
        OS(2, "Svar med pronomen. Begynn med <sí>.", "¿Tienes la llave? | ¿Escuchas los episodios? | ¿Quieres ver el dibujo? | ¿Le escribes a tu tío?", "Sí, la tengo. | Sí, los escucho. | Sí, lo quiero ver. / Sí, quiero verlo. | Sí, le escribo."),
        ON(3, "Skriv på spansk:", "Jeg ringer deg i morgen. | Hun forstår meg ikke. | Vi kjøpte dem i går. (sko) | Gir du meg den? (boka)", "Te llamo mañana. | No me entiende. | Los compramos ayer. | ¿Me lo das?"),
        O(4, "Gjør teksten bedre med pronomen: <Mi tía compró un reloj. Mi tía puso el reloj en la cocina. Mi padre miraba el reloj todos los días. Un día mi padre dio el reloj a mi hermano.>", "For eksempel: <Mi tía compró un reloj y lo puso en la cocina. Mi padre lo miraba todos los días. Un día se lo dio a mi hermano.>"),
        W(5, "<Escribe un diálogo de ocho líneas sobre un objeto perdido. El nombre del objeto solo puede aparecer una vez.> (Tingen kan bare nevnes én gang.)", "<–No encuentro mi mochila. –¿La has buscado en el coche? –Sí, y no la vi. –¿Cuándo la tenías? –La dejé en la entrada anoche. –Papá la movió, creo. –¿Se lo has preguntado? –No, pero la lleva él. Está en el autobús.>")
      ] },
      { navn: "Be og beordre", ferd: ["es10-imperativo"], km: "KM12610 KM12614", antall: 1, inn: [
        `<Imperativo> er bydeformen: kom, hør, vent. Til en venn er den allerede lært, for den er lik <él>-formen i nåtid. <Él escucha> er «han hører», og <¡Escucha!> er «hør!»`,
        { tab: [["Verb", "<tú>", "<usted>", "<ustedes>"], ["<hablar>", "<habla>", "<hable>", "<hablen>"], ["<comer>", "<come>", "<coma>", "<coman>"], ["<abrir>", "<abre>", "<abra>", "<abran>"], ["<cerrar>", "<cierra>", "<cierre>", "<cierren>"], ["<venir>", "<ven>", "<venga>", "<vengan>"]], t: "Til <usted> bytter vokalen: a blir e, og e blir a." },
        `Åtte vanlige verb har en egen, kort <tú>-form. De er verdt å lære som en regle: <di, haz, ve, pon, sal, sé, ten, ven>. (Si, gjør, gå, legg, gå ut, vær, ha, kom.)

I Spania har <vosotros> sin egen form, og den lages ved å bytte r-en i infinitiven med d: <hablad, comed, venid>. I Argentina sier Thiago <hablá> og <vení>, for det er slik <vos> bestemmer.

### Med pronomen

Pronomenet henger bakpå bydeformen, og aksenten holder trykket på plass: <Llámame. Siéntate. Dímelo.>

### Ikke gjør det

Sier du nei, brukes en annen form, som egentlig er konjunktiv. Resten av den kommer på VG1. Disse er nyttige å kunne som faste uttrykk: <No te preocupes> (ikke vær bekymret), <no olvides> (ikke glem), <no toques> (ikke rør), <no hables> (ikke snakk), <no lo hagas> (ikke gjør det). Pronomenet står da foran.

På skilt slipper man unna med infinitiv: <No tocar. No pisar el césped.> Ikke gå på gresset.`,
        { rad: [{ f: lapp("¡SILENCIO!", ["Llama antes de entrar.", "Apaga el móvil.", "Cierra la puerta.", "Ten paciencia."], { b: 320 }), t: "Døra til Andrés." }, { f: lapp("MUSEO DEL PUEBLO", ["No tocar.", "No comer en las salas.", "Pagar en la entrada.", "Hablar bajo."], { b: 320, farge: "#eef4f6" }), t: "Et skilt til alle." }], t: "Samme slags beskjeder, i bydeform til én og i infinitiv til alle." },
        `### Høflige utveier

En bydeform til en fremmed kan lyde brått. Spør heller. Jo lenger spørsmålet er, desto høfligere blir det.

1. <Abre la ventana.> Til broren din.
2. <¿Me abres la ventana?> Til en venn.
3. <¿Puedes abrir la ventana, por favor?> Til de fleste.
4. <¿Podría abrir la ventana, por favor?> Til en du sier <usted> til.`,
        Eks("Be en venn om å komme klokka sju, ta med gitaren og ikke glemme notene.", "<Venir> er en av de åtte: <Ven a las siete.>", "<Traer> er regelrett, som <él>-formen: <Trae la guitarra.>", "Nektende form, fast uttrykk: <No olvides las partituras.>", "Legg på <por favor> eller <¿vale?>, så er du ikke sjef lenger."),
        les("Cómo grabar a tu abuela", "Fra nettsiden til serien. Skrevet av Camila og Andrés.", `Primero, elige un lugar tranquilo. Apaga la televisión, pero no digas que es fea la música que escucha. Pon el micrófono cerca y olvídalo. Haz preguntas cortas y espera. Espera más. El silencio también habla.

No corrijas a tu abuela. Si dice que en 1962 todo costaba un peso, sonríe. Escucha hasta el final, dale las gracias y prueba lo que cocinó. Eso no es opcional.`, "<elegir> velge · <no digas> ikke si · <corregir> rette på · <sonreír> smile"),
        Feil("Mange bruker <él>-formen også når de nekter: <No habla> til noen som bråker.", "<No habla> betyr «han snakker ikke». Til en venn: <No hables.>"),
        Tenk("Hvorfor har <llámame> aksent når <llama> ikke har det?", "Trykket ligger på lla i begge. Når <me> kommer på, blir det tredje stavelse bakfra, og der må det alltid stå aksent."),
        Snakk("Forklar en annen hvordan man lager ditt beste smørbrød, i bydeform. Den andre gjør nøyaktig det du sier, og ikke noe mer.")
      ], oppg: [
        OS(1, "Skriv bydeformen til en venn:", "escuchar | leer | poner | hacer | decir", "escucha | lee | pon | haz | di"),
        OS(2, "Sett setningen i <usted>-form.", "Espera un momento. | Abre la carta. | Lee el texto. | Ven aquí.", "Espere un momento. | Abra la carta. | Lea el texto. | Venga aquí."),
        ON(3, "Skriv på spansk til en venn:", "Hjelp meg! | Ikke vær bekymret. | Skriv den. (meldingen) | Sett deg her.", "¡Ayúdame! | No te preocupes. | Escríbelo. | Siéntate aquí."),
        O(4, "Du sitter på et tog i Madrid og trenger hjelp med kofferten av en dame på seksti. Ranger fra dårligst til best, og forklar: <¿Podría ayudarme con la maleta? – Ayúdame. – ¿Me ayudas?>", "<Ayúdame> er en ordre til en du er dus med. <¿Me ayudas?> er vennlig, men dus. <¿Podría ayudarme …?> er høflig og passer best. I Spania er mange fort på <tú>, men begynn heller høflig."),
        W(5, "<Escribe diez consejos para un alumno nuevo en tu instituto. Usa el imperativo.> (Minst to skal være nektende.)", "<Llega temprano el lunes. Pregunta por la sala de música. No comas el pescado de los jueves. Habla con todos. Siéntate cerca de la ventana. Aprende los nombres. No olvides la ropa de gimnasia. Pide ayuda. Haz los deberes en la biblioteca. Ten paciencia con la impresora.>")
      ] },
      { navn: "Por og para", ferd: ["es10-porpara"], km: "KM12614 KM12613", antall: 1, inn: [
        `Begge betyr «for», og det er problemet. <Para> peker framover, mot et mål. <Por> peker bakover, mot en årsak, eller gjennom noe.`,
        { rad: [{ f: F.svg(300, 120, `<path d="M20 60H215" stroke="#256d85" stroke-width="9"/><path d="M200 38l30 22-30 22" fill="none" stroke="#256d85" stroke-width="9"/><circle cx="264" cy="60" r="22" fill="none" stroke="#256d85" stroke-width="7"/><circle cx="264" cy="60" r="7" fill="#256d85"/><text x="110" y="38" font-size="24" font-weight="700" text-anchor="middle" fill="var(--ink)">para</text>`, { alt: "En pil som treffer en blink", maks: 300 }), t: "**<Para>**: mot et mål." }, { f: F.svg(300, 120, `<path d="M20 60H120M180 60H262" stroke="#b5532c" stroke-width="9"/><path d="M250 38l30 22-30 22" fill="none" stroke="#b5532c" stroke-width="9"/><path d="M120 10V44M180 10V44M120 76V112M180 76V112" stroke="var(--ink)" stroke-width="7"/><path d="M120 60H180" stroke="#b5532c" stroke-width="9" stroke-dasharray="10 8"/><text x="62" y="38" font-size="24" font-weight="700" text-anchor="middle" fill="var(--ink)">por</text>`, { alt: "En pil som går gjennom en åpning", maks: 300 }), t: "**<Por>**: på grunn av, eller gjennom." }], t: "" },
        { tab: [["<Para>", "Eksempel"], ["mottaker", "<El dibujo es para Rosalba.>"], ["hensikt", "<Grabamos para saber la verdad.>"], ["frist", "<Es para el viernes.>"], ["retning", "<Salgo para Medellín.>"], ["mening", "<Para mí, es Ernesto.>"]], t: "Foran infinitiv er <para> «for å»." },
        { tab: [["<Por>", "Eksempel"], ["årsak", "<No salimos por la lluvia.>"], ["vei, sted", "<Paseamos por el parque.>"], ["pris, bytte", "<Lo compré por diez euros.>"], ["middel", "<Hablamos por teléfono.>"], ["tid på dagen", "<Por la mañana no graba.>"], ["per", "<Dos veces por semana.>"]], t: "I Latin-Amerika sier mange <en la mañana>." },
        Regel("Hvis du lurer", "Kan du spørre **«hva er målet?»**: <para>.\nKan du spørre **«hva er grunnen?»** eller **«hvilken vei?»**: <por>.\nDet finnes unntak, men disse spørsmålene løser de fleste setningene du trenger."),
        Eks("Por eller para? «Gracias ___ el regalo. Es perfecto ___ mi cocina.»", "Hvorfor takker du? På grunn av gaven. Årsak: <por>.", "Hva er den perfekt til? Kjøkkenet er målet: <para>.", "<Gracias por el regalo. Es perfecto para mi cocina.>"),
        `### To små setninger som nesten er like

<Lo hago por ti> er «jeg gjør det for din skyld». <Lo hago para ti> er «jeg lager det til deg». I den første er du grunnen, i den andre er du mottakeren. <¿Por qué?> spør om årsaken, og <¿para qué?> om hensikten: <¿Por qué lloras?> Hvorfor gråter du? <¿Para qué es este botón?> Hva er denne knappen til?

### Faste uttrykk

Disse lærer du bare: <por favor, por fin> (endelig), <por eso> (derfor), <por supuesto> (selvfølgelig), <por ejemplo, por lo menos> (i det minste), <por todas partes> (overalt), <por casualidad> (tilfeldigvis). Bruk dem hele, uten å lure på hvilken regel de følger. Selv spanjoler ville måttet tenke seg om.`,
        les("Una nota para Mateo", "Fra Camila.", `Gracias por los dibujos. Son para el episodio tres. ¿Puedes hacer uno más para el viernes? Es de la cocina de San Bartolo. Mi abuela y mi tío la describen en la próxima grabación, así que no empieces todavía: escucha primero. Te lo pido por una razón. Todavía no sé cuál.`, "<no empieces> ikke begynn · <la próxima> den neste · <la razón> grunnen"),
        Feil("Mange sier <Estudio español por hablar con mi tía>, for på norsk er det jo grunnen.", "«For å» er hensikt, altså <para>: <Estudio español para hablar con mi tía.>"),
        Tenk("<Cambio mi bocadillo por tu manzana.> Kunne det stått <para>? Hvorfor ikke?", "Nei. Det er et bytte, og bytte og pris har alltid <por>."),
        Snakk("Spør en annen <¿Para qué estudias …?> og <¿Por qué te gusta …?> om fem ulike fag eller ting. Svarene må begynne med henholdsvis <para> og <porque>.")
      ], oppg: [
        OS(1, "Sett inn <por> eller <para>.", "Este regalo es ___ mi hermana. | Hablamos ___ teléfono. | Pagué dos euros ___ el café. | El trabajo es ___ el lunes.", "para | por | por | para"),
        OS(2, "Hva slags bruk er det? Skriv ett norsk ord, for eksempel *årsak* eller *mottaker*.", "Llegamos tarde por el tráfico. | Estudio para aprobar. | Entró por la ventana. | Es una carta para ti.", "a) årsak b) hensikt (mål) c) vei d) mottaker"),
        ON(3, "Skriv på spansk:", "Takk for hjelpen. | Jeg sparer for å reise til Peru. | Vi går gjennom parken. | Hva er dette til?", "Gracias por la ayuda. | Ahorro para viajar a Perú. | Vamos por el parque. / Pasamos por el parque. / Caminamos por el parque. | ¿Para qué es esto?"),
        O(4, "Forklar forskjellen: a) <Trabajo por mi madre.> b) <Trabajo para mi madre.>", "a) Jeg arbeider på grunn av moren min, for hennes skyld (eller i stedet for henne). b) Jeg arbeider for moren min: Hun er sjefen."),
        W(5, "<Escribe una carta de agradecimiento de unas 60 palabras a alguien que te ayudó. Usa por lo menos tres veces por y tres veces para.> (Et takkebrev.)", "<Querida Marta: Gracias por ayudarme con el examen. Estudiamos por la tarde y por teléfono, y al final aprobé. Para mí fue muy importante. Te mando una foto para tu pared y unas galletas para tu perro. Las hice para él, pero están buenas también para personas. Un abrazo, Nora>")
      ] },
      { navn: "Bindeord", ferd: ["es10-bindeord"], km: "KM12613 KM12614", antall: 1, inn: [
        `<Tengo un perro. Es viejo. Lo quiero mucho. Es muy feo.> Fire riktige setninger og en ganske dårlig tekst. <Tengo un perro viejo y muy feo, pero lo quiero mucho.> Ordene som gjør jobben, er korte, og du kan de fleste.`,
        { tab: [["Jobb", "Ord", "Norsk"], ["legge til", "<y, también, además>", "og, også, dessuten"], ["motsetning", "<pero, sin embargo>", "men, likevel"], ["innrømme", "<aunque>", "selv om"], ["grunn", "<porque, como>", "fordi, siden"], ["følge", "<por eso, así que>", "derfor, så"], ["velge", "<o>", "eller"], ["vilkår", "<si>", "hvis"], ["utfylle", "<que>", "at, som"]], t: "Velg to nye herfra, og bruk dem til de sitter." },
        `<Como> i betydningen «siden» står først i setningen: <Como llovía, me quedé en la tienda.> <Porque> står i midten: <Me quedé en la tienda porque llovía.>

### Que kan ikke sløyfes

På norsk kan du si «boka jeg leser» og «jeg tror hun lyver». På spansk må ordet være der: <el libro que leo, creo que miente>.

### Pero eller sino?

<Sino> er «men» etter en nektelse, når du retter på noe: <No es mi padre, sino mi tío.> Det første er feil, og det andre er riktig. <Pero> legger til noe: <No es mi padre, pero lo quiero mucho.> Begge deler er sant.

### Når ordene endrer seg for øret

<Y> blir <e> foran i-lyd: <Camila e Inés>. <O> blir <u> foran o-lyd: <siete u ocho>. Uten det ville de to lydene flytte sammen til én.

«Verken eller» er <ni … ni>: <No tengo ni tiempo ni ganas.>`,
        Eks("Bind sammen: «Ernesto está cansado. Quiere ayudar. No recuerda la fecha. Recuerda el día.»", "Trøtt, men vil likevel: <Aunque está cansado, quiere ayudar.>", "Ikke datoen, men dagen. Er det en rettelse? Nei, begge deler er sant: <No recuerda la fecha, pero recuerda el día.>", "<Aunque Ernesto está cansado, quiere ayudar. No recuerda la fecha, pero sí el día.>"),
        Feil("Mange skriver <pero> tre ganger i samme avsnitt, slik man gjør på norsk.", "Bytt én av dem med <sin embargo> først i setningen, og én med <aunque>. Da ser teksten eldre ut enn du er."),
        les("Resumen del episodio 2", "Skrevet av Lucía til nettsiden.", `Rosalba y Ernesto no están de acuerdo. Ella dice que fue él, y él dice que fue ella. Sin embargo, los dos recuerdan la misma hora. Además, los dos cuentan que estaban solos, así que no hay testigos. Como nadie más vio nada, tenemos un problema. O alguien miente, o alguien recuerda mal, o hay algo que todavía no entendemos.`, "<el resumen> sammendraget · <el testigo> vitnet"),
        Tenk("Lucía skriver <no hay testigos>. Er hun sikker på det? Hva er det hun egentlig vet?", "Hun vet at ingen av de to har nevnt noen andre på kjøkkenet. Andre kan ha sett eller hørt noe utenfra. <Nadie más vio nada> er en slutning og ikke en opplysning."),
        Snakk("Den ene sier en kort setning. Den andre binder på en ny med et bindeord dere trekker på forhånd: <pero, porque, por eso, aunque, además, así que>. Kom så langt dere kan uten punktum.")
      ], oppg: [
        O(1, "Hva betyr det? a) <además> b) <sin embargo> c) <aunque> d) <así que>", "a) dessuten b) likevel c) selv om d) så, derfor"),
        OS(2, "<Pero> eller <sino>?", "No es mi hermano, ___ mi primo. | Es caro, ___ me gusta. | No hablo francés, ___ entiendo un poco. | No fuimos en tren, ___ en autobús.", "sino | pero | pero | sino"),
        O(3, "Bind sammen til én eller to setninger med bindeord: a) <Llovía. No fuimos a la playa.> b) <Está enferma. Va a clase.> c) <Tengo un amigo. Mi amigo vive en Lima.>", "a) <Llovía, así que no fuimos a la playa.> / <Como llovía, no fuimos a la playa.> b) <Aunque está enferma, va a clase.> / <Está enferma, pero va a clase.> c) <Tengo un amigo que vive en Lima.>"),
        O(4, "Finn fire feil: <Creo es tarde. Mi hermana y Irene no son de Quito, pero de Cuenca. Hay siete o ocho personas.>", "<Creo que es tarde. Mi hermana e Irene no son de Quito, sino de Cuenca. Hay siete u ocho personas.>"),
        W(5, "<Escribe un texto de unas 90 palabras sobre una costumbre de tu familia. Usa ocho conectores diferentes y subráyalos.> (<Conectores> er bindeord.)", "<Los viernes comemos tacos, aunque nadie de mi familia ha estado en México. Mi padre cocina porque le gusta mandar en la cocina. Además, pone música de los años noventa, así que mi hermana se va a su cuarto. No son tacos mexicanos, sino algo nuestro. Mis primos de Oaxaca los probaron una vez y no dijeron ni que sí ni que no. Sin embargo, comieron cuatro. Como sobra siempre comida, los sábados comemos lo mismo. Si un día no hay tacos, sé que alguien está enfermo.>")
      ] },
      { navn: "Kjøkkenet", km: "KM12612 KM12609 KM12611", inn: [
        `Mateo tegnet kjøkkenet i San Bartolo etter det de to søsknene fortalte. Camila hadde spurt dem hver for seg, i samme uke. For første gang var de enige om nesten alt.`,
        { f: kjokken, t: "<La cocina de San Bartolo.> Mateo tegnet den klokka de begge husker." },
        ...Grab("Grabación 3", "Rosalba y Ernesto", "1:36", "To opptak klippet sammen av Thiago. R er Rosalba, E er Ernesto.", `E: Era una cocina pequeña. La ventana daba al patio. A la derecha estaba el estante con la radio.

R: Papá la compró en Bogotá. Era enorme. Tenía un cable marrón y nadie lo podía tocar.

E: Nadie podía tocar nada. Era la cosa más cara de la casa. Bueno, la radio y el reloj.

R: ¡Ay, el reloj! Se lo regaló una tía a mi mamá. Era el único reloj del pueblo sin llave. No había que darle cuerda nunca. Mi mamá se lo contaba a todo el mundo.

E: A mí me gustaba porque no hacía tictac.

R: En la mesa había un plato con arroz para los dos. Cuando papá y mamá se fueron, estaba caliente. Yo no comí hasta que volví de la tienda, y estaba frío como una piedra.

E: Yo no comí. Estaba nervioso. Y había mucha luz. No necesitábamos lámparas. ¿Quién enciende una lámpara a las dos de la tarde?`, "<dar a> vende mot · <el estante> hylla · <el cable> ledningen · <la llave> her: nøkkel til å trekke opp klokka med · <dar cuerda> trekke opp · <el tictac> tikkingen · <caliente> varm"),
        `### Å beskrive et rom

Du får sikkert et bilde på eksamen, eller du må forklare hvor noe er. Bruk <hay> om det som finnes, <está> om hvor det er, og disse:`,
        { tab: [["Spansk", "Norsk", "Spansk", "Norsk"], ["<encima de>", "oppå, over", "<al lado de>", "ved siden av"], ["<debajo de>", "under", "<entre>", "mellom"], ["<delante de>", "foran", "<detrás de>", "bak"], ["<a la derecha>", "til høyre", "<a la izquierda>", "til venstre"], ["<en la pared>", "på veggen", "<en el rincón>", "i kroken"]], t: "Om fortid: <había> og <estaba>." },
        `Begynn med det største og arbeid deg mot detaljene, eller gå fra venstre til høyre. Da mister verken du eller den som hører på, tråden. Avslutt med noe du legger merke til eller mener: <Lo más interesante es el reloj, porque …> Den setningen er forskjellen på ei liste og en beskrivelse.

Både Mateo og de to søsknene gjør et utvalg. Ingen kan fortelle alt som var i et rom. Når noen husker ei ledning etter mer enn seksti år, er det verdt å spørre hvorfor akkurat den. Skriv ned detaljene i protokollen, også dem som virker uviktige.`,
        Tenk("Hvilke to ting kaller Ernesto de dyreste i huset, og hva har de til felles i det søsknene forteller?", "Radioen og klokka. Begge var uvanlige i landsbyen, og ingen fikk røre dem. Kanskje finner du mer når du leser opptaket en gang til."),
        Snakk("Beskriv et rom du kjenner godt, i fortid, som om du ikke har vært der på femti år. Den andre tegner. Sammenlign etterpå, og diskuter hvem som tok feil.")
      ], oppg: [
        O(1, "<¿Verdadero o falso?>\n a) <La radio estaba a la izquierda de la ventana.> b) <El reloj era un regalo.> c) <Ernesto comió el arroz.>", "a) <Falso. Estaba a la derecha.> b) <Verdadero.> c) <Falso. Estaba nervioso y no comió.>"),
        O(2, "<Contesta en español:>\n a) <¿Dónde compró el padre la radio?> b) <¿Por qué era especial el reloj?> c) <¿Cómo estaba el arroz cuando Rosalba lo comió?>", "a) <La compró en Bogotá.> b) <Porque no había que darle cuerda. / Porque no tenía llave.> c) <Estaba frío.>"),
        O(3, "Hva viser <lo> og <se lo> til i opptaket? a) <Nadie lo podía tocar.> b) <Mi mamá se lo contaba a todo el mundo.>", "a) <El cable>, ledningen. b) <Lo> er det at klokka ikke måtte trekkes opp, og <se> er <a todo el mundo>, alle sammen."),
        O(4, "Beskriv tegningen til Mateo på spansk i fem setninger, i fortid, med fem ulike stedsuttrykk.", "For eksempel: <A la izquierda había una ventana. El reloj estaba en la pared, entre la ventana y la radio. La radio estaba encima de un estante. Debajo del reloj había una mesa pequeña. Al lado de la mesa había una silla.>"),
        W(5, "Skriv til Camila på spansk. Si hva du mener om saken så langt, med to grunner, og be henne om å spørre om én bestemt ting i neste opptak.", "<Hola, Camila: En mi opinión, los dos dicen lo que recuerdan, porque describen la cocina de la misma manera. Además, ninguno cambia su historia. Pero hay cosas que no entiendo. Por favor, pregúntale a tu abuela qué ropa llevaba y si se cambió. Escribe todo lo que dice. Un saludo, …>"),
        O(3, "**Test deg selv.** a) Si «Jeg er ikke enig». b) Si «Jeg har den» om radioen. c) Si «Kom hit!» til en venn. d) <Por> eller <para>: <Lo compré ___ veinte euros ___ mi abuela.> e) Sett inn: <No es verdad, ___ mentira.>", "a) <No estoy de acuerdo.> b) <La tengo.> c) <¡Ven aquí!> d) <por, para> e) <sino>")
      ] }
    ],
    sam: ["Jeg kan si hva jeg mener, gi en grunn og et eksempel, og svare når noen er uenig.", "Jeg kan bruke <lo, la, los, las> og <le> i stedet for å gjenta ordet.", "Jeg kan be om noe på minst tre høflighetstrinn, og kjenner de åtte korte bydeformene.", "Jeg kan forklare hvorfor det er <por> eller <para> i en setning.", "Jeg kan binde sammen setninger med mer enn <y> og <pero>.", "Jeg kan beskrive et rom så noen andre kan tegne det."]
  }]);
}];
