/* Biologi 1, kapittel 4: Celledeling. Våren 2017: hvor mange er syke, og hva gjør man med en flokk?
   Ekte: gevirvekst og gevirsyklus hos rein (SNL: bukker feier i august etter om lag fire måneders vekst, feller desember-januar;
   drektige simler feller like etter kalving i mai-juni), vekstfart hos store hjortedyr opptil omkring 2,5 cm i døgnet (Guinness World Records, US Fish and Wildlife Service),
   kromosomtall rein 2n = 70 og elg 2n = 68 (karyotypestudier), variasjon i PRNP hos villrein i Nordfjella (Güere m.fl. 2020),
   kreft i Norge 2025 (Kreftregisteret, Kreft i Norge 2025, publisert 6. mai 2026: 40 364 nye tilfeller). Tegnesakene kommer fra biologi-1.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, BRUN, MORK, HVIT, HAV, JORD, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, blande, lapper, diagram, soyler, bokser, reinsdyr } = BOKER["biologi-1"].v;
const MND = ["jan", "feb", "mar", "apr", "mai", "jun", "jul", "aug", "sep", "okt", "nov", "des"];
const gevirtid = () => { const x0 = 86, b = 536, w = b / 12, y1 = 70, y2 = 132, h = 40;
  const rad = (y, l) => l.map(([a, n, f, t]) => R(x0 + a * w, y, n * w, h, f, 4, 1.6) + (t ? TX(x0 + (a + n / 2) * w, y + 26, t, { s: 16 }) : "")).join("");
  return fig(640, 210, MND.map((m, i) => TX(x0 + (i + .5) * w, 46, m, { s: 15, f: "#5a6275" }) + strek(`M${(x0 + i * w).toFixed(1)} 54V180`, "#d5dbe6", 1)).join("")
    + TX(78, y1 + 26, "bukk", { s: 18, a: "end" }) + TX(78, y2 + 26, "simle", { s: 18, a: "end" })
    + rad(y1, [[3, 4.5, "#dcead4", "geviret vokser"], [7.5, .7, "#f3c969", ""], [8.4, 1.2, "#f6dccb", "brunst"], [11, 1, "#e9edf2", "felles"], [0, 1, "#e9edf2", ""]])
    + rad(y2, [[4.4, 4.6, "#dcead4", "geviret vokser"], [9, 3, "#f6dccb", "har gevir"], [0, 4.4, "#f6dccb", "har gevir"]])
    + TX(x0 + 7.85 * w, y1 - 6, "feier", { s: 15, f: "#8a6a1a" }) + TX(x0 + 4.4 * w, y2 + 72, "simla feller geviret rett etter kalving", { s: 16, a: "start" })
    + strek(`M${(x0 + 4.4 * w).toFixed(1)} ${y2 + h}v18`, S, 1.6), "To tidslinjer over året. Bukken har gevir fra april til desember og feller det i desember eller januar, mens simla beholder sitt gjennom vinteren og feller det etter kalving i mai", 620); };
const g0fig = () => { const b = 640, cx = 196, cy = 120, r = 74; let u = "";
  const bue = (a0, a1, f) => { const R0 = r + 16, p0 = [cx + R0 * Math.cos(a0), cy + R0 * Math.sin(a0)], p1 = [cx + R0 * Math.cos(a1), cy + R0 * Math.sin(a1)]; return `<path d="M${p0[0].toFixed(1)} ${p0[1].toFixed(1)}A${R0} ${R0} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}" fill="none" stroke="${f}" stroke-width="22" stroke-linecap="butt"/>`; };
  const t = Math.PI * 2;
  u += bue(-Math.PI / 2, -Math.PI / 2 + t * .46, "#dbe8f5") + bue(-Math.PI / 2 + t * .46, -Math.PI / 2 + t * .79, "#dcead4") + bue(-Math.PI / 2 + t * .79, -Math.PI / 2 + t * .96, "#fdf0c8") + bue(-Math.PI / 2 + t * .96, -Math.PI / 2 + t * .999, "#f6dccb");
  u += TX(cx + 112, cy - 36, "G1 vekst", { s: 17, a: "start" }) + TX(cx + 100, cy + 76, "S: DNA kopieres", { s: 17, a: "start" }) + TX(cx - 104, cy + 70, "G2", { s: 17, a: "end" }) + TX(cx - 100, cy - 40, "M: deling", { s: 17, a: "end" });
  u += C(cx, cy, r, "#f7f9fb", 2, "#c9d1d9") + TX(cx, cy - 4, "cellesyklus", { s: 18 }) + TX(cx, cy + 22, "omtrent 24 timer", { s: 16, f: "#5a6275" });
  u += pil(392, 120, 436, 120, S, 2.6) + R(448, 70, 180, 100, "#eef3f8", 8, 2) + TX(538, 104, "G0", { s: 22 }) + TX(538, 132, "ut av syklusen", { s: 17 }) + TX(538, 155, "nerve- og muskelceller", { s: 14, f: "#5a6275" });
  return fig(b, 220, u, "En ring delt i fasene G1, S, G2 og M, med en pil ut til en boks som heter G0, der nerveceller og muskelceller står", 620); };
const prnpflokk = () => { const b = 640, n = 40, r = 13; let u = ""; const F = [["#dbe8f5", 26], ["#f3c969", 11], ["#e08a5a", 3]];
  let k = 0; for (let i = 0; i < n; i++) { const x = 60 + (i % 10) * 58, y = 50 + Math.floor(i / 10) * 46; let f = F[0][0], s = 0; if (i % 10 === 3 || i % 10 === 7 || i === 15 || i === 24 || i === 31 || i === 38) f = F[1][0]; if (i === 9 || i === 22 || i === 34) f = F[2][0]; u += C(x, y, r, f, 1.6, S); }
  u += [["#dbe8f5", "vanligste utgave"], ["#f3c969", "annen utgave"], ["#e08a5a", "sjelden utgave"]].map(([f, t], i) => C(70 + i * 196, 250, 11, f, 1.6, S) + TX(88 + i * 196, 256, t, { s: 16, a: "start" })).join("");
  return fig(b, 276, u + TX(320, 222, "40 rein i samme flokk", { s: 17, f: "#5a6275" }), "Førti sirkler som viser en flokk. De fleste har samme farge, noen har en annen, og tre har en sjelden farge", 620); };
BOKER["biologi-1"].mer = [...(BOKER["biologi-1"].mer || []), () => [

/* ==================== 4 CELLEDELING ==================== */
{ navn: "Celledeling", f: gevirtid(),
  laer: ["beskrive cellesyklusen og mitosen, og forklare hva kontrollpunktene gjør", "forklare hvorfor noen celler deler seg hele livet og andre aldri", "beskrive meiosen og forklare hvor variasjonen mellom søsken kommer fra", "gjøre rede for hvordan kreft oppstår når reguleringen svikter", "bruke kunnskap om celledeling til å forklare vekst, reparasjon og aldring"],
  inn: [
    `En reinbukk feller geviret i desember. I april begynner et nytt, og i august er det ferdig: inntil en meter langt, med tagger, og bygd av bein. Fire måneder fra ingenting til ferdig.

Gevir er blant de raskest voksende vevene hos pattedyr. Hos de største hjortedyrene er det oppgitt vekstfart på opptil omkring 2,5 centimeter i døgnet. All den veksten kommer fra celler som deler seg, i akkurat riktig tempo, på akkurat riktig sted, og som stopper når geviret er ferdig.

I den andre enden av skalaen står nervecellene i den samme bukkens hjerne. De deler seg ikke i det hele tatt. Dør de, kommer det ingen nye.

Begge deler er celledeling, eller mangel på den, og begge er strengt styrt.`
  ],
  del: [
  { navn: "Cellesyklus og mitose", ferd: ["bi1-celledeling"], antall: [2, 1, 1, 1, 1], inn: [
    `**Mitose** er vanlig celledeling: én celle blir til to med nøyaktig det samme arvestoffet. Den brukes til vekst, til reparasjon og til å erstatte celler som er slitt ut.

### Syklusen`,
    { f: g0fig(), t: "Cellesyklusen. Selve delingen er den korteste delen." },
    `Mesteparten av tiden er cellen i **interfasen**, som deles i tre:

- **G1:** Cellen vokser og gjør vanlig arbeid.
- **S:** DNA-et kopieres. Hvert kromosom får en kopi av seg selv.
- **G2:** Cellen kontrollerer og gjør seg klar til deling.

Så kommer **M-fasen**, selve delingen, som i en celle med et døgns syklus tar omtrent en time.

Etter S-fasen henger de to kopiene sammen i **sentromeret**. De kalles **søsterkromatider**, og så lenge de henger sammen, regnes de som **ett** kromosom. En rein har 70 kromosomer i hver kroppscelle. Rett før delingen har den fortsatt 70 kromosomer, men 140 kromatider.

### Fasene`,
    { f: F.bilde("mitose", { navn: true }), t: "Profase, metafase, anafase og telofase. Huskeregel: Pakke, Midten, Avstand, To kjerner." },
    `- **Profase:** Kromosomene pakkes tett. Kjernemembranen løses opp, og spindeltrådene bygges.
- **Metafase:** Kromosomene stiller seg på rekke midt i cellen.
- **Anafase:** Søsterkromatidene dras fra hverandre, en til hver side.
- **Telofase:** To nye kjerner dannes, og kromosomene pakkes ut igjen.

Til slutt deler cytoplasmaet seg, **cytokinese**. Dyreceller snører seg av. Planteceller kan ikke det, for de har cellevegg, så de bygger en ny vegg innenfra og ut.

Hvorfor pakkes DNA-et så tett før delingen? Fordi to meter DNA i løse tråder ville floket seg håpløst når det skulle dras fra hverandre. En pakket tråd flytter man. En løs tråd floker man.

### Kontrollpunktene

Celler deler seg ikke når de vil. Det må komme en beskjed utenfra, i form av **vekstfaktorer**, og cellen må selv svare ja på noen spørsmål:`,
    { tab: [["Kontrollpunkt", "Spørsmål"], ["G1", "Er cellen stor nok? Er DNA-et helt? Kom det vekstsignal?"], ["G2", "Er alt DNA kopiert, og kopiert riktig?"], ["spindelen", "Er alle kromosomer festet til spindeltrådene?"]], t: "Svarer cellen nei, stopper syklusen til feilen er rettet." },
    `Proteinet **p53** er en av de viktigste dørvaktene. Det stopper syklusen når DNA-et er skadet, gir tid til reparasjon, og sender cellen i **apoptose**, programmert celledød, hvis skaden ikke lar seg rette. Apoptose er ryddig: Cellen pakker seg selv sammen, og nabocellene rydder opp. Det er ikke det samme som at en celle sprekker.

### Noen deler seg ofte, noen aldri`,
    { tab: [["Vev", "Fornyelse"], ["tarmens overflate", "noen få dager"], ["hud", "noen uker"], ["røde blodceller", "omtrent 120 dager"], ["lever", "langsomt, men kan sette i gang ved skade"], ["nerveceller i hjernen", "i praksis ikke"]] },
    `Celler som har gått ut av syklusen, står i **G0**. De lever og arbeider, men deler seg ikke. De fleste nerveceller og hjertemuskelceller er der hele livet.

Det er derfor skade i hjernen er alvorlig på en annen måte enn skade i huden. Huden fyller hullet. Hjernen gjør det ikke.

**Stamceller** er cellene som beholder evnen til å dele seg og lage nye spesialiserte celler. De finnes i benmargen, i bunnen av tarmtottene, i huden og flere steder. Et gevir som vokser, bygges av celler som deler seg i spissen, under den hårete huden som kalles bast.`,
    { f: F.bilde("stamceller", { navn: true }), t: "En stamcelle deler seg og gir både en ny stamcelle og en celle som spesialiserer seg." },
    { visste: "Et gevir bygges opp, brukes i brunsten og kastes. Hos bukken skjer det hvert år. Det er ikke bare vekst som er styrt, men også avviklingen: I desember bryter egne celler ned beinet der geviret sitter fast, og det faller av. Noen uker senere er såret grodd.", navn: "Bygget for å kastes" },
    { feil: "DNA-et kopieres i profasen.", rett: "Kopieringen skjer i S-fasen, i interfasen, lenge før delingen begynner. I profasen er kopiene allerede der; de pakkes bare sammen." },
    { eks: "En celle har 12 kromosomer i G1. Hvor mange kromosomer og kromatider har den i G2, i metafasen og i hver dattercelle?", navn: "Telle riktig", los: ["**G1:** 12 kromosomer, 12 kromatider. Ingenting er kopiert ennå.", "**G2 (etter S):** fortsatt 12 kromosomer, men 24 kromatider. Kopiene henger sammen i sentromeret, og da teller paret som ett kromosom.", "**Metafasen:** 12 kromosomer, 24 kromatider, stilt opp på rekke.", "**Anafasen:** I det kromatidene skilles, blir hver av dem et eget kromosom. Nå er det 24 kromosomer i cellen, 12 på vei til hver side.", "**Hver dattercelle:** 12 kromosomer, 12 kromatider. Akkurat som før."] }
  ], oppg: [
    { grad: 1, sp: "Sett fasene i riktig rekkefølge, og skriv én ting som skjer i hver: anafase, G1, metafase, S, profase, telofase.", svar: "G1 (cellen vokser), S (DNA-et kopieres), profase (kromosomene pakkes), metafase (kromosomene på rekke i midten), anafase (kromatidene dras fra hverandre), telofase (to nye kjerner)." },
    { grad: 2, sp: "En rein har 70 kromosomer i kroppscellene.\na) Hvor mange kromatider har cellen i G2?\nb) Hvor mange kromosomer har hver dattercelle etter mitose?", svar: "a) 140 kromatider, fordi hvert kromosom er kopiert.\nb) 70 kromosomer, like mange som den opprinnelige cellen." },
    { grad: 3, sp: "Forklar hvorfor et dypt kutt i huden gror, mens celler som dør i hjernen, ikke blir erstattet.", svar: "Huden har stamceller som deler seg hele livet, og cellene rundt såret kan dele seg og vandre inn i hullet. Nye hudceller spesialiserer seg og fyller plassen.\nDe fleste nerveceller i hjernen står i G0 og har gått ut av cellesyklusen. De deler seg ikke, og hjernen har bare svært begrenset nydanning av nerveceller. Derfor blir tapet stående, og eventuell bedring kommer av at andre nerveceller tar over oppgaven, ikke av at de døde erstattes." },
    { grad: 4, sp: "Et gevir vokser raskere enn nesten alt annet vev hos pattedyr, men slutter å vokse i august. Hva må være på plass for at en slik vekst skal kunne stoppes til riktig tid? Bruk ord fra kapitlet.", svar: "Det må være signaler som setter i gang delingen, og signaler som stopper den. Veksten drives av celler som deler seg i spissen, og den styres av hormoner som følger årstiden.\nNår signalet forsvinner, går cellene ut av syklusen ved kontrollpunktet i G1 og stopper i G0 i stedet for å fortsette. Beinet forkalkes, blodtilførselen gjennom basten tar slutt, og veksten er over.\nPoenget er at rask deling i seg selv ikke er farlig. Det er reguleringen som avgjør. Når den samme veksten skjer uten stoppsignal, kaller vi det noe annet." },
    { grad: 5, sp: "Lag en forklaring på hvorfor kontrollpunktene er viktigere i et dyr som lever lenge, enn i et dyr som lever i noen uker. Bruk begrepene mutasjon, reparasjon og apoptose.", svar: "Eksempel: Hver gang DNA-et kopieres, kan det oppstå mutasjoner. Jo flere delinger et dyr har bak seg, jo flere celler har en feil et sted.\nEt dyr som lever i noen uker, rekker få delinger, og de fleste feil rekker ikke å få følger. Et dyr som lever i tiår, får mange delinger i mange vev, og en celle med skade kan få lang tid til å samle opp flere skader.\nDerfor er det nyttig å bruke energi på kontroll: stoppe syklusen ved skade, reparere, og sende cellen i apoptose hvis skaden ikke kan rettes. Det koster å ha et slikt system, men alternativet er at skadede celler fortsetter å dele seg.\nSammenhengen går begge veier: Dyr som lever lenge, har gjerne flere og strengere kontrollmekanismer." }
  ] },

  { navn: "Meiose og variasjon", ferd: ["bi1-meiose"], antall: [2, 1, 1, 1, 1], inn: [
    `To kalver med samme mor og far er ikke like. Grunnen ligger i **meiosen**, delingen som lager kjønnsceller.

### Halvering

En kroppscelle er **diploid** (2n): Kromosomene ligger parvis, ett fra mor og ett fra far. De to i et par kalles **homologe** og har de samme genene, men ikke nødvendigvis de samme utgavene.

En kjønnscelle er **haploid** (n): bare ett kromosom fra hvert par.

Uten halvering ville tallet doblet seg i hver generasjon. Rein har 70 kromosomer. Da ville kalven hatt 140, og kalvens kalv 280.`,
    { f: F.bilde("karyotype", { navn: true }), t: "Kromosomene i en menneskecelle, ordnet parvis. Et menneske har 46, en rein 70 og en elg 68." },
    `At rein har 70 kromosomer og elg 68, er forresten en god påminnelse: Kromosomtallet sier ingenting om hvor avansert en art er. Det sier bare hvordan arvestoffet er pakket.

### To delinger`,
    { sim: "meiose", o: { p: 4, vei: "a" }, tid: 0, t: "Meiosen har to delinger, men DNA-et kopieres bare én gang." },
    `I den **første delingen** skilles de homologe parene fra hverandre. Det er her tallet halveres. I den **andre delingen** skilles søsterkromatidene, akkurat som i en mitose. Resultatet er fire haploide celler.

### Hvor variasjonen kommer fra

**1. Uavhengig fordeling.** Når parene stiller seg opp i den første delingen, er det tilfeldig hvilken side kromosomet fra mor og kromosomet fra far havner på. Valget gjøres for hvert par for seg.

Med 35 par, som hos rein, blir antallet kombinasjoner $2^{35}$, altså over 34 milliarder, bare fra denne ene mekanismen.

**2. Overkrysning.** Tidlig i den første delingen ligger de homologe kromosomene tett inntil hverandre og bytter biter.`,
    { f: F.bilde("overkrysning", { navn: true }), t: "To homologe kromosomer ligger inntil hverandre og bytter biter. Kromatidene som bytter, blir etterpå en blanding av mors og fars utgaver." },
    `Ingen nye gener lages ved overkrysning. Utgavene som finnes, blir stokket om i nye kombinasjoner.

**3. Befruktning.** Hvilken sædcelle som treffer hvilken eggcelle, er tilfeldig.

Til sammen betyr dette at to kalver med samme foreldre praktisk talt aldri er like, med mindre de er eneggede tvillinger.

### Variasjon er ikke pynt

Her er grunnen til at dette hører hjemme i en bok om en syk flokk.

Genet for prionproteinet, PRNP, finnes i flere utgaver hos villrein. Utgavene skiller seg i noen få aminosyrer. Hos villrein i Nordfjella er det gjort en studie av dette, og den fant at noen utgaver var overrepresentert blant de smittede dyrene.`,
    { f: prnpflokk(), t: "En flokk er ikke like dyr. Fargene er ulike utgaver av det samme genet. Fordelingen her er laget for denne boka." },
    `Ingen av utgavene gir immunitet. Dyr med de sjeldne utgavene kan også bli syke, og det ser ut til at sykdommen hos noen av dem kan ta lengre tid. Studien var liten, og den viser en sammenheng, ikke en årsak.

Det er slik variasjon fungerer i en bestand. Den gir ikke garantier, den gir ulikhet i sjanser. Blir en bestand liten nok, forsvinner noe av variasjonen, og da har den færre kort på hånda neste gang noe skjer. Vi kommer tilbake til det i kapittel 9.

### Når det går galt

Av og til skilles ikke et par som det skal. Det heter **non-disjunksjon**, og kjønnscellen får da ett kromosom for mye eller for lite. Hos mennesker er trisomi 21, tre eksemplarer av kromosom 21, den vanligste av dem som gir et levedyktig svangerskap. Sannsynligheten øker med alderen til mor. Mennesker med Downs syndrom er like forskjellige fra hverandre som folk flest.`,
    { tab: [["", "Mitose", "Meiose"], ["antall delinger", "1", "2"], ["antall celler", "2", "4"], ["kromosomtall", "likt", "halvt"], ["arvestoff", "likt", "ulikt"], ["overkrysning", "nei", "ja"]] },
    { feil: "Begge delingene i meiosen halverer kromosomtallet.", rett: "Halveringen skjer i den første delingen, der hele kromosomer skilles. I den andre delingen skilles kromatidene, og tallet holder seg." },
    { eks: "En celle har 6 kromosomer (3 par). Hvor mange ulike kjønnsceller kan den gi, bare ved uavhengig fordeling? Og hvorfor er det virkelige tallet mye større?", navn: "Å telle kombinasjoner", los: ["**Ett par:** Kromosomet fra mor kan gå til den ene eller den andre siden: 2 muligheter.", "**Tre par:** Hvert par er uavhengig av de andre, så $2 \\cdot 2 \\cdot 2 = 2^3 = 8$.", "**Generelt:** $2^n$ der $n$ er antall par. Et menneske har 23 par: $2^{23} \\approx 8{,}4$ millioner.", "**Hvorfor er det virkelige tallet større?** Overkrysning lager nye kromosomer som ikke fantes i utgangspunktet, og antall mulige byttepunkter er stort.", "**Og så kommer befruktningen:** To tilfeldige kjønnsceller møtes, så mulighetene multipliseres med hverandre."] }
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på diploid og haploid, og hvilke celler i kroppen er haploide?", svar: "Diploid (2n) betyr to sett kromosomer, altså at de ligger parvis. Haploid (n) betyr ett sett. Kjønnscellene, altså sædceller og eggceller, er haploide. Alle andre celler i kroppen er diploide." },
    { grad: 2, sp: "En elg har 68 kromosomer i kroppscellene.\na) Hvor mange par er det?\nb) Hvor mange kromosomer er det i en sædcelle?\nc) Hvor mange kombinasjoner gir uavhengig fordeling alene?", svar: "a) 34 par.\nb) 34 kromosomer.\nc) $2^{34}$, som er over 17 milliarder." },
    { grad: 3, sp: "Forklar forskjellen på overkrysning og uavhengig fordeling, og si hvilken av dem som kan gi kombinasjoner av gener som sitter på det *samme* kromosomet.", svar: "Uavhengig fordeling handler om hele kromosomer: hvilken side hvert par havner på når de stiller seg opp i den første delingen. Den kan ikke skille to gener som sitter på det samme kromosomet, for de følger hverandre.\nOverkrysning bytter biter mellom to homologe kromosomer. Den kan derfor skille gener som sitter på samme kromosom, og lage kombinasjoner som ikke fantes hos noen av foreldrene. Jo lenger fra hverandre to gener ligger, jo oftere blir de skilt." },
    { grad: 4, sp: "I en liten, isolert bestand er variasjonen mindre enn i en stor. Forklar hvorfor, og hvorfor det kan ha betydning når en ny sykdom dukker opp.", svar: "I en liten bestand er det færre individer som fører genene videre. Noen utgaver forsvinner bare av tilfeldigheter, fordi de som bar dem, ikke fikk avkom. I tillegg blir individene etter hvert i nær slekt med hverandre, og da blir flere gener like.\nNår en ny sykdom kommer, er variasjonen det bestanden har å møte den med. Finnes det utgaver av gener som gir noe motstand, må de finnes hos noen før sykdommen kommer, for de lages ikke på bestilling. En bestand med liten variasjon risikerer at alle reagerer likt, og det kan være likt dårlig.\nDet gir ingen garanti motsatt vei heller: Variasjon er sjanser, ikke beskyttelse." },
    { grad: 5, sp: "«Hvis noen utgaver av PRNP gir bedre motstand, burde man avle fram rein med den utgaven.» Drøft forslaget. Hva taler for, hva taler mot, og hva må undersøkes først?", svar: "For: Hos sau er det gjort. Avl på bestemte utgaver av prionproteingenet er brukt i kampen mot skrapesjuke, og det virket. Hvis noe tilsvarende finnes hos rein, kunne en ny bestand settes sammen av dyr med den utgaven.\nMot: Villrein er ikke husdyr. Å velge ut dyr etter ett gen betyr å gjøre bestanden likere, og dermed svakere mot alt annet. Utgavene gir dessuten forsinkelse, ikke immunitet, og et dyr som blir sykt sent, kan skille ut smitte lenge. Et dyr som ser friskt ut, er ikke det samme som et friskt dyr.\nMå undersøkes først: om utgavene virkelig gir redusert risiko og ikke bare ser slik ut i et lite materiale; om de samme utgavene har ulemper; hvor mye variasjon som finnes i de bestandene man kan hente dyr fra; og hva som skjer med smitte som allerede ligger i miljøet.\nEn ryddig konklusjon: Spørsmålet er verdt å undersøke, men et tiltak som gjør en liten bestand enda likere, må begrunnes bedre enn med ett gen." }
  ] },

  { navn: "Når kontrollen svikter", ferd: ["bi1-kreft"], antall: [2, 1, 1, 1, 1], inn: [
    `Kreft er ikke én sykdom, men mange, med én ting felles: Celler deler seg uten at kontrollen virker.

I Norge ble det registrert 40 364 nye krefttilfeller i 2025. Omtrent halvparten av dem som fikk en diagnose, var over 70 år, og ni av ti var over 50. Mer enn tre av fire lever fem år etter diagnosen. Tallene er fra Kreftregisteret.

### Gass og brems`,
    { f: F.bilde("kreft", { navn: true }), t: "Flere mutasjoner i den samme cellen, over tid." },
    `Tenk på cellesyklusen som en bil.

**Protoonkogener** er gasspedalen. De er helt vanlige gener som sier «del deg» når kroppen trenger nye celler. En mutasjon kan gjøre et protoonkogen til et **onkogen**, der pedalen henger fast. Da sier cellen «del deg» uten at noen har bedt om det. Én skadet kopi kan være nok.

**Tumorsuppressorgener** er bremsene. De stopper syklusen ved skade, setter i gang reparasjon eller sender cellen i apoptose. **p53** er det mest kjente. Her må som regel begge kopiene være skadet før bremsen svikter.

En celle med gass som henger og brems som ikke virker, deler seg når den ikke skal, og dør ikke når den skal.

### Flere skader, over lang tid

Én mutasjon er nesten aldri nok. Det kreves flere skader i den **samme** cellen, og de samler seg opp gjennom livet.`,
    { tab: [["Trinn", "Hva som skjer"], ["1", "cellen deler seg litt oftere enn den skal"], ["2", "bremsen virker ikke lenger"], ["3", "cellen unngår apoptose"], ["4", "svulsten skaffer seg egne blodårer"], ["5", "celler løsner og sprer seg"]] },
    `Derfor øker risikoen med alderen: Det er flere delinger bak deg, og mer tid til at skadene hoper seg opp.

En **godartet** svulst vokser, men holder seg på plass. En **ondartet** vokser inn i vevet omkring, og celler kan løsne og følge blod eller lymfe til andre organer. Det kalles **metastase**, og det er spredningen som gjør kreft farlig: Da holder det ikke å fjerne én svulst.

### Hva skader DNA-et?

Mye er tilfeldige kopieringsfeil. DNA-kopieringen er svært nøyaktig, men ikke feilfri, og en kropp gjør milliarder av delinger.

I tillegg kommer **mutagener**: tobakksrøyk, UV-stråling fra sol og solarium, alkohol, enkelte kjemikalier og noen virus, blant annet HPV. Arvelige mutasjoner, for eksempel i BRCA-genene, forklarer omtrent 5–10 % av tilfellene.

Risiko er sannsynlighet, ikke skjebne. Det er mulig å gjøre mye riktig og likevel få kreft, og det er mulig å gjøre lite riktig og ikke få det. Den som har fått kreft, har ikke gjort seg fortjent til det.`,
    { visste: "Kreft smitter ikke mellom mennesker. Det finnes noen få smittsomme kreftformer hos dyr, blant annet en ansiktssvulst hos tasmansk djevel, der selve kreftcellene overføres ved biting. Det er et av svært få kjente unntak i naturen.", navn: "Smitter kreft?" },
    `### Behandling`,
    { tab: [["Behandling", "Virker ved å"], ["operasjon", "fjerne svulsten"], ["stråling", "skade DNA-et i et avgrenset område"], ["cellegift", "ramme celler som deler seg raskt"], ["immunterapi", "hjelpe T-cellene å se kreftcellene"]] },
    `Cellegift rammer celler som deler seg ofte. Det forklarer bivirkningene: hårrøtter, slimhinner i munn og tarm og celler i benmargen deler seg også ofte. Nerveceller i G0 gjør det ikke, og rammes mindre.

Tidlig oppdagelse gir bedre sjanser, og det er grunnen til masseundersøkelser som mammografi og screening mot livmorhalskreft. Vi kommer tilbake til HPV-vaksinen i kapittel 8.

### To måter å gå galt på

Det er verdt å se de to sykdommene i denne boka ved siden av hverandre.

Ved kreft deler celler seg når de ikke skal. Ved skrantesjuke dør celler som ikke kan erstattes. Det ene er for mye deling, det andre er tap uten nydanning. Begge handler om at noe i reguleringen ikke virker, og i begge tilfeller går det lenge før noen merker noe.`,
    { feil: "Kreft er straff for dårlige valg.", rett: "Mange får kreft uten at noen vet hvorfor. Alder og tilfeldige kopieringsfeil ved celledeling har mye å si, og for mange tilfeller finnes det ingen enkeltårsak å peke på. Livsstil flytter sannsynligheten, i begge retninger, men avgjør ikke." },
    { eks: "Hvorfor er det vanskeligere å behandle kreft som har spredt seg, enn en svulst som sitter ett sted?", navn: "Hvorfor spredning er avgjørende", los: ["**Én svulst ett sted:** Den kan opereres bort, eller stråles med en stråle som rettes mot et avgrenset område.", "**Etter spredning:** Kreftcellene finnes flere steder, også steder ingen har funnet ennå. Kirurgi og stråling treffer bare det man vet om.", "**Da må behandlingen virke i hele kroppen:** cellegift, målrettede medisiner eller immunterapi. De når overalt, men rammer også friske celler som deler seg.", "**I tillegg:** Spredte svulster er ikke like. De har samlet opp ulike mutasjoner, og en behandling som virker på én, trenger ikke virke på en annen.", "**Derfor:** Tidlig oppdagelse handler nettopp om å komme før spredningen."] }
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på en godartet og en ondartet svulst?", svar: "En godartet svulst vokser der den er, og holder seg innenfor sine grenser. En ondartet vokser inn i vevet rundt, og celler kan løsne og spre seg til andre deler av kroppen." },
    { grad: 2, sp: "Hvilken rolle har p53, og hva skjer når genet for p53 er skadet i begge kopier?", svar: "p53 stopper cellesyklusen når DNA-et er skadet, gir tid til reparasjon og sender cellen i apoptose hvis skaden ikke kan rettes.\nEr begge kopiene skadet, mister cellen denne bremsen. Skadet DNA blir kopiert videre, og cellen unngår celledød. Da kan flere mutasjoner samle seg opp i samme celle." },
    { grad: 3, sp: "Forklar hvorfor cellegift gir håravfall og sår i munnen, og hvorfor den sjelden skader nerveceller på samme måte.", svar: "Cellegift rammer celler som deler seg raskt. Hårrøtter, slimhinner i munn og tarm og celler i benmargen fornyes hele tiden, og derfor rammes de.\nDe fleste nerveceller står i G0 og deler seg ikke, så de treffes ikke av den samme mekanismen. (Noen typer cellegift kan likevel skade nerver på andre måter.)" },
    { grad: 4, sp: "«Kreftrisikoen øker med alderen fordi kroppen blir dårligere.» Vurder forklaringen, og foreslå en bedre.", svar: "Forklaringen er for upresis. Det er riktig at reparasjonssystemene fungerer noe dårligere med årene, men hovedgrunnen er en annen.\nKreft krever flere mutasjoner i den samme cellen. Mutasjoner oppstår tilfeldig ved hver celledeling og ved påvirkning utenfra. Jo lenger du har levd, jo flere delinger har cellene bak seg, og jo større er sjansen for at én celle har samlet nok skader.\nEn bedre formulering: Risikoen øker med alderen fordi tid gir flere delinger og dermed flere muligheter for at skadene hoper seg opp i samme celle." },
    { grad: 5, sp: "En venn leser på nettet at «sukker gjør kreften større», og slutter å spise frukt. Skriv et svar som er både faglig riktig og vennlig. Bruk det du vet om celler som deler seg, og om hvordan slike påstander oppstår.", svar: "Eksempel: Det er riktig at kreftceller bruker mye glukose. De deler seg ofte, og celler som deler seg, trenger energi og byggemateriale. På bilder av kroppen brukes nettopp det: Et sporstoff som ligner sukker, samler seg der aktiviteten er høy.\nDet som ikke følger av dette, er at mindre sukker i kosten gir mindre kreft. Kroppen holder blodsukkeret innenfor et ganske snevert område, og den lager glukose selv når du ikke spiser det. Friske celler, ikke minst hjernen, trenger også glukose.\nSlike påstander oppstår ofte ved at én riktig opplysning strekkes for langt: fra «kreftceller bruker glukose» til «å spise sukker mater kreften».\nDet som faktisk har betydning, er tingene som er undersøkt i store studier over tid. Frukt hører ikke til det noen fraråder.\nTil slutt: Den som er bekymret, bør snakke med legen sin heller enn med en nettside, og særlig før kostholdet legges helt om under behandling." }
  ] },

  { navn: "Test deg selv", km: "KM6299", inn: [
    `Oppgavene er blandet. Et godt førstespørsmål: Er det snakk om **mitose** (like celler, vekst og reparasjon) eller **meiose** (halvering og variasjon)? Og hvis noe har gått galt: Er det **for mye deling** eller **for lite**?`,
    { tab: [["Ser du …", "tenk på …"], ["sår som gror, vekst", "mitose"], ["søsken som er ulike", "meiose og befruktning"], ["kromosomtall som halveres", "første meiotiske deling"], ["celler som ikke dør når de skal", "kontrollpunkt, p53, apoptose"], ["celler som ikke erstattes", "G0"]] },
    `### Hvorfor dette kapitlet står her

Våren 2017 var hovedspørsmålet hvor mange rein som var syke. Det er et spørsmål om statistikk, og det var temaet i kapittel 1. Men celledeling kom inn fra to kanter.

**Den ene:** Hva skrantesjuke gjør med et dyr, kan ikke repareres. Nervecellene står i G0. Hjernen fyller ikke hullene. Det finnes ingen behandling som kan sette i gang en nydanning som ikke er der.

**Den andre:** Nå kunne man teste et levende dyr. Ved å ta en liten vevsprøve fra endetarmen, der det ligger lymfevev, kan man lete etter prionproteinet uten å avlive dyret. Metoden ble brukt i Nordfjella i mars 2017 på en GPS-merket bukk, og prøven var positiv. Bukken ble avlivet 28. mars 2017 og undersøkt videre.

Prøven har en svakhet som er verdt å forstå: Den tar bare en liten bit, og tidlig i forløpet er det ikke sikkert at det ligger prioner akkurat der. Et negativt svar betyr «ikke funnet i denne biten», ikke «friskt dyr». Det er den samme logikken som i kapittel 1, og den kommer igjen i kapittel 8 når vi skal lese prøvesvar.

I tillegg må dyret fanges inn. Det lar seg gjøre med noen få merkede dyr. Det lar seg ikke gjøre med to tusen.

### Våren i fjellet

Mens dette pågikk, gjorde flokken det den alltid gjør i mai. Simlene trakk mot kalvingsområdene. De fleste kalvene kommer i løpet av noen få uker i mai og juni, og en nyfødt reinkalv veier 4–7 kilo og står på beina samme dag.

Det er celledeling i stor skala. Et foster blir til ved at én celle deler seg om og om igjen, og at cellene underveis spesialiserer seg til nerveceller, muskelceller og alt det andre. Alle har det samme DNA-et. Forskjellen ligger i hvilke gener som er i bruk.

Samtidig felte simlene geviret sitt, og bukkene begynte på et nytt. To vev som bygges og avvikles etter kalenderen, i den samme kroppen, med helt ulik tidsplan for hunn og hann.

Alt dette er regulering, og alt skjer uten at noen bestemmer det bevisst. Det er lett å glemme når man leser om prøver og forskrifter: Det som ble diskutert i møterom denne våren, var en flokk midt i sin travleste tid på året.

En avgjørelse om flokken ville også være en avgjørelse om kalvene som kom i mai.

### Et spørsmål som kommer igjen

Legg merke til formen på problemet, for den er den samme i mange fag. Man vet noe sikkert om enkeltdyr: disse er syke. Man vet lite om helheten: hvor mange er syke. Og man må handle på helheten.

Å skaffe sikrere kunnskap koster. I dette tilfellet koster det dyr, fordi den sikre prøven krever et dødt dyr. Å vente koster også, fordi smitten sprer seg mens man venter, og fordi hvert smittet dyr etterlater prioner i bakken.

Det finnes ikke noe valg der man slipper unna begge kostnadene. Det er verdt å si rett ut, for i skoleoppgaver finnes det ofte et riktig svar, og i forvaltning finnes det som oftest bare valg med ulike ulemper.

### Tavla, våren 2017`,
    { tab: [["Vet", "Vet ikke", "Må velge"], ["Nerveceller erstattes ikke. Skaden er varig.", "Hvor mange av de 2000 dyrene er syke?", "Hvor mange dyr er man villig til å felle for å få vite det?"], ["Et levende dyr kan testes, men prøven er usikker.", "Hvor lenge går et dyr og skiller ut smitte?", "Skal flokken håndteres som én enhet?"], ["Flokken har genetisk variasjon i PRNP.", "Betyr variasjonen nok til noe?", "Skal arvelig variasjon telle med når tiltak skal velges?"]], t: "Tavla etter vinteren og våren 2017." },
    `Legg merke til at den siste raden er av et annet slag enn de andre. Spørsmålet om arv kan ikke avgjøres med en prøve. Det må avgjøres med en vurdering av hva man vil ta vare på.`
  ], oppg: [
    { grad: 1, sp: "Mitose eller meiose?\na) Et sår gror.\nb) Det lages sædceller.\nc) En bakterie blir til to. (Pass på: her er svaret et tredje ord.)\nd) En plante lager nye celler i rotspissen.", svar: "a) Mitose.\nb) Meiose.\nc) Verken eller. Bakterier deler seg ved todeling (binær fisjon). De har ikke kjerne, spindel eller kromosompar.\nd) Mitose." },
    { grad: 2, sp: "En celle har 8 kromosomer.\na) Hvor mange kromosomer har hver celle etter mitose?\nb) Hvor mange etter meiose?\nc) Hvor mange celler blir det i hvert tilfelle?", svar: "a) 8 kromosomer i hver av to celler.\nb) 4 kromosomer i hver.\nc) Mitose gir 2 celler, meiose gir 4." },
    { grad: 3, sp: "Hvorfor er det en fordel for en art at kjønnsceller er ulike, når mitose gir perfekte kopier og er enklere?", svar: "Fordi omgivelsene forandrer seg. Sykdommer, klima og mattilgang endrer hva som lønner seg.\nMed perfekte kopier er alle like, og det som rammer én, rammer alle på samme måte. Med variasjon er sjansene ulikt fordelt, og noen kombinasjoner kan klare seg bedre enn andre.\nPrisen er at hvert individ bare gir videre halvparten av genene sine, og at gode kombinasjoner brytes opp igjen i neste generasjon. Begge måter finnes i naturen, og mange arter bruker begge." },
    { grad: 4, sp: "En elev skriver: «Skrantesjuke er egentlig det motsatte av kreft.» Vurder påstanden. Hva er riktig, og hva blir for enkelt?", svar: "Det riktige: Ved kreft deler celler seg når de ikke skal, og de unngår celledød. Ved skrantesjuke dør nerveceller som ikke blir erstattet, fordi de står i G0.\nDet som blir for enkelt: Sykdommene har helt ulik årsak. Kreft kommer av skader i DNA-et i cellens egne gener. Skrantesjuke kommer av et protein som er brettet feil, uten at arvestoffet er endret.\nI tillegg er «motsatt» et dårlig ord i biologi. Begge er svikt i regulering, men på forskjellige nivåer: det ene i genene som styrer deling, det andre i formen på et protein." },
    { grad: 5, sp: "Forklar hvordan de samme mekanismene, celledeling og kontroll, gjør det mulig for en reinbukk å bygge et gevir på fire måneder *og* gjør kreft mulig. Bruk minst fem fagord, og avslutt med én setning om hva som er forskjellen.", svar: "Eksempel: Et gevir bygges av celler som deler seg raskt i spissen. Delingen settes i gang av vekstsignaler som følger årstiden, cellene går gjennom cellesyklusen gang på gang, og nye celler spesialiserer seg til bein, blodårer og hud. Når signalet tar slutt, går cellene ut av syklusen ved kontrollpunktet i G1 og blir stående i G0.\nI en kreftsvulst skjer mye av det samme: rask deling, nye blodårer, celler som ikke dør. Forskjellen er at signalene kommer innenfra, fra skadede protoonkogener og tumorsuppressorgener, og at kontrollpunktene ikke stopper noe.\nMed andre ord: Rask vekst er ikke problemet. Problemet er vekst som ingen kan stoppe." }
  ] }
  ],
  samf: flytkort([["G1", "#dbe8f5"], ["S: kopiering", "#dcead4"], ["G2", "#fdf0c8"], ["M: deling", "#f6dccb"], ["G0", "#e9edf2"]], { h: 70, alt: "Cellesyklusen fra G1 til M, med G0 til slutt" }),
  sam: [
    "Mitose gir to celler med likt arvestoff, til vekst og reparasjon.",
    "Cellesyklusen er G1, S (kopiering), G2 og M. Mesteparten av tiden er interfase.",
    "Søsterkromatider henger sammen i sentromeret og teller som ett kromosom til de skilles.",
    "Fasene i mitosen: profase, metafase, anafase, telofase, og så cytokinese.",
    "Kontrollpunktene i G1, G2 og ved spindelen stopper syklusen ved feil. p53 kan sende cellen i apoptose.",
    "Celler i G0 deler seg ikke. De fleste nerveceller er der hele livet, og derfor blir skader i hjernen stående.",
    "Meiosen har to delinger og gir fire haploide celler. Halveringen skjer i den første.",
    "Variasjon kommer av uavhengig fordeling ($2^n$ kombinasjoner), overkrysning og tilfeldig befruktning.",
    "Kreft oppstår når flere mutasjoner i samme celle slår ut gass (protoonkogen til onkogen) og brems (tumorsuppressorgen).",
    "Risiko er sannsynlighet. Alder og tilfeldige kopieringsfeil betyr mest, og ingen har fortjent å få kreft."
  ] }
]];
}
