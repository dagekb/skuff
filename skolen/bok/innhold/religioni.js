/* Religion og etikk VG3, kapittel 9: Etikk. Hode og tegnehjelpere står i religion.js.
   KI og mammografi: MASAI (Lancet Oncology 2023, Lancet 2026). Fosen: HR-2021-1975-S. */
{
const K = BOKER["religion"].K, { I, LYS, FA, st, re, ci, te, tl, pil } = K;
// Fem par briller på samme sak
const briller = () => { const R = [["Plikt", "Hvilken regel kunne gjelde for alle?", "Et løfte er et løfte. Er taushet også løgn?", "bla"], ["Konsekvens", "Hva fører det til, for alle?", "Geir får skylden. Linh kan miste jobben.", "oransje"], ["Dyd", "Hva slags menneske blir jeg?", "Trofast? Ærlig? Feig?", "gronn"], ["Nærhet", "Hva trenger den som står foran meg?", "Linh gråt. Men Geir har også et ansikt.", "rosa"], ["Diskurs", "Hva kunne alle berørte godta?", "Linh bør være i rommet.", "lilla"]];
  return F.svg(640, 408, R.map(([n, sp, sv, f], i) => { const y = 4 + i * 80, g = LYS[f] || LYS.gul; return re(2, y, 636, 74, "#fffdf8", 8, 2, FA[f] || FA.brun) + ci(42, y + 36, 21, g, 3.2) + ci(96, y + 36, 21, g, 3.2) + st(`M63 ${y + 33}q6 -7 12 0M21 ${y + 32}L8 ${y + 22}M117 ${y + 32}L130 ${y + 22}`, "none", 3.2) + st(`M32 ${y + 30}l9 -7M86 ${y + 30}l9 -7`, "none", 2.4, "#fff") + te(146, y + 24, n, { s: 18.5, a: "start", v: 800 }) + te(626, y + 24, sp, { s: 17, a: "end", v: 500, f: "#4d4a55" }) + st(`M146 ${y + 34}H626`, "none", 1.2, "#b9ae96") + te(146, y + 58, sv, { s: 18, a: "start", v: 600 }); }).join(""), { alt: "Fem par briller med hvert sitt spørsmål. " + R.map(r => `${r[0]}: ${r[1]} ${r[2]}`).join(" "), maks: 640 }); };
// Fra råd til tvang: en skala med fem trinn
const skala = () => { const L = [["Råd", "«Tenk på", "det, da.»", "#d6ead8"], ["Ønske", "«Vi hadde", "blitt glade.»", "#e6edc2"], ["Press", "«Du gjør", "mor syk.»", "#fbe6ae"], ["Trussel", "«Da er du", "ikke vår.»", "#f8c9a0"], ["Tvang", "Du har ikke", "lenger et valg", "#efa79c"]];
  return F.svg(640, 214, L.map(([n, a, b, f], i) => { const x = 4 + i * 128, h = 74 + i * 14, y = 172 - h; return re(x, y, 120, h, f, 6, 2.2) + te(x + 60, y + 26, n, { s: 19, v: 800 }) + te(x + 60, y + 48, a, { s: 17, v: 500 }) + te(x + 60, y + 67, b, { s: 17, v: 500 }); }).join("") + st("M6 186H628", "none", 3) + st("M620 180l9 6l-9 6", "none", 3) + te(6, 208, "et nei er gratis", { s: 17.5, a: "start" }) + te(632, 208, "et nei er farlig", { s: 17.5, a: "end" }), { alt: "Fem trinn som blir høyere: råd, ønske, press, trussel, tvang. Under går en pil fra «et nei er gratis» til «et nei er farlig».", maks: 640 }); };
// Mulig, lovlig og rett som tre sirkler
const sirkler = () => F.svg(640, 336, `<g fill-opacity=".62" stroke="${I}" stroke-width="2.4"><circle cx="246" cy="122" r="112" fill="${LYS.bla}"/><circle cx="394" cy="122" r="112" fill="${LYS.gul}"/><circle cx="320" cy="222" r="112" fill="${LYS.gronn}"/></g>` + te(196, 84, "Mulig", { s: 21, v: 800 }) + te(444, 84, "Lovlig", { s: 21, v: 800 }) + te(320, 306, "Rett", { s: 21, v: 800 }) +
  [[190, 118, "1"], [450, 118, "2"], [320, 76, "3"], [320, 272, "4"], [320, 158, "5"]].map(([x, y, n]) => ci(x, y, 15, "#fffdf8", 2) + te(x, y + 6, n, { s: 17.5, v: 800 })).join(""), { alt: "Tre sirkler som overlapper: mulig, lovlig og rett. 1 står bare i mulig, 2 bare i lovlig, 3 i mulig og lovlig, 4 bare i rett, og 5 der alle tre møtes.", maks: 520 });
// Hvem teller? Ringer som blir større
const ringer = () => { const R = [["Hele økosystemet", "økosentrisme", 312, LYS.bla], ["Alt som lever", "biosentrisme", 244, LYS.gronn], ["Alle som kan lide", "patosentrisme", 176, LYS.gul], ["Mennesket", "antroposentrisme", 108, LYS.oransje]];
  return F.svg(640, 326, R.map(([n, o, r, f]) => `<path d="M${320 - r} 322a${r} ${r} 0 0 1 ${2 * r} 0Z" fill="${f}" stroke="${I}" stroke-width="2.4"/>`).join("") + R.map(([n, o, r], i) => te(320, 322 - r + (i === 3 ? 48 : 36), n, { s: 18, v: 800 }) + te(320, 322 - r + (i === 3 ? 71 : 57), o, { s: 17, v: 500 })).join(""), { alt: "Fire halvsirkler utenpå hverandre. Innerst: Mennesket, antroposentrisme. Så: Alle som kan lide, patosentrisme. Så: Alt som lever, biosentrisme. Ytterst: Hele økosystemet, økosentrisme.", maks: 600 }); };

BOKER["religion"].mer = [...(BOKER["religion"].mer || []), () => [
/* ==================== 9 ETIKK ==================== */
{
  navn: "Etikk",
  f: K.blad(9, "27. oktober", 6, 5, ["Verdens miljødag"], K.bilder.etikk(), "Sommermorgen over fjorden i Holmvær med måker og blomster på bakken."),
  laer: ["Bruke fem etiske modeller på samme sak, og si hva hver av dem ikke ser", "Drøfte dilemmaer om løfter, samtykke, identitet og kommunikasjon på nett", "Vurdere ny teknologi ut fra menneskeverd og ansvar", "Gjøre rede for ulike syn på om naturen har egenverdi"],
  inn: [
    `Mandag klokka fire om morgenen begynte Linh å gråte over en bolledeig. Det var hun som hadde tatt bildet gjennom vinduet. Hun syntes det så fint ut med alle kortene i lyset. Hun sendte det til én venninne og skrev: *se så fint de jobber*. Venninnen har en bror. Broren kjenner en i avisa.

    «Du må ikke si det til noen,» sa hun. Yusuf lovet det.

    Tirsdag kveld åpner Ragnhild møtet. «Den som låste sist, glemte å trekke for gardinen,» sier hun. Hun ser ikke på Geir. Alle vet at det var Geir som låste sist.

    Geir blir rød. «Det var ikke jeg som sendte noe,» sier han.

    «Nei, nei,» sier Ragnhild, på den måten som betyr ja.

    Yusuf ser ned i bordet. Han har gitt et løfte.`
  ],
  del: [
  /* ---------- 9A ---------- */
  { navn: "Fem briller", ferd: ["re-modeller"], km: "KM1912 KM1908", antall: [1, 1, 1, 1, 0], inn: [
    `**Moral** er det folk mener og gjør når det gjelder rett og galt. **Etikk** er å tenke systematisk over det. Et **etisk dilemma** er et valg der minst to verdier står mot hverandre, og der alle svar koster noe. Når det bare er *vanskelig* å gjøre det du vet er rett, er det en fristelse og ikke et dilemma.

    Yusuf står i et dilemma. Løftet til Linh drar den ene veien, og Geirs gode navn drar den andre. En etisk modell løser det ikke for ham. Den er et par briller som gjør noe skarpt og noe annet uskarpt.`,
    { f: briller(), t: "Den samme saken gjennom fem par briller." },
    `### Plikt
    Immanuel **Kant** (1724–1804) mente at følgene ikke avgjør om noe er rett. Vi rår ikke over dem. Det avgjørende er om du kunne ville at regelen din skulle gjelde for alle. Dette er **det kategoriske imperativ**. Et løfte som bare gjelder når det passer, er ikke noe løfte. Men kan Yusuf ville at *alle* tier når en uskyldig får skylden? Kant sa også at et menneske aldri må behandles *bare* som et middel. Akkurat nå er Geir middelet som gjør at Linh slipper unna.

    ### Konsekvens
    Jeremy **Bentham** og John Stuart **Mill** spurte hva som gir mest lykke for flest. Det kalles **utilitarisme**. Yusuf må regne: En lærling kan miste motet. Et utvalg kan miste tilliten til hverandre tre uker før fristen. Handlingsutilitaristen regner på denne ene saken. Regelutilitaristen spør hvilken *regel* om løfter som gir best følger over tid.

    ### Dyd
    **Aristoteles** ville ikke spurt hva Yusuf skal gjøre, men hvem han holder på å bli. En **dyd** er en god egenskap som må øves opp, som å bake. Den ligger ofte på *den gylne middelvei*. Mellom sladrehanken og feigingen finnes det en som er både trofast og ærlig. Også Konfutse tenkte slik, og vi møter ham i kapittel 11.

    ### Nærhet
    Den danske teologen Knud Ejler **Løgstrup** skrev i 1956 at vi aldri har med et annet menneske å gjøre uten å holde noe av livet deres i hånden. Emmanuel **Levinas** mente at den andres *ansikt* krever noe av oss før vi rekker å tenke. Yusuf så Linh gråte. Han ser også Geir, rød i kinnene, rett over bordet.

    ### Diskurs
    Jürgen **Habermas** (1929–2026) mente at en norm er gyldig når alle som berøres, kunne ha godtatt den i en fri samtale. Ingen presses, og det beste argumentet teller. Etter dette synet er det noe galt med hele situasjonen: Den det gjelder, er ikke til stede.

    ### Hvor brillene svikter`,
    { tab: [["Modell", "Får fram", "Mister"], ["Plikt", "rettigheter og verdighet", "hva du gjør når to plikter krasjer"], ["Konsekvens", "alle som berøres", "den ene som ofres for de mange"], ["Dyd", "karakter over tid", "et klart svar i kveld"], ["Nærhet", "det konkrete mennesket", "dem du aldri møter"], ["Diskurs", "at alle må høres", "dem som ikke kan snakke for seg"]], t: "En god drøfting bruker minst to modeller og sier hva hver av dem ikke ser." },
    { eks: "I kapittel 4 innrømmet Ragnhild at regelen «én linje i hver måned» hadde stengt noen ute. Hun hadde ikke ment det. Var det galt av henne? Bruk to modeller.", los: ["*Plikt (sinnelag):* Hun ville behandle alle likt. Viljen var god, og for Kant er det viljen som gjør en handling god. Men plikten til å behandle folk som mål krever også at man *spør* hvem regelen gjelder for.", "*Konsekvens:* Resultatet var at muslimer, jøder og buddhister ble utelatt. At ingen mente det, gjør ikke lista lengre.", "*Uenigheten:* Den første spør om *skyld*. Den andre spør om *skade*.", "*Vurdering:* Hun hadde liten skyld og et stort ansvar, for hun ledet møtet. Da hun oppdaget det og endret regelen, tok hun ansvaret. Mange tror at man må velge mellom å være skyldig og å gå fri. Man kan ha ansvar uten å være skurk."] },
    { feil: "Mange tror at etisk relativisme er det samme som å være tolerant.", rett: "**Relativisme** sier at rett og galt *avhenger av* kultur eller person, så ingen kan ta feil. Toleranse er å mene at noe *er* galt og likevel la være å stanse det. Den som er relativist, kan ikke si at andre *bør* være tolerante. Da har han jo en regel for alle." }
  ], oppg: [
    { grad: 2, sp: "Dilemma eller fristelse? a) Å si til læreren at bestevennen din skriver av. b) Å skrive av selv. c) Å dra på konsert når bestefar har bursdag. Begrunn.", svar: "a) Dilemma: lojalitet mot rettferdighet. b) Fristelse: Det rette er klart. c) Ofte en fristelse, men det kan bli et dilemma hvis du har lovet noen andre noe viktig. Grensen er ikke alltid tydelig, og begrunnelsen teller." },
    { grad: 3, sp: "Hvilken modell ligger under hvert råd til Yusuf? a) «Tenk på hvor mye bråk det blir.» b) «Du ga henne ditt ord.» c) «Hva ville faren din ha gjort?» d) «Få Linh hit, så snakker vi om det.»", svar: "a) Konsekvens. b) Plikt. c) Dyd, der vi lærer av forbilder. (Man kan også høre plikt i det.) d) Diskurs. Nærhet mangler: «Se på Geir.»" },
    { grad: 4, sp: "Lag et dilemma der pliktetikeren og konsekvensetikeren kommer til *samme* svar med ulik begrunnelse, og et der de er uenige.", svar: "Samme: En lege bør fortelle pasienten sannheten. Plikt: Hun har rett til å vite. Konsekvens: Tilliten til leger ryker ellers. Uenige: Å lyve til en som vil skade vennen din, om hvor vennen er. Kant skrev faktisk at også den løgnen er gal. Konsekvensetikeren lyver uten å blunke. Mange mener at eksemplet sier mer om grensen for Kant enn om løgn. Andre forsvarer ham med at man kan *la være å svare*." },
    { grad: 5, sp: "«Det finnes ingen riktig modell, så da er etikk bare smak.» Svar på påstanden.", svar: "Av at det finnes flere briller, følger det ikke at alt er synlig i dem. Alle fem modellene sier at det er galt å pine noen for moro skyld, og det er ikke smak. Uenigheten gjelder de vanskelige sakene. Vi kan dessuten vise at noen begrunnelser er dårligere enn andre: De bygger på feil fakta, motsier seg selv eller glemmer noen som berøres. Slik er det også i historie og jus, uten at vi kaller det smak. Innvending: Kanskje er grunnverdiene til sist noe vi velger. Et godt svar innrømmer det og viser at det likevel er mye å diskutere før man kommer dit." }
  ] },
  /* ---------- 9B ---------- */
  { navn: "Bare til én", ferd: ["re-etikk"], km: "KM1912", antall: [1, 1, 1, 1, 0], inn: [
    `Yusuf går ut på gangen og ringer. «Jeg har ikke sagt noe,» sier han. «Men Geir sitter her inne og får skylden. Du har til kvart på åtte. Etterpå vet jeg ikke hva jeg gjør.»

    Han bryter ikke løftet. Han gir det tilbake til henne.

    Åtte minutter senere står Linh i døra med mel på jakka. Hun sier det i ett pust. Det blir helt stille, og så reiser Ragnhild seg. Hun går ikke til Linh, men til Geir. «Unnskyld,» sier hun. «Jeg skulle ha spurt.»

    ### Det Linh ikke visste at hun gjorde
    Hun sendte bildet til *én*. Nesten all skade på nett begynner slik. **Integritet** er retten til å ha grenser for kropp, tanker og privatliv, og et utkast er en tanke som ikke er ferdig. Ingen ved bordet hadde sagt ja til å bli lest over skulderen.

    Et **samtykke** er et ja som er

    - *frivillig*, uten press
    - *informert*, slik at man vet hva man sier ja til
    - *bestemt*, slik at det gjelder dette og ikke alt annet
    - *mulig å trekke tilbake*

    Det gjelder bilder. Det gjelder også kropp og sex. Et ja som er presset fram, er ikke noe ja, og taushet er heller ikke det. Overgrep er alltid ansvaret til den som begår det. Hvis noe har skjedd med deg, eller hvis noen deler bilder av deg, er det hjelp å få hos Alarmtelefonen 116 111, på ung.no og hos helsesykepleieren.

    ### Når ansiktet mangler
    Levinas skrev lenge før det fantes mobiler. Likevel har han kanskje den beste forklaringen på hvorfor folk er verre på nett: Du ser ikke hva du gjør. Den andre blir et navn og et lite rundt bilde. «Jeg tuller bare» forteller noe om *hensikten* din. Den andre lever med *virkningen*.

    ### Hvem eier historien din?
    **Anerkjennelse** er å bli sett som den man er, og som likeverdig. Den kan svikte på to måter. Noen blir ikke sett. Andre blir bare sett som én ting: *hun muslimen*, *han i rullestolen*. Å fortelle andre at noen er skeiv, syk eller har skiftet tro, uten at de har sagt ja, tar fra dem retten til å fortelle selv. Det gjelder også når det er vennlig ment.

    ### Fra råd til tvang
    Tharsini har sittet og tenkt på noe annet. «Foreldrene mine har funnet en ingeniør til meg,» sier hun. «I Toronto. Den tredje i år.»

    Ingen vet helt hva de skal si.

    «Dere kan slappe av,» sier hun. «Jeg har sagt nei til alle. Mamma sukket. Så spiste vi.»

    At familien foreslår noen, er vanlig i mange kulturer, og mange er glade for hjelpen. Tvangsekteskap er forbudt i Norge og blir fordømt i alle de store religionene. Det vanskelige ligger mellom de to. Spørsmålet er hva et nei koster.`,
    { f: skala(), t: "Skillet mellom omsorg og tvang går ikke ved hva foreldrene ønsker, men ved hva som skjer når du sier nei." },
    `Her står to verdier mot hverandre: **autonomi**, retten til å bestemme over eget liv, og **lojalitet** mot dem man hører til. I noen kulturer veier den ene tyngst, i andre den andre, og i alle kulturer finnes det folk som er uenige om det ved middagsbordet. Å bestemme over noen «for deres eget beste» kalles **paternalisme**. Foreldre må gjøre det med småbarn. Spørsmålet er når de skal slutte.

    Blir du presset, truet eller redd, kan du ringe det nasjonale tilbudet mot negativ sosial kontroll, tvangsekteskap og æresrelatert vold, snakke med en minoritetsrådgiver på skolen eller ringe 116 111.`,
    { eks: "En kamerat sier: «Lov at du ikke sier det til noen, men jeg orker ikke mer. Noen ganger vil jeg bare bli borte.» Du har lovet. Hva nå?", los: ["*Er det et dilemma?* Det kjennes slik ut: løftet mot omsorgen. Men løftet ble gitt før du visste hva det gjaldt. Samtykket ditt var ikke *informert*.", "*Plikt:* Å verne liv går foran å holde på en hemmelighet. Også Kant kunne vanskelig ha ønsket seg en lov om å tie da.", "*Konsekvens:* Tier du og det går galt, kan det ikke rettes opp. Sier du fra, kan han bli sint. Sinne går over.", "*Nærhet:* Han fortalte det til *deg*. Det kan godt være at han ber om at noen gjør noe.", "*Hva gjør du?* Alle modellene peker samme vei. Si: «Jeg kan ikke holde dette for meg selv, men jeg går ikke fra deg.» Gå sammen til en voksen. Mental Helse 116 123 og Alarmtelefonen 116 111 svarer hele døgnet, og er det fare for liv, ringer dere 113. Dette skal du aldri bære alene."] },
    `Noen ganger er det også en juridisk plikt. Leger, prester og helsesykepleiere har **taushetsplikt**. Men alle i Norge har en **avvergeplikt**: Er det sikkert eller mest sannsynlig at noen kommer til å bli utsatt for alvorlig vold eller overgrep, må du prøve å hindre det. Da går avvergeplikten foran taushetsplikten.

    Linh får ingen straff. Hun får den sjette stolen resten av kvelden. Å si noe høyt når det koster, kalles **moralsk mot**, og det kan man vise også når det er man selv som har gjort feil.`,
    { tenk: "Gjorde Yusuf det rette?", svar: "Han holdt løftet og unngikk samtidig at Geir ble sittende med skylden. Men han satte Linh under press med en frist, og man kan spørre hvor frivillig det var. Kanskje burde han ha spurt mer *før* han lovet noe: «Jeg vil høre på deg, men jeg kan ikke love å tie før jeg vet hva det er.» Det er en god setning å kunne utenat." }
  ], oppg: [
    { grad: 2, sp: "Hvilket krav til samtykke mangler? a) «Du sa ja til bildet i fjor, så jeg la det ut igjen.» b) «Hun sa ja etter at jeg hadde spurt sju ganger.» c) «Han visste ikke at det ble filmet.»", svar: "a) Bestemt, og muligheten for å trekke det tilbake. b) Frivillig. c) Informert. Her finnes det ikke noe samtykke i det hele tatt." },
    { grad: 3, sp: "Skriv tre setninger om samme sak, der den ene er råd, den andre press og den tredje trussel. Saken: En sønn vil bli frisør. Familien vil at han skal bli ingeniør.", svar: "For eksempel: «Jeg tror du ville ha trivdes med ingeniørfag, og jeg betaler gjerne for bøkene uansett.» (råd) «Bestemor sover ikke om natta på grunn av dette.» (press) «Velger du det, er du ikke velkommen til jul.» (trussel) Skillet er hva som skjer etter et nei." },
    { grad: 4, sp: "En influenser skriver åpent om brorens sykdom «for å hjelpe andre». Broren er 14 år. Drøft med minst to modeller.", svar: "Konsekvens: Åpenhet kan hjelpe mange, og det må tas på alvor. Men broren kan få merkelappen på seg i årevis, og innlegget kan ikke hentes tilbake. Plikt: Han blir et middel for andres nytte og for søsterens følgere. Diskurs: Den det gjelder, må få være med å bestemme, og en 14-åring som blir spurt av storesøsteren, er ikke uten videre fri til å si nei. Mulig løsning: skrive anonymt, vente til han er voksen, eller la ham skrive det selv. Hensikten er god, men gjør ikke historien hennes." },
    { grad: 5, sp: "«Alle kulturer har sin moral, så vi i Norge kan ikke kritisere tvangsekteskap.» Drøft påstanden så grundig du kan.", svar: "Det beste i påstanden: Makten har ofte kritisert andres familieliv for å føle seg bedre (tenk på fornorskingen), og vi ser dårlig våre egne skikker. Innvendinger: 1) «Kulturen» er ikke enig med seg selv. De som blir tvunget, er også en del av den, og mange kjemper imot innenfra. Relativisten tar derfor parti for dem med makt. 2) Alle de store religionene har stemmer mot tvang, så kritikken kan være intern. 3) Menneskerettighetene (artikkel 16 i Verdenserklæringen) krever fritt samtykke. 4) Relativismen kan ikke begrunne at vi *bør* la andre være i fred. Konklusjon: Vi kan kritisere *praksisen*, med samme målestokk som vi bruker på oss selv, og uten å gjøre en hel gruppe til de skyldige." }
  ] },
  /* ---------- 9C ---------- */
  { navn: "Tolv linjer på fire sekunder", ferd: ["re-teknologi"], km: "KM1913", antall: [1, 1, 1, 1, 0], inn: [
    `Kommunedirektøren har vært vennlig og hjelpsom. Han har bedt kommunens KI-assistent om å lage kalenderen. «Det tok fire sekunder,» skriver han til Ida. «Dere kan sikkert bare bruke denne.»`,
    { les: "Utdrag fra forslaget", tekst: "Jul (25. desember) er en tid for glede, fellesskap og refleksjon.\n\nId al-fitr (20. mars) er en tid for glede, fellesskap og refleksjon.\n\nHolocaustdagen (27. januar) minner oss om verdien av respekt.\n\nSamenes nasjonaldag (6. februar) feirer et rikt og levende mangfold.\n\nDiwali (8. november) er en tid for lys, glede og refleksjon.", av: "Laget for boka" },
    `Yusuf leser det to ganger. «Det er jo ikke noe galt med det,» sier han usikkert. «Den som feirer, nikker. Den som ikke feirer, kan si at det stemmer.»

    Prøv selv. Forslaget står gjennom de to første linjeprøvene. Hver setning passer for alle, og derfor kunne den ha stått hvor som helst. *773 jøder ble sendt fra Norge til leirene* passer bare 27. januar.

    Den tredje prøven stryker det på. Id al-fitr er 9. mars i 2027, og diwali er 28. eller 29. oktober. Maskinen har svart med datoene for 2026. «Hvem ringer vi for å klage?» sier Ragnhild.

    «Ingen,» sier Ida. «Det er litt av problemet.»

    ### Fordommer i dataene
    **Kunstig intelligens** (KI) lærer mønstre av det mennesker har gjort før. Har vi vært urettferdige, lærer den det også. Dette kalles **algoritmisk skjevhet**. Men skjevheten kan også være lagt inn av mennesker. I Nederland brukte skatteetaten et datasystem som pekte ut familier for mulig svindel med støtte til barnepass. Den som ikke var nederlandsk statsborger, fikk høyere risiko. Titusener ble uskyldig rammet, noen mistet hjemmet, og i januar 2021 gikk regjeringen av. Det nederlandske datatilsynet slo fast at bruken av nasjonalitet var diskriminering. Mange hadde stolt på at maskinen var nøytral.

    Men det har en pris å la være også. I en svensk studie med rundt 106 000 kvinner hjalp KI legene med å lese røntgenbilder av bryst. De fant minst like mye kreft som før, og en delrapport viste at legene fikk 44 prosent mindre å lese. I et land som mangler leger, er det liv det er snakk om.

    ### Tre sirkler
    I 2018 fortalte den kinesiske forskeren He Jiankui at han hadde endret arvestoffet til to tvillingjenter før de ble født. Slik **genredigering** kan gå i arv til barna deres. Han ble dømt til tre års fengsel. At noe *kan* gjøres, sier ikke om det *bør* gjøres. At det er lov, sier heller ikke alt.`,
    { f: sirkler(), t: "Hva hører hjemme hvor? 1: å lese en annens meldinger i smug. 2: å lese en annens tanker i smug. 3: å tie når en venn blir mobbet. 4: å gi mat til alle som sulter i dag, også der det er forbudt å reise inn. 5: å gi blod." },
    `### Hva er et menneske verdt?
    **Menneskeverd** betyr at alle har samme verdi, uavhengig av evner, helse og nytte. Kant skilte mellom det som har en *pris*, og det som har *verdighet*. Alt med pris kan byttes ut med noe annet. Et menneske kan ikke det. Begrunnelsene er mange. Mennesket er skapt i Guds bilde (jødisk og kristent), er satt til Guds forvalter på jorda (islam), har del i det guddommelige eller i en felles buddhanatur (hinduisme og deler av buddhismen), eller har verdighet fordi det er sårbart og fritt (humanisme). Man kan stå skulder ved skulder om svaret og være dypt uenig om grunnen.

    *Fosterdiagnostikk* er undersøkelser av fosteret i svangerskapet. Den kan gi trygghet, forberedelse og behandling. Her møtes to alvorlige hensyn. Tilhengerne legger vekt på kvinnens rett til kunnskap og til å bestemme over egen kropp. Kritikerne frykter et **sorteringssamfunn** og spør hva det gjør med dem som lever med en diagnose, for eksempel Downs syndrom. Mange kjenner begge hensynene samtidig. Du skal kunne legge fram begge uten å gjøre noen til et uhyre. I klasserommet kan det sitte en som har tatt valget, og en som har en søster det handler om.

    Skill også mellom *behandling*, som retter på sykdom, og *forbedring*, som øker det friske. **Transhumanister** vil gå hele veien: lengre liv, bedre hukommelse, kanskje ingen død. Kritikerne spør hvem som får råd, og om sårbarheten er en feil ved mennesket eller en del av det.`,
    { eks: "Sykehjemmet i Holmvær vurderer en samtalerobot til dem som får lite besøk. Drøft.", los: ["*Konsekvens:* Forsøk tyder på at noen blir mindre ensomme. Den er våken om natta og blir ikke utålmodig den femte gangen den hører den samme historien.", "*Plikt:* Vet de gamle at det er en maskin? En trøst som bygger på at noen er lurt, krenker verdigheten.", "*Dyd:* Hva gjør den med *oss*? Slutter vi å gå på besøk fordi han jo har roboten sin?", "*Nærhet:* Roboten kan svare. Den kan ikke *møte* noen, for den har ingenting på spill.", "*Diskurs:* Har noen spurt dem som bor der? Én kan si «ja takk», en annen «heller en katt».", "*Konklusjon med forbehold:* Den kan være greit som tillegg, med åpenhet og et ekte nei. Den er et svik dersom den erstatter mennesker for å spare penger. Det siste avgjøres ikke av roboten, men av budsjettet."] },
    { feil: "Mange tror at teknologien kommer uansett, og at det derfor ikke nytter å diskutere.", rett: "Holdningen heter **teknologideterminisme**. Den glemmer at noen bestiller, betaler, lager lover og sier nei. Kloning av mennesker har vært teknisk tenkelig lenge, og mange land har forbudt det, også Norge. **Føre-var-prinsippet** sier at usikkerhet om alvorlig skade er en grunn til å gå forsiktig fram." },
    `Ida skriver tilbake til kommunedirektøren. *Takk for hjelpen. To av datoene gjelder i år og ikke neste år. Resten er ikke feil, men ingen har ment det.* Etterpå går hun til tavla og føyer til en fjerde linjeprøve:

    **Noen må kunne si: Det var jeg som skrev det.**`
  ], oppg: [
    { grad: 1, sp: "Behandling eller forbedring? a) Briller. b) Hjerneimplantat for å huske flere telefonnumre. c) Insulin. d) Medisin for konsentrasjon tatt av en frisk elev før eksamen.", svar: "a) Behandling. b) Forbedring. c) Behandling. d) Forbedring. Du kan ha innvendinger: Er briller med ørnesyn behandling? Grensen er ofte uklar." },
    { grad: 3, sp: "Hvordan kunne det nederlandske systemet diskriminere så mange, selv om saksbehandlerne kanskje ikke ville noen noe vondt? Bruk begreper fra kapittel 4.", svar: "Statsborgerskap ble regnet som et tegn på risiko. Da blir folk mistenkt for det de *er* og ikke for det de har gjort. En stereotypi er gjort om til et tall, og bruken av den er *diskriminering*. Den er også *strukturell*: Den ligger i systemet og rammer uansett hva den enkelte saksbehandleren mener. Saksbehandlerne kunne også gå i *bekreftelsesfellen*: Den maskinen pekte på, ble undersøkt mer, og da finner man mer. I tillegg ble ansvaret borte: Alle kunne peke på en annen, eller på maskinen." },
    { grad: 4, sp: "Er den fjerde linjeprøven god? «Noen må kunne si: Det var jeg som skrev det.» Prøv den på en tekst du har brukt KI til.", svar: "Den fanger *ansvar*: Noen må svare for feil og kunne si hva teksten mener. En tekst kan være laget med KI og likevel stå prøven, hvis et menneske har kontrollert den, endret den og går god for den. Innvending: Mange gode tekster, som lover og salmer, har ingen kjent forfatter. Svar: Da er det et fellesskap som går god for dem. Prøven er altså ikke om hvem som *skrev*, men om hvem som *står bak*. Bruker du KI på skolen, gjelder det læreren din sier, og du bør fortelle hva du har brukt den til." },
    { grad: 5, sp: "En dag sier en maskin: «Ikke slå meg av. Jeg er redd.» Hva må vi vite for å avgjøre om den har egenverdi? Og hva gjør vi hvis vi ikke kan få vite det?", svar: "Avgjørende for mange er om den *opplever* noe, altså om det er noe det er som å være den. Ordene beviser det ikke, for den er trent på hva mennesker sier når de er redde. Men vi har egentlig ikke noe bevis for andre mennesker heller. Vi slutter det av at de ligner på oss. Kan vi ikke vite det, må vi velge hvilken feil som er verst: å gi rettigheter til en ting, eller å pine noen som finnes. Føre-var kan tale for forsiktighet. Motargument: Selskaper kan utnytte medfølelsen vår. Religiøse tradisjoner kan spørre om *sjel*, humanister om *bevissthet*, og nærhetsetikeren om hva det gjør med *oss* å slå av noe som ber for seg." }
  ] },
  /* ---------- 9D ---------- */
  { navn: "Har havet en linje?", ferd: ["re-egenverdi"], km: "KM1913", antall: [1, 1, 1, 1, 0], inn: [
    `5. juni er FNs miljødag, og utvalget har fått to forslag. Fiskebruket skriver: *Havet gir oss mat, arbeid og framtid.* En syvendeklasse skriver: *Havet er verdifullt også når ingen fisker i det.*

    De to kan være for akkurat det samme vernet. Likevel mener de ikke det samme.

    ### Verdi for hvem?
    Det fiskebruket skriver om, er **instrumentell verdi**: Havet er bra *til* noe. Klassen skriver om **egenverdi**: Havet er bra i seg selv. Forskjellen merkes først når nytten tar slutt. Hvem taler for en fisk ingen vil spise?

    Uenigheten kan også tegnes som et spørsmål om hvem som *teller moralsk*.`,
    { f: ringer(), t: "Fire svar på hvem som teller. Jo større ring, desto flere å ta hensyn til, og desto vanskeligere å velge når de står mot hverandre." },
    `- **Antroposentrisme** setter mennesket i sentrum. Den kan gi strengt naturvern, for menneskene som kommer etter oss, teller også. Det kalles *generasjonsrettferdighet*.
    - **Patosentrisme** tar med alle som kan lide. Filosofen Peter Singer kaller det *spesiesisme* å se bort fra smerte bare fordi den kjennes av en annen art.
    - **Biosentrisme** gir alt levende verdi. Legen Albert Schweitzer kalte det ærefrykt for livet.
    - **Økosentrisme** ser helheten: arter, elver, hav.

    Den norske filosofen Arne **Næss** (1912–2009) skilte mellom en *grunn* og en *dyp* økologi. Den grunne vil ha mindre forurensning for vår egen skyld. **Dypøkologien** sier at alt liv har egenverdi, og at mennesket er en knute i et nett. Han mente det alvorlig. I 1970 ble han båret bort av politiet da de demonstrerte for Mardalsfossen.

    ### Hva religionene sier
    I skapelsesfortellingen får mennesket beskjed om å *råde* over dyrene (1. Mosebok 1) og om å *dyrke og passe* jorda (1. Mosebok 2). Historikeren Lynn White skrev i 1967 at den første setningen hadde mye av skylden for miljøkrisen. **Økoteologer** svarer med den andre, og mange kristne taler om et **forvalteransvar**. Andre peker på at skogene ble hogd også der ingen hadde lest Bibelen.

    I islam er mennesket *khalifa*, en Guds stedfortreder som skal gjøre regnskap for jorda. Hinduer, buddhister og særlig jainer har *ahimsa*. I samisk tradisjon har mange lært å spørre om lov før de setter opp lavvoen på et sted. Pass på å ikke gjøre dette til et glansbilde. «Urfolk i harmoni med naturen» høres pent ut, men gjør levende folk med snøscooter, regnskap og politiske krav til en slags planter.

    ### Natur mot natur
    I 2017 fikk elva **Whanganui** på New Zealand status som juridisk person. Maoriene der regner den som en forfar. To mennesker er oppnevnt til å tale på vegne av den.

    I oktober 2021 slo Høyesterett fast at vedtaket om vindkraftverkene på **Fosen** var ugyldig. De krenket reindriftssamenes rett til å utøve kulturen sin. Turbinene sto der allerede. Etter lange protester ble det inngått avtaler i 2023 og 2024, og turbinene fikk stå. Saken blir ofte fortalt som natur mot kraft. Men vindkraft skal dempe klimaendringene, og de truer reinen. Der sto natur mot natur, og et folks rettigheter midt imellom.`,
    { eks: "En fremmed art av krabbe sprer seg i Holmværfjorden og fortrenger andre arter. Kommunen vil fange og drepe den. Hva sier de fire ringene?", los: ["*Antroposentrisk:* Ja, hvis krabben skader fisket. Kan den selges til restauranter, blir svaret kanskje et annet.", "*Patosentrisk:* Hvordan skal den drepes? Forskning tyder på at krabber kan føle smerte. Målet kan være rett og metoden gal.", "*Biosentrisk:* Hver krabbe har verdi, og det har hver av artene den fortrenger. Hva nå?", "*Økosentrisk:* Ja. Fjorden som helhet går foran den enkelte krabben. Kritikere kaller dette hardt når tanken blir flyttet over på mennesker.", "*Lærdom:* Ingen av ringene slipper unna vanskelige valg. De flytter dem."] },
    { feil: "Mange tror at man må mene at naturen har egenverdi for å være for vern av naturen.", rett: "Folk kan verne den samme fossen av helt ulike grunner: turister, laks, oldebarn, Gud eller fossen selv. Avtaler trenger enighet om *hva*, og sjelden om *hvorfor*. Det er nyttig å vite når du skal samarbeide med noen, og fristende å glemme når du skal vinne over dem." },
    `### Det som ikke kan bevises
    De prøver klassens setning. Den som er glad i havet, nikker. Men så kommer den tredje prøven: *Vi skriver ikke mer enn vi vet.*

    «Kan vi *vite* at havet er verdifullt i seg selv?» sier Ida.

    Det går en stund.

    «Nei,» sier Geir. «Men da er det en ting til vi ikke kan vite.» Han ser på linja om 27. januar. «At mennesker er det.»

    De lar 5. juni gå til Baksida. Ingen er fornøyd. Spørsmålet Geir stilte, kommer tilbake i kapittel 11.`,
    { snakk: "Velg et sted i naturen alle på gruppa kjenner. Skriv én setning om hvorfor det bør vernes, uten å bruke noe som er nyttig for mennesker. Var det vanskelig? Hva sier det?" }
  ], oppg: [
    { grad: 2, sp: "**Test deg selv.** Hvilken ring? a) «Fisken må ikke bli borte, for kysten lever av den.» b) «Myra som helhet er viktigere enn det enkelte treet.» c) «Laksen kjenner smerte.» d) «Også mosen har rett til å leve.»", svar: "a) Antroposentrisme. b) Økosentrisme. c) Patosentrisme. d) Biosentrisme." },
    { grad: 3, sp: "**Test deg selv.** Forklar Whites påstand fra 1967 og to svar på den.", svar: "Påstand: Den jødisk-kristne tanken om at mennesket skal råde over skaperverket, tok hellighet ut av naturen og gjorde rovdrift mulig. Svar 1: Tekstene sier også *dyrke og passe*, og tradisjonen har forvaltertanken (intern lesning). Svar 2: Rovdrift finnes i alle kulturer, og industri og økonomi forklarer mer (ekstern). Man kan legge til at skylden ikke kan legges på tekster alene, men på hvordan de ble brukt." },
    { grad: 4, sp: "**Test deg selv.** En klassekamerat sier: «Hvis alt liv har lik verdi, kan du ikke ta antibiotika.» Svar som biosentriker.", svar: "Lik *verdi* betyr ikke lik *behandling*. Alt levende forsvarer livet sitt, og det kan jeg også gjøre. Prinsippet krever at jeg har en god grunn før jeg dreper, og en infeksjon er en god grunn. Næss skrev selv «i prinsippet» fordi all praksis krever noe drap. Innvendingen treffer likevel noe: Biosentrisme alene sier lite om hvordan vi skal veie. Man trenger flere regler, for eksempel nødvendighet og grad av følelser." },
    { grad: 5, sp: "**Test deg selv.** «Hvis menneskeverdet ikke kan bevises, er det ikke verdt noe.» Drøft. Bruk minst én tenker fra kapittel 8 eller 9.", svar: "For: Den som krever bevis for Gud, bør kreve det samme her (samme målestokk). Nietzsche ville sagt at vi lever på arven. Mot: Bevis er rett krav til påstander om *hva som er*, men verdier er av et annet slag. Vi kan ikke bevise at man bør bry seg om sannhet heller, og det må den gjøre som krever bevis. Kant prøver å vise at fornuften forutsetter det. Løgstrup mener at kravet viser seg i møtet. Verdenserklæringen fra 1948 begrunner ikke, den *erklærer*, fordi de som skrev den, var uenige om grunnen. Et godt svar kan ende slik: Menneskeverdet er mer som et løfte enn som en oppdagelse. Et løfte er ikke sant eller usant. Det blir holdt eller brutt." }
  ] }
  ],
  sam: ["Pliktetikk spør om regelen, konsekvensetikk om følgene, dydsetikk om karakteren, nærhetsetikk om møtet og diskursetikk om samtalen.", "Et dilemma er et valg der viktige verdier står mot hverandre. En fristelse er noe annet.", "Samtykke er frivillig, informert, bestemt og mulig å trekke tilbake.", "Skillet mellom råd og tvang går ved hva et nei koster.", "Mulig, lovlig og rett er tre ulike ting. KI kan videreføre skjevheter, og noen må ha ansvaret.", "Instrumentell verdi er verdi som middel, egenverdi er verdi i seg selv. Antropo-, pato-, bio- og økosentrisme svarer ulikt på hvem som teller."],
  samf: K.kort([["Fem briller", ["plikt, konsekvens, dyd,", "nærhet, diskurs"], "bla"], ["Drøft slik", ["Hvem berøres? To modeller.", "Hva mister de? Konkluder."], "gul"], ["Samtykke", ["frivillig, informert, bestemt,", "kan trekkes tilbake"], "gronn"], ["Teknologi", ["Mulig? Lovlig? Rett?", "Og hvem har ansvaret?"], "lilla"], ["Hvem teller?", ["mennesket, alle som lider,", "alt levende, helheten"], "oransje"], ["Fjerde linjeprøve", ["«Det var jeg som", "skrev det.»"], "graa"]], { n: 2 })
}
]];
}
