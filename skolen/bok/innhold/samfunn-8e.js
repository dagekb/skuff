/* Samfunnsfag 8, kapittel 5: Demokrati og lov. Lovene er slik de gjelder i desember 2026. Saken i Alkevåg er funnet på. */
{
const H = BOKER["samfunn-8"].h, { LYS, kasse, pil, tl } = H;
// Salen: 27 plasser i halvsirkel med ordfører foran
const salen = () => { let r = `<rect width="640" height="250" rx="10" fill="#e9e4d8"/>`; const rader = [[7, 92], [9, 140], [11, 188]]; for (const [n, R] of rader) for (let i = 0; i < n; i++) { const v = Math.PI - (i + .5) / n * Math.PI, x = 320 + Math.cos(v) * R * 1.45, y = 226 - Math.sin(v) * R; r += `<circle cx="${rd(x)}" cy="${rd(y)}" r="14" fill="#8a4b34" stroke="var(--ink)" stroke-width="2"/><circle cx="${rd(x)}" cy="${rd(y - 3)}" r="6" fill="#f2dfc0"/>`; } r += `<rect x="272" y="196" width="96" height="30" rx="4" fill="#5a6d7a" stroke="var(--ink)" stroke-width="2"/><rect x="284" y="164" width="72" height="22" rx="4" fill="#fff" stroke="var(--ink)" stroke-width="1.6"/>` + F.tx(320, 181, "ordfører", { s: 16 }); return F.svg(640, 250, r, { alt: "Kommunestyresalen i Alkevåg sett ovenfra: 27 plasser i tre buer foran ordførerens bord.", maks: 640 }); };
const nivaaer = () => F.svg(640, 268, [["Staten", "Stortinget og regjeringen", "sykehus, politi, forsvar, NAV, universiteter", LYS.rod], ["Fylkeskommunen", "fylkestinget", "videregående skole, buss, tannhelse", LYS.gul], ["Kommunen", "kommunestyret", "grunnskole, barnehage, eldreomsorg, vann", LYS.gronn]].map(([a, b, c, f], i) => { const y = 6 + i * 88; return `<rect x="10" y="${y}" width="620" height="78" rx="8" fill="${f}" stroke="var(--ink)" stroke-width="2"/>` + F.tx(26, y + 32, a, { s: 22, a: "start" }) + F.tx(614, y + 32, b, { s: 18, a: "end", v: 500 }) + F.tx(26, y + 61, c, { s: 18, a: "start", v: 500 }); }).join(""), { alt: "Tre nivåer. Staten: sykehus, politi, forsvar, NAV og universiteter. Fylkeskommunen: videregående skole, buss og tannhelse. Kommunen: grunnskole, barnehage, eldreomsorg og vann.", maks: 620 });
const domstoler = () => F.svg(640, 270, kasse(190, 8, 260, 64, ["Høyesterett", "siste ord"], { f: LYS.rod, s: 19 }) + kasse(130, 102, 380, 64, ["Lagmannsretten", "seks i landet"], { f: LYS.gul, s: 19 }) + kasse(50, 196, 540, 64, ["Tingretten", "her begynner nesten alle saker"], { f: LYS.gronn, s: 19 }) + pil(320, 196, 320, 168) + pil(320, 102, 320, 74) + F.tx(336, 188, "anke", { s: 18, a: "start" }) + F.tx(336, 94, "anke", { s: 18, a: "start" }), { alt: "Tre nivåer av domstoler. Nederst tingretten, så lagmannsretten og øverst Høyesterett. Pilene mellom dem er merket anke.", maks: 560 });

BOKER["samfunn-8"].mer = [...(BOKER["samfunn-8"].mer || []), () => [
/* ==================== 5 DEMOKRATI OG LOV ==================== */
{
  navn: "Demokrati og lov",
  f: salen(),
  laer: ["Forklare hvem som bestemmer hva i Norge, og hvordan du kan påvirke", "Gjøre rede for velferdssamfunnet og utfordringene det står overfor", "Forklare forskjellen på lover, regler og normer, og hva som skjer når de brytes", "Følge en straffesak og en sivil sak gjennom rettssystemet", "Drøfte når det kan være riktig å bryte en lov, og hva det koster"],
  inn: [
    `I slutten av oktober hadde klassen en sterk sak og ingen makt. «Kan vi ikke bare nekte?» sa Kasper.

    «Nekte hva da?» sa Sunniva. «Det er ikke deres vegg. Det er ikke min heller.»

    Hvem sin er den? Skolen er kommunens. Kommunen styres av 27 mennesker som er valgt av innbyggerne. De er bundet av lover som Stortinget har vedtatt. Og veggen har en opphaver, altså en kunstner, som også har rettigheter etter en lov. Klassen måtte finne ut hvor i dette systemet det går an å dytte.`
  ],
  del: [
  /* ---------- 5A ---------- */
  { navn: "Hvem bestemmer over veggen?", ferd: ["sf8-styring"], km: "KM14716 KM14712", antall: [1, 1, 1, 1, 1], inn: [
    `**Demokrati** betyr folkestyre. I Norge er det **representativt**: Vi velger noen til å styre på våre vegne, og kan bytte dem ut. Det skjer på flere nivåer.`,
    { f: nivaaer(), t: "Tre nivåer med hvert sitt valgte organ. De tre sier aldri nøyaktig det samme om hvem som skal betale." },
    `Hvert fjerde år er det stortingsvalg. To år etter er det valg til kommunestyre og fylkesting. I 2026 er det 15 fylker. I tillegg velger samer med stemmerett **Sametinget**, som har 39 representanter og arbeider for samisk språk, kultur og samfunnsliv.

    ### Tre makter i praksis
    Du kjenner Montesquieus idé fra kapittel 2. Slik er den i Norge:

    - **Stortinget** er den lovgivende makten. De 169 representantene vedtar lover, bestemmer over statsbudsjettet og kontrollerer regjeringen. I **spørretimen** må statsrådene svare på spørsmål for åpne kameraer.
    - **Regjeringen** er den utøvende makten. Den styrer landet til daglig, foreslår de fleste lovene og setter vedtakene ut i livet. Den ledes av statsministeren. De viktigste sakene avgjøres formelt av **Kongen i statsråd**, et møte på Slottet med regjeringen. Kong Haakon leder møtet, men det er regjeringen som bestemmer.
    - **Domstolene** er den dømmende makten. Ingen politiker kan fortelle en dommer hvordan en sak skal ende.

    Pressen blir av og til kalt den fjerde makten. Den vedtar ingenting. Men journalister graver, stiller spørsmål og avslører, og det er vanskelig å styre godt når ingen følger med.`,
    { f: F.soyler([["Ap", 53], ["FrP", 47], ["H", 24], ["SV", 9], ["Sp", 9], ["R", 9], ["MDG", 8], ["KrF", 7], ["V", 3]].map(([n, v]) => [n, v, FARGE.bla]), { over: true, b: 600, h: 210 }), t: "Representanter på Stortinget etter valget i september 2025, partier sortert etter størrelse. Til sammen 169. Kilde: SSB." },
    { tenk: "Det trengs flertall for å vedta en lov. Hvor mange stemmer er det når alle 169 er til stede? Kan de to største partiene i figuren klare det alene, hvis de er enige?", svar: "Flertallet er 85, for 169 : 2 = 84,5. De to største har 53 + 47 = 100, så sammen har de flertall. Ingen parti har det alene." },
    `### Når ingen har flertall
    Fordi ingen parti får over halvparten, må de samarbeide. Partier som styrer sammen, danner en **koalisjon**. Har regjeringspartiene til sammen færre enn 85 representanter, er det en **mindretallsregjering**. Det er vanlig i Norge. Da må regjeringen forhandle med andre partier om hver sak, og også et lite parti kan få stor betydning.

    En regjering trenger ikke flertall *for* seg. Den må bare ikke ha et flertall *mot* seg. Vedtar Stortinget **mistillit**, må regjeringen gå av.

    ### Slik blir en lov til
    1. Noen ser et problem. Det kan være et departement, et parti eller en organisasjon.
    2. Regjeringen lager et forslag og sender det på **høring**, så alle som vil, kan si hva de mener.
    3. Forslaget behandles i en komité på Stortinget.
    4. Stortinget stemmer to ganger, med minst tre dager imellom.
    5. Kongen i statsråd gir forslaget sin godkjenning (*sanksjon*), og det blir lov.

    ### De som påvirker
    Mellom valgene er det mange som vil ha noe. Organisasjoner, bedrifter, fagforeninger, forskere og privatpersoner møter politikere, skriver innlegg og demonstrerer. En **lobbyist** er en som arbeider for å påvirke politikere på vegne av noen. Det er lov, og politikerne trenger ofte kunnskapen deres. Men alle har ikke like mye penger og like gode kontakter, og det er ikke alltid synlig hvem som har snakket med hvem.

    Når du leser et standpunkt, bør du derfor spørre det samme som til en kilde: Hvem sier det, hva har de å vinne, og hvilke verdier bygger de på? To partier kan være enige om alle fakta og likevel ville motsatte ting, fordi de setter ulike verdier høyest.`,
    { eks: "Kommunen vil male over en vegg som klassen vil påvirke saken om. Hvilke veier finnes?", los: ["*Høringen:* Alle kan sende uttalelse innen fristen. Kommunestyret får den sammen med saken.", "*Innbyggerforslag:* Etter kommuneloven må kommunestyret ta stilling til et forslag når to prosent av innbyggerne har skrevet under. I Alkevåg, med 11 412 innbyggere, er det 229 underskrifter. (Er to prosent mer enn 300, holder det med 300.) Også folk uten stemmerett kan skrive under.", "*Ungdomsrådet:* Alle kommuner skal ha et ungdomsråd eller et annet organ som lar unge si meningen sin i saker som gjelder dem.", "*Møtet:* Kommunestyrets møter er åpne. Hvem som helst kan sitte der og høre hvem som sier hva.", "*Politikerne:* En kommunestyrerepresentant er en nabo, en lærer eller en fisker med et verv. Man kan ringe.", "*Avisa:* Et leserinnlegg når dem som ikke går på møter."], navn: "Seks veier inn" },
    `### Rett til å vite
    Den som vil påvirke, må vite noe. Etter **offentleglova** har alle rett til **innsyn** i dokumentene til kommunen og staten. Man trenger ikke si hvem man er eller hvorfor man spør. Noe er unntatt, for eksempel opplysninger om folks helse. Får man nei, kan man klage.

    Mandag 26. oktober skrev Idris det første innsynskravet i sitt liv:`,
    { f: F.kilde("Hei. Jeg ber om innsyn i alle dokumenter kommunen har om veggmaleriet i aulaen ved Alkevåg ungdomsskole, fra 1956 og fram til i dag. Det gjelder også kontrakten med kunstneren.", { slag: "E-post", tittel: "Krav om innsyn", hvem: "Idris, klasse 8B", naar: "26. oktober 2026", tenkt: true }) },
    `### Stemmer det, nytter det
    Ved stortingsvalget i 2025 stemte 80 prosent av dem som hadde stemmerett. Blant 18- og 19-åringene var det 77 prosent, som er høyt. Å la være å stemme er også et valg, men ingen vet hva du mente med det.`,
    { regel: "Stortinget lager lover, regjeringen styrer, domstolene dømmer. Kommuner og fylkeskommuner tar seg av mye av det du møter hver dag. Du kan påvirke hele tiden, ikke bare når det er valg: høring, innbyggerforslag, innsyn, medier og organisasjoner." }
  ], oppg: [
    { grad: 1, sp: "Stat, fylkeskommune eller kommune? a) barnehagen b) videregående skole c) politiet d) sykehuset e) drikkevannet", svar: "a) Kommune. b) Fylkeskommune. c) Stat. d) Stat. e) Kommune. (Noen barnehager og skoler er private, men det er disse som har ansvaret.)" },
    { grad: 2, sp: "Et kommunestyre har 35 medlemmer. a) Hvor mange stemmer er flertall når alle møter? b) Et parti har 14 plasser. Hvor mange til må det få med seg?", svar: "a) 18. b) 4." },
    { grad: 3, sp: "Forklar hvorfor en regjering kan sitte uten at et flertall på Stortinget støtter den. Hva er det som kan felle den?", svar: "Den trenger ikke flertall for seg, bare å unngå et flertall mot seg. Hvis et flertall vedtar mistillit, må den gå av. I praksis må den forhandle for å få vedtatt lover og budsjett." },
    { grad: 4, sp: "Et oljeselskap og en miljøorganisasjon har begge møter med den samme statsråden. a) Hvorfor kan møtene være nyttige for demokratiet? b) Hva kan gjøre dem til et problem? c) Foreslå én regel som ville ha gjort dem bedre.", svar: "a) Statsråden får kunnskap og hører flere syn. b) Noen kan ha mye mer penger og bedre kontakter, og andre får ikke vite hva som ble sagt. c) For eksempel et åpent register over møter, med navn, dato og tema." },
    { grad: 5, sp: "Bør 16-åringer få stemme ved kommunevalg? Norge har prøvd det i noen kommuner. Drøft med minst to argumenter på hver side. Ta for deg hvem som ville fått mer og hvem som ville fått mindre makt, og avslutt med hva som avgjør for deg.", svar: "Et godt svar kan ha med at unge blir berørt av vedtakene, at tidlig vane kan gi høyere deltakelse, at de har plikter som kan bety noe, mot at stemmerett henger sammen med å være myndig, at de kan bli påvirket av skole og foreldre, og at 18 er en tydelig grense. Det sier hva som avgjør, og hvilke fakta som mangler." }
  ] },
  /* ---------- 5B ---------- */
  { navn: "Regningen vi deler", km: "KM14716", inn: [
    `I 2025 brukte stat, fylker og kommuner i Norge 2688 milliarder kroner. Det er omtrent 480 000 kroner per innbygger, også for dem som ble født samme år. Hvor gikk pengene?`,
    { f: H.liggende([["Trygd, pensjon og omsorg", 391, FARGE.bla], ["Helse", 146, FARGE.gronn], ["Næringsliv og vei", 117, FARGE.oransje], ["Styring og gjeld", 102, FARGE.graa], ["Utdanning", 95, FARGE.rosa], ["Forsvar", 63, FARGE.brun], ["Resten", 86, FARGE.gul]]), t: "Slik ble 1000 offentlige kroner brukt i 2025. «Resten» er politi og domstoler, miljø, bolig og kultur. Kilde: SSB, tabell 14669." },
    `### Et sikkerhetsnett for alle
    Et **velferdssamfunn** er et samfunn der fellesskapet har ansvar for at alle får hjelp når de trenger det: skole, sykehus, penger når du er syk eller uten arbeid, og omsorg når du blir gammel. I Norge er staten og kommunene ansvarlige for det meste. Frivillige organisasjoner, familier og private bedrifter gjør også en stor del.

    I 1967 ble mange ordninger samlet i **folketrygden**. Nesten alle som bor i Norge, er med. To ideer ligger bak:

    - **Rettigheter framfor veldedighet.** Hjelpen er noe du har krav på etter loven, ikke noe en snill kjøpmann kan gi eller la være å gi.
    - **For alle.** Barnetrygd, skole og sykehus gjelder både rike og fattige. Da har alle grunn til å passe på at det er bra, og ingen trenger å skamme seg. Noen ytelser er likevel bare for dem med lav inntekt.

    ### Hvem betaler når?
    Tenk på et liv som en konto. De første 19–20 årene koster du fellesskapet penger: barnehage, skole, helsestasjon. Så kommer rundt 45 år der de fleste betaler inn mer enn de får ut. Så koster du igjen. Det går opp så lenge nok folk er i den midterste delen.`,
    { f: F.utvikling([[1986, 4.3], [2100, 1.8]], { navn: "", h: 220, serier: [["i arbeidsfør alder per eldre", [[1986, 4.3], [2026, 3.6], [2050, 2.5], [2075, 1.9], [2100, 1.8]], "lilla"]] }), t: "Hvor mange i alderen 20–66 år det er per person som er 67 eller eldre. Tallene etter 2026 er SSBs framskriving, ikke fakta." },
    `### Utfordringene
    **Flere eldre.** I 2026 var 285 000 mennesker i Norge 80 år eller mer. I 2050 regner SSB med rundt 590 000. At folk lever lenger, er en seier. Men det trengs flere hender i helse og omsorg, akkurat når det blir færre i arbeid per eldre.

    **Folk utenfor.** Mange i arbeidsfør alder er verken i jobb eller utdanning. Noen kan ikke arbeide. Andre vil, men får ikke jobb. Det koster penger, og det koster dem det gjelder, enda mer.

    **Hva vi forventer.** Medisinen blir bedre og dyrere. Hvor mye skal fellesskapet betale for én behandling? Noen må svare på det, og hver krone kan bare brukes én gang.

    **Oljen varer ikke evig.** Oljefondet dekker en del av statsbudsjettet hvert år. Hvor mye som skal brukes nå, og hvor mye som skal spares til dem som ikke er født, er et spørsmål om rettferdighet mellom generasjoner.

    ### Hva kan gjøres?
    Politikerne er stort sett enige om at det finnes en utfordring. De er uenige om løsningen, og uenigheten handler om verdier.`,
    { tab: [["Forslag", "Argument for", "Argument mot"], ["Høyere skatt", "Fellesskapet får råd til mer, og de som har mest, kan bidra mest", "Kan gjøre det mindre lønnsomt å arbeide og starte bedrifter"], ["Færre eller mindre ytelser", "Mer penger igjen til dem som trenger det mest", "Rammer dem som har minst fra før"], ["Arbeide lenger", "Friske folk kan bidra i flere år", "Vanskelig for dem med tungt arbeid"], ["Mer privat", "Konkurranse kan gi bedre og billigere tjenester", "Overskudd kan gå til eiere, og forskjellene kan øke"], ["Ny teknologi", "Færre hender kan hjelpe flere", "En maskin holder deg ikke i hånda"]], t: "Fem forslag som ofte kommer opp. De fleste ønsker en blanding. Det er blandingen de er uenige om." },
    { feil: "«Velferdsstaten er gratis.»", rett: "Det er gratis å bryte beinet i den forstand at sykehuset ikke sender deg en stor regning. Men regningen finnes. Den er betalt av skatter, avgifter og oljepenger. Å si at noe er «gratis», skjuler et valg om hvem som betaler." },
    { snakk: "To pasienter trenger hver sin behandling, og det er penger til én. Den ene er 9 år, den andre 74. Hvilke opplysninger ville dere hatt før dere bestemte? Er det noen opplysninger dere ikke vil at de som bestemmer, skal bruke? I Norge skal prioritering bygge på nytte, kostnad og hvor alvorlig sykdommen er." },
    { regel: "Velferdssamfunnet flytter penger mellom mennesker, og mellom ulike deler av det samme livet. Det er avhengig av at nok folk arbeider, og av at folk stoler på at andre også bidrar." }
  ], oppg: [
    { grad: 1, sp: "Hvilken av disse er *ikke* en vanlig del av velferdsordningene i Norge? a) sykehusbehandling b) gratis grunnskole c) barnetrygd d) gratis ferie", svar: "d) gratis ferie" },
    { grad: 2, sp: "Bruk søylene. Hvor mange av 1000 kroner gikk til helse og utdanning til sammen? Hvor mange ganger så mye gikk til trygd, pensjon og omsorg som til utdanning?", svar: "146 + 95 = 241 kroner. 391 : 95 ≈ 4 ganger så mye." },
    { grad: 3, sp: "Forklar sammenhengen mellom befolkningspyramiden for Norge i kapittel 4 og grafen over i dette delkapitlet.", svar: "De brede midtre trinnene i pyramiden flytter seg oppover etter hvert som folk blir eldre, og det kommer færre etter dem fordi fruktbarheten er lav. Derfor blir det færre i arbeidsfør alder per eldre." },
    { grad: 4, sp: "Velg to av de fem forslagene. Hvilke verdier ligger bak argumentet for og argumentet mot? Bruk ord som *frihet*, *likhet*, *trygghet*, *ansvar* og *rettferdighet*.", svar: "For eksempel høyere skatt: For bygger på likhet og trygghet for alle. Mot bygger på frihet til å bestemme over egne penger, og på at innsats skal lønne seg. Arbeide lenger: For bygger på ansvar for fellesskapet, mot på rettferdighet overfor dem som har slitt seg ut." },
    { grad: 5, sp: "Du har 1000 kroner av fellesskapets penger og skal fordele dem på de sju postene i figuren. Du må øke minst én post med 50 kroner. Skriv budsjettet ditt, forklar hvor du tok pengene fra, og skriv protesten du ville ha fått fra dem som mistet dem.", svar: "Et godt svar går opp i nøyaktig 1000, begrunner valget med en utfordring fra teksten, og lar protesten få et ordentlig argument." }
  ] },
  /* ---------- 5C ---------- */
  { navn: "To ord på en vegg", ferd: ["sf8-lov"], km: "KM14715", antall: [1, 1, 1, 1, 1], inn: [
    `Mandag 9. november var det noen som hadde vært i aulaen før vaktmesteren. Under maleriet, på den hvite kanten over scenen, sto det med rød sprayboks: **HAN SOLGTE**. Setningen var ikke ferdig. Malingen hadde ikke truffet selve bildet.

    Saken om side 41 hadde altså spredt seg. En gutt i tiende klasse, 15 år gammel, meldte seg selv etter to dager. Hva burde skje med ham? For å svare må du kjenne tre slags regler.`,
    { tab: [["", "Hvem lager den?", "Hva skjer når den brytes?"], ["**Lov**", "Stortinget. Gjelder alle i landet", "Politi og domstoler kan reagere med straff"], ["**Regel**", "En skole, et lag, en familie. Gjelder der", "Anmerkning, utvisning av banen, samtale"], ["**Norm**", "Ingen og alle. Uskreven", "Blikk, latter, taushet, å bli holdt utenfor"]], t: "En handling kan bryte alle tre på en gang. Å stjele fra en venn gjør det." },
    `En reaksjon kalles **sanksjon**. **Formelle** sanksjoner er bestemt på forhånd: bot, fengsel, anmerkning, rødt kort. **Uformelle** kommer fra folk rundt deg: et løftet øyebryn, et tomt sete ved siden av deg. Sanksjoner kan også være **positive**, som ros, premier og et nikk. Normene du merker best, er dem du nettopp har brutt.

    Normer kan være gode, som at man hjelper en som har falt. De kan også holde noen nede. En klasse kan ha en norm om at man ikke sier fra. Den står ingen steder, og alle vet om den.`,
    `### Hva sier loven om spraying?
    Etter straffeloven § 351 er det **skadeverk** å skade eller ødelegge noe som tilhører en annen. Straffen er bot eller fengsel inntil ett år. § 353 sier at mindre skadeverk straffes med bot, og nevner særlig den som tilsmusser en gjenstand som tilhører andre. Malingen lot seg vaske bort, så saken hører til der. Hadde den truffet maleriet fra 1957, kunne det ha vært noe helt annet.

    Hvor gammel du er, betyr mye.`,
    { tab: [["Alder", "Hva gjelder i Norge i 2026?"], ["13 år", "Kan ha lett arbeid. Kan selv samtykke til at mange nettjenester bruker opplysninger om en"], ["15 år", "Kan bli straffet. Bestemmer selv over valg av utdanning og medlemskap i foreninger"], ["16 år", "Seksuell lavalder. Kan begynne å øvelseskjøre med bil"], ["18 år", "Myndig: kan stemme, inngå avtaler, kjøpe øl og vin og ta førerkort for bil"], ["20 år", "Kan kjøpe brennevin"]], t: "Lover endrer seg. En ny barnelov er vedtatt, og når den begynner å gjelde, bestemmer man over medlemskap i foreninger fra man er 12 år. I desember 2026 var datoen ikke satt." },
    `At den **kriminelle lavalderen** er 15 år, betyr ikke at alt er lov til da. Politiet kan ta seg av saken, barnevernet kan bli koblet inn, foreldre får beskjed, og du kan måtte betale erstatning. Det betyr at du ikke kan straffes. Tanken er at barn ikke skal bære det samme ansvaret som voksne.

    ### Fra anmeldelse til dom
    En **straffesak** er staten mot en person. En **sivil sak** er en uenighet mellom to parter, for eksempel om arv, oppsigelse eller en ødelagt vare. I en straffesak er det påtalemyndigheten som må bevise at den tiltalte er skyldig. Klarer den ikke det utover enhver rimelig tvil, skal den tiltalte frikjennes. Det er altså ikke du som må bevise at du er uskyldig.`,
    { f: domstoler(), t: "Den som er uenig i en dom, kan **anke** til neste nivå. Høyesterett velger selv de fleste sakene den tar, og der er dommen endelig." },
    `At alle skal behandles likt, etter kjente lover, av en uavhengig domstol, og ha rett til forsvarer, kalles **rettssikkerhet**. En stat som følger dette, er en **rettsstat**. Prøven på en rettsstat er ikke hvordan den behandler dem folk liker. Det er hvordan den behandler dem folk er rasende på.

    ### Å gjøre det godt igjen
    Særlig når den som har gjort noe galt, er ung, kan saken sendes til **konfliktrådet**. Der møtes partene, med en megler, og prøver å bli enige om hvordan skaden kan rettes opp. Begge må være med frivillig.

    Noen uker senere møttes gutten, rektor og vaktmesteren i Alkevåg. Gutten fortalte hvorfor han hadde gjort det. Vaktmesteren fortalte at det var han som måtte stå på knærne med løsemiddel klokka seks om morgenen, ikke Engelbret Rafn. De ble enige om at gutten skulle hjelpe til med vask på skolen i to uker. Når en slik avtale er holdt, er straffesaken som regel over.

    ### Konsekvenser har rekkevidde
    Tenk på følger som ringer i vann. For *den som gjorde det*: samtale, vask, kanskje en bot, og i verste fall en dom som dukker opp når arbeidsgiveren ber om politiattest. For *andre*: vaktmesterens morgen, elever som ble skremt, en sak som nå handlet om spray i stedet for historie. For *samfunnet*: penger, og litt mindre tillit. Noen følger kommer på **kort sikt**, andre på **lang sikt**.

    De vanligste lovbruddene er langt fra film. I 2025 ble det anmeldt nesten 349 000 lovbrudd i Norge, og en tredel var tyveri.`,
    { feil: "«Det er lov å dele et bilde videre når noen andre alt har lagt det ut.»", rett: "Nei. Å dele krenkende eller åpenbart private bilder av noen uten lov er straffbart, også for den som bare sender videre (straffeloven § 267 a). Straffen er bot eller fengsel inntil ett år. Den som er på bildet, har aldri skylden for at andre delte det. Hjelp finnes hos Alarmtelefonen for barn og unge, 116 111, og på slettmeg.no." },
    { tenk: "En 14-åring og en 15-åring gjør skadeverk sammen. Hvilke følger kan bli like for dem, og hvilken kan bare den ene få?", svar: "Begge kan få politiet på døra, samtale med foreldre og barnevern, krav om erstatning og reaksjoner fra skolen. Begge kan også være med i konfliktråd hvis alle vil. Bare 15-åringen kan straffes, for den kriminelle lavalderen er 15 år." },
    { regel: "Lover lages av Stortinget, regler av den som styrer et sted, normer av oss alle. Formelle og uformelle sanksjoner får folk til å følge dem. Vurder alltid følger på kort og lang sikt, og for flere enn den som gjorde det." }
  ], oppg: [
    { grad: 1, sp: "Lov, regel eller norm? a) Man må ha lys på sykkelen i mørket. b) Man sier «takk for maten». c) Ingen sko i gymsalen.", svar: "a) Lov (eller forskrift, som bygger på en lov). b) Norm. c) Regel." },
    { grad: 2, sp: "Gi et eksempel på a) en formell negativ sanksjon, b) en uformell negativ sanksjon, c) en uformell positiv sanksjon.", svar: "For eksempel: a) Bot for å kjøre for fort. b) Folk slutter å snakke når du kommer. c) Noen smiler og sier at det var bra gjort." },
    { grad: 3, sp: "Straffesak eller sivil sak? a) To naboer er uenige om hvor grensen går. b) En kvinne er tiltalt for bedrageri. c) En elev krever at gutten som ødela sykkelen hans, betaler for den. d) En mann har kjørt i fylla.", svar: "a) Sivil. b) Straffesak. c) Sivil (kravet om penger), men skadeverket kan også bli en straffesak. d) Straffesak." },
    { grad: 4, sp: "Noen på skolen mente at gutten burde få bot og en dom, «så de andre lærer». Andre mente at konfliktrådet var riktig. Hva er tanken bak hvert av synene, og hvilke følger på lang sikt kan hvert av dem få?", svar: "Bot og dom skal virke avskrekkende og viser at loven gjelder alle, men kan følge ham lenge og gjøre det vanskelig å få jobb. Konfliktråd skal gjøre opp skaden og gi ansvar, og kan gi bedre forhold etterpå, men noen kan synes at det er for mildt. Et godt svar sier hva man ønsker å oppnå." },
    { grad: 5, sp: "En rettsstat må av og til frifinne en som sannsynligvis er skyldig, fordi bevisene ikke holder. Forklar hvorfor vi har valgt det slik, og hva alternativet ville ha betydd. Er det et rimelig valg?", svar: "Et godt svar forklarer at det er verre å straffe en uskyldig enn å la en skyldig gå, at staten har mye mer makt enn den enkelte, og at kravet beskytter alle. Alternativet er at mistanke er nok, slik det var under Terroren i Frankrike. Mot dette kan man sette ofrenes behov for rettferdighet. Svaret veier og konkluderer." }
  ] },
  /* ---------- 5D ---------- */
  { navn: "Når loven er feil", km: "KM14714 KM14715 KM14699", inn: [
    `«Men han gjorde det jo for noe viktig», sa Ylva. «Claudette Colvin brøt også loven.»

    2. mars 1955 satt femten år gamle Claudette Colvin på bussen hjem fra skolen i Montgomery i USA. Loven der sa at svarte måtte reise seg når hvite trengte setet. I februar hadde klassen hennes lært om svart historie og om rettighetene i USAs grunnlov. Hun ble sittende. To politimenn dro henne av bussen og satte på henne håndjern.

    Ni måneder senere gjorde Rosa Parks det samme, og hennes navn kom i bøkene. Bevegelsen hadde ment at en tenåring var lett å angripe i pressen. Men det var Colvin og tre andre kvinner som gikk til sak. I november 1956 slo Høyesterett i USA fast at reglene på bussene i Montgomery brøt med landets grunnlov. Colvin døde i januar 2026, 86 år gammel.`,
    `### Sivil ulydighet
    Å bryte en lov åpent og uten vold fordi man mener at den er urett, kalles **sivil ulydighet**. De som har brukt det og fått ettertiden med seg, har som regel fulgt noen krav til seg selv:

    - Man gjør det **åpent** og tar imot straffen.
    - Man bruker **ikke vold**.
    - Man har prøvd de **lovlige veiene** først, eller de er stengt for en.
    - Lovbruddet har **sammenheng** med uretten.

    Svarte i Alabama ble i praksis hindret i å stemme. De kunne ikke bare velge andre politikere. Det er en viktig del av regnestykket.`,
    { tab: [["", "Claudette Colvin", "Gutten med sprayen"], ["Åpent?", "Ja, midt på dagen", "Nei, men han meldte seg"], ["Vold?", "Nei", "Nei, men skade på andres eiendom"], ["Lovlige veier?", "Stengt i praksis", "Åpne: høringen varte til 27. november"], ["Hang det sammen med uretten?", "Ja, hun brøt selve regelen som var urett", "Delvis"]], t: "Å sammenligne er ikke å si at to ting er like. Det er å finne ut hvor de er ulike." },
    `### Lover som forsvant
    Også norske lover har vært urett. Fram til 1972 sa § 213 i straffeloven at sex mellom menn var straffbart. Få ble dømt de siste årene, men loven virket likevel hver dag. Den gjorde det farlig å si hvem man var glad i. Den ga andre rett til å se ned på dem det gjaldt.

    Foreningen Det Norske Forbundet av 1948 hadde lenge arbeidet i det stille, med dekknavn. I 1960-årene sto **Kim Friele** fram med fullt navn, i radio og aviser, skrev, holdt foredrag og møtte politikere. I 1972 opphevet Stortinget paragrafen. Senere har det kommet lover mot diskriminering, og i 2009 fikk par av samme kjønn rett til å gifte seg.

    Ingen brøt inn noe sted. De brukte ytringsfriheten fra 1814, og det tok over tjue år.`,
    `### Når normen endrer seg før loven, og omvendt
    I 1973 røykte 42 prosent av de voksne i Norge hver dag. Det ble røykt på lærerværelser, på fly og på sykehus. I 2026 er det 6 prosent.`,
    { f: F.utvikling([[1973, 42], [1980, 36], [1990, 35], [2000, 31], [2004, 26], [2010, 19], [2015, 13], [2020, 9], [2026, 6]], { enhet: "prosent", navn: "", h: 230 }), t: "Andel av befolkningen (16–79 år) som røyker daglig. Røyking ble forbudt mange steder i 1988 og på serveringssteder i 2004. Kilde: SSB." },
    `Var det loven som gjorde det? Kurven falt før forbudene også. Forskning på lungekreft, høyere avgifter, skolekampanjer og ny kunnskap om passiv røyking virket sammen. I 2004 sa mange at forbudet på restauranter aldri ville bli fulgt. Etter kort tid var det blitt en norm, og i dag ville folk ha reagert uten noen lov. Slik kan en lov være med på å lage en norm, og en norm gjøre en lov mulig.

    ### Hva som får til endring
    Se på de fem kampene du har lest om: slaveriet på St. Croix, fyrstikkarbeiderne, stemmeretten for kvinner, bussene i Montgomery og § 213. De er svært ulike. Likevel går noe igjen: Noen få begynte, og ble ledd av eller straffet. De organiserte seg. De brukte et språk makthaverne alt sa at de trodde på. Og de traff et tidspunkt da noe annet også var i bevegelse.

    ### Det som kom i posten
    Onsdag 4. november hadde Idris fått svar på innsynskravet. Det var tre dokumenter. Det første var kontrakten fra 1957. Det andre var avisutklippet. Det tredje var en side fra kommunens **journal**, listen over alle brev inn og ut:`,
    { f: F.kilde("3. sept. 1957. Inn. Fra frk. A. Teistnes, Bergen. Vedr. veggmaleri i skolens aula og avisens omtale av samme. Til formannen. Ikke besvart.", { slag: "Fra postjournalen", hvem: "Alkevåg kommune", naar: "1957", tenkt: true }) },
    `Selve brevet var ikke der. Saksbehandleren skrev at det ikke fantes i arkivet, og la til: «Beklager. Jeg har lett i to dager.»

    Avisa kom ut 26. august. Åtte dager senere lå det altså et brev fra kunstneren på kommunens bord. Hun ville si noe om det som sto der. Ingen svarte.

    Så fant Ylva en paragraf. Etter åndsverkloven § 109 skal opphaveren få **varsel i rimelig tid** hvis et originalt kunstverk må ødelegges, så sant hen er i live og det kan gjøres uten særlig ulempe. «Har noen varslet Aslaug Teistnes?» skrev hun til kommunen.

    Svaret kom dagen etter: «Vi har gått ut fra at kunstneren er død.»

    «Hvordan vet dere det?» skrev Idris.`,
    H.utkast(5, `Vi har fått innsyn i saken fra 1957. 3. september det året fikk kommunen et brev fra kunstneren, Aslaug Teistnes, om maleriet og avisas omtale. Brevet er borte, og det ble aldri besvart. Vi ber kommunen undersøke om hun lever, og varsle henne slik åndsverkloven § 109 krever, før noen bestemmer at bildet skal ødelegges.`),
    `### Test deg selv
    Oppgavene under er blandet fra hele kapitlet.`
  ], oppg: [
    { grad: 1, sp: "Hvilket ord passer? a) En reaksjon på noe noen gjør. b) Partier som styrer sammen. c) En dom prøves på nytt på neste nivå. d) Retten til å se kommunens dokumenter.", svar: "a) sanksjon, b) koalisjon, c) anke, d) innsyn" },
    { grad: 2, sp: "En kommune har 8000 innbyggere. Hvor mange underskrifter trengs for et innbyggerforslag? Enn i en kommune med 60 000?", svar: "To prosent av 8000 er 160. To prosent av 60 000 er 1200, men 300 er alltid nok, så der holder det med 300." },
    { grad: 3, sp: "Les av grafen over røyking. Hvor mange prosentpoeng falt andelen fra 1973 til 2000, og fra 2000 til 2026? I hvilken av de to periodene falt den raskest per år? Hva kan forklare det?", svar: "Fra 1973 til 2000: 42 − 31 = 11 prosentpoeng på 27 år, omtrent 0,4 i året. Fra 2000 til 2026: 31 − 6 = 25 prosentpoeng på 26 år, nesten 1 i året. Forbudet i 2004, høyere avgifter, mer kunnskap og endrede normer kan forklare det. Snus og andre vaner kan også ha noe å si." },
    { grad: 4, sp: "Finn alt som er galt: «Stortinget er den utøvende makten. Det har 165 representanter, og statsministeren leder møtene. Når Stortinget har stemt én gang, er en ny lov ferdig.»", svar: "Stortinget er den lovgivende makten. Det har 169 representanter. Møtene ledes av stortingspresidenten (eller en visepresident), ikke av statsministeren. En lov må behandles to ganger med minst tre dager imellom, og sanksjoneres av Kongen i statsråd." },
    { grad: 5, sp: "Var det gutten med sprayboksen gjorde, sivil ulydighet? Drøft med de fire kravene i teksten. Ta til slutt stilling til om det var *riktig*, som er et annet spørsmål enn om det var ulovlig.", svar: "Et godt svar går gjennom kravene: Han gjorde det i det skjulte, men meldte seg. Han brukte ikke vold, men skadet andres eiendom. De lovlige veiene var åpne. Handlingen hadde bare delvis sammenheng med uretten. Mange vil si at det ikke fyller kravene. Om det var riktig, avhenger av hva man legger vekt på, for eksempel oppmerksomheten det ga, mot at det tok fokus fra saken og gikk ut over vaktmesteren." }
  ] }
  ],
  sam: ["Stortinget er den lovgivende makten, regjeringen den utøvende og domstolene den dømmende. 85 av 169 er flertall.", "Kommune, fylkeskommune og stat har ulike oppgaver. Du kan påvirke med høring, innbyggerforslag, innsyn, medier, organisasjoner og stemmeseddel.", "Velferdssamfunnet deler regningen. Flere eldre og færre i arbeid per eldre er en stor utfordring.", "Lover, regler og normer brytes med ulike sanksjoner: formelle og uformelle, negative og positive.", "Den kriminelle lavalderen er 15 år. En dom kan ankes fra tingretten til lagmannsretten og videre til Høyesterett.", "Rettssikkerhet betyr likhet for loven, uavhengige domstoler og at staten må bevise skylden.", "Lover kan være urett og bli endret. Det skjer når noen organiserer seg, begrunner og holder ut."]
}
]];
}
