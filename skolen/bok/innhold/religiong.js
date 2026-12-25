/* Religion og etikk VG3, kapittel 7: Medier og populærkultur. Hode og tegnehjelpere står i religion.js.
   Muhammed skal aldri avbildes, heller ikke i omtalen av karikaturstriden. */
{
const K = BOKER["religion"].K, { I, LYS, FA, st, re, ci, te, tl, pil, klipp, flytt } = K;
// To forsider om det samme møtet
const forsider = () => { const side = (x, tit, ing, bilde) => re(x, 4, 308, 332, "#fffdf8", 3, 2.2) + te(x + 154, 34, "Holmvær Tidende", { s: 21, v: 800 }) + st(`M${x + 14} 46H${x + 294}M${x + 14} 50H${x + 294}`, "none", 1.4) + tit.map((l, i) => te(x + 16, 84 + i * 31, l, { s: 27, v: 800, a: "start" })).join("") + klipp(`<rect x="${x + 16}" y="128" width="276" height="112"/>`, bilde(x + 16, 128)) + re(x + 16, 128, 276, 112, "none", 0, 1.8) + ing.map((l, i) => te(x + 16, 268 + i * 24, l, { s: 17.5, v: 500, a: "start" })).join("");
  const kort = (x, y) => re(x, y, 276, 112, "#6d5a48", 0, 0) + `<g transform="rotate(-6 ${x + 138} ${y + 56})">` + re(x + 50, y + 22, 176, 70, "#fffdf8", 2, 1.8) + te(x + 66, y + 48, "25. desember", { s: 18, a: "start", v: 700 }) + te(x + 66, y + 76, "Jesus blir født.", { s: 18, a: "start", v: 500 }) + st(`M${x + 60} ${y + 71}L${x + 204} ${y + 67}`, "none", 4, FA.rod) + "</g>";
  const bord = (x, y) => re(x, y, 276, 112, "#e6dcc6", 0, 0) + [[34, FA.bla], [76, FA.gul], [118, FA.gronn], [160, FA.lilla], [202, FA.graa], [244, "#fffdf8"]].map(([d, f], i) => i < 5 ? ci(x + d, y + 34, 11, ["#e9c6a4", "#c99a70", "#e9c6a4", "#a97750", "#e9c6a4"][i], 1.5) + st(`M${x + d - 15} ${y + 76}V${y + 60}q15 -20 30 0V${y + 76}Z`, f, 1.6) : st(`M${x + d - 11} ${y + 76}V${y + 40}H${x + d + 11}V${y + 76}`, "none", 2.4, "#7a5a3a")).join("") + re(x + 8, y + 72, 260, 14, "#a9825c", 2, 1.8) + [50, 96, 140, 186, 222].map(d => re(x + d, y + 64, 18, 8, "#fffdf8", 1, 1.2)).join("");
  return F.svg(640, 340, side(4, ["Strøk ut Jesus", "fra kalenderen"], ["Folk raser mot det hemmelige", "utvalget. – En skam, sier en kilde."], kort) + side(328, ["Strever med å få", "med hele bygda"], ["Seks kvelder, ni linjer. – Alle skal", "kunne nikke, sier Ragnhild Falck."], bord), { alt: "To utgaver av den samme avisforsiden. A: «Strøk ut Jesus fra kalenderen», med bilde av et kort der setningen «Jesus blir født» er strøket med rødt. B: «Strever med å få med hele bygda», med bilde av fem personer rundt et bord og en tom stol.", maks: 640 }); };
// Tre kunstformer: ikon, mandala og stjernemønster
const kunst = () => { const pol = (cx, cy, r, n, v0 = 0) => Array.from({ length: n }, (_, i) => { const v = v0 + i * 2 * Math.PI / n; return [cx + r * Math.cos(v), cy + r * Math.sin(v)]; }), P = L => "M" + L.map(p => p.map(z => z.toFixed(1)).join(" ")).join("L") + "Z";
  const ikon = re(14, 10, 180, 210, "#8a5a2c", 4, 2.4) + re(28, 24, 152, 182, "#e3b341", 2, 2) + ci(104, 82, 36, "#f2d27a", 2) + st("M56 206V150q4 -44 32 -56q0 -40 16 -40t16 40q28 12 32 56V206Z", "#7a2f3a", 2.2) + st("M90 84q14 -30 28 0q2 32 -14 32t-14 -32Z", "#d9a877", 1.8) + st("M90 86q14 -20 28 0", "none", 2, "#5a1f2a") + ci(97, 88, 1.8, I, 0) + ci(111, 88, 1.8, I, 0) + st("M104 90v9M99 106q5 3 10 0", "none", 1.5) + ci(124, 142, 18, "#f2d27a", 1.8) + ci(124, 142, 10, "#d9a877", 1.6) + ci(121, 141, 1.4, I, 0) + ci(127, 141, 1.4, I, 0) + st("M112 154q12 8 24 0l8 40h-44Z", "#e8dcc0", 1.8) + st("M76 158q22 34 50 26", "none", 3, "#d9a877");
  const mx = 320, my = 115, mandala = ci(mx, my, 104, "#c8543a", 2.2) + pol(mx, my, 84, 16).map(([x, y]) => ci(x, y, 13, "#f0b94a", 1.5)).join("") + ci(mx, my, 72, "#2f6fb0", 2) + pol(mx, my, 54, 8).map(([x, y], i) => `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="17" ry="9" transform="rotate(${i * 45} ${x.toFixed(1)} ${y.toFixed(1)})" fill="#f7efe0" stroke="${I}" stroke-width="1.5"/>`).join("") + st(P(pol(mx, my, 40, 4, Math.PI / 4)), "#4f9a63", 2) + st(P(pol(mx, my, 27, 4, 0)), "#f0b94a", 1.8) + ci(mx, my, 11, "#c8543a", 1.8);
  let sj = re(446, 10, 180, 210, "#f4ead2", 4, 2.4); const cel = (x, y) => st(P(pol(x, y, 30, 8).flatMap((p, i) => [p, pol(x, y, 23, 8, Math.PI / 8)[i]])), "#2f7f8f", 1.8) + st(P(pol(x, y, 13, 8, Math.PI / 8)), "#f0c558", 1.6);
  sj += klipp('<rect x="452" y="16" width="168" height="198"/>', [0, 1, 2].flatMap(i => [0, 1, 2, 3].map(j => cel(476 + i * 60, 25 + j * 60) + (i < 2 && j < 3 ? st(P(pol(506 + i * 60, 55 + j * 60, 17, 4, 0)), "#b0453a", 1.6) : ""))).join(""));
  const u = (x, a, b) => te(x, 248, a, { s: 19, v: 800 }) + te(x, 272, b, { s: 17, v: 500 });
  return F.svg(640, 284, ikon + mandala + sj + u(104, "Ikon", "vindu mot det hellige") + u(320, "Mandala", "kart mot sentrum") + u(536, "Stjernemønster", "orden uten bilder"), { alt: "Tre kunstverk. Ikon: Maria med barnet på gullbunn. Mandala: sirkler, kronblader og kvadrater rundt et sentrum. Stjernemønster: åttetakkede stjerner som gjentar seg.", maks: 640 }); };

BOKER["religion"].mer = [...(BOKER["religion"].mer || []), () => [
/* ==================== 7 MEDIER OG POPULÆRKULTUR ==================== */
{
  navn: "Medier og populærkultur",
  f: K.blad(7, "13. oktober", 5, 4, ["Star Wars-dagen"], K.bilder.medier(), "To barn fekter med lysende stenger på kaia i Holmvær."),
  laer: ["Analysere hvordan en mediesak om religion er vinklet, med bevis fra ord og bilder", "Forklare hva algoritmer og medialisering gjør med bildet av religion", "Kjenne igjen religiøse mønstre i film og spill, og si hvor grensen for tolkningen går", "Drøfte bruk av andres hellige symboler"],
  inn: [
    `Tirsdag 13. oktober klokka ti på seks om morgenen setter Yusuf inn det tredje brettet med boller. Telefonen hans rister seg over benken og ned på gulvet.

    Noen har tatt et bilde gjennom vinduet på biblioteket. Det viser tavla. På tavla henger alle utkastene, også de strøkne, og ett av dem er Ragnhilds aller første. *Jesus blir født*, står det. Med rød strek over.

    Seks kvelders arbeid får plass på en forside. Det går bare ikke an å se hva slags arbeid det var.`
  ],
  del: [
  /* ---------- 7A ---------- */
  { navn: "Strøk ut Jesus", ferd: ["re-medier"], km: "KM1906", antall: [1, 1, 1, 1, 0], inn: [
    `Til venstre er den forsiden Holmvær Tidende fikk. Til høyre er en den kunne ha fått. Ida har laget den på jobben, i lunsjen, av rent raseri.`,
    { f: forsider(), t: "Forside A og B. Alt på begge er sant, unntatt kanskje ordet «hemmelige»." },
    `Ingen løy. Setningen *ble* strøket. Slik er det ofte med mediesaker om religion. Feilen ligger sjelden i en opplysning og oftere i hva den får lov til å bety.

    **Innramming** er å velge hva saken *handler om*. Mediene har noen rammer som ligger klare i skuffen: *konflikt* (hvem er mot hvem?), *menneske* (én persons historie), *kunnskap* (hva betyr dette?), *det eksotiske* (så fremmed!) og *løsning* (hva virker?). Nyheter trekkes mot det som er uvanlig, synlig og sint. Religion er mest det motsatte: en kvinne som ber før hun legger seg, tretti konfirmanter som kjeder seg, en baker som faster og ikke sier noe om det.

    Hvordan en gruppe blir framstilt, og *hvem som får framstille den*, kalles **representasjon**. Kjenner du ingen hinduer, er det mediene som har laget hinduene i hodet ditt.

    ### Slik gikk dagen`,
    { f: K.tidslinje([["Kl. 6", ["Lokalavisa: «Strøk ut Jesus fra", "kalenderen»"], "gul"], ["Kl. 8.30", ["En nettavis i sør: «Kommune fjerner jul", "fra kalender»"], "gul"], ["Kl. 11", ["En konto med 90 000 følgere: «Kommune", "forbyr Jesus»"], "oransje"], ["Kl. 14", ["I kommentarfeltet: «Dette er det", "muslimene som har krevd»"], "rod"], ["Kl. 17", ["Yusuf har 63 meldinger. En journalist spør", "hva han har imot jul"], "rod"]]), t: "Fra sant til usant på elleve timer. Hvert ledd skjerpet saken bare litt. (Laget for boka.)" },
    `Yusuf selger tre tusen pepperkakehjerter hvert år. Han har ingenting imot jul.

    Legg merke til hva som skjedde klokka to. Ingen kilde hadde nevnt muslimer. Leserne fylte inn skurken selv, fra en ramme de kjente fra før. Klokka fem fikk Yusuf spørsmålet, og Ragnhild ble ikke oppringt i det hele tatt.

    **Algoritmer** er reglene som avgjør hva du får se på en nettjeneste. De løfter det folk reagerer på, og sinne er en rask reaksjon. Ser du én video med en rasende predikant, får du flere. Da kan du havne i et **ekkokammer**, der alle er enige med deg, eller i det motsatte: et rom der du bare møter de verste av motstanderne dine. Begge deler gir et skjevt kart.

    Bilder kan også være laget av en maskin. I mars 2023 gikk et bilde av pave Frans i hvit dunjakke verden rundt. Jakken fantes ikke.

    ### Religion er også avsender
    Reformasjonen hadde ikke gått så fort uten trykkpressen. Senere kom radiogudstjenester, tv-predikanter, bønneapper og imamer på nett. At religion formes av medienes måte å arbeide på, kalles **medialisering**. En preken på 20 minutter blir til 40 sekunder. Autoriteten flytter seg fra den som har studert lengst, til den som er tydeligst i kamera. Prosten fra 1868 ville ha kjent igjen problemet.

    ### Tolv tegninger
    30. september 2005 trykte den danske avisen Jyllands-Posten tolv tegninger under tittelen «Muhammeds ansigt». I januar 2006 ble de gjengitt i Norge. I ukene etter ble det demonstrert i mange land, og de norske og danske ambassadene i Damaskus ble satt i brann. 7. januar 2015 drepte terrorister tolv mennesker i angrepet på bladet Charlie Hebdo i Paris. I Norge hadde vi sett noe liknende før. I oktober 1993 ble forleggeren William Nygaard skutt og hardt såret i Oslo, trolig fordi han hadde gitt ut romanen *Sataniske vers*.

    Hold tre spørsmål fra hverandre:`,
    { f: K.spalter([["Er det lov?", [["Grunnloven § 100", "verner ytringer"], ["Hets og trusler er", "forbudt"], ["Blasfemi er lov"]], "bla"], ["Er det klokt?", [["Hva blir vist fram?"], ["Hvem blir såret, og", "er det verdt det?"], ["Her kan gode folk", "være uenige"]], "gul"], ["Er vold et svar?", [["Nei"], ["Ingen ytring kan", "gjøre drap eller", "trusler riktige"]], "rod"]]), t: "Tre spørsmål som ofte blir rotet sammen. Bare det midterste er vanskelig." },
    `Muslimer var delt. Mange ble såret, både fordi de fleste ikke avbilder profeten, og fordi noen av tegningene koblet ham til terror. Mange forsvarte samtidig retten til å trykke dem. I Norge var protestene fredelige.

    Redaktører var også delt. Noen trykte tegningene fordi leserne måtte få se hva saken gjaldt. Noen lot være av omtanke. Og noen lot være fordi de var redde. Det siste kalles **selvsensur**, og det er vanskelig å se utenfra, for den redde sier sjelden at det var derfor. **Satire** skal kunne ramme det folk holder hellig. Et gammelt råd er å slå *oppover*, mot makt. Problemet er at alle er enige om rådet og uenige om hva som er opp.`,
    { eks: "Analyser forside A. Bruk ord og bilder som bevis.", los: ["*Ramme:* Konflikt. «Strøk ut» gjør et utkast til en handling mot noen. «Raser» og «skam» forteller deg hva du skal føle.", "*Bilde:* Et utklipp uten sammenheng. Rød strek over et hellig navn er et sterkt tegn. Kortet som faktisk ble vedtatt, hang ti centimeter unna.", "*Kilder:* «Folk» og «en kilde». Ingen har navn. Ingen i utvalget er spurt.", "*Hva mangler:* At linja «Kristne feirer at Jesus ble født» var vedtatt.", "*Vær varsom-plakaten:* Overskrifter skal ha dekning i stoffet. Punkt 4.3 ber dessuten pressen vise respekt for menneskers livssyn. Her er særlig det første problemet.", "*Rettferdig mot avisa:* Et utvalg som avgjør hvordan jula skal omtales, *er* en sak. At noen kristne synes de blir skrevet ut av sitt eget land, er en ekte følelse. Forside B er vennligere, men den får heller ikke fram uenigheten."] },
    { feil: "Mange tror at den som forsvarer retten til å si noe, også er enig i det som blir sagt.", rett: "Man kan forsvare retten og kritisere bruken i samme setning. Det gjør demokratiet hver dag. Kritikk er heller ikke sensur. Den er en ytring til." },
    `### Journalisten kommer
    Ragnhild gjør noe ingen av de andre hadde tenkt på. Hun ringer avisa og ber dem komme. Journalisten er 24 år og heter Sondre. Han får den sjette stolen og en kopp kaffe.

    «Det var ikke jeg som skrev overskriften,» sier han.

    «Nei,» sier Yusuf. «Men det var ikke jeg som strøk ut Jesus heller.»

    Sondre leser linja om jul høyt. Kristne feirer at Jesus ble født. *Mange andre feirer også, på sitt vis.* Han ser opp. «Hva betyr ‘på sitt vis’?»

    Det blir stille. Geir retter seg opp i stolen. Han har ventet i seks uker. «Det betyr at vi andre gjør det litt feil,» sier han. «Jeg sa ingenting den gangen, og det angrer jeg på.»`,
    { f: K.utkast([{ l: "Vedtatt 1. september", m: 12, d: 25, navn: "Jul", t: ["Kristne feirer at Jesus ble født. Mange andre", "feirer også, på sitt vis."], ut: true }, { l: "Vedtatt på nytt 13. oktober", m: 12, d: 25, navn: "Jul", t: ["Kristne feirer at Jesus ble født. Mange feirer", "jul uten å være kristne."], ok: true }]), t: "Fortsatt ni av tolv. «Så avisa gjorde oss en tjeneste,» sier Ida. Hun høres ikke glad ut." }
  ], oppg: [
    { grad: 2, sp: "Hvilken ramme? a) «Slik mistet Mari troen, og slik fant hun den igjen.» b) «Mystiske munker på magisk fjell.» c) «Derfor flytter påsken på seg.» d) «Biskop mot biskop.»", svar: "a) Menneske. b) Det eksotiske. c) Kunnskap. d) Konflikt." },
    { grad: 3, sp: "Skriv to overskrifter til den samme saken: En skole flytter juleavslutningen fra kirken til gymsalen. Den ene skal ha konfliktramme, den andre kunnskapsramme. Begge skal være sanne.", svar: "For eksempel: «Kastet ut av kirken: Foreldre krever svar» (konflikt; bare sann hvis noen foreldre faktisk har krevd det) og «Derfor holder flere skoler juleavslutningen i gymsalen» (kunnskap). Se om du har tatt med ord som folk ikke har brukt selv." },
    { grad: 4, sp: "En riksavis ringer den samme imamen hver gang den trenger en muslim. Han er vennlig, svarer raskt og sier skarpe ting. Hva er problemet, og hva burde avisa gjøre?", svar: "Problemet er representasjon: Én stemme blir hele islam. Han er dessuten valgt fordi han passer medienes måte å arbeide på (rask, tydelig), og ikke fordi han er typisk. Det er medialisering i praksis. Også muslimer kan være lei av ham. Avisa kan bygge en kildeliste med kvinner, unge, ulike retninger og folk uten tittel, og spørre muslimer om andre ting enn islam. Rettferdig mot avisa: Klokka er 16, og de andre svarer ikke. Det forklarer det, men løser det ikke." },
    { grad: 5, sp: "Drøft Ragnhilds valg om å invitere journalisten. Hva kunne hun ha gjort i stedet, og hva sier valget om å håndtere uenighet?", svar: "Alternativer: tie og vente til det går over, klage til Pressens Faglige Utvalg, skrive et sint innlegg, stenge gardinene. Å invitere gir avisa ansvar og ansikter. Det krever også noe av utvalget: De må tåle spørsmål, og det viser seg at linja faktisk var svak. Risikoen er at de bruker tid på en som bare vil ha mer strid. Et godt svar merker seg at Yusuf hadde mest å tape på at saken gikk videre, og at det var Ragnhild som var tryggest da hun ringte. Uenighet er lettere å håndtere for den som ikke er målet." }
  ] },
  /* ---------- 7B ---------- */
  { navn: "Den utvalgte dør igjen", ferd: ["re-popkultur"], km: "KM1906", antall: [1, 1, 1, 1, 0], inn: [
    `Linh Tran, lærlingen til Yusuf, har levert boller og blitt sittende igjen. Hun har et forslag til mai.

    «4. mai,» sier hun. «*May the fourth*. Star Wars-dagen. Det er flere i klassen min som kler seg ut da, enn som vet hva pinse er.»

    Ragnhild ser på henne lenge. «Det er en film,» sier hun.

    «Det er minst tolv,» sier Linh. «Og alle handler om å ofre seg for noe som er større enn en selv.»

    ### Fire møter
    Religion og populærkultur møtes på minst fire måter. Det lønner seg å si hvilken du snakker om.`,
    { f: K.kort([["Religion i popkultur", ["En prest i en tv-serie,", "en djevel i et dataspill"], "bla"], ["Popkultur i religion", ["Gudstjeneste med jazzband,", "bønn på mobilen"], "gul"], ["Popkultur som religion", ["Faste høytider, pilegrimsreiser", "og relikvier blant fans"], "lilla"], ["Samtale og kritikk", ["En komiker om himmelen,", "en biskop om superhelter"], "gronn"]]), t: "De fire møtene. Linhs forslag hører hjemme i den tredje ruta." },
    `Er Star Wars en religion? I folketellingen i England og Wales i 2001 skrev 390 127 mennesker «Jedi» i feltet for religion. Det var flere enn de som svarte jødisk eller buddhist. De fleste gjorde det nok på fleip, og for å si at staten ikke hadde noe med det. I 2021 var de nesten borte.

    Med en *funksjonell* definisjon ligner det litt: høytid, klær, hellige gjenstander, fellesskap. Med en *substansiell* ligner det lite, for nesten ingen av dem tror at Kraften finnes. Tylor og Durkheim ville hatt en lang kveld. Tallet viser også noe om tall. 390 127 mennesker *svarte*. Hva de mente, står det ikke noe om.

    ### Mønsteret som går igjen
    En **messiasfigur** er en frelserskikkelse: utvalgt, misforstått, villig til å dø for andre, og ofte tilbake igjen etterpå. Når en film spiller på en eldre fortelling, kalles det **intertekstualitet**. *Matrix* fra 1999 har en utvalgt som dør og reiser seg. Den har også en verden som viser seg å være en drøm man kan våkne fra. Kristne ser Kristus, buddhister ser oppvåkningen, og filosofilæreren ser Platons hule. Alle kan peke på bildene.

    **Apokalyptiske** fortellinger om verdens undergang låner fra Johannes' åpenbaring: ryttere, plager, et tall, en by som faller. En **dystopi** viser et skremmende samfunn etterpå. Klimafilmer og zombiespill stiller de gamle spørsmålene i ny drakt. Var det vår skyld? Hvem blir spart? Hva må vi gjøre nå?`,
    { eks: "«Helten i filmen dør for vennene sine og kommer tilbake. Altså er han en Jesus-figur.» Holder det?", los: ["*Hva taler for?* Offer og tilbakekomst er kjernen i mønsteret.", "*Se etter mer:* Er han *utvalgt* eller forutsagt? Blir han *forrådt* av en av sine egne? Dør han *i stedet for* andre? Er det *bilder* som peker: utstrakte armer, tre dager, et måltid, en Maria?", "*Prøv motsatsen:* Osiris i Egypt dør og kommer tilbake. Det gjør våren også, og de fleste helter i dataspill, omtrent hvert tiende minutt.", "*Konklusjon:* Ett likt trekk er for lite. Hvis alle som dør i en film, er Jesus, forklarer ordet ingenting. Tre eller fire trekk som henger sammen, og helst et bilde som ikke har noen annen grunn til å være der, er et godt belegg.", "*Ta med avsenderen:* C.S. Lewis skrev Narnia-bøkene som kristen og sa det selv. Andre har fulgt mønsteret uten å vite det. Begge deler er interessant, men på hver sin måte."] },
    `### Når kunsten er hellig
    For noen er bildet selv en religiøs handling.`,
    { f: kunst(), t: "Tre måter å gjøre noe usynlig synlig på. Den siste gjør det ved å la være å lage bilder av levende vesener." },
    `Et ortodoks **ikon** blir *skrevet* og ikke malt, sier de som lager det, ofte under bønn og faste. En tibetansk **mandala** av farget sand kan ta en uke å legge. Når den er ferdig, blir den feid sammen og helt i en elv. Hele poenget er at den ikke varer. I moskeer finner du mønstre som kunne fortsatt i det uendelige, og **kalligrafi**, der Guds ord selv er bildet.

    Hva som er hellig, og hva som er pynt, avgjøres i møtet med den som ser. Et ikon på et museum er kunst for de fleste. Noen kysser glasset.

    ### Filmen som var forbudt
    I januar 1980 forbød Statens filmkontroll *Life of Brian* på norske kinoer. Begrunnelsen var blasfemiparagrafen. I Sverige ble den markedsført som filmen som var så morsom at den var forbudt i Norge, og det gikk busser over grensen. Samme høst ble den sluppet fri. I dag hender det at prester viser den til konfirmanter, fordi den handler om folk som ikke vil tenke selv. Hva som krenker, flytter på seg, omtrent som påsken.

    ### Hvem sitt er det?
    **Kulturell appropriasjon** er når en gruppe med mer makt bruker symbolene til en gruppe med mindre makt uten forståelse eller samtykke. Lisa har et nøkkelheng i lomma. Hun kjøpte det på en flyplass for å ha det som bevis. Det er en liten runebomme av plast, laget langt unna, med figurer som ikke betyr noe. Slike trommer ble folk straffet for å eie.

    Mot dette sier andre at kultur alltid har vært lån. Julenissen er litt av alt, og ingen eier yoga. Begge har et poeng. Forskjellen på et lån og et ran ligger ofte i om noen er blitt spurt, og hvem som tjener på det.

    Det går an å spørre. Før filmen *Frost 2* i 2019 inngikk Disney en skriftlig avtale med samiske organisasjoner om hvordan samisk kultur skulle brukes, og filmen ble også gitt ut på nordsamisk. Ikke alle var fornøyde etterpå. Men de hadde sittet ved bordet.`,
    { tenk: "Et klesmerke setter en hinduisk guddom på badetøy. Hinduer protesterer, og merket sier at det er «hyllest». Hvem har rett?", svar: "Det er trolig lovlig. For mange hinduer er bildet av guden ikke bare et bilde, særlig ikke under livet på en strandgjest. At noe er ment som hyllest, avgjør ikke hvordan det blir tatt imot. Andre hinduer trekker på skuldrene og kan ha samme figur på en nøkkelring selv. Spør som i kapittel 6: Hva står på spill for hver av dem? For merket er det et mønster, som lett kan byttes. For den andre er det noe hellig, som ikke kan det. Det er et argument, men ikke en lov." },
    `### Ingen ny linje
    De stemmer ikke over 4. mai. Linh trekker forslaget selv. «Den er jo ikke *viktig*,» sier hun. «Den er bare gøy.»

    Ida skriver den likevel ned på en ny liste. Hun kaller den *Baksida*. Der står alle dagene de ikke har fått plass til. Den er blitt lengre enn forsiden.`,
    { snakk: "Velg en film, en serie eller et spill alle på gruppa kjenner. Finn ett religiøst mønster og tre beviser for det. La så én person prøve å rive ned tolkningen." }
  ], oppg: [
    { grad: 1, sp: "**Test deg selv.** Hvilket av de fire møtene? a) En konfirmantgruppe lager rap av Fadervår. b) Fans tenner lys utenfor huset til en død popstjerne hvert år. c) En detektiv i en krim er rabbiner.", svar: "a) Popkultur i religion. b) Popkultur som religion. c) Religion i popkultur." },
    { grad: 2, sp: "**Test deg selv.** Forklar ordene med et eget eksempel til hver: a) intertekstualitet b) dystopi c) representasjon", svar: "For eksempel: a) Et spill der to brødre slåss, og den ene heter Kain. b) En serie der staten bestemmer hvem som får barn. c) At prester i norske serier nesten alltid er enten svindlere eller helgener, og at det sjelden er prester som har skrevet manus." },
    { grad: 3, sp: "**Test deg selv.** 390 127 mennesker skrev «Jedi» i 2001. Hva kan tallet brukes til, og hva kan det ikke brukes til?", svar: "Det kan brukes til å vise at folk svarer på skjemaer med humor og protest, og at selvrapportert religion ikke alltid er tro. Det kan også tas med i en drøfting av definisjoner. Det kan ikke brukes til å si at 390 127 mennesker trodde på Kraften, eller at Star Wars er større enn jødedommen. De to gruppene mente helt ulike ting med krysset sitt." },
    { grad: 4, sp: "**Test deg selv.** En sang bruker et bønnerop som rytme. Artisten er selv muslim. Forandrer det saken?", svar: "Ja, på noen måter. Da handler det ikke om at en mektigere gruppe tar noe fra en annen, og artisten vet hva ropet betyr. Men tilhørighet gir ikke rett til å bestemme for alle. Andre muslimer kan mene at ropet er kall til bønn og ikke musikk, uansett hvem som bruker det. Du bør skille mellom to innvendinger: «Det er ikke ditt» og «Det er hellig». Den første faller bort, den andre står." },
    { grad: 5, sp: "**Test deg selv.** «Popkulturen er vår tids religion.» Drøft med begreper fra kapittel 1, 5 og 7.", svar: "For: Funksjonelt gir den fortellinger, helter, ritualer og fellesskap, og for mange er konserten sterkere enn gudstjenesten. Dette kan leses som *privatisering*: Hver og en setter sammen sitt. Mot: Substansielt mangler den som regel tro på noe transcendent, og den krever lite. En fan kan slutte på en ettermiddag. Religion følger folk gjennom fødsel, sykdom og død, og har sagt noe om hva man *skylder* andre. Et mulig skille er hva du ville ha gjort når det ble vanskelig. Man kan også snu påstanden: Religionen har alltid vært populærkultur. Katedralene var datidens største forestilling. God konklusjon: Uttrykket er slående, men skjuler mer enn det viser." }
  ] }
  ],
  sam: ["Innramming er å velge hva saken handler om. En sann opplysning kan få en usann betydning.", "Representasjon handler om hvordan en gruppe framstilles, og hvem som får framstille den.", "Algoritmer løfter sterke reaksjoner. Medialisering er at religion formes av medienes måte å arbeide på.", "Skill mellom hva som er lov, hva som er klokt, og at vold aldri er et svar på en ytring.", "Religion og populærkultur møtes på fire måter: religion i popkulturen, popkultur i religionen, popkultur som religion, og samtale og kritikk mellom dem.", "En messiasfigur krever flere trekk som henger sammen. Appropriasjon handler om makt og samtykke."],
  samf: K.kort([["Les en mediesak", ["ramme, ord, bilde, kilder,", "og hva som mangler"], "gul"], ["Tre spørsmål", ["Er det lov? Er det klokt?", "Vold? Aldri."], "rod"], ["Algoritmer", ["løfter det som får folk", "til å reagere"], "oransje"], ["Fire møter", ["religion i, popkultur i,", "popkultur som, kritikk"], "bla"], ["Messiasfigur", ["utvalgt, forrådt, ofret,", "tilbake. Finn mer enn ett!"], "lilla"], ["Lån eller ran?", ["Ble noen spurt?", "Hvem tjener på det?"], "gronn"]], { n: 2 })
}
]];
}
