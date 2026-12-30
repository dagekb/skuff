/* Spansk 8, kapittel 1: Første møte. Hilse, lydene, alfabetet, presentere seg, snakke. */
BOKER["spansk-8"].mer = [...(BOKER["spansk-8"].mer || []), () => {
  const { FAG, MORK, GRAA, TERRA, BLAA, GRONN, HVIT, r, s, c, p, g, tx, fig, Glo, Dia, Les, trykk, setning, arket, O, W, Par, Bygg, Sorter, Rekke, Valg, Feil, Regel, Note, Gjor, To, Eks, Tab, Spm, Kan, ut } = BOKER["spansk-8"].verktoy();
  // Døgnet som et bånd, med de tre hilsenene
  const dognet = () => { const q = t => 40 + (t - 6) * 32; return fig(640, 236, r(0, 0, 640, 236, "#f1f6f8") + [["Spania", 60, 14], ["Mexico", 132, 12]].map(([n, y, l]) => tx(40, y - 12, n, { s: 18, a: "start", f: GRAA }) + r(q(6), y, q(l) - q(6) - 2, 40, "#c98a12", 5) + r(q(l), y, q(20) - q(l) - 2, 40, TERRA, 5) + r(q(20), y, q(24) - q(20), 40, "#27406b", 5) + tx((q(6) + q(l)) / 2, y + 27, "buenos días", { s: 19, f: HVIT }) + tx((q(l) + q(20)) / 2, y + 27, "buenas tardes", { s: 19, f: HVIT }) + tx((q(20) + q(24)) / 2, y + 27, "b. noches", { s: 19, f: HVIT })).join("") + [6, 9, 12, 14, 17, 20, 24].map(t => s(`M${q(t)} 184V194`, GRAA, 2.5) + tx(q(t), 216, String(t), { s: 18, v: 600 })).join(""), "Tidslinje over dagen. I Spania varer buenos días til omtrent klokka 14, i Mexico til omtrent klokka 12. Så kommer buenas tardes til det blir mørkt, og buenas noches om kvelden.", 640); };
  // Munnen: tre lyder i tverrsnitt er for mye. I stedet tre enkle bilder av tungespissen
  const tungen = () => { const hode = (x, t, inni) => g(x, 0, 1, s("M36 70Q100 40 172 64Q196 74 196 104", "#8a5a2b", 7) + r(30, 70, 13, 32, HVIT, 3, `stroke="${GRAA}" stroke-width="2"`) + inni + tx(112, 206, t, { s: 21 })); const tunge = d => s(d, "#d2696b", 22); return fig(640, 226, r(0, 0, 640, 226, "#f1f6f8")
    + hode(0, "r: ett slag", tunge("M190 150Q140 140 104 126Q80 116 64 98") + s("M44 128Q52 116 60 118", MORK, 3.5)) + hode(212, "rr: flere slag", tunge("M190 150Q140 140 104 126Q80 116 64 98") + [0, 11, 22].map(i => s(`M${40 - i * .4} ${122 + i}Q50 ${110 + i} 60 ${112 + i}`, MORK, 3.5)).join("")) + hode(424, "j: langt bak", tunge("M60 146Q100 140 140 110Q166 92 190 100") + s("M150 84q-12 6 -26 4M148 74q-14 4 -30 2", MORK, 3.5)), "Tre tegninger av tungen i munnen. Ved r slår tungespissen én gang mot ganen bak fortennene. Ved rr slår den flere ganger. Ved j er det bakerste delen av tungen som løftes mot ganen.", 640); };
  const vokaler = () => fig(640, 150, r(0, 0, 640, 150, "#f1f6f8") + [["a", "katt"], ["e", "hest"], ["i", "sitt"], ["o", "gått"], ["u", "sol"]].map(([v, o], i) => c(72 + i * 124, 58, 40, i > 2 ? TERRA : FAG) + tx(72 + i * 124, 73, v, { s: 44, f: HVIT, v: 800 }) + tx(72 + i * 124, 130, o, { s: 22, v: 600 })).join(""), "De fem vokalene. a som i katt, e som i hest, i som i sitt, o som å i gått, u som o i sol.", 640);
  return ut([{
    navn: "Første møte",
    laer: ["hilse, takke og ta farvel, og velge riktig hilsen til riktig tid", "uttale alle bokstavene, også dem norsk ikke har", "stave navnet ditt på spansk", "si hvem du er, hvor du er fra, hvor du bor og hvor gammel du er", "snakke spansk høyt uten å ha noen å snakke med"],
    inn: [
      "Lørdag 5. september 2026. Klokka er fem på ettermiddagen i Oslo og ni om morgenen i Mexico by. Jonas og Amina sitter ved samme kjøkkenbord med hver sin mobil. Klassen deres har begynt med spansk, og læreren har funnet fire elever de kan skrive til: Lucía i Sevilla, Mateo i Mexico by, Camila i Bogotá og Thiago i Buenos Aires.\n\nJonas og Amina har hatt spansk i to uker. De kan ni ord. Så kommer den første meldingen.",
      Dia(`Mateo: Hola, Jonas. Hola, Amina. ¿Qué tal? = Hei, Jonas. Hei, Amina. Hvordan går det?
        Jonas: ¡Hola! Bien, gracias. = Hei! Bra, takk.
        Mateo: Miren. = Se her.`),
      "Under står et bilde av et ark. Resten skriver Mateo på engelsk, og det betyr omtrent dette: Arket lå i kokeboka til mormor. Moren hennes, Esperanza, skrev det. Det er en oppskrift, og mormor kan den utenat, men hun vil ikke si hva som står under flekkene. «Den som vil lære spansk, kan lese selv», sier hun.",
      { rad: [{ f: arket(0, ["topp", "varer"]) }, { f: arket(0, ["maate", "bunn"]) }], t: "Arket slik Mateo fant det, øvre og nedre halvdel. Det brune er kaffe, mener mormor." },
      "Så kommer baksiden. Den er rarere.",
      { f: arket(1, ["bak"]), t: "Baksiden. Ved siden av ordene er det skrevet noe med blyant, men det er nesten visket ut." },
      "«Det er jo de samme ordene som vi har lært», sier Amina. Hun leser dem en gang til: hei, jeg, takk, venn, i morgen.\n\n«Esperanza var fra Mexico», sier Jonas. «Hun kunne spansk. Hvorfor skriver en som kan spansk, ned at det heter #hola#?»\n\nDet vet ikke Mateo heller. Mormoren hans, som heter Carmen, vet det ikke. Hun har aldri lagt merke til baksiden.\n\nDu skal lese arket sammen med dem. Akkurat nå kan du ingenting av det. Om noen få sider kan du alle ordene på lista."
    ],
    del: [{
      navn: "¡Hola!", ferd: ["es8-hilse"], antall: 1, inn: [
        "Det første ordet er #hola#, og det betyr hei. H-en høres ikke. På spansk er **h alltid stum**, så du begynner rett på å-lyden.\n\nTeksten mellom skråstrekene er uttalen, skrevet med norske bokstaver. Den delen som står med STORE bokstaver, sies sterkest. Si det høyt nå: *Å-la*. Ikke *å-LA*.",
        "Se på utropstegnet når ordet står alene: <¡Hola!> Spansk har tegn **både foran og bak**. Det første står på hodet. Slik ser du allerede før du begynner å lese, om setningen er et utrop eller et spørsmål. Det er en god idé, og nesten ingen andre språk har tatt etter.",
        "### Hilsenen følger klokka\n\n<Hola> går alltid, til alle du kjenner. Til voksne og fremmede er det høfligere å hilse etter tiden på dagen. Da finnes det tre hilsener:",
        Glo("Å hilse", "hola = hei; buenos días = god morgen, god dag; buenas tardes = god ettermiddag; buenas noches = god kveld, god natt; señor = herr; señora = fru, frue"),
        { f: dognet(), t: "Når går morgenen over i ettermiddag? Når man har spist lunsj. I Spania er det rundt klokka to." },
        "I Spania spiser folk lunsj rundt klokka to, og derfor sier de <buenos días> helt til da. I mye av Latin-Amerika går skillet ved tolv. <Buenas tardes> varer til det blir mørkt. <Buenas noches> brukes både når du kommer og når du går, så det betyr god kveld *og* god natt.",
        "### Hvordan går det?\n\nEtter hilsenen kommer spørsmålet. Det enkleste er #¿Qué tal?# Det betyr «hvordan går det?» og passer til alle du kjenner. Svaret trenger bare ett ord, og så spør du tilbake med #¿Y tú?# (og du?).",
        Dia(`Camila: ¡Hola, Mateo! ¿Qué tal? = Hei, Mateo! Hvordan går det?
          Mateo: Muy bien, gracias. ¿Y tú? = Veldig bra, takk. Og du?
          Camila: Regular. = Sånn passe.
          Mateo: Lo siento. = Så leit.`),
        "#Lo siento# er det du sier når noen har det dårlig, eller når du har gjort noe dumt. Ordrett betyr det «jeg føler det».",
        Glo("Hvordan det går", "¿qué tal? = hvordan går det?; ¿cómo estás? = hvordan har du det?; muy bien = veldig bra; bien = bra; regular = sånn passe; mal = dårlig; ¿y tú? = og du?"),
        "### Å være høflig\n\nSpråk begynner med høflighet. Med disse ordene kommer du gjennom en hel dag i Sevilla uten å fornærme noen:",
        Glo("Høflige ord", "por favor = vær så snill; gracias = takk; muchas gracias = tusen takk; de nada = bare hyggelig; perdón = unnskyld; lo siento = beklager, så leit; sí = ja; no = nei; encantado / encantada = hyggelig å møte deg"),
        "<De nada> er svaret på takk. Ordrett betyr det «for ingenting». <Encantado> sier du når du er gutt, <encantada> når du er jente. Slik er det med mange ord på spansk, og grunnen kommer i kapittel 6. Vil du slippe å velge, sier du #mucho gusto#. Det betyr det samme og passer for alle.",
        "### Å gå\n\n<Adiós> betyr ha det. Skal dere møtes igjen, sier du heller <hasta> og når: #hasta luego# er «til senere», altså vi ses. #Hasta mañana# er «til i morgen».",
        Glo("Å ta farvel", "adiós = ha det; hasta luego = vi ses; hasta mañana = vi ses i morgen; amigo = venn (gutt); amiga = venninne; yo = jeg"),
        Feil("Mange sier <buenas días>, fordi det heter <buenas tardes> og <buenas noches>.", "Det heter <buenos días>. <Día> er et hankjønnsord, og da må ordet foran slutte på *-os*. <Tarde> og <noche> er hunkjønnsord og får *-as*. Lær hilsenen som ett stykke, så slipper du å tenke."),
        Regel("Hils: <hola>, eller <buenos días>, <buenas tardes>, <buenas noches>. Spør: <¿Qué tal?> Svar og spør tilbake: <Bien, gracias. ¿Y tú?> Gå: <Adiós> eller <hasta luego>. Tegn både foran og bak: ¿ ? og ¡ !"),
        Gjor("Gå rundt i huset og hils på ting. Det føles rart i to minutter. Si <buenos días> til kaffetrakteren, <perdón> til dørkarmen og <buenas noches> til lampa når du slukker den. Munnen må øve før hodet blir ferdig.")
      ],
      oppg: [
        Rekke(1, "Sett samtalen i riktig rekkefølge.", ["<¡Hola, Ana! ¿Qué tal?>", "<Muy bien, gracias. ¿Y tú?>", "<Regular. Hasta luego.>", "<¡Adiós!>"]),
        O(2, "Hvilken hilsen passer?\n\na) Klokka er ni om morgenen i Oslo. Du møter naboen, en eldre dame.\n\nb) Klokka er 13 i Sevilla. Du går inn i en butikk.\n\nc) Klokka er 13 i Mexico by. Du går inn i en butikk.\n\nd) Klokka er 23. Du skal legge deg.", "a) <Buenos días, señora.> b) <Buenos días.> I Spania er det ikke lunsj ennå. c) <Buenas tardes.> I Mexico går skillet rundt klokka tolv. d) <Buenas noches.>"),
        O(3, "Oversett til spansk. Husk tegnene foran.\n\na) Hei! Hvordan går det?\n\nb) Veldig bra, takk. Og du?\n\nc) Nei, takk.\n\nd) Unnskyld, frue.", "a) <¡Hola! ¿Qué tal?> b) <Muy bien, gracias. ¿Y tú?> c) <No, gracias.> d) <Perdón, señora.>"),
        O(4, "Her er det én feil på hver linje. Skriv riktig.\n\na) <Buenas días, señor García.>\n\nb) <Hola! Qué tal?>\n\nc) <– Gracias. – Por favor.>\n\nd) Amina sier: <Encantado, Lucía.>", "a) <Buenos días, señor García.> b) <¡Hola! ¿Qué tal?> Tegnene foran manglet. c) <– Gracias. – De nada.> d) <Encantada, Lucía.> Amina er jente. <Mucho gusto> går også."),
        W(5, "Skriv en samtale på seks linjer mellom to som møtes på gata, og som må skynde seg videre. Bruk minst åtte ord fra gloselistene. Les den høyt med to forskjellige stemmer.", "<– ¡Hola, Diego! ¿Qué tal? – Muy bien, gracias. ¿Y tú? – Regular. – Lo siento. – Gracias. Perdón, Diego. ¡Hasta luego! – Sí, hasta mañana. ¡Adiós!>")
      ]
    }, {
      navn: "Slik høres spansk ut", ferd: ["es8-lyder"], antall: 1, inn: [
        "Norsk skriver <hjem> og sier *jem*. Engelsk skriver *though*, *through* og *tough* og later som ingenting. Spansk er annerledes: Det uttales nesten alltid slik det skrives. Når du har lært reglene i denne delen, kan du lese alle spanske ord høyt, også dem du aldri har sett.".replace("<hjem>", "*hjem*"),
        "### Fem vokaler, og bare fem\n\nNorsk har ni vokaler, og de er lange og korte. Spansk har fem, og de låter likt hver gang.",
        { f: vokaler(), t: "De to siste er de vanskelige. Spansk o er norsk å, og spansk u er norsk o." },
        "De to siste må du øve på, for øyet vil lure deg. <No> uttales /nå/. <Uno> uttales /O-nå/, med o som i *sol* først og å som i *gått* til slutt. Si dem etter hverandre: <a, e, i, o, u>. Korte og tydelige, ikke dra dem ut.",
        "### Slik leser du uttalehjelpen\n\nUttalehjelpen i boka bruker norske bokstaver for spanske lyder. Den ser litt sprø ut, men den er til å stole på hvis du husker dette:",
        Tab([["Du ser", "Du sier"], ["å", "å som i *gått*. Det er den spanske o-en."], ["o", "o som i *sol*. Det er den spanske u-en."], ["kh", "ch i tysk *ach*: raspete, langt bak i halsen"], ["tsj", "som først i *cheese*"], ["nj", "som i *vinje*"], ["rr", "rullende r, flere slag med tungen"], ["w", "som i engelsk *we*"], ["k, g", "alltid harde, også foran e og i: /KE-så/, /gi-TA-rra/"], ["STORE", "trykket: den stavelsen som sies sterkest"]]),
        "Ordene under er delt i stavelser med strek. Du skal ikke stoppe ved strekene. /ma-NJA-na/ er ett ord, ikke tre.",
        "### Bokstavene som ikke er som på norsk\n\nDe fleste konsonantene er som du tror. Disse er det ikke:",
        Tab([["Skrives", "Høres ut som", "Eksempel"], ["h", "ingenting", "#hola# (hei)"], ["ñ", "nj", "#niño# (gutt)"], ["ll, y", "j", "#calle# (gate), #yo# (jeg)"], ["j", "ch i *ach*", "#rojo# (rød)"], ["ch", "tsj", "#noche# (natt)"], ["qu", "k", "#queso# (ost)"], ["v", "b", "#vino# (vin)"], ["z", "s eller th", "#zumo# (juice)"]]),
        "Legg merke til to par som ofte forveksles. Spansk **j** er *aldri* norsk j. Jonas heter altså noe annet på spansk enn han er vant til: #Jonas#. Og spansk **y** og **ll** er norsk j: <yo> er /JÅ/, ikke /yå/.",
        { f: tungen(), t: "Hvor tungen er. Den vanlige r-en er ett slag, den rullende er flere, og j lages langt bak." },
        "### R og rr\n\nEn enkel **r** midt i et ord er ett raskt slag med tungespissen bak fortennene, som i *bare* på østnorsk. **Rr**, og r først i ordet, er flere slag på rad. Forskjellen betyr noe: #pero# er «men», og #perro# er «hund». #Caro# er «dyr» (om pris), og #carro# er «bil» i Latin-Amerika.\n\nBruker du skarre-r på norsk, må du kanskje øve litt mer. Legg tungespissen løst bak fortennene, blås, og si *d-d-d* fort. Folk forstår deg uansett, så ikke vent med å snakke til r-en sitter.",
        "### C og g skifter lyd\n\nTo bokstaver ser på vokalen som kommer etter. Foran a, o og u er **c** en k og **g** en vanlig g. Foran e og i blir c en s-lyd og g den raspete lyden.",
        Tab([["", "foran a, o, u", "foran e, i"], ["c", "k: #casa# (hus)", "s eller th: #cine# (kino)"], ["g", "g: #gato# (katt)", "kh: #gente# (folk)"], ["gu", "", "g: #guitarra# (gitar)"]]),
        "I <gue> og <gui> er u-en stum. Den står der bare for å holde g-en hard. Det samme gjør u-en i <que> og <qui>.",
        "### S eller th?\n\nC foran e og i, og z, uttales på to måter. I det meste av Spania er de th som i engelsk *think*. I hele Latin-Amerika og deler av Sør-Spania er de s. Uttalehjelpen i boka skriver s, fordi det er det flest sier. Vil du snakke som i Madrid, bytter du ut s med th når det står c eller z. <Gracias> blir da *GRA-thias*. Begge deler er riktig. Bare velg én, og hold deg til den.",
        Note("I Buenos Aires høres ll og y ut som sj. Når Thiago sier <yo>, sier han *sjå*. I Karibia, i Colombia og i Mellom-Amerika er j mykere, nesten som norsk h. Og v og b er samme lyd overalt. Spanjoler som skriver fort, bommer på dem, akkurat som nordmenn bommer på *og* og *å*."),
        "### Hvor er trykket?\n\nHvert ord har én stavelse som sies sterkest. Tre regler forteller hvilken:\n\n1. Har ordet **aksent**, er trykket der: <café>, <música>, <adiós>.\n2. Slutter ordet på **vokal, n eller s**, er trykket på nest siste stavelse: <casa>, <amigo>, <tardes>.\n3. Slutter ordet på en **annen konsonant**, er trykket på siste stavelse: <señor>, <hotel>, <Madrid>.",
        { f: trykk(["ca-FÉ", "MÚ-si-ca", "a-DIÓS", "CA-sa", "a-MI-go", "TAR-des", "se-ÑOR", "ho-TEL", "ma-DRID"]), t: "Første rad: aksenten bestemmer. Andre rad: vokal, n eller s til slutt. Tredje rad: annen konsonant til slutt." },
        "Aksenten er altså ikke pynt. Den settes når ordet *bryter* regel 2 eller 3. <Adiós> slutter på s og skulle hatt trykket på *a-*, men det har det ikke. Derfor aksenten.",
        Eks("Du møter ordet <chocolate> for første gang. Hvordan sies det?", ["Bokstavene: <ch> er tsj, <c> foran o er k, og o er å.", "Stavelsene: cho-co-la-te. E-en til slutt skal høres!", "Trykket: ingen aksent, og ordet slutter på vokal. Regel 2 gir nest siste stavelse.", "Svaret er /tsjå-kå-LA-te/. Det betyr sjokolade, som du nok gjettet."]),
        Feil("Mange sier <chocolate> uten e til slutt, som på engelsk.", "På spansk er alle vokaler med. <Chocolate> har fire stavelser, <noche> har to og <gracias> slutter tydelig på -as. Ingenting svelges."),
        Regel("Fem vokaler: a, e, i, o (= å), u (= o). H er stum. Ñ er nj, ll og y er j, j er raspete, ch er tsj, qu er k. Trykk: aksenten først, ellers nest siste etter vokal, n og s, ellers siste."),
        Gjor("Ta opp deg selv på mobilen. Les: <casa, queso, niño, calle, noche, rojo, perro, pero, guitarra, gente>. Hør på øvingene for denne delen på Skolen, og hør så på opptaket ditt. Hvilken lyd er lengst unna? Øv på den ene i morgen.")
      ],
      oppg: [
        O(1, "Hvilken norsk lyd er det?\n\na) h i <hotel>\n\nb) ñ i <mañana>\n\nc) ll i <calle>\n\nd) u i <uno>\n\ne) o i <no>", "a) Ingen, h er stum. b) nj c) j (sj i Buenos Aires) d) o som i *sol* e) å som i *gått*"),
        O(2, "Les høyt, og skriv ordet slik det skrives på spansk.\n\na) /KE-så/\n\nb) /NÅ-tsje/\n\nc) /RRÅ-khå/\n\nd) /JÅ/\n\ne) /ma-NJA-na/", "a) <queso> b) <noche> c) <rojo> d) <yo> e) <mañana>"),
        O(3, "Hvilken regel (1, 2 eller 3) bestemmer trykket, og hvilken stavelse er det?\n\na) <Lucía>\n\nb) <Carmen>\n\nc) <color> (farge)\n\nd) <limón> (sitron)\n\ne) <rojo>", "a) Regel 1: lu-CÍ-a. b) Regel 2, for ordet slutter på n: CAR-men. c) Regel 3: co-LOR. d) Regel 1: li-MÓN. e) Regel 2: RO-jo."),
        Sorter(4, "Hvordan høres c-en ut? Sorter ordene.", { "Som k": ["casa", "color", "Camila"], "Som s eller th": ["cine", "gracias", "Lucía"] }),
        O(5, "Ordene under har du ikke sett før. Skriv uttalen med norske bokstaver, slik boka gjør, og sett den sterke stavelsen med store bokstaver.\n\na) <jirafa>\n\nb) <hipopótamo>\n\nc) <llave>\n\nd) <guerra>\n\ne) <España>\n\nf) <ciudad>", "a) /khi-RA-fa/ (sjiraff) b) /i-på-PÅ-ta-må/ (flodhest) c) /JA-be/ (nøkkel) d) /GE-rra/ (krig) e) /es-PA-nja/ (Spania) f) /sio-DAD/ (by). Har du delt i andre stavelser, gjør det ikke noe, så lenge lydene og trykket er riktige.")
      ]
    }, {
      navn: "Alfabetet og aksentene", ferd: ["es8-alfabet"], antall: 1, inn: [
        "«Navn?» sier dama i resepsjonen. «Jonas», sier Jonas. Hun skriver *Honas*, for det var det hun ville sagt. Da må du kunne stave.",
        "Det spanske alfabetet har **27 bokstaver**: de 26 fra engelsk, og <ñ>, som står rett etter n. Æ, ø og å finnes ikke. Hver bokstav har et navn, slik *h* heter *hå* på norsk:",
        Tab([["", "Navn", "", "Navn", "", "Navn"], ["a", "a", "j", "jota", "r", "erre"], ["b", "be", "k", "ka", "s", "ese"], ["c", "ce", "l", "ele", "t", "te"], ["d", "de", "m", "eme", "u", "u"], ["e", "e", "n", "ene", "v", "uve"], ["f", "efe", "ñ", "eñe", "w", "uve doble"], ["g", "ge", "o", "o", "x", "equis"], ["h", "hache", "p", "pe", "y", "ye"], ["i", "i", "q", "cu", "z", "zeta"]], "Bokstavene og navnene deres. Uttalen følger reglene i 1B."),
        "Les navnene høyt med reglene du nettopp lærte. <Hache> er #hache#, for h-en er stum også i sitt eget navn. <Jota> er #jota#, <eñe> er #eñe#, <equis> er #equis# og <zeta> er #zeta#.",
        "Noen bokstaver har flere navn. V heter <uve> i Spania og ofte <ve corta> (kort v) i Latin-Amerika. Y heter <ye>, men mange sier <i griega>, som betyr gresk i. Alle blir forstått.",
        "### To setninger å kunne\n\nDen som spør, sier <¿Cómo se escribe?> Det betyr «hvordan skrives det?» Den som svarer, sier bokstavene og <con acento> når det er en aksent.",
        Glo("Å stave", "¿cómo? = hvordan?; ¿cómo se escribe? = hvordan skrives det?; con = med; con acento = med aksent; el nombre = navn (fornavn); el apellido = etternavn; la letra = bokstav"),
        Dia(`Recepcionista: Buenas tardes. ¿Nombre, por favor? = God ettermiddag. Navn, takk?
          Lucía: Lucía Romero.
          Recepcionista: ¿Cómo se escribe «Lucía»? = Hvordan skrives «Lucía»?
          Lucía: Ele, u, ce, i con acento, a. = L, u, c, i med aksent, a.
          Recepcionista: Muchas gracias. = Tusen takk.`, "<Recepcionista> er en som jobber i resepsjonen."),
        "### Aksenten kan skille to ord\n\nBare vokalene kan ha aksent: á, é, í, ó, ú. Oftest viser den trykket, som i <Lucía>. Men noen små ord er helt like bortsett fra aksenten, og da skiller den betydningen:",
        Tab([["Med aksent", "Uten aksent"], ["<tú> = du", "<tu> = din, ditt"], ["<sí> = ja", "<si> = hvis"], ["<él> = han", "<el> = den bestemte artikkelen: <el gato>, katten"]]),
        "De uttales likt. Men i skrift er <sí> og <si> like forskjellige som *ja* og *hvis*. Skriver du <Si, gracias>, har du skrevet «hvis, takk». Folk skjønner det nok, men de smiler litt.",
        "Spørreordene har også alltid aksent: <qué>, <cómo>, <dónde> (hvor). Du ser dem hele tiden fra nå av.",
        "### Å skrive tegnene\n\nPå mobilen holder du på vokalen til aksentene kommer fram. Hold på n for ñ, og på ? og ! for ¿ og ¡. Legg gjerne til spansk tastatur i innstillingene, så får du også riktige ordforslag.\n\nFor hånd er aksenten en kort strek som skrår oppover mot høyre: *é*, ikke *è*. Streken over ñ er en liten bølge. Den heter <tilde>.",
        Eks("Stav <Muñoz>, et vanlig spansk etternavn.", ["M er <eme>, u er <u>, ñ er <eñe>, o er <o> og z er <zeta>.", "<Eme, u, eñe, o, zeta.>", "Trykket? Z er en konsonant som ikke er n eller s. Regel 3: siste stavelse, /mo-NJÅS/."]),
        Feil("Mange hopper over prikkene og strekene fordi «det er jo det samme».", "Det er det ikke. <Año> er år. <Ano> er endetarmsåpning. Forskjellen mellom «jeg er tretten år» og noe helt annet er én liten bølge. Skriv den."),
        Note("Navn på spansk har to etternavn: først fars, så mors. Lucía heter Lucía Romero Vega i passet. Moren hennes heter fortsatt Vega, for ingen bytter etternavn når de gifter seg. I Spania kan foreldrene nå velge at mors navn skal stå først."),
        Regel("27 bokstaver, og ñ er en av dem. <¿Cómo se escribe?> spør om staving. Aksent på á, é, í, ó, ú viser trykket, og skiller <tú> fra <tu>, <sí> fra <si> og <él> fra <el>."),
        Gjor("Stav navnet ditt på spansk, uten å se på tabellen. Så etternavnet, og gata du bor i. Har du æ, ø eller å i navnet, sier du hva du bruker i stedet, for eksempel <o> for ø. Ta tiden. Under ti sekunder på fornavnet er bra.")
      ],
      oppg: [
        O(1, "Hvilke navn er stavet her?\n\na) <hache, u, ge, o>\n\nb) <ce, a, ere, ele, o, ese>\n\nc) <eme, a, te, e, o>\n\nd) <a, ene, a>".replace("ere", "erre"), "a) Hugo b) Carlos c) Mateo d) Ana"),
        O(2, "Stav på spansk, med navnene på bokstavene.\n\na) <Jonas>\n\nb) <Amina>\n\nc) <Oslo>\n\nd) <Thiago>", "a) <jota, o, ene, a, ese> b) <a, eme, i, ene, a> c) <o, ese, ele, o> d) <te, hache, i, a, ge, o>"),
        O(3, "Velg riktig ord.\n\na) <¿Y (tú / tu)?>\n\nb) <(Sí / Si), gracias.>\n\nc) <(Él / El) gato> (katten)\n\nd) Hva betyr <él>?", "a) <tú> b) <Sí> c) <El> d) han"),
        O(4, "Sett aksenten der den mangler, og bruk reglene for trykk. Uttalen står etter.\n\na) <cafe> /ka-FE/\n\nb) <adios> /a-DIÅS/\n\nc) <America> /a-ME-ri-ka/\n\nd) <Mexico> /ME-khi-kå/", "a) <café> b) <adiós> c) <América> d) <México>"),
        O(5, "Skriv fem linjer der en resepsjonist spør om navn og staving, og en gjest svarer. Gjesten heter Begoña Ruiz.", "For eksempel: <– Buenos días. ¿Nombre, por favor? – Begoña Ruiz. – ¿Cómo se escribe «Begoña»? – Be, e, ge, o, eñe, a. – Muchas gracias, señora.>")
      ]
    }, {
      navn: "Hvem er du?", ferd: ["es8-navn"], antall: 1, inn: [
        "Fire setninger er nok til å presentere seg. Lær dem utenat først, som et telefonnummer. Hvorfor verbene ser slik ut, kommer i kapittel 6.",
        Tab([["Spansk", "Uttale", "Norsk"], ["<Me llamo Jonas.>", "me JA-må …", "Jeg heter Jonas."], ["<Soy de Noruega.>", "SÅI de nå-RWE-ga", "Jeg er fra Norge."], ["<Vivo en Oslo.>", "BI-bå en ÅS-lå", "Jeg bor i Oslo."], ["<Tengo trece años.>", "TEN-gå TRE-se A-njås", "Jeg er tretten år."]]),
        "<Me llamo> betyr ordrett «jeg kaller meg». Spansk har ikke noe eget verb for *å hete*.",
        "Ser du hva som mangler? Ordet **jeg**. Det finnes, det heter <yo>, men spansk sløyfer det nesten alltid. Endelsen på verbet forteller hvem det er. <Vivo> med -o kan bare bety *jeg* bor.",
        "### Du *har* år\n\nPå norsk og engelsk **er** man tretten år. På spansk **har** man dem: <Tengo trece años>, «jeg har tretten år». Tallene til femten trenger du allerede nå, hvis du skal si alderen til deg selv og vennene dine:",
        Glo("Alder", "uno = en, ett; dos = to; tres = tre; diez = ti; once = elleve; doce = tolv; trece = tretten; catorce = fjorten; quince = femten; dieciséis = seksten; tengo … años = jeg er … år"),
        Feil("Mange skriver <Soy trece años>, fordi det heter «jeg *er* tretten år».", "<Tengo trece años.> Setningen med <soy> betyr noe i retning av «jeg er identisk med tretten år», og det er det ingen som er."),
        "### Spørsmålene\n\nSpør du en venn, får verbet **-s** til slutt. Det er det sikreste kjennetegnet på *du* på spansk.",
        Dia(`Amina: ¿Cómo te llamas? = Hva heter du?
          Camila: Me llamo Camila. = Jeg heter Camila.
          Amina: ¿De dónde eres? = Hvor er du fra?
          Camila: Soy de Colombia. = Jeg er fra Colombia.
          Amina: ¿Dónde vives? = Hvor bor du?
          Camila: Vivo en Bogotá. = Jeg bor i Bogotá.
          Amina: ¿Cuántos años tienes? = Hvor gammel er du?
          Camila: Tengo trece años. ¿Y tú? = Jeg er tretten år. Og du?`),
        "<¿Cómo te llamas?> er ordrett «hvordan kaller du deg?» <¿De dónde?> er «fra hvor?», og <de> må stå først. På norsk kan *fra* henge igjen til slutt. Det kan det aldri på spansk.",
        "### Deg selv, en venn, en annen\n\nHer er de fire uttrykkene for *jeg*, *du* og *han/hun*. Skriv av tabellen for hånd. Den skal du bruke hele året.",
        Tab([["", "jeg", "du", "han, hun"], ["hete", "<me llamo>", "<te llamas>", "<se llama>"], ["være fra", "<soy de>", "<eres de>", "<es de>"], ["bo i", "<vivo en>", "<vives en>", "<vive en>"], ["være … år", "<tengo>", "<tienes>", "<tiene>"]]),
        Glo("Å presentere seg", "me llamo = jeg heter; te llamas = du heter; se llama = han eller hun heter; soy = jeg er; eres = du er; es = han, hun eller det er; vivo = jeg bor; vives = du bor; vive = han eller hun bor; tengo = jeg har; tienes = du har; tiene = han eller hun har; de = fra, av; en = i, på; ¿dónde? = hvor?; ¿de dónde? = hvor fra?; ¿cuántos? = hvor mange?; Noruega = Norge"),
        Les("Los cuatro amigos", `Hola, me llamo Lucía Romero. Tengo trece años y soy de España. Vivo en Sevilla. || Hei, jeg heter Lucía Romero. Jeg er tretten år og er fra Spania. Jeg bor i Sevilla.

          Yo me llamo Mateo Hernández. Soy de México y vivo en la Ciudad de México con mi madre y mi abuela. || Jeg heter Mateo Hernández. Jeg er fra Mexico og bor i Mexico by med moren min og mormoren min.

          Me llamo Camila Rojas, soy de Colombia y vivo en Bogotá. Tengo un hermano: se llama Andrés. || Jeg heter Camila Rojas, jeg er fra Colombia og bor i Bogotá. Jeg har en bror. Han heter Andrés.

          ¿Qué tal? Soy Thiago Ferreyra, de Buenos Aires. Tengo trece años. ¿Y vos? || Hvordan går det? Jeg er Thiago Ferreyra, fra Buenos Aires. Jeg er tretten år. Og du?`, { f: `<div style="display:flex;gap:.8em;justify-content:center;max-width:26em;margin:0 auto">${["Lucía", "Mateo", "Camila", "Thiago"].map(n => `<div style="flex:1;max-width:5.6em">${F.esFolk(n, { b: 90 })}</div>`).join("")}</div>` }),
        "Mateo skrev <yo> foran <me llamo>. Han gjør det for å få kontrasten: *jeg*, derimot, heter Mateo. Når <yo> er med, er det trykk på det.",
        "### Tú, usted og vos\n\nThiago spurte <¿Y vos?>, ikke <¿Y tú?> I Argentina, og flere andre steder i Latin-Amerika, sier venner <vos> til hverandre. Du trenger bare å kjenne det igjen. Til en voksen du ikke kjenner, sier du <usted> /os-TED/. Det er høflig, og verbet får da samme form som ved *han* og *hun*: <¿De dónde es usted?> På norsk hadde vi *De* en gang. På spansk er det i full bruk.",
        Regel("<Me llamo …> <Soy de …> <Vivo en …> <Tengo … años.> Spør: <¿Cómo te llamas?> <¿De dónde eres?> <¿Dónde vives?> <¿Cuántos años tienes?> -s er *du*. Og du **har** år."),
        Gjor("Skriv de fire setningene om deg selv. Les dem til du kan dem uten å se. Så gjør du det vanskelige: Si dem mens du gjør noe annet, for eksempel pusser sko. Sitter de da, sitter de.")
      ],
      oppg: [
        Par(1, "Koble spørsmål og svar.", [["<¿Cómo te llamas?>", "<Me llamo Hugo.>"], ["<¿De dónde eres?>", "<Soy de España.>"], ["<¿Dónde vives?>", "<Vivo en Sevilla.>"], ["<¿Cuántos años tienes?>", "<Tengo diez años.>"]]),
        O(2, "Skriv om, så setningen handler om Lucía i stedet for deg.\n\na) <Me llamo Lucía.>\n\nb) <Soy de España.>\n\nc) <Vivo en Sevilla.>\n\nd) <Tengo trece años.>", "a) <Se llama Lucía.> b) <Es de España.> c) <Vive en Sevilla.> d) <Tiene trece años.>"),
        O(3, "Oversett til spansk.\n\na) Jeg heter Amina, og jeg er fra Norge.\n\nb) Hvor bor du?\n\nc) Camila er tretten år.\n\nd) Hvor er Thiago fra?", "a) <Me llamo Amina y soy de Noruega.> b) <¿Dónde vives?> c) <Camila tiene trece años.> d) <¿De dónde es Thiago?>"),
        O(4, "Rett feilene.\n\na) <Soy catorce años.>\n\nb) <¿Dónde eres de?>\n\nc) <Se llamo Mateo.>\n\nd) <Tú vive en Bogotá.>", "a) <Tengo catorce años.> b) <¿De dónde eres?> c) <Se llama Mateo> (han), eller <Me llamo Mateo> (jeg). d) <Tú vives en Bogotá> (du), eller <Vive en Bogotá> (han eller hun)."),
        W(5, "Skriv den første meldingen din til en av de fire. Hils, fortell hvem du er med fire setninger, still to spørsmål og ta farvel.", "<¡Hola, Camila! ¿Qué tal? Me llamo Erik. Tengo catorce años. Soy de Noruega y vivo en Bergen. ¿Tienes un hermano? ¿Cuántos años tiene? ¡Hasta luego!> (<un hermano> = en bror)")
      ]
    }, {
      navn: "Si det høyt", ferd: ["es8-snakk"], antall: 0, inn: [
        "Ingen har lært å svømme av en bok om svømming. Boka er på papir, så her må du gjøre arbeidet selv, og det gjøres med munnen. Det du trenger, er en mobil med opptaker og et sted der ingen hører deg.",
        "### Fire trinn\n\nBruk denne metoden på alle dialogene i boka:\n\n1. **Les stille**, og se på det norske. Vet du hva hver setning betyr?\n2. **Les høyt og sakte.** Bruk uttalehjelpen. Stopp ved ordene du snubler i, og si dem tre ganger.\n3. **Les høyt i vanlig fart**, minst tre ganger på rad.\n4. **Se bort**, og si setningen uten å lese. Snur du arket for tidlig, går du tilbake til trinn 3.",
        "Vil du høre en ordentlig stemme, finner du dialogene og setningene i øvingene på Skolen. Der kan du høre, si det samme og sammenligne.",
        "### Flyten: ordene henger sammen\n\nSpanjoler tar ikke pause mellom ordene. Når ett ord slutter på en vokal og det neste begynner på en, glir de sammen til ett. <Vivo en Oslo> blir /BI-bå-en-ÅS-lå/. Slik blir det også når en konsonant møter en vokal: <¿Cuántos años?> høres ut som *KWAN-tå-SA-njås*.",
        { f: setning([[["vivo", FAG], ["en", FAG], ["Oslo", FAG]], [["cuántos", TERRA], ["años", TERRA], ["tienes", TERRA]]], { alt: "To setninger med ordene som klosser: vivo en Oslo, og cuántos años tienes. Ordene sies uten pause." }), t: "På papir er det tre ord. I munnen er det ett langt." },
        "Rytmen er jevn, nesten som en symaskin. På norsk drar vi ut den sterke stavelsen og svelger resten. På spansk får alle stavelsene omtrent like lang tid. Klapp jevnt mens du sier <ma-ña-na>, <gra-cias>, <bue-nas-tar-des>.",
        "### Spørsmålet ligger i stemmen\n\nPå norsk hører du at noe er et spørsmål fordi ordene bytter plass: *Du bor i Sevilla* blir *Bor du i Sevilla?* På spansk kan ordene stå akkurat likt. Forskjellen er tegnene i skrift, og stemmen i tale:",
        Tab([["Skrift", "Stemmen", "Norsk"], ["<Vives en Sevilla.>", "går ned", "Du bor i Sevilla."], ["<¿Vives en Sevilla?>", "går tydelig opp", "Bor du i Sevilla?"], ["<¿Dónde vives?>", "går oftest ned", "Hvor bor du?"]]),
        "Kan man svare ja eller nei, går stemmen opp til slutt. Begynner spørsmålet med et spørreord, som <¿Dónde?>, går den oftest ned, for spørreordet har alt sagt at det er et spørsmål.",
        "### Tekst å lære utenat\n\nVelg én rolle, og lær den så godt at du kan den i morgen tidlig. Det er ti linjer. Skuespillere klarer mer.",
        Dia(`Jonas: Hola. ¿Hablas español? = Hei. Snakker du spansk?
          Lucía: Sí, soy de España. ¿Y tú? = Ja, jeg er fra Spania. Og du?
          Jonas: Soy de Noruega. Me llamo Jonas. = Jeg er fra Norge. Jeg heter Jonas.
          Lucía: ¿Cómo se escribe? = Hvordan skrives det?
          Jonas: Jota, o, ene, a, ese. = J, o, n, a, s.
          Lucía: ¡Ah, Jonas! Encantada. Yo me llamo Lucía. = Å, Jonas! Hyggelig å møte deg. Jeg heter Lucía.
          Jonas: Mucho gusto. ¿Vives en Madrid? = Hyggelig. Bor du i Madrid?
          Lucía: No, vivo en Sevilla. ¿Cuántos años tienes? = Nei, jeg bor i Sevilla. Hvor gammel er du?
          Jonas: Tengo trece años. = Jeg er tretten år.
          Lucía: Yo también. ¡Hasta luego, Jonas! = Jeg også. Vi ses, Jonas!`),
        "To nye biter: #¿Hablas español?# betyr «snakker du spansk?», og #yo también# betyr «jeg også».",
        "### Når du står fast\n\nI en ekte samtale kommer det alltid noe du ikke skjønner. Da er det tre setninger som er verdt mer enn hundre gloser:",
        Glo("Redningssetninger", "no entiendo = jeg forstår ikke; más despacio, por favor = saktere, takk; ¿cómo se dice …? = hvordan sier man …?; no sé = jeg vet ikke; un momento = et øyeblikk; también = også; hablas = du snakker; español = spansk"),
        "Bruk dem. Den som sier <más despacio, por favor>, får en samtale. Den som nikker, får en lang historie om noe han ikke forstår.",
        Feil("Mange venter med å snakke til de kan det skikkelig.", "Rekkefølgen er omvendt. Du blir trygg *av* å snakke, også når det er feil. Lag en avtale med deg selv: Ingen spansk setning i boka leses uten lyd."),
        To("Spill samtalen over. Bytt roller. Så spiller dere den en gang til, men nå er dere dere selv, med egne navn, steder og aldre. Er du alene, spiller du begge, og snur hodet når du bytter rolle. Ta det opp."),
        Regel("Les stille, sakte, fort og uten å se. La ordene henge sammen. Stemmen går opp når man kan svare ja eller nei. Står du fast: <No entiendo. Más despacio, por favor.>")
      ],
      oppg: [
        O(1, "Les høyt tre ganger, og fortere for hver gang. Hva betyr setningene?\n\na) <Hola, ¿qué tal?>\n\nb) <Vivo en Noruega.>\n\nc) <Muchas gracias, señora.>", "a) Hei, hvordan går det? b) Jeg bor i Norge. c) Tusen takk, frue. Sjekk opptaket: Er h-en stum i <hola>? Høres e-en i <en>?"),
        O(2, "Si setningen to ganger, først som påstand og så som spørsmål. Hva betyr de?\n\na) <Tienes un hermano.>\n\nb) <Vives en Bogotá.>\n\nc) <Se llama Carmen.>", "a) Du har en bror. / Har du en bror? b) Du bor i Bogotá. / Bor du i Bogotá? c) Hun heter Carmen. / Heter hun Carmen? Stemmen går opp til slutt når det er et spørsmål."),
        O(3, "Svar høyt på spansk uten å skrive først. Ta deg selv opp, og hør om noen ville forstått deg.\n\na) <¿Cómo te llamas?>\n\nb) <¿Cómo se escribe?>\n\nc) <¿De dónde eres?>\n\nd) <¿Cuántos años tienes?>", "For eksempel: a) <Me llamo Ida.> b) <I, de, a.> c) <Soy de Noruega.> d) <Tengo trece años.>"),
        O(4, "Du snakker med noen som sier en lang setning du ikke forstår. Hva sier du? Si tre forskjellige ting høyt, og skriv dem etterpå.", "For eksempel: <Perdón, no entiendo.> <Más despacio, por favor.> <¿Cómo se escribe?>"),
        O(5, "Lær teksten til Lucía utenat, og si den mens en annen leser Jonas, eller mens du spiller av ditt eget opptak av Jonas. Etterpå skriver du ned replikkene hennes uten å se. Hvor mange av de fem ble helt riktige, med tegn og aksenter?", "Replikkene står i dialogen «Tekst å lære utenat». Se spesielt etter: ¿ foran spørsmålene, ¡ foran utropene, og aksent i <Sí>, <¿Y tú?>, <¿Cómo?>, <¿Cuántos?>, <Lucía> og <también>.")
      ]
    }],
    samf: Kan("Dette kan jeg nå", "Prøv hver linje høyt før du setter kryss. Klarer du den ikke, står sidetallet for delen i innholdslista.", ["Jeg kan hilse på en venn og på en voksen, og jeg vet når <buenos días> blir til <buenas tardes>.", "Jeg kan lese et spansk ord jeg aldri har sett, og legge trykket riktig.", "Jeg kan stave fornavnet mitt på spansk.", "Jeg kan fortelle hvem jeg er, hvor jeg er fra, hvor jeg bor og hvor gammel jeg er.", "Jeg kan spørre en annen om det samme.", "Jeg kan si fra når jeg ikke forstår, på spansk."]),
    sam: ["Spansk uttales slik det skrives. Fem vokaler, stum h, nj for ñ, j for ll og y, raspete lyd for j.", "Trykket følger tre regler, og aksenten viser unntakene.", "<Me llamo>, <soy de>, <vivo en>, <tengo … años>. Pronomenet sløyfes.", "Spørsmål og utrop har tegn foran og bak: ¿ ? ¡ !", "**Arket:** Du kan lese hele lista på baksiden nå. Spørsmålet står: Hvorfor skrev Esperanza den? Hun var ikke den som trengte den."]
  }]);
}];
