/* Spansk 11, kapittel 1: Inn igjen i spansken (uke 1, 29. juni til 5. juli, og mandag 6. juli) */
BOKER["spansk-11"].mer = [...(BOKER["spansk-11"].mer || []), () => {
  const V = BOKER["spansk-11"].verktoy(), { ut, q, gloser, boy, Sam, nota, oppslag, tid, les, O, OS, ON, W, Feil, Regel, Tenk, Snakk, Visste, Gjor, Eks, B } = V;
  // Huset i snitt
  const rom = (x, y, b, h, t, f = "#f6ecd6") => `<rect x="${x}" y="${y}" width="${b}" height="${h}" fill="${f}" stroke="#6b5a45" stroke-width="3"/><text x="${x + b / 2}" y="${y + h - 14}" font-size="18" text-anchor="middle" fill="#2b241b">${t}</text>`, vindu = (x, y) => `<rect x="${x}" y="${y}" width="26" height="34" fill="#a9cfe0" stroke="#6b5a45" stroke-width="2.5"/><path d="M${x + 13} ${y}v34M${x} ${y + 17}h26" stroke="#6b5a45" stroke-width="2"/>`;
  const hus = F.svg(640, 452, `<rect width="640" height="452" fill="#e6eef0"/><rect y="414" width="640" height="38" fill="#b9a98b"/><path d="M14 74L214 16L414 74Z" fill="#b5613b" stroke="#6b5a45" stroke-width="3"/>${rom(24, 74, 130, 110, "habitaciones")}${rom(154, 74, 120, 110, "escalera", "#eadcbf")}${rom(274, 74, 130, 110, "habitaciones")}${rom(24, 184, 130, 110, "habitaciones")}${rom(154, 184, 120, 110, "")}${rom(274, 184, 130, 110, "sala común")}${rom(24, 294, 130, 120, "portería", "#f3dcae")}${rom(154, 294, 120, 120, "entrada", "#eadcbf")}${rom(274, 294, 130, 120, "cocina", "#f3dcae")}${vindu(50, 98)}${vindu(100, 98)}${vindu(300, 98)}${vindu(350, 98)}${vindu(50, 208)}${vindu(100, 208)}${vindu(300, 208)}${vindu(350, 208)}<path d="M166 284h22v-16h22v-16h22v-16h22v-16h12M166 150h22v-12h22v-12h22v-12h22v-12h12" fill="none" stroke="#8a6b45" stroke-width="5"/><rect x="176" y="312" width="76" height="44" fill="#b98a57" stroke="#6b4a26" stroke-width="3"/><rect x="186" y="319" width="18" height="22" fill="#fdf8e6"/><rect x="214" y="322" width="26" height="18" fill="#fdf8e6"/><rect x="44" y="314" width="60" height="44" fill="#a9cfe0" stroke="#6b5a45" stroke-width="2.5"/><path d="M40 360h74" stroke="#6b5a45" stroke-width="5"/><path d="M124 318c10-6 20 2 16 12v36" fill="none" stroke="#33424f" stroke-width="4" stroke-linecap="round"/><rect x="292" y="330" width="36" height="42" fill="#8d979c" stroke="#4a5357" stroke-width="2.5"/><rect x="340" y="344" width="48" height="28" fill="#c9a06c" stroke="#6b5a45" stroke-width="2.5"/><path d="M404 340H626V414H404" fill="#d9c9a5" stroke="#6b5a45" stroke-width="3"/><path d="M512 410V268" stroke="#7a5f43" stroke-width="15"/><path d="M512 306l-50-40M512 292l46-44" stroke="#7a5f43" stroke-width="9"/><ellipse cx="508" cy="206" rx="98" ry="72" fill="#6f9a52"/>${V.blad(452, 200, .62, -20)}${V.blad(512, 172, .7, 5)}${V.blad(566, 204, .62, 24)}${V.blad(506, 240, .6, -6, "#426b30")}<text x="588" y="400" font-size="18" text-anchor="middle" fill="#2b241b">patio</text><text x="508" y="118" font-size="18" text-anchor="middle" fill="#2b241b">la higuera</text>`, { alt: "Huset i snitt: i første etasje portnerlosje, inngang med oppslagstavle og kjøkken, over det rom og fellesstue, og utenfor en gård med et fikentre", maks: 640 });
  return ut([{
    navn: "Inn igjen i spansken", laer: ["å bruke nåtid riktig, også de uregelrette verbene", "å velge mellom de tre fortidene i samme historie", "å plassere småordene, og å bruke gustar-familien, por og para", "å lese setninger høyt med riktig trykk og melodi"],
    inn: [`Søndag 28. juni 2026 kommer tjueto ungdommer og studenter til et gammelt hus i Salamanca. De skal være der i sju uker, til fredag 14. august. Noen kjenner hverandre fra skjermen. Ingen har delt bad før.

Huset heter Residencia La Higuera etter fikentreet i gården. Det har tre etasjer, én kjøkkentrakter og altfor mange meninger om når den skal slås av.

Du har ikke hatt spansk på en stund, og det er helt normalt at det sitter langt inne. Dette kapitlet henter fram det du kan fra før, og rydder i det. Les i et tempo der du skjønner hva setningene gjør, ikke bare hva ordene betyr.`, { f: hus, t: "Residencia La Higuera i snitt. Oppslagstavla henger i inngangen, der alle går forbi." }],
    del: [
      { navn: "Nåtid i bruk", ferd: ["es11-start"], km: "KM12619 KM12623", antall: 1, inn: [
        gloser("huset"),
        les("Correo a la abuela Carmen", "Mateo Hernández, Ciudad de México. Skrevet på senga søndag 28. juni, kl. 23.10.", `Querida abuela: Ya estoy en Salamanca y estoy bien. Sí, como.

La residencia se llama La Higuera porque hay una higuera en el patio. Es una casa vieja, con una puerta enorme que se cierra a medianoche y se abre a las siete. Somos veintidós. Comparto cuarto con Jonas, un noruego altísimo que piensa cada palabra antes de decirla. Ronca en un idioma universal.

En el cuarto de enfrente viven Lucía, que es de Sevilla y habla por cuatro, y Amina, que es de Oslo y lo apunta todo en una libreta. Camila viene de Bogotá y nos trata de usted a casi todos, aunque nos conocemos desde hace dos años. Thiago es de Buenos Aires, tiene un balón y no encuentra con quién jugar. Irene vive en Noruega, pero su mamá es chilena.

También hay gente mayor, de veintiuno o veintitrés. Ixchel es de Guatemala y estudia lingüística. Beltrán viene de Guinea Ecuatorial, en África, y quiere ser médico. Yanira es puertorriqueña y sabe todo sobre las ranas.`, "<se cierra> stenges · <compartir> dele · <roncar> snorke · <apuntar> skrive ned · <la libreta> notatboka · <tratar de usted> si De til · <la rana> frosken"),
        les("Correo a la abuela Carmen (sigue)", "", `La directora se llama Nuria y sonríe mucho. La cocinera, Amparo, no sonríe, pero sus lentejas son casi como las tuyas. (Casi.)

En la portería está don Eusebio. Lleva un paraguas en la mano, y no hay ni una nube en el cielo. Hay que hablarle fuerte, dicen todos. Yo le grito «¡Buenas noches!» y él contesta que sí, que lo son.

¿Cómo están ustedes? ¿Sigue el perro de la vecina durmiendo en nuestro sillón? Dale un beso a mi mamá y dile que traigo suficientes calcetines. Te quiere, Mateo.`, "<la lenteja> linsen · <ni una nube> ikke en eneste sky · <gritar> rope · <el sillón> lenestolen · <el calcetín> sokken"),
        `Alt her står i nåtid (<presente>), og likevel får du både bakgrunn, nåtid og litt framtid. Nåtid er arbeidshesten i spansk. Endelsen sier hvem det gjelder, og derfor kan du kutte <yo> og <tú>. Du tar dem med når du vil sette noen opp mot hverandre: <Yo cocino, tú friegas.> Jeg lager mat, du vasker opp.`,
        boy(["hablar", "comer", "vivir", "querer", "poder"], "presente", "De to siste er støvelverb: vokalen skifter overalt unntatt i <nosotros> og <vosotros>."),
        `### Tre måter å si «du» på

I dette huset er <tú> bare én av tre. Thiago fra Buenos Aires og Ixchel fra Guatemala sier <vos> til venner. Camila fra Bogotá sier ofte <usted>, også til folk hun liker.`,
        { tab: [["Hvem", "Til en venn", "Du har, du er, du kan"], ["Mateo, Lucía, Yanira", "<tú>", "<tienes, eres, puedes>"], ["Thiago, Ixchel", "<vos>", "<tenés, sos, podés>"], ["Camila", "<usted> eller <tú>", "<tiene, es, puede>"]], t: "<Vos> får trykk på siste stavelse, og vokalen skifter ikke. Det holder å kjenne den igjen." },
        Sam([["Thiago", "¿Vos también decís «vos»?"], ["Ixchel", "Claro. ¿Creés que lo inventaron ustedes?"], ["Thiago", "Pensaba que sí."], ["Ixchel", "Media Centroamérica lo usa. ¿Tenés carro?"], ["Thiago", "¿Carro? ¿Como en el supermercado?"], ["Ixchel", "Un auto, vos."]], ["Sier du også «vos»?", "Selvsagt. Tror du det var dere som fant det opp?", "Jeg trodde det.", "Halve Mellom-Amerika bruker det. Har du bil?", "«Carro»? Som i supermarkedet?", "En bil, vet du."], "To som begge sier <vos>, og som likevel ikke har samme ord for bil."),
        `### Hvorfor skifter vokalen?

Se på <querer>. Når trykket ligger på stammen, sprekker <e> til <ie>: <qu**ie**ro>. I <queremos> har trykket flyttet seg til endelsen, og da får stammen være i fred. Det samme skjer i <dormir> (<d**ue**rmo, dormimos>) og <pedir> (<p**i**do, pedimos>). Du trenger ikke lære seks former utenat. Du trenger én form og regelen.

### De som bare er rare i yo

Andre verb oppfører seg pent helt til du skal snakke om deg selv. De kommer i tre hauger.`,
        { tab: [["Slutter på", "Verb"], ["<-go>", "<tengo, vengo, pongo, salgo, hago, digo, traigo>"], ["<-zco>", "<conozco, parezco, conduzco, traduzco>"], ["helt egne", "<soy, estoy, voy, doy, sé, veo>"]], t: "Lær yo-formen godt. I kapittel 3 bygger du konjunktiven på den." },
        `### Tre ord for «er»

Mateo bruker alle tre i løpet av noen linjer. Spør deg hva setningen egentlig forteller.

- **Hva eller hvem?** <Ser>: <Es una casa vieja. Somos veintidós. Ixchel es de Guatemala.>
- **Hvor, eller hvordan akkurat nå?** <Estar>: <Ya estoy en Salamanca y estoy bien.>
- **Finnes det?** <Hay>: <Hay una higuera en el patio.>

Den siste er den norske elever oftest bommer på, fordi norsk sier «det er» om alt mulig. Kan du bytte «det er» med «det finnes», skal du ha <hay>. Etter <hay> kommer <un>, <una>, et tall eller ingenting, men aldri <el> eller <la>.`,
        Regel("Noe som fortsatt varer", "Norsk: «Jeg **har bodd** her i to år.» Spansk: <**Vivo** aquí desde hace dos años> eller <**Llevo** dos años aquí>. Du bor der jo fremdeles, så spansk bruker nåtid."),
        Eks("Hvordan sier du «Det er fire bad i huset, men det er alltid noen på badet»?", "Første «det er» betyr at de finnes: <Hay cuatro baños en la casa>.", "Andre «det er» handler om at noen finnes der: <siempre hay alguien>.", "Motsetningen bindes med <pero>.", "<Hay cuatro baños en la casa, pero siempre hay alguien en el baño.>"),
        Feil("Mange skriver <En el patio está una higuera> eller <Hay la cocina a la derecha>.", "Nevner du noe for første gang, er det <hay una>: <En el patio hay una higuera.> Er det noe bestemt du skal plassere, er det <estar>: <La cocina está a la derecha.>"),
        Visste("Ordet <higo> (fiken) kommer fra det latinske *ficus*. Treet heter <la higuera>. Frukttrær ender ofte på <-o> og frukten på <-a>: <el manzano, la manzana; el naranjo, la naranja>. Fikentreet er et av de få som gjør det motsatte."),
        Tenk("Mateo skriver <Hay que hablarle fuerte, dicen todos>. Hva er forskjellen på <dicen todos> og <creo>, når du skal stole på en opplysning?", "<Creo> er hans egen mening. <Dicen todos> betyr at han gjengir noe han har hørt. Han har altså ikke sjekket det selv. Den lille forskjellen er verdt å merke seg i alle tekster."),
        Snakk("Fortell om et sted der du bor eller har bodd, i ett minutt uten stans. Bruk minst to av hver: <es, está, hay>. Den som hører på, tegner det du sier. Passer tegningen?")
      ], oppg: [
        OS(1, "Sett inn <es>, <está> eller <hay>.", "La casa ___ muy vieja. | En la entrada ___ un tablón. | Nuria ___ en su despacho. | ¿___ leche en la nevera?", "es | hay | está | Hay"),
        OS(2, "Skriv yo-formen og nosotros-formen.", "traer | dormir | conocer | pedir", "traigo, traemos | duermo, dormimos | conozco, conocemos | pido, pedimos"),
        OS(2, "<Contesta con frases completas, según el correo de Mateo:>", "¿A qué hora se cierra la puerta? | ¿De dónde es Beltrán? | ¿Quién lo apunta todo? | ¿Por qué la casa se llama La Higuera?", "Se cierra a medianoche. | Es de Guinea Ecuatorial. | Amina (lo apunta todo en una libreta). | Porque hay una higuera en el patio."),
        ON(3, "Skriv på spansk:", "Jeg har bodd i Oslo i tre år. | Det er to kjøkken, men de er små. | Kjenner du Ixchel? | Hvor lenge har du lært spansk?", "Vivo en Oslo desde hace tres años. / Llevo tres años en Oslo. | Hay dos cocinas, pero son pequeñas. | ¿Conoces a Ixchel? | ¿Desde cuándo estudias español? / ¿Cuánto tiempo llevas estudiando español?"),
        O(4, "Mateo skriver <Comparto cuarto con Jonas> uten <yo>, men <Yo le grito> med <yo>. Hvorfor tar han det med akkurat der?", "Fordi han setter seg selv opp mot en annen: <Yo le grito … y él contesta …> Når to personer stilles mot hverandre, kommer <yo> og <él> fram."),
        W(5, "<Escribe un correo (unas 100 palabras) desde un lugar nuevo. Presenta a cuatro personas, cada una con un detalle que nadie más tiene.>", "<Hola, tía: Estoy en el albergue de la montaña y todavía tengo todos los dedos. Somos ocho. Comparto habitación con Nora, que es de Tromsø y dice que aquí hace calor. Hay un chico, Elías, que lleva una brújula al cuello y se pierde cada día. La guía se llama Berit, tiene setenta años y anda más rápido que nosotros. El cocinero es danés y pone curry en todo, también en el arroz con leche. No hay cobertura, así que te escribo desde la única piedra donde funciona el móvil. Estoy contenta y tengo hambre. Un abrazo, Ida.>")
      ] },
      { navn: "De tre fortidene", ferd: ["es11-fortid"], km: "KM12620 KM12623", antall: 1, inn: [
        gloser("fortelle"),
        les("Diario de Jonas: la llegada", "Jonas skriver dagbok på spansk fordi Nuria ba alle om det. Hun har rettet rettskrivingen.", `**Domingo, 28 de junio.** Llegué el último. El avión salió tarde, perdí el autobús de las tres y, cuando por fin estaba en Salamanca, no encontraba la calle. Hacía treinta y seis grados. Yo llevaba un jersey, porque en Oslo llovía.

La puerta estaba cerrada y no había timbre. Llamé con la mano, muy bajito, porque me daba vergüenza. Nada más tocar la puerta, se abrió. Supongo que me vieron por la ventana. Era el portero, un señor mayor con un periódico debajo del brazo. Me dijo que los domingos no trabajaba, pero que ese día había venido por nosotros. Estaba haciendo un crucigrama.

Luego apareció una chica sevillana y me gritó: «¡Háblale más alto, que está sordo!». Era Lucía. En la pantalla parecía más pequeña.`, "<el jersey> genseren · <el timbre> ringeklokka · <muy bajito> veldig lavt · <me daba vergüenza> jeg var flau · <nada más tocar> straks jeg rørte ved · <el crucigrama> kryssordet · <sordo> døv, tunghørt"),
        les("Diario de Jonas: el partido", "", `**Domingo, 5 de julio.** Primera semana. He aprendido cuarenta palabras y he olvidado veinte. He comido lentejas tres veces.

Esta noche hemos visto el partido en la sala común: Noruega contra Brasil, octavos de final. Éramos dos noruegos contra toda la casa. Beltrán iba con Brasil, Ixchel iba con quien perdía, y Mateo estaba nervioso, porque unas horas después jugaba México.

No pasó nada durante más de una hora. Yo mordía un cojín. Entonces Noruega marcó, y después marcó otra vez. Cuando Brasil metió su gol, de penalti, ya era tarde. Ganamos dos a uno. Amina gritó tanto que bajó la directora en pijama.

No he dormido. No me importa.`, "<los octavos de final> åttendedelsfinalen · <ir con> heie på · <morder> bite · <el cojín> puta · <marcar, meter un gol> score mål · <el penalti> straffesparket"),
        `Les den andre teksten en gang til, og legg merke til hvordan verbene skifter oppgave. <Éramos dos noruegos>, <Beltrán iba con Brasil>, <Yo mordía un cojín>: scenen er satt, og ingenting har hendt. Så kommer <marcó>, og historien rører på seg.`,
        { f: tid([[8, "éramos, iba, mordía", "strek", 62], [56, "marcó", "punkt", 0, 1]], { lapp: "ahora" }), t: "<Imperfecto> er kulissene. <Indefinido> er det som skjer i dem." },
        { tab: [["Tid", "Spørsmål", "Fra dagboka"], ["<indefinido>", "Hva skjedde?", "<Llegué el último.>"], ["<imperfecto>", "Hvordan var det?", "<Hacía treinta y seis grados.>"], ["<perfecto>", "Hva har hendt til nå?", "<He aprendido cuarenta palabras.>"]] },
        boy(["llegar", "perder", "salir", "ser", "ir"], "indefinido", "<Ser> og <ir> er like i <indefinido>. Sammenhengen avgjør: <Fue a casa> eller <Fue un error>."),
        `### De sterke verbene

De uregelrette i <indefinido> får ny stamme, men deler endelser: <-e, -iste, -o, -imos, -isteis, -ieron>. De har aldri aksent. Lær stammen, og du har alle seks.`,
        { tab: [["Verb", "Stamme", "Han/hun", "De"], ["<tener>", "<tuv->", "<tuvo>", "<tuvieron>"], ["<estar>", "<estuv->", "<estuvo>", "<estuvieron>"], ["<hacer>", "<hic->", "<hizo>", "<hicieron>"], ["<poder>", "<pud->", "<pudo>", "<pudieron>"], ["<poner>", "<pus->", "<puso>", "<pusieron>"], ["<venir>", "<vin->", "<vino>", "<vinieron>"], ["<decir>", "<dij->", "<dijo>", "<dijeron>"], ["<traer>", "<traj->", "<trajo>", "<trajeron>"]], t: "Er stammen på <-j->, forsvinner i-en i flertall: <dijeron, trajeron>." },
        `### Spania og Latin-Amerika

Jonas skriver <esta noche hemos visto>, fordi kvelden ikke er slutt. Slik gjør de fleste i Spania. Mateo ville skrevet <esta noche vimos>, og det gjør han med like stor rett. Lærer du <perfecto> i Spania, blir du forstått i Mexico, og omvendt.

### Verb som skifter betydning

<Conocía a Lucía> betyr at han kjente henne. <Conocí a Lucía> betyr at han ble kjent med henne. <Sabía> er «visste», <supe> er «fikk vite». <No quería> er «ville ikke», mens <no quiso> er «nektet». Forskjellen er ikke tilfeldig. <Imperfecto> er en tilstand som var der, og <indefinido> er øyeblikket da den begynte eller tok slutt.`,
        Eks("Sett verbene i riktig tid: <(Ser) las doce, todos (dormir) y de repente (sonar) el teléfono.>", "Klokka er bakgrunn: <Eran las doce>.", "At folk sov, pågikk fra før: <todos dormían>.", "<De repente> varsler noe nytt: <sonó>.", "<Eran las doce, todos dormían y de repente sonó el teléfono.>"),
        Feil("Mange skriver <Fue las doce> eller <Estaba tres veces en Madrid>.", "Klokka i fortid er alltid <imperfecto>: <Eran las doce.> Har du telt hvor mange ganger, er det avsluttede hendelser: <Estuve tres veces en Madrid.>"),
        Gjor("Strek under alle verbene i de to dagboktekstene, med én farge for hver tid. Se så bare på <indefinido>-ordene, og les dem i rekkefølge. Da har du handlingen. Det som er igjen, er stemningen.", "Skill handling fra kulisser"),
        Tenk("Jonas skriver <En la pantalla parecía más pequeña>. Hvorfor ikke <pareció>?", "Han beskriver hvordan hun virket over tid, hver gang de snakket på skjerm. Det er en tilstand i bakgrunnen, og da blir det <imperfecto>. <Pareció> ville handlet om ett bestemt øyeblikk.")
      ], oppg: [
        OS(1, "Hvilken tid er det: <indefinido>, <imperfecto> eller <perfecto>?", "llovía | perdí | hemos visto | estuvo | éramos", "#<imperfecto> | #<indefinido> | #<perfecto> | #<indefinido> | #<imperfecto>"),
        OS(2, "Skriv i <indefinido>.", "yo, llegar | ellos, decir | nosotros, hacer | ella, venir | tú, poder", "llegué | dijeron | hicimos | vino | pudiste"),
        ON(3, "Skriv på spansk:", "Jeg var trøtt og la meg tidlig. | Hva gjorde dere i går? (til venner i Spania) | Da jeg var liten, hadde vi en katt. | Har du noen gang vært i Salamanca?", "Estaba cansado y me acosté temprano. / Estaba cansada y me acosté temprano. | ¿Qué hicisteis ayer? | Cuando era pequeño teníamos un gato. / Cuando era pequeña teníamos un gato. | ¿Has estado alguna vez en Salamanca?"),
        O(3, "Sett verbene i riktig fortid: <El martes (hacer) mucho calor. Yo (estar) en el patio y (leer) un libro. De repente me (caer) un higo verde en la cabeza. Lo (mirar) y me (reír).>", "<hizo, estaba, leía, cayó, miré, reí>. Også <hacía mucho calor> kan forsvares, hvis varmen er bakgrunn for resten. <Hizo> ser på dagen som helhet."),
        O(4, "Forklar forskjellen på <No pude dormir> og <No podía dormir>.", "<No pude dormir> ser på natta som helhet: Det lyktes ikke. <No podía dormir> beskriver hvordan det var mens det sto på, og leseren venter at noe mer skal komme: <… y bajé a la cocina>."),
        W(5, "<Cuenta un viaje en el que algo salió mal (unas 120 palabras). Usa las tres formas del pasado y por lo menos dos verbos fuertes.>", "<He viajado muchas veces en tren, pero nunca como aquel viernes. Era de noche, nevaba y el vagón estaba casi vacío. Yo leía y no pensaba en nada. En Hamar el tren se paró. Pasaron diez minutos, luego veinte. El conductor vino y dijo: «Hay una vaca en la vía». Nadie quiso creerlo. Un señor se puso las botas, salió y volvió con nieve en el pelo. «Es verdad», dijo. «Y no tiene prisa.» Tuvimos que esperar una hora. Compartimos el chocolate de mi mochila y al final conocía a medio vagón. Llegué a las tres de la mañana. Todavía escribo a veces al señor de las botas.>")
      ] },
      { navn: "Småordene", ferd: ["es11-smaord"], km: "KM12622 KM12623", antall: 1, inn: [
        gloser("hverdag"),
        `Ordene <lo, la, le, me> er så små at de er lette å overse, og så vanlige at setningen faller sammen uten dem. Spør deg først hva slags rolle personen eller tingen har.

- Går handlingen **rett på** den? <Lo, la, los, las.> <Veo la nota. **La** veo.>
- Er det noen som **får** noe, eller som det skjer noe for? <Le, les.> <Escribo a mi abuela. **Le** escribo.>

For meg, deg, oss og dere er de like: <me, te, nos, os>. I Latin-Amerika finnes ikke <os>. Der sier man <los> eller <las>, og <les>, til alle grupper.`,
        { tab: [["", "Rett på", "Til"], ["meg", "<me>", "<me>"], ["deg", "<te>", "<te>"], ["ham, den", "<lo>", "<le>"], ["henne, den", "<la>", "<le>"], ["oss", "<nos>", "<nos>"], ["dere", "<os>", "<os>"], ["dem", "<los, las>", "<les>"]], t: "<Lo> brukes også om hele tanker: <No lo sé.> Jeg vet det ikke." },
        `### Hvor skal de stå?

Foran et bøyd verb: <**Lo** apunto todo.> Bakpå en infinitiv, en <-ndo>-form eller en oppfordring: <Voy a apuntar**lo**. Apúnta**lo**.> Har du både et bøyd verb og en infinitiv, kan du velge: <Lo quiero ver> og <Quiero verlo> betyr det samme. Midt imellom går det aldri.

### Personens a

Når det direkte objektet er et bestemt menneske, kommer <a> foran: <Busco **a** Nuria. ¿Conoces **a** Beltrán?> Det gjelder også kjæledyr folk er glad i. Tingene klarer seg uten: <Busco la llave.>`,
        Sam([["Amparo", "La cafetera se apaga a las once. Siempre."], ["Camila", "¿Y si uno quiere un tinto más tarde?"], ["Amparo", "¿Vino? ¡Pero si tiene usted dieciséis años!"], ["Camila", "¡No! En Bogotá un tinto es un café negro. No le hace daño a nadie."], ["Mateo", "A mi abuela sí. No duerme."], ["Camila", "Ojalá la dejen prendida alguna noche, no más."], ["Amparo", "Las once son las once."]], ["Kaffetrakteren slås av klokka elleve. Alltid.", "Og hvis man vil ha en «tinto» senere?", "Vin? Men De er jo bare seksten år!", "Nei! I Bogotá er en «tinto» svart kaffe. Den skader ingen.", "Den skader bestemoren min. Hun får ikke sove.", "Bare de ville latt den stå på en kveld.", "Elleve er elleve."], "Kjøkkenet, tirsdag 30. juni, omtrent klokka fire. Yanira skreller poteter, og portneren fyller vannkanna til fikentreet."),
        `Samtalen er full av småord. I <la dejen> er <la> kaffetrakteren. I <No le hace daño a nadie> peker <le> fram mot <nadie>, og begge må være med. Det høres ut som dobbelt opp, men slik er det: Nevner du den som får noe, med <a>, skal <le> som regel stå der også. <**Le** di la llave **a** Jonas.>`,
        `### Gustar og familien

<Me gusta> betyr egentlig «det behager meg». Tingen er subjektet, og derfor retter verbet seg etter den. En hel rekke verb gjør det samme.`,
        { tab: [["Verb", "Én ting, eller å gjøre noe", "Flere"], ["<encantar>", "<Me encanta el patio.>", "<Me encantan los higos.>"], ["<faltar>", "<Le falta un calcetín.>", "<Le faltan dos.>"], ["<doler>", "<Me duele la cabeza.>", "<Me duelen los pies.>"], ["<importar>", "<No nos importa esperar.>", "<No nos importan las normas.>"], ["<apetecer>", "<¿Te apetece salir?>", "<¿Te apetecen unas tapas?>"]], t: "<Apetecer> er «ha lyst på» og brukes mest i Spania. Mateo sier <se me antoja>, og Camila sier <me provoca>." },
        `### Por og para

<Para> ser framover: mot et mål, en mottaker eller en frist. <Por> ser bakover mot en grunn, eller rundt og gjennom et sted. Tenk på en pil og en vei.`,
        { tab: [["<para> →", "<por> ←"], ["<Es para ti.> mottaker", "<Lo hice por ti.> grunn: for din skyld"], ["<para el lunes> frist", "<por la mañana> om morgenen"], ["<para dormir> mål", "<por el calor> på grunn av varmen"], ["<Salgo para Sevilla.> mot", "<Paseo por Sevilla.> rundt i"], ["", "<por diez euros> pris, bytte"]] },
        Eks("Skriv «Jeg kjøpte den (boka) til Amina for åtte euro» på spansk.", "Boka er noe handlingen går rett på, og <el libro> er hankjønn: <lo>.", "Amina er mottaker: <para Amina>.", "Åtte euro er prisen: <por ocho euros>.", "<Lo compré para Amina por ocho euros.>"),
        Feil("Mange skriver <Me gusto los higos> og <Ayudé mi hermano>.", "Det er fikenene som bestemmer verbet: <Me gust**an** los higos.> Og personen må ha <a>: <Ayudé **a** mi hermano.>"),
        Tenk("Amparo skjønte ikke <tinto>. Hva ville hun ha svart hvis Camila hadde sagt <café solo> med en gang?", "Trolig det samme: <Las once son las once.> Men hun ville ikke blitt redd. Det er et godt eksempel på at begge snakker feilfri spansk og likevel misforstår hverandre."),
        Snakk("Ta fram fem ting fra sekken. Den ene spør: <¿Para qué sirve? ¿Por cuánto lo compraste? ¿Para quién es?> Den andre svarer med <lo> eller <la> i hvert svar.")
      ], oppg: [
        OS(1, "Bytt ut det som står i kursiv, med <lo, la, los> eller <las>.", "Leo *el periódico*. | Cierro *la puerta*. | Compramos *los tomates*. | ¿Ves *las fotos*?", "Lo leo. | La cierro. | Los compramos. | ¿Las ves?"),
        OS(2, "Sett inn <por> eller <para>.", "Gracias ___ la ayuda. | Este café es ___ Mateo. | Estudio ___ aprender. | Paseamos ___ el río. | Los deberes son ___ el jueves.", "por | para | para | por | para"),
        OS(2, "Sett verbet i riktig form.", "Me (encantar) las lentejas. | A Jonas le (doler) la espalda. | Nos (faltar) tres sillas. | ¿Os (molestar) el ruido?", "encantan | duele | faltan | molesta"),
        ON(3, "Skriv på spansk:", "Jeg kjenner henne, men jeg kjenner ikke ham. | Hun skrev til dem i går. | Jeg vil se den (filmen) i kveld. | Katten mangler et øre.", "La conozco a ella, pero no lo conozco a él. / La conozco, pero a él no lo conozco. | Les escribió ayer. | Quiero verla esta noche. / La quiero ver esta noche. | Al gato le falta una oreja."),
        O(4, "Finn og rett fire feil: <Ayer vi Lucía en el mercado. Compré un melón por mi madre. A ella le encanta los melones. Voy lo cortar ahora.>", "<Ayer vi **a** Lucía en el mercado. Compré un melón **para** mi madre. A ella le **encantan** los melones. Voy a cortar**lo** ahora.> Den tredje: <los melones> er flertall. Den fjerde mangler også <a> etter <voy>."),
        W(5, "Skriv en samtale på 8–10 linjer der to personer misforstår hverandre på grunn av ett ord. Ta gjerne et ord som betyr ulike ting i Spania og Latin-Amerika, for eksempel <tortilla>, <torta> eller <guagua> (buss i Karibia og på Kanariøyene, baby i Chile).", "<–¿Me traes una tortilla? –Claro. ¿De patata? –¿De patata? No, de maíz. –¿Una tortilla de maíz? Eso no existe. –¿Cómo que no existe? En mi casa las hacemos todos los días. –¿Con cuántos huevos? –¿Huevos? ¿Para qué? –Para la tortilla. –Espera. ¿Tu tortilla es redonda y plana? –Sí. –La mía es redonda y gorda. –Entonces trae las dos.>")
      ] },
      { navn: "Uttale og melodi", ferd: ["es11-uttale"], km: "KM12618 KM12623", antall: [1, 1, 0, 1, 1], inn: [
        `Spansk skrives omtrent slik det sies, og likevel kan en hel setning fare forbi som ett langt ord. Det er fordi spansktalende ikke lager pause mellom ordene. En konsonant til slutt hopper over til neste ord, og like vokaler smelter sammen.`,
        { tab: [["Du leser", "Du hører"], ["<los amigos>", "lo-sa-MI-gos"], ["<un hombre>", "u-NOM-bre"], ["<mi hermana>", "mier-MA-na"], ["<¿Cómo está usted?>", "CÓ-moes-TÁus-TED"], ["<la apaga a las once>", "laa-PA-gaa-la-SON-se"]], t: "Den siste linjen er regelen på kjøkkenet, slik den høres ut i Bogotá. I Salamanca blir slutten «ON-the»." },
        `### Trykket

To regler dekker det meste. Slutter ordet på vokal, <n> eller <s>, ligger trykket på nest siste stavelse: <resi**den**cia, hi**gue**ra, ha**bla**mos>. Slutter det på noe annet, ligger det på siste: <co**mer**, universi**dad**, espa**ñol**>. Ligger det et annet sted, må ordet ha aksent: <porter**í**a, tabl**ó**n, cr**é**dito>.

Derfor kan aksenten komme og gå. <Tablón> blir <tablones>, og <joven> blir <jóvenes>. Trykket flytter seg ikke. Ordet har bare fått en stavelse til, og da slår regelen annerledes ut.

Aksenten skiller også små ord som ellers er like: <tú> (du) og <tu> (din), <él> (han) og <el>, <sí> (ja) og <si> (hvis), <sé> (jeg vet) og <se>, <mí> (meg) og <mi> (min).`,
        { tab: [["Uten aksent", "Med aksent"], ["<hablo> jeg snakker", "<habló> han snakket"], ["<esta> denne", "<está> er"], ["<papa> potet (Lat.-Am.), pave", "<papá> pappa"], ["<sabana> savanne", "<sábana> laken"]], t: "Feil trykk kan gi et annet ord. Derfor er aksenten ikke pynt." },
        `### Melodien

Spansk bytter ofte ikke rekkefølge på ordene når det spørres. Da må stemmen gjøre jobben. <Vienes mañana.> går ned til slutt. <¿Vienes mañana?> går opp. Spørsmål med spørreord går derimot ned: <¿Cuándo vienes?> Nordmenn, særlig fra Østlandet, har en vane med å løfte stemmen til slutt i alt. Da høres påstandene ut som spørsmål, og folk begynner å svare på dem.`,
        les("Nota de voz a Andrés", "Camila til broren i Bogotá, tirsdag 30. juni om kvelden. Skrevet ned av henne selv, til uttaletimen. / viser korte pauser.", `Hola, Andrés, / ¿cómo le va? / Soy yo, desde Salamanca. / Aquí son las once y diez de la noche / y todavía hace un calor terrible.

Le cuento. / Todo el mundo habla español, / pero no siempre hablamos el mismo. / Hoy pedí un tinto en la cocina / y la señora pensó que yo quería vino. / ¡Vino! / Casi llama a la directora. / Una chica de Puerto Rico se rio tanto / que se cortó un dedo con el cuchillo de las papas. / Nada grave. / Beltrán le puso una curita, / que aquí se llama tirita.

La gente de aquí pronuncia la zeta con la lengua entre los dientes. / «Grathias.» / A mí me suena a serpiente elegante, / pero ya me estoy acostumbrando. / Lucía, la de Sevilla, no lo hace. / Ella se come las eses, / y cuando tiene hambre se come también las des.

Bueno, / lo dejo, / que apagaron la cafetera / y sin tinto no funciono. / Salúdeme a mi mamá. / Chao.`, "<papa> potet · <la curita, la tirita> plasteret · <me suena a> det høres for meg ut som · <la serpiente> slangen · <acostumbrarse> venne seg til"),
        `Camila sier <usted> til broren sin. Det er vanlig mange steder i Colombia, og det er ikke kjølig. I Madrid ville det vært en spøk. I Mexico sier søsken <tú>, og i Buenos Aires <vos>.

### Ett språk, flere lyder`,
        { tab: [["Ord", "Hvor", "Lyder omtrent"], ["<gracias>", "det meste av Spania", "«grathias»"], ["<gracias>", "Latin-Amerika, Kanariøyene, mye av Andalucía", "«grasias»"], ["<yo, calle>", "Buenos Aires og Montevideo", "«sjo», «kasje»"], ["<los niños>", "Karibia, Chile, Andalucía", "«loh niño»"], ["<cansado>", "daglig tale i Spania", "«cansao»"]], t: "Velg én måte å snakke på, og bruk den hele veien. Ingen av dem er finere enn de andre." },
        Regel("Fire ting nordmenn bør passe på", "1) <U> er «o» som i «sol», aldri «u» som i «hus». 2) <O> er «å». 3) Vokalene er korte og like lange. 4) <H> er stum, og <v> sies som <b>."),
        Eks("Hvordan leser du <¿A quién esperas en la estación?> høyt?", "Finn trykket: <**quién**, es**pe**ras, esta**ción**>.", "Bind sammen: «a-KIEN-es-PE-ra-sen-laes-ta-THION».", "<Quién> er spørreord, så stemmen går ned mot slutten.", "Les hele på ett pust, langsomt første gang, og uten pause etter <en>."),
        Feil("Mange uttaler <año> som <ano>.", "Ñ er «nj». <Tengo dieciséis años> betyr at du er seksten. Uten bølgestreken handler setningen om endetarmsåpninger, og du har visstnok seksten."),
        Gjor("Les talemeldingen til Camila høyt tre ganger og ta opp den siste. Første gang: bare trykket. Andre gang: bind ordene sammen fram til hver skråstrek. Tredje gang: som om du snakker med noen du er glad i. Hør på opptaket, og velg én ting du vil gjøre bedre neste gang.", "Tre gjennomlesninger")
      ], oppg: [
        O(1, "Hvor ligger trykket? Skriv stavelsen: <universidad, portero, café, examen, exámenes, reloj>.", "-dad, -te-, -fé, -xa-, -xá-, -loj."),
        O(2, "Sett aksent der det trengs: <jovenes, tablon, tablones, facil, telefono, cancion, canciones, arbol>.", "<jóvenes, tablón, tablones, fácil, teléfono, canción, canciones, árbol>."),
        O(3, "Aksentene er borte. Skriv meldingen riktig: <Mama, estoy aqui. ¿Donde estas tu? Se que no te gusta el cafe, pero es para mi.>", "<Mamá, estoy aquí. ¿Dónde estás tú? Sé que no te gusta el café, pero es para mí.>"),
        OS(3, "Går stemmen opp eller ned til slutt?", "¿Te gusta? | ¿Qué te gusta? | Te gusta. | ¿Son de aquí? | ¿De dónde son?", "a) Opp. b) Ned. c) Ned. d) Opp. e) Ned. Spørreord trekker stemmen ned, slik det er i Madrid. Andre steder kan melodien være en annen."),
        O(4, "Camila sier at Lucía <se come las eses>. Hva mener hun, og hva må du lytte etter for å skjønne at Lucía snakker om flere venner når hun sier «loh amigo»?", "Hun mener at Lucía ikke uttaler s-ene sist i stavelsen. Artikkelen røper flertallet: «loh» er <los>. Også verbet hjelper: <vienen>, ikke <viene>."),
        O(5, "Lag ditt eget uttaleskjema for en nordmann som skal lære spansk: fem lyder eller vaner, ett eksempel på hver og et tips. Hvilken av dem betyr mest for å bli forstått? Begrunn.", "For eksempel: 1) <u> som «o»: <uno>. 2) Korte vokaler: <casa>, ikke «kaasa». 3) Stum h: <hola>. 4) Rullet r i <perro>, kort r i <pero>. 5) Bind sammen: <los amigos>. Trykket betyr trolig mest, for feil trykk gjør at den som hører på, leter etter et helt annet ord. En litt norsk r blir derimot forstått.")
      ] },
      { navn: "Mandag klokka sju", km: "KM12620 KM12621", inn: [
        `Mandag 6. juli henger det noe nytt på oppslagstavla, mellom rengjøringslista og et tilbud om gitartimer.`,
        { f: nota(["Ojalá dejen prendida", "la cafetera después de las once.", "Un tinto no le hace daño a nadie."]), t: "Lappen som hang der mandag 6. juli." },
        `<Ojalá> betyr «måtte», «bare» eller «jeg skulle ønske». Verbet etter står i en form du lærer i kapittel 3. Foreløpig holder det å vite at <ojalá dejen> er «bare de lar».

Lappen er ikke undertegnet. Skriften er sammenhengende og skrå, slik folk lærte det på skolen en gang, og blekket er mørkeblått.`,
        les("Caso: la letra (1)", "Aminas notatbok, mandag 6. juli.", `**Hechos.** La nota no estaba anoche. A las doce, después de ver a Jonas bailar solo en el pasillo, pasé por la entrada y miré el tablón. Solo estaban la lista de limpieza y el anuncio del profesor de guitarra.

La puerta se cierra a medianoche y se abre a las siete. Tienen llave la directora, la cocinera y el portero. Don Eusebio abre la portería a las seis y media. Amparo llega a las siete menos cuarto, y dice que la nota ya estaba. Entonces fue alguien de la casa.

**Reacciones.** Nuria la leyó a las nueve y se puso blanca: «¿Un tinto? ¿Quién bebe vino aquí por la noche?». Llamó a todos los menores a su despacho. Tardamos media hora en explicarle que era café.

**Sospechosa número uno:** Camila. Dijo casi lo mismo en la cocina, hace una semana. Le pregunté y se puso roja. «Es justo lo que yo decía», contestó, «pero no lo escribí yo. Mire.» Me enseñó su cuaderno. Tiene una letra redonda, con círculos en las íes. No es esta letra.

**Resultado.** Amparo leyó la nota, no dijo nada y esta noche va a dejar la cafetera encendida hasta la una. A su lado hay un cartel: «NO ES VINO».`, "<el anuncio> annonsen, oppslaget · <la llave> nøkkelen · <los menores> de mindreårige · <el despacho> kontoret · <tardar> bruke tid · <enseñar> vise (her) · <las íes> i-ene · <el cartel> skiltet"),
        `Amina gjør det en god etterforsker skal: Hun skiller mellom det hun vet, det folk sier, og det hun tror. Se på verbene. <La nota no estaba anoche> har hun sett selv. <Dice que la nota ya estaba> har hun fra Amparo. <Entonces fue alguien> er en slutning.

Hun oppdager også noe om språket. Nuria er fra Salamanca, og i hennes spansk er <un tinto> alltid vin. Lappen er skrevet på godt spansk, men ikke på spansken i huset.`,
        { tab: [["I lappen", "Slik sier de i Spania"], ["<prendida>", "<encendida>"], ["<un tinto>", "<un café solo>"], ["<dejen> (til flere)", "<dejéis> til venner, <dejen> til De"]], t: "Hva forteller dette om den som skrev?" },
        Tenk("Aminas slutning er at lappen kom fra noen i huset. Hvilken opplysning bygger hun den på, og er den vanntett?", "Hun bygger på at døra var låst mellom kl. 24 og 7, og at lappen hang der kl. 6.45. Det holder for alle uten nøkkel. De tre med nøkkel kunne gått inn når de ville, men det gjør dem ikke mer mistenkelige enn de andre."),
        Gjor("Begynn din egen liste. Lag fire kolonner: hva lappen sier, hvilke ord som skiller seg ut, hvem som har sagt noe lignende, og hvem som var i nærheten da. Den siste kolonnen er den kjedeligste å fylle ut. Gjør det likevel.", "Din egen saksmappe"),
        `### Dette skal sitte

Ta en rask runde før du går videre. Dekk til høyre side av tabellen og si svarene høyt.`,
        { tab: [["Norsk", "Spansk"], ["Det er to vinduer her.", "<Aquí hay dos ventanas.>"], ["Vi har bodd her i fire dager.", "<Llevamos cuatro días aquí.>"], ["Det regnet da vi kom.", "<Llovía cuando llegamos.>"], ["Jeg fikk vite det i går.", "<Lo supe ayer.>"], ["Hun liker ikke fikener.", "<No le gustan los higos.>"], ["Jeg gjør det for å lære.", "<Lo hago para aprender.>"]], t: "Var det to eller flere du ikke klarte, gå tilbake til den delen. Ellers kan du gå videre." }
      ], oppg: [
        OS(1, "<¿Verdadero o falso?>", "La nota estaba en el tablón el domingo por la noche. | Amparo llega antes de las siete. | La directora pensó que alguien bebía vino. | Camila escribió la nota, según ella misma.", "Falso. | Verdadero. | Verdadero. | Falso. Dice que no la escribió ella."),
        O(2, "Finn fem verb i <indefinido> og tre i <imperfecto> i notatet til Amina, og skriv infinitiven.", "For eksempel <pasé (pasar), miré (mirar), leyó (leer), se puso (ponerse), llamó (llamar), contestó (contestar), enseñó (enseñar)>. <Imperfecto>: <estaba (estar), era (ser), decía (decir)>."),
        O(3, "Skriv lappen om til spansken som Lucía i Sevilla ville brukt til vennene sine.", "<Ojalá dejéis encendida la cafetera después de las once. Un café solo no le hace daño a nadie.>"),
        O(4, "**Skill mellom tre ting.** Skriv én setning fra notatet som Amina vet selv, én hun har hørt av andre, og én som er en slutning. Forklar hvordan språket viser det.", "Vet selv: <Pasé por la entrada y miré el tablón.> Hørt: <Amparo … dice que la nota ya estaba.> Slutning: <Entonces fue alguien de la casa.> <Dice que> viser at det er en annens ord, og <entonces> viser at hun trekker en konklusjon."),
        W(5, "Skriv ditt eget <caso> på spansk (80–120 ord) om noe lite og uforklarlig, for eksempel en forsvunnet sokk. Ha med <hechos>, <sospechosos> og <resultado>.", "<**Hechos.** El lunes había seis yogures en la nevera. El martes por la mañana quedaban dos. La cuchara estaba en el fregadero, limpia. **Sospechosos.** Mi hermano dice que no le gusta el yogur de limón, pero tenía limón en la camiseta. Mi madre estaba de viaje. El perro no sabe lavar cucharas. **Resultado.** Mi padre confesó durante la cena. No podía dormir y bajó a la cocina a las tres. «Solo comí uno», dijo. Comió cuatro. Todavía no sabemos de quién era el limón.>"),
        O(3, "**Test deg selv.** Skriv på spansk: a) Det er ingen på kjøkkenet. b) Da jeg kom, sov alle. c) Jeg har lett etter Nuria hele dagen. d) Det gjør vondt i føttene mine. e) Hvem er kaffen til?", "a) <No hay nadie en la cocina.> b) <Cuando llegué, todos dormían.> c) <He buscado a Nuria todo el día.> (I Latin-Amerika også <Busqué>.) d) <Me duelen los pies.> e) <¿Para quién es el café?>")
      ] }
    ],
    sam: ["Jeg kan bøye de vanlige verbene i nåtid, også støvelverbene og dem som er rare i yo-formen.", "Jeg velger mellom ser, estar og hay uten å gjette.", "Jeg bruker imperfecto til kulissene, indefinido til det som skjer, og perfecto til det som har hendt til nå.", "Jeg vet når det skal være lo og la, og når det skal være le, og hvor de skal stå.", "Jeg kan bruke gustar, encantar, faltar og doler, og skille por fra para.", "Jeg kan finne trykket i et ord, sette aksenten og binde ordene sammen når jeg leser.", "Jeg kan skille mellom det en tekst vet, det den har hørt, og det den slutter seg til."],
    samf: F.flyt(["imperfecto: hvordan var det?", "indefinido: hva skjedde?", "perfecto: hva har hendt til nå?"], { farger: ["gronn", "oransje", "bla"] })
  }]);
}];
