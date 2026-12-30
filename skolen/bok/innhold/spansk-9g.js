/* Spansk 9, kapittel 6: fredag. Ser og estar, gerundio, eiendomsord og påpekende ord. */
BOKER["spansk-9"].mer = [...(BOKER["spansk-9"].mer || []), () => {
  const { ut, gloser, skjema, boy, Sam, D, lapp, lista, O, W, Les, Feil, Regel, Tenk, Snakk, Visste, Eks, B } = BOKER["spansk-9"].verktoy();
  const flagg = () => F.svg(300, 200, `<rect width="300" height="200" fill="#fff"/><rect width="300" height="67" fill="#0b7a3b"/><rect y="133" width="300" height="67" fill="#0b7a3b"/><rect x="1" y="1" width="298" height="198" fill="none" stroke="#777"/>`, { alt: "Tre vannrette striper: grønn, hvit og grønn", maks: 220 });
  // Tre avstander: nær, litt unna, langt borte
  const avstand = () => { const bok = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-30" y="-44" width="60" height="44" rx="5" fill="#2f6fb0" stroke="#1d3f66" stroke-width="2.5"/><path d="M-10 -44v-9h20v9" fill="none" stroke="#1d3f66" stroke-width="4"/></g>`; return F.svg(620, 250, `<path d="M20 200H600" stroke="currentColor" stroke-width="2"/><circle cx="60" cy="118" r="20" fill="#8a94a0"/><path d="M34 200v-34a26 26 0 0 1 52 0v34z" fill="#8a94a0"/>${bok(150, 200, 1)}${bok(330, 200, .85)}${bok(530, 200, .6)}` + [[150, "esta maleta", "her hos meg"], [330, "esa maleta", "der, litt unna"], [530, "aquella maleta", "der borte"]].map(([x, a, b]) => `<text x="${x}" y="60" text-anchor="middle" font-size="22" font-weight="700" fill="currentColor">${a}</text><text x="${x}" y="88" text-anchor="middle" font-size="18" fill="currentColor">${b}</text>`).join("") + `<text x="60" y="230" text-anchor="middle" font-size="18" fill="currentColor">yo</text>`, { alt: "En person og tre kofferter: esta maleta er nær, esa maleta litt unna, aquella maleta langt borte", maks: 620 }); };
  return ut([{
    navn: "Viernes: olje på brødet", laer: ["å velge riktig mellom <ser> og <estar>", "å si hva som skjer akkurat nå, med <estar> + gerundio", "å si hvem som eier hva, med <mi, tu, su, nuestro, vuestro>", "å peke med <este>, <ese> og <aquel>"],
    inn: [Les("Viernes 26 de febrero, 09.40", "Skolegården, Triana. 13 grader, skyer.", `Fire hundre elever står i skolegården og spiser brød med olivenolje. Det er **ikke** en straff. Det er <el desayuno andaluz>, og det er fordi søndag er 28. februar, dagen til Andalucía.

Hver elev får et halvt rundstykke, tomat hvis man vil, og olje fra en kanne på fem liter. En lærer deler ut servietter som er for små. Et sted spiller noen på blokkfløyte, og det er mange som gjør det samtidig, men ikke helt samtidig.

– Er dette frokost eller lunsj? spør Amina.

– Det er patriotisme, sier Lucía med munnen full.

Jonas har fått stemmen tilbake. Den er en oktav lavere enn før, og han er ganske fornøyd med den. Telefonen hans har ikke ringt en eneste gang.`),
      { visste: "I februar 1980 stemte folk i Andalucía over om regionen skulle få styre mer selv. Avstemningen var 28. februar, og derfor er det den dagen som feires. Flagget er grønt, hvitt og grønt. I 2027 faller dagen på en søndag, og da er fridagen flyttet til mandag 1. mars.", navn: "Día de Andalucía", f: flagg() }],
    del: [
      { navn: "Ser eller estar", ferd: ["es9-serestar"], km: "KM12614 KM12615", inn: [
        `Norsk har ett ord for å være. Spansk har to, og de kan ikke byttes. Det er det vanskeligste i dette kapitlet, og det er også det som gir mest igjen: Får du taket på det, låter spansken din med en gang bedre.`,
        boy(["ser", "estar"], "Pass på aksentene i <estás, está, estáis, están>."),
        `### To spørsmål

Still deg selv ett av disse før du velger:

- **Hva eller hvem er det?** Da bruker du <ser>.
- **Hvor er det, eller hvordan er det med det nå?** Da bruker du <estar>.`,
        { tab: [["<ser>: hva er det?", "<estar>: hvor, hvordan nå?"], ["navn og yrke: <Es camarero.>", "sted: <Está en el bar.>"], ["opphav: <Es de Uruguay.>", "humør: <Está contento.>"], ["utseende: <Es alta.>", "helse: <Está enferma.>"], ["personlighet: <Es simpático.>", "tilstand: <La puerta está abierta.>"], ["materiale: <Es de madera.>", "det som pågår: <Está lloviendo.>"], ["klokke, dato: <Son las dos.>", "vær: <Está nublado.>"]], t: "Venstre side forteller hva noe er. Høyre side forteller hvordan det står til." },
        `### Regelen som ikke virker

Du kommer til å høre at <ser> er for det varige og <estar> for det som går over. Glem den. Santa Justa har ligget på samme sted siden 1991, og likevel heter det <La estación está en Sevilla>. En fest varer i tre timer, og likevel er den <aburrida> med <es>.`,
        `### Når ordet skifter betydning

Med noen adjektiv velger du ikke riktig eller galt, men hva du vil si.`,
        { tab: [["Ordet", "Med <ser>", "Med <estar>"], ["<listo>", "<es listo> er smart", "<está listo> er klar"], ["<aburrido>", "<es aburrido> er kjedelig", "<está aburrido> kjeder seg"], ["<malo>", "<es malo> er slem, dårlig", "<está malo> er syk"], ["<rico>", "<es rico> er rik", "<está rico> smaker godt"], ["<verde>", "<es verde> er grønn", "<está verde> er umoden"]], t: "Si gjerne at suppa <está rica>. Sier du <es rica>, har den penger." },
        `### Unntaket om sted

En **ting** eller **person** er et sted med <estar>. Et **arrangement** holdes et sted med <ser>: <La fiesta es en el patio>, men <Lucía está en el patio>. Tenk «festen **skjer** i skolegården».`,
        Eks("Sett inn riktig verb: «Damen er fra Argentina, hun er snill, og nå er hun trøtt fordi hun er på reise.»", "Fra Argentina: opphav, hva hun er. <Es de Argentina>.", "Snill: personlighet. <Es simpática>.", "Trøtt nå: tilstand. <Está cansada>.", "På reise: hvor og i hvilken tilstand. <Está de viaje>.", "Samlet: <La señora es de Argentina, es simpática y ahora está cansada porque está de viaje.>"),
        Feil("Mange tror at <estoy> passer til alder, siden den går over.", "Alder er verken <ser> eller <estar>, men <tener>: <Tengo catorce años>. Det samme gjelder sult, tørst og kulde: <Tengo hambre>."),
        Sam([["Hugo", "Estoy aburrido."], ["Lucía", "No, Hugo. Eres aburrido."], ["Hugo", "¡Mamá! Lucía es mala."], ["Lucía", "No estoy mala. Estoy muy bien."]], ["Jeg kjeder meg.", "Nei, Hugo. Du **er** kjedelig.", "Mamma! Lucía er slem.", "Jeg er ikke syk. Jeg har det helt fint."], "Søskenkrangel som bare virker på spansk. Siste replikk er med vilje misforstått."),
        Tenk("Hvorfor er vitsen i dialogen umulig å oversette til norsk uten å forklare den?", "Norsk skiller mellom «å kjede seg» og «å være kjedelig» med to ulike ord, og «slem» og «syk» likner ikke på hverandre. På spansk er det samme ordet, og bare verbet skifter."),
        Snakk("Beskriv en kjent person med tre setninger med <ser> og tre med <estar>. Den andre teller og protesterer når verbet er galt.")
      ], oppg: [
        O(1, "<Es> eller <está>? a) Nerea ____ de Sevilla. b) El bar ____ cerrado. c) Mi hermana ____ médica. d) ¿Dónde ____ la llave?", "a) <es> b) <está> c) <es> d) <está>"),
        O(2, "Hva betyr det? a) <Estoy listo.> b) <Es muy lista.> c) <El plátano está verde.> d) <El profesor está malo.>", "a) Jeg er klar. b) Hun er veldig smart. c) Bananen er umoden. d) Læreren er syk."),
        O(4, "Begge setningene er riktige: <¡Qué guapo eres!> og <¡Qué guapo estás!> Hva er forskjellen, og når ville du ha brukt den andre? (<guapo> = pen)", "Den første sier at han er pen, at det er slik han er. Den andre sier at han ser bra ut nå, for eksempel fordi han har pyntet seg. Den andre passer før en fest."),
        W(5, "Skriv en tekst om en person der du bruker <ser> og <estar> minst fire ganger hver, og der ett adjektiv er med to ganger med ulik betydning.", "<Mi tío Olav es pescador y es de Bodø. Es alto y muy listo. Hoy está en el puerto, porque el barco está listo. Está contento cuando está solo. La casa es pequeña y está al lado del mar. Dice que la televisión es aburrida, pero él nunca está aburrido: siempre está mirando el mar.>")
      ] },
      { navn: "Akkurat nå: estar + gerundio", ferd: ["es9-gerundio"], km: "KM12614", inn: [
        `Vil du si at noe skjer mens du snakker, bruker du <estar> og en egen form av verbet, <el gerundio>. Den likner på engelsk {en:-ing}: {en:I am eating} er <Estoy comiendo>.

### Slik lages den

Verb på <-ar> får <-ando>. Verb på <-er> og <-ir> får <-iendo>. Bare <estar> bøyes. Gerundio er alltid lik.`,
        { tab: [["Infinitiv", "Gerundio", "Setning"], ...[["hablar", "Estoy hablando."], ["comer", "Estás comiendo."], ["escribir", "Está escribiendo."], ["esperar", "Estamos esperando."], ["salir", "Están saliendo."]].map(([v, s]) => [`<${v}>`, `<${F.es.gerundio(v)}>`, `<${s}>`])], t: "Fem verb og fem personer." },
        `### Noen få med egen form

Kommer det en vokal foran <-iendo>, blir i-en til y, for ellers ville tre vokaler stått på rad. Og støvelverb på <-ir> skifter vokal også her, men bare e til i og o til u.`,
        { tab: [["i blir y", "e blir i", "o blir u"], [`<leer, ${F.es.gerundio("leer")}>`, `<pedir, ${F.es.gerundio("pedir")}>`, `<dormir, ${F.es.gerundio("dormir")}>`], [`<oír, ${F.es.gerundio("oír")}>`, `<decir, ${F.es.gerundio("decir")}>`, `<morir, ${F.es.gerundio("morir")}>`], [`<caer, ${F.es.gerundio("caer")}>`, `<servir, ${F.es.gerundio("servir")}>`, ""]], t: "Støvelverb på <-ar> og <-er> har helt vanlig gerundio: <jugando, volviendo>." },
        `Har verbet et lite ord, står det foran <estar> eller bakpå gerundio: <Me estoy duchando> eller <Estoy duchándome>. Den siste får aksent, fordi ordet er blitt lengre, og trykket skal bli der det var.`,
        Les("El patio a las diez", "Nerea sender en talemelding til bestemoren sin. Her er den skrevet ned.", `<Hola, abuela. Te estoy llamando desde el patio. Estamos celebrando el Día de Andalucía. Sí, hoy. El domingo no hay clase, abuela.>

<Te cuento: Lucía está cortando pan. El director está sirviendo aceite y está llorando un poco. No, no está triste: está cortando cebolla también. Los pequeños están tocando la flauta. Creo que están tocando el himno, pero no estoy segura.>

<Los noruegos están comiendo. El chico está poniendo azúcar en el pan. Amina está haciendo una foto de su propio zapato, porque tiene aceite.>

<¿Y tú qué estás haciendo? ¿Estás durmiendo? Son las diez, abuela.>`, "<desde> = fra · <los pequeños> = de minste · <te cuento> = la meg fortelle · <la cebolla> = løk · <el himno> = hymne, regionens egen sang · <el azúcar> = sukker · <su propio> = sin egen"),
        `### Nå, eller vanligvis?

Norsk «jeg spiser» kan være begge deler. På spansk må du velge. Er det akkurat nå, passer <Estoy comiendo>. Er det en vane, må det være <Como>: <Como a las tres todos los días>.

Vanlig nåtid er også lov om det som skjer nå, særlig når det er tydelig: <¿Qué haces?> kan bety begge deler. Men omvendt går det ikke: En vane skal ikke stå i gerundio.`,
        Eks("Oversett: «Jeg leser vanligvis om kvelden, men nå leser jeg lista en gang til.»", "Vanligvis er vane: <Normalmente leo por la noche>.", "Nå skjer det: <pero ahora estoy leyendo>. I-en ble y.", "«Lista en gang til»: <la lista otra vez>.", "Samlet: <Normalmente leo por la noche, pero ahora estoy leyendo la lista otra vez.>"),
        Feil("Mange tror at spansk gerundio kan brukes om planer, slik engelsk kan: {en:I'm leaving tomorrow}. De skriver <Estoy saliendo mañana>.", "<Salgo mañana> eller <Voy a salir mañana>. Gerundio på spansk er bare om det som er i gang."),
        B("es-deportes", { maks: 560, navn: false }, "Hva gjør de? <Está jugando al fútbol. Está nadando. Está tocando la guitarra …>"),
        Tenk("Nerea sier <El director está sirviendo aceite y está llorando un poco>. Hvorfor passer ikke <sirve> og <llora> like godt her?", "Da kunne det bety at han pleier å gjøre det. Med gerundio er det klart at hun ser det skje mens hun snakker."),
        Snakk("Den ene mimer, den andre beskriver mens det skjer: <Estás abriendo una puerta. Estás buscando la llave. No, estás …> Bytt etter fem. Uten partner: Beskriv det folk gjør utenfor vinduet.")
      ], oppg: [
        O(1, "Lag gerundio: a) <cantar> b) <beber> c) <vivir> d) <leer> e) <dormir>", `a) <${F.es.gerundio("cantar")}> b) <${F.es.gerundio("beber")}> c) <${F.es.gerundio("vivir")}> d) <${F.es.gerundio("leer")}> e) <${F.es.gerundio("dormir")}>`),
        O(2, "Svar etter meldinga til Nerea: a) <¿Qué está haciendo Lucía?> b) <¿Por qué está llorando el director?> c) <¿Qué están tocando los pequeños?>", "a) <Está cortando pan.> b) <Porque está cortando cebolla.> c) <Están tocando la flauta.>"),
        O(4, "To av de tre setningene har en feil: <Estoy jugando al fútbol todos los lunes. ¿Qué estás leyendo? Mañana estamos viajando a Málaga.> Finn og rett.", "<Juego al fútbol todos los lunes>, for det er en vane. <Mañana viajamos a Málaga> eller <vamos a viajar>, for det er en plan. Den midterste er riktig."),
        W(5, "Du er sportskommentator, men det du kommenterer, er en helt vanlig morgen på badet. Minst åtte setninger, og minst seks gerundio.", "<¡Buenos días a todos! Hugo está entrando en el baño. Está mirando el espejo. ¡Está mirando el espejo otra vez! Su hermana está esperando fuera y está gritando. Hugo no está escuchando. Está buscando el cepillo. ¡Atención! Está poniendo la pasta… no, está poniendo el jabón. ¡Qué error! Está corriendo. El baño está libre.>")
      ] },
      { navn: "Min, din, denne og den der borte", ferd: ["es9-eie"], km: "KM12614", antall: [1, 1, 1, 1, 0], inn: [
        `<¿De quién es esta maleta?> (hvem sin er denne kofferten?) er spørsmålet hele uka har handlet om. For å svare trenger du to sett med små ord: de som sier hvem som eier, og de som peker.

### Eiendomsordene

De står foran tingen, og de retter seg etter **tingen**, ikke etter eieren. Er det flere ting, får ordet <-s>.`,
        { tab: [["Eier", "Én ting", "Flere ting"], ["min, mine", "<mi maleta>", "<mis maletas>"], ["din, dine", "<tu maleta>", "<tus maletas>"], ["hans, hennes, sin, Deres", "<su maleta>", "<sus maletas>"], ["vår, våre", "<nuestro tren, nuestra casa>", "<nuestros trenes, nuestras casas>"], ["deres (til venner)", "<vuestro tren, vuestra casa>", "<vuestros trenes, vuestras casas>"], ["deres (de sin)", "<su maleta>", "<sus maletas>"]], t: "Bare <nuestro> og <vuestro> bøyes også etter kjønn." },
        `<Su> gjør mye arbeid. <Su maleta> kan være hans, hennes, deres eller Deres. Er det uklart, sier du det med <de>: <la maleta de Jonas, la maleta de ella>. Spansk har ingen genitivs-s: «Lucías bror» må bli <el hermano de Lucía>.`,
        Eks("Skriv «Foreldrene våre og broren deres (dere to) er på stasjonen».", "Foreldrene er <los padres>, hankjønn flertall. Eieren er vi: <nuestros padres>.", "Broren er <el hermano>, hankjønn entall. Eieren er dere, venner: <vuestro hermano>.", "Sted er <estar>, og de er flere: <están>.", "Samlet: <Nuestros padres y vuestro hermano están en la estación.>"),
        `### Å peke: este, ese, aquel

Norsk har «denne» og «den der». Spansk har tre trinn.`,
        { f: avstand(), t: "Jeg snakker, og kofferten flytter seg bort." },
        { tab: [["", "Nær meg", "Litt unna", "Langt borte"], ["hankjønn", "<este tren>", "<ese tren>", "<aquel tren>"], ["hunkjønn", "<esta casa>", "<esa casa>", "<aquella casa>"], ["hankj. flertall", "<estos trenes>", "<esos trenes>", "<aquellos trenes>"], ["hunkj. flertall", "<estas casas>", "<esas casas>", "<aquellas casas>"]], t: "Den med **t** er **tett** på. I Latin-Amerika brukes <ese> ofte også om det som er langt borte." },
        `Vet du ikke hva tingen er, bruker du <esto> eller <eso>: <¿Qué es esto? ¿Qué es eso?> De har ikke noe kjønn, og de står aldri foran et substantiv.`,
        Sam([["Lucía", "Perdone, ¿la señora del sombrero?"], ["Camarera", "Sí, viene hoy también. Está un poco enfadada con la lluvia."], ["Lucía", "¿Y el teléfono?"], ["Camarera", "Llama y llama a este número, pero contesta un señor muy enfadado. No es español."], ["Jonas", "¿Este número? ¡Este no es mi número! Es sesenta. Mi número es setenta."], ["Camarera", "Entonces ese señor tiene razón."]], ["Unnskyld, hva med damen med hatten?", "Ja, hun er her i dag også. Hun er litt sint på regnet.", "Og telefonen?", "Hun ringer og ringer til dette nummeret, men det er en veldig sint mann som svarer. Han er ikke spansk.", "Dette nummeret? Dette er ikke mitt nummer! Det er seksti. Mitt nummer er sytti.", "Da har den mannen rett."], "Bar El Pato, fredag klokka 15.30. <Tener razón> = ha rett."),
        `Amina skriver nummeret på nytt, med siffer og med bokstaver, og leser det opp to ganger. Servitøren lover å gi det til damen i morgen klokka ti. Så husker hun noe til: – Hun sa en rar ting da hun gikk i dag. <«Hoy me toca Huesca.»> Jeg vet ikke hva det betyr.`,
        Feil("Mange tror at <su> bøyes etter eieren, og skriver <sus maleta> når det er to som eier.", "<Su maleta>, for det er én koffert. <Sus> betyr at det er flere ting: <sus maletas>. Hvor mange som eier, vises ikke."),
        Les("Cuaderno azul, página 5", "Viernes. Skrevet av Amina.", `<Nuestro problema es un número. Un seis y un siete. Un señor de Noruega tiene muchas llamadas de una señora argentina y está muy enfadado.>

<Ahora la camarera tiene mi letra, y mi letra es perfecta.>

<Una cosa más. La señora dice: «Hoy me toca Huesca». Pero en su lista el viernes es León. Huesca es el jueves. ¿Se equivoca? ¿O nosotros no entendemos su lista?>

<Desde la Giralda estamos mirando toda la ciudad. Aquel edificio grande es la estación. Ese río es el Guadalquivir. Y aquellos árboles son el parque, donde está el bar. En algún lugar de esta ciudad hay una señora con el queso de Jonas.>`, "<la llamada> = oppringning · <mi letra> = håndskriften min · <se equivoca> = tar feil · <en algún lugar> = et eller annet sted"),
        Tenk("Lista sier León på fredag, men damen sier <Hoy me toca Huesca>. Hva kan ha skjedd siden mandag som gjør at begge deler er riktig?", "Fritt svar. Et godt sted å begynne er å spørre hva som var annerledes på torsdag, og hvilke planer det kan ødelegge for noen."),
        { navn: "Test deg selv", gjor: `- Lag én setning med <es> og én med <está> om det samme mennesket.
- Hva er forskjellen på <es aburrido> og <está aburrido>?
- Si tre ting som skjer akkurat nå rundt deg.
- Si «våre venninner» og «broren til Jonas» på spansk.
- Pek på tre ting på ulik avstand, og si <este, ese, aquel>.` }
      ], oppg: [
        O(1, "Sett inn <mi> eller <mis>, <su> eller <sus>: a) (jeg) ____ hermanos b) (hun) ____ perro c) (de) ____ perro d) (han) ____ zapatos", "a) <mis hermanos> b) <su perro> c) <su perro> d) <sus zapatos>"),
        O(2, "<Este>, <esta>, <estos> eller <estas>? a) ____ libro b) ____ llaves c) ____ calle d) ____ zapatos", "a) <este> b) <estas> c) <esta> d) <estos>"),
        O(3, "Oversett: a) Læreren vår er fra Málaga. b) Hvem sin er den kofferten der? c) Dette er ikke nummeret mitt.", "a) <Nuestro profesor es de Málaga.> (eller <Nuestra profesora>) b) <¿De quién es esa maleta?> c) <Este no es mi número.>"),
        O(4, "Setningen <Lucía habla con Hugo de su perro> kan bety minst tre ting. Hvilke? Skriv to av dem slik at de ikke kan misforstås.", "Hunden kan være Lucías, Hugos eller begges, eller til og med en tredje persons. <Lucía habla con Hugo del perro de él.> <Lucía habla con Hugo del perro de los dos.>"),
        W(5, "Fem gjenstander ligger igjen etter en skoletur. Skriv en samtale der tre elever finner ut hvem som eier hva. Bruk <de quién>, eiendomsord og alle tre avstandene.", "<– ¿De quién es esta gorra? – Es de Pablo. No, espera: su gorra es roja. – Esa es mi mochila… no, mi mochila es más vieja. – Y aquellos zapatos, ¿son vuestros? – No, nuestros zapatos están aquí. – ¿Quién vuelve a casa sin zapatos? – El profesor.>")
      ] }
    ],
    sam: ["<Ser> svarer på hva og hvem. <Estar> svarer på hvor og hvordan nå.", "<Es listo> er smart, <está listo> er klar. Verbet kan endre betydningen av adjektivet.", "<Estar> + gerundio er bare om det som er i gang: <Estoy comiendo.> En vane står i vanlig nåtid.", "<Mi, tu, su> retter seg etter tingen. Bare <nuestro> og <vuestro> har egne former for hunkjønn.", "<Este> er nær, <ese> litt unna, <aquel> langt borte."]
  }]);
}];
