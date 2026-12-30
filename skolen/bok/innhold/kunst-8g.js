/* Kunst og håndverk 8, kapittel 7: å slå opp i. Farger, verktøy, sting, skjøter, materialer, tegning og målestokk, tidslinje, bildeord og krediteringen av bildene. */
{
const { S, ROD, GRONN, BLA, GUL, GRA, TRE, BJORK, P, C, R, G, TX, strek, pil, fig, seri, spor, kv, mm } = BOKER["kunst-8"].v;
const stor = t => t[0].toUpperCase() + t.slice(1), vt = (id, t) => ({ f: F.verktoy(id, { b: 120, alt: stor(F.VERKTOY[id].navn) }), t: `**${stor(F.VERKTOY[id].navn)}:** ${t}` }), vm = id => ({ f: F.vaskemerke(id, { b: 72 }), t: F.VASKEMERKE[id] }), sk = id => ({ f: F.treskjot(id, { b: 280, vis: "begge" }), t: `**${stor(F.TRESKJOT[id].navn)}:** ${F.TRESKJOT[id].om}` });
// Alle bildene i boka, også de som står i oppgavene. Sjekket med skript mot den ferdige siden.
const VERK = "vinternatt marc_tiger melkepiken haaret_flettes eplekurv paris_regn amishteppe popova mackintosh blaatt_interior malevitsj tiffany borgund baade_borgund baatturen roros savio_gumppet murnau innhostning iriser japansk_lykt cameron kampen ikatkappe katedral_sol katedral_blaa rod_fuji dragekrukke marc_hund klee_line kornstaur boscoreale maanekrukke buerbreen pikene_broen revue_blanche benin_plate moche rosekiste mondrian_rute hine kollwitz_selv leyster labille_guiard soverommet stetind thonet solje dresser navajo macke maanen savio_reinokser torvmyr trett tughra boccioni".split(" ");
const malestokk = () => fig(640, 200, seri(4, i => { const b = [240, 120, 48, 24][i], x = [10, 280, 440, 540][i]; return G(x, 20, 1, R(0, 120 - b * .5, b, b * .5, "#dfe6ea", 1, 2) + TX(b / 2, 146, ["1 : 1", "1 : 2", "1 : 5", "1 : 10"][i], { s: 20, v: 700 }) + TX(b / 2, 172, ["100 mm", "50 mm", "20 mm", "10 mm"][i], { s: 18, v: 500, f: BLA })); }), "Den samme klossen tegnet i fire målestokker. 1 til 1 er 100 millimeter, 1 til 2 er 50, 1 til 5 er 20, og 1 til 10 er 10 millimeter.");

BOKER["kunst-8"].mer.push(() => [
{ navn: "Å slå opp i", laer: ["å finne fram til fakta mens du arbeider", "å bruke tabeller, tegninger og ordlister som verktøy"],
  inn: [`Dette kapitlet leser du ikke fra begynnelse til slutt. Ha det oppslått på benken. Først kommer farge, tegning og målestokk, så verktøy, tre og skjøter, og så sting, stoff og leire. Etter det får du fire bilder å øve deg på, og til slutt tidslinjen, bildeordene og hvor bildene kommer fra.`],
  del: [
    { navn: "Farge, tegning og målestokk", km: "KM13546 KM13550", inn: [
      { f: F.fargesirkel({ deler: 12, navn: true }), t: "Fargesirkelen med tolv farger. Trenger farge. Farger rett overfor hverandre er komplementære." },
      { tab: [["Du vil ha", "Bland", "Husk"], ["oransje", "gul + litt rød", "begynn med det lyse"], ["grønn", "gul + litt blå", "blå tar fort over"], ["fiolett", "rød + blå", "kald rød gir renest"], ["brun", "rød + grønn", "eller oransje + litt blå"], ["dempet farge", "fargen + litt av motsatt", "gir skygger med liv"], ["lysere", "fargen inn i hvit", "ikke omvendt"], ["mørkere", "+ mørk blå eller brun", "svart gjør fort grått"]] },
      { rad: [{ f: F.fargetrapp("blå", { slag: "lyshet", n: 6 }), t: "**Lyshet:** hvor lys eller mørk" }, { f: F.fargetrapp("blå", { slag: "metning", n: 6 }), t: "**Metning:** hvor klar eller grå" }] },
      { regel: `**Skjerm og trykk er ikke det samme.** Skjermen blander *lys* (rød, grønn, blå), og alt til sammen blir hvitt. Trykkeriet blander *farge* (cyan, magenta, gul, svart), og alt til sammen blir mørkt. Derfor ser et bilde ofte dusere ut på papir.`, navn: "RGB og CMYK" },
      `### En farge du skal treffe
      1. Finn ut hvilken av de tolv den ligner mest på, og bland den først.
      2. Sammenlign lysheten. Knip øynene halvt igjen, så forsvinner fargen, og du ser bare lyst og mørkt.
      3. Demp med motsatt farge, en dråpe om gangen.
      4. Stryk en prøve på papir, og la den tørke. Akryl blir mørkere når den tørker, og vannfarge blir lysere.
      5. Skriv oppskriften ved siden av: «tre deler gul, én del rød, litt hvit». Da kan du lage mer.

      **Hud** er aldri én farge. Begynn med oransje, og juster med hvit, gul, brun, rød eller blå. Det finnes ikke én «hudfarge», og skyggen i et ansikt er ofte kaldere enn resten.`,
      { rad: [{ f: F.kroppsform("kule", { lys: "venstre", stil: "blyant" }), t: "Lys fra venstre" }, { f: F.kroppsform("sylinder", { lys: "venstre", stil: "blyant" }), t: "Sylinder: jevn overgang" }, { f: F.kroppsform("terning", { lys: "venstre", stil: "blyant" }), t: "Terning: tre toner" }], t: "Fem steder å se etter: lyspunkt, halvtone, kjerneskygge, gjenskinn og slagskygge" },
      `### Perspektiv på et kvarter
      **Horisonten** er i høyde med øynene dine. **Forsvinningspunktet** ligger på horisonten, og alle linjer som går rett innover i bildet, møtes der. Loddrette linjer er loddrette. Det du er over, ser du oversiden av. På 9. trinn går dere videre med rom og gater.`,
      `### Når tegningen ikke stemmer
      - Snu arket på hodet, eller se på det i et speil. Da oppdager du skjevheter du har vent deg til.
      - Hold blyanten loddrett foran motivet. Hva ligger rett under hva?
      - Mål den største bredden mot den største høyden. Stemmer det på arket?
      - Tegn mellomrommene i stedet for tingen.
      - Er alt like grått, mangler det svarteste og det hviteste. Finn dem, og sett dem først.
      - Fortsett ved siden av i stedet for å viske. En skisse med tre forsøk viser mer enn ett rent ark.`,
      { f: F.perspektiv("rom", { linjer: true }), t: "Ettpunktsperspektiv", stor: true },
      `### Målestokk`,
      { f: malestokk(), t: "En kloss på 100 mm" },
      { tab: [["Målestokk", "1 cm på arket er", "Brukes til"], ["1 : 1", "1 cm", "små ting"], ["1 : 5", "5 cm", "møbler"], ["1 : 10", "10 cm", "møbler, dører"], ["1 : 50", "50 cm", "rom, modeller av hus"], ["1 : 100", "1 m", "hele hus"], ["1 : 200", "2 m", "tomter og plasser"]], t: "Fra virkelig til tegning: del. Fra tegning til virkelig: gang." },
      `### Regn før du klipper
      Nesten alle feil i materialet kan oppdages på papir. Her er regnestykkene du har brukt i boka.`,
      { tab: [["Du skal finne", "Regn slik", "Eksempel"], ["stoff med sømrom", "ferdig mål + sømrom på begge sider", "40 + 1 + 1 = 42 cm"], ["del mellom to bein", "hele bredden − begge beina", "360 − 30 − 30 = 300 mm"], ["lengden på en list", "alle delene + ett sagspor per kutt", "3 · 200 + 2 · 2 = 604 mm"], ["våt leire", "ferdig mål : (1 − krymping)", "9 cm : 0,9 = 10 cm"], ["kant rundt et trykk", "(arket − plata) : 2", "(14 − 10) : 2 = 2 cm"], ["ruter på veggen", "veggen : antall ruter", "300 : 6 = 50 cm"], ["rampe", "høyden · 15", "40 · 15 = 600 cm"], ["krok til et bilde", "145 + halve høyden − snora", "145 + 20 − 6 = 159 cm"]], t: "Leira i eksemplet krymper 10 %. Mål alltid krympingen i din egen leire." },
      `### Strekene på en arbeidstegning
      - Tykk, hel strek: kanter du ser.
      - Stiplet strek: kanter som er skjult.
      - Tynn strek med piler: mål. Målene står i millimeter, og det skrives ikke «mm».
      - Strek og prikk: midtlinje.

      Skriv alltid målestokken på tegningen, og tegn en liten målelinje ved siden av. Blir arket kopiert i en annen størrelse, er tallet feil, men målelinja er fortsatt riktig.`,
      { rad: [{ f: F.skrift("grotesk", "Fram", { navn: true }), t: "Rolig og tydelig" }, { f: F.skrift("antikva", "Fram", { navn: true }), t: "Med seriffer, god i lang tekst" }, { f: F.skrift("plakat", "Fram", { navn: true }), t: "Smal og fet, til store ord" }], t: "Tre slags skrift" }
    ], oppg: [
      { grad: 1, sp: "Hvilken farge står rett overfor blå i fargesirkelen?", svar: "Oransje." },
      { grad: 3, sp: "Du har blandet en altfor sterk grønnfarge. Hvordan demper du den uten å gjøre den mørk?", svar: "Bland inn litt rød, som er motsatt av grønn, og eventuelt litt hvitt om den blir for mørk." },
      { grad: 2, sp: "Et bord er 120 cm langt. Hvor langt blir det i 1 : 10 og i 1 : 50?", svar: "120 : 10 = 12 cm. 120 : 50 = 2,4 cm." },
      { grad: 3, sp: "På en plan i 1 : 200 er en plass 7,5 cm lang. Hvor lang er den i virkeligheten?", svar: "7,5 · 200 = 1500 cm = 15 m." }
    ] },

    { navn: "Verktøy, tre og skjøter", km: "KM13546 KM13548", inn: [
      `### Måle og merke`,
      { rad: [vt("meterstokk", "lange, rette streker"), vt("vinkel", "rett på kanten, 90 grader"), vt("smygvinkel", "overfører en skrå vinkel"), vt("sykritt", "merker som kan børstes bort")] },
      `### Sage, bore og hugge`,
      { rad: [vt("ryggsag", "nøyaktige kutt i lister"), vt("fuksvans", "lengre kutt i bord"), vt("lovsag", "buer i tynt tre"), vt("gjaeringskasse", "styrer 45 og 90 grader")] },
      { rad: [vt("stemjern", "spor og hull med rett kant"), vt("huljern", "runde spor"), vt("klubbe", "slår på jern uten å skade skaftet"), vt("sveiv", "borer for hånd")] },
      { rad: [vt("spikkekniv", "bort fra deg, og sitt når du spikker"), vt("tvinge", "holder fast, med trebit imellom"), vt("rasp", "tar mye fort"), vt("sandpapir", "80, 120, 180, med fibrene")] },
      `### Stoff, papir, leire og trykk`,
      { rad: [vt("stoffsaks", "bare til stoff"), vt("sprettekniv", "åpner sømmer"), vt("strykejern", "presser sømmer"), vt("papirkniv", "tre lette drag langs stål")] },
      { rad: [vt("leireskjaerer", "deler leire"), vt("kjevle", "plater med jevn tykkelse"), vt("linokniv", "hendene bak eggen"), vt("valse", "tynt, jevnt lag farge")] },
      { tab: [["Før du begynner", "Hvorfor"], ["Arbeidet er festet", "Begge hendene blir frie, og ingenting glipper."], ["Hår, snorer og løse ermer er unna", "Det som går rundt, trekker inn."], ["Briller på ved boring og hogging", "Øyet reparerer seg ikke som huden."], ["Hansker *av* ved bor og sag som går rundt", "Hansken kan dra hånda med seg."], ["Du vet hvor nødstoppen er", "I en ulykke leter ingen."], ["Læreren har vist deg maskinen", "Du bruker den bare der du har fått opplæring og læreren sier ja."]], t: "Sjekkliste på veggen" },
      `### Skjøter
      Spør tre ting før du velger: Hvilken vei blir skjøten dratt? Skal den synes? Har du verktøy til å lage den nøyaktig? En enkel skjøt som passer, er sterkere enn en vanskelig som glipper.`,
      { rad: [sk("butt"), sk("plugg")] }, { rad: [sk("tapp"), sk("kryss")] }, { rad: [sk("gjaering"), sk("sink")] },
      { tab: [["Tre", "Kjennetegn", "Godt til"], ["gran", "lyst, lett, mykt", "bygg, modeller"], ["furu", "rødgul, tydelige ringer", "møbler, lister"], ["bjørk", "hardt, seigt, jevnt", "redskap, stolbein"], ["osp", "nesten hvitt, fliser lite", "spikking"], ["eik", "tungt, svært hardt", "det som skal vare"], ["kryssfiner", "sterkt alle veier", "plater, bunner"], ["MDF", "glatt, støver mye", "maler, med maske"]], t: "Treslag og plater" },
      `### Når det går galt i tre
      - **Treet sprekker ved skruen:** Forbor med et bor som er litt tynnere enn skruen, og hold deg minst 2 cm fra enden.
      - **Snittet blir skjevt:** Sag på avfallssiden av streken, med lange, rolige drag. La sagen gjøre jobben.
      - **Skjøten glipper:** Lim fyller ikke hull. Lim inn en tynn flis, og puss den jevn etterpå.
      - **Det kommer flis på baksiden når du borer:** Legg et stykke avfallstre under.
      - **Limsøl:** Tørk med fuktig klut med en gang. Tørt lim gir lyse flekker under oljen.
      - **Hakk i flata:** En dråpe vann og et lunkent strykejern med klut imellom kan løfte fibrene igjen.`,
      { regel: `**Kutt:** Trykk en ren klut mot såret, og hold hånda høyt. Si fra med en gang.

      **Brannskade:** 20 minutter under lunkent, rennende vann.

      **Noe i øyet:** Ikke gni. Skyll med lunkent vann, og få hjelp av en voksen.

      **Alvorlig skade:** Ring 113.`, navn: "Hvis noen blir skadet" }
    ], oppg: [
      { grad: 1, sp: "Hvilket verktøy bruker du? a) tegne en strek 90 grader på kanten b) skjære en bue i 4 mm finer c) sage en list i 45 grader", svar: "a) vinkelhake b) løvsag c) ryggsag i gjæringskasse" },
      { grad: 4, sp: "En hanske beskytter mot fliser. Hvorfor skal den likevel av når du bruker drill eller søylebor?", svar: "Stoffet kan hekte seg i boret, og da blir hele hånda dratt inn før du rekker å slippe. Faren for det er mye verre enn en flis." },
      { grad: 4, sp: "Du skal lage en skuff som dras ut hver dag i tjue år. Hvilken skjøt velger du foran, og hvorfor ikke gjæring?", svar: "Sinking (svalehale). Tennene er bredest ytterst, så skuffen ikke kan dras fra hverandre. En gjæring har bare limflaten og må forsterkes, og hvert drag i skuffen virker rett på limet." }
    ] },

    { navn: "Sting, stoff og leire", km: "KM13546 KM13547", inn: [
      { rad: [{ f: F.teknikk("forsting", 3, { nr: false }), t: "**Forsting:** tråkle, rynke, pynte. Går fort, men er svakt." }, { f: F.teknikk("attersting", 3, { nr: false }), t: "**Attersting:** søm som skal holde. Går halvveis tilbake for hvert sting." }] },
      { rad: [{ f: F.teknikk("kastesting", 2, { nr: false }), t: "**Kastesting:** over kanten, så stoffet ikke rakner." }, { f: F.teknikk("tungesting", 3, { nr: false }), t: "**Tungesting:** fast og synlig kant på ull og filt." }] },
      `### Fald
      Brett 1 cm, press, brett 2 cm til, press igjen, og sy langs den innerste kanten. Til faldet trenger du 3 cm ekstra stoff.`,
      { f: F.teknikkark("fald", { til: 2, tekst: true, min: 230 }), stor: true }, { f: F.teknikkark("fald", { fra: 3, tekst: true, min: 230 }), stor: true },
      `### Stoppe et hull
      Vev over hullet med garn i samme tykkelse: først tråder den ene veien, så over og under den andre veien. Begynn en centimeter utenfor hullet, der stoffet er friskt.`,
      { f: F.teknikkark("stoppe", { til: 2, tekst: true, min: 230 }), stor: true }, { f: F.teknikkark("stoppe", { fra: 3, tekst: true, min: 230 }), stor: true },
      `### Finn trådretningen
      Se etter jarekanten, den faste kanten langs stoffet. Trådretningen går langs den. Mangler kanten, drar du i stoffet: Det gir seg minst langs renningen, litt mer på tvers og mest på skrå. Pila på et mønster skal ligge langs trådretningen. Vask og press stoffet før du klipper, så krymper det nå og ikke i det ferdige plagget.`,
      `### Vaskemerker`,
      { rad: ["vask30", "vask40", "vask60", "handvask"].map(vm) },
      { rad: ["ikkevask", "ikkeblek", "ikketrommel", "trommellav"].map(vm) },
      { rad: ["strykkald", "strykmiddels", "strykvarm", "ikkestryk"].map(vm) },
      `Prikkene på strykejernet betyr varme: én er lav, tre er høy. Et kryss betyr alltid «ikke».`,
      { tab: [["Stoff", "Kommer fra", "Husk"], ["bomull", "frøhår på en plante", "krymper litt i første vask"], ["lin", "stengelen på en plante", "sterkt, krøller"], ["ull", "sau", "vask kjølig, tover seg"], ["silke", "silkelarven", "sterk og blank"], ["polyester", "olje eller flasker", "smelter ved høy varme"]], t: "Fibre" },
      `### Når det går galt på symaskinen
      - **Tråden blir til et rede på undersiden:** Overtråden ligger ikke riktig. Løft trykkfoten, og tre på nytt.
      - **Maskinen hopper over sting:** Bytt nål. En nål er god i omtrent åtte timer.
      - **Sømmen rynker seg:** Spenningen er for høy, eller du drar i stoffet. Styr bare, og la maskinen mate.
      - **Nåla brekker:** Slå av maskinen, og finn alle bitene før du fortsetter.
      - **Sømmen ble feil:** Sprett hver fjerde løkke på den ene siden, og dra ut tråden på den andre.`,
      { tab: [["Leire", "Hvordan den er", "Hva du kan gjøre"], ["våt", "myk, klistrer", "forme, elte"], ["lærhard", "stiv, men kjølig", "sette sammen, skjære, pusse"], ["knusktørr", "lys og sprø", "vente, løfte med to hender"], ["råbrent", "hard, suger vann", "glasere"], ["glasurbrent", "tett og blank", "bruke"]], t: "Leire på vei" },
      `### Når det går galt i leire
      - **Sprekk ved hanken:** Koppen og hanken hadde ulik fuktighet. Neste gang lar du dem ligge sammen under plast til dagen etter.
      - **Sprekk i bunnen:** Den tørket sist, eller den var ikke presset. Press med tommelen, og tørk opp ned.
      - **Plata bøyer seg:** Den er løftet i én ende. Snu den mellom to fjøler, og tørk med lett vekt på.
      - **Den gikk i stykker i ovnen:** Den var ikke tørr helt inn, eller hadde en lukket hulning. Tykke deler hules ut, og alle hulrom må ha et lite hull.
      - **Overflaten sprekker mens du former:** Leira er for tørr. Fukt fingrene, ikke hele biten.
      - **Glasuren rant ned:** Laget var for tykt, eller den gikk for langt ned. Hold de nederste 5 millimeterne og hele foten fri.`
    ], oppg: [
      { grad: 2, sp: "Hvilket sting velger du? a) feste en lapp som skal tåle vask b) holde to stykker sammen mens du prøver c) stoffet rakner i kanten", svar: "a) attersting, eller tungesting på ull og filt b) forsting (tråkling) c) kastesting" },
      { grad: 3, sp: "En pose skal være 40 cm høy når den er ferdig, med fald på 3 cm øverst og 1 cm sømrom i bunnen. Hvor høyt må stoffet være?", svar: "40 + 3 + 1 = 44 cm (når for- og bakstykket klippes hver for seg)." },
      { grad: 1, sp: "I hvilken tilstand skal leira være når du setter hank på en kopp?", svar: "Lærhard, både koppen og hanken. Da krymper de likt." }
    ] },

    { navn: "Se lenge: fire bilder til", km: "KM13554 KM13553", inn: [
      `Folk bruker ofte bare noen sekunder på hvert bilde på et museum. Her er fire som tåler mye mer. Til hvert bilde hører det et ord fra tidligere i boka, og en liten ting du skal gjøre med blyant. Bruk ett bilde når du har ti minutter til overs, eller når du står fast i ditt eget arbeid.`,
      `### Én farge er nok
      Harald Sohlberg så disse fjellene i Rondane på skitur i 1899 og begynte å skisse på toget hjem. Maleriet ble ferdig i 1914. Det ligger femten år med prøver mellom.`,
      kv("vinternatt", 400),
      `**Se:** Let etter det som *ikke* er blått. Det er svært lite. Se så på trærne. De står på begge sider, som gardiner, og gjør at blikket ditt må inn mellom dem.

      **Undersøk:** Fjellene er lysere enn himmelen. Vanligvis er det omvendt. Hva er det da som lyser? Bildet er nesten **monokromt**, altså i én farge, og da er det *lysheten* som må bære hele rommet.

      **Prøv:** Tegn de tre største formene i 6 × 7 cm med bare to toner. Bytt så om på dem, så himmelen blir lys og fjellet mørkt. Hvilken er stillest?`,
      `### Hva er tiger, og hva er skog?
      Franz Marc skar dette i tre i 1912. Han hadde bare svart og hvitt, akkurat som du hadde på den ene plata i kapittel 4.`,
      kv("marc_tiger", 380),
      `**Se:** Finn øyet. Finn så halen, og følg den hele veien tilbake til kroppen. Det er et dyr til i bildet. Hvor?

      **Undersøk:** Stripene på tigeren og bladene i skogen er skåret med de samme formene. Noen steder er dyret svart på hvitt, andre steder hvitt på svart. Slik kan **mellomrommet** være like viktig som tingen. Kamuflasje virker på samme måte.

      **Prøv:** Tegn et dyr eller en ting som omriss. Fyll både tingen og bakgrunnen med samme slags striper. Hvor lite kan du endre før den forsvinner helt? Hva må du beholde?`,
      `### Lys fra ett vindu
      Johannes Vermeer malte denne kvinnen omkring 1660. Hun heller melk. Mer skjer det ikke.`,
      kv("melkepiken", 290),
      `**Se:** Hold en finger over vinduet. Kan du fortsatt si hvor lyset kommer fra? Se på veggen bak henne. Den er mørk der hun er lys, og lys der hun er mørk. Slik får hun en tydelig kant uten at han har tegnet noen strek.

      **Undersøk:** På brødet ligger det små, lyse prikker. De er ikke slik brød ser ut på nært hold, men de får skorpa til å virke sprø. Det er **tekstur** laget med maling. Let også etter spikeren og hullene i veggen. Hvorfor tok han dem med?

      **Prøv:** Sett et glass ved et vindu. Legg et ark bak som er mørkt på halve og lyst på halve. Tegn glasset, og la bakgrunnen lage kantene der det går.`,
      `### Ingen ser på oss
      Christian Krohg malte *Håret flettes* omkring 1888. De to er opptatt med sitt.`,
      kv("haaret_flettes", 320),
      `**Se:** Hvor er det varmt, og hvor er det kaldt? Hvor møtes de to? Akkurat der er hendene.

      **Undersøk:** Vi står tett bak dem, og stolryggen er kuttet av kanten. **Utsnittet** gjør at vi nesten er i rommet. Vi ser ikke ansiktet til den minste. Likevel vet vi noe om hvordan de har det sammen. Hva er det i bildet som sier det?

      **Prøv:** Tegn to personer som gjør noe sammen, sett bakfra, med høyst femten streker. Ingen ansikter. Vis den til en annen og spør: Kjenner de hverandre godt?`,
      { tab: [["Bilde", "Fagord", "Bruk det i"], ["Vinternatt i Rondane", "lyshet, monokrom", "maling, foto"], ["Tiger", "mellomrom, kontrast", "linosnitt, merker"], ["Melkepiken", "sidelys, tekstur", "foto, tegning"], ["Håret flettes", "utsnitt, varmt og kaldt", "komposisjon, plakat"]], t: "Fire bilder, og hvor du kan låne grepet" },
      { snakk: "Velg ett av de fire bildene. Den ene sier bare hva som er *der*. Den andre sier bare hva det *kan bety*. Bytt etter to minutter. Når sa dere noe den andre ikke hadde sett?" }
    ], oppg: [
      { grad: 1, sp: "Hvilket av de fire bildene er et trykk, og hvordan kan du se det?", svar: "Tiger. Det har bare svart og hvitt (papiret), flatene er jevne og har skarpe kanter, og du ser spor etter jernet i de hvite feltene." },
      { grad: 2, sp: "Hva heter det når et bilde nesten bare er malt i én farge?", svar: "Monokromt." },
      { grad: 2, sp: "Sett de fire bildene i rekkefølge etter alder.", svar: "Melkepiken (ca. 1660), Håret flettes (ca. 1888), Tiger (1912), Vinternatt i Rondane (1914)." },
      { grad: 3, sp: "Vinternatt i Rondane er 160 cm høyt og 180 cm bredt. Du skal lage en skisse som er 9 cm bred med samme form. Hvor høy blir den?", svar: "180 : 9 = 20, så målestokken er 1 : 20. 160 : 20 = 8 cm." },
      { grad: 4, sp: "Sammenlign Vermeer og Krohg. Skriv én likhet og én forskjell om lys, farge eller utsnitt, og pek på noe i hvert bilde.", svar: "For eksempel: Likt: Begge viser en stille stund med hverdagsarbeid, og ingen ser på oss. Begge setter blått mot en varm farge. Ulikt: Vermeer viser nesten hele rommet, og lyset kommer tydelig fra vinduet til venstre. Krohg står tett på, kutter stolen og viser ikke hvor lyset kommer fra." },
      { grad: 5, sp: "Sohlberg brukte femten år på Vinternatt i Rondane. Blir et bilde bedre av at det tar lang tid? Bruk også et bilde som er laget fort, eller et av dine egne arbeider.", svar: "Et godt svar skiller mellom tid og det tida brukes til. Lang tid gir mulighet til å prøve og velge bort, og Sohlberg fant fram til et svært enkelt bilde. Men en rask skisse kan ha liv som forsvinner når den blir pusset på, og et fotografi kan tas på et øyeblikk etter at fotografen har ventet lenge. Svaret bør bygge på noe som kan pekes på i bildene." }
    ] },

    { navn: "Å snakke om bilder, og bildene i boka", km: "KM13554", inn: [
      { tab: [["Ord", "Spør deg selv"], ["motiv", "Hva forestiller det?"], ["komposisjon", "Hvordan er delene plassert?"], ["utsnitt", "Hva er kuttet bort?"], ["kontrast", "Hvor er forskjellen størst?"], ["valør", "Hvor lyst eller mørkt er det?"], ["linje", "Hvor fører den blikket?"], ["rytme", "Hva gjentar seg?"], ["tekstur", "Hvordan ville det kjentes å ta på?"], ["kontekst", "Når, hvor og for hvem ble det laget?"]], t: "Ord til å snakke om bilder" },
      { regel: `1. **Se:** Ett minutt uten å si noe.
      2. **Beskriv:** Bare det som er der.
      3. **Undersøk:** Hvilke virkemidler er brukt, og hva gjør de?
      4. **Tolk:** Hva kan det handle om? Pek på det som får deg til å tro det.
      5. **Vurder:** Hva mener du, *fordi* …?

      To som ser på det samme bildet, kan tolke det ulikt, og begge kan ha gode grunner. En tolkning er god når den bygger på noe som er i bildet, og når den forklarer mer enn én detalj. Den er svak når den passer til et hvilket som helst bilde. Vet du når og hvor verket ble laget, kan tolkningen bli en annen. Gå da tilbake til trinn 2, og se om du hoppet over noe. Skriv gjerne ned to tolkninger før du velger.`, navn: "Fem trinn foran et bilde" },
      { f: F.kunsttid({ ider: ["boscoreale", "benin_plate", "leyster", "katedral_sol", "kornstaur", "murnau", "popova", "klee_line"], fra: -100, til: 1930 }), t: "Åtte av verkene i boka på en tidslinje", stor: true },
      { tab: [["Når", "Retning", "Se etter"], ["1600-tallet", "barokk", "sterkt lys, bevegelse"], ["ca. 1800–1850", "romantikk", "vill natur, stemning"], ["ca. 1850–1890", "realisme", "vanlige folk, arbeid"], ["1870- og 80-årene", "impresjonisme", "lys og øyeblikk"], ["ca. 1890–1910", "jugend", "planter, svungne linjer"], ["fra ca. 1905", "ekspresjonisme", "følelser, sterk farge"], ["fra 1907", "kubisme", "flere synsvinkler"], ["fra ca. 1910", "abstrakt", "form uten motiv"], ["1916 og 1924", "dada, surrealisme", "protest, drøm"]], t: "Omtrentlige år. Retningene overlapper hverandre." },
      `### Skriv om et bilde
      En kort tekst om et bilde kan bygges slik: Først hvem, hva og når. Så én ting leseren skal legge merke til. Så hvordan det er gjort. Til slutt hva det gjør med deg, eller hva du lurer på.

      «*To reinokser* er et tresnitt av John Savio fra omtrent 1922. Hornene griper i hverandre midt i bildet. Himmelen er nesten tom, mens bakken er skåret med mange korte kutt, og rett under dyrene er den nesten helt svart. Derfor samler all uroen seg rundt beina og hornene. Jeg lurer på hvem av dem som gir seg først.»

      ### Bruk andres bilder riktig
      Den som lager et bilde, har **opphavsrett** til det. Den varer til 70 år etter utgangen av det året kunstneren døde. Etter det er verket **falt i det fri**. Fotografier av kunst kan ha egne regler, så se etter hva museet skriver. **CC0** betyr at alle kan bruke bildet. **CC BY** betyr at du må skrive hvem som har laget det.

      Skriv alltid: *kunstner, tittel, år, hvor bildet er hentet*. Mange museer har samlingen sin åpent på nettet, også Nasjonalmuseet. Der kan du søke på et motiv, en teknikk eller et sted, og se hvor ulikt den samme tingen er blitt laget.`,
      `### Bildene i boka
      Alle kunstverkene i boka er ekte og er falt i det fri, altså fritt til bruk. Fotografiene av dem er lagt ut av museene eller fotografene med fri lisens. Her står hvor de kommer fra. Tegningene er laget til Skolen.`,
      ...[0, 1, 2].map(i => ({ f: `<div style="font-size:.84em">` + F.kunstkilder(VERK.slice().sort((a, b) => F.KUNST[a].t.localeCompare(F.KUNST[b].t, "nb")).filter((_, n, l) => Math.floor(n * 3 / l.length) === i)) + "</div>" }))
    ], oppg: [
      { grad: 2, sp: "Er dette beskrivelse eller tolkning? a) Kvinnen ser ned. b) Kvinnen er ensom. c) Bakgrunnen er mørkere enn ansiktet.", svar: "a) beskrivelse b) tolkning c) beskrivelse" },
      { grad: 5, sp: "Velg et bilde i boka du ikke likte. Gå gjennom de fem trinnene. Endret noe seg?", svar: "Svaret er ditt eget. Det er godt når trinn 2 ikke har meninger i seg, når tolkningen peker på noe i bildet, og når du kan si hva som endret seg, eller hvorfor ingenting gjorde det." }
    ] }
  ],
  sam: ["Slå opp mens du arbeider, ikke etterpå.", "Oppgi alltid kunstner, tittel og hvor bildet kommer fra."] }
]);
}
