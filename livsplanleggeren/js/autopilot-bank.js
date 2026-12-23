/* ============================================================
   Autopilot: biblioteket med ferdige regler

   Hver regel: { id, navn, ikon, naar, vilkar, gjor }, i samme form som
   reglene i state.regler (se autopilot.js). «id» er fast: slås regelen
   på, får den id-en «m-<id>», så den samme regelen ikke kan slås på to
   ganger, heller ikke fra to enheter. Endre aldri en id som er i bruk.

   I tekstene byttes {barnet}, {varer}, {reise} og {avtale} ut når
   regelen slår til. Alt innhold er generelt: ingen navn og steder her.
   ============================================================ */

// Korte hjelpere, så listen under er lett å lese.
const apO = (tekst, str, naar, mer) => Object.assign({ type: "oppgave", tekst, sted: "inne", str: str || "halv", naar: naar || "dag", viktig: false }, mer || {});
const apU = (tekst, str, naar, mer) => apO(tekst, str, naar, Object.assign({ sted: "ute" }, mer || {}));
const apH = (tekst, ikon, lenke, dager) => ({ type: "husk", tekst, ikon: ikon || "🔔", lenke: lenke || null, dager: dager || 1 });
const apL = (navn, punkter, barn, dager) => ({ type: "liste", navn, punkter, barn: !!barn, dager: dager || 1 });
const apR = (navn, ikon, del, steg) => ({ type: "rutine", mal: { navn, ikon, del, steg } });

const APBANK = [
  { navn: "Reise", ikon: "🧳", regler: [
    { id: "reise-pakk", navn: "Begynn å pakke i tide", ikon: "🧳", naar: { type: "reise_ut", rel: -2 }, vilkar: { minNetter: 1 }, gjor: [apH("Begynn å pakke. Lista er klar.", "🧳", { tekst: "Pakklista", href: "#reise" }, 2)] },
    { id: "reise-vask", navn: "Rene klær til turen", ikon: "🧺", naar: { type: "reise_ut", rel: -3 }, vilkar: { minNetter: 2 }, gjor: [apO("Vaske klærne du vil ha med på turen", "halv", "dag")] },
    { id: "reise-kjoleskap", navn: "Tøm kjøleskapet før du drar", ikon: "🧊", naar: { type: "reise_ut", rel: -1 }, vilkar: { minNetter: 2 }, gjor: [apO("Tømme kjøleskapet for det som går ut", "mini", "dag", { viktig: true })] },
    { id: "reise-lad", navn: "Lad alt kvelden før", ikon: "🔋", naar: { type: "reise_ut", rel: -1 }, vilkar: {}, gjor: [apH("Lad mobil, powerbank og hodetelefoner i kveld", "🔋")] },
    { id: "reise-innsjekk", navn: "Sjekk inn på flyet", ikon: "✈️", naar: { type: "reise_ut", rel: -1 }, vilkar: { reisetype: "fly" }, gjor: [apH("Sjekk inn på flyet, og finn fram boardingkort og legitimasjon", "✈️")] },
    { id: "reise-morgen", navn: "Rolig reisemorgen", ikon: "🌅", naar: { type: "reise_ut", rel: 0 }, vilkar: { minNetter: 1 }, gjor: [apR("Reisemorgen", "🧳", "morgen", [["🥣 Spise frokost", 15, 1], ["🪥 Pakke toalettsakene sist", 5, 1], ["🔌 Trekke ut ladere og kaffetrakter", 3, 0], ["🚪 Gå gjennom lista «Før du går ut døra»", 5, 1]])] },
    { id: "reise-soppel", navn: "Søpla ut før du drar", ikon: "🗑️", naar: { type: "reise_ut", rel: 0 }, vilkar: { minNetter: 2 }, gjor: [apU("Ta med søpla på vei ut døra", "mini", "dag")] },
    { id: "reise-nabo", navn: "Post og planter på lange turer", ikon: "🪴", naar: { type: "reise_ut", rel: -5 }, vilkar: { minNetter: 5 }, gjor: [apO("Avtale med noen om post og planter", "mini", "dag")] },
    { id: "reise-tank", navn: "Full tank eller fullt batteri til hytta", ikon: "⛽", naar: { type: "reise_ut", rel: -1 }, vilkar: { reisetype: "hytte" }, gjor: [apU("Fylle drivstoff eller lade bilen", "mini", "dag")] },
    { id: "reise-ring", navn: "Ring barnet når du er borte", ikon: "💛", naar: { type: "reise_ut", rel: 1 }, vilkar: { minNetter: 2, barn: "ikke" }, gjor: [apH("Ring {barnet} før leggetid i kveld", "💛")] },
    { id: "reise-handle", navn: "Mat i huset når du kommer hjem", ikon: "🥛", naar: { type: "reise_hjem", rel: 0 }, vilkar: { minNetter: 2 }, gjor: [apH("Kjøp med melk, brød og en enkel middag på vei hjem", "🥛", { tekst: "Matplan", href: "/matplan/" })] },
    { id: "reise-klesvask", navn: "Klesvask etter turen", ikon: "👕", naar: { type: "reise_hjem", rel: 1 }, vilkar: { minNetter: 1 }, gjor: [apO("Pakke ut og vaske klærne fra turen", "liten", "uke")] },
    { id: "reise-regning", navn: "Reiseregning etter jobbturen", ikon: "🧾", naar: { type: "reise_hjem", rel: 1 }, vilkar: { reisetype: "jobb" }, gjor: [apO("Levere reiseregningen", "halv", "uke", { viktig: true })] },
    { id: "reise-rolig", navn: "Myk landing etter lange turer", ikon: "🛋️", naar: { type: "reise_hjem", rel: 1 }, vilkar: { minNetter: 4 }, gjor: [apH("Du er nettopp hjemme. Ta en rolig dag om du kan.", "🛋️")] }
  ] },
  { navn: "Barnet", ikon: "👧", regler: [
    { id: "barn-kos", navn: "Finn på noe hyggelig i god tid", ikon: "🎈", naar: { type: "barn_kommer", rel: -3 }, vilkar: {}, gjor: [apH("Finn på noe hyggelig å gjøre når {barnet} kommer", "🎈")] },
    { id: "barn-rom", navn: "Rommet klart til barnet kommer", ikon: "🛏️", naar: { type: "barn_kommer", rel: -1 }, vilkar: {}, gjor: [apO("Gjøre klart rommet til {barnet}", "halv", "dag")] },
    { id: "barn-mat", navn: "Frokost og pålegg barnet liker", ikon: "🥣", naar: { type: "barn_kommer", rel: -1 }, vilkar: {}, gjor: [apO("Handle frokost og pålegg {barnet} liker", "halv", "dag")] },
    { id: "barn-velkommen", navn: "Velkommen hjem, sammen", ikon: "🏡", naar: { type: "barn_kommer", rel: 0 }, vilkar: {}, gjor: [apL("Velkommen hjem", ["🎒 Pakke ut sekken sammen", "🗓️ Se på dagene som kommer", "🍕 Velge en middag denne uken", "💬 Fortelle om det beste siden sist"], true)] },
    { id: "barn-negler", navn: "Negler og hårvask", ikon: "🧼", naar: { type: "barn_siden", n: 3 }, vilkar: {}, gjor: [apH("Klippe negler og vaske håret sammen med {barnet}", "🧼")] },
    { id: "barn-klaer", navn: "Klærne som skal med", ikon: "👚", naar: { type: "barn_drar", rel: -1 }, vilkar: {}, gjor: [apO("Vaske og samle klærne som skal med {barnet}", "halv", "dag")] },
    { id: "barn-sekk", navn: "Pakk sekken før barnet drar", ikon: "🎒", naar: { type: "barn_drar", rel: 0 }, vilkar: {}, gjor: [apH("Pakk sekken til {barnet}. Lista er klar.", "🎒", { tekst: "Dette skal med", href: "#overlevering" })] },
    { id: "barn-rydd", navn: "Rydd rommet sammen", ikon: "🧸", naar: { type: "barn_drar", rel: 0 }, vilkar: {}, gjor: [apL("Rydde rommet sammen", ["🧸 Kosedyrene i senga", "🧱 Byggeklossene i kassa", "📚 Bøkene i hylla", "🧦 Skittentøy i kurven"], true)] },
    { id: "barn-sengetoy", navn: "Rent sengetøy etter barnet", ikon: "🫧", naar: { type: "barn_drar", rel: 1 }, vilkar: { hjemme: true }, gjor: [apO("Skifte sengetøy på rommet til {barnet}", "mini", "uke")] },
    { id: "barn-hilsen", navn: "En hilsen når barnet er borte", ikon: "💌", naar: { type: "barn_borte", n: 3 }, vilkar: {}, gjor: [apH("Ring eller send en hilsen til {barnet}", "💌")] }
  ] },
  { navn: "Mat", ikon: "🍽️", regler: [
    { id: "mat-utgaar", navn: "Bruk opp det som går ut", ikon: "🥕", naar: { type: "matut", n: 2 }, vilkar: { hjemme: true }, gjor: [apH("Bruk opp snart: {varer}", "🥕", { tekst: "Åpne Matplan", href: "/matplan/" }, 2)] },
    { id: "mat-plan", navn: "Matplan for neste uke", ikon: "📋", naar: { type: "ingenmatplan", dag: 6 }, vilkar: {}, gjor: [apO("Lage matplan for neste uke", "mini", "dag")] },
    { id: "mat-fryser", navn: "Spis fra fryseren", ikon: "❄️", naar: { type: "datomnd", dag: 1 }, vilkar: { hjemme: true }, gjor: [apO("Sjekke fryseren og velge noe som bør spises", "mini", "uke")] },
    { id: "mat-dobbel", navn: "Lag dobbelt og frys", ikon: "🥘", naar: { type: "ukedag", dag: 0, hver: 2 }, vilkar: { hjemme: true }, gjor: [apO("Lage dobbel middag og fryse halvparten", "liten", "dag")] },
    { id: "mat-tine", navn: "Ta fredagsmiddagen opp av fryseren", ikon: "🧊", naar: { type: "ukedag", dag: 4, hver: 1 }, vilkar: { hjemme: true }, gjor: [apH("Skal noe opp av fryseren til i morgen?", "🧊")] },
    { id: "mat-kjoleskap", navn: "Rent kjøleskap hver måned", ikon: "🧽", naar: { type: "oppgsiden", tekst: "Vaske kjøleskapet", n: 30 }, vilkar: { hjemme: true }, gjor: [apO("Vaske kjøleskapet", "liten", "uke")] },
    { id: "mat-skap", navn: "Rydd i tørrvarene", ikon: "🥫", naar: { type: "maaned", mnd: [1, 4, 7, 10] }, vilkar: {}, gjor: [apO("Rydde i tørrvareskapet og sjekke datoer", "liten", "fri")] }
  ] },
  { navn: "Hus og klær", ikon: "🏠", regler: [
    { id: "hus-bad", navn: "Vask badet hver helg", ikon: "🛁", naar: { type: "ukedag", dag: 6, hver: 1 }, vilkar: { hjemme: true, ikkeSiste: 5 }, gjor: [apO("Vaske badet", "liten", "uke")] },
    { id: "hus-stov", navn: "Støvsug før helgen", ikon: "🧹", naar: { type: "ukedag", dag: 5, hver: 1 }, vilkar: { hjemme: true, ikkeSiste: 4 }, gjor: [apO("Støvsuge", "halv", "uke")] },
    { id: "hus-sengetoy", navn: "Rent sengetøy annenhver uke", ikon: "🛏️", naar: { type: "ukedag", dag: 0, hver: 2 }, vilkar: { hjemme: true, ikkeSiste: 9 }, gjor: [apO("Skifte sengetøy", "mini", "uke")] },
    { id: "hus-klesvask", navn: "Fast dag for klesvask", ikon: "🧺", naar: { type: "ukedag", dag: 3, hver: 1 }, vilkar: { hjemme: true }, gjor: [apO("Sette på en klesvask", "mini", "dag")] },
    { id: "hus-planter", navn: "Vann plantene", ikon: "🪴", naar: { type: "ukedag", dag: 6, hver: 1 }, vilkar: { hjemme: true }, gjor: [apO("Vanne plantene", "mini", "dag")] },
    { id: "hus-sluk", navn: "Rens sluket hver måned", ikon: "🚿", naar: { type: "datomnd", dag: 1 }, vilkar: {}, gjor: [apO("Rense sluket på badet", "mini", "uke")] },
    { id: "hus-varmepumpe", navn: "Filteret i varmepumpen", ikon: "🌬️", naar: { type: "oppgsiden", tekst: "Rense filteret i varmepumpen", n: 30 }, vilkar: {}, gjor: [apO("Rense filteret i varmepumpen", "mini", "uke")] },
    { id: "hus-vifte", navn: "Filteret i kjøkkenviften", ikon: "🍳", naar: { type: "oppgsiden", tekst: "Rense filteret i kjøkkenviften", n: 60 }, vilkar: {}, gjor: [apO("Rense filteret i kjøkkenviften", "halv", "uke")] },
    { id: "hus-vaskemaskin", navn: "Varm vask av vaskemaskinen", ikon: "🫧", naar: { type: "oppgsiden", tekst: "Rengjøre vaskemaskinen", n: 45 }, vilkar: {}, gjor: [apO("Rengjøre vaskemaskinen", "mini", "uke")] },
    { id: "hus-pant", navn: "Pant og papp", ikon: "♻️", naar: { type: "datomnd", dag: 20 }, vilkar: { hjemme: true }, gjor: [apO("Levere pant og papp", "halv", "uke")] },
    { id: "hus-royk", navn: "Røykvarslerens dag", ikon: "🚨", naar: { type: "maaned", mnd: [12] }, vilkar: {}, gjor: [apO("Bytte batteri i røykvarslerne og teste dem", "halv", "uke", { viktig: true })] },
    { id: "hus-klesbytte", navn: "Sommerklær og vinterklær", ikon: "🧥", naar: { type: "maaned", mnd: [4, 10] }, vilkar: {}, gjor: [apO("Bytte mellom sommerklær og vinterklær", "middels", "fri")] },
    { id: "hus-takrenner", navn: "Takrennene om høsten", ikon: "🍂", naar: { type: "maaned", mnd: [10] }, vilkar: {}, gjor: [apU("Rense takrennene", "middels", "fri")] }
  ] },
  { navn: "Vær", ikon: "🌦️", regler: [
    { id: "vaer-frost", navn: "Frost i natt", ikon: "🥶", naar: { type: "vaer", vaer: "frost", rel: -1, hvile: 3 }, vilkar: { hjemme: true }, gjor: [apH("Frost i natt: dekk til bilruta, eller sett av tid til å skrape", "🥶")] },
    { id: "vaer-sno", navn: "Snø i morgen", ikon: "🌨️", naar: { type: "vaer", vaer: "sno", rel: -1, hvile: 3 }, vilkar: { hjemme: true }, gjor: [apH("Snø i morgen: sett fram snøskuffa, og beregn litt ekstra tid", "🌨️")] },
    { id: "vaer-regntoy", navn: "Regntøy til barnet", ikon: "☔", naar: { type: "vaer", vaer: "regn", rel: -1, hvile: 0 }, vilkar: { hjemme: true, barn: "her" }, gjor: [apH("Regn i morgen: legg fram regntøy og støvler til {barnet}", "☔")] },
    { id: "vaer-vind", navn: "Sikre løse ting når det blåser", ikon: "💨", naar: { type: "vaer", vaer: "vind", rel: -1, hvile: 7 }, vilkar: { hjemme: true }, gjor: [apU("Sikre løse ting ute før det blåser opp", "mini", "dag", { viktig: true })] },
    { id: "vaer-sol", navn: "Varm dag i vente", ikon: "🧴", naar: { type: "vaer", vaer: "varmt", rel: -1, hvile: 3, grense: 20 }, vilkar: {}, gjor: [apH("Varmt i morgen: finn fram solkrem, caps og vannflaske", "🧴")] },
    { id: "vaer-vanne", navn: "Vann ute når det er varmt", ikon: "🌻", naar: { type: "vaer", vaer: "varmt", rel: 0, hvile: 3, grense: 20 }, vilkar: { hjemme: true }, gjor: [apU("Vanne ute", "mini", "dag")] },
    { id: "vaer-tur", navn: "Turvær i helgen med barnet", ikon: "🥾", naar: { type: "vaer", vaer: "fint", rel: -1, hvile: 7 }, vilkar: { barn: "her", dager: "helg", hjemme: true }, gjor: [apL("Klar for tur i morgen", ["🥪 Mat og drikke", "🧥 Klær etter været", "🩹 Plaster", "🗺️ Velge tur sammen"], true, 2)] },
    { id: "vaer-utekran", navn: "Steng utekranen ved første frost", ikon: "🚰", naar: { type: "vaer", vaer: "frost", rel: -1, hvile: 200 }, vilkar: { hjemme: true }, gjor: [apU("Stenge utekranen og tømme hageslangen", "mini", "dag", { viktig: true })] }
  ] },
  { navn: "Bil", ikon: "🚗", regler: [
    { id: "bil-vinterdekk", navn: "Vinterdekk", ikon: "❄️", naar: { type: "maaned", mnd: [10] }, vilkar: {}, gjor: [apO("Bestille time for vinterdekk, eller bytte selv", "mini", "uke", { viktig: true })] },
    { id: "bil-sommerdekk", navn: "Sommerdekk", ikon: "🌱", naar: { type: "maaned", mnd: [4] }, vilkar: {}, gjor: [apO("Planlegge bytte til sommerdekk når føret er trygt", "mini", "fri")] },
    { id: "bil-spyler", navn: "Spylervæske før frosten", ikon: "🧴", naar: { type: "vaer", vaer: "frost", rel: -1, hvile: 90 }, vilkar: {}, gjor: [apU("Fylle spylervæske som tåler frost", "mini", "dag")] },
    { id: "bil-trykk", navn: "Lufttrykket i dekkene", ikon: "🛞", naar: { type: "oppgsiden", tekst: "Sjekke lufttrykket i dekkene", n: 60 }, vilkar: {}, gjor: [apU("Sjekke lufttrykket i dekkene", "mini", "fri")] },
    { id: "bil-rydd", navn: "Rydd bilen når barnet har dratt", ikon: "🧽", naar: { type: "barn_drar", rel: 1 }, vilkar: { hjemme: true, ikkeSiste: 12 }, gjor: [apU("Rydde og støvsuge bilen", "halv", "uke")] },
    { id: "bil-kontroll", navn: "Service og EU-kontroll", ikon: "🔧", naar: { type: "maaned", mnd: [1] }, vilkar: {}, gjor: [apO("Sjekke når bilen skal på service og EU-kontroll", "mini", "fri")] }
  ] },
  { navn: "Penger", ikon: "💰", regler: [
    { id: "penger-bank", navn: "Forrige måned inn i Pengeplan", ikon: "📥", naar: { type: "datomnd", dag: 3 }, vilkar: {}, gjor: [apH("Legg inn forrige måned i Pengeplanleggeren", "📥", { tekst: "Legg inn", href: "/pengeplan/#inn" }, 3)] },
    { id: "penger-spar", navn: "Flytt til sparing etter lønn", ikon: "🐷", naar: { type: "datomnd", dag: 16 }, vilkar: {}, gjor: [apO("Flytte penger til sparing", "mini", "dag")] },
    { id: "penger-regninger", navn: "Regninger før månedsslutt", ikon: "🧾", naar: { type: "datomnd", dag: 25 }, vilkar: {}, gjor: [apO("Sjekke at regningene er betalt", "mini", "dag")] },
    { id: "penger-abo", navn: "Rydd i abonnementene", ikon: "✂️", naar: { type: "maaned", mnd: [1, 7] }, vilkar: {}, gjor: [apO("Gå gjennom abonnementer og si opp det du ikke bruker", "halv", "fri")] },
    { id: "penger-skatt", navn: "Skattemeldingen", ikon: "📄", naar: { type: "maaned", mnd: [4] }, vilkar: {}, gjor: [apO("Sjekke skattemeldingen", "halv", "uke", { viktig: true })] },
    { id: "penger-skattekort", navn: "Skattekortet for neste år", ikon: "🪪", naar: { type: "maaned", mnd: [12] }, vilkar: {}, gjor: [apO("Sjekke skattekortet for neste år", "mini", "fri")] },
    { id: "penger-forsikring", navn: "Sammenlign forsikringer", ikon: "🛡️", naar: { type: "maaned", mnd: [9] }, vilkar: {}, gjor: [apO("Sammenligne pris på forsikringene", "liten", "fri")] }
  ] },
  { navn: "Kropp og ro", ikon: "🌿", regler: [
    { id: "ro-trening", navn: "Pakk treningsbagen", ikon: "🏋️", naar: { type: "avtale", ord: "trening", rel: -1 }, vilkar: {}, gjor: [apL("Treningsbagen", ["👕 Treningstøy", "👟 Sko", "💧 Vannflaske", "🧴 Håndkle og såpe"], false, 2)] },
    { id: "ro-lege", navn: "Klar til legen eller tannlegen", ikon: "🩺", naar: { type: "avtale", ord: "lege", rel: -1 }, vilkar: {}, gjor: [apH("I morgen: {avtale}. Skriv ned det du vil spørre om.", "🩺")] },
    { id: "ro-voksentid", navn: "En kveld for deg selv", ikon: "🛀", naar: { type: "barn_drar", rel: 1 }, vilkar: { hjemme: true }, gjor: [apH("Kvelden er din. En bok, et bad eller tidlig i seng?", "🛀")] },
    { id: "ro-sondag", navn: "Rolig søndagskveld", ikon: "🌙", naar: { type: "ukedag", dag: 0, hver: 1 }, vilkar: { hjemme: true }, gjor: [apR("Rolig søndagskveld", "🌙", "kveld", [["🗓️ Se på uken som kommer", 5, 1], ["👕 Legge fram klær til i morgen", 5, 0], ["📵 Legge bort telefonen", 1, 1], ["📖 Lese litt", 15, 0]])] },
    { id: "ro-venn", navn: "Møt en venn", ikon: "☕", naar: { type: "oppgsiden", tekst: "Avtale noe med en venn", n: 14 }, vilkar: {}, gjor: [apO("Avtale noe med en venn", "mini", "fri")] },
    { id: "ro-tannlege", navn: "Tannlegetime hvert år", ikon: "🦷", naar: { type: "oppgsiden", tekst: "Bestille time hos tannlegen", n: 365 }, vilkar: {}, gjor: [apO("Bestille time hos tannlegen", "mini", "fri")] },
    { id: "ro-lufttur", navn: "Søndagstur", ikon: "🌲", naar: { type: "ukedag", dag: 0, hver: 1 }, vilkar: { hjemme: true }, gjor: [apH("Søndagstur i dag? Tjue minutter er nok.", "🌲")] }
  ] },
  { navn: "Skole og barnehage", ikon: "🎒", regler: [
    { id: "skole-uke", navn: "Klar til ny uke", ikon: "🎒", naar: { type: "ukedag", dag: 0, hver: 1 }, vilkar: { barn: "her" }, gjor: [apL("Klar til ny uke", ["🎒 Tømme og pakke sekken", "📝 Se på ukeplanen", "👟 Gymtøy og innesko", "🧦 Finne fram klær til i morgen"], true)] },
    { id: "skole-lekser", navn: "Leksene sammen", ikon: "📚", naar: { type: "ukedag", dag: 1, hver: 1 }, vilkar: { barn: "her" }, gjor: [apH("Se på ukeplanen og leksene sammen med {barnet}", "📚")] },
    { id: "skole-gym", navn: "Gymtøyet kvelden før", ikon: "👟", naar: { type: "avtale", ord: "gym", rel: -1 }, vilkar: { barn: "her" }, gjor: [apH("{avtale} i morgen: pakk gymtøyet til {barnet}", "👟")] },
    { id: "skole-fredag", navn: "Hent hjem våte og skitne klær", ikon: "🧤", naar: { type: "ukedag", dag: 5, hver: 1 }, vilkar: { barn: "her" }, gjor: [apH("Ta med hjem klær som skal vaskes fra skolen eller barnehagen", "🧤")] },
    { id: "skole-start", navn: "Før skolestart", ikon: "✏️", naar: { type: "maaned", mnd: [8] }, vilkar: {}, gjor: [apL("Klar til ny start", ["🎒 Sekk som er hel og passer", "✏️ Penal og skrivesaker", "🥪 Matboks og flaske", "👟 Gymtøy og innesko i riktig størrelse", "🏷️ Navn på klær og utstyr"], true, 14)] },
    { id: "skole-ferie", navn: "Ferier og planleggingsdager", ikon: "📅", naar: { type: "maaned", mnd: [1, 8] }, vilkar: {}, gjor: [apO("Legge inn ferier og planleggingsdager i kalenderen", "mini", "fri")] },
    { id: "skole-gave", navn: "Gave til bursdag", ikon: "🎁", naar: { type: "avtale", ord: "bursdag", rel: -5 }, vilkar: {}, gjor: [apO("Kjøpe gave: {avtale}", "halv", "innen")] },
    { id: "skole-storrelse", navn: "Passer klærne og skoene?", ikon: "📏", naar: { type: "maaned", mnd: [3, 9] }, vilkar: {}, gjor: [apO("Sjekke at klær og sko passer {barnet}", "halv", "fri")] }
  ] }
];

// Pakker: flere regler på én gang.
const APPAKKER = [
  { id: "reise", navn: "Ofte på reise", ikon: "🧳", tekst: "Pakking, kjøleskap, søppel og klesvask passer på seg selv.", regler: ["reise-pakk", "reise-kjoleskap", "reise-lad", "reise-morgen", "reise-soppel", "reise-handle", "reise-klesvask", "reise-nabo", "reise-regning"] },
  { id: "barn", navn: "Barnet i perioder", ikon: "👧", tekst: "Rom, mat og sekk er klare når barnet kommer og drar.", regler: ["barn-rom", "barn-mat", "barn-velkommen", "barn-klaer", "barn-sekk", "barn-hilsen", "skole-uke", "vaer-regntoy"] },
  { id: "hus", navn: "Huset passer seg selv", ikon: "🏠", tekst: "Faste ting i huset kommer av seg selv, bare når du er hjemme.", regler: ["hus-bad", "hus-stov", "hus-sengetoy", "hus-planter", "hus-sluk", "hus-varmepumpe", "hus-royk", "mat-kjoleskap"] },
  { id: "mat", navn: "Mindre matsvinn", ikon: "🥕", tekst: "Bruk opp det som går ut, og få mer ut av fryseren.", regler: ["mat-utgaar", "mat-plan", "mat-fryser", "mat-dobbel"] },
  { id: "vaer", navn: "Klar for været", ikon: "🌦️", tekst: "Frost, snø, vind og varme varsles kvelden før.", regler: ["vaer-frost", "vaer-sno", "vaer-vind", "vaer-sol", "bil-spyler", "bil-vinterdekk", "bil-sommerdekk"] },
  { id: "ro", navn: "Ro i hodet", ikon: "🌿", tekst: "Små dytt til søvn, venner og tid for deg selv.", regler: ["ro-sondag", "ro-voksentid", "ro-venn", "ro-trening", "ro-lege"] }
];

function apBankRegel(id) { for (const g of APBANK) { const r = g.regler.find(x => x.id === id); if (r) return r; } return null; }
