/* Mat og helse 6, kapittel 5 «Det som står på posen» (torsdag 24. september 2026). Rammen, folkene, datoene og sporene står øverst i mathelse-6.js.
   Spor: Rima og Tolle går begge ut når melposen åpnes. Rima skriver svaret på et ark i en konvolutt, og leseren skriver sitt eget. Boka sier ikke hva hun tror før i 7B.
   Alle merker, priser og butikker er tenkte. Vekter: frøknekkebrødet er regnet til 300 g tørre varer (havregryn 80, solsikkefrø 90, linfrø 65, gresskarkjerner 60, salt 3). */
{
const { S, P, C, E, R, G, TX, strek, pil, fig, inn, seri, flate, byste, rad, O, HAND } = BOKER["mathelse-6"].v;
// Hylleskilt klassen lager selv: navn, hva det er i, og hva det ikke er i
const varekort = (navn, bilde, i, uten, farge) => fig(300, 214, R(6, 8, 292, 204, "#00000020", 8, 0) + R(0, 0, 292, 204, "#fffaf0", 8, 3) + P("M0 46H292V8Q292 0 284 0H8Q0 0 0 8Z", farge, 3) + TX(146, 31, navn, { s: 20, f: "#fff" }) + inn(bilde, 8, 54, 82, 82) + TX(100, 72, "Inneholder", { s: 14, a: "start", v: 500 }) + TX(100, 94, i, { s: 16, a: "start" }) + R(12, 148, 268, 44, "#e3f1df", 6, 1.8, "#4f8a55") + TX(146, 176, uten, { s: 16, f: "#255a31" }), "Hylleskilt for " + navn, 290);
// Sammendraget: baksiden av en pakke med fem tall på
const femtall = () => { const p = (n, x, y) => C(x, y, 13, "#a81d31", 2) + TX(x, y + 5.5, n, { s: 15, f: "#fff" }), l = (x, y, b, f = "#cfc7b4", h = 8) => R(x, y, b, h, f, 3, 0), t = [["1", "Mest først", "Lista går etter vekt."], ["2", "Uthevet", "De 14 allergenene."], ["3", "Per 100 g", "Bruk det når du sammenligner."], ["4", "Dato", "Best før, eller siste forbruksdag."], ["5", "Avsender", "Hvem vil at du skal tro på dette?"]];
  return fig(640, 292, R(30, 8, 226, 280, "#00000022", 8, 0) + R(24, 2, 226, 280, "#fffaf0", 8, 3) + TX(38, 28, "Ingredienser", { s: 15, a: "start" }) + l(38, 38, 164) + l(38, 52, 40) + R(82, 50, 62, 12, "#1d1a2f", 3, 0) + l(148, 52, 54) + l(38, 66, 120) + TX(38, 104, "Per 100 g", { s: 15, a: "start" }) + R(38, 112, 164, 88, "#fff", 3, 1.6) + seri(4, i => (i ? strek(`M38 ${112 + i * 22}H202`, "#8d8570", 1.2) : "") + l(46, 119 + i * 22, [58, 40, 70, 30][i]) + l(168, 119 + i * 22, 26, "#8d8570")) + TX(38, 226, "Best før 20.03.2027", { s: 14, a: "start", v: 600 }) + TX(38, 262, "Tangvik Mølle AS", { s: 14, a: "start", v: 600 }) + p("1", 226, 36) + p("2", 226, 72) + p("3", 226, 156) + p("4", 226, 221) + p("5", 226, 257) + t.map(([n, a, c], i) => p(n, 300, 30 + i * 57) + TX(324, 27 + i * 57, a, { s: 18, a: "start" }) + TX(324, 49 + i * 57, c, { s: 16, a: "start", v: 500 })).join(""), "Baksiden av en pakke med fem tall. 1: ingrediensene, mest først. 2: allergenene er uthevet. 3: næringsinnhold per 100 gram. 4: dato. 5: avsender.", 600); };
// Konvolutten til Rima
const konvolutt = () => fig(420, 236, R(8, 10, 404, 222, "#00000025", 6, 0) + R(0, 0, 404, 222, "#f3dfb8", 6, 3) + strek("M0 4L202 120L404 4", "#b08a52", 2.6) + strek("M0 220L148 92M404 220L256 92", "#c9a873", 1.6) + C(202, 118, 21, "#b3392d", 2.6) + TX(202, 126, "R", { s: 22, f: "#ffe9d2", serif: true }) + TX(202, 172, "Åpnes lørdag 10. oktober", { ...HAND, s: 24 }) + TX(202, 198, "ikke før!", { ...HAND, s: 20 }), "En lukket konvolutt med rødt segl. Utenpå står det: Åpnes lørdag 10. oktober, ikke før!", 380);
// Immunforsvaret tar feil: vakt som slipper inn, og vakt som slår alarm
const vakter = () => { const vakt = (x, f, sint) => C(x, 58, 22, "#f0cba6", 2.6) + P(`M${x - 25} 50C${x - 22} 24 ${x + 22} 24 ${x + 25} 50Z`, f, 2.4) + P(`M${x - 34} 140C${x - 34} 98 ${x - 20} 84 ${x} 84C${x + 20} 84 ${x + 34} 98 ${x + 34} 140Z`, f, 2.6) + `<circle cx="${x - 8}" cy="58" r="2.6" fill="${S}"/><circle cx="${x + 8}" cy="58" r="2.6" fill="${S}"/>` + (sint ? strek(`M${x - 14} 50L${x - 4} 54M${x + 14} 50L${x + 4} 54M${x - 7} 71Q${x} 65 ${x + 7} 71`, S, 2.2) : strek(`M${x - 7} 67Q${x} 74 ${x + 7} 67`, S, 2.2));
  const bak = (x, y) => C(x, y, 15, "#7bbf5a", 2.2) + seri(8, i => strek(`M${rd(x + 15 * Math.cos(i * .785))} ${rd(y + 15 * Math.sin(i * .785))}L${rd(x + 22 * Math.cos(i * .785))} ${rd(y + 22 * Math.sin(i * .785))}`, "#3f7a2c", 2.6)), pro = (x, y) => C(x, y, 13, "#f6ead0", 2.2) + C(x + 15, y - 8, 9, "#f6ead0", 2.2) + C(x + 14, y + 9, 9, "#f6ead0", 2.2);
  return fig(640, 208, R(0, 0, 310, 208, "#e6f3e2", 10, 0) + R(330, 0, 310, 208, "#fde8df", 10, 0) + TX(155, 24, "Slik det skal være", { s: 17 }) + TX(485, 24, "Allergi", { s: 17 }) + vakt(80, "#3f6fae") + bak(190, 66) + strek("M168 44L212 88M212 44L168 88", "#c62d22", 5) + pro(196, 124) + pil(214, 124, 284, 124, "#2f7a3f", 4) + TX(155, 172, "Bakterier stoppes.\nMelkeprotein slipper inn.", { s: 15.5, v: 500 }) + vakt(410, "#3f6fae", 1) + pro(520, 92) + [[470, 74], [562, 62], [566, 118]].map(([x, y]) => TX(x, y, "!", { s: 34, f: "#c62d22" })).join("") + TX(485, 172, "Vakta tar feil og slår alarm\nmot et vanlig protein.", { s: 15.5, v: 500 }), "To tegninger av en vakt. Til venstre stopper vakta en bakterie og slipper inn et melkeprotein. Til høyre slår vakta alarm mot melkeproteinet.", 620); };
const morgengry = o => F.vare({ navn: "Morgengry", slogan: "müsli med rosiner og frø", bilde: "havregryn", slag: "eske", farge: "#c9782c", vekt: "600 g", ingredienser: [["havregryn", 55], ["rosiner", 15], ["solsikkefrø", 10], ["honning", 9], "tørkede eplebiter", "rapsolje", "hasselnøtter", "salt"], allergener: ["havre", "hasselnøtter"], spor: ["mandler", "melk"], naering: { energi: 1690, fett: 10, mettet: 1.2, karbo: 64, sukker: 18, fiber: 8, protein: 10, salt: 0.2 }, oppbevaring: "Tørt og ikke for varmt", dato: ["Best før", "20.03.2027"], produsent: "Tangvik Mølle AS", ...o });

(BOKER["mathelse-6"].mer = BOKER["mathelse-6"].mer || []).push(() => [
/* ================= 5 DET SOM STÅR PÅ POSEN ================= */
{ navn: "Det som står på posen", laer: ["lese ingrediensliste og næringsinnhold", "lage mat som er trygg for den som har allergi eller cøliaki", "sammenligne varer og finne tall du kan stole på", "kjenne igjen triksene i reklame og butikker"],
  inn: [
    `*Alle som handler hos dere, skal kunne stole på maten.* Slik lød det første kravet i brevet.

– Hva betyr det egentlig? spør Bastian. – At den ikke er råtten?

– At det som står på lappen, er *sant*, sier Rima. – For meg er det forskjellen på en god dag og tre dager med vondt i magen.

Torsdag 24. september er det Rima som bestemmer på kjøkkenet. Hver vare de skal selge, må ha et skilt. Og før de lager skilt, må de lære å lese andres.`,
    { rad: [{ f: varekort("Skoleboller", F.rett("hveteboller"), "hvete, melk, egg", "Uten nøtter", "#a8462b") }, { f: varekort("Frøknekkebrød", F.mat("knekkebrod"), "havre", "Uten hvete, melk og egg", "#2f6b4a") }], t: "De to første skiltene." }
  ],
  del: [
  { navn: "Lista på baksiden", ferd: ["mh6-ingredienser"], km: "KM13629", antall: [1, 1, 2, 2, 1], inn: [
    `Forsiden av en pakke er laget for å *selge*. Baksiden er laget fordi loven krever det. Begge kan være sanne, men de svarer på ulike spørsmål.`,
    { f: morgengry(), stor: true, t: "En tenkt müsli, forfra og bakfra." },
    `### Mest først

Ingrediensene står etter **vekt**. Det det er mest av, står først, og det det er minst av, står sist. Forsiden på Morgengry sier «rosiner og frø». Lista forteller at det er *havre* du kjøper, og at det er mer honning enn eplebiter i pakka.

Når noe er framhevet i navnet eller på bildet, må det stå hvor mange **prosent** det er av det. Prosent gjør du om til gram slik:`,
    { eks: "Hvor mange gram rosiner er det i en pakke Morgengry?", los: ["Pakka veier 600 g. 1 % av det er 600 : 100 = 6 g.", "Det er 15 % rosiner: 15 · 6 g = **90 g**.", "Havregryn: 55 · 6 g = **330 g**. Det er over halve pakka."], navn: "Eksempel: fra prosent til gram" },
    `### Tall for 100 gram

**Næringsinnholdet** gjelder nesten alltid 100 g. Det er smart, for da kan du sammenligne en liten pakke med en stor. Men det er ikke det du spiser. En porsjon müsli er kanskje 40 g. Da får du 40 % av tallene: 0,4 · 18 g = 7,2 g sukker.

### Sukker har mange navn

Glukose, fruktose, sirup, honning, druesukker. Alt dette er sukker. Ord som slutter på **-ose**, er ofte et slags sukker. Noen produsenter bruker tre slag i stedet for ett. Da veier hvert av dem litt, og de havner lenger ned på lista. Se derfor på linja **sukkerarter**. Der er alt lagt sammen, også det som finnes naturlig i melk og frukt.`,
    { feil: "Mange tror at E-nummer betyr at maten er farlig.", rett: "Et E-nummer betyr at stoffet er undersøkt og **godkjent** i Europa. E 300 er vitamin C, som finnes i appelsin. E 330 er sitronsyre. E 100 er det gule i gurkemeie. Du kan gjerne velge mat med få ingredienser, men ikke fordi numrene er giftige." },
    `### Hvor grovt er brødet?

**Brødskalaen** viser hvor stor del av *melet* som er sammalt eller hele korn. Vann, gjær og frø er ikke med i regnestykket.`,
    { f: F.bilde("grovhet", { navn: true }), stor: true, t: "Ett fylt felt er fint brød. Fire er ekstra grovt." },
    { eks: "Hvor grovt er Hjørnebrødet?", los: ["Oppskriften har 500 g sammalt hvetemel og 200 g fint hvetemel. Det er 700 g mel i alt.", "500 : 700 ≈ 0,71, altså **71 %**.", "71 % ligger mellom 51 og 75. Brødet er **grovt**, med tre fylte felt."], navn: "Eksempel: brødskalaen" },
    `Fargen kan lure deg. Sirup og malt gjør fint brød mørkt, og et brød med mye sammalt hvete kan være lyst. Tell feltene, ikke se på skorpa.`,
    { gjor: "**Du trenger:** fem pakker hjemmefra, for eksempel brød, yoghurt, ketsjup, pålegg og frokostblanding, og et ark.\n\n1. *Dekk til baksiden.* Gjett hvilken av dem som har mest sukkerarter per 100 g. Skriv rekkefølgen.\n2. Se på baksidene. Skriv tallene i en tabell.\n3. Let etter sukkernavn i ingredienslista. Hvor mange ulike finner du i hver pakke?\n4. Sett pakkene i riktig rekkefølge. Hva overrasket deg?\n\n**Se etter:** Står det sukkerarter i en vare uten sukker på ingredienslista? Da kommer de fra melk, frukt eller korn.", navn: "Undersøkelse: detektiv i kjøkkenskapet" },
    { snakk: "Forsiden av en pakke har bilde av jordbær. På baksiden står det «jordbær (2 %)». Er det løgn? Hva burde det stått?" },
    `### Et knekkebrød for alle

Nå skal klassen lage noe som Rima også kan spise. Etterpå skal de skrive ingredienslista selv.`,
    O({ tittel: "Frøknekkebrød", porsjoner: 20, enhet: "biter", tid: "1 ½ time", ovn: "150 grader", voksen: "ved ovnen", bilde: F.mat("knekkebrod", { b: 130 }), ting: [[2, "dl", "glutenfrie havregryn (80 g)"], [1.5, "dl", "solsikkefrø (90 g)"], [1, "dl", "linfrø (65 g)"], [1, "dl", "gresskarkjerner (60 g)"], [0.5, "ts", "salt (3 g)"], [2.5, "dl", "vann"]], utstyr: ["bolle", "sleiv", "stekebrett", "to ark bakepapir", "kjevle", "kniv"], steg: ["Rør alt det tørre sammen. Ha i vannet, og la det stå i 15 minutter. Linfrøene blir glatte og binder alt sammen.", "Sett ovnen på 150 grader.", "Ha massen på et bakepapir. Legg det andre arket oppå, og kjevle den tynn, omtrent 3 mm.", "Dra av det øverste papiret. Skjær riller, så det blir 20 biter.", "Stek midt i ovnen i 60–70 minutter. Åpne døra på gløtt et par ganger, så dampen slipper ut.", "Avkjøl på rist, og brekk i bitene."], tips: "Bare havre som er merket glutenfri, er trygg ved cøliaki. Vanlig havre har ofte fått korn av hvete eller bygg i seg på åkeren eller i mølla." }),
    `**Er det seigt når det er kaldt?** Da er det fortsatt vann i det. Stek i ti minutter til. **Brent i kantene?** Det var tynnere der. Fordel massen med kjevlet, og ikke med skjea.

Vannet damper bort, så vi regner bare med det tørre: 80 + 90 + 65 + 60 + 3 ≈ 300 g. Da er 90 g solsikkefrø 30 %. Lista blir slik:

> **Ingredienser:** solsikkefrø (30 %), **havre**gryn (glutenfrie), linfrø, gresskarkjerner, salt.

Havre står på lista over allergener, og derfor er ordet framhevet, selv om den er glutenfri.`
  ], oppg: [
    { grad: 1, sp: "Se på baksiden av Morgengry. a) Hva er det mest av? b) Er det mest rosiner eller honning? c) Hvilke to allergener er i müslien?", svar: "a) havregryn b) rosiner (15 % mot 9 %) c) havre og hasselnøtter" },
    { grad: 3, sp: "Et brød er bakt av 300 g sammalt rug, 100 g sammalt hvete og 400 g fint hvetemel. Hvor mange prosent grovt er det, og hvor mange felt fylles?", linjer: 2, svar: "400 av 800 g er sammalt: 50 %. Det ligger mellom 26 og 50, altså to fylte felt." },
    { grad: 4, sp: "Skriv ingredienslista til Scones på en halvtime (delkapittel 1C) i riktig rekkefølge. 1 dl hvetemel veier 60 g, 1 dl kefir 100 g, og 1 ts bakepulver 5 g. Sett strek under allergenene, slik fet skrift gjør på en pakke.", linjer: 4, svar: "Kefir 400 g, hvetemel 360 g, smør 50 g, bakepulver 15 g, salt 3 g. Lista: **kefir** (melk), **hvetemel**, **smør** (melk), bakepulver, salt. Det som er uthevet her, skal ha strek under." },
    { grad: 5, sp: "En frokostblanding har «havremel, sukker, glukosesirup, honning, sjokolade» på lista. Forsiden sier «Laget av havre». a) Hvorfor kan det likevel være mer sukker enn havre? b) Hvor på pakka finner du svaret?", linjer: 4, svar: "a) Sukkeret er delt på flere navn. Hver for seg veier de mindre enn havren, men sukker, glukosesirup og honning kan til sammen veie mer. b) På linja «sukkerarter» i næringsinnholdet." }
  ] },
  { navn: "Når kroppen tar feil", ferd: ["mh6-allergi"], km: "KM13629 KM13633", antall: [1, 2, 1, 1, 1], inn: [
    `Bastian klipper opp en ny pose hvetemel. Det ryker litt. Rima har alt tatt jakka og gått ut på trappa. Hun kommer ikke inn igjen før melet er vasket bort. Hun vil ikke ha støvet på leppene eller i maten sin.

Denne gangen blir hun borte lenge. Når hun kommer tilbake, er hun stille.

– Det er to som går ut hver gang vi åpner melposen, sier hun lavt til Márjá. – Jeg, og Tolle.

### Vakta som tar feil

Kroppen har et **immunforsvar** som passer på deg. Det kjenner igjen virus og bakterier og slår dem ned. Som regel vet det også at mat er ufarlig. Men hos noen tar det feil.`,
    { f: vakter(), stor: true },
    `Ved **matallergi** tror immunforsvaret at et protein i maten er farlig. Selv en smule kan være nok til å slå alarm: kløe, utslett, oppkast eller, i verste fall, pusteproblemer. Vanja har det slik med melk. Hun må unngå den **helt**.

Immunforsvaret kan ta feil av mer enn mat. Pollen fra bjørk, hår fra katter og støv av mange slag er også fullt av proteiner. Dem *spiser* vi ikke. Vi *puster* dem inn.

### To andre ting som ofte blandes med allergi

**Laktoseintoleranse** er ikke allergi. Melk har et sukker som heter laktose. Noen har for lite av stoffet som deler det opp, og får luft og vondt i magen. Litt melk går ofte bra.

**Cøliaki** er en sykdom der **gluten** får kroppen til å skade sin egen tarm. Gluten finnes i hvete, rug, bygg og spelt. Én til to av hundre har cøliaki. Rima har det, og må spise glutenfritt hele livet. En smule gjør skade, selv om hun ikke merker det med en gang.`,
    { tab: [["", "Allergi mot melk", "Laktoseintoleranse", "Cøliaki"], ["Hva reagerer på hva?", "immunforsvaret på protein", "tarmen på melkesukker", "kroppen på gluten"], ["Går litt bra?", "nei", "ofte ja", "nei"], ["Laktosefri melk?", "**nei**", "ja", "ja"], ["Vanlig brød?", "ja, uten melk", "ja", "**nei**"]], t: "Tre ulike ting." },
    { feil: "Mange tror at laktosefri melk er trygg for den som er allergisk mot melk.", rett: "Bare melke*sukkeret* er delt opp. **Proteinene** er der fortsatt, og det er dem Vanja reagerer på. Hun bruker havredrikk eller soyadrikk." },
    `### Fjorten som alltid skal nevnes

Loven sier at **14 allergener** alltid skal stå på pakka og være framhevet, for eksempel med fet skrift. På kafeer og i bakerier skal kunden få vite det samme, skriftlig.`,
    { f: F.bilde("allergener", { navn: true }), stor: true },
    { tab: [["Det står", "Det er"], ["smør, fløte, kasein, myse", "melk"], ["semule, couscous, malt", "gluten"], ["majones", "egg"], ["tahini, halva", "sesam"], ["soyasaus", "soya og ofte hvete"], ["marsipan", "mandler (nøtter)"]], t: "Allergener under andre navn." },
    `«Kan inneholde **spor av** nøtter» betyr at litt kan ha kommet med på fabrikken. Da må den som er allergisk, la være. Og les lista *hver gang*. Oppskrifter forandrer seg.

### Slik blir maten trygg`,
    { regel: "1. **Spør** den det gjelder. Hen vet mest.\n2. **Les** alle listene.\n3. Lag den trygge maten **først**, med ren benk og rene hender.\n4. Bruk **eget** utstyr: fjøl, kniv, bolle og øse.\n5. **Dekk til og merk** maten. Sett den øverst i kjøleskapet.\n6. Server den med **egen skje**, og la den det gjelder, forsyne seg først.", navn: "Seks steg" },
    { regel: "Hoven tunge, trang hals, tung pust, eller svimmel og slapp etter mat? Rop på en voksen, og **ring 113 med en gang**. Har personen en adrenalinpenn, skal den settes på **utsiden av låret**. Bli hos den som er syk.", navn: "Når det haster" },
    { gjor: "**Du trenger:** 1 ts natron, 1 ts bakepulver, 1 ss eddik, vann og tre glass på et fat.\n\n1. Ha ½ ts natron i glass A og B, og ½ ts bakepulver i glass C.\n2. Hell 1 ss kaldt vann i A. Hva skjer?\n3. Hell 1 ss eddik i B, og 1 ss kaldt vann i C.\n4. Sett C i en skål med varmt vann fra springen. Hva skjer nå?\n\n**Hvorfor?** Natron er basisk og trenger noe *surt* for å lage gass. Bakepulver har natron og et surt pulver i seg allerede. Derfor holder det med vann, og varme gjør at det går fortere.", navn: "Forsøk: tre glass som bruser" },
    `Gassen heter **karbondioksid**. Det er den som hever kaka under, uten gjær og uten egg: natron i det tørre, eddik i det våte. Den samme gassen løftet sconesene i kapittel 1. Venter du med å steke, forsvinner boblene, og kaka blir flat.

### Kake til alle

Den beste måten å ta hensyn på er ofte å lage noe *alle* kan spise. Kaka under har ikke egg, melk eller nøtter. Kaker som denne ble bakt i USA i 1930-årene, da mange ikke hadde råd til egg og smør.`,
    O({ tittel: "Sjokoladekake uten egg, melk og nøtter", porsjoner: 16, enhet: "biter", tid: "50 min", ovn: "175 grader", voksen: "ved ovnen", bilde: F.mat("sjokolade", { b: 130 }), ting: [[3, "dl", "hvetemel"], [2, "dl", "sukker"], [0.75, "dl", "kakao"], [1, "ts", "natron"], [0.5, "ts", "salt"], [1, "dl", "rapsolje"], [1, "ss", "eddik (7 %)"], [2.5, "dl", "kaldt vann"], "Glasur", [2, "dl", "melis"], [1, "ss", "kakao"], [1.5, "ss", "varmt vann"]], utstyr: ["bolle", "visp", "desilitermål", "form på 20 x 20 cm", "bakepapir", "trepinne"], steg: ["Sett ovnen på 175 grader. Legg bakepapir i forma.", "Visp alt det tørre sammen, til det ikke er noen klumper.", "Hell i olje, eddik og vann. Rør til røra er jevn, og ikke lenger. Se på boblene!", "Hell røra i forma **med en gang**, og sett den midt i ovnen.", "Stek i 30–35 minutter. Stikk en trepinne i midten. Den skal være tørr når du drar den ut.", "Avkjøl. Rør glasuren glatt, og smør den over."], tips: "Uten gluten: Bruk en glutenfri melblanding, eget utstyr og glutenfritt bakepulver eller rent natron. Les på kakaopakka. Noen har spor av melk eller nøtter." }),
    `Når Rima går hjem, stopper hun på trappa. Tolle sitter i bilen med vinduet nede.

– Var det mye mel i dag? spør han.

– Ganske, sier Rima. Hun ser på ham litt lenger enn hun pleier.

Hjemme tar hun fram et ark. Hun skriver tre ord og ett navn, bretter arket og legger det i en konvolutt.`,
    { f: konvolutt(), t: "Rima lar ingen se." },
    { tenk: "Hva tror du det står på arket? Skriv din egen gjetning, og hvilke spor du bygger på. Ikke se etter svaret nå.", linjer: 5, svar: "Her finnes det ikke noe fasitsvar før åpningsdagen. En god gjetning passer med *alle* sporene: tallene i kassaboka, bildene, notatboka og det Rima har sett." }
  ], oppg: [
    { grad: 1, sp: "Hvem kan spise vanlig, laktosefri yoghurt? a) en som er laktoseintolerant b) en som er allergisk mot melk c) en som har cøliaki", svar: "a) ja b) nei c) ja (naturell yoghurt er glutenfri, men les på pakka)" },
    { grad: 3, sp: "Vanja, som er allergisk mot melk, får lapskaus hos en venn. Den er kokt på kjøtt, poteter og grønnsaker. Til slutt rørte faren inn «en liten klatt smør». Kan hun spise den? Hva kunne de gjort i stedet?", linjer: 2, svar: "Nei. Smør er melk, og litt er nok. De kunne latt være å ha i smøret, brukt margarin uten melk, eller tatt opp en porsjon til henne først." },
    { grad: 4, sp: "Lag et hylleskilt til Hjørnesuppa eller en annen rett i boka: navn, hva den inneholder av de 14 allergenene, og hva den er uten.", linjer: 4, svar: "Skiltet skal bygge på *alle* ingrediensene, også buljong og pynt. For eksempel Frøknekkebrød: inneholder havre. Uten hvete, melk, egg og nøtter. Er dere usikre på noe, må det stå." },
    { grad: 5, sp: "Klassen vil servere vafler til alle, også til Rima (cøliaki) og Vanja (melkeallergi). Det finnes to vaffeljern. Skriv en plan i riktig rekkefølge.", linjer: 7, svar: "For eksempel: Les alle listene. Lag først en røre med glutenfritt mel og havredrikk uten gluten eller soyadrikk, og margarin uten melk. Da passer den for begge. Bruk rene, egne boller. Stek den i et jern som er helt rent og bare brukes til dette. Dekk til og merk. Åpne hvetemelet og lag den vanlige røra etterpå, lengst mulig unna, og bruk det andre jernet. Egne fat og skjeer." }
  ] },
  { navn: "Samme hylle, to pakker", ferd: ["mh6-sammenligne"], km: "KM13630", antall: [1, 1, 2, 1, 2], inn: [
    `Yosef har fått en liste over det som skal kjøpes inn. Den er kort og umulig: *Mel. Fiskepinner til lunsj. Yoghurt.* Hvilket mel? Hvilke fiskepinner?

I nettbutikken er det 23 slags yoghurt.

### Fire regler for en rettferdig duell

**1. Samme slag.** Sammenlign yoghurt med yoghurt og ikke med is.

**2. Per 100 gram.** Noen skriver tall for en liten porsjon, og da ser tallene små ut. «4 g sukker per porsjon» høres lite ut. Er porsjonen på 20 g, er det 20 g sukker per 100 g.

**3. Kiloprisen.** Den gjør en liten og en stor pakke like.

**4. Bestem hva du leter etter først.** Mest fiber? Lavest pris? Noe Vanja kan spise? Det finnes ikke *én* beste vare. Det finnes en som passer best til det du trenger.`,
    { tab: [["Per 100 g", "Havfryd", "Sprøtind", "Skolepinnen"], ["Fisk", "65 %", "52 %", "58 %"], ["Salt", "0,9 g", "1,1 g", "0,7 g"], ["Fiber", "1,2 g", "1,0 g", "3,1 g"], ["Pris per kg", "110 kr", "64 kr", "89 kr"], ["Hvete / melk", "ja / nei", "ja / ja", "ja / nei"]], t: "Fiskepinneduellen. Alle merkene er tenkte." },
    { eks: "Hvilken pakke gir mest *fisk* for pengene?", los: ["Havfryd: 1 kg har 650 g fisk. 110 : 0,65 = 169 kr for et kilo fisk.", "Sprøtind: 1 kg har 520 g fisk. 64 : 0,52 = 123 kr.", "Skolepinnen: 89 : 0,58 = 153 kr.", "Sprøtind er billigst også når vi bare regner fisken. Men den har melk i seg, så Vanja kan ikke spise den. Da faller valget på **Skolepinnen**, som er billigere enn Havfryd og har mest fiber og minst salt.", "Alle tre har hvete, så Rima må få noe annet."], navn: "Eksempel: duellen avgjøres" },
    `### Hvor finner du tallene?

- **Matvaretabellen** fra Mattilsynet har næringsinnholdet i over 2000 matvarer. Den er gratis og åpen for alle.
- **Kostholdsplanleggeren** fra Helsedirektoratet og Mattilsynet regner ut hele måltider.
- **Nettbutikker og produsenter** viser ingredienser, næringsinnhold og pris.

### Hvem står bak?

Før du stoler på en side, spør du: *Vil de fortelle meg noe, eller selge meg noe?* De øverste treffene i et søk er ofte annonser. En blogg kan leve av å anbefale varer. En KI-robot svarer pent og kan likevel ta feil. Finn derfor det samme tallet på **to steder** som ikke har skrevet av hverandre.`,
    { tab: [["Hvem", "Vil ofte", "Bruk den til"], ["Mattilsynet, Helsedirektoratet", "informere", "fakta om mat"], ["produsenten", "selge sin vare", "ingredienser og tall"], ["nettbutikken", "selge", "pris og utvalg"], ["en influenser", "bli sett, og ofte tjene penger", "idéer, ikke fakta"]], t: "Samme matvare, ulike avsendere." },
    { rad: [{ f: F.merke("nokkelhull", { b: 130 }), t: "**Nøkkelhullet:** blant de sunnere *i sin gruppe*." }, { f: F.merke("okologisk", { b: 130 }), t: "**Økologisk:** sier hvordan maten er *dyrket*." }] },
    { feil: "Mange tror at alt med nøkkelhull eller økologisk merke er noe du bør spise mye av.", rett: "En pizza med nøkkelhull har mindre salt og mettet fett enn mange andre *pizzaer*, men den er ikke en salat. En økologisk kjeks er fortsatt en kjeks. Merket svarer på ett spørsmål. Du må vite hvilket." },
    { gjor: "**Du trenger:** to varer av samme slag, for eksempel to slags knekkebrød. Bruk pakkene eller en nettbutikk.\n\n1. Skriv ned hva *du* leter etter, før du ser på tallene.\n2. Lag en tabell med minst fire rader: pris per kilo og tre tall per 100 g.\n3. Finn ett av tallene et sted til. Stemmer det?\n4. Smak på begge i en blindtest.\n5. Skriv konklusjonen i én setning: «Jeg velger … fordi …»", navn: "Undersøkelse: din egen produktduell" },
    `### Tre beger yoghurt

På lista til Yosef sto det også *yoghurt*. Den skal brukes i dypp og til frokost i vinduet.`,
    { tab: [["Per 100 g", "Naturell", "Jordbær", "Skyr"], ["Sukkerarter", "4 g", "11 g", "4 g"], ["Protein", "4 g", "3,5 g", "11 g"], ["Pris per kg", "30 kr", "48 kr", "62 kr"]], t: "Tenkte varer, men tallene ligner ofte på dette." },
    `Det er ikke sukker på ingredienslista til den naturelle yoghurten. De 4 grammene er **melkesukker**, som er der fra før. I jordbæryoghurten er det 11 − 4 = 7 g mer, og det kommer fra sukker og bær. Klassen kjøper naturell og rører inn egne bær.

### Eller lage dem selv

Hva skjer hvis klassen stiller med sin egen vare i duellen?`,
    O({ tittel: "Klassens egne fiskepinner", porsjoner: 4, tid: "40 min", ovn: "220 grader", voksen: "med kniven og ved ovnen", bilde: F.mat("fisk", { b: 130 }), ting: [[500, "g", "torsk eller sei uten bein"], [0.5, "ts", "salt"], [1, "dl", "hvetemel"], [2, "", "egg"], [3, "dl", "rasp (gjerne fra kapittel 2)"], [2, "ss", "rapsolje"]], utstyr: ["skjærefjøl til fisk", "kniv", "tre dype tallerkener", "gaffel", "stekebrett", "bakepapir"], steg: ["Sett ovnen på 220 grader. Pensle bakepapiret med litt olje.", "Tørk fisken med kjøkkenpapir. Skjær den i staver på 2 x 8 cm. Salt dem.", "Ha mel i den første tallerkenen, sammenvispet egg i den andre og rasp i den tredje.", "Bruk én hånd til det tørre og én til det våte. Vend hver bit i mel, så i egg, så i rasp.", "Legg bitene på brettet. Drypp resten av oljen over. Vask hender, fjøl og benk.", "Stek i 12–15 minutter. Snu dem etter halve tida."], tips: "Uten gluten: maismel og knuste glutenfrie cornflakes. Uten egg: tykk plantedrikk rørt med 1 ss mel. Server med råkost og poteter." }),
    `**Faller raspen av?** Da var fisken våt, eller du hoppet over melet. Melet er limet som egget fester seg i. **Myke pinner?** De lå for tett, så dampen ble fanget.`
  ], oppg: [
    { grad: 1, sp: "Hvilken fiskepinne i tabellen har a) mest fisk? b) minst salt? c) lavest kilopris?", svar: "a) Havfryd b) Skolepinnen c) Sprøtind" },
    { grad: 2, sp: "«Bare 3 g sukker per porsjon!» En porsjon er 25 g. Hvor mye sukker er det per 100 g?", svar: "100 : 25 = 4. 4 · 3 g = 12 g sukker per 100 g." },
    { grad: 4, sp: "Regn ut omtrent hvor mange prosent fisk det er i klassens egne fiskepinner. Fisken veier 500 g. Regn med at 40 g mel, 60 g egg, 80 g rasp og 20 g olje blir sittende på.", linjer: 3, svar: "500 + 40 + 60 + 80 + 20 = 700 g. 500 : 700 ≈ 0,71, altså omtrent 71 %. Det er mer enn i alle de tre kjøpte." },
    { grad: 5, sp: "Du søker på «er havregryn sunt». De tre øverste treffene er en annonse for frokostblanding, en blogg og Helsedirektoratet. Hva bruker du hver av dem til? Skriv hvordan du ville funnet et svar du kan stole på.", linjer: 5, svar: "Annonsen vil selge og er ikke en kilde til om noe er sunt. Bloggen kan gi oppskrifter og idéer, men du må sjekke påstandene. Helsedirektoratet er laget for å informere. Et godt svar finner det samme hos minst to uavhengige kilder, for eksempel Helsedirektoratet og Matvaretabellen." }
  ] },
  { navn: "Prisen slutter på 9", ferd: ["mh6-triks"], km: "KM13630", antall: [1, 1, 2, 1, 1], inn: [
    `Vanja har laget plakaten til åpningsdagen. Hun er fornøyd. Ganske lenge.`,
    { f: F.reklame({ slagord: "Verdens beste bolle!", vare: "brod", merke: "6B", pris: 19, farge: "#c9482f", slag: "plakat", triks: ["slagord", "hast", "kjent", "pris"], vis: true, b: 330 }), t: "Vanjas første forslag, etter at klassen har satt tall på triksene." },
    `– Hvem har kåret den til verdens beste? spør Rima.

– Og boller koster 15, ikke 19, sier Yosef.

– Hvem er det på bildet? spør Bastian. – Hen har jo ikke smakt på dem.

Vanja sukker. Men hun er god på reklame, og derfor er hun også den som ser triksene først.

### Verktøykassa til reklamefolk

- **Hast:** «Bare i dag!» Du skal ikke rekke å tenke.
- **Kjente fjes:** En fotballspiller får betalt for å smile til en yoghurt. Det gjør hen ikke til ekspert.
- **Pris:** 19 kroner føles mye billigere enn 20, men det skiller bare én krone.
- **Store ord:** «Naturlig», «deilig», «best». De kan ikke måles, så de lover ingenting.
- **Gratis:** «Kjøp 3, betal for 2» er bare billig hvis du bruker alle tre.
- **Følelser:** Vennegjengen på bildet har det gøy. Drikken har ikke noe med det å gjøre.`,
    `Før de begynner, bestemmer de hvem de vil nå: **målgruppa**. En yoghurt med tegneserie på er laget for barn. Den samme yoghurten i en svart boks er laget for voksne som trener.

### Butikken er også reklame

Legg merke til hvor varene står neste gang du handler. Ingenting er tilfeldig.`,
    { f: F.bilde("butikken", { navn: true }), stor: true, t: "Det butikken tjener mest på, står ofte i øyehøyde. Det billigste står ofte nederst." },
    { tab: [["Sted", "Hvorfor akkurat der?"], ["øyehøyde", "Der ser vi først."], ["lave hyller", "Billige varer du må bøye deg etter."], ["endehylla", "Ser ut som tilbud. Sjekk lappen."], ["ved kassa", "Du venter og kjeder deg."], ["frukt ved inngangen", "Friske farger gir godt humør."], ["melken innerst", "Du må gå forbi alt det andre."]] },
    `Et kjøp du ikke hadde planlagt, heter **impulskjøp**. Det beste mottrekket er en handleliste og en mett mage.`,
    `### Når reklamen ikke ligner reklame

Kusina til Vanja har 4000 følgere. Hun vil gjerne filme bakeriet og si at bollene er best i byen, hvis hun får ti skoleboller gratis.

– Det er lov, sier Frøydis, – hvis alle ser at det er reklame.

Får noen **penger eller gratis varer** for å vise fram noe, er det reklame. Da skal det stå «reklame» eller «annonse» tydelig, helt i starten. **Skjult reklame er forbudt.**`,
    { f: F.reklame({ slagord: "Beste bollene i byen!", vare: "brod", merke: "nora_i_tangvik", slag: "post", farge: "#2f7fb5", b: 215 }), side: true, t: "Merket som reklame. Lov." },
    { regel: "**Hvem** har laget dette? Hva vil de at jeg skal **gjøre**? Hva **forteller de ikke**?", navn: "Tre spørsmål til all reklame" },
    `### Lover som passer på deg

- Reklame for usunn mat og drikke skal ikke rettes mot noen **under 18 år** (fra oktober 2025).
- Reklame kan ikke be barn om å kjøpe, eller om å mase på de voksne.
- Butikker kan ikke selge **energidrikk** til noen under 16 år (fra januar 2026).
- Ingen har lov til å påstå at mat **kurerer sykdom**.`,
    { gjor: "**Du trenger:** to slags juice, en dyr og en billig, og to like glass merket A og B. Sjekk allergi.\n\n1. En voksen heller opp uten at noen ser på.\n2. Smak. Gi poeng fra 1 til 5, og gjett hvilken som er dyrest.\n3. Se på pakkene, og smak en gang til.\n4. Forandret poengene seg?\n\n**Se etter:** Smakte dere på juicen eller på pakka?", navn: "Forsøk: blindtest" },
    `### Lukt er reklame

Et bakeri trenger nesten ikke plakat. Når døra står åpen, gjør nesa jobben. Vafler virker enda bedre, for lukten av smør og kardemomme bærer langt.`,
    O({ tittel: "Vafler som lokker", porsjoner: 8, enhet: "plater", tid: "50 min", voksen: "ved vaffeljernet", bilde: F.rett("vafler"), ting: [[4, "dl", "hvetemel"], [1, "dl", "sukker"], [1, "ts", "bakepulver"], [1, "ts", "kardemomme"], [4, "dl", "melk"], [3, "", "egg"], [100, "g", "smør"]], utstyr: ["bolle", "visp", "liten kjele", "øse", "vaffeljern", "rist"], steg: ["Smelt smøret, og la det kjølne litt.", "Bland alt det tørre. Visp inn melken litt etter litt, så det ikke blir klumper.", "Visp inn eggene og til slutt smøret. La røra svelle i 20–30 minutter.", "Varm vaffeljernet. Smør det med litt smør før den første vaffelen.", "Hell i ½–1 dl røre. Stek til det nesten ikke damper lenger, i 2–4 minutter.", "Legg vaflene på **rist**, ikke i bunke, så holder de seg sprø."], tips: "Yosef står ved den åpne døra med klokke: Etter fire minutter kom den første og spurte hva det kostet. Uten melk: havredrikk og margarin uten melk." }),
    `Vanja lager plakaten på nytt. Den er ærlig, og den er mye bedre.`,
    { f: fig(520, 300, R(0, 0, 520, 300, "#fff6df", 10, 4) + R(14, 14, 492, 272, "none", 6, 2, "#c9482f") + inn(F.rett("hveteboller"), 30, 96, 190, 160) + TX(260, 62, "Hjørnebakeriet åpner igjen", { s: 29, serif: true, f: "#8a2f1c" }) + TX(236, 116, "Lørdag 10. oktober kl. 10–15", { s: 19.5, a: "start" }) + TX(236, 150, "Skoleboller, 15 kr. Bakt på fredag.", { s: 16.5, a: "start", v: 500 }) + TX(236, 178, "Vi har også mat uten gluten og melk.", { s: 16.5, a: "start", v: 500 }) + TX(236, 206, "Alle varer har innholdet på skiltet.", { s: 16.5, a: "start", v: 500 }) + TX(236, 246, "Smak, og si hva du synes!", { s: 16.5, a: "start" }) + TX(490, 274, "Laget av 6B", { s: 13.5, a: "end", v: 500 }), "Den nye plakaten: Hjørnebakeriet åpner igjen lørdag 10. oktober klokka 10 til 15. Skoleboller 15 kroner. Vi har også mat uten gluten og melk. Alle varer har innholdet på skiltet.", 500), t: "Alt på plakaten kan sjekkes." }
  ], oppg: [
    { grad: 1, sp: "Hvilket triks er brukt? a) «Kun 3 igjen!» b) 99 kr c) En kjent skiløper spiser frokostblandingen.", svar: "a) hast b) pris som slutter på 9 c) kjent person" },
    { grad: 3, sp: "Finn tre ting på Vanjas nye plakat som kan sjekkes, og som ikke kunne sjekkes på den første.", linjer: 3, svar: "For eksempel: prisen (15 kr), åpningstida, at det finnes varer uten gluten og melk, og at innholdet står på skiltet. «Verdens beste» kan ingen sjekke." },
    { grad: 4, sp: "En pakke brus med 6 bokser koster 72 kr. Tilbudet er «Kjøp 2 pakker, betal 119 kr». a) Hva koster én boks uten og med tilbudet? b) Når er tilbudet et dårlig kjøp?", linjer: 3, svar: "a) 72 : 6 = 12 kr, og 119 : 12 ≈ 9,90 kr. b) Når du bare trengte én pakke eller ingen. Da bruker du 47 kr mer, eller 119 kr mer, enn du hadde tenkt." },
    { grad: 5, sp: "Lag to annonser for den samme gulroten: en som bruker minst tre triks, og en som er helt ærlig. La noen velge. Hvilken virket best, og hvorfor?", linjer: 7, svar: "Den første bør ha tydelige triks, for eksempel hast, store ord og kjent person. Den andre skal bare ha påstander som kan sjekkes, som pris, vekt, dyrkingssted og smak. En god begrunnelse sier hva i annonsen som påvirket valget." }
  ] }
  ],
  sam: ["Ingrediensene står etter **vekt**, med mest først. Næringsinnholdet gjelder **100 g**.", "**Brødskalaen** viser hvor stor del av melet som er sammalt. Fargen sier lite.", "**Allergi:** Immunforsvaret reagerer på et protein, og litt er nok. **Laktoseintoleranse:** Tarmen strever med melkesukker. **Cøliaki:** Gluten skader tarmen.", "**14 allergener** skal alltid stå framhevet. Lag den trygge maten først, med eget utstyr.", "Pusteproblemer etter mat: **ring 113**. Adrenalinpennen settes på utsiden av låret.", "Sammenlign samme slag, per 100 g og per kilo. Sjekk hvem som står bak tallene.", "Reklame bruker hast, kjente fjes, pris og følelser. Skjult reklame er forbudt."], samf: femtall() }
]);
}
