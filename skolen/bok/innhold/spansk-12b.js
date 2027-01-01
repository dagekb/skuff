/* Spansk VG2, kapittel 1: Konjunktiven i bruk. Tråden: kaia i Trompeloup 4. august 1939, hvem som fikk plass, og reglene om bord. Kildene står i faktatabellen i spansk-12.js.
   Personer med bare fornavn i tekstene (Inés, Tomás, Aurelia …) og brevene er laget til boka. Skipsavisa nevnes bare som noe som forsvant. */
BOKER["spansk-12"].mer = [...(BOKER["spansk-12"].mer || []), () => {
  const { ut, gloser, boy, Sam, lapp, tid, les, O, OS, ON, W, Feil, Regel, Tenk, Snakk, Visste, Gjor, Eks, B, Modell, Vend, skip } = BOKER["spansk-12"].verktoy();
  return ut([{
    navn: "Konjunktiven i bruk", laer: ["å velge mellom indikativ og konjunktiv ut fra det setningen gjør", "å snakke om noe som ennå ikke har skjedd, med <cuando>, <hasta que> og <antes de que>", "å forklare hensikt og betingelser med <para que>, <sin que> og <aunque>", "å beskrive en du leter etter, og som kanskje ikke finnes", "å be, råde, kreve og sende en beskjed videre"],
    inn: [`Fredag 4. august 1939 ligger et gammelt lasteskip ved kaia i Trompeloup, ei lita havn ved elva Gironde sørvest i Frankrike. Det er bygd for varer og har vanligvis plass til noen titalls passasjerer. Nå skal det ta med seg over to tusen.

De har kommet med tog fra leirene. Noen møter kona si for første gang på et halvt år. Noen leter etter en bror og finner ham ikke. Ved et bord sitter det folk med lister og stempler, og på den andre siden av havet venter et land de fleste bare kjenner fra kartet. Skipet heter *Winnipeg*.`,
      { f: F.svg(640, 300, `<rect width="640" height="300" fill="#e6ecea"/><path d="M0 214H640V300H0Z" fill="#8fb0b8"/>${skip(96, 54, 1)}<path d="M0 250H640V300H0Z" fill="#b9a98a"/><path d="M0 250H640" stroke="#7c6d52" stroke-width="4"/>${Array.from({ length: 21 }, (_, i) => { const x = 24 + i * 29.5, h = i % 4 === 3 ? 20 : 30; return `<circle cx="${x}" cy="${272 - h}" r="5.5" fill="#3a3f44"/><path d="M${x - 6} ${298 - (h > 25 ? 0 : 2)}V${286 - h}q6 -9 12 0V298Z" fill="${["#3d4f5c", "#6b4a3a", "#4d5b46", "#75615a"][i % 4]}"/>${i % 3 === 0 ? `<rect x="${x + 7}" y="284" width="13" height="11" rx="1.5" fill="#7c5a33"/>` : ""}`; }).join("")}`, { alt: "Tegning av lasteskipet Winnipeg ved en kai med mange mennesker og kofferter foran", maks: 600 }), t: "<El muelle de Trompeloup>, 4. august 1939, slik det kan ha sett ut. Skipet var 144 meter langt." },
      `På en slik kai er nesten alt som blir sagt, ønsker, frykt, ordrer og løfter. Lite er fakta. Derfor er kaia et godt sted å lære konjunktiven ordentlig.`,
      `Ta med deg ett spørsmål gjennom hele boka: **Hva tar man med seg når man må reise, og hvem forteller det videre?**`],
    del: [
      { navn: "Ønske, frykt, påstand", ferd: ["es12-repaso"], km: "KM12623 KM12620", antall: 1, inn: [
        `Mange tror at konjunktiven handler om det som er usant. Det gjør den ikke. <Me alegro de que estés aquí> er helt sant, du er jo her. Likevel står det <estés>. Det avgjørende er hva du gjør med opplysningen: legger den på bordet, eller reagerer på den.`,
        { tab: [["Hovedsetningen …", "Eksempler", "Form etter <que>"], ["påstår", "<creo que, sé que, es verdad que, está claro que>", "indikativ"], ["ønsker eller krever", "<quiero que, espero que, ojalá, hace falta que>", "konjunktiv"], ["føler noe om det", "<me alegro de que, temo que, me da pena que>", "konjunktiv"], ["tviler eller benekter", "<dudo que, no creo que, no es verdad que>", "konjunktiv"], ["vurderer", "<es importante que, es una lástima que, es lógico que>", "konjunktiv"]], t: "Spør hva hovedsetningen gjør, ikke om innholdet er sant." },
        gloser("kaia"),
        les("La cola", "Laget til boka", `–¿Usted cree que nos darán plaza?

La mujer que pregunta se llama Inés. Lleva un abrigo de invierno, porque en agosto pesa menos puesto que en la mano.

–Creo que sí –dice el hombre de detrás–. Dudo que nos hayan traído hasta aquí para devolvernos.

–A mi cuñado lo devolvieron en junio.

–Entonces no creo nada. Espero.

Avanzan un metro. En la mesa, un empleado busca un nombre con el dedo. Es importante que el nombre esté bien escrito: ayer se quedó fuera una familia por una hache.

–¿Y usted qué quiere que haya allí? –pregunta Inés.

El hombre lo piensa. Podría decir trabajo, o paz. Quizá sería lo correcto.

–Quiero que haya una puerta –dice–. Llevo seis meses durmiendo en la playa. Me gustaría cerrar una puerta y que alguien llamara.

La cola avanza otro metro. Detrás de ellos, un niño cuenta los barcos en voz alta. Solo hay uno, pero lo cuenta cada vez, por si acaso.`, "<la cola> personas que esperan una detrás de otra · <la plaza> (aquí) sitio en el barco · <el cuñado> hermano de la mujer o del marido · <devolver> mandar de vuelta · <la hache> la letra H · <por si acaso> para estar seguro"),
        Tenk("Mannen sier først <Creo que sí>, så <Entonces no creo nada. Espero.> Hva er forskjellen på <creer> og <esperar> i denne samtalen?", "<Creer> krever en grunn, og den tar Inés fra ham da hun nevner svogeren. <Esperar> kan man gjøre uten grunn. På spansk betyr det dessuten både å håpe og å vente, og han gjør begge deler i køen."),
        `### Nektelsen snur det

<Creo que nos darán plaza> er en påstand. Med <no> foran blir den til tvil, og da skifter formen: <No creo que nos den plaza.> Omvendt med tvil: <No dudo que es verdad> og <No dudo que sea verdad> blir brukt begge to.`,
        { rad: [{ f: lapp("Afirmo", ["Creo que es tarde.", "Es verdad que pesa.", "Sé que volveremos."], { b: 300 }), t: "Indikativ" }, { f: lapp("No afirmo", ["No creo que sea tarde.", "No es verdad que pese.", "Dudo que volvamos."], { b: 300, farge: "#eaf1f3" }), t: "Konjunktiv" }], t: "De samme tre opplysningene, lagt på bordet og holdt igjen." },
        `### Samme person: infinitiv

Vil du noe for deg selv, trenger du verken <que> eller konjunktiv: <Quiero subir.> Vil du at en annen skal gjøre det, må du ha begge: <Quiero que subas.> Norsk har den samme forskjellen: «Jeg vil gå om bord» og «Jeg vil at du skal gå om bord».`,
        boy(["subir", "volver", "tener", "ser"], "subjuntivo", "Presens konjunktiv av fire verb du får bruk for. De to siste må du kunne i søvne."),
        les("Carta a un comité", "Brev laget til boka. Den tenkte avsenderen sitter i en leir i mai 1939", `Señores del comité:

Me llamo Tomás Arrieta, tengo treinta y un años y soy panadero. Me han dicho que buscan trabajadores. Lo soy, aunque desde febrero no he visto un horno.

Sé que reciben muchas cartas como esta. No espero que la mía sea especial. Es posible que en Chile ya sepan hacer pan. De todas formas, me alegraría que me dejaran demostrarlo.

Les pido que tengan en cuenta que no viajo solo. Mi madre, que tiene sesenta y cuatro años, está en otro campo, en el norte. No es panadera, pero es la única persona que ha criticado mi pan con razón. No me gustaría que tuvieran que elegir entre ella y yo. Si solo queda una plaza, quiero que sea para ella.

Es una lástima que no pueda mandarles una muestra. El correo es lento, y el pan no tiene paciencia.

Espero que se encuentren bien y que esta carta les llegue seca.

Tomás Arrieta`, "<el comité> grupo de personas que decide · <el panadero> persona que hace pan · <el horno> lugar donde se hace el pan · <tener en cuenta> pensar en algo antes de decidir · <la muestra> (aquí) pequeña cantidad para probar"),
        Feil("Mange skriver <espero que todo va bien> og <es importante que dormir>.", "<Espero que todo vaya bien. Es importante dormir. Es importante que duermas.> Etter <que> må det stå et bøyd verb, og etter et ønske er det konjunktiv."),
        Vend("Espero que se encuentre bien.=Jeg håper det står bra til med Dem.; Me alegra que …=Det gleder meg at …; Lamento que no puedas venir.=Jeg beklager at du ikke kan komme.; Es una lástima que …=Det er synd at …; No es que no quiera, es que …=Det er ikke det at jeg ikke vil, men …; Ojalá tengas razón.=Måtte du ha rett.", "Seks begynnelser du kan bruke i brev allerede i dag. <No es que> + konjunktiv avviser en grunn, <es que> + indikativ gir den riktige."),
        Snakk("Den ene sitter ved bordet på kaia, den andre står i køen. Den som spør, kan bare si <Necesito que …>, <¿Es verdad que …?> og <Dudo que …>. Den som vil om bord, må svare med minst tre konjunktiver. Bytt etter tre minutter.")
      ], oppg: [
        OS(1, "Påstår hovedsetningen noe, eller gjør den noe annet?", "Es verdad que el barco es viejo. | Temo que no quepamos todos. | Está claro que alguien pagó el viaje. | Es lógico que tengan miedo.", "#påstår | #føler | #påstår | #vurderer"),
        OS(2, "Sett verbet i riktig form.", "No creo que el tren (llegar) a tiempo. | Sé que tu hermano (estar) en la lista. | Me alegro de que (venir, tú). | Es posible que (hacer) frío en Chile.", "llegue | está | vengas | haga"),
        ON(3, "Skriv på spansk:", "Jeg vil at du skal skrive til meg. | Jeg vil skrive til deg. | Det er synd at de ikke kan reise sammen. | Jeg tror ikke det er plass til alle.", "Quiero que me escribas. | Quiero escribirte. | Es una lástima que no puedan viajar juntos. / Es una pena que no puedan viajar juntos. | No creo que haya sitio para todos. / No creo que quepan todos."),
        O(4, "Tomás skriver: <No me gustaría que tuvieran que elegir entre ella y yo.> Likevel ber han komiteen om akkurat det. Forklar hvordan, og si hva brevet vinner på at han nevner morens kritikk av brødet.", "Han sier at han ikke ønsker et valg, men gir dem svaret i neste setning: Plassen skal gå til moren. Slik viser han hvem han er uten å skryte. Den lille spøken om brødet gjør moren til et menneske i stedet for et problem, og den viser at han er en baker som tåler kritikk."),
        W(5, "<Escribe una carta de unas 130 palabras a un comité que solo tiene una plaza (en un barco, en una escuela o en una expedición). Di quién eres y qué esperas. Usa al menos cinco verbos en subjuntivo y ningún adjetivo sobre ti mismo.>", "<Señoras y señores: Me llamo Ada y toco la trompeta. Me han dicho que en su expedición no hace falta nadie que toque la trompeta, y es lógico que lo piensen. Permítanme que les explique por qué no estoy de acuerdo. En el hielo hay niebla. Es posible que un día dos personas se alejen de la tienda y que nadie las vea. Una linterna llega a treinta metros; yo llego a dos kilómetros. Mis vecinos pueden confirmarlo, aunque dudo que lo hagan con alegría. No espero que me den un camarote propio. Me basta con que haya un rincón donde el metal no se congele. Sé cocinar tres platos y sé callarme, que es lo que más cuesta cuando se vive con otros. Espero que me contesten pronto, para que pueda avisar a los vecinos.>")
      ] },
      { navn: "Når vi kommer fram", ferd: ["es12-cuando"], km: "KM12623 KM12620", antall: 1, inn: [
        `Et løfte på en kai har alltid samme form: Når noe skjer, skal jeg gjøre noe annet. <Cuando lleguemos, te escribiré.> På norsk kan «når jeg kommer hjem, ringer jeg» være både en vane og et løfte. Spansk tvinger deg til å bestemme deg.`,
        { tab: [["Hva er det?", "Etter <cuando>", "Eksempel"], ["en vane", "presente", "<Cuando sopla el viento, no dormimos.>"], ["ikke skjedd ennå", "presente de subjuntivo", "<Cuando sople el viento, cierra la puerta.>"], ["har skjedd én gang", "indefinido", "<Cuando sopló el viento, perdí el sombrero.>"]], t: "Det finnes ingen fjerde mulighet med futuro. <Cuando soplará> er alltid galt her." },
        { f: tid([[14, "cuando llegó", "punkt"], [64, "cuando llegue", "punkt", 0]], { naa: 42, alt: "Tidslinje: cuando llegó ligger før nå, cuando llegue ligger etter nå" }), t: "Til venstre for <ahora> er det fakta. Til høyre er det bare ventet." },
        `### Hele familien følger regelen

<En cuanto> (så snart), <hasta que> (helt til), <después de que>, <mientras> (så lenge) og <el día que> gjør akkurat det samme. Er det ikke skjedd, kommer konjunktiven: <No me iré hasta que me lo digas.> Ett uttrykk er strengere enn de andre. <Antes de que> får alltid konjunktiv, for det som kommer før, er per definisjon ikke skjedd ennå.`,
        { tab: [["Uttrykk", "Har skjedd", "Ikke ennå"], ["<en cuanto>", "<En cuanto lo vi, grité.>", "<En cuanto lo vea, gritaré.>"], ["<hasta que>", "<Esperé hasta que salió.>", "<Esperaré hasta que salga.>"], ["<después de que>", "<Comimos después de que se fuera / se fue.>", "<Comeremos después de que se vaya.>"], ["<antes de que>", "<Llegué antes de que cerraran.>", "<Llegaré antes de que cierren.>"]], t: "Nederst står det konjunktiv i begge spaltene." },
        les("Lo que se dijo en el muelle", "Stemmer, laget til boka", `–Cuando llegues, escribe.

–Cuando llegue, escribiré. Pero no llores hasta que no me veas de espaldas.

–En cuanto encuentre trabajo, os mando el dinero.

–No mandes dinero. Manda una foto, para que la niña sepa quién eres.

–Dile que soy el del bigote.

–Cuando te fuiste al frente también dijiste que volverías en dos meses.

–Y volví.

–Volviste a los dos años.

–Cuando haya un rey en España o cuando no haya nadie, me da igual, nos vemos en la plaza. Debajo del reloj.

–Está parado.

–Mejor. Así no llegamos tarde.

–Señora, apártese, por favor. No pueden subir hasta que no suene la sirena.

–Papá, cuando sea mayor, ¿seré chileno?

–Cuando seas mayor, serás alto.

–Antes de que os vayáis: ¿alguien sabe cantar algo que no sea triste?

Nadie sabía. Entonces alguien empezó una canción de quintos, bastante grosera, y se la sabían todos.`, "<de espaldas> con la espalda hacia alguien · <el bigote> pelo encima de la boca · <el frente> lugar donde se lucha en una guerra · <apartarse> moverse a un lado · <la sirena> señal de sonido de un barco · <el quinto> joven que iba a hacer el servicio militar · <grosero> con palabras feas"),
        Tenk("To ganger står det <hasta que no>, selv om meningen ikke er nektende. Finn stedene og oversett. Hva gjør <no> der?", "<No llores hasta que no me veas de espaldas> og <No pueden subir hasta que no suene la sirena>: Ikke gråt før du ser ryggen min, og ingen kan gå om bord før sirenen går. <No> er en forsterkning som er vanlig når hovedsetningen er nektet. Den kan utelates."),
        `### Med infinitiv når det er samme person

<Antes de salir, cerré la puerta.> Den som gikk, er den som lukket. Er det to personer, må du ha <que>: <Antes de que salieran los niños, cerré la puerta.> Slik er det også med <después de> og <hasta>: <No pararé hasta encontrarlo.>`,
        Eks("Oversett: «Når jeg får jobb, skal jeg skrive til deg hver uke til du svarer.»", "**Når jeg får jobb:** ikke skjedd. <Cuando encuentre trabajo>, eller <en cuanto encuentre>.", "**skal jeg skrive til deg hver uke:** et løfte i hovedsetningen. Her er futuro riktig: <te escribiré todas las semanas>.", "**til du svarer:** heller ikke skjedd, og en annen person enn den som skriver: <hasta que contestes>.", "<Cuando encuentre trabajo, te escribiré todas las semanas hasta que contestes.> To konjunktiver, ett futuro. Byttes de om, er setningen gal to steder."),
        les("Chile, según un folleto y según Aurelia", "Laget til boka", `En los últimos días antes de salir, todo el mundo hablaba de Chile como si hubiera estado allí. Un carpintero aseguraba que se podía ir a pie desde las montañas hasta el mar en una tarde. Otro había oído que en agosto nevaba, y se rieron de él.

Aurelia, que había sido maestra en Jaén, reunió a unos cuantos niños en un almacén del puerto y dibujó el mapa con un trozo de yeso. Le salió una raya.

–Aquí, cuando es verano para vosotros, es invierno –dijo.

–¿Y cuándo son las vacaciones? –preguntó uno.

–Cuando hace calor. En enero.

–Entonces, si llegamos en septiembre, ¿nos las perdemos?

Aurelia miró la raya. Era un problema que no había previsto ningún comité.

–Cuando lleguéis, empezará la primavera –dijo por fin–. Tendréis dos primaveras este año. No le pasa a casi nadie.

El niño lo pensó. Dijo que, en cuanto fuera mayor, iba a comprobarlo.`, "<el folleto> libro muy fino con información · <asegurar> decir que algo es seguro · <el almacén> edificio donde se guardan cosas · <el yeso> (aquí) tiza, para escribir en la pizarra · <prever> pensar en algo antes de que pase · <comprobar> mirar si algo es verdad"),
        Visste(`Barna om bord fikk faktisk to vårer. De forlot Frankrike i august og gikk i land i Valparaíso i begynnelsen av september, når våren så vidt begynner der. Sommerferien kom i januar, slik Aurelia sier.`),
        Feil("Mange skriver <cuando tendré tiempo> og <cuando vendrás>.", "<Cuando tenga tiempo. Cuando vengas.> Futuro kan bare stå i den andre delen av setningen. Med aksent er det et spørsmål, og da går det: <¿Cuándo vendrás?>"),
        Snakk("Ti løfter på kaia: Den ene begynner (<Cuando llegues …>, <En cuanto tengas …>, <Hasta que no …>), den andre fullfører. Ikke gjenta noe verb. Den som først bruker futuro etter <cuando>, må begynne på nytt.")
      ], oppg: [
        OS(1, "Vane (v), framtid (f) eller noe som har skjedd (s)?", "Cuando llueve, el patio huele a tierra. | Cuando llueva, recoge la ropa. | En cuanto paró la lluvia, salimos. | Me quedo hasta que vuelvas.", "#v | #f | #s | #f"),
        OS(2, "Sett verbet i riktig form.", "Cuando (llegar, nosotros), te llamaré. | Siempre que (ver, yo) el mar, pienso en ella. | No abras la maleta hasta que yo te lo (decir). | Salieron antes de que (empezar) la guerra.", "lleguemos | veo | diga | empezara"),
        ON(3, "Skriv på spansk:", "Ring meg så snart du kommer fram. | Jeg skal vente til toget går. | Når jeg blir stor, skal jeg bli ingeniør. | Hun skrev et brev før hun dro.", "Llámame en cuanto llegues. | Esperaré hasta que salga el tren. | Cuando sea mayor, seré ingeniero. / Cuando sea mayor, seré ingeniera. | Escribió una carta antes de irse. / Escribió una carta antes de salir."),
        O(4, "Gjør tre av vanene dine til løfter. Eksempel: <Cuando suena el despertador, me levanto.> → <Mañana, cuando suene el despertador, me levantaré.> Hva skjer med troverdigheten?", "For eksempel: <Cuando llego tarde, pido perdón.> → <Cuando llegue tarde, pediré perdón.> · <En cuanto ceno, friego.> → <En cuanto cene, fregaré.> · <Espero hasta que se duerme.> → <Esperaré hasta que se duerma.> En vane kan kontrolleres. Et løfte kan bare tros."),
        W(5, "<Escribe un diálogo de despedida en unas 130 palabras. Nadie puede decir «te quiero», «adiós» ni «te echaré de menos». Usa «cuando», «en cuanto», «hasta que» y «antes de que».>", "<–¿Llevas las llaves? –¿Para qué? No voy a volver este año. –Por eso. Cuando vuelvas, no quiero que tengas que llamar al timbre. –En cuanto tenga dirección, te la mando. –Mándamela antes de que llegue el invierno. Te estoy haciendo un jersey. –Pero si allí hace calor. –Ya. Cuando lo recibas, te lo pones aunque sudes. –El tren sale en cuatro minutos. –Tres. –¿Regarás la planta? –Hasta que se muera o hasta que aparezcas tú. Lo que pase primero. –No le hables de política. –A la planta le hablo de lo que me da la gana. –Sube, anda. Antes de que me arrepienta. –¿De qué? –De haberte enseñado a leer los horarios.>")
      ] },
      { navn: "For at, uten at, selv om", ferd: ["es12-hensikt"], km: "KM12623 KM12622", antall: 1, inn: [
        `En mann i køen har med seg en murskje. En jente har ei dukke uten hode. Ei eldre kvinne har en nøkkel til et hus som er bombet. Hvis du spør hvorfor, begynner de fleste svarene med <para>.`,
        gloser("krav"),
        { tab: [["Bindeord", "Norsk", "Eksempel"], ["<para que>", "for at", "<Te doy la llave para que abras tú.>"], ["<sin que>", "uten at", "<Subió sin que nadie lo viera.>"], ["<con tal de que>", "så sant, bare", "<Ven, con tal de que no cantes.>"], ["<a menos que>", "med mindre", "<Saldremos a las dos, a menos que falte alguien.>"], ["<en caso de que>", "i tilfelle", "<Guarda el recibo en caso de que lo pidan.>"]], t: "Disse får alltid konjunktiv. De handler om det du vil oppnå, unngå eller kreve, og det er aldri fakta." },
        `### Én person eller to

Ligger begge handlingene hos samme person, holder det med infinitiv: <Ahorro para viajar.> Er det to, trenger du <que> og konjunktiv: <Ahorro para que viajes.> Det er den samme regelen som i de to forrige delene, og nå har du møtt den tre ganger. Den gjelder nesten overalt.`,
        les("Para qué", "Laget til boka", `En la aduana, un funcionario abrió las maletas una por una. Tenía que apuntar lo que llevaba cada familia, y tenía prisa. Preguntaba siempre lo mismo.

–¿Para qué quiere esto?

–La paleta, para trabajar –dijo un albañil–. Supongo que allí también se caen las casas.

–La semilla es de tomate. Para que mi hijo sepa a qué sabe un tomate.

–El termómetro lo llevo por si alguien tiene fiebre. Soy enfermera. Aunque no me dejen trabajar, lo llevo.

–La muñeca no es para nada. Es mía.

–Este libro es de física. Lo tengo que devolver a la biblioteca de Gijón. Lo saqué en octubre del 36, y se me ha hecho un poco tarde.

El funcionario apuntó: un libro.

La última de la fila llevaba una caja de zapatos atada con una cuerda. Dentro no había nada.

–Está vacía –dijo él.

–Ya lo sé. Es para que no me digan que llegué con las manos vacías.

Él la miró. Después apuntó, con letra muy clara: una caja.`, "<la aduana> lugar donde se controla lo que entra y sale de un país · <el funcionario> persona que trabaja para el Estado · <apuntar> escribir para no olvidar · <la paleta> murskje · <el albañil> persona que construye casas · <la fiebre> temperatura alta del cuerpo · <la fila> cola"),
        Tenk("Funksjonæren skriver «én bok» og «én eske». Hvorfor får vi vite akkurat disse to ordene, og ikke hva han skrev om resten?", "«Én bok» viser hvor lite lista forteller: Den sier ingenting om biblioteket, krigen eller humoren. «Én eske» viser det motsatte. Der kunne han skrevet «ingenting», men han skriver eska med tydelig bokstav, og det er en liten vennlighet. Han har forstått hva den er for."),
        `### <Aunque>: to meninger med ett ord

Med indikativ innrømmer du et faktum: <Aunque llueve, salgo.> Det regner. Med konjunktiv sier du at det ikke spiller noen rolle: <Aunque llueva, saldré.> Kanskje regner det, kanskje ikke. Konjunktiv kan også brukes om noe begge vet fra før, når poenget er «det endrer ingenting»: <Aunque sea tu hermano, no tiene razón.>`,
        { rad: [{ f: lapp("Es un hecho", ["Aunque el barco es", "viejo, flota."], { b: 290 }), t: "«Skipet er gammelt, men det flyter.»" }, { f: lapp("Da igual", ["Aunque el barco sea", "viejo, subiré."], { b: 290, farge: "#eaf1f3" }), t: "«Gammelt eller ei, jeg går om bord.»" }], t: "Norsk sier «selv om» begge ganger. Lytteren må gjette." },
        `### Når hele setningen ligger i fortid

Forteller du om noe som er over, må konjunktiven følge med bakover: <Le doy una llave para que abra> blir <Le di una llave para que abriera>. Formene heter <imperfecto de subjuntivo>, og de er hovedsaken i neste kapittel. I tekstene her møter du dem alt: <sin que nadie lo viera>, <antes de que cerraran>.`,
        les("La maleta de Hugo", "Lucía Romero, laget til boka", `Mi hermano Hugo se va a estudiar a Groninga. Sale el domingo. En su cama hay una maleta abierta y alrededor está toda la familia, dando consejos sin que nadie los haya pedido.

Mi padre ha metido una linterna, por si se va la luz. Mi madre ha metido un jamón envuelto en tres camisetas, para que no huela. Huele. Mi abuela le ha dado una estampa de san Cristóbal, aunque sabe que Hugo no cree en nada. «No hace falta que creas tú», le ha dicho. «Él ya sabe lo que tiene que hacer.»

Yo le he dicho que lleve menos cosas, a menos que piense llevar también un burro.

Por la noche lo encontré sentado en el suelo. Había sacado la linterna y el jamón, y luego los había vuelto a meter.

–No los necesito –me dijo–. Pero, si los dejo, mamá va a pensar que no me hacen falta ellos.

Cerramos la maleta entre los dos. Para que cerrara, tuve que sentarme encima.`, "<la linterna> luz que se lleva en la mano · <irse la luz> dejar de funcionar la electricidad · <envolver> poner algo alrededor · <la estampa> imagen pequeña de un santo · <hacer falta> ser necesario"),
        Feil("Mange skriver <para que entiendes> og <sin que decir nada>.", "<Para que entiendas.> Etter <para que> kommer alltid konjunktiv. <Sin decir nada.> Er det samme person, skal <que> bort."),
        Regel("Por si eller en caso de que", `Begge betyr «i tilfelle». <Por si> får vanligvis indikativ: <Llévate un abrigo por si hace frío.> <En caso de que> får konjunktiv: <Llévate un abrigo en caso de que haga frío.> Den første er vanligst i tale.`),
        Snakk("Legg fem ting fra sekken på bordet. De andre spør <¿Para qué quieres esto?> Svar med <para>, <para que>, <por si> og <aunque>, og aldri med det opplagte. En blyant er ikke <para escribir>.")
      ], oppg: [
        OS(1, "Infinitiv eller konjunktiv? Velg.", "Lleva la llave para (abrir / que abra) ella misma. | Me voy sin (despedirme / que me despida). | Te llamo para (saber / que sepas) la verdad: es mejor que te la diga yo. | Come algo antes de (salir / que salgas).", "abrir | despedirme | que sepas | salir"),
        OS(2, "Sett verbet i riktig form.", "Te lo cuento con tal de que no se lo (decir) a nadie. | Aunque (estar) cansada, ayer fui a trabajar. | No podemos salir a menos que (parar) la lluvia. | Deja la luz encendida para que los niños (poder) dormir.", "digas | estaba | pare | puedan"),
        ON(3, "Skriv på spansk:", "Jeg sier det for at du skal vite det. | Hun gikk uten at noen så henne. | Selv om det er dyrt, skal jeg kjøpe det. (uansett pris) | Ta med en paraply i tilfelle det regner.", "Te lo digo para que lo sepas. | Se fue sin que nadie la viera. / Salió sin que nadie la viera. | Aunque sea caro, lo compraré. | Lleva un paraguas por si llueve. / Llévate un paraguas en caso de que llueva."),
        O(4, "Oversett begge setningene så forskjellen blir tydelig på norsk. Skriv så en egen setning av hver type om <un amigo que llega tarde>. a) <Aunque tiene dinero, no lo presta.> b) <Aunque tenga dinero, no lo prestará.>", "a) Han har penger, men låner dem ikke bort. b) Om han så har penger, kommer han ikke til å låne dem bort. For eksempel: <Aunque llega tarde, siempre trae algo.> (Han kommer for sent, det er et faktum.) <Aunque llegue tarde, lo esperaré.> (Kommer han for sent, venter jeg likevel.)"),
        W(5, "<Tienes una caja de zapatos para irte de tu país y no volver. Elige cuatro cosas y explica cada una en unas 130 palabras. Usa «para que», «por si», «aunque» y «sin que».>", "<Primero meto un enchufe de mi cuarto. No sirve para nada en otro país, pero quiero tener algo que haya estado en la pared, aunque se rían de mí. Luego, las recetas de mi padre, que no cocina bien. Las llevo para que mis hijos sepan que la comida mala también se hereda. En tercer lugar, una piedra de la playa, cogida sin que nadie me viera, porque está prohibido llevárselas. Y por último un lápiz, por si no hay cobertura donde vaya. He pensado en meter una foto y al final no. Las fotos las tiene todo el mundo. Si me preguntan cómo era mi casa, prefiero enchufar el enchufe a nada y contarlo.>")
      ] },
      { navn: "Søkes: folk og land", ferd: ["es12-sokt"], km: "KM12623 KM12619", antall: 1, inn: [
        `I 1939 lette to parter etter hverandre uten å ha sett hverandre. Flyktningene søkte et land som ville ha dem. Chile søkte flyktninger som kunne noe. Begge deler skrives på spansk med konjunktiv, for ingen av dem visste ennå om den andre fantes.`,
        { tab: [["Situasjon", "Spansk", "Form"], ["du vet hvem det er", "<Busco al hombre que trajo el pan.>", "indikativ"], ["du har bare kravene", "<Busco un hombre que sepa hacer pan.>", "konjunktiv"], ["det finnes", "<Hay un país que acepta refugiados.>", "indikativ"], ["det finnes ikke", "<No hay ningún país que nos quiera.>", "konjunktiv"], ["du spør om det finnes", "<¿Hay alguien que hable francés?>", "konjunktiv"]], t: "Den første har <al>, fordi det er en bestemt mann. Den andre mangler <a>, for han er foreløpig bare et ønske." },
        `### Hvem var det plass til?

President Pedro Aguirre Cerda møtte sterk motstand. Mange chilenere mente at landet hadde nok med sine egne: Et jordskjelv i januar hadde drept titusener og gjort enda flere husløse. Presidenten svarte med å be om folk som kunne bygge, fiske og dyrke jord, og helst ikke intellektuelle. Neruda, som valgte ut passasjerene sammen med spanske hjelpeorganisasjoner, tok likevel med en del av dem.

Utvalget er omstridt. Noen historikere mener at han foretrakk kommunister og holdt anarkister ute. Andre viser til at alle de politiske gruppene var representert om bord. Dramatikeren José Ricardo Morales, som selv var passasjer, kalte det første for en myte. Du trenger ikke avgjøre det. Men når du skriver om det, må leseren få vite at det finnes et spørsmål.`,
        { rad: [{ f: lapp("SE BUSCAN", ["personas que sepan pescar", "que puedan trabajar ya", "que tengan un oficio"], { b: 340, farge: "#f4ead4" }), t: "Landet søker (laget til boka)" }, { f: lapp("SE BUSCA PAÍS", ["que no haga preguntas", "donde haya escuelas", "que nos quiera juntos"], { b: 340, farge: "#dfe9ea" }), t: "Familien søker (laget til boka)" }], t: "To annonser. Alle verbene står i konjunktiv, for ingen har svart ennå." },
        les("El oficio", "Laget til boka", `–Necesitamos gente que sepa hacer cosas con las manos –dijo el hombre de la mesa–. ¿Oficio?

Delante de él estaba un profesor de griego que se llamaba Evaristo Luna. Tenía las manos blancas y una mancha de tinta.

–Pescador –dijo.

El hombre levantó la vista.

–¿Conoce algún pez que viva en agua dulce y en agua salada?

Evaristo pensó en Homero. En Homero había muchos peces, pero ninguno con datos.

–El salmón –dijo de pronto una voz detrás de él.

Era un hombre pequeño, quemado por el sol, con una gorra.

–Mi socio es muy callado –explicó el de la gorra–. Lleva veinte años conmigo en el barco. No hay nadie que reme mejor.

El hombre de la mesa los miró a los dos. Miró las manos. Puso el sello.

Ya en la cola de las vacunas, Evaristo le preguntó por qué lo había hecho.

–Tengo un hijo de seis años –dijo el pescador– y no conozco a nadie que pueda enseñarle griego.

–¿Para qué quiere que aprenda griego?

–No tengo ni idea. Pero, si usted estaba dispuesto a remar por ello, algo tendrá.`, "<el oficio> trabajo que se aprende con la práctica · <la tinta> líquido para escribir · <el agua dulce> agua sin sal · <el socio> compañero de trabajo o de negocio · <remar> ro · <estar dispuesto a> aceptar hacer algo"),
        Tenk("Fiskeren sier <No hay nadie que reme mejor> og <no conozco a nadie que pueda enseñarle griego>. Den ene setningen er løgn og den andre er sann. Ser du det på verbet?", "Nei. Begge har <no … nadie que> + konjunktiv. Grammatikken sier bare hva slags påstand det er, ikke om den er sann. Den første er løgn for å hjelpe, den andre er den egentlige grunnen."),
        `### <Lo que quieras>

Ingenting er bestemt, og derfor er disse små uttrykkene fulle av konjunktiv. De er høflige på en avslappet måte, og du vil høre dem hver dag.`,
        { tab: [["Spørsmål", "Svar", "Norsk"], ["<¿Qué comemos?>", "<Lo que quieras.>", "Det du vil."], ["<¿Dónde quedamos?>", "<Donde te venga bien.>", "Der det passer deg."], ["<¿Cuándo salimos?>", "<Cuando digas.>", "Når du sier det."], ["<¿Cómo lo hago?>", "<Como puedas.>", "Så godt du kan."], ["<¿Quién puede venir?>", "<Quien tenga ganas.>", "Den som har lyst."]], t: "Sagt med riktig tone kan <lo que tú digas> også bety at samtalen er over." },
        Sam([["Amina", "¿Conoces algún café que abra antes de las ocho?"], ["Mateo", "Hay uno que abre a las siete, en la esquina."], ["Amina", "¿Y que tenga enchufes?"], ["Mateo", "Ese no tiene ni ventanas."], ["Amina", "Entonces quiero un café que no exista."], ["Mateo", "De esos hay muchos."]], ["Vet du om noen kafé som åpner før åtte?", "Det er en som åpner klokka sju, på hjørnet.", "Og som har stikkontakter?", "Den har ikke engang vinduer.", "Da vil jeg ha en kafé som ikke finnes.", "Av dem er det mange."], "Følg verbet: <abra> når hun leter, <abre> når han har funnet den, <tenga> når hun leter igjen."),
        Feil("Mange skriver <busco una persona que habla noruego> i en annonse.", "<Busco una persona que hable noruego.> Med <habla> sier du at du alt vet hvem det er, og da trenger du ingen annonse."),
        Vend("Se busca persona que …=Vi søker en person som …; No conozco a nadie que …=Jeg kjenner ingen som …; ¿Hay algo que pueda hacer?=Er det noe jeg kan gjøre?; No hay nada que me guste más que …=Det er ingenting jeg liker bedre enn …; Sea lo que sea, …=Hva det enn er, …; Diga lo que diga, …=Uansett hva han sier, …", "De to siste er faste uttrykk med verbet to ganger."),
        Snakk("Skriv hver deres annonse på en lapp: <Se busca amigo / profesor / vecino / planeta que …>, med tre krav. Bland lappene. Den som trekker en, må påstå at hen er den det søkes etter, og svare på spørsmål om alle kravene.")
      ], oppg: [
        OS(1, "Finnes den (f), eller letes det etter den (l)?", "Tengo una bicicleta que pesa nueve kilos. | Quiero una bicicleta que pese nueve kilos. | ¿Hay alguna bicicleta que pese menos? | Aquí está la que pesa menos.", "#f | #l | #l | #f"),
        OS(2, "Sett verbet i riktig form.", "No hay nadie en esta clase que (saber) ruso. | Hay una chica que (tocar) el arpa. | Necesitamos un médico que (poder) viajar mañana. | Haz lo que (querer, tú).", "sepa | toca | pueda | quieras"),
        ON(3, "Skriv på spansk:", "Vi søker en person som snakker norsk. | Jeg kjenner en kvinne som snakker norsk. | Er det noen som vet svaret? | Det er ingenting jeg kan gjøre.", "Buscamos una persona que hable noruego. | Conozco a una mujer que habla noruego. | ¿Hay alguien que sepa la respuesta? | No hay nada que pueda hacer. / No puedo hacer nada."),
        O(4, "Presidentens motstandere kunne skrevet: <Chile no necesita extranjeros.> Skriv et svar på 50–70 ord på spansk. Bruk minst to setninger av typen <gente que> + konjunktiv og én innrømmelse med <es verdad que>.", "For eksempel: <Es verdad que miles de chilenos han perdido su casa. Precisamente por eso necesitamos gente que sepa construirlas. No pedimos personas que vengan a mirar. Pedimos albañiles, pescadores y panaderos que quieran empezar de nuevo. Un país que acaba de caerse no debería tener miedo de otras dos mil manos.>"),
        W(5, "<Escribe un anuncio de unas 120 palabras para buscar algo imposible: una casa, un profesor, un verano … Al principio los requisitos parecen normales; al final, el lector entiende lo que de verdad buscas.>", "<Se busca piso en cualquier barrio. Que tenga dos habitaciones, o una grande. Que no sea muy caro y que esté cerca de una parada de autobús. No hace falta que tenga ascensor, aunque mi madre lo agradecería. Nos gustaría que la cocina diera a un patio, y que en el patio hubiera alguien que pusiera la radio por las mañanas. Si puede ser, que la tercera tabla del pasillo haga ruido. Que la ventana del salón cierre mal. Que en el marco de la puerta estén ya las marcas de lápiz con las fechas, la mía y la de mi hermano, hasta un metro cuarenta. Pagamos lo que haga falta. Sabemos que la casa vieja ya no está, pero preguntamos por si alguien sabe de una que se le parezca.>")
      ] },
      { navn: "Be, råde, kreve", ferd: ["es12-mandato"], km: "KM12619 KM12623", antall: 1, inn: [
        `Over to tusen mennesker i et skip for varer trenger regler. Køyene var tømret av bord nede i lasterommene. Alle som kunne, arbeidet: lagde mat, vasket, passet barn. Roser Bru, som var seksten, fikk beskjed om å ta seg av de små. Noen må ha sagt det til henne, og det kan sies på mange måter.`,
        { tab: [["Styrke", "Spansk", "Norsk"], ["forslag", "<Te sugiero que descanses.>", "Jeg foreslår at du hviler."], ["råd", "<Te aconsejo que descanses.>", "Jeg råder deg til å hvile."], ["bønn", "<Te pido que descanses.>", "Jeg ber deg hvile."], ["inntrengende", "<Te ruego que descanses.>", "Jeg ber deg innstendig om å hvile."], ["krav", "<Te exijo que descanses.>", "Jeg krever at du hviler."], ["forbud", "<Te prohíbo que trabajes.>", "Jeg forbyr deg å arbeide."]], t: "Alle får konjunktiv. Styrken ligger bare i det første verbet." },
        `### Hvem skal gjøre det?

Pronomenet foran viser hvem som får beskjeden, og det er også den personen som skal stå i verbet: <me pide que vaya>, <te pide que vayas>, <nos pide que vayamos>. Passer de to ikke sammen, blir mottakeren forvirret.`,
        { tab: [["Hvem får beskjeden", "Setningen"], ["jeg", "<El capitán me pide que baje.>"], ["du", "<El capitán te pide que bajes.>"], ["vi", "<El capitán nos pide que bajemos.>"], ["de", "<El capitán les pide que bajen.>"]], t: "Pronomen og verbending går i takt." },
        les("Avisos", "Oppslag laget til boka", `#**1**

Se ruega a los señores pasajeros que no cuelguen ropa en los cañones de aire. El aire es para respirar.

#**2**

El agua dulce es para beber. Está prohibido que se use para lavar. Quien quiera lavar, que use la del mar, que no se acaba.

#**3**

Hacen falta ocho personas que sepan pelar patatas y veinte que estén dispuestas a aprender. Se recomienda que traigan su propio cuchillo.

#**4**

El maestro pide que los niños de seis a doce años estén en cubierta a las nueve. Sugiere que vengan lavados. No lo exige.

#**5**

A quien haya encontrado una dentadura en la litera 214: su dueño le suplica que se la devuelva antes de la comida.

#**6**

Se ruega que no se discuta de política después de las once de la noche. (Añadido a lápiz: ni antes.)`, "<el cañón de aire> tubo por donde entra aire en el barco · <acabarse> no quedar más · <pelar> quitar la piel · <la cubierta> parte de arriba del barco · <la dentadura> dientes postizos · <suplicar> pedir con mucha fuerza · <añadido> escrito después"),
        Tenk("Ranger oppslagene etter hvor strenge de er. Hva forteller det om hvem som har makt om bord, og hva gjør de tre ordene med blyant?", "Strengest er nr. 2, <está prohibido>. Så kommer <se ruega>, <pide>, <se recomienda> og <sugiere>. Vannet er det eneste som forbys, for det kan man ikke erstatte. Læreren har minst makt og vet det. De tre ordene med blyant viser at en passasjer har svart: Oppslagene er en samtale, og regel nr. 6 blir ikke fulgt."),
        `### Én setning, to beskjeder

<Decir que> kan både opplyse og beordre. Bare verbet skiller dem. <Dice que viene> er en opplysning. <Dice que vengas> er en beskjed. Det samme gjelder <insistir en que>, <escribir que> og <gritar que>.`,
        { rad: [{ f: lapp("Información", ["Dice que comes poco.", "Insiste en que es tarde.", "Escribe que están bien."], { b: 320 }), t: "Hun sier at du spiser lite." }, { f: lapp("Orden", ["Dice que comas más.", "Insiste en que salgas.", "Escribe que no vayamos."], { b: 320, farge: "#f3e3dc" }), t: "Hun sier at du skal spise mer." }], t: "Dekk til overskriftene og avgjør etter verbet." },
        Sam([["Hugo", "¿Qué dice mamá?"], ["Lucía", "Que hace frío allí."], ["Hugo", "¿Solo eso?"], ["Lucía", "Que te pongas un jersey. Y que la llames."], ["Hugo", "Dile que ya lo llevo puesto."], ["Lucía", "Dice que no te cree y que le mandes una foto."]], ["Hva sier mamma?", "At det er kaldt der.", "Bare det?", "At du skal ta på deg en genser. Og at du skal ringe henne.", "Si til henne at jeg alt har den på.", "Hun sier at hun ikke tror deg, og at du skal sende et bilde."], "Fire opplysninger og tre beskjeder i samme samtale. Finn konjunktivene: <te pongas>, <la llames>, <mandes>."),
        `### <Que> alene

En setning som begynner med <que> og konjunktiv, er et ønske eller en beskjed der hovedsetningen er sløyfet: <Que tengas buen viaje.> <Que te mejores.> <Que pase el siguiente.> <Que nadie se mueva.> Spanjoler sier det mye oftere enn nordmenn sier «måtte du få en god reise».`,
        les("Me lo encargaron a mí", "Laget til boka. Situasjonen er ekte: Unge jenter passet de små om bord", `El segundo día me pidieron que me ocupara de los pequeños. Yo tenía dieciséis años y no me gustaban los niños. Pregunté si no había nadie que lo hiciera mejor. Me dijeron que seguro que sí, pero que estaba mareado.

Eran veintitrés. Al principio les exigí que se quedaran sentados. Se rieron. Después les prohibí que se acercaran a la barandilla, y desde ese momento no pensaron en otra cosa que en la barandilla. Una mujer mayor que pelaba patatas me observaba.

–No les digas que no se acerquen –me aconsejó–. Diles que te cuenten lo que ven desde aquí.

Les propuse que buscáramos un pájaro. El primero que viera uno podía ponerle nombre. Tardamos tres días. Era blanco y enorme, y lo llamaron Paquita, por la hermana de alguien.

Desde entonces me pedían cada mañana que los llevara a ver si volvía. Yo les decía que no gritaran, que los pájaros se asustan. Nunca volvió. Pero en cuatro semanas ninguno se cayó al agua, que era lo que me habían encargado.`, "<encargar> pedir a alguien que se ocupe de algo · <mareado> con ganas de vomitar por el movimiento · <la barandilla> lo que impide caer al agua · <observar> mirar con atención · <asustarse> sentir miedo de repente"),
        Regel("Når beskjeden er gitt i går", `Står hovedverbet i fortid, går konjunktiven også i fortid: <Me pide que vaya> blir <Me pidió que fuera>. Teksten over er full av slike: <que me ocupara>, <que se quedaran>, <que no gritaran>. Du trenger bare å kjenne dem igjen nå.`),
        Feil("Mange skriver <quiero ti ir> eller <él me pidió ir con él>.", "<Quiero que vayas. Me pidió que fuera con él.> Det engelske mønsteret <I want you to go> finnes ikke på spansk. Alltid <que>."),
        Vend("Le agradecería que …=Jeg ville sette pris på om De …; Haz el favor de + infinitiv=Vær så snill å …; Más vale que …=Det er best at …; Ni se te ocurra + infinitiv=Våg ikke å …; Por mí, que venga.=For min del kan hun gjerne komme.; No hace falta que …=Du trenger ikke …", "Fra det høfligste til det strengeste, og tilbake."),
        Snakk("Spill beskjedtelefon i grupper på fire. Den første sier en ordre (<Abre la ventana>). Den andre gir den videre: <Dice que abras la ventana>. Den tredje nekter med en grunn, og den fjerde melder tilbake: <Dice que no quiere, porque …> Bytt plass.")
      ], oppg: [
        OS(1, "Opplysning (o) eller beskjed (b)?", "Dice que llegas tarde. | Dice que llegues pronto. | Insiste en que cierres la puerta. | Insiste en que la puerta está cerrada.", "#o | #b | #b | #o"),
        OS(2, "Sett inn pronomen og verb, så beskjeden går til riktig person.", "El médico __ aconseja que (dormir) más. (til meg) | La profesora __ pide que (traer) el libro. (til dere, Spania) | Mi abuela __ ruega que no (gritar). (til oss) | El capitán __ prohíbe que (fumar). (til dem)", "me aconseja que duerma | os pide que traigáis | nos ruega que no gritemos | les prohíbe que fumen"),
        ON(3, "Skriv på spansk:", "Legen råder meg til å sove mer. | Moren min vil at jeg skal ringe henne. | Si til ham at han skal vente. | God bedring!", "El médico me aconseja que duerma más. / La médica me aconseja que duerma más. | Mi madre quiere que la llame. | Dile que espere. | Que te mejores."),
        O(4, "Skriv tre oppslag til et felles kjøkken på et studenthjem: ett vennlig, ett irritert og ett der noen har gitt opp. Ulike verb i hvert.", "For eksempel: <Os recordamos que los platos no se lavan solos. Os agradeceríamos que les echarais una mano.> · <Exijo que aparezca mi queso. Sé quién ha sido.> · <Que cada uno haga lo que quiera. Yo me he comprado un plato de papel.>"),
        W(5, "<Escribe unas 130 palabras de instrucciones para alguien que va a cuidar algo tuyo durante un mes (una planta, un hermano, un balcón). Usa al menos seis verbos diferentes para pedir, aconsejar y prohibir.>", "<Te agradezco mucho que te quedes con mi abuelo. Es muy fácil. Te pido que le leas el periódico por la mañana, pero te aconsejo que empieces por los deportes. Necesita que alguien pierda al dominó. No hace falta que pierdas siempre: con dos de cada tres basta. Te prohíbo que le digas la edad que tiene, aunque te la pregunte. Insistirá en que lo dejes conducir. Dile que el coche está en el taller. Lleva once años en el taller. Te sugiero que no abras el armario azul. Si lo abres, te ruego que lo cierres sin hacer comentarios. Por la noche, más vale que dejes una luz encendida en el pasillo. Dirá que no la necesita. Tú dile que es para ti.>")
      ] },
      { navn: "Det første døgnet", km: "KM12620 KM12623 KM12621", inn: [
        `Kildene er enige om at skipet la fra kai 4. august. De er uenige om når: Chiles nasjonalbibliotek skriver om morgenen, andre skriver om natta. Slik er det med det meste på denne reisen. Folk husker det de så, og det var ikke klokka.

Ingen vet heller nøyaktig hvor mange som var om bord. Ett tall er 2078 ved avreisen: 1200 menn, 418 kvinner og 460 barn. Andre kilder sier over 2200, og noen helt opp mot 2500. Noen komplett liste er aldri funnet.`,
        { f: F.soyler([["hombres", 1200, "#0a6a84"], ["mujeres", 418, "#b3541e"], ["niños", 460, "#2f6b46"]], { h: 200 }), t: "2078 personer, slik ett av regnskapene har det. <Según otra fuente, fueron más de 2200.>" },
        les("La primera noche", "Laget til boka. Ruta, køyene og koret er ekte", `Cuando dejaron de verse las luces, la gente siguió en la cubierta. Nadie quería ser el primero en bajar. Abajo estaban las literas, hechas a toda prisa con tablas nuevas, y olía a bosque y a pintura.

Inés encontró la suya. Encima dormía una niña; debajo, una señora que rezaba en voz baja para que no se hundiera el barco y, de paso, para que se hundiera otro, no dijo cuál.

–¿Le molesta que rece? –preguntó la señora.

–No. Me molesta que no me incluya.

–¿Cómo se llama?

–Inés.

La señora volvió a empezar.

A medianoche, unos vascos cantaban en la bodega de al lado. Cantaban tan bien que nadie les pidió que se callaran. Un hombre dijo que, cuando llegaran, iba a dormir una semana entera. Otro dijo que él no pensaba dormir hasta que viera tierra. Los dos roncaban a los cinco minutos.

Inés sacó un cuaderno. Quería escribir algo importante. Escribió la fecha. Luego escribió: «Hay una puerta. Está al fondo, a la derecha, y no cierra». Lo subrayó para que no se le olvidara contárselo a alguien.`, "<hundirse> ir al fondo del mar · <rezar> hablar con Dios · <de paso> al mismo tiempo · <incluir> poner dentro de un grupo · <roncar> hacer ruido al dormir · <subrayar> poner una línea debajo de una palabra"),
        Tenk("Hvor har du møtt Inés og døra før? Hva har forandret seg siden da?", "I køen i første del ville mannen bak henne ha en dør han kunne lukke. Nå finnes det en dør, men den lar seg ikke lukke. Inés skriver det ned for å fortelle det til noen, kanskje til ham. Ønsket er halvveis oppfylt, og hun er blitt en som tar vare på det."),
        `### Det som ble skrevet om bord

Mange skrev den natta og i ukene som fulgte: brev, dagbøker, lister. Noen av passasjerene gjorde mer enn det. De laget ei avis. Den ble skrevet på maskin og slått opp på veggen, så alle kunne lese den. Etter ankomsten ble den borte. Noen av dem som var med, nevnte den i intervjuer som gamle, omtrent slik man nevner et værelse i et hus som er revet.

I flere tiår var det ingen som hadde sett et eneste nummer. Hvor ble det av den? Spørsmålet står åpent til siste kapittel. Inntil videre må vi klare oss med det folk husket, det andre skrev, og det som kan regnes ut.`,
        { tab: [["Hva er det?", "Form", "Eksempel fra kapittelet"], ["påstand", "indikativ", "<Creo que nos darán plaza.>"], ["ønske, følelse, tvil", "konjunktiv", "<Dudo que nos devuelvan.>"], ["ikke skjedd ennå", "konjunktiv", "<Cuando llegues, escribe.>"], ["hensikt, betingelse", "konjunktiv", "<Para que no se le olvidara.>"], ["leter, eller finnes ikke", "konjunktiv", "<No hay nadie que reme mejor.>"], ["bønn, råd, forbud", "konjunktiv", "<Te aconsejo que bajes.>"], ["samme person", "infinitiv", "<Quiero bajar.>"]], t: "Hele kapittelet på sju linjer." },
        Snakk("Hva ville du skrevet i notatboka den første natta? Én setning hver, uten å nevne følelser. Les dem høyt etter hverandre, uten kommentarer."),
        `### Test deg selv

Her er alle reglene blandet, og det står ikke hvilken som gjelder.`
      ], oppg: [
        OS(1, "Indikativ, konjunktiv eller infinitiv? Skriv bare navnet på formen til det uthevede verbet.", "Quiero que **vengas**. | Sé que **vienes**. | Quiero **venir**. | No conozco a nadie que **venga**.", "#konjunktiv | #indikativ | #infinitiv | #konjunktiv"),
        OS(2, "Sett verbet i riktig form.", "En cuanto (parar) de llover, salimos todos. Fue ayer. | Te pido que me (escuchar). | ¿Hay alguien que (tener) un mapa? | Aunque (ser) tarde, te llamaré. No me importa la hora. | Creo que el barco (salir) mañana a las seis.", "paró | escuches | tenga | sea | sale / saldrá"),
        ON(3, "Skriv på spansk:", "Jeg håper du får plass. | Når du finner et hus, skriv til meg. | Hun ga meg en nøkkel uten at noen så det. | Kapteinen ber oss gå ned. | Jeg leter etter noen som kan synge.", "Espero que consigas plaza. / Espero que tengas plaza. | Cuando encuentres una casa, escríbeme. | Me dio una llave sin que nadie lo viera. | El capitán nos pide que bajemos. | Busco a alguien que sepa cantar."),
        O(4, "Rett de fem feilene: <Querida Inés: Espero que estás bien. Cuando tendré una casa, quiero que vienes a verme. Aquí no hay nadie que sabe hacer café. Te escribo para que no me olvidas.>", "<Querida Inés: Espero que estés bien. Cuando tenga una casa, quiero que vengas a verme. Aquí no hay nadie que sepa hacer café. Te escribo para que no me olvides.>"),
        W(5, "<Escribe la primera página del cuaderno de alguien del barco, unas 150 palabras. No cuentes qué siente. Incluye un objeto, una promesa, un consejo de otra persona y algo que no exista.>", "<Viernes, 4 de agosto. Litera 88, la de en medio. Me ha tocado al lado de un violín y de su dueño, que pide perdón cada vez que se mueve. Antes de subir, una mujer del puerto me metió una naranja en el bolsillo sin que yo se la pidiera. Me aconsejó que no me la comiera hasta que tuviera mucha sed. Son las doce y todavía la tengo. He prometido a mi hermana que le escribiré en cuanto lleguemos. No le he dicho que no sé su dirección. Dice el del violín que en Chile hay un desierto donde no ha llovido nunca y que allí las cosas no se estropean. Quiero que alguien me lleve. Busco un sitio donde se pueda dejar una naranja y que siga allí dentro de veinte años. El del violín dice que eso no existe. Le he pedido que toque algo. Dice que le faltan dos cuerdas, pero que lo va a intentar, con tal de que nadie mire.>")
      ] }
    ],
    sam: ["Hva må du spørre om i stedet for «er det sant»?", "Lag en vane og et løfte av den samme setningen med <cuando>.", "Forklar hvorfor en annonse må ha konjunktiv.", "Gi samme råd på tre styrkegrader.", "Når holder det med infinitiv? Tre eksempler fra tre deler.", "Hvor mange var det om bord? Svar på spansk, med kilde og forbehold."],
    samf: F.svg(640, 300, `<rect x="2" y="2" width="636" height="296" rx="10" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="320" y="38" font-size="21" font-weight="800" text-anchor="middle" fill="var(--ink)">¿Qué hace la frase principal?</text><rect x="22" y="56" width="180" height="222" rx="8" fill="#5d6f78" fill-opacity=".15"/><text x="112" y="88" font-size="20" font-weight="800" text-anchor="middle" fill="var(--ink)">Afirma</text>${["creo que", "sé que", "cuando (siempre)", "hay uno que"].map((t, i) => `<text x="112" y="${124 + i * 32}" font-size="18" text-anchor="middle" fill="var(--ink)">${t}</text>`).join("")}<text x="112" y="264" font-size="18" font-weight="800" text-anchor="middle" fill="var(--ink)">INDICATIVO</text><rect x="216" y="56" width="402" height="222" rx="8" fill="#0a6a84" fill-opacity=".15"/><text x="417" y="88" font-size="20" font-weight="800" text-anchor="middle" fill="var(--ink)">Desea, teme, duda, pide, busca</text>${[["quiero que", "para que"], ["no creo que", "sin que"], ["cuando (mañana)", "antes de que"], ["¿hay alguien que …?", "te pido que"]].map(([a, b], i) => `<text x="236" y="${124 + i * 32}" font-size="18" fill="var(--ink)">${a}</text><text x="444" y="${124 + i * 32}" font-size="18" fill="var(--ink)">${b}</text>`).join("")}<text x="417" y="264" font-size="18" font-weight="800" text-anchor="middle" fill="var(--ink)">SUBJUNTIVO</text>`, { alt: "Oversikt: påstår hovedsetningen noe, kommer indikativ. Ønsker, frykter, tviler, ber eller leter den, kommer konjunktiv", maks: 640 })
  }]);
}];
