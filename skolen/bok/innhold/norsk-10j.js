/* Norsk 10, kapittel 10: Heile talen (s10-nynorsk-5, -stil, -rett, -skriv). Halvards essay «Vent litt», søknaden og novella «Rutetabellen» er skrevet for boka. Opplysningene om stamming er fra Statped. 10D og 10E er skrevet på nynorsk med vilje. */
{
const { nn, r10, c10, p10, t10, ark10, aapner10, boks10, avsn10, brev10, merk10, igjen10, saaLangt10, SV10, ROD10, NES10, BOTN10, BRUN10, BRUNM10, GRO10, GRA10, LIL10, KANT10 } = BOKER["norsk-10"].v;
// Ord som er byttet: [ord] i teksten blir farget og understreket etter trinnet
const steg = (nr, navn, tekst, f, stil) => `<div style="display:grid;grid-template-columns:7.6em 1fr;gap:4px 12px;padding:.55em 0;border-top:1px solid ${KANT10};align-items:baseline"><b style="font-size:.86em">${nr ? nr + ". " : ""}${escT(navn)}</b><span>${escT(tekst).replace(/\[([^\]]+)\]/g, `<b style="color:${f};text-decoration:underline ${stil};text-underline-offset:3px">$1</b>`)}</span></div>`;
const firesteg = () => boks10(steg(0, "bokmål", "Jeg heter Iben, og jeg har skrevet de fleste setningene på bokmål. Hører dere noe rart, er årsaken at jeg låner.", GRA10, "solid") + nn(steg(1, "småord", "[Eg] heter Iben, og [eg] har skrevet [dei] fleste setningene på bokmål. Hører [de] [noko] rart, er årsaken at [eg] låner.", NES10, "solid")) + nn(steg(2, "verb", "Eg [heiter] Iben, og eg har [skrive] dei fleste setningene på bokmål. [Høyrer] de noko rart, er årsaken at eg låner.", ROD10, "double")) + nn(steg(3, "substantiv", "Eg heiter Iben, og eg har skrive dei fleste [setningane] på bokmål. Høyrer de noko rart, er [årsaka] at eg låner.", GRO10, "dotted")) + nn(steg(4, "klangen", "Eg heiter Iben, og eg har skrive dei fleste setningane på bokmål. Høyrer de noko rart, [er det fordi eg låner].", LIL10, "wavy")), { b: 610 });
const feilsoyler = () => { const D = [["des.", 14], ["jan.", 11], ["feb.", 9], ["mars", 6], ["april", 3]]; return ark10(560, 268, `${p10("M60 222H520", "none", "var(--ink)", 2)}${D.map(([m, n], i) => r10(84 + i * 88, 222 - n * 13, 56, n * 13, i === 4 ? GRO10 : GRA10, 3) + t10(112 + i * 88, 212 - n * 13, n, { s: 20, v: 700 }) + t10(112 + i * 88, 248, m, { s: 19, v: 500 })).join("")}`, "Søyler: " + D.map(([m, n]) => m + " " + n).join(", ") + ".", 460); };
const tregjennom = () => boks10(nn([["1. Verba", ROD10, "double", "Torsdag 17. juni [kommer] alle elevene på Nesbotn til gymsalen. Noen har [skrevet] en tale, og den [holdes] på to språk. Stolene må [være] [satt] fram før klokka halv seks. Vi [viste] ikkje at det var så mange."], ["2. Substantiva", GRO10, "dotted", "Torsdag 17. juni kjem alle [elevene] på Nesbotn til gymsalen. Noen har skrive en tale, og den blir halden på to språk. [Stolene] må vere sette fram før klokka halv seks. Vi visste ikkje at det var så mange."], ["3. Småorda", NES10, "solid", "Torsdag 17. juni kjem alle elevane på Nesbotn til gymsalen. [Noen] har skrive [en] tale, og [den] blir halden på to språk. Stolane må vere sette fram før klokka halv seks. Vi visste ikkje at det var så mange."]].map(([n, f, st, t]) => `<b style="display:block;font-size:.88em;margin:.2em 0">${n}</b><p style="margin:0 0 .8em">${escT(t).replace(/\[([^\]]+)\]/g, `<b style="color:${f};text-decoration:underline ${st};text-underline-offset:3px">$1</b>`)}</p>`).join("")), { b: 590 });
const byggVent = () => { const D = [["Hovudet", "Kva det er, og kva det ikkje er", GRA10], ["Tre typar", "hjelper til · ser ned · ventar", NES10], ["Bestemor", "éin som ventar, sett på nært hald", BOTN10], ["Rommet", "kommoden og Johan Turi", GRO10], ["Vending", "«Men stilla er ikkje tom.»", ROD10], ["Juni", "alt frå opninga kjem att", LIL10]]; return ark10(600, D.length * 50 + 6, D.map(([a, b, f], i) => r10(4, 4 + i * 50, 154, 40, f, 6) + t10(81, 30 + i * 50, a, { s: 18, v: 700, f: "#fff" }) + t10(176, 30 + i * 50, b, { s: 18, a: "start", v: 500 }) + (i ? p10(`M81 ${-6 + i * 50}V${4 + i * 50}`, "none", "var(--ink)", 2) : "")).join(""), nn("Oppbygginga av essayet: ") + D.map(d => d.slice(0, 2).join(": ")).join(". "), 560); };
const kur = () => { const stol = (x, s = 1) => `<g transform="translate(${x},250) scale(${s})">${p10("M4 -78V0M4 -40H44V0M4 -78H12V-40", "none", BRUNM10, 7)}${r10(0, -46, 48, 9, BRUN10, 2)}</g>`; return ark10(600, 300, r10(0, 0, 600, 300, "#d5dde0") + p10("M0 196Q150 150 330 182T600 160V256H0Z", "#9fb3a4") + r10(0, 250, 600, 50, "#6b7072") + p10("M30 278H120M170 278H260M310 278H400M450 278H540", "none", "#e8e8e8", 5) + p10("M160 92H452L436 74H176Z", "#5a4632") + r10(176, 92, 10, 158, BRUNM10) + r10(426, 92, 10, 158, BRUNM10) + r10(186, 100, 240, 150, "#c4a37c") + Array.from({ length: 5 }, (_, i) => p10(`M${226 + i * 40} 100V250`, "none", "#ad8c66", 2)).join("") + stol(222) + stol(300) + p10("M508 250V96", "none", "#666", 7) + c10(508, 92, 26, NES10) + r10(495, 80, 26, 20, "#fff", 4) + r10(499, 84, 18, 8, NES10, 1) + c10(501, 101, 2.6, "#fff") + c10(515, 101, 2.6, "#fff") + Array.from({ length: 34 }, (_, i) => { const x = 10 + (i * 89) % 580, y = 4 + (i * 53) % 226; return p10(`M${x} ${y}l-5 15`, "none", "#8496a0", 1.6); }).join(""), nn("Eit busskur av tre i regnvêr. Inne i skuret står det to brune stolar."), 520); };
const VENT = nn(`Eg stammar. Det er ikkje fordi eg er nervøs, og det er ikkje fordi eg ikkje veit kva eg vil seie. Eg veit alltid kva eg vil seie. Orda står i kø bak tennene, og den fremste har sett seg fast i døra.

Det finst tre slag folk å stamme til.

Det første slaget hjelper til. Når eg seier «Eg vil ha ein b…», ropar dei «bolle!» før eg er ferdig. Eg har ete mange bollar. Eg ville ha brus.

Det andre slaget ser ned. Dei studerer skorne sine til eg er komen i mål. Det er venleg meint. Men då er det eg som må passe på at *dei* ikkje har det vondt, og det har eg eigentleg ikkje tid til, for eg held på med ein b.

Det tredje slaget ventar. Det er alt dei gjer. Dei ser på meg som om det eg skal seie, er verdt å få med seg, og det er det ikkje alltid.

Bestemor er av det tredje slaget. Ho steikjer fisk medan ho ventar. Når eg kjem fram til poenget, er fisken ferdig, og så et vi, og då er det ikkje så nøye med poenget.

Eit heilt år las eg høgt på rommet kvar kveld for å bli kvitt det. Aleine stammar eg nesten ikkje. Det var ei viss trøyst, men det er grenser for kor mykje ein har å seie til ein kommode.

Johan Turi skreiv at ein same ikkje forstår stort når han sit i eit lukka rom. Han må opp på fjellet, der vinden når han. Slik er det med meg òg, berre at det ikkje er rommet som er for trongt. Det er pausane. Folk snakkar som om stilla mellom to ord var eit hol nokon kunne falle i. Difor kastar dei noko oppi.

Men stilla er ikkje tom. Når eg ventar på eit ord, rekk dei andre å lure på kva det blir. Andre må øve i årevis for å få folk til å lure. Eg får det gratis.

Eg kjem til å stamme i juni òg. Då skal eg stå på ei scene og snakke bokmål til tre hundre menneske, og det var ikkje min idé. Nokre kjem til å sjå på skorne sine. Nokon kjem til å ville rope «bolle».

Vent litt. Eg kjem.`);
const RUTE = nn(`Bussen stoppa ved Botn skule kvart over åtte, slik han alltid hadde gjort. Ingen skulle av. Døra gjekk opp, og det kom inn litt regn. Skiltet hang der enno. Klokka over inngangen var borte, og det var ein lysare ring i målinga der ho hadde vore.

«Du treng ikkje stoppe her lenger», sa ein frå niande.

Sjåføren såg i spegelen.

«Rutetabellen er ikkje endra», sa han.

Vi venta eit heilt minutt. Nokon sukka. Eg skreiv namnet mitt i dogga på ruta og strauk det ut att. Så lukka han døra, og vi køyrde.

Måndagen etter stod det ein stol i busskuret. Det var ein av dei gamle, med namn rissa inn under setet. Ingen visste kven som hadde bore han dit. Sjåføren opna døra, såg på stolen, venta eit minutt og lukka.

Tysdag stod det to.

I november fekk han ny rutetabell. Han las gjennom han på raudt lys, bretta han saman og la han i brystlomma. Kvart over åtte svinga han inn framfor skulen. Ingen sa noko.

Døra gjekk opp.`);
const SOKNAD = nn(`Eg heiter Hodan Warsame og går i 10B på Nesbotn skule. Eg søkjer på sommarjobben de har lyst ut for juli.

De skriv at de treng nokon som kan rydde i hyllene og lese for barn på laurdagar. Det første har eg gjort. I haust skulle to skulebibliotek bli til eitt, og det var eg som laga lista over dei 412 bøkene vi hadde to av. Det andre gjer eg heime.

Eg snakkar nynorsk, somali, bokmål og engelsk. De har ei hylle med barnebøker på somali som ikkje har vore lånte ut sidan 2019. Eg har sjekka. Dei kan eg lese frå, og eg veit om nokre som ville ha kome for å høyre.

Eg er roleg, og eg kjem når eg har sagt at eg skal kome. Det kan norsklæraren min, Åsne Tveit, stadfeste.

Eg kan begynne måndag 28. juni og møter gjerne til ein prat før det.`);

BOKER["norsk-10"].mer = [...(BOKER["norsk-10"].mer || []), () => [
{ navn: "Heile talen", f: aapner10(10), laer: ["å overføre en hel tekst fra bokmål til nynorsk etter en fast arbeidsmåte", "å skrive nynorsk som høres ut som noen har sagt den", "å lese korrektur på nynorsk i tre omganger", "å planlegge og skrive hele tekster på nynorsk i flere sjangrer"],
  inn: [`Torsdag 15. april hadde Iben fire sider bokmål som skulle bli nynorsk, og Halvard hadde to sider nynorsk som skulle bli bokmål. De satt ved det blandede bordet med ryggen til hverandre for å få fred.

Etter en stund oppdaget Halvard noe. Han hadde lest høyt for seg selv.

«*Eg* sit fast», sa han. «*Jeg* gjer det ikkje.» Han prøvde en gang til. «Jeg heter Halvard.» Det gikk rett igjennom, som en dør han hadde dyttet på i ti år, og som skulle vært dratt.

Slik er det for ham. For andre som stammer, kan det være omvendt, eller det kan forandre seg fra den ene uka til den neste. Men denne torsdagen satt han og sa *jeg* flere ganger, lavt, som en som har fått låne en god sykkel.

Iben hadde ikke fått låne noen sykkel. Hun hadde kommet til tredje setning.`],
  del: [
    { navn: "Setning for setning", ferd: ["s10-nynorsk-5"], km: "KM14191 KM14194", inn: [
      `Den som skriver en hel tekst på sidemålet for første gang, prøver ofte å tenke på alt samtidig. Da blir det mange pauser og lite tekst. Bedre er det å ta **én setning om gangen** og gå gjennom den i **fire trinn**. Hvert trinn har bare én ting å se etter.

Her er en av setningene til Iben, trinn for trinn:`,
      { f: firesteg(), t: "Fire trinn. Hvert trinn retter bare sitt eget." },
      `### Trinn 1: småordene

De er få, og de kommer hele tida. Lærer du de tjue vanligste, er en stor del av rettingen gjort. *Jeg, ikke, hva, noe, fra, de, dere, hun, mye, også* blir ${nn("*eg, ikkje, kva, noko, frå, dei, de, ho, mykje, òg*")}. Legg merke til den luren: *dere* heter **de**, og *de* heter **dei**. Blander du dem, bytter du ut folk i setningen.

### Trinn 2: verbene

Finn hvert verb, og spør: *Sterkt eller svakt?* Sterke verb har ingen *-er* i presens (${nn("*skriv, kjem, finn*")}) og *-e* etter *har* (${nn("*har skrive*")}). De svake må du dele i to: ${nn("*låner, høyrer*")} (e-verb) og ${nn("*kastar, ventar*")} (a-verb). Kapittel 5 har mønstrene.

### Trinn 3: substantivene

Finn kjønnet, så følger resten: ${nn("*ein elev – elevane, ei setning – setningane, eit bord – borda*")}. Småordene foran må passe til. Ordet *årsaken* er hunkjønn på nynorsk, og da heter det ${nn("*årsaka*")}.

### Trinn 4: klangen

Les setningen høyt. Alle ordene kan være riktige uten at noen ville ha sagt den. «Er årsaka at eg låner» var riktig. Iben syntes det lød som en forsikring. Da må du slippe bokmålssetningen og spørre: *Hvordan ville Halvard ha sagt dette?*

### Hva med et program som gjør det for deg?

Det finnes gode programmer som oversetter fra bokmål til nynorsk. Avisredaksjoner bruker dem, og så leser et menneske over teksten før den blir trykt. Iben prøvde ett. Det tok ett sekund, og nesten alt var riktig. Hun leste det høyt for Halvard.

«${nn("Kven er det som snakkar?")}» spurte han.

Programmet hadde fulgt bokmålssetningene ord for ord, og blandet *me* og *vi*. For å oppdage det måtte hun kunne nynorsk. Et slikt program er nyttig for den som kan språket. For den som ikke kan det, er det bare en ny måte å ikke vite hva som er feil på. På sidemålseksamen er det dessuten ikke tillatt.`,
      { eks: "Gjør dette avsnittet om til nynorsk: «Hun hadde aldri vært der før. Bordene sto tett, og noen ropte navnet hennes. Hun visste ikke hvem det var, men hun gikk dit.»", f: null, los: [nn("**Småord:** *Hun → Ho, noen → nokon* (én person), *ikke → ikkje, hvem → kven*."), nn("**Verb:** *vært → vore, sto → stod, ropte → ropte* (e-verb) eller *ropa* (a-verb), *visste → visste, gikk → gjekk*."), nn("**Substantiv:** *bordene → borda. Navnet hennes → namnet hennar*."), nn("**Klangen:** «men ho gjekk dit» er bra. Den er kort, og slik ville ein ha sagt det."), nn("**Ferdig:** «Ho hadde aldri vore der før. Borda stod tett, og nokon ropte namnet hennar. Ho visste ikkje kven det var, men ho gjekk dit.»")] },
      { feil: nn("De har ikkje fortalt de andre kva de skal gjere, sa ho til oss to."), rett: nn("De har ikkje fortalt dei andre kva dei skal gjere, sa ho til oss to.") + "\n\n*De* er «dere», og *dei* er «de». På bokmål: «Dere har ikke fortalt de andre hva de skal gjøre.» Bare den første var riktig." },
      { regel: "1. **Småord** (*eg, ikkje, dei, de, noko*)\n2. **Verb** (sterkt eller svakt?)\n3. **Substantiv** (kjønn, så endelse)\n4. **Klang** (les høyt)\n\nÉn setning om gangen. Etter noen uker går de fire trinnene av seg selv.", navn: "Fire trinn" }
    ], oppg: [
      { grad: 1, sp: "Skriv småordene på nynorsk:\na) dere\nb) de\nc) hvordan\nd) hennes\ne) mye\nf) noe", svar: nn("a) de b) dei c) korleis d) hennar e) mykje f) noko") },
      { grad: 2, sp: "Gjør om til nynorsk, trinn for trinn: «Elevene kommer med bussen, og de har allerede skrevet navnene sine på bordet.»", svar: nn("«Elevane kjem med bussen, og dei har allereie skrive namna sine på bordet.»") + " Småord: *de → dei, allerede → allereie* (eller *alt*). Verb: *kommer → kjem, skrevet → skrive*. Substantiv: *elevene → elevane, navnene → namna*." },
      { grad: 3, sp: "Oversett den andre veien, til bokmål. Pass på *de* og *dei*: " + nn("«Har de sett om dei har late att vindauga? Eg trur ikkje nokon hugsa det.»"), svar: "«Har dere sett om de har lukket vinduene? Jeg tror ikke noen husket det.» *Late att* er å lukke. *Vindauga* er flertall her." },
      { grad: 4, sp: "Velg 100 ord av noe du selv har skrevet på hovedmålet. Skriv det på nynorsk (eller på bokmål hvis du har nynorsk som hovedmål) i fire trinn, med en ny farge for hvert trinn. Hvilket trinn ga flest endringer?", svar: "Hos de fleste gir trinn 1 flest endringer, men trinn 2 flest *feil*. Det kan være annerledes for deg. Ta vare på arket. Du trenger det i 10C." },
      { grad: 5, sp: "La et program oversette en tekst du har skrevet, til nynorsk. Finn fem steder du ville ha endret, og begrunn. Skriv til slutt 100 ord om hva som skal til for å kunne stole på en slik oversettelse.", svar: "Vanlige funn: blandede normer (*me/vi*), stiv setningsbygning rett fra bokmålet, uttrykk som ikke finnes på nynorsk, og ord som er oversatt i feil betydning. Et godt svar kommer fram til at en må kunne språket for å bruke programmet forsvarlig. (Ikke lim inn tekst med personlige opplysninger om andre.)" }
    ], antall: 1 },
    { navn: "Ledig nynorsk", ferd: ["s10-nynorsk-stil"], km: "KM14191 KM14194 KM14188", inn: [
      `Halvard har nynorsk som hovedmål. Han skriver uten feil. Da han skulle lage tiende utkast, tenkte han at nå måtte det bli ordentlig, og leste tre taler på nett. Så skrev han 402 ord. Her er de første:`,
      { les: "Utkast 10 (opninga)", av: "Halvard", tekst: nn(`Det er med stor glede, men òg med eit visst vemod, at vi i dag markerer avslutninga av skulegangen vår. Gjennomføringa av dette skuleåret har bydd på mange utfordringar, men har samstundes danna grunnlag for utvikling av gode venskap. Minna om fellesskapet på Nesbotn vil for alltid bli bevarte i hjarta våre, og vi vil aldri gløyme kvarandre.`) },
      `Hodan leste det. «${nn("Kven har skrive dette?")}» spurte hun.

«Eg», sa Halvard.

«Nei», sa Hodan.

Det er ikke én feil i teksten. Den er bare **stiv**. En tekst kan bli stiv på begge målformer, men på nynorsk høres det ekstra godt, for nynorsk er bygd på talemål. Når ingen kunne ha sagt setningen over et bord, begynner den å knirke.

### Fire ting som gjør en setning stiv

**1. Handlingen er gjemt i et substantiv.** *Gjennomføringa av* og *utvikling av* er verb som har fått på seg dress. Ta den av.

**2. Ingen gjør noe.** «Vil bli bevarte» sier ikke hvem som tar vare på dem. Aktive setninger er kortere og ærligere.

**3. Genitiv med -s.** «Skulens elevar» kan bli ${nn("*elevane på skulen*")}. Nynorsk bruker helst *til, på, i* og *av*, eller ${nn("*sin*: *Hodan sin stol*")}.

**4. Pynteord.** *Eit visst vemod. For alltid.* Spør om du mener det. Halvard gjorde ikke det.`,
      { tab: [["Tungt", "Lett"], [nn("ta ei avgjerd om"), nn("avgjere, bestemme seg for")], [nn("på grunn av mangel på plass"), nn("fordi det ikkje var plass")], [nn("Bordet vart bore ut av oss."), nn("Vi bar ut bordet.")], [nn("Etter møtets slutt"), nn("Då møtet var slutt")], [nn("ha moglegheit til å kome"), nn("kunne kome")], [nn("ein auke i talet på gjester"), nn("fleire gjester")]] },
      `### Passiv på nynorsk

Av og til *trenger* du passiv, når det ikke er viktig hvem som gjør det. Da har nynorsk to måter, og den ene har en regel mange snubler i:

- ${nn("**blir** eller **vert** + partisipp:")} ${nn("*Døra blir låst klokka fem.*")}
- **-ast**, men bare etter et hjelpeverb som ${nn("*skal, må, kan, bør*: *Døra må låsast klokka fem.*")}

På bokmål kan du si «Døra låses klokka fem». På nynorsk går ikke det. ${nn("*Døra låsast klokka fem*")} mangler hjelpeverbet. (Ord som ${nn("*synast, møtast*")} og ${nn("*trivast*")} er noe annet. De er ikke passiv.)

### Ordene i skuffen

Noen bokmålsord finnes rett og slett ikke på nynorsk: *mulighet, opplevelse, kjærlighet*. Der må du ha ${nn("*moglegheit* eller *høve*, *oppleving*, *kjærleik*")}. Andre finnes, men har et søsken som ligger nærmere talen: ${nn("*følelse* og *kjensle*, *forskjell* og *skilnad*, *begynne* og *byrje*")}. Der velger du selv. Å bruke *forskjell* er ikke feil, og ingen skal få deg til å tro det.`,
      { eks: "Gjør avsnittet til Halvard ledig.", f: null, los: ["**Hvem gjør hva?** Vi går ut av skolen. Vi hadde det vanskelig. Noen ble venner.", "**Si det sånn:** " + nn("«I dag sluttar vi. Det har vore eit rart år. Nokre av oss vart vener.»"), "**Ta pynten.** " + nn("«For alltid i hjarta våre»") + ": Er det sant? Han kjenner igjen femten navn fra 7. trinn. Resten har han glemt.", "**Skriv det som er sant:** " + nn("«Vi treng ikkje seie at vi alltid kjem til å hugse kvarandre. Det gjer vi ikkje.»"), "**Sammenlign.** Den stive åpningen har 58 ord og kunne vært sagt om en hvilken som helst skole. Den ledige har 31, og den siste setningen får noen til å se opp."] },
      `Åsne strøk alt unntatt den siste biten. Halvard protesterte: Det var jo det eneste i hele talen som ikke var *hyggelig*. «Nei», sa hun, «det er det einaste som er om nokon.»`,
      { f: igjen10(10) },
      { feil: nn("Talen haldast klokka seks av to elevar."), rett: nn("To elevar held talen klokka seks.") + "\n\nEller med passiv: " + nn("*Talen blir halden klokka seks. Talen skal haldast klokka seks.*") + " Formen på *-ast* må ha et hjelpeverb foran seg." },
      { regel: "- Finn **verbet** som gjemmer seg i substantivet.\n- La **noen** gjøre noe.\n- Eier: *til, på, i, av* eller *sin*.\n- **-ast** bare etter hjelpeverb.\n- Test: Kunne noen ha sagt dette over et bord?", navn: "Husk" },
      { gjor: "**Din setning nr. 10.** Finn den peneste setningen i utkastet ditt. Er den sann? Skriv det som er sant i stedet, og kortere." }
    ], oppg: [
      { grad: 1, sp: "Gjør setningene aktive:\na) " + nn("Kaka vart eten av rektor.") + "\nb) " + nn("Brevet er skrive av Hodan."), svar: nn("a) Rektor åt kaka. b) Hodan har skrive brevet.") },
      { grad: 2, sp: "Bytt ut det tunge med et verb:\na) " + nn("Vi føretok ei teljing av stolane.") + "\nb) " + nn("Dei gav uttrykk for at dei var usamde.") + "\nc) " + nn("Ho kom med eit forslag om å byte plass."), svar: nn("a) Vi talde stolane. b) Dei sa at dei var usamde. c) Ho foreslo å byte plass.") },
      { grad: 3, sp: "Hvilke setninger er riktige på nynorsk? Rett de andre.\na) " + nn("Oppgåva skal leverast fredag.") + "\nb) " + nn("Boka lesast av mange.") + "\nc) " + nn("Vi møtast klokka tre.") + "\nd) " + nn("Maten blir laga på kjøkenet."), svar: "a) Riktig. b) Feil: " + nn("*Boka blir lesen av mange*") + ", eller bedre: " + nn("*Mange les boka*") + ". c) Feil form, for presens er " + nn("*møtest*: *Vi møtest klokka tre*") + ". Infinitiven er " + nn("*møtast*: *Vi skal møtast*") + ". d) Riktig." },
      { grad: 4, sp: "Finn en stiv tekst på nynorsk, for eksempel fra en kommune eller en skole. Skriv om 80–100 ord så en 13-åring ville ha forstått det med en gang. Hva ble borte?", svar: "Vanlige endringer: substantiv på *-ing* og *-else* blir verb, passiv blir aktiv, og lange setninger blir delt. Det som blir borte, er ofte forbehold og ansvar. Kontroller at teksten fortsatt *betyr* det samme. Et vedtak må være presist, også når det er lett å lese." },
      { grad: 5, sp: "Skriv den samme beskjeden på nynorsk i to stiler, begge på 80–100 ord: et formelt brev til kommunen om at det mangler lys på skoleveien, og en lydmelding til en venn om det samme. Kommenter tre valg.", svar: "Et godt svar viser at også det formelle brevet kan være ledig: aktive verb, konkret sted og et tydelig ønske. Forskjellen ligger i tiltale, utropsord, forkortelser og hvor mye som må forklares, ikke i at det ene er stivt." }
    ], antall: 1 },
    { navn: "Tre ganger gjennom", ferd: ["s10-nynorsk-rett"], km: "KM14191 KM14194", inn: [
      `Iben har telt. Hun har skrevet en nynorsktekst i måneden siden desember, og hver gang har hun notert hvor mange feil Hodan fant på hundre ord.`,
      { f: feilsoyler(), t: "Feil per hundre ord i Ibens nynorsk. Hun ble ikke flinkere til å skrive uten feil. Hun ble flinkere til å finne dem." },
      `Det siste er hemmeligheten. Alle skriver feil i et utkast. Forskjellen på en god og en middels sidemålstekst er ofte de tjue siste minuttene.

### Én ting om gangen

Leter du etter alt, finner du det du ser først. Les derfor **tre ganger**, og bare etter én ting hver gang. Her er en beskjed til foreldrene om 17. juni, slik den så ut før hun begynte å rette:`,
      { f: tregjennom(), t: "Tre runder. Det som er rettet i én runde, er riktig i den neste." },
      `**Runde 1, verbene.** De er flest, og de avslører mest. *Holdes* er s-passiv, og da må den bli ${nn("*blir halden*")}. *Satt* er partisipp og må rette seg etter stolene: ${nn("*sette*")}. Så er det *viste*. Det kommer vi tilbake til.

**Runde 2, substantivene.** Søk etter *-ene* og *-er* i teksten. Hver gang spør du om kjønnet: ${nn("*ein elev – elevane, ein stol – stolane*")}, men ${nn("*ei jente – jentene*")} og ${nn("*ei bok – bøkene*")}. Mange hunkjønnsord har altså *-ene* på nynorsk også.

**Runde 3, småordene.** De er lette å finne og pinlige å overse. ${nn("*Noen* må bli *nokre*, for det er flere, og *den* må bli *han*, for *ein tale* er hankjønn.")}

Slik ble det:`,
      { les: nn("Kjære føresette"), av: "Iben og Halvard", tekst: nn(`Torsdag 17. juni kjem alle elevane på Nesbotn til gymsalen. Nokre har skrive ein tale, og han blir halden på to språk. Stolane må vere sette fram før klokka halv seks. Vi visste ikkje at det var så mange.

Kan de hjelpe til med å bere, så møt klokka fem. Ta med ungane. Ta gjerne med kake òg, men ikkje nøtter.`) },
      `### Feil som ordlisten godtar

Stavekontrollen ser bare om et ord *finnes*. Den ser ikke om det er *ditt* ord. Disse går rett igjennom:`,
      { tab: [["Du skrev", "Du mente", "Hvorfor den ikke fanger det"], [nn("*viste*"), nn("*visste*"), "Å *vise* har fortiden *viste*."], [nn("*var*"), nn("*vart*"), "*Eg var sint* og *eg vart sint* er begge riktige, men betyr ulike ting."], [nn("*dei*"), nn("*de*"), "Begge er pronomen."], [nn("*huske*"), nn("*hugse*"), "Å *huske* er å gynge."], [nn("*når*"), nn("*då*"), "Én gang i fortida: *då*."]] },
      `### Lag din egen feilliste

Feilene er ikke tilfeldig fordelt. De fleste har tre–fire som kommer igjen og igjen. Iben gikk gjennom de fem tekstene sine og fant sine: *-er* i presens av sterke verb, *-ene* i flertall og *noen*. De tre sto for mer enn halvparten av alle feilene. Nå er de øverst på lappen hennes, og de er de første hun leter etter.`,
      { eks: "Finn og rett feilene: «" + nn("Når vi kom fram, var skulen stengt. Ho som bur der holder nøklene. Døra var låst opp, men lysene var ikkje slått på. Vi viste ikkje hvor bryteren var.") + "»", f: null, los: ["**Verb:** *holder → " + nn("held") + "* (sterkt), *viste → " + nn("visste") + "*. *Lysene var slått på*: Etter *var* retter partisippet seg etter flertall, " + nn("*borda var dekte, lysa var slegne på*") + ".", "**Substantiv:** *nøklene → " + nn("nøklane") + "* (ein nøkkel), *lysene → " + nn("lysa") + "* (eit lys), *bryteren → " + nn("brytaren") + "*.", "**Småord:** *når → " + nn("då") + "* (én gang i fortida), *hvor → " + nn("kvar") + "*.", "**Ferdig:** " + nn("«Då vi kom fram, var skulen stengd. Ho som bur der, held nøklane. Døra var låst opp, men lysa var ikkje slegne på. Vi visste ikkje kvar brytaren var.»"), "**Merk:** " + nn("*Stengd*") + " er samsvar med " + nn("*ein skule*") + ". Kommaet etter *der* hører med, slik det gjør på bokmål."] },
      { feil: "Jeg rettet alt samtidig, og da var det ikke tid til å lese slutten.", rett: "Først verbene i hele teksten, så substantivene, så småordene.\n\nTre raske runder finner flere feil enn én grundig, og slutten får like mye oppmerksomhet som begynnelsen." },
      { regel: "- **Runde 1: verb.** *-er*? *-et*? *-es*?\n- **Runde 2: substantiv.** *-ene*? *-er*?\n- **Runde 3: småord.** *noen, den, når, hvor*?\n- Din egen feilliste først.\n- Stavekontrollen ser ikke forskjell på *viste* og *visste*.", navn: "Tre runder" },
      { tenk: "Hvorfor ser du lettere feil i andres tekster enn i dine egne?", svar: "I din egen tekst vet du hva det *skulle* stå, og da leser du det. Hos andre må du lese det som faktisk står. Derfor hjelper det å la teksten ligge, skifte skrift eller lese den høyt eller bakfra. Alt som gjør den litt fremmed, gjør deg til en bedre leser." }
    ], oppg: [
      { grad: 1, sp: "Velg riktig ord:\na) " + nn("Eg (viste / visste) ikkje svaret.") + "\nb) " + nn("(Når / Då) eg var liten, budde vi i Botn.") + "\nc) " + nn("Eg må (huske / hugse) nøkkelen."), svar: nn("a) visste b) Då c) hugse") },
      { grad: 2, sp: "Rett bare verbene: «" + nn("Han skriver sakte, men han finner alltid ordet. Vi sitter og venter, og ingen har sovnet.") + "»", svar: nn("«Han skriv sakte, men han finn alltid ordet. Vi sit og ventar, og ingen har sovna.»") },
      { grad: 3, sp: "Rett i tre runder: «" + nn("Vi har lest to bøker i haust. Begge handler om unge som flytter. Forfatterne kommer fra byer på Østlandet, og de skriver om noen som ikkje kjenner naboene sine.") + "»", svar: nn("«Vi har lese to bøker i haust. Begge handlar om unge som flyttar. Forfattarane kjem frå byar på Austlandet, og dei skriv om nokon som ikkje kjenner naboane sine.»") + " Verb: *lese, handlar, flyttar, kjem, skriv*. Substantiv: *forfattarane, byar, naboane* (*bøker* er likt). Småord: *frå, dei, nokon*." },
      { grad: 4, sp: "Gå gjennom de tre siste nynorsktekstene du har skrevet. Lag en feilliste med antall, og skriv 80 ord om hvilke tre feil som gir deg mest igjen for å lære bort til deg selv.", svar: "Et godt svar teller, i stedet for å gjette. De tre vanligste feilene hos mange er sterke verb i presens, flertall av hankjønnsord (*-ar, -ane*) og *noko/nokon/nokre*. Regn ut hvor stor del av feilene de tre står for." },
      { grad: 5, sp: "Lag en korrekturøvelse for en annen: 100 ord på nynorsk med tolv feil, fire av hver type, og en feil stavekontrollen ikke tar. Lag fasit med forklaring på hver feil.", svar: "En god øvelse har feil folk faktisk gjør, og ikke tilfeldige skrivefeil. Fasiten sier *hvorfor*: «*skriver → skriv*, for sterke verb har ingen endelse i presens». Prøv den på noen. Finner de en trettende feil, var den din." }
    ], antall: [0, 1, 1, 0, 1] },
    { navn: "Vent litt", ferd: ["s10-nynorsk-skriv"], km: "KM14191 KM14188 KM14187", inn: [
      nn(`Resten av kapittelet er på nynorsk. Det kjem ikkje til å gjere vondt.

Halvard skreiv essayet sitt på to kveldar. Åsne hadde bedt om ein tekst som «undersøkjer noko du veit meir om enn dei andre». Han lurte lenge på kva det kunne vere. Så lurte han på kvifor han hadde lurt så lenge.`),
      { les: nn("Vent litt"), av: nn("Halvard, 10. trinn"), tekst: VENT },
      nn(`Åsne streka under éin ting med blyant, og det var «Eg får det gratis». I margen skreiv ho: *Denne skal du ikkje stryke.*

### Korleis er det bygt?

Eit **essay** prøver ut ein tanke. Det treng ikkje bevise noko, men det må kome *ein annan stad* enn det starta. Sjå kva Halvard gjer:`),
      { f: byggVent(), t: nn("Oppbygginga av «Vent litt».") },
      nn(`Han byrjar med det folk trur, og seier at det er feil. Så deler han menneska i tre, og det er eit gammalt og godt grep: Den som les, byrjar straks å lure på kva slag som er hans eller hennar. Bollen, skorne og fisken er små, konkrete ting, og dei kjem att til slutt. Då treng han ikkje oppsummere.

Han lånar òg ein tanke, frå Johan Turi, og seier kven han har han frå. Turi skreiv på samisk, og boka hans kom i 1910. Lånet er kort, og Halvard brukar det til å kome vidare, ikkje til å pynte.

### Ein annan sjanger, ei anna stemme

Hodan skreiv òg ein tekst den veka. Ho trong ikkje prøve ut nokon tanke. Ho trong ein jobb.`),
      { les: nn("Søknad på sommarjobb ved Nes bibliotek"), av: "Hodan Warsame", tekst: SOKNAD },
      nn(`Søknaden er like ledig som essayet, men kvar setning har ei oppgåve. Ho svarer på det annonsen spør etter, og ho *viser* i staden for å skryte: Ho skriv ikkje «eg er strukturert», men fortel om lista med 412 bøker. Ho har funne noko biblioteket treng, og som dei ikkje visste at dei mangla. Det er lov å vere litt morosam i ein søknad, éin gong. «Eg har sjekka» er den gongen.`),
      { tab: [[nn("Sjanger"), nn("Lesaren vil ha"), nn("Typisk feil på sidemålet")], [nn("**Søknad**"), nn("bevis på at du kan"), nn("stive frasar henta frå bokmål")], [nn("**Tale**"), nn("setningar som toler å bli sagde"), nn("for lange setningar")], [nn("**Novelle**"), nn("éi hending, få personar"), nn("feil i sterke verb i fortid")], [nn("**Kåseri og essay**"), nn("ei stemme å vere saman med"), nn("trygge ord utan særpreg")], [nn("**Fagartikkel**"), nn("svar på eit spørsmål"), nn("passiv og substantiv i kø")]] },
      nn(`### Nitti minutt

Har du halvannan time, kan du dele han slik:`),
      { tab: [[nn("Tid"), nn("Kva du gjer")], [nn("**15 min**"), nn("Vel oppgåve. Skriv normliste (*vi/me*, *-e/-a*, *skule/skole*). Lag plan med fem stikkord. Finn sluttsetninga.")], [nn("**55 min**"), nn("Skriv. Er du usikker på eit ord, så set eit kryss og skriv vidare. Kan du ikkje ordet, så sei det på ein annan måte.")], [nn("**20 min**"), nn("Tre rundar: verb, substantiv, småord. Slå opp kryssa til slutt.")]] },
      { eks: nn("Du skal skrive «påvirkningen fra sosiale medier er betydelig», men er usikker på halvparten av orda. Kva gjer du?"), f: null, los: [nn("**Kva vil eg seie?** At sosiale medium gjer noko med oss, og at det ikkje er lite."), nn("**Finn verbet:** *påverke*."), nn("**La nokon gjere noko:** *Sosiale medium påverkar oss.*"), nn("**Kor mykje?** *meir enn vi trur*."), nn("**Ferdig:** «Sosiale medium påverkar oss meir enn vi trur.» Ho er kortare enn den du ikkje fekk til, og ho er betre. (Ubestemt fleirtal er *medium*, slik *eit hus* blir *fleire hus*.)")] },
      { feil: nn("Eg skreiv heile teksten på bokmål først og sette han om etterpå."), rett: nn("Skriv på nynorsk frå første ord, med enkle setningar.\n\nSet du om ein ferdig tekst, får du setningar som er laga for eit anna språk, og du brukar opp tida. Arbeidsmåten frå 10A er til øving. På ein prøve skal han sitje i handa.") },
      { regel: nn("- **Normliste** før du skriv.\n- Kjenn **sluttsetninga** før du byrjar.\n- **Skriv om** når du er usikker.\n- **Konkrete ting** gjer teksten levande på alle målformer.\n- Set av **dei siste tjue minutta**, og bruk dei."), navn: nn("Hugs") },
      { visste: nn("Omtrent éin av hundre vaksne stammar, og kring fem av hundre gjer det ein periode i livet, oftast som barn. Ein veit ikkje heilt kvifor. Det kjem ikkje av at ein er nervøs. Lurer du på kva du skal gjere når nokon stammar, er rådet frå fagfolk enkelt: Vent, sjå på dei og lytt til det dei seier. Og er du i tvil, så spør personen sjølv.") }
    ], oppg: [
      { grad: 1, sp: nn("Kva tre slag folk finst det i essayet, og kva slag er bestemora?"), svar: nn("Dei som hjelper til og gjettar ordet, dei som ser ned, og dei som ventar. Bestemora er av det tredje slaget.") },
      { grad: 2, sp: nn("Finn tre konkrete ting i essayet som kjem att. Kva gjer det med teksten?"), svar: nn("Bollen, skorne og ordet *vente* kjem att mot slutten. Det bind teksten saman og gjer at slutten verkar ferdig, utan at han må forklare. Kommoden og fisken er òg konkrete, men dei kjem berre éin gong.") },
      { grad: 3, sp: nn("Skriv ein søknad på 130–160 ord på nynorsk til ein jobb eller eit verv du kunne tenkje deg. *Vis* to ting du kan, med eit døme på kvar."), svar: nn("Eit godt svar seier kva jobben er, svarer på det annonsen spør etter, og har minst to konkrete døme. Det seier når du kan byrje, og kven som kan stadfeste det du skriv. Sjekk verba: *eg søkjer, eg har arbeidd, eg kjem*.") },
      { grad: 4, sp: nn("Skriv eit essay på 300–400 ord på nynorsk om noko du veit meir om enn dei andre i klassa. Bruk ei inndeling (to, tre eller fire slag av noko) og éin tanke du har lånt frå ein annan. Sei kven du har han frå."), svar: nn("Eit godt svar har ei stemme, minst to konkrete ting som kjem att, og ei vending der tanken går ein ny veg. Lånet er kort og har kjelde. Teksten har éi norm heile vegen. Set opp normlista di øvst, så kan den som les, sjå kva du har valt.") },
      { grad: 5, sp: nn("Vel ein tekst du har skrive på bokmål i år, og skriv han på nytt på nynorsk i ein *annan* sjanger (til dømes frå fagartikkel til novelle). Minst 350 ord. Skriv deretter 100 ord om kva som måtte endrast på grunn av sjangeren, og kva som måtte endrast på grunn av språket."), svar: nn("Eit godt svar viser at sjangeren styrer meir enn målforma: synsvinkel, tid, detaljar og slutt. Språket styrer ordval og bøying, og av og til rytmen. Dei beste svara gjev døme frå begge tekstane.") }
    ], antall: 1 },
    { navn: "Test deg selv", km: "KM14191 KM14193 KM14187 KM14194", inn: [
      nn(`Hodan las opp denne novella ein torsdag i april. Ho hadde teke bussen frå Botn til Nesbotn sidan august.`),
      { les: "Rutetabellen", av: "Hodan, 10B", tekst: RUTE },
      { f: kur(), t: nn("Busskuret, tysdag.") },
      nn(`Det vart stille ei stund då ho var ferdig. «Er det sant?» spurte ein ved det kvite bordet attmed vindauget. «Det er ei novelle», sa Hodan. Det var ikkje eit svar, og det var meininga.

### Ho fortel det ikkje

Novella har berre 171 ord. Ho seier ikkje at nokon saknar skulen. Ho seier ikkje at sjåføren er snill, eller at stolane tyder noko. Lesaren får sjå **kva folk gjer**, og må tenkje resten sjølv: Eit heilt minutt med open dør. Ein lysare ring i målinga. Ein mann som brettar saman eit papir.

Legg òg merke til **verba**. Dei er korte og sterke: *gjekk, hang, såg, skreiv, strauk, stod, bore, fekk, las*. Det er ikkje eitt adjektiv for kjensler. Tel dei gjerne: Det finst ingen.

### Fire spørsmål til ein tekst på nynorsk

Når du møter ein ukjend tekst på sidemålet, på ein prøve eller i eit klasserom, kan du bruke desse:

1. **Kva skjer?** Sei det i to setningar, utan å tolke.
2. **Kva blir gjenteke?** Her: døra, minuttet, stolen, kvart over åtte.
3. **Kvar er vendinga?** Leit etter det som *kunne* ha endra alt. Kva gjer personen då?
4. **Kva blir ikkje sagt?** Det er som regel der temaet ligg.

### Før du byrjar på oppgåvene

Lag normlista di først. Fem linjer held:

- *vi* eller *me*
- *-e* eller *-a* i infinitiv
- *vart* eller *blei*
- *skule* eller *skole*
- eitt ord du alltid stavar feil

I novella heiter det «stoppa» og «opna», med *-a*. Det er a-verb. «Køyrde» er eit e-verb. Er du usikker på kva gruppe eit verb høyrer til, kan du slå det opp i Nynorskordboka på ordbokene.no. Der står alle formene, og der står det òg om du har fleire å velje mellom.

Skriv heile setningar når du svarer. På sidemålet er det lett å sleppe unna med stikkord, for då slepp ein å bøye noko. Det er nett difor du ikkje skal gjere det.`)
    ], oppg: [
      { grad: 1, sp: nn("Kva skjer i novella? Skriv to eller tre setningar på nynorsk, utan å tolke."), svar: nn("Til dømes: «Ein skulebuss stoppar kvar morgon ved ein nedlagd skule, sjølv om ingen skal av. Etter ei tid står det stolar i busskuret. Sjåføren får ny rutetabell, men han stoppar likevel.»") },
      { grad: 2, sp: nn("Rett teksten i tre rundar: «Sjåføren stopper bussen. Elevene ser ut av vinduene, men ingen sier noe. Noen har satt to stoler i busskuret.»"), svar: nn("«Sjåføren stoppar bussen. Elevane ser ut av vindauga, men ingen seier noko. Nokon har sett to stolar i busskuret.» Verb: *stoppar, seier, sett*. Substantiv: *elevane, vindauga, stolar*. Småord: *noko, nokon* (vi veit ikkje kven).") },
      { grad: 2, sp: nn("Finn seks sterke verb i fortid i novella. Skriv infinitiv og forma etter *har* til kvart av dei."), svar: nn("Til dømes: *gjekk* (gå, gått), *kom* (kome, kome), *hang* (henge, hange), *såg* (sjå, sett), *skreiv* (skrive, skrive), *strauk* (stryke, stroke), *stod* (stå, stått), *fekk* (få, fått), *las* (lese, lese).") },
      { grad: 3, sp: nn("Kvifor brettar sjåføren saman rutetabellen og legg han i brystlomma? Svar med 60–100 ord på nynorsk, og bruk eitt sitat."), svar: nn("Til dømes: Han har fått ein regel som seier at han ikkje skal stoppe meir. Tidlegare gøymde han seg bak regelen: «Rutetabellen er ikkje endra.» No er han endra, og då må han velje sjølv. Han kastar han ikkje. Han legg han nær hjartet, men i ei lomme der ingen ser han. Det viser at stoppen aldri handla om tabellen. Andre tolkingar er moglege når dei byggjer på teksten.") },
      { grad: 4, sp: nn("Skriv novella vidare, eller skriv ho frå synsvinkelen til den som set ut stolane. 200–250 ord på nynorsk, i fortid, med minst ti sterke verb. Ikkje fortel kva nokon *føler*."), svar: nn("Eit godt svar held på den knappe stilen og let ting og handlingar gjere arbeidet. Sterke verb som passar: *bar, drog, gjekk, kom, sat, stod, såg, visste* (uregelrett), *fann, heldt, let, tok*. Det treng ikkje bli avslørt kvifor personen gjer det.") },
      { grad: 5, sp: nn("Skriv ein samanhengande tekst på 300–350 ord på nynorsk: «Å halde fast ved noko». Bruk «Rutetabellen» og minst éin tekst til frå boka. Vel sjanger sjølv, og skriv ei setning øvst om kva du har valt og kvifor."), svar: nn("Eit godt svar kan samanlikne sjåføren med til dømes Halvard i «Vi åt der vi sat» eller Åsne i lesarbrevet «Vanleg norsk». Det bør drøfte når det er klokt å halde fast, og når det er på tide å sleppe. Sluttkontroll: tre rundar og éi norm.") }
    ] }
  ],
  sam: ["Fire trinn: småord, verb, substantiv, klang.", "Ledig nynorsk har verb, folk som gjør noe, og få genitiver på *-s*.", "Passiv på *-ast* må ha et hjelpeverb foran seg.", "Korrektur i tre runder, og din egen feilliste først.", "Normliste før du skriver. Skriv om når du er usikker.", "Vis med konkrete ting og handlinger, på begge målformer."],
  samf: BOKER["norsk-10"].v.under10(saaLangt10(10), BOKER["norsk-10"].v.under10(BOKER["norsk-10"].v.kjede10("Når du skriver om til nynorsk", [["Småord", "eg, ikkje,|noko", GRA10], ["Verb", "skriv,|har skrive", ROD10], ["Substantiv", "elevar,|elevane", NES10], ["Klang", "les høyt", GRO10]]), BOKER["norsk-10"].v.kjede10("Når du retter", [["1. Verb", "", ROD10], ["2. Substantiv", "", NES10], ["3. Småord", "", GRA10]]))) }
]];
}
