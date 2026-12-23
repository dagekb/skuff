/* Samfunnsfag 9, kapittel 4: Rettigheter og velferd. Tråden og reglene for hva som er funnet på, står i toppen av samfunn-9.js.
   Tall: SSB (offentlige utgifter 2025: 2692 mrd., pensjoner og stønader 1049 mrd.; personer 20–66 per person 67+: 1946 7,9 · 1967 5,5 · 2026 3,6 · 2050 2,5 i hovedalternativet).
   Oljefondet 22 014 mrd. kr ved utgangen av 3. kvartal 2026 (NBIM). Oljeproduksjon i mill. Sm³ fra Sokkeldirektoratet/SSB. Alta-saken og Fosen-saken: SNL, HR-2021-1975-S. */
{
const H = BOKER["samfunn-9"].h, { LYS, tl, kasse: K, pil: P } = H;
// Fra FN til friminuttet
const vei = () => { const L = [["FN vedtar en konvensjon", "Barnekonvensjonen, 1989", LYS.bla], ["Stortinget slutter seg til den", "Norge, 1991", LYS.gul], ["Den blir en del av norsk lov", "Menneskerettsloven, 2003", LYS.oransje], ["Kommuner og skoler må følge den", "Elevene skal bli hørt", LYS.gronn]]; return F.svg(640, 316, L.map(([a, b, f], i) => `<rect x="${10 + i * 30}" y="${6 + i * 78}" width="480" height="58" rx="9" fill="${f}" stroke="var(--ink)" stroke-width="2.2"/>` + F.tx(28 + i * 30, 30 + i * 78, a, { s: 20, a: "start", v: 800 }) + F.tx(28 + i * 30, 54 + i * 78, b, { s: 17, a: "start", v: 500 }) + (i < 3 ? P(60 + i * 30, 66 + i * 78, 60 + i * 30, 82 + i * 78, { b: 2.4 }) : "")).join(""), { alt: L.map(x => x[0] + ": " + x[1]).join(". ") + ".", maks: 560 }); };
// Yrkesaktive per eldre: figurer
const baere = () => { const L = [["1946", 7.9], ["1967", 5.5], ["2026", 3.6], ["2050", 2.5]], m = (x, y, f, k = 1) => `<circle cx="${rd(x)}" cy="${y}" r="${8 * k}" fill="${f}" stroke="var(--ink)" stroke-width="1.6"/><path d="M${rd(x - 11 * k)} ${rd(y + 34 * k)}V${rd(y + 20 * k)}Q${rd(x - 11 * k)} ${rd(y + 11 * k)} ${rd(x)} ${rd(y + 11 * k)}Q${rd(x + 11 * k)} ${rd(y + 11 * k)} ${rd(x + 11 * k)} ${rd(y + 20 * k)}V${rd(y + 34 * k)}Z" fill="${f}" stroke="var(--ink)" stroke-width="1.6"/>`; return F.svg(640, 280, L.map(([a, v], i) => { const y = 20 + i * 66; let s = F.tx(12, y + 26, a, { s: 21, a: "start", v: 800 }) + m(108, y, "#e2a33b") + `<path d="M136 ${y - 8}v46" stroke="var(--ink)" stroke-width="1.6"/>`; for (let j = 0; j < Math.ceil(v); j++) { const d = Math.min(1, v - j); s += `<svg x="${152 + j * 44}" y="${y - 12}" width="${rd(36 * d)}" height="54" viewBox="${132 + j * 44 + 20} ${y - 12} ${rd(36 * d)} 54">${m(170 + j * 44, y, "#6f9fc8")}</svg>`; } return s + F.tx(628, y + 26, String(v).replace(".", ","), { s: 21, a: "end", v: 800 }); }).join(""), { alt: "Personer i alderen 20–66 år for hver person på 67 år eller mer. 1946: 7,9. 1967: 5,5. 2026: 3,6. 2050: 2,5 etter framskrivingen.", maks: 600 }); };
// Tre dimensjoner som griper i hverandre
const tre = () => F.svg(640, 380, `<circle cx="230" cy="146" r="128" fill="${LYS.gronn}" opacity=".85" stroke="var(--ink)" stroke-width="2.4"/><circle cx="410" cy="146" r="128" fill="${LYS.oransje}" opacity=".75" stroke="var(--ink)" stroke-width="2.4"/><circle cx="320" cy="250" r="122" fill="${LYS.bla}" opacity=".75" stroke="var(--ink)" stroke-width="2.4"/>` + tl(178, 104, ["Miljø", "natur og", "klima"], { s: 20, v: 700 }) + tl(462, 104, ["Økonomi", "arbeid og", "inntekt"], { s: 20, v: 700 }) + tl(320, 318, ["Samfunn", "rettigheter, helse"], { s: 20, v: 700 }) + tl(320, 184, ["bære-", "kraft"], { s: 19, v: 800 }), { alt: "Tre sirkler som overlapper: miljø (natur og klima), økonomi (arbeid og inntekt) og samfunn (rettigheter og helse). Der alle tre overlapper, står det bærekraft.", maks: 480 });

BOKER["samfunn-9"].mer = [...(BOKER["samfunn-9"].mer || []), () => [
/* ==================== 4 RETTIGHETER OG VELFERD ==================== */
{
  navn: "Rettigheter og velferd",
  f: H.gate(1972),
  laer: ["Forklare hvordan internasjonale avtaler påvirker lover og liv i Norge", "Gjøre rede for hvordan velferdsstaten ble bygd, og hvilke utfordringer den har", "Vise hvordan fisk, vannkraft og olje har formet landet", "Forklare de tre dimensjonene ved bærekraft og hvordan de påvirker hverandre", "Drøfte saker der gode hensyn står mot hverandre"],
  inn: [
    `I 1972 er det fjernsynsantenner på takene i Strandgata. Randi Lorentzen, hun som satt bak gardinen i 1945, driver bakeriet nå. Datteren hennes Berit er 28 år og sykepleier på det nye sykehuset. Hun er den første i familien som har gått på skole etter at hun fylte femten.

    Folkets Hus er blitt kino. Verkstedet i nummer 11 selger japanske biler. På pensjonatet bor det unge menn som skal nordover eller utover, til anlegg og båter.`,
    { f: H.adresse("1972", [["1", "Havnekroa"], ["3", "Lorentzen, R., bakeri"], ["5", "Nyborg, S., skipper"], ["7", "Ternvik Kino"], ["9", "Parkeringsplass, Ternvik kommune"], ["11", "Heggelund Bil"], ["13", "Hybler"]]), t: "Fra adresseboka for Ternvik i 1972 (laget for øving)." },
    { gjor: "Sammenlign tegningene fra 1946 og 1972. Skriv to setninger om hver forskjell du finner: én om hva som er endret, og én om hva det kan være et tegn på. En fjernsynsantenne er ikke bare en antenne. Den koster penger, trenger strøm og betyr at folk sitter inne om kvelden.", navn: "Fra ting til tegn" }
  ],
  del: [
  /* ---------- 4A ---------- */
  { navn: "Rettigheter på papiret", ferd: ["sf9-fn"], km: "KM14703", antall: [1, 1, 1, 1, 1], inn: [
    `10. desember 1948 satt delegater fra 58 land i Paris og skulle stemme over en tekst på 30 artikler. Lederen for arbeidet het Eleanor Roosevelt. Hun var enke etter en amerikansk president og hadde brukt to år på å få folk som var uenige om nesten alt, til å bli enige om ordene.

    Den første artikkelen lyder på norsk: «Alle mennesker er født frie og med samme menneskeverd og menneskerettigheter. De er utstyrt med fornuft og samvittighet og bør handle mot hverandre i brorskapets ånd.»

    Ingen stemte mot. Åtte land lot være å stemme. Teksten het **Verdenserklæringen om menneskerettigheter**.`,
    `### Hva gjør ordene?
    En **menneskerettighet** er noe du har fordi du er et menneske. Du trenger ikke å ha fortjent den, og staten kan ikke ta den fra deg fordi den er misfornøyd med deg. Det var svaret på 1930-årene, da en stat hadde brukt lover til å gjøre folk rettsløse.

    Men en erklæring er bare et løfte. Ingen kunne gå til retten med den. Derfor laget FN etter hvert **konvensjoner**, avtaler som binder statene. Slik kommer en setning fra Genève til et norsk klasserom:`,
    { f: vei(), t: "Barnekonvensjonen er den FN-konvensjonen som flest land har sluttet seg til." },
    { regel: "Kommer en norsk lov i strid med en av konvensjonene i **menneskerettsloven**, går konvensjonen foran. Det betyr at Stortinget har bundet seg selv. Det er uvanlig sterkt, og ikke alle er enige om at det er klokt.", navn: "Når to regler krasjer" },
    `### Et eksempel: likestilling
    Da Randi Lorentzen overtok bakeriet, måtte hun svare på om mannen hennes var enig. Hun hadde ingen mann. Rettigheter på papiret og livet i en gate går sjelden i takt.`,
    { tab: [["Når", "I verden", "I Norge"], ["1948", "Verdenserklæringen: like rettigheter uten forskjell", "Kvinner har stemt siden 1913, men få sitter på Stortinget"], ["1970-årene", "FNs kvinneår 1975. Kvinnekonvensjonen 1979", "Kvinneorganisasjoner presser på. Likestillingsloven 1978"], ["1981", "Konvensjonen trer i kraft", "Norge slutter seg til. Første kvinnelige statsminister"], ["1993", "", "Fedrekvoten: en del av permisjonen kan bare tas av far"]], t: "Avtalen laget ikke likestillingen alene. Den ga dem som kjempet for den, noe å vise til." },
    `Endringene gikk begge veier. Norge var ikke bare et land som fulgte FN. Norske organisasjoner var med på å forme det FN mente.

    Også andre grupper har brukt rettighetene som brekkstang. Fram til 1972, samme år som på tegningen av gata, kunne to menn bli straffet for å ha sex med hverandre. I 2009 kunne to menn eller to kvinner gifte seg. Det tok én generasjon.`,
    { eks: "Er menneskerettighetene *universelle*, altså for alle, eller er de Vestens meninger? Drøft.", los: ["*De som tviler, sier:* I 1948 var store deler av Afrika og Asia kolonier og satt ikke rundt bordet. Rettighetene legger vekt på den enkelte, mens mange kulturer legger mer vekt på familie og fellesskap.", "*De som forsvarer, sier:* Folk fra blant annet Kina, Libanon, India og Chile var med på å skrive teksten. Og de som ber om å slippe tortur, har aldri klaget over at retten er vestlig.", "*Et skille som hjelper:* Hvem som *skrev* en idé, avgjør ikke om den er *god*. Tallene våre kommer fra India.", "*Legg også merke til hvem som sier det:* Argumentet «det er ikke vår kultur» blir ofte brukt av dem som har makten, sjeldnere av dem som mangler rettighetene."] },
    `### Kan FN tvinge noen?
    FN er ingen verdensregjering. Alle de 193 landene har én stemme i generalforsamlingen, men vedtakene der er stort sett råd. **Sikkerhetsrådet** kan bestemme over krig og fred, men fem land, USA, Russland, Kina, Storbritannia og Frankrike, har **veto**. Sier ett av dem nei, blir det nei.

    Hva er da poenget? Stater liker ikke å bli hengt ut. En avtale gjør at borgerne kan si: Dette har dere lovet. Den gir journalister, domstoler og organisasjoner en målestokk. I kapittel 4D ser du hva én artikkel fra 1966 gjorde med 151 vindturbiner i Trøndelag.`,
    { snakk: "Velg tre rettigheter du ville ha kjempet for å beholde hvis alle andre ble tatt bort. Sammenlign med to andre. Ville valget vært det samme hvis dere var flyktninger? Eller 80 år?" }
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på en *erklæring* og en *konvensjon*?", svar: "En erklæring sier hva statene er enige om at bør gjelde, men binder dem ikke juridisk. En konvensjon er en avtale som statene som slutter seg til den, er forpliktet til å følge." },
    { grad: 2, sp: "Hvorfor var det viktig etter andre verdenskrig å si at rettigheter gjelder *alle* og ikke bare statsborgere? Bruk noe fra kapittel 2 eller 3.", svar: "Nazistene tok fra jødene statsborgerskapet i 1935, og da mistet de rettighetene. Hvis rettigheter bare gjelder statsborgere, kan en stat gjøre folk rettsløse ved å ta fra dem statsborgerskapet. Menneskerettighetene følger mennesket, ikke passet." },
    { grad: 3, sp: "Skolen vil legge ned kantina og bruke rommet til kontor. Barnekonvensjonen sier at barn har rett til å si sin mening og bli hørt i saker som gjelder dem. Skriv en e-post på fire–fem setninger fra elevrådet til rektor der dere bruker konvensjonen. Vær høflig og konkret.", svar: "Et godt svar viser til retten uten å overdrive den. For eksempel: «Vi har hørt at kantina kan bli lagt ned. Etter barnekonvensjonen skal elever bli hørt i saker som gjelder dem, og 240 av oss bruker kantina hver uke. Vi ber derfor om et møte før det blir bestemt. Vi vil gjerne legge fram to forslag til andre rom.» Retten er å bli *hørt*, ikke å bestemme." },
    { grad: 4, sp: "Finn to land der de samme avtalene er undertegnet, men folk har ulike rettigheter i praksis. Hvorfor holder det ikke at staten har skrevet under? Nevn tre ting som må være på plass i landet.", svar: "Land kan variere. Det som må være på plass, er for eksempel domstoler som ikke styres av regjeringen, en fri presse som kan fortelle om brudd, organisasjoner som får arbeide, og politi som følger loven. Uten det er det ingen som kan holde staten til det den har lovet." },
    { grad: 5, sp: "«Stortinget er valgt av folket. Da kan ikke en konvensjon fra FN gå foran norske lover.» Skriv et svar som tar argumentet på alvor, og kom fram til et standpunkt.", svar: "Et godt svar ser kjernen: Det er et ekte problem at dommere kan sette til side det folkevalgte har bestemt. Men Stortinget har selv vedtatt menneskerettsloven og kan endre den. Rettigheter skal verne mindretall mot flertallet, og da kan ikke flertallet ha siste ord hver gang. Mellomkrigstiden viser hvorfor. Man kan også mene at domstolene bør være forsiktige, og at bare de viktigste konvensjonene bør ha forrang." }
  ] },
  /* ---------- 4B ---------- */
  { navn: "Fra fattigkasse til folketrygd", ferd: ["sf9-velferd"], km: "KM14716", antall: [1, 1, 1, 1, 1], inn: [
    `I 1906 ble enke Olava Nyborg i nummer 5 syk om vinteren. Hun kunne gå til naboene, til kirken eller til fattigkassen. Det siste ventet hun lengst med. Da fikk hun ved og poteter, og navnet sitt lest opp i kommunestyret.

    I 1972 ble oldebarnet hennes syk. Han ble kjørt til sykehuset, lå der i tre uker, fikk **sykepenger** mens han lå, og gikk hjem uten regning. Ingen leste opp noe.

    Hva hendte på 66 år?`,
    `### Steg for steg
    Den første **syketrygden** kom i 1911 og gjaldt arbeidere med lav lønn. Alderstrygden kom i 1936, og du måtte være over 70 år og fattig nok. **Barnetrygden** kom i 1946 og var noe nytt: Alle som hadde mer enn ett barn, fikk den, også skipsrederen.

    Det siste er viktig. En ordning kan være **behovsprøvd**, det vil si bare for dem som har lite. Eller den kan være **universell**, for alle. Den første er billigere. Den andre gjør at ingen må bevise at de er fattige, og at også de rike har noe å tape hvis den blir borte.

    1. januar 1967 ble de fleste ordningene samlet i **folketrygden**. Loven ble vedtatt mens de borgerlige partiene styrte, og den bygde på planer Arbeiderpartiet hadde laget. Alle partiene på Stortinget stemte for.`,
    { f: F.tidslinje([[1911, "Syketrygd", "bla"], [1936, "Alderstrygd", "bla"], [1946, "Barnetrygd", "gronn"], [1967, "Folketrygden", "oransje"], [1993, "Fedrekvote", "gronn"]], { b: 640 }), t: "Noen steg på veien. Ingen satt i 1911 og tegnet en velferdsstat. Den ble til underveis." },
    `En **velferdsstat** er en stat som tar ansvar for at innbyggerne har trygghet ved sykdom, alder og arbeidsløshet, og for skole og helsehjelp til alle. Det koster. I 2025 brukte stat og kommuner omtrent 2692 milliarder kroner. Av dem gikk 1049 milliarder til pensjoner og stønader, altså nesten 40 øre av hver krone.`,
    `### Hvorfor fikk Norge en velferdsstat?
    - **Arbeiderbevegelsen** krevde det og var stor nok til å få det til.
    - **Krigen** hadde gjort at mange ville bygge noe sammen. I 1945 gikk partiene til valg med et felles program.
    - **Økonomien** vokste nesten uten stans fra 1945 til 1973, så det var noe å dele.
    - **Samarbeid i arbeidslivet:** Staten, LO og arbeidsgiverne forhandler om lønn og regler. Det kalles **trepartssamarbeidet**.
    - **Tillit:** Folk betaler skatt når de tror at andre også gjør det, og at pengene blir brukt fornuftig.

    Mange tror at oljen betalte det hele. Se på årstallene. Folketrygden kom i 1967, og oljen ble funnet i 1969.`,
    { eks: "Berit ble alenemor i 1975, da sønnen Jon ble født. Hva ville ha skjedd med henne i 1905, i 1935 og i 1975?", los: ["*1905:* Ingen trygd. Hun måtte leve av familien eller fattigstøtte. Mange ugifte mødre måtte gi fra seg barnet eller ta post på gårder der de fikk ha det med.", "*1935:* Noen byer hadde begynt med morstrygd for enslige mødre. Resten av landet hadde det ikke. Hvor du bodde, avgjorde.", "*1975:* Barnetrygd, stønad til enslige forsørgere, gratis fødsel og jobb på sykehuset. Barnehage var verre: Bare et lite mindretall av barna hadde plass.", "*Sammenligningen viser* at velferdsstaten først og fremst ga henne *valg*. Den fjernet ikke alle problemer, og den virket ikke likt for alle. For romanikvinner på Svanviken var staten på samme tid noe helt annet."] },
    `### Hva kan gå galt?
    Velferdsstaten bygger på at mange nok arbeider og betaler skatt. Den regningen ser slik ut:`,
    { f: baere(), t: "Hvor mange personer mellom 20 og 66 år det er (blått) for hver person på 67 år eller mer (gult). Kilde: SSB. Tallet for 2050 er en framskriving, altså en beregning av hva som skjer hvis utviklingen fortsetter omtrent som ventet." },
    `At folk lever lenger, er en god nyhet. Men flere trenger pleie, og det blir færre til å gi den. **Utfordringene** henger sammen: helsepersonell, pensjoner, folk som står utenfor arbeidslivet, forskjeller mellom by og bygd, og hva vi skal bruke oljepengene til.

    Partiene er uenige om løsningene. Noen vil ha høyere skatt på dem som tjener mest, og mer offentlig velferd. Andre vil ha lavere skatt og mer frihet til å velge, og mener at det gir vekst å betale velferden med. Noen vil at flere ordninger skal gå bare til dem som trenger det mest. Du trenger ikke være enig med noen av dem ennå. Men når du hører et forslag, kan du spørre: *Hvem får det bedre? Hvem betaler? Hva skjer om tjue år?*`,
    { snakk: "Skal en familie med veldig god råd ha rett til barnetrygd? La halve gruppen forsvare ja og halve forsvare nei i tre minutter. Bytt så side." }
  ], oppg: [
    { grad: 1, sp: "Universell eller behovsprøvd? a) barnetrygd b) fattigstøtte i 1906 c) grunnskole d) alderstrygden fra 1936", svar: "a) universell b) behovsprøvd c) universell d) behovsprøvd" },
    { grad: 2, sp: "Bruk figuren over yrkesaktive og eldre. a) Hvor mye har tallet gått ned fra 1967 til 2026? b) Hvorfor er det for enkelt å si at alle mellom 20 og 66 år «betaler» for dem som er eldre?", svar: "a) Fra 5,5 til 3,6, altså med 1,9 personer. b) Ikke alle mellom 20 og 66 arbeider: Noen studerer, er syke eller hjemme. Mange over 67 arbeider og betaler skatt, og de fleste betaler skatt av pensjonen. Mange eldre passer også barnebarn og gjør frivillig arbeid." },
    { grad: 3, sp: "Regn ut: Av 2692 milliarder kroner gikk 1049 milliarder til pensjoner og stønader i 2025. a) Hvor mange prosent er det? b) Norge hadde omtrent 5,6 millioner innbyggere. Hvor mye ble brukt til sammen per innbygger?", svar: "a) 1049 : 2692 ≈ 39 prosent. b) 2692 milliarder : 5,6 millioner ≈ 481 000 kroner per innbygger. Det er et gjennomsnitt. Den som er syk eller går på skole, bruker mye mer enn andre det året." },
    { grad: 4, sp: "Folketrygden fikk støtte fra alle partiene i 1966. Finn to grunner til at partier som ellers var uenige, kunne samles om den. Tror du det samme kunne skje i dag? Begrunn.", svar: "Grunner: Den var universell, så alle velgere fikk noe. Økonomien vokste, så ingen måtte miste noe for at andre skulle få. Begge sider hadde vært med på planene. I dag kan det være vanskeligere fordi veksten er lavere og ordninger må endres eller kuttes, men partiene har også i nyere tid laget brede forlik, for eksempel om pensjon." },
    { grad: 5, sp: "Velg én av utfordringene for velferdsstaten. Lag to forslag til løsning som bygger på ulike politiske syn. Forklar hvem som tjener og taper på hvert forslag, og hva som måtte være sant for at det skulle virke.", svar: "Eksempel, mangel på helsepersonell: 1. Høyere lønn og flere studieplasser, betalt med skatt. De ansatte og pasientene tjener, skattebetalerne betaler, og det virker bare hvis flere faktisk vil ta utdanningen. 2. Mer bruk av private og ny teknologi. Den som kan velge, tjener, og det kan gå fortere, men de som ikke klarer å bruke teknologien, kan tape. Det virker bare hvis kvaliteten blir kontrollert. Svaret skal gjøre begge forslagene rimelige." }
  ] },
  /* ---------- 4C ---------- */
  { navn: "Fisken, fossen og oljen", ferd: ["sf9-ressurser"], km: "KM14702 KM14708", antall: [1, 1, 1, 1, 1], inn: [
    `Vinteren 1956 var silda så tjukk i sjøen at folk sa man kunne gå på den. Norske båter dro opp 12,3 millioner hektoliter det året, mer enn noen gang før eller siden. Peder Nyborgs sønn Sverre kjøpte ny båt med lån. Han fikk ekkolodd, så han kunne *se* fisken, og etter hvert en kraftblokk som dro inn nøter ingen kunne ha løftet for hånd.

    I 1970 var silda borte. Båten lå til kai i Ternvik og rustet. Banken eide den.

    Silda hadde ikke flyttet. Vi hadde spist den opp, og laget resten til fôr og olje.`,
    `### Tre rikdommer, tre historier
    En **naturressurs** er noe i naturen mennesker kan bruke. Noen er **fornybare**: De kommer igjen hvis vi lar dem være i fred lenge nok. Andre er **ikke-fornybare**: De blir brukt opp. Men det er ikke naturen alene som avgjør om en ressurs gjør et land rikt. Det spørs hvem som eier den, og hvilke regler som gjelder.`,
    { tab: [["", "Teknologi", "Spørsmålet det skapte"], ["Fisk", "Motor, ekkolodd, kraftblokk", "Hvem får fiske, og hvor mye?"], ["Fosser", "Turbiner, kraftlinjer, kunstgjødsel", "Hvem eier vannet?"], ["Olje og gass", "Rigger, undervannsutstyr", "Hvem skal få pengene, og når?"]], t: "Ny teknologi gir nye muligheter først og regler etterpå. Tiden imellom kan bli dyr." },
    `### Fossen: tenk på om hundre år
    I 1905 stiftet Sam Eyde selskapet Norsk Hydro. Med strøm fra fossene kunne man lage kunstgjødsel av luft. På Rjukan lå det noen få gårder da arbeidet begynte. På noen år ble det en by med over 8000 mennesker. Strømmen kom med lange dager, trange boliger og streiker, og med skoler, lys og lønn.

    Utenlandske selskaper kjøpte fosser over hele landet. Politikerne ble urolige. Skulle Norge bli selvstendig fra Sverige og så bli eid fra Paris og London? **Konsesjonslovene** fra 1909 og 1917 sa at den som ville bygge ut, måtte ha tillatelse. Private utbyggere måtte dessuten gi kraftverket gratis tilbake til staten etter noen tiår. Det kalles **hjemfall**.

    De som vedtok det, visste at de aldri selv kom til å få se kraftverkene bli statens. Det er grunnen til at det meste av vannkraften er offentlig eid i dag.`,
    `### Oljen: samme idé en gang til
    25. oktober 1969 traff boreriggen «Ocean Viking» det som viste seg å være verdens største oljefelt til havs, **Ekofisk**. Selskapene hadde boret over 30 brønner uten hell og var i ferd med å gi seg.

    Stortinget hadde fosselovene i bakhodet. Staten eier oljen. Selskapene får tillatelse til å lete, og de betaler høy skatt. I 1972 kom det statlige selskapet Statoil, som nå heter Equinor. I 1990 vedtok Stortinget å lage et fond, og i 1996 ble de første pengene satt inn.`,
    { f: F.utvikling([[1975, 11], [1980, 28], [1990, 95], [2000, 181], [2010, 104], [2020, 98]], { navn: "Oljeproduksjon", b: 560, h: 240 }), t: "Norsk oljeproduksjon i millioner kubikkmeter per år. Punktene er enkeltår, så linjen mellom dem er forenklet. Oljen nådde toppen omkring 2000. Etter det har gassen betydd mer." },
    { eks: "Oljefondet var på 22 014 milliarder kroner ved utgangen av september 2026. Hvor mye er det per innbygger, og hvorfor kan vi ikke bare dele det ut?", los: ["*Regn:* 22 014 milliarder : 5,6 millioner ≈ 3,9 millioner kroner per innbygger.", "*Hvorfor ikke dele ut?* Hvis alle fikk nær fire millioner på konto samtidig, ville alle kjøpe hus, biler og håndverkere på en gang. Det blir ikke flere snekkere av det. Prisene ville stige, og pengene ble mindre verdt.", "*Rettferdighet:* Oljen ble til over millioner av år. Fondet skal også tilhøre dem som ikke er født.", "*Regelen:* Etter **handlingsregelen** fra 2001 skal staten over tid bare bruke omtrent det fondet er ventet å tjene, nå regnet til 3 prosent i året.", "*Uenigheten:* Noen vil bruke mer nå, til skole, forsvar eller bistand. Andre vil bruke mindre. Mange er også uenige om hva fondet bør eie."] },
    `### Det oljen kostet
    Et regnskap har to sider. 27. mars 1980 veltet boligplattformen «Alexander L. Kielland» i en storm, og 123 mennesker døde. Dykkere som bygde rørledninger på stort dyp, fikk skader myndighetene lenge ikke ville høre om. Og når olje og gass blir brent, slipper det ut klimagasser. I 10. klasse skal du arbeide mer med hva det betyr for framtiden.

    Mange land med olje er blitt fattigere, mer urettferdige eller mer krigerske av den. Norge hadde fungerende domstoler, aviser og valg *før* oljen kom. Rekkefølgen kan ha vært det viktigste.`,
    { tenk: "Silda kom tilbake i 1990-årene, etter strenge regler. Hva var forskjellen på fiskerne i 1965 og politikerne som laget konsesjonslovene i 1909? Var fiskerne dummere?", svar: "Nei. Hver fisker tenkte fornuftig for seg selv: Lar jeg fisken være, tar bare de andre den. Uten felles regler lønte det seg for hver enkelt å fiske mer, selv om alle tapte på det til sammen. Politikerne i 1909 kunne lage regler som gjaldt for alle. Da sildereglene kom, virket de av samme grunn." },
    { snakk: "Hvilken ressurs har stedet du bor levd av? Finnes den ennå? Hvem eier den?" }
  ], oppg: [
    { grad: 1, sp: "Fornybar eller ikke-fornybar? a) sild b) olje c) vannkraft d) skog e) gass", svar: "a) fornybar, hvis bestanden får bygge seg opp b) ikke-fornybar c) fornybar d) fornybar, hvis det blir plantet eller vokser opp ny e) ikke-fornybar" },
    { grad: 2, sp: "Forklar *hjemfall* til en som er tolv år. Hvem tapte på ordningen på kort sikt, og hvem tjente på den på lang sikt?", svar: "Et selskap fikk lov til å bygge kraftverk i en foss og tjene på det i for eksempel 60 år. Så måtte det gi alt sammen til staten uten betaling. Selskapet tapte noe, og kanskje ble det bygd litt færre kraftverk. Innbyggerne senere tjente, for inntektene fra strømmen gikk til fellesskapet." },
    { grad: 3, sp: "Bruk grafen over oljeproduksjonen. a) Omtrent hvor mange ganger så stor var produksjonen i 2000 som i 1980? b) Hvor stor var nedgangen fra 2000 til 2020 i prosent? c) Hvorfor kan man ikke lese av grafen hva produksjonen var i 1995?", svar: "a) 181 : 28 ≈ 6,5 ganger. b) (181 − 98) : 181 ≈ 46 prosent. c) Det er bare punkter for enkelte år. Linjen mellom 1990 og 2000 er trukket rett, men produksjonen kan ha gått opp og ned imellom." },
    { grad: 4, sp: "Sammenlign konsesjonslovene for fosser med reglene for oljen. Hva er likt? Finn også én viktig forskjell på selve ressursene, og forklar hva den betyr.", svar: "Likt: Man må ha tillatelse, fellesskapet eier eller får verdiene til slutt, og utenlandske selskaper får være med på bestemte vilkår. Forskjell: Vannet renner hvert år, men oljen tar slutt. Derfor kan inntekter fra fossen brukes når de kommer, mens oljeinntekter bør spares eller gjøres om til noe som varer." },
    { grad: 5, sp: "Stortinget skal bestemme om det skal letes etter olje i et nytt område nær gyteplassene til torsken. Skriv et råd på 150 ord. Vis hvem som har interesser i saken, hva som kan regnes i penger, og hva som ikke kan det.", svar: "Et godt svar nevner flere interesser: arbeidsplasser og skatteinntekter, fiskere, reiseliv, klima, lokalsamfunn og framtidige innbyggere. Inntekter, lønn og fangst kan regnes i penger. Verdien av urørt natur og faren for en ulykke er vanskeligere å tallfeste. Rådet kan være ja, nei eller ja med vilkår, men skal si hva som veide tyngst, og hva som kunne ha endret konklusjonen." }
  ] },
  /* ---------- 4D ---------- */
  { navn: "Når to gode ting krasjer", km: "KM14708 KM14703 KM14714", inn: [
    `I oktober 1979 satte en gruppe unge samer opp en lavvo foran Stortinget. De spiste ikke. På den andre siden av gata satt politikere som mente at de gjorde noe bra: De skulle skaffe strøm til Finnmark.

    I februar 2023 satt en gruppe unge samer på gulvet i et departement i Oslo. Utenfor lå det politikere på nettet og forklarte at de gjorde noe bra: De skaffet ren strøm til Trøndelag.

    Det gikk 44 år mellom de to aksjonene. Hvorfor var det så vanskelig å se at det var den samme saken?`,
    `### Tre dimensjoner
    I 1987 la en FN-kommisjon ledet av Gro Harlem Brundtland fram rapporten «Vår felles framtid». Den gjorde et ord kjent over hele verden. **Bærekraftig utvikling** er en utvikling som dekker behovene til dem som lever nå, uten å ødelegge mulighetene for dem som kommer etter.

    Det er vanlig å dele bærekraft i tre **dimensjoner**: miljø, økonomi og samfunn.`,
    { f: tre(), t: "Noe er bærekraftig først når det holder i alle tre sirklene. Mange kaller en løsning bærekraftig når den bare er god i én.", side: true },
    `Dimensjonene påvirker hverandre. Fisker vi for mye (miljø), mister folk jobben (økonomi), og bygda tømmes (samfunn). Er folk fattige (økonomi), hogger de kanskje den siste skogen for å overleve (miljø). Har folk ingen rettigheter (samfunn), kan andre legge giftig avfall der de bor (miljø).

    I 2015 ble FN-landene enige om 17 **bærekraftsmål** som skal nås innen 2030. De dekker alle tre sirklene. Problemet er at målene kan komme i veien for hverandre.`,
    `### Alta
    Planen fra 1968 var å demme opp Alta-Kautokeinoelva. Den første utgaven ville ha satt hele den samiske bygda Máze under vann. Bygda ble vernet i 1973, men elva skulle fortsatt bygges ut. Både Alta og Kautokeino kommuner sa nei. Reindrift, laks og natur sto mot strøm og arbeidsplasser.

    Sommeren 1979 satte folk seg foran gravemaskinene. Å bryte en lov åpent og uten vold, og ta straffen for det, kalles **sivil ulydighet**. I januar 1981 bar flere hundre politifolk demonstrantene bort. Demningen sto ferdig i 1987.`,
    `### Fosen
    I 2010 fikk to vindkraftverk på Fosen-halvøya i Trøndelag tillatelse. De bygde 151 turbiner på fjell der sørsamiske familier har vinterbeite for reinen. Familiene klaget og gikk til retten. Turbinene ble bygd mens saken gikk.

    I oktober 2021 sa Høyesterett enstemmig at tillatelsen var ugyldig. Dommerne viste til artikkel 27 i FNs konvensjon om sivile og politiske rettigheter fra 1966. Den sier at minoriteter ikke skal nektes å utøve kulturen sin, og reindrift *er* kultur. Turbinene fortsatte å gå. Etter 500 dager uten endring aksjonerte ungdommer i Oslo. I 2023 og 2024 kom partene til enighet: Familiene fikk erstatning, nye beiter som staten skal skaffe, og en mulighet til å si nei når tillatelsen går ut.`,
    { tab: [["", "Alta", "Fosen"], ["Hva?", "Demning i lakseelv", "Vindturbiner på vinterbeite"], ["Miljø", "Fornybar strøm, men ødelagt elv", "Fornybar strøm, men ødelagt fjell"], ["Rettigheter", "Nesten ikke nevnt i loven", "Høyesterett: krenket"], ["Utfall", "Utbygd. Sametinget åpnet to år senere", "Utbygd. Avtale etter dommen"]], t: "Alt i radene er forenklet. Men én linje er annerledes, og det er den Alta-saken bidro til å endre." },
    { regel: "I et **dilemma** må du velge mellom hensyn som begge er gode. Da holder det ikke å vise at ditt eget er godt. Du må også vise hva du gjør med det andre.", navn: "Dilemma" },
    `### Hva kan gjøres?
    Et **tiltak** er noe man gjør for å løse et problem. De finnes på flere nivåer, og de virker på ulike måter:

    - **Internasjonalt:** avtaler om fiske, natur og rettigheter. Treffer alle, men tar lang tid.
    - **Stat og kommune:** lover, skatter, støtte og planer. En regel om at berørte skal høres *før* noen graver, er også et bærekraftstiltak.
    - **Bedrifter:** ting som kan repareres, mindre avfall, bedre lønn i fabrikkene som lager varene.
    - **Du og jeg:** kjøpe mindre, bruke lenger, dele, stemme og si fra. Det betyr mest når mange gjør det, eller når det endrer hva andre synes er vanlig.`,
    { eks: "Ternvik kommune vil sette opp en ferge på strøm. Kaia må bygges ut der Heggelunds slekt alltid har hatt laksefiske. Vurder forslaget i de tre dimensjonene.", los: ["*Miljø:* Mindre utslipp og støy enn dagens dieselferge. Men gytebekken ved kaia kan bli ødelagt.", "*Økonomi:* Strømmen er billigere enn diesel. Utbyggingen er dyr, og fisket gir litt inntekt.", "*Samfunn:* Alle får bedre transport. Men en kvensk familie mister et sted med historie, og de ble ikke spurt.", "*Tiltak som kan gjøre den bedre:* Flytt kaia 80 meter. Spør familien og biologene før tegningene er ferdige. Regn med det som ikke har prislapp.", "*Konklusjon:* Forslaget er godt i to sirkler og dårlig i den tredje. Det er i planleggingen det kan rettes, ikke etterpå. (Saken er laget for øving.)"] },
    { snakk: "Trenger landet mer strøm? De fleste partier sier ja. Skal den komme fra vind på land, vind til havs, kjernekraft, oppgraderte vannkraftverk, eller skal vi bruke mindre? Hver i gruppen tar én løsning og må først si hva som er *dårlig* med den." }
  ], oppg: [
    { grad: 1, sp: "Hvilken dimensjon hører hver setning hjemme i? a) Lønna er for lav til å leve av. b) Elva er forgiftet. c) Folk som bor der, får ikke være med på å bestemme.", svar: "a) økonomi (og samfunn) b) miljø c) samfunn" },
    { grad: 2, sp: "Forklar hvordan overfiske henger sammen med alle de tre dimensjonene. Lag en pilkjede.", svar: "For eksempel: for mye fiske → bestanden krymper (miljø) → båtene får ikke fangst og går konkurs (økonomi) → familier flytter, skolen legges ned (samfunn) → det blir færre til å kreve bedre regler → enda dårligere vern (miljø)." },
    { grad: 3, sp: "Velg et bærekraftstiltak på skolen din. Beskriv det i alle tre dimensjonene, og finn én bivirkning du må løse.", svar: "For eksempel byttedag for klær. Miljø: færre nye plagg. Økonomi: folk sparer penger. Samfunn: alle kan være med, uansett hva de har råd til. Bivirkning: Noen kan føle at det blir synlig hvem som trenger klærne. Løsning: Alle leverer på forhånd og får like mange kuponger." },
    { grad: 4, sp: "Høyesterett sa at tillatelsen på Fosen var ugyldig, men sa ikke hva som skulle skje med turbinene. Drøft: Burde de ha blitt revet? Ta med minst to argumenter for hver side, og et svar på det sterkeste argumentet mot ditt eget syn.", svar: "For riving: Et ugyldig vedtak bør få følger, ellers lønner det seg å bygge først og spørre etterpå. Reinen trenger beitet. Mot: Turbinene gir fornybar strøm, riving koster mye, og fjellet er alt skadet. Avtalene er godtatt av familiene. Et svar på motargumentet kan være: Selv om familiene har godtatt, var det etter mange år med press, og det er ikke det samme som et fritt valg. Eller: Når de som er rammet, er enige, bør ikke andre overprøve dem." },
    { grad: 5, sp: "Regjeringen vil ha en ny lov: «Alle store utbygginger skal ha en bærekraftsvurdering.» Lag selve skjemaet: seks spørsmål utbyggeren må svare på før noen får grave. Forklar hvorfor hvert spørsmål er med, og hvem som bør kontrollere svarene.", svar: "Gode spørsmål dekker alle dimensjonene og kommer tidlig nok. For eksempel: 1. Hvem bruker området i dag, også uten å eie det? 2. Når og hvordan ble de spurt? 3. Hva blir ødelagt som ikke kan lages på nytt? 4. Hvem tjener, og hvem betaler? 5. Hvilke to andre løsninger er vurdert? 6. Hva skal skje med anlegget om 30 år? Kontrollen bør gjøres av noen som ikke tjener på utbyggingen." }
  ] }
  ],
  sam: ["Verdenserklæringen fra 1948 er et løfte. Konvensjoner binder statene, og noen av dem er blitt norsk lov.", "Internasjonale avtaler gir folk noe å vise til når de krever likestilling og vern.", "Velferdsstaten ble bygd i steg fra 1911. Folketrygden kom i 1967, før oljen ble funnet.", "Det blir flere eldre per person i yrkesaktiv alder. Partiene er uenige om hvordan det skal løses.", "Regler om eierskap gjorde at fossekraft og olje kom fellesskapet til gode. Uten felles regler forsvant silda.", "Bærekraft har tre dimensjoner: miljø, økonomi og samfunn. Alta og Fosen viser at gode formål kan krenke andres rettigheter."],
  samf: H.sjekkliste("Når gode hensyn står mot hverandre", ["Hvem har noe å vinne, og hvem har noe å tape?", "Er de som blir rammet, spurt før det er bestemt?", "Holder løsningen i alle tre dimensjonene?", "Kan skaden rettes opp igjen?", "Hva sier det sterkeste argumentet mot deg?"])
}
]];
}
