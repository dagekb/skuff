/* KRLE 10, kapittel 2: historiske endringer (KM14623). Tegnehjelperne ligger på boka (v) i krle-10.js. Kilder står ved tallene.
   Avbildninger: ingen profeter. Kristningen etter Store norske leksikon (Kulisteinen, Mostratinget, slaget på Stiklestad, trell, Røldal stavkirke). */
{
BOKER["krle-10"].mer = [...(BOKER["krle-10"].mer || []), () => { const v = BOKER["krle-10"].v(), { FA, S, INK, SVAK, P, L, C, R, G, TX, TL, rd, fig, pil, lys, sak, stemmer, stolper, tidslinje, kort, TEGN } = v;
// Fire spørsmål til en endring
const modell = () => { const b = (x, y, w, h, t, l, f) => R(x, y, w, h, "#fffefa", 7, 2.4, f) + TX(x + w / 2, y + 29, t, { s: 19, v: 800, f }) + TL(x + w / 2, y + 55, l, { s: 17, v: 500, f: S, lh: 22 }); return fig(640, 344, pil(320, 98, 320, 126, FA.graa, 4) + pil(196, 184, 222, 184, FA.graa, 4) + pil(418, 184, 444, 184, FA.graa, 4) + b(170, 6, 300, 90, "AKTØRER", ["Hvem gjorde noe,", "og hvem ble det gjort mot?"], FA.lilla) + b(6, 130, 188, 112, "ÅRSAKER", ["Hva lå til grunn,", "og hva utløste det?"], FA.natt) + R(226, 130, 190, 112, FA.rod, 7) + TX(321, 178, "ENDRINGEN", { s: 21, v: 800, f: "#fff" }) + TX(321, 206, "Hva ble annerledes?", { s: 17, v: 600, f: "#fff" }) + b(448, 130, 186, 112, "FØLGER", ["Ment og ikke ment,", "straks og langt fram"], FA.fjord) + R(6, 264, 628, 70, lys(FA.gul, .7), 7, 2.4, FA.gul) + TX(320, 293, "DET SOM IKKE ENDRET SEG", { s: 19, v: 800, f: S }) + TX(320, 319, "Hva levde videre, gjerne under nytt navn?", { s: 17.5, v: 500, f: S }), { maks: 600, alt: "Modell. I midten: endringen, hva ble annerledes? Til venstre: årsaker, hva lå til grunn og hva utløste det? Over: aktører, hvem gjorde noe, og hvem ble det gjort mot? Til høyre: følger, ment og ikke ment. Under: det som ikke endret seg, hva levde videre?" }); };
// Fire retninger en endring kan komme fra
const retninger = () => { const c = [320, 150], b = (x, y, t, l, a) => TX(x, y, t, { a, s: 19, v: 800, f: FA.rod }) + TL(x, y + 24, l, { a, s: 17, v: 500, lh: 22 }); return fig(640, 300, R(250, 104, 140, 92, FA.natt, 8) + TL(320, 144, ["Religionen", "i Norge"], { s: 20, v: 800, f: "#fff", lh: 26 }) + pil(320, 64, 320, 99, FA.rod, 4.5) + pil(320, 238, 320, 201, FA.rod, 4.5) + pil(196, 150, 245, 150, FA.rod, 4.5) + L("M360 180q26 22 26 -12", "#fff", 0) + P("M396 150a30 30 0 1 1 30 30", "none", 4.5, FA.rod) + P("M426 180l14 -10v18Z", FA.rod) + b(320, 24, "Ovenfra", ["konge, storting, biskop"], "middle") + b(320, 262, "Nedenfra", ["legfolk, foreldre, grupper uten makt"], "middle") + b(6, 122, "Utenfra", ["misjon, handel,", "flytting, kriser"], "start") + b(478, 122, "Innenfra", ["ny tolkning av", "egne tekster"], "start"), { maks: 600, alt: "Fire piler mot en boks der det står «Religionen i Norge». Ovenfra: konge, storting, biskop. Nedenfra: legfolk, foreldre, grupper uten makt. Utenfra: misjon, handel, flytting, kriser. Innenfra: ny tolkning av egne tekster." }); };
// Hvor mange av kapitlene i Bibelen som var med i utgaven for slaver
const slavebok = () => { const n = 40, k = 8; let u = ""; for (let i = 0; i < n; i++) { const x = 20 + (i % 20) * 30, y = 14 + Math.floor(i / 20) * 50; u += R(x, y, 24, 38, i < k ? FA.natt : "#efeadd", 2, 1.6, i < k ? "#14293b" : "#bfb69f") + (i < k ? L(`M${x + 6} ${y + 10}h12M${x + 6} ${y + 17}h12M${x + 6} ${y + 24}h8`, "#cfdbe4", 1.8) : ""); } return fig(640, 142, u + TX(20, 134, "232 kapitler var med", { a: "start", s: 18, v: 800 }) + TX(620, 134, "957 var tatt ut", { a: "end", s: 18, v: 600, f: SVAK }), { maks: 600, alt: "Førti små boksider. Åtte er fylt, resten er blanke. 232 av 1189 kapitler var med. 957 var tatt ut." }); };
// Veiskille: hva om?
const skille = () => fig(640, 190, L("M20 96H250", FA.graa, 7) + L("M250 96Q310 96 350 56T470 42H560", FA.rod, 7) + L("M250 96Q310 96 350 136T470 150H560", FA.graa, 5, `stroke-dasharray="3 11"`) + C(250, 96, 12, FA.gul, 3) + TX(250, 74, "1030", { s: 19, v: 800 }) + TX(8, 78, "Olav vil ha makten", { a: "start", s: 17.5, v: 600 }) + TX(500, 22, "Olav faller og blir helgen", { a: "middle", s: 17.5, v: 700, f: FA.rod }) + TX(474, 182, "Hva om han hadde vunnet?", { a: "middle", s: 17.5, v: 600, f: SVAK }), { maks: 580, alt: "En vei som deler seg i 1030. Den heltrukne: Olav faller og blir helgen. Den stiplede: Hva om han hadde vunnet?" });
// Oppsummering: fire kanter langs samme tidslinje
const kanter = () => { const x = a => 146 + (a - 1000) * .456, l = [["Ovenfra", FA.natt, [[1024, "Moster ca. 1024", "start"], [1537, "Reformasjonen 1537", "start"]]], ["Nedenfra", FA.rod, [[1800, "Haugianerne ca. 1800", "end"]]], ["Utenfra", FA.fjord, [[1970, "Innvandring fra 1960-årene", "end"]]], ["Innenfra", FA.lilla, [[1961, "Kvinnelige prester 1961", "end"]]]]; return fig(640, 296, TX(6, 20, "Hvor kom endringen mest fra? Eksempler fra Norge", { a: "start", s: 18, v: 700 }) + l.map(([n, f, p], i) => { const y = 38 + i * 54; return R(6, y, 628, 46, lys(f, .84), 6, 1.8, f) + TX(20, y + 29, n, { a: "start", s: 18.5, v: 800, f: S }) + L(`M${rd(x(1000))} ${y + 23}H624`, lys(f, .35), 2.4) + p.map(([a, t, h]) => { const w = t.length * 8.6 + 12, tx = x(a) + (h === "start" ? 14 : -14); return R(h === "start" ? tx - 4 : tx - w + 6, y + 8, w, 30, lys(f, .84), 4) + C(x(a), y + 23, 8.5, f, 2.4, "#fffefa") + TX(tx, y + 29, t, { a: h, s: 17, v: 600, f: S }); }).join(""); }).join("") + [1000, 1200, 1400, 1600, 1800, 2000].map(a => L(`M${rd(x(a))} 256v8`, SVAK, 2) + TX(x(a), 284, String(a), { s: 17, v: 500, f: SVAK })).join(""), { maks: 640, alt: "Tidslinje fra år 1000 til i dag med fire bånd. Ovenfra: kristen lov på Moster ca. 1024 og reformasjonen 1537. Nedenfra: haugianerne ca. 1800. Utenfra: innvandring fra 1960-årene. Innenfra: kvinnelige prester 1961." }); };
return [
/* ============================== 2 ============================== */
{ navn: "Det som endret seg", f: sak(2, "Skal Elvesund feire tusenårsjubileet i 2030?", ["Ja, med programmet som er foreslått", "Ja, men med et annet innhold", "Nei, bruk pengene på noe annet"], TEGN.krone()),
  laer: ["å forklare en historisk endring med årsaker, aktører, følger og det som ikke endret seg", "å gjøre rede for hvordan religion har endret Norge, og hvordan Norge har endret religionen", "å drøfte religionens rolle i slaveri, misjon og kolonialisme", "å vurdere hva religion betydde for store hendelser på 1900-tallet, uten å gjøre den til årsaken alene"],
  inn: [
    { les: "Brev, torsdag 17. september", av: "Fra Birger Solli, sekretær. Til vara, plass 13", tekst: `Hei.

    Møtet neste torsdag åpner med ett minutts stillhet for kong Harald, som døde dagen etter vårt første møte.

    Sak 2 gjelder også en konge. Den 29. juli 2030 er det tusen år siden Olav Haraldsson falt på Stiklestad, slik det vanligvis regnes. Staten har lagt planer for et nasjonalt jubileum. Kulturkontoret i Elvesund har laget et program: kongespill på torget, sverdkamp for barn, gudstjeneste i det fri og en krone i isopor på taket av rådhuset. Prisen er 640 000 kroner. Kronen alene koster 38 000.

    Jeg fikk en telefon om at vi burde feire «den dagen Norge ble kristent». Jeg fikk en annen telefon om at det ikke stemmer. Begge var sikre.

    Legger ved det jeg fant i arkivet. Du trenger ikke møte.` },
    `«Bare så det er sagt», sa Johannes Pedersen, som er fisker, «så er det en høvding herfra som skal ha stukket ham i hjel.»

    Det stemmer med sagaene. **Tore Hund** bodde på Bjarkøy, langt nord i landet. «Så vi feirer altså mannen som vår mann drepte», sa Wenche.

    «I 1030 var det ingen her som visste at de bodde i Norge», sa Máret Olsen. «Og en god del av dem snakket samisk.»

    Saken er ikke om noe hendte for tusen år siden. Den er *hva* det var som hendte, hvor lang tid det tok, og hvem det hendte med.`,
    { gjor: "Skriv **Sak 2, før**. Stem, og skriv én setning om hvorfor. Skriv også hva du tror folk egentlig mener når de sier at «Norge ble kristent».", navn: "Din stemme, før" }
  ],
  del: [
  { navn: "Fire spørsmål til en endring", km: "KM14623 KM14612", inn: [
    `På øya Kuløya på Nordmøre sto det en stein med runer på. Én linje er blitt kjent: «Tolv vintre hadde kristendommen vært i Norge.» Steinen er omkring tusen år gammel og er det eldste skrevet her i landet som nevner både Norge og kristendommen. Problemet er at ingen vet sikkert *hvilke* tolv vintre det var. *Kilde: Store norske leksikon.*

    Det er typisk for store endringer. Folk som levde midt i dem, så dem ikke som en dato. Datoen kom vi med senere, fordi vi trengte noe å feire.

    ### Verktøyet
    En **historisk endringsprosess** er noe som skjer over tid og har flere årsaker. Skal du gjøre rede for en, stiller du fire spørsmål:`,
    { f: modell(), t: "Fire spørsmål til endringen i midten. Det nederste glemmer nesten alle." },
    `Skill mellom **bakenforliggende årsaker**, som ligger der lenge, og **utløsende årsaker**, som setter det hele i gang. Skill også mellom følger noen *ville* ha, og følger ingen hadde tenkt på. De siste er ofte de viktigste.

    ### Kristningen av Norge
    La oss prøve verktøyet på jubileumssaken.

    **Årsaker.** I flere hundre år før 1030 hadde nordmenn handlet, kriget og bosatt seg i kristne land, særlig på De britiske øyer. Noen kom hjem med ny tro, noen med kristne koner, noen med begge deler. I tillegg passet kristendommen godt for en konge som ville samle landet: én Gud, én lov og en kirke som kunne lese og skrive.

    **Aktører.** Kongene Håkon den gode, Olav Tryggvason og Olav Haraldsson forsøkte etter tur. Biskoper og prester fulgte med dem fra England. Høvdinger sa ja for å få makt eller nei for å beholde den. Mange vanlige folk ble ikke spurt. Noen ble truet eller drept.

    **Tidspunktet.** Omkring 1024 ble en kristen lov lagt fram på et ting på Moster i Sunnhordland. I 1030 falt Olav på Stiklestad. Året etter ble han regnet som hellig, og pilegrimer begynte å komme til graven i Nidaros. Historikere mener gjerne at slaget handlet mer om hvem som skulle styre, enn om tro. Det var kristne på begge sider.

    **Følger.** Å sette ut nyfødte barn i skogen for at de skulle dø, ble etter hvert forbudt. Døde ble gravlagt ved kirken. Trellene, altså slavene, forsvant i løpet av noen hundre år, dels fordi kirken arbeidet mot at kristne eide kristne, dels av økonomiske grunner. Folk måtte faste, betale tiende til kirken og holde søndagen. Den gamle gudedyrkelsen ble straffet.

    **Det som ikke endret seg.** Folk drakk fortsatt øl ved midtvinter og kalte det *jul*, et ord som er eldre enn kristendommen her. De fryktet fortsatt de døde og haugene. Og i nord levde den samiske religionen videre ved siden av, i mange hundre år til.`,
    { f: tidslinje([["ca. 950", "Håkon den gode|prøver og gir opp", .02], ["995–1000", "Olav Tryggvason|tvinger mange", .25], ["ca. 1024", "Kristen lov|på Moster", .47], ["1030", "Olav Haraldsson|faller", .67], ["1153", "Eget erkebispesete|i Nidaros", .95]], { alt: "Tidslinje. Ca. 950: Håkon den gode prøver og gir opp. 995 til 1000: Olav Tryggvason tvinger mange. Ca. 1024: kristen lov på Moster. 1030: Olav Haraldsson faller. 1153: eget erkebispesete i Nidaros." }), t: "Kristningen tok minst to hundre år. Avstandene på linjen er omtrentlige." },
    { tenk: "Wenche spurte: «Når ble Norge kristent, da?» Hvilket svar er best: 1024, 1030 eller «i løpet av omtrent to hundre år»? Begrunn.", svar: "«I løpet av omtrent to hundre år» er mest presist, for det var en prosess. Årstallene er merkepunkter for *noe*: 1024 for en lov, 1030 for et slag som fikk stor betydning etterpå. En dato er nyttig å feire på, men dårlig som forklaring." },
    { feil: "«Slaget på Stiklestad var kampen mellom kristne og hedninger.»", rett: "Slik er det ofte blitt fortalt, blant annet fordi kirken hadde nytte av en helgen som døde for troen. I hæren mot Olav var det også kristne. Striden sto mest om makt. Religionen ble viktigst *etterpå*, da den døde kongen ble hellig." },
    `### Når den tapende vinner
    Følgen ingen kunne ha planlagt, var denne: Olav tapte slaget og vant ettertiden. En levende Olav hadde vært en upopulær konge. En død Olav ble en helgen både bønder og konger kunne samle seg om.

    Historikere bruker av og til et **kontrafaktisk spørsmål**: Hva om det ikke hadde hendt? Det er ikke for å dikte. Det er en måte å finne ut hvor viktig en årsak var.`,
    { f: skille(), t: "Et kontrafaktisk spørsmål: Tar du bort én ting, hva står igjen?" },
    { eks: "Hvor viktig var slaget på Stiklestad for at Norge ble kristent?", los: ["**Ta det bort:** Tenk deg at Olav hadde vunnet, eller aldri hadde kommet tilbake.", "**Hva hadde vært likt?** Loven på Moster fantes alt. Handelen med kristne land fortsatte. Danmark og Sverige ble også kristne, uten noen Stiklestad.", "**Hva hadde vært annerledes?** Norge hadde neppe fått sin egen helgen så tidlig, og Nidaros var kanskje ikke blitt et mål for pilegrimer.", "**Svar:** Slaget var ikke hovedårsaken til at landet ble kristent. Det var viktig for *hvordan* det ble det: med en helgenkonge i midten."] }
  ], oppg: [
    { grad: 1, sp: "Hvilke fire spørsmål stiller du til en historisk endring, i tillegg til hva som ble endret?", svar: "Hva var årsakene? Hvem var aktørene? Hvilke følger fikk det? Hva endret seg ikke?" },
    { grad: 2, sp: "Er dette bakenforliggende eller utløsende årsaker til kristningen? a) Lang handel med De britiske øyer. b) Kong Olav la fram en lov på Moster. c) En kristen kirke kunne hjelpe kongen å styre.", svar: "a) Bakenforliggende. b) Utløsende: Det setter noe i gang på et bestemt tidspunkt. c) Bakenforliggende." },
    { grad: 3, sp: "Finn to følger av kristningen som noen ville ha, og én som neppe var planlagt.", svar: "For eksempel: Kongen ville ha én lov og en kirke som støttet ham. Kirken ville ha slutt på at barn ble satt ut. Det var neppe planlagt at kongen skulle tape et slag og bli landets viktigste helgen." },
    { grad: 4, sp: "Tekstene om kristningen er for det meste skrevet av kristne, ofte lenge etterpå. Hva gjør det med det vi vet? Nevn to ting du ville ha lett etter for å få fram de andre stemmene.", svar: "Vi får vite mye om konger og helgener og lite om dem som ikke ville. Motstanderne kan være gjort til dumme eller onde. Man kan lete i arkeologien, for eksempel graver og hauger fra overgangstiden, i lover som forbyr noe (det man forbyr, må noen ha gjort), i stedsnavn og i samiske fortellinger og funn." },
    { grad: 5, sp: "Bruk hele modellen på en endring du har opplevd eller lest om, for eksempel innføringen av smarttelefonen eller koronapandemien. Hvor passer religion og livssyn inn?", svar: "For eksempel pandemien: Årsaker: et virus og tett reisetrafikk. Aktører: myndigheter, helsearbeidere og trossamfunn. Følger: gudstjenester og fredagsbønn ble strømmet, gravferder ble holdt med få til stede. Det som ikke endret seg: behovet for å ta avskjed sammen. Mange savnet nettopp det. Et godt svar har minst to årsaker, én følge ingen hadde tenkt på, og noe som ble som før." }
  ] },

  { navn: "Ovenfra, nedenfra, utenfra, innenfra", km: "KM14623", inn: [
    `I kjelleren på rådhuset i Elvesund ligger det en bot. I 1802 måtte to søstre betale fordi de hadde holdt bønnemøte i et fjøs. Ingen husker lenger hva de het. Presten het Winge. Det står tre steder.

    I 8. trinn lærte du *hva* som skjedde med religionen i Norge: reformasjonen, konventikkelplakaten, jødeparagrafen, Grunnloven i 1964 og kirken som ble skilt fra staten. Her skal du bruke noe av det til å spørre *hvordan endringer kommer*. De kan komme fra fire kanter.`,
    { f: retninger(), t: "Fire retninger. De fleste endringer kommer fra mer enn én." },
    `### Ovenfra: en religion i posten
    **Reformasjonen** i 1537 var en ordre. Kongen i København avskaffet erkebiskopen, tok kirkens jord og sendte ut en ny kirkelov. I Tyskland hadde mange vanlige folk ropt på Luther. I Norge var det knapt noen som hadde bedt om ham.

    Kirken ble endret over natten. Folk gjorde det ikke. I Røldal hang det et krusifiks som skulle kunne gjøre syke friske. Pilegrimsferder var ikke lenger lov, men folk kom likevel, år etter år. Først i 1830-årene, tre hundre år etter reformasjonen, fikk en prost stanset jonsokmessen der. *Kilde: Store norske leksikon.*

    Når en endring kommer ovenfra, må du altså spørre to ganger: Hva sto i loven? Og hva gjorde folk?

    ### Nedenfra: folk som ikke spurte om lov
    **Hans Nielsen Hauge** (1771–1824) var bondesønn og ikke prest. Han reiste land og strand rundt, holdt møter og satt i gang bruk, møller og trykkerier. Det var ulovlig etter **konventikkelplakaten**, og han satt fengslet i lange perioder fra 1804 til 1814. Likevel vokste bevegelsen.

    Følgene rakk lenger enn religionen. Tusenvis av vanlige folk lærte å lede et møte, skrive brev, drive en bedrift og si fra til en prest. Kvinner ledet også grupper. Mange historikere mener at haugianerne på denne måten var en øvelse i demokrati, uten at noen hadde ment det slik.

    I juli 1825 dro slupen «Restauration» fra Stavanger til Amerika. Om bord var det både haugianere og folk som sto nær kvekerne, og kravet om å få tro i fred var én av grunnene til at de reiste. Fattigdom var en annen. Etter dem kom det hundretusener. Et land som ikke har plass til en tro, kan miste mer enn troen.

    ### Utenfra: når verden flytter inn
    I 1843 fikk katolikkene sin første menighet i Norge siden reformasjonen. Først var det mest utlendinger. I dag kommer katolikker i Norge fra hele verden, og svært mange fra Polen. Fra slutten av 1960-årene kom arbeidsfolk fra blant annet Pakistan, Tyrkia og Marokko, og på 1970-tallet fikk Oslo sine første moskeer. Fra 1970- og 1980-tallet kom det flyktninger fra Vietnam, Chile, Sri Lanka og Iran, og senere fra mange andre land.

    De tok med seg religion, men den ble også endret av å flytte. En imam i Norge gjør mye som få imamer gjør i en landsby: snakker med barnevernet, holder åpent hus, besøker fengsler. En forening på en norsk adresse trenger styre, regnskap og årsmøte.

    ### Innenfra: den samme boka, lest på nytt
    I 1961 ble **Ingrid Bjerkås** den første kvinnelige presten i Den norske kirke. Bibelen var den samme som året før. Flere biskoper sa likevel nei, med henvisning til Paulus. De som sa ja, viste til andre bibelsteder, og til at Paulus skrev til en bestemt menighet i en annen tid. Når en religion endrer seg innenfra, skjer det nesten alltid slik: Noen leser en gammel tekst på en ny måte, og noen svarer at det er å vri på den.`,
    { tab: [["Endring", "Mest", "Også"], ["Reformasjonen 1537", "Ovenfra", "Utenfra: ideer fra Tyskland"], ["Haugianerne", "Nedenfra", "Innenfra: egen lesing av Bibelen"], ["Religiøst mangfold fra 1970", "Utenfra", "Ovenfra: loven ga støtte til alle trossamfunn"], ["Kvinnelige prester 1961", "Innenfra", "Ovenfra: Stortinget endret loven først"]], t: "Fire endringer. Kolonnen til høyre er det som skiller et greit svar fra et godt." },
    { tenk: "I 1898 kom det en lov som lot folk brenne sine døde i stedet for å begrave dem, og i 1907 åpnet landets første krematorium i Bergen. Mange i kirken var skeptiske. I dag er det vanlig, også blant kristne. Hvilke av de fire retningene tror du var med?", svar: "For eksempel: Nedenfra og utenfra (en forening arbeidet for saken etter forbilder i andre land), ovenfra (loven) og etter hvert innenfra: Kristne begynte å si at oppstandelsen ikke er avhengig av hva som skjer med kroppen. Praktiske grunner spilte også inn: hygiene og mangel på plass i byene." },
    { regel: "Spør alltid **hvor endringen kom fra**: ovenfra, nedenfra, utenfra eller innenfra. Spør så om *den andre* retningen. Og husk: En lov endrer reglene på én dag. Folk bruker lengre tid.", navn: "Verdt å huske" },
    { visste: "Kongen er den eneste i Norge som ikke har full religionsfrihet. Grunnloven § 4 sier at kongen alltid skal bekjenne seg til den evangelisk-lutherske religion. I november 2026 stemte et stort flertall på Stortinget nei til å fjerne paragrafen." }
  ], oppg: [
    { grad: 1, sp: "Kom disse endringene mest ovenfra eller nedenfra? a) Reformasjonen i Norge. b) Haugianerne.", svar: "a) Ovenfra: Kongen bestemte. b) Nedenfra: Vanlige folk holdt møter uten lov." },
    { grad: 2, sp: "Hva viser krusifikset i Røldal om forskjellen på en lov og det folk gjør?", svar: "Pilegrimsferder var ikke lenger tillatt etter reformasjonen, men folk fortsatte å komme i flere hundre år. Loven endret kirken raskt. Praksisen endret seg langsomt." },
    { grad: 3, sp: "Finn to følger av haugianerbevegelsen som ikke handlet om religion.", svar: "For eksempel: Vanlige folk fikk øvelse i å lede, snakke og organisere, noe som fikk betydning for demokratiet. Mange startet bedrifter. Flere lærte å lese og skrive godt." },
    { grad: 4, sp: "«Uten innvandring hadde Norge vært et kristent land uten religiøst mangfold.» Drøft påstanden. Bruk minst to av de fire retningene.", svar: "Noe er riktig: Islam, buddhisme, hinduisme og en stor del av det katolske mangfoldet kom med innvandring (utenfra). Men mangfoldet er eldre enn det. Samisk religion fantes før kristendommen. Kvekere, metodister og andre brøt med statskirken på 1800-tallet (nedenfra), jøder fikk komme fra 1851, og humanistene organiserte seg i 1956. Mange har også forlatt kirken uten påvirkning fra innvandrere. Innvandringen gjorde mangfoldet større og mer synlig, men den skapte det ikke alene." },
    { grad: 5, sp: "Velg en religiøs regel eller skikk som er omstridt i dag. Beskriv hvordan den *kunne* bli endret fra hver av de fire kantene. Hvilken måte tror du ville holdt lengst, og hvorfor?", svar: "For eksempel at bare menn kan være prester i Den katolske kirke. Ovenfra: Paven eller et konsil bestemmer det. Nedenfra: Menigheter krever det og slutter å komme. Utenfra: En stat krever likestilling for å gi støtte. Innenfra: Teologer viser til kvinner som ledet menigheter i den første tiden. Mange vil si at endringer som får en god begrunnelse innenfra, holder lengst, fordi folk ikke trenger å velge mellom troen og endringen. Men uten press nedenfra skjer det kanskje ingenting." }
  ] },

  { navn: "Samme bok, to sider", km: "KM14623", inn: [
    `I desember 1768 forliste skipet «Fredensborg» ved Tromøya utenfor Arendal. Det var på vei hjem til København med sukker, tobakk og elfenben. Noen måneder tidligere hadde det seilt over Atlanterhavet med 265 afrikanere i lasterommet. De som overlevde, ble solgt i Karibia.

    Danmark-Norge var med på slavehandelen i nesten 150 år. Det ble holdt morgenbønn om bord. Alle på dekk regnet seg som kristne, og de aller fleste som kjempet for å stanse handelen, gjorde det også. Skal du forstå religionens rolle i historien, må du tåle begge setningene samtidig.

    ### To bibelsteder
    De som forsvarte slaveriet, viste gjerne til Paulus' brev til efeserne, der slaver får beskjed om å være lydige. De som kjempet mot det, viste til et annet brev av Paulus, der det står at det i Kristus ikke er forskjell på slave og fri. De viste også til 2. Mosebok: Gud fører et slavefolk ut av Egypt.`,
    { rad: [{ f: F.kilde("Slaver, adlyd de herrene dere har her på jorden.", { slag: "Bibelen", tittel: "Efeserbrevet 6,5", hvem: "egen gjengivelse", naar: "1. århundre" }), t: "Brukt av slaveeiere" }, { f: F.kilde("Her er ikke slave eller fri. Dere er alle én i Kristus.", { slag: "Bibelen", tittel: "Galaterbrevet 3,28", hvem: "egen gjengivelse, forkortet", naar: "1. århundre" }), t: "Brukt av motstanderne" }] },
    `De slaveeierne som var redde for den andre lesingen, visste godt hva den kunne føre til. I 1807 ble det trykt en egen bibel i London til bruk blant slaver i Karibia. Den hoppet over fortellingen om flukten fra Egypt.`,
    { f: slavebok(), t: "Av de 1189 kapitlene i en vanlig protestantisk bibel var 232 med i «Slavebibelen» fra 1807. *Kilde: Museum of the Bible.*" },
    { tenk: "Hva forteller det at noen klippet ut nettopp fortellingen om flukten fra Egypt?", svar: "At utgiverne visste at teksten kunne gi håp og mot til å gjøre opprør. Det viser også at den samme boka kan brukes av begge sider, og at den som bestemmer hva folk får lese, har makt." },
    `Det virket dårlig. Slavene i Amerika sang om Moses og Egypt likevel. **Harriet Tubman**, som selv hadde rømt fra slaveri og hjalp mange andre ut, ble kalt «Moses». For slavene var ikke fortellingen gammel. Den handlet om i morgen.

    ### Hvem sa hva?
    **Bartolomé de las Casas** (1484–1566) var spansk prest og eide selv urfolk som tvangsarbeidere i Karibia. Han ga dem fri, og resten av livet kjempet han for urfolkenes rettigheter. I Valladolid i 1550–51 svarte han en lærd mann som mente at de var født til å tjene. Men las Casas hadde også foreslått å hente slaver fra Afrika i stedet. Det angret han senere og skrev det. Han er et godt eksempel på at en modig person kan se én urett og overse en annen.

    **Kvekerne**, et lite kristent samfunn uten prester, var blant de første som sa nei som gruppe. I 1688 skrev fire menn i Germantown i Pennsylvania et brev mot slaveriet og viste til den gylne regel. Det tok nesten hundre år før kvekerne i byen Philadelphia forbød medlemmene sine å eie slaver.

    **Kongen i København** ga i 1792 en forordning om at slavehandelen over havet skulle ta slutt fra 1803. I mellomtiden økte handelen: Mer enn 30 000 mennesker ble fraktet over på disse ti årene. Selve slaveriet på øyene ble først opphevet i 1848, da slavene på St. Croix gjorde opprør. *Kilde: Store norske leksikon.*

    Slaveri har også funnes i mange samfunn der flertallet ikke var kristne. I muslimske land varte det i over tusen år, samtidig som Koranen regner det som en god gjerning å gi en slave fri (sure 90,13). Også der brukte folk den samme boka til begge deler.`,
    { eks: "Var kristendommen en årsak til at slaveriet tok slutt?", los: ["**Si hvem og hva:** «Kristendommen» gjør ingenting. Mennesker gjør noe. Spør hvem som brukte den, og til hva.", "**For:** Kvekere og andre kristne grupper var tidlig ute, organiserte seg og brukte bibeltekster som folk kjente.", "**Mot:** I flere hundre år hadde kirker godtatt slaveriet, og prester forsvarte det til det siste.", "**Andre årsaker:** Opprør blant slavene selv, tanker om menneskerettigheter fra opplysningstiden og at sukkeret ga mindre penger enn før.", "**Svar:** Kristne ideer var en *viktig drivkraft* for mange motstandere, men også et *argument* for forsvarerne. Religionen ga språk og mot. Slutten hadde flere årsaker."] },
    { regel: "Religion kan **drive** en endring, **bremse** den og **rettferdiggjøre** det som alt er bestemt, ofte på samme tid. Spør derfor aldri bare «Hva sier religionen?». Spør: *Hvem* bruker den, *til hva*, og hvem svarer?", navn: "Tre roller" }
  ], oppg: [
    { grad: 1, sp: "Hva var spesielt med den bibelen som ble trykt i London i 1807?", svar: "Den var laget for slaver i Karibia, og det meste var tatt ut, blant annet fortellingen om flukten fra slaveriet i Egypt." },
    { grad: 2, sp: "Plasser i rollene *driver*, *bremser* og *rettferdiggjør*: a) En plantasjeeier leser Efeserbrevet for slavene. b) Kvekerne krever at medlemmene gir slavene fri. c) En prest ber folk vente, fordi alt blir rettferdig i himmelen.", svar: "a) Rettferdiggjør. b) Driver. c) Bremser." },
    { grad: 3, sp: "Hva angret las Casas på? Hvorfor er det nyttig å vite når du skal fortelle om ham?", svar: "Han angret på at han hadde foreslått å bruke afrikanske slaver i stedet for urfolk. Det gjør bildet av ham sannere: Han var modig, men så ikke all urett. Da blir han et menneske og ikke en helt uten feil." },
    { grad: 4, sp: "Danmark-Norge kalte seg gjerne det første landet som forbød slavehandelen. Vurder den setningen med opplysningene i teksten.", svar: "Forordningen kom tidlig, i 1792, men den gjaldt først fra 1803, og i ventetiden økte handelen kraftig. Den gjaldt transporten over havet, ikke selve slaveriet, som varte til 1848. Setningen er altså ikke helt gal, men den er pyntet. En ærlig versjon har med alle tre årstallene." },
    { grad: 5, sp: "Slaveeieren og kvekeren leser den samme boka. Betyr det at en hellig tekst kan brukes til *hva som helst*? Skriv et svar på 100–150 ord med ett argument for, ett mot og en konklusjon.", svar: "For eksempel: «Mye tyder på det, for begge sider fant vers som passet dem. Men Slavebibelen viser noe annet. Hvis teksten kunne brukes til hva som helst, hadde det ikke vært nødvendig å klippe i den. Utgiverne måtte ta bort over tre firedeler for å få den til å passe. Teksten satte altså noen grenser. Jeg mener at en lang og gammel tekst gir rom for ulike lesninger, men ikke for alle like godt. En lesning er svakere når den må overse det meste som står rundt.» Et svar som konkluderer motsatt, er like godt hvis det tar med begge sider." }
  ] },

  { navn: "Skipet «Eliezer»", km: "KM14623", inn: [
    `I et skap på bedehuset i Kråkvåg står en sparebøsse av tre. Barna i bygda la øre på den i nesten hundre år. Pengene gikk til Madagaskar.

    **Det Norske Misjonsselskap** ble stiftet i Stavanger i 1842. Folk hadde ikke mye, men de samlet inn nok til å bygge et eget skip, «Eliezer». I 1866 kom de første norske misjonærene til Madagaskar med det. I dag har den lutherske kirken på øya flere millioner medlemmer. Det er langt flere enn det er kirkegjengere i Norge.

    Var det bra? Det er feil sted å begynne. Begynn med: *Hva* skjedde, og for hvem?

    ### Misjon og makt på samme båt
    **Misjon** er å spre troen til andre. **Kolonialisme** er at en stat tar makten over et annet land for å styre det og tjene på det. De to er ikke det samme, men fra 1500-tallet til 1900-tallet reiste de ofte sammen.

    På Madagaskar var det først et eget kongedømme. Dronningen ble kristen i 1869 og lot hjemlige gudebilder brenne. I 1896 ble øya fransk koloni. Noen misjonærer protesterte mot overgrep fra franskmennene. Andre mente at orden var viktigere. De norske misjonærene var ikke sendt av noen kolonimakt, og Norge hadde ingen kolonier i Afrika. Men de reiste inn i et system der hvite bestemte.`,
    { f: kort([["Bygd opp", ["Skriftspråk og skoler,", "også for jenter", "Sykehus og hjelp til", "mennesker med lepra", "Kirker som folk i dag", "regner som sine egne"], FA.fjord], ["Tatt bort", ["Gamle seremonier og", "ting ble brent", "Skikker ble kalt", "hedenske og primitive", "Barn lærte å skamme seg", "over sine egne"], FA.rod]], { alt: "To lister. Bygd opp: skriftspråk og skoler, også for jenter. Sykehus og hjelp til mennesker med lepra. Kirker som folk i dag regner som sine egne. Tatt bort: Gamle seremonier og ting ble brent. Skikker ble kalt hedenske og primitive. Barn lærte å skamme seg over sine egne." }), t: "To sider av misjonen, slik den ofte var i Afrika og Asia på 1800-tallet. De kan ikke trekkes fra hverandre som i et regnskap." },
    `### «Vi hadde landet»
    I flere afrikanske land har folk fortalt den samme bitre vitsen: Da misjonærene kom, hadde de Bibelen og vi hadde landet. De sa: «La oss be.» Vi lukket øynene. Da vi åpnet dem igjen, hadde vi Bibelen og de hadde landet.

    Men se hva som skjedde videre. Mange som senere ledet kampen for frihet fra kolonimaktene, hadde gått på misjonsskole. De hadde lært å lese om Moses og Egypt, og om at alle er skapt i Guds bilde. De brukte det mot dem som hadde lært dem det. Og fra slutten av 1800-tallet startet afrikanere sine egne kirker, med egne ledere og trommer i gudstjenesten. Også der hadde misjonen gitt fra seg noe den ikke kunne styre.

    Grace Otieno har vokst opp i en pinsemenighet i Kenya. Hun ble spurt i panelet om kristendommen er en europeisk religion. «Den kom til Etiopia før den kom til Norge», sa hun. «Så nei.»`,
    { visste: "Grace har rett. Kongedømmet Aksum, i dagens Etiopia og Eritrea, ble kristent på 300-tallet. Det er omtrent sju hundre år før Stiklestad." },
    `### Religioner som reiser i fred
    Ikke all spredning kom med makt. **Buddhismen** kom til Kina langs handelsveiene, med munker som oversatte tekster i flere hundre år. **Islam** kom til øyene i Indonesia særlig med kjøpmenn og lærere. Begge religionene ble endret underveis. De tok opp i seg musikk, bygninger og skikker fra stedene de kom til, slik kristendommen fikk juletre.`,
    { tenk: "Misjonærene på Madagaskar brakte med seg både skoler og forakt for den gamle religionen. En klassekamerat sier: «Da går det opp i opp.» Hva er galt med å tenke slik?", svar: "Skoler for noen gjør ikke tapet mindre for andre, og det er gjerne ulike mennesker som får og mister. Det er heller ikke de samme tingene, så de kan ikke trekkes fra hverandre. Et bedre svar beskriver begge deler, sier for hvem, og sier at man kan være takknemlig for noe og samtidig mene at noe annet var urett." },
    { snakk: "Kulturkontoret i Elvesund vil ha en bod med «vår stolte misjonshistorie» på jubileet. Johannes synes det er på tide. Grace har spurt om hun kan få skrive plakaten. Hva bør stå på den?", navn: "Snakk sammen" }
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på misjon og kolonialisme?", svar: "Misjon er å spre en tro. Kolonialisme er at en stat tar makten over et annet land for å styre det og tjene på det." },
    { grad: 2, sp: "Nevn to religioner som i stor grad ble spredt gjennom handel, og hvor de kom.", svar: "Buddhismen til Kina langs handelsveiene, og islam til Indonesia med kjøpmenn og lærere." },
    { grad: 3, sp: "Forklar poenget i vitsen om Bibelen og landet. Hvem er det den kritiserer?", svar: "At folk fikk troen, men mistet jorda og makten. Den kritiserer at misjon og kolonialisme hang sammen, og at religionen gjorde folk mindre oppmerksomme på det som ble tatt fra dem." },
    { grad: 4, sp: "Hvordan kunne misjonsskolene bidra til at kolonimaktene mistet makten? Bruk uttrykket *følger ingen hadde ment*.", svar: "Skolene lærte bort lesing, språk og tanken om at alle mennesker er like mye verd for Gud. Elevene brukte det til å kreve frihet. Kolonimaktene og mange misjonærer hadde ment å lage lydige innbyggere og menighetsmedlemmer, så dette var følger ingen hadde ment." },
    { grad: 5, sp: "Skriv plakaten til boden (80–120 ord). Den skal være sann, ha med minst én person eller gruppe fra Madagaskar, og kunne leses av både Johannes og Grace uten at noen av dem går.", svar: "For eksempel: «I nesten hundre år la barn i Kråkvåg øre på en trebøsse. Pengene gikk til Madagaskar. Der bygde norske misjonærer og gassere skoler og sykehus. Kirken de startet, styres i dag av gassere selv og har flere millioner medlemmer. Misjonærene så også ned på mye av det folk trodde på før. Hellige ting ble brent, og barn lærte å skamme seg over skikkene til besteforeldrene. Mange gassere er stolte av kirken sin. Mange sørger over det som ble borte. Noen gjør begge deler. Barna som la øre på bøssa, fikk ikke høre om alt dette. Det får du.»" }
  ] },

  { navn: "Hundreåret ingen spådde", ferd: ["kr10-historie"], antall: [2, 2, 2, 1, 1], km: "KM14623", inn: [
    `I 1968 sa sosiologen **Peter Berger** til en avis at det omkring år 2000 trolig bare ville være små grupper av troende igjen i verden. Mange forskere mente det samme: Når folk får skole, sykehus og strøm, slutter de å være religiøse. Tretti år senere sa Berger at han hadde tatt feil. Verden var like religiøs som før, og enkelte steder mer.

    Hva hadde skjedd i mellomtiden? Her er fire hendelser. I alle var religionen med. I ingen av dem var den alene.`,
    { f: tidslinje([["1956", "Ambedkar blir|buddhist", .03], ["1963", "King taler i|Washington", .24], ["1965", "Nostra aetate", .43], ["1979", "Revolusjon|i Iran", .66], ["1989", "Kommunismen|faller i Polen", .95]], { alt: "Tidslinje: 1956 Ambedkar blir buddhist, 1963 King taler i Washington, 1965 Nostra aetate, 1979 revolusjon i Iran, 1989 kommunismen faller i Polen." }), t: "Fem årstall der religion og politikk møttes" },
    `### USA: to slags prester
    Den 28. august 1963 sto baptistpresten **Martin Luther King jr.** foran en kvart million mennesker i Washington og talte om en drøm. Kirkene var møtesteder, sangen kom derfra, og ikkevolden hadde han lært av både Jesus og Gandhi.

    Men samme år hadde han sittet i fengsel i Birmingham og svart på et åpent brev fra åtte religiøse ledere, sju av dem kristne og én jødisk. De hadde bedt ham vente. King svarte at «vent» nesten alltid har betydd «aldri». Religionen var altså både drivkraft og brems, i samme by, i samme uke.

    ### Vatikanet: en setning etter to tusen år
    I hundrevis av år hadde kristne lært at jødene som folk hadde skyld i Jesu død. Det ble brukt til å forfølge dem. Etter Holocaust begynte flere i kirken å spørre hva denne læren hadde gjort. Den 28. oktober 1965 slo **Det annet Vatikankonsil** i erklæringen *Nostra aetate* fast at det jødiske folket verken den gang eller nå kan få en slik skyld samlet. Her kom endringen innenfra, men den ble utløst av noe utenfra: et folkemord i et Europa fullt av kirker.

    ### Iran: flere revolusjoner i én
    I januar 1979 rømte **sjahen**, kongen av Iran. Han hadde gjort landet mer moderne og hadde støtte fra USA, men motstandere ble fengslet og torturert, og forskjellen på rik og fattig var stor. De som gikk i gatene, var studenter, arbeidere, liberale, kommunister, handelsfolk og religiøse. De var enige om hva de ikke ville ha. Etterpå vant gruppen rundt den religiøse lederen **Khomeini** kampen om makten, og Iran ble en islamsk republikk.

    Mahnaz' foreldre var med i gatene. «De demonstrerte for frihet», sa hun. «Så kom det noen andre regler. Da dro vi.» Religionen ga bevegelsen språk, møtesteder og ledere. Årsakene var også penger, ufrihet og utenlandsk makt. I årene etter har mange iranere, både troende og ikke-troende, protestert mot styret.

    ### Polen: messen som ble et møte
    I 1978 ble en polakk pave, **Johannes Paul 2**. Året etter besøkte han hjemlandet, der et kommunistisk styre ville ha religionen bort. Millioner av mennesker møtte opp. Beata Nowaks mor sto i mengden. «Hun sier at det var første gang hun så hvor mange de var», forteller Beata. Året etter ble fagforeningen *Solidaritet* stiftet, og i 1989 fikk Polen de første delvis frie valgene på over førti år. Paven var én årsak. Dårlig økonomi, modige arbeidere og en ny leder i Sovjetunionen var andre.`,
    { eks: "«Religion førte til revolusjonen i Iran i 1979.» Vurder påstanden slik du ville gjort det til en muntlig prøve.", los: ["**Hva er riktig?** Religiøse ledere og moskeene var viktige for å samle folk, og resultatet ble en islamsk republikk.", "**Hva mangler?** Mange av dem som protesterte, var ikke ute etter et religiøst styre. Undertrykking, ulikhet og sjahens bånd til USA var sterke årsaker.", "**Bytt ut verbet:** «Førte til» sier at religionen gjorde det alene. Prøv «var en av flere årsaker til», «ga språk og ledere til» eller «ble avgjørende for hva som kom etterpå».", "**Svar:** «Religion var en av flere årsaker til revolusjonen, og den ble avgjørende for hva slags styre landet fikk etterpå.»"] },
    { tab: [["I stedet for", "Kan du skrive"], ["Religion førte til …", "Religion var én av flere årsaker til …"], ["Kirken var mot …", "Mange i kirken var mot, mens andre …"], ["Muslimene ville …", "Khomeini og de som støttet ham, ville …"], ["Derfor ble …", "Det bidro til at … Samtidig …"]], t: "Fire bytter som gjør et historiesvar bedre" },
    { regel: "Ingen stor endring har én årsak. Når religion er med, spør: **Hva la den til?** Språk, møtesteder, ledere, mot, regler, eller et påskudd? Og: **Hva hadde skjedd uten?**", navn: "Når du drøfter" },
    { feil: "«Religion er årsaken til de fleste kriger.»", rett: "I mange konflikter er religion med, ofte fordi den viser hvem som er «vi» og «dem». Men land, makt, penger og gammel urett er nesten alltid med også. Den som sier at det *bare* handler om religion, slipper å undersøke resten. Den som sier at religion *ikke* har noe med det å gjøre, slipper også litt for lett." }
  ], oppg: [
    { grad: 4, sp: "Sammenlign religionens rolle i borgerrettskampen i USA og i Polen på 1980-tallet. Velg ett punkt.", svar: "For eksempel *møtesteder*: Både i USA og i Polen var kirken et sted der folk kunne samles når andre steder var lukket for dem. I USA gjaldt det de svarte kirkene i et land der de fleste, også motstanderne, var kristne. I Polen samlet kirken folk mot et styre som var mot religion. I USA måtte King derfor også svare andre religiøse ledere, mens den polske kirken mer kunne stille som én gruppe mot staten." },
    { grad: 5, sp: "Berger tok feil i 1968. Hva kan det lære oss om å spå om religion i 2070? Skriv en spådom på 5–6 setninger, der du sier hva du bygger på, og hva som kunne vise at du tok feil.", svar: "For eksempel: «Jeg tror at færre i Norge er medlemmer av et trossamfunn i 2070, fordi andelen har gått jevnt ned siden 1990-årene. I verden tror jeg andelen troende er omtrent som nå, siden befolkningen vokser mest i land der mange er religiøse. Men Berger bygde også på det han så rundt seg, og overså resten av verden. Jeg kan ta feil hvis en krise får folk til å søke sammen, hvis innvandringen endrer seg, eller hvis nye former for tro ikke blir talt som religion.» Et godt svar har en begrunnelse og et tegn som kunne velte den." }
  ] },

  { navn: "Test deg selv", inn: [
    `Kulturkontoret hadde sendt med teksten som skulle leses fra balkongen den 29. juli 2030. Panelet fikk den utdelt. Etter fem minutter var det bare lyden av penner.`,
    { les: "Utkast til tale fra rådhusbalkongen", av: "Skrevet av kulturkontoret i Elvesund. Ikke godkjent", tekst: `Kjære elvesundinger!

    I dag er det nøyaktig tusen år siden Norge ble kristent. Den dagen i 1030 valgte det norske folk Kristus. Før det levde vi i mørke. Etter det levde vi i fred.

    Kong Olav falt i kampen mot hedningene. Hæren hans var kristen, og fiendene var det ikke. Slik ble troen vår født, og siden har den vært den samme.

    I 1537 krevde folket å få bli lutheranere, og kongen ga etter. Vi har alltid hatt plass til alle som ville tro noe annet, og derfor er vi blitt det frie landet vi er.

    Kristendommen avskaffet slaveriet. Våre misjonærer brakte lyset til Afrika. Vi har mye å være stolte av, og ingenting å beklage.

    La kronen skinne over Elvesund!` },
    `«Det er nok én feil per setning», sa Kari Falch. «Jeg er nesten imponert.»

    «Den siste setningen er riktig», sa Oskar Dahl-Nguyen. «Isopor skinner ikke, men det er i hvert fall bare et ønske.»

    Johannes hadde ikke sagt noe på en stund. «Det er ting her jeg *har* lyst til å feire», sa han. «Jeg er kristen. For meg er det ikke en feil at vi ble det. Men jeg vil ikke at noen skal lese opp for barnebarna mine at vi levde i mørke. Det var folk som bodde her.»

    Det ble stille igjen. Så spurte plass 7 om Johannes kunne si det en gang til, litt saktere.`,
    { les: "Protokoll, sak 2", av: "Ført av Birger Solli, torsdag 24. september", tekst: `**Til stede:** Alle tolv.

    **Vedtak:** Elvesund markerer 2030, men ikke som en feiring av at landet ble kristent. Overskriften blir «Hva skjedde egentlig?», med spørsmålstegn. Skoleelever, menigheter, historielaget og den samiske foreningen lager hver sin del. Kongespillet utgår. Sverdkampen beholdes, fordi barna hadde gledet seg.

    **Kronen** kjøpes ikke. Leverandøren har fått beskjed og tok det pent.` },
    { f: stemmer([["Som foreslått", 2], ["Annet innhold", 7], ["Nei", 2]]), t: "Resultatet i sak 2" },
    { les: "Til vara", av: "Skrevet for hånd nederst på protokollen", tekst: `Før noen spør: Én lapp var blank. Det er lov. B.S.` },
    `### Øv til samtalen: når noen spør «hvorfor?»
    «Hvorfor ble Norge kristent?» er et kort spørsmål med et langt svar. Den som begynner på det første årstallet, blir gjerne sittende fast i 1030. Begynn heller med å si *hvor mange* årsaker du vil snakke om. Da vet både du og den som hører på, hvor dere er.

    > «Jeg vil trekke fram tre årsaker. Den første lå der lenge: kontakt med kristne land. Den andre er makt: Kongene hadde nytte av én lov og én kirke. Den tredje er tvang. Den viktigste mener jeg er den første, for den ville ha virket også uten Olav.»

    Legg merke til den siste setningen. Å ramse opp årsaker er å *gjøre rede*. Å si hvilken som var viktigst, og hvorfor, er å *drøfte*. Mange stanser rett før det, og da er halve jobben gjort.`,
    { eks: "Var reformasjonen i 1537 mest tro eller mest makt? Gå fra å ramse opp til å drøfte.", los: [
      "**Ramse opp:** Kongen hadde vunnet en borgerkrig og trengte penger. Kirken eide mye jord. Luthers tanker hadde spredt seg.",
      "**Sortere:** De to første årsakene handler om makt, den siste om tro.",
      "**Veie:** I Norge var det få som hadde bedt om endringen. Derfor veier makten tyngst *her*. I Tyskland veide troen mer.",
      "**Ta et forbehold:** Kongen var selv overbevist lutheraner. På hans tid var tro og styring av landet nesten samme sak."] },
    { gjor: "Skriv **Sak 2, etter**. Hva ville du ha feiret, markert eller latt være? Bruk minst ett av spørsmålene fra modellen når du begrunner.", navn: "Din stemme, etter" }
  ], oppg: [
    { grad: 2, sp: "Finn fire faktafeil i talen fra balkongen, og rett dem.", svar: "For eksempel: 1) Norge ble ikke kristent på én dag. Det var en prosess over omtrent to hundre år. 2) Det var kristne på begge sider på Stiklestad. 3) Folket krevde ikke reformasjonen i 1537. Den kom som en ordre fra kongen. 4) Det var ikke plass til alle: Religiøse møter uten prestens tillatelse var ulovlige fra 1741 til 1842, og jøder fikk ikke komme til landet før 1851. Troen har heller ikke vært den samme, og i nord levde den samiske religionen videre." },
    { grad: 1, sp: "Hva betyr det å stille et *kontrafaktisk* spørsmål?", svar: "Å spørre hva som ville ha skjedd hvis noe hadde vært annerledes, for å finne ut hvor viktig en årsak var." },
    { grad: 3, sp: "«Kristendommen avskaffet slaveriet.» Skriv setningen om så den blir riktig. Bruk høyst 30 ord.", svar: "For eksempel: «Mange kristne kjempet mot slaveriet og brukte Bibelen, mens andre brukte den til å forsvare det. Opprør, nye ideer og økonomi bidro også til at det tok slutt.»" },
    { grad: 4, sp: "Johannes er kristen og glad for at landet ble det. Máret mener at markeringen lett gjør samene usynlige. Skriv et forslag til *én* post på programmet som begge kunne ha støttet, og forklar hvorfor.", svar: "For eksempel en utstilling med tittelen «Elvesund omkring 1030», med funn og fortellinger om hvem som bodde her, hva de trodde på og hvordan det endret seg. Johannes får vist hva kristendommen betydde, og Máret får vist at den samiske religionen var her og levde videre. Ingen av dem må gi seg på hva de mener om troen." },
    { grad: 5, sp: "Velg én av endringene i kapitlet og hold et foredrag på tre minutter etter modellen: årsaker, aktører, følger og det som ikke endret seg. Avslutt med ett spørsmål du ikke har funnet svar på.", svar: "Sjekk at du har minst to årsaker, både noen som handlet og noen det gikk ut over, én følge ingen hadde ment, og noe som levde videre. Et godt siste spørsmål er ekte. For eksempel: «Hva mistet vi, som ingen skrev ned?»" }
  ] }
  ], sam: [
    "Til en **historisk endring** spør du etter årsaker, aktører, følger og det som *ikke* endret seg.",
    "**Kristningen** av Norge tok omtrent to hundre år. Moster ca. 1024 og Stiklestad 1030 er merkepunkter. Slaget handlet mest om makt.",
    "Endringer kan komme **ovenfra** (reformasjonen 1537), **nedenfra** (Hauge), **utenfra** (innvandring) og **innenfra** (kvinnelige prester 1961).",
    "Religion kan **drive**, **bremse** og **rettferdiggjøre**. Bibelen ble brukt både for og mot slaveriet.",
    "**Misjon** og **kolonialisme** er ikke det samme, men reiste ofte sammen.",
    "På 1900-tallet spilte religion en rolle i borgerrettskampen i USA, i Iran i 1979 og i Polen fram mot 1989.",
    "Skriv «en av flere årsaker til», «samtidig» og «for noen», ikke «førte til» og «alle»."
  ], samf: kanter() }
]; }];
}
