/* Spansk 11, kapittel 5: Liv og samfunn (uke 5, 27. juli til 2. august, og mandag 3. august) */
BOKER["spansk-11"].mer = [...(BOKER["spansk-11"].mer || []), () => {
  const V = BOKER["spansk-11"].verktoy(), { ut, q, gloser, boy, Sam, nota, oppslag, tid, les, O, OS, ON, W, Feil, Regel, Tenk, Snakk, Visste, Gjor, Eks, B } = V;
  return ut([{
    navn: "Liv og samfunn", laer: ["å fortelle hvem du er, uten å si mer enn du vil", "å snakke om kropp, søvn og stress, og klare deg hos legen", "å sammenlikne skole og utdanning i flere land", "å reise med omtanke og ordne opp når noe går galt", "å vurdere det du ser på nettet", "å snakke om å bo, leie og flytte"],
    inn: [`Det er stille i huset mellom tre og fem. Lucía sover. Thiago har oppdaget at han også liker å sove, men han har bedt om at det ikke kommer i veggavisa.

Nå skal grammatikken brukes til noe. Kapitlet har seks temaer fra vanlig liv, og hvert av dem har ordene du trenger, tekster fra huset og ett språklig poeng som hører temaet til. Tar du dem i en annen rekkefølge, går det også bra. Lappene på mandag venter ikke på noen.`, { tab: [["Tema", "Det språklige poenget"], ["hvem jeg er", "<ser> eller <estar> om folk"], ["kropp og hverdag", "<me duele>, og råd i tre styrker"], ["skole og vei videre", "planer fra sikre til vage"], ["reise", "problem + spørsmål"], ["skjerm og nyheter", "å vise at du tviler"], ["bo og flytte", "<que tiene> eller <que tenga>"]] }],
    del: [
      { navn: "Hvem er jeg?", ferd: ["es11-identidad"], km: "KM12619 KM12620", antall: 1, inn: [
        gloser("identitet"),
        `«Hvor er du fra?» er et vennlig spørsmål for dem som har et kort svar. For andre er det et spørsmål de har fått åtte hundre ganger. I La Higuera har omtrent halvparten et langt svar.

### Ser for hvem du er, estar for hvordan du har det

Personlighet tar <ser>. Humøret akkurat nå tar <estar>. Bytter du, kan du komme til å si noe helt annet enn du mente.`,
        { tab: [["<Ser>: slik er personen", "<Estar>: slik er det nå"], ["<Es callado.> Han er en stille type.", "<Está callado.> Han er stille nå. Har det skjedd noe?"], ["<Es aburrida.> Hun er kjedelig.", "<Está aburrida.> Hun kjeder seg."], ["<Es lista.> Hun er smart.", "<Está lista.> Hun er klar."], ["<Es orgullosa.> Hun er hovmodig.", "<Está orgullosa de ti.> Hun er stolt av deg."]], t: "Den nest siste raden er årsaken til mange misforståelser foran utgangsdører." },
        les("Dos raíces", "Intervju i La Hoja, tirsdag 28. juli. Camila snakker med Irene og Beltrán på trappa.", `**Camila: ¿De dónde son ustedes?** Irene: ¿La respuesta corta o la larga? Nací en Bergen. Mi papá es noruego y mi mamá es de Valparaíso. En Noruega soy «la chilena». En Chile soy «la noruega». Aquí soy «la que habla raro», y me parece la mejor de las tres.

**Camila: ¿Y usted, Beltrán?** Beltrán: De Guinea Ecuatorial. Cuando lo digo, hay un silencio. La gente busca el país en su cabeza y no lo encuentra. Entonces me preguntan dónde aprendí español. Lo aprendí en mi casa. En mi país es lengua oficial. Lo hablaba mi abuelo antes de que nacieran ellos.

**Camila: ¿Le molesta?** Beltrán: Depende del día. Por la mañana explico la historia de África. Por la noche digo que soy de Salamanca.

**Camila: ¿En qué lengua piensan?** Irene: Sumo en noruego, me enfado en español. Beltrán: Con mi madre pienso en fang. En el hospital, en español. Cuando juego al baloncesto no pienso.`, "<raro> rart · <antes de que nacieran ellos> før de ble født (VG2-form) · <depende de> det kommer an på · <sumar> legge sammen · <enfadarse> bli sint"),
        les("Dos raíces (sigue)", "", `**Camila: ¿Qué llevan siempre con ustedes?** Irene: El segundo apellido. En Noruega no lo usa nadie, pero yo lo escribo en todas partes: Solberg Muñoz. Si lo quito, mi mamá desaparece del papel. Beltrán: Una camisa buena. Mi padre decía que un hombre con una camisa planchada puede entrar en cualquier sitio. No es verdad, pero ayuda.

**Camila: ¿Hay algo que la gente entienda mal de ustedes?** Irene: Creen que soy tímida. No soy tímida. Estoy traduciendo. Beltrán: Creen que soy muy serio. Cuento chistes, pero los cuento tan serio que nadie se ríe hasta el día siguiente.

**Camila: Última pregunta. ¿Dónde se sienten en casa?** Irene: En los aeropuertos. Es una broma. Bueno, no del todo. Beltrán: Donde no tengo que explicar nada. Ayer, por ejemplo, en esta escalera, durante veinte minutos.`, "<quitar> ta bort · <planchado> strøket · <cualquier sitio> hvilket som helst sted · <tímido> sjenert · <no del todo> ikke helt · <sentirse en casa> føle seg hjemme"),
        `Beltráns land er det eneste i Afrika sør for Sahara der spansk er offisielt språk. Det var spansk koloni til 1968. I tillegg til <fang> snakkes blant annet <bubi>, og mange kan tre språk før de begynner på skolen.

### To etternavn

I spansktalende land har folk vanligvis to etternavn, ett fra hver av foreldrene, og de fleste beholder navnet når de gifter seg. <Lucía Romero Vidal> er altså datter av en Romero og en Vidal. I daglig tale brukes det første. Rekkefølgen kan foreldrene velge selv i Spania.

### Fire verb med hver sin hale

<Parecerse **a**> (ligne på), <pertenecer **a**> (høre til), <influir **en**> (påvirke) og <sentirse> + adjektiv (føle seg): <Me parezco **a** mi abuela. Pertenezco **a** dos países. Mis amigos influyen **en** mí. Me siento libre.>

### Du bestemmer hvor mye

Noen ganger vil du ikke svare, og det trenger ikke bli pinlig. Et kort svar og et spørsmål tilbake holder lenge.`,
        Sam([["Señora", "¿Y tú de dónde eres?"], ["Amina", "De Oslo."], ["Señora", "Ya, pero ¿de dónde de verdad?"], ["Amina", "De Oslo de verdad. ¿Y usted?"], ["Señora", "De aquí. Bueno, mi padre era de Cáceres."], ["Amina", "¿Ve? Todos tenemos una versión larga."]], ["Og hvor er du fra?", "Fra Oslo.", "Ja, men hvor er du egentlig fra?", "Fra Oslo egentlig. Og De?", "Herfra. Vel, faren min var fra Cáceres.", "Ser De? Alle har en lang versjon."], "Torget, fredag formiddag. Amina lar damen finne svaret selv."),
        Eks("Skriv tre setninger om en venn: én om personligheten, én om hvordan hen har det i dag, og én om hvem hen ligner på.", "Personlighet: <ser>. <Es muy terco, pero generoso.>", "I dag: <estar>. <Hoy está cansado porque ha trabajado toda la noche.>", "Ligner på: <parecerse a>. <Se parece a su tío, sobre todo cuando ronca.>"),
        Feil("Mange skriver <Estoy una persona tranquila> og <Parezco a mi madre>.", "Foran et substantiv er det alltid <ser>: <**Soy** una persona tranquila.> Og «ligne på» er refleksivt: <**Me** parezco **a** mi madre.>"),
        Visste("På spansk sier man <la gente **es** simpática>, men om maten på bordet <la sopa **está** buena>. Sier du at en *person* <está bueno>, betyr det at hen er deilig å se på. Det er ikke et høflig ord om vertsfaren."),
        Tenk("Irene sier <No soy tímida. Estoy traduciendo.> Hva er det hun vil at folk skal forstå?", "At det ikke er personligheten hennes de ser (<ser>), men noe hun er midt oppi (<estar> + <-ndo>). Folk som snakker et annet språk enn sitt sterkeste, virker ofte stillere enn de er."),
        Snakk("Fortell om deg selv i to minutter med tre ting du har valgt selv, og tre du ikke har valgt. Den andre stiller to spørsmål. Du har alltid lov til å svare <Prefiero no hablar de eso>.")
      ], oppg: [
        OS(1, "<Ser> eller <estar>?", "Beltrán ___ muy alto. | Hoy Lucía ___ contenta. | Mi abuela ___ una mujer fuerte. | ¿Por qué ___ (tú) tan callado hoy?", "es | está | es | estás"),
        OS(2, "Sett inn <a, en, de> eller ingenting.", "Me parezco ___ mi padre. | La música influye ___ mi humor. | Este libro pertenece ___ Nuria. | Me siento ___ orgullosa.", "a | en | a | #(ingenting)"),
        ON(3, "Skriv på spansk:", "Jeg er en åpen person, men i dag er jeg trøtt. | Hun ligner på tanta si. | Jeg vokste opp i to land. | De tror at jeg er sjenert.", "Soy una persona abierta, pero hoy estoy cansado. / Soy una persona abierta, pero hoy estoy cansada. | Se parece a su tía. | Me crie en dos países. / Crecí en dos países. | Creen que soy tímido. / Creen que soy tímida."),
        OS(3, "<¿Quién lo diría: Irene, Beltrán o los dos?>", "Tengo que explicar de dónde soy. | Me enfado en español. | La gente no conoce mi país. | Llevo el nombre de mi madre conmigo.", "#begge | #Irene | #Beltrán | #Irene"),
        O(4, "Beltrán sier <En mi país es lengua oficial>. Hva er det folk tar for gitt når de spør hvor han har lært spansk? Svar på norsk, og lag et spørsmål på spansk som er bedre.", "De tar for gitt at spansk hører hjemme i Spania og Latin-Amerika, og at en fra Afrika må ha lært det som fremmedspråk. Et bedre spørsmål er åpent: <¿Qué lenguas se hablan en tu país?> eller bare <¿De dónde eres?>, og så tro på svaret."),
        W(5, "<Escribe un texto con el título «La versión larga»: ¿de dónde eres, de verdad? Puedes inventar. Usa ser, estar, parecerse a, criarse y una expresión con subjuntivo.> (130–150 ord)", "<La versión corta es: soy de Alta. La versión larga empieza en un barco. Mi abuelo era pescador y se crio en una isla donde había más ovejas que personas. Mi abuela llegó desde Finlandia con una maleta y un acento que nunca perdió. Yo me parezco a los dos: tengo las manos de él y la paciencia de ella, o sea, ninguna. En mi casa se hablan tres lenguas, pero solo una cuando alguien está enfadado. No creo que las raíces sean como las de un árbol. Los árboles no se mueven. Las mías son más bien como una red: si tiras de un lado, se mueve todo. Cuando la gente me pregunta de dónde soy, digo «de Alta», porque hace frío y todos queremos entrar. Pero si me invitan a un café, empiezo por el barco.>")
      ] },
      { navn: "Kropp og hverdag", ferd: ["es11-salud"], km: "KM12618 KM12619", antall: 1, inn: [
        gloser("helse"),
        B("es-cuerpo", { navn: true, maks: 430 }, "Lær fem om gangen. Pek på deg selv, ikke på naboen."),
        `### Det gjør vondt i

<Doler> virker som <gustar>: Det er kroppsdelen som styrer verbet. Og kroppsdelen får **artikkel**, ikke «min», for det er jo ikke noen andres kne som gjør vondt.`,
        { tab: [["Spansk", "Norsk"], ["<Me duele **la** cabeza.>", "Jeg har vondt i hodet."], ["<Me duel**en los** pies.>", "Jeg har vondt i føttene."], ["<A Jonas le duele la garganta.>", "Jonas har vondt i halsen."], ["<¿Te duele aquí?>", "Gjør det vondt her?"], ["<Me he roto **el** brazo.>", "Jeg har brukket armen."]] },
        les("Cuarenta y un grados", "Lydmelding fra Yanira til kjæresten i San Juan, onsdag 29. juli, skrevet ned. Hun snakker lavt, for hun ligger i den kjøligste gangen i huset.", `Mi amor, no te asustes, que ya estoy bien. Te cuento. Aquí hay una ola de calor desde el lunes. En la isla también hace calor, pero es otra cosa: allá sudas. Aquí te secas como una pasa.

Esta mañana fui al río a buscar ranas para mi trabajo. Había tres, y las tres me miraron como diciendo: «Mija, vete a tu casa». Me quedé hasta la una. Error. A la vuelta me dolía la cabeza y las piernas me temblaban un poco.

Entré en la portería, me apoyé en la pared y dije muy bajito, para mí: «Ay, Dios, estoy mareada». Lo dije casi sin voz. No sé cuánto tiempo pasó. Muy poco. Don Eusebio estaba de espaldas y de repente lo tenía delante, con una silla y un vaso de agua con una pizca de sal y azúcar.

–Siéntese, hija. Despacio. A sorbitos.

Ese hombre tiene un sexto sentido.`, "<asustarse> bli skremt · <secarse> tørke · <la pasa> rosinen · <mija> jenta mi (av <mi hija>) · <temblar> skjelve · <apoyarse> lene seg · <de espaldas> med ryggen til · <una pizca de> en klype · <a sorbitos> i små slurker · <el sexto sentido> den sjette sansen"),
        les("Cuarenta y un grados (sigue)", "", `Beltrán bajó enseguida. Estudia medicina y estaba muy contento de tener una paciente. Me tomó el pulso, me puso una toalla mojada en el cuello y me hizo un montón de preguntas. ¿Desde cuándo te duele? ¿Has vomitado? ¿Cuánta agua has bebido hoy? Le dije que un café. Me miró como mi mamá.

Me dijo que no era grave. «Pero si dentro de una hora no estás mejor, o si estás confusa, llamamos al 112. Eso no lo decide la paciente.» Me quedé en el suelo, que estaba fresquito, y dormí dos horas.

Ahora tengo prohibido salir entre las doce y las seis. Amparo me ha hecho una sopa fría de tomate. Lucía me ha traído su abanico. Y Jonas me ha explicado cómo se protege uno del frío. Lo ha hecho con mucho cariño.

Las ranas, tranquilas. Mañana voy a las seis de la mañana. Te quiero. Bebe agua.`, "<la toalla> håndkleet · <mojado> våt · <un montón de> en haug med · <confuso> forvirret · <tener prohibido> ha forbud mot · <el abanico> viften · <protegerse de> beskytte seg mot"),
        `Beltrán gjorde det riktige. Ved heteslag er forvirring og svært høy temperatur et faresignal, og da ringer man nødnummeret med en gang. Det er **112** i hele Europa, og det er gratis.

### Råd i tre styrker

Du har lært tre måter å gi råd på i tre ulike kapitler. Her står de side om side, for det er her de trengs.`,
        { tab: [["Styrke", "Spansk", "Passer til"], ["myk", "<Yo que tú, descansaría.>", "venner"], ["midt imellom", "<Te recomiendo que descanses.>", "nesten alle"], ["bestemt", "<Tienes que descansar.>", "når det er alvor"]], t: "Myk: <condicional>. Midt imellom: konjunktiv. Bestemt: infinitiv." },
        Eks("En venn sier: <Últimamente duermo fatal.> Svar med tre setninger: en reaksjon, et spørsmål og et råd.", "Reaksjon først, for det viser at du har hørt etter: <Vaya, qué mal. Eso agota.>", "Et åpent spørsmål: <¿Desde cuándo te pasa?>", "Et mykt råd, ikke en ordre: <Yo que tú, dejaría el móvil en otra habitación una semana.>"),
        `### Hos legen

Samtalen følger nesten alltid samme vei: hva, hvor, hvor lenge, og hva nå. Kan du disse spørsmålene, har du forstått halve timen før du går inn.`,
        Sam([["Médica", "Buenos días. ¿Qué le pasa?"], ["Jonas", "Me duele la garganta y tengo tos."], ["Médica", "¿Desde cuándo?"], ["Jonas", "Desde el martes. Creo que es el aire acondicionado del tren."], ["Médica", "¿Tiene fiebre? ¿Es alérgico a algo?"], ["Jonas", "No tengo fiebre. Y solo soy alérgico al apio."], ["Médica", "Abra la boca. Está un poco roja. No necesita antibióticos."], ["Jonas", "¿Y qué hago?"], ["Médica", "Beba mucho líquido, descanse y no grite durante dos días."]], null, "<Centro de salud>, torsdag 30. juli. <Apio> er selleri. Det siste rådet ble møtt med lettelse i huset."),
        `### Når det ikke er kroppen

Å si at man ikke har det bra, er vanskelig på alle språk. På et fremmedspråk mangler man i tillegg mellomtonene, så alt høres enten ut som ingenting eller som en katastrofe. Disse ligger midt imellom:

- <No estoy muy bien últimamente.> Jeg har det ikke så bra for tida.
- <Estoy agobiado.> Det er for mye på en gang.
- <Duermo mal y todo me cuesta.> Jeg sover dårlig, og alt er tungt.
- <¿Puedo hablar contigo un momento?> Kan jeg snakke litt med deg?

Og er det du som får høre det, er <Gracias por contármelo> et bedre svar enn tre gode råd. Varer det, er det hjelp å få også på norsk: helsesykepleieren på skolen, ung.no, Mental Helse på 116 123 og Alarmtelefonen for barn og unge på 116 111.`,
        Feil("Mange skriver <Me duele mis pies> og <Estoy frío> når de fryser.", "<Me **duelen los** pies.> Og det du føler i kroppen, tar ofte <tener>: <**Tengo** frío, **tengo** sueño, **tengo** sed.>"),
        Tenk("Hva er forskjellen på <Estoy constipado> i Spania og <I am constipated> på engelsk?", "I Spania betyr det «jeg er forkjølet». På engelsk betyr det «jeg har forstoppelse», og det gjør også <constipado> i noen land i Latin-Amerika. Si <Estoy resfriado>, så forstår alle deg."),
        Snakk("Én er lege, én er pasient, og pasienten har valgt plagen på forhånd. Legen har lov til å stille åtte spørsmål før hen gir ett råd i riktig styrke. Plagen må være til å snakke om, men trenger ikke finnes: <Me duele el pelo>.")
      ], oppg: [
        OS(1, "Sett inn <duele> eller <duelen>, og riktig artikkel.", "Me ___ ___ espalda. | Le ___ ___ rodillas. | ¿Te ___ ___ estómago? | Nos ___ ___ pies.", "duele la | duelen las | duele el | duelen los"),
        OS(2, "Gi rådet i den styrken som står i parentes.", "beber más agua, tú (myk) | dormir más, tú (midt imellom) | ir al médico, usted (bestemt) | no correr, tú (myk)", "Yo que tú, bebería más agua. | Te recomiendo que duermas más. | Tiene que ir al médico. | Yo que tú, no correría."),
        ON(3, "Skriv på spansk:", "Jeg har vondt i halsen siden i går. | Jeg fryser, og jeg er svimmel. | Hun har brukket ankelen. | Jeg anbefaler deg å hvile.", "Me duele la garganta desde ayer. | Tengo frío y estoy mareado. / Tengo frío y estoy mareada. | Se ha roto el tobillo. | Te recomiendo que descanses."),
        OS(3, "<Contesta según el mensaje de Yanira:>", "¿Por qué fue al río? | ¿Qué había bebido ese día? | ¿Qué hará mañana de otra manera? | ¿Quién le trajo un abanico?", "Para buscar ranas (para su trabajo). | Un café. | Irá a las seis de la mañana. | Lucía."),
        O(4, "Yanira sier om don Eusebio: <Ese hombre tiene un sexto sentido>. Gå gjennom avsnittet før, og skriv på norsk nøyaktig hva hun vet, og hva hun tolker.", "Hun vet at hun snakket nesten uten stemme, at han sto med ryggen til, og at han kort etter sto der med stol og vann. Resten, at han har en sjette sans, er en tolkning. Det kan finnes flere forklaringer. Leseren bør merke seg at hun ikke ser etter noen annen."),
        W(5, "<Escribe un mensaje a un amigo que está pasando una mala época. No eres psicólogo. Usa una reacción, una pregunta, una propuesta concreta y un deseo con «que» u «ojalá».> (90–110 ord)", "<Hola, Jakob: Gracias por contármelo ayer. Sé que no es fácil y que no te gusta hablar por teléfono. No tengo ninguna solución, pero tengo un termo y una bici. ¿Quieres que vaya a buscarte mañana después de clase? No hace falta que hablemos. Podemos tirar piedras al agua, que siempre ayuda. ¿Has hablado con alguien más? La enfermera del instituto es muy maja y no se lo cuenta a nadie. Si quieres, te acompaño hasta la puerta y espero fuera con galletas. Ojalá duermas un poco esta noche. Y si no puedes dormir, escríbeme, aunque sean las tres. Un abrazo fuerte.>")
      ] },
      { navn: "Skole og veien videre", ferd: ["es11-escuela"], km: "KM12620 KM12621", antall: [1, 0, 1, 1, 0], inn: [
        gloser("skole"),
        `Karakteren fire er bra i Norge og stryk i Spania. Før du skryter av mattekarakteren din til en vertsfamilie, bør du derfor lese denne tabellen.`,
        { tab: [["", "Spania", "Norge"], ["karakterer", "0–10, bestått fra 5", "1–6, bestått fra 2"], ["etter grunnskolen", "<bachillerato> (2 år) eller <formación profesional>", "studieforberedende eller yrkesfag"], ["inn på universitetet", "karakterene og opptaksprøven (PAU)", "karakterene"], ["«å stryke»", "<suspender>", "–"]], t: "Ordningene blir justert med noen års mellomrom. Tabellen gjelder 2026." },
        `I Latin-Amerika finnes det like mange systemer som land. I Mexico heter videregående <la prepa>. I Argentina er de offentlige universitetene gratis. I Colombia tar alle på siste trinn samme prøve, <Saber 11>. Og «å stryke» heter <reprobar> de fleste steder, for <suspender> er ordet man bruker om å bli utvist.`,
        les("Lo que quiere la gente", "Samtale i gården torsdag 30. juli, skrevet ned av Mateo for La Hoja. Temaet var: Hva skal du bli, og hvem har bestemt det?", `**Camila** empieza en septiembre a estudiar Ingeniería en Bogotá. Está decidido. Sus padres quieren que gane bien. Ella quiere que los puentes no se caigan. «En eso estamos de acuerdo», dice.

**Lucía** repite curso. Suspendió tres asignaturas y no lo esconde. «El año pasado estudiaba la noche antes. Este año, dos noches antes.» Y dijo, más bajo, que le gustaría ser profesora. Nadie se rio. Creo que esperaba que alguien se riera.

**Thiago** no sabe. Quizás estudie algo, quizás trabaje en la pizzería de su tío. «Todos me preguntan qué voy a hacer, y nadie me pregunta qué me gusta.» Jonas le preguntó qué le gustaba. Thiago estuvo callado un minuto entero. «Arreglar cosas», dijo.`, "<la ingeniería> ingeniørfag · <caerse> falle ned · <esconder> skjule · <arreglar> reparere"),
        les("Lo que quiere la gente (sigue)", "", `**Amina** quiere ser periodista. En su instituto hizo prácticas en un periódico local y escribió cuarenta líneas sobre un aparcamiento. Dice que fueron las mejores cuarenta líneas del año. Nadie lo duda.

**Ixchel** es la primera de su familia que va a la universidad. Tiene una beca y manda parte del dinero a casa. «La gente dice que tuve suerte. Sí. Suerte, y seis años levantándome a las cuatro.»

**Yo**, Mateo, quiero ser cocinero, y mi abuela no quiere. Dice que en la cocina se sufre. Ella lleva cincuenta años cocinando y nunca la he visto más feliz que con una olla grande.

Al final le preguntamos a gritos a don Eusebio, que estaba regando, qué quería ser de niño. «Astrónomo», gritó él. Pensamos que no había entendido la pregunta.`, "<las prácticas> utplasseringen · <el aparcamiento> parkeringsplassen · <sufrir> lide · <la olla> gryta · <a gritos> ropende"),
        `### Hvor sikker er planen?

Planene i teksten er ikke like faste, og det er verbet som røper det.`,
        { tab: [["Hvor sikkert", "Spansk"], ["bestemt", "<Voy a estudiar Física.>"], ["sannsynlig", "<Seguramente estudiaré Física.>"], ["kanskje", "<Quizás estudie Física.>"], ["en drøm", "<Me gustaría estudiar Física.>"], ["andres plan", "<Mis padres quieren que estudie Física.>"]], t: "Den siste raden har konjunktiv, for der vil én person noe på en annens vegne." },
        `### Ti viktige minutter

Før eller siden havner du i et jobbintervju, kanskje på spansk, kanskje på en strand der noen trenger en til å leie ut solsenger. Fire ting må på plass: hvem du er, hva du kan, hvorfor du vil ha jobben, og et spørsmål tilbake.`,
        Sam([["Dueña", "¿Por qué quieres trabajar en esta panadería?"], ["Jonas", "Porque me gusta el pan y me levanto temprano."], ["Dueña", "¿Tienes experiencia?"], ["Jonas", "He trabajado dos veranos en un quiosco."], ["Dueña", "¿Y un defecto?"], ["Jonas", "Hablo despacio. Pero no me equivoco con el dinero."], ["Dueña", "¿Alguna pregunta?"], ["Jonas", "Sí. ¿Qué hacen con el pan que sobra?"]], null, "Øving i klasserommet, med Lucía som eier. Hun ansatte ham på stedet og sa ham opp ti minutter senere på grunn av ferie."),
        `Se på svaret om svakheten: Det er ærlig, konkret og følges av noe som veier opp. <Soy demasiado perfeccionista> har alle arbeidsgivere hørt før.`,
        les("Carta a un profesor", "Modelltekst: en høflig søknad på e-post. Skrevet av Amina. Avisen er oppdiktet.", `#**Asunto:** <Prácticas en La Voz del Tormes, agosto>

Estimado señor Prieto:

Me llamo Amina Yusuf, tengo dieciséis años y estoy en Salamanca hasta el 14 de agosto en un curso de español. Le escribo porque me gustaría pasar un día en su redacción.

He hecho prácticas en un periódico local de Oslo y escribo en la revista de mi instituto. Hablo noruego, somalí, inglés y un español que mejora todos los días. Soy puntual y hago muchas preguntas, quizás demasiadas.

No busco un trabajo, solo quiero ver cómo se decide qué es noticia. ¿Sería posible que fuera un martes o un jueves? Puedo adaptarme a su horario.

Le agradezco mucho su tiempo. Quedo a la espera de su respuesta.

Un cordial saludo,

Amina Yusuf`, "<el asunto> emnet · <la redacción> redaksjonen · <mejorar> bli bedre · <¿Sería posible que fuera …?> Ville det vært mulig at jeg kom …? (fast, høflig form) · <adaptarse a> tilpasse seg · <quedo a la espera de> jeg ser fram til"),
        Eks("Skriv om din egen plan med tre ulike grader av sikkerhet.", "Noe som er bestemt: <El año que viene voy a estudiar Historia y Química.>", "Noe usikkert: <Quizás haga un intercambio en Chile.> <Quizás> + konjunktiv.", "Noe andre ønsker: <Mi padre quiere que aprenda a conducir antes.>"),
        Feil("Mange skriver <Quiero ser una periodista> og <Pasé el examen> for «jeg besto».", "Yrker står uten artikkel: <Quiero ser **periodista**.> Å bestå heter <aprobar>: <**Aprobé** el examen.> Å ta en prøve heter <hacer un examen>."),
        Visste("<Carrera> betyr både «universitetsstudium» og «løp». <Terminó la carrera> kan altså bety at hun er blitt lege, eller at hun kom i mål."),
        Tenk("Lucía sa noe <más bajo>, og Mateo skriver <Creo que esperaba que alguien se riera>. Hva forteller det om forholdet mellom dem i uke fem?", "At hun ventet å bli ledd av, og at ingen gjorde det. Hun tør si det likevel, og Mateo legger merke til det. De har begynt å høre etter tonen, ikke bare ordene."),
        Snakk("Jobbintervju i par. Jobben trekkes: <socorrista, guía en un museo, paseador de perros, panadero>. Den som søker, må ha med én erfaring, én ekte svakhet og ett spørsmål. Arbeidsgiveren må si ja eller nei og begrunne det.")
      ], oppg: [
        OS(1, "Hva er ordet?", "el dinero que recibes para estudiar | la pausa entre dos clases | lo que escribes en clase para recordar | no aprobar (en España)", "la beca | el recreo | los apuntes | suspender"),
        OS(2, "Hvor sikker er planen? Skriv *bestemt, kanskje, drøm* eller *andres plan*.", "Me encantaría vivir en Perú. | Voy a repetir Matemáticas. | Mi madre quiere que sea dentista. | Puede que trabaje este verano.", "#drøm | #bestemt | #andres plan | #kanskje"),
        ON(3, "Skriv på spansk:", "Jeg strøk i kjemi, men besto i historie. | Foreldrene mine vil at jeg skal ta et friår. | Jeg er ansvarlig og punktlig. | Jeg skal begynne på yrkesfag.", "Suspendí Química, pero aprobé Historia. | Mis padres quieren que me tome un año sabático. | Soy responsable y puntual. | Voy a empezar la formación profesional. / Voy a hacer formación profesional."),
        O(3, "Gjør karakterene om: Camila har 4,3 av 5 i Colombia, Lucía har 4,5 av 10 i Spania, og Jonas har 4 av 6 i Norge. Hvem har bestått, og hvem har best resultat? (I Colombia er 5 høyest, og 3 er vanlig grense for bestått.)", "Camila har godt over grensen og nesten toppkarakter (86 prosent av det høyeste). Jonas har bestått med en god, vanlig karakter. Lucía har ikke bestått, for grensen er 5. Skalaene måler ikke helt det samme, så en nøyaktig omregning finnes ikke."),
        O(4, "Sammenlikn brevet til Amina med en melding til en venn. Finn fire steder der tonen er formell, og skriv dem om til <tú>.", "For eksempel: <Estimado señor Prieto> → <Hola, Luis>, <Le escribo porque me gustaría> → <Te escribo porque quiero>, <¿Sería posible que fuera un martes?> → <¿Puedo ir un martes?>, <Le agradezco mucho su tiempo> → <¡Gracias!>, <Un cordial saludo> → <Un abrazo>."),
        W(5, "<Escribe un correo formal para pedir un trabajo de verano en un país donde se habla español. Explica quién eres, qué sabes hacer y por qué te interesa.> (120–140 ord)", "<Estimada señora Ferrer: Me llamo Sondre Lie y tengo dieciséis años. He visto en su página que buscan ayudantes para el camping en julio, y me gustaría mucho trabajar con ustedes. Vivo en una granja, así que estoy acostumbrado a levantarme a las cinco y a reparar cosas que ya no tienen reparación. También he cuidado niños. El más difícil tenía cuatro años y un martillo. Hablo noruego e inglés, y llevo cuatro años estudiando español. Todavía cometo errores, pero no me da miedo hablar. Me interesa este trabajo porque quiero aprender el español que no está en los libros. Podría empezar el 25 de junio. ¿Me permitirían dormir en mi propia tienda? Quedo a la espera de su respuesta. Un cordial saludo, Sondre Lie>")
      ] },
      { navn: "Reise med omtanke", ferd: ["es11-viajar"], km: "KM12619 KM12620", antall: 1, inn: [
        gloser("reise"),
        B("es-estacion", { navn: true, maks: 600 }, "På en stasjon er det alltid noen som kommer, noen som drar, og noen som leter etter tavla."),
        `### Når noe går galt

På reise trenger du sjelden lange setninger. Du trenger **ett problem** og **ett spørsmål**: <He perdido la maleta. ¿Con quién puedo hablar?>`,
        { tab: [["Problemet", "Spørsmålet"], ["<El tren se ha retrasado.>", "<¿Llegaré a tiempo al transbordo?>"], ["<Han cancelado el vuelo.>", "<¿Cuándo sale el siguiente?>"], ["<No encuentro la reserva.>", "<¿Podría mirarlo otra vez?>"], ["<Me han robado el móvil.>", "<¿Dónde puedo denunciarlo?>"], ["<La ducha no funciona.>", "<¿Me pueden cambiar de habitación?>"]], t: "Lær formene i venstre kolonne utenat. Det er den samme tida hver gang: <ha, han, he> + partisipp." },
        les("Cuatro horas en Chamartín", "Jonas skriver til moren sin, oversatt til spansk som lekse. Dagsturen til Madrid var tirsdag 28. juli.", `Querida mamá: Ayer fuimos a Madrid Thiago, Lucía y yo. Vimos dos museos, un parque y una cola. La cola fue lo más largo.

El tren de vuelta salía a las siete y media. A las siete y veinte apareció una palabra en la pantalla: «Retrasado». Nadie se enfadó. A las ocho, la gente ya compartía patatas. A las nueve, una señora de Zamora nos enseñó fotos de todos sus nietos. Son once. Conozco sus notas.

Lucía fue a hablar con el empleado. «Disculpe, ¿sabe cuándo saldrá?» Él le dijo que no lo sabía. Ella le preguntó si era por el calor. Él le dijo que siempre era por algo. Luego se rieron los dos y él le dio un abanico de papel con el nombre de la compañía.

Salimos a las once y treinta y cinco. Por la noche, el campo parecía el mar: todo negro y, de vez en cuando, una luz.`, "<el nieto> barnebarnet · <el empleado> den ansatte · <disculpe> unnskyld (høflig) · <el abanico> viften · <de vez en cuando> av og til"),
        les("Cuatro horas en Chamartín (sigue)", "", `Llegamos a Salamanca a la una y pico. La puerta de la residencia se cierra a las doce. Yo no tenía llave, Lucía no tenía llave y Thiago tenía la llave de su casa de Buenos Aires.

Pensamos en llamar a Nuria, pero era tardísimo. Entonces Lucía tocó con un dedo en el cristal, suavísimo, para no despertar a nadie. Y la puerta se abrió. Don Eusebio estaba allí en zapatillas, con un jersey encima del pijama.

–El tren –dijo.

No era una pregunta. Nos dio un plato de tortilla fría que Amparo había guardado. Amparo, la que nunca guarda platos.

Te cuento esto, mamá, porque en casa me habría enfadado. Aquí he aprendido que una espera puede ser solo una espera. Y que las puertas se abren. No sé cómo se dice «gracias» de una manera más grande. Voy a buscarlo.`, "<a la una y pico> litt over ett · <tocar> banke, røre · <el cristal> glasset · <suavísimo> kjempeforsiktig · <las zapatillas> tøflene · <la tortilla> omeletten, potetomeletten · <me habría enfadado> jeg ville blitt sint · <la espera> ventetida"),
        `### For mange på ett sted

Spania tok imot 96,8 millioner utenlandske besøkende i 2025, ifølge statistikkbyrået INE. Det er omtrent dobbelt så mange som det bor folk i landet. Turismen gir arbeid til svært mange. Samtidig blir leiligheter til feriehus, butikken på hjørnet selger magneter, og noen gamle bydeler har snart flere trillekofferter enn barnevogner. I flere byer og på Kanariøyene har folk demonstrert. Begge deler kan være sant samtidig, og de fleste som bor der, mener begge deler.`,
        les("Dos voces del mismo barrio", "To korte innlegg laget til boka. Begge bor i samme gate i en by ved Middelhavet.", `**Rosa, 58 años, dueña de un bar.** Yo vivo del turismo y no me da vergüenza decirlo. Mi hija estudia gracias a los alemanes que desayunan aquí a las siete. Sin ellos, este bar sería una tienda de móviles. ¿Que hay ruido? Sí. ¿Que hay gente maleducada? También, y no toda es de fuera. Prefiero que vengan y que aprendan a decir «buenos días».

**Marc, 27 años, enfermero.** Yo nací en esta calle y ya no puedo vivir en ella. En mi edificio hay doce pisos: nueve son para turistas. No odio a nadie. Yo también viajo. Pero cuando vuelvo del turno de noche, hay una maleta en cada escalón. Me gustaría que el Ayuntamiento limitara los pisos turísticos y que la gente se quedara más días y corriera menos.`, "<maleducado> uoppdragen · <el turno de noche> nattevakta · <el Ayuntamiento> kommunen · <limitar> begrense · <limitara, se quedara, corriera> konjunktiv i fortid etter <me gustaría que> (VG2)"),
        `### Gjesten folk vil ha tilbake

Å bo hos en vertsfamilie er en annen sport enn å bo på hotell. Du skal ikke bare betale, du skal passe inn. Tre setninger åpner de fleste dører:

- <¿Puedo ayudar en algo?> Si den før noen andre reiser seg.
- <¿Cómo lo hacéis aquí?> Spør, ikke anta. Gjelder alt fra sko til oppvask.
- <¿Le importa que haga una foto?> Gjør det noe at jeg tar et bilde? <Importar que> tar konjunktiv.

Og dette rådet koster ingenting: Lær deg å takke *konkret*. <Gracias por la sopa de ayer> varer lenger enn <gracias por todo>.`,
        Eks("Du har fått feil rom på et herberge. Si problemet, be om en løsning og hold tonen vennlig.", "Problemet, uten å skylde på noen: <Disculpe, creo que hay un error. Reservé una habitación para dos.>", "Spørsmålet, høflig: <¿Sería posible cambiarla?>", "Gi en vei ut: <Si no hay otra, podemos hablar del precio.>"),
        Feil("Mange skriver <He perdido el tren> når de har mistet *noe på* toget, og <Estoy excitado por el viaje>.", "<Perder el tren> betyr å ikke rekke toget. Mistet du sekken, heter det <**He perdido la mochila en** el tren.> Og «spent på reisen» er <**Tengo muchas ganas** del viaje>. <Excitado> er noe ganske annet."),
        Tenk("Jonas skriver <No era una pregunta> om don Eusebio. Hva visste portneren, og hvordan kan han ha visst det?", "Han visste at toget var forsinket, og at de kom til å stå der. Han kan ha sett det på nettet, hørt det av noen i huset eller bare ha regnet det ut fordi de ikke var kommet hjem. At døra gikk opp da Lucía så vidt rørte glasset, sier teksten ikke mer om."),
        Snakk("Rollespill i resepsjonen: Den reisende har tre problemer, den ansatte har bare to løsninger. Begge må være høflige hele veien. Bytt roller og gjør det samme, men nå har den ansatte dårlig tid.")
      ], oppg: [
        O(1, "Hvilket spørsmål passer til hvert problem? Velg blant <¿Me pueden cambiar de habitación?>, <¿Dónde está la oficina de objetos perdidos?> og <¿Cuándo sale el siguiente?>\n\na) <He perdido la maleta.> b) <El vuelo está cancelado.> c) <La habitación huele a humo.>", "a) <¿Dónde está la oficina de objetos perdidos?> b) <¿Cuándo sale el siguiente?> c) <¿Me pueden cambiar de habitación?>"),
        OS(2, "Sett setningen i fortid: det som skjedde (<indefinido>), eller slik det var (<imperfecto>)?", "El tren (salir) a las once. | (Hacer) mucho calor en la estación. | De repente, un señor (empezar) a cantar. | Nadie (saber) la hora.", "salió | Hacía | empezó | sabía"),
        ON(3, "Skriv på spansk:", "Toget er forsinket. Når kommer vi fram? | Unnskyld, er denne plassen ledig? | Takk for middagen i går. | Gjør det noe at jeg åpner vinduet?", "El tren se ha retrasado. ¿Cuándo llegaremos? / El tren tiene retraso. ¿Cuándo llegamos? | Disculpe, ¿está libre este asiento? / Perdone, ¿está libre este sitio? | Gracias por la cena de ayer. | ¿Le importa que abra la ventana? / ¿Te importa que abra la ventana?"),
        O(3, "<Lee las dos voces. ¿En qué están de acuerdo Rosa y Marc? ¿En qué no?> Svar på norsk eller spansk.", "Begge ser at det er bråk, og ingen av dem hater turister. Begge vil at folk skal oppføre seg bedre. Rosa lever av turismen og vil at folk skal komme. Marc har mistet muligheten til å bo i gata si og vil at kommunen skal sette grenser."),
        O(4, "Regn og vurder: Spania har om lag 49–50 millioner innbyggere og hadde 96,8 millioner utenlandske besøkende i 2025. Hvor mange besøkende er det per innbygger, og hvorfor sier tallet lite om hvordan det er i én bestemt gate?", "96,8 delt på 49,5 er omtrent 2, altså to besøkende per innbygger i løpet av året. Men de er ikke jevnt fordelt: De fleste reiser til kysten, øyene og noen få storbyer, og mange av dem om sommeren. En gate i Barcelona kan være full mens en landsby i innlandet knapt ser en turist."),
        W(5, "<Cuenta un viaje en el que algo salió mal y que por eso recuerdas bien. Describe primero cómo era todo y después lo que pasó. Termina con algo que aprendiste.> (130–150 ord)", "<Era de noche y llovía de lado. Mi prima y yo íbamos en autobús a un concierto en Trondheim. Teníamos las entradas, las botas y una bolsa de naranjas. Todo el mundo dormía. De repente el autobús hizo un ruido como de vaca y se paró en medio del bosque. El conductor bajó, miró el motor y dijo: «Bueno». Nada más. Esperamos dos horas. Repartimos las naranjas. Una señora sacó un acordeón, porque en ese autobús, claro, había una señora con acordeón. Cantamos lo que nos sabíamos y también lo que no. Cuando llegó el otro autobús, el concierto ya había terminado. Mi prima lloró un poco, pero enseguida le dio la risa. Hemos visto muchos conciertos desde entonces. Ya no me acuerdo de casi ninguno. De las naranjas me acuerdo perfectamente.>")
      ] },
      { navn: "Skjermliv og nyheter", ferd: ["es11-pantallas"], km: "KM12620 KM12621", antall: 1, inn: [
        gloser("skjerm"),
        `Torsdag kveld la noen ut et bilde av lapp nummer fire. Fredag morgen hadde 214 000 mennesker sett den. Ingen av dem visste hva de så på.`,
        les("El post", "Det som lå på nettet fredag 31. juli. Kontoen og tallene er oppdiktet. Sjangeren er det ikke.", `**@historiasbonitas_24.** NO LLORES 😭 En una residencia de Salamanca, una ANCIANA DE 91 AÑOS escribe cada lunes una carta a su marido MUERTO. Los estudiantes las leen EN SILENCIO. Comparte si todavía crees en el amor.

*214 000 visualizaciones, 31 800 me gusta, 2 406 comentarios*

**marisol_gz:** Qué belleza. Estoy llorando en el autobús.

**elprofe_82:** ¿De dónde has sacado eso? En la nota pone «bajéis la música a la hora de la siesta». No parece una carta de amor.

**marisol_gz:** Para mí es amor.

**nachoo.r:** Es falso. Es publicidad de colchones.

**lu_romero:** Hola. Vivo en esa casa. No hay ninguna anciana. Lo de la siesta lo dije YO.

**marisol_gz:** Seguro que eres un robot.`, "<la anciana> den gamle kvinnen · <la visualización> visningen · <el colchón> madrassen · <pone> det står · <el robot> roboten"),
        `Den eneste som visste noe, ble kalt en robot. Det er verdt å huske neste gang du er helt sikker i et kommentarfelt.

### Fire spørsmål før du deler`,
        { tab: [["Spør", "Hva du ser etter", "Innlegget over"], ["<¿Quién lo dice?>", "et navn, en kilde", "en anonym konto"], ["<¿Qué se ve de verdad?>", "bildet mot teksten", "en lapp om musikk"], ["<¿Lo dicen otros medios?>", "to uavhengige kilder", "nei"], ["<¿Quién gana con esto?>", "penger, følgere, politikk", "kontoen får følgere"]], t: "Store bokstaver, tårer og «del hvis du …» er ikke bevis på at noe er falskt. Men da bør du sjekke." },
        B("es-portada", { navn: true, maks: 560 }, "En avisside er bygd for at du raskt skal se hva som er hva. Avisa er oppdiktet."),
        les("Cómo desmentimos una historia bonita", "Artikkel av Amina i La Hoja, lørdag 1. august. Modelltekst for en kort nyhetssak.", `**SALAMANCA.** Una historia falsa sobre esta residencia ha llegado a más de doscientas mil personas en un día. Según la publicación, una mujer de 91 años escribe cartas a su marido muerto. No es cierto: en La Higuera no hay ningún residente mayor de veintitrés años.

La foto es real. La nota apareció el 27 de julio en el tablón de la entrada, pero habla de la siesta. No sabemos quién hizo la foto. Tampoco sabemos quién escribe las notas.

Escribimos a la cuenta para pedir que corrigieran el texto. Contestaron con un corazón.

¿Por qué se comparte tanto una mentira así? «Porque es bonita», dice Ixchel Tum, estudiante de Lingüística. «Nadie comprueba las cosas bonitas. Comprobamos solo lo que nos molesta.»

La directora, Nuria Vega, pide que no se publiquen fotos de la casa sin permiso. El portero, que no usa redes sociales, leyó la noticia en papel. «Noventa y uno», dijo. «Pues se conserva bien.»`, "<desmentir> avkrefte · <según> ifølge · <mayor de> eldre enn · <corrigieran> at de skulle rette (VG2-form) · <la mentira> løgnen · <sin permiso> uten tillatelse · <conservarse bien> holde seg godt"),
        `Legg merke til hvordan Amina skiller det hun vet, fra det hun ikke vet: <es real, no es cierto, no sabemos, tampoco sabemos>. Hun siterer med navn, og hun har spurt motparten. Det er fire av de viktigste reglene i yrket hun drømmer om.

### Å si at du tviler

Verbformene fra 3D gjør mye av jobben. Se på tre grader av det samme:`,
        { tab: [["Hvor mye du tror på det", "Spansk"], ["Jeg er sikker.", "<Está claro que es falso.>"], ["Jeg tror det.", "<Me parece que es falso.>"], ["Jeg viser til andre.", "<Según la directora, es falso.>"], ["Jeg tviler.", "<Dudo que sea verdad.>"], ["Jeg vet ikke.", "<No he podido comprobarlo.>"]], t: "Den siste er den modigste og den minst brukte." },
        `### Kunstig intelligens

<La inteligencia artificial> (<la IA>) skriver flytende spansk, og den er en tålmodig samtalepartner som aldri himler med øynene. Spør den gjerne om hvorfor det heter <se lo> og ikke <le lo>. Men den kan også finne på kilder, og den er like selvsikker når den tar feil. Derfor går regelen for venner også for maskiner: <¿De dónde has sacado eso?>

Det finnes en grunn til. En tekst du ikke har skrevet, har du heller ikke lært av. Bruk maskinen *etter* at du har prøvd selv: Be den vise deg to feil, ikke rette alle.`,
        Sam([["Mateo", "Mira: «Cien trucos para dormir mejor». Lo he compartido."], ["Amina", "¿Lo has leído?"], ["Mateo", "El título."], ["Amina", "¿Y quién lo firma?"], ["Mateo", "«Redacción». Y al final venden pastillas."], ["Amina", "Ahí tienes el truco número uno."], ["Mateo", "Vale, lo borro. Pero lo de dormir con calcetines lo voy a probar."]], null, "Å rette på en venn uten å miste hen: still spørsmål, og la svaret komme av seg selv."),
        Eks("Et innlegg påstår: <España prohíbe la siesta a partir de septiembre.> Skriv en kommentar på to setninger som tviler uten å fornærme noen.", "Spør etter kilden: <¿Dónde lo has leído?>", "Vis tvilen med riktig form: <Dudo que sea verdad, porque no lo encuentro en ningún periódico.>", "<¿Dónde lo has leído? Dudo que sea verdad, porque no lo encuentro en ningún periódico.>"),
        Feil("Mange skriver <No creo que es verdad> og <una noticia falso>.", "<No creo que **sea** verdad.> Og <noticia> er hunkjønn: <una noticia **falsa**>. Ett ord dekker begge: <un **bulo**>."),
        Visste("Ordet <bulo> er mye eldre enn internett. Folk spredte falske nyheter lenge før det fantes skjermer å spre dem på. Det nye er farten."),
        Tenk("Ixchel sier <Nadie comprueba las cosas bonitas>. Er du enig? Finn et eksempel fra ditt eget liv.", "Det finnes ikke ett svar. Forskning tyder på at folk er mindre kritiske til det de gjerne vil skal være sant. Det gjelder både søte historier og nyheter som sier at man hadde rett hele tida."),
        Snakk("To sannheter og én løgn, som nyheter: Hver skriver tre overskrifter, der én er falsk. De andre stiller de fire spørsmålene fra tabellen før de får gjette. Hvilket spørsmål avslørte mest?")
      ], oppg: [
        OS(1, "Hvilket ord er det?", "una noticia falsa | la palabra secreta para entrar en una cuenta | la persona que escribe noticias | el texto grande arriba de una noticia", "el bulo | la contraseña | el periodista / la periodista | el titular"),
        OS(2, "Sikker eller i tvil? Sett verbet i riktig form.", "Dudo que la foto (ser) real. | Está claro que el texto (mentir). | No parece que (haber) otra fuente. | Creo que (ganar, ellos) dinero con esto.", "sea | miente | haya | ganan"),
        ON(3, "Skriv på spansk:", "Hvor har du det fra? | Ikke del bildet uten tillatelse. | Ifølge avisa er det sant. | Jeg har slettet innlegget.", "¿De dónde has sacado eso? | No compartas la foto sin permiso. | Según el periódico, es verdad. | He borrado la publicación."),
        O(3, "Skriv på spansk en ny, sann bildetekst til bildet av lappen, på høyst tjue ord.", "For eksempel: <Una de las notas anónimas que aparecen los lunes en una residencia de Salamanca. Esta pide silencio durante la siesta.> (20 ord)"),
        O(4, "Gå gjennom artikkelen til Amina. Merk hva som er fakta, hva som er sitat, og hva som er mening. Er det noe hun burde hatt med?", "Fakta: dato, antall visninger, hva lappen sier, at ingen av beboerne er over 23. Sitater: Ixchel, portneren og det Nuria ber om. Spørsmålet <¿Por qué se comparte tanto una mentira así?> leder mot en mening, men den står som sitat. Hun kunne hatt med hvem som har lov til å bestemme over bildet, og om den som delte det, er blitt spurt."),
        W(5, "<Inventa una noticia falsa pero inofensiva sobre tu escuela (60 palabras). Después escribe el desmentido (60 palabras), con una fuente y una cita.>", "<BULO: Un instituto noruego prohíbe los lunes. A partir de octubre, los alumnos del instituto de Fjellvik empezarán la semana el martes. El rector dice que los lunes son «un error histórico». Los padres están furiosos, pero los profesores bailan en los pasillos. Comparte si tú también odias los lunes. DESMENTIDO: No es verdad que el instituto de Fjellvik haya prohibido los lunes. «Ojalá», dice la rectora, Kari Moen, «pero no tengo tanto poder». La historia nació como una broma en el periódico de la escuela. La foto de los profesores bailando es real: era la fiesta de Navidad. El próximo lunes hay examen de Matemáticas.>")
      ] },
      { navn: "Bo og flytte", ferd: ["es11-vivienda"], km: "KM12620 KM12621", antall: 1, inn: [
        gloser("bolig"),
        B("es-piso", { navn: true, maks: 560 }, "Et <piso compartido>: Man leier ett rom og deler resten, også diskusjonene."),
        `Leilighet heter <piso> i Spania, <departamento> i Mexico og Argentina og <apartamento> i Colombia. Å leie er <alquilar, rentar> eller <arrendar>. Skjønner du ikke annonsen, er det altså ikke sikkert det er deg det er noe galt med.

### Har du det, eller leter du etter det?

Dette er en av de fineste forskjellene i språket, og den brukes i hver eneste boligannonse. Vet du at rommet **finnes**, er det vanlig form. Leter du etter noe du **ikke vet om finnes**, er det konjunktiv.`,
        { tab: [["Det finnes", "Jeg leter"], ["<Tengo una habitación que **tiene** balcón.>", "<Busco una habitación que **tenga** balcón.>"], ["<Vivo con alguien que **cocina** bien.>", "<Necesito a alguien que **cocine**.>"], ["<Hay un piso que **está** cerca.>", "<¿Hay algún piso que **esté** cerca?>"], ["<Conozco un bar que **abre** a las seis.>", "<No hay ningún bar que **abra** a las seis.>"]], t: "Verbet sier om tingen er ekte eller bare et ønske. Derfor ligner det på <ojalá>." },
        les("Tres anuncios", "Fra oppslagstavla på universitetet. Annonsene er laget til boka, men husk å lese slike nøye.", `**SE ALQUILA HABITACIÓN** en piso compartido, barrio del Oeste. Somos dos estudiantes de Veterinaria y una tortuga. Habitación luminosa, con cama, mesa y una planta que no es nuestra. Cuarto piso sin ascensor. 290 euros al mes, gastos aparte. Fianza de un mes. Buscamos a alguien que friegue, que pague el día uno y que no tenga alergia a las tortugas. Llamar a partir de las seis.

**BUSCO PISO** cerca de la Facultad de Medicina, para tres personas. Que tenga calefacción, que no sea un sótano y que el dueño conteste al teléfono. Hemos visto once. Todos eran «acogedores». Acogedor quiere decir pequeño.

**CAMBIO** habitación con balcón y vecino trompetista por habitación sin balcón y sin trompetista. Urgente. De verdad. Es muy urgente.`, "<la tortuga> skilpadda · <luminoso> lys · <gastos aparte> utgifter kommer i tillegg · <la fianza> depositumet · <a partir de> fra og med · <el sótano> kjelleren · <acogedor> koselig · <el trompetista> trompetisten"),
        `### Hvorfor så sent?

I Spania flytter unge i snitt hjemmefra når de er 30,2 år. I EU er snittet 26,3 (Eurostat, tall for 2025). I Norden skjer det mye tidligere. Det er fristende å si at spanjoler er «mer familiekjære», og mange gjør det. Men tallene følger lønna og leia ganske tett: Et rom koster mye av en første lønn, mange jobber er midlertidige, og studielån av den typen vi har i Norge, finnes knapt. Når noe ser ut som kultur, kan det være lurt å sjekke kontoutskriften først.`,
        les("La casa de mis padres", "Brev til La Hoja fra Álvaro, 28 år, en tidligere beboer. Modelltekst: et innlegg med et poeng.", `Viví dos años en La Higuera. Ahora tengo veintiocho, un título, un trabajo y mi habitación de cuando tenía catorce. En la pared todavía hay un póster de dinosaurios.

No vivo con mis padres porque sea vago. Gano mil doscientos euros al mes. Un piso pequeño en mi ciudad cuesta setecientos, más los gastos. Me quedarían cuatrocientos para comer, moverme y ser feliz. He hecho la cuenta muchas veces. Nunca sale.

Mis padres son buenos compañeros de piso. Mi madre no me pide alquiler, pero me pregunta a qué hora vuelvo. Mi padre no me dice nada, pero se queda despierto.

Por un lado, tengo suerte: hay quien no tiene esa habitación. Por otro lado, es difícil sentirse adulto cuando alguien te dobla los calcetines. No quiero que nadie me regale una casa. Quiero que la cuenta salga.`, "<vago> lat · <ganar> tjene · <hacer la cuenta> regne på det · <no sale> det går ikke opp · <despierto> våken · <doblar> brette · <regalar> gi i gave"),
        `Legg merke til <No vivo con mis padres **porque sea** vago>. Her er det konjunktiv etter <porque>, fordi han avviser grunnen: Det er *ikke* derfor. Det er <no … sino> fra 4D i forkledning.

Andre flytter den motsatte veien. Store deler av innlandet i Spania har mistet folk i flere tiår, og det har fått et eget navn: <la España vaciada>, det tømte Spania. Noen landsbyer tilbyr billige hus til familier med barn, så skolen ikke må stenge. En slik annonse begynner gjerne med <Buscamos familias que **quieran** …>

### Fredens grammatikk

Å bo sammen går bra helt til noen må si fra. Da hjelper <condicional>, og det hjelper å snakke om *tingen*, ikke om personen.`,
        { tab: [["Krangel", "Samtale"], ["<Nunca friegas.>", "<¿A quién le toca fregar hoy?>"], ["<¡Baja la música!>", "<¿Te importaría bajar la música?>"], ["<Eres un desastre.>", "<Me molesta que los platos se queden ahí.>"], ["<¡Ese yogur era mío!>", "<¿Ponemos nombres en los yogures?>"]] },
        { f: oppslag("Aviso a los residentes", ["La portería se cierra el 14 de agosto.", "A partir de septiembre la puerta se abrirá", "con un código de seis cifras. Cada residente", "recibirá el suyo por correo electrónico.", "Gracias por su comprensión.  N. Vega"], { b: 580 }), t: "Hengt opp lørdag 1. august, ved siden av brannplanen." },
        les("Una puerta con números", "Camila til Andrés, samme kveld.", `Andrés: hoy pusieron un aviso. Van a cambiar la puerta. Ya no habrá portero, sino una cerradura con código. Nuria dice que la residencia tiene que ahorrar y que es más moderno. Lo dijo mirando el suelo.

La mitad de la gente está contenta: podremos entrar a cualquier hora. Jonas dijo que por fin no necesitaría llave. Después se quedó pensando y dijo: «Pero un código no te guarda tortilla».

Lo raro es que nadie le ha preguntado nada a don Eusebio. Estaba allí, en su silla, mientras hablábamos del tema. Lucía dijo que era una pena. Thiago dijo que ya era mayor. Nadie bajó la voz. Total, como no oye…

Cuando pasé, me dijo lo de siempre: «Cuidado con el escalón». Y yo, no sé por qué, le dije «gracias» en voz baja. Movió la cabeza.`, "<la cerradura> låsen · <la cifra> sifferet · <ahorrar> spare · <a cualquier hora> når som helst · <total> kort sagt, uansett · <mayor> gammel · <el escalón> trinnet · <en voz baja> lavt"),
        Eks("Skriv en annonse: Du leter etter et rom i Valencia med vindu, nær sentrum, til under 350 euro.", "Du leter, altså konjunktiv: <Busco una habitación que **tenga** ventana …>", "Flere krav får samme form: <… que **esté** cerca del centro y que **cueste** menos de 350 euros.>", "Legg til noe om deg selv: <Soy estudiante, limpia y no toco la trompeta.>"),
        Feil("Mange skriver <Busco un piso que tiene dos baños> og <Vivo en el segundo piso> når de mener «to etasjer opp fra første».", "<Busco un piso que **tenga** dos baños.> Og etasjene telles annerledes: <la planta baja> er vår første, og <el primer piso> er vår andre."),
        Tenk("Camila skriver <Lo dijo mirando el suelo>. Hva mener hun med det?", "At Nuria ikke så på dem da hun sa det, og at hun kanskje ikke liker avgjørelsen selv. Camila sier det ikke rett ut. Hun beskriver bare det hun så, og lar leseren slutte resten."),
        Snakk("Husmøte for fire. Hver får en hemmelig vane å forsvare: spiller trompet, samler på flasker, fryser alltid, glemmer oppvasken. Målet er tre husregler alle kan leve med. Minst to av dem må ha <que> + konjunktiv: <Proponemos que …>")
      ], oppg: [
        OS(1, "Hva betyr det på spansk i Spania?", "leilighet | depositum | romkamerat | husleie", "el piso | la fianza | el compañero de piso / la compañera de piso | el alquiler"),
        OS(2, "<Tiene> eller <tenga>? Sett verbet i riktig form.", "Busco un piso que (tener) terraza. | Tengo un cuarto que (dar) al patio. | ¿Conoces a alguien que (alquilar) una habitación? | No hay ninguna casa que (ser) barata aquí.", "tenga | da | alquile | sea"),
        ON(3, "Skriv på spansk:", "Jeg leter etter et rom som er lyst. | Hvem sin tur er det å vaske opp? | Hun har bodd i dette kollektivet i to år. | Kunne du tenke deg å dempe musikken?", "Busco una habitación que sea luminosa. | ¿A quién le toca fregar? | Lleva dos años viviendo en este piso compartido. | ¿Te importaría bajar la música?"),
        O(3, "Les de tre annonsene. Hvilken ville passet for a) en som er redd for heiser, b) en døv katt, c) en som vil bo med to andre? Begrunn kort.", "a) Den første: fjerde etasje *uten* heis, så der slipper hen heisen. b) Den tredje: Katten hører ikke trompeten og får balkong. c) Den første: Der er de to fra før, og du blir nummer tre. Den andre annonsen er fra noen som selv leter, så den tilbyr ikke noe."),
        O(4, "Álvaro har 1200 euro i måneden, og leiligheten koster 700 pluss utgifter. Kontroller regnestykket hans, og finn de to bindeordene han bruker for å se saken fra to sider. Synes du at innlegget er en klage?", "1200 minus 700 er 500. Går det rundt 100 til strøm, vann og nett, er det 400 igjen, slik han skriver. Bindeordene er <por un lado> og <por otro lado>. Det er mer et poeng enn en klage: Han innrømmer at han er heldig, og ber ikke om å få noe gratis, men om at lønn og leie skal passe sammen."),
        W(5, "<¿Ciudad o pueblo? ¿Dónde te gustaría vivir dentro de diez años? Explica las ventajas y los inconvenientes de los dos, y di qué tendría que haber en el lugar perfecto.> (140–160 ord)", "<Me crie en un pueblo donde el autobús pasa cuatro veces al día y donde la cajera del supermercado sabe qué notas he sacado. Por un lado, esto es horrible. Por otro lado, cuando mi madre se rompió la pierna, encontramos siete lasañas en la puerta. En la ciudad nadie sabe mis notas, pero tampoco habría lasañas. Además, los alquileres son altísimos y para ver las estrellas hay que viajar. Sin embargo, allí hay cines, trabajos raros y gente que no conoce a mi abuela. Dentro de diez años me gustaría vivir en un lugar intermedio: que tenga una librería, un río y un tren que salga cada hora. Que sea lo bastante grande para perderse y lo bastante pequeño para que alguien te encuentre. No sé si existe. Si existe, seguramente será caro. En resumen, busco un pueblo que se crea ciudad, o al revés.>")
      ] },
      { navn: "Plaza Mayor, klokka åtte", km: "KM12620 KM12621", inn: [
        les("Carpeta", "Fra Aminas notatbok. Søndag 2. august.", `Hoy la temperatura ha bajado a treinta y cuatro. Hemos ido a la Plaza Mayor a las ocho, cuando la piedra se pone de color de miel. Hemos hecho lo que hace todo el mundo: sentarnos en el suelo. Irene, Mateo y yo. Detrás de nosotros, en un banco, un señor con sombrero hacía un crucigrama. No le hemos visto la cara, porque la tenía detrás del periódico. Entre las rodillas tenía un paraguas.

Irene estaba rara. Mateo le ha preguntado qué le pasaba.

–El jueves dije que había dejado los zapatos encima de la carpeta –ha dicho ella–. Lo digo desde que llegué. La carpeta de la entrada, la carpeta azul. Y hoy, ¡hoy!, me dice Lucía que «carpeta» es para los papeles. Que para el suelo es «alfombra».

–Ya –ha dicho Mateo–. Nos parecía bonito.

–¿Todos lo sabían?

Silencio. Un camarero se reía en otro idioma.`, "<la piedra> steinen · <la miel> honningen · <el sombrero> hatten · <la alfombra> teppet · <la carpeta> mappa"),
        les("Carpeta (sigue)", "", `–En mi casa solo hablaba español con mi mamá –ha dicho Irene–. Si ella no me corregía, nadie me corregía. Yo no quiero que sean amables. Quiero hablar bien. Ojalá me corrijan al tiro cuando me equivoco, y no tres días después, cuando ya se lo he dicho a medio Salamanca.

–¿Al tiro? –he preguntado yo. Pensaba en una pistola.

–Al tiro. Enseguida. Ahora mismo.

–En México es «luego luego» –ha dicho Mateo–. Que no es lo mismo que «luego».

Lo he apuntado todo. También he apuntado a los que estaban callados, como me dijo Irene: el señor del paraguas, una paloma y un niño con un helado.

A las diez menos cuarto se han encendido las luces de la plaza, todas a la vez. Todo el mundo ha dicho «ooooh», también los que lo ven cada noche.`, "<amable> snill, høflig · <medio Salamanca> halve Salamanca · <la pistola> pistolen · <ahora mismo> akkurat nå · <la paloma> dua · <el helado> isen · <todas a la vez> alle på en gang"),
        `Irene snakker spansk slik mange gjør som har lært det hjemme i et annet land: flytende, varmt og med noen hull ingen har sagt fra om. Det er ikke dårlig spansk. Det er et språk som bare har hatt én lærer.

Feilen hennes har i tillegg en klar forklaring. <Carpeta> ligner på det engelske *carpet*. Slike ord kalles falske venner, og i kapittel 6 kommer det en hel tabell med dem.`,
        { f: nota(["Ojalá me corrijan al tiro", "cuando me equivoco,", "y no tres días después."]), t: "Mandag 3. august, før klokka sju." },
        les("Caso: la letra (5)", "Aminas notatbok, mandag 3. august.", `«Al tiro.» En esta casa solo lo dice Irene. Y solo lo dijo una vez, ayer, a las ocho y cuarto, en la plaza.

Por primera vez tengo una lista completa, porque apunté también a los callados. Estábamos Irene, Mateo y yo. Y un señor con un paraguas, una paloma y un niño con un helado.

Mateo no estaba en la escalera el viernes de la siesta. Yo no estaba en el patio con Thiago. Irene no estaba en la portería. He puesto cinco cruces en una tabla grande y ninguna columna está completa.

O hay dos personas que se cuentan todo, o me falta alguien. Alguien que estuvo en la cocina, en el patio, en la portería, en la escalera y en la plaza.

Yanira dice que es la casa misma la que escribe. Las casas viejas oyen mucho. Es una teoría mala, pero no puedo demostrar que sea falsa.

Hoy, por cierto, todo el mundo corrige a todo el mundo. Al tiro. Es insoportable.`, "<la cruz> krysset · <la columna> kolonnen · <la casa misma> huset selv · <demostrar> bevise · <insoportable> uutholdelig"),
        Gjor("Lag den samme tabellen som Amina: fem rader (lappene) og én kolonne for hver person som er nevnt i *noen* av scenene. Sett kryss. Ikke se bare på dem som sier noe. Skriv sidetallet ved hvert kryss, så du kan vise det fram.", "Fem kryss"),
        Tenk("Amina spør etter noen som har vært <en la cocina, en el patio, en la portería, en la escalera y en la plaza>. Hvorfor har hun ikke lett etter et svar som er så nær?", "Hun har strøket folk tidlig og ser ikke på dem igjen. Det er en vanlig tankefeil: Når noen først er tatt av lista, blir grunnen sjelden sjekket på nytt. Bla tilbake til 3D, og se hvem hun strøk, og hvorfor."),
        `### Å rette på folk, og å bli rettet på

Irene har et poeng, og de andre hadde også et. Her er noe som virker begge veier.`,
        { tab: [["Du vil bli rettet på", "Du retter på noen"], ["<Corrígeme si me equivoco.>", "<Se dice «alfombra», ¿no?>"], ["<¿Se dice así?>", "<Te entiendo. Solo una cosita: …>"], ["<Dímelo sin problema.>", "<Yo diría «…».>"], ["<Gracias, lo apunto.>", "<Aquí decimos «…».>"]], t: "Gjenta setningen riktig i stedet for å si «feil». Det er slik foreldre gjør det, og det har virket lenge." },
        `### Test deg selv

Seks temaer, én setning fra hvert. Klarer du å si dem på spansk uten å se i kapitlet, er du klar for det neste.

1. Hun er stille i dag, men hun er egentlig ikke en stille person.
2. Jeg har vondt i føttene og trenger å hvile.
3. Foreldrene mine vil at jeg skal studere, men kanskje jobber jeg først.
4. Toget er innstilt. Når går det neste?
5. Jeg tviler på at bildet er ekte.
6. Jeg leter etter et rom som er billig.`
      ], oppg: [
        O(1, "Skriv svarene på «Test deg selv» i teksten.", "1. <Hoy está callada, pero no es una persona callada.> 2. <Me duelen los pies y necesito descansar.> 3. <Mis padres quieren que estudie, pero quizás trabaje primero.> 4. <El tren está cancelado. ¿Cuándo sale el siguiente?> 5. <Dudo que la foto sea real.> eller <… verdadera.> 6. <Busco una habitación que sea barata.>"),
        OS(2, "<¿Verdadero, falso o no se sabe?>", "Irene aprendió español en la escuela. | Los otros sabían que «carpeta» no era la palabra. | El señor del banco terminó el crucigrama. | En México, «luego luego» significa «enseguida».", "Falso. Lo aprendió en casa, con su madre. | Verdadero. | No se sabe. | Verdadero."),
        O(3, "Skriv lapp nummer fem slik Mateo ville sagt det (mexicansk), og slik Lucía ville sagt det.", "Mateo: <Ojalá me corrijan luego luego cuando me equivoco, y no tres días después.> Lucía: <Ojalá me corrijáis enseguida cuando me equivoco, y no tres días después.> Legg merke til <corrijan> og <corrijáis>."),
        O(4, "Mateo sier <Nos parecía bonito>. Er det snillere å la være å rette på noen? Drøft på norsk eller spansk, med ett argument for hver side.", "For: Å bli avbrutt hele tida gjør folk tause, og betydningen var jo klar. Mot: Den som ikke får vite det, kan ikke bli bedre, og Irene opplevde at de andre visste noe om henne som hun ikke visste. En mellomting er å spørre først: <¿Quieres que te corrija?>"),
        O(4, "Yaniras teori om at huset selv skriver, kan ikke motbevises. Er det en styrke eller en svakhet ved teorien?", "Det er en svakhet. En god forklaring må kunne vise seg å være feil, ellers kan den ikke prøves. «Noen som var til stede fem ganger» kan prøves: Man kan lete i scenene og sette kryss."),
        W(5, "<Describe una plaza, un parque o una calle a una hora concreta. Todo el mundo está haciendo algo. Escribe también lo que hacen los que no dicen nada.> (120–140 ord)", "<Son las cinco y cuarto en la parada del tranvía. Una chica habla muy alto de un examen que le salió fatal. Su amiga dice «ya» cada cuatro segundos. Un señor con traje come un plátano con mucha dignidad. Dos turistas miran un mapa al revés y están de acuerdo en todo. Esos son los que se oyen. Los otros son más. Una mujer cuenta monedas en el bolsillo sin sacarlas. Un niño ha descubierto que su aliento hace nubes y trabaja muy en serio. Un anciano deja pasar el primer tranvía, y el segundo. No espera un tranvía. Ha quitado la nieve del banco con la manga, pero solo la mitad. A las cinco y veinte llega otra persona, se sienta en la parte seca y no dice nada. Él tampoco. Parece que es una costumbre.>")
      ] }
    ],
    sam: ["Jeg bruker ser om personlighet og estar om humør, og jeg kan svare kort når jeg vil.", "Jeg kan si hva som gjør vondt, og gi råd i tre styrker.", "Jeg kan forklare norske karakterer til en spanjol, og søke om noe på e-post.", "Jeg kan løse et problem på reise med én påstand og ett spørsmål.", "Jeg stiller fire spørsmål før jeg deler noe, og viser med verbet hvor sikker jeg er.", "Jeg skriver busco un piso que tenga, men tengo un piso que tiene.", "Jeg kan rette på noen uten å gjøre dem tause."],
    samf: F.flyt(["¿Quién soy?", "¿Cómo estoy?", "¿Qué voy a hacer?", "¿Adónde voy?", "¿Qué me creo?", "¿Dónde vivo?"], { farger: ["bla", "gronn", "oransje", "rod", "bla", "gronn"] })
  }]);
}];
