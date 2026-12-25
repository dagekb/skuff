/* Naturfag VG1 yrkesfag, kapittel 8: mikroorganismer. Tråden: kjølingen av suppa.
   Kilder: FHI (311 varslede utbrudd i 2025, norovirus i 145, av dem 134 i helseinstitusjoner; 48 timer etter oppkast og diaré; nye råd om hansker april 2026; MRSA 2025: 3157 personer, 2940 i 2024),
   Mattilsynet (over 70 °C, varmholding over 60 °C, 60 til 10 °C på høyst to timer, kjøl 4 °C), Semmelweis 1847 (18,3 % døde i april, 1,2 % i juli), Pasteur 1857, Fleming 1928.
   Kjølingen: 3 omganger à 32 L = 96 L, 96 : 0,3 = 320. 32 L fra 60 til 10 °C på 2 timer: 6720 kJ : 7200 s = 0,93 kW. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, KULL, TRE, TREM, STAAL, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, soylediagram, boks, staurer } = BOKER["natur-yf"].v;
/* ---------- Kjøleskapet ---------- */
const kjoleskap = () => { const hylle = y => strek(`M176 ${y}H470`, "#8aa0b0", 4); return fig(640, 330, R(160, 6, 326, 318, "#dfe8ee", 12, 3) + R(174, 20, 298, 290, "#f7fbfd", 6, 2) + hylle(110) + hylle(206) +
  E(238, 92, 46, 16, "#e9e4da", 2) + E(236, 76, 30, 17, "#f2c9b4", 2) + P("M262 74q22-10 26 4q-6 10-24 6Z", "#f2c9b4", 2) + TX(236, 46, "rå kylling", { s: 18 }) + seri(3, i => P(`M${250 + i * 9} ${118 + i * 18}q-5 8 0 12q5-4 0-12Z`, "#d98a7a", 1.2)) +
  R(352, 58, 84, 50, STAAL, 5, 2.4) + strek("M344 64h100", S, 3) + seri(3, i => strek(`M${372 + i * 22} 50q-6-8 0-14t0-10`, "#b9785f", 2.6)) +
  P("M206 176h92l-14 28h-64Z", "#e8eef2", 2.2) + seri(6, i => C(218 + i * 14, 172 - (i % 2) * 6, 9, i % 3 ? "#8dbb6c" : "#d9573f", 1.6)) + TX(252, 230, "salat, klar til bruk", { s: 17 }) +
  R(352, 150, 78, 54, "#f4e7b5", 4, 2.2) + TX(391, 184, "rester?", { s: 17 }) + seri(4, i => C(362 + i * 18, 158, 4, "#7f9f7a", 0)) +
  R(202, 254, 34, 54, "#fff", 3, 2) + R(246, 246, 26, 62, "#cfe3c3", 4, 2) + R(284, 268, 54, 40, "#e8c99b", 3, 2) +
  R(388, 262, 72, 34, KULL, 5, 2) + TX(424, 286, "9 °C", { s: 20, f: "#ffd76a" }), "Et åpent kjøleskap. Øverst ligger rå kylling som drypper ned på en bolle med ferdig salat. Ved siden av står en dampende kjele. En boks er merket rester med spørsmålstegn og har prikker på lokket. Termometeret viser 9 grader", 560); };
/* ---------- Et hårstrå og det som får plass: 8 piksler per mikrometer ---------- */
const haarstraa = () => { const y = 92; return fig(640, 214, R(40, 26, 560, 116, "#cfa678", 0, 2.4) + strek("M40 20V8M600 20V8M40 13H600", S, 2) + TX(320, 10 + 4, " ", {}) + R(218, 2, 204, 24, "#fff", 0, 0) + TX(320, 20, "et hårstrå: 70 µm", { s: 19 }) + E(150, y, 28, 22, "#f3e2b3", 2.2) + C(150, y, 7, "#a58a4a", 0) + C(174, y - 16, 9, "#f3e2b3", 2) + seri(1, () => `<rect x="348" y="${y - 6}" width="20" height="10" rx="5" fill="#7fb77e" stroke="${S}" stroke-width="1.8"/>`) + C(520, y, .7, "#8d1f1f", 0) + `<circle cx="520" cy="${y}" r="11" fill="none" stroke="#8d1f1f" stroke-width="2"/>` + TX(150, 170, "gjær", { s: 19 }) + TX(150, 194, "omtrent 6 µm", { s: 17, v: 500 }) + TX(358, 170, "bakterie", { s: 19 }) + TX(358, 194, "omtrent 2 µm", { s: 17, v: 500 }) + TX(520, 170, "virus (i ringen)", { s: 19 }) + TX(520, 194, "omtrent 0,1 µm", { s: 17, v: 500 }), "Et hårstrå på 70 mikrometer forstørret, med en gjærcelle på omtrent 6 mikrometer, en bakterie på 2 mikrometer og et virus på 0,1 mikrometer som så vidt synes som en prikk inne i en ring", 600); };
/* ---------- Smittekjeden ---------- */
const kjede = () => { const l = [["kilde", "syk person,\nrå kylling"], ["vei ut", "hoste, sår,\navføring"], ["vei videre", "hender,\nmat, dråper"], ["vei inn", "munn, øyne,\nsår"], ["mottaker", "en som ikke\ner beskyttet"]], f = ["#fbe3d6", "#fdf0c8", "#e2ecd5", "#dbe8f5", "#e6def2"]; return fig(640, 142, l.map(([a, b], i) => R(i * 129, 10, 118, 122, f[i], 26, 3) + (i ? `<rect x="${i * 129 - 17.5}" y="16" width="24" height="18" rx="9" fill="#fff" stroke="${S}" stroke-width="2.6"/>` : "") + TX(i * 129 + 59, 58, a, { s: 19 }) + TX(i * 129 + 59, 88, b, { s: 17, v: 500 })).join(""), "Smittekjeden med fem ledd: kilde, vei ut, vei videre, vei inn og mottaker", 620); };
const wien = () => soylediagram([["april", 18.3, "#d98a7a"], ["mai", 12.2, "#d98a7a"], ["juni", 2.2, "#9cc4a0"], ["juli", 1.2, "#9cc4a0"]], { b: 440, h: 230, xn: "", yn: "prosent av mødrene som døde", alt: "Søylediagram: 18,3 prosent i april 1847, 12,2 i mai, 2,2 i juni og 1,2 i juli" });
/* ---------- Temperaturstigen ---------- */
const stige = () => { const X = t => 60 + (t + 20) * 5.2; return fig(640, 206, [[-20, 0, "#b9d8ee"], [0, 4, "#cfe6d8"], [4, 8, "#f1ecc2"], [8, 60, "#f0a58c"], [60, 70, "#f6d9a8"], [70, 90, "#d9d9d9"]].map(([a, b, f]) => R(X(a), 74, X(b) - X(a), 44, f, 0, 1.8)).join("") + [-18, 4, 37, 60, 70].map(t => strek(`M${X(t)} 118v10`, S, 2.4) + TX(X(t), 148, t < 0 ? "−18" : t, { s: 19 })).join("") + TX(X(34), 102, "vokser fort", { s: 21 }) + [[-9, "pause"], [4, "nesten\nstille"], [58, "varm-\nholding"], [80, "de fleste\ndør"]].map(([t, n]) => TX(X(t), n.includes("\n") ? 32 : 54, n, { s: 18 })).join("") + strek(`M${X(65)} 58V72`, S, 1.6) + TX(628, 188, "temperatur i maten (°C)", { s: 17, a: "end", v: 500 }), "En temperaturstige. Ved minus 18 grader er bakteriene på pause, ved 4 grader står de nesten stille, mellom 8 og 60 vokser de fort, mellom 60 og 70 kan mat holdes varm, og over 70 dør de fleste", 600); };
const nedkjoling = () => diagram({ x: [0, 8, 1], y: [0, 80, 20], xn: "timer", yn: "temperatur i suppa (°C)", b: 520, h: 300, L: 46, serier: [{ p: [[0, 60], [1, 55.5], [2, 51.5], [4, 44.7], [6, 39.5], [8, 35.3]], f: ROD, punkt: false, navn: "60 liter i kjele på benken", sted: [4.9, 53] }, { p: [[0, 60], [.5, 36], [1, 21], [1.5, 11.5], [2, 5.4], [3, 3]], f: BLA, punkt: false, navn: "bokser på 5 liter i blåsekjøl", sted: [4.9, 14] }], ekstra: (X, Y) => `<rect x="${X(0)}" y="${Y(60)}" width="${X(8) - X(0)}" height="${Y(8) - Y(60)}" fill="#f0a58c" opacity=".28"/>` + strek(`M${X(2)} ${Y(66)}V${Y(0)}`, S, 2, 'stroke-dasharray="6 6"') + TX(X(2), Y(69), "grensen: 2 timer", { s: 16 }), alt: "Diagram over nedkjøling. 60 liter i en kjele på benken er fortsatt 35 grader etter 8 timer. Bokser på 5 liter i blåsekjøl er under 10 grader før 2 timer. Området mellom 8 og 60 grader er farget", maks: 520 });
/* ---------- Hinderløypa ---------- */
const hinder = () => { const bak = (x, y, trist) => `<rect x="${x - 25}" y="${y - 14}" width="50" height="28" rx="14" fill="#7fb77e" stroke="${S}" stroke-width="2.4"/>` + C(x + 6, y - 4, 2.6, S, 0) + C(x + 16, y - 4, 2.6, S, 0) + strek(trist ? `M${x + 5} ${y + 7}q6-6 12 0` : `M${x + 5} ${y + 4}q6 6 12 0`, S, 2) + strek(`M${x - 25} ${y}q-10-8-16 0t-14 0`, S, 2); return fig(640, 216, strek("M0 168H640", "#6f8f55", 5) + [["salt", 130, 40], ["syre", 236, 56], ["kulde", 342, 68], ["tørt", 448, 84], ["uten luft", 554, 98]].map(([n, x, h], i) => R(x - 6, 166 - h, 7, h, TREM, 0, 1.6) + R(x + 34, 166 - h, 7, h, TREM, 0, 1.6) + R(x - 12, 162 - h, 60, 13, ["#e8edf2", "#f3c566", "#a9d0ec", "#e3c9a0", "#cdbfe0"][i], 3, 2) + TX(x + 18, 200, n, { s: 19 })).join("") + bak(60, 150) + strek("M84 128Q148 60 196 142", S, 2, 'stroke-dasharray="4 6"') + bak(290, 150, true), "En bakterie foran en rekke hinder merket salt, syre, kulde, tørt og uten luft. Den har kommet over ett hinder og står foran det neste", 610); };
const kortmikro = () => { const l = [["kjede", "bryt ett ledd", "#fbe3d6"], ["hender", "rent før\nurent", "#fdf0c8"], ["mat", "under 4\nover 60", "#dbe8f5"], ["syk", "48 timer\nhjemme", "#e2ecd5"]]; return fig(640, 112, l.map(([a, b, f], i) => R(i * 162, 0, 154, 110, f, 8, 2) + TX(i * 162 + 77, 32, a, { s: 21 }) + TX(i * 162 + 77, 66, b, { s: 18.5, v: 500 })).join(""), "Fire kort. Kjede: bryt ett ledd. Hender: rent før urent. Mat: under 4 eller over 60 grader. Syk: 48 timer hjemme", 620); };

BOKER["natur-yf"].mer = [...(BOKER["natur-yf"].mer || []), () => [

/* ==================== 8 MIKROORGANISMER ==================== */
{ navn: "Mikroorganismer", f: kjoleskap(),
  laer: ["fortelle hva bakterier, virus og sopp gjør for kroppen, og mot den", "bruke smittekjeden til å velge tiltak på en arbeidsplass", "holde mat trygg med temperatur, tid og internkontroll", "forklare hvordan mikrober lager og tar vare på mat"],
  inn: [
    `Kjøleskapet på pauserommet. Alle bruker det. Ingen eier det.

Se på bildet i et halvt minutt før du leser videre. Hvor mange feil finner du? Skriv dem ned. Mot slutten av kapitlet ser du etter en gang til, og da finner du sannsynligvis flere.`,
    `Mikrober lager osten i skapet, ødelegger salaten ved siden av og holder deg frisk mens du leser. Mathias går på helse- og oppvekstfag og har fått ansvar for at ingen blir syke av festivalen. Han og Hodan har to store kjeler suppe og én ettermiddag.`
  ],
  del: [
  { navn: "De du aldri ser", ferd: ["nfy-mikroorganismer"], antall: [1, 1, 1, 1, 0], inn: [
    `I og på kroppen din bor det omtrent like mange bakterier som du har egne celler. Til sammen veier de rundt 200 gram, som en stor tomat. De fleste gjør ingenting galt. Mange gjør noe bra.

**Mikroorganismer**, eller mikrober, er alt levende som er for lite til å ses uten mikroskop. Tre typer møter du på jobb.`,
    { f: haarstraa(), t: "Alt i riktig forhold. 1 µm (mikrometer) er en tusendels millimeter." },
    { tab: [["Type", "Hva det er", "Hva som virker"], ["bakterie", "en hel celle uten kjerne, deler seg selv", "vask, varme, antibiotika"], ["virus", "arvestoff i en kappe, må inn i en levende celle", "vask, vaksine, noen medisiner"], ["sopp", "celler med kjerne, som gjær og mugg", "tørt miljø, soppmiddel"]] },
    `Forskjellen på bakterier og virus er ikke for spesielt interesserte. Den avgjør om medisinen virker.

### De som bor hos deg

**Normalfloraen** er mikrobene som alltid er på huden, i munnen og i tarmen. De tar plassen. Når det er fullt på bussen, kommer det ingen nye på. Tarmbakteriene bryter dessuten ned fiber du ikke klarer selv, og lager noen vitaminer. Blir floraen slått ut, for eksempel av antibiotika, kan andre ta over. Da får du diaré eller sopp.

Et hudråd til frisører og kokker: Når huden sprekker, forsvinner noen av de snille, og gule stafylokokker flytter inn i sprekkene. Et lite sår på fingeren til en kokk er derfor et matproblem, ikke bare et fingerproblem.

### Forsvar i lag

Hud, slim, tårer og magesyre stopper det meste. Kommer noe forbi, tar hvite blodceller over. Noen spiser inntrengeren. Andre lager **antistoffer**, som passer til akkurat den. Første gang tar det over en uke. Neste gang går det på et par dager, fordi noen av cellene husker.

En **vaksine** gir kroppen øvingen uten sykdommen. Den beskytter deg, og den beskytter dem du steller. Eldre, spedbarn og folk som får kreftbehandling, har et svakere forsvar. For dem er *din* vaksine en del av *deres* vern. I helseyrker blir du derfor tilbudt vaksine mot influensa hver høst.`,
    { f: F.bilde("forsvar", { navn: ["taarer", "slim", "spytt", "hud", "syre", "gode"], anim: false }), t: "Det ytre forsvaret stopper det meste før du merker det." },
    { eks: "På en avdeling bor 24 personer. Uten vaksine blir 1 av 4 smittet når influensaen kommer. Med vaksine halveres risikoen. Hvor mange færre blir smittet?", los: ["Uten: $24\\cdot\\dfrac{1}{4}=6$ personer.", "Med: $24\\cdot\\dfrac{1}{8}=3$ personer.", "Tre færre høres kanskje lite ut. For tre personer over 85 år kan det være forskjellen på en dårlig uke og et sykehusopphold.", "Smitter hver syk person dessuten færre videre, blir tallet enda lavere."] },
    `### Antibiotika og de som overlever

I 1928 kom Alexander Fleming tilbake fra ferie og fant muggsopp i en skål med bakterier. Rundt muggen var bakteriene døde. Det ble til penicillin. **Antibiotika** ødelegger noe bakterier har, og vi ikke har, som celleveggen. Virus har ingen cellevegg. Derfor hjelper ikke antibiotika mot forkjølelse, omgangssyke og influensa.`,
    { f: F.bilde("resistens", { navn: true, anim: false }), t: "Medisinen gjør ikke bakteriene sterkere. Den fjerner konkurrentene til dem som tålte den fra før." },
    `Bakterier som tåler medisinen, er **resistente**. MRSA er gule stafylokokker som tåler mange av de vanlige typene. I 2025 ble 3157 personer i Norge meldt med MRSA, 7 prosent flere enn året før (FHI). Det er fortsatt lite sammenlignet med mange land. Slik holder vi det lavt: håndhygiene, antibiotika bare når det trengs, og hele kuren slik legen har sagt.`,
    `### Mikrober på jobben

Ulike yrker møter ulike mikrober. Noen av dem kommer fra dyr eller jord, og noen bor i bygget.`,
    { tab: [["Yrke", "Hva du kan møte", "Hva du gjør"], ["bygg", "mugg i fuktige vegger", "støvmaske, finn lekkasjen først"], ["naturbruk", "flått, ringorm fra kalver", "sjekk huden, hansker, vask"], ["frisør", "sopp og lus", "rent utstyr til hver kunde"], ["rørlegger, idrettshall", "*Legionella* i dusjvann", "varmt vann, skyll det som står"], ["barnehage, helse", "forkjølelse, omgangssyke", "håndhygiene, hjemme når du er syk"]] },
    `*Legionella* er et godt eksempel på hvordan teknikk og helse henger sammen. Bakterien finnes i små mengder i vanlig vann, og der er den ufarlig. Men mellom 20 og 50 grader, i et rør som ikke blir brukt, kan den bli mange. Du blir ikke syk av å drikke den. Du blir syk av å *puste inn* den fine dusjen av dråper, og da kan den gi en alvorlig lungebetennelse. Derfor skal varmt vann være skikkelig varmt og kaldt vann kaldt. En dusj som har stått i ukevis, skylles med varmt vann før noen bruker den, uten at du puster inn dampen. En idrettshall om høsten har altså en mikrobiolog i vaktmesteren, enten hen vet det eller ikke.`,
    { feil: "«Jeg er så forkjølet at jeg trenger antibiotika.»", rett: "Forkjølelse skyldes virus. Antibiotika gjør deg ikke friskere, men kan gi diaré og flere resistente bakterier. Blir du mye verre etter noen dager, får høy feber eller pusteproblemer, er det grunn til å ringe lege. Da kan bakterier ha kommet i tillegg." },
    { snakk: "Noen arbeidsplasser krever vaksine for å jobbe tett på svake pasienter. Andre anbefaler bare. Hva taler for krav, og hva taler mot? Skill mellom det dere kan slå opp, og det som handler om verdier." }
  ], oppg: [
    { grad: 1, sp: "Bakterie, virus eller sopp?\na) gjær i en bolledeig\nb) influensa\nc) *E. coli*\nd) mugg på brødet", svar: "a) sopp\nb) virus\nc) bakterie\nd) sopp" },
    { grad: 2, sp: "Hvorfor virker ikke antibiotika mot omgangssyke?", svar: "Omgangssyke skyldes vanligvis norovirus. Antibiotika angriper deler av bakterier, for eksempel celleveggen. Virus har ikke slike deler." },
    { grad: 3, sp: "En bakterie er 2 µm lang. Hvor mange får plass på rekke over et hårstrå på 70 µm? Hvor mange på en millimeter?", svar: "70 : 2 = 35 over hårstrået. 1 mm er 1000 µm: 1000 : 2 = 500." },
    { grad: 4, sp: "Forklar en pårørende hvorfor bestemoren på sykehjemmet ikke får antibiotika for hosten sin, selv om de spør for tredje gang. Bruk en vennlig tone.", svar: "Eksempel: «Jeg skjønner at det er vondt å høre henne hoste. Legen har undersøkt henne og tror det er et virus. Antibiotika virker bare på bakterier, så det ville ikke hjulpet. Det kunne gitt henne diaré, og det er hardt for en på hennes alder. Neste gang hun virkelig trenger medisinen, er det viktig at den virker.\nVi måler temperaturen to ganger om dagen, hjelper henne å drikke og sier fra til legen hvis hun får feber eller puster tyngre.»\nJeg lover ikke noe om diagnosen selv, for den er det legen som setter." },
    { grad: 5, sp: "Drøft påstanden «Barn har godt av litt skitt, så barnehager vasker for mye.» Skill mellom ulike slags mikrober og ulike situasjoner.", svar: "Noe riktig: De fleste mikrober er ufarlige, og kroppen trenger en variert normalflora. Lek med jord, dyr og andre barn er bra.\nMen: Skitt er ikke én ting. Sandkassa er noe annet enn et stellebord. Avføring, oppkast og rå kylling inneholder mikrober som gir sykdom, og ingen har godt av dem.\nDerfor: vask hender etter toalett, før mat og etter stell. La være å desinfisere alt annet hele tida. Barna kan ha møkkete bukser og rene hender på samme tid.\nBarn med svakt forsvar må det tas særlig hensyn til." }
  ] },

  { navn: "Bryt kjeden", ferd: ["nfy-smittevern"], antall: [1, 1, 1, 1, 0], inn: [
    `Wien, 1847. På fødeavdelingen til legene dør nesten hver femte mor. På avdelingen ved siden av, der jordmødrene arbeider, dør langt færre. Kvinner ber på knærne om å få slippe å komme til legene.

Legen Ignaz Semmelweis leter etter forskjellen. Legene kommer rett fra likstua, der de har undersøkt døde. Det gjør ikke jordmødrene. I midten av mai setter han fram en skål med klorvann og ber alle vaske hendene.`,
    { f: wien(), t: "Avdelingen til Semmelweis i 1847. Håndvasken begynte i midten av mai." },
    `Ingen visste ennå hva bakterier gjorde. Semmelweis hadde bare tallene, og mange kolleger ble fornærmet over å få høre at det var *deres* hender. Han fikk rett lenge etter at han var død. Det er verdt å huske neste gang noen sier «vi har alltid gjort det sånn».

### Fem ledd

For at noen skal bli smittet, må fem ledd henge sammen. Bryter du ett, stopper det.`,
    { f: kjede(), t: "Smittekjeden." },
    { tab: [["Ledd", "Slik bryter du det"], ["kilde", "syke blir hjemme, rå mat holdes for seg"], ["vei ut", "host i albuen, dekk til sår"], ["vei videre", "håndhygiene, rent utstyr, avstand"], ["vei inn", "hansker, briller, munnbind"], ["mottaker", "vaksine, god søvn og mat"]] },
    `De vanligste veiene er **dråper** (hoste og nys, som regel under en meter eller to), **kontakt** (hender, dørhåndtak, sakser) og **mat og vann**. Noen få sykdommer smitter med luft over lengre avstand, og noen gjennom blod.

### Hendene

Håndhygiene er det enkelttiltaket som betyr mest. I helsetjenesten brukes mest sprit, for det går fort og tørker mindre ut.`,
    { regel: "**Sprit** når hendene ser rene ut. Nok til at de er våte i 20–30 sekunder.\n\n**Såpe og vann** når hendene er synlig skitne, etter toalettbesøk, og når noen har oppkast eller diaré. Norovirus tåler sprit godt. Såpen dreper dem ikke, men vannet tar dem med seg ut av rommet.\n\n**Når?** Før du tar på den du skal stelle, før rene oppgaver, etter kroppsvæsker, og etter at du er ferdig." },
    `Tommelen, fingertuppene og mellom fingrene blir oftest glemt. Ringer, lange negler og klokker gjør at mikrobene får bli.

### Hansker er ikke magi

Hansker har du på når du kan komme borti blod, avføring, sår eller slimhinner. Mange bruker dem ellers også, for sikkerhets skyld. Men en hånd med hanske tar på de samme dørhåndtakene som en hånd uten. I april 2026 endret Folkehelseinstituttet rådene: Slutt med hansker på rutine, og bruk dem når det er en grunn. Unødvendig bruk fører til at folk desinfiserer hendene sjeldnere, og kan gi *mer* smitte.`,
    { eks: "En vikar har på seg samme par hansker mens hen hjelper tre beboere, fordi «da er jeg beskyttet». Hva er galt?", los: ["Vikaren er kanskje beskyttet. Beboer nummer to og tre er ikke det. Hansken er blitt *vei videre*.", "Riktig: hansker av, sprit på hendene, nye hansker bare hvis neste oppgave krever det.", "Hansker har små hull, og hendene blir forurenset når de tas av. Derfor håndhygiene etterpå, alltid.", "Miljø: Hansker som ikke trengs, er også avfall som ikke trengs."] },
    `### Fra rent til urent

Vask i riktig rekkefølge: det reneste først, det skitneste sist. Tar du toalettet først og vasken etterpå med samme klut, har du flyttet problemet. Skitt må bort før du desinfiserer, for middelet bruker opp seg selv på skitten (kapittel 7). Rent tøy og skittent tøy møtes aldri.

I salongen er det samme tanke: rent håndkle til hver kunde, kammer og sakser rengjort *og så* desinfisert, og nytt blad der huden kan bli skåret. Stikker du deg på noe med blod på, vasker du med såpe og rennende vann og tar kontakt med lege eller legevakt med en gang. Ikke vent til i morgen. Noe av behandlingen må starte raskt.

### Når du er syk

Norovirus er mesteren. Under hundre virus kan være nok til å bli smittet, og én oppkast inneholder millioner. I 2025 ble det varslet 311 utbrudd av smittsomme sykdommer i Norge, og norovirus sto bak nesten halvparten, 145 av dem (FHI).`,
    { regel: "Jobber du med **mat, syke eller små barn**, og har hatt oppkast eller diaré, skal du ikke på jobb før det har gått **48 timer** etter at du ble frisk. Du skiller ut virus selv om du føler deg fin.", navn: "48-timersregelen" },
    { eks: "Mathias skriver vaktliste. En av vaktene ble kvitt omgangssyken torsdag klokka 14. Når kan hen stå på kjøkkenet igjen?", los: ["48 timer er to hele døgn: lørdag klokka 14.", "Fredag er for tidlig, også når hen føler seg helt frisk, og også når det mangler folk.", "Mathias skriver nederst på lista: *Er du syk, ringer du meg. Ingen blir sure.* Det siste er det viktigste. En regel som folk skjuler seg for, stopper ingenting."] },
    { gjor: "Test håndvasken. Gni litt matolje blandet med kanel over hele hendene. Vask med kaldt vann uten såpe i fem sekunder, se etter, og fortsett: ti sekunder med såpe, så tjue sekunder til. Hvor sitter kanelen igjen til slutt? Be en annen gjøre det samme, og sammenlign. Hva i forsøket ligner på mikrober, og hva gjør det ikke?", navn: "Hvor glemmer du å vaske?" }
  ], oppg: [
    { grad: 1, sp: "Hva brukes når hendene er synlig skitne?\na) sprit\nb) såpe og vann\nc) hansker utenpå\nd) våtserviett", svar: "b) såpe og vann" },
    { grad: 2, sp: "Hvilket ledd i smittekjeden brytes?\na) En kokk med feber blir hjemme.\nb) Du hoster i albuen.\nc) En hjelpepleier er vaksinert.\nd) Saksa desinfiseres.", svar: "a) kilde\nb) vei ut\nc) mottaker\nd) vei videre" },
    { grad: 3, sp: "Bruk søylene fra Wien. Hvis 250 kvinner fødte i april og 250 i juli, hvor mange færre døde i juli?", svar: "April: 250 · 0,183 ≈ 46. Juli: 250 · 0,012 = 3. Omtrent 43 færre." },
    { grad: 4, sp: "Var tallene fra Semmelweis et bevis? Skriv hva som taler for at håndvasken var årsaken, og hvilken annen undersøkelse du ville bedt om.", svar: "For: Dødeligheten falt rett etter at vasken begynte, fra 12 til 2 prosent. Den andre avdelingen, der ingen kom fra likstua, hadde lave tall hele tida. Det passer med en forklaring om noe på hendene.\nUsikkert: Andre ting kan ha endret seg på samme tid, som årstid eller hvem som ble lagt inn.\nBedre: Se på tall for flere år, og se om de stiger igjen når noen slutter å vaske seg. Sammenlign med avdelingen ved siden av i de samme månedene. (Å la halvparten av legene la være å vaske seg, er uetisk når du har grunn til å tro at det dreper.)" },
    { grad: 5, sp: "En barnehage har hatt tre runder med omgangssyke på to måneder. Lag en plan med ett tiltak for hvert av de fem leddene. Ranger dem etter hva du tror har mest å si, og ta med hva foreldrene må få vite.", svar: "Eksempel:\nKilde: Barn og ansatte hjemme i 48 timer etter siste oppkast.\nVei ut: Stell og oppkast håndteres av én person med hansker og forkle, og bleier rett i lukket pose.\nVei videre: Såpe og vann ved ankomst, før mat og etter do. Leker som puttes i munnen, vaskes hver dag. Klor på toaletter.\nVei inn: Ingen felles fat der alle tar med fingrene.\nMottaker: Det finnes ikke vaksine mot norovirus som barna får, så her er det lite å gjøre.\nRangering: 48-timersregelen først, så håndvask, så stell. Det nytter lite å vaske leker hvis syke barn kommer tilbake for tidlig.\nForeldrene: regelen, hvorfor den gjelder også når barnet leker igjen, og at det er lov å ringe og spørre. Barnehagen bør også si fra til kommuneoverlegen." }
  ] },

  { navn: "Hundre munner og ett kjøkken", ferd: ["nfy-mattrygghet"], antall: [1, 1, 1, 1, 0], inn: [
    `En kokk har en makt folk sjelden tenker på. Hundrevis av gjester putter det hen lager, rett inn i munnen. De fleste matforgiftninger skyldes fire feil: for lite varme, for langsom kjøling, rått som møter ferdig, og folk som er syke på jobb.

### Fra tusen til fire millioner

En bakterie formerer seg ved å dele seg i to. Under gode forhold tar det 20 minutter.`,
    { eks: "Det er 1000 bakterier i en kyllingsalat. Hvor mange er det etter fire timer på et varmt bord, hvis de dobler seg hvert 20. minutt?", los: ["Tre doblinger i timen: $3\\cdot4=12$ doblinger.", "$1000\\cdot2^{12}=1000\\cdot4096=4\\,096\\,000$.", "Etter tre timer var det 512 000. Det meste skjer altså på slutten. Derfor hjelper det lite å si at «den har bare stått *litt* for lenge»."] },
    { f: stige(), t: "Bakterier etter temperatur. Grensene er de som brukes på kjøkken." },
    { regel: "- Kjøl: **4 °C** eller kaldere.\n- Oppvarming: over **70 °C** i midten.\n- Varmholding: over **60 °C**.\n- Nedkjøling: fra 60 til 10 °C på **høyst to timer**.\n- Frys: −18 °C. Frysing setter bakteriene på pause. Den dreper dem ikke.", navn: "Tallene du skal kunne i søvne" },
    { sim: "bakterievekst", o: { temp: 37, mat: "mye" }, tid: 5, t: "Vekst ved 37 °C. Mat som står i romtemperatur, ligger litt lavere, men går samme vei." },
    `### Nedkjølingsfella

Varm mat i en stor kjele er et av de beste stedene i verden å være bakterie. Den er lun, våt og full av næring, og den kjøles sakte, for varmen fra midten må gjennom alt det andre før den kommer ut. Det er kapittel 5 om igjen: En stor klump har mye innhold og lite overflate.`,
    { f: nedkjoling(), t: "Samme suppe, to måter. Det røde området er der bakteriene vokser fort." },
    `Slik gjør du: Del i små, lave bokser. Bruk blåsekjøl eller et bad med is og vann, og rør om. Sett aldri en stor, varm gryte rett i kjøleskapet. Den varmer opp melka til de andre.

### Gift som tåler koking

Noen bakterier lager **gift** i maten. *Bacillus cereus* gjør det i ris og pasta som står lunkent. Gule stafylokokker gjør det i mat som en kokk med sår på hånda har tatt på. Giftene tåler koking. Da er det for sent å varme opp på nytt, selv om alle bakteriene dør. Noen lager også **sporer**, en slags hvileform som overlever koking og våkner når maten blir lunken igjen.`,
    { tab: [["Mikrobe", "Finnes ofte i", "Stoppes av"], ["*Campylobacter*", "rå kylling, urenset vann", "gjennomsteking, rene fjøler"], ["*Salmonella*", "utenlandsk kjøtt og egg, spirer", "over 70 °C"], ["*Listeria*", "røkelaks, rakfisk, myk ost", "kort lagring, gravide lar være"], ["*Bacillus cereus*", "ris og pasta", "rask kjøling"], ["norovirus", "hender, rå østers", "såpe, 48 timer hjemme"]] },
    `*Listeria* er spesiell: Den vokser også i kjøleskapet, bare saktere. For de fleste er den ufarlig, men for gravide, eldre og syke kan den være svært alvorlig. Derfor er datoen på røkelaksen viktigere på et sykehjem enn hjemme hos deg.

### Rått og ferdig

**Kryssmitte** er når bakterier flyttes fra rå mat til mat som er klar til å spises. Egen fjøl til rått kjøtt. Vask hender og kniv imellom. Rått ligger nederst i kjøleskapet, så det ikke kan dryppe på noe. Og skyll aldri kyllingen: Vannet spruter bakteriene en meter utover, og stekepanna tar dem uansett.

### Gjesten som ikke tåler

Allergener er ikke mikrober, men de hører hjemme i samme system. Serveringssteder skal opplyse skriftlig om 14 allergener. Er du i tvil, sier du «jeg vet ikke, jeg sjekker». Du gjetter aldri. Hovner en gjest opp i ansiktet eller får pustevansker, ringer du 113, og gjesten bruker adrenalinpennen hvis hen har en.

### Skriv det ned

**Internkontroll** betyr at bedriften skriver ned hva som kan gå galt, hvordan det hindres, og hva dere gjør når det skjer likevel. Metoden for mat heter **HACCP**. De stedene der dere *må* ha kontroll, kalles kritiske styringspunkter.`,
    { tab: [["Steg", "Suppa til Hodan"], ["finn faren", "bakterier vokser mens den kjøles"], ["kritisk punkt", "nedkjølingen"], ["grense", "fra 60 til 10 °C på 2 timer"], ["mål", "termometer i midten hvert 30. minutt, skriv ned"], ["rett opp", "for tregt: mer is, mindre bokser. Over tida: kast"]] },
    `«Kast» står der med vilje. Skriver du ikke på forhånd hva du gjør når det går galt, kommer noen til å finne på noe klokka elleve om kvelden når de er slitne.`,
    { eks: "Hodan måler suppa: 60 °C klokka 15.00, 31 °C klokka 15.45 og 18 °C klokka 16.30. Rekker hun det?", los: ["Hun har til klokka 17.00.", "Første 45 minutter: 29 grader. Neste 45: 13 grader. Det går saktere jo nærmere kjøletemperaturen den kommer.", "På de siste 30 minuttene trengs 8 grader. Følger det mønsteret, blir det kanskje bare 4 eller 5.", "Hun rekker det trolig *ikke* uten å gjøre noe. Hun flytter boksene fra hverandre, rører om og måler igjen klokka 16.45.", "Det er derfor vi måler underveis, og ikke bare til slutt."] }
  ], oppg: [
    { grad: 1, sp: "Hvilken temperatur skal et kjøleskap ha?", svar: "4 °C eller kaldere." },
    { grad: 2, sp: "Det er 500 bakterier i en saus. De dobler seg hver halvtime. Hvor mange er det etter tre timer?", svar: "6 doblinger: 500 · 64 = 32 000." },
    { grad: 3, sp: "Finn minst fire feil i kjøleskapet først i kapitlet, og si hvordan hver av dem rettes.", svar: "1. Rå kylling ligger øverst og drypper på salaten. Legg den nederst i en tett boks, og kast salaten.\n2. En varm kjele står i skapet og varmer opp resten. Kjøl den ned utenfor, i små bokser.\n3. Det er 9 °C. Still ned til 4.\n4. Boksen med rester har ikke navn eller dato, og det vokser noe på den. Kast den, og innfør merking.\nFlere: Salaten har ikke lokk. Ingen har ansvar for skapet." },
    { grad: 4, sp: "En lærling har latt 10 liter kokt ris stå på benken fra klokka 11 til 16. Hen foreslår å steke den godt, «så dør alt». Hva svarer du, og hva gjør dere neste gang?", svar: "Den må kastes. *Bacillus cereus* kan ha laget gift i risen mens den var lunken, og giften tåler steking. At bakteriene dør, hjelper ikke.\nNeste gang: Kok mindre, spre risen på et brett så den kjøles fort, og sett den kaldt innen to timer. Eller hold den over 60 °C. Skriv klokkeslettet på en lapp når noe settes på benken.\nJeg ville også takket for at lærlingen sa fra om tida." },
    { grad: 5, sp: "Lag en HACCP-tabell for en matvogn som selger kyllingwraps på et torg i juli. Velg tre kritiske punkter, med grense, måling og hva som skjer når grensen brytes.", svar: "Eksempel:\n1. Rå kylling under transport: ≤ 4 °C. Mål ved ankomst og hver time. Over 4: mer is. Over 8 i mer enn kort tid: kast.\n2. Steking: over 70 °C i midten av det tykkeste stykket. Mål i hver omgang. Under: stek videre og mål på nytt.\n3. Ferdig kylling: over 60 °C i varmeskap. Mål hvert 30. minutt. Under 60: varm til over 70 med en gang, eller kast hvis du ikke vet hvor lenge.\nI tillegg: to fjøler, vann og såpe i vogna, allergenliste på veggen, og at den som tar betalt, ikke tar i maten.\nGode svar har tall, tidspunkt og en tydelig regel for når noe kastes." }
  ] },

  { navn: "Mikrober på lønningslista", ferd: ["nfy-gjaering"], antall: [1, 1, 1, 1, 0], inn: [
    `Folk har bakt, brygget og ystet i tusenvis av år uten å vite at mikrober finnes. De visste bare at en klatt av gårsdagens deig gjorde noe med dagens. I 1857 viste Louis Pasteur at det var levende organismer som gjorde jobben. I dag velger bakeren og ysteren mikrobene sine omtrent som man ansetter folk: Hvem passer til oppgaven, og hva trenger de for å trives?

### Gjær

**Gjær** er en encellet sopp som spiser sukker. Uten nok oksygen lager den **etanol** og karbondioksid. Det heter **gjæring**.

$$\\text{C}_6\\text{H}_{12}\\text{O}_6\\rightarrow2\\,\\text{C}_2\\text{H}_5\\text{OH}+2\\,\\text{CO}_2$$`,
    { f: F.bilde("gjaer", { navn: true, anim: false }), t: "Ballongen fylles av gassen gjæren lager." },
    `I brød er det gassen vi vil ha. Den blåser opp bobler i deigen, og glutenet er tyggegummien som holder på dem. Alkoholen fordamper i ovnen. Derfor lukter det slik av en bakst som er i gang.`,
    { eks: "Hvor mye gass kan gjæren lage av 10 gram druesukker? 180 gram sukker gir 88 gram CO₂, og 44 gram CO₂ fyller omtrent 24 liter ved romtemperatur.", los: ["CO₂: $10\\cdot\\dfrac{88}{180}\\approx4{,}9$ gram.", "Volum: $\\dfrac{4{,}9}{44}\\cdot24\\approx2{,}7$ liter.", "En spiseskje sukker blir til nesten tre liter gass. Det er mer enn nok til å heve et brød, selv om mye slipper ut."] },
    `### Temperaturen er gasspedalen`,
    { tab: [["Temperatur", "Tid til dobbel størrelse"], ["4 °C", "omtrent 12 timer"], ["22 °C", "omtrent 90 minutter"], ["30 °C", "omtrent 45 minutter"], ["65 °C", "hever ikke"]] },
    `Kald heving gir mer smak, for bakterier og enzymer rekker å lage flere stoffer mens gjæren går sakte. Et bakeri kan sette deigen i kjølerommet om kvelden og steke den om morgenen. Det er god smak og en mye bedre vaktplan. Over omtrent 50 grader begynner gjæren å dø. Derfor skal vannet være fingervarmt og ikke varmt.

### Melkesyrebakterier

**Melkesyrebakterier** gjør sukker til melkesyre. Det skjer i yoghurt, ost, surdeig, surkål og spekepølse. Syra gjør tre ting på en gang: Den gir smak, den får proteinene i melka til å stivne (denaturering, kapittel 7), og den gjør det umulig for mange andre bakterier å bo der. Melkesyrebakteriene rydder huset for konkurrentene sine.`,
    { f: flytkort([["varm melk\n(42 °C)", "#fbe3d6"], ["kultur\nrøres inn", "#fdf0c8"], ["8 timer\nvarmt", "#e2ecd5"], ["pH synker,\ndet stivner", "#dbe8f5"], ["kaldt", "#e6def2"]], { h: 88, s: 16, alt: "Fem kort med piler: varm melk på 42 grader, kultur røres inn, 8 timer varmt, pH synker og det stivner, kaldt" }), t: "Yoghurt i fem steg. Melka varmes først til over 80 °C, så andre bakterier dør, og kjøles til 42." },
    { eks: "Hodan vil lage surkål til 30 porsjoner på 80 gram. Kålen skal ha 2 prosent salt. Hvor mye salt?", los: ["Kål: $30\\cdot80=2400$ gram.", "Salt: $2400\\cdot0{,}02=48$ gram.", "Saltet trekker vann ut av kålen og holder uønskede bakterier unna til melkesyra har tatt over. Kålen skal ligge under laken hele tida, for mugg trenger luft.", "For lite salt kan gi feil mikrober. For mye stopper også de vi vil ha. Vei det, ikke bruk øyemål."] },
    `### Å gjøre livet vanskelig

Konservering er det motsatte av gjæring: å gjøre maten til et dårlig sted å bo. Hvert tiltak er et hinder. Få mikrober hopper over alle.`,
    { f: hinder(), t: "Spekepølse har fire av fem hinder: salt, syre, tørt og uten luft inni." },
    `Hermetikk bruker et annet triks: Varm opp i en lukket boks, så alt inni dør og ingenting nytt kommer inn. Metoden kom rundt 1810, femti år før noen kunne forklare den.

### To slags mugg

Muggen i blåmuggost er valgt ut, testet og trygg. Muggen på syltetøyet har kommet av seg selv, og noen slike lager gift. Trådene går lenger inn enn det du ser. Kast hele glasset. På en hard ost kan du skjære bort et par centimeter rundt, for trådene kommer ikke så lett gjennom.

### Den farligste`,
    { regel: "*Clostridium botulinum* lager en av verdens sterkeste gifter. Den trives der det er **lite luft, lite salt, lite syre og ikke kaldt**.\n\nI Norge har hjemmelaget rakfisk og spekemat vært de vanligste kildene. Hvitløk i olje på benken er også et godt sted for den.\n\nBruk en kontrollert oppskrift, nok salt eller syre, og hold det kaldt *hele* tida. Får noen dobbeltsyn, hengende øyelokk eller vansker med å svelge etter slik mat: Ring 113.\n\nGi aldri honning til barn under ett år. Sporer som er ufarlige for deg, kan spire i en babymage.", navn: "Botulisme" },
    { feil: "«Det er hjemmelaget og uten tilsetningsstoffer, så det er tryggere.»", rett: "Tilsetningsstoffer i spekemat, som nitritt, er der blant annet for å stoppe nettopp *Clostridium botulinum*. Hjemmelaget kan være utmerket, men da må salt, syre og temperatur gjøre jobben, og de må måles. «Naturlig» sier ingenting om hva som vokser i glasset." },
    { gjor: "Sett tre like deiger: 100 gram mel, 65 gram vann, 2 gram gjær og en klype salt i hver. Legg dem i tre høye glass, og sett en strikk der deigen står. Ett glass i kjøleskapet, ett på benken og ett i en bolle med vann på 35 °C. Mål høyden hvert 15. minutt i to timer, og tegn en kurve for hver. La glasset i kjøleskapet stå til neste dag. Stek alle tre, og smak blindt. Hvilken vant?", navn: "Tre deiger" }
  ], oppg: [
    { grad: 1, sp: "Hva lager gjær av sukker når den har lite oksygen?", svar: "Etanol (alkohol) og karbondioksid." },
    { grad: 2, sp: "Hvilke hinder brukes?\na) syltet agurk i kjøleskap\nb) tørrfisk\nc) vakuumpakket spekeskinke\nd) frosne bær", svar: "a) syre og kulde (og litt salt og sukker)\nb) tørt\nc) salt, tørt og uten luft\nd) kulde" },
    { grad: 3, sp: "En baker har deig som er klar på 45 minutter ved 30 °C. Butikken åpner klokka 7, og steking og kjøling tar en time og et kvarter. Når må deigen settes ved 30 °C, og når må den settes ved 4 °C (12 timer)?", svar: "Heving må være ferdig klokka 5.45.\n30 °C: klokka 5.00.\n4 °C: klokka 17.45 dagen før." },
    { grad: 4, sp: "En yoghurt ble aldri fast. Skriv tre mulige årsaker, og foreslå hvordan du finner ut hvilken det var ved å endre én ting om gangen.", svar: "1. Melka var for varm da kulturen ble rørt inn, og bakteriene døde.\n2. Den sto for kaldt eller for kort tid.\n3. Kulturen var gammel og hadde få levende bakterier.\nForsøk: Lag fire små glass. Ett helt etter oppskriften med ny kultur (kontroll). Ett med gammel kultur. Ett som settes i romtemperatur. Ett der melka er 60 °C når kulturen røres inn. Alt annet likt. Mål pH etter 4 og 8 timer. Glasset som ligner på det mislykkede, peker mot årsaken." },
    { grad: 5, sp: "En restaurant vil servere egen rakfisk med lavt saltinnhold fordi «gjestene synes den tradisjonelle er for salt». Vurder forslaget, og kom med et alternativ som gir kokken det hen vil ha.", svar: "Rakfisk modnes i lake uten luft, over lang tid, og den er lite sur. Da er salt og kulde de to viktigste hindrene mot *Clostridium botulinum*. Fjerner du det ene, må det andre være helt sikkert, og det er vanskelig å garantere i måneder. Giften kan ikke luktes i noe som uansett lukter sterkt.\nVurdering: Ikke gjør det uten fagfolk og prøver i laboratorium. Følgen kan være død, og da er selv liten sannsynlighet for mye (risikomatrisen i kapittel 1).\nAlternativ: Kjøp rakfisk fra en godkjent produsent, og server mindre biter med mye tilbehør (rømme, potet, lefse), så retten smaker mildere. Eller sylt en annen fisk i eddik, der syra er hinderet.\nGravide bør uansett få vite at de ikke skal spise rakfisk." }
  ] },

  { navn: "Test deg selv", km: "KM13909 KM13926", inn: [
    `### Stauren til Mathias

Suppa kokes fredag formiddag, kjøles om ettermiddagen og varmes opp lørdag. Alt må gjennom det kritiske punktet: fra 60 til 10 grader på to timer.

Skolekjøkkenet har en blåsekjøl. Den klarer 32 liter om gangen når suppa er fordelt i bokser på 5 liter. Kokkelæreren er der til klokka ni om kvelden. Da rekker de tre omganger.`,
    { eks: "Hvor mange porsjoner på 3 desiliter kan de kjøle trygt?", los: ["$3\\cdot32=96$ liter.", "$96:0{,}3=320$ porsjoner.", "Det er 40 færre enn på stauren til Hodan. Det hjelper ikke å koke mer enn du kan kjøle. De som jobber, får ta med matpakke."], navn: "Tallet på døra: kjølingen" },
    { f: staurer(8), t: "Åtte staurer. Mathias skriver «320 gjester»." },
    { eks: "Hvor stor effekt må blåsekjølen ha for å kjøle 32 liter fra 60 til 10 °C på to timer?", los: ["Varme ut: $32\\cdot4{,}2\\cdot50=6720$ kJ.", "Tid: 2 timer er 7200 sekunder.", "$6720:7200\\approx0{,}93$ kW. Omtrent som en panelovn, bare motsatt vei."], navn: "Kontroll med kapittel 5" },
    `Så lager de timeplanen for fredagen.`,
    { tab: [["Klokka", "Omgang", "Resten av suppa"], ["15–17", "1: 32 liter", "over 60 °C i kjelen"], ["17–19", "2: 32 liter", "over 60 °C i kjelen"], ["19–21", "3: 32 liter", "tomt"]], t: "Suppe som venter, må holdes varm. Den må aldri stå lunken." },
    `Se på den siste kolonnen. Den er lett å glemme, for det er ikke den som er gøy. Men mens første omgang kjøles, står 64 liter og venter. Skrur noen av platen for å spare strøm, begynner klokka å gå for den suppa også. Platen står på til kjelen er tom.

Lørdag varmes suppa opp til over 70 grader i midten, og så holdes den over 60 mens den serveres. Det som er igjen i serveringskjelen når kvelden er slutt, kjøles ikke en gang til. Én runde ned og én opp er grensen de har satt.

De prøver planen på forhånd med vann i stedet for suppe. Termometeret viser at de ytterste boksene er kalde etter en time, mens de i midten av stabelen bruker nesten to. Luft må kunne gå mellom dem. Fra da av står boksene med to fingres avstand.`,
    `«Hva om vi hadde brukt den store kjelen og satt den ute?» spør Emil. «Det er jo kaldt.»

Hodan peker på den røde kurven i 8C. Kaldt ute hjelper ikke når varmen må gjennom førti centimeter suppe.

### Etterforskeren

Når mange blir syke etter samme måltid, leter fagfolk ikke med mikroskop først. De leter med en tabell.`,
    { eks: "Etter en bryllupsfest ble 39 av 70 gjester syke. Hvilken rett var trolig årsaken?", navn: "Mønstersvar: finn kilden", f: F.soyler([["laks", 56], ["kylling", 90], ["kake", 55]], { over: true, enhet: "%" }).replace(/max-width:\d+px/, "max-width:330px"), los: ["Spurte om hva de spiste: Av 40 som spiste kylling, ble 36 syke. Av 30 som *ikke* gjorde det, ble 3 syke.", "Kylling: $36:40=90$ prosent. Uten kylling: $3:30=10$ prosent. Risikoen er ni ganger så stor.", "Laks: 28 av 50 syke (56 prosent). Uten laks: 11 av 20 (55 prosent). Ingen forskjell. Mange syke spiste laks, men bare fordi nesten alle gjorde det.", "**Konklusjon:** Kyllingen er mistenkt. De tre som ble syke uten kylling, kan ha fått smitte fra et serveringsfat eller en annen person.", "**Neste steg:** Spør kjøkkenet om temperatur og tid, og send rester til laboratoriet. Tabellen peker. Prøven avgjør."] },
    `Se på laksen en gang til. Over halvparten av dem som spiste den, ble syke. Hadde du bare fått det tallet, ville du ha dømt feil fisk. Du må alltid spørre: *sammenlignet med hva?* Det er den samme kontrollen som i forsøkene i kapittel 1.

### Når det likevel skjer

Mathias har en side til i permen. Blir noen syke på festivalen: Personen får et eget toalett, og en vakt blir der. Den som vasker, har hansker og forkle, og bruker papir før klor. Kjøkkenet får beskjed med en gang. Er det flere enn to med samme symptomer, ringer læreren legevakta (116 117), som varsler kommuneoverlegen. Er noen alvorlig syke, er det 113.

Han håper at ingen får bruk for siden. Men han skriver den på forhånd, for ingen tenker klart med en bøtte i hånda.

### Blandede oppgaver`,
    { regel: "- Er det virus? Da hjelper ikke antibiotika.\n- Smitte? Tegn de fem leddene, og finn det som er lettest å bryte.\n- Mat? Spør om temperatur *og* tid. Er det laget gift, redder ikke koking noe.\n- Mange syke? Sammenlign dem som spiste, med dem som ikke gjorde det.", navn: "Kjenn igjen oppgaven" }
  ], oppg: [
    { grad: 1, sp: "Hvor lenge skal en kokk være hjemme etter siste oppkast?", svar: "48 timer." },
    { grad: 2, sp: "Skriv i riktig rekkefølge: desinfiser, fjern synlig skitt, la middelet virke, vask med såpe.", svar: "Fjern synlig skitt → vask med såpe → desinfiser → la middelet virke." },
    { grad: 3, sp: "En blåsekjøl klarer 20 liter på to timer. Et kjøkken har 90 liter gryterett. Hvor mange omganger trengs, og hvor lang tid tar det?", svar: "90 : 20 = 4,5, altså 5 omganger. 5 · 2 = 10 timer. Det er for lenge. Resten må holdes over 60 °C mens den venter, eller kjøkkenet må lage mindre." },
    { grad: 3, sp: "På en klassetur ble 12 av 18 som spiste rå vaffelrøre, syke. Av 12 som bare spiste stekte vafler, ble 1 syk. Regn ut og forklar risikoen i gruppene.", svar: "Rå: 12 : 18 ≈ 67 prosent. Stekt: 1 : 12 ≈ 8 prosent. Omtrent åtte ganger så stor risiko.\nRøra kan ha fått bakterier fra egg, mel eller hender. Steking over 70 °C dreper dem. Den ene kan være smittet av en annen." },
    { grad: 4, sp: "En frisør får en kunde med åpne sår i hodebunnen. Hva gjør hen? Tenk på kunden, neste kunde og seg selv.", svar: "Kunden: Spør vennlig om det er undersøkt av lege. Ikke bruk farge eller andre midler som svir. Tilby ny time når det er grodd, eller klipp uten å røre sårene.\nNeste kunde: Rengjør og så desinfiser saks, kam og stol. Nytt håndkle og ny kappe. Kast bladet.\nSeg selv: Hansker, for det kan være kroppsvæske. Håndhygiene når de er av. Dekk egne sår.\nTonen er viktig. Kunden er kanskje flau, og det trengs ikke mer enn én setning sagt lavt." },
    { grad: 5, sp: "Et sykehjem vil hente all varm mat fra et storkjøkken 40 km unna. Drøft mattrygghet, trivsel, energi og sårbarhet, og kom med to krav.", svar: "Mattrygghet: Maten må enten holdes over 60 °C hele veien eller kjøles fort og varmes opp igjen over 70. Hvert steg er et kritisk punkt. Et profesjonelt storkjøkken kan ha bedre kontroll enn et lite. Men gjør det én feil, rammer den mange, og beboerne har svakt forsvar.\nTrivsel: Lukten av middag gir matlyst. Den forsvinner. Underernæring er et kjent problem hos eldre.\nEnergi: Store kjeler er effektive. Transport og ny oppvarming kommer i tillegg.\nSårbarhet: En stengt vei gir ingen middag.\nKrav: 1. Logg med temperatur ved avgang og ankomst som sykehjemmet kan lese. 2. Et lite kjøkken på huset der det bakes og kokes noe hver dag, og mat på lager til to døgn.\nStandpunkt med hva som veide tyngst." }
  ] }
  ],
  sam: [
    "Bakterier er celler, virus er det ikke. Antibiotika virker bare på bakterier.",
    "Smitte trenger fem ledd: kilde, vei ut, vei videre, vei inn og mottaker. Bryt ett.",
    "Sprit på rene hender, såpe på skitne og ved omgangssyke. Hansker bare når det er en grunn.",
    "Etter oppkast og diaré: 48 timer hjemme fra mat, syke og små barn.",
    "Kjøl under 4, varm over 70, hold over 60, og kjøl fra 60 til 10 grader på to timer.",
    "Gjær lager CO₂ og etanol. Melkesyrebakterier senker pH. Konservering setter opp hinder."
  ],
  samf: kortmikro()
}
]];
}
