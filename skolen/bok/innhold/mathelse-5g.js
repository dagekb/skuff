/* Mat og helse 5, kapittel 7: Byssas oppslagsbok. Tabeller, bytteliste, oppskriftsregister og kokkeprøven. Tegnesakene og rammen står i mathelse-5.js. */
{
const { S, P, C, E, R, G, tx, lapp, scene, flate, pil, kol, halv, lokk, boks, lomvi, hav } = BOKER["mathelse-5"].v;
// Oppslagsboka på hylla med kant
const bokhylle = () => scene(640, 230, `<rect width="640" height="230" fill="#f1e2c4"/>` + Array.from({ length: 14 }, (_, i) => P(`M${i * 50} 0V230`, "none", 1, `opacity=".18"`)).join("") + R(20, 172, 600, 18, "#c08f58", 4) + P("M24 172V146M616 172V146M24 150H616", "none", 4) + [["#24507a", 60, 118, 40], ["#a8362b", 104, 126, 34], ["#3f8f4c", 142, 108, 46]].map(([f, x, h, b]) => R(x, 172 - h, b, h, f, 4) + P(`M${x + 6} ${172 - h + 18}h${b - 12}M${x + 6} ${172 - 18}h${b - 12}`, "none", 2.4, "", "#f0c040")).join("")
  + G(320, 172, 1, `<g transform="rotate(-6)">` + R(-88, -136, 176, 132, "#c9782c", 6, 2.6) + R(-76, -124, 152, 108, "none", 4, 1.6) + tx(0, -84, "Byssas", { s: 25, f: "#fff" }) + tx(0, -54, "oppslagsbok", { s: 23, f: "#fff" }) + P("M-88 -136V-4", "none", 6) + "</g>") + G(480, 172, .95, boks(0, 0, 70, 84)) + G(562, 172, .95, boks(0, 0, 70, 84, "#c3cad6")) + P("M20 172H620", "none", 2.6) + P("M24 150H616", "none", 4), "En hylle med kant i byssa. Midt på hylla ligger ei oransje bok som heter Byssas oppslagsbok.", 560);

BOKER["mathelse-5"].mer = [...(BOKER["mathelse-5"].mer || []), () => [
{ navn: "Byssas oppslagsbok", f: bokhylle(),
  laer: ["finne fram i tabeller når du lager mat", "bytte ut en råvare når noen ikke tåler den", "velge oppskrift etter hva du vil øve på", "prøve deg som kokk for andre"],
  inn: ["Den tykke boka på hylla i byssa har fettflekker på halvparten av sidene. Det er de sidene som er mest i bruk. Her er de samlet, så du slipper å lete."],
  del: [
  { navn: "Slå opp", km: "KM13626 KM13625", inn: [
    "### Mål",
    { tab: [["Mål", "er det samme som"], ["1 l", "10 dl"], ["1 dl", "100 ml"], ["1 ss", "3 ts = 15 ml"], ["1 ts", "5 ml"], ["1 krm", "1 ml"], ["en klype", "det du får mellom to fingre og tommelen"], ["1 kg", "1 000 g"]], t: "Bruk strøkne mål." },
    { tab: [["1 dl …", "veier omtrent"], ["havregryn, revet ost", "40 g"], ["sammalt mel", "55 g"], ["hvetemel, rosiner", "60 g"], ["ris, tørre linser", "80 g"], ["sukker, olje, smør", "90 g"], ["vann, melk", "100 g"]], t: "Fra desiliter til gram." },
    "### Koketider",
    { tab: [["Mat", "Slik", "Tid"], ["poteter, hele", "småkoke fra kaldt vann", "20–25 min"], ["poteter, terninger", "småkoke", "10–12 min"], ["gulrot, terninger", "småkoke", "8–10 min"], ["pasta", "fosskoke", "se på pakken, ofte 8–11 min"], ["hvit ris: 1 dl ris, 2 dl vann", "småkoke under lokk", "ca. 20 min"], ["røde linser", "småkoke", "20–25 min"], ["egg, myk plomme", "småkoke", "6–7 min"], ["egg, stiv plomme", "småkoke", "10 min"], ["fisk i biter", "trekke", "4–6 min"]], t: "Tidene gjelder fra vannet koker. Kjenn alltid etter med en gaffel." },
    "### Temperaturer",
    { tab: [["Hva", "°C"], ["fryser", "–18 eller kaldere"], ["kjøleskap", "4"], ["faresonen", "8 til 60"], ["holde mat varm", "over 60"], ["kylling, farse og rester, helt inn", "75"], ["vann koker", "100"], ["mat blir brun", "fra omtrent 140"]], t: "Tallene hver kokk kan utenat." },
    "### Hvor lenge holder det seg?",
    { tab: [["I kjøleskapet (4 °C)", "Omtrent"], ["rester av middag", "2–4 dager"], ["kokt ris", "1 døgn"], ["hummus", "3 dager"], ["kokte egg med skall", "1 uke"], ["åpnet hermetikk, i boks med lokk", "2–3 dager"], ["rå fisk og kylling", "til siste forbruksdag, eller frys den"]], t: "Se og lukt likevel, hver gang." },
    "### Hvis noen ikke tåler det",
    { tab: [["I stedet for …", "kan du bruke …"], ["melk i grøt og pannekaker", "havredrikk"], ["fløte i suppe", "havrefløte eller kokosmelk"], ["yoghurt", "havreyoghurt"], ["hvetemel i en saus", "maisstivelse, halvparten så mye"], ["pasta", "ris eller glutenfri pasta"], ["fisk eller kylling i gryte", "kikerter eller bønner"], ["nøtter på toppen", "solsikkefrø"], ["tahini i hummus", "litt mer olje eller yoghurt"]], t: "Les alltid pakken. «Uten nøtter» og «uten melk» må stemme for alt i retten." },
    "### Alle oppskriftene",
    { tab: [["Rett", "Lærer deg"], ["Vaktsuppe med kylling", "rekkefølgen, rått til slutt"], ["Stormsalat", "strimler, staver og riving"], ["Fiskesuppe", "småkoke og trekke"], ["Rotgrønnsaker med kikerter", "ovn og bruning"]], t: "Kapittel 1" },
    { tab: [["Rett", "Lærer deg"], ["Pannekaker", "spe, svelle og snu"], ["Kefirscones", "å måle riktig"], ["Linsesuppa til farmor", "å smake til"], ["Tre teksturer i en skål", "kontrast"], ["Festsmørbrød med egg", "anretning"]], t: "Kapittel 2 og 3" },
    { tab: [["Rett", "Lærer deg"], ["Havregrøt til morgenvakta", "stivelse som sveller"], ["Hummus", "olje og vann som blir venner"], ["Bønnetortilla", "tallerkenmodellen"], ["Bruk-opp-omelett", "å lage mat baklengs"], ["Byssas frokostblanding", "å lage din egen vare"], ["Stekt ris med rester", "alt klart på forhånd"]], t: "Kapittel 4 og 5" },
    { tab: [["Rett", "Lærer deg"], ["Epleringer", "tørking"], ["Flatbrød i stekepanna", "at tørt kan være ferdig"], ["Bidos", "tålmodighet"], ["Kirans dal", "å vekke krydder"], ["Chapati", "å elte, hvile og kjevle"], ["Bacalao", "alt på én gang"]], t: "Kapittel 6" }
  ], oppg: [
    { grad: 1, sp: "Slå opp.\na) Hvor mange ml er 2 ss?\nb) Hvor lenge holder kokt ris seg i kjøleskapet?\nc) Hvor varmt skal kyllingen være i midten?", svar: "a) 30 ml  b) 1 døgn  c) 75 °C" },
    { grad: 2, sp: "Hva kan du bytte med?\na) Pannekaker til en som er allergisk mot melk\nb) Fiskesuppe til en vegetarianer\nc) Frokostblanding til en med nøtteallergi", svar: "a) Havredrikk i stedet for melk, og olje i panna i stedet for smør.  b) Bønner eller kikerter i stedet for fisk, og grønnsaksbuljong.  c) Mer solsikkefrø i stedet for nøtter. Sjekk at det ikke står «kan inneholde spor av nøtter» på gryn og frø." },
    { grad: 3, sp: "Dere er 6 og skal ha ris. Regn 0,75 dl tørr ris til hver.\na) Hvor mye ris og vann trenger dere?\nb) Hvor mye veier risen?\nc) Middagen er klokka 17. Risen trenger 10 minutter på å koke opp. Når må den på plata?", svar: "a) 6 · 0,75 = 4,5 dl ris og 9 dl vann  b) 4,5 · 80 = 360 g  c) 10 + 20 = 30 minutter, altså senest klokka 16.30" },
    { grad: 4, sp: "Lag en meny for tre dager med retter fra boka. Resten fra én dag skal brukes neste dag. Skriv hva som blir til hva.", svar: "For eksempel: Dag 1: Kirans dal med ris (kok dobbelt så mye ris, og kjøl den fort). Dag 2: Stekt ris med rester av grønnsaker. Dag 3: Suppe av grønnsakene som er igjen. Eller: rotgrønnsaker dag 1, kjørt til suppe dag 2, resten i omelett dag 3.", linjer: 6 },
    { grad: 5, sp: "Velg den oppskriften i boka du har lyst til å gjøre til din egen. Endre to ting, og forklar hva du tror skjer med smak, tekstur og næring. Lag den, og skriv om du hadde rett.", svar: "Endre bare det du kan forklare: for eksempel mer surt, et annet krydder, noe sprøtt på toppen eller en annen belgvekst. Pass på at mel, bakepulver og ovnstemperatur ikke endres på måfå i bakst.", linjer: 7, bred: true }
  ] },
  { navn: "Kokkeprøven", km: "KM13625 KM13626 KM13633", inn: [
    "Før elevene går i land, får de hver sin bok av Eilif. Den er tom, bortsett fra første side. Der står kokkeprøven. Han tok den selv da han var nitten.",
    "Du kan ta den hjemme. Det er ingen som gir karakter, og du kan bruke hele året. Skriv dato når du har gjort noe *tre ganger*.",
    { tab: [["Jeg kan …", "Dato"], ["vaske hendene i 40 sekunder, tomlene også", " "], ["lage mat med rått kjøtt eller fisk uten kryssmitte", " "], ["bruke klo, tunnel og vipp", " "], ["koke egg akkurat slik jeg vil ha dem", " "], ["bruke ovnen sammen med en voksen", " "], ["lese en hel oppskrift før jeg begynner", " "], ["regne om en oppskrift til flere", " "], ["smake til og si hva som mangler", " "], ["legge opp en tallerken som ser god ut", " "], ["lage middag etter tallerkenmodellen", " "], ["finne ut hva som må brukes først i kjøleskapet", " "], ["snu eska og finne sukker, salt og fiber i 100 gram", " "], ["lage ny mat av rester", " "], ["lage en rett fra et annet land og fortelle om den", " "], ["lage mat som passer for en med allergi", " "], ["rydde etterpå uten at noen ber om det", " "]], t: "Kokkeprøven fra Lomvi." },
    "### Når det går galt",
    "Alle kokker svir seg, salter for mye og glemmer noe i ovnen. Det som skiller en god kokk fra en dårlig, er hva som skjer *etterpå*. Først: Er det trygt? Skru av plata, og hent en voksen hvis noe brenner eller noen har skadet seg. Så ser du om maten kan reddes.",
    { tab: [["Uff!", "Prøv dette"], ["Suppa er for salt.", "Spe med vann, og ha i mer av grønnsakene, uten salt."], ["Gryta har svidd seg.", "Hell over i en ren gryte. Ikke skrap i bunnen."], ["Sausen har klumper.", "Press den gjennom en sil, eller bruk stavmikser."], ["Fisken er tørr.", "Del den opp, og bland den med en saus eller i en salat."], ["Pannekakene går i stykker.", "La røra hvile lenger, og panna bli varmere."], ["Deigen klistrer seg fast.", "Litt mel på hendene, ikke mer mel i deigen."], ["Kjøttet er rått i midten.", "Tilbake i varmen med en gang, til det er 75 °C."]], t: "Førstehjelp for mat." },
    "Skriv en liten lapp i oppskriften etterpå: «Ti minutter mindre neste gang.» Den tykke boka på Lomvi er full av slike lapper. Det er de som gjør den god.",
    "### Den siste oppgaven",
    "Nederst på siden har Eilif skrevet for hånd: *Lag et måltid for noen du er glad i. Spør først hva de tåler. Dekk bordet. Sett deg ned sammen med dem.*",
    { f: F.bilde("dekkebord", {}), t: "Resten bestemmer du." },
    { regel: "Les først. Vask hendene. Rått til slutt. Smak underveis. Spør hvem som skal spise. Rydd mens det koker. Sett deg ned.", navn: "Sju ting Eilif sier hver dag" },
    { snakk: "Hvilken av de seksten tingene var vanskeligst for deg? Hvem kan lære deg den? Og hva kan *du* lære bort til noen andre?" }
  ], oppg: [
    { grad: 1, sp: "Velg tre ting fra kokkeprøven du kan fra før. Skriv når du gjorde dem sist.", svar: "Her finnes det ikke noe fasitsvar. Vær ærlig, og velg gjerne en fjerde du vil øve på.", linjer: 3 },
    { grad: 2, sp: "Skriv en handleliste til bacalao for 4. Sorter den etter hvor i butikken du finner tingene.", svar: "Frukt og grønt: 800 g poteter, 2 løk, 1 rød paprika, hvitløk. Fiskedisk eller frysedisk: 600 g utvannet klippfisk uten bein. Hermetikk: 1 boks hele tomater, tomatpuré. Tørrvarer: olivenolje, pepper.", linjer: 4 },
    { grad: 3, sp: "Du skal lage linsesuppe, chapati og en salat til klokka 18. Suppa tar 40 minutter, chapatideigen må hvile i 20, stekingen tar 15, og salaten tar 10. Skriv en tidsplan.", svar: "For eksempel: 17.00 lag deigen (10 min) og la den hvile. 17.10 begynn på suppa. Den er ferdig 17.50. 17.30 kjevle mens suppa koker. 17.35 lag salaten. 17.45 stek chapatiene, ferdige klokka 18. Husk at en voksen må være med når to ting står på plata.", linjer: 5 },
    { grad: 4, sp: "Lær bort ett grep eller én oppskrift til noen som er yngre enn deg. Hva var vanskelig å forklare? Hva ville du gjort annerledes neste gang?", svar: "Tips: Vis først, gjør det så sammen, og la den andre prøve alene mens du ser på. Si hva som er farlig, før dere begynner, ikke underveis.", linjer: 5 },
    { grad: 5, sp: "Planlegg den siste oppgaven i kokkeprøven: et måltid for noen du er glad i. Lag meny etter tallerkenmodellen, handleliste, tidsplan regnet bakover og en plan for restene.", svar: "Sjekk planen din: Er alle allergier spurt om? Er mengdene regnet om til riktig antall? Er halvparten av tallerkenen grønn? Kommer det rå til slutt? Er det plass til at du selv også sitter ved bordet?", linjer: 9, bred: true }
  ] }
  ],
  sam: ["Bruk tabellene så ofte du vil. Kokker slår opp hele tiden.", "Bytt ut det noen ikke tåler, og les pakken på det nye også.", "En rett er ikke ferdig før du har smakt, ryddet og satt deg ned."]
}
]];
}
