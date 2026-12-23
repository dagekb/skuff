/* Samfunnsfag 10, kapittel 4: En klode i endring. Hode, tegninger og ordliste står i samfunn-10.js.
   Tall: NOAA (CO₂), WMO, SSB (norske utslipp), Verdensbanken, UN IGME (barnedødelighet), FNs utviklingsprogram (HDI 2026), USGS (kobolt), Our World in Data (solceller), slått opp 23. desember 2026. */
{
const K = BOKER["samfunn-10"].K, { LYS, tl, kasse, pil } = K;
const kurve = () => F.utvikling([[1960, 316.9], [1970, 325.7], [1980, 338.8], [1990, 354.5], [2000, 369.7], [2010, 390.1], [2020, 414.2], [2025, 427.4]], { enhet: "deler CO₂ per million deler luft", farge: "rod", fraNull: false, b: 560, h: 270 });
const perperson = () => K.liggende([["Qatar", 43, "rod"], ["USA", 13.6, "rod"], ["Kina", 9.3, "oransje"], ["Norge", 7.2, "oransje"], ["Verden i snitt", 4.7, "graa"], ["India", 2.2, "gul"], ["Malawi", 0.2, "gronn"]], { nb: 170, des: 1, enhet: "tonn", alt: "Utslipp av CO₂ per person i 2024: Qatar 43 tonn, USA 13,6, Kina 9,3, Norge 7,2, verden i snitt 4,7, India 2,2 og Malawi 0,2 tonn." });
// Livet til en telefon: hvor mye av utslippet som kommer når
const telefon = () => { const D = [["Lage den", 76, LYS.rod], ["Frakte den", 4, LYS.gul], ["Lade den", 18, LYS.bla]]; let x = 10; return F.svg(640, 128, D.map(([n, p, f]) => { const b = p * 6.3, g = `<rect x="${rd(x)}" y="34" width="${rd(b)}" height="50" fill="${f}" stroke="var(--ink)" stroke-width="2"/>` + (p > 10 ? `<g style="--ink:#1d1a24">${tl(x + b / 2, 59, n + ": " + p + " %", { s: p > 30 ? 20 : 17, v: 800 })}</g>` : F.linje(x + b / 2, 84, x + b / 2, 98, { b: 2 }) + F.tx(x + b / 2, 116, "Frakte den: 4 %", { s: 17 })); x += b; return g; }).join("") + F.tx(10, 22, "55 kilo i alt, regnet av produsenten selv", { s: 18, a: "start" }), { alt: "Utslippene fra en mobil fordelt på livet dens: 76 prosent når den lages, 4 prosent på frakt og 18 prosent på lading.", maks: 620 }); };
// Aldersdeling i fire land
const aldre = () => { const D = [["Niger", 46, 51, 3], ["Bangladesh", 28, 65, 7], ["Norge", 16, 65, 19], ["Sør-Korea", 10, 70, 20]], F3 = [LYS.gul, LYS.bla, LYS.lilla]; return F.svg(640, 256, [["Under 15 år", 130], ["15–64 år", 330], ["65 år og over", 480]].map(([t, x], i) => `<rect x="${x}" y="6" width="20" height="20" fill="${F3[i]}" stroke="var(--ink)" stroke-width="1.8"/>` + F.tx(x + 28, 22, t, { s: 17, a: "start", v: 600 })).join("") + D.map(([n, ...p], j) => { let x = 130; const y = 42 + j * 53; return F.tx(120, y + 27, n, { s: 18, a: "end" }) + p.map((q, i) => { const b = q * 5, g = `<rect x="${x}" y="${y}" width="${b}" height="40" fill="${F3[i]}" stroke="var(--ink)" stroke-width="2"/>` + (q > 5 ? `<g style="--ink:#1d1a24">${F.tx(x + b / 2, y + 27, q + " %", { s: 18, v: 700 })}</g>` : ""); x += b; return g; }).join(""); }).join(""), { alt: "Andel av befolkningen etter alder i 2025. Niger: 46 prosent under 15 år, 51 prosent mellom 15 og 64 og 3 prosent over 65. Bangladesh: 28, 65 og 7. Norge: 16, 65 og 19. Sør-Korea: 10, 70 og 20.", maks: 620 }); };

BOKER["samfunn-10"].mer = [...(BOKER["samfunn-10"].mer || []), () => [
/* ==================== 4 EN KLODE I ENDRING ==================== */
{
  navn: "En klode i endring",
  f: K.rad([15, 16, 17]),
  laer: ["Forklare hvordan teknologi har skapt klimaproblemet og er en del av løsningen", "Vurdere klimatiltak og drøfte hvem som bør gjøre mest", "Undersøke en sak fra tre sider: miljø, mennesker og økonomi", "Forklare hvorfor levekår er ulike, med politiske, geografiske og historiske årsaker", "Lese hva alderen på en befolkning forteller om framtiden"],
  inn: [
    { f: K.brev(["Når visste dere det?"]), t: "Mottakerens spørsmål til kapittel 4." },
    `Spørsmålet er kort, og det er ikke vennlig ment. Mottakeren lever i det klimaet dere lager nå.

    Svaret er at noen visste det lenge før alle visste det, og at det tok tid fra vi visste til vi gjorde noe. I dette kapitlet kan du måle hvor lang tid. Det finnes også et svar som er bedre enn folk flest tror. Begge deler må med i boksen.`
  ],
  del: [
  /* ---------- 4A ---------- */
  { navn: "En flaske luft", ferd: ["sf10-klima"], km: "KM14708 KM14702", antall: [1, 1, 1, 0, 0], inn: [
    { f: K.ting(15), t: "Ting 15: en flaske luft fra 2026.", side: true },
    `Noen har alt hatt ideen din. På nordvestspissen av Tasmania i Australia ligger Cape Grim, der vinden kommer rett fra havet. Siden 26. april 1978 har forskere fylt ståltanker med luft, fire til seks ganger i året, og satt dem på lager. Det er over 170 tanker nå.

    Tankene er en tidskapsel til forskere som ennå ikke er født. De skal kunne lete etter stoffer ingen har tenkt på ennå.

    I luften fra det året du ble født, 2011, var det 392 deler **CO₂** per million. I 2025 var det 427.`,
    { f: kurve(), t: "CO₂ i luften, målt på Mauna Loa på Hawaii. Aksen begynner ikke på null, så stigningen ser brattere ut enn den er. Den er likevel stor nok: 35 prosent siden 1960. Kilde: NOAA." },
    `### Hvem visste når?
    CO₂ holder på varmen. Når vi brenner kull, olje og gass, blir det mer av den, og jorda blir varmere. Det er ikke ny kunnskap.`,
    { f: K.linje([["1896", ["Svensk forsker", "regner på det"]], ["1958", ["Målingene", "starter"]], ["1977", ["Oljeselskap får vite", "det av egne forskere"]], ["1988", ["FN oppretter", "klimapanelet"]], ["1997", ["Kyotoavtalen"]], ["2015", ["Parisavtalen"]]], { alt: "Tidslinje: 1896 svensk forsker regner på det, 1958 målingene starter, 1977 oljeselskap får vite det av egne forskere, 1988 FN oppretter klimapanelet, 1997 Kyotoavtalen, 2015 Parisavtalen." }), t: "Kunnskapen kom steg for steg. Avstanden mellom merkene er ikke i riktig målestokk." },
    `Fra 1977 varslet forskere i det amerikanske oljeselskapet Exxon sin egen ledelse. I 2023 gikk andre forskere gjennom de gamle papirene. Mellom 63 og 83 prosent av spådommene fra 1977 til 2003 hadde stemt. Utad sa selskapet i mange år at saken var usikker.

    Parisavtalen fra 2015 sier at oppvarmingen skal holdes godt under 2 grader, helst 1,5. 2024 var 1,55 grader varmere enn slutten av 1800-tallet og det varmeste året som er målt. Både 2023, 2024 og 2025 var varmere enn alle år før dem. Ett år over 1,5 bryter ikke avtalen, for den gjelder snittet over mange år. Men det viser hvor vi er.

    ### Teknologien som skapte det, og den som kan rette på det
    Kull, olje og gass ga oss varme hus, mat året rundt og sykehus. Det er derfor det er vanskelig å slutte. Ny teknologi kan endre det regnestykket. I 1976 kostet solceller rundt 100 dollar for hver watt de kunne gi. I 2025 kostet de 12 cent, over 800 ganger mindre.

    I Norge var nesten 95 prosent av de nye personbilene i 2025 elbiler. Det skjedde fordi batteriene ble bedre, og fordi politikerne gjorde bilene billigere og ladingen enklere. Teknologi endrer samfunnet når den møter en regel, en pris eller en vane.`,
    { tab: [["Virkemiddel", "Slik virker det", "Innvending"], ["**CO₂-avgift**", "Det koster å slippe ut", "Rammer dem med dårlig råd hardest hvis de ikke får noe igjen"], ["**Klimakvoter**", "Bedrifter må ha en kvote for hvert tonn. Det blir færre for hvert år", "Bedrifter kan flytte til land uten kvoter"], ["Forbud og krav", "Alle må følge samme regel", "Mindre frihet til å finne egne løsninger"], ["Støtte", "Det grønne valget blir billigere", "Alle betaler over skatten. Noen ville ha gjort det uansett"]], t: "Fire måter å få ned utslippene på. De fleste land bruker litt av hver." },
    `Å få ned utslippene heter **utslippskutt**. Å gjøre seg klar for det som alt er i gang, heter **klimatilpasning**: større rør for regnvannet, hus lenger unna elva. Norge er blitt 1,4 grader varmere siden 1901 og har fått 21 prosent mer nedbør. Vi trenger begge deler.

    Det haster fordi noen endringer forsterker seg selv. Når hvit is smelter, blir havet mørkere og tar opp mer varme. Da smelter mer is. Det kalles en **tilbakekobling**.`,
    { eks: "Norge har lovet å kutte utslippene med minst 55 prosent innen 2030, regnet fra 1990. Hvordan ligger landet an?", los: ["*Start:* 51,2 millioner tonn i 1990. *I 2025:* 44,0 millioner tonn.", "*Kuttet hittil:* 51,2 − 44,0 = 7,2 millioner tonn. Det er 14 prosent på 35 år.", "*Målet:* 55 prosent kutt gir 23,0 millioner tonn i 2030.", "*Det som mangler:* 44,0 − 23,0 = 21,0 millioner tonn på fem år, altså rundt 4 i året. Til nå har snittet vært 0,2 i året.", "*Hva tallene ikke sier:* Målet skal nås sammen med EU, så noe av kuttet kan skje i andre land. Og siden utslippene fra olje og gass regnes der den *brennes*, er det meste av den norske oljen ikke med i Norges regnskap.", "*Konklusjon:* Kuttet hjemme må gå mye raskere enn før, eller så må Norge betale for kutt andre steder. Hvilken av dem som er best, er politikerne uenige om."] },
    `### Hvem skal gjøre mest?`,
    { f: perperson(), t: "Tonn CO₂ per person i 2024, regnet der utslippet skjer. Kilde: Verdensbanken. Kina slipper ut mest i alt. Tallet per person sier noe annet." },
    `Alle land vil ha en rettferdig fordeling. De mener bare ulike ting med ordet:
    - **Etter skyld:** De som har sluppet ut mest siden 1800-tallet, bør kutte mest. Det rammer Europa og USA.
    - **Etter dagens utslipp:** De som slipper ut mest nå, må kutte mest. Det rammer også Kina.
    - **Etter evne:** De rikeste bør betale, uansett hvor det kuttes. Det rammer Norge.
    - **Etter behov:** Fattige land må få bruke noe energi for å løfte folk ut av fattigdom, slik vi har gjort.

    På klimamøtet i Antalya i november 2026 ble landene enige om mange enkeltsaker, men ikke om hovedvedtaket. Uenigheten handler sjelden om temperaturen. Den handler om regningen.`,
    { snakk: "Mange kjenner på uro når de leser om klima. Det er ikke rart, og det er ikke noe galt med deg. To ting er sanne samtidig: Det er alvorlig, og hver tidels grad vi slipper, betyr noe. Uro blir lettere å bære når man gjør noe sammen med andre, og når man tar fri fra den innimellom. Snakk med noen hvis den tar for stor plass." }
  ], oppg: [
    { grad: 1, sp: "Hvor mye CO₂ var det i luften i 1960 og i 2025? Hvor mange deler per million har det økt med?", svar: "Rundt 317 deler per million i 1960 og 427 i 2025. Økningen er rundt 110." },
    { grad: 2, sp: "Er dette utslippskutt eller klimatilpasning? a) En kommune hever en vei som ofte blir oversvømt. b) Et smelteverk bytter kull med strøm. c) En bonde sår en kornsort som tåler tørke. d) Skolen slår av ventilasjonen om natta.", svar: "a) Klimatilpasning. b) Utslippskutt. c) Klimatilpasning. d) Utslippskutt, hvis strømmen eller varmen kommer fra noe som gir utslipp." },
    { grad: 3, sp: "Grafen over CO₂ begynner på 300, ikke på null. Lag en skisse av den samme grafen med null nederst. Hva ville en som er bekymret, og en som ikke er det, helst ha vist fram? Er noen av dem uærlige?", svar: "Med null nederst blir linjen slakere. Den bekymrede vil gjerne vise den bratte, den andre den slake. Begge er riktige så lenge aksen er merket. Det uærlige er å la være å fortelle hvor aksen begynner." },
    { grad: 4, sp: "«Norge er så lite at det ikke betyr noe hva vi gjør.» Skriv det beste argumentet for påstanden, og så det beste mot den. Bruk minst to tall fra delkapitlet.", svar: "For: Norge slipper ut 44 millioner tonn i året, og det er en svært liten del av verdens utslipp, som bare fra kull, olje, gass og sement var rundt 38 milliarder tonn CO₂. Mot: Nordmenn slipper ut 7,2 tonn hver, mer enn snittet på 4,7. Mange små land er til sammen store. Norge selger dessuten olje og gass, har råd til å prøve ny teknologi først og kan vise at det går, som med elbilene." },
    { grad: 4, sp: "Bør Norge slutte å lete etter olje og gass? Finn to argumenter for hver side, og si om de handler om fakta, om hva som virker, eller om hva som er viktigst.", svar: "For å slutte: Mer olje gir mer CO₂ når den brennes (fakta), og det er urettferdig at vi tjener på det andre må betale for (hva som er viktigst). Mot: Oljen betaler for velferd og gir arbeid (fakta), og andre land vil selge i stedet, kanskje med større utslipp (hva som virker, og det er omstridt). Godt svar: De største uenighetene er om hva som virker, og om hva som er viktigst." },
    { grad: 5, sp: "Velg to av de fire måtene å fordele kuttene på. Hvilke land ville ha støttet hver av dem? Lag et kompromiss som begge grupper kunne ha skrevet under på, og finn det svake punktet i det.", svar: "For eksempel *skyld* (støttet av India og Malawi) og *dagens utslipp* (støttet av USA og land i Europa). Kompromiss: Alle kutter, men rike land kutter raskest og betaler for ny teknologi i fattige land. Svakt punkt: Ingen kan tvinge noen til å betale, og Kina kan regnes både som rikt og som fattig. Parisavtalen er bygd omtrent slik, og har akkurat den svakheten." }
  ] },
  /* ---------- 4B ---------- */
  { navn: "Telefonen i skuffa", ferd: ["sf10-baerekraft"], km: "KM14708", antall: [1, 1, 1, 1, 1], inn: [
    { f: K.ting(16), t: "Ting 16: en gammel mobil.", side: true },
    `Du vet hvilken skuff det er. Der ligger to ladere som ikke passer til noe, et batteri ingen vet om virker, og den forrige telefonen din. Ifølge en undersøkelse fra september 2026 har 3,4 millioner nordmenn elektronikk hjemme som de ikke bruker. Undersøkelsen var bestilt av en butikk som selger nye telefoner og tar imot de gamle. Det gjør den ikke gal, men det er verdt å vite.

    I telefonen er det gull, kobber, litium og kobolt. Nesten tre firedeler av all kobolt som ble tatt ut i 2025, kom fra Den demokratiske republikken Kongo. Det meste kommer fra store gruver, men noe graves fram for hånd, i farlige sjakter, og det er funnet barn i arbeid der. Du eier trolig noen gram.`,
    `### Tre spørsmål til en ting
    **Bærekraftig utvikling** er å dekke behovene til dem som lever nå, uten å ødelegge for dem som kommer etter. I *Samfunnsfag 9* møtte du de tre **dimensjonene**. De er mest nyttige som tre spørsmål, stilt på fire steder: her, der, nå og senere.`,
    { tab: [["", "Mobilen er bra for …", "Mobilen koster …"], ["Miljø", "Den erstatter kamera, kart, radio og klokke", "Gruver, strøm til fabrikker og avfall"], ["Mennesker", "Kontakt, hjelp og kunnskap. En bonde uten bank kan ta betalt", "Farlig arbeid langt unna. Søvn og ro her hjemme"], ["Økonomi", "Arbeid og inntekt i mange land", "Pengene havner sjelden der metallene kom fra"]], t: "Én ting, tre dimensjoner. Ingen rad har bare én side." },
    { eks: "Hva er best for klimaet: å bytte mobil hvert andre år eller hvert femte?", f: telefon(), los: ["Produsenten oppgir 55 kilo for én modell fra 2025. Rundt 80 prosent, altså 44 kilo, kommer fra å lage og frakte den.", "*Bytte hvert andre år:* 44 : 2 = 22 kilo i året.", "*Bytte hvert femte år:* 44 : 5 = 9 kilo i året.", "*Forskjell:* 13 kilo i året. Det er omtrent som å kjøre åtti kilometer med en bensinbil.", "*Er det mye?* En nordmann slipper ut over 7000 kilo CO₂ i året. Mobilen er altså ikke det store klimavalget i livet ditt. Det er reiser, mat, varme og alt annet du kjøper. Å beholde mobilen sparer mest på gruvene og pengene dine."] },
    { regel: "Regn før du kjemper. Noen valg føles store og betyr lite, og omvendt. Den som bruker all viljen på sugerør, har ingen igjen til flyreisen.", navn: "Størrelsen teller" },
    `### Fra linje til sirkel
    Det vanlige er å ta ut, lage, bruke og kaste. I en **sirkulær økonomi** holder vi tingene i bruk så lenge som mulig.`,
    { f: F.flyt(["Bruk det du har", "Reparer det", "Gi det til noen andre", "Bruk delene", "Smelt om resten"]), t: "Rekkefølgen har noe å si. Å smelte om kommer sist, for da går det meste av arbeidet tapt." },
    `### Når godt står mot godt
    I Repparfjord i Finnmark ligger det kobber i fjellet. Kobber trengs i elbiler, vindturbiner og kabler. Staten har gitt lov til å bygge gruve og legge avfallet på bunnen av fjorden, og planen har vært å starte i 2027. Det har vært aksjoner, bøter og debatter på Stortinget, og saken er ikke over når dette skrives.`,
    { tab: [["", "For gruva", "Mot gruva"], ["Miljø", "Kobber må til for å kutte utslipp. Bedre å ta det ut her enn i land med svakere regler", "Fjorden er vernet for laksen. Forskere har rådet fra å legge avfallet der"], ["Mennesker", "Folk kan bli boende når det finnes arbeid", "Reinen kalver i området. Sametinget sier nei"], ["Økonomi", "Arbeidsplasser, skatt og metall Europa trenger", "Gruva varer i noen tiår. Fisket og reindriften kunne ha vart lenger"]], t: "En **målkonflikt**: To gode mål går ut over hverandre. Merk at det er miljøargumenter på begge sider." },
    `Slike saker kan ikke løses med å spørre hvem som er snill. De løses, om de løses, ved å veie: Hva er verst å miste? Hva kan rettes opp igjen? Hvem har fått si noe?

    ### Grønn på utsiden
    Når noe selges som mer miljøvennlig enn det er, kalles det **grønnvasking**.`,
    { f: F.kilde("Vår nye mobil er 100 % klimavennlig!* Så nå kan du bytte med god samvittighet. *Gjelder esken.", { slag: "reklame", tittel: "Grønn som aldri før", tenkt: true }), t: "Oppdiktet reklame. Stjernen er det mest interessante i den." },
    `### Skal vi nå målene?
    I 2015 vedtok FN 17 **bærekraftsmål** som skal nås innen 2030. De er delt opp i mange delmål. Sommeren 2026 var det tall for 139 av dem. 36 prosent var i rute, 49 prosent gikk for sakte, og 15 prosent gikk bakover.

    Det går an å lese det som et nederlag. Det går også an å spørre hvor vi ville ha vært uten. Et mål som ingen når, kan likevel ha fått noen til å snu.`
  ], oppg: [
    { grad: 1, sp: "Nevn de tre dimensjonene i bærekraftig utvikling, og gi ett eksempel på hver fra skolen din.", svar: "Miljø: for eksempel matsvinn i kantina. Mennesker (sosialt): at alle har noen å være sammen med. Økonomi: hva skolen bruker penger på." },
    { grad: 2, sp: "Finn feilen i reklamen for den «klimavennlige» mobilen, og skriv den om så den blir sann.", svar: "Påstanden gjelder bare esken, ikke telefonen. En sann versjon kan være: «Vår nye mobil gir 55 kilo utslipp. Esken er laget av resirkulert papp. Virker den gamle, er det best å beholde den.» Det er kanskje derfor ingen har skrevet den." },
    { grad: 3, sp: "Velg en ting du bruker hver dag, og fyll ut en tabell som den om mobilen: miljø, mennesker og økonomi, med fordel og pris. Merk hvilken rute du vet minst om.", svar: "For joggesko kan det være: Miljø: varer lenge, men er laget av olje. Mennesker: god å gå i, men lønnen til dem som sydde den, er ukjent. Økonomi: arbeid i Vietnam, men mest fortjeneste hos merket. Ruten man vet minst om, er ofte arbeidsforholdene. Det er et funn i seg selv." },
    { grad: 4, sp: "Bruk tabellen om gruva i Repparfjord. Hvilket argument på hver side synes du er sterkest? Hva må du vite mer om for å bestemme deg?", svar: "Svaret kan være at behovet for kobber er sterkest på den ene siden, og at skaden på fjorden kanskje ikke kan rettes opp, på den andre. Man bør vite mer om hvor giftig avfallet er, om det finnes andre steder å legge det, hvor mange som får arbeid, og hva reindriften mister. Et godt svar skiller mellom det som kan undersøkes, og det som må velges." },
    { grad: 5, sp: "«Det er produsentene og politikerne som må ordne dette, ikke jeg.» Drøft påstanden. Bruk regnestykket om mobilen, og ta med hva én person *kan* få til.", svar: "For: 13 kilo i året betyr lite alene, og ingen kjøper kan kontrollere en gruve i Kongo. Lover om reparasjon, avgifter og krav til selskaper virker på alle samtidig. Mot: Politikere gjør det velgerne vil ha, og selskaper lager det folk kjøper. Én person kan stemme, si fra, reparere, og få klassen eller kommunen med. En konklusjon kan være at ansvaret er delt, men at makten ikke er likt fordelt." }
  ] },
  /* ---------- 4C ---------- */
  { navn: "Nåla med to tagger", ferd: ["sf10-levekar"], km: "KM14704", antall: [1, 1, 1, 1, 1], inn: [
    { f: K.ting(17), t: "Ting 17: en vaksinenål med to tagger.", side: true },
    `Den ligner en gaffel for dukker. Mellom taggene ble det hengende en dråpe vaksine, akkurat nok til én person. Femten raske stikk, og så neste. Nåla ble laget i 1965, kunne kokes og brukes om igjen, og en landsbyboer kunne lære seg den på en formiddag.

    **Kopper** drepte rundt to millioner mennesker i 1967. Samme år begynte Verdens helseorganisasjon en siste innsats. Sovjetunionen hadde foreslått det og ga mesteparten av vaksinen. En amerikaner ledet arbeidet. Det var midt i den kalde krigen.

    I oktober 1977 ble kokken Ali Maow Maalin i Somalia syk. Han ble frisk igjen og var den siste i verden som fikk kopper på naturlig måte. Senere reiste han rundt og fikk foreldre til å vaksinere barna sine mot polio.

    Mottakeren vet neppe hva kopper er. Det er hele poenget med tingen.`,
    `### Det stille mirakelet
    Overskriftene handler om det som går galt på én dag. Det som blir bedre over femti år, har ingen dag å stå på.`,
    { f: F.utvikling(null, { enhet: "døde før 5 år, per 1000 fødte", b: 560, h: 300, serier: [["Niger", [[1980, 325], [1990, 332], [1994, 294], [2000, 228], [2010, 136], [2024, 111]], "oransje"], ["Rwanda", [[1980, 219], [1990, 151], [1994, 389], [2000, 184], [2010, 63], [2024, 38]], "rod"], ["Bangladesh", [[1980, 207], [1990, 147], [1994, 122], [2000, 86], [2010, 49], [2024, 31]], "gronn"], ["Norge", [[1980, 10], [1990, 9], [1994, 6], [2000, 5], [2010, 3], [2024, 2.5]], "bla"]] }), t: "**Barnedødelighet**: hvor mange av 1000 barn som dør før de fyller fem. Hva skjedde i Rwanda i 1994? Du leste om det i kapittel 2. Kilde: FN og Verdensbanken." },
    `I 1990 døde 94 av 1000 barn i verden før de fylte fem. I 2024 var det 37. Det er fortsatt 4,9 millioner barn på ett år, og framgangen har gått saktere de siste ti årene. *Mye bedre* og *langt fra godt nok* er begge riktige.

    ### Hvorfor er det så ulikt?
    **Levekår** er hvordan folk har det: helse, utdanning, inntekt, bolig og trygghet. FN slår sammen levealder, utdanning og inntekt i indeksen **HDI**, fra 0 til 1. I 2026 lå Island øverst med 0,975 og Norge på andreplass med 0,973. Sør-Sudan lå sist med 0,410.

    Årsakene kan deles i tre: *politiske*, *geografiske* og *historiske*. Se på to land som begge var svært fattige i 1980:`,
    { tab: [["", "Bangladesh", "Niger"], ["Geografi", "Kyst, havner og fruktbar jord. Mye flom", "Ingen kyst. Det meste er ørken. Tørke"], ["Historie", "Britisk koloni, så del av Pakistan. Blodig frigjøringskrig i 1971", "Fransk koloni til 1960. Lite bygd ut"], ["Politikk", "Uro og kupp, men lang satsing på helse og skole for jenter. Klesfabrikker ga kvinner lønn", "Flere kupp, det siste i 2023. Væpnede grupper gjør skoler utrygge"], ["HDI i 2025", "0,681 (nr. 134)", "0,466 (nr. 186)"]], t: "Ingen av årsakene virker alene. Geografien gjør noe vanskeligere, men den bestemmer ikke." },
    { eks: "Hvorfor falt barnedødeligheten så mye i Bangladesh? Finn svar som ikke bare er «landet ble rikere».", los: ["*Hva døde barna av?* Mange døde av diaré, fordi kroppen mistet for mye vann.", "*Hva hjalp?* En blanding av rent vann, salt og sukker. Den er så enkel at den kan lages på kjøkkenet.", "*Hvordan nådde den fram?* Fra 1980 gikk kvinner fra organisasjonen BRAC fra dør til dør og lærte bort oppskriften. På ti år nådde de over 12 millioner hjem.", "*Hva mer?* Vaksiner, færre barn per familie og flere jenter på skole. Mødre som kan lese, har friskere barn.", "*Lag for lag:* Kunnskap, organisering og politikk kom først. Mye av rikdommen kom etterpå, delvis *fordi* folk var friskere.", "*Hva kan vi ikke vite?* Hvor stor del hver årsak hadde. De kom samtidig."] },
    `### Alderen til et land
    **Demografi** er læren om befolkningen: hvor mange, hvor gamle og hvor.`,
    { f: aldre(), t: "Hvor stor del av folket som er barn, i arbeidsfør alder og eldre, i 2025. Kilde: Verdensbanken." },
    `I Niger er nesten halvparten under 15 år, og hver kvinne får i snitt rundt seks barn. Landet trenger skoler nå og arbeid om ti år. I Sør-Korea er bare én av ti under 15, og kvinner får i snitt 0,75 barn. Der stenger de skoler og bygger sykehjem. Begge land har et problem, men de har ikke det samme.

    I verden er fruktbarheten nesten halvert siden 1976. FN regner med at folketallet når toppen, rundt 10,3 milliarder, i 2080-årene. Mottakeren kan komme til å oppleve det.

    ### Hvor folk bor
    I 1976 bodde 38 prosent av verdens befolkning i byer. I 2025 var det 58 prosent, etter den vanligste måten å regne på. Dette kalles **urbanisering**. Folk flytter for å få arbeid, skole og lege, eller fordi jorda ikke lenger gir nok.

    Noen flytter ut av landet. Pengene de sender hjem, er mer enn de fleste tror: 729 milliarder dollar til fattigere land i 2025, over fire ganger så mye som all bistand. En søster på et sykehus i Dubai kan være familiens viktigste bistandsorganisasjon.`,
    { regel: "Forklar levekår med tre spørsmål, og svar alltid på alle:\n- **Hvor ligger det?** Kyst, jord, klima, naboer.\n- **Hva har skjedd der?** Koloni, krig, handel.\n- **Hvem bestemmer, og hva bruker de pengene på?**\n\nHar du bare ett svar, har du trolig funnet en fordom og ikke en forklaring.", navn: "Tre årsaker" },
    `### Til kapselen
    Når visste dere det? Finn tingen som gir det ærligste svaret.`,
    { tab: [["Ting", "Forteller", "Skjuler"], ["4A Flasken med luft", "Nøyaktig hvor langt det var kommet", "Hvem som slapp ut hva, og hvem som prøvde å stanse det"], ["4B Mobilen", "Hva vi ikke kunne leve uten", "Hvem som gravde fram metallene"], ["4C Nåla", "At verden kan få til noe sammen", "Alle barna som ennå ikke fikk vaksine"]], t: "Velg høyst to. Vil du ha med en ting som gir dårlig samvittighet, eller en som gir håp?" }
  ], oppg: [
    { grad: 1, sp: "Hvilke tre mål inngår i HDI? Hvilket land lå øverst og hvilket lå nederst i 2026?", svar: "Levealder, utdanning og inntekt. Island øverst og Sør-Sudan nederst." },
    { grad: 2, sp: "Les av grafen: Omtrent hvor mange av 1000 barn døde før de fylte fem i Bangladesh i 1980 og i 2024? Hvorfor stiger linjen til Rwanda så brått?", svar: "Rundt 207 i 1980 og 31 i 2024. Linjen til Rwanda stiger på grunn av folkemordet i 1994, da mange barn ble drept, og sykehus og matforsyning brøt sammen." },
    { grad: 3, sp: "Du er rådgiver for regjeringen i Niger og for regjeringen i Sør-Korea. Bruk figuren over alder. Gi hvert land to råd, og si hva som skjer om tjue år hvis de ikke følger dem.", svar: "Niger: bygg skoler, særlig for jenter, og skap arbeid for unge. Ellers får landet mange unge voksne uten utdanning og jobb. Sør-Korea: gjør det lettere å ha både barn og arbeid, og planlegg for eldreomsorg eller mer innvandring. Ellers blir det få i arbeid for hver pensjonist." },
    { grad: 4, sp: "«Afrika er fattig fordi det er varmt der.» Bruk de tre årsakene til å vise hva som er galt med setningen.", svar: "Afrika er 54 land med svært ulike levekår. Klima (geografi) kan gjøre jordbruk vanskelig og spre sykdommer, men Singapore er også varmt og er rikt. Setningen glemmer historien: slavehandel, kolonier og grenser trukket av andre. Den glemmer politikken: krig, styresett og hva pengene brukes til. Én årsak forklarer sjelden et helt kontinent." },
    { grad: 5, sp: "Hvilken av de to setningene bør Mottakeren få: «Verden ble bedre i vår tid» eller «Verden ble farligere i vår tid»? Drøft med minst ett tall fra kapittel 1 eller 2 og to fra dette kapitlet.", svar: "Bedre: Barnedødeligheten falt fra 94 til 37 per 1000 på 34 år, og kopper forsvant. Farligere: CO₂ økte fra 354 til 427 deler per million fra 1990 til 2025, og det var flere kriger enn på lenge. Et godt svar kan si at begge er sanne, for ulike mennesker og ulike mål, og velge hva Mottakeren trenger mest å vite. Det kan også peke på at det ene truer det andre: Klimaendringer kan ødelegge helse og avlinger." },
    { grad: 3, sp: "**Test deg selv.** Svar uten å bla, og sjekk i fasiten: a) Hva er forskjellen på utslippskutt og klimatilpasning? b) Hva er en tilbakekobling? c) Hva er en målkonflikt? d) Hva er grønnvasking? e) Hvorfor kan et land med mange barn og et land med mange eldre begge få vansker?", svar: "a) Kutt minsker utslippene. Tilpasning gjør oss klare for endringene. b) En endring som forsterker seg selv, som når smeltet is gir mørkere hav og mer varme. c) At to gode mål går ut over hverandre. d) Å få noe til å virke mer miljøvennlig enn det er. e) Det er færre i arbeid for hver som må forsørges, men den ene trenger skoler og den andre eldreomsorg." }
  ] }
  ],
  sam: ["Noen visste om oppvarmingen lenge før verden handlet. Teknologi skapte problemet og er en del av løsningen, sammen med priser, regler og vaner.", "Norge har kuttet 14 prosent siden 1990 og har lovet minst 55 innen 2030.", "Rettferdig fordeling kan bety etter skyld, etter dagens utslipp, etter evne eller etter behov.", "Bærekraft har tre dimensjoner. Når to gode mål går ut over hverandre, er det en målkonflikt som må veies.", "Levekår har politiske, geografiske og historiske årsaker som virker sammen. Barnedødeligheten er mer enn halvert siden 1990.", "Land med mange barn og land med mange eldre har ulike problemer. Demografien forteller hvilke."],
  samf: K.sjekkliste("Når du vurderer et tiltak", ["Hvor stort er det, i tall?", "Hva betyr det for miljø, mennesker og økonomi?", "Her og der, nå og senere?", "Hvem betaler, og hvem får si noe?", "Kan det gjøres om hvis vi tar feil?"])
}
]];
}
