/* Spansk 9, kapittel 4: onsdag. På restaurant, matkultur, kroppen og legen. */
BOKER["spansk-9"].mer = [...(BOKER["spansk-9"].mer || []), () => {
  const { ut, gloser, skjema, boy, Sam, D, lapp, lista, O, W, Les, Feil, Regel, Tenk, Snakk, Visste, Eks, B } = BOKER["spansk-9"].verktoy();
  return ut([{
    navn: "Miércoles: varm suppe", laer: ["å bestille, spørre om maten, klage høflig og betale", "å snakke om hva og når folk spiser i Spania og Latin-Amerika", "å si hvor du har vondt, og forstå råd", "å bruke <me duele> og <me duelen>"],
    inn: [Les("Miércoles 24 de febrero, 14.50", "Ved Parque de María Luisa, Sevilla. 17 grader.", `Det var Amina som fant den. Innerst i etuiet, bak den grønne fargeblyanten, lå en papirserviett brettet i åtte. Det stod trykt på den med blå skrift.

Baren er liten og ligger i ei sidegate ved parken. Det henger en utstoppet and over døra. Inne er det seks bord, en disk og en kelner som bærer fem tallerkener uten å se på noen av dem.

Jonas har hatt vondt i halsen siden han våknet. På skolen snakket han mindre og mindre, og i siste time bare med øyebrynene. Nå setter han seg innerst mot veggen og beholder skjerfet på.

– Vi spør kelneren, sier Lucía. – Men først spiser vi. Man spør ikke en kelner om noe klokka tre uten å bestille.`),
      { f: lapp("Bar El Pato", ["Desayunos · Menú del día · Tapas", "«El mejor café del parque»", "Cerrado los jueves y los domingos"], { b: 440, farge: "#ffffff" }), t: "Servietten. <Cerrado> = stengt. <El pato> = anda." }],
    del: [
      { navn: "På restaurant", ferd: ["es9-restaurant"], km: "KM12610 KM12612", inn: [
        gloser("restaurant"),
        `Uttalen: <Cuchillo> og <cuchara> har tsj-lyd. <Servilleta> har j-lyd i midten: «servijeta». <Postre> har trykk på <pos->.

### Menyen

De fleste spisesteder har <un menú del día> på hverdager: første rett, andre rett, dessert og drikke til én pris. Du velger én av hver. <De primero, de segundo, de postre> betyr «til forrett, til hovedrett, til dessert».`,
        { f: lapp("MENÚ DEL DÍA · 14 €", [["De primero", "Sopa de verduras"], ["", "Ensalada mixta (con atún)"], ["De segundo", "Pollo con patatas fritas"], ["", "Pescado con arroz"], ["", "Tortilla de espinacas"], ["De postre", "Flan · Fruta · Helado"], ["Pan y bebida incluidos", ""]], { b: 440 }), t: "<Las verduras> = grønnsaker, <el atún> = tunfisk, <las espinacas> = spinat, <incluido> = inkludert." },
        `### Å bestille

<Quiero una sopa> er forståelig, men litt bardust. Høfligere er <Quisiera …> (jeg skulle gjerne hatt) eller <Para mí, …> (til meg). <¿Me trae …, por favor?> betyr «kan De komme med …?» og brukes når noe mangler: en gaffel, mer brød, regningen.`,
        Sam([["Camarero", "¿Qué van a tomar de primero?"], ["Lucía", "Para mí, la ensalada, por favor."], ["Jonas", "Quisiera la sopa."], ["Amina", "¿La sopa lleva carne?"], ["Camarero", "No, solo verduras. Y ajo. Mucho ajo."], ["Amina", "Perfecto. Dos sopas, entonces."]], ["Hva skal dere ha til forrett?", "Til meg, salaten, takk.", "Jeg vil gjerne ha suppa.", "Er det kjøtt i suppa?", "Nei, bare grønnsaker. Og hvitløk. Mye hvitløk.", "Perfekt. To supper, da."], "<Llevar> betyr å ha på seg, å ta med, og her «å inneholde»."),
        `### Hvordan er maten?

Hva slags mat noe **er**, sies med <ser>. Hvordan den er **akkurat nå på tallerkenen**, sies med <estar>: <El gazpacho es una sopa fría>, men <Mi sopa está fría>. Det første er en opplysning, det andre er en klage.

Er maten god, er <¡Está muy rico!> det vanligste. Ordet for sterk er <picante>, og <salado> er salt.

### Å klage uten å krangle

Tre ledd holder: unnskyld, hva som er galt, takk.`,
        Sam([["Jonas", "Perdone, la sopa está fría."], ["Camarero", "Lo siento mucho. Le traigo otra."], ["Jonas", "Muchas gracias. Y muy caliente, por favor. Me duele la garganta."]], ["Unnskyld, suppa er kald.", "Jeg beklager så mye. Jeg kommer med en ny.", "Tusen takk. Og veldig varm, er De snill. Jeg har vondt i halsen."]),
        Regel("Allergi", "Dette må du kunne si uten å lete: <Soy alérgico a los frutos secos> (gutt) eller <Soy alérgica a los frutos secos> (jente) er «jeg er allergisk mot nøtter». <¿Lleva huevo, leche, gluten?> er «er det egg, melk, gluten i den?» Er det alvorlig, så vis det skriftlig også. Da er det ikke uttalen som avgjør."),
        Eks("Bestill et helt måltid fra menyen for en som ikke spiser kjøtt eller fisk.", "Første rett: Salaten har tunfisk. Suppa har bare grønnsaker: <De primero, la sopa de verduras>.", "Andre rett: Kylling og fisk går ut. Da er det omelett igjen: <De segundo, la tortilla de espinacas>.", "Dessert: <Y de postre, fruta>.", "Spør for sikkerhets skyld: <Soy vegetariano. ¿La tortilla lleva jamón?>"),
        Feil("Mange tror at <la tortilla> er den myke lefsa til taco overalt.", "I Mexico er det den. I Spania er <la tortilla> en tykk omelett med egg og poteter. Bestiller du <tortilla> i Sevilla og venter på ei lefse, er det altså du som er på feil kontinent."),
        `### La cuenta

Regningen kommer ikke før du ber om den. Å legge den på bordet uoppfordret er uhøflig, for det betyr at gjesten bør gå. <La cuenta, por favor> holder. Driks, <la propina>, er frivillig, og de fleste legger igjen litt småpenger eller ingenting.`,
        Tenk("Hva blir regningen for tre personer som tar dagens meny, og som gir 2 euro i driks? Skriv det kelneren ville sagt, i ett tall med bokstaver.", "3 · 14 = 42 euro. Kelneren sier <Son cuarenta y dos euros>. Driksen legger man igjen selv, så den er ikke med. Til sammen blir det 44: <cuarenta y cuatro>."),
        Snakk("Spill restaurant med menyen. Gjesten er allergisk mot noe, og kelneren har dårlig tid. Noe må være galt med maten. Bytt roller og ta det en gang til med et annet problem.")
      ], oppg: [
        O(1, "Hva ber du om? a) Du skal spise suppe. b) Du skal skjære kjøtt. c) Du har søl på haka. d) Du vil betale. Skriv <¿Me trae …?>", "a) <¿Me trae una cuchara?> b) <¿Me trae un cuchillo?> c) <¿Me trae una servilleta?> d) <¿Me trae la cuenta?>"),
        O(2, "<Es> eller <está>? a) La sopa ____ muy caliente. b) El flan ____ un postre. c) ¡El pollo ____ muy rico!", "a) <está> b) <es> c) <está>"),
        O(4, "Skriv klagen høfligere: <La sopa es fría. Quiero otra.> Rett også språkfeilen.", "<Perdone, la sopa está fría. ¿Me trae otra, por favor? Muchas gracias.> Det skal være <está>, for det gjelder tallerkenen din nå."),
        W(5, "Lag en dagens meny for et sted du finner på selv, med minst to første- og andreretter. Skriv så en kort anmeldelse fra en gjest som ikke var fornøyd, men prøver å være snill.", "<Menú del día: sopa de pescado o ensalada; pollo o pizza de pollo. – El restaurante es muy tranquilo, porque no hay clientes. La sopa está fría, pero el helado está caliente. El camarero es simpático y muy lento. Recomiendo el pan.>")
      ] },
      { navn: "Hva folk spiser, og når", ferd: ["es9-matkultur"], km: "KM12612 KM12616", inn: [
        gloser("mat"),
        B("es-tapas", { maks: 440 }, "<Tapas> er en måte å spise på: små fat midt på bordet som alle deler."),
        `Uttalen: <Aguacate> har fire stavelser, a-gua-**ca**-te. <Ajo> og <judías> (bønner i Spania) har h-lyden bak i halsen.

### Døgnet i Spania

En spansk dag har fem måltider å velge mellom, og det er ikke de samme som våre.`,
        { tab: [["Måltid", "Når, omtrent", "Hva"], ["<el desayuno>", "før skole og jobb", "lite: kaffe, melk, ristet brød"], ["<la comida>", "14–15", "størst, gjerne flere retter"], ["<la merienda>", "17–18", "lite: brødskive, frukt"], ["<la cena>", "21–22", "lettere: omelett, salat, suppe"]], t: "På skolen kommer friminuttet, <el recreo>, i tillegg, med <un bocadillo> klokka elleve." },
        `### Retter fra Spania

**Tapas** er små retter som deles. Man bestiller litt om gangen, ofte stående, og går gjerne videre til neste sted. **Gazpacho** er en kald suppe av tomat, paprika, agurk, hvitløk, olje og brød, og den kommer fra Andalucía. **Paella** kommer fra området rundt Valencia, der det dyrkes ris. Den tradisjonelle har kylling, kanin og bønner. I Valencia kan man diskutere lenge hva som ikke hører hjemme i den.

### Retter fra Latin-Amerika

I **Mexico** er en taco en liten, myk tortilla av mais med fyll, løk, koriander og salsa. I **Colombia** og **Venezuela** spiser mange <arepas>, runde, tykke maisbrød. I **Peru** er <ceviche> nasjonalretten: rå fisk som legges i saften fra lime. I **Argentina** er <el asado> mer enn grillmat. Det er en hel søndag.`,
        { rad: [{ f: F.bilde("es-paella", { anim: false }), t: "**Paella**, Valencia" }, { f: F.bilde("es-tacos", { anim: false }), t: "**Tacos**, Mexico" }], t: "To retter som har reist verden rundt og blitt endret underveis." },
        `### Maten som krysset havet

Etter 1492 begynte planter og dyr å reise mellom verdensdelene. Italia hadde ingen tomater før det, Irland ingen poteter, og ingen i Europa hadde smakt sjokolade. Den andre veien gikk hvete, ris, kyr, griser og appelsiner.`,
        { tab: [["Fra Amerika", "Til Amerika"], ["<la patata, el tomate>", "<el trigo> (hvete), <el arroz>"], ["<el maíz, el chile>", "<la vaca> (ku), <el cerdo> (gris)"], ["<el cacao, la piña> (ananas)", "<la naranja, el ajo>"]], t: "Gazpacho uten tomat ville vært en annen rett. Det var den også: Eldre utgaver er av brød, olje og hvitløk." },
        Les("¿Qué comemos en casa?", "Gruppechatten. Lucía har spurt vennene sine.", `**Mateo** (Ciudad de México): <En mi casa siempre hay tortillas de maíz, frijoles y salsa. Mi abuela dice que la salsa no es picante. Mi abuela no dice la verdad.>

**Camila** (Bogotá): <Por la mañana tomamos chocolate caliente con queso. Sí, el queso va dentro del chocolate. No es un accidente.>

**Thiago** (Buenos Aires): <Los domingos comemos en casa de mi papá. Él hace el asado. Tarda cuatro horas y nadie puede ayudar.>

**Lucía** (Sevilla): <En mi casa hay aceite de oliva en todo. En la ensalada, en el pan y una vez en el móvil de Hugo.>

**Jonas** (Oslo): <En Noruega comemos tacos los viernes.>

**Mateo:** <¿Tacos? ¿Con qué?>

**Jonas:** <Con pepino.>

*<Mateo ya no está en línea.>*`, "<los frijoles> = bønner (Mexico) · <va dentro de> = skal oppi · <una vez> = en gang · <el pepino> = agurk · <ya no está en línea> = er ikke lenger pålogget"),
        Feil("Mange tror at spansk mat er sterk, fordi de blander den med meksikansk.", "Tradisjonell spansk mat er sjelden sterk. Den bygger på olivenolje, hvitløk og salt. Chilien er viktig i Mexico, og der har den vært dyrket i tusener av år."),
        Eks("Sammenlign to måltider på spansk: middag i Norge og i Spania.", "Når: <En Noruega cenamos a las cinco, pero en España cenan a las nueve y media.>", "Hvor stort: <En Noruega la cena es la comida más grande del día.> I Spania er det <la comida>.", "Med hvem: <En los dos países las familias comen juntas cuando es posible.>", "Pass på verbene: «vi» om Norge, «de» om Spania."),
        Tenk("En nordmann sier: «Spanjoler spiser middag klokka to.» En annen sier: «Nei, klokka ti.» Hvordan kan begge ha rett?", "Det kommer an på hva man kaller middag. Dagens største måltid, <la comida>, er rundt klokka to eller tre. Kveldsmåltidet, <la cena>, er rundt ni eller ti. Det norske ordet dekker begge ideene: størst og sist."),
        Snakk("Intervju hverandre i to minutter: <¿Qué desayunas? ¿A qué hora cenáis? ¿Quién cocina? ¿Qué no te gusta?> Fortell etterpå en tredje person hva den andre svarte. Da må du skifte fra <como> til <come>.")
      ], oppg: [
        O(1, "Hvilket måltid er det? a) klokka 15 b) klokka 21.30 c) før skolen d) klokka 17.30", "a) <la comida> b) <la cena> c) <el desayuno> d) <la merienda>"),
        O(2, "Hvem i chatten? a) <No puede ayudar los domingos.> b) <Pone queso en una bebida.> c) <Tiene una abuela que miente un poco.>", "a) Thiago b) Camila c) Mateo"),
        O(4, "Hvorfor blir Mateo borte fra chatten? Hva sier det om hvordan mat og identitet henger sammen? Svar med tre setninger på norsk.", "Han synes agurk i taco er så galt at han ikke orker å svare. Taco er hverdagsmat i Mexico og noe folk er stolte av. Når andre endrer den og kaller den det samme, kan det føles som om de tar navnet uten å ta med maten."),
        W(5, "Skriv en kort artikkel på spansk om norsk matkultur til en skoleavis i Sevilla. Forklar minst tre ting som er vanlige i Norge, men rare i Spania.", "<En Noruega comemos pan todo el día. Llevamos la comida al instituto en una caja pequeña y comemos a las once. No es una comida caliente: son dos o tres rebanadas con queso. El queso marrón es dulce y parece caramelo. Los viernes muchas familias comen tacos, pero no son como los tacos mexicanos. Cenamos a las cinco, y a las nueve tenemos hambre otra vez.>")
      ] },
      { navn: "Vondt i halsen", ferd: ["es9-kropp"], km: "KM12610 KM12611", inn: [
        gloser("kropp"),
        { rad: [{ f: F.bilde("es-cuerpo", { navn: true, anim: false }), t: "<El cuerpo>" }, { f: F.bilde("es-cara", { navn: true, anim: false }), t: "<La cara>" }], t: "Kroppen og ansiktet." },
        `Uttalen: <Rodilla> og <mejilla> (kinn) har j-lyd på slutten. <Oído> har aksent, så i-en sies for seg selv: o-**í**-do.

### Me duele

«Jeg har vondt i halsen» heter <Me duele la garganta>, ordrett «halsen verker meg». Du kjenner mønsteret fra <me gusta>. Er det flere ting som gjør vondt, får du <me duelen>: <Me duelen los pies>.`,
        { tab: [["Hvem", "Én ting", "Flere ting"], ["jeg", "<me duele la cabeza>", "<me duelen los ojos>"], ["du", "<te duele la espalda>", "<te duelen las piernas>"], ["han, hun, De", "<le duele el pie>", "<le duelen los pies>"], ["vi", "<nos duele el cuello>", "<nos duelen los brazos>"]], t: "Kroppsdelen har artikkel, aldri «min»: <Me duele la cabeza>." },
        `### Noe man har, og noe man er

Feber, hoste og smerter **har** man, med <tener>: <tengo fiebre, tengo tos, tengo dolor de cabeza>. Syk, sliten, svimmel og bedre **er** man, med <estar>: <estoy enfermo, estoy cansada, estoy mejor>.

### På apoteket

I Spania går mange innom apoteket først med små plager. Der får man råd av en farmasøyt. Et grønt kors viser vei.`,
        Sam([["Farmacéutica", "Hola. ¿Qué te pasa?"], ["Jonas", "Me duele la garganta y casi no puedo hablar."], ["Farmacéutica", "¿Desde cuándo?"], ["Jonas", "Desde esta mañana."], ["Farmacéutica", "¿Tienes fiebre?"], ["Jonas", "No, pero tengo un poco de tos."], ["Farmacéutica", "Tienes que beber mucha agua, descansar y no hablar."], ["Lucía", "¿No hablar? ¿Durante cuántos días?"]], ["Hei. Hva feiler det deg?", "Jeg har vondt i halsen, og jeg kan nesten ikke snakke.", "Siden når?", "Siden i morges.", "Har du feber?", "Nei, men jeg har litt hoste.", "Du må drikke mye vann, hvile og ikke snakke.", "Ikke snakke? I hvor mange dager?"]),
        `### Råd

Du kan gi råd uten å bruke imperativ:

- <Tienes que descansar.> Du må hvile.
- <Hay que beber agua.> Man må drikke vann.
- <¿Por qué no vas al médico?> Hvorfor går du ikke til legen? Det er et råd, ikke en bebreidelse.
- <Si no estás mejor mañana, tienes que ir al médico.> Hvis du ikke er bedre i morgen, må du gå til legen.

Til en som er syk, sier du <¡Que te mejores!> (god bedring).`,
        Regel("Er det alvorlig?", "Nødnummeret i hele EU, også i Spania, er **112**. Der får du ambulanse, politi og brannvesen. Si hvor du er først: <Estoy en …> Så hva som er galt: <Una persona está enferma> (en person er syk), <Está inconsciente> (er bevisstløs), <No respira> (puster ikke). Snakker du ikke godt nok spansk, så si det på engelsk."),
        Eks("Skriv: «Hugo har vondt i magen. Han har spist for mye, og han har ikke feber.» Du kan bare nåtid.", "«Hugo har vondt i magen»: <A Hugo le duele el estómago.> Både <a Hugo> og <le> må være med.", "«Han har spist» er fortid, og den lærer du på 10. trinn. Si det på en annen måte: <Siempre come demasiado.>", "«Han har ikke feber»: <No tiene fiebre.>", "Samlet: <A Hugo le duele el estómago porque siempre come demasiado. No tiene fiebre.> Å skrive seg rundt det man ikke kan, er en ferdighet i seg selv."),
        Feil("Mange tror at <estoy constipado> betyr at man har treg mage, fordi engelsk har {en:constipated}.", "I Spania betyr <estoy constipado> «jeg er forkjølet». Det er en av de mest kjente falske vennene. Du kan også si <Estoy resfriado>."),
        Les("El camarero habla", "Etter maten. Lucía spør kelneren om servietten.", `<– Perdone, buscamos a una persona. Tiene un sombrero y unas gafas de sol muy grandes. ¿Viene aquí?>

<– ¿Una señora con el pelo blanco? Claro. Viene una semana todos los años, en febrero. Desayuna aquí a las diez: café y tostada. Es muy simpática y un poco rara.>

<– ¿Por qué rara?>

<– Pide dos vasos de agua: bebe uno y se lleva el otro. Pide el periódico, pero no lee. Se lleva el periódico. Y siempre lleva una maleta pequeña. A las once menos diez mira el reloj y dice: «Me voy al banco». Todos los días. ¿Quién va al banco todos los días? Tiene que ser muy rica.>

<– ¿Puede darle un número de teléfono?>

<– Claro. Mañana no, porque los jueves cerramos. Pero el viernes está aquí mi compañera.>

<Jonas dice su número. Casi no tiene voz. El último número es setenta. El camarero escribe en una servilleta: «60».>`, "<se lleva el otro> = tar med seg det andre · <¿puede darle …?> = kan De gi henne …? · <mi compañera> = kollegaen min · <la voz> = stemme · <el último> = det siste"),
        Tenk("Kelneren tror han forstår hvorfor damen går dit hun går. Skriv ned det han **vet**, det vil si har sett eller hørt, og det han bare **tror**.", "Han vet: Hun kommer klokka ti, spiser frokost, ber om to glass vann, drikker ett og tar med det andre, tar med avisa, har med en liten koffert og sier <Me voy al banco>. Han tror: at hun er rik. Det siste er en slutning han har trukket, ikke noe han har sett."),
        Les("Cuaderno azul, página 3", "Miércoles. Skrevet av Lucía, for Jonas skal hvile.", `<Ahora sabemos mucho más: es una señora, tiene el pelo blanco y va al banco todos los días. Mi teoría: es muy rica y tiene dinero en siete ciudades.>

<Amina no está de acuerdo. Dice: «Una persona muy rica no pide un vaso de agua gratis».>

<Jonas no dice nada. Escribe en un papel: «¿Y mi queso?»>

<Pregunta: si la señora está hoy en Cuenca a las once, como dice la lista, ¿por qué desayuna aquí a las diez? Cuenca está muy lejos.>`, "<la teoría> = teori · <no está de acuerdo> = er ikke enig · <gratis> = gratis"),
        { navn: "Test deg selv", gjor: `- Bestill tre retter fra menyen, høyt og uten å lese.
- Si at suppa er kald, uten å virke sur.
- Nevn de fire måltidene i Spania med klokkeslett.
- Pek på ti kroppsdeler og si dem med artikkel.
- Fortell en lege om to ting som er galt, og hvor lenge det har vart.` }
      ], oppg: [
        O(1, "<duele> eller <duelen>? a) Me ____ la espalda. b) Me ____ los oídos. c) ¿Te ____ la rodilla? d) A mi padre le ____ los pies.", "a) <duele> b) <duelen> c) <duele> d) <duelen>"),
        O(2, "Sett inn <tengo> eller <estoy>: a) ____ fiebre. b) ____ cansado. c) ____ tos. d) ____ mejor.", "a) <Tengo> b) <Estoy> c) <Tengo> d) <Estoy>"),
        O(4, "Farmasøyten gir tre råd. Skriv dem om til en venn med tre ulike måter å gi råd på.", "For eksempel: <Tienes que beber mucha agua. ¿Por qué no descansas un poco? Es mejor no hablar.>"),
        W(5, "Skriv en dialog hos legen der pasienten har vondt overalt, men ikke vil innrømme hvorfor. Legen skal finne det ut til slutt.", "<– ¿Qué te pasa? – Me duelen las piernas, los brazos y la espalda. – ¿Desde cuándo? – Desde el sábado. – ¿Haces deporte? – No, nunca. – ¿Y qué haces los sábados? – Nada. Ayudo a mi hermana. – ¿Con qué? – Con su piano. – ¿Tocas el piano? – No. Vive en un quinto piso sin ascensor.>")
      ] }
    ],
    sam: ["Bestille: <Quisiera la sopa, por favor. ¿Me trae la cuenta?>", "Klage høflig: <Perdone, la sopa está fría.>", "Fortelle om mat: når folk spiser, hva som er vanlig hvor, og hva som kom over havet.", "Si hvor det gjør vondt: <Me duele la garganta. Me duelen los pies.>", "Gi og forstå råd: <Tienes que descansar. ¿Por qué no vas al médico?>"]
  }]);
}];
