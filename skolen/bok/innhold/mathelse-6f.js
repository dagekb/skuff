/* Mat og helse 6, kapittel 6 «Det som holder seg» (høstferien, uke 40: 28. september til 4. oktober 2026). Rammen, folkene, datoene og sporene står øverst i mathelse-6.js.
   Barna er hver til sitt og sender hjem hver sin måte å ta vare på mat på: Bastian i Kristiansund (6A), Vanja hos Olaug i Tangvik (6B), Márjá i Kautokeino (6C). Søndag 4. oktober møtes de rundt samme bord (6D).
   Spor i 6D: Tolle spiser to skiver av Hjørnebrødet. Det er altså ikke brødet han ikke tåler. Samiske ord er bare de som står i øvingsdelen (nordsamisk når ikke annet er sagt). */
{
const { S, P, C, E, R, G, TX, strek, pil, fig, inn, seri, flate, klipp, byste, rad, O, HAND } = BOKER["mathelse-6"].v;
// Postkort hjem til klassen: bilde til venstre, håndskrift til høyre
const postkort = (bilde, sted, dato, linjer, plass = [14, 14, 250, 204]) => { const h = 236; return fig(700, h + 6, R(6, 8, 692, h - 4, "#00000022", 4, 0) + R(0, 0, 692, h - 4, "#fffaf0", 4, 2.6, "#a08a5c") + R(14, 14, 250, h - 32, "#e8f0f4", 2, 1.6) + klipp(`<rect x="14" y="14" width="250" height="${h - 32}"/>`, inn(bilde, ...plass, 'preserveAspectRatio="xMidYMid slice"')) + strek(`M278 16V${h - 20}`, "#c9b98f", 1.4) + TX(294, 38, sted, { s: 17, a: "start" }) + TX(294, 58, dato, { s: 14, a: "start", v: 500, f: "#6b6250" }) + R(626, 16, 50, 58, "#c9482f", 1, 2) + inn(F.rett("hveteboller"), 630, 24, 42, 42) + strek("M590 30q12 -8 24 0t24 0t24 0M590 42q12 -8 24 0t24 0t24 0", "#5b4a3a", 1.6) + linjer.map((l, i) => strek(`M294 ${94 + i * 26}H676`, "#d8cdb0", 1.2) + TX(296, 88 + i * 26, l, { ...HAND, s: 18.5, a: "start" })).join(""), "Postkort fra " + sted, 680); };
// De fire tingene mikrober trenger, og hva hver metode tar bort
const fireting = () => { const l = [["vann", "#8fc3de", "tørking, salt, sukker"], ["varme", "#f0a35e", "kjøling, frysing"], ["næring", "#d9b85c", "(den er jo maten!)"], ["tid", "#b9a3dc", "spis den opp"]]; return fig(660, 150, l.map(([n, f, t], i) => R(6 + i * 165, 6, 152, 92, f, 14, 2.8) + TX(82 + i * 165, 60, n, { s: 24 }) + TX(82 + i * 165, 124, t, { s: 15.5, v: 500 })).join("") + [165, 330, 495].map(x => TX(x - .5, 62, "+", { s: 30 })).join(""), "Fire ruter: vann, varme, næring og tid. Under står måten å ta det bort på.", 640); };
// Et stort bord sett ovenfra med rettene klassen har med
const langbord = () => { const l = [[F.rett("injera"), "injera"], [F.rett("bidos"), "bidos"], [F.mat("naan"), "naan"], [F.mat("flatbrod"), "flatbrød"], [F.rett("gahkku"), "gáhkku"], [F.mat("syltetoy"), "syltetøy"]]; return fig(700, 270, R(0, 0, 700, 270, "#e9dcc2", 14, 0) + seri(7, i => C(70 + i * 93, 24, 16, ["#d9512c", "#2b7a63", "#6a4bb8", "#1f6fb2", "#e0a21f", "#9c2f4f", "#3f5a78"][i], 2.4) + C(70 + i * 93, 248, 16, ["#3f8f5a", "#c06a1c", "#2f6fb5", "#b3392d", "#7a6bb8", "#5b8fc7", "#a8462b"][i], 2.4)) + R(18, 46, 664, 180, "#b67a48", 16, 3) + R(18, 104, 664, 54, "#f6efe0", 0, 0) + l.map(([f, n], i) => { const x = 78 + i * 109; return C(x, 124, 49, "#fff", 2.4) + inn(f, x - 42, 78, 84, 84) + R(x - 44, 180, 88, 28, "#fffaf0", 5, 1.6, "#8a5a34") + TX(x, 200, n, { s: 16 }); }).join(""), "Et langt bord sett ovenfra med injera, bidos, naan, flatbrød, gáhkku og syltetøy. Folk sitter rundt på begge sider.", 680); };

(BOKER["mathelse-6"].mer = BOKER["mathelse-6"].mer || []).push(() => [
/* ================= 6 DET SOM HOLDER SEG ================= */
{ navn: "Det som holder seg", laer: ["hvorfor tørking, salting og røyking gjør at maten varer", "sylte, syrne og fryse mat på en trygg måte", "samiske mattradisjoner før og nå", "hvordan mat henger sammen med sted, tro og fest"],
  inn: [
    `– På åpningsdagen har vi plass til tre brett om gangen, sier Bastian. – Vi rekker ikke å lage alt den dagen.

– Da må vi ha mat som *holder seg*, sier Frøydis. – Det problemet er tusen år gammelt. I høstferien skal dere hver finne ett svar på det. Spør noen som er eldre enn dere. Send et kort.

I uke 40 er det høstferie. Bakeriet står tomt, men postkassa på skolen begynner å fylles. Frøydis henger kortene i vinduet mot gata, ett etter ett.`,
    { f: fireting(), stor: true, t: "Mikrobene trenger alle fire. Tar du bort én, stopper de nesten opp." }
  ],
  del: [
  { navn: "Røyk, salt og vind", ferd: ["mh6-roking"], km: "KM13632", antall: [1, 2, 1, 1, 1], inn: [
    { f: postkort(F.bilde("klippfisk"), "Kristiansund", "Tirsdag 29. september", ["Hei! Onkel tok meg med for å se på fisk.", "Den så ut som treplater. Jeg fikk lov å", "banke på den. Så la han den i vann, og", "etter to dager var den fisk igjen!!!", "Hilsen Bastian (som venter)"], [-106, -140, 490, 362]), stor: true },
    `Mat blir dårlig fordi **mikrober** vokser i den. De trenger vann, varme, næring og tid, og de fleste liker ikke syre. Å ta bort noe av dette, så maten varer, heter å **konservere**.

### Tørking: ta bort vannet

Fersk torsk er omtrent 80 prosent vann. Henger du den opp i kald vind fra februar til mai, forsvinner nesten alt. Det blir **tørrfisk**. Den er usaltet, hard som tre, og holder i årevis. Fisken henger på stativer som heter **hjell**, og det virker best i Lofoten og Finnmark. Der er det kaldt nok til at fisken ikke råtner, men ikke så kaldt at den fryser i stykker. Tørrfisk har vært solgt ut av landet siden vikingtida.

### Salting: bind vannet

Salt trekker vann ut av maten og binder det som er igjen, så mikrobene ikke får tak i det. **Klippfisk** er torsk som både er saltet og tørket. Før ble den lagt ut på flate berg ved sjøen, på *klippene*. Hver kveld måtte folk samle den i stabler og dekke den til. Ved Kristiansund begynte de med dette rundt 1691, og senere ble byen rik på det.`,
    { rad: [{ f: F.bilde("torkfisk", { navn: ["hjell", "fisk", "sol", "vind"] }), t: "**Tørrfisk:** bare vind og tid." }, { f: F.bilde("salting", { navn: true }), t: "**Salting:** Fenalår er lammelår som er saltet og hengt til tørk." }] },
    `**Fenalår** ligger i salt i omtrent en uke og henger så luftig i to til fire måneder. Slik mat kaller vi **spekemat**.

### Røyking: tørr og beskytt

Først saltes maten. Så henger den i røyk fra flis av løvtre, som bjørk eller or. Røyken tørker overflaten, gir smak og har stoffer som mikrobene ikke tåler.`,
    { f: F.bilde("rokeri", { navn: true }), stor: true, t: "Kaldrøyking er under 30 grader. Varmrøyking er over 60, og da blir fisken stekt samtidig." },
    `### Graving og raking

**Gravlaks** ligger kaldt med salt, sukker og dill i ett til fire døgn. **Rakfisk** er ørret eller røye som ligger i saltlake uten luft i to til tre måneder. Da jobber gode bakterier med den, og smaken blir kraftig.`,
    { regel: "Raking, graving og speking er for voksne som kan det. Er det for lite salt eller for varmt, kan det vokse farlige bakterier som verken lukter eller synes. Du kan *smake* på maten, men ikke lage den alene.", navn: "Trygg grense" },
    { tab: [["Torsk", "Så lenge holder den omtrent"], ["fersk, i kjøleskap", "1–2 døgn"], ["frossen, −18 °C", "rundt 6 måneder"], ["klippfisk, kaldt", "rundt et år"], ["tørrfisk, tørt", "flere år"]], t: "Den samme fisken på fire måter." },
    `### Tørt brød

Bastians mormor sender med ham enda et svar. Hun baker **flatbrød** med rug og stabler det i ei kiste. Når det ikke er vann igjen i brødet, er det ingenting mikrobene kan leve av. Oppskriften får Bastian med seg hjem. Kista gir hun ikke fra seg.`,
    O({ tittel: "Flatbrød i panna", porsjoner: 12, enhet: "små flatbrød", tid: "1 ¼ time", ovn: "100 grader", voksen: "ved panna og ovnen", bilde: F.mat("flatbrod", { b: 130 }), ting: [[2, "dl", "sammalt rug (110 g)"], [3, "dl", "hvetemel (180 g)"], [0.5, "ts", "salt"], [1, "ss", "rapsolje"], [1.5, "dl", "vann"]], utstyr: ["bolle", "kjevle", "stekepanne", "stekespade", "rist"], steg: ["Bland mel og salt. Rør inn olje og vann, og kna til en glatt deig.", "La deigen hvile under et håndkle i 15 minutter.", "Del i 12 biter. Kjevle dem så tynne du klarer på litt mel, helst under 2 mm.", "Stek i tørr, varm panne i 1–2 minutter på hver side, til det kommer brune flekker.", "Legg dem på rist i ovnen på 100 grader i 15–20 minutter, til de er helt sprø.", "Avkjøl, og stable dem i en tett boks."], tips: "Uten gluten: Bytt melet med glutenfri melblanding og litt mer vann. Er brødet bøyelig, er det fortsatt vann i det. Da holder det bare i noen dager." }),
    `### Tilbake i vann

Klippfisk må få vannet sitt igjen før du kan spise den. Det heter å **vanne ut** fisken. Samtidig forsvinner det meste av saltet. I Portugal, Spania og Brasil har klippfisk vært festmat i flere hundre år, og retten under har reist samme vei tilbake til Norge med skip og sjøfolk.`,
    O({ tittel: "Bacalao fra Kristiansund", porsjoner: 4, tid: "1 ¼ time", voksen: "med kniven og ved komfyren", bilde: F.mat("klippfisk", { b: 130 }), ting: [[500, "g", "ferdig utvannet klippfisk"], [6, "", "poteter"], [2, "", "løk"], [1, "", "rød paprika"], [2, "", "fedd hvitløk"], [1, "", "boks hakkede tomater (400 g)"], [1, "dl", "olivenolje eller rapsolje"], [1, "dl", "vann"], [1, "krm", "chilipulver, hvis dere vil"]], utstyr: ["stor gryte med lokk", "skjærefjøl til grønt", "skjærefjøl til fisk", "kniv"], steg: ["Skjær poteter, løk og paprika i skiver. Hakk hvitløken.", "Bytt fjøl. Skjær fisken i biter på 5 cm, og kjenn etter bein. Vask hendene.", "Legg alt lagvis i gryta: potet, løk, paprika, fisk, tomat. Begynn på nytt til det er tomt.", "Hell over olje og vann, og dryss på chili.", "Kok på **svak** varme under lokk i 45–50 minutter. Ikke rør! Rist forsiktig i gryta i stedet.", "Den er ferdig når potetene er møre. **Smak før du salter.**"], tips: "Kjøper du tørr klippfisk, må den ligge i kaldt vann i kjøleskapet i 1–2 døgn. Bytt vannet et par ganger. Bacalao er spansk og portugisisk for torsk." }),
    `**For salt?** Da ble ikke fisken vannet ut lenge nok. Ha i en potet til og litt mer tomat. **Grøt?** Noen har rørt.`,
    { gjor: "**Du trenger:** en agurk, 1 ts salt, vekt, to siler og to skåler.\n\n1. Vei de tomme skålene, og skriv ned tallene.\n2. Skjær agurken i tynne skiver. Ha 150 g i hver sil, og sett silene over hver sin skål.\n3. Rør saltet inn i den ene.\n4. Vent i 30 minutter. Ta bort silene, og vei skålene på nytt. Hvor mange gram vann er det i hver?\n\n**Se etter:** I skåla under den saltede agurken er det ofte flere spiseskjeer vann. I den andre er det nesten ingenting. Det er dette som skjer i fisken også, bare i større skala.", navn: "Forsøk: salt mot vann" }
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på tørrfisk og klippfisk?", svar: "Tørrfisk er bare tørket. Klippfisk er både saltet og tørket." },
    { grad: 3, sp: "En torsk på 5 kg (uten hode og innmat) blir til 1,1 kg tørrfisk. a) Hvor mye vann er borte? b) Hvor mange prosent av vekta er det?", linjer: 2, svar: "a) 5 − 1,1 = 3,9 kg. b) 3,9 : 5 = 0,78 = 78 %." },
    { grad: 4, sp: "Hvorfor henger tørrfisken på hjell om *vinteren* og ikke i juli? Bruk ordene mikrober, vann og varme.", linjer: 3, svar: "I juli er det varmt, og mikrobene ville vokst fort før fisken rakk å bli tørr. Om vinteren stopper kulden mikrobene mens vinden tar vannet. Når det blir varmere, er fisken så tørr at de ikke får vann. Om sommeren er det også mange fluer." },
    { grad: 5, sp: "Du har 10 kg fersk fisk, ingen strøm og 5 kg salt. Skriv en plan for hvordan fisken kan vare i en uke, en måned og et år. Hva er farligst i planen din?", linjer: 5, svar: "For eksempel: Spis noe av den med en gang, godt stekt. Salt resten, så vannet trekkes ut. Det holder i uker hvis det er kjølig. Tørk den saltede fisken i kald vind, så holder den lenge. Farligst er varme, for lite salt og fluer. Uten noen som kan det, bør du la være å rake eller grave." }
  ] },
  { navn: "Sukker, syre og frost", ferd: ["mh6-sylting"], km: "KM13632", antall: [1, 1, 2, 1, 1], inn: [
    { f: postkort(F.kjedesteg("kjoligsylt"), "Tangvik, oppi bakken", "Onsdag 30. september", ["Hei! Jeg skulle bare være hjemme, men så", "gikk strømmen. Naboen Olaug (83) har en", "kjeller med 140 glass. Hun lo av meg og", "fryseren min. Nå har jeg eplemos i håret.", "Hilsen Vanja"]), stor: true },
    `Olaug har aldri kastet et eple. Hun har tre venner i kjelleren, sier hun: **sukker, syre og kulde**.

### Sukker

Sukker binder vann, akkurat slik salt gjør. Når bær kokes med sukker, dør de fleste mikrobene i varmen, og nye får det vanskelig. Med *mye* sukker holder syltetøyet i måneder på et kjølig sted. Med *lite* sukker må det i kjøleskap eller fryser.

Rene glass er like viktig som sukkeret. Vask dem i varmt såpevann, skyll dem, og varm dem i ovnen på 120 grader i 15 minutter. Et kaldt glass kan sprekke når det får varmt syltetøy i seg.`,
    { f: F.bilde("sylting", { navn: true, maks: 430 }), t: "Seks steg, fra bær til kjeller." },
    O({ tittel: "Bringebærsyltetøy på et kvarter", porsjoner: 3, enhet: "små glass", tid: "15 min + avkjøling", voksen: "ved komfyren og med glassene", bilde: F.mat("syltetoy", { b: 130 }), ting: [[500, "g", "bringebær, friske eller frosne"], [150, "g", "sukker"], [1, "ss", "sitronsaft"]], utstyr: ["vid kjele", "sleiv", "øse", "tre rene, varme glass med lokk", "liten tallerken fra fryseren"], steg: ["Kok opp bærene på middels varme. Rør hele tida, så de ikke svir seg.", "Rør inn sukker og sitronsaft. Kok uten lokk i 8–10 minutter.", "Ta en dråpe på den kalde tallerkenen. Dra en finger gjennom. Holder streken seg, er det tykt nok.", "Fyll i glassene, helt opp til en halv centimeter fra kanten. Sett på lokket.", "Skriv innhold og dato. La det bli kaldt, og sett det i kjøleskapet."], tips: "Dette har lite sukker. Det holder i omtrent to uker i kjøleskapet og et halvt år i fryseren. Ser du mugg, kaster du **hele** glasset. Skal det fryses, lar du det være et par centimeter luft øverst." }),
    { regel: "Kokende syltetøy er varmere enn kokende vann, og det *klistrer* seg fast til huden. Bruk lang sleiv og lange ermer, og la en voksen helle.", navn: "Pass på" },
    `**Saft** lages også av bær og sukker. I en saftkoker stiger dampen opp gjennom bærene og trekker safta ut.

### Syre

De fleste mikrober trives dårlig når det er surt. **Eddik** på 7 prosent er sur nok. Agurk, rødbeter og løk i eddiklake holder i flere uker i kjøleskapet. Agurksalaten fra kapittel 3 er laget på denne måten. Eddik*essens* er mange ganger sterkere. Den etser, og den skal barn ikke bruke.

**Syrning** er noe annet. Der lager *bakteriene* syren selv. **Melkesyrebakterier** spiser sukker og lager melkesyre. Da blir det så surt at de farlige bakteriene gir opp. Slik blir melk til yoghurt og rømme, og kål til kimchi.`,
    { f: F.bilde("syrning", { navn: true }), stor: true, t: "Gode bakterier på jobb." },
    { feil: "Mange tror at alle bakterier i mat er farlige.", rett: "Uten bakterier hadde vi ikke hatt yoghurt, rømme, ost eller kimchi. De gode bakteriene tar plassen og gjør maten sur. Det er *noen få* slag som gjør oss syke, og det er dem vi holder unna med kulde, varme og rene hender." },
    `### Tett boks

Ved **hermetisering** blir maten varmet sterkt i en tett boks. Mikrobene dør, og ingen nye slipper inn. Derfor holder kikerter på boks i årevis.

### Kulde

Så kom fryseren. På **−18 grader** stopper mikrobene helt opp. Men de fleste *dør ikke*. Når maten tiner, våkner de. Derfor skal kjøtt og fisk tine i kjøleskapet og ikke på benken.

Frys *fort*. Da blir iskrystallene små. Fryser maten sakte, blir de store og river hull i cellene, og saften renner ut når den tiner. Pakk derfor flatt og ikke for mye om gangen.`,
    { f: F.bilde("frysing", { navn: true }), stor: true },
    `### Når strømmen går

Vanjas familie sto med hodelykter foran fryseren. Hva nå?

- **Hold døra lukket.** Et fullt fryseskap holder seg kaldt i et døgn eller mer. Et kjøleskap som holdt 4 grader, holder maten kald nok i omtrent sju timer. Holdt det 8 grader, er det bare fire.
- Spis det fra kjøleskapet først.
- Har maten i fryseren fortsatt iskrystaller, kan den fryses igjen. Er den tint og lunken, må kjøtt og fisk kastes.

Olaugs kjeller merket ingenting.`,
    O({ tittel: "Olaugs eplemos", porsjoner: 8, tid: "35 min", voksen: "med kniven og ved komfyren", bilde: F.mat("eple", { b: 130 }), ting: [[1, "kg", "epler, gjerne litt stygge"], [1.5, "dl", "vann"], [0.5, "dl", "sukker, mer eller mindre"], [1, "ts", "kanel"], [1, "ss", "sitronsaft"]], utstyr: ["skreller", "skjærefjøl", "kniv", "kjele med lokk", "sleiv", "potetstapper"], steg: ["Vask eplene. Skrell dem, og ta ut kjernehusene. Skjær i biter.", "Ha epler og vann i kjelen. Kok på svak varme under lokk i 15–20 minutter. Rør av og til.", "Mos med potetstapperen. Vil du ha den helt glatt, bruker du stavmikser når den er litt avkjølt.", "Smak. Ha i sukker litt om gangen, og så sitron og kanel.", "Avkjøl fort, for eksempel med kjelen i kaldt vann. Fyll i rene glass eller bokser."], tips: "Søte epler trenger nesten ikke sukker. Holder en uke i kjøleskapet og et år i fryseren. Bruk halvparten i stedet for syltetøy på vafler." }),
    { snakk: "Hva har dere i fryseren, og hva har dere i skapet, som andre har konservert for dere? Finn én ting med salt, én med sukker, én med syre og én som er tørket." }
  ], oppg: [
    { grad: 1, sp: "Hva er det som gjør at maten varer? a) syltetøy b) syltet rødløk c) frosne erter d) yoghurt", svar: "a) sukker (og koking) b) syre fra eddik c) kulde d) melkesyre fra gode bakterier" },
    { grad: 3, sp: "Vanja koker syltetøy av 500 g bær og 150 g sukker. a) Hvor mange prosent av blandingen er sukker før kokingen? b) Hvorfor må glasset stå i kjøleskapet?", linjer: 2, svar: "a) 150 : 650 ≈ 23 %. b) Det er lite sukker, så det er nok vann til at mugg kan vokse." },
    { grad: 4, sp: "To poser jordbær har tint. I den ene er bærene hele. I den andre flyter de i rød saft. Hva kan ha skjedd med dem i fryseren?", linjer: 3, svar: "Den andre posen frøs sakte, kanskje fordi den var stor og tykk. Da ble iskrystallene store og rev hull i cellene, og saften rant ut. Den første ble fryst fort og flatt." },
    { grad: 5, sp: "Sett opp en tabell med fem måter å konservere på. Skriv hva hver av dem gjør med mikrobene, og én matvare til hver. Hvilken bruker minst strøm?", linjer: 7, svar: "For eksempel: tørking (tar vannet, tørrfisk), salting (binder vannet, klippfisk), sukker og koking (dreper mange og binder vannet, syltetøy), syre (for surt, syltet agurk), frysing (stopper dem, erter). Tørking i vind og salting bruker nesten ikke strøm. Frysing bruker strøm hele året." }
  ] },
  { navn: "Mat fra Sápmi", ferd: ["mh6-samisk"], km: "KM13632 KM13633", antall: [1, 1, 0, 1, 1], inn: [
    { f: postkort(F.kjedesteg("reinsamling"), "Kautokeino", "Torsdag 1. oktober", ["Hei fra áhkku! I går var vi ved gjerdet og", "så på reinen. I dag koker vi bidos, og jeg", "har stekt 15 gáhkku på bål. Tre er igjen.", "Åpningsdagen: Rima kan spise bidos!", "Hilsen Márjá"]), stor: true },
    `Samene er et **urfolk**. Området der samene har levd fra gammelt av, heter **Sápmi**, og det strekker seg over deler av Norge, Sverige, Finland og Russland. Det finnes ikke *én* samisk mat. På vidda har reinen vært viktigst, langs fjordene fisken, og i innlandet lenger sør både rein, elg, fisk og bær.

De fleste samer lever ikke av reindrift. Márjá spiser taco på fredager, som resten av klassen. Men når áhkku, bestemora hennes, setter over den store gryta, er det bidos.

### Hele dyret

Om høsten samles reinen, og noen av dyrene slaktes. Det er tradisjon å bruke **alt**. Kjøttet blir mat. Beina gir kraft og marg. Blodet kan bli til pannekaker. Skinnet blir til sko og klær. Håndverket heter **duodji** på nordsamisk. Det handler om å ikke sløse, og om respekt for dyret.`,
    { f: F.bilde("reinvei", { navn: true, maks: 470 }), t: "Fra vidda til tallerkenen." },
    `### Kunnskap om vind og røyk

Seint på vinteren er lufta på vidda kald og tørr. Da **tørkes** reinkjøtt ute, høyt oppe der dyr ikke når det. Tørket kjøtt veier lite og gir mye kraft på tur.

**Suovas** er reinkjøtt som er saltet og røykt i omtrent åtte timer. Så skjæres det tynt og stekes raskt. Kjenner du igjen metodene fra Bastians kort? Mange steder i verden har folk funnet på det samme, fordi mikrober er like overalt.

Mat må også vernes mot dyr. **Njálla** er et lite forrådshus på en høy stolpe. Midt i **lávvuen**, teltet, ligger ildstedet, **árran**. Innerst, bak ildstedet, er **boaššu**, plassen for mat og kokekar.`,
    { rad: [{ f: F.bilde("njalla", { navn: true }), t: "**Njálla.** Maten er trygg der oppe." }, { f: F.bilde("arran", { navn: ["arran", "boassu", "kjele"] }), t: "**Árran** og **boaššu** inne i lávvuen." }] },
    { tab: [["Ord", "Hva det er"], ["**bidos** (biđus)", "festsuppe av reinkjøtt, potet, gulrot og løk"], ["**gáhkku**", "mykt brød stekt på stein, i panne eller ved bål"], ["**suovas**", "saltet og røykt reinkjøtt"], ["**gáffevuostá**", "mild ost som knirker, til kaffen"]], t: "Nordsamiske ord. Det finnes flere samiske språk: Gáhkku heter gáhkko på lulesamisk og gahkkoe på sørsamisk." },
    `### Langs kysten

**Sjøsamisk** mat er full av fisk: kokt torsk, tørket fisk og suppe med rognboller. Multer og andre bær har gitt vitamin C gjennom vinteren.

Sørsamer har også brukt kvann, en høy plante med sterk smak. **Den skal du aldri plukke.** Kvann ligner på planter som er livsfarlige.

### Bidos

Bidos er festmat. Den kokes til bryllup, konfirmasjon og **Samefolkets dag 6. februar**. Da kan du ønske til lykke med dagen: *Lihkku beivviin!* Den har bare noen få ting i seg, og hemmeligheten er **tid**. Kjøttet skal småkoke til det nesten faller fra hverandre.`,
    O({ tittel: "Bidos", porsjoner: 4, tid: "2 timer", voksen: "med kniven og ved komfyren", bilde: F.rett("bidos"), ting: [[500, "g", "reinkjøtt i terninger (bog eller høyrygg)"], [1, "ss", "smør eller rapsolje"], [1, "l", "vann"], [1, "ts", "salt"], [4, "", "poteter"], [2, "", "gulrøtter"], [1, "", "løk"]], utstyr: ["stor gryte med lokk", "skjærefjøl til kjøtt", "skjærefjøl til grønt", "kniv", "skumsleiv eller skje"], steg: ["Brun kjøttet lett i gryta. Vask hender, fjøl og kniv.", "Hell på vann, og kok opp. Skum av det grå som flyter opp. Ha i saltet.", "La det **småkoke** under lokk i 1–1 ½ time, til kjøttet er mørt.", "Skjær poteter, gulrøtter og løk i biter. Ha dem i, og kok i 20 minutter til.", "Mos et par potetbiter mot kanten av gryta. Det gjør suppa litt tykkere.", "Smak til med salt."], tips: "Finner du ikke reinkjøtt, kan du bruke storfekjøtt eller lam. Uten gluten og, med rapsolje, uten melk. Mange synes den er enda bedre dagen etter." }),
    O({ tittel: "Gáhkku", porsjoner: 15, enhet: "brød", tid: "1 ½ time", voksen: "ved panna eller bålet", bilde: F.rett("gahkku"), ting: [[5, "dl", "melk"], [50, "g", "smør"], [0.5, "pk.", "gjær"], [1, "ss", "sirup"], [0.5, "ts", "salt"], [325, "g", "hvetemel (ca. 5 ½ dl)"], [325, "g", "sammalt mel (ca. 6 dl)"]], utstyr: ["kjele", "bolle", "sleiv", "stekepanne", "stekespade", "rent håndkle"], steg: ["Smelt smøret, og ha i melken. Den skal være lunken.", "Rør ut gjæren. Ha i sirup, salt og mel, og elt til deigen er myk.", "La den heve under håndkleet i 45 minutter.", "Del i 15 biter. Trykk dem flate, omtrent 1 cm tykke. Prikk dem med en gaffel, og la dem hvile i 10 minutter.", "Stek i tørr panne på middels varme i 2–3 minutter på hver side.", "Stable dem i håndkleet, så holder de seg myke."], tips: "Ute på bål: Bruk glør og ikke flammer, og sett panna på en flat stein eller rist. Uten melk: vann og margarin uten melk." }),
    `**Rå i midten?** Panna var for varm. Senk varmen, og stek litt lenger. **Harde?** De ble liggende uten håndkle, så dampen forsvant.`,
    { snakk: "Hvorfor tror du at bidos og fårikål, som er laget på hvert sitt sted, begge er kokt lenge på svak varme?" }
  ], oppg: [
    { grad: 1, sp: "Skriv hva ordene betyr: a) duodji b) árran c) gáhkku", svar: "a) samisk håndverk b) ildstedet i lávvuen c) samisk brød stekt på stein, i panne eller ved bål" },
    { grad: 2, sp: "Nevn fire ting som kan lages av reinen når hele dyret blir brukt.", svar: "For eksempel mat av kjøttet, kraft og marg av beina, pannekaker av blodet, og sko eller klær av skinnet." },
    { grad: 3, sp: "Hører maten mest til *sjøsamisk* matkultur eller til *reindrift*? Tørket fisk, bidos, suppe med rognboller, suovas, kokt torsk, tørket reinkjøtt.", linjer: 3, svar: "Sjøsamisk: tørket fisk, suppe med rognboller og kokt torsk. Reindrift: bidos, suovas og tørket reinkjøtt." },
    { grad: 3, sp: "Áhkku skal steke 45 gáhkku til et bryllup. Oppskriften gir 15. a) Hvor mye av hvert mel trenger hun? b) Hvor mye melk?", linjer: 2, svar: "Hun ganger med 3. a) 3 · 325 g = 975 g hvetemel og 975 g sammalt mel. b) 3 · 5 dl = 15 dl, altså 1 ½ liter." },
    { grad: 4, sp: "Noen sier: «Samer spiser reinkjøtt hver dag.» Skriv et svar som er riktig og høflig. Bruk det du har lest.", linjer: 4, svar: "Det stemmer ikke. Samer bor mange steder og spiser ulikt. Langs kysten har fisk vært viktigst, og de fleste samer driver ikke med rein. Mange lager tradisjonsmat som bidos til fest og spiser taco og pasta ellers, slik andre gjør." },
    { grad: 5, sp: "Velg én samisk måte å ta vare på mat på og én fra kysten av Norge. Sammenlign dem: råvare, metode, årstid og hva som skjer med mikrobene.", linjer: 6, svar: "For eksempel tørket reinkjøtt og tørrfisk: ulik råvare, men samme metode. Begge henger høyt i kald, tørr vind seint på vinteren. Kulden stopper mikrobene mens vannet forsvinner. Eller suovas og røykelaks: Begge blir saltet og røykt, så overflaten tørker og røyken hemmer mikrobene." }
  ] },
  { navn: "Ved samme bord", ferd: ["mh6-kulturer"], km: "KM13633", antall: [1, 2, 1, 2, 1], inn: [
    `Søndag 4. oktober har Frøydis lånt skolekjøkkenet. Alle skal ha med noe som *holder seg*, eller som er verdt å dele. Tolle låser opp. Han blir stående i døra, slik han pleier, men denne gangen er det ingen som skal bake. Alt er ferdig.

– Kom og sett deg, sier Rima.

Og det gjør han.`,
    { f: langbord(), stor: true },
    `### Brød finnes nesten overalt

Se på bordet. Mye av det er brød, men ingen er like. Kornet som vokser best på et sted, bestemmer ofte hvordan brødet blir.

- **Injera** er et mykt, surt brød fra Eritrea og Etiopia. Yosefs bestemor rører mel av kornet *teff* med vann og lar det gjære i flere dager. Så stekes det på én side på en stor, rund takke.
- **Tortilla** i Mexico lages av mais. Maisen kommer fra Amerika og var ukjent i Europa før 1492.
- **Naan** stekes på innsiden av en glovarm leirovn, en **tandoor**, i blant annet India og Pakistan.
- **Lefse** og flatbrød er norske svar på det samme spørsmålet.

Teff har ikke gluten. Bestemor har laget injeraen av *bare* teff, i en ren bolle, for Rimas skyld. Rima spiser fire.`,
    `### Ulike måter, samme respekt`,
    { f: F.bilde("bordskikk", { navn: true }), stor: true, t: "Pinner, bestikk eller hender. Ingen av delene er finere enn de andre." },
    `Injera er både tallerken, brød og skje. Gryterettene ligger oppå, og alle spiser fra det samme fatet. Du river av en bit med høyre hånd og plukker opp maten med den. Er du gjest og usikker, er det lov å se på de andre, eller å spørre: «Hvordan gjør dere det?»

### Naan uten leirovn

Arjun i 6B har med seg naan. Faren hans synes at panna er juks, men spiser tre.`,
    O({ tittel: "Naan i panna", porsjoner: 8, enhet: "brød", tid: "1 ¾ time", voksen: "ved panna", bilde: F.mat("naan", { b: 130 }), ting: [[7, "dl", "hvetemel"], [0.5, "pk.", "gjær"], [1, "ts", "sukker"], [1, "ts", "salt"], [1.5, "dl", "lunkent vann"], [1.5, "dl", "yoghurt naturell"], [2, "ss", "rapsolje"], "Til å pensle", [2, "ss", "smeltet smør"], [1, "ss", "hakket koriander eller persille"]], utstyr: ["bolle", "kjevle", "stekepanne med lokk", "stekespade", "pensel"], steg: ["Rør gjær og sukker ut i vannet. Ha i yoghurt, olje, salt og mel. Elt i 5–8 minutter.", "La deigen heve lunt i 1 time.", "Del i 8 biter. Kjevle dem til ovale brød, ½ cm tykke.", "Varm panna godt, uten fett. Legg i ett brød, og sett på lokket.", "Når det kommer store bobler etter 1–2 minutter, snur du brødet. Stek i 1–2 minutter til.", "Pensle med smør og urter."], tips: "Lokket holder på varmen, litt som i en tandoor. Uten melk: soyayoghurt og rapsolje i stedet for smør." }),
    `### Mat og tro

Mange velger mat etter religion eller etter hva de mener er riktig:`,
    { tab: [["Noen spiser", "Det betyr"], ["**halal**", "mat som er tillatt i islam. Ikke svin eller alkohol."], ["**kosher**", "mat etter jødiske regler. Ikke svin eller skalldyr, og kjøtt og melk holdes hver for seg."], ["uten storfe", "mange hinduer"], ["**vegetar**", "ikke kjøtt og fisk"], ["**vegansk**", "ingenting fra dyr"]], t: "Folk følger reglene på ulike måter." },
    `Yosefs familie er med i den ortodokse kirken. Mange der spiser ikke mat fra dyr på onsdager og fredager og i lange perioder før påske. Derfor kan bestemor lage linser på flere måter enn noen andre i Tangvik.`,
    { regel: "**Spør, ikke gjett.** Du kan ikke se på noen hva de spiser. To som har samme tro, kan følge reglene på helt ulike måter. «Er det noe du ikke spiser?» er et spørsmål som passer til *alle*.", navn: "En god vert" },
    `### Fest smaker

Når noe skal feires, kommer den beste maten fram.`,
    { rad: [{ f: F.festbord("id", { navn: true }), t: "**Id** kommer etter fastemåneden ramadan." }, { f: F.festbord("diwali", { navn: true }), t: "**Diwali** er hinduenes lysfest om høsten." }] },
    { rad: [{ f: F.festbord("nouruz", { navn: true }), t: "**Nouruz** er nyttår om våren i blant annet Iran og Afghanistan." }, { f: F.festbord("same", { navn: true }), t: "**Samefolkets dag** er 6. februar." }] },
    `Under **ramadan** faster mange muslimer fra det gryr av dag til sola går ned. Måltidet om kvelden heter **iftar**, og ofte begynner det med dadler og vann.

### Bollene er bereist

Kardemommen i skolebollen vokser i India. Kanelen kommer fra trær i Sør-Asia, og kokosen fra kysten i tropiske land. Krydder har reist med karavaner og skip i tusenvis av år. Uten dem hadde den norske bakeren hatt lite å lokke med.`,
    { f: F.bilde("krydderveien", { navn: true }), stor: true, t: "Krydder på et marked. Mye av dette har reist langt." },
    { gjor: "**Du trenger:** 1 ts hele spisskummenfrø eller kardemommekapsler, en tørr panne og en morter. En voksen er med ved komfyren.\n\n1. Lukt på krydderet slik det er.\n2. Rist det i panna på middels varme i 1–2 minutter. Rør hele tida. Lukt igjen.\n3. Støt det i morteren. Lukt en tredje gang.\n4. Gi lukten poeng fra 1 til 5 hver gang.\n\n**Hvorfor?** Duften sitter i oljer inne i krydderet. Varme og støting slipper dem ut. Derfor freser vi krydder i litt olje før resten går i gryta.", navn: "Forsøk: vekk krydderet" },
    `### To skiver til

Hjørnebrødet ligger ytterst på bordet. Bastian har bakt det helt alene. Tolle tar en skive, trykker på den med tommelen, lukter på skorpa og smaker.

– Bra hevet, sier han. – Men den skulle hatt fire minutter til.

Så tar han en skive til. Med ost.

Rima ser på Márjá. Márjá ser på Rima. *Han tåler brød.* Rima rynker panna. Så smiler hun, for det passer likevel. Det passer faktisk bedre enn før.`,
    { tenk: "Tolle går ut når melposen åpnes, men han spiser brød. Hva er forskjellen på mel i en pose og mel i et brød?", linjer: 3, svar: "Melet i posen er tørt og lett. Det virvler opp og blir til støv i lufta, som vi puster inn. I brødet er melet blitt bakt sammen med vann. Det støver ikke." }
  ], oppg: [
    { grad: 1, sp: "Sett sammen brød og land: injera, tortilla, lefse, naan. Norge, Mexico, India, Eritrea.", svar: "injera – Eritrea, tortilla – Mexico, lefse – Norge, naan – India" },
    { grad: 2, sp: "Hvorfor er det bedre å spørre «Er det noe du ikke spiser?» enn «Du er vel muslim, så du spiser vel ikke dette?»", linjer: 2, svar: "Det første passer til alle, også dem med allergi, og gjetter ikke. Det andre bygger på en antakelse om hvem noen er, og den kan være feil." },
    { grad: 4, sp: "Velg en matrett fra familien din eller fra noen du kjenner. Fortell hvor den kommer fra, når dere spiser den, og hvilke råvarer som har reist langt.", linjer: 6, svar: "Et godt svar forteller om sted, anledning og råvarer. For eksempel risengrynsgrøt: norsk julemat med ris fra Asia eller Italia og kanel fra Sør-Asia." },
    { grad: 5, sp: "Dere skal ha smaksbord for seks: én spiser halal, én er veganer, én har cøliaki, én er allergisk mot melk, og to spiser alt. Sett opp fire retter så alle kan spise minst tre av dem. Begrunn valget.", linjer: 7, svar: "For eksempel: Kikertgryte med ris (alle seks). Hummus med grønnsaksstaver (alle seks, men sjekk sesam). Fruktsalat (alle seks). Ovnslaks med potet, uten yoghurtsausen (ikke veganeren). Ikke svin, alkohol eller gelatin. Bruk glutenfri buljong, og ha egne skjeer til hver rett." }
  ] }
  ],
  sam: ["Mikrober trenger **vann, varme, næring og tid**. Konservering tar bort minst én av dem.", "**Tørrfisk** er bare tørket. **Klippfisk** er saltet og tørket. Røyking tørker utenpå og hemmer mikrober.", "**Sukker** binder vann, **syre** gjør det surt, og **kulde** stopper mikrobene uten å drepe dem.", "Raking, graving og speking overlater vi til voksne som kan det.", "Samisk matkultur bygger på å bruke hele dyret, på fisk ved kysten og på tørking og røyking. **Bidos** og **gáhkku** er levende mattradisjoner.", "Brød, spisemåter og høytidsmat er ulike fra sted til sted. Ingen er finere enn andre.", "**Spør, ikke gjett**, når du skal lage mat til andre."], samf: F.bilde("konservering", { navn: true, maks: 400 }) }
]);
}
