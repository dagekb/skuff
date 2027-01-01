/* Kunst og håndverk 10, kapittel 3: Bygg, sted og klær. Rammen, tabellene og hjelperne er forklart i kunst-10.js */
{
const { S, ROD, GRONN, BLA, GUL, GRA, TRE, FINER, STAL, MORK, MUR, KJOK, KJOKM, P, C, E, R, G, TX, strek, pil, mm, fig, inn, seri, klipp, NUM, kjplan, spor, arbeid, sjekk, tegn, kv, steg, papir } = BOKER["kunst-10"].v;

const bobler = () => fig(620, 330, strek("M150 280L170 206M210 150L300 110M210 170L330 200M400 120L470 150M390 210L470 180", GRA, 5) + strek("M120 300C160 240 160 180 260 130S430 90 500 150", ROD, 3, 'stroke-dasharray="9 7"') + [[100, 285, 62, 36, "inngang"], [180, 168, 88, 52, "stor sal"], [350, 96, 70, 42, "film"], [370, 226, 66, 40, "lager"], [520, 166, 76, 50, "kjøkkenet"]].map(([x, y, a, b, t], i) => E(x, y, a, b, i === 2 ? "#cdd6e6" : i === 3 ? "#ddd6c8" : "#fffdf6") + TX(x, y + 6, t, { s: 20 })).join("") + TX(560, 290, "rød: veien\nfor de besøkende", { s: 18, f: ROD, a: "end" }), "Fem bobler: inngang, stor sal, film, lager og kjøkkenet. En stiplet linje viser veien en besøkende går.");
const rampe = () => fig(640, 260, [["1 : 12", 144, 0], ["1 : 15", 180, 1]].map(([t, l, i]) => G(20, 20 + i * 122, 1, P(`M20 70H${20 + l * 2}V${70 - 26}Z`, "#cfd4d8") + R(20 + l * 2, 44, 170, 26, "#a8927a", 0) + strek("M0 70H570", S, 3) + mm(20, 88, 20 + l * 2, 88, l + " cm", { under: true }) + TX(20 + l - 40, 34, t, { s: 21 }) + mm(l * 2 + 204, 70, l * 2 + 204, 44, "", {}) + TX(l * 2 + 216, 64, "12", { s: 18, f: BLA, a: "start", v: 700 }))).join(""), "To ramper opp til en terskel på 12 centimeter. Med stigning 1 til 12 er rampen 144 centimeter lang, med 1 til 15 er den 180.");
const inngang = () => fig(640, 380, R(0, 0, 640, 30, MUR, 0) + R(120, 0, 200, 30, "#bcd4dc", 0) + R(420, 0, 90, 30, "#efe6d2", 0) + TX(220, 22, "vindu", { s: 18 }) + TX(465, 22, "dør", { s: 18 }) + R(0, 30, 640, 320, "#eceae4", 0, 0) + R(390, 30, 150, 150, "#cfd4d8", 0) + C(465, 105, 75, "none", 2, ROD, 'stroke-dasharray="7 6"') + TX(465, 111, "150 × 150", { s: 19 }) + P("M246 30H390V180H246Z", "#dde1e4") + seri(4, i => strek(`M${276 + i * 28} 34V176`, "#a9b1b7", 1.6)) + pil(262, 105, 372, 105, S) + TX(318, 90, "opp", { s: 18 }) + mm(246, 196, 390, 196, "144", { under: true }) + mm(465, 184, 465, 348, "", {}) + TX(478, 272, "170 igjen", { s: 18, a: "start", f: BLA }) + strek("M0 350H640", S, 4) + TX(90, 373, "kjørebane", { s: 18 }), "Fortauet sett ovenfra. Foran døra er det et platå på 150 ganger 150 centimeter, og langs veggen går en rampe på 144 centimeter.");
const slitt = () => fig(560, 420, G(30, 20, 1.6, kjplan(2, { vei: true })) + TX(94, 146, "vask", { s: 19, f: ROD, a: "end" }) + TX(254, 292, "benk", { s: 19, f: ROD, a: "end" }) + TX(466, 178, "komfyr", { s: 19, f: ROD }), "Kjøkkenplanen med tre slitte flekker i gulvet: foran vasken, foran benken og foran komfyren. Flekkene danner en trekant.");
const to_vegger = () => fig(640, 250, G(0, 0, 1, seri(6, i => R(0, i * 32, 60, 30, MUR, 0, 1.4)) + R(74, 0, 14, 192, FINER, 0) + TX(46, 220, "veggen i kjøkkenet", { s: 18, a: "start" }) + pil(150, 60, 92, 60, GRA) + TX(156, 66, "12 mm finér", { s: 18, a: "start" }) + pil(150, 120, 70, 120, GRA) + TX(156, 126, "bare luft", { s: 18, a: "start" })) + G(340, 0, 1, [[0, 16, TRE], [22, 6, "#fff"], [30, 8, "#7a8b95"], [38, 90, "#f1e6a8"], [128, 5, "#c9d9e6"], [133, 16, FINER]].map(([x, b, f]) => R(x, 0, b, 192, f, 0, 1.6)).join("") + seri(6, i => strek(`M42 ${14 + i * 30}q20 14 40 0t42 0`, "#cbb95c", 1.8)) + TX(-10, 220, "en vegg man kan bo bak", { s: 18, a: "start" }) + pil(190, 60, 100, 60, GRA) + TX(196, 66, "isolasjon", { s: 18, a: "start" }) + pil(190, 120, 132, 120, GRA) + TX(196, 126, "dampsperre", { s: 18, a: "start" })), "To vegger i snitt. I kjøkkenet er det bare en tynn finérplate, luft og mur. I en vanlig yttervegg er det kledning, luft, vindsperre, isolasjon og dampsperre.");
const bu = () => fig(640, 270, G(40, 26, 1, P("M0 60V180H190V36Z", "#e6d3a5") + P("M-32 58L222 22V32L-32 70Z", "#8b6f4d") + P("M190 36L262 20V160L190 180Z", "#cdb47c") + P("M222 22L300 6V16L222 32Z", "#6f573b") + R(60, 92, 60, 88, "#4d4436", 1) + strek("M10 180l-14 34M180 180l-14 34M190 180l16 34M256 162l16 34", S, 4) + pil(-20, 90, -20, 150, BLA) + TX(60, 236, "vannet slipper her", { s: 18, f: BLA, a: "middle" })) + G(390, 30, 1, P("M20 60V160H140V40Z", "#e6d3a5") + P("M-10 65L172 35V43L-10 73Z", "#8b6f4d") + mm(20, 184, 140, 184, "100", { under: true }) + mm(-24, 60, -24, 160, "100") + mm(164, 40, 164, 160, "120", { hoyre: true }) + TX(82, 18, "25 ut", { s: 18, f: BLA, v: 700 })), "Ei lita bu på fire bein med pulttak som stikker ut over veggene. Snittet viser mål i modellen: 100 millimeter bred, 120 høy foran og 100 bak, og 25 millimeter takutstikk.");
const former = () => fig(640, 180, [["sett", "M10 110H60L80 70H120L140 110H170M30 110V130M150 110V130M84 90H116"], ["forenklet", "M20 120H60L80 60H120L140 120H170"], ["snudd og gjentatt", "M10 52H34L44 24H64L74 52H98L108 74H128L138 52H170M10 108H34L44 80H64L74 108H98L108 130H128L138 108H170"]].map(([t, d], i) => G(20 + i * 210, 0, 1, R(0, 10, 180, 130, "#fffdf6", 0) + strek(d, i === 2 ? GRONN : S, i ? 7 : 3) + TX(90, 168, t, { s: 19 }))).join(""), "Tre ruter. Først en trapp med rekkverk, så den samme formen med færre streker, og til slutt formen snudd og gjentatt til et mønster.");
const flis = () => fig(640, 250, G(20, 20, 1, R(0, 0, 163, 163, "#b9805d", 3) + R(6.5, 6.5, 150, 150, "none", 0, 2, "#fff", 'stroke-dasharray="6 5"') + strek("M20 96H54L70 50H94L110 96H144", "#8c5638", 9) + mm(0, 184, 163, 184, "163 våt", { under: true })) + G(240, 20, 1, R(0, 6, 150, 150, "#d59a72", 3) + strek("M18 94H50L65 52H86L101 94H132", "#a56a45", 8) + mm(0, 184, 150, 184, "150 brent", { under: true })) + G(430, 40, 1, R(0, 0, 170, 34, "#b9805d", 2) + P("M30 0h16v10h-16ZM80 0h30v10h-30Z", "#fff", 1.8) + P("M20 34v-8h20v8ZM75 34v-8h20v8ZM130 34v-8h20v8Z", "#fff", 1.8) + TX(85, 66, "12 tykk", { s: 19 }) + TX(85, 100, "motiv 3 ned foran\nrisper 3 inn bak", { s: 18, v: 500 })), "En flis på 163 millimeter før den tørker, og den samme flisa på 150 millimeter etter brenning. Snittet viser at den er 12 millimeter tykk, med motiv på forsiden og spor på baksiden.");
const knagger = () => fig(640, 260, R(0, 16, 640, 44, FINER, 0) + seri(12, i => G(34 + i * 52, 22, 1, TX(0, 14, i + 1, { s: 18, v: 700, f: MORK }) + P("M-4 22v14q0 10 10 10t8 -8", "none", 4, "#a77f2c"))) + G(346, 66, 1, P("M-20 6Q0 -14 20 6L24 46Q58 60 60 90V180H-60V90Q-58 60 -24 46Z", "#b7c7d8") + R(-30, 108, 60, 44, "#a5b8cb", 1, 1.8) + TX(0, 38, "7", { s: 20 }) + strek("M-58 84C-90 100 -70 150 -84 176M58 84C88 104 70 140 84 170", S, 3)), "En planke med tolv nummererte messingkroker. På krok nummer sju henger et blått forkle.");
const forkle = () => fig(640, 356, G(30, 34, .34, R(0, 0, 640, 860, "#fffdf6", 0, 5, GRA, 'stroke-dasharray="18 14"') + P("M220 30H420C420 160 500 270 620 290V830H20V290C140 270 220 160 220 30Z", "#cfdbe6", 6) + P("M220 480H420V660H220Z", "#b4c6d8", 5) + strek("M226 30C190 -60 450 -60 414 30", S, 12)) + mm(37, 336, 241, 336, "600 ferdig", { under: true }) + mm(262, 44, 262, 316, "800", { hoyre: true }) + G(330, 30, 1, TX(0, 0, "Klipp:", { s: 20, a: "start", v: 700 }) + TX(0, 30, "forkle 640 × 860\nlomme 240 × 230\nnakkebånd 100 × 620\nto knytebånd 100 × 820", { s: 19, a: "start", v: 500 }) + G(0, 150, 1, R(0, 0, 120, 60, "#cfdbe6", 0) + strek("M30 0V60M60 0V60M90 0V60", S, 1.6, 'stroke-dasharray="6 5"') + pil(130, 30, 156, 30) + R(166, 0, 60, 60, "#b4c6d8", 0) + strek("M196 0V60", S, 1.6, 'stroke-dasharray="6 5"') + pil(236, 30, 262, 30) + R(270, 0, 30, 60, "#9fb5ca", 0)) + TX(60, 236, "100", { s: 18, f: BLA }) + TX(196, 236, "50", { s: 18, f: BLA }) + TX(284, 236, "25", { s: 18, f: BLA })), "Mønster til et forkle, 600 millimeter bredt og 800 høyt når det er ferdig. Under ser vi hvordan båndene brettes fra 100 til 50 til 25 millimeter.");
const silhuetter = () => fig(620, 210, [["A", "M50 10H90L130 160H10Z"], ["V", "M10 10H130L95 160H45Z"], ["H", "M35 10H105V160H35Z"], ["X", "M15 10H125L85 80L125 160H15L55 80Z"]].map(([t, d], i) => G(10 + i * 156, 6, 1, P(d, ["#cfdbe6", "#e6d3a5", "#d9e4de", "#ead0c8"][i]) + TX(70, 192, t, { s: 22 }))).join(""), "Fire silhuetter: A er smal oppe og vid nede, V er omvendt, H er rett, og X er smal i midten.");

BOKER["kunst-10"].mer = [...(BOKER["kunst-10"].mer || []), () => [
{ navn: "Bygg, sted og klær", laer: ["å tegne et sted der flere behov må få plass", "å forklare hvordan et hus holder vann, vind og kulde ute", "å lese hva et sted sier om hvem som hører til", "å se på klær som språk, og lage et plagg med egne referanser"],
  inn: [
    `Det er oktober, og lokalet ser ut som en skissebok: Det er teip på gulvet, papp på veggene og en krukke med skruer på hver flate.

    Nå må de bestemme hvordan rommet skal være. Kjøkkenet kan ikke bare rives. «Det er sterkere enn det vi har laget», sier Jakub. Geir Brenna trekker på skuldrene. Faren hans kjøpte gården i 1979. Bakrommet var alt stengt. Han visste ikke at det var noe der.

    Et bygg blir til på samme måte som et plagg: Noen tenker på en kropp, på været og på hva andre skal tro. Dette kapitlet begynner med bygget og slutter med plagget.`,
    kv("hagia_sofia", 330),
    `**Se etter:** John Singer Sargent malte det indre av Hagia Sofia i Istanbul. Finn menneskene. Hvor kommer lyset fra, og hva treffer det? Bygget var kirke i over 900 år, så moské, så museum, og er moské igjen siden 2020. Rommet er det samme, men det er brukt til fire ting. Det gjelder også et lokale i Storgata.`
  ],
  del: [
    { navn: "Tegn for dem som skal bruke det", ferd: ["kh10-arkitektur"], km: "KM13555", antall: [2, 2, 1, 2, 1], inn: [
      `Arkitekter begynner ikke med å tegne. De begynner med et **romprogram**: hvem som skal bruke stedet, til hva, når, og hvor mange samtidig. Et vakkert bygg som ikke passer til bruken, blir stående tomt.`,
      { tab: [["Rom", "Areal", "Må ha"], ["sal", "30 m²", "vegger til bilder, plass til 25"], ["film", "5 m²", "mørke, lite lyd ut"], ["kjøkkenet", "8 m²", "plass til fem samtidig"], ["lager og verksted", "9 m²", "låsbar dør"], ["toalett", "4 m²", "plass til rullestol"]], t: "Programmet til 10D. Legg til 20–30 % for ganger og vegger i en tidlig skisse." },
      `Summen er 56 m², og med 20 % ekstra er det 67. Lokalet er 66. Det går så vidt. Slik ser man tidlig om noe må ut.

      ### Bobler før vegger
      Tegn rommene som bobler først. Da krangler dere om det viktige: hva som må ligge ved siden av hva. Dra streker der folk går. Krysser mange veier på samme sted, blir det kø.`,
      { f: bobler(), t: "Den tredje utgaven av boblene. I de to første gikk alle gjennom lageret.", stor: true },
      `### Kroppen i planen
      Alle som skal inn, har en kropp, og kroppene er ulike. **Universell utforming** betyr at hovedløsningen kan brukes av flest mulig, så ingen må ta bakdøra. Noen mål står i byggteknisk forskrift:`,
      { tab: [["Hva", "Minst eller høyst"], ["dør", "0,86 m fri bredde"], ["snusirkel for rullestol", "1,5 m i diameter"], ["rampe", "høyst 1:15, eller 1:12 når den er under 3 m"], ["bredde på rampe", "minst 0,9 m"], ["brytere og håndtak", "0,8–1,2 m over gulvet"], ["kontrast på dør mot vegg", "tydelig forskjell i lyshet"]], t: "Mål for bygg som er åpne for alle. Snusirkelen er fra veiledningen til forskriften." },
      `Tegn sirkelen inn med passer. I 1:50 er den 3 cm. Får den ikke plass, er det rommet som må endres.`,
      { eks: "Terskelen inn til Storgata 17 er 12 cm. Hvor lang rampe trengs, og får den plass på fortauet, som er 3,2 m bredt?", los: ["Med 1:15 blir rampen 12 · 15 = 180 cm.", "Den er kortere enn 3 m, så 1:12 er lov: 12 · 12 = 144 cm.", "Rett ut fra døra går det ikke. Da må den som kommer opp, åpne døra midt i bakken. Foran døra må det være et flatt platå på 150 × 150 cm.", "Legges rampen langs veggen, bruker den 144 + 150 = 294 cm av fasaden og 150 cm av fortauet.", "Da er det 320 − 150 = 170 cm igjen til dem som går forbi. Det er nok til at to kan møtes, men klassen må spørre kommunen, for fortauet er ikke deres."] },
      { f: rampe(), t: "1:12 betyr 12 cm bortover for hver centimeter opp", stor: true },
      `### Uenige med gode grunner
      Naboen over vil ha ro om kvelden. Ungdommene vil ha åpent sent. Frisøren som overtar i juni, vil ikke ha hull i veggene. Kommunen vil ha fri vei for snøplogen. Alle har rett i sitt.

      Skriv hva hver av dem *trenger*, ikke bare hva de sier. «Ro etter klokka 22» er lettere å løse enn «ikke noe galleri». Vis alltid to alternativer, og hva hvert av dem koster noen. Når steder planlegges i Norge, har kommunen et særlig ansvar for at barn og unge får være med. Du har altså rett til å bli hørt. Det er ikke det samme som å få viljen din.`,
      arbeid(9, "en bedre inngang, i modell og på plakat", { tid: "fem økter", trenger: "et sted i nærheten som mange bruker og få liker (en inngang, et hjørne av skolegården, et busstopp), målebånd, kamera, papp, leire, treklosser, ark A3, linjal og passer.", bytt: "Sand i et brett er en god tomt når du vil prøve høyder.", trygt: "Mål bare der det ikke går biler, og gå alltid to sammen. Spør den som eier stedet, før dere fotograferer folk." }),
      { f: inngang(), t: "Forslaget til klassen, sett ovenfra. Mål i centimeter.", stor: true },
      `1. **Se.** Stå der i tjue minutter til to ulike tider. Tegn en strek på planen for hver person som går forbi. Sett kryss der noen stopper.
      2. **Spør.** Snakk med tre som bruker stedet på ulike måter, gjerne en med barnevogn, rullator eller rullestol. Spør hva de gjør, ikke hva de vil ha.
      3. **Program.** Skriv tre behov og fem mål stedet må holde.
      4. **Modell i 1:50.** Bygg stedet slik det er. La forslaget være løst, så det kan tas av.
      5. **To forslag.** Lag begge i modell. Prøv snusirkelen: en papirskive på 3 cm som skal ligge flatt overalt der noen skal snu.
      6. **Plakat.** Før og etter fra samme synsvinkel, plan med mål, og tre setninger om hva forslaget koster og hvem som må gi seg litt.
      7. Vis det til en av dem du snakket med, og endre én ting.`,
      sjekk("Inngangen", "skiven på 3 cm får plass på alle flate steder, rampen er regnet ut, og en du snakket med, kjenner igjen behovet sitt.", "Blir alt for stort, har du prøvd å løse alt på én gang. Velg det behovet flest har. Er plakaten full av tekst, bytter du ut halvparten med mål på tegningen.", "Hva er det beste ved stedet slik det er i dag? La forslaget ta vare på det."),
      `### Linoleumen
      Nour legger seg på gulvet i kjøkkenet og myser. Det er tre matte flekker i den blanke linoleumen: foran vasken, foran benken på andre siden og foran komfyren. Mellom dem går det slitte striper.`,
      { f: slitt(), t: "Slitasjen, tegnet inn på planen", stor: true },
      { tenk: "Hva sier slitasjen? Sammenlign med det dere vet om vannet og varmen. Mål også omtrent hvor langt det er rundt trekanten når rommet er 300 × 240 cm.", svar: "Noen har gått fram og tilbake mellom vask, benk og komfyr svært mange ganger, enda det verken var vann eller varme. De må ha *gjort som om* de laget mat. Rundt trekanten er det omtrent 1,4 + 1,4 + 2,1 m, altså nesten fem meter." },
      tegn(6, "hjørnet med to punkter", "Når du ser et hus fra hjørnet, løper veggene mot hvert sitt forsvinningspunkt. Tegn horisonten tvers over arket og sett ett punkt helt ute på hver side. Tegn hjørnet som en loddrett strek som krysser horisonten. Dra linjer fra topp og bunn av hjørnet til begge punktene. Sett av bredden på veggene med loddrette streker. Tegn så et hus du ser fra et vindu. Prøv en gang til med punktene nærmere hverandre: Da ser det ut som om du står altfor tett på.", F.topunkt({ linjer: true }))
    ], oppg: [
      { grad: 1, sp: "Hva er forskjellen på et romprogram og en plantegning?", svar: "Romprogrammet er en liste over hvilke rom som trengs, og hva de må ha. Plantegningen viser hvor de ligger." },
      { grad: 2, sp: "En trapp er 30 cm høy. Hvor lang må rampen være med stigning 1:15?", svar: "30 · 15 = 450 cm, altså 4,5 m. Den er over 3 m, så 1:12 er ikke lov." },
      { grad: 3, sp: "Et toalett er 2 · 2 m. Tegn det i 1:50 med do, vask og snusirkel. Får alt plass?", svar: "I 1:50 er rommet 4 · 4 cm og sirkelen 3 cm. Do og vask må stå i hjørnene, og døra må slå utover, ellers går den inn i sirkelen." },
      { grad: 4, sp: "Naboen sier: «Ingen galleri her!» Skriv tre spørsmål som kan vise hva naboen egentlig trenger, og to forslag som kan løse det uten å stenge galleriet.", svar: "For eksempel: Når på døgnet plager det deg? Er det lyden eller folkene i trappa? Hva var verst med det som var der før? Forslag: stengt etter klokka 20 på hverdager og filmen med hodetelefoner, eller egen inngang så trappa er fri." },
      { grad: 5, sp: "Noen mener at en egen dør på siden for rullestol er «godt nok». Bruk begrepet universell utforming og et eksempel, og forklar hva som går tapt.", svar: "Universell utforming betyr at hovedløsningen skal passe for flest mulig. En sidedør kan være låst, uten skilt og langt fra de andre, og den som bruker den, må ofte be om hjelp og går inn alene. Med rampe ved hovedinngangen har også den med barnevogn, koffert eller vondt kne nytte av den. Det som går tapt med sidedøra, er at alle kommer inn sammen." }
    ] },

    { navn: "Hus som tåler været", ferd: ["kh10-klimabygg"], antall: [2, 1, 2, 1, 1], inn: [
      `Et hus har fire jobber: holde vannet ute, stoppe vinden, holde på varmen og stå støtt. Klimaet endrer seg, og mange steder i Norge må husene tåle mer og kraftigere regn enn de ble bygd for.`,
      kv("regn_shono", 460),
      `**Se etter:** Utagawa Hiroshige viser et plutselig regnskyll. Alt heller: trærne, regnet, paraplyen som blir holdt mot vinden. Hva gjør mennene for å holde seg tørre? Se på takene nederst til høyre, og på hvilken vei de skrår. Klær og tak løser samme oppgave: Vannet skal ledes bort før det rekker å trekke inn.`,
      `### Form før fug
      Vann skal ledes bort med **form**. Et takutstikk holder veggen tørr. Et vannbrett under vinduet har en kant der dråpen slipper. Bakken skal falle bort fra huset, for eksempel 1:50, altså 2 cm per meter. Treet skal løftes fra jorda. Formen virker i hundre år. Fugemassen må byttes.`,
      { eks: "Et skur har et tak på 4 · 3 m. Det regner 30 mm i løpet av natta. Hvor mye vann må ledes bort, og hva skjer uten takrenne?", los: ["Én millimeter regn på én kvadratmeter er én liter.", "Taket er 4 · 3 = 12 m².", "12 · 30 = 360 liter. Det er omtrent to fulle badekar.", "Uten renne lander alt i en stripe under takkanten. Der graver vannet seg ned og spruter opp på veggen.", "Derfor trengs enten en renne med et sted å lede vannet, eller et bredt takutstikk og grus under."] },
      `### Lag på lag
      En moderne trevegg har ett lag til hver jobb. Ytterst tar **kledningen** regn og sol. Bak den går det luft, så treet tørker. **Vindsperra** stopper vinden. **Isolasjonen** holder på varmen. **Dampsperra** på innsiden stopper fuktig luft fra dusjen og kasserollene.`,
      { f: F.innside("vegg", { navn: true }), t: "Yttervegg i snitt" },
      { feil: "Å tenke at en vegg blir bedre jo tettere den er på begge sider.", rett: "Fukt kommer alltid inn i veggen til slutt. Er det tett ytterst også, slipper den ikke ut, og treet kan råtne uten at noen ser det. Tett mot damp innerst, åpent for damp ytterst." },
      `### Skjev i vinden
      Vinden prøver å skyve huset skjevt og løfte taket. Fire stokker i firkant gir etter. En trekant gjør det ikke. Derfor får veggen en **skråstiver** eller en tett plate, og taket må festes *ned*.

      ### Utslipp
      Et bygg gir utslipp fra materialene, fra byggingen og fra energien det bruker i alle årene etterpå. Nye boligblokker og yrkesbygg skal ha et **klimagassregnskap**, og fra 1. januar 2027 kommer det også grenser for utslipp fra materialene. Et godt grep er ofte å bruke et bygg som finnes. Det er akkurat det klassen gjør.`,
      arbeid(10, "ei bu for et værutsatt sted", { tid: "fire økter", trenger: "kartong eller papp på 2 mm, grillpinner, trelim, tynn plast og dobbeltsidig teip til å kle taket med, papirkniv, vannløselig tusj, dusjflaske, hårføner og en balje.", bytt: "Melkekartonger er vanntett papp. Riv av det ytterste laget der du skal lime.", trygt: "Vann og strøm holdes fra hverandre: Prøv vinden først, og legg bort føneren før vannet kommer fram." }),
      { f: bu(), t: "Modell i 1:20. Bua er 3 m lang, 2 m bred, 2,4 m høy foran og 2 m bak.", stor: true },
      `1. Velg et sted du kjenner som er utsatt for vær: en brygge, et fjell, en holdeplass. Skriv hvilken vei vinden og regnet oftest kommer fra.
      2. Tegn snittet først. Hvor renner vannet? Hvor står døra i forhold til vinden?
      3. Regn om til 1:20: gulv 150 × 100 mm, vegg 120 mm foran og 100 bak, takutstikk på 50 cm blir 25 mm.
      4. Skjær og lim veggene. Kortveggene er skrå: 120 på den ene siden og 100 på den andre. De står mellom langveggene, så de er bare 96 mm brede.
      5. Sett bua på fire bein av grillpinner, 20 mm over bakken.
      6. **Prøv uten tak og stivere først.** Skyv lett øverst med én finger. Lim inn skråstivere til den står.
      7. **Tak:** Skjær en plate på 200 × 152 mm. Da stikker den 25 mm ut på alle kanter. Kle den med plast og dobbeltsidig teip, og lim den på veggene.
      8. **Vind:** Hårføner på kald luft, 50 cm unna, i ett minutt fra den siden vinden kommer. Skriv hva som løfter seg.
      9. **Vann:** Farg veggene med vannløselig tusj. Spray femti ganger ovenfra på skrå. Fargen viser hvor det har rent.
      10. Endre én ting, for eksempel takutstikket fra 25 til 40 mm, og prøv igjen.`,
      sjekk("Bua", "minst halve veggen er tørr etter vannprøven, taket ligger på plass i vinden, og du har tall fra to runder.", "Løfter taket seg, er det bare limt på kanten: Bind det ned gjennom hull i veggen. Renner vannet inn langs undersiden av taket, mangler det en dråpekant. Lim en tynn pinne under ytterkanten.", "Hva på stedet kan bli en del av formen? En skrent, en steinmur, en måte å bygge på som var der fra før?"),
      { visste: "Gamle løsninger er ikke utdaterte bare fordi de er gamle. Gammen er lun fordi torva isolerer. Stavkirkene står ennå, blant annet fordi treverket er løftet opp fra bakken og kan tørke." },
      `### Var det noen gang varmt her?
      Sverre har fått i oppdrag å finne ut om kjøkkenet noen gang har vært varmt. Han tar av ei plate i veggen ved vinduet.`,
      { f: to_vegger(), t: "Til venstre veggen i kjøkkenet. Til høyre en vanlig yttervegg.", stor: true },
      `Bak finéren er det luft, og bak luften er det mur. Det er ingen isolasjon. Det er ingen ventil, ingen hull etter ovnsrør og ingen kontakter. Taket er bare lister med plater på. Vinduet er 106 cm bredt og 60 cm høyt, med ekte glass, og hasper som virker. Bak det henger den malte plata, og så er det mur.

      «Her har ingen bodd», sier Sverre. «Her har ingen fått varm mat heller.»`,
      { tenk: "Hvilken teori må strykes nå? Og hvorfor er det likevel rart at vinduet har glass og hasper?", svar: "Teorien om en uferdig hybel. Uten isolasjon, varme, lufting og strøm er det ikke påbegynt som bolig. Hasper er noe man tar i. Vinduet kunne altså åpnes, selv om det ikke var noe å slippe inn. Det passer med det de så i kapittel 1: Det hendene bruker, er ekte." }
    ], oppg: [
      { grad: 1, sp: "Hvilket lag i veggen stopper dette? a) vinden b) regnet c) fuktig romluft", svar: "a) vindsperra b) kledningen c) dampsperra" },
      { grad: 2, sp: "Bakken skal falle 1:50 bort fra huset de første tre meterne. Hvor mange centimeter lavere er den der?", svar: "300 : 50 = 6 cm." },
      { grad: 3, sp: "Et tak på 6 · 5 m får 40 mm regn. Hvor mange liter er det?", svar: "30 m² · 40 = 1200 liter." },
      { grad: 4, sp: "Et gammelt hus har stått tørt i 120 år. Eieren tetter alle sprekker ytterst med plast for å spare strøm. Forklar hva som kan skje, og foreslå noe bedre.", svar: "Fuktig luft innenfra kommer ut i veggen, men slipper ikke videre. Den blir til vann mot det kalde, tette laget, og treet kan råtne. Bedre er å tette mot lekkasjer innenfra, isolere på loftet, og la kledningen være luftet." },
      { grad: 5, sp: "En kommune vil rive en skole fra 1965 og bygge en ny som bruker halvparten så mye strøm. Hvilke tall og opplysninger trenger du før du kan si hva som er best for klimaet? Hva annet enn klima teller?", svar: "Du trenger utslippet fra materialene og byggingen av den nye, strømbruken per år i begge, hvor lenge de vil stå, og hva det koster å pusse opp den gamle. Først etter en del år har den nye spart inn det som gikk med til å bygge den. Andre ting som teller: inneklima, universell utforming, pris, skoleveien, og at folk er knyttet til bygget." }
    ] },

    { navn: "Hvem er vi her?", ferd: ["kh10-sted"], km: "KM13552 KM13555", antall: [2, 2, 1, 1, 1], inn: [
      `Et sted forteller hvem det er for, uten å si det. Du leser det i takene, materialene, gatenavnene, skiltene og hva som er satt på sokkel. Tenk på stedet som en tekst: Hvem har skrevet den? Hvem er ikke nevnt?

      Kvernsund har en statue av en skipsreder, en gate oppkalt etter ham, og et maleri av skipet hans i kommunestyresalen. Det finnes ikke noe skilt om fabrikken der flest i byen arbeidet.`,
      kv("brudeferd", 460),
      `*Brudeferd i Hardanger* fra 1848 ble for mange selve bildet av Norge. Adolph Tidemand malte folkene, og Hans Gude malte landskapet. De satte det sammen i atelieret. **Se etter:** Hva er med her for å gjøre dagen fullkommen? Let etter regn, slit og slitte klær. Slike bilder viste ikke bare hva som var norsk. De var med på å bestemme det.`,
      kv("rabarbra", 420),
      `Nikolai Astrup malte det samme stedet i Jølster hele livet, og hagen han dyrket selv, ble motiv. **Se etter:** Hva fyller den nederste halvdelen av bildet? Rabarbra er ikke noe folk pleier å sette på sokkel. Nettopp derfor kunne det bare være hans sted.`,
      `### Tre måter å bruke en referanse på
      En **referanse** er noe i arbeidet ditt som peker på noe annet.`,
      { tab: [["Måte", "Du gjør", "Eksempel"], ["sitat", "gjengir en del nokså likt, og sier hvor det er fra", "et rekkverk, tegnet av"], ["forenkling", "beholder bare det som må til", "bare vinkelen på taket"], ["omtolking", "gir nytt materiale, ny størrelse eller mening", "taket som halskrage"]], t: "Fra lånt til eget" },
      { f: former(), t: "En trapp i Storgata blir til et mønster i tre steg", stor: true },
      `### Klisjeen
      Elg, vikinghjelm og fjord sier «Norge» til en turist, men nesten ingenting om stedet ditt. Slike bilder er brukt så mye at de er tomme. Spør heller: Hva ville en som har bodd her i ti år, kjenne igjen, som ingen andre legger merke til?

      Steder tilhører flere samtidig. Mange steder i Norge har navn på samisk, kvensk og norsk, og alle tre er riktige. Den som flyttet hit i fjor, har også et sted her. Vil du bruke noe som er viktig for en gruppe du ikke er en del av, spør du først, og du sier hvor det kommer fra.`,
      { eks: "Sverre foreslår en flis med vikingskip. Oliwia spør hva i Kvernsund som har vikingskip. Hvordan kommer de videre?", los: ["Hva sier motivet? «Norge», til hvem som helst. Ingen vikingskip er knyttet til Kvernsund.", "Hva gjentar seg på stedet? De går en runde og tar tjue nærbilder: rekkverk, kumlokk, takrenner, vinduer.", "Fire av bildene har samme form: trappene i bakken opp til Lia, der rekkverket knekker for hver sving.", "De tegner knekken, tar bort alt annet, og snur annenhver. Nå er det et mønster.", "Prøve: De viser det til tre som bor i Lia, sammen med to andre mønstre. Alle tre peker på det riktige og sier «trappa»."] },
      arbeid(11, "en flis fra ditt eget sted", { tid: "tre økter, og én til to uker til tørking før brenning", trenger: "omtrent 700 g leire per flis, kjevle, to lister på 12 mm, kniv, modellerpinner, en mal på 163 × 163 mm, avispapir og to plater til å tørke mellom.", bytt: "Uten ovn: Bruk selvtørkende leire, og regn med mindre krymp. Les på pakken.", trygt: "Tørt leirstøv skal ingen puste inn. Glatt med fuktig svamp, ikke sandpapir, og vask bordet med våt klut." }),
      { f: flis(), t: "Leira krymper omtrent 8 %. Kontroller tallet på posen.", stor: true },
      `1. **Samle.** Ta ti nærbilder på en runde ute. Velg én form, og forenkle den i tre steg på rutepapir.
      2. **Regn krymping.** Flisa skal bli 150 mm. Krymper leira 8 %, er det ferdige målet 92 % av det våte: 150 : 0,92 ≈ 163 mm. Lag malen så stor.
      3. Kjevle leira ut mellom to lister på 12 mm, så den blir jevn. Snu den, og kjevle fra midten og utover. Det hindrer at den slår seg.
      4. Skjær rundt malen med loddrett kniv.
      5. Legg skissen oppå, og prikk gjennom linjene. Skrap ned bakgrunnen 3 mm, eller legg på former med slikker. Er noe tynnere enn 6 mm igjen, sprekker det lett.
      6. Risp spor på baksiden, 3 mm dype, så flisa kan limes og tørker jevnt.
      7. Tørk mellom avispapir og to plater. Bytt papir hver dag. Brenn først når den ikke kjennes kald mot kinnet.
      8. Legg klassens fliser ut på gulvet, og prøv minst tre måter å sette dem sammen på før dere fester dem.`,
      sjekk("Flisa", "den er 150 mm på 2 mm nær og flat, og en som kjenner stedet, gjetter hvor formen er fra når du gir tre valg.", "Kanter som løfter seg, kommer av at den tørket for fort eller bare på én side. Vipp ikke flisa rett: Fukt den, og legg den i press. Sprekker en del løs, var ikke begge flatene rispet.", "Bruk formen til noe annet: et stempel, en lufteventil, et skilt."),
      `### Runden opp til Lia
      Nour bor i Lia, fire like blokker fra 1958 på høyden over byen. Klassen har målt det de tok bilde av, og hun skriver tallene pent inn i feltmappa.`,
      { tab: [["Hva", "Sted", "Mål i cm"], ["trappetrinn", "bakken til Lia", "15 × 36"], ["kumlokk", "Storgata", "65 i diameter"], ["kjøkkenvindu", "Lia, blokk 2", "106 × 60"], ["rekkverk", "brua", "98 høyt"], ["murstein", "Storgata 17", "23 × 6"]], t: "Fra feltmappa til Nour" },
      { tenk: "Ett av målene i tabellen har stått tidligere i dette kapitlet. Finn det. Hva kan det bety, og hva kan være en helt vanlig forklaring?", svar: "106 × 60. Vinduet i kjøkkenet bak veggen har samme mål som kjøkkenvinduene i Lia. Det kan bety at de to henger sammen. Men vinduer ble laget i faste størrelser, så det kan også være en vanlig vare hos trelasthandleren. Et likt mål er et spor, ikke et bevis." }
    ], oppg: [
      { grad: 1, sp: "Nevn tre ting på et sted som kan fortelle hvem det er laget for.", svar: "For eksempel: hva som er satt på sokkel, språkene på skiltene, om det finnes sitteplasser, og hvem gatene er oppkalt etter." },
      { grad: 2, sp: "Leira krymper 10 %. Hvor stor må flisa være når den skal bli 180 mm?", svar: "180 : 0,90 = 200 mm." },
      { grad: 3, sp: "Sitat, forenkling eller omtolking? a) Et tårn fra byen er strikket som lue. b) Tårnet er tegnet nøyaktig av på en plakat, med navn på arkitekten. c) Bare tre streker viser omrisset.", svar: "a) omtolking b) sitat c) forenkling" },
      { grad: 4, sp: "Sammenlign *Brudeferd i Hardanger* med *Morgensol ved rabarbrabedet*. Hvem passer hvert av bildene for, og hva sier de om stedet?", svar: "For eksempel: Brudeferden viser et praktfullt Norge i sin fineste drakt, satt sammen i atelieret, og passer for dem som vil se landet utenfra eller feire det. Rabarbrabedet viser arbeid og hage på et sted maleren kjente ned til jorda. Begge er valgt ut og satt sammen, men det første lager et bilde av *alle*, det andre av *ett* sted." },
      { grad: 5, sp: "Byen vil lage en ny statue. Skriv et forslag på hundre ord om hvem eller hva som skal stå der, hvorfor det ikke er nevnt i dag, og hvorfor det kanskje ikke bør være en statue.", svar: "Et godt forslag bruker noe konkret fra stedet, sier hvem som mangler i dagens fortelling, og velger form etter innhold: Et skifte på fabrikken kan passe bedre som en benk der arbeiderne ventet, et lydopptak eller navn i fortauet enn som en person på sokkel." }
    ] },

    { navn: "Klær som språk", ferd: ["kh10-mote"], antall: [2, 2, 1, 1, 1], inn: [
      `Klær varmer, og klær snakker. De kan vise yrke, fest, tro, musikk, alder, hvem du hører sammen med, eller at du helst vil være i fred. Den som ser, kan ta feil. Derfor er «Hva tror jeg?» og «Hva vet jeg?» to ulike spørsmål.`,
      kv("manuel", 360),
      `Francisco de Goya malte gutten Manuel på bestilling fra familien hans i 1787–88. **Se etter:** Hva skinner? Silkebåndet rundt livet, kragen og skoene kostet penger, og alle som så bildet, forsto det. Hvor beveger man seg fritt i en slik drakt? Se så på kattene. De er ikke opptatt av drakten.`,
      `### Fire ting å skru på
      Den som tegner klær, arbeider med **silhuett**, **farge og mønster**, **stoff** og **detaljer**. Silhuetten er omrisset, og den ser vi først, også på avstand.`,
      { f: silhuetter(), t: "Fire silhuetter. Bokstaven ligner på formen.", stor: true },
      `Endrer du bare én av de fire, kan hele plagget bety noe annet. En dressjakke i dongeri er ikke lenger en dressjakke. Den samme jakka i svart ull sier «møte», og i neongul plast sier den «veiarbeid».

      ### Hvem bestemmer?
      Mote kommer ovenfra og nedenfra. Noe begynner på en scene eller i et motehus, noe begynner i en skolegård eller på en arbeidsplass. Klær har også vært brukt til å si fra: Folk har tatt på seg samme farge eller merke for å vise at de er uenige i noe. Når stilen selges i alle butikker, mister den ofte kanten den hadde.

      Tradisjonsklær lever på samme måte. Nordlandsbunaden ble tegnet i 1928, og nye varianter kommer stadig. **Gákti** (nordsamisk: kofte) er i bruk til hverdag og fest, viser hvor man hører til, og fornyes av dem som bruker den. Den er ikke et kostyme og ikke en mønsterbok for andre.

      ### Skapet ditt
      Rundt 2016 fant norske forskere i snitt 359 plagg per person, og hvert femte ble sjelden eller aldri brukt. Det plagget som er best for miljøet, er oftest et du alt har. Før du syr noe nytt, spør du om du kan låne, kombinere eller sy om.`,
      { f: F.oppsirkulert("skjorte" in F.OPPSIRKULERT ? "skjorte" : "jeans", { vis: "begge" }), t: "Stoffet var alt der" },
      { eks: "Oliwia skal lage arbeidsforkle til dem som er vakter i galleriet. Hun vil at det skal peke på noe uten å bli et kostyme.", los: ["Hva betyr noe? Bestemoren hadde en regnfrakk på fabrikken. Den hadde en stor lomme på tvers, midt på magen, så hendene var tørre.", "Hva er det viktigste? Ikke fargen, ikke knappene, men at begge hendene møtes i samme lomme.", "Hun forenkler: bare lomma. Resten av forkleet er helt enkelt.", "Hun omtolker: Lomma er til nøkler, tusj og kart, og kanten er sydd i samme gule som strikken på feltmappa.", "Prøve: En vakt har det på en halvtime. Hun stikker hendene i lomma etter ti sekunder. Det virker."] },
      arbeid(12, "et arbeidsforkle", { tid: "fire til fem økter", trenger: "1 m tettvevd bomull eller lin på 140 cm bredde, tråd, knappenåler, målebånd, kritt, saks, strykejern og symaskin.", bytt: "En gammel gardin, to jeansbein som er sprettet opp, eller et laken i dobbelt lag. Vask stoffet før du klipper.", trygt: "Nålene ut før de når trykkfoten, og foten av pedalen når du flytter på stoffet. Symaskinen bruker du der du har fått opplæring og læreren sier ja." }),
      { f: forkle(), t: "Klippemålene har 20 mm sømrom på sidene og 30 mm fald oppe og nede", stor: true },
      `1. **Prøv i papir.** Klipp forkleet i avispapir på 600 × 800 mm, og hold det foran deg. Trenger du det lengre eller smalere, endrer du nå.
      2. Klipp stoffet: 640 × 860 mm. Brett det i to på langs, og klipp armhullene likt: fra 120 mm fra bretten øverst, i en bue ned til sidekanten 260 mm lenger ned. Smekken blir da 240 mm bred, og 200 etter søm.
      3. Fald armhullene først, to ganger 10 mm. Klipp hakk på 5 mm i kanten av buen først, så ligger falden flatt.
      4. Fald sidene med to ganger 10 mm, og topp og bunn med to ganger 15 mm. Press hver fald før du syr.
      5. **Bånd:** Brett strimmelen på 100 mm i to på langs og press. Åpne, brett kantene inn til midten, og brett sammen igjen. Nå er den 25 mm bred og har fire lag. Sy langs den åpne kanten.
      6. **Lomme:** Fald overkanten 30 mm. Brett inn 20 mm på de tre andre kantene, og press. Sett den på med nåler, prøv forkleet, og flytt lomma dit hendene går av seg selv.
      7. Sy lomma fast. Fram og tilbake 10 mm i de øverste hjørnene, for der drar det mest.
      8. Fest båndene med en firkant og et kryss.
      9. Legg til *én* referanse: en form, en farge eller en detalj som betyr noe for deg.`,
      sjekk("Forkleet", "det sitter når du bøyer deg, båndene tåler at noen drar, og du kan forklare referansen med én setning.", "Vrir faldene seg, dro du i stoffet mens du sydde. Er forkleet for bredt over brystet, legger du et innlegg på hver side. Blir det for mange ideer, tar du bort alle unntatt den som betyr mest.", "Lag det til en bestemt person og en bestemt jobb. Spør hva personen har i hendene hele dagen."),
      { f: F.teknikkark("symaskin_sy", { min: 210 }), stor: true },
      `### Tolv kroker
      I november vasker Sverre endelig planken i gangen utenfor kjøkkenet. Under støvet er det tall. På krok nummer sju henger det noe klassen har tatt for en fille.`,
      { f: knagger(), t: "Tolv nummererte kroker og ett forkle", stor: true },
      `Forkleet er av tynn bomull og slitt blankt i hoftehøyde, der noen har støttet seg mot en benk. I lomma ligger en blyantstump og en lapp på størrelse med et frimerke, revet av en skriveblokk. Oliwia retter den ut med pinsett.`,
      { f: papir(["dunk = støt mot dør, skuff, benk eller vegg"], { b: 540 }), t: "Lappen i lomma" },
      { tenk: "Gå tilbake til tabellen på skapdøra i kapittel 2. Hva betyr den nederste linjen nå? Hva kan I, II og III være, og hva kan noen ha telt i dem?", svar: "Nederst står det hvor mange ganger noen støtte borti noe: 3, 41 og 5. I, II og III kan være de tre stillingene til veggen: 180, 210 og 240 cm. I 210 er det 90 cm mellom benkene, og da er det trangt, så det passer med mange støt. Tallene rundt 90 og 146 kan være skritt, for de er minst der det er kortest fram. Tolv kroker passer med tolv rader. Det er fortsatt en teori." },
      tegn(7, "folder i stoff", "Heng et kjøkkenhåndkle på en krok. Stoffet faller fra ett punkt, og foldene er rør som blir bredere nedover. Tegn bare linjene fra kroken først. Så velger du hvor lyset kommer fra, og legger skygge på den andre siden av hvert rør. Legg den mørkeste streken der stoffet går under seg selv. Til slutt: Tegn en genser over en stol på ti minutter.")
    ], oppg: [
      { grad: 1, sp: "Hvilke fire ting kan en klesdesigner endre på?", svar: "Silhuett, farge og mønster, stoff og detaljer." },
      { grad: 2, sp: "Et bånd skal bli 30 mm bredt med fire lag. Hvor bred strimmel klipper du? Hvor lang må den være når båndet skal bli 700 mm med 10 mm sømrom i hver ende?", svar: "4 · 30 = 120 mm bred og 700 + 20 = 720 mm lang." },
      { grad: 3, sp: "Velg et plagg du ofte ser. Skriv hva du *tror* det sier, og hva du faktisk *vet*.", svar: "For eksempel: Jeg tror at den som har arbeidsbukse, er håndverker. Jeg vet at buksa har forsterkede knær og mange lommer. Mange bruker slike bukser fordi de er sterke, eller fordi de liker dem." },
      { grad: 4, sp: "En butikk selger jakker som ligner arbeidsklær, ferdig slitt og med flekker. Hva sier jakka, hvem sier den det til, og hva kan en som faktisk arbeider i slike klær, mene om det?", svar: "Jakka låner noe av det arbeidsklær står for: at man er sterk, ekte, kan noe. Den sier det mest til folk som ikke arbeider i slike klær. En som gjør det, kan synes det er fint at klærne blir sett, eller at det er rart at andre kjøper slitasjen uten arbeidet. Svaret er godt når det skiller mellom hva plagget viser, og hva det later som." },
      { grad: 5, sp: "Forkleet til en vakt, en kokk og en kirurg ligner på hverandre. Bruk minst tre av begrepene silhuett, stoff, farge, detalj og referanse, og forklar hvordan du ville gjort én av dem umulig å ta feil av, uten å skrive noe på forkleet.", svar: "For eksempel for vakten: Silhuetten er kort og bred, så den ikke ligner på noe til mat. Stoffet er stivt og mørkt med én sterk farge på lommekanten som går igjen i skiltene. Detaljen er en stor lomme der kartene stikker opp. Fargen er da en referanse til resten av galleriet, og publikum leter etter den." }
    ] },
    { navn: "Test deg selv: kapittel 3", km: "KM13552 KM13555", inn: [
      `### Slik viser du det: å sammenligne to steder eller to plagg
      Å si at noe er «moderne» eller «koselig», er å gi karakter uten å si hvorfor. Skal du vise at du kan lese et bygg, et sted eller et plagg, går du i fire steg, og du går dem i samme rekkefølge for begge tingene.`,
      { tab: [["Steg", "Spørsmål", "Eksempel fra kjøkkenet"], ["beskriv", "Hva ser jeg?", "grønne skap, slitte håndtak"], ["forklar", "Hva gjør det?", "håndtakene er slitt der hendene tar"], ["tolk", "Hva sier det?", "noen har arbeidet her"], ["begrunn", "Hvordan vet jeg det?", "slitasjen er størst foran benken"]], t: "Fire steg. De fleste hopper over det første og det siste." },
      `Skriv så en **sammenligning**, ikke to beskrivelser etter hverandre. Velg tre ting du ser etter hos begge, for eksempel materiale, hvem det er laget for, og hva som er skjult. Bruk ett avsnitt på hver ting, og la begge være med i alle avsnittene. Da må du bruke ord som *mens*, *begge*, *derimot* og *likevel*.

      Svakt: «Blokka er fra 1958 og er grå. Rorbua er rød og gammel.»

      Bedre: «Begge er bygd for å huse mange på liten plass. Rorbua viser det utenpå, med én dør per lag. Blokka skjuler det bak like vinduer.»

      Den andre er bedre fordi den sier noe du ikke kunne lest på et skilt. Den tar også sjansen på en tolkning, og den kan diskuteres. Det er meningen. En tolkning ingen kan være uenig i, er som regel bare en beskrivelse.

      Har du laget noe selv, kan du bruke de samme stegene på ditt eget arbeid. Legg til ett: Hva valgte jeg bort? Den som kan svare på det, viser at det faktisk var et valg.

      Tre feil går igjen. Den første er å begynne med historien om stedet og aldri komme til det du ser. Den andre er å skrive hva du liker. Den tredje er å bruke store ord uten å peke: Skriver du «mektig», må du vise hvor makten sitter, i høyden, døra, trappa eller avstanden.

      Øv på dette ute. Velg to busstopp, to dører eller to jakker, og snakk i ett minutt om dem med en annen, uten å bruke ordene «fin», «stygg» eller «kul». Den som hører på, rekker opp en finger hver gang du sier noe som kan pekes på. Prøv igjen, og se om du får flere.

      ### Saken
      Bussen til Lia stopper ved en stolpe. Det finnes ikke noe skur. Holdeplassen ligger åpent mot fjorden, og vind og regn kommer mest fra vest. Plassen er 6,0 · 2,5 m, og fortauskanten er 15 cm. Rundt førti bruker den hver morgen: skoleelever, to med rullator og en med rullestol. Naboen på vestsiden er redd for å miste utsikten.`,
      `Kommunen har satt av penger til ett skur i år. En annen gruppe har alt foreslått et ferdig skur av glass og stål, likt det som står ved kjøpesenteret. Les saken to ganger. Tegn holdeplassen i 1:50 før du svarer: Da er den 12 · 5 cm, og sirkelen til rullestolen er 3 cm. Der det finnes flere gode svar, er det begrunnelsen som teller.`,
      { f: F.byrom({ benk: true, folk: true }), t: "Et sted folk venter. Hva mangler?" }
    ], oppg: [
      { grad: 1, sp: "Skriv tre behov i saken. Ikke nevn noen løsninger.", svar: "For eksempel: De som venter, må holde seg tørre når det blåser fra vest. De som trenger å sitte, må kunne sitte. En i rullestol må få plass i ly sammen med de andre." },
      { grad: 2, sp: "Fortauskanten er 15 cm. Hvor lang rampe trengs med 1:12, og er det lov?", svar: "15 · 12 = 180 cm. Den er under 3 m, så 1:12 er lov." },
      { grad: 3, sp: "Tegn et snitt av et skur for holdeplassen. Vis hvor vinden kommer fra, hvor vannet renner, og hvor kledningen slutter.", svar: "Snittet bør vise tett vegg mot vest, tak med fall og utstikk mot øst, vannet ledet bort fra dem som venter, luft bak kledningen og avstand mellom tre og bakke." },
      { grad: 4, sp: "Naboen er redd for utsikten. Lag to løsninger som begge gir ly mot vest, og skriv hva hver av dem koster noen.", svar: "For eksempel: 1) Vestveggen er av glass over 1,1 m. Den koster mer, må vaskes og kan bli knust. 2) Skuret er lavt og langt med tett vegg. Det er billig og solid, men de som venter, ser ikke bussen komme. Da trengs et vindu eller et skilt." },
      { grad: 5, sp: "Skuret skal fortelle at dette er Lia, og ikke et hvilket som helst sted. Beskriv referansen du vil bruke, hvilken av de tre måtene du bruker den på, og hvorfor den ikke er en klisjé.", svar: "For eksempel: Knekken i trapperekkverket brukes i taket, som en omtolking i ny størrelse. Den er ikke en klisjé, for den finnes bare der, og de som bor i Lia, har hatt hånda på det rekkverket hver dag. En turist ser et tak. En som bor der, ser trappa." }
    ] }
  ],
  sam: ["Skriv hvem, hva, når og hvor mange før du tegner. Så bobler, så vegger.", "Rampe: høyst 1:15, eller 1:12 når den er under tre meter.", "Led vannet bort med form. Tett mot damp innerst, åpent ytterst.", "En referanse kan være sitat, forenkling eller omtolking. Unngå det alle kjenner fra før.", "Silhuetten ses først. Endre én ting, og plagget sier noe annet."] }
]];
}
