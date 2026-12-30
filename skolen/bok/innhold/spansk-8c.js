/* Spansk 8, kapittel 2 og 3: Tall og tid. Folk og dyr. */
BOKER["spansk-8"].mer = [...(BOKER["spansk-8"].mer || []), () => {
  const { FAG, MORK, GRAA, TERRA, BLAA, GRONN, SENNEP, LILLA, HVIT, BLEKK, r, s, c, p, g, el, tx, fig, Glo, Dia, Les, trykk, setning, arket, foto, O, W, Par, Bygg, Sorter, Rekke, Valg, Feil, Regel, Note, Gjor, To, Eks, Tab, Spm, Kan, ut } = BOKER["spansk-8"].verktoy();
  const ur = (t, m) => F.klokke(t, m, { s: 150, d: 0, anim: false });
  // Urskiven delt i to: y på høyre side, menos på venstre
  const halvur = () => fig(640, 330, r(0, 0, 640, 330, "#f1f6f8") + p("M320 165V35A130 130 0 0 1 320 295Z", "#cfe3ea") + p("M320 165V35A130 130 0 0 0 320 295Z", "#f3dccf") + c(320, 165, 130, "none", `stroke="${MORK}" stroke-width="5"`) + [...Array(12)].map((_, i) => { const a = (i + 1) * Math.PI / 6; return tx(320 + 108 * Math.sin(a), 172 - 108 * Math.cos(a), String(i + 1), { s: 21, v: 700 }); }).join("") + s("M320 165V90M320 165L366 142", MORK, 6) + c(320, 165, 8, MORK) + tx(545, 120, "y", { s: 44, f: FAG, v: 800 }) + tx(545, 156, "timen som er", { s: 20, v: 600 }) + tx(545, 182, "+ minuttene", { s: 20, v: 600 }) + tx(96, 120, "menos", { s: 40, f: TERRA, v: 800 }) + tx(96, 156, "neste time", { s: 20, v: 600 }) + tx(96, 182, "− minuttene", { s: 20, v: 600 }) + tx(320, 24, "en punto", { s: 20, v: 700 }) + tx(320, 319, "y media", { s: 20, v: 700 }), "Urskive delt i to. På høyre side, fra hel til halv, brukes y. På venstre side, fra halv til hel, brukes menos.", 560);
  // Datoen bygd av tre biter
  const datoen = () => setning([[["el", null, "artikkel"], ["diecisiete", FAG, "17"], ["de", null, "«av»"], ["mayo", TERRA, "mai"]]]);
  const aarstid = () => { const T2 = [["enero", "invierno", "verano"], ["abril", "primavera", "otoño"], ["julio", "verano", "invierno"], ["octubre", "otoño", "primavera"]], F2 = { invierno: BLAA, primavera: GRONN, verano: SENNEP, otoño: TERRA }; return fig(640, 236, r(0, 0, 640, 236, "#f1f6f8") + T2.map(([m, a, b], i) => tx(196 + i * 126, 36, m, { s: 21 }) + r(138 + i * 126, 54, 116, 64, F2[a], 6) + tx(196 + i * 126, 93, a, { s: 20, f: HVIT }) + r(138 + i * 126, 140, 116, 64, F2[b], 6) + tx(196 + i * 126, 179, b, { s: 20, f: HVIT })).join("") + tx(20, 93, "Sevilla", { s: 21, a: "start" }) + tx(20, 170, "Buenos", { s: 21, a: "start" }) + tx(20, 196, "Aires", { s: 21, a: "start" }), "Årstidene i Sevilla og Buenos Aires i januar, april, juli og oktober. Når det er vinter i Sevilla, er det sommer i Buenos Aires.", 640); };
  // De elleve fargene
  const farger = () => { const L = [["rojo", "#c8322b"], ["azul", "#2d62b3"], ["verde", "#2f8a4a"], ["amarillo", "#f2c521"], ["negro", "#1c1d22"], ["blanco", "#ffffff"], ["gris", "#8d949e"], ["marrón", "#7a4a26"], ["naranja", "#ea7f1c"], ["rosa", "#ef8fb0"], ["morado", "#7a45a0"]]; return fig(640, 250, r(0, 0, 640, 250, "#e4eaee") + L.map(([n, f], i) => { const x = 62 + (i % 6) * 103 + (i > 5 ? 50 : 0), y = i > 5 ? 164 : 52; return c(x, y, 36, f, `stroke="${f === "#ffffff" ? GRAA : f}" stroke-width="2"`) + tx(x, y + 64, n, { s: 20 }); }).join(""), "Elleve farger med navn: rojo, azul, verde, amarillo, negro, blanco, gris, marrón, naranja, rosa og morado.", 640); };
  return ut([{
    navn: "Tall og tid",
    laer: ["telle fra 0 til 100 og kjenne igjen tall når du hører dem", "si hvilken dag det er, og når du har bursdag", "spørre hva klokka er, og svare", "avtale når noe skal skje"],
    inn: [
      "Øverst på arket, under en overskrift som er nesten borte, står det en by og en dato. Byen er Veracruz, en havneby ved Mexicogolfen. Resten er en dag som begynner på v, tallet 24, en måned som begynner på d, og et årstall som mangler siste siffer.",
      { f: arket(1, ["topp"]), t: "De to øverste linjene." },
      "«Hvor gammelt er det egentlig?» spør Amina.\n\nMateo spør mormoren sin. Carmen er sytti år, og arket er eldre enn henne. Mer sier hun ikke, for hun er travel, og hun synes det går fint an å regne.\n\nDet gjør det. Men først må du kunne tallene, dagene og månedene. Lengst nede på arket er det også et klokkeslett, og i oppskriften er det mengder og minutter."
    ],
    del: [{
      navn: "Tallene fra 0 til 100", ferd: ["es8-tall"], antall: 1, inn: [
        "Tallene fra 0 til 15 må pugges. Det finnes ingen snarvei, men det er bare seksten ord, og noen kan du alt. Ta fem om gangen.",
        Glo("0 til 15", "cero = 0; uno = 1; dos = 2; tres = 3; cuatro = 4; cinco = 5; seis = 6; siete = 7; ocho = 8; nueve = 9; diez = 10; once = 11; doce = 12; trece = 13; catorce = 14; quince = 15"),
        "To par er lette å blande: **seis** (6) og **siete** (7), og **dos** (2) og **doce** (12). Si dem etter hverandre til de ikke lenger ligner. Merk også at <once> ikke har noe med engelsk *once* å gjøre. Det har to stavelser: /ÅN-se/.",
        "### Fra 16 til 29: ett ord\n\nNå begynner systemet. Seksten er «ti og seks», skrevet sammen til ett ord. Tjueen er «tjue og én».",
        Tab([["", "Bygd av", "Ordet"], ["16", "diez y seis", "#dieciséis#"], ["17", "diez y siete", "#diecisiete#"], ["18", "diez y ocho", "#dieciocho#"], ["19", "diez y nueve", "#diecinueve#"], ["20", "", "#veinte#"], ["21", "veinte y uno", "#veintiuno#"], ["22", "veinte y dos", "#veintidós#"], ["25", "veinte y cinco", "#veinticinco#"]]),
        "Fire av tallene får aksent: <dieciséis>, <veintidós>, <veintitrés> og <veintiséis>. Du kan regne ut hvorfor. <Seis> har bare én stavelse, og alene trenger det ingen aksent. Men <dieciseis> slutter på s, og da ville trykket ha landet på nest siste. Det skal ligge på -séis. Altså aksent. <Diecisiete> slutter på vokal og har trykket på nest siste, slik regelen sier. Ingen aksent.",
        "### Fra 31: tre ord\n\nFra 31 skriver du tallet i tre ord: tieren, <y> (og), og eneren.",
        { f: setning([[["treinta", FAG, "30"], ["y", null, "og"], ["cinco", TERRA, "5"]], [["ochenta", FAG, "80"], ["y", null, "og"], ["dos", TERRA, "2"]]]), t: "35 og 82. Slik bygger du alle tall fra 31 til 99." },
        Glo("Tierne", "veinte = 20; treinta = 30; cuarenta = 40; cincuenta = 50; sesenta = 60; setenta = 70; ochenta = 80; noventa = 90; cien = 100"),
        "Se på <sesenta> (60) og <setenta> (70). Det er én bokstav som skiller dem. S-en hører til <seis>, t-en til <siete>.",
        "### Un, una, uno\n\nNår du teller, sier du <uno>. Foran et ord blir det <un> hvis ordet er hankjønn, og <una> hvis det er hunkjønn: <un hermano> (en bror), <una hermana> (en søster). Det samme skjer i store tall: <veintiún años> (21 år), <treinta y una tazas> (31 kopper).",
        "### Å regne\n\nPluss heter #más#, minus heter #menos#, og er lik heter #son#. Bare når svaret er én, blir det <es>.",
        Eks("Si regnestykket høyt: 17 + 14 = 31.", ["17 er <diecisiete>, og pluss er <más>.", "14 er <catorce>. Er lik er <son>.", "31 er over 30, altså tre ord: <treinta y uno>.", "<Diecisiete más catorce son treinta y uno.>"]),
        Feil("Mange skriver <veinte y cinco> og <treintaycinco>.", "Det er omvendt. Til og med 29 er det **ett** ord: <veinticinco>. Fra 31 er det **tre**: <treinta y cinco>."),
        Note("Et mobilnummer i Spania har ni siffer. Folk leser det på forskjellige måter, ofte først ett tall og så to og to. Det betyr at du må kunne alle tallene til 99 i full fart, og derfor er telefonnummer den beste øvelsen som finnes. Les ditt eget to og to: 41 23 er <cuarenta y uno, veintitrés>."),
        Regel("0–15: pugg. 16–29: ett ord, <veinticinco>. 31–99: tre ord, <treinta y cinco>. 100: <cien>. Foran et ord: <un> eller <una>."),
        Gjor("Tell trappetrinn på spansk i en uke. Er det seksten trinn hjemme, kan du snart 1 til 16 både forlengs (opp) og baklengs (ned). Baklengs er vanskeligst og mest verdt.")
      ],
      oppg: [
        O(1, "Skriv tallene med siffer.\n\na) <siete>\n\nb) <doce>\n\nc) <quince>\n\nd) <veinte>\n\ne) <cien>", "a) 7 b) 12 c) 15 d) 20 e) 100"),
        O(2, "Skriv tallene med bokstaver.\n\na) 16\n\nb) 23\n\nc) 48\n\nd) 67\n\ne) 91", "a) <dieciséis> b) <veintitrés> c) <cuarenta y ocho> d) <sesenta y siete> e) <noventa y uno>"),
        O(3, "Si regnestykkene høyt, og skriv svaret med bokstaver.\n\na) <nueve más trece>\n\nb) <cincuenta menos ocho>\n\nc) <quince más quince>\n\nd) <cien menos uno>", "a) <veintidós> b) <cuarenta y dos> c) <treinta> d) <noventa y nueve>"),
        O(4, "Fyll inn <un>, <una> eller <uno>.\n\na) Tengo ___ hermana.\n\nb) Tengo ___ amigo en México.\n\nc) Diez menos nueve es ___.\n\nd) Mi amiga tiene treinta y ___ años.", "a) <una> b) <un> c) <uno> d) <un>. <Años> er hankjønn: <treinta y un años>."),
        O(5, "Tallrekkene følger hver sin regel. Skriv de to neste tallene med bokstaver.\n\na) <tres, seis, doce, …>\n\nb) <cien, noventa y tres, ochenta y seis, …>\n\nc) <uno, uno, dos, tres, cinco, ocho, …>", "a) Dobles: <veinticuatro, cuarenta y ocho>. b) Minus 7: <setenta y nueve, setenta y dos>. c) Summen av de to forrige: <trece, veintiuno>.")
      ]
    }, {
      navn: "Dager, måneder og bursdag", ferd: ["es8-dato"], antall: 1, inn: [
        "Den spanske uka begynner på mandag, som vår. Dagene skrives med **liten bokstav**, også som våre. Alle er hankjønn, og alle utenom helgen slutter på -es.",
        Glo("Ukedagene", "el lunes = mandag; el martes = tirsdag; el miércoles = onsdag; el jueves = torsdag; el viernes = fredag; el sábado = lørdag; el domingo = søndag; el fin de semana = helg"),
        "Navnene fra mandag til fredag er gamle guder og himmellegemer, akkurat som på norsk. <Lunes> er måne (<luna>), som i *mandag*. <Martes> er Mars, <miércoles> er Merkur, <jueves> er Jupiter og <viernes> er Venus. Der de gamle nordmennene satte inn Tor, hadde romerne Jupiter. Begge kastet lyn.",
        "### På mandag\n\nNorsk sier «*på* mandag». Spansk bruker ikke noe ord for *på*, bare artikkelen: <El lunes tengo español>, «på mandag har jeg spansk». Er det hver uke, blir det flertall: <Los lunes tengo español>, «på mandager». De fem første dagene er like i entall og flertall, bare <el> blir <los>. Lørdag og søndag får *-s*: <los sábados, los domingos>.",
        "### Månedene\n\nDe kommer fra latin, og de norske gjør det også. Derfor kan du nesten alle. Pass på <enero>, som ikke ligner, og på uttalen av <junio> og <julio>: raspete først, og o som i *sol*.",
        Glo("Månedene", "enero = januar; febrero = februar; marzo = mars; abril = april; mayo = mai; junio = juni; julio = juli; agosto = august; septiembre = september; octubre = oktober; noviembre = november; diciembre = desember"),
        "### Datoen\n\nDatoen har alltid samme form: <el> + tallet + <de> + måneden.",
        { f: datoen(), t: "17. mai: «den sytten av mai». Ingen punktum etter tallet, og ingen ordenstall." },
        "Norsk sier *syttende*, altså nummer sytten. Spansk teller bare: *sytten*. Den første i måneden er <el uno de enero> i Spania. I Latin-Amerika sier mange <el primero>, «den første». Kommer årstallet med, trenger du en <de> til: <el 24 de octubre de 2026>.",
        Dia(`Jonas: ¿Qué día es hoy? = Hvilken dag er det i dag?
          Camila: Hoy es sábado. = I dag er det lørdag.
          Jonas: ¿Y qué fecha es? = Og hvilken dato er det?
          Camila: Es el diecinueve de septiembre. = Det er 19. september.
          Jonas: ¿Cuándo es tu cumpleaños? = Når har du bursdag?
          Camila: Es el veinte de julio. = Den er 20. juli.
          Jonas: Mi cumpleaños es en mayo. = Bursdagen min er i mai.`),
        "<Cumpleaños> betyr ordrett «fyller år», og ordet slutter på -s også når det bare er én bursdag. Når dagen kommer, sier du #¡Feliz cumpleaños!# Camila har bursdag på Colombias nasjonaldag. Hele landet tar fri.",
        Glo("Tid og dato", "hoy = i dag; mañana = i morgen; la semana = uke; el mes = måned; el año = år; el día = dag; la fecha = dato; el cumpleaños = bursdag; ¿cuándo? = når?; ¿qué? = hva?, hvilken?; la primavera = vår; el verano = sommer; el otoño = høst; el invierno = vinter"),
        "Legg merke til at <mañana> både betyr «i morgen» og «morgen». <Mañana por la mañana> er «i morgen tidlig». Dette har ikke skapt så mange problemer som man skulle tro.",
        "### Årstidene er snudd\n\nI Buenos Aires er januar midt på sommeren. Thiago har sommerferie i <diciembre>, <enero> og <febrero>, og når Lucía bader i august, har han på seg jakke.",
        { f: aarstid(), t: "Samme måned, to årstider. Ekvator går midt imellom." },
        Feil("Mange skriver <en lunes> og <diecisiete mayo>.", "<El lunes>: På dager bruker spansk artikkelen, ikke <en>. Men måneder og årstider har <en>: <en mayo>, <en invierno>. Og datoen må ha <de>: <el diecisiete de mayo>."),
        Eks("Skriv på spansk: «Bursdagen min er 22. februar.»", ["Bursdagen min: <mi cumpleaños>. Er: <es>.", "22 er under 30, altså ett ord, og det er et av de fire med aksent: <veintidós>.", "<Mi cumpleaños es el veintidós de febrero.>"]),
        Regel("Liten bokstav på dager og måneder. <El lunes> = på mandag. <Los lunes> = på mandager. <En mayo> = i mai. <El diecisiete de mayo> = 17. mai."),
        Gjor("Skriv bursdagen til fem du kjenner, på spansk. Heng lappen på kjøleskapet. Neste gang en av dem har dag, vet du hva du skal si, og at det har e-en: <¡Feliz cumpleaños!>")
      ],
      oppg: [
        O(1, "Hvilken dag er det?\n\na) dagen etter <lunes>\n\nb) dagen før <viernes>\n\nc) de to dagene i <el fin de semana>\n\nd) dagen midt i uka, når du teller fra mandag til fredag", "a) <martes> b) <jueves> c) <sábado> og <domingo> d) <miércoles>"),
        O(2, "Skriv datoen på spansk, med tallet i bokstaver.\n\na) 3. april\n\nb) 1. november\n\nc) 26. august\n\nd) 31. desember", "a) <el tres de abril> b) <el uno de noviembre> (eller <el primero de noviembre>) c) <el veintiséis de agosto> d) <el treinta y uno de diciembre>"),
        O(3, "Fyll inn <el>, <los>, <en> eller <de>.\n\na) Mi cumpleaños es ___ junio.\n\nb) ___ viernes no tengo clase. (på fredager)\n\nc) Hoy es ___ quince ___ marzo.\n\nd) ___ domingo es mi cumpleaños. (på søndag)\n\n<Clase> betyr time på skolen.", "a) <en> b) <Los> c) <el>, <de> d) <El>"),
        O(4, "Svar på spansk med hele setninger.\n\na) <¿Qué día es hoy?>\n\nb) <¿Qué fecha es hoy?>\n\nc) <¿Cuándo es tu cumpleaños?>\n\nd) <¿Cuántos meses tiene un año?>", "For eksempel: a) <Hoy es martes.> b) <Hoy es el seis de octubre.> c) <Mi cumpleaños es el once de enero.> d) <Un año tiene doce meses.>"),
        O(5, "Arket er datert en fredag, 24. desember i 1940-årene. 24. desember var en fredag bare to ganger i de årene: i 1943 og i 1948. Esperanza var født i mars 1931. På baksiden står det at hun er <dieci…> år.\n\na) Hvor gammel var hun julen 1943, og julen 1948? Svar på spansk.\n\nb) Hvilket år er arket fra?\n\nc) Skriv hele datoen på spansk, med årstallet i siffer.\n\nd) Over flekken i alderen til E stikker det opp en liten strek. Hvor gammel er E?", "a) I 1943: <Tiene doce años.> I 1948: <Tiene diecisiete años.> b) 1948, for 12 er <doce> og begynner ikke på <dieci>. c) <viernes, 24 de diciembre de 1948> (eller med <el> foran tallet) d) <Dieciséis>. Av tallene som begynner på <dieci>, er det bare 16 som har aksent.")
      ]
    }, {
      navn: "Hva er klokka?", ferd: ["es8-klokka"], antall: 1, inn: [
        "<¿Qué hora es?> betyr «hva er klokka?», ordrett «hvilken time er det?». Svaret begynner med <son las>, «de er». Spansk tenker på timene som flere stykker, og <hora> (time) er hunkjønn, derfor <las>.",
        { rad: [{ f: ur(3, 0), t: "<Son las tres.>" }, { f: ur(10, 0), t: "<Son las diez.>" }, { f: ur(1, 0), t: "<Es la una.>" }] },
        "Bare klokka ett er alene: <Es la una>. Én time er entall.",
        "### Første halvdel: y\n\nFra hel til halv sier du timen som har vært, og legger til minuttene med <y>. Kvart heter #cuarto#, og halv heter #media#.",
        { rad: [{ f: ur(3, 10), t: "<Son las tres y diez.>" }, { f: ur(3, 15), t: "<Son las tres y cuarto.>" }, { f: ur(3, 30), t: "<Son las tres y media.>" }] },
        "Se på den siste en gang til. På norsk er den *halv fire*, for vi tenker framover. På spansk er den «tre og en halv». Tar du feil her, kommer du nøyaktig en time for sent. Eller for tidlig.",
        "### Andre halvdel: menos\n\nNår viseren går opp på venstre side, bytter du til neste time og trekker fra med <menos>. 3.45 er altså «fire minus kvart».",
        { f: halvur(), t: "Høyre side: y. Venstre side: menos." },
        { rad: [{ f: ur(3, 40), t: "<Son las cuatro menos veinte.>" }, { f: ur(3, 45), t: "<Son las cuatro menos cuarto.>" }, { f: ur(3, 55), t: "<Son las cuatro menos cinco.>" }] },
        "Norsk sier *fem over halv fire* og regner fra den halve timen. Det gjør ikke spansk. 3.35 er <las cuatro menos veinticinco>, fire minus tjuefem.",
        Eks("Klokka er 6.40. Hva sier du?", ["6.40 er på venstre side, så det blir neste time: sju, <las siete>.", "Hvor mange minutter mangler til sju? Tjue.", "<Son las siete menos veinte.>"]),
        "Er du usikker, er det alltid lov å lese klokka som på en skjerm: <Son las seis y cuarenta>. Alle forstår det. I Latin-Amerika er det vanlig å si det på en tredje måte: <Faltan veinte para las siete>, «det mangler tjue til sju».",
        "### Når noe skjer\n\nDette skillet er viktig. Når du sier hva klokka **er**, bruker du <son las>. Når du sier når noe **skjer**, bruker du <a las>. Spørsmålet får også en <a>: <¿A qué hora …?>",
        Dia(`Hugo: ¿Qué hora es? = Hva er klokka?
          Lucía: Son las cinco menos diez. = Den er ti på fem.
          Hugo: ¿A qué hora es el partido? = Når er kampen?
          Lucía: A las cinco y media. = Klokka halv seks.
          Hugo: ¡Perfecto! Tenemos cuarenta minutos. = Perfekt! Vi har førti minutter.`, "Hugo er broren til Lucía."),
        "### Morgen eller kveld?\n\nDe fleste sier klokka fra 1 til 12. For å være tydelig legger du til tiden på dagen: <de la mañana> (om morgenen), <de la tarde> (om ettermiddagen) eller <de la noche> (om kvelden og natten). <Las ocho de la mañana> er 8, og <las ocho de la noche> er 20.",
        Glo("Klokka", "la hora = time, klokkeslett; ¿qué hora es? = hva er klokka?; ¿a qué hora? = når?, hvilket klokkeslett?; son las … = klokka er …; a las … = klokka … (når noe skjer); y cuarto = kvart over; y media = halv (en halv time over); menos cuarto = kvart på; en punto = presis; el minuto = minutt; medio / media = halv; de la mañana = om morgenen; de la tarde = om ettermiddagen; de la noche = om kvelden, om natten; el partido = kamp; ahora = nå"),
        Feil("Mange sier <Son las cuatro y media> når klokka er halv fire.", "Halv fire er <las tres y media>. Spansk halv peker bakover, på timen som har vært. Engelsk gjør det samme: *half past three*. Tenk engelsk når du skal si halv."),
        Regel("<Son las …>, men <es la una>. Høyre side <y>, venstre side <menos> og neste time. <A las …> når noe skjer."),
        "### Arket: tallene er på plass\n\nJonas, Amina og Mateo setter seg ned med alt som har med tall og tid å gjøre. Etter en halvtime ser det slik ut.",
        { f: arket(2, ["topp", "varer"]), t: "Det rødbrune er det de har fylt inn. <Taza> er kopp, og <media taza> er en halv." },
        "Arket er fra julaften i 1948. Esperanza var sytten år, og den hun kaller E, var seksten. To kopper av noe, fire kopper av noe annet, en halv kopp av noe tredje. Det skal koke i femten minutter, så i førti, så i fem. De spiste klokka åtte.\n\n«Vi vet når maten var ferdig», skriver Amina, «men ikke hva det var.»",
        Gjor("Hver gang du ser på klokka i morgen, sier du hva den er på spansk. Du ser på den oftere enn du tror. Når du legger deg, har du øvd femti ganger uten å sette av et eneste minutt.")
      ],
      oppg: [
        O(1, "Hva er klokka? Skriv med siffer.\n\na) <Son las nueve.>\n\nb) <Son las seis y media.>\n\nc) <Es la una y cuarto.>\n\nd) <Son las ocho menos diez.>", "a) 9.00 b) 6.30 c) 1.15 d) 7.50"),
        O(2, "Skriv på spansk.\n\na) Klokka er to.\n\nb) Klokka er kvart over fem.\n\nc) Klokka er halv ni.\n\nd) Klokka er fem på ett.", "a) <Son las dos.> b) <Son las cinco y cuarto.> c) <Son las ocho y media.> d) <Es la una menos cinco.>"),
        O(3, "Fyll inn <son las>, <es la> eller <a las>.\n\na) – ¿Qué hora es? – ___ una y diez.\n\nb) – ¿A qué hora es la fiesta? – ___ siete.\n\nc) – ¿Qué hora es? – ___ once en punto.\n\nd) – ¿A qué hora es el partido? – ___ cuatro y media.\n\n<La fiesta> betyr fest.", "a) <Es la> b) <A las> c) <Son las> d) <A las>"),
        O(4, "Klokka er 17.00 i Oslo i september. Regn ut klokkeslettet, og skriv det på spansk med tiden på dagen.\n\na) Sevilla: samme tid som Oslo\n\nb) Buenos Aires: fem timer etter Oslo\n\nc) Bogotá: sju timer etter\n\nd) Mexico by: åtte timer etter", "a) <Son las cinco de la tarde.> b) <Son las doce.> Tolv midt på dagen heter også <las doce del mediodía>. c) <Son las diez de la mañana.> d) <Son las nueve de la mañana.>"),
        O(5, "I oppskriften på arket skal maten først koke i femten minutter, så i førti og til slutt i fem. Esperanza skrev at de spiser klokka åtte.\n\na) Hvor lenge koker det til sammen? Skriv tallet på spansk.\n\nb) Når måtte hun senest begynne å koke? Skriv det på spansk.\n\nc) Hva er klokka når de første femten minuttene er gått?", "a) <Sesenta minutos>, altså <una hora>. b) <A las siete de la tarde.> (<De la noche> går også, for det er mørkt klokka sju i desember.) c) <Son las siete y cuarto.>")
      ]
    }],
    samf: Kan("Dette kan jeg nå", "Ta tiden på deg selv. Alt under skal gå uten å bla.", ["Jeg teller fra 0 til 30 på under et halvt minutt.", "Jeg skriver et hvilket som helst tall opp til 100.", "Jeg sier ukedagene forlengs og baklengs.", "Jeg spør om en dato, og jeg kan si når jeg har bursdag.", "Jeg leser av klokka på spansk, også når den er fem over halv.", "Jeg avtaler når noe skal skje: <a las cinco y media>."], { tegn: "rund" }),
    sam: ["Til og med 29 er tallene ett ord. Fra 31 er de tre: <treinta y uno>.", "Dato: <el> + tall + <de> + måned. Liten bokstav.", "<El lunes> er på mandag, <los lunes> er på mandager.", "<Son las …> når du sier hva klokka er, <a las …> når noe skjer.", "Halv peker bakover: 3.30 er <las tres y media>.", "**Arket:** Veracruz, fredag 24. desember 1948. Esperanza er 17, E er 16. Maten er ferdig klokka åtte."]
  }, {
    navn: "Folk og dyr",
    laer: ["fortelle hvem som er i familien din", "si hvem noe hører til", "beskrive hvordan folk ser ut, og hvordan de er", "bruke elleve farger og navnet på de vanligste dyrene"],
    inn: [
      "Fredag 30. oktober er det trangt i stua til Mateo. De bygger alter. Hvert år i dagene før 2. november setter familier over hele Mexico fram blomster, lys og bilder av dem de har mistet. Festen heter <Día de Muertos>, de dødes dag, og den er mindre trist enn den høres ut som. Mer om den i kapittel 8.\n\nCarmen har hentet bildet av moren sin. Mateo tar det ut av rammen for å tørke støv. Bak det ligger et bilde til.",
      { f: foto(), t: "Bildet som lå bak. Datoen er den samme som på arket." },
      Dia(`Mateo: Abuela, ¿quién es? = Bestemor, hvem er det?
        Carmen: Es mi madre. = Det er moren min.
        Mateo: ¿Y el chico? = Og gutten?
        Carmen: No sé. = Jeg vet ikke.`),
      "Mateo sender bildet til de andre. Jonas forstørrer det. Jenta er Esperanza, sytten år gammel. Gutten ved siden av er høy og lys. Han støtter seg på en krykke, og den ene foten er pakket inn i noe hvitt.\n\n«Det er han», skriver Jonas. «Det er E.»\n\nFor å vite hvem som satt rundt bordet, trenger du ordene for familie. For å beskrive gutten trenger du resten av kapitlet."
    ],
    del: [{
      navn: "Familien", ferd: ["es8-familie"], antall: 1, inn: [
        "Familieordene kommer i par. Hankjønnsordet slutter som oftest på **-o** og hunkjønnsordet på **-a**. Bytt én bokstav, så har du to ord for prisen av ett.",
        Tab([["Gutt eller mann", "Jente eller kvinne"], ["<el hermano> = bror", "<la hermana> = søster"], ["<el abuelo> = bestefar", "<la abuela> = bestemor"], ["<el tío> = onkel", "<la tía> = tante"], ["<el primo> = fetter", "<la prima> = kusine"], ["<el hijo> = sønn", "<la hija> = datter"], ["<el nieto> = barnebarn", "<la nieta> = barnebarn"], ["<el padre> = far", "<la madre> = mor"]]),
        "Bare det siste paret bryter mønsteret. Merk også at spansk ikke skiller *mormor* fra *farmor*. Begge er <abuela>. Må man være nøyaktig, sier man <la abuela materna> (på morssiden) eller <paterna> (på farssiden), men det gjør man sjelden.",
        { f: F.bilde("es-familia", { navn: true }), t: "Familien til Lucía, med ordet under hver. <Perro> er hund." },
        Glo("Familie og folk", "la familia = familie; el padre = far; la madre = mor; los padres = foreldre; el hermano = bror; la hermana = søster; los hermanos = søsken, brødre; el abuelo = bestefar; la abuela = bestemor; los abuelos = besteforeldre; el tío = onkel; la tía = tante; el primo = fetter; la prima = kusine; el hijo = sønn; la hija = datter; el nieto = barnebarn (gutt); el marido = ektemann; la mujer = kvinne, kone; el hombre = mann; el chico = gutt; la chica = jente; el bebé = baby; mayor = eldre, eldst; menor / pequeño = yngre, yngst; ¿quién? = hvem?; hijo único = enebarn (gutt); hija única = enebarn (jente)"),
        "Hjemme sier folk #mamá# og #papá#, med trykk på siste. Uten aksent blir <papa> en potet i Latin-Amerika og paven overalt.",
        "### Når flertall blir felles\n\n<El padre> er faren. <Los padres> er foreldrene, ikke bare fedrene. Når gutter og jenter er sammen, bruker spansk hankjønn flertall. En bror og en søster er <dos hermanos>, to søsken. Derfor kan <¿Tienes hermanos?> bety «har du søsken?», og svaret kan godt være <Sí, tengo una hermana>.",
        "### Min og mine\n\n<Mi> betyr min, mitt og mi. <Mis> betyr mine. Det spiller ingen rolle om ordet er hankjønn eller hunkjønn, bare om det er ett eller flere: <mi hermano, mi hermana, mis hermanos>. På samme måte er <tu> din og <tus> dine.",
        "### Ingen eie-s\n\n«Lucías bror» kan ikke oversettes ord for ord. Spansk har ingen eie-s. I stedet sier man alltid *broren til Lucía*, med <de>:",
        { f: setning([[["el hermano", FAG, "broren"], ["de", null, "til"], ["Lucía", TERRA, "Lucía"]]]) },
        "Møter <de> artikkelen <el>, smelter de sammen til <del>: <el perro del tío>, hunden til onkelen. Med <la>, <los> og <las> skjer det ingenting: <el perro de la tía>.",
        Dia(`Amina: ¿Tienes hermanos? = Har du søsken?
          Thiago: No, soy hijo único. ¿Y vos? = Nei, jeg er enebarn. Og du?
          Amina: Yo tengo una hermana mayor. Tiene diecinueve años. = Jeg har en storesøster. Hun er nitten år.
          Thiago: ¿Cómo se llama? = Hva heter hun?
          Amina: Se llama Sara. ¿Vives con tus padres? = Hun heter Sara. Bor du med foreldrene dine?
          Thiago: Una semana con mi madre y una semana con mi padre. = Én uke hos mor og én uke hos far.`),
        Les("La familia de Mateo", `Mi familia es pequeña. En casa somos tres: mi madre, mi abuela Carmen y yo. No tengo hermanos. || Familien min er liten. Hjemme er vi tre: moren min, bestemor Carmen og jeg. Jeg har ingen søsken.

          Mi abuela tiene setenta años y es la madre de mi madre. El hermano de mi madre se llama Raúl. Mi tío tiene dos hijas, mis primas Elena y Sofía. || Bestemoren min er sytti år, og hun er moren til moren min. Broren til moren min heter Raúl. Onkelen min har to døtre, kusinene mine Elena og Sofía.

          Y también está Taco, el gato. Es el jefe de la casa. || Og så er det Taco, katten. Han er sjefen i huset.`),
        Feil("Mange skriver <Lucías hermano> eller <mi padres>.", "<El hermano de Lucía>. Den det gjelder, kommer sist, etter <de>. Og <mis padres>, for foreldrene er to. <Mi> får -s når det er flere."),
        Regel("Par på -o og -a. <Los padres> = foreldrene. <Los hermanos> = søsken. <Mi> og <mis>. Eieren etter <de>, og <de> + <el> = <del>."),
        Gjor("Finn et familiebilde. Pek på én og én, og si hvem det er: <Es mi tío. Se llama …> Klarer du alle, går du ett hakk opp: <Es la hija de mi tía.>")
      ],
      oppg: [
        O(1, "Hvem er det?\n\na) <la madre de mi madre>\n\nb) <el hermano de mi padre>\n\nc) <la hija de mi tío>\n\nd) <el hijo de mis padres> (og det er ikke deg)", "a) <mi abuela>, mormor b) <mi tío>, onkel c) <mi prima>, kusine d) <mi hermano>, bror"),
        O(2, "Skriv på spansk.\n\na) broren min\n\nb) foreldrene dine\n\nc) søskenene mine\n\nd) hunden til Hugo\n\ne) katten til onkelen", "a) <mi hermano> b) <tus padres> c) <mis hermanos> d) <el perro de Hugo> e) <el gato del tío>"),
        O(3, "Les teksten om familien til Mateo. Svar på spansk med hele setninger.\n\na) <¿Cuántos años tiene Carmen?>\n\nb) <¿Tiene Mateo hermanos?>\n\nc) <¿Cómo se llaman las primas de Mateo?>\n\nd) <¿Quién es Taco?>", "a) <Carmen tiene setenta años.> b) <No, no tiene hermanos.> (<No, es hijo único> går også.) c) <Se llaman Elena y Sofía.> d) <Taco es el gato (de la familia).>"),
        W(4, "Skriv seks setninger om en familie, din egen eller en du finner på. Ta med minst fem familieord, to aldre og ett ord med <de>.", "<Mi familia es grande. Tengo dos hermanos: Ola y Marit. Ola tiene ocho años y Marit tiene diecisiete años. Mi madre se llama Anne. La hermana de mi madre vive en Bergen. Mis abuelos tienen un perro.>"),
        O(5, "De siste linjene på arket sier hvem som satt ved bordet julaften 1948: <En la mesa: mis p___, mi her___ Tomás, E___ y yo.> (<en la mesa> = ved bordet)\n\na) Fyll inn de to ordene.\n\nb) Hvor mange satt ved bordet? Skriv det på spansk.\n\nc) Tomás og E står hver for seg. Hva sier det om E?", "a) <padres>, <hermano> b) <Cinco>: faren, moren, Tomás, E og Esperanza selv. c) E er ikke en av brødrene. Han står bare med navnet sitt, som en gjest eller en venn.")
      ]
    }, {
      navn: "Hvordan ser de ut, og hvordan er de?", ferd: ["es8-utseende"], antall: 1, inn: [
        "Å beskrive et menneske krever to verb. Det noen **er**, tar <es>. Det noen **har**, tar <tiene>. Norsk gjør det samme: Hun *er* høy, og hun *har* grønne øyne.",
        Tab([["<es> …", "<tiene> …"], ["<alto, alta> = høy", "<el pelo largo> = langt hår"], ["<rubio, rubia> = blond", "<los ojos azules> = blå øyne"], ["<simpático, simpática> = hyggelig", "<pecas> = fregner"], ["<joven> = ung", "<barba> = skjegg"]]),
        "Spansk har artikkelen med: <Tiene *el* pelo largo>, «hun har håret langt». Beskrivelsen kommer etter ordet, ikke før.".replace("*el*", "el"),
        "### Ordet retter seg etter personen\n\nSlutter beskrivelsen på **-o** når det gjelder en gutt, slutter den på **-a** når det gjelder ei jente. Er det flere, kommer det -s på slutten.",
        { f: setning([[["Jonas", null], ["es", null], ["simpático", FAG, "gutt: -o"]], [["Lucía", null], ["es", null], ["simpática", TERRA, "jente: -a"]]]), t: "Jonas er hyggelig. Lucía er hyggelig." },
        "Ord på **-e** og de fleste på **konsonant** er like for alle: <Mateo es inteligente>, <Camila es inteligente>, <el chico joven>, <la chica joven>. Noen på -or får likevel -a: <hablador, habladora>. Alt dette får sin egen del i kapittel 6. Nå holder det at du kjenner igjen mønsteret.",
        Glo("Utseende", "alto / alta = høy; bajo / baja = lav; guapo / guapa = pen; joven = ung; mayor = eldre, gammel; fuerte = sterk; rubio / rubia = blond, lys; moreno / morena = mørk, mørkhåret; pelirrojo / pelirroja = rødhåret; castaño / castaña = brun (om hår); el pelo = hår; los ojos = øyne; largo / larga = lang; corto / corta = kort; rizado / rizada = krøllete; liso / lisa = glatt; las gafas = briller; la barba = skjegg; las pecas = fregner; lleva = har på seg, bruker"),
        Glo("Personlighet", "simpático / simpática = hyggelig; antipático / antipática = uvennlig; divertido / divertida = morsom; tímido / tímida = sjenert; inteligente = smart; trabajador / trabajadora = flittig; perezoso / perezosa = lat; serio / seria = alvorlig; tranquilo / tranquila = rolig; hablador / habladora = pratsom; generoso / generosa = gavmild; muy = veldig; un poco = litt; pero = men"),
        "Se på <largo>. Det betyr **lang**, ikke stor. Det er et av de ordene som ligner på engelsk og lyver.",
        { rad: [{ f: F.esFolk("Thiago", { b: 130 }), t: "Thiago" }, { f: F.esFolk("Amina", { b: 130 }), t: "Amina" }, { f: F.esFolk("Camila", { b: 130 }), t: "Camila" }] },
        Les("Tres amigos", `Thiago es moreno y tiene los ojos verdes. Lleva gafas. Es alto y un poco tímido. || Thiago er mørkhåret og har grønne øyne. Han bruker briller. Han er høy og litt sjenert.

          Amina tiene el pelo largo y negro y los ojos marrones. Es muy inteligente y divertida. || Amina har langt, svart hår og brune øyne. Hun er veldig smart og morsom.

          Camila tiene el pelo rizado. Es simpática y muy habladora. || Camila har krøllete hår. Hun er hyggelig og veldig pratsom.`),
        "Merk rekkefølgen i <el pelo largo y negro>. Er det to beskrivelser, kommer begge etter ordet, med <y> imellom. <Lleva gafas> er ordrett «bærer briller». <Lleva> brukes om alt man har på seg.",
        "### ¿Cómo es?\n\nSpør du <¿Cómo es tu hermano?>, spør du ikke hvordan det går med ham, men hvordan han *er*. Svaret blir mer presist med <muy> (veldig) og <un poco> (litt) foran.",
        Dia(`Amina: ¿Cómo es tu hermano? = Hvordan er broren din?
          Lucía: ¿Hugo? Es muy divertido, pero un poco perezoso. = Hugo? Han er veldig morsom, men litt lat.
          Amina: ¿Es alto? = Er han høy?
          Lucía: No, es bajo. ¡Tiene diez años! = Nei, han er lav. Han er ti år!`),
        Feil("Mange sier <Es el pelo rubio> om en som er blond.", "Bland ikke de to verbene. Enten **er** hun blond: <Es rubia.> Eller så **har** hun lyst hår: <Tiene el pelo rubio.> Da retter <rubio> seg etter <pelo>, som er hankjønn, også når det er ei jente som har håret."),
        "Hvordan man beskriver andre, sier noe om en selv. Om eldre mennesker sier man <mayor>, som er høflig, ikke <viejo> (gammel), som mest brukes om ting. Og er du i tvil om en beskrivelse er grei, tar du håret og øynene.",
        Eks("Beskriv gutten på bildet fra 1948 på spansk.", ["Hva **er** han? Høy og lys: <Es alto y rubio.>", "Er han ung? Seksten år: <Es joven. Tiene dieciséis años.>", "Hva **har** han? Kort hår: <Tiene el pelo corto.>", "Ansiktet er utydelig, så <¿Es simpático?> må vi vente med."]),
        Regel("<Es> + egenskap. <Tiene> + kroppsdel med artikkel + egenskap. -o blir -a om jenter. <Muy> = veldig, <un poco> = litt."),
        To("Beskriv en dere begge kjenner, uten navn. Den andre gjetter: <¿Es alto? ¿Lleva gafas?> Er du alene, beskriver du en kjent person fra film eller sport, og ser hvor mange setninger du trenger før det bare kan være én.")
      ],
      oppg: [
        O(1, "Finn det motsatte.\n\na) <alto>\n\nb) <largo>\n\nc) <simpático>\n\nd) <liso>\n\ne) <perezoso>", "a) <bajo> b) <corto> c) <antipático> d) <rizado> e) <trabajador>"),
        O(2, "<Es> eller <tiene>?\n\na) Mi prima ___ rubia.\n\nb) Mi tío ___ barba.\n\nc) Hugo ___ los ojos marrones.\n\nd) Carmen ___ muy divertida.", "a) <es> b) <tiene> c) <tiene> d) <es>"),
        O(3, "Skriv om, så setningen handler om ei jente.\n\na) <Es alto y moreno.>\n\nb) <Es un chico tímido.>\n\nc) <Mi hermano es inteligente.>\n\nd) <Es hablador y tiene el pelo corto.>", "a) <Es alta y morena.> b) <Es una chica tímida.> c) <Mi hermana es inteligente.> d) <Es habladora y tiene el pelo corto.> <Corto> endres ikke, for det hører til <el pelo>."),
        W(4, "Beskriv deg selv med fem setninger: hår, øyne, noe du har på deg, og to ting om hvordan du er. Bruk <muy> og <un poco>. (<llevo> = jeg har på meg, jeg bruker)", "<Tengo el pelo castaño y liso. Tengo los ojos azules. Llevo gafas. Soy muy tranquilo, pero un poco hablador. No soy tímido.>"),
        O(5, "Finn feilen i hver setning og forklar den.\n\na) <Lucía es simpático.>\n\nb) <Thiago tiene verdes los ojos.>\n\nc) <Mis abuelos es muy generosos.>\n\nd) <Amina tiene el pelo negra.>", "a) <simpática>, for Lucía er jente. b) <Thiago tiene los ojos verdes.> Beskrivelsen står etter ordet. c) <son>, for det er to besteforeldre. <Es> er bare for én. d) <negro>, for det hører til <el pelo>, som er hankjønn.")
      ]
    }, {
      navn: "Farger og dyr", ferd: ["es8-farger"], antall: 1, inn: [
        "Fargene er beskrivelser som alle andre. Det betyr to ting: De står **etter** ordet, og de fleste retter seg etter det.",
        { f: farger(), t: "Elleve farger. <Naranja> er også en frukt, som du møter i kapittel 5." },
        Tab([["Skifter mellom -o og -a", "Alltid like i entall"], ["<rojo, roja> = rød", "<azul> = blå"], ["<amarillo, amarilla> = gul", "<verde> = grønn"], ["<blanco, blanca> = hvit", "<gris> = grå"], ["<negro, negra> = svart", "<marrón> = brun"], ["<morado, morada> = lilla", "<rosa>, <naranja> = rosa, oransje"]]),
        { f: setning([[["un gato", FAG, "en katt"], ["negro", FAG, "svart"]], [["una vaca", TERRA, "ei ku"], ["negra", TERRA, "svart"]]]), t: "Først tingen, så fargen. Endelsene følger hverandre." },
        "«En svart katt» blir altså «en katt svart». Hjernen din vil protestere i noen uker. Et triks er å tenke at spansk peker på tingen først og forteller etterpå: *en katt … svart*. Det er slett ikke dumt.",
        "### Dyrene\n\nDyrenavn har kjønn, og kjønnet følger ordet, ikke dyret. <La tortuga> er hunkjønn også når skilpadda er en hann. For noen dyr finnes det to former: <el gato, la gata>, <el perro, la perra>.",
        { f: F.bilde("es-animales", { navn: true }), t: "Ti dyr på en gård. Skilpadda er på besøk." },
        Glo("Dyr", "el perro = hund; el gato = katt; el caballo = hest; la vaca = ku; el cerdo = gris; la gallina = høne; la oveja = sau; el conejo = kanin; el ratón = mus; el pájaro = fugl; el pez = fisk (levende); la tortuga = skilpadde; la serpiente = slange; el león = løve; el elefante = elefant; el mono = ape; el oso = bjørn; la mascota = kjæledyr; el animal = dyr; el color = farge; grande = stor; pequeño / pequeña = liten"),
        Glo("Farger", "rojo / roja = rød; azul = blå; verde = grønn; amarillo / amarilla = gul; negro / negra = svart; blanco / blanca = hvit; gris = grå; marrón = brun; naranja = oransje; rosa = rosa; morado / morada = lilla"),
        "<El pez> er en fisk som svømmer. Ligger den på tallerkenen, heter den <el pescado>, «den fiskede». Spansk skiller mellom de to, og fisken ville nok sagt seg enig i at det er en forskjell.",
        "### Kjæledyr\n\nSpørsmålet er <¿Tienes una mascota?> Og fargen spør du om med <¿De qué color es?>, «av hvilken farge er den?»",
        Dia(`Mateo: ¿Tienes una mascota? = Har du et kjæledyr?
          Lucía: Sí, tengo un perro. Se llama Churro. = Ja, jeg har en hund. Han heter Churro.
          Mateo: ¿De qué color es? = Hvilken farge har han?
          Lucía: Es marrón y blanco. ¿Y tu gato? = Han er brun og hvit. Og katten din?
          Mateo: Taco es gris y un poco antipático. = Taco er grå og litt uvennlig.
          Lucía: ¡Pobre Taco! = Stakkars Taco!`),
        "Hunden til Lucía heter Churro etter en slags fritert deigstang man dypper i sjokolade. Katten til Mateo heter Taco. Familier som er glade i mat, kan ikke skjule det.",
        Les("¿Qué animal es?", `Es grande y gris. Tiene los ojos pequeños y vive en África. Es muy inteligente. || Det er stort og grått. Det har små øyne og bor i Afrika. Det er veldig smart.

          Es pequeña y verde. Vive cien años. No es rápida, pero es muy tranquila. || Den er liten og grønn. Den lever i hundre år. Den er ikke rask, men den er veldig rolig.`, { ord: "rápido / rápida = rask" }),
        Spm("Hvilke to dyr er beskrevet over? Svar med artikkel.", ["Det første?", "<El elefante.>"], ["Det andre?", "<La tortuga.>"], ["Hvordan ser du at dyr nummer to er hunkjønn på spansk?", "<Pequeña, rápida> og <tranquila> slutter på -a."]),
        Feil("Mange skriver <un negro gato> og <una casa blanco>.", "Fargen etter: <un gato negro>. Og samme kjønn: <una casa blanca>. Det er to feil som ofte kommer sammen, så sjekk begge hver gang."),
        Regel("Farge etter ordet. -o blir -a ved hunkjønn: <una vaca blanca y negra>. <Azul, verde, gris, marrón, rosa, naranja> er like i entall. <¿De qué color es?>"),
        "### Arket: hvem satt ved bordet?\n\nMed familieordene på plass går det an å lese de første av de siste linjene.",
        { f: arket(3, ["bunn"]), t: "Fem ved bordet: to foreldre, en bror, Esperanza og E." },
        "Mateo ringer Carmen, som er på butikken. Hadde moren hennes en venn som het Enrique? Esteban? Emilio? Ernesto?\n\n«<No sé>», sier Carmen for andre gang den uka. «<Es un amigo de mi madre. Alto, rubio y simpático.>» En venn av mor, høy, lys og hyggelig.\n\n«<¿Simpático?>» skriver Amina når hun hører det. «Hvordan kan hun vite det?»\n\nFordi moren hennes fortalte om ham, svarer Mateo. Hver julaften. Men aldri hvor han kom fra.",
        Gjor("Gå gjennom et rom hjemme og si ti ting du ser, med farge. Kan du ikke ordet for tingen, sier du <eso> (det der) og peker: <Eso es rojo.>")
      ],
      oppg: [
        O(1, "Hvilken farge?\n\na) snø\n\nb) gress\n\nc) kaffebønner\n\nd) himmelen på en fin dag\n\ne) en banan", "a) <blanco> b) <verde> c) <marrón> d) <azul> e) <amarillo>"),
        O(2, "Skriv på spansk.\n\na) en hvit hest\n\nb) ei rød høne\n\nc) en grå mus\n\nd) en gul fugl\n\ne) ei grønn skilpadde", "a) <un caballo blanco> b) <una gallina roja> c) <un ratón gris> d) <un pájaro amarillo> e) <una tortuga verde>"),
        Sorter(3, "Hankjønn eller hunkjønn på spansk?", { "<el>": ["perro", "caballo", "pájaro", "pez"], "<la>": ["vaca", "oveja", "serpiente", "gallina"] }),
        W(4, "Skriv en dyregåte på fire setninger, som de to over. Bruk <es>, <tiene> og <vive>, minst én farge og ett ord for størrelse. Prøv den på noen.", "<Es pequeño y gris. Tiene las orejas grandes. Vive en una casa, pero no es una mascota.> (Svaret er <el ratón>.) <Las orejas> er ørene."),
        O(5, "Lucía beskriver et rart dyr: <Es un animal grande. Tiene la cabeza de un león, los ojos de un gato y es rojo, amarillo y verde. Vive en la calle, pero solo un día al año. No come. Tiene cuatro piernas, y son de dos chicos.> <La cabeza> er hode, <la calle> er gate, <solo> er bare, <come> er spiser og <la pierna> er bein.\n\na) Oversett til norsk.\n\nb) Hva slags dyr er det?", "a) Det er et stort dyr. Det har hodet til en løve, øynene til en katt og er rødt, gult og grønt. Det bor på gata, men bare én dag i året. Det spiser ikke. Det har fire bein, og de tilhører to gutter. b) Det er et kostyme, en løve til karneval eller opptog, med to gutter inni.")
      ]
    }],
    samf: Kan("Dette kan jeg nå", "Si et eksempel høyt for hver linje. Eksemplet må være sant.", [["Jeg kan si hvem som er i familien min.", "<En mi familia somos …>"], ["Jeg kan si hvem noe tilhører.", "<Es el perro de …>"], ["Jeg kan beskrive en person med hår, øyne og væremåte.", "<Tiene el pelo … Es muy …>"], ["Jeg kan spørre om noen har søsken og kjæledyr.", "<¿Tienes …?>"], ["Jeg kan sette riktig farge på riktig plass.", "<un gato …>"]]),
    sam: ["Familieord kommer i par på -o og -a. Flertall i hankjønn gjelder alle sammen: <los padres>.", "Ingen eie-s: <el hermano de Lucía>. <De> + <el> = <del>.", "<Es> for egenskaper, <tiene> for hår, øyne og skjegg.", "Beskrivelsen står etter ordet og retter seg etter det.", "**Arket:** Fem ved bordet: foreldrene, broren Tomás, Esperanza og E. E var høy, lys og hadde vondt i en fot. Etternavn og hjemsted: ukjent."]
  }]);
}];
