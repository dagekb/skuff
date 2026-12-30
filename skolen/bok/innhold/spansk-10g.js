/* Spansk 10, kapittel 6: På vei */
BOKER["spansk-10"].mer = [...(BOKER["spansk-10"].mer || []), () => {
  const { ut, gloser, boy, Sam, lapp, tid, les, Grab, O, OS, ON, W, Feil, Regel, Tenk, Snakk, Visste, Gjor, Eks, B } = BOKER["spansk-10"].verktoy();
  const kasser = [["#2f8f4e", "verde", "vidrio"], ["#e0b21c", "amarillo", "envases"], ["#2f6fb5", "azul", "papel"], ["#7a5230", "marrón", "orgánico"]];
  const kont = F.svg(640, 250, kasser.map(([f, n, h], i) => { const x = 20 + i * 156; return `<path d="M${x + 6} 70H${x + 126}L${x + 118} 196H${x + 14}Z" fill="${f}"/><rect x="${x}" y="50" width="132" height="24" rx="8" fill="${f}" stroke="#00000033" stroke-width="3"/><circle cx="${x + 30}" cy="204" r="9" fill="#444"/><circle cx="${x + 102}" cy="204" r="9" fill="#444"/><text x="${x + 66}" y="142" font-size="22" font-weight="700" text-anchor="middle" fill="${n === "amarillo" ? "#25221c" : "#fff"}">${h}</text><text x="${x + 66}" y="240" font-size="20" text-anchor="middle" fill="var(--ink)">${n}</text>`; }).join(""), { alt: "Fire containere: grønn til glass, gul til emballasje, blå til papir og brun til matrester", maks: 640 });
  return ut([{
    navn: "På vei", laer: ["å bestille, spørre og klage når du er på reise", "å fortelle om en reise i fortid", "å snakke om miljø og klima uten å bare ramse opp søppel", "hva Ernesto tenker på når han ikke får sove"],
    inn: [`Tío Ernesto vil ikke fly. Han har kjørt buss i trettiåtte år og vet hva slags folk som gjør jobben, sier han, mens han aldri har møtt en pilot. Han skal til Bogotá for å snakke med søsteren sin, foran en mikrofon. Om akkurat den søndagen i 1962 har de to aldri snakket ferdig.

Turen er på rundt 420 kilometer, over fjellene, og tar gjerne ni til elleve timer.`],
    del: [
      { navn: "Reise", ferd: ["es10-reise"], km: "KM12610 KM12612 KM12616", antall: 1, inn: [
        gloser("reise"),
        `Ordene for billett varierer mest av alt på spansk. I Spania er det <el billete> til tog, buss og fly, og <la entrada> til kino og museum. I Mexico heter det <el boleto>, og i Argentina <el pasaje>, mens de i Colombia sier både <el pasaje> og <el tiquete>. Sier du <billete> i Bogotá, tror de kanskje at du snakker om en pengeseddel, men de selger deg billetten likevel.

Et annet ord å passe på: <Coger el autobús> er helt vanlig i Spania. I Mexico og Argentina har <coger> en grov, seksuell betydning. Bruk <tomar> der, så går det bra overalt.

### Setningene du trenger`,
        { tab: [["Hvor", "Spansk", "Norsk"], ["luka", "<Un billete de ida y vuelta para Toledo, por favor.>", "En tur-retur til Toledo, takk."], ["luka", "<¿A qué hora sale el próximo?>", "Når går den neste?"], ["perrongen", "<¿De qué andén sale?>", "Hvilken perrong går den fra?"], ["bussen", "<Perdone, ¿está libre este asiento?>", "Unnskyld, er dette setet ledig?"], ["hotellet", "<Tengo una reserva a nombre de Haugen.>", "Jeg har en reservasjon i navnet Haugen."], ["hotellet", "<¿Está incluido el desayuno?>", "Er frokosten inkludert?"], ["tollen", "<No tengo nada que declarar.>", "Jeg har ingenting å fortolle."]] },
        Sam([["Ernesto", "Buenas tardes. Un pasaje para Bogotá, por favor."], ["Empleada", "¿Solo ida o ida y vuelta?"], ["Ernesto", "Depende de mi hermana. Solo ida."], ["Empleada", "Hay un bus a las nueve de la noche. ¿Ventana o pasillo?"], ["Ernesto", "Adelante, cerca del conductor."], ["Empleada", "Adelante solo queda pasillo. Sale de la plataforma doce."], ["Ernesto", "¿Y a qué hora llega?"], ["Empleada", "Sobre las siete de la mañana, si Dios quiere."]], null, "I luka i Medellín. <El pasillo> er midtgangen, <adelante> er foran, og <queda> betyr «er igjen». <Si Dios quiere> er «om Gud vil». I Colombia sier man <el bus>."),
        `### Når noe er galt

Å klage er en kunst. Først sier du hva som er galt, så hva du vil, og hele tida <por favor>.

- <Perdone, hay un problema con la habitación.> Unnskyld, det er et problem med rommet.
- <No funciona la ducha. / No hay toallas. / Hay mucho ruido.> Dusjen virker ikke. / Det er ingen håndklær. / Det er mye bråk.
- <¿Podría cambiarme de habitación?> Kunne jeg fått et annet rom?
- <He perdido la maleta. Es azul y tiene ruedas.> Jeg har mistet kofferten. Den er blå og har hjul.`,
        Eks("Fortell om en reise i fortid: hvor, når, hvordan det var, og hva som skjedde.", "Hvor og når, avsluttet: <El verano pasado fui a Cádiz con mis primas.>", "Kulissene: <Hacía mucho calor y el hotel estaba cerca de la playa.>", "Hendelsen: <El segundo día perdimos las llaves en la arena.> (<La arena> er sanden.)", "Slutten: <Las encontró un niño y le compramos un helado enorme.>", "Hver setning har sin tid: først <indefinido>, så <imperfecto>, og så <indefinido> to ganger."),
        les("Reseña de un viajero", "Anmeldelse av vandrerhjemmet Los Cóndores i Cusco (oppdiktet).", `**Tres estrellas de cinco**

La gente es amable y el desayuno está bueno, sobre todo el pan. Nos alojamos tres noches en una habitación doble que, en realidad, era para uno y medio. La vista a las montañas es preciosa. El agua caliente llega a las siete y se va a las siete y diez.

Llegamos de noche, muy cansados, y a mi novia le dolía la cabeza por la altura: Cusco está a unos 3400 metros. La recepcionista nos hizo una infusión y no nos la cobró. Por eso doy tres estrellas y no dos.`, "<la reseña> anmeldelsen · <en realidad> egentlig · <la altura> høyden · <la infusión> urteteen · <cobrar> ta betalt for"),
        Feil("Mange sier <Fui en Madrid>, fordi «jeg var i Madrid» har «i».", "Reise **til** er <ir a>: <Fui a Madrid.> Være **i** er <estar en>: <Estuve en Madrid.>"),
        Tenk("Anmelderen gir tre stjerner og ikke to. Hva var det som avgjorde?", "At resepsjonisten lagde te til kjæresten hans og ikke tok betalt: <nos hizo una infusión y no nos la cobró>."),
        Snakk("Spill en scene i en resepsjon. Gjesten har tre problemer, og resepsjonisten har bare løsning på to av dem. Hold dere til <usted>.")
      ], oppg: [
        OS(1, "Hvor sier du det? <en la taquilla, en el hotel, en el avión>", "Tengo una reserva. | Un billete de ida, por favor. | ¿Está libre este asiento? | ¿A qué hora es el desayuno?", "en el hotel | en la taquilla | en el avión | en el hotel"),
        OS(2, "Sett inn <a> eller <en>, og riktig form av <ir> eller <estar> i <indefinido>.", "El año pasado yo (ir) ___ Perú. | Nosotros (estar) ___ Lima cinco días. | Mis padres (ir) ___ la playa.", "fui a | estuvimos en | fueron a"),
        ON(3, "Skriv på spansk:", "Vi mistet toget. | Er wifi inkludert? | Flyet er to timer forsinket. | Jeg vil gjerne bytte rom. (høflig)", "Perdimos el tren. | ¿Está incluido el wifi? | El vuelo tiene dos horas de retraso. / El avión tiene dos horas de retraso. | Me gustaría cambiar de habitación. / Quisiera cambiar de habitación."),
        O(4, "<Lee la reseña y contesta:>\n a) <¿Cuánto tiempo estuvieron?> b) <¿Qué problema hay con el agua?> c) Hva mener han egentlig med <para uno y medio>?", "a) <Tres noches.> b) <Solo hay agua caliente (durante) diez minutos.> c) At dobbeltrommet var for lite: Det var plass til halvannen person."),
        W(5, "<Escribe una reseña de un lugar donde has dormido, bueno o malo. Unas 90 palabras. Di cuántas estrellas le das y por qué.>", "<Cuatro estrellas. En julio dormimos dos noches en una cabaña cerca de un lago. No había electricidad, así que nos acostábamos temprano. La cocina era pequeña, pero tenía todo lo necesario. El primer día llovió sin parar y jugamos a las cartas. El segundo hizo sol y mi padre pescó un pez del tamaño de un lápiz. El baño estaba fuera, a cincuenta metros, y por la noche cincuenta metros son muchos. Por eso no le doy cinco. Lo mejor fue el silencio.>")
      ] },
      { navn: "Miljø og klima", ferd: ["es10-miljo"], km: "KM12611 KM12612 KM12616", antall: 1, inn: [
        gloser("miljo"),
        `Klima er et av de vanligste temaene på eksamen, og et av dem der alle sier det samme: <Hay que reciclar.> Skal du skille deg ut, trenger du et sted, et tall og en konsekvens.

### Si hva som bør gjøres

- <Hay que ahorrar agua.> Man må spare på vannet. Gjelder alle.
- <Tenemos que cambiar algo.> Vi må endre noe. Gjelder oss.
- <Los países ricos deben pagar más.> De rike landene bør betale mer. <Deber> er «burde, skulle».
- <Lo más importante es …> Det viktigste er …

Følger viser du med <por eso>, <así que> og <si>: <Si no llueve, no hay luz.> Etter <si> står vanlig nåtid når noe er mulig.`,
        les("Una ciudad sin agua", "Faktatekst. Tallene er fra byen Bogotás egne nettsider.", `Bogotá tiene fama de ciudad lluviosa. Sin embargo, en abril de 2024 sus embalses estaban casi vacíos. Los más importantes tenían solo un 17 por ciento de agua. La causa fue la sequía por el fenómeno de El Niño.

La ciudad empezó un racionamiento. Dividieron Bogotá en zonas, y cada zona pasaba un día sin agua cuando le tocaba el turno. La medida duró un año, hasta abril de 2025.

«Nos duchábamos con un balde», cuenta Camila. «Mi abuela llenaba todas las ollas la noche antes. Decía que en San Bartolo eso era normal, solo que con la luz.»`, "<tener fama de> være kjent for · <el embalse> vannmagasinet · <la causa> årsaken · <el racionamiento> rasjoneringen · <le tocaba el turno> det var dens tur · <el balde> bøtta · <la olla> gryta"),
        { f: F.kart("soramerika", { farg: { CO: "bla", PE: "gronn", CL: "oransje" }, navn: ["PE", "CL"], punkt: [["Bogotá", 4.7, -74.1]], alt: "Kart over Sør-Amerika med Colombia, Peru og Chile" }), t: "Colombia (landet rundt Bogotá), Peru og Chile kjenner alle klimaet på kroppen, men på forskjellige måter: tørke, smeltende breer og skogbranner." },
        `Spania opplevde det motsatte. 29. oktober 2024 falt det så mye regn på få timer ved Valencia at elver og tørre elveleier gikk over breddene. Mer enn 220 mennesker døde i regionen. Forskere sier at varmere luft og varmere hav gjør slike skybrudd kraftigere. <La sequía> og <la inundación> kan altså være to sider av samme sak.

### Sortering på spansk

I Spania er fargene de samme i det meste av landet.`,
        { f: kont, t: "<Los envases> er plast, bokser og drikkekartong. <Orgánico> er matavfall." },
        Eks("Lag tre setninger om et miljøproblem med sted, tall og konsekvens.", "Sted og problem: <En Bogotá hubo una sequía muy grande en 2024.>", "Tall: <Los embalses más importantes tenían solo un 17 por ciento de agua.>", "Konsekvens: <Por eso, cada zona pasaba días enteros sin agua.>", "Knytt det til deg selv: <En Noruega casi nunca pensamos en el agua, pero deberíamos.> <Deberíamos> er «vi burde»."),
        Sam([["Jonas", "En Noruega reciclamos mucho."], ["Mateo", "Sí, pero también venden petróleo."], ["Jonas", "Es verdad. Es una contradicción."], ["Mateo", "No pasa nada, todos los países tienen una."], ["Jonas", "¿Cuál es la de México?"], ["Mateo", "Mi ciudad se hunde y seguimos sacando agua de abajo."]], null, "<Hundirse> er å synke. Mexico by er bygd på en uttørket innsjø, og deler av den synker flere titalls centimeter i året."),
        Feil("Mange sier <El tiempo cambia> når de mener klimaendringer.", "<El tiempo> er været i dag. <El clima> er mønsteret over mange år. Uttrykket er <el cambio climático>."),
        Tenk("Rosalba sier at det var normalt i San Bartolo, <solo que con la luz>. Hva mener hun?", "Der var det strømmen og ikke vannet som kom og gikk. <La luz> er både lys og strøm på spansk."),
        Snakk("Ta en debatt på fire minutter: <¿Debemos prohibir los vuelos cortos?> Den ene er for og den andre mot. Hver får bruke <hay que> bare én gang.")
      ], oppg: [
        OS(1, "I hvilken container? <verde, amarillo, azul, marrón>", "un periódico viejo | una botella de vidrio | una botella de plástico | la piel de un plátano", "azul | verde | amarillo | marrón"),
        O(2, "<¿Verdadero o falso?>\n a) <Los embalses estaban llenos en abril de 2024.> b) <Cada zona tenía un turno.> c) <El racionamiento duró un año.>", "a) <Falso. Estaban casi vacíos.> b) <Verdadero.> c) <Verdadero.>"),
        ON(3, "Skriv på spansk:", "Vi må beskytte skogen. | Fabrikken forurenser elva. | Slå av lyset! (til en venn) | Det viktigste er å bruke mindre strøm.", "Tenemos que proteger el bosque. / Hay que proteger el bosque. | La fábrica contamina el río. | ¡Apaga la luz! | Lo más importante es usar menos electricidad. / Lo más importante es gastar menos luz."),
        O(4, "Hva er årsak og hva er følge? Bind sammen med <por eso>, <porque> eller <así que>: a) <No llueve. – Los ríos están secos.> b) <El hielo se derrite. – Hace más calor.> (<Derretirse> = smelte.)", "a) <No llueve, así que los ríos están secos.> b) <El hielo se derrite porque hace más calor.> eller <Hace más calor. Por eso se derrite el hielo.>"),
        W(5, "<Prepara una intervención de un minuto sobre un problema ambiental. Incluye un lugar, una cifra con fuente, una consecuencia y una propuesta.> Skriv den ned, og si den høyt etterpå.", "<Hoy quiero hablar de las inundaciones. El 29 de octubre de 2024 llovió muchísimo cerca de Valencia. Más de 220 personas murieron, según las autoridades españolas. Muchas estaban en el coche o en el garaje. Con el cambio climático, las lluvias fuertes son más peligrosas. ¿Qué podemos hacer? Primero, no construir casas al lado de los ríos. Segundo, mandar los avisos antes. Mandar un mensaje no cuesta nada, y llegar tarde cuesta demasiado.>")
      ] },
      { navn: "Nattbussen", km: "KM12612 KM12609 KM12611", inn: [
        `Bussen gikk klokka ni om kvelden. Ernesto satt ved midtgangen, to rader bak sjåføren, og ga ham karakterer. Like etter midnatt sendte han en lydmelding til Camila. Den er spilt inn med en jakke over hodet, for ikke å vekke de andre.`,
        ...Grab("Grabación 4", "Ernesto", "1:22", "Lydmelding fra nattbussen mellom Medellín og Bogotá.", `Camila, hija, soy yo. No puedo dormir. El conductor frena demasiado.

Estoy pensando en aquella noche. No te lo he contado nunca, porque es una tontería. Después de cenar nos mandaron a la cama. Mi cuarto estaba al lado de la cocina. En la mitad de la noche me desperté y oí una voz. Era una voz de hombre, muy bajita, muy rápida, como de radio. Decía: «cuatro a cuatro, señores, cuatro a cuatro».

Yo pensé: estoy soñando. Colombia no mete cuatro goles, y menos a los rusos. Además, la radio estaba rota. Así que me di la vuelta y me dormí.

Por la mañana no dije nada. En la escuela el maestro entró llorando de alegría y escribió en la pizarra: 4–4. Yo casi me caigo de la silla. Pensé que era mago.

Bueno. Es solo un sueño. No lo pongas en el programa.`, "<frenar> bremse · <la tontería> dumheten, bagatellen · <la mitad> midten · <bajita> svak, lav · <meter> her: skåre · <y menos> og enda mindre · <darse la vuelta> snu seg · <mago> tryllekunstner"),
        `Camila spilte det likevel, etter å ha ringt og spurt. Han sa ja på ett vilkår: at de tok med at sjåføren bremset for mye.

### Fortellingen inne i fortellingen

Ernesto bruker tre tider på et halvt minutt. Følg med på hopet.`,
        { tab: [["Tid", "Hva han gjør", "Eksempel"], ["<presente>", "snakker fra bussen", "<No puedo dormir.>"], ["<imperfecto>", "bygger natta i 1962", "<Mi cuarto estaba al lado de la cocina.>"], ["<indefinido>", "forteller hva som skjedde", "<Me desperté y oí una voz.>"]], t: "Og én gang <perfecto>: <No te lo he contado nunca.>" },
        `Han bruker også nåtid om noe som er lenge siden: <Yo casi me caigo de la silla.> Det gjør folk på norsk også, når de blir ivrige: «Så kommer han inn, og så sier han …» Gjør det en gang eller to, ikke hele veien.

### Drøm eller minne?

Ernesto kaller det en drøm, og det er hans tolkning. Skriv i protokollen det han faktisk **hørte**, med hans egne ord, og i en annen spalte hva han **trodde** at det var, og hvorfor han trodde det.

### Å fortelle om en drøm

<Soñar> skifter o til ue: <sueño, sueñas, sueña>, men <soñamos>. Du drømmer **med** noen på spansk, ikke om dem: <Anoche soñé con mi abuela.> Er det en hel handling, bruker du <que>: <Soñé que estaba en un barco.> Drømmen er bakgrunn og kommer derfor nesten alltid i <imperfecto>, til noe plutselig skjer.

Legg merke til at <el sueño> er både drømmen og søvnigheten: <Tuve un sueño raro> er «jeg hadde en rar drøm», mens <tengo sueño> er «jeg er trøtt».`,
        Eks("Fortell om drømmen: Du var på skolen, det var mørkt, og plutselig ringte en telefon.", "Åpning: <Anoche soñé que estaba en el instituto.>", "Bakgrunn i imperfecto: <Estaba oscuro y no había nadie.>", "Det plutselige i indefinido: <De repente sonó un teléfono.>", "Slutten: <Era mi despertador.> Vekkerklokka er en ærlig forfatter."),
        Feil("Mange sier <Soñé de mi perro> eller <Soñé sobre mi perro>.", "<Soñé **con** mi perro.> Småordet hører til verbet, så lær dem sammen."),
        Tenk("Ernesto gir to grunner til at han trodde han drømte. Hvilke?", "At Colombia ikke pleide å skåre fire mål, i hvert fall ikke mot dem, og at radioen var ødelagt: <Colombia no mete cuatro goles> og <la radio estaba rota>."),
        Snakk("Fortell en drøm, ekte eller oppdiktet, i ett minutt. Bruk <Estaba en …>, <Había …>, <De repente …> og <Me desperté>.")
      ], oppg: [
        O(1, "<Contesta en español:>\n a) <¿Dónde está Ernesto cuando habla?> b) <¿Dónde estaba su cuarto?> c) <¿Qué escribió el maestro en la pizarra?>", "a) <Está en el autobús (en el bus).> b) <Estaba al lado de la cocina.> c) <Escribió 4–4 (cuatro a cuatro).>"),
        O(2, "Sett inn riktig tid, uten å se i teksten: <(Ser) una voz de hombre, muy bajita. Yo (pensar): estoy soñando. Así que me (dar) la vuelta y me (dormir).>", "<Era, pensé, di, dormí>"),
        O(3, "Ernesto sier: <No lo pongas en el programa.> Hva slags form er <pongas>, og hvordan ville du sagt det motsatte?", "Nektende bydeform til <tú>, altså en konjunktivform. Det motsatte er <Ponlo en el programa.> Da henger pronomenet bakpå."),
        O(4, "Hva var klokka i Oslo da Ernesto sendte meldingen like etter midnatt? Vis hvordan du regner, både for sommertid og vintertid.", "Når klokka er sju i Bogotá, er den fjorten i Oslo om sommeren (sju timer mer) og tretten om vinteren (seks timer mer). Like etter midnatt i Bogotá er altså litt over sju eller litt over seks om morgenen i Oslo."),
        W(5, "Oversett to setninger fra opptaket til norske undertekster på høyst 40 tegn per linje, og forklar hva du måtte ofre.", "<Decía: «cuatro a cuatro, señores, cuatro a cuatro».> blir «Den sa: Fire–fire, mine herrer!» Gjentakelsen forsvinner, og dermed noe av ivrigheten i stemmen. <Colombia no mete cuatro goles, y menos a los rusos> blir «Colombia skårer ikke fire. Ikke mot dem.»"),
        O(2, "**Test deg selv.** Si på spansk: a) En billett tur-retur, takk. b) Dusjen virker ikke. c) I fjor var jeg i Peru. d) Vi må spare vann. e) Klimaendringene er et problem.", "a) <Un billete de ida y vuelta, por favor.> (<boleto, pasaje>) b) <No funciona la ducha.> c) <El año pasado estuve en Perú.> d) <Tenemos que (Hay que) ahorrar agua.> e) <El cambio climático es un problema.>")
      ] }
    ],
    sam: ["Jeg kan kjøpe billett, sjekke inn og si fra når noe er galt.", "Jeg vet at ordet for billett skifter fra land til land.", "Jeg kan fortelle om en reise med begge fortidene.", "Jeg kan snakke om et miljøproblem med sted, tall, følge og forslag.", "Jeg kan skille mellom det noen hørte, og det de trodde at det var."]
  }]);
}];
