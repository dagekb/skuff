/* Samfunnsfag 7: Den tomme spikeren. Hode, figurer, ordliste og kapittel 1. Kapittel 2 til 8 står i samfunn-7b.js til samfunn-7h.js.
   Grenfoss, Grenfossbanen og menneskene i byen er funnet på. Resten er fakta: SSB, FN, WMO, NVE, UNHCR, HL-senteret, Stortinget og Store norske leksikon. */
{
const PAPP = { gul: "#f2dca6", rosa: "#efc3b7", gronn: "#c9dcb4", bla: "#bcd3e4", hvit: "#f3ead6" }, BLEKK = "#2b2118";
const tk = (x, y, t, s, a = "middle", o = "") => `<text x="${rd(x)}" y="${rd(y)}" font-size="${s}" font-weight="700" text-anchor="${a}" fill="${BLEKK}"${o}>${t}</text>`;
const skraa = ` font-style="italic"`;
// De ni spikrene på tavla, i rekkefølgen de henger. aar og ord vises bare når kapitlet er kommet så langt
const REISER = [
  { fra: "Grenfoss", til: "Trondhjem", aar: 1893, f: "gul" }, { fra: "Grenfoss", til: "Trondhjem", aar: 1917, f: "rosa" }, { fra: "Sandefjord", til: "Grenfoss", aar: 1931, f: "gronn" },
  { fra: "Grenfoss", til: "Vardmoen", aar: 1942, f: "gul" }, null, { fra: "Grenfoss", til: "Otta", aar: 1962, f: "bla" },
  { fra: "Grenfoss", til: "Oslo Ø", aar: 1979, f: "gul" }, { fra: "Oslo S", til: "Grenfoss", aar: 1981, f: "rosa" }, { fra: "Grenfoss", til: "Oslo S", aar: 1988, f: "bla" }
];
const H = {
  // En gammel togbillett av papp, forsiden eller baksiden
  billett: ({ fra, til, dato = "", nr = "", slag = "3. klasse", f = "gul", klipt = true }) => F.svg(300, 160, `<path d="M12 6H288a8 8 0 0 1 8 8V146a8 8 0 0 1 -8 8H${klipt ? "176l-10 -17l-10 17H" : ""}12a8 8 0 0 1 -8 -8V14a8 8 0 0 1 8 -8z" fill="${PAPP[f]}" stroke="${BLEKK}" stroke-width="2.5"/><path d="M46 6V154" stroke="${BLEKK}" stroke-width="1.5" stroke-dasharray="4 4"/><text transform="translate(31 80) rotate(-90)" font-size="14" font-weight="700" text-anchor="middle" fill="${BLEKK}" opacity=".75">${dato}</text>` + tk(170, 28, "N.S.B.", 14) + tk(170, 62, fra, 24) + tk(170, 82, "til", 14) + tk(170, 109, til, 24) + tk(62, 142, slag, 13, "start") + tk(284, 142, nr, 14, "end"), { alt: `Togbillett fra ${fra} til ${til}${dato ? ", stemplet " + dato : ""}${klipt ? "" : ". Den er ikke klippet."}`, maks: 300 }),
  bak: (navn, ord, f = "gul") => F.svg(300, 160, `<rect x="4" y="6" width="292" height="148" rx="8" fill="${PAPP[f]}" stroke="${BLEKK}" stroke-width="2.5"/><circle cx="150" cy="24" r="6" fill="var(--kort)" stroke="${BLEKK}" stroke-width="1.5"/>` + tk(150, 78, navn, 25, "middle", skraa) + tk(150, 116, ord, 25, "middle", skraa), { alt: `Baksiden av billetten. Der står det «${navn}» og «${ord}».`, maks: 300 }),
  // Tavla med ni spikre. aar: true viser årstallene, nr: true nummererer spikrene, lys: [0–8] fremhever
  tavle: ({ aar = false, nr = false, lys = [], maks = 520 } = {}) => {
    const x = i => 22 + (i % 3) * 154, y = i => 34 + Math.floor(i / 3) * 112;
    return F.svg(480, 366, `<rect x="4" y="4" width="472" height="358" rx="8" fill="#7d9a86" stroke="${BLEKK}" stroke-width="3"/><rect x="11" y="11" width="458" height="344" rx="5" fill="none" stroke="${BLEKK}" stroke-width="1.2" opacity=".6"/>` + REISER.map((r, i) => {
      const X = x(i), Y = y(i), spiker = `<circle cx="${X + 64}" cy="${Y - 2}" r="5" fill="#d8d4cb" stroke="${BLEKK}" stroke-width="1.8"/>`;
      if (!r) return `<path d="M${X + 64} ${Y + 1}l3 9" stroke="${BLEKK}" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>` + spiker + (nr ? tk(X + 64, Y + 48, i + 1, 24) : "");
      const v = [-2, 1.5, -1, 2, 0, -1.5, 1, -2, 1.5][i];
      return `<g transform="rotate(${v} ${X + 64} ${Y})"><rect x="${X}" y="${Y}" width="128" height="${aar ? 82 : 72}" rx="5" fill="${PAPP[r.f]}" stroke="${lys.includes(i) ? "#c8321f" : BLEKK}" stroke-width="${lys.includes(i) ? 5 : 2}"/>` + tk(X + 64, Y + 28, r.fra, 16) + tk(X + 64, Y + 43, "til", 11) + tk(X + 64, Y + 61, r.til, 16) + (aar ? tk(X + 64, Y + 77, r.aar, 14, "middle", ` opacity=".8"`) : "") + (nr ? tk(X + 12, Y + 18, i + 1, 13) : "") + "</g>" + spiker;
    }).join(""), { alt: "En grønnmalt tavle med ni spikre i tre rader. På åtte av dem henger det en gammel togbillett. Spikeren i midten er tom.", maks });
  },
  // Skjematisk linjekart over Grenfossbanen
  linjekart: ({ gods = false } = {}) => { const st = (x, y, n, dx = 0, dy = -16, a = "middle", r = 8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--kort)" stroke="var(--ink)" stroke-width="3"/>` + F.tx(x + dx, y + dy, n, { s: 16, a });
    return F.svg(560, 250, `<path d="M70 18V232" stroke="${FARGE.bla}" stroke-width="7"/><path d="M70 126H410" stroke="${FARGE.rod}" stroke-width="7"/><path d="M418 126H516" stroke="var(--ink)" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round"/><path d="M524 20V232" stroke="${FARGE.lilla}" stroke-width="4" stroke-dasharray="14 7 3 7"/>` + F.tx(88, 30, "mot Trondheim", { s: 15, a: "start", v: 600 }) + F.tx(88, 230, "mot Hamar og Oslo", { s: 15, a: "start", v: 600 }) + st(70, 126, "Kvisla", 16, 26, "start") + st(196, 126, "Grenfoss", 0, -18, "middle", 11) + st(306, 126, "Storåsen") + st(410, 126, "Vardmoen") + F.tx(468, 150, "11 km skog", { s: 14, v: 600 }) + F.tx(516, 34, "Norge", { s: 14, a: "end", v: 600 }) + F.tx(532, 34, "S", { s: 14, a: "start", v: 700 }) + F.tx(196, 156, "24 km", { s: 13, v: 500 }) + F.tx(306, 156, "41 km", { s: 13, v: 500 }) + F.tx(410, 156, "58 km", { s: 13, v: 500 }) + F.tx(230, 192, "Tallene viser hvor langt det er fra Kvisla.", { s: 14, v: 500 }), { alt: "Linjekart. Grenfossbanen går fra Kvisla på hovedlinja til Grenfoss, Storåsen og Vardmoen. Derfra er det elleve kilometer skog til svenskegrensa.", maks: 560 }); },
  // En side i en protokoll, skrevet for hånd
  protokoll: (tittel, rader, { lys = -1, fot = "" } = {}) => { const h = 34, x = [14, 62, 118, 300, 446], H0 = 78 + rader.length * h + (fot ? 30 : 8);
    return F.svg(460, H0, `<rect x="2" y="2" width="456" height="${H0 - 4}" rx="4" fill="#f6eed8" stroke="${BLEKK}" stroke-width="2"/>` + tk(230, 26, tittel, 17) + ["Nr.", "Dato", "Gods", "Til", "Vekt"].map((t, i) => tk(x[i], 54, t, 14, i === 4 ? "end" : "start")).join("") + `<path d="M8 62H452" stroke="${BLEKK}" stroke-width="2"/>` + rader.map((r, i) => (i === lys ? `<rect x="6" y="${66 + i * h}" width="448" height="${h - 3}" fill="#f0b35a" opacity=".5"/>` : "") + r.map((t, j) => tk(x[j], 88 + i * h, t, 15, j === 4 ? "end" : "start", skraa)).join("") + `<path d="M8 ${97 + i * h}H452" stroke="${BLEKK}" stroke-width=".7" opacity=".5"/>`).join("") + (fot ? tk(14, H0 - 14, fot, 14, "start", skraa) : ""), { alt: tittel + ". " + rader.map(r => r.join(", ")).join(". "), maks: 520 }); },
  // Notatboka til Tomine
  notat: (t, naar) => F.kilde(t, { slag: "dagbok", hvem: "Tomine", naar, tenkt: true })
};
const ORDLISTA = {
  "algoritme": "en oppskrift som en datamaskin følger, for eksempel for å velge hva du får se",
  "analfabet": "en som ikke har lært å lese og skrive",
  "anke": "be en høyere domstol se på saken på nytt",
  "Antarktistraktaten": "avtalen fra 1959 som sier at Antarktis bare skal brukes til fred og forskning",
  "antisemittisme": "hat mot jøder",
  "Arktis og Antarktis": "områdene rundt Nordpolen og Sørpolen. Arktis er mest hav, Antarktis er et land dekket av is",
  "asylsøker": "en som ber et annet land om beskyttelse og venter på svar",
  "Auschwitz": "den største av nazistenes utryddelsesleirer, i det okkuperte Polen",
  "barnedødelighet": "hvor mange av 1000 barn som dør før de fyller fem år",
  "Barnekonvensjonen": "FNs avtale fra 1989 om rettighetene til alle under 18 år",
  "befolkningspyramide": "et diagram som viser hvor mange det er i hver aldersgruppe",
  "boble": "når du nesten bare ser meninger som ligner på dine egne",
  "bærekraftig utvikling": "å dekke behovene våre i dag uten å ødelegge for dem som kommer etter oss",
  "bærekraftsmål": "de 17 målene FN-landene vil nå innen 2030",
  "dampmaskin": "en maskin som får kraft fra kokende vann",
  "demografi": "læren om folketall, alder, fødsler, dødsfall og flytting",
  "demokrati": "folkestyre: innbyggerne velger hvem som skal bestemme, og kan kritisere dem",
  "departement": "et kontor for regjeringen som har ansvar for ett område, for eksempel skole",
  "deportasjon": "å bli sendt ut av landet med tvang",
  "digitale spor": "opplysninger du legger igjen når du bruker nettet",
  "diktatur": "et styre der én person eller en liten gruppe har makten, og folk ikke kan velge dem bort",
  "dilemma": "et valg der alle løsningene har noe ved seg som er vanskelig",
  "diskriminering": "å behandle noen dårligere på grunn av hvem de er",
  "domstol": "stedet der dommere avgjør saker etter loven",
  "drivhuseffekten": "at gasser i lufta holder på varmen fra jorda",
  "dømmekraft": "evnen til å tenke seg om og velge klokt",
  "ekstrem fattigdom": "å mangle penger til det aller viktigste, som mat, vann og et sted å bo",
  "enevelde": "når en konge eller dronning bestemmer alt alene",
  "fagforening": "en gruppe arbeidere som står sammen for å få bedre lønn og tryggere arbeid",
  "feilkilde": "noe som kan ha gjort resultatet av en undersøkelse galt",
  "fiendebilde": "å se på en hel gruppe som farlig og dårlig",
  "flertall og mindretall": "den største og den minste delen av dem som stemmer",
  "flyktning": "en som må reise fra landet sitt fordi det er farlig å bli",
  "FN": "De forente nasjoner, der nesten alle land i verden samarbeider om fred og rettigheter",
  "folkemord": "å prøve å utrydde et helt folk eller en folkegruppe",
  "forbruk": "alt vi kjøper og bruker opp",
  "fordom": "en mening om noen du har før du kjenner dem",
  "fornorsking": "at staten prøvde å få samer, kvener og andre til å slutte med språket og kulturen sin",
  "forsvarer": "advokaten som hjelper den som er tiltalt i en rettssak",
  "forventet levealder": "hvor gamle folk i et land blir i gjennomsnitt",
  "fossile brennstoffer": "olje, kull og gass, som er rester av planter og dyr fra lenge siden",
  "gjenvinning": "å lage nytt materiale av avfall",
  "global utfordring": "et problem som gjelder hele verden, og som ingen land kan løse alene",
  "godsprotokoll": "boka der stasjonen skrev opp alle varer som ble sendt med toget",
  "grenselos": "en som viste flyktninger veien over grensa under krigen",
  "gruppepress": "når du føler at du må gjøre som de andre for å få være med",
  "heterofil, homofil, lesbisk og bifil": "ord for hvem man blir forelsket i: det andre kjønnet, samme kjønn (homofil, og lesbisk om kvinner) eller flere kjønn",
  "holocaust": "nazistenes drap på seks millioner jøder under den andre verdenskrigen",
  "husmann": "en som lånte et lite hus og litt jord av en bonde og betalte med arbeid",
  "høring": "når folk og organisasjoner får si hva de mener om et forslag før det blir bestemt",
  "Høyesterett": "den øverste domstolen i Norge",
  "identitet": "svaret på spørsmålet «Hvem er jeg?»",
  "industrielle revolusjonen, den": "tiden da maskiner og fabrikker tok over for arbeid med hendene",
  "influenser": "en som mange følger på nettet, og som kan få betalt for å vise fram ting",
  "innlandsstat": "et land uten kyst",
  "innsyn": "retten til å få se papirene i kommunen og staten",
  "innvandrer": "en som er født i et annet land av utenlandske foreldre og har flyttet hit",
  "IWC": "Den internasjonale hvalfangstkommisjonen, der land samarbeider om regler for hvalfangst",
  "jøder": "folk som hører til jødedommen eller det jødiske folket. En av de fem nasjonale minoritetene i Norge",
  "kalde krigen, den": "tiden fra 1940-årene til rundt 1990 da USA og Sovjetunionen truet hverandre uten å gå i krig mot hverandre",
  "kjønnsuttrykk": "hvordan man viser seg med klær, hår og væremåte",
  "klima": "hvordan været pleier å være på et sted gjennom mange år",
  "klimagass": "gass som holder på varmen i lufta, for eksempel CO₂",
  "koalisjon": "partier som går sammen om å styre",
  "kommunedirektør": "den som leder de ansatte i kommunen. Er ikke valgt av folket",
  "kommunestyre": "de folkevalgte som bestemmer i kommunen. Ordføreren leder møtene",
  "kompromiss": "en løsning der alle gir seg litt",
  "konflikt": "en uenighet der noen føler seg truet eller urettferdig behandlet",
  "konfliktråd": "et sted der den som har gjort noe galt, møter den det gikk ut over, sammen med en mekler",
  "korrupsjon": "å bruke makt eller en stilling til å skaffe seg selv penger og fordeler",
  "kriminell lavalder": "alderen da man kan bli straffet for det man gjør. I Norge er den 15 år",
  "kunstig intelligens (KI)": "dataprogrammer som kan lage tekst, bilder og lyd eller finne mønstre",
  "kvener/norskfinner": "folk med røtter i finsktalende områder. En nasjonal minoritet",
  "kvotering": "å holde av plasser til en gruppe det er for få av",
  "ladde ord": "ord som får deg til å like eller mislike noe",
  "ledende spørsmål": "et spørsmål som forteller hva du bør svare",
  "leder i avisen": "en tekst der avisen selv sier hva den mener",
  "levekår": "hvordan folk har det: helse, bolig, skole, arbeid og trygghet",
  "likestilling": "at kjønn ikke avgjør hvilke muligheter og rettigheter man har",
  "likeverd": "at alle mennesker er like mye verdt",
  "livsgrunnlag": "det folk på et sted lever av",
  "LO": "Landsorganisasjonen, en stor sammenslutning av fagforeninger, stiftet i 1899",
  "lov, regel og norm": "en lov er vedtatt av Stortinget, en regel gjelder på ett sted, og en norm er en uskreven forventning",
  "maktfordeling": "at makten er delt mellom Stortinget, regjeringen og domstolene",
  "mandat": "en plass på Stortinget",
  "mekle": "å hjelpe to som er uenige, med å finne en løsning",
  "menneskerettigheter": "rettigheter alle har fordi de er mennesker. De står i Verdenserklæringen fra 1948",
  "Milorg": "den hemmelige norske hæren under okkupasjonen",
  "mistillitsvedtak": "når Stortinget stemmer for at regjeringen må gå",
  "monarki og republikk": "land med konge eller dronning, og land uten",
  "Montrealprotokollen": "avtalen fra 1987 om å slutte med gassene som ødela ozonlaget",
  "motti": "en rett av havremel, vann og flesk som skogfinnene er kjent for",
  "nasjonal minoritet": "en folkegruppe som har hørt til i landet i minst hundre år og har egen kultur",
  "naturressurs": "noe i naturen som mennesker kan bruke, for eksempel fisk, skog og olje",
  "nazisme": "troen til Hitler: at noen folk er mer verdt enn andre, og at én leder skal bestemme alt",
  "netthets": "stygge og truende meldinger på nettet",
  "norskfødt med innvandrerforeldre": "en som er født i Norge av to foreldre som har innvandret",
  "nøytral": "som ikke er med på noen av sidene",
  "okkupasjon": "når et land tar over styringen i et annet land med militær makt",
  "ombruk": "å bruke en ting om igjen slik den er",
  "Parisavtalen": "avtalen fra 2015 om å holde oppvarmingen av jorda nede",
  "parlamentarisme": "at regjeringen ikke kan styre hvis flertallet i Stortinget er imot den",
  "personvern": "retten til å bestemme over opplysninger om deg selv",
  "propaganda": "tekst, bilder og film som er laget for å styre hva folk tror",
  "rallar": "en som reiste rundt og bygde jernbane og kraftverk",
  "rasisme": "å mene at noen er mindre verdt på grunn av hudfarge eller opphav, eller å behandle dem slik",
  "rasjonering": "at varer blir delt ut i små mengder fordi det er for lite av dem",
  "regjeringen": "statsministeren og de andre statsrådene, som styrer landet fra dag til dag",
  "regneark": "et dataprogram med rader og kolonner som kan regne og lage diagram",
  "reservat": "et område som er satt av. I USA ble urfolk tvunget til å bo i slike",
  "rettferdig handel": "handel der de som lager varen, får en ordentlig betaling",
  "rettsstat": "et land der loven gjelder for alle, også for dem som styrer",
  "revolusjon": "en stor forandring av samfunnet",
  "rom": "et folk med røtter i India som har levd i Europa i hundrevis av år. En nasjonal minoritet",
  "romanifolket/taterne": "et folk som lenge reiste rundt og drev handel og håndverk. En nasjonal minoritet",
  "Sametinget": "det folkevalgte organet til samene, åpnet i 1989",
  "samtykke": "et ja som er frivillig",
  "Sápmi": "det samiske området i Norge, Sverige, Finland og Russland. Heter Saepmie på sørsamisk",
  "seksuell lavalder": "alderen man må ha fylt før det er lov å ha sex. I Norge er den 16 år",
  "seksuell orientering": "hvem man blir forelsket i",
  "selvbilde": "hva du tenker om deg selv",
  "selvforsynt": "når man lager det meste man trenger selv",
  "sensur": "når de som styrer, bestemmer hva som får stå i aviser og bøker",
  "skogfinner": "etterkommere av finner som flyttet til skogene på Østlandet på 1600-tallet. En nasjonal minoritet",
  "skyvkraft og trekkraft": "det som får noen til å reise fra et sted, og det som lokker dem til et annet",
  "sperregrense": "de 4 prosentene et parti må ha for å være med på utjevningsmandatene",
  "sponset innhold": "reklame som er laget for å ligne på noe annet",
  "Stortinget": "de 169 folkevalgte som vedtar lover og bestemmer over pengene til staten",
  "streik": "når arbeidere lar være å jobbe for å få bedre betingelser",
  "styresett": "måten et land blir styrt på",
  "svedjebruk": "å brenne skog og så rug i asken",
  "teknologi": "redskaper, maskiner og måter å gjøre ting på som mennesker har funnet opp",
  "terror": "vold som skal skremme et helt samfunn",
  "tingrett": "den første domstolen en sak kommer til",
  "tjenester": "arbeid der man gjør noe for andre, for eksempel i skole, butikk og sykehus",
  "traktat": "en skriftlig avtale mellom land",
  "trans": "å kjenne seg som et annet kjønn enn det som ble registrert ved fødselen",
  "ungdomsråd": "unge som gir råd til politikerne i kommunen",
  "urbanisering": "at stadig flere bor i byer",
  "urfolk": "et folk som bodde i et område før andre kom og laget grensene",
  "utvalg": "dem man spør i en undersøkelse",
  "utvandring og innvandring": "å flytte ut av et land og inn i et land",
  "veto": "retten til å stoppe et vedtak alene. Fem land har det i FNs sikkerhetsråd",
  "vinkling": "hvilken side av en sak man velger å vise fram",
  "vær": "det som skjer i lufta akkurat nå: sol, regn, vind og temperatur"
};
// Slik deles jorda og menneskene mellom verdensdelene (prosent av landjorda, prosent av menneskene)
const DELER = [["Asia", 30, 59], ["Afrika", 20, 19], ["Nord-Amerika", 16, 7], ["Sør-Amerika", 12, 5], ["Antarktis", 9, 0], ["Europa", 7, 9], ["Oseania", 6, 1]];
const deling = () => F.svg(560, 340, F.tx(292, 20, "Del av landjorda", { s: 15, f: "brun" }) + F.tx(452, 20, "Del av menneskene", { s: 15, f: "bla" }) + DELER.map(([n, a, m], i) => { const y = 36 + i * 43; return F.tx(132, y + 24, n, { s: 17, a: "end" }) + `<rect x="146" y="${y + 3}" width="${Math.max(2, a * 6.2)}" height="14" rx="3" fill="${FARGE.brun}"/><rect x="146" y="${y + 20}" width="${Math.max(2, m * 6.2)}" height="14" rx="3" fill="${FARGE.bla}"/>` + F.tx(152 + a * 6.2, y + 15, a + " %", { s: 13, a: "start", v: 600 }) + F.tx(152 + Math.max(2, m * 6.2), y + 32, m ? (n === "Oseania" ? "under 1 %" : m + " %") : "ingen fastboende", { s: 13, a: "start", v: 600 }); }).join(""), { alt: "Søyler som viser hvor stor del av landjorda og av menneskene hver verdensdel har. Asia har 30 prosent av landjorda og 59 prosent av menneskene.", maks: 540 });
// Arktis og Antarktis i snitt: is på hav og is på land
const poler = () => F.svg(560, 236, `<rect x="6" y="30" width="262" height="190" rx="8" fill="${FARGE.bla}" opacity=".16"/><path d="M6 92H268V212a8 8 0 0 1 -8 8H14a8 8 0 0 1 -8 -8z" fill="${FARGE.bla}" opacity=".5"/><path d="M6 206Q80 178 140 198T268 184V212a8 8 0 0 1 -8 8H14a8 8 0 0 1 -8 -8z" fill="${FARGE.brun}" opacity=".85"/><path d="M34 84l14 -7l40 3l30 -5l46 5l34 -4l38 8l-8 18l-38 5l-60 3l-58 -4l-32 -8z" fill="#fff" stroke="var(--ink)" stroke-width="1.8"/><rect x="292" y="30" width="262" height="190" rx="8" fill="${FARGE.bla}" opacity=".16"/><path d="M292 150H554V212a8 8 0 0 1 -8 8H300a8 8 0 0 1 -8 -8z" fill="${FARGE.bla}" opacity=".5"/><path d="M318 220L336 176L372 168L396 142L420 164L452 150L486 170L516 178L532 220z" fill="${FARGE.brun}" opacity=".9"/><path d="M322 156Q334 96 380 74Q426 54 470 76Q520 100 530 156L516 178L486 170L452 150L420 164L396 142L372 168L336 176z" fill="#fff" stroke="var(--ink)" stroke-width="1.8"/>` + F.tx(137, 20, "Arktis: hav med is på", { s: 16 }) + F.tx(423, 20, "Antarktis: land under is", { s: 16 }) + F.tx(137, 62, "is, noen få meter tykk", { s: 14, v: 600 }) + F.tx(137, 148, "Polhavet, over 4 000 m dypt", { s: 13.5, v: 600 }) + `<text x="424" y="112" font-size="14" font-weight="700" text-anchor="middle" fill="${BLEKK}">is, rundt 2 km tykk</text><text x="424" y="206" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">fjell og land</text>`, { alt: "To snitt. I Arktis flyter tynn is på et dypt hav. I Antarktis ligger et tykt lag is på land.", maks: 560 });

bok("samfunn-7", {
  navn: "Samfunnsfag 7", under: "Den tomme spikeren", h: H,
  fag: ["samfunn"], trinn: 7, sett: ["samfunn-7"], tegn: ["jord", "rom", "natur"],
  om: "I billettluka på en nedlagt jernbanestasjon henger en tavle med ni spikre. På åtte av dem henger det gamle togbilletter. Den niende er tom, og det har aldri hengt noe der.\n\nHvem var det som reiste, og hvorfor? Svarene fører deg til hvalfangst i Sørishavet, til prærien i Amerika, til okkupasjon og motstand, til Stortinget, til et møte som endret samenes historie, og til en båt i Sør-Kinahavet. Underveis lærer du om verdens land og levekår, klima og bærekraft, industri og utvandring, krig og menneskerettigheter, demokrati og lover, minoriteter og likestilling, identitet, grenser og algoritmer. Til slutt lærer du å undersøke noe selv, så andre kan stole på det du finner.\n\nBoka har oppgaver på fem nivåer, fasit og ordliste. Den er den siste før ungdomsskolen.",
  forside: () => H.tavle({ maks: 900 }),
  ord: ORDLISTA
}, () => [

/* ==================== 1 HELE KLODEN ==================== */
{
  navn: "Hele kloden",
  f: H.tavle(),
  laer: ["Beskrive verdensdelene og bruke smarte måter å huske land på", "Forklare forskjellen på Arktis og Antarktis, og hvem som bestemmer der", "Forklare hva levekår er, og hvordan vi kan måle dem", "Drøfte hvordan natur, historie og styring påvirker hvordan folk har det"],
  inn: [
    `Nøkkelen er av jern og like lang som hånda til Hamza. Låsen er så rusten at det trengs to voksne for å vri den rundt.

    Det er torsdag 20. august 2026, og Grenfoss stasjon har stått tom i 37 år. Det siste persontoget gikk lørdag 27. mai 1989. På veggen i venterommet henger kalenderen fortsatt på mai.

    «Kommunen eier huset, og noe må skje med det», sier Gunnar. Han er rådgiver i kommunen og er den som har nøkkelen. «Noen vil rive. Noen vil selge. Noen vil sette det i stand. Kommunestyret bestemmer 10. desember. Ungdomsrådet skal si hva dere mener før det.»

    De er fire fra ungdomsrådet: Tollef, som er 17 og leder, Farah, som er 15, og Tomine og Hamza. De to siste er 12 og går i 7. klasse.`,
    `Det er Tomine som finner døra til billettluka. Der inne er det trangt og lukter støv og tobakk. Et skilt med sirlig skrift står i vinduet: *Gamle billetter mottas med takk. Helst med historie.*

    Bak skiltet, der bare den som satt i luka kunne se det, henger en grønnmalt tavle med ni spikre. Det er den du ser på bildet. Billettene er små og av tykk papp. Bak på hver av dem har noen skrevet et navn eller en bokstav, og noen få ord.

    Hamza løfter tavla ned for å se om det står noe på baksiden. Det gjør det, med samme hånd som på skiltet:`,
    { f: F.ark("Ni reiser. Åtte med billett.\n\nB.", { farge: "gronn" }) },
    `«Den niende har falt av», sier Tollef.

    «Nei», sier Farah. Hun løfter forsiktig på en av billettene. Malingen under er mye mørkere enn resten av tavla, for der har lyset aldri sluppet til. Under den tomme spikeren er malingen like bleik som alle andre steder. «Der har det aldri hengt noe.»

    Hvem var B.? Hva slags reise har man uten billett? Og hvorfor sette opp en spiker til den?`,
    { visste: "Grenfoss, Grenfossbanen og menneskene i byen er funnet på til denne boka. Du finner dem ikke på noe kart. Men ting som dette har hendt i Norge, og alt boka ellers forteller om historie, land, lover og tall, er sant. Små billetter av papp ble brukt på norske tog helt til 1990-årene.", navn: "Hva er sant?" }
  ],
  del: [
  /* ---------- 1A ---------- */
  { navn: "Verden rundt", ferd: ["sf7-verden"], km: "KM14688", antall: [1, 2, 2, 2, 2], inn: [
    { rad: [{ f: H.billett({ fra: "Sandefjord", til: "Grenfoss", nr: "0631", f: "gronn" }) }, { f: H.bak("Peder", "Hvalen", "gronn") }], t: "Den tredje billetten på tavla, foran og bak. Datoen er så utvisket at de må låne en lupe." },
    `Fra Sandefjord til Grenfoss er det en dags reise med tog. Men Peder hadde reist mye lenger enn det. I arkivet til historielaget finner Haldis fram en bunke brev. Hun er 71 år og har passet på papirene til Grenfoss i mange år.`,
    { f: F.kilde("Kjære mor.\n\nVi har passert Linjen, og nu er det sommer her i november. Jeg har været døgnet på dekk og set flyvefisk. I Cape Town tok vi inn kul og vand. Nordstjernen er borte, men de viste mig et kors av fire stjerner som jeg aldrig har set før. Om 12 dager er vi i isen.\n\nHils far.", { slag: "brev", hvem: "Peder, 22 år", naar: "november 1930", tenkt: true }) },
    `Fire opplysninger i brevet forteller hvor i verden han var. **Linjen** er sjøfolkenes navn på ekvator. Sør for den er årstidene motsatt av våre. Cape Town ligger i Sør-Afrika. Og de fire stjernene er **Sørkorset**, som du aldri kan se fra Norge. Peder var på vei til havet rundt Antarktis for å fange hval.`,
    { f: F.kart("verden", { d: -1, farg: { NO: "gronn", ZA: "gronn" }, linje: [{ p: [[58, 9], [50, -4], [35, -13], [12, -20], [-10, -12], [-33.9, 17.5]], farge: "rod", pil: false }, { p: [[-35, 17], [-50, 8], [-64, 0]], farge: "rod" }], tekst: [["Sørishavet", -56, 32]], punkt: [["Sandefjord", 59.1, 10.2, "ink", "h"], ["Cape Town", -33.9, 18.4, "ink", "h"]], alt: "Verdenskart med Peders reise fra Sandefjord via Cape Town til havet ved Antarktis" }), t: "Reisen til isen tok mer enn en måned. Hvilke to verdensdeler seilte Peder forbi underveis?" },
    `### Sju verdensdeler, ett hav
    Jorda har sju verdensdeler. Her er de fra størst til minst: Asia, Afrika, Nord-Amerika, Sør-Amerika, Antarktis, Europa og Oseania. Rundt dem ligger det egentlig bare ett sammenhengende hav, som dekker sju tideler av kloden. Vi har delt det i fem og gitt delene navn: Stillehavet, Atlanterhavet, Indiahavet, Sørishavet og Polhavet.

    Verdensdelene er noe mennesker har blitt enige om. Europa og Asia henger sammen på land, og grensa går for det meste langs Uralfjellene i Russland. Derfor lærer elever i noen land at det er fem eller seks verdensdeler. Det er samme klode, men en annen måte å dele den på.

    Menneskene er slett ikke jevnt fordelt:`,
    { f: deling(), t: "Europa har bare 7 prosent av landjorda. Hvilken verdensdel er mest folketom, hvis du ser bort fra Antarktis? (Folketallene er fra 2025.)" },
    `### Nesten 200 land
    **FN**, De forente nasjoner, har 193 medlemsland. I tillegg har Palestina og Vatikanstaten egne plasser der uten å være medlemmer. Vi sier gjerne at det finnes «nesten 200» land, for det er ikke alltid enighet om hva som er et eget land. Kosovo, for eksempel, blir regnet som et eget land av Norge og omtrent halvparten av landene i verden, men ikke av resten.

    Størst er Russland, som er mer enn 40 ganger så stort som Norge. Minst er Vatikanstaten i Roma. Den er på en halv kvadratkilometer og får plass i en litt stor park. Flest innbyggere har India, med over 1,4 milliarder. Kina kommer rett etter.`,
    `### Slik husker du land
    Ingen husker 200 navn på en liste. Hjernen husker derimot godt når noe henger sammen med noe annet. Prøv å gi hvert nytt land minst tre knagger:
    1. **Plassen.** Hvilken verdensdel, hvilket hav, hvilke naboer?
    2. **Formen eller flagget.** Italia er en støvel, og Chile er en strikk på 430 mil.
    3. **En historie.** Noe som har hendt der, noen du kjenner derfra, noe du har spist eller sett på nyhetene.`,
    { eks: "Hamza skal lære seg **Mosambik**, og begynner helt uten knagger.", los: ["*Plassen:* Han finner landet på sørøstkysten av Afrika, ved Indiahavet. Rett ut i havet ligger Madagaskar, og i sør er Sør-Afrika nabo.", "*Formen:* Landet ligner en stor Y som lener seg mot havet.", "*Historien:* Mosambik var en portugisisk koloni til 1975, og derfor er portugisisk det offisielle språket.", "Nå henger tre land og ett hav sammen. Når Hamza hører om en syklon i Indiahavet, vet han hvor han skal se."], f: F.kart("afrika", { d: -1, farg: { MZ: "rod" }, navn: ["MZ", "MG", "ZA"], utsnitt: [-36, 14, -2, 52], maks: 300, alt: "Kart over sørlige Afrika der Mosambik er farget" }) },
    `### Flagg med hukommelse
    Et flagg er ofte en liten historiebok. Se på disse fire.`,
    { rad: [{ f: F.flagg("CA"), t: "**Canada:** bladet er fra lønn, som landet er fullt av. Flagget er fra 1965." }, { f: F.flagg("AU"), t: "**Australia:** Sørkorset, og det britiske flagget fordi landet var britiske kolonier." }, { f: F.flagg("BR"), t: "**Brasil:** stjernehimmelen over Rio de Janeiro. Hver stjerne er en delstat eller hovedstadsområdet." }, { f: F.flagg("ZA"), t: "**Sør-Afrika:** tatt i bruk i 1994, det året alle fikk stemme for første gang." }] },
    `### Hovedstadsfella
    Hva er hovedstaden i Australia? De fleste svarer Sydney. Riktig svar er **Canberra**. Da Australia ble ett land i 1901, ville både Sydney og Melbourne være hovedstad. Løsningen ble å bygge en helt ny by mellom dem.

    En hovedstad er byen der landet styres fra. Det trenger ikke å være den største eller mest kjente byen:`,
    { tab: [["Land", "Mange tror", "Hovedstaden er"], ["Australia", "Sydney", "**Canberra**"], ["Brasil", "Rio de Janeiro", "**Brasília**, bygd fra bunnen av i 1950-årene"], ["Canada", "Toronto", "**Ottawa**"], ["USA", "New York", "**Washington D.C.**"], ["Tyrkia", "Istanbul", "**Ankara**"], ["New Zealand", "Auckland", "**Wellington**"], ["Nigeria", "Lagos", "**Abuja**, hovedstad siden 1991"]], t: "Sju steder der mange går i fella." },
    { feil: "«Afrika er et land der det er varmt og fattig.»", rett: "Afrika er en verdensdel med 54 land i FN og over 1,5 milliarder mennesker. Der er det regnskog, ørken, snø på fjelltoppene, millionbyer, romforskning og små landsbyer. Si heller hvilket land du mener." },
    { tenk: "Peder skrev «det er sommer her i november». Kunne han ha skrevet det fra Kairo i Egypt også?", svar: "Nei. Kairo ligger nord for ekvator, så der er november høst, akkurat som i Norge. Bare sør for ekvator er årstidene motsatt av våre." },
    { regel: "Land huskes best i sammenheng. Gi dem knagger: plassen, formen og en historie. Sjekk alltid hovedstaden når byen du tenker på, er veldig kjent.", navn: "Knagger" }
  ], oppg: [
    { grad: 1, sp: "Skriv de sju verdensdelene i rekkefølge fra størst til minst. Sett ring rundt den der ingen bor fast.", svar: "Asia, Afrika, Nord-Amerika, Sør-Amerika, Antarktis (ring), Europa, Oseania." },
    { grad: 2, sp: "Finn feilen i setningen, og rett den: «Peder reiste sørover langs vestkysten av Afrika og kom til slutt til Arktis.»", svar: "Han kom til Antarktis, eller til havet rundt Antarktis. Arktis er områdene rundt Nordpolen." },
    { grad: 3, sp: "Velg et land du vet lite om. Finn det i et atlas, og gi det tre knagger: a) plassen, b) formen eller flagget, c) en historie eller et faktum du kan huske.", linjer: 5, svar: "For eksempel Island: a) Europa, midt i Atlanterhavet, b) korsflagg i blått, hvitt og rødt, c) Alltinget er fra omtrent 930 og er et av verdens eldste parlamenter." },
    { grad: 4, sp: "Se på figuren over verdensdelene. Asia har 30 prosent av landjorda og 59 prosent av menneskene. Oseania har 6 prosent av landjorda og under 1 prosent av menneskene. Gi to mulige grunner til at forskjellen er så stor.", linjer: 4, svar: "For eksempel: Asia har store elver med fruktbare sletter (Ganges, Jangtse), nok regn til å dyrke ris, og har hatt store byer i tusenvis av år. Mye av Australia er ørken eller svært tørt, og mange av øyene i Oseania er små og ligger langt fra andre." },
    { grad: 5, sp: "I noen land lærer elevene at det er fem verdensdeler, andre steder seks eller sju. Tegn eller forklar to ulike måter å dele landjorda på. Hvilken synes du er best, og hvorfor finnes det ikke bare ett riktig svar?", linjer: 5, svar: "For eksempel: Man kan telle Europa og Asia som én verdensdel (Eurasia) fordi de henger sammen, eller regne Nord- og Sør-Amerika som én. Naturen har ikke delt opp jorda med tydelige streker. Mennesker har laget inndelingen, og historie og kultur har spilt inn. Det viktigste er at man sier hvordan man teller." }
  ] },
  /* ---------- 1B ---------- */
  { navn: "To poler som ikke ligner", km: "KM14688", inn: [
    `Peder skriver i et senere brev at han frøs mest i øynene. Sørishavet er fullt av drivis, og vinden fra innlandet i Antarktis kan være sterkere enn orkan. Men hadde han reist like langt den andre veien, til Nordpolen, ville han ikke ha funnet noe land i det hele tatt.`,
    { f: poler(), t: "Nord og sør, skåret over. Målene er ikke tegnet i riktig forhold til hverandre." },
    `### Arktis: et hav med land rundt
    **Arktis** er områdene rundt Nordpolen. I midten ligger Polhavet, dekket av is som flyter. Rundt havet ligger landområder som hører til åtte stater: Norge, Sverige, Finland, Island, Danmark (med Grønland), Russland, USA (med Alaska) og Canada.

    I Arktis har det bodd folk i tusenvis av år. I dag bor det omtrent fire millioner der, og rundt én av ti hører til et **urfolk**, for eksempel samer, inuitter og nenetsere. Her er det byer, skoler, reindrift, fiske, gruver og oljefelt.

    ### Antarktis: et land med hav rundt
    **Antarktis** er en hel verdensdel, større enn Europa. Den er dekket av en iskappe som i snitt er omtrent to kilometer tykk. Det meste av ferskvannet på jorda ligger frosset der. I 1983 målte forskere på stasjonen Vostok 89,2 minusgrader. Det er den laveste temperaturen noen har målt ved bakken.

    Ingen bor fast i Antarktis. Men forskere fra mange land oppholder seg der, og Norge har stasjonen Troll, som er bemannet hele året.`,
    { tab: [["", "Arktis", "Antarktis"], ["Hva er det?", "Hav med is, og land rundt", "Land under is, og hav rundt"], ["Hvem bor der?", "Rundt 4 millioner mennesker", "Ingen fastboende, bare folk på forskningsstasjoner"], ["Dyr", "Isbjørn, hvalross, rein", "Pingviner, sel. Ingen store landdyr"], ["Hvem bestemmer?", "Åtte land, hvert på sitt område", "Mange land sammen, gjennom en avtale"]], t: "Polene side om side." },
    { feil: "«Isbjørner jakter på pingviner.»", rett: "De har aldri møtt hverandre. Isbjørnen lever i nord og pingvinene på den sørlige halvkule." },
    `### Avtalen om isen
    I 1950-årene gjorde sju land krav på deler av Antarktis. Norge var et av dem, med blant annet Dronning Maud Land. Noen av kravene lå oppå hverandre, og det kunne ha endt i strid. I stedet inngikk tolv land **Antarktistraktaten** i 1959. En **traktat** er en avtale mellom stater. Den gjelder fremdeles, og over femti land er med i dag. Den sier blant annet:
    - Antarktis skal bare brukes til fred. Militære baser og våpenprøver er forbudt.
    - Alle land kan forske der, og de skal dele det de finner ut.
    - Ingen gir opp kravene sine, men ingen får gjøre dem større heller.

    Traktaten ble laget midt i **den kalde krigen**, da USA og Sovjetunionen truet hverandre med atomvåpen. Likevel satte begge navnet sitt under. Det er et eksempel på at land som er uenige om nesten alt, kan bli enige om noe.`,
    { visste: "Nordpolen ligger midt på havisen, så et skilt med «Nordpolen» ville ha flyttet seg med isen flere kilometer om dagen. På Sørpolen flytter skiltet seg også, men bare omtrent ti meter i året. Hver 1. januar setter forskerne det tilbake på rett plass.", navn: "Skiltet som vandrer" },
    { tenk: "Når havisen i Arktis smelter, stiger havet nesten ikke. Når isen i Antarktis smelter, stiger det. Hva kan grunnen være? Tenk på isbitene i et glass vann.", svar: "Isen i Arktis flyter allerede i havet og tar opp plass der, akkurat som isbiter i et glass. Vannet stiger ikke når de smelter. Isen i Antarktis ligger på land. Når den smelter eller glir ut, kommer det nytt vann i havet." },
    { snakk: "Skal turister få reise til Antarktis? Mer enn 100 000 gjør det i løpet av en sesong. Finn to grunner for og to grunner mot, og bli enige om tre regler dere ville ha laget." }
  ], oppg: [
    { grad: 1, sp: "Skriv A for Arktis og S for Antarktis. a) Her lever det isbjørner. b) Her er isen omtrent to kilometer tykk. c) Her bor det rundt fire millioner mennesker. d) Her ligger den norske stasjonen Troll. e) Her er det hav under Nordpolen.", svar: "a) A, b) S, c) A, d) S, e) A" },
    { grad: 2, sp: "Hvilke åtte land har områder i Arktis? Skriv så mange du klarer uten å se etter, og sjekk så i teksten.", linjer: 3, svar: "Norge, Sverige, Finland, Island, Danmark (med Grønland), Russland, USA (med Alaska) og Canada." },
    { grad: 3, sp: "Forklar med egne ord hvorfor det er lettere å bygge en forskningsstasjon som skal stå i mange år, på Sørpolen enn på Nordpolen.", linjer: 3, svar: "På Sørpolen er det land under isen, og isen flytter seg sakte. På Nordpolen er det bare noen meter is som flyter på et dypt hav. Den driver av gårde, sprekker og smelter." },
    { grad: 4, sp: "Antarktistraktaten sier at ingen gir opp kravene sine, men at ingen får gjøre dem større. Hvorfor tror du de skrev det slik, i stedet for å bestemme én gang for alle hvem som eier hva?", linjer: 4, svar: "For eksempel: De ville aldri ha blitt enige om hvem som eier hva. Ved å la spørsmålet ligge kunne alle gå med på avtalen uten å tape noe. Da ble det viktigste sikret: fred og forskning." },
    { grad: 5, sp: "Når isen i Arktis minker, blir det lettere å seile, fiske og lete etter olje og metaller der. Velg to av disse gruppene, og skriv hva hver av dem kan tenkes å mene om det: et rederi, en inuittisk jegerfamilie, en miljøorganisasjon, en kommune på kysten som mangler arbeidsplasser.", linjer: 6, svar: "For eksempel: Rederiet kan like det, for veien mellom Asia og Europa blir kortere og billigere. Jegerfamilien kan bli bekymret, for de trenger trygg is å ferdes på, og skipene kan skremme dyrene. Miljøorganisasjonen kan være redd for oljesøl som er nesten umulig å rydde i is. Kommunen kan være delt: arbeidsplasser er bra, men folk lever også av fisken." }
  ] },
  /* ---------- 1C ---------- */
  { navn: "Hvordan har folk det?", ferd: ["sf7-levekar"], km: "KM14688 KM14685", antall: [2, 2, 2, 2, 0], inn: [
    `«Hvorfor reiste han helt til Sørishavet for å jobbe?» spør Hamza.

    «Han var den eldste av åtte søsken», sier Haldis. «Gården hadde fire kyr. En sesong på hvalfangst ga mer enn et helt år i skogen.»

    Folk flytter seg etter det de trenger for å leve. Derfor er spørsmålene *Hvor bor folk?* og *Hvordan har de det?* nesten det samme spørsmålet.`,
    `### Hvorfor akkurat her?
    Ta en by, hvilken som helst, og spør hvorfor den ligger der den ligger. Som regel finner du én eller flere av disse grunnene:
    - **Vann og god jord.** De eldste byene lå ved elver som Nilen, Eufrat og Indus. Fortsatt bor det svært tett langs Ganges, Nilen og Jangtse.
    - **Havn eller veikryss.** Der varer må lastes om, blir det arbeid. Singapore, Bergen og Istanbul vokste slik.
    - **En naturressurs.** En **naturressurs** er noe i naturen som mennesker kan bruke, for eksempel fisk, malm, skog, olje eller en foss. Grenfoss ligger ved en foss. Røros ligger der det var kobber.
    - **Makt.** Noen byer ligger der de gjør fordi noen bestemte det, som Canberra og Brasília.

    Naturen gir muligheter, men den bestemmer ikke alt. Dubai ligger i en ørken, og Island har dårlig kornjord. Penger, kunnskap og teknologi flytter grensene for hvor det går an å leve godt.`,
    `### Fra landet til byen
    I 1950 bodde sju av ti mennesker i verden på landsbygda. I dag bor over halvparten i byer. Det heter **urbanisering**, og det begynner ofte på jordet:`,
    { f: F.flyt(["Bonden får traktor og bedre såkorn.", "Færre folk trengs på åkeren.", "De unge reiser til byen for å finne arbeid og skole.", "Byen vokser og trenger boliger, vann, busser og sykehus."], { farger: ["gronn", "gul", "oransje", "rod"], d: -1 }), t: "Slik gikk det i Norge på 1800- og 1900-tallet. Slik går det nå i mange land i Asia og Afrika." },
    { visste: "Verdens største byområde er Jakarta i Indonesia, med rundt 42 millioner mennesker i 2025. Det er over sju ganger så mange som i hele Norge. Men hva er egentlig en by? Når hvert land bruker sin egen regel, bor nesten seks av ti mennesker i by. Når FN i 2025 brukte samme regel for alle, ble det 45 prosent i byer, 36 prosent i tettsteder og 19 prosent på landsbygda. Spør alltid hvordan noen har telt!", navn: "Hvor mange bor i by?" },
    `### Hva er levekår?
    **Levekår** er hvordan folk har det med det viktigste: helse, mat, rent vann, bolig, skole, arbeid og trygghet. Du kan ikke måle levekår med ett enkelt tall. Derfor bruker forskere flere tall sammen:
    - **Forventet levealder** er hvor mange år et barn som blir født nå, kan regne med å leve hvis alt fortsetter som i dag.
    - **Barnedødelighet** er hvor mange av 1000 barn som dør før de fyller fem år.
    - **Leseferdighet** er hvor mange av de voksne som kan lese og skrive. En voksen som ikke har fått lære det, er **analfabet**.
    - Hvor mye penger folk har, og hvor mange som har rent vann og strøm.`,
    { f: F.soyler([["Japan", 85, "bla"], ["Norge", 84, "rod"], ["Brasil", 76, "gronn"], ["Bangladesh", 75, "oransje"], ["Verden", 74, "graa"], ["Etiopia", 68, "gul"], ["Tsjad", 55, "lilla"]], { over: true, steg: 20, d: -1 }), t: "Forventet levealder i 2025, i år. Tall fra FNs utviklingsprogram (UNDP). Hvor stor er forskjellen mellom Norge og Tsjad?" },
    { eks: "Et barn i Tsjad har en forventet levealder på 55 år. Betyr det at folk i Tsjad blir gamle og skrøpelige når de er 55?", los: ["Nei. Forventet levealder er et *gjennomsnitt*. Alle teller med, også de som dør som små.", "Tenk deg ti mennesker. To dør som spedbarn, altså 0 år gamle. De åtte andre blir 70.", "Regn ut gjennomsnittet: 8 ganger 70 er 560. Del på 10 mennesker, så får du 56 år.", "I dette eksemplet ble altså *ingen* 56 år gamle. Når et land får ned barnedødeligheten, stiger levealderen fort, selv om ingen gamle lever lenger enn før."] },
    { feil: "«I gamle dager var folk gamle da de var 40, for levealderen var bare rundt 40 år.»", rett: "Levealderen var lav fordi så mange døde som barn. De som kom seg gjennom barndommen, ble ofte 60 eller 70 år." },
    `### Det går framover, men ujevnt
    I 1990 døde 94 av 1000 barn i verden før de fylte fem år. I 2024 var tallet 37. Det er vaksiner, rent vann, bedre mat, skolegang for jenter og bedre hjelp ved fødsler som har gjort forskjellen. Likevel døde nesten fem millioner barn under fem år i 2024, og de fleste av sykdommer det går an å forebygge.

    Også fattigdommen har gått ned. I 2026 regner Verdensbanken med at omtrent én av ti mennesker lever i **ekstrem fattigdom**, det vil si for under tre dollar om dagen. I 1990 gjaldt det over fire av ti.

    Hvorfor har noen land det så mye vanskeligere enn andre? Det er nesten aldri bare én grunn:
    - **Geografi.** En **innlandsstat** har ingen kyst. Da må alle varer gjennom et annet land før de når en havn. Tsjad, Niger og Bolivia er innlandsstater. Men det er Sveits også, så det er ikke hele forklaringen.
    - **Historie.** Mange land var kolonier. Råvarene og pengene gikk ut, og grensene ble trukket av andre.
    - **Krig og uro.** Krig stenger skoler og sykehus og jager folk fra jorda si.
    - **Styring.** Noen steder forsvinner pengene i lommene til dem som har makt. Det heter **korrupsjon**.
    - **Handel, lån og klima.** Prisen på det landet selger, gjelden det skylder, og tørke og flom spiller inn.`,
    { tab: [["", "Norge", "Vietnam", "Tsjad"], ["Forventet levealder", "84 år", "75 år", "55 år"], ["Så mange år har voksne i snitt gått på skole", "13 år", "9 år", "2 år"], ["Kyst?", "ja", "ja", "nei"]], t: "Tall for 2025 fra UNDP, avrundet. Vietnam var svært fattig etter en lang krig som sluttet i 1975, men har siden fått mye bedre levekår." },
    { tenk: "Et rikt land kan ha dårlige levekår for mange av innbyggerne. Hvordan er det mulig?", svar: "Et gjennomsnitt sier ikke noe om fordelingen. Hvis noen få er svært rike og mange er fattige, kan snittet se bra ut. Det kommer også an på om landet bruker penger på skoler, sykehus og rent vann til alle." },
    { regel: "Levekår måles med flere tall sammen. Husk at et gjennomsnitt skjuler forskjellene *inne i* et land, og at forklaringen som regel har flere grunner.", navn: "Når du sammenligner land" },
    { gjor: "Lag et «landkort» for to land, ett i Europa og ett i en annen verdensdel. Finn forventet levealder, folketall, om landet har kyst, og én ting folk lever av. Skriv kilde og årstall ved hvert tall. Bytt kort med en annen, og prøv å gjette landet bare ut fra tallene.", navn: "Landkort" },
    `Det siste Haldis finner om Peder denne dagen, er en linje i en protokoll fra kommunen: *Peder kom hjem i mai 1931. Ingen tur neste sesong.* Hvorfor ikke? Svaret ligger hos hvalen, og det kommer i kapittel 2.`
  ], oppg: [
    { grad: 1, sp: "Hva måler tallet? Skriv levealder, barnedødelighet eller leseferdighet. a) 98 av 100 voksne kan lese en avis. b) Av 1000 barn dør 4 før de er fem år. c) Et barn som blir født i år, kan regne med å bli 79 år.", svar: "a) leseferdighet, b) barnedødelighet, c) (forventet) levealder" },
    { grad: 2, sp: "Finn to grunner til at stedet der du bor, ligger akkurat der. Bruk listen med vann og jord, havn og veikryss, naturressurs og makt.", linjer: 3, svar: "For eksempel: Byen ligger ved en elv med fossefall som ga kraft til sager og fabrikker (naturressurs), og der veien krysser jernbanen (veikryss)." },
    { grad: 3, sp: "I en tenkt landsby bor det fem mennesker som blir 0, 0, 65, 75 og 80 år gamle. a) Regn ut gjennomsnittlig levealder. b) Hvor gamle ble de tre som levde opp, i snitt? c) Hva viser dette om forventet levealder?", svar: "a) (0 + 0 + 65 + 75 + 80) : 5 = 220 : 5 = 44 år. b) 220 : 3 = omtrent 73 år. c) Et lavt snitt kan komme av at mange dør som barn, ikke av at de voksne dør unge." },
    { grad: 4, sp: "Bruk tabellen med Norge, Vietnam og Tsjad. Skriv fire til seks setninger der du sammenligner landene. Bruk ordene *levekår*, *skole*, *innlandsstat* og *historie*. Pass på at du ikke påstår mer enn tallene viser.", linjer: 6, svar: "For eksempel: Levekårene er svært forskjellige i de tre landene. Et barn i Norge kan regne med å leve nesten 30 år lenger enn et i Tsjad. Voksne i Tsjad har i snitt bare gått to år på skole. Tsjad er en innlandsstat, så varer må fraktes gjennom andre land. Vietnam hadde en lang krig i nær historie, men har kommet mye lenger. Tallene viser forskjellene, men de forteller ikke alene hvorfor de er der." },
    { grad: 5, sp: "«Hvis alle land hadde like mye olje som Norge, ville alle hatt gode levekår.» Er du enig? Drøft påstanden med minst én grunn for, én grunn mot og en konklusjon.", linjer: 7, svar: "For: Inntekter fra naturressurser kan betale skoler, veier og sykehus. Mot: Flere land med mye olje har dårlige levekår for mange innbyggere, fordi pengene havner hos få, eller på grunn av krig og korrupsjon. Og land som Japan har gode levekår nesten uten naturressurser. Konklusjon: Ressurser hjelper, men hvordan pengene styres og fordeles, og om folk får utdanning, betyr minst like mye." },
    { grad: 5, sp: "Lag ditt eget spørsmål om levekår i verden som kan besvares med et tall. Finn svaret hos FN, Verdensbanken eller SSB. Skriv tallet, årstallet og kilden, og forklar hva tallet *ikke* sier noe om.", linjer: 6, svar: "For eksempel: Hvor mange barn går ikke på skole? Skriv tallet med årstall og hvem som har laget det. Tallet sier ikke noe om hvor mye de som går på skole, faktisk lærer, eller hvorfor de andre er hjemme." }
  ] }
  ],
  sam: ["Jorda har sju verdensdeler og nesten 200 land. 193 av dem er medlemmer av FN.", "Land huskes best med knagger: plassen, formen og en historie. Hovedstaden er ikke alltid den mest kjente byen.", "Arktis er et hav med is, omgitt av land der det bor folk. Antarktis er et land under is, uten fastboende.", "Antarktistraktaten fra 1959 sier at Antarktis bare skal brukes til fred og forskning.", "Folk bosetter seg der det er vann, jord, havn, naturressurser eller makt. Teknologi og penger kan flytte grensene.", "Levekår måles med flere tall: forventet levealder, barnedødelighet, leseferdighet, inntekt og rent vann.", "Et gjennomsnitt skjuler forskjeller. Ulikhet mellom land har flere grunner: geografi, historie, krig, styring og handel."]
}
]);
}
