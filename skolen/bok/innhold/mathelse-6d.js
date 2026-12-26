/* Mat og helse 6, kapittel 4 «Skuffen under disken» (torsdag 17. september 2026). Rammen, folkene, datoene og sporene står øverst i mathelse-6.js.
   Spor: bakeren prøvde tran, C-vitamin og jern uten at noe hjalp, men var frisk i ferien. Boka sier ikke hva det betyr før i 7B.
   C-vitamin per 100 g: rød paprika 126, kiwi 91, appelsin 54 mg. Jern per 100 g: havregryn 4,1, kokte linser 2,4, leverpostei 6,7 mg (Matvaretabellen, som i øvingsdelen). */
{
const { S, P, C, E, R, G, TX, strek, pil, fig, inn, seri, flate, ovnsbok, rad, O, HAND } = BOKER["mathelse-6"].v;
// Skuffen sett ovenfra: tre glass og ei notatbok
const skuffen = () => fig(640, 250, R(0, 0, 640, 250, "#8a5a34", 10, 3) + flate(18, 18, 604, 196, ["#c99a63", "#b98450"], 4) + R(18, 18, 604, 196, "none", 4, 3) + strek("M18 80H622M18 146H622", "#a87643", 1.6) + R(270, 222, 100, 18, "#d8b04a", 8, 2.4)
  + [[90, "#2f6b4a", "TRAN", 34], [196, "#c06a1c", "C-VIT.", 30], [294, "#7a2f3a", "JERN", 30]].map(([x, f, t, b], i) => G(x, 122, 1, R(-b, -52, b * 2, 118, f, 10, 2.8) + R(-b * .62, -78, b * 1.24, 28, "#e8e2d2", 4, 2.6) + R(-b + 2, -22, b * 2 - 4, 46, "#fff8e6", 2, 2) + TX(0, 8, t, { s: i === 1 ? 16.5 : 18 }), [-3, 2, -1][i])).join("")
  + G(480, 116, 1, R(-88, -76, 176, 152, "#00000030", 4, 0) + R(-94, -82, 176, 152, "#35436b", 4, 3) + R(-70, -54, 128, 52, "#f7efd9", 2, 2) + TX(-6, -32, "Det jeg har", { ...HAND, s: 19 }) + TX(-6, -12, "prøvd, 1996", { ...HAND, s: 19 }) + strek("M-80 -82V70", "#222c48", 2), 5), "En skuff sett ovenfra. I den ligger tre tomme glass, merket tran, C-vitamin og jern, og ei blå notatbok.", 560);
// Seks par sjøfolk i forsøket fra 1747: to og to fikk hver sin ting
const seksPar = () => { const l = [["eplesider", "#e3b04b"], ["svovelsyre", "#b9c4cf"], ["eddik", "#d9a58a"], ["sjøvann", "#8fc3de"], ["appelsin og\nsitron", "#f0943a"], ["krydder-\npasta", "#a98a63"]], mann = (x, f) => C(x, 30, 11, "#f0cba6", 2) + P(`M${x - 15} 76C${x - 15} 48 ${x - 8} 43 ${x} 43C${x + 8} 43 ${x + 15} 48 ${x + 15} 76Z`, f, 2) + strek(`M${x - 14} 58H${x + 14}M${x - 15} 67H${x + 15}`, "#ffffff", 2.4) + P(`M${x - 11} 25Q${x} 12 ${x + 11} 25Z`, "#2f4a7a", 1.8);
  return fig(660, 152, R(0, 0, 660, 152, "#e7f1f6", 10, 0) + l.map(([t, f], i) => { const x = 56 + i * 109.6; return mann(x - 17, i === 4 ? "#3f8f5a" : "#6b7a94") + mann(x + 17, i === 4 ? "#3f8f5a" : "#6b7a94") + R(x - 48, 88, 96, 54, f, 8, 2) + TX(x, t.includes("\n") ? 111 : 120, t, { s: 14.5 }); }).join(""), "Tolv sjømenn i seks par. Hvert par fikk hver sin behandling: eplesider, svovelsyre, eddik, sjøvann, appelsin og sitron, eller krydderpasta.", 660); };
// Jern og oksygen: rød blodcelle som frakter oksygen fra lunge til muskel
const blodvei = () => fig(620, 150, R(0, 0, 620, 150, "#fdeeea", 10, 0) + R(16, 34, 118, 74, "#f4b6b0", 14, 2.6) + TX(75, 77, "lungene", { s: 18 }) + R(486, 34, 118, 74, "#c96a5e", 14, 2.6) + TX(545, 77, "musklene", { s: 18, f: "#fff" }) + P("M134 44H486V98H134Z", "#f7d2cc", 2.4)
  + [180, 270, 360, 450].map(x => E(x, 71, 27, 19, "#c93a34", 2.4) + E(x, 71, 12, 7, "#a82620", 0) + C(x - 13, 58, 6.5, "#dff2ff", 1.8, "#2f6fb5") + C(x + 13, 58, 6.5, "#dff2ff", 1.8, "#2f6fb5")).join("") + pil(200, 122, 440, 122, "#7a1f1a", 3) + TX(320, 142, "røde blodceller med oksygen", { s: 15.5, v: 500 }) + TX(320, 26, "Jernet holder fast på oksygenet", { s: 16 }), "Røde blodceller går fra lungene til musklene og bærer oksygen med seg.", 600);

(BOKER["mathelse-6"].mer = BOKER["mathelse-6"].mer || []).push(() => [
/* ================= 4 SKUFFEN UNDER DISKEN ================= */
{ navn: "Skuffen under disken", laer: ["hva vitaminene A, C, D, folat og B12 gjør", "hvorfor vi trenger jern, kalsium og jod", "hvilken mat som gir oss vitaminer og mineraler", "lage middager der næringsstoffene hjelper hverandre"],
  inn: [
    `Den nederste skuffen har stått fast siden de kom. Bastian har prøvd å dra. Vanja har prøvd å sparke. Torsdag 17. september gnir Márjá litt grønnsåpe på skinnene, og skuffen glir ut som ingenting.

Inni ligger tre tomme glass og ei blå notatbok.`,
    { f: skuffen(), stor: true },
    { f: ovnsbok("Det jeg har prøvd, 1996", ["2. januar: Tran hver dag. Merker ingenting.", "1. mars: C-vitamin også. Ingen forskjell.", "1. april: Jern også. Ingen forskjell.", "8. juli: Ferie hos søster. Tok ingenting.", "28. juli: Tre fine uker. Løp til båten!", "29. juli: På jobb kl. 4. Kl. 6 var alt som før."], { bok: "Blå bok, side 3", b: 620 }), stor: true },
    `– Han *prøvde* seg fram, sier Yosef. – Én ting om gangen. Akkurat som vi gjør med hummus.

– Men hva var galt med ham? spør Bastian.

Det står det ingenting om. Rima blar til siste side. Hun leser lista en gang til, helt sakte, og begynner på de tre glassene.`,
    { tenk: "Hva kan du slutte av det han skrev i juli? Hva kan du *ikke* vite sikkert?", linjer: 3, svar: "Han var bra i ferien, selv om han ikke tok noe. Etter to timer på jobb var det ille igjen. Da er det lite trolig at han manglet vitaminer, og mer trolig at noe på jobben gjorde ham syk. Hva det var, kan vi ikke vite sikkert ennå." }
  ],
  del: [
  { navn: "Bokstavene i maten", ferd: ["mh6-vitaminer"], km: "KM13628", antall: [1, 2, 2, 1, 1], inn: [
    { les: "Tolv sjømenn", tekst: "I 1747 var James Lind skipslege på *HMS Salisbury*. Etter to måneder på havet hadde mange av mannskapet **skjørbuk**. Tannkjøttet blødde, beina ble svake, og gamle sår gikk opp igjen. De levde av skipskjeks og salt kjøtt.\n\nLind valgte ut tolv syke menn. Alle fikk den samme maten, og de lå i det samme rommet. Så delte han dem i par, og ga hvert par hver sin ting i tillegg. (Svovelsyra var bare noen dråper i vann.)\n\nEtter seks dager var de to som hadde fått appelsiner og sitroner, nesten friske. Den ene var tilbake på jobb. De som hadde fått eplesider, var litt bedre. De andre åtte var like syke.", f: seksPar() },
    `Lind visste ikke *hvorfor* frukten virket. Først nesten to hundre år senere fant forskere stoffet: **vitamin C**.

Legg merke til hvordan han gjorde det. Alt var likt, unntatt én ting. Det er det samme som en rettferdig smaksprøve, og det er derfor vi kan stole på svaret.

### Små mengder, store jobber

**Vitaminer** er stoffer kroppen må ha i bitte små mengder. De gir ikke energi, men uten dem stopper mye av arbeidet i kroppen opp. Vi lager nesten ingen av dem selv. De må komme fra maten. Det finnes 13 vitaminer, og disse fem skal du kjenne:`,
    { tab: [["Vitamin", "Hjelper til med", "Finnes i"], ["**A**", "syn, hud og immunforsvar", "gulrot, egg, lever"], ["**C**", "immunforsvar, hud og tannkjøtt, og å ta opp jern", "paprika, kiwi, appelsin, bær, kål"], ["**D**", "å ta opp kalsium til beina", "fet fisk, tran, egg"], ["**folat**", "å lage blod", "linser, bønner, grønne blader"], ["**B12**", "røde blodceller og nerver", "fisk, kjøtt, egg, melk"]], t: "Fem av de tretten vitaminene. Folat og B12 er to av B-vitaminene." },
    { f: F.bilde("naering", { navn: true }), stor: true, t: "Se etter mat du allerede liker." },
    `**B12** er spesielt. Det finnes naturlig bare i mat fra dyr. Den som er veganer, må derfor velge mat som er tilsatt B12, eller ta et tilskudd.

**D** er også spesielt. Huden lager det selv når sola skinner på den. Men fra oktober til april står sola så lavt i Norge at det ikke virker. Da må det komme fra laks, makrell, egg eller tran. Tran er altså ikke tull, og bakeren var fornuftig som tok det. Det hjalp bare ikke mot det *han* hadde.`,
    { f: F.soyler([["appelsin", 54], ["kiwi", 91], ["rød paprika", 126]], { over: true, enhet: "mg" }), t: "Vitamin C i 100 gram. Mange tror at appelsin har mest." },
    `### Fett eller vann?

A og D løser seg i **fett**. Derfor tar kroppen dem bedre opp når det er litt fett i måltidet: noen dråper olje på råkosten, eller smør på gulrøttene.

C og B-vitaminene løser seg i **vann**. Koker du brokkoli lenge i mye vann, blir vitaminene med vannet ned i vasken.`,
    { tab: [["Brokkoli", "Vitamin C som er igjen"], ["rå", "100 %"], ["dampet i 4 minutter", "85 %"], ["kokt i 15 minutter i mye vann", "45 %"]], t: "Et tenkt forsøk. De virkelige tallene varierer." },
    `Så bruk lite vann, kort tid og lokk. Eller lag suppe. Da drikker du kokevannet, og vitaminene i det.`,
    { feil: "Mange tror at jo mer vitaminer du tar, jo friskere blir du.", rett: "Kroppen trenger *nok*. Mer enn nok hjelper ikke. Vitamin C du ikke trenger, tisser du ut. For mye A og D blir lagret i kroppen og kan være skadelig. Ta aldri mer enn det står på pakka, og husk at vitaminer som ser ut som godteri, ikke er det." },
    { gjor: "**Du trenger:** ett eple, litt sitronsaft og to tallerkener.\n\n1. Skjær eplet i åtte båter. Legg fire på hver tallerken.\n2. Pensle båtene på den ene tallerkenen med sitronsaft.\n3. Vent i en time. Hva ser du?\n\n**Hvorfor?** Luft får det kuttede eplet til å bli brunt. Vitamin C og syre i sitronen bremser det. Luft bryter også ned vitaminer. Derfor kutter vi grønnsaker rett før vi skal spise dem.", navn: "Forsøk: luft mot eple" },
    O({ tittel: "Ovnslaks med paprika og grønnkål", porsjoner: 4, tid: "40 min", ovn: "180 grader", voksen: "med kniven og ovnen", bilde: F.rett("laks"), ting: [[800, "g", "små poteter"], [2, "", "røde paprikaer"], [100, "g", "grønnkål"], [2, "ss", "rapsolje"], [600, "g", "laksefilet"], [0.5, "ts", "salt"], [1, "", "sitron"], [1.5, "dl", "yoghurt naturell"], [1, "ss", "hakket dill"]], utstyr: ["kjele med lokk", "langpanne", "skjærefjøl til grønt", "skjærefjøl til fisk", "kniv"], steg: ["Sett ovnen på 180 grader. Vask potetene, og kok dem med skallet på i 15–20 minutter.", "Skjær paprikaen i strimler. Riv grønnkålen av stilken, og gni bladene med 1 ss olje.", "Spre paprikaen i langpanna med resten av oljen.", "Bytt fjøl og kniv. Del laksen i fire. Legg den på paprikaen, og dryss på salt. Vask hendene.", "Stek i 10–15 minutter. Legg grønnkålen rundt de siste 5 minuttene.", "Rør yoghurt, dill og litt sitronsaft til saus. Server med sitronbåter."], tips: "Laksen gir D og B12, paprikaen C, og grønnkålen C og folat. Er noen allergiske mot fisk, lager du en egen form med kikerter og egne redskaper. Uten melk: soyayoghurt i sausen." }),
    `**Slik vet du at laksen er ferdig:** Trykk forsiktig med en gaffel. Den deler seg i flak, og er nesten ikke gjennomsiktig i midten. Kommer det mye hvitt ut på siden, har den stått litt for lenge. Den er fortsatt god, bare tørrere.`
  ], oppg: [
    { grad: 1, sp: "Skriv én matvare som er en god kilde til a) vitamin A b) vitamin C c) vitamin D.", svar: "For eksempel: a) gulrot (egg, lever) b) paprika (kiwi, appelsin, bær, kål) c) laks (makrell, tran, egg)" },
    { grad: 3, sp: "Hvorfor var det viktig at alle de tolv sjømennene fikk den samme vanlige maten?", linjer: 2, svar: "Da var det bare den ene ekstra tingen som var forskjellig. Hvis noen hadde fått annen mat også, kunne de ikke visst hva som gjorde dem friske." },
    { grad: 4, sp: "En venn som er veganer, spiser mye linser, bønner, grønnsaker, frukt, nøtter og grovt brød. a) Hvilke vitaminer i tabellen får hen nok av? b) Hvilket vitamin må hen passe spesielt på, og hvordan?", linjer: 3, svar: "a) A, C og folat. b) B12, som bare finnes naturlig i mat fra dyr. Velg mat som er tilsatt B12, eller ta tilskudd. D må hen også passe på om vinteren, som mange andre i Norge." },
    { grad: 5, sp: "En butikk reklamerer: «Superjuice med vitamin C! Blir du forkjølet, er du frisk i morgen.» Hva er sant, og hva er galt? Hvordan kunne du testet påstanden slik Lind gjorde?", linjer: 5, svar: "Det er sant at vitamin C hjelper immunforsvaret til å virke normalt. Det er galt at juicen kurerer forkjølelse, og det er ikke lov å påstå. En test: Del mange forkjølede i to like grupper. Alt er likt, men bare den ene gruppa får juicen. Tell hvor mange dager de er syke." }
  ] },
  { navn: "Jern i frokosten", ferd: ["mh6-mineraler"], km: "KM13628", antall: [1, 1, 1, 1, 2], inn: [
    `Det siste glasset i skuffen har hatt jerntabletter i seg. Jern? Er ikke det noe man lager spiker av?

Jo. Det er akkurat det samme stoffet. I kroppen din er det noen få gram jern, omtrent som i en liten spiker, og uten det hadde du ikke orket å gå opp en trapp.

**Mineraler** er stoffer som kommer fra stein og jord. Plantene suger dem opp gjennom røttene. Dyr spiser plantene, og vi spiser begge deler. Ingen kropp kan lage dem selv.

### Jern frakter oksygen`,
    { f: blodvei(), stor: true },
    `Jernet sitter i de røde blodcellene og griper tak i oksygenet du puster inn. Får du for lite jern over lang tid, kommer det for lite oksygen fram. Da blir du slapp, blek og sliten.

Kjøtt og leverpostei har jern som kroppen lett tar opp. Havregryn, grovt brød, linser og bønner har også mye, men det sitter fastere. Da trengs det en hjelper: **vitamin C**. Appelsin til havregrøten eller paprika i linsesalaten gjør at du får med deg mer.`,
    { eks: "Hvor mye jern er det i en porsjon havregrøt med 1 ½ dl havregryn? 100 g havregryn har 4,1 mg jern, og 1 dl veier 40 g.", los: ["1 ½ dl veier 1,5 · 40 g = 60 g.", "60 g er 0,6 ganger 100 g.", "0,6 · 4,1 mg = 2,46 mg, altså omtrent **2,5 mg** jern.", "To brødskiver med 30 g leverpostei gir 0,3 · 6,7 = 2,0 mg fra leverposteien alene."], navn: "Eksempel: jern i grøten" },
    `### Kalsium bygger

Nesten alt kalsium i kroppen sitter i skjelettet og tennene. Du bygger skjelett helt til du er godt over tjue, og det du legger inn nå, skal du leve av hele livet. Melk, yoghurt og ost har mest. Grønnkål har også en del. Drikker du havredrikk eller soyadrikk, velger du en der det står «tilsatt kalsium» på kartongen.

Kalsium trenger også en hjelper: **vitamin D**.

### Jod styrer farten

Foran på halsen har du **skjoldbruskkjertelen**. Den er liten og formet som en sommerfugl, og den bruker jod til å styre **stoffskiftet**: hvor fort kroppen bruker energi. Jod kommer fra havet, og derfor er *hvit fisk* som torsk, sei og hyse den beste kilden. Melk, yoghurt, brunost og egg gir også jod. Før i tida var det vanlig med for lite jod i dalene langt fra kysten. Da vokste kjertelen, og noen fikk en stor kul på halsen som ble kalt *struma*.`,
    { rad: [{ f: rad([[F.mat("havregryn"), "havregryn"], [F.mat("linser"), "linser"], [F.mat("leverpostei"), "leverpostei"]], { b: 92 }), t: "**Jern.** Hjelper: vitamin C." }, { f: rad([[F.mat("melk"), "melk"], [F.mat("hvitost"), "ost"], [F.mat("gronnkal"), "grønnkål"]], { b: 92 }), t: "**Kalsium.** Hjelper: vitamin D." }, { f: rad([[F.mat("torsk"), "torsk"], [F.mat("brunost"), "brunost"], [F.mat("egg"), "egg"]], { b: 92 }), t: "**Jod**, mest fra havet." }] },
    { regel: "**Jern + vitamin C:** linser med paprika, havregrøt med bær.\n\n**Kalsium + vitamin D:** melk og ost sammen med laks eller egg.", navn: "To gode par" },
    `### Og så er det salt

Salt er også et mineralstoff. Vi trenger litt av det, men de fleste får mer enn nok, og for mye over lang tid er ikke bra for blodtrykket. Barn på 11 til 14 år bør ikke få mer enn omtrent **5 gram om dagen**. Det er knapt én teskje, og da er saltet i brød, ost, pålegg og ferdigmat regnet med.

Heldigvis lærer smaksløkene fort. Bruker du litt mindre salt i noen uker, begynner maten å smake salt nok igjen. Sitron, urter, løk og pepper hjelper til så lenge.`,
    O({ tittel: "Linsesalat med appelsin og paprika", porsjoner: 4, tid: "35 min", voksen: "med kniven og ved komfyren", bilde: F.rett("salat"), ting: [[2, "dl", "tørre grønne linser"], [6, "dl", "vann"], [2, "", "appelsiner"], [1, "", "rød paprika"], [0.5, "", "rødløk"], [100, "g", "spinat"], [2, "ss", "olivenolje eller rapsolje"], [1, "ss", "eddik (7 %)"], [0.5, "ts", "salt"], [3, "ss", "solsikkefrø"]], utstyr: ["kjele", "sil", "skjærefjøl", "kniv", "stekepanne", "stor bolle"], steg: ["Skyll linsene i sila. Kok dem i vannet på svak varme i 20–25 minutter, til de er møre, men hele.", "Hell av vannet, og la linsene bli lunkne.", "Rør olje, eddik, salt og 2 ss appelsinsaft i bollen. Ha i linsene. De suger til seg smaken mens de er lunkne.", "Skjær appelsin og paprika i biter, og rødløken i tynne ringer.", "Rist solsikkefrøene i tørr panne i 2–3 minutter. Rør hele tida.", "Vend alt sammen med spinaten rett før servering. Frøene på toppen."], tips: "Hvor er jernet, og hvor er hjelperen? Salaten er like god dagen etter, men la spinaten vente til du skal spise." }),
    `Til fredag foreslår Frøydis suppe i stedet for taco. Den gir jod og kalsium på samme skje.`,
    O({ tittel: "Fiskesuppe på fredag", porsjoner: 4, tid: "40 min", voksen: "med kniven og ved komfyren", bilde: F.rett("fiskesuppe"), ting: [[1, "", "løk"], [2, "", "poteter"], [2, "", "gulrøtter"], [1, "ss", "smør"], [8, "dl", "fiskekraft (vann og buljong)"], [1.5, "dl", "matfløte eller melk"], [400, "g", "torsk eller sei uten bein"], [1, "ss", "sitronsaft"], [2, "ss", "gressløk eller dill"], ["", "", "litt pepper"]], utstyr: ["gryte med lokk", "skjærefjøl til grønt", "skjærefjøl til fisk", "kniv", "øse"], steg: ["Hakk løken. Skjær poteter og gulrøtter i terninger på 1 cm.", "Fres løken blank i smøret på middels varme.", "Ha i kraft, poteter og gulrøtter. Kok under lokk i 10–12 minutter, til potetene er møre.", "Skjær fisken i biter på 3 cm på egen fjøl. Kjenn etter bein. Vask hendene.", "Rør i fløten, og kok opp. Ta gryta **av plata**, legg fisken i, og sett på lokket i 5 minutter.", "Smak til med sitron og pepper. Dryss på gressløk."], tips: "Fisken blir ferdig av varmen i suppa. Koker den, faller den fra hverandre. Uten melk: havrefløte. Smak før du salter: Buljong er salt fra før." }),
    { snakk: "Hva spiste du til frokost i dag? Finn ut hva den ga av jern, kalsium og jod. Hva kunne vært en god hjelper?" },
    `Klokka er blitt to. Rima har lagt de tre glassene på rekke. Så snur hun dem på hodet, ett etter ett.

– Han manglet ikke noe, sier hun. – Han hadde *for mye* av noe.

– Av hva? spør Vanja.

Men Rima vil være sikker først.`
  ], oppg: [
    { grad: 2, sp: "Skriv riktig mineral: a) sitter i de røde blodcellene b) bygger bein og tenner c) styrer stoffskiftet", svar: "a) jern b) kalsium c) jod" },
    { grad: 3, sp: "Finn hjelperen. Hva kan du legge til så kroppen får med seg mer jern? a) en skål havregrøt b) en taco med bønner c) grovt brød med hummus", svar: "Noe med vitamin C, for eksempel: a) bær eller appelsin b) paprika og tomat c) paprika i skiver" },
    { grad: 4, sp: "Et glass melk på 2 dl har omtrent 264 mg kalsium. To skiver ost har 164 mg. En elev på elleve år bør få rundt 1150 mg om dagen. a) Hvor mye gir to glass melk og fire skiver ost? b) Når eleven dagens mål?", linjer: 3, svar: "a) 2 · 264 + 2 · 164 = 528 + 328 = 856 mg. b) Nesten. Det mangler 294 mg, og det kommer fra yoghurt, grønnkål, brød og annen mat i løpet av dagen." },
    { grad: 5, sp: "Lag en dag med frokost, lunsj og middag som har jern, kalsium, jod, vitamin C og vitamin D. Sett strek under kildene, og skriv hvilke som hjelper hverandre.", linjer: 7, svar: "For eksempel: Frokost: havregrøt (jern) med bær (C) og melk (kalsium, jod). Lunsj: grovt brød (jern) med egg (D, jod), paprika (C) og ost (kalsium). Middag: laks (D) med poteter og grønnkål (C, kalsium). Parene er jern + C og kalsium + D." }
  ] }
  ],
  sam: ["**Vitaminer** trengs i små mengder og må komme fra maten. Det finnes 13.", "**A**: gulrot, egg. **C**: paprika, kiwi, appelsin. **D**: fet fisk, egg, tran og sol. **Folat**: belgvekster og grønne blader. **B12**: bare mat fra dyr.", "A og D løser seg i fett. C og B løser seg i vann.", "**Jern** frakter oksygen, **kalsium** bygger bein og tenner, og **jod** styrer stoffskiftet.", "Vitamin C hjelper opptaket av jern. Vitamin D hjelper opptaket av kalsium.", "Nok er best. For mye A og D kan skade, og for mye salt er ikke bra for blodtrykket.", "I et godt forsøk er alt likt unntatt **én ting**."] }
]);
}
