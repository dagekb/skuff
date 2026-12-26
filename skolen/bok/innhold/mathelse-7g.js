/* Mat og helse 7, kapittel 7: Lappene på veggen (det 7A hengte opp til neste klasse). Tallene er de samme som i kapittel 1 til 6. */
{
const { S, ROD, GRONN, BLA, ORA, P, R, G, TX, strek, pil, fig, inn, seri, flate, byste, HAND } = BOKER["mathelse-7"].v;
// Kjøkkenveggen med fem lapper, én fra hver
const vegg = () => fig(640, 300, flate(0, 0, 640, 300, ["#e9efe6", "#d6e0cf"], 14) + seri(8, i => strek(`M${40 + i * 80} 0V300`, "#c6d2bd", 1.6)) + [["ylva", "planen", "#fff3c4", -3], ["emre", "målene", "#dbeaf8", 2], ["kaia", "byttene", "#fbdfe6", -2], ["biret", "varmen", "#dff0d6", 3], ["sander", "redningen", "#fbe2c4", -2]].map(([n, t, f, v], i) => { const x = 72 + i * 124; return `<g transform="rotate(${v} ${x} 120)">` + R(x - 54, 40, 108, 150, f, 3, 2.2) + `<circle cx="${x}" cy="50" r="6" fill="${ROD}"/>` + TX(x, 82, t, { ...HAND, s: 20, v: 700, f: "#22356b" }) + seri(4, k => strek(`M${x - 38} ${104 + k * 20}H${x + 38 - (k % 2) * 18}`, "#9aa9bd", 2.4)) + "</g>" + byste(n, x, 246, .78); }).join(""), "Fem lapper på kjøkkenveggen: planen, målene, byttene, varmen og redningen. Under hver lapp står den som har skrevet den", 600);
const T3 = ["\u00a0", "\u00a0", "\u00a0"], kryss = "ja", nei = "nei";

BOKER["mathelse-7"].mer = [...(BOKER["mathelse-7"].mer || []), () => [
{ navn: "Lappene på veggen", f: vegg(),
  laer: ["slå opp mål, tider og temperaturer i stedet for å gjette", "redde en rett som er på vei galt", "planlegge, lage og vurdere ditt eget måltid"],
  inn: [`Om ni uker er det 7B sin tur på Skarvøra. Torgeir er kvitt gipsen da, men laget vil ikke at noen skal måtte gjette seg fram en gang til. Før bussen gikk, skrev de derfor hver sin lapp og hengte dem på kjøkkenveggen.

Nå henger de her også.`],
  del: [
  { navn: "Fem lapper", ferd: [], km: "KM13625 KM13626", antall: 0, inn: [
    `### Emre: Målene

Sett alltid streker under svaret, og spør deg selv om det kan stemme.`,
    { tab: [["Mål", "Er det samme som", "1 dl av …", "veier"], ["1 ts", "5 ml", "vann, melk", "100 g"], ["1 ss", "3 ts = 15 ml", "sukker", "90 g"], ["½ dl", "litt over 3 ss", "ris, tørre linser", "80 g"], ["1 dl", "100 ml", "solsikkefrø", "65 g"], ["1 l", "10 dl", "hvetemel, rosiner", "60 g"], ["1 pk. fersk gjær", "50 g", "sammalt mel", "55 g"], ["1 pose tørrgjær", "ca. 4 ts, som 50 g fersk", "havregryn, revet ost", "40 g"]], t: "Tallene i høyre halvdel er omtrentlige. Vekt er mer nøyaktig enn mål." },
    { tab: [["Fra 4 til …", "Gang med", "Fra 4 til …", "Gang med"], ["2", "0,5", "12", "3"], ["6", "1,5", "20", "5"], ["8", "2", "28", "7"], ["10", "2,5", "40", "10"]], t: "Koketid og ovnsvarme skal du ikke gange." },
    `### Biret: Varmen

Termometeret er ikke for pyser. Det er for dem som vil slippe å lure.`,
    { tab: [["Hva", "Grader", "Hvorfor"], ["fryser", "−18", "bakteriene stopper, men dør ikke"], ["kjøleskap", "4", "bakteriene går svært sakte"], ["kylling, alt som er malt, rester", "75", "farlige bakterier dør"], ["fiskefilet", "til den flaker seg", "da er den hvit helt inn, og saftig"], ["overflaten når den bruner", "ca. 140", "ny farge, ny smak"], ["ovn: müsli, frøknekkebrød", "150–160", "skal tørke, ikke brunes fort"], ["ovn: turbarer", "175", "fast midt i, gyllen på kanten"], ["ovn: smuldre, omelett, fisk", "200", "rask varme"]], t: "Mål midt i den tykkeste delen, uten å treffe bein." },
    { tab: [["Mat", "Tid fra det koker"], ["poteter, hele", "20–25 min"], ["gulrot i skiver", "5–8 min"], ["røde linser", "15–20 min"], ["ris (1 del ris, 2 deler vann)", "ca. 20 min"], ["egg, bløtt og hardt", "5–6 og 9–10 min"], ["reinkjøtt i terninger", "1–1 ½ time"], ["pierogi", "til de flyter + 3 min"]], t: "Smak eller stikk. Tiden er bare et forslag." },
    { tab: [["Mat i kjøleskap på 4 grader", "Holder"], ["rester av middag", "2–4 dager"], ["kokt ris", "ca. 1 døgn"], ["fersk fisk", "1–2 dager"], ["ovnsomelett", "2 dager"], ["dressing", "1 uke"], ["syltet rødløk", "2 uker"]], t: "Kaldt innen to timer. Skriv dato på lokket." },
    `### Kaia: Byttene

Spør alltid den det gjelder. «Litt» er for mye når det er allergi.`,
    { tab: [["Uten", "Bruk heller", "Pass på"], ["gluten", "ris, potet, mais, linser, glutenfritt mel", "havre må være merket glutenfri; egen fjøl og egen skje"], ["melk", "havredrikk, kokosmelk, margarin uten melk", "laktosefri melk hjelper ikke ved melkeallergi"], ["egg", "bønner eller linser i kaker, mer grønt", "se etter egg i nudler og sauser"], ["nøtter", "ristede solsikkefrø", "les «kan inneholde spor av»"], ["fisk", "bønner eller kylling", "egen panne og stekespade"], ["kjøtt", "linser, bønner, egg", "les hva buljongen er laget av"], ["svin", "kylling, fisk, bønner", "spør om kjøttet må være halal"]], t: "Et bytte skal gjøre samme jobb i retten: metter det, binder det, eller gir det smak?" },
    `### Sander: Redningen

Jeg har gjort alt dette. Det gikk bra til slutt.`,
    { tab: [["Det som skjedde", "Gjør dette nå", "Neste gang"], ["for salt", "ha i mer av alt det andre, litt syre hjelper også", "salt litt, smak, salt litt"], ["brent i bunnen", "ikke rør! Hell det øverste over i en ren kjele", "lavere varme og mer røring"], ["for tynn suppe", "la den koke uten lokk i 10 min", "mindre vann fra starten"], ["for tykk", "vann, en halv desiliter av gangen", "det samme"], ["brun utenpå, rå inni", "ferdig i ovnen på 175 grader", "lavere varme i panna"], ["deigen klistrer", "vent i 10 min før du tar mer mel", "vei melet"], ["for sterk", "yoghurt, kokosmelk eller mer ris", "halv mengde først"], ["smaker ingenting", "salt? syre? umami? Prøv i en skje først", "smak til underveis"]], t: "Nesten alt kan reddes, unntatt mat som har stått framme for lenge." },
    `### Ylva: Planen

1. Skriv når maten skal stå på bordet.
2. Regn **baklengs**, og skriv når hver ting må starte.
3. Merk hva som er *arbeidstid*, og hva som er *ventetid*. Fyll ventetiden med oppvask og dekking.
4. Legg til et kvarter. Du kommer til å trenge det.
5. Les hele oppskriften én gang til. Sov om natta.

### Alt vi lagde

Kryss av når du har prøvd. «Uten» betyr at oppskriften er uten det, eller at det står et bytte på oppskriftskortet.`,
    { tab: [["Oppskrift", "Hvor", "uten gluten", "uten melk", "uten egg", "uten kjøtt og fisk"], ["Kaldhevede rundstykker", "1A", nei, kryss, kryss, kryss], ["Kyllinglår på rotgrønnsaker", "1B", kryss, kryss, kryss, nei], ["Kålwok med egg og nudler", "1C", kryss, kryss, nei, kryss], ["Mandagssuppe", "1D", kryss, kryss, kryss, kryss], ["Kålsalat med eple", "2A", kryss, kryss, kryss, kryss], ["Frøknekkebrød", "2B", kryss, kryss, kryss, kryss], ["Ovnsbakt torsk med purre", "2C", kryss, kryss, kryss, nei], ["Tilslørte bondepiker", "2C", nei, kryss, kryss, kryss], ["Bønnetaco", "2D", kryss, kryss, kryss, kryss], ["Dal med spinat", "3A", kryss, kryss, kryss, kryss], ["Turbarer uten nøtter", "3B", kryss, kryss, nei, kryss], ["Fiskekaker", "3C", kryss, kryss, nei, nei]], t: "Bruk glutenfrie gryn, nudler, buljong og soyasaus der det trengs, og spør hvis du er i tvil." },
    { tab: [["Oppskrift", "Hvor", "uten gluten", "uten melk", "uten egg", "uten kjøtt og fisk"], ["Ristet müsli", "4B", kryss, kryss, kryss, kryss], ["Halvt om halvt-kaker", "5A", kryss, kryss, nei, nei], ["Ovnsomelett", "5B", kryss, kryss, nei, kryss], ["Stekt ris fra i går", "5C", kryss, kryss, nei, kryss], ["Syltet rødløk", "6A", kryss, kryss, kryss, kryss], ["Bidos", "6B", kryss, kryss, kryss, nei], ["Gáhkku", "6B", nei, kryss, kryss, kryss], ["Pierogi", "6C", nei, kryss, kryss, kryss], ["Eplesmuldre", "6D", kryss, kryss, kryss, kryss]], t: "Tjueén oppskrifter. Én for hver person på et halvt langbord." }
  ], oppg: [
    { grad: 1, sp: "Slå opp på lappene:\na) Hvor mye veier 3 dl havregryn?\nb) Hvor varm skal kylling være midt i?\nc) Hvor lenge holder kokt ris i kjøleskapet?", svar: "a) 120 g  b) 75 grader  c) Omtrent ett døgn" },
    { grad: 2, sp: "En oppskrift sier 270 g sukker og 330 g sammalt mel, og du har bare desilitermål. Hvor mange desiliter tar du av hver?", svar: "Sukker: 270 : 90 = 3 dl. Sammalt mel: 330 : 55 = 6 dl." },
    { grad: 3, sp: "Du skal lage middag til seks. Én tåler ikke egg, og én er vegetarianer.\na) Finn tre middager i oversikten som alle seks kan spise.\nb) Hvor mye røde linser trenger du hvis dere velger dal?", svar: "a) Mandagssuppe, bønnetaco og dal med spinat.  b) 6 : 4 = 1,5. 1,5 · 3 dl = 4,5 dl." },
    { grad: 4, sp: "Suppa er både for tynn og for salt. Hva gjør du, og i hvilken rekkefølge? Hvorfor kan du ikke bare koke den inn?", svar: "Koker du bort vann, blir saltet igjen, og suppa blir enda saltere. Ha heller i mer linser, potet eller grønnsaker, som gjør den både tykkere og mildere. Kok til de er møre, og smak til slutt til med litt sitron.", linjer: 4 },
    { grad: 5, sp: "Lag den sjette lappen. Hva har *du* lært om mat som neste klasse burde få vite? Skriv en overskrift, tre råd og et lite eksempel.", svar: "En god lapp er kort, konkret og skrevet til en som ikke var der. Rådene kan prøves med en gang, og eksemplet er noe du selv har gjort.", linjer: 8, bred: true }
  ] },
  { navn: "Din tur: et måltid for fire", ferd: [], km: "KM13625 KM13626 KM13633", antall: 0, inn: [
    `Nå er det du som er kjøkkenlaget. Du skal lage et måltid for fire, fra den første tanken til den siste tallerkenen i skapet. Gjør det alene med en voksen i nærheten, eller sammen med noen fra klassen. Det trenger ikke være avansert. Suppe og brød er et like godt valg som tre retter.`,
    { tab: [["Steg", "Spørsmålet du skal svare på", "Hjelp i boka"], ["1 Gjestene", "Hvem kommer, og hva kan de ikke spise?", "6D"], ["2 Maten", "Er det noe grønt, noe med protein og noe som metter?", "3C"], ["3 Smaken", "Hva gir syre, og hva er sprøtt?", "2A, 2C"], ["4 Mengden", "Hva må ganges, og med hvor mye?", "1D"], ["5 Lista", "Trenger − har = kjøp. Hva koster det?", "4B, 5B"], ["6 Planen", "Når må hver ting starte?", "1A"], ["7 Tryggheten", "Hva er rått, og hvor skal det stå?", "1B"], ["8 Restene", "Hva blir det til i morgen?", "5C"]], t: "Åtte spørsmål. Svarer du på alle, har du brukt nesten hele boka." },
    { tab: [["Klokka", "Hva jeg gjør med hendene akkurat da", "Hva som koker, steker eller venter imens"], T3, T3, T3, T3, T3, ["\u00a0", "**Vi spiser**", ""]], t: "Fyll ut nedenfra. Den nederste raden er klar først." },
    { eks: "Kaia har prøvd skjemaet hjemme. Hun skal lage dal med spinat og ris, og maten skal på bordet klokka 18.00. Hvordan ble planen?", los: ["17.55: anrette, skjære sitron, sette på vann. Det tar 5 minutter.", "17.35: risen settes på. Den koker i 20 minutter og passer seg selv.", "17.30: linsene settes på. De koker i 20 minutter. Imens freses løk og krydder.", "17.15: skylle, hakke og måle opp. Det tar 15 minutter.", "Med et kvarter ekstra begynner hun klokka **17.00**. Hun var ferdig 17.52, og brukte de åtte minuttene på å brette servietter."], navn: "Eksempel: Kaias plan" },
    `Legg merke til at bare to ting koker, og at de starter med fem minutters mellomrom. Kaia kunne valgt en rett til. Hun gjorde ikke det, for det var første gang hun lagde maten uten Torgeir i rommet. **Et enkelt måltid du får til, er bedre enn et avansert som gjør deg stresset.**

### Etterpå

Kokker vurderer alltid maten sin, også når den ble god. Spør gjestene om *to ting de likte* og *én ting de ville forandret*. Svar på det samme selv, før du hører hva de sier.`,
    { tab: [["Jeg vurderer", "Slik gikk det denne gangen", "Dette gjør jeg neste gang"], ["tiden", "", ""], ["smak og tekstur", "", ""], ["samarbeidet", "", ""], ["det som ble kastet", "", ""]], t: "Ingen poeng, bare spor til neste gang." },
    { snakk: "Hvem kunne du tenke deg å dekke en tallerken til, som ikke venter det?" }
  ], oppg: [
    { grad: 1, sp: "Velg en rett fra oversikten. Skriv av de fire første tingene du må finne fram, før du slår på noen plate.", svar: "For eksempel til kålsalat: skjærefjøl, kniv, bolle og rivjern. Husk rene hender og forkle først.", linjer: 2 },
    { grad: 2, sp: "Middagen skal være ferdig klokka 17.30. Ovnsomeletten trenger 15 minutter arbeid, 25 minutter i ovnen og 5 minutter hvile. Når må du begynne, hvis du legger til et kvarter?", svar: "15 + 25 + 5 + 15 = 60 minutter. Du må begynne klokka 16.30." },
    { grad: 3, sp: "Lag en handleliste til dal med spinat for fire. Tenk deg at du har løk, olje, krydder og ris fra før. Anslå prisen på resten med prislapper fra en nettbutikk eller kundeavis.", svar: "Du må kjøpe røde linser, hvitløk, spinat og sitron. Prisen kommer an på butikken. Regn bare med den delen av pakken du bruker, hvis du vil vite hva måltidet koster.", linjer: 4 },
    { grad: 4, sp: "Sett sammen et måltid av to retter fra boka som passer sammen. Forklar valget med minst tre av disse ordene: *syre, kontrast, sesong, protein, rester, pris*.", svar: "For eksempel halvt om halvt-kaker med syltet rødløk og kålsalat: løken gir syre som skjærer gjennom fettet, salaten gir sprø kontrast til myke kaker, kålen er i sesong og billig hele vinteren, og kakene gir protein.", linjer: 5 },
    { grad: 5, sp: "Du har laget måltidet. Skriv en kort rapport med tre deler: Hva var planen? Hva skjedde? Hva ville du sagt til en som skulle gjøre det samme? Ta med minst ett tall du har målt.", svar: "En god rapport er ærlig om det som ikke gikk etter planen, og forklarer hvorfor. Tallet kan være tid, temperatur, pris eller gram svinn.", linjer: 9, bred: true }
  ] }
  ],
  sam: ["Slå opp i stedet for å gjette. Mål, temperatur og tid har du på veggen.", "Et bytte skal gjøre samme jobb i retten som det du tok bort.", "Det meste kan reddes hvis du smaker underveis.", "Start med gjestene, regn baklengs, og vurder etterpå.", "Og dekk til én til."]
}
]];
}
