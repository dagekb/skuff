/* Spansk VG2, kapittel 3: Tone og stil. Tråden: livsløpet til skipet, hva folk om bord ble, og heftet «Chile os acoge» med tiltaleformen «os». Kildene står i faktatabellen i spansk-12.js.
   Innholdet i heftet gjengis ikke, bare tittel, format og hvem som laget det. */
BOKER["spansk-12"].mer = [...(BOKER["spansk-12"].mer || []), () => {
  const { ut, gloser, boy, Sam, lapp, tid, les, O, OS, ON, W, Feil, Regel, Tenk, Snakk, Visste, Gjor, Eks, B, Modell, Vend, skip } = BOKER["spansk-12"].verktoy();
  return ut([{
    navn: "Tone og stil", laer: ["å skrive om det som blir gjort, når det ikke er så viktig hvem som gjør det", "å velge mellom <ser> og <estar> og mellom fem måter å si «bli» på", "å bygge avsnitt leseren kan følge", "å treffe tonen, også i en klage", "å finne dine egne feil før andre gjør det"],
    inn: [`Da passasjerene gikk om bord i 1939, fikk de et lite hefte. Det var på tolv sider, omtrent så stort som en konvolutt, og het <Chile os acoge>: Chile tar imot dere. Grafikeren Mauricio Amster hadde formgitt det. Teksten var av Neruda og av Alonso de Ercilla, en soldat og dikter som skrev om Chile på 1500-tallet.

Tittelen er på tre ord, og den er et godt eksempel på hva dette kapittelet handler om. Hvem er det som snakker? Hvem er <os>? Hva ville vært annerledes om det sto <Se aceptan refugiados>? Innholdet er nesten det samme. Tonen er en annen.`,
      { rad: [{ f: F.svg(300, 380, `<rect x="10" y="8" width="246" height="364" fill="#f4ead4" stroke="#7d7768" stroke-width="2"/><path d="M26 8V372" stroke="#7d7768" stroke-width="1.5"/><text x="141" y="112" font-size="40" font-weight="800" text-anchor="middle" fill="#9c3b2a">Chile</text><text x="141" y="158" font-size="40" font-weight="800" text-anchor="middle" fill="#26333c">os acoge</text><path d="M60 300L112 214L142 258L176 196L226 300Z" fill="#5d7f8c"/><path d="M176 196L160 224L176 220L190 228Z" fill="#fff"/><path d="M60 300H226" stroke="#26333c" stroke-width="3"/><path d="M60 314Q82 306 102 314T144 314T186 314T226 314" fill="none" stroke="#26333c" stroke-width="2.5"/>`, { alt: "Tegning av et lite hefte med tittelen Chile os acoge", maks: 200 }), t: "Slik kunne et hefte se ut. Det ekte ser annerledes ut." }, { f: F.svg(300, 380, `<rect x="10" y="8" width="276" height="364" fill="#fffdf4" stroke="#7d7768" stroke-width="2"/><text x="148" y="80" font-size="26" font-weight="800" text-anchor="middle" fill="#25221c" letter-spacing="2">AVISO</text><path d="M40 96H256" stroke="#25221c" stroke-width="2"/>${["Se aceptan", "refugiados", "con oficio."].map((t, i) => `<text x="148" y="${156 + i * 36}" font-size="27" text-anchor="middle" fill="#25221c">${t}</text>`).join("")}<circle cx="220" cy="314" r="34" fill="none" stroke="#9c3b2a" stroke-width="4"/><path d="M196 314H244" stroke="#9c3b2a" stroke-width="4"/>`, { alt: "Et oppslag med teksten Se aceptan refugiados con oficio", maks: 200 }), t: "Samme sak, annen tone. Laget til boka." }], t: "Til venstre snakker noen til deg. Til høyre snakker ingen." }],
    del: [
      { navn: "Skipet ble bygd, omdøpt, senket", ferd: ["es12-pasiva"], km: "KM12621 KM12623", antall: 1, inn: [
        `Et skip gjør nesten ingenting selv. Det blir bygd, kjøpt, malt, fylt og senket. Skal du fortelle livet til et skip, trenger du passiv: setninger der den som får noe gjort med seg, står først.`,
        { tab: [["Måte", "Eksempel", "Hvor du møter den"], ["<se> + verb", "<Se vende barco.>", "skilt, annonser, tale"], ["<ser> + partisipp", "<El barco fue hundido.>", "aviser, historie"], ["verb i <ellos>-form", "<Hundieron el barco.>", "tale"]], t: "Alle tre lar være å si hvem. I tale er den siste vanligst." },
        les("Vida de un barco", "Etter skipsregistre og sjøhistoriske kilder", `El barco fue construido en Dunkerque al final de la Primera Guerra Mundial. Le pusieron el nombre de un explorador, *Jacques Cartier*. En 1930 fue rebautizado: desde entonces se llamó *Winnipeg*. Se utilizaba para llevar café, madera y unas cuantas docenas de pasajeros.

En el verano de 1939 fue alquilado para un viaje especial. Las bodegas se llenaron de literas, se instalaron cocinas y se pintó lo que se pudo. El 4 de agosto salió de Trompeloup con más de dos mil personas. El 3 de septiembre estaba vacío otra vez.

Casi todos los relatos terminan ahí. El barco, en cambio, siguió. En mayo de 1941 fue detenido en el Caribe por la marina holandesa, con más de setecientas personas a bordo. Después fue puesto al servicio de los Aliados. La noche del 22 de octubre de 1942, cuando navegaba de Liverpool a Canadá, fue alcanzado por los torpedos de un submarino alemán.

Se hundió. Las ciento noventa y dos personas que iban a bordo fueron rescatadas.

Hoy está en el fondo del Atlántico. Cuando se habla de él, se habla siempre del mismo viaje. Los otros, los del café, no se mencionan.`.replace(/\*/g, ""), "<el explorador> persona que viaja a lugares desconocidos · <rebautizar> cambiar el nombre · <alquilar> usar algo a cambio de dinero · <los Aliados> los países que lucharon contra Alemania · <el torpedo> arma que se mueve debajo del agua · <el submarino> barco que navega bajo el agua"),
        { f: F.tidslinje([[1918, "construido", "#5d6f78"], [1930, "rebautizado", "#5d6f78"], [1939, "el viaje", "#b3541e"], [1942, "hundido", "#0a6a84"]], { fra: 1915, til: 1945, alt: "Tidslinje fra 1918 til 1942: bygd, omdøpt, reisen, senket" }), t: "Tjuefire år på havet. Vi husker tretti dager." },
        Tenk("Hvem er den handlende i hver setning med <fue>? To steder står det med <por>. Hvorfor er de andre utelatt?", "Den nederlandske marinen er nevnt med <por>, og det samme er torpedoene. Hvem som bygde, omdøpte og leide, er utelatt, fordi fortellingen følger skipet og ikke eierne. Hadde emnet vært SERE, ville det stått <El SERE alquiló el barco>."),
        `### Samsvar

Med <se> retter verbet seg etter det som blir gjort noe med: <Se vende piso>, men <Se venden pisos>. Med <ser> retter partisippet seg også etter kjønnet: <El barco fue construido>, <Las placas fueron colocadas>. Den som gjorde det, kommer til slutt med <por>.`,
        { tab: [["Aktiv", "Passiv"], ["<Los obreros instalaron las cocinas.>", "<Las cocinas fueron instaladas por los obreros.>"], ["<Un submarino hundió el barco.>", "<El barco fue hundido por un submarino.>"], ["<Publicarán la lista mañana.>", "<La lista será publicada mañana.>"], ["<Han detenido a dos hombres.>", "<Dos hombres han sido detenidos.>"]], t: "Tida i det aktive verbet flytter over til <ser>. Partisippet gjør resten." },
        `### Handling eller resultat

<La puerta fue cerrada a las diez> forteller at noen lukket den. <La puerta está cerrada> forteller hvordan den er nå. Norsk skiller mellom «ble» og «er», og det hjelper deg her: «ble» blir <fue>, «er» blir <está>.

Norsk «man» er som regel <se> med verb i entall: <Aquí se come bien. No se puede fumar.> I overskrifter faller hjelpeverbet bort: <Detenidos dos ladrones de naranjas.>`,
        gloser("avis"),
        Feil("Mange bruker <fue> + partisipp i hver setning, som i norske aviser: <Las cartas fueron leídas y las maletas fueron abiertas.>", "<Se leyeron las cartas y se abrieron las maletas.> På spansk er <se> vanligere enn <ser>-passiv i nesten alle tekster. Spar <fue> til historie og nyheter."),
        Regel("Indirekte objekt kan ikke bli subjekt", `På norsk går det an å si «Han ble gitt en medalje». På spansk går det ikke. Du må si <Le dieron una medalla>. Det samme gjelder «Jeg ble fortalt at»: <Me contaron que>.`),
        Snakk("Fortell livet til en gjenstand i rommet uten å nevne noe menneske: <Fue fabricada en …>, <Se compró …>, <La han usado para …>. De andre gjetter hva det er.")
      ], oppg: [
        OS(1, "Handling (h) eller resultat (r)?", "La tienda fue cerrada por la policía. | La tienda está cerrada. | El libro está escrito en gallego. | El libro fue escrito en 1950.", "#h | #r | #r | #h"),
        OS(2, "Sett verbet i riktig form.", "Se (buscar) camareros. | Se (hablar) noruego. | Las cartas fueron (escribir) a mano. | Los barcos fueron (construir) en Francia.", "buscan | habla | escritas | construidos"),
        ON(3, "Skriv på spansk:", "Byen ble grunnlagt i 1541. | Her selges det bøker. (bruk <se>) | Døra er åpen. | Skipet ble senket av en ubåt.", "La ciudad fue fundada en 1541. | Aquí se venden libros. | La puerta está abierta. | El barco fue hundido por un submarino."),
        O(4, "«Det ble gjort feil.» Politikere og bedrifter skriver gjerne slik. Oversett setningen til spansk på to måter. Skriv den så aktivt, med et subjekt, og si hva leseren får vite som hun ikke fikk før.", "<Se cometieron errores. Fueron cometidos errores.> Aktivt, for eksempel: <El director cometió errores.> Nå vet leseren hvem som har ansvaret. Passiv er nyttig når det ikke betyr noe hvem det var, men den kan også gjemme den det gjelder."),
        W(5, "<Escribe la vida de un objeto viejo en unas 130 palabras, como si fuera una noticia o una página de un museo. Usa las tres maneras de evitar el sujeto. En la última frase, di por fin quién lo hizo.>", "<Abrigo de señora, lana gris, talla 40. Fue cosido en Badajoz hacia 1961. En los años setenta se acortó diez centímetros, y los botones originales fueron sustituidos por otros más grandes. Lo han arreglado al menos cuatro veces. En el bolsillo izquierdo se encontró un billete de tren a Hamburgo, sin usar. Se desconoce por qué no se usó. El forro está muy gastado en el hombro derecho, donde seguramente se apoyaba una cabeza. El abrigo fue llevado a una tienda de segunda mano en 2019 y se vendió en diez minutos. Ahora se ve de vez en cuando en la línea 27. Según una etiqueta pequeña que no se aprecia a primera vista, lo cosió mi abuela.>")
      ] },
      { navn: "Hva ble de?", ferd: ["es12-serestar2"], km: "KM12623 KM12620", antall: 1, inn: [
        `Blant barna om bord var en gutt på tolv og ei jente på seksten som begge ble malere. En ingeniør ble avismann. En hel gruppe mennesker ble chilenere. Norsk bruker «ble» om alt dette. Spansk spør først: Hva slags forandring var det?`,
        { tab: [["Forandring", "Verb", "Eksempel"], ["rask, går over", "<ponerse>", "<Se puso pálida.>"], ["varig, i personligheten", "<volverse>", "<Se volvió desconfiado.>"], ["valgt: yrke, tro, parti", "<hacerse>", "<Se hizo pintora.>"], ["det man sitter igjen med", "<quedarse>", "<Se quedó sin país.>"], ["til noe helt annet", "<convertirse en>", "<Se convirtió en un símbolo.>"], ["etter mye arbeid", "<llegar a ser>", "<Llegó a ser decano.>"]], t: "Spør: Går det over? Ble det valgt? Hva er igjen?" },
        { f: F.svg(640, 292, `<text x="24" y="34" font-size="20" font-weight="800" fill="var(--ink)">«Bli»: fire spørsmål</text>${[["Går det over av seg selv?", "ponerse", "#c98a1b"], ["Har noen valgt det?", "hacerse", "#2f6b46"], ["Er noe borte etterpå?", "quedarse", "#b3541e"], ["Er det blitt noe helt annet?", "convertirse en", "#0a6a84"]].map(([q, v, c], i) => `<rect x="20" y="${52 + i * 58}" width="350" height="46" rx="8" fill="${c}" fill-opacity=".15"/><text x="36" y="${82 + i * 58}" font-size="19" fill="var(--ink)">${q}</text><path d="M374 ${75 + i * 58}H420M410 ${68 + i * 58}l11 7-11 7" fill="none" stroke="var(--ink)" stroke-width="2.5"/><text x="436" y="${82 + i * 58}" font-size="21" font-weight="800" fill="var(--ink)">${v}</text>`).join("")}`, { alt: "Fire spørsmål som fører til ponerse, hacerse, quedarse og convertirse en", maks: 540 }), t: "Ingen av dem passer? Da er det som regel <volverse>." },
        les("Lo que fueron", "Korte livsløp etter kildene. Tallene er alderen om bord", `#**Roser Bru, 16**

Se ocupó de los niños durante el viaje. En Santiago estudió Bellas Artes y se hizo pintora y grabadora. En 1958 viajó a España, y al principio no la dejaron salir: estaba en una lista por ser hija de un político. En 2015 recibió el Premio Nacional de Artes Plásticas.

#**José Balmes, 12**

De niño ya había cruzado a pie una frontera. Se hizo pintor, se hizo chileno en 1947 y llegó a ser decano de la facultad. En 1973 se quedó otra vez sin país. Tuvo tres exilios.

#**Víctor Pey, 23**

Era ingeniero. Diseñó con su hermano las obras del puerto de Arica. Después se convirtió en dueño de un periódico, *Clarín*, que fue cerrado el día del golpe. Pasó décadas pidiendo justicia en los tribunales. Murió con más de cien años.

#**El barco, 21**

Era un carguero y se convirtió en un símbolo. No llegó a saberlo.`.replace("*Clarín*", "Clarín"), "<la grabadora> artista que hace imágenes con planchas de metal o madera · <el decano> director de una facultad · <diseñar> hacer el plan de algo · <el tribunal> lugar donde se decide según la ley · <el carguero> barco de carga"),
        `### <Ser> og <estar> skifter mening

Med noen adjektiv får du to ulike ord på norsk. Å velge feil er ikke bare en skrivefeil, det er en annen opplysning.`,
        { tab: [["Ord", "med <ser>", "med <estar>"], ["<listo>", "smart", "klar"], ["<aburrido>", "kjedelig", "kjeder seg"], ["<malo>", "ond, dårlig", "syk"], ["<rico>", "rik", "god på smak"], ["<verde>", "grønn", "umoden"], ["<seguro>", "trygg (om ting)", "sikker på noe"], ["<orgulloso>", "hovmodig", "stolt"]], t: "<Ser> sier hva noe er. <Estar> sier hvordan det er med det nå." },
        `Steder er en egen sak. Ting og folk <están>. Arrangementer <son>, for de finner sted: <El teatro está en el centro. El concierto es en el teatro.>`,
        les("No soy aburrido, estoy aburrido", "Jonas Aune, laget til boka", `En Sevilla me invitaron a una comida familiar de diecisiete personas. Yo había estudiado mucho. Estaba listo, o eso creía.

La madre de Lucía me preguntó si quería más gazpacho. Le dije que no, gracias, que era muy rico. Me felicitó. Dijo que no se notaba.

Después me preguntaron por Noruega. Conté que en invierno mis amigos y yo éramos aburridos. Hubo un silencio. El padre dijo que seguro que no era para tanto.

Hacía treinta y nueve grados. Un tío me preguntó qué tal estaba, y yo quería decir que tenía calor. Lo que dije fue otra cosa, con «estar», que en español no se dice en una comida familiar. Lucía se metió debajo de la mesa a buscar una servilleta. La abuela me sirvió agua con mucho hielo.

Me puse rojo. No me volví loco ni me hice monje, aunque lo pensé. Me quedé callado hasta el café.

Al despedirnos, la abuela me cogió la mano.

–Eres muy listo –me dijo–. Pero todavía no estás listo.

He apuntado la frase en la primera página de la gramática.`, "<el gazpacho> sopa fría de tomate · <felicitar> decir «enhorabuena» · <no ser para tanto> no ser tan grave · <la servilleta> tela o papel para limpiarse la boca · <el monje> hombre que vive en un monasterio"),
        Tenk("Hva trodde Jonas at han sa i de to første feilene, og hva hørte familien?", "Han ville si at gazpachoen var god (<está muy rico>). Med <era> ble det «jeg takker nei, den er veldig rik», og moren svarte som om Jonas hadde snakket om seg selv. Så ville han si at de kjeder seg (<estamos aburridos>), men sa at de er kjedelige mennesker (<éramos aburridos>)."),
        Feil("Mange skriver <la fiesta está en mi casa> og <soy caliente>.", "<La fiesta es en mi casa.> Det som finner sted, får <ser>. <Tengo calor.> Varm, kald, sulten, tørst og redd heter <tener calor, frío, hambre, sed, miedo>."),
        Snakk("Den ene sier en forandring på norsk («ble rasende», «ble veterinær», «ble alene»). Den andre svarer med verb og en hel setning. Er dere uenige, må begge forklare hvilken slags forandring de ser for seg. Noen ganger går flere verb an.")
      ], oppg: [
        OS(1, "<Ser> eller <estar>? Velg.", "El concierto (es / está) en el parque. | El parque (es / está) lejos. | Esta sopa (es / está) muy rica, dame más. | Mi hermana (es / está) lista para salir.", "es | está | está | está"),
        OS(2, "Velg mellom <ponerse, hacerse, quedarse> og <convertirse en>, og bøy i <indefinido>.", "Mi prima __ bombera. | Cuando lo vio, Iván __ blanco. | El pueblo __ un museo. | Tras la guerra, muchos __ sin casa.", "se hizo | se puso | se convirtió en | se quedaron"),
        ON(3, "Skriv på spansk:", "Hun ble nervøs. | Han ble lærer. | Festen er hjemme hos meg. | Jeg er sikker på at hun kommer.", "Se puso nerviosa. | Se hizo profesor. | La fiesta es en mi casa. | Estoy seguro de que viene. / Estoy segura de que viene."),
        O(4, "<Se quedó solo> og <se volvió solitario> handler begge om en som er alene. Skriv to setninger til hver, så forskjellen vises uten at du forklarer den.", "For eksempel: <Se quedó solo. En la mesa había cinco sillas y un plato.> og <Se volvió solitario. Cuando sonaba el timbre, apagaba la luz.> I det første er de andre borte. I det andre er det han som har forandret seg."),
        W(5, "<Cuenta la vida de alguien en unas 130 palabras usando seis verbos de cambio diferentes. No uses ninguna fecha.>", "<De niña, Marga se ponía enferma cada vez que había examen de gimnasia. Un verano se quedó sin amigas porque todas se fueron a la costa, y empezó a correr, al principio para llegar antes al quiosco. Se volvió obsesiva con los zapatos. En el instituto se hizo socia de un club y, sin que nadie se lo explicara, se convirtió en la persona a la que las demás miraban antes de salir. Nunca llegó a ser campeona. Quedó cuarta tantas veces que una vez le regalaron una medalla de chocolate. Se puso a llorar, pero de risa. Cuando se hizo mayor, se quedó con la pista vieja del barrio y con doce niños que odiaban la gimnasia. Los días de examen, les escribe un justificante.>")
      ] },
      { navn: "En tråd å holde i", ferd: ["es12-bindeord2"], km: "KM12622 KM12623", antall: 1, inn: [
        `To elever har de samme tre argumentene. Den ene får mye bedre karakter. Ofte skyldes det ord på fem–ti bokstaver som ikke sier noe om saken i det hele tatt, men som forteller leseren hva hver setning skal gjøre.`,
        { tab: [["Jobb", "Nøytralt", "Mer formelt"], ["legge til", "<además, también>", "<asimismo>"], ["motsette", "<pero, sin embargo>", "<no obstante>"], ["sammenligne", "<en cambio, mientras que>", "<por el contrario>"], ["gi grunn", "<porque, como>", "<ya que, puesto que>"], ["trekke følge", "<así que, por eso>", "<por lo tanto, en consecuencia>"], ["forklare", "<o sea>", "<es decir>"], ["avslutte", "<al final, total>", "<en conclusión, en resumen>"]], t: "Hold deg i én kolonne gjennom hele teksten. <O sea> og <total> hører hjemme i tale." },
        `### Ett avsnitt, én tanke

Et godt avsnitt kan sies i én setning. Det begynner med en påstand, går videre med en grunn eller et eksempel og tar gjerne en innvending før det stopper. Blir du i tvil om hvor avsnittet skal slutte, spør: Snakker jeg fortsatt om det samme?`,
        Modell([["Los trenes de noche deberían volver a toda Europa.", "Påstanden. Kort, og den tåler å bli motsagt."], ["Quien duerme en un tren no gasta un día de viaje, ya que llega por la mañana al centro de la ciudad.", "Grunnen, med ya que + verb."], ["Además, contamina mucho menos que un avión.", "En grunn til. Además sier at den støtter den første."], ["Es cierto que los billetes son caros y que no todo el mundo duerme bien en una litera.", "Innvendingen. Es cierto que varsler at det kommer et men."], ["No obstante, el precio depende en parte de los impuestos, y eso se puede cambiar.", "Svaret på innvendingen."], ["Lo de los ronquidos, en cambio, no tiene solución política.", "En tørr avslutning. En cambio setter to ting opp mot hverandre."]], "<«A favor de la litera»>, laget til boka. Ta bort bindeordene, og les teksten høyt. Da er den seks påstander i en haug.", ["Avsnittet", "Hva setningen gjør"]),
        `### Hva kommer etter?

Noen bindeord trenger et substantiv, andre trenger et verb. Det er her gode tekster ofte sprekker.`,
        { tab: [["+ substantiv", "+ setning med verb"], ["<debido a la lluvia>", "<ya que llovía>"], ["<gracias a tu ayuda>", "<porque me ayudaste>"], ["<a pesar del frío>", "<aunque hacía frío>"], ["<a causa de la huelga>", "<como había huelga, …>"], ["<en vez de quejarte> (infinitiv)", "<mientras que tú te quejas>"]], t: "<Como> i betydningen «siden» står alltid først i setningen." },
        les("Un argumento de pasillo", "Camila Rojas, laget til boka", `Mi hermano Andrés y yo discutimos por la ventana del cuarto. Él quiere dormir con ella abierta. Yo, en cambio, quiero vivir.

Por un lado, él dice que el aire frío es sano. Por otro, tiene tos desde octubre. Le he explicado que una cosa podría tener relación con la otra; es decir, que se está matando. Me contesta que correlación no es causa, porque este año tiene estadística.

Así que hicimos un experimento. La primera semana durmió él junto a la ventana, ya que era su idea. La segunda dormí yo. Además, apuntamos la temperatura, las horas de sueño y el número de veces que tosió cada uno.

Los resultados fueron claros. Andrés tosió lo mismo las dos semanas. Yo, sin embargo, dormí mejor con la ventana abierta.

En consecuencia, he tirado el papel.

No obstante, mi madre lo encontró en la basura, lo leyó entero y abrió todas las ventanas de la casa. Por lo tanto, ahora tenemos frío los tres. En resumen: la ciencia avanza, pero conviene saber cuándo parar.`, "<el argumento> razón que se da en una discusión · <sano> bueno para la salud · <la tos> hoste · <la causa> lo que hace que algo pase · <la basura> lo que se tira · <avanzar> ir hacia delante"),
        Tenk("Teksten er morsom blant annet på grunn av bindeordene. Hvordan?", "Hun bruker formelle ord som <en consecuencia> og <por lo tanto> om en krangel på et soverom. Oppbygningen lover logikk, mens det som skjer, er at hun kaster beviset. Jo strengere bindeord, jo tydeligere blir det at hun ikke følger dem."),
        { tab: [["Et middels svar", "Et godt svar"], ["<Yo pienso que los móviles son malos y los alumnos miran el móvil y no escuchan y también hay problemas en el recreo. Pero también son buenos. Pero depende.>", "<Creo que el móvil debería quedarse fuera del aula. Distrae al que lo mira y también al de al lado. Es cierto que sirve para buscar información; sin embargo, para eso basta con encenderlo cuando haga falta.>"]], t: "Spørsmålet var om mobilen hører hjemme i timen. Til venstre: tre ganger <y>, to ganger <pero>, ingen begrunnelse. Til høyre: én tanke, én innvending, ett svar." },
        Regel("Komma og semikolon", `Bindeord først i setningen får komma etter seg: <Además, …> <Sin embargo, …> Står de inne i setningen, får de komma på begge sider: <Yo, en cambio, …> Foran <sin embargo> midt i en lang setning bruker spansk gjerne semikolon.`),
        Feil("Mange skriver <a pesar de hacía frío> og <debido a llovía>.", "<Aunque hacía frío. Debido a la lluvia.> Trenger du verb, kan du også si <a pesar de que hacía frío> og <debido a que llovía>."),
        Snakk("Hver får tre kort: <sin embargo>, <por lo tanto> og <es decir>. Diskuter om skolen bør ha en time lenger pause. Du kan bare ta ordet ved å legge ned et kort, og setningen må passe til det. Den som er tom først, får siste ord.")
      ], oppg: [
        OS(1, "Hvilken jobb gjør bindeordet: legge til (l), motsette (m), følge (f) eller forklare (k)?", "sin embargo | es decir | en consecuencia | además", "#m | #k | #f | #l"),
        OS(2, "Velg riktig.", "(Debido a / Ya que) la nieve, cerraron el aeropuerto. | (Aunque / A pesar de) estaba cansada, terminó. | (Como / Porque) no llamaste, me fui. | Llegamos tarde (a causa del / porque) tráfico.", "Debido a | Aunque | Como | a causa del"),
        ON(3, "Skriv på spansk:", "Til tross for regnet gikk vi ut. | Han er rik. Likevel bor han i et telt. | Siden du vet alt, kan du svare. | Jeg liker kaffe. Broren min liker derimot te.", "A pesar de la lluvia, salimos. | Es rico. Sin embargo, vive en una tienda de campaña. / Es rico. No obstante, vive en una tienda de campaña. | Como lo sabes todo, puedes contestar. / Ya que lo sabes todo, puedes contestar. | Me gusta el café. A mi hermano, en cambio, le gusta el té."),
        O(4, "Sett bindeord inn i teksten så den henger sammen, og slå sammen setninger der det passer: <El pueblo perdió la escuela. Quedaban cuatro niños. Las familias protestaron. El ayuntamiento no cambió de idea. Dos familias se mudaron. El año siguiente cerró también la tienda.>", "For eksempel: <El pueblo perdió la escuela, ya que solo quedaban cuatro niños. Las familias protestaron; sin embargo, el ayuntamiento no cambió de idea. En consecuencia, dos familias se mudaron, y al año siguiente cerró también la tienda.>"),
        W(5, "<Defiende en unas 150 palabras una opinión que no tienes, sobre algo sin importancia (el orden de los calcetines, la pizza fría …). Usa siete conectores de al menos cinco tipos y trátalo con total seriedad.>", "<Los calcetines no deberían guardarse por parejas. En primer lugar, la pareja es una idea del fabricante, es decir, de alguien que gana dinero cada vez que uno de los dos se pierde. Además, nadie mira los pies de los demás durante más de dos segundos. Es cierto que en algunos países hay que descalzarse en las visitas. No obstante, precisamente ahí dos calcetines distintos dan tema de conversación, mientras que dos iguales solo dan calor. Por otro lado, ordenar calcetines lleva unos seis minutos a la semana. En consecuencia, una persona que viva ochenta años les dedica más de diecisiete días. Con ese tiempo se puede aprender a hacer pan o a pedir perdón. En conclusión, quien guarda sus calcetines por parejas no es más ordenado, sino más obediente. Yo, por supuesto, los guardo por parejas, pero es que me los dobla mi padre.>")
      ] },
      { navn: "Riktig tone, også når du er sint", ferd: ["es12-registro"], km: "KM12622 KM12623", antall: 1, inn: [
        `Det er lett å være høflig når man er fornøyd. Derfor øver vi på å klage. En god klage er kald, nøyaktig og høflig, og den slutter med et krav det er mulig å innfri.`,
        gloser("tone"),
        `### Tú, usted og vos

Det første valget er hvem du snakker til. <Usted> tar verbet i <él>-form og har <le>, <su> og <se>. I Spania går folk raskt over til <tú>. I store deler av Latin-Amerika holder man på <usted> lenger, og i Colombia kan du høre det mellom venner og i familien. I Argentina sier man <vos> til den andre man er dus med. Er du usikker, begynn med <usted>. Ingen blir fornærmet av å bli behandlet for pent.`,
        { tab: [["Til en venn", "Til en du ikke kjenner"], ["<¿Me ayudas?>", "<¿Podría ayudarme?>"], ["<Perdona el retraso.>", "<Disculpe el retraso.>"], ["<Te paso la foto.>", "<Le adjunto la fotografía.>"], ["<Contéstame pronto.>", "<Quedo a la espera de su respuesta.>"], ["<Esto no funciona.>", "<El aparato presenta un fallo.>"]], t: "Høyre spalte er lengre hver gang. Avstand koster stavelser." },
        `### En klage, del for del

Jonas har leid en leilighet i Málaga i ei uke. Annonsen lovet <vistas al mar>. Havet viste seg å være et fotografi på veggen i stua.`,
        Modell([["#**Asunto:** reclamación por el apartamento n.º 12, del 3 al 10 de agosto", "Emne med nummer og dato. Mottakeren skal slippe å lete."], ["Estimados señores:", "Kolon etter hilsenen, ikke komma."], ["Me dirijo a ustedes para expresar mi disconformidad con el apartamento que alquilé la semana pasada.", "Hvorfor du skriver, i første setning."], ["En el anuncio se indicaba que tenía vistas al mar. Sin embargo, las ventanas dan a un aparcamiento. El único mar que se ve es una fotografía, que les adjunto.", "Fakta i riktig rekkefølge: lovet, fått, bevis. Ingen adjektiv."], ["Lo comuniqué por teléfono el primer día, y me aseguraron que alguien me llamaría.", "Hva du alt har gjort. Gjengitt tale."], ["Por ello, les ruego que me devuelvan la diferencia de precio, 140 euros, en un plazo de quince días.", "Kravet: beløp og frist. Rogar que + konjunktiv."], ["Quedo a la espera de su respuesta.", "Høflig, men det betyr «jeg glemmer dette ikke»."], ["Atentamente, Jonas Aune", "Nøytral avslutning."]], "En <carta de reclamación>, laget til boka."),
        { tab: [["Et middels svar", "Et godt svar"], ["<¡Hola! Estoy muy enfadado. Tu apartamento es horrible y una mentira!!! No hay mar. Quiero mi dinero ahora o voy a la policía. Un beso, Jonas>", "<El anuncio prometía vistas al mar. Desde la ventana se ve un aparcamiento. Les ruego que me devuelvan 140 euros antes del 30 de agosto.>"]], t: "Begge er sinte. Bare den ene kan få pengene tilbake. Til venstre blandes <tú>, utropstegn og et kyss med en politianmeldelse." },
        Eks("Gjør beskjeden formell: «Hei! Sender deg CV-en min. Si fra om du lurer på noe.»", "**Hilsen:** <Estimada señora Rubio:>", "**Sender deg:** <te mando> blir <le adjunto>. <Mi currículum> er greit i begge.", "**Si fra:** bydeform til <usted>, eller høfligere med <quedo a su disposición>.", "<Estimada señora Rubio: Le adjunto mi currículum. Quedo a su disposición para cualquier consulta. Atentamente, …>"),
        les("La misma queja", "Tre meldinger om samme sak, laget til boka. En nabo øver på trompet", `#**Al grupo de amigos**

Tíos, el del segundo ha vuelto. Hoy toca lo mismo que ayer, pero peor. Me mudo a vuestra casa.

#**En la puerta del ascensor**

Estimado vecino: Le felicito por su constancia. Le agradecería, no obstante, que practicara antes de las diez de la noche. Mi hija tiene exámenes y ya se sabe la melodía. Un cordial saludo, 3.º B.

#**Debajo, al día siguiente**

Estimada vecina: Lamento mucho las molestias. Estoy preparando una sorpresa para mi mujer, que cumple setenta años el sábado. A partir del domingo no volverán a oírme. Atentamente, 2.º A.

#**Debajo, con letra de niña**

Me sé la melodía entera. ¿Necesita a alguien que cante?`, "<mudarse> cambiar de casa · <la constancia> capacidad de seguir haciendo algo · <las molestias> problemas que se causan a otros · <a partir de> desde"),
        Tenk("Den siste lappen er verken høflig etter reglene eller slang. Hva slags tone har den, og hvorfor virker den?", "Den er direkte og enkel, med <usted>-form (<necesita>). Barnet bryr seg ikke om klagen og går rett til det ingen voksne har tenkt på. Etter to stive lapper blir den korte den varmeste."),
        Sam([["Amina", "¿Cómo se dice «kult»?"], ["Lucía", "Aquí, guay. O que mola."], ["Mateo", "En México, chido."], ["Camila", "En Colombia, chévere. O bacano."], ["Thiago", "Acá decimos copado."], ["Amina", "¿Y en un examen?"], ["Lucía", "En un examen, interesante."]], ["Hvordan sier man «kult»?", "Her: guay. Eller que mola.", "I Mexico: chido.", "I Colombia: chévere. Eller bacano.", "Her sier vi copado.", "Og på en eksamen?", "På en eksamen: interessant."], "Slang er fint å forstå. Den er lokal, og den blir fort gammel."),
        Feil("Mange blander: <Le escribo para pedirte ayuda con tu anuncio.>", "<Le escribo para pedirle ayuda con su anuncio.> Har du valgt <usted>, må alt følge med: verb, <le>, <su> og <se>."),
        Snakk("Den ene er gjest på et hotell, den andre står i resepsjonen. Samme klage (det er en due på rommet) tre ganger: først rasende med <tú>, så iskaldt med <usted>, så så høflig at det blir vanskelig å forstå hva som er galt. Hvilken virker best?")
      ], oppg: [
        OS(1, "Formelt (f) eller uformelt (u)?", "Le adjunto los documentos. | Pásame los papeles, anda. | Lamento comunicarle que no es posible. | ¿Qué tal si quedamos?", "#f | #u | #f | #u"),
        OS(2, "Gjør om fra <tú> til <usted>.", "¿Me puedes ayudar? | Te agradezco tu carta. | Siéntate, por favor. | ¿Has recibido mi mensaje?", "¿Me puede ayudar? / ¿Puede ayudarme? | Le agradezco su carta. | Siéntese, por favor. | ¿Ha recibido mi mensaje?"),
        ON(3, "Skriv på spansk, formelt:", "Jeg skriver til Dem for å be om informasjon. | Jeg ville sette pris på om De svarte snart. | Jeg beklager forsinkelsen. | Jeg legger ved kvitteringen.", "Le escribo para pedirle información. / Le escribo para solicitar información. | Le agradecería que me respondiera pronto. / Le agradecería que me contestara pronto. | Lamento el retraso. / Disculpe el retraso. | Le adjunto el recibo."),
        O(4, "Bedriften svarer Jonas: <Hola, guapo. Lo sentimos mucho, pero la foto es muy bonita. Le deseamos que tu verano sea feliz.> Finn tre ting som er galt med tonen, og skriv svaret slik det burde vært.", "1) <Hola, guapo> er altfor privat. 2) Spøken om bildet avviser klagen. 3) <Le> og <tu> blandes. For eksempel: <Estimado señor Aune: Lamentamos las molestias. Hemos revisado el anuncio y tiene usted razón. Le devolveremos 140 euros en los próximos diez días. Atentamente, …>"),
        W(5, "<Escribe una carta de reclamación de 150 a 180 palabras sobre un producto o un servicio que no es lo que prometía. Datos, prueba, petición y plazo. Ni un solo adjetivo de enfado.>", "<Asunto: reclamación por el curso «Hable español en siete días», factura 2081. Estimados señores: Me dirijo a ustedes en relación con el curso que compré el 2 de mayo. En la publicidad se afirma que, después de siete días, el alumno hablará español. Seguí el programa completo, incluidos los ejercicios de respiración. El octavo día viajé a Valladolid. En la estación pregunté por los servicios. Me entendieron. Sin embargo, no entendí la respuesta, que duró aproximadamente un minuto. En la lección 6 se prometía «comprender a cualquier hablante». Les adjunto una grabación del señor de la estación. Comprendo que siete días son pocos. Por ello no pido la devolución del precio completo, sino de la mitad, es decir, 39 euros, antes del 15 de junio. Si lo prefieren, acepto que me envíen la traducción de lo que dijo ese señor. Reconozco que es lo que más me interesa. Quedo a la espera de su respuesta. Atentamente, Kristin Moen>")
      ] },
      { navn: "Siste vask", ferd: ["es12-noyaktig"], km: "KM12623 KM12626", antall: 1, inn: [
        `De fleste feilene du gjør på spansk, er ikke tilfeldige. De kommer fra norsk og engelsk, og de er de samme hos nesten alle i klassen. Det er gode nyheter, for da vet du hva du skal se etter.`,
        { tab: [["Felle", "Slik blir det ofte", "Slik skal det være"], ["person som objekt", "<Veo mi amiga.>", "<Veo a mi amiga.>"], ["kjønn", "<la problema, el mano>", "<el problema, la mano>"], ["flokk i entall", "<La gente son amables.>", "<La gente es amable.>"], ["yrke", "<Soy un estudiante.>", "<Soy estudiante.>"], ["tid", "<Estoy aquí por dos años.>", "<Llevo dos años aquí.>"], ["eiendom", "<la casa de el vecino>", "<la casa del vecino>"]], t: "Seks feil som norsk legger i munnen på deg." },
        `### Verb og preposisjon er ett ord

Norsk drømmer om, spansk drømmer med: <soñar con>. Det finnes ingen regel som gir deg preposisjonen. Lær den sammen med verbet, som om den var siste stavelse.`,
        { tab: [["con", "de", "en", "a"], ["<soñar con>", "<depender de>", "<pensar en>", "<atreverse a>"], ["<casarse con>", "<enamorarse de>", "<confiar en>", "<negarse a>"], ["<contar con>", "<acordarse de>", "<fijarse en>", "<parecerse a>"], ["<quedar con>", "<darse cuenta de>", "<insistir en>", "<acostumbrarse a>"]], t: "Lag én setning med hver. Den dummeste husker du lengst." },
        { f: F.svg(640, 236, [["embarazada", "gravid", "avergonzada: flau"], ["éxito", "suksess", "salida: utgang"], ["carpeta", "mappe", "alfombra: teppe"], ["actualmente", "for tida", "en realidad: egentlig"], ["constipado", "forkjølet", "estreñido: forstoppet"]].map(([a, b, c], i) => `<rect x="16" y="${10 + i * 44}" width="196" height="36" rx="6" fill="#b3541e" fill-opacity=".16"/><text x="28" y="${34 + i * 44}" font-size="19" font-weight="800" fill="var(--ink)">${a}</text><text x="228" y="${34 + i * 44}" font-size="19" fill="var(--ink)">${b}</text><text x="372" y="${34 + i * 44}" font-size="18" fill="var(--ink)">${c}</text>`).join(""), { alt: "Fem falske venner: embarazada er gravid, éxito er suksess, carpeta er mappe, actualmente er for tida, constipado er forkjølet", maks: 600 }), t: "Falske venner. Til høyre står det du trolig mente." },
        les("Telegrama sin tildes", "Laget til boka. Telegrammer ble ofte sendt uten aksenter", `En octubre de 1939, una mujer de Valparaíso que alquilaba habitaciones recibió un telegrama. Decía: LLEGO LUNES ERNESTO.

Ernesto era un huésped que le habían recomendado y que venía de Francia. Nadie sabía nada más de él. La mujer leyó: «Llego lunes». Limpió la habitación del fondo, compró un pollo y el lunes fue al puerto. No bajó nadie.

Su marido, que había sido maestro, le pidió el papel.

–Falta la tilde –dijo–. Aquí pone: «Llegó lunes». Ernesto ya está en Chile.

Entonces se preocuparon. Si había llegado el lunes anterior, ¿dónde había dormido? Preguntaron en la policía, en el hospital y en tres bares. En uno les dijeron que sí, que un español alto había estado allí y que no había pagado. Pagaron ellos.

El lunes siguiente llamaron a la puerta. Era un hombre bajo.

–¿Usted es Ernesto?

–Ernesto Lunes, para servirle. ¿No recibieron mi telegrama?

–Decía que llegaba el lunes.

–Decía mi apellido. No puse el día porque cobraban por palabra.

La mujer pensó en el pollo. El maestro, en cambio, parecía feliz. Había encontrado un ejemplo que iba a usar el resto de su vida.`, "<la tilde> aksenttegnet · <alquilar habitaciones> dejar que alguien viva en casa por dinero · <el huésped> persona que duerme en casa de otros · <preocuparse> pensar que ha pasado algo malo · <cobrar> pedir dinero por algo"),
        Tenk("Telegrammet har tre mulige betydninger. Hvilke? Hva ville ett aksenttegn eller ett komma ha avgjort?", "1) <Llego lunes>: Jeg kommer mandag. 2) <Llegó lunes>: Han kom mandag. 3) <Llego. Lunes, Ernesto>: Jeg kommer, og Lunes er etternavnet. Aksenten skiller de to første. Et punktum skiller ut navnet."),
        { tab: [["Med aksent", "Betyr", "Uten", "Betyr"], ["<él>", "han", "<el>", "den, det (artikkel)"], ["<tú>", "du", "<tu>", "din"], ["<sí>", "ja", "<si>", "hvis, om"], ["<mí>", "meg", "<mi>", "min"], ["<té>", "te", "<te>", "deg"], ["<habló>", "snakket", "<hablo>", "jeg snakker"], ["<esté>", "er (konjunktiv)", "<este>", "denne"]], t: "Aksenten er en del av ordet. Den er like viktig som en bokstav." },
        `### Fire runder

Leter du etter alle slags feil samtidig, finner du nesten ingen. Gå heller gjennom teksten fire ganger, og se bare etter én ting om gangen.`,
        { f: F.flyt(["1 verb", "2 kjønn og tall", "3 preposisjoner", "4 aksenter, ¿ ¡"]), t: "Les siste runde baklengs, setning for setning. Da følger du ikke med på innholdet, og det er meningen." },
        { rad: [{ f: lapp("Antes", ["Yo soy en Bogotá por", "dos semanas. La gente", "son muy simpatico. Ayer", "vi mi primo y el me", "pregunto de mi familia."], { b: 320 }), t: "Kladd" }, { f: lapp("Después", ["Llevo dos semanas en", "Bogotá. La gente es muy", "simpática. Ayer vi a mi", "primo y él me preguntó", "por mi familia."], { b: 320, farge: "#eaf1f3" }), t: "Etter fire runder" }], t: "Åtte rettelser på fem linjer. Ideene er de samme." },
        Regel("Din egen feilliste", `Skriv ned de fem feilene du oftest får rettet, med riktig form ved siden av. På skriftlig eksamen er ordbøker og egne notater på papir vanligvis tillatt (sjekk reglene for året ditt på udir.no). Ei slik liste er verdt mer enn tjue sider grammatikk, for den handler om deg.`),
        Feil("Mange stoler på at retteprogrammet tar det.", "Det finner <telefono>, for det ordet finnes ikke uten aksent. Men <pregunto> finnes og betyr «jeg spør», og da står det i fred. De farligste feilene er riktige ord på feil sted."),
        Snakk("Bytt en gammel tekst med en medelev. Du skal ikke rette, bare si hvilken runde feilen hører til og hvilken linje den står på. Eieren finner den selv. Bytt etter fem feil.")
      ], oppg: [
        OS(1, "<El> eller <la>?", "problema | mano | tema | foto", "el | la | el | la"),
        OS(2, "Sett inn riktig preposisjon.", "Sueño __ vivir en Granada. | Todo depende __ ti. | No me atrevo __ decírselo. | Pienso mucho __ ella.", "con | de | a | en"),
        ON(3, "Skriv på spansk:", "Jeg kjenner søsteren din. | Folk er trøtte. | Hun er lege. | Jeg har bodd her i to år.", "Conozco a tu hermana. | La gente está cansada. | Es médica. | Llevo dos años viviendo aquí. / Vivo aquí desde hace dos años."),
        O(4, "Gå fire runder gjennom denne: <Ayer yo fue al cine con mi amigo Sara. Vimos un problema muy interesante, perdon, un pelicula. La gente estaban callados. Despues hablamos del musica y ella me pregunto si yo soñaba de ser actor.> Skriv den riktig, og før opp hvor mange feil du fant i hver runde.", "<Ayer fui al cine con mi amiga Sara. Vimos un problema muy interesante, perdón, una película. La gente estaba callada. Después hablamos de la música y ella me preguntó si yo soñaba con ser actor.> Verb: <fue>, <estaban>. Kjønn og tall: <amigo>, <un pelicula>, <callados>, <del musica>. Preposisjon: <soñaba de>. Aksenter: <perdón, película, después, música, preguntó>. <Yo> foran <fui> kan stå, men trengs ikke."),
        W(5, "<Escribe un texto de unas 120 palabras en el que una tilde, una preposición o un falso amigo cambie el destino de alguien. Revísalo en cuatro vueltas y apunta qué has corregido.>", "<Mi vecino noruego quería escribir en la tarta: «Gracias, papá». La escribió él mismo, con chocolate, y no puso la tilde. El padre de su novia, que es un hombre tranquilo, leyó «Gracias, papa» y miró la tarta un rato. Era una tarta de patata. Nadie había querido decírselo. Él pensaba que «papa» y «patata» eran cosas diferentes, y tenía razón a medias: en Lima son lo mismo. «Es lo más sincero que me han escrito nunca», dijo el padre, y pidió otro trozo. Desde aquel día lo llama «hijo». En la boda había un cartel enorme que decía «Gracias, papa», y los invitados creyeron que venía de Roma. He corregido: «la tarta de la patata» por «de patata», «leyo» por «leyó» y un «por» que era «para».>")
      ] },
      { navn: "Hvem er «os»?", km: "KM12621 KM12620 KM12622", inn: [
        `Vi skal tilbake til det lille heftet. <Chile os acoge> er skrevet til spanjoler, på deres eget spansk. <Os> hører til <vosotros>, og den formen brukes nesten bare i Spania. I Chile sier man <ustedes> til flere, også til barn og hunder. En chilener ville sagt <Chile los acoge>.

Den som skrev tittelen, har altså valgt leserens ord framfor sine egne. Det er en gest på to bokstaver. Om alle la merke til den, vet vi ikke.`,
        { tab: [["Mulig tittel", "Hvem snakker?", "Tonen"], ["<Chile os acoge>", "et land, til «dere» i Spania", "varm, direkte"], ["<Chile los acoge>", "et land, på sitt eget spansk", "varm, chilensk"], ["<Chile acoge a los refugiados>", "ei avis, om noen andre", "nøytral"], ["<Se aceptan refugiados>", "ingen", "kald, som et skilt"], ["<Han llegado los rojos>", "en motstander", "fiendtlig"]], t: "Den første er ekte. De andre er laget til sammenligning." },
        les("Dos letras", "Laget til boka. Heftet, størrelsen og foredragene om Chile er ekte", `Antonia Goñi leía despacio porque había perdido las gafas en la frontera. Inés le leía en voz alta las páginas que se le resistían. El folleto cabía en una mano. Algunos lo usaban para abanicarse.

–«Chile os acoge» –repitió Antonia–. ¿Quién es «os»?

–Nosotros.

–¿Todos? ¿También el de la litera doce?

–También.

–Pues no saben lo que hacen.

Esa tarde, el maestro dio una charla sobre el país. Explicó que allí no se decía «vosotros». Se decía «ustedes», aunque fuera a los hijos. Hubo risas. Un niño preguntó si había que tratar de usted a las gallinas. El maestro contestó que, en principio, sí.

Antonia no se rio.

–Entonces nos han escrito en nuestra lengua –dijo–. Para que no nos asustáramos.

–Y cuando bajemos, ¿cómo nos van a llamar?

–Ustedes.

–¿Y eso es más lejos o más cerca?

La mujer lo pensó. Miró el mar, que ya llevaba dos semanas siendo el mismo.

–Depende de cómo lo digan –dijo–. A mí mi suegra me habló de tú toda la vida, y no me podía ver.`, "<resistirse a alguien> ser difícil para alguien · <abanicarse> mover el aire para tener menos calor · <la charla> explicación ante un público · <en principio> (aquí) probablemente · <la suegra> madre del marido o de la mujer · <no poder ver a alguien> no soportarlo"),
        Tenk("Hva sier Antonia om forholdet mellom grammatikk og vennlighet? Finn et eksempel fra norsk eller et annet språk du kan.", "At formen alene ikke avgjør. <Tú> kan være kaldt, og <usted> kan være varmt. Det viktige er hvordan det blir sagt og av hvem. På norsk kan «kjære deg» være både omsorg og irettesettelse."),
        Visste(`Mauricio Amster, som hadde laget heftet, var selv med på reisen. Da toget kom fram til Santiago, hang det et skilt på perrongen med navnet hans: Han skulle melde seg i et ukeblad. Ifølge en biografisk artikkel begynte han i jobben dagen etter.`),
        `### Les en tekst etter tonen

Når du skal drøfte en tekst på eksamen, holder det ikke å si at den er «positiv» eller «formell». Vis hvor i teksten det sitter. Fire steder er nesten alltid verdt å se på.`,
        { tab: [["Se etter", "Spør", "Skriv"], ["pronomenene", "<¿tú, usted, ustedes, nosotros?>", "<El autor se dirige al lector con …>"], ["verbene", "aktiv eller passiv?", "<No se dice quién …>"], ["bindeordene", "argumenterer den, eller forteller den?", "<El uso de «sin embargo» indica …>"], ["adjektivene", "mange, få eller ingen?", "<Evita los adjetivos, lo que da un tono …>"]], t: "Ta med et sitat til hver påstand. Kort, og i anførselstegn." },
        { f: F.kilde("Españoles: Habéis perdido una guerra y una casa. No os preguntamos por qué. Os preguntamos qué sabéis hacer. En esta tierra hace falta casi todo, y por eso hay sitio para casi todos. Habrá quien no os quiera. No discutáis con ellos: trabajad a su lado. Hablan vuestra lengua, pero más bajo. Escuchad.", { slag: "brev", tittel: "Bienvenida", hvem: "laget til boka, i samme sjanger som heftet", naar: "1939", tenkt: true }), t: "Hvem snakker, og hvem er <ellos>? Merk bydeformene til <vosotros>: <trabajad, escuchad, no discutáis>." },
        `### Et kort analysesvar

Oppgaven er: <Comenta el tono del texto «Bienvenida».> Her er to svar.`,
        { tab: [["Et middels svar", "Et godt svar"], ["<El texto es muy positivo y amable. El autor quiere ayudar a los españoles. Usa palabras bonitas. Me gusta el texto porque es interesante.>", "<El tono es cercano, pero no dulce. El autor usa «vosotros» y frases muy cortas: «Escuchad». No promete felicidad, sino trabajo. Con «habrá quien no os quiera» reconoce un problema que otros textos esconderían, y así resulta más creíble.>"]], t: "Det venstre svaret kunne handlet om hvilken som helst tekst. Det høyre kan bare handle om denne." },
        `Motstanderne i Chile hadde sine egne ord. Kritikerne av utvalget hadde sine. I kapittel 4 møter du dem på kaia i Valparaíso. Ta med deg de fire spørsmålene i tabellen dit.`,
        `### Test deg selv

Blandet fra hele kapittelet. Les oppgaven to ganger: Noen spør om formen, andre om tonen.`
      ], oppg: [
        OS(1, "Sant (s) eller galt (g)?", "#I Chile sier man <ustedes> til flere venner. | #<Se venden pisos> har verbet i flertall fordi <pisos> er flertall. | #<Está cerrado> forteller at noen lukket. | #<A pesar de> kan stå rett foran et bøyd verb.", "#s | #s | #g | #g"),
        OS(2, "Velg riktig.", "El barco (fue / estuvo) construido en Francia. | La charla (es / está) en la cubierta. | Mi tío se (hizo / puso) ciudadano chileno. | (Debido a / Porque) la guerra, perdieron la casa. | Le escribo para (pedirte / pedirle) un favor.", "fue | es | hizo | Debido a | pedirle"),
        ON(3, "Skriv på spansk:", "Heftet ble skrevet av to diktere. | Han ble alene. | Jeg ville sette pris på om De hjalp meg. (formelt) | Likevel ga de ikke opp. | Det snakkes spansk her.", "El folleto fue escrito por dos poetas. | Se quedó solo. | Le agradecería que me ayudara. | Sin embargo, no se rindieron. / No obstante, no se rindieron. | Aquí se habla español. / Se habla español aquí."),
        O(4, "Skriv <Chile os acoge> om til tre andre avsendere. Innholdet skal være det samme: Du kan komme hit. a) en skeptisk nabo b) et hotell c) moren din", "For eksempel: a) <Bueno, que vengan. Pero que no aparquen delante de mi puerta.> b) <Estimados clientes: Será un placer recibirles.> c) <Os he hecho la cama. Las toallas están en el armario.> Den siste nevner ikke velkommen med et ord, og den er kanskje den tydeligste."),
        W(5, "<Escribe un folleto de bienvenida de unas 150 palabras para alguien que llega a tu ciudad sin conocer a nadie. Elige entre «tú», «usted», «vosotros» y «ustedes», y mantén la forma. Sé honesto: no prometas nada que no exista.>", "<Ha llegado usted en noviembre. Lo sentimos. No es culpa suya ni nuestra. Aquí se hace de noche a las tres y media, y es normal que piense que se ha estropeado el reloj. En el autobús nadie se sentará a su lado si hay otro sitio libre. No es desprecio, es nuestra manera de ser amables. Si quiere hablar con alguien, suba a una montaña: a partir de los trescientos metros, todo el mundo saluda. Le aconsejamos que se compre unas botas antes que unos amigos, porque los amigos se encuentran donde se usan las botas. Su vecino le prestará cualquier herramienta, pero no le dirá que la necesita de vuelta. Devuélvala el domingo, y se quedarán los dos en la puerta un minuto de más. En abril, un día, la gente saldrá a la calle y se quedará quieta mirando al sol. No se asuste. Quédese quieto usted también. Ya es de aquí.>")
      ] }
    ],
    sam: ["Fortell livet til <el Winnipeg> i fem setninger med passiv og <se>.", "«Hun ble …»: Lag fire setninger med fire ulike verb.", "Hvilke bindeord kan stå foran et substantiv?", "Nevn delene i en klage, i rekkefølge.", "Hva står øverst på din egen feilliste?", "Forklar hvorfor <os> i tittelen på heftet er et valg."],
    samf: F.svg(640, 300, `<rect x="2" y="2" width="636" height="296" rx="10" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="320" y="36" font-size="21" font-weight="800" text-anchor="middle" fill="var(--ink)">Fire steder å se etter tonen</text>${[["¿Quién habla y a quién?", "tú · usted · vos · os", "#0a6a84"], ["¿Quién lo hace?", "fue hundido · se vende", "#b3541e"], ["¿Cómo se une?", "además · no obstante", "#2f6b46"], ["¿Está limpio?", "verb · kjønn · a, de, en · tilde", "#c98a1b"]].map(([a, b, c], i) => `<rect x="20" y="${54 + i * 58}" width="600" height="48" rx="8" fill="${c}" fill-opacity=".16"/><circle cx="46" cy="${78 + i * 58}" r="14" fill="${c}"/><text x="46" y="${84 + i * 58}" font-size="18" font-weight="800" text-anchor="middle" fill="#fff">${i + 1}</text><text x="76" y="${85 + i * 58}" font-size="20" font-weight="800" fill="var(--ink)">${a}</text><text x="334" y="${85 + i * 58}" font-size="19" fill="var(--ink)">${b}</text>`).join("")}`, { alt: "Fire spørsmål om tone: Hvem snakker, hvem gjør det, hvordan bindes det sammen, og er teksten ren", maks: 640 })
  }]);
}];
