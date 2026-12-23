/* Samfunnsfag 8, kapittel 3: Maskiner og makt. Regnskapsboka til Rafn er funnet på. Bentley, Equiano, Fredensborg, fyrstikkstreiken og tallene er ekte. */
{
const H = BOKER["samfunn-8"].h, { LYS, kasse, pil, tl, person } = H;
// En fabrikkby ved skiftslutt
const fabrikk = () => { const G = "#8d8a94", M = "#3a3848"; let r = `<rect width="640" height="250" fill="#e9dfc6"/>`; for (const [x, t] of [[70, 50], [250, 34], [470, 44]]) r += `<path d="M${x} 190V${t}h22V190Z" fill="${FARGE.brun}" stroke="${M}" stroke-width="2"/><path d="M${x + 11} ${t - 4}q-14 -14 4 -20t30 -10t40 -4t50 2v10q-34 -4 -58 4t-36 12t-22 8Z" fill="${G}" opacity=".6"/>`; r += `<path d="M30 200V120l40 -26v26l40 -26v26l40 -26v26l40 -26v26l40 -26v106Z" fill="#b5553f" stroke="${M}" stroke-width="2"/><rect x="300" y="86" width="270" height="114" fill="#a34a37" stroke="${M}" stroke-width="2"/>`; for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) r += `<rect x="${314 + i * 32}" y="${98 + j * 32}" width="18" height="20" fill="#f3d98a" stroke="${M}" stroke-width="1.4"/>`; for (let i = 0; i < 5; i++) r += `<rect x="${46 + i * 38}" y="140" width="22" height="34" fill="#f3d98a" stroke="${M}" stroke-width="1.4"/>`; r += `<rect y="198" width="640" height="52" fill="#b9ab8c"/>`; [[120, 66, "#3d5a80"], [168, 60, "#6b4e71"], [212, 42, "#a5662f"], [262, 64, "#4a6b57"], [350, 40, "#3d5a80"], [392, 66, "#7a3b3b"], [446, 62, "#5b5470"], [500, 46, "#4a6b57"], [552, 66, "#3a3848"]].forEach(([x, h, f], i) => r += person(x, 240, h, f, i % 3 ? 1 : -1, i % 4 === 0 ? { hatt: true } : {})); return F.svg(640, 250, r, { alt: "En fabrikkby. Høye piper med røyk, lange fabrikkbygninger i murstein, og en rekke arbeidere på vei hjem. Tre av dem er barn.", maks: 640 }); };
// Døgnet som en strek på 24 timer: [[fra, til, farge, tekst], …]
const dogn = rader => F.svg(640, 64 + rader.length * 62, rader.map(([n, d], i) => { const y = 24 + i * 62; return F.tx(10, y + 2, n, { s: 18, a: "start" }) + `<rect x="10" y="${y + 10}" width="620" height="28" fill="var(--kort)" stroke="var(--ink)" stroke-width="1.6"/>` + d.map(([a, b, f]) => `<rect x="${rd(10 + a / 24 * 620)}" y="${y + 10}" width="${rd((b - a) / 24 * 620)}" height="28" fill="${f}" stroke="var(--ink)" stroke-width="1.6"/>`).join(""); }).join("") + [0, 6, 12, 18, 24].map(t => F.tx(rd(10 + t / 24 * 620), 40 + rader.length * 62, "kl. " + t, { s: 17, v: 500, a: t === 0 ? "start" : t === 24 ? "end" : "middle" })).join(""), { alt: rader.map(([n, d]) => n + ": arbeid fra " + d.map(([a, b]) => "klokka " + a + " til " + b).join(" og ")).join(". "), maks: 620 });
// Fargeforklaring til kart: [[farge, navn], …]
const forklaring = (l, per = 4) => F.svg(640, Math.ceil(l.length / per) * 30 + 4, l.map(([f, n], i) => { const x = 10 + (i % per) * (630 / per), y = 4 + Math.floor(i / per) * 30; return `<rect x="${rd(x)}" y="${y}" width="22" height="20" fill="${FARGE[f] || f}" stroke="var(--ink)" stroke-width="1.5"/>` + F.tx(rd(x + 30), y + 16, n, { s: 18, a: "start", v: 600 }); }).join(""), { alt: "Fargene: " + l.map(x => x[1]).join(", "), maks: 600 });
// Hvem hadde makten, hva gjorde de andre, og hvordan gikk det?
const makt = () => { const X = [10, 130, 300, 470], B = [120, 170, 170, 160], R = [["", ["Hvem hadde", "makten?"], ["Hva gjorde", "de andre?"], ["Hvordan", "gikk det?"]], [["Leeds", "1832"], ["Eierne av", "spinnefabrikken"], ["Fortalte om det", "i parlamentet"], ["Lov om barne-", "arbeid i 1833"]], [["St. Croix", "1848"], ["Guvernøren og", "plantasjeeierne"], ["Tusener krevde", "friheten"], ["Slaveriet ble", "opphevet"]], [["Kristiania", "1889"], ["Eierne av", "fyrstikkfabrikkene"], ["Streiket i to", "måneder"], ["Lite straks, mer", "på lang sikt"]], [["Adwa", "1896"], ["Italia ville ta", "landet"], ["Hæren slo", "tilbake"], ["Etiopia forble", "selvstendig"]], [["Namibia", "1904–08"], ["Den tyske", "kolonimakten"], ["Herero og nama", "gjorde opprør"], ["Et folkemord"]], [["Kongo", "1908"], ["Kong Leopold 2."], ["Vitnet, talte og", "fotograferte"], ["Kongen måtte gi", "fra seg landet"]]]; return F.svg(640, 454, R.map((r, i) => { const y = 6 + i * 64; return `<rect x="10" y="${y}" width="620" height="58" rx="6" fill="${[LYS.graa, LYS.bla, LYS.gronn, LYS.gul, LYS.gronn, LYS.rod, LYS.gul][i]}"/>` + r.map((t, j) => t ? tl(X[j] + B[j] / 2, y + 29, t, { s: 18, v: i && j ? 500 : 700 }) : "").join(""); }).join(""), { alt: R.slice(1).map(r => `${r[0].join(" ")}: ${r[1].join(" ")} hadde makten. De andre: ${r[2].join(" ")}. Resultat: ${r[3].join(" ")}.`).join(" ").replace(/- /g, ""), maks: 640 }); };
const AF = {}; for (const [f, l] of [["bla", "MA DZ TN MR SN ML GN CI BF BJ NE TD CF CG GA DJ MG"], ["rosa", "EG SD SS UG KE NG GH SL GM ZM ZW BW ZA LS SZ MW"], ["graa", "TG CM NA TZ RW BI"], ["gronn", "AO MZ GW"], ["oransje", "CD"], ["lilla", "LY ER SO"], ["gul", "EH GQ"], ["#ffffff", "ET LR"]]) l.split(" ").forEach(k => AF[k] = f);

BOKER["samfunn-8"].mer = [...(BOKER["samfunn-8"].mer || []), () => [
/* ==================== 3 MASKINER OG MAKT ==================== */
{
  navn: "Maskiner og makt",
  f: fabrikk(),
  laer: ["Forklare hvordan den industrielle revolusjonen endret arbeid, byer og natur", "Vise hvordan arbeidere organiserte seg for å få det bedre", "Fortelle om slavehandelen over Atlanteren, og hvordan Danmark-Norge var med", "Forklare hvordan kolonitiden preger land i Afrika i dag", "Vurdere hva ny teknologi gjør med enkeltmennesker, samfunn og natur"],
  inn: [
    `Fredag 2. oktober tok Ylva, Idris og Kasper bussen til det interkommunale arkivet. Det ligger i kjelleren under et bibliotek, og det holder nøyaktig 18 grader. Arkivaren, Nasrin, hadde lagt fram tre esker etter Engelbret Rafn. Brev, kvitteringer, et testament. Og en regnskapsbok i grått omslag.

    «Dere kan bla selv», sa hun. «Men sakte, og med rene hender.»

    De fant sild, tønner, tau og renter. De fant 500 riksdaler til skolen i 1811, akkurat slik avisa skrev. Kasper tok bilde av siden. Så bladde Ylva bakover, til 1788, og ble sittende.

    «Hva er et *Fad*?» sa hun. Og litt etter: «Dere. Side 41.»`,
    `Hva som sto på side 41, kommer i det tredje delkapitlet. For å forstå siden må du vite hvorfor en kjøpmann ved en norsk fjord i 1788 førte regnskap over varer fra tre verdensdeler. Det handler om hva Europa ville kjøpe, og hva Europa var i ferd med å bli: en verdensdel av fabrikker.`
  ],
  del: [
  /* ---------- 3A ---------- */
  { navn: "Da maskinene overtok takten", km: "KM14702 KM14714", inn: [
    `I tusenvis av år ble tøy laget hjemme. Noen kardet ulla, noen spant tråd på rokk, noen vevde. Det tok lang tid, og tråden var flaskehalsen: Det trengtes flere spinnere for å holde én vever i arbeid. I England på 1760-tallet bygde James Hargreaves en liten håndsveivet maskin, *spinning jenny*, som spant åtte tråder på én gang. Snart kom maskiner som var for store og tunge til å drives for hånd. De måtte stå ved en foss, og alle som skulle bruke dem, måtte komme dit.

    Det er kjernen i **den industrielle revolusjonen**, som begynte i Storbritannia i andre halvdel av 1700-tallet: Arbeidet flyttet fra hjemmet til fabrikken, og fra hånda til maskinen.`,
    { f: F.flyt(["Vannhjul og damp driver maskiner", "Varer blir billigere", "Flere kjøper", "Flere fabrikker og jernbaner", "Folk flytter til byene"], { farger: ["bla", "gronn", "gronn", "oransje", "rod"] }), t: "Hvert ledd skjøv på det neste. Overskuddet ble brukt til å bygge nye fabrikker, og kjeden begynte på nytt." },
    `### Damp og kull
    På 1760-tallet forbedret skotten James Watt **dampmaskinen** så mye at den lønnet seg. Den brant kull, og kull kunne flyttes. Nå kunne fabrikker ligge hvor som helst, også midt i en by. Satt på hjul ble dampmaskinen til et lokomotiv, satt i et skrog ble den til et dampskip. Varer og folk kunne reise fort og til faste tider.

    Dette kalles **masseproduksjon**: like varer i store mengder, laget av maskiner. En skjorte ble noe vanlige folk kunne ha flere av.

    ### Hvorfor Storbritannia?
    Ingen vet det sikkert, og historikere er fortsatt uenige om hva som betydde mest. Dette er med i de fleste forklaringene:

    - Landet hadde mye **kull og jern**, ofte nær hverandre og nær kanaler og hav.
    - Lønningene var høye og kull var billig, så det lønnet seg å erstatte arbeidere med maskiner.
    - Et mer effektivt jordbruk kunne brødfø flere med færre hender.
    - Handel over hele verden, også med **kolonier** og slavegjort arbeid, ga råvarer som bomull, og kjøpere til de ferdige varene. Kjøpmenn hadde **kapital**, altså penger som kan settes inn i nye tiltak.
    - Kongen kunne ikke ta eiendommen din etter eget ønske. Det gjorde det tryggere å satse.`,
    { tenk: "Hvilke av de fem punktene handler om natur, hvilke om økonomi, og hvilke om politikk?", svar: "Natur: kull, jern og kort vei til vann. Økonomi: lønninger, jordbruk, handel og kapital. Politikk: trygg eiendomsrett, og også koloniene, for de ble holdt med makt. Flere punkter hører til to steder." },
    `### Byen som vokste for fort
    Området rundt Manchester hadde om lag 330 000 innbyggere i 1801. I 1841 var det 860 000. Slik **urbanisering**, at folk flytter til byer, gikk raskere enn noen klarte å bygge kloakk. Familier bodde i ett rom. Drikkevannet kom fra elver som fabrikkene tømte avfall i, og kolera og tyfus tok livet av mange, særlig barn.

    Klokka ble en ny slags sjef. En bonde styrer etter vær og dyr. En fabrikkarbeider styres av fløyta, og kommer du fem minutter for sent, blir du trukket i lønn. I 1832 fortalte Elizabeth Bentley til en komité i det britiske parlamentet om barndommen sin. Hun hadde begynt i en spinnefabrikk i Leeds da hun var seks år, og jobben var å bytte fulle spoler. Når det var mye å gjøre, varte dagen fra fem om morgenen til ni om kvelden, med førti minutters pause.`,
    { f: dogn([["Elizabeth Bentley, når det var travelt", [[5, 12, LYS.rod], [12.67, 21, LYS.rod]]], ["14-åring i Norge i 2026, lov på en skoledag", [[16, 18, LYS.bla]]]]), t: "Arbeidstid i løpet av ett døgn. Tidspunktene i den nederste raden er et eksempel. Loven sier høyst to timer på skoledager." },
    `Barna var billige, små nok til å krype under maskinene og vant til å adlyde. Vitnemål som det til Elizabeth vakte raseri, og i 1833 forbød en ny lov barn under ni år i tekstilfabrikker. For første gang fikk noen også i oppgave å kontrollere at loven ble fulgt.

    Var det verre enn før? For mange var det det, i det minste i de første tiårene. Barn på gårder hadde også slitt, men ikke i en maskins tempo. På lang sikt steg lønningene, folk levde lenger, og flere fikk skolegang. Begge deler er sant. De som betalte prisen, var bare ikke alltid de samme som fikk gevinsten.`,
    `### Norge: fossene våre
    Britene ville beholde forspranget, og fram til 1843 var det forbudt å selge spinnemaskiner ut av landet. Da forbudet falt, gikk det fort. I 1845 ble Nydalens Bomuldsspinderi grunnlagt ved Akerselva i Christiania, der fossen drev maskinene. Mange av de ansatte var kvinner og barn. I 1854 gikk det første toget i Norge, på Hovedbanen fra Christiania til Eidsvoll. Trelasten som før gikk med hest og slede, kunne nå rulle året rundt.

    Den andre bølgen kom med elektrisitet. I desember 1905 ble Norsk Hydro stiftet for å lage kunstgjødsel av luft, etter en metode Kristian Birkeland og Sam Eyde hadde utviklet. Den slukte strøm. Ved Rjukanfossen lå det noen få gårder i 1907. Tretten år senere var det en by for over 8000 mennesker, med skole, sykehus og verdens største kraftstasjon i sin tid. I Odda gikk det like fort.

    Men hvem skulle eie fossene? Mye av pengene kom fra utlandet. Mange var redde for at landet, som nettopp var blitt selvstendig, skulle bli eid utenfra. Stortinget vedtok **konsesjonslover** (de viktigste i 1909 og 1917). De krevde at den som ville kjøpe en stor foss, måtte ha tillatelse, og staten kunne kreve å overta kraftverket etter en viss tid. Den regelen har mye av æren for at det meste av norsk vannkraft i dag eies av staten og kommunene.`,
    { tab: [["Hvem?", "Hva endret seg?"], ["**Enkeltmennesket**", "Fast lønn og billigere varer, men lange dager, farlig arbeid og et liv etter klokka"], ["**Samfunnet**", "Store byer, nye klasser, jernbane, mer handel, makt til dem som eide fabrikkene"], ["**Naturen**", "Røyk og forgiftede elver, fosser lagt i rør, og en økonomi som brente kull"]], t: "Ny teknologi virker alltid på flere nivåer samtidig. Et godt svar har med alle tre." },
    { visste: "Mellom 1811 og 1816 brøt engelske tekstilarbeidere seg inn i fabrikker om natten og slo i stykker maskiner. De skrev trusselbrev underskrevet «General Ludd», en mann som trolig aldri fantes. I dag blir folk som misliker ny teknologi, kalt *ludditter*. Det er litt urettferdig. De var dyktige fagfolk som ofte brukte maskiner selv. Det de protesterte mot, var hvem som fikk gevinsten.", navn: "General Ludd" },
    { regel: "Industrialiseringen flyttet arbeidet til fabrikker, folk til byer og makt til dem som eide maskinene. Spør på tre nivåer når du vurderer teknologi: enkeltmennesket, samfunnet og naturen." }
  ], oppg: [
    { grad: 1, sp: "Hva betyr ordene? a) masseproduksjon b) urbanisering c) kapital", svar: "a) Å lage store mengder like varer med maskiner. b) At en større del av folket flytter til og bor i byer. c) Penger eller verdier som kan settes inn i for eksempel en fabrikk." },
    { grad: 2, sp: "Hvorfor kunne ikke de store spinnemaskinene stå hjemme hos folk?", svar: "De var for store, dyre og tunge til å drives for hånd, og trengte vannhjul eller dampmaskin. Derfor måtte arbeiderne komme til maskinen." },
    { grad: 3, sp: "Regn ut hvor mange timer Elizabeth arbeidet på en travel dag når pausen er trukket fra. Hvor mange dager ville en 14-åring i Norge i dag ha brukt på det samme, med to timer per skoledag?", svar: "Fra klokka 5 til klokka 21 er 16 timer. Minus 40 minutter blir det 15 timer og 20 minutter. Med to timer om dagen tar det nesten åtte dager. (Loven tillater dessuten høyst tolv timer i en skoleuke.)" },
    { grad: 4, sp: "«Industrialiseringen var bra for menneskene.» Skriv ett svar fra en fabrikkeier i 1840, ett fra Elizabeth Bentley og ett fra deg i dag. Hva er grunnen til at svarene blir ulike?", svar: "Fabrikkeieren kan peke på overskudd, billige varer og arbeidsplasser. Elizabeth kan fortelle om lange dager og ødelagt helse. Du kan se både det som ble bedre på lang sikt, og prisen. Svarene er ulike fordi de har ulike interesser og ser på ulike tidsrom." },
    { grad: 5, sp: "Kunne Norge ha latt utenlandske selskaper kjøpe fossene fritt? Drøft konsesjonslovene: Hva kunne landet ha vunnet, og hva kunne det ha tapt? Bruk minst to aktører.", svar: "Et godt svar ser for eksempel at frie salg kunne gitt raskere utbygging, arbeidsplasser og penger til bønder som solgte fallretter. Mot det står at overskudd og styring kunne ha havnet i utlandet, og at framtidige generasjoner ville ha mistet inntektene. Aktører: grunneiere, arbeidere, utenlandske selskaper, Stortinget. Svaret sier hva som veier tyngst, og hvorfor." }
  ] },
  /* ---------- 3B ---------- */
  { navn: "Et øre mer", ferd: ["sf8-industri"], km: "KM14714 KM14699", antall: [1, 1, 1, 1, 1], inn: [
    `I oktober 1889 gikk nærmere 370 fyrstikkarbeidere fra to fabrikker like utenfor Kristiania, dagens Oslo, ut i streik. Alle var kvinner, og mange var unge jenter. De ble betalt per *gross*, som er tolv dusin esker. Nå ville eierne sette lønna ned. På en plakat sto kravene: *Vi forlanger Kun et Øre mere pr. Gros og bedre sanitere Forhold.*

    «Sanitære forhold» var ikke en detalj. Fyrstikkene ble laget med hvitt fosfor, og dampen kunne gi en sykdom som ødela kjevebeinet. De spiste matpakka i det samme rommet.`,
    `### Hvorfor én ikke kan streike
    En arbeider som ber om høyere lønn, kan få sparken. Det står andre i kø. Går alle på én gang, står maskinene stille, og da taper eieren også. Det er hele ideen bak en **fagforening**: en organisasjon der arbeidere går sammen om å forhandle.

    Verktøyene er de samme i dag:

    - **Streik:** Arbeiderne legger ned arbeidet for å få gjennom krav.
    - **Lockout:** Arbeidsgiveren stenger arbeiderne ute.
    - **Tariffavtale:** en skriftlig avtale mellom en fagforening og en arbeidsgiver om lønn og arbeidsforhold. Den gjelder i et avtalt tidsrom, og så lenge den gjelder, skal det som hovedregel være arbeidsfred.

    Den som går på jobb mens andre streiker, og overtar arbeidet deres, blir kalt **streikebryter**. Ordet er hardt ment. Men bak det finnes det ofte et menneske med barn som må ha mat, og det visste eierne å bruke.`,
    `### Slik gikk det
    Fyrstikkarbeiderne hadde ikke noen streikekasse. Folk samlet inn penger, og kjente forfattere støttet dem i avisene. Etter omtrent to måneder var det slutt, uten at de hadde fått noe særlig igjennom. Lønna ble litt høyere etter nyttår.

    Var streiken da mislykket? Tenk på *når* du måler. I desember 1889: ja. Men den hadde vist at ufaglærte unge kvinner kunne organisere seg, noe mange hadde tvilt på. Tre år senere, i 1892, vedtok Stortinget den første loven om tilsyn med fabrikker. Den forbød barn under tolv år i fabrikkarbeid. I 1899 ble Landsorganisasjonen, **LO**, stiftet, og i 1919 fikk Norge lov om åtte timers arbeidsdag.`,
    { f: F.tidslinje([[1848, "Thranittene", "lilla"], [1889, "Fyrstikkstreiken", "rod"], [1899, "LO stiftes", "bla"], [1919, "Åttetimersdagen", "gronn"]], { b: 440 }), t: "Sytti år fra den første store arbeiderbevegelsen til åtte timers dag." },
    `### Den første som prøvde
    Bevegelsen hadde hatt en forløper. Marcus Thrane var lærer og redaktør, og i desember 1848 startet han en arbeiderforening i Drammen. På to og et halvt år fikk **thranittene** rundt 30 000 medlemmer, mange av dem husmenn. Det var nesten like mange som velgerne ved stortingsvalget i 1850. De krevde blant annet stemmerett for alle menn, bedre skole og lavere toll på korn, og samlet underskrifter til kongen.

    Myndighetene ble redde, for i 1848 hadde det vært revolusjoner over hele Europa. Lederne ble arrestert, og Thrane satt flere år i fengsel før han reiste til Amerika. De fleste av kravene hans ble likevel vedtatt, ett for ett, lenge etter at han hadde reist. Slik går det ofte: De som er først ute, får straffen, og de neste får lovendringen.`,
    { eks: "Hvilke årsaker førte til at barnearbeidet i norske fabrikker forsvant?", los: ["*Lov:* Fabrikktilsynsloven i 1892 forbød fabrikkarbeid for barn under tolv år, og krevde legeattest for dem mellom tolv og fjorten.", "*Teknologi:* Nye maskiner gjorde de enkle jobbene barna hadde. Sagbruk og tobakksfabrikker trengte dem mindre.", "*Skole:* Skoleplikten tok mer av dagen, og flere foreldre så at utdanning lønnet seg.", "*Økonomi:* Da voksne tjente bedre, trengte ikke familien barnas lønn.", "*Aktivister og aviser:* Uten at noen talte barna (3370 under 15 år i 1875) og skrev om dem, hadde det ikke kommet noen lov.", "*Vurdering:* Loven alene hadde vært lett å omgå. Den virket fordi de andre årsakene trakk i samme retning."], navn: "Mønstersvar: flere årsaker" },
    `### Ikke bare historie
    Omtrent 138 millioner barn i verden var i barnearbeid i 2024, ifølge FN-organisasjonene ILO og UNICEF. 54 millioner av dem gjorde arbeid som er farlig. Tallet er nesten halvert siden 2000, da det var 246 millioner, og det er en av de store, lite omtalte framgangene i vår tid. De fleste arbeider ikke i fabrikker, men i jordbruk, ofte for familien.

    Skillet er viktig: Å hjelpe til hjemme eller ha en liten jobb er ikke barnearbeid i FNs betydning. Barnearbeid er arbeid som barnet er for ungt til, som går ut over skolen, eller som er farlig.

    Å bare forby det løser ikke alt. Mister familien inntekten, kan barnet havne i noe verre. Tiltakene som har virket best, ligner på det som virket i Norge: gratis skole, lønn voksne kan leve av, og støtte til de fattigste, sammen med lover som blir fulgt opp.`,
    { tenk: "Hvorfor skjedde gjennombruddet for arbeiderne i Norge gjennom avtaler og lover, og ikke gjennom en revolusjon som i Frankrike? Foreslå to grunner.", svar: "For eksempel: Norge hadde alt en grunnlov og et storting der krav kunne vedtas, og stemmeretten ble utvidet i 1898 og 1913. Fagforeningene fikk avtaler med arbeidsgiverne, så det gikk an å vinne noe uten vold. Det var heller ikke noen rik adel med store forrettigheter, og mange kunne utvandre til Amerika når de ikke fant arbeid." },
    { regel: "Den som er svak alene, kan være sterk sammen med andre. Fagforening, streik og tariffavtale er verktøy for det. Når du vurderer om en kamp lyktes, må du si når du måler: med en gang eller på lang sikt." }
  ], oppg: [
    { grad: 1, sp: "Koble sammen: *streik*, *lockout*, *tariffavtale*. a) En skriftlig avtale om lønn og arbeidsforhold. b) Arbeidsgiveren stenger folk ute. c) Arbeiderne legger ned arbeidet.", svar: "a) tariffavtale, b) lockout, c) streik" },
    { grad: 2, sp: "Fyrstikkarbeiderne hadde to krav. Hvilke? Hvorfor var det andre kravet like viktig som det første?", svar: "Ett øre mer per gross, og bedre sanitære forhold. Dampen fra fosforet kunne gjøre dem alvorlig syke, og de spiste i det samme rommet." },
    { grad: 3, sp: "Hvor mange færre barn var i barnearbeid i 2024 enn i 2000? Regn ut nedgangen i antall og i prosent.", svar: "246 − 138 = 108 millioner færre. 108 : 246 ≈ 0,44, altså en nedgang på omtrent 44 prosent." },
    { grad: 4, sp: "Skriv en samtale på omtrent ti replikker mellom en streikende og en streikebryter i 1889. Begge skal ha gode grunner, og ingen skal være dum.", svar: "Et godt svar lar den streikende si at alle taper hvis noen svikter, og at lønna blir satt ned igjen neste år. Streikebryteren kan ha små søsken, en syk mor eller gjeld, og kan spørre hvem som betaler maten i morgen." },
    { grad: 5, sp: "Du er med i et utvalg som skal gi en klesbutikk råd. Den har oppdaget at en underleverandør bruker barn på 13 år. a) Butikken kan bryte kontrakten med en gang. b) Den kan bli og kreve endring. Drøft hva som er best for barna, og hva du må vite for å svare.", svar: "Et godt svar ser at brudd gir et tydelig signal, men kan gjøre at barna mister inntekten og ender i farligere arbeid. Å bli kan gi skoleplass og høyere lønn til voksne, men bare hvis noen kontrollerer det. Du må blant annet vite hvilket arbeid det er, om barna går på skole, hva familien lever av, og om leverandøren har lovet det samme før." }
  ] },
  /* ---------- 3C ---------- */
  { navn: "Side 41", km: "KM14704 KM14700", inn: [
    { f: H.hovedbok(H.BOK41, { tittel: "Skibet Haabet. Min Andeel 1/8", side: "Side 41" }), t: "Fra regnskapsboka til Engelbret Rafn, 1787–1788 (laget for øving)." },
    `*Lærred* er lerret, altså tøy. *Rdl.* er riksdaler. Et *fad* er et stort fat. *Guinea* var europeernes navn på kysten av Vest-Afrika. Og de to linjene fra 3. mars er mennesker.

    Kvinnen er omtrent 20 år. Gutten er omtrent tolv. Ingen av dem har fått navn i boka, og det er ikke fordi Rafn glemte det. Navnene hadde ingen plass i et regnskap over varer. Like under står det 14 fat sukker, med samme håndskrift.

    Ylva leste linjen tre ganger. «Han er et år yngre enn meg», sa hun.`,
    `### Handelen i tre ledd
    Skipet hadde fulgt en rute som tusenvis av andre skip fra Europa. Den kalles **trekanthandelen**.`,
    { f: F.kart("verden", { d: -1, farg: { DK: "rod", NO: "rod", GH: "gronn", US: "graa" }, linje: [{ p: [[57.5, 5], [49, -8], [30, -20], [14, -20], [4.4, -9], [4.6, -1.6]], farge: "bla" }, { p: [[3.6, -2], [1, -14], [6, -35], [13, -54], [17, -63.4]], farge: "rod" }, { p: [[19.2, -64.4], [34, -58], [47, -30], [58.6, -9], [59.6, 2]], farge: "oransje" }], punkt: [["København", 55.7, 12.6, "ink", "h"], ["Christiansborg", 5.55, -.18, "ink", "h"], ["St. Croix", 17.7, -64.8, "ink", "v"]], tekst: [["1", 33, -11, "bla"], ["2", 6, -44, "rod"], ["3", 42, -52, "oransje"]], utsnitt: [-4, -92, 64, 36], alt: "Kart over Atlanteren med tre piler. Pil 1 går fra København til Vest-Afrika, pil 2 fra Vest-Afrika til St. Croix i Karibia, og pil 3 fra St. Croix tilbake til Europa.", maks: 540 }), t: "1: Tøy, våpen, krutt, metall og brennevin til Afrika. 2: Mennesker til Karibia. 3: Sukker, bomull og rom til Europa." },
    `Europeerne dro sjelden inn i landet for å fange mennesker selv. De kjøpte krigsfanger og bortførte av afrikanske konger og handelsmenn, som ble mektige av det. Men det var etterspørselen fra Europa som gjorde bortføringer til en næring, og våpnene som ble levert, ga nye kriger og nye fanger.

    Minst 12,5 millioner menn, kvinner og barn ble tvunget om bord i skip fra Afrika mellom 1500 og 1870. Mellom én og to av ti døde på overfarten. Danmark-Norge sto for rundt 100 000 av dem. Det gjør riket til en av de mindre slavenasjonene i Europa. For dem det gjaldt, var det ingen trøst.`,
    `### Fredensborg
    Vi vet uvanlig mye om ett av skipene. *Fredensborg* gikk fra København 24. juni 1767, og de fleste i mannskapet var dansker og nordmenn. Etter flere måneder ved det danske fortet Christiansborg, i dagens Ghana, seilte det 21. april 1768 med 265 slavegjorte mennesker. 9. juli var det framme ved St. Croix i Karibia, med 235. Tretti var døde underveis.

    På hjemturen, 1. desember 1768, gikk skipet på land i storm ved Tromøy utenfor Arendal. Alle kom seg i land. Skipsdagboka ble berget, og 206 år senere, i september 1974, fant tre dykkere vraket. Tingene derfra kan ses på museet Kuben i Arendal. Slavehandelen er altså norsk historie, helt bokstavelig: Den ligger på havbunnen utenfor Sørlandet.

    ### En stemme fra lasterommet
    Nesten alt vi har av kilder, er skrevet av dem som solgte. Olaudah Equiano er et av unntakene. Etter det han selv skrev, ble han bortført fra dagens Nigeria som elleveåring. Han lærte å lese, kjøpte seg fri og ga ut livshistorien sin i London i 1789. Den ble trykt igjen og igjen, og var med på å snu opinionen.`,
    { f: F.kilde("Det første jeg fikk øye på da jeg kom til kysten, var havet og et slaveskip som lå for anker og ventet på lasten sin. Det fylte meg med forundring, som snart ble til skrekk da jeg ble båret om bord.", { slag: "selvbiografi", tittel: "Olaudah Equianos liv", hvem: "Olaudah Equiano, oversatt fra engelsk", naar: "London, 1789" }) },
    `En dåpsprotokoll og en mannskapsliste oppgir at Equiano var født i Sør-Carolina. Stemmer det, har han satt sammen skildringen av overfarten av det andre hadde fortalt ham. Forskerne er uenige. For skildringen av hvordan slaveriet virket, betyr det lite, for den stemmer med mange andre kilder. For spørsmålet om hvor *han* var født, betyr det alt. Husk TONE: egnet til hva?

    ### Livet på øya
    St. Croix var fra 1733 en del av **Dansk Vestindia**, tre små øyer som ble styrt fra København. En **koloni** er et område som blir styrt av en annen stat. Skogen på øya var ryddet for å gi plass til **plantasjer**, store gårder med én vekst for salg: sukkerrør. Under innhøstingen gikk møllene døgnet rundt. Arbeidet var så hardt og sykdommene så mange at det døde flere enn det ble født, og derfor kom det stadig nye skip.

    Likevel var de slavegjorte aldri bare ofre. De dyrket egen mat og solgte den på markedet på søndager. De laget sanger, språk og familier som loven ikke godtok. Noen rømte med båt til Puerto Rico. Og de gjorde opprør. I 1792 forbød kongen slavehandelen, med virkning fra 1803, men selve slaveriet fortsatte. Natt til 3. juli 1848 blåste det i konkylier og ringte i plantasjeklokkene på St. Croix. Tusener samlet seg foran fortet i Frederiksted og krevde frihet med en gang. Samme dag erklærte guvernøren slaveriet for opphevet. Han trodde trolig ikke at han hadde noe valg.

    Friheten var trang. Faste ettårskontrakter bandt arbeiderne til plantasjene for en lønn som knapt holdt til mat. I oktober 1878 brøt det ut et nytt opprør, ledet av blant andre **Mary Thomas**, som folk kalte Queen Mary. Store deler av Frederiksted og mange plantasjer brant. Kontraktsystemet ble opphevet. I 1917 solgte Danmark øyene til USA. Folket der ble ikke spurt.`,
    { visste: "I 2018 fikk Mary Thomas en sju meter høy statue i København, foran et pakkhus der sukkeret fra øyene en gang ble lagret. Den er laget av kunstnerne Jeannette Ehlers og La Vaughn Belle. Hun satt i en høy stol, med en fakkel i den ene hånda og en kniv til å kutte sukkerrør med i den andre. Statuen var av skumplast, og en storm ødela den i desember 2020. Kunstnerne har arbeidet for å få den støpt i bronse.", navn: "I Am Queen Mary" },
    `### Hva var det verdt?
    Rafn eide en åttedel av skipet. Nederst på side 43 har han regnet ut at hele reisen ga 4800 riksdaler i overskudd.`,
    { eks: "Tjente Rafn nok på denne ene reisen til å betale gaven til skolen?", los: ["*Hans del:* 4800 : 8 = 600 riksdaler.", "*Gaven i 1811:* 500 riksdaler. Tallet er altså mindre enn det han tjente på reisen i 1788.", "*Men pass på:* Under krigen etter 1807 trykte staten svært mange pengesedler, og riksdaleren falt kraftig i verdi. 500 riksdaler i 1811 kunne kjøpe langt mindre enn 500 riksdaler i 1788.", "*Svar:* Ja, med god margin. Men vi kan ikke si at skolen ble betalt med akkurat disse pengene. Han solgte også fisk og tømmer, og det gikk 23 år mellom de to linjene."], navn: "Regn med kilden" },
    { feil: "«Alle på den tiden syntes at slaveri var greit. Vi kan ikke dømme dem etter våre regler.»", rett: "Alle syntes ikke det. De slavegjorte syntes det ikke, og de var også folk på den tiden. I 1788 krevde tusenvis av briter i underskriftskampanjer at handelen skulle forbys. Rafn levde midt i den debatten. Det er riktig at vi må forstå mennesker ut fra tiden de levde i, men da må vi ta med *alle* som levde i den." },
    `På bussen hjem var det Ylva som sa det først. «De må male over den. Så fort som mulig.» Kasper svarte ikke. Han så på bildet han hadde tatt av gaven på 500 riksdaler, og så på bildet av side 41.

    Talen fra 1814 lå øverst i mappa. *Intet Menneske er skabt til at være et andets Eiendom.* «Kanskje han angret», sa Kasper til slutt.

    «Eller så mente han bare nordmenn», sa Idris. «Vi vet det ikke. Det må stå at vi ikke vet det.»`,
    { regel: "Slavehandelen bandt sammen tre verdensdeler. Den ga rikdom til Europa, og også til norske byer, og den var en menneskeskapt katastrofe for millioner. De slavegjorte gjorde motstand hele tiden, og var selv med på å få slutt på slaveriet." }
  ], oppg: [
    { grad: 1, sp: "Hva ble fraktet på hver del av trekanthandelen? a) Europa til Afrika b) Afrika til Karibia c) Karibia til Europa", svar: "a) Blant annet tøy, våpen, krutt, metall og brennevin. b) Slavegjorte mennesker. c) Sukker, bomull, rom og andre varer fra plantasjene." },
    { grad: 2, sp: "Regn ut hvor stor prosentandel av menneskene som døde på overfarten med *Fredensborg*. Hvor mange dager varte den?", svar: "30 av 265 er omtrent 11 prosent. Fra 21. april til 9. juli er det 79 dager." },
    { grad: 3, sp: "Bruk side 41 som *beretning* og som *levning*. Hva forteller siden, og hva viser den om hvordan Rafn tenkte om menneskene?", svar: "Beretning: Skipet hadde kobber, tøy og krutt til Guinea, og en kvinne og en gutt ble solgt i Christiansted 3. mars for 240 og 150 riksdaler. Levning: Han fører mennesker på samme måte som sukker, med anslått alder i stedet for navn. Det viser at han så dem som varer, og at det var helt vanlig i et regnskap." },
    { grad: 4, sp: "Kasper sier: «Kanskje han angret.» Ylva sier: «Han var en hykler.» Hvilke kilder måtte dere ha funnet for å vite hvem av dem som har rett? Hva kan dere skrive hvis dere ikke finner dem?", svar: "For eksempel private brev eller en dagbok der han skriver om handelen, regnskap som viser om han sluttet før forbudet, eller omtale fra folk som kjente ham. Finnes ikke det, kan man skrive det man vet: at han tjente på slavehandel i 1788 og talte om frihet i 1814, og at vi ikke vet hva han tenkte om sammenhengen." },
    { grad: 5, sp: "Vi vet ikke hva gutten på side 41 het. Skriv en tekst på omtrent 150 ord om ham som *ikke* finner på noe, men som likevel får leseren til å se et menneske. Bruk bare det kildene sier, og det vi vet sikkert om tiden og stedet. Merk hvor du måtte skrive «kanskje» eller «vi vet ikke».", svar: "Et godt svar holder fast ved det sikre: omtrent tolv år, solgt i Christiansted 3. mars 1788, kom med et skip fra Vest-Afrika, prisen, sukkerplantasjene. Det sier åpent hva vi ikke vet: navnet, språket, hvem han savnet, hvor lenge han levde. Det unngår å dikte tanker og følelser, men kan stille spørsmål." }
  ] },
  /* ---------- 3D ---------- */
  { navn: "Et kontinent på et kart", ferd: ["sf8-kolonier"], km: "KM14704 KM14700", antall: [1, 1, 1, 1, 1], inn: [
    `I november 1884 møttes fjorten stater i Berlin. De fleste var europeiske. Også Sverige-Norge var der. På veggen hang et stort kart over Afrika, og i tre måneder forhandlet de om handelen på de store elvene og om hva en stat måtte gjøre for å kunne kreve et område som sitt. Ingen afrikanske stater var invitert.

    På det tidspunktet styrte europeerne bare en liten del av Afrika, mest langs kysten. Tretti år senere styrte de nesten alt.`,
    { f: F.kart("afrika", { d: -1, farg: AF, punkt: [["Etiopia", 9, 39.5, "ink", "h"], ["Liberia", 6.4, -9.6, "ink", "v"]], alt: "Kart over Afrika i 1914 der landene er farget etter hvilken europeisk stat som styrte dem. Bare Etiopia og Liberia er hvite.", maks: 420 }), t: "Hvem styrte hvor i 1914, tegnet med dagens grenser. Noen områder var delt, og de er forenklet her." },
    { f: forklaring([["bla", "Frankrike"], ["rosa", "Storbritannia"], ["graa", "Tyskland"], ["gronn", "Portugal"], ["oransje", "Belgia"], ["lilla", "Italia"], ["gul", "Spania"], ["#ffffff", "Selvstendig"]]) },
    `### Hvorfor akkurat da?
    Å bygge et stort **imperium**, et rike av kolonier, kalles **imperialisme**. Årsakene henger sammen med det du har lest om fabrikkene:

    - **Økonomi:** Industrien trengte råvarer som gummi, bomull, kobber og palmeolje, og steder å selge varene.
    - **Makt:** Statene i Europa konkurrerte. Tok ikke du området, tok naboen det.
    - **Teknologi:** Dampskip kunne gå opp elvene, telegrafen sendte ordrer på minutter, kinin beskyttet mot malaria, og maskingeværet gjorde krigene ujevne.
    - **Ideer:** Mange europeere trodde at de sto høyere enn andre. Det ble laget en falsk vitenskap som delte mennesker i «raser» og satte europeere øverst. Forskningen har avvist den for lenge siden: Det finnes ingen menneskeraser i biologisk forstand. Men den gangen var den nyttig, for den fikk urett til å se ut som hjelp.`,
    `### Kongo og mannen som leste regnskap
    Et enormt område rundt Kongoelva ble ikke en koloni under en stat, men privat eiendom for én mann: kong Leopold 2. av Belgia. Han lovet å bekjempe slavehandel. I stedet ble folk tvunget til å samle gummi. Den som ikke kom med nok, kunne få familien tatt som gissel, bli pisket, lemlestet eller drept. Millioner døde av vold, sult og sykdom. Ingen telte dem, og anslagene går opp til ti millioner.

    En av dem som avslørte det, var ingen oppdager, men en kontorist i et rederi. Edmund Morel så gjennom lastelistene og la merke til at skipene kom til Belgia fulle av gummi og elfenben, og gikk tilbake til Kongo med nesten bare våpen og ammunisjon. *Det går ikke an å kjøpe varer uten å betale.* Altså ble de ikke kjøpt. Han sluttet i jobben og brukte livet på saken, sammen med misjonærer som tok bilder, og kongolesere som vitnet. En av dem var høvdingen Lontulu. Foran en granskningskommisjon la han fram 110 kvister, én for hvert menneske i området hans som var drept for gummiens skyld. I 1908 måtte Leopold gi fra seg området til den belgiske staten.

    I Tysk Sørvest-Afrika, dagens Namibia, gjorde folkene herero og nama opprør. Mellom 1904 og 1908 svarte tyske styrker med å drive dem ut i ørkenen og sperre dem inne i leirer. En av lederne for namaene, Hendrik Witbooi, hadde i årevis skrevet dagbok og brev om kampen for å få styre seg selv. Han falt i 1905. Brevene hans står i dag på UNESCOs liste over dokumenter verden må ta vare på. Omtrent åtte av ti hereroer og halvparten av namaene døde. Det regnes som det første folkemordet på 1900-tallet. Et **folkemord** er handlinger som skal utrydde et folk eller en gruppe, helt eller delvis. I 2021 kalte Tyskland det offisielt det samme.`,
    `### De som ikke ga seg
    Folk kjempet imot nesten overalt, med våpen, streiker, underskrifter og ved å bli borte. I 1896 slo en etiopisk hær under keiser Menelik 2. og keiserinne Taytu den italienske hæren ved Adwa. Etiopia forble selvstendig, og seieren ble lagt merke til av svarte mennesker over hele verden. Liberia, grunnlagt av svarte amerikanere som var frigitt eller født frie, var også selvstendig. Resten måtte vente til tiårene etter 1945. Hvordan koloniene ble frie, kommer i boka for 10. trinn.

    ### Det som ble igjen
    Kolonitiden varte bare to til tre generasjoner de fleste steder. Hvorfor merkes den fortsatt?`,
    { tab: [["Slags følge", "Eksempel"], ["**Politisk**", "Grensene skar gjennom folk og språk, og samlet andre som ikke hadde bedt om å bo i samme land"], ["**Økonomisk**", "Jernbaner gikk fra gruve til havn, ikke mellom byene. Mange land selger fortsatt råvarer og kjøper dem tilbake som ferdige varer"], ["**Kulturell**", "Fransk, engelsk og portugisisk er offisielle språk. Kunstskatter ligger i europeiske museer"]], t: "Hvilket språk som brukes i skolen i Senegal, Ghana og Angola, kan du lese ut av kartet fra 1914." },
    { feil: "«Afrika er fattig på grunn av kolonitiden.»", rett: "Setningen har to feil. Afrika er 54 land, og de er svært ulike. Og én årsak forklarer ikke alt. Kolonitiden har betydd mye, men det har også krig, styresett, geografi, handelsregler og valg som er tatt etterpå. Botswana og Zambia er naboer, og begge var styrt av Storbritannia. De har likevel fått svært ulik utvikling." },
    { tenk: "Tenk deg at du skal tegne en jernbane i et land for at *innbyggerne* skal ha nytte av den, og en annen for at *kolonimakten* skal ha det. Hvordan blir de to linjene ulike?", svar: "Den første ville knyttet sammen byer, markeder og tett befolkede områder. Den andre ville gått korteste vei fra gruver og plantasjer til havna, uten å bry seg om byene imellom." },
    { snakk: "Kan en stat be om unnskyldning for noe som ble gjort for over hundre år siden, av mennesker som er døde? Hvem skal i så fall si det, til hvem, og er ord nok? Finn det beste argumentet for og det beste imot før dere sier hva dere selv mener." },
    { regel: "Imperialismen hadde økonomiske, politiske, teknologiske og ideologiske årsaker, og politiske, økonomiske og kulturelle følger. Når du forklarer et land i dag, bruk historien, men ikke bare den." }
  ], oppg: [
    { grad: 1, sp: "Bruk kartet. a) Hvilket europeisk land styrte mest av Vest-Afrika? b) Hvilket styrte Angola og Mosambik? c) Hvilke to land var selvstendige i 1914?", svar: "a) Frankrike. b) Portugal. c) Etiopia og Liberia." },
    { grad: 2, sp: "Hvordan kunne Edmund Morel vite at noe var galt i Kongo uten å ha vært der?", svar: "Lastelistene viste at verdifulle varer kom fra Kongo, mens skipene tilbake hadde nesten bare våpen og ammunisjon. Uten varer eller penger til bytte kunne gummien ikke være kjøpt. Folk måtte være tvunget." },
    { grad: 3, sp: "Forklar hvordan hver av disse gjorde det lettere å kolonisere Afrika: a) dampskipet, b) kinin, c) telegrafen.", svar: "a) Det kunne gå mot strømmen opp elver og føre soldater og varer inn i landet. b) Det beskyttet mot malaria, som før hadde drept mange europeere. c) Ordrer og meldinger kunne sendes raskt mellom koloniene og Europa." },
    { grad: 4, sp: "En reklameplakat fra 1890-årene sier at såpen «bringer sivilisasjon» til Afrika. Hvilket bilde av folk i Afrika gir den, hvem hadde nytte av det bildet, og hvordan kan slike bilder ha påvirket holdninger i Europa lenge etterpå?", svar: "Den framstiller folk som skitne og hjelpeløse og europeere som hjelpere. Såpeselskapene og de som ville ha kolonier, hadde nytte av det, for da så erobring ut som hjelp. Gjentatt i reklame, skolebøker og filmer kan slike bilder ha fått folk til å tro at forskjellene var naturlige." },
    { grad: 5, sp: "Finn feilen i dette resonnementet, og skriv et bedre: «Landet A ble bygd ut med jernbane under kolonitiden. Altså tjente landet A på å være koloni.»", svar: "Det sier ikke hvem jernbanen var til for, hvem som bygde den (ofte tvangsarbeidere), eller hva landet kunne ha fått til selv. Det har heller ikke med det som ble tapt. Bedre: «Jernbanen kan ha vært nyttig senere, men den ble bygd for å frakte råvarer ut. For å vurdere om landet tjente på det, må vi også regne med tvangsarbeid, tapt selvstyre og hva som ellers kunne ha blitt bygd.»" }
  ] },
  /* ---------- 3E ---------- */
  { navn: "Neste maskin", km: "KM14702", inn: [
    `I 2024 svarte 65 prosent av 16–24-åringene i Norge at de hadde brukt verktøy med kunstig intelligens de siste tre månedene. To år senere var det 89 prosent. Få teknologier har spredt seg så fort. Er dette vår tids dampmaskin?`,
    { f: F.utvikling([[2024, 65], [2025, 80], [2026, 89]], { enhet: "prosent", serier: [["16–24 år", [[2024, 65], [2025, 80], [2026, 89]], "bla"], ["65–74 år", [[2024, 9], [2025, 20], [2026, 34]], "oransje"]], h: 230 }), t: "Andel som har brukt kunstig intelligens siste tre måneder, Norge. Kilde: SSB, tabell 14365." },
    `Å sammenligne med fortiden er nyttig, hvis man er nøye med hva som er likt og hva som ikke er det. Bruk de tre nivåene.

    ### Enkeltmennesket
    I 1811 fryktet veverne at det de kunne, skulle bli verdiløst. I dag spør oversettere, tegnere og programmerere om det samme. Historien viser at noen yrker forsvinner, nye oppstår, og mange blir annerledes. Den viser også at overgangen kan ta en generasjon, og at det er liten trøst for den som står midt i den å høre at det går seg til.

    Teknologi endrer dessuten hva vi gjør selv. Kalkulatoren tok over hoderegning. Kartet i lomma tok over stedsansen. Når en maskin kan skrive en tekst for deg, er spørsmålet hvilke ting du *vil* være god til likevel, og hvorfor. Den som aldri har skrevet en drøfting selv, ser heller ikke når maskinens drøfting er dårlig.

    ### Samfunnet
    Hvem eier maskinene? I 1840 var det fabrikkeierne. De største KI-tjenestene i 2026 lages av noen få selskaper, de fleste i USA og Kina, og de er trent på tekster og bilder som millioner av mennesker har laget. Hvem skal få betalt, og hvem har ansvaret når det blir feil? EU har vedtatt felles regler for kunstig intelligens, og de innføres trinn for trinn. Lovene kommer etter maskinene, som i 1833.

    Legg også merke til forskjellen mellom gruppene i grafen. Når banken, legen og skolen går ut fra at alle bruker ny teknologi, blir det vanskeligere å være den som ikke gjør det. Det kalles et digitalt **utenforskap**, og det rammer ikke bare eldre.

    ### Naturen
    Dampmaskinen brant kull. Datasentrene bruker strøm, og mange av dem bruker vann til kjøling. Samtidig kan den samme teknologien brukes til å varsle flom eller styre strømnettet bedre. Regnestykket går begge veier, og det endrer seg fra år til år.`,
    { tab: [["", "Dampmaskinen", "Kunstig intelligens"], ["Tok over", "muskelkraft", "en del tankearbeid"], ["Spredte seg på", "omtrent hundre år", "noen få år"], ["Eies av", "fabrikkeiere", "noen få store selskaper"], ["Trenger", "kull og vann", "strøm, data og databrikker"]], t: "En sammenligning er et redskap. Den viser hva som ligner, og hva som er nytt." },
    `### Tre gode spørsmål om all ny teknologi
    1. Hvem får nytte av den, og hvem betaler prisen? Er det de samme?
    2. Hva slutter vi å gjøre når vi begynner å bruke den?
    3. Hvem kan bestemme over den, og hvem kan stanse den hvis det går galt?

    Teknologi bestemmer ikke alene hvordan samfunnet blir. Den samme spinnemaskinen kunne ha gitt kortere arbeidsdager i stedet for lengre. At den ikke gjorde det i starten, og at den gjorde det senere, skyldtes mennesker.`,
    { tenk: "Dampmaskinen brukte omtrent hundre år på å spre seg, kunstig intelligens noen få. Hva blir vanskeligere for et samfunn når noe sprer seg så fort? Finn to ting.", svar: "For eksempel: Lover og regler rekker ikke å bli laget før teknologien er i bruk. Folk som mister oppgavene sine, får mindre tid til å lære noe nytt. Skoler må endre undervisningen før noen vet hva som virker. Det er også vanskelig å oppdage skadene tidlig, for man har ikke noe å sammenligne med." },
    { snakk: "Én skole vil la elevene bruke kunstig intelligens på alle skriftlige oppgaver. En annen vil forby det helt. Still de tre spørsmålene til begge skolene. Hvilket forslag klarer seg best, og hva ville dere ha endret i det?" },
    `### Da noen sa imot
    At noe er slik, betyr altså ikke at det må være slik. Det gjelder makt like mye som maskiner. Her er seks steder i dette kapitlet der noen sa imot dem som bestemte.`,
    { f: makt(), t: "Å si imot kan føre fram straks, først etter lang tid, eller ende i en katastrofe." },
    H.utkast(3, `Vi har lest regnskapsboka til Engelbret Rafn i arkivet. I 1787 og 1788 eide han en åttedel av et skip som drev slavehandel. 3. mars 1788 førte han inn salget av en kvinne på omtrent 20 år og en gutt på omtrent tolv. Navnene deres står ikke der. Dette nevner verken avisa fra 1957 eller kommunens brev til oss.`),
    `### Test deg selv
    Oppgavene under er blandet fra hele kapitlet.`
  ], oppg: [
    { grad: 1, sp: "Hvilket ord mangler? a) Å laste mennesker inn i Vest-Afrika, sukker i Karibia og tøy i Europa kalles ___. b) Et område som styres av en annen stat, er en ___. c) En avtale mellom fagforening og arbeidsgiver er en ___.", svar: "a) trekanthandelen, b) koloni, c) tariffavtale" },
    { grad: 2, sp: "Les av grafen: Hvor mange prosentpoeng økte bruken av KI blant 65–74-åringene fra 2024 til 2026? Hvilken gruppe økte mest, målt i prosentpoeng?", svar: "Fra 9 til 34 prosent er 25 prosentpoeng. 16–24-åringene økte med 24 (fra 65 til 89). De eldste økte altså litt mer, selv om de fortsatt bruker det mye mindre." },
    { grad: 3, sp: "Sett sammen til én forklaring: *sukker*, *fabrikker*, *slavehandel*, *kapital*. Skriv tre til fem setninger der hvert ord har sin plass i en årsakskjede.", svar: "For eksempel: Folk i Europa ville ha sukker, og det ble dyrket på plantasjer i Karibia. Plantasjene brukte slavegjorte mennesker, og det ga en stor slavehandel fra Afrika. Noen kjøpmenn tjente mye, og fikk kapital som kunne settes inn i skip, banker og fabrikker. (Historikere er uenige om hvor mye av kapitalen i fabrikkene som kom derfra.)" },
    { grad: 4, sp: "Sammenlign fyrstikkarbeiderne i 1889 og de slavegjorte på St. Croix i 1848. Hva var likt i måten de fikk til endring på, og hva var den avgjørende forskjellen i situasjonen deres?", svar: "Likt: Mange handlet sammen, stanset arbeidet eller truet med det, og fikk makthaverne til å reagere. Forskjellen: Fyrstikkarbeiderne var frie og kunne slutte, klage og bli støttet av aviser. De slavegjorte var etter loven andres eiendom og kunne bli drept for å gjøre opprør." },
    { grad: 5, sp: "Velg en teknologi fra de siste femti årene. Vurder den på de tre nivåene (enkeltmennesket, samfunnet, naturen), med minst én fordel og én ulempe på hvert. Avslutt med én regel du mener bør gjelde for den, og hvem som skal passe på at den blir fulgt.", svar: "Et godt svar har seks konkrete punkter, ikke bare «bra» og «dårlig», skiller mellom dem som får nytte, og dem som betaler, og foreslår en regel som faktisk kan kontrolleres." }
  ] }
  ],
  sam: ["Den industrielle revolusjonen begynte i Storbritannia på slutten av 1700-tallet. Arbeidet flyttet til fabrikker, og folk flyttet til byene.", "I Norge kom fabrikkene fra 1840-årene, og en ny bølge med vannkraft etter 1905. Konsesjonslovene ga staten kontroll med fossene.", "Fagforeninger, streik og tariffavtaler ga arbeidere makt sammen. Lover om barnearbeid og arbeidstid kom etter lang kamp.", "Minst 12,5 millioner mennesker ble tvunget om bord i slaveskip fra Afrika, rundt 100 000 av dem på danske og norske skip.", "I 1914 styrte europeiske stater nesten hele Afrika. Følgene er politiske, økonomiske og kulturelle.", "Vurder teknologi på tre nivåer: enkeltmennesket, samfunnet og naturen."],
  samf: F.tidslinje([[1768, "Fredensborg går ned", "rod"], [1792, "Kongen forbyr slavehandelen fra 1803", "rod"], [1845, "Spinneri i Nydalen", "gronn"], [1884, "Møtet i Berlin", "oransje"], [1905, "Norsk Hydro", "gronn"]], { b: 520, perioder: [[1733, 1917, "St. Croix er dansk", "bla"]] })
}
]];
}
