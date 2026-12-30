/* Spansk 10, kapittel 3: Det som var */
BOKER["spansk-10"].mer = [...(BOKER["spansk-10"].mer || []), () => {
  const { ut, gloser, boy, Sam, lapp, tid, les, Grab, O, OS, ON, W, Feil, Regel, Tenk, Snakk, Visste, Gjor, Eks, B } = BOKER["spansk-10"].verktoy();
  return ut([{
    navn: "Det som var", laer: ["å beskrive hvordan noe var, og hva du pleide å gjøre", "å velge mellom de to fortidene uten å gjette", "å si hva du har gjort i dag, denne uka og i livet", "hvorfor Ernesto er like sikker som søsteren"],
    inn: [`Jonas skrev undertekster til det første opptaket på én kveld. Amina leste dem og sendte dem tilbake med tre spørsmålstegn. Norsk har bare preteritum til dette: «Radioen var stille da hun kom.» «Radioen ble stille da hun kom.» Der er det verbet *være* eller *bli* som redder oss. Men «han spilte» kan være både noe han gjorde én gang, og noe han holdt på med hele barndommen.

Spansk nøyer seg ikke med det. Der må du bestemme deg for hver eneste setning, og bestemmer du deg feil, har du fortalt en annen historie.`,
      gloser("barndom")],
    del: [
      { navn: "Imperfecto", ferd: ["es10-imperfecto"], km: "KM12614 KM12611", antall: 1, inn: [
        `**Imperfecto** (<pretérito imperfecto>) er fortiden sett innenfra. Den sier hvordan noe var, hva som pågikk, og hva man pleide å gjøre. Når det begynte og sluttet, bryr den seg ikke om.`,
        { f: tid([[8, "Vivía en el pueblo.", "strek", 50]], { alt: "En grønn strek på tidslinja, et stykke før nå" }), t: "<Imperfecto> er en strek uten tydelige ender. <Vivía en el pueblo.> Jeg bodde i landsbyen." },
        { ...boy(["jugar", "tener", "vivir"], "imperfecto", "<-aba> for <-ar>. <-ía> for resten. <Yo> og <él> er like.") },
        `Aksenten står på alle í-ene, og på <-ábamos>. Siden <yo> og <él> er like, må du oftere bruke personordet: <Yo tenía once años y él tenía trece.>

Det beste ved imperfecto er at bare tre verb er uregelrette. I hele språket.`,
        { ...boy(["ser", "ir", "ver"], "imperfecto", "Hele lista over uregelrette verb i <imperfecto>.") },
        `### Fire ting du bruker den til

1. **Vaner:** <Todos los veranos íbamos al río.> Hver sommer dro vi til elva. Norsk: «pleide å».
2. **Hvordan det så ut:** <La casa era pequeña y tenía un patio.>
3. **Hva som pågikk:** <Mi madre cocinaba y nosotros jugábamos.>
4. **Alder, klokkeslett, vær og følelser:** <Tenía diez años. Eran las tres. Hacía sol. Estaba contento.>

«Det var» om noe som fantes, er <había>. Som <hay> bøyes det ikke: <Había una radio. Había dos radios.>`,
        Eks("Skriv «Da jeg var liten, bodde vi på landet og hadde ti høner» på spansk.", "«Da jeg var liten» er bakgrunn: <Cuando era pequeño> (eller <pequeña>). <Ser> er uregelrett: <era>.", "«Bodde» sier hvordan det var over tid: <vivíamos>. På landet er <en el campo>.", "«Hadde» beskriver også: <teníamos diez gallinas>.", "<Cuando era pequeña, vivíamos en el campo y teníamos diez gallinas.>"),
        `Ordene som varsler imperfecto, er de som sier hvor ofte: <antes, siempre, nunca, a menudo, a veces, todos los días, los domingos, de pequeño>. I flertall peker <los domingos> på en vane, mens <el domingo> peker på én bestemt dag.

Vil du understreke vanen, finnes <soler>: <Solíamos escuchar la radio por la noche.> Vi pleide å høre på radio om kvelden.`,
        les("San Bartolo en 1962", "Rosalba til Camila, uten mikrofon.", `En nuestro pueblo había una iglesia, una escuela y una tienda. Nada más. Las calles eran de tierra y todo el mundo se conocía. No teníamos teléfono. Nuestra radio era grande y nueva, y los sábados venían los vecinos a escucharla. Papá la encendía, nadie hablaba y mi mamá servía café.

Yo siempre me sentaba en el suelo, muy cerca. Ernesto no podía estar quieto. Escuchaba de pie, daba vueltas o salía al patio a hablar con las gallinas. Decía que ellas entendían de fútbol.`, "<de tierra> av jord · <encender> slå på · <servir> servere · <quieto> i ro · <de pie> stående · <dar vueltas> gå rundt i ring"),
        Feil("Mange bøyer <había> i flertall: <Habían tres tiendas>. Det hører du av og til også fra folk som har spansk som morsmål.", "I skriftspråket heter det <Había tres tiendas>. Tingen som finnes, er ikke subjektet."),
        Tenk("Rosalba sier <los sábados venían los vecinos>. Kom de alle lørdager? Hvordan ville setningen vært om de kom én gang?", "Ja, det var en vane, og flertall av dagen viser det også. Én gang: <El sábado vinieron los vecinos.>"),
        Snakk("Fortell om da du var sju år: hvor du bodde, hva du likte, hva du var redd for, og hva du gjorde om sommeren. Bare imperfecto er lov. Den andre knipser hver gang det kommer noe annet.")
      ], oppg: [
        OS(1, "Skriv i imperfecto:", "yo (jugar) | tú (ser) | ella (comer) | nosotros (ir)", "jugaba | eras | comía | íbamos"),
        O(2, "Sett teksten i fortid: <Vivo en una casa vieja. Hay un jardín. Mi abuelo trabaja allí y yo lo veo desde la ventana.>", "<Vivía en una casa vieja. Había un jardín. Mi abuelo trabajaba allí y yo lo veía desde la ventana.>"),
        ON(3, "Skriv på spansk:", "Klokka var fire. | Det regnet. | Hun var tolv år gammel. | Vi pleide å spise hos bestemor om søndagene.", "Eran las cuatro. | Llovía. / Estaba lloviendo. | Tenía doce años. | Los domingos comíamos en casa de mi abuela. / Los domingos solíamos comer en casa de la abuela."),
        O(4, "Hvor mange ganger skjedde det? Forklar hva som viser det. a) <El lunes jugué al baloncesto.> b) <Los lunes jugaba al baloncesto.>", "a) Én gang: <el lunes> i entall og indefinido. b) Mange ganger, som en vane: <los lunes> i flertall og imperfecto."),
        W(5, "<Compara la vida de tus abuelos con tu vida. Usa el imperfecto y el presente.> (Sammenlign. Bruk minst åtte verb til sammen.)", "<Mis abuelos vivían en una granja y no tenían coche. Mi abuela iba a la escuela en esquís y tardaba una hora. Yo voy en autobús y tardo diez minutos, pero me quejo más. Ellos escribían cartas y esperaban semanas. Yo espero tres minutos y pienso que alguien está enfadado conmigo.>")
      ] },
      { navn: "Hvilken fortid?", ferd: ["es10-velgtid"], km: "KM12614 KM12613", antall: 1, inn: [
        `Se for deg et teater. **Imperfecto** bygger kulissene: huset, været, klokka, det folk holdt på med da teppet gikk opp. **Indefinido** er det som skjer på scenen og driver handlingen videre.`,
        { rad: [{ f: tid([[8, "Dormía.", "strek", 58], [40, "Sonó el teléfono.", "punkt", 0, 1]], { alt: "En lang strek som heter dormía, og et punkt midt på den som heter sonó el teléfono" }), t: "<Dormía cuando sonó el teléfono.> Jeg sov da telefonen ringte." }], t: "" },
        { tab: [["Imperfecto: slik var det", "Indefinido: det skjedde"], ["vane: <Iba al río.>", "én gang: <Fui al río.>"], ["pågikk: <Llovía.>", "begynte: <Empezó a llover.>"], ["beskrivelse: <Era alto.>", "hendelse: <Se cayó.>"], ["tilstand: <La radio no sonaba.>", "forandring: <La radio se calló.>"], ["ramme: <Eran las tres.>", "tellbart: <Sonó tres veces.>"]], t: "Les hver rad høyt og kjenn på forskjellen." },
        Regel("To spørsmål som avgjør", "Kan du sette inn **«pleide å» eller «holdt på å»**? Da er det imperfecto.\nKan du sette **«og så» foran**? Da er det indefinido."),
        Eks("Velg tid: «Yo (leer) en la cama cuando mi hermano (abrir) la puerta. (Llevar) un sombrero y (decir): “Soy detective.”»", "Holdt på å lese: bakgrunn. <Leía.>", "Og så åpnet han døra: hendelse. <Abrió.>", "Hatten har han på seg hele tida. Du beskriver ham: <Llevaba.>", "Og så sa han: <Dijo.>", "<Yo leía en la cama cuando mi hermano abrió la puerta. Llevaba un sombrero y dijo: «Soy detective».>"),
        `### Avgrenset tid gir indefinido

Mange lærer at noe som varte lenge, må stå i imperfecto. Det stemmer ikke. Sier du hvor lenge, ser du på hele tidsrommet utenfra, fra ende til ende: <Viví tres años en Lima. Esperamos dos horas.> Uten lengde er det bakgrunn: <Vivía en Lima cuando conocí a Ana.>

### Verb som skifter betydning

Noen få verb oversettes forskjellig i de to tidene. Det er logisk når du tenker «tilstand» og «det øyeblikket det skjedde».`,
        { tab: [["Verb", "Imperfecto", "Indefinido"], ["<conocer>", "<conocía>: kjente", "<conocí>: ble kjent med"], ["<saber>", "<sabía>: visste", "<supe>: fikk vite"], ["<poder>", "<podía>: kunne", "<pude>: klarte"], ["<querer>", "<no quería>: ville ikke", "<no quise>: nektet"], ["<tener>", "<tenía>: hadde", "<tuve>: fikk (en idé, et brev)"]] },
        `### To undertekster

Her er en setning fra opptakene og to forslag fra Jonas.`,
        les("Una frase", "Fra klippelista til Thiago.", `Cuando entré, la radio no sonaba.

#**Forslag 1:** «Da jeg kom inn, var radioen stille.»

#**Forslag 2:** «Da jeg kom inn, stilnet radioen.»`),
        `I forslag 1 er radioen allerede stille når døra går opp. I forslag 2 blir den stille i det samme. Da måtte det stått <Cuando entré, la radio se calló.> På spansk er det to helt forskjellige vitneutsagn. Forslag 2 anklager noen.`,
        Feil("Mange bruker imperfecto på alt som er lenge siden, fordi 1962 kjennes som «den gang da».", "Hvor lenge siden det er, spiller ingen rolle. <Colón llegó en 1492.> Det skjedde, og så var han der."),
        Tenk("<Cuando llegué, cenaron.> og <Cuando llegué, cenaban.> Hos hvem vil du helst være gjest?", "I den første ventet de med maten til du kom. I den andre var de i gang uten deg. De fleste foretrekker den første."),
        Snakk("Den ene lager kulisser: tre setninger i imperfecto om et sted, været og hva folk gjorde. Den andre lar noe skje: tre setninger i indefinido. Bytt. Fortsett til historien er ferdig, eller til den er blitt helt umulig.")
      ], oppg: [
        OS(1, "Kulisse (imperfecto) eller hendelse (indefinido)? Skriv K eller H.", "Hacía mucho frío. | Compré un gorro. | La tienda era pequeña. | De repente se abrió la puerta.", "a) K b) H c) K d) H"),
        OS(2, "Velg riktig form.", "(Eran / Fueron) las seis cuando (llegaba / llegó) el tren. | De niño siempre (tenía / tuve) miedo a los perros. | Ayer (veía / vi) a tu primo. | (Vivíamos / Vivimos) cinco años en Chile.", "Eran, llegó | tenía | vi | Vivimos"),
        O(3, "Fyll ut: <(Ser) domingo y no (haber) nadie en la calle. Yo (volver) a casa cuando (ver) un perro. No (llevar) collar. (Parar) y me (mirar).>", "<Era domingo y no había nadie en la calle. Yo volvía a casa cuando vi un perro. No llevaba collar. Paró y me miró.>"),
        O(4, "Oversett, og forklar forskjellen: a) <Sabía que Ana estaba en Quito.> b) <Supe que Ana estaba en Quito.>", "a) Jeg visste at Ana var i Quito. Jeg hadde kunnskapen. b) Jeg fikk vite at Ana var i Quito. Det er øyeblikket da jeg fikk den."),
        W(5, "<Escribe el principio de una historia de miedo en unas 80 palabras. Primero el lugar y el tiempo, después lo que pasó.> Strek under alle verbene i imperfecto.", "<Era una noche de noviembre y nevaba. Yo estaba sola en casa y leía. Mi gato dormía a mi lado. No había luz en la calle. A las once oí un ruido en la cocina. El gato abrió un ojo. Me levanté y bajé la escalera muy despacio. La puerta de la nevera estaba abierta. Entonces alguien dijo: «¿No tenemos mantequilla?». Era mi padre.> I imperfecto: <era, nevaba, estaba, leía, dormía, había, estaba, era>. («<Tenemos>» i spørsmålet er nåtid.)")
      ] },
      { navn: "Perfecto", ferd: ["es10-perfecto"], km: "KM12614 KM12611", antall: 1, inn: [
        `<He comido> er «jeg har spist». **Perfecto** er bygd akkurat som på norsk, med et hjelpeverb og et partisipp, og den er den letteste av de tre. Det vanskelige er å vite hvor i verden du er.`,
        { tab: [["", "<haber>", "partisipp", "Betyr"], ["<yo>", "<he>", "<grabado>", "jeg har tatt opp"], ["<tú>", "<has>", "<comido>", "du har spist"], ["<él, ella>", "<ha>", "<salido>", "hun har gått ut"], ["<nosotros>", "<hemos>", "<hablado>", "vi har snakket"], ["<vosotros>", "<habéis>", "<leído>", "dere har lest"], ["<ellos, ellas>", "<han>", "<vivido>", "de har bodd"]], t: "<-ar> gir <-ado>. <-er> og <-ir> gir <-ido>. Partisippet bøyes ikke etter person eller kjønn." },
        `### De uregelrette partisippene

Det er bare en håndfull, men de er i bruk hele tida.`,
        { tab: [["Verb", "Partisipp", "Verb", "Partisipp"], ["<hacer>", "<hecho>", "<abrir>", "<abierto>"], ["<ver>", "<visto>", "<romper>", "<roto>"], ["<decir>", "<dicho>", "<volver>", "<vuelto>"], ["<escribir>", "<escrito>", "<morir>", "<muerto>"], ["<poner>", "<puesto>", "<descubrir>", "<descubierto>"]] },
        `### Ingenting imellom

På norsk kan du si «jeg har aldri sett den». På spansk er <he visto> limt sammen. <Nunca, ya, todavía no> og de små pronomenene må stå utenfor: <Nunca la he visto. Ya he comido. Todavía no han llegado.>

### Når bruker man den?

I det meste av Spania brukes perfecto om det som har skjedd i et tidsrom som ikke er over: <hoy, esta mañana, esta semana, este año>, og om erfaringer: <¿Has estado en Perú?> Er tidsrommet over, tar man indefinido: <ayer, la semana pasada, en 2020>.

I store deler av Latin-Amerika, og i Galicia og Asturias, holder folk seg til indefinido også om det som skjedde i dag. Lucía sier <Hoy he desayunado tarde.> Camila sier <Hoy desayuné tarde.> De mener det samme, og ingen av dem har gjort feil.`,
        Sam([["Lucía", "¿Ya has hablado con tu tío?"], ["Camila", "No. Lo llamé hoy, pero no contestó. ¿Y tú, Thiago?"], ["Thiago", "Yo ya edité el primer episodio."], ["Lucía", "¡Qué bien! Esta semana no he hecho nada."], ["Camila", "Lucía, hiciste la introducción ayer."], ["Lucía", "Es verdad. La hice y ya la he olvidado."]], ["Har du snakket med onkelen din ennå?", "Nei. Jeg ringte ham i dag, men han svarte ikke. Og du, Thiago?", "Jeg har alt klippet første episode.", "Så bra! Denne uka har jeg ikke gjort noe.", "Lucía, du laget innledningen i går.", "Det er sant. Jeg laget den og har alt glemt den."], "Samme ting, sagt på to måter. Finn verbene i <perfecto> og i <indefinido>."),
        Eks("Skriv på spansk, slik man sier det i Spania: «Jeg har aldri lest den boka, men i går så jeg filmen.»", "«Har lest» er en erfaring uten bestemt tidspunkt: <he leído>.", "«Aldri» må stå utenfor: <Nunca he leído ese libro>.", "«I går» er et avsluttet tidspunkt: indefinido, <ayer vi la película>.", "<Nunca he leído ese libro, pero ayer vi la película.>"),
        Feil("Mange skriver <Ayer he comido tarde>, fordi «jeg har spist» høres riktig ut på norsk.", "Heller ikke på norsk sier du «i går har jeg spist sent». Ta samme øre med til spansken: <Ayer comí tarde.>"),
        Regel("Velger du feil variant?", "Nei. På eksamen kan du velge **enten** spansk eller latinamerikansk bruk. Hold deg til den ene. Til <ayer> hører indefinido overalt."),
        Tenk("Hvorfor er det riktig å si <Hoy ha llovido> i Madrid, men ikke <Ayer ha llovido>?", "<Hoy> er ikke over ennå, så det henger sammen med nå. <Ayer> er avsluttet, og da brukes indefinido: <Ayer llovió.>"),
        Snakk("Si fem ting du har gjort, og én du ikke har gjort: <He comido insectos. He dormido en un aeropuerto …> Den andre skal finne løgnen ved å spørre: <¿Cuándo? ¿Con quién? ¿Dónde?> Svarene må være i indefinido.")
      ], oppg: [
        OS(1, "Skriv partisippet:", "hablar | comer | hacer | ver | escribir", "hablado | comido | hecho | visto | escrito"),
        OS(2, "Sett inn perfecto:", "Hoy (yo, escribir) tres mensajes. | ¿(Vosotros, ver) mis llaves? | Mi hermano (romper) el vaso. | Todavía no (nosotros, abrir) la carta.", "he escrito | Habéis visto | ha roto | hemos abierto"),
        O(3, "Perfecto eller indefinido, slik man sier det i Spania? a) <Anoche (yo, dormir) mal.> b) <Esta mañana (yo, levantarse) tarde.> c) <En 2019 (nosotros, viajar) a Cuba.> d) <¿(Tú, estar) alguna vez en Cuba?>", "a) <dormí> b) <me he levantado> c) <viajamos> d) <Has estado>\n\nb) <Me levanté> er like riktig i det meste av Latin-Amerika."),
        O(4, "Rett tre feil: <He nunca comido pulpo. Ayer hemos hecho una tortilla y mi hermana ha escribido la receta.>", "<Nunca he comido pulpo. Ayer hicimos una tortilla y mi hermana ha escrito la receta.> (<Escribió la receta> går også bra, og passer best når det var i går.)"),
        W(5, "<Escribe una lista: diez cosas que ya has hecho este año y tres que todavía no has hecho.> Bruk minst fire uregelrette partisipp.", "<Este año he leído dos libros, he visto muchas series, he roto una ventana, he escrito una canción mala, he puesto la lavadora once veces, he hecho un viaje, he aprendido a nadar, he perdido un paraguas, he dicho «mañana» demasiado y he vuelto a tocar el piano. Todavía no he abierto el libro de física, no he ido al dentista y no he ordenado mi cuarto.>")
      ] },
      { navn: "Ernestos versjon", km: "KM12609 KM12612 KM12614", inn: [
        `Ernesto er pensjonert bussjåfør og bor i Medellín. Han ringte inn sitt opptak, og forlangte å få vite hva søsteren hadde sagt. Camila svarte at det kunne hun ikke røpe. «Da vet jeg det allerede», sa han.`,
        ...Grab("Grabación 2", "Ernesto", "2:05", "Opptak på telefon fra Medellín, en tirsdag kveld.", `Yo tenía trece años y mi hermana once. Era domingo. Papá y mamá no estaban. Hacía un sol precioso y yo estaba en el patio con las gallinas. No podía escuchar sentado, estaba demasiado nervioso. La ventana de la cocina estaba abierta y oía la radio perfectamente.

Perdíamos tres a cero. Yo les explicaba el partido a las gallinas cuando, de repente, la radio se calló. En medio de una frase. Esperé un poco. Nada. Entré en la cocina.

Cuando entré, la radio no sonaba. Rosalba estaba delante, muy cerca, con la cara roja. El sol entraba por la ventana y yo veía muy bien el reloj: eran las dos y doce. Le grité: «¿Qué hiciste?». Ella no contestó. Salió corriendo a la calle. La gente inocente no corre.

Yo intenté arreglarla. Toda la tarde estuve allí, encendiendo y apagando. No funcionaba. Rosalba siempre dice que fui yo. Yo no digo nada, pero yo sé lo que vi.`, "<precioso> nydelig · <en medio de> midt i · <delante> foran · <inocente> uskyldig · <arreglar> reparere · <encendiendo y apagando> skrudde på og av · <lo que vi> det jeg så"),
        `Ernesto bygger kulissene grundig, og nå kan du lese dem. Skill dem ut: Alt som står i imperfecto, er ting som **allerede var slik** da noe skjedde. <La radio no sonaba.> <Rosalba estaba delante.> <Eran las dos y doce.> Alt i indefinido er ting han mener **skjedde**, i den rekkefølgen han forteller dem.

Legg de to opptakene ved siden av hverandre. Sett ett spørsmålstegn der de er uenige, og to der de er *enige*. Det siste er ofte det merkeligste.

Når to mennesker sier forskjellige ting, trenger du flere ord enn «løgn». <Mentir> er å lyve, og da vet man at det er feil. <Equivocarse> er å ta feil. <Acordarse mal> er å huske galt, og <exagerar> er å overdrive. Skriv ved hver uenighet i protokollen hvilket av de fire du tror det er, men bruk blyant.`,
        { tab: [["", "Rosalba", "Ernesto"], ["<El tiempo>", "<Empezó a llover.>", "<Hacía un sol precioso.>"], ["<La hora>", "<las dos y doce>", "<las dos y doce>"], ["<Al entrar>", "<Vi a Ernesto con la mano en el botón.>", "<Rosalba estaba delante.>"], ["<La radio>", "<se calló>", "<se calló>"]], t: "Begynnelsen på en protokoll. Lag resten selv." },
        `### Å gjengi det andre sier

Et vitne sier ikke hva som skjedde. Det sier hva det *mener* skjedde, og den forskjellen må høres når du forteller videre. Spansk har enkle ord for det:`,
        { tab: [["Spansk", "Norsk"], ["<Según Ernesto, …>", "Ifølge Ernesto …"], ["<Ernesto dice que …>", "Ernesto sier at …"], ["<Dijo que hacía sol.>", "Han sa at det var sol."], ["<Preguntó si …>", "Han spurte om …"], ["<Cree que … / Está seguro de que …>", "Han tror at … / Han er sikker på at …"]], t: "<Que> kan aldri sløyfes, og <si> betyr her «om»." },
        `Etter <dice que> står verbet i den tida vitnet brukte. Etter <dijo que> blir nåtid til imperfecto, omtrent som på norsk: «Jeg er nervøs» blir <Dijo que estaba nervioso>. Personen må også snus. <No contesté> i munnen til Rosalba blir <Dice que no contestó> hos deg.

De samme ordene er gull verdt på eksamen. <Según el texto> viser at du har lest, og at påstanden ikke er din.`,
        Eks("Gjengi replikken på to måter: «Estoy cansado y no quiero hablar», dice Ernesto.", "Nå: <Ernesto dice que está cansado y que no quiere hablar.> Bare personen er snudd.", "Etterpå: <Ernesto dijo que estaba cansado y que no quería hablar.> Nåtid har blitt imperfecto.", "Legg merke til at <que> gjentas foran den andre setningen."),
        Tenk("Ernesto sier <de repente, la radio se calló. En medio de una frase.> Hvor var han da, og hva så han?", "Han var i bakgården og så ingenting av det som foregikk på kjøkkenet. Han hørte det bare, gjennom vinduet."),
        Snakk("Spill intervjuet. Den ene er Camila og stiller fem spørsmål. Den andre er Ernesto og svarer uten å se i boka. Bruk <¿Dónde estabas cuando …?>, <¿Qué hacías?>, <¿Qué viste?> og <¿Qué hiciste después?>")
      ], oppg: [
        O(1, "<Contesta en español:>\n a) <¿Cuántos años tenía Ernesto?> b) <¿Dónde estaba?> c) <¿Qué tiempo hacía?>", "a) <Tenía trece años.> b) <Estaba en el patio (con las gallinas).> c) <Hacía sol.>"),
        O(2, "Finn fem verb i imperfecto og fem i indefinido i opptaket til Ernesto.", "Imperfecto, for eksempel: <tenía, era, estaba, oía, entraba>. Indefinido: <se calló, esperé, entré, grité, salió>. Også <contestó, intenté, estuve, fui> og <vi>."),
        O(2, "Gjengi med <dice que>: a) «Tengo trece años.» b) «Oí la radio desde el patio.» c) «No he tocado nada.»", "a) <Dice que tiene trece años.> b) <Dice que oyó la radio desde el patio.> c) <Dice que no ha tocado nada.>"),
        O(4, "Gjengi samtalen med <dijo que> og <preguntó si>: <Camila: «¿Estás nervioso?» Ernesto: «No, pero no quiero hablar de mi hermana.»>", "<Camila preguntó si estaba nervioso. Ernesto dijo que no, pero que no quería hablar de su hermana.>"),
        O(3, "Ernesto roper <¿Qué hiciste?> Hva ville en gutt i Madrid trolig ha ropt, og hvorfor?", "<¿Qué has hecho?> I Spania brukes perfecto om det som nettopp har skjedd, og resultatet står rett foran ham. Ernesto er fra Colombia, der indefinido er vanligst også da."),
        O(4, "Skriv tre ting de to versjonene er enige om, og tre de er uenige om. Bruk spanske sitater.", "Enige, for eksempel: Det var søndag. Foreldrene var borte. Radioen ble stille da det sto 3–0. Rosalba løp ut. Klokka viste <las dos y doce>. Uenige: hvem som sto ved radioen, hvordan været var, og hvem som gjorde det: <Fue Ernesto> mot <Rosalba estaba delante>."),
        W(5, "Skriv en tredje versjon, fra en av hønene. <Unas 80 palabras. Usa los dos pasados.> (Bruk begge fortidene.)", "<Yo estaba en el patio y buscaba comida. El niño hablaba y hablaba. No me interesaba el fútbol. La radio sonaba muy alta y las otras gallinas estaban nerviosas. De repente hubo silencio. ¡Qué paz! El niño se fue y no volvió. Más tarde empezó a llover y nos metimos en casa. Aquel día nadie recogió los huevos. Fue un buen domingo.>"),
        O(3, "**Test deg selv.** a) <Yo (dormir) cuando (llegar) tú.> b) <Todos los veranos (ir, nosotros) a la playa.> c) <Hoy (hacer, yo) la cama.> (Spania) d) <(Vivir, ella) dos años en Quito.> e) <¿Qué hora (ser)?>", "a) <dormía, llegaste> b) <íbamos> c) <he hecho> d) <Vivió> e) <era>")
      ] }
    ],
    sam: ["Jeg kan bøye alle verb i <imperfecto>, også de tre uregelrette.", "Jeg kan fortelle om vaner, vær, alder og hva som pågikk.", "Jeg kan forklare hvorfor en setning skal ha <imperfecto> eller <indefinido>.", "Jeg vet at <conocí> og <conocía> ikke betyr det samme.", "Jeg kan si hva jeg har gjort, og vet når <perfecto> brukes i Spania og i Latin-Amerika.", "Jeg kan gjengi det noen sier, med <según>, <dice que> og <dijo que>.", "Jeg kan lese to vitner opp mot hverandre."]
  }]);
}];
