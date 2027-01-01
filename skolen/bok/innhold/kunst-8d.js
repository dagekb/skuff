/* Kunst og håndverk 8, kapittel 4: trykk og kunst. Rammen står øverst i kunst-8.js. Avisa under setet er sporet til 14. april 1951, og «O. S.» er det falske sporet som peker mot båtbyggeren. */
{
const { S, ROD, GRONN, BLA, GUL, GRA, PAPIR, TRE, BJORK, STAL, MORK, P, C, E, R, G, TX, strek, pil, fig, inn, seri, klipp, stol, TONER, spor, arbeid, sjekk, kv, steg, mm } = BOKER["kunst-8"].v;

// Avisavtrykket i den blå malingen, speilvendt
const avtrykk = () => { const s = 'font-family="Kildeserif,Georgia,serif"', t = TX(270, 48, "HALLVIK TIDENDE", { s: 34, f: "#2d3f55", v: 700, k: s }) + strek("M30 62H510", "#2d3f55", 2) + TX(270, 88, "lørdag 14. april 1951", { s: 25, f: "#2d3f55", v: 600, k: s }) + strek("M30 100H510", "#2d3f55", 2) + TX(150, 130, "Sildefisket slutt", { s: 21, f: "#2d3f55", v: 700, k: s }) + TX(400, 130, "Nye rasjoner", { s: 21, f: "#2d3f55", v: 700, k: s });
  return fig(600, 190, klipp(`<rect x="4" y="4" width="592" height="180" rx="6"/>`, R(4, 4, 592, 180, BJORK, 6, 0) + P("M4 4H596V164Q520 176 430 160T250 168T90 156T4 166Z", "#7ba3c6", 0) + seri(4, i => strek(`M4 ${50 + i * 36}q150 -9 300 0t292 -2`, "#6a93b7", 2)) + `<g transform="translate(570 0) scale(-1 1)" opacity=".85">${t}</g>`) + R(4, 4, 592, 180, "none", 6, 2.4), "En list med gammel, blå maling. I malingen er det avtrykk av avisbokstaver. Teksten er speilvendt.", 600); };
// Passmerker: arket ligger likt for begge platene
const pass = () => fig(640, 290, seri(3, i => G(10 + i * 212, 10, 1, R(0, 0, 196, 196, "#f7f2e6", 3, 2) + strek("M0 28V0H28M168 196H196V168", ROD, 5) + (i !== 1 ? R(28, 28, 140, 140, "#e8c56a", 2, i === 2 ? 0 : 2) : "") + (i ? (i === 1 ? R(28, 28, 140, 140, "#fff", 2, 2) : "") + (i === 1 ? `<g transform="translate(196 0) scale(-1 1)">` : "<g>") + G(56, 158, .115, stol({ tone: "neg", w: 14, hull: 0 }).replace(/fill="#fff"/g, 'fill="#33415c"').replace(/stroke="[^"]*"/g, 'stroke="#33415c"')) + "</g>" : "") + TX(98, 226, ["plate 1: lys", "plate 2: mørk", "ferdig trykk"][i], { s: 19 }))) + TX(320, 272, "De røde vinklene er merker på underlaget.", { s: 18, v: 500 }), "Tre ruter: først en gul flate, så en plate med en mørk stol, og til slutt stolen trykt oppå den gule flaten. Røde vinkler i hjørnene viser hvor arket skal ligge.");
// Skissen og veggen med like mange ruter
const rutenett = () => { const m = (b, h, n, k) => klipp(`<rect width="${b}" height="${h}"/>`, R(0, 0, b, h, "#eef3f1", 0, 0) + P(`M0 ${h * .75}Q${b * .3} ${h * .5} ${b * .55} ${h * .72}T${b} ${h * .62}V${h}H0Z`, "#6f9a86", 0) + C(b * .76, h * .3, h * .13, GUL, 0) + P(`M${b * .3} ${h * .78}V${h * .3}L${b * .42} ${h * .16}L${b * .54} ${h * .3}V${h * .78}Z`, "#fff", 2 * k)) + seri(7, i => strek(`M${b * i / 6} 0V${h}`, GRA, 1.4)) + seri(5, i => strek(`M0 ${h * i / 4}H${b}`, GRA, 1.4)) + R(b * n[0] / 6, h * n[1] / 4, b / 6, h / 4, "none", 0, 4, ROD);
  return fig(640, 330, G(20, 100, 1, m(150, 100, [2, 1], .7) + TX(75, 128, "skissen", { s: 18 }) + TX(75, 152, "15 × 10 cm", { s: 18, f: BLA })) + pil(190, 150, 236, 150) + G(250, 14, 1, m(378, 252, [2, 1], 1.4) + TX(189, 280, "veggen", { s: 18 }) + TX(189, 304, "3 × 2 m", { s: 18, f: BLA })), "En liten skisse og en stor vegg med det samme rutenettet, seks ruter bortover og fire nedover. Den samme ruta er merket på begge."); };
Object.assign(BOKER["kunst-8"].v, { avtrykk, pass, rutenett });
const V = BOKER["kunst-8"].v;

BOKER["kunst-8"].mer.push(() => [
{ navn: "Trykk, brudd og budskap", laer: ["å skjære, trykke og nummerere et opplag i to farger", "å forklare hvorfor kunsten sluttet å ligne, og prøve det selv", "å bruke sjablong og rutenett, og kjenne loven for kunst ute", "å bruke bilder til å si noe om samfunnet"],
  inn: [
    `Mandag 14. desember henger det en ny liste på veggen i sløydsalen. Bashir har laget den etter en kveld med telefonsamtaler. Overskriften er «Snekkere i Hallvika».`,
    { tab: [["Hvem", "Født", "Hva vi vet"], ["Nils Aasen, snekker", "1904", "sirkelsag fra 1947, stempel, skrev regningen"], ["Ottar Moe, sløydlærer", "1912", "ansatt høsten 1954, kom fra Østlandet"], ["Odd Strand, båtbygger", "1925", "bygde for hånd, merket båtene O. S."], ["Arne Vik, lærling", "1941", "hos Aasen fra 1957"]], t: "Fire som kunne bygge en stol" },
    `«Fire navn», sier Bashir. «En av dem må det være.»

    Torill Hagen kommer innom for å se hvordan det går. Hun leser listen, nikker og setter fingeren på Ottar Moe. «Han laget mye rart i dette rommet her. Prøveting. Jeg ville satt pengene mine på ham.»

    Matheo skriver ned hva hun sier, og hvem som sa det. Det har han begynt med etter at bestefaren tok feil.`,
    `### Å lage mange, og å lage noe nytt
    Dette kapitlet begynner med et bilde du kan trykke i fem like utgaver. Så kommer et brudd: en tid da mange kunstnere bestemte seg for at kunst ikke trengte å ligne på noe. Til slutt går vi ut på gata og spør hvem veggene er til for.`,
    kv("revue_blanche", 400),
    `Toulouse-Lautrec laget denne plakaten i 1895 for et tidsskrift om kunst og litteratur. Kvinnen heter Misia Natanson og går på skøyter, men vi ser ikke skøytene. Tell fargene. Hvor mange er det, og hvor er det helt svart?`
  ],
  del: [
    { navn: "Trykk: det du skjærer bort, blir lyst", ferd: ["kh8-grafikk"], antall: [2, 2, 1, 1, 1], inn: [
      `John Savio var født i Bugøyfjord i Finnmark og skar dette i tre rundt 1922. Alt som er lyst, har han skåret **bort**. Det som sto igjen, tok imot farge.`,
      kv("savio_reinokser", 480),
      `Se på gresset og snøen. De er bare korte kutt. Hvor mange ulike slags kutt finner du? Slike trykk heter **høytrykk**. Linosnitt virker på samme måte, men linoleum er mykere enn tre og har ingen fibrer som drar kniven med seg.`,
      `### Papiret snus
      Trykket blir **speilvendt**, fordi du løfter arket av plata og snur det. Alt som har en retning, må du derfor tegne speilvendt: bokstaver, tall, et ansikt som ser mot venstre.`,
      { rad: [{ f: F.sim("trykkspeil", { motiv: "r", maate: "lino" }), t: "Linosnitt" }, { f: F.sim("trykkspeil", { motiv: "r", maate: "silke" }), t: "Silketrykk" }], t: "I linosnitt snus bildet. I silketrykk går fargen rett gjennom duken, og bildet står samme vei." },
      { eks: "Du skal ha ordet FRAM på et trykk. Hvordan får du det riktig på plata?", los: ["Skriv ordet i riktig størrelse på tynt papir, med kraftig blyant.", "Snu papiret, og legg den tegnede siden *ned* mot linoleumen.", "Gni på baksiden med en skje. Grafitten setter seg på plata, og ordet står speilvendt.", "Kontroller med et lommespeil eller mobilens speilbilde før du skjærer."] },
      `### Flater, ikke streker
      Med blyant tegner du streken. Med kniv skjærer du det som er *rundt* streken, og en tynn, svart linje er det vanskeligste som finnes. Tenk derfor i flater: Hvor er det svart, hvor er det hvitt, og hvor får sporene etter kniven synes?`,
      { f: F.trygg("kniv", true, { merke: false }), t: "Hold plata bak eggen, og skjær bort fra deg. Med linokniv gjelder det samme som med tollekniv." },
      { regel: `**Begge hendene bak eggen.** Plata ligger mot en benkehake eller på sklimatte. Du skjærer bort fra deg.

      **Snu plata, ikke kroppen**, når linja svinger.

      **Varm linoleum er mykere.** Legg den en stund på en lunken radiator, så trenger du mindre kraft, og kniven glipper sjeldnere.`, navn: "Trygt med linokniv" },
      `### Flere farger, ett bilde
      Skal bildet ha to farger, trenger du **én plate per farge**. Den lyse trykkes først. **Passmerker** gjør at papiret havner på nøyaktig samme sted begge gangene.`,
      { f: V.pass(), stor: true },
      kv("kornstaur", 380),
      `Nikolai Astrup trykte sine tresnitt med flere plater og malte på dem etterpå. Derfor er ikke to helt like. Kornet er hengt til tørk på staur. Når ser du at staurene også er noe annet?`,
      arbeid(15, "linotrykk i to farger, opplag 5", { tid: "fire til fem timer over to dager", trenger: "to linoleumsplater på 10 × 10 cm, linokniv med V- og U-jern, sklimatte, linovalse, vannbasert trykkfarge i en lys og en mørk farge, glassplate, skje, åtte ark på 14 × 14 cm.", bytt: "Gummiplater er lettere å skjære. Uten kniv kan du bruke en skumplate og trykke strekene ned med blyant.", trygt: "Begge hendene bak eggen. Knivene ligger samlet når de ikke er i bruk, og du går aldri rundt med en i hånda." }),
      `1. Tegn motivet i 10 × 10 cm. Bruk bare tre flater: hvit (papiret), lys og mørk.
      2. Lag en mal: Tegn 14 × 14 cm på et ark, og 10 × 10 cm midt i. Da er kanten 2 cm rundt hele: (14 − 10) : 2 = 2. Legg malen under glass eller plast, og merk to hjørner med teip.
      3. Skjær plate 1. Den skal gi den lyse fargen overalt der det *ikke* skal være hvitt, også under det mørke.
      4. Skjær plate 2. Den har bare det mørke.
      5. Valse ut fargen til den lager en svak, susende lyd. Trykk plate 1 på alle åtte arkene. La dem tørke til neste gang.
      6. Trykk plate 2 oppå. Legg arket mot de samme to hjørnene hver gang. Gni hele flaten med skjea.
      7. Velg de fem beste. Skriv med blyant under: nummer og **opplag** til venstre, tittel i midten, navn og år til høyre.`,
      steg("linotrykk", { til: 2, tekst: true, min: 230 }), steg("linotrykk", { fra: 3, tekst: true, min: 230 }),
      { f: fig(620, 110, R(4, 4, 612, 96, "#fbf8ef", 2, 2) + TX(60, 62, "2/5", { s: 24, v: 500 }) + TX(310, 62, "«Kveld i gangen»", { s: 24, v: 500 }) + TX(530, 62, "Silje, 2026", { s: 24, v: 500 }), "Teksten under et trykk: 2/5, tittelen «Kveld i gangen» og navnet Silje, 2026."), t: "2/5 betyr trykk nummer 2 av 5." },
      `Se en gang til på *To reinokser*. Nederst på arket har Savio skrevet nummer, tittel og navn med blyant, i den samme rekkefølgen.`,
      sjekk("Trykket", "de mørke flatene er jevne, fargene treffer hverandre med høyst en millimeters feil, og fem trykk ligner så mye at de kan kalles et opplag.", "Er flatene prikkete, var det for lite farge eller for lite trykk. Er kantene gjørmete, var det for mye. Treffer ikke platene, ser du på merkene: Arket skal støte mot *to* sider av hjørnet. Har du skåret bort noe du skulle hatt, kan feilen ofte bli en del av bildet.", "Bruk ett av de tre trykkene som ble til overs, og mal på det, slik Astrup gjorde. Skriv på at det er fargelagt for hånd."),
      `### Tegnekurset fortsetter
      I kapittel 3 tegnet du med fem toner. Den som skal trykke, må klare seg med to eller tre. Da får du ikke lov til å være i tvil: Er denne flaten lys eller mørk?`,
      BOKER["kunst-8"].v.ov(9, "bare svart og hvitt", "20 minutter", `Ta fram koppen eller stolen igjen, med én lampe fra siden. Mys. Tegn bare omrisset av *skyggene*, også der de går over i bakgrunnen. Fyll alt som er mørkt, helt svart. Resten er hvitt papir.

      Gjør det en gang til, og flytt grensen: La nå også de halvmørke flatene bli svarte.

      **Se etter:** Kan du kjenne igjen tingen selv om kanten mangler flere steder? Da har du et motiv som egner seg til linosnitt.`),
      { rad: [{ f: F.kunstverk("savio_reinokser", { utsnitt: [22, 18, 40, 45], maks: 280 }), t: "Utsnitt av *To reinokser*" }, { f: F.kunstverk("kollwitz_selv", { utsnitt: [20, 20, 60, 45], maks: 260 }), t: "Utsnitt av *Selvportrett*" }], t: "To måter å lage mørkt på. Hvem av dem kunne brukt en gråtone hvis hun eller han ville?" },
      `### Skrift som står feil vei
      Mens Hedvig vasker glassplata, ligger setet fra nummer 14 på nabobordet med undersiden opp. Langs den ene kanten har den blå malingen rent over. Der er det noe som ligner bokstaver, men ingen av dem kan leses.`,
      { f: V.avtrykk(), stor: true },
      `Hedvig ser på plata si. Så på setet. Så tar hun opp mobilen.`,
      { tenk: "Hva står det? Bruk et speil, eller hold siden mot lyset og les den bakfra. Forklar hvordan teksten har havnet der, og hva den kan bevise.", svar: "Det står «Hallvik Tidende, lørdag 14. april 1951» og to overskrifter: «Sildefisket slutt» og «Nye rasjoner». Setet har ligget på en avis mens malingen var våt, og trykksverten har festet seg. Avisa er blitt trykt på nytt, og derfor er den speilvendt. Malingen kan ikke være eldre enn avisa. Den kan være yngre, for folk sparer på aviser. Stolen kan altså ha blitt blå 14. april 1951 eller en gang etter det." },
      spor([["Speilvendt avis fra 14. april 1951.", "Stolen ble malt blå da, eller senere.", "Hvor lenge hadde avisa ligget?"], ["Posen på bildet fra 1953 henger på en knagg.", "Bare nr. 14 er slitt i hullet. Det er trolig samme stol.", "Finnes det en femtende som er borte?"], ["Ottar Moe kom høsten 1954.", "Han kom for sent.", "–"]], "Arbeidsboka, 14. desember"),
      `Bashir setter en strek over to navn på listen. Arne Vik var høyst ti år våren 1951. Ottar Moe bodde fortsatt på Østlandet. «Da er det to igjen», sier han.`
    ], oppg: [
      { grad: 1, sp: "Du skjærer ut en stjerne på plata, altså fjerner den. Hvilken farge får stjernen på trykket når papiret er hvitt og fargen er svart?", svar: "Hvit. Det du skjærer bort, tar ikke imot farge." },
      { grad: 2, sp: "Hva betyr 7/12 under et trykk? Kan det finnes et trykk som heter 13/12 i det samme opplaget?", svar: "Trykk nummer 7 av i alt 12. Nei, det er ikke mer enn 12 i opplaget." },
      { grad: 3, sp: "Du skal trykke tre farger og få et opplag på 8. Du regner med å miste to ark på hver farge. Hvor mange ark begynner du med?", svar: "3 · 2 = 6 ark til å miste. 8 + 6 = 14 ark." },
      { grad: 4, sp: "Et veikart, en underskrift og et symmetrisk hus skal bli til hvert sitt linosnitt. Hvilke må du speilvende, og hvorfor?", svar: "Veikartet og underskriften må speilvendes, ellers svinger veiene feil vei og skriften blir uleselig. Huset ser likt ut speilvendt og trenger det ikke, med mindre det har noe på den ene siden, som en pipe." },
      { grad: 5, sp: "Bashir sier: «Avisa beviser at stolen er malt 14. april 1951.» Rett setningen hans, og nevn ett funn som kunne gjort den mer sikker.", svar: "Avisa beviser at stolen ikke ble malt blå *før* 14. april 1951. Et mer sikkert svar kunne kommet fra en kvittering på blå maling, et brev eller en dagbok, et tidligere fotografi, eller flere avisavtrykk fra samme uke." }
    ] },

    { navn: "Da kunsten sluttet å ligne", ferd: ["kh8-modernismen"], km: "KM13553 KM13554", antall: [1, 1, 2, 1, 1], inn: [
      `Hvorfor male et hus blått når det er hvitt? Mot slutten av 1800-tallet kunne et fotografi vise hvordan noe så ut. Malerne ble friere til å spørre om noe annet: Hva kan maleri gjøre som et kamera *ikke* kan?`,
      kv("murnau", 420),
      `Vasilij Kandinskij malte dette i Murnau i Tyskland i 1909. Finn tre farger som ikke kan ha vært slik i virkeligheten. Hvordan ville bildet kjentes hvis de ble «rettet»?`,
      `### Bruddene kommer tett
      Fra slutten av 1800-tallet kom det ene bruddet etter det andre. Vi kaller hele tiden for **modernismen**. Årstallene er omtrentlige, og mange retninger levde samtidig.`,
      { tab: [["Retning", "Fra", "Kjennetegn"], ["ekspresjonisme", "ca. 1905", "følelser, sterke farger"], ["kubisme", "1907", "flere synsvinkler på en gang"], ["abstrakt kunst", "ca. 1910", "form og farge uten motiv"], ["dada", "1916", "tilfeldighet og protest"], ["surrealisme", "1924", "drøm og det ubevisste"]] },
      { rad: [{ f: F.kunstverk("malevitsj", { tittel: true, maks: 250 }) }, { f: F.kunstverk("boccioni", { tittel: true, maks: 230 }) }] },
      `Tittelen på bildet til Malevitsj hjelper oss: *Bondekone henter vann*. Let etter bøttene. Alt er bygd av de samme enkle formene, og figur og bakgrunn går i ett. Boccioni gjorde noe annet med en som går: Han formet ikke bare kroppen, men også bevegelsen gjennom lufta. Følg formene bak beina med fingeren.`,
      `### Bordet som ikke går opp
      Paul Cézanne malte frukt på et bord omkring 1893. Følg bordkanten foran, fra venstre mot duken. Følg den så fra høyre. De to møtes ikke. Flaska heller, og kurven ser ut til å tippe.`,
      kv("eplekurv", 440),
      `Han kunne ha målt og rettet det. I stedet malte han slik vi faktisk ser: Vi flytter hodet, ser på flaska fra ett sted og på kurven fra et annet, og setter det sammen. Se også på eplene. De er ikke rundet med én mørk skygge, men bygd av flekker i rødt, gult og grønt som skifter rundt formen. Yngre malere i Paris så disse bildene og gikk lenger.`,
      { tenk: "Legg en linjal langs bordkanten på hver side av duken. Hvor stor er forskjellen på bildet i boka? Finn også én ting til som ikke kan stemme hvis alt er sett fra ett sted.", svar: "Kanten til høyre ligger høyere enn kanten til venstre, og de to linjene ville ikke møttes bak duken. Hvor mange millimeter det er, kommer an på hvor stort bildet er hos deg. Andre ting: Flaska er skjev og ikke lik på de to sidene, og kurven tipper framover uten at noe triller ut." },
      `**Kubistene** viste ting fra flere sider samtidig. Pablo Picasso og Georges Braque var de første. Tanken er mindre rar enn den høres ut: Når du kjenner en stol godt, vet du både hvordan den ser ut forfra og bakfra. Hvorfor skal du da late som om du bare kjenner den ene siden?`,
      { gjor: `Tegn en stol forfra. Flytt deg til siden, og tegn den *oppå* den første. Så bakfra, på det samme arket. Trekk fem lange, rette linjer gjennom det hele. Fyll flatene som oppstår, med tre toner.

      **Slik vet du at det virker:** En annen finner igjen både sete, bein og rygg, men kan ikke si hvor du sto.`, navn: "Tre synsvinkler på ett ark (30 minutter)" },
      `### Uten motiv
      **Abstrakt** kunst har forenklet motivet eller tatt det helt bort. Hilma af Klint i Sverige begynte på en stor serie abstrakte bilder allerede i 1906. Hun viste dem nesten ikke til noen. Derfor manglet navnet hennes lenge i bøkene om hvem som var først.`,
      kv("popova", 370),
      `Ljubov Popova bygde bildet av flater, som om det var et hus. Hvilken flate ligger foran? Hvilken ligger bak? Finn et sted der det ikke går opp. Popova tegnet også stoffer og scenografi. Mange kvinner arbeidet på tvers av kunst og håndverk, og da havnet de ofte i ingen av historiebøkene.`,
      { rad: [{ f: F.kunstverk("klee_line", { tittel: true, maks: 260 }) }, { f: F.kunstverk("macke", { tittel: true, maks: 260 }) }] },
      `Linedanseren til Paul Klee er nesten bare streker. Klee brukte figuren som et bilde på balanse. Dekk til den lange stanga. Hva skjer? I bildet til August Macke er jentene malt mykt, mens alt rundt dem er brutt opp i kantete biter. Året etter begynte krigen, og Macke ble drept.`,
      `### Hvem bestemmer hva som er kunst?
      I 1917 leverte Marcel Duchamp et pissoar til en utstilling, signert «R. Mutt». En ferdig ting som kunstneren velger ut, kalles en **readymade**. Den ble ikke stilt ut. Likevel snakker vi om den over hundre år senere, fordi spørsmålet var viktigere enn tingen: Er det hånda som lager kunsten, eller valget? Hva betyr det at den er signert, og med feil navn?`,
      `Silje skriver i arbeidsboka: «Hadde stol nr. 14 stått på museum, ville det stått et navn på veggen. Uten navn ser vi på den som en stol. Med navn ville vi sett på den som et verk.»`,
      { eks: "Undersøk et bilde du ikke forstår. Her er *Arkitektonisk maleri* av Popova.", los: ["**Se i ett minutt.** Skriv bare det du kan peke på: skarpe kanter, en stor oransje flate litt på skrå, en rød kile øverst, noe grønt bak, en mørkerød halvmåne til venstre.", "**Spør hvordan:** Flatene ligger oppå hverandre som plater. Noen har en mykere overgang i den ene kanten, og da virker de buet.", "**Spør hvorfor:** Tittelen sier *arkitektonisk*. Hun bygger, men uten at det blir et hus.", "**Prøv mot deg selv:** Det oransje kommer mot meg, selv om det er malt flatt. Det er fargen som gjør det, slik vi så i 3B.", "**Skriv én setning:** Bildet undersøker hvor lite som skal til før vi ser et rom."] },
      BOKER["kunst-8"].v.ov(10, "tegn med saks", "20 minutter", `Velg en ting på bordet. Du får ikke tegne. Klipp den rett ut av mørkt papir, i fem biter, uten å streke opp først. Legg bitene på et hvitt ark, og flytt dem til det nesten *ikke* ligner. Lim.

      **Se etter:** Hvilken bit kan du fjerne uten at tingen forsvinner? Den bærer ikke bildet. Hvilken kan du ikke fjerne?`, "mørkt papir, et hvitt ark, saks og lim"),
      { snakk: "Er en stol kunst? Kan den bli det, og hva må i så fall til? Bruk minst ett eksempel fra kapitlet, og hør på en som er uenig med deg." },
      { regel: `«Det kunne jeg ha laget» er begynnelsen på en samtale, ikke slutten. Spør videre:

      **Hva har kunstneren valgt bort?** Hva var vanlig da det ble laget? Hva skjer i deg når du ser det i ett helt minutt? Og hvis du kunne laget det: Hvorfor gjorde du det ikke?

      Du trenger ikke like det. Du skal kunne si hva du ser, og hvorfor du mener det du mener.`, navn: "Når du ikke skjønner et bilde" },
      arbeid(16, "ett motiv, tre retninger", { tid: "tre timer", trenger: "tre ark på 21 × 21 cm, kull eller myk blyant, gouache eller oljepastell, lim, farget papir.", bytt: "En A4 klippet til 21 × 21 cm er riktig størrelse. Farget papir kan være sider fra reklame." }),
      `Velg en ting du har tegnet før, helst stolen fra kapittel 3. Lag den tre ganger.
      1. **Ekspresjonistisk:** Velg én følelse. La den bestemme farge, strek og størrelse. Ingen farge skal være den tingen egentlig har.
      2. **Kubistisk:** Vis tingen fra minst tre sider på én gang. Hold deg til brunt, grått og svart, så fargen ikke tar over.
      3. **Abstrakt:** Klipp ut fem former fra tegningene dine. Bygg et bilde av dem. Stopp når du ikke lenger ser hva det var, men mens det fortsatt er noe spennende mellom formene.

      Skriv én setning under hvert bilde: hva du tok bort, og hva som ble tydeligere.`,
      sjekk("De tre bildene", "en annen kan koble riktig retning til hvert bilde, og du kan forklare det med ord fra kapitlet.", "Ligner alle tre, har du bare byttet farge. Begynn på nytt med det kubistiske, og flytt deg fysisk. Er det abstrakte blitt et mønster, gjør du én form mye større enn de andre.", "Lag en fjerde i din egen retning. Skriv tre regler for den, gi den et navn, og få en annen til å lage et bilde etter reglene.")
    ], oppg: [
      { grad: 2, sp: "Hva er forskjellen på et ekspresjonistisk og et abstrakt bilde? Bruk ett bilde fra kapitlet som eksempel på hvert.", svar: "I et ekspresjonistisk bilde kjenner du igjen motivet, men farger og former er endret for å vise en følelse, for eksempel Hus i Murnau. I et abstrakt bilde er motivet borte, for eksempel Arkitektonisk maleri av Popova." },
      { grad: 3, sp: "Se på *Eplekurven* av Cézanne. Hvorfor kan vi si at bildet peker fram mot kubismen, selv om vi tydelig ser at det er epler, brød og ei flaske?", svar: "Fordi tingene er sett fra litt ulike steder og satt sammen i ett bilde. Bordkanten møtes ikke, og flaska er skjev. Kubistene gjorde det samme mye tydeligere, så motivet nesten ble borte." },
      { grad: 4, sp: "«Hilma af Klint viste nesten ikke bildene sine. Da er det hennes egen feil at hun ikke ble kjent.» Diskuter påstanden.", svar: "Den har noe for seg: Det ingen har sett, kan ingen skrive om. Men den hopper over hvorfor. Hun trodde ikke samtiden var klar, og kunstlivet ble styrt av menn, og kvinner ble sjeldnere stilt ut og skrevet om. Historien skrives også av dem som velger hva de leter etter. Et godt svar skiller mellom hennes valg og andres." },
      { grad: 5, sp: "Duchamp signerte med «R. Mutt», ikke sitt eget navn. Hva kan han ha oppnådd med det?", svar: "Han kunne se hvordan utstillingen dømte tingen når de ikke visste at det var en kjent kunstner. Da ble det synlig hvor mye navnet betyr. Det blir også et spørsmål om hva en signatur egentlig sier: at noen har laget tingen, eller at noen har valgt den." }
    ] },

    { navn: "Veggen som alle ser", ferd: ["kh8-gatekunst"], antall: [2, 2, 1, 1, 1], inn: [
      `En gavlvegg møter flere mennesker på en uke enn mange utstillinger. Ingen trenger billett, og ingen har bedt om å få se den. Det gjør **gatekunst** spennende, og det er også derfor folk er uenige om den.`,
      { f: F.gatekunst({ ferdig: .7, folk: true }), t: "Et veggmaleri på vei fra skisse til ferdig, på en vegg der eieren har sagt ja", stor: true },
      { tab: [["Ord", "Betyr"], ["tagg", "en signatur med tusj eller spray"], ["piece", "stort, gjennomarbeidet bokstavbilde"], ["sjablong", "mal som gir det samme bildet hver gang"], ["veggmaleri", "stort bilde, ofte bestilt"]], t: "Graffitikulturen vokste fram i New York på 1960- til 1980-tallet." },
      `Å male på vegger er ikke nytt. Denne veggen er fra en villa ved Boscoreale i Italia og er over to tusen år gammel. Den er helt flat. Finn søylen som ser ut til å stå foran veggen.`,
      kv("boscoreale", 420),
      `### Loven
      Å male på andres ting uten ja fra eieren er **skadeverk**, også når bildet er fint. Det kan gi bot, og i alvorlige tilfeller fengsel. Lovlig er det å spørre eieren, å bruke en lovlig vegg, eller å male på papir og plater som dere henger opp.`,
      `### Sjablongen og broene
      En **sjablong** er rask å bruke og kan gjentas. Kunstneren Banksy er kjent for den teknikken. En bit som er *inne* i en form, må ha **broer**, ellers faller den ut. Tenk på O-en: Uten bro blir den bare en rund flekk.`,
      `### Bilder som vil endre noe
      Et bilde ute skal leses av folk i fart. Bruk ett motiv, sterk kontrast og få farger. Tenk på **stedet**: Hvem går forbi, hva har skjedd her, og hva ser man bak?

      Mye gatekunst er **samfunnskritikk**. Den viser noe som burde vært annerledes. Det har kunst gjort lenge, også inne på museene.`,
      kv("kampen", 330),
      `Christian Krohg malte *Kampen for tilværelsen* i 1888–89. Fattige i Kristiania strekker seg etter brød. Bildet er tre meter høyt. Krohg ville at de som hadde nok, skulle bli nødt til å se. Følg hendene. Hvor ender blikket ditt?`,
      kv("savio_gumppet", 470),
      `John Savio laget dette på 1920-tallet: *Gumppet, sápmelas, heargi*. Nederst på arket har han skrevet hva det betyr på norsk: «Ulv, same, rein». Det var midt i **fornorskingen**, da staten arbeidet for at samer skulle slutte med språket sitt og bli norske. Å vise samisk liv som noe viktig og sterkt var ikke nøytralt da. Et bilde kan altså være kritikk uten å rope. I dag bruker mange samiske kunstnere kunst for å snakke om land, språk og urett. Dem møter du på 9. trinn.`,
      { rad: [{ f: F.plakat("rydding", "god"), t: "ett blikkfang" }, { f: F.plakat("rydding", "rotete"), t: "alt på en gang" }], t: "To plakater om det samme. Hvilken rekker du å lese i fart?" },
      `### Fra skisse til vegg
      Tegn ruter over skissen, og tegn *like mange* ruter på veggen, bare større. Kopier én rute om gangen. Slik kan ti elever male samtidig og likevel få et bilde som henger sammen.`,
      { f: V.rutenett(), stor: true },
      { eks: "8A har fått lov til å male den ene veggen i gangen på Fram. Feltet er 3 m × 2 m, og skissen er 15 cm × 10 cm. Hvor store ruter skal de ha?", los: ["Er formen den samme? 15 : 10 = 1,5 og 3 : 2 = 1,5. Ja.", "Ruter på 2,5 cm gir 15 : 2,5 = 6 ruter bortover og 10 : 2,5 = 4 nedover.", "På veggen: 300 cm : 6 = 50 cm, og 200 cm : 4 = 50 cm.", "Rutene på veggen skal være 50 cm. Målestokken er 2,5 : 50 = 1:20."] },
      `### Spør slik at noen kan si ja
      De som eier en vegg, får ofte spørsmålet «kan vi male her?». Det er lett å si nei til, fordi det er så mye de ikke vet. 8A sendte ett ark til styret på Fram. Der sto det svar på alt dette.`,
      { tab: [["Eieren lurer på", "Skriv dette på arket"], ["Hva skal det bli?", "skissen i farger, og målene på veggen"], ["Hvem gjør det?", "navn på klassen og på den voksne som har ansvar"], ["Når?", "datoer, med to dager ekstra"], ["Hva brukes?", "grunning og maling som tåler veggen, og hva det koster"], ["Hva med gulvet?", "hvordan dere dekker til og rydder"], ["Hva om fem år?", "hvem som reparerer, og når det kan males over"]], t: "Et ja bør dere få skriftlig." },
      `Den siste linja er det mange som glemmer. Et bilde ute varer ikke evig. Sol bleker fargen, frost løsner malingen, og noen vil en dag trenge veggen til noe annet. Ta derfor et bilde av det ferdige arbeidet, med dato og navn på alle som var med.`,
      BOKER["kunst-8"].v.ov(11, "tegn av i ruter", "30 minutter", `Velg et bilde på omtrent 10 × 15 cm, gjerne et du har tatt selv. Tegn ruter på 2,5 cm over det. Lag ruter på 5 cm på et større ark. Dekk til alt unntatt én rute, og kopier bare den. Fortsett i tilfeldig rekkefølge.

      **Se etter:** Hvor treffer linjene rutekanten? Tegn de punktene først. Når du er ferdig, snur du begge bildene opp ned. Da ser du hvilken rute som ble feil.`),
      { f: F.kunstverk("pikene_broen", { rute: 6, maks: 270, tittel: true }), t: "Et rutenett over et ferdig bilde. Hvilke to ruter ville vært lettest å male, og hvilken ville du tatt selv?" },
      arbeid(17, "sjablong med noe på hjertet", { tid: "tre timer", trenger: "tykk kartong eller plastmappe i A4, papirkniv, skjærematte, svamp, akrylmaling i én mørk og én lys farge, teip, tre ark eller en stoffpose.", bytt: "Kartongen fra en frokostblanding virker til fem–seks trykk. Skal det på stoff, bruker du stoffarge og stryker den fast etter det som står på boksen.", trygt: "Ny kniv er tryggere enn gammel. Skjær mot matta, og snu arket, ikke hånda. Spray bruker dere bare ute, sammen med en voksen og med ja fra eieren." }),
      `1. Skriv én setning om noe du mener burde vært annerledes, i klassen, i bygda eller i verden. Den skal handle om en sak, ikke om en person.
      2. Finn et bilde som sier det uten ord. Prøv å snu noe på hodet, gjøre noe altfor stort, eller sette sammen to ting som ikke hører sammen.
      3. Tegn motivet i bare svart og hvitt. Fargelegg det svarte. Alle hvite øyer må ha minst to broer på 4 mm.
      4. Skjær ut det svarte. Begynn med det minste, mens arket fortsatt er stivt.
      5. Fest med teip. Dupp med nesten tørr svamp, fra kanten og innover.
      6. Trykk tre ganger, og endre én ting hver gang: farge, retning, eller hvor mange.`,
      steg("sjablong", { til: 2, tekst: true, min: 230 }), steg("sjablong", { fra: 3, tekst: true, min: 230 }),
      sjekk("Sjablongen", "kantene er skarpe, og en som ser bildet på fem meters avstand i to sekunder, kan si hva det forestiller.", "Er kantene uklare, var svampen for våt. Falt en øy ut, teiper du på en ny bro fra baksiden. Skjønner ingen budskapet, tar du bort noe i stedet for å legge til tekst.", "Lag et rutenett, og tegn hvordan bildet ville sett ut på en vegg du kjenner. Skriv hvem du måtte spurt om lov."),
      `Den 8. februar står Bashir på en stige i gangen på Fram og tegner ruter. Under et lag gammel panelmaling ved sokkelen er det skåret to bokstaver: O. S. «Som i Odd Strand», sier han. «Og bak på bildet fra 1953 sto det *Foto: O. S.* Han var i dette rommet. Med stolen.»

      Ingen kan ta fra ham at det passer. Odd Strand bygde alt for hånd. Han fylte 26 år i 1951.`
    ], oppg: [
      { grad: 2, sp: "Tegn bokstavene A, B, O og P som sjablong. Hvilke trenger broer, og hvor mange øyer har hver av dem?", svar: "Alle fire. A, O og P har én øy hver, og B har to. Hver øy bør ha minst to broer, så den ikke vrir seg." },
      { grad: 3, sp: "En skisse er 20 cm × 15 cm med ruter på 2,5 cm. Veggen er 4 m bred. Hvor høyt blir bildet, og hvor store blir rutene?", svar: "20 : 2,5 = 8 ruter bortover. 400 cm : 8 = 50 cm per rute. 15 : 2,5 = 6 ruter nedover, og 6 · 50 cm = 300 cm = 3 m høyt." },
      { grad: 4, sp: "En kunstner maler uten lov et bilde som hele byen blir glad i. Bør kommunen vaske det bort? Skriv ett argument for hver side, og så din egen mening.", svar: "For å vaske: Loven er lik for alle, og eieren har rett til å bestemme over veggen sin. Mot: Bildet gir noe til mange, og eieren og kommunen kan velge å la det være. Et godt svar skiller mellom hva som er lov, og hva som er lurt å gjøre etterpå." },
      { grad: 5, sp: "Bashir har funnet «O. S.» to steder og er sikker. Hva har han bevist, og hva er han i ferd med å gjøre som en etterforsker bør passe seg for?", svar: "Han har vist at en med de forbokstavene var i huset og tok bildet. Han har ikke vist at vedkommende laget stolen. Han er i ferd med å lete bare etter spor som passer til den han alt har bestemt seg for. Han bør spørre: Hva ville jeg ventet å finne på stolen hvis det var Odd, og hva passer ikke? Hakkene, det blå støvet og det håndskrevne tallet er fortsatt uten forklaring." }
    ] }
  ],
  sam: ["I høytrykk blir det du skjærer bort, lyst. Bildet blir speilvendt.", "Et opplag er mange like trykk. 2/5 er nummer to av fem.", "Modernismen er mange brudd: med farge, synsvinkel, motiv og hva kunst er.", "Du trenger ikke like et bilde for å undersøke det.", "Spør eieren før du maler. Broer holder øyene på plass i en sjablong.", "Kunst kan kritisere uten ord, og også uten å rope."] }
]);
}
