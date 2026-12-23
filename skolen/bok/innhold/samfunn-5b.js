/* Samfunnsfag 5, kapittel 2 (tid og kilder) og 3 (jordbruk, Mesopotamia og Egypt). Se samfunn-5.js for rammen og figurene som deles (V).
   Folketall før 1950 er anslag (Our World in Data, HYDE og FN). Fem millioner i 10 000 f.Kr. og 250 millioner i år 1 er rundet av. */
{
const V = BOKER["samfunn-5"].v, G = "var(--ink)";
// Tidstrappa: 24 trinn på 500 år, fra i dag og ned til de første bøndene
V.tidstrapp = () => {
  const X = n => 34 + n * 22, Y = n => 66 + n * 10.5; let d = `M${X(0) - 26} ${Y(0)}H${X(1) - 11}`; for (let n = 1; n <= 24; n++) d += `V${rd(Y(n))}H${n === 24 ? 594 : X(n + 1) - 11}`;
  const L = [[0, "i dag", 26, "rod", "start", -14], [2, "vikinger", 50, "oransje", "start", 0], [4, "Romerriket", 72, "oransje", "start", 0], [9, "pyramidene", 98, "lilla", "start", 0], [11, "skriften", 124, "lilla", "start", 0], [12, "åkrer i Norge", 148, "gronn", "start", 0], [24, "de første bøndene", 252, "gronn", "end", 14]];
  return F.svg(600, 352, `<path d="${d}V348H${X(0) - 26}Z" fill="${FARGE.brun}" opacity=".3"/><path d="${d}" fill="none" stroke="${G}" stroke-width="2.500"/>` + L.map(([n, t, y, f, a, dx]) => `<path d="M${X(n)} ${rd(Y(n) - 3)}V${y + 5}" stroke="${FARGE[f]}" stroke-width="2.500"/><circle cx="${X(n)}" cy="${rd(Y(n))}" r="6" fill="${FARGE[f]}" stroke="var(--kort)" stroke-width="2"/>` + F.tx(X(n) + dx, y, (n ? n + ". trinn: " : "Øverst: ") + t, { s: 15, f, a })).join("") + F.tx(130, 326, "Hvert trinn er 500 år", { s: 16 }), { maks: 580, alt: "En trapp med 24 trinn. Øverst er i dag. Nedover kommer vikinger, Romerriket, pyramidene, skriften, åkrer i Norge og nederst de første bøndene." });
};
// Tallinje rundt år 1: det finnes ikke noe år 0
V.aarene = () => F.svg(560, 104, F.linje(14, 52, 546, 52, { b: 4, f: "graa" }) + ["4 f.Kr.", "3 f.Kr.", "2 f.Kr.", "1 f.Kr.", "1 e.Kr.", "2 e.Kr.", "3 e.Kr.", "4 e.Kr."].map((t, i) => `<rect x="${20 + i * 65}" y="38" width="61" height="28" rx="6" fill="${FARGE[i < 4 ? "oransje" : "bla"]}" opacity=".9"/><text x="${50.5 + i * 65}" y="57" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">${t}</text>`).join("") + `<path d="M278.500 28V78" stroke="${FARGE.rod}" stroke-width="4"/>` + F.tx(279, 20, "ikke noe år 0", { s: 15, f: "rod" }) + F.tx(150, 92, "før Kristus", { s: 15, f: "oransje" }) + F.tx(410, 92, "etter Kristus", { s: 15, f: "bla" }), { maks: 540, alt: "Årene på rekke: 2 før Kristus, 1 før Kristus, 1 etter Kristus, 2 etter Kristus. Det er ikke noe år 0 mellom dem." });
// Nøkkel til egyptiske talltegn
V.egnokkel = () => F.svg(330, 84, [[1, "strek = 1"], [10, "bue = 10"], [100, "spiral = 100"]].map(([v, t], i) => `<rect x="${3 + i * 109}" y="3" width="104" height="78" rx="8" fill="var(--felt)" stroke="var(--strek)" stroke-width="1.500"/>` + V.eg[v](55 + i * 109, 44) + F.tx(55 + i * 109, 70, t, { s: 15 })).join(""), { maks: 340, alt: "Egyptiske talltegn: en strek er 1, en bue er 10 og en spiral er 100" });
// Babylonske talltegn: stående kile 1, vinkelkile 10
V.kile = v => { let x = 16, u = ""; for (let i = 0; i < Math.floor(v / 10); i++, x += 22) u += `<path d="M${x + 16} 16L${x} 32L${x + 16} 48L${x + 10} 32Z" fill="${G}"/>`; x += 6; for (let i = 0; i < v % 10; i++, x += 19) u += `<path d="M${x} 16h15l-6 10v24h-3v-24z" fill="${G}"/>`; return F.svg(x + 12, 64, `<rect x="2" y="2" width="${x + 8}" height="60" rx="12" fill="#d9b27c" stroke="#8a6234" stroke-width="2"/>` + u, { maks: rd((x + 12) * 1.1), alt: "Et tall i kileskrift på en leirtavle" }); };
// Çatalhöyük: hus vegg i vegg uten gater, med stiger opp fra takene
V.catal = () => {
  const hus = (x, y, b, h, f) => `<path d="M${x} ${y}l28 -22h${b}l-28 22z" fill="#ecd9ab" stroke="${G}" stroke-width="1.800"/><path d="M${x} ${y}h${b}v${h}h-${b}z" fill="${f}" stroke="${G}" stroke-width="1.800"/><path d="M${x + b} ${y}l28 -22v${h}l-28 22z" fill="#a97b48" stroke="${G}" stroke-width="1.800"/>`, stige = (x, y) => `<path d="M${x - 7} ${y - 13}h16l-7 9h-17z" fill="#3b2a1a"/><path d="M${x - 6} ${y - 6}l8 -36M${x + 4} ${y - 6}l8 -36M${x - 4} ${y - 14}h10M${x - 2} ${y - 23}h10M${x} ${y - 32}h10" stroke="#6b4420" stroke-width="2.800" stroke-linecap="round"/>`, folk = (x, y, f) => `<circle cx="${x}" cy="${y - 25}" r="5" fill="#8a5a3a"/><path d="M${x - 6} ${y}l3 -20h6l3 20z" fill="${FARGE[f]}"/>`;
  const H = [[110, 118, 92, 50, "#c99b62"], [202, 110, 84, 58, "#d3a870"], [286, 122, 96, 46, "#c99b62"], [382, 112, 78, 56, "#d3a870"], [62, 160, 96, 56, "#d3a870"], [158, 168, 90, 48, "#c99b62"], [248, 156, 100, 60, "#d3a870"], [348, 166, 92, 50, "#c99b62"], [24, 210, 104, 58, "#c99b62"], [128, 216, 98, 52, "#d3a870"], [226, 206, 96, 62, "#c99b62"], [322, 214, 104, 54, "#d3a870"]];
  return F.svg(540, 276, `<rect width="540" height="276" rx="8" fill="#cfe3ee"/><path d="M0 128q90 -28 180 -12t180 -10t180 18v152H0z" fill="#b7c98a"/><path d="M470 276q-10 -60 40 -92t30 -40v132z" fill="${FARGE.gul}" opacity=".6"/>` + H.map(h => hus(...h)).join("") + [[170, 112], [345, 116], [120, 154], [300, 150], [84, 204], [286, 200], [390, 208]].map(s => stige(...s)).join("") + folk(252, 104, "rod") + folk(205, 162, "bla") + folk(184, 210, "gronn") + folk(420, 160, "oransje"), { maks: 520, alt: "Hus som står vegg i vegg uten gater. Folk går på de flate takene, og stiger stikker opp av hull i takene." });
};
// Kheopspyramiden målt mot fotballbaner og en trafikkert blokk
V.kheops = () => F.svg(560, 236, `<path d="M40 190L270 44L500 190Z" fill="#dfbe7c" stroke="${G}" stroke-width="2.500"/><path d="M270 44L312 190H500Z" fill="#b98f4c" opacity=".7"/>` + [1, 2, 3, 4, 5].map(i => `<path d="M${270 - 230 * i / 6} ${44 + 146 * i / 6}H${270 + 230 * i / 6}" stroke="${G}" stroke-width=".8" opacity=".35"/>`).join("") + [0, 1].map(i => `<rect x="${40 + i * 212}" y="196" width="208" height="22" fill="${FARGE.gronn}"/><path d="M${144 + i * 212} 196v22" stroke="#fff" stroke-width="1.500"/><circle cx="${144 + i * 212}" cy="207" r="6" fill="none" stroke="#fff" stroke-width="1.500"/>`).join("") + `<path d="M524 44V190M518 44h12M518 190h12" stroke="${G}" stroke-width="2"/>` + F.tx(516, 122, "146 m", { s: 16, a: "end" }) + F.tx(270, 234, "Hver side er 230 meter: mer enn to fotballbaner", { s: 15 }), { maks: 520, alt: "Kheopspyramiden var 146 meter høy. Hver side er 230 meter, mer enn to fotballbaner." });
// Esken fra kjelleren med innholdet
V.eske = () => {
  const konv = (x, y, t, v, f = "#fffaf0") => `<g transform="translate(${x} ${y})rotate(${v})"><rect width="118" height="72" fill="${f}" stroke="${G}" stroke-width="1.800"/><path d="M0 0L59 38L118 0" fill="none" stroke="${G}" stroke-width="1.500"/><text x="59" y="60" font-size="17" font-weight="700" text-anchor="middle" fill="#1d1a2f">${t}</text></g>`;
  const barn = (x, h, f) => `<path d="M${x - 13} 88v-${h}q13 -10 26 0v${h}z" fill="${FARGE[f]}"/><circle cx="${x}" cy="${88 - h - 12}" r="11" fill="#e8b98f"/><path d="M${x - 12} ${88 - h - 11}q1 -14 12 -14t12 14q-12 -7 -24 0z" fill="#4a2f1a"/>`;
  return F.svg(600, 306, `<path d="M196 112h212l26 -30H170z" fill="#c89a5c" stroke="${G}" stroke-width="2"/><path d="M170 112h264v132H170z" fill="#b98548" stroke="${G}" stroke-width="2.500"/><rect x="252" y="150" width="100" height="50" fill="#fff" stroke="${G}" stroke-width="1.500"/><text x="302" y="186" font-size="31" font-weight="800" text-anchor="middle" fill="#1d1a2f">124</text>`
    + `<g transform="translate(14 22)rotate(-5)"><rect width="146" height="112" fill="#fff" stroke="${G}" stroke-width="1.800"/><rect x="8" y="8" width="130" height="80" fill="#b9cfd8"/>${barn(38, 24, "rod")}${barn(74, 44, "oransje")}${barn(110, 30, "turkis")}<rect x="20" y="38" width="108" height="34" fill="#efdfb8" stroke="#5a3a16" stroke-width="1.500"/><path d="M28 50q16 -10 40 0t50 -2v14q-50 10 -90 0z" fill="${FARGE.gronn}" opacity=".6"/><text x="73" y="105" font-size="14" font-weight="700" text-anchor="middle" fill="#1d1a2f">5B</text></g>`
    + konv(22, 176, "Til Φ fra Σ", 6) + konv(456, 24, "Til Σ fra Φ", -6) + konv(464, 126, "PRIVAT!", 5, "#f7d9df")
    + `<g transform="translate(468 226)"><rect width="112" height="68" fill="#f1e6c8" stroke="${G}" stroke-width="1.800"/><text x="56" y="28" font-size="14" font-weight="700" text-anchor="middle" fill="#1d1a2f">Grunnlov</text><text x="56" y="47" font-size="14" font-weight="700" text-anchor="middle" fill="#1d1a2f">for Sennif</text></g>`
    + `<circle cx="172" cy="276" r="22" fill="#d9a436" stroke="#8a6012" stroke-width="3"/><text x="172" y="281" font-size="11.500" font-weight="800" text-anchor="middle" fill="#5a3a06">79 f.Kr.</text><g transform="translate(214 254)rotate(-3)"><rect width="150" height="44" fill="${FARGE.gul}" stroke="${G}" stroke-width="1.800"/><text x="75" y="28" font-size="17" font-weight="800" text-anchor="middle" fill="#1d1a2f">Reis til Sennif!</text></g>`, { maks: 560, alt: "Eske 124 med et bilde av tre barn som holder et kart foran ansiktene, to brev merket med greske bokstaver, en konvolutt merket Privat, Grunnlov for Sennif, en reisebrosjyre og en gullmalt mynt" });
};

BOKER["samfunn-5"].mer = [...(BOKER["samfunn-5"].mer || []), () => [

/* ==================== 2 DETEKTIV I FORTIDEN ==================== */
{
  navn: "Detektiv i fortiden",
  laer: ["Regne med år før og etter Kristus, og lese en tidslinje", "Se forskjell på førstehåndskilder og andrehåndskilder", "Spørre hvem som har laget en kilde, når og hvorfor", "Sammenligne to kilder som forteller ulikt om det samme"],
  inn: [
    `I oktober vet hele skolen at 5B jakter på en øy. Torunn, som er vaktmester, stikker hodet inn i klasserommet.

    «Sennif?» sier hun. «Jeg trodde det var en flekk på kartet. Den har vært der så lenge jeg har vært her.»

    «Hvor lenge er det?» spør Hedda og tar fram blokka.

    «Siden 2009.»

    Det er det første de får vite om *når*. Nå skal de undersøke resten av arket. Den neste delen handler om historie, og der er det flere merkelige ting. For å se dem må du kunne to ting: regne med tid, og stille de riktige spørsmålene til en kilde.`
  ],
  del: [
  /* ---------- 2A ---------- */
  { navn: "Før og etter Kristus", ferd: ["sf5-tid"], km: "", inn: [
    `Skal du fortelle når noe skjedde, må du telle fra et sted. Vi teller fra året da man mente at **Kristus** ble født. Det var en munk i Roma som fant på det rundt år 525. Hans navn var Dionysius, og han regnet nok feil med noen år. Men tellingen ble brukt av flere og flere, og i dag brukes den over nesten hele verden, også av folk som ikke er kristne.

    Alt etterpå er **e.Kr.** (etter Kristus). Når vi skriver 2026, mener vi 2026 e.Kr. Alt før er **f.Kr.** (før Kristus). I noen bøker står det **fvt.** og **evt.** (før og etter vår tidsregning). Det betyr det samme.`,
    { visste: "Det finnes flere måter å telle år på. Høsten 2026 var det år 5787 i den jødiske kalenderen, år 1448 i den islamske og år 2569 i kalenderen de bruker i Thailand, som teller fra Buddhas død.", navn: "Hvilket år er det egentlig?" },
    `### Årene som teller bakover
    Etter Kristus blir tallene større jo lenger fram vi kommer. **Før** Kristus er det omvendt, omtrent som minusgrader på et termometer. Derfor er 800 f.Kr. eldre enn 300 f.Kr. En som ble født i 70 f.Kr., kunne fylle 30 år i 40 f.Kr.`,
    { f: F.tidslinje([[-776, "Første olympiske leker vi vet om", "oransje"], [-300, "300 år før", "oransje"], [79, "Vesuv får utbrudd", "bla"], [476, "Vest-Roma faller", "bla"], [793, "Vikinger angriper Lindisfarne", "bla"]], { perioder: [[-900, 1, "før Kristus", "oransje"], [1, 900, "etter Kristus", "bla"]] }), t: "Lenger til venstre er alltid eldre, både før og etter Kristus." },
    { feil: "2500 f.Kr. må være nyere enn 500 f.Kr., for tallet er størst.", rett: "Se etter **f.Kr.** før du ser på tallet. Står det f.Kr., betyr et stort tall at det er lenge siden. 2500 f.Kr. er 2000 år eldre enn 500 f.Kr." },
    `### Året som ikke finnes
    Hedda leser fra arket: *De første menneskene kom til øya i år 0.*

    Men etter 1 f.Kr. kommer 1 e.Kr. Det finnes ikke noe år 0. Dionysius kjente ikke tallet null, for det ble ikke brukt i Europa den gangen.`,
    { f: V.aarene(), t: "Fra 1 f.Kr. går vi rett til 1 e.Kr." },
    `Jakub ser noe mer. «Først står det at de første kom i år 0,» sier han. «Så står det at de dyrket jorda i 4000 f.Kr. Hvem var det som dyrket, da, hvis ingen hadde kommet?» Arket er uenig med seg selv. Det er bevis nummer seks.

    Bevis nummer sju finner Idil. Mynten i Ekki skal være merket med årstallet «79 f.Kr.». Tenk deg om før du leser videre: Hva er galt med den mynten?

    Den som laget en mynt 79 år før Kristus, visste ikke at Kristus skulle bli født. Folk telte ikke ned til noe. Romerne skrev for eksempel hvem som styrte det året. En mynt med «f.Kr.» på er alltid falsk.`,
    { eks: "Hvor lang tid gikk det fra kong Hammurabi av Babylon (rundt 1750 f.Kr.) til slaget ved Stiklestad (1030)?", los: ["**Gå først fram til Kristus.** Fra 1750 f.Kr. er det omtrent 1750 år.", "**Gå så videre.** Fra Kristus til 1030 er det omtrent 1030 år.", "**Legg sammen:** $1750 + 1030 = 2780$. Det er omtrent 2800 år.", "Er begge årstallene på samme side av Kristus, trekker du fra i stedet. Fra 1750 f.Kr. til 500 f.Kr. er det $1750 - 500 = 1250$ år."] },
    `### Århundrer og perioder
    Et **århundre** er hundre år, og et **årtusen** er tusen år. 1700-tallet er alle årene fra 1700 til 1799. Bytt ut de to siste sifrene med nuller, så har du det: 1746 er på 1700-tallet, 1349 på 1300-tallet og 476 på 400-tallet.

    Lange tider får egne navn. De heter **perioder**. Navnene er noe vi har funnet på etterpå. Ingen våknet en morgen og sa: «I dag begynner bronsealderen.»`,
    { tab: [["Periode i Norge", "Omtrent når", "Hvorfor heter den det?"], ["Steinalderen", "9500–1800 f.Kr.", "Redskapene var av stein, bein og tre."], ["Bronsealderen", "1800–500 f.Kr.", "De rikeste skaffet seg smykker og våpen av bronse."], ["Jernalderen", "500 f.Kr.–1050 e.Kr.", "Folk lærte å lage jern av myrmalm. Vikingtida er den siste delen."], ["Middelalderen", "1050–1500 e.Kr.", "Navnet betyr «tida i midten», mellom oldtida og nyere tid."]], t: "Årstallene er omtrentlige, for forandringene kom sakte. I Egypt og Hellas begynte bronsealderen mye tidligere enn i Norge." },
    `### En trapp gjennom tida
    Det er vanskelig å *kjenne* hvor lenge siden noe er. Idil får en idé. I trappa fra loftet til kjelleren på Kvernhaug skole er det 24 trinn. Hun lar hvert trinn være 500 år.`,
    { f: V.tidstrapp(), t: "Fra i dag og 12 000 år bakover. Mennesker som oss har funnes i omtrent 300 000 år. Da måtte trappa hatt 600 trinn." },
    `Hele historien om konger, byer, skrift og penger får plass på de elleve øverste trinnene. Oskar går helt ned. Nederst står det en dør på gløtt, og bak den ser han hyller med pappesker. Det er nummer på dem. Han slår av lyset og løper opp igjen.`,
    { gjor: "Finn en trapp, eller legg 24 ark på rad i en gang. Skriv lapper med hendelser fra dette kapitlet, og regn ut hvilket trinn de hører til på: Ta antall år siden, og del på 500. Sett også ut deg selv, bestemor eller en annen du kjenner. Hvor stor del av et trinn er et helt liv?", navn: "Lag tidstrappa" }
  ], oppg: [
    { grad: 1, sp: "Sett i kronologisk rekkefølge, med det eldste først: 300 e.Kr. · 1200 f.Kr. · 50 f.Kr. · 793 e.Kr.", svar: "1200 f.Kr. · 50 f.Kr. · 300 e.Kr. · 793 e.Kr." },
    { grad: 2, sp: "En romer ble født i 63 f.Kr. og døde i 14 e.Kr. Omtrent hvor gammel ble han? (Det var keiser Augustus.)", svar: "63 + 14 = 77, men siden det ikke finnes noe år 0, ble han 76 eller 75 år. Augustus døde rett før han fylte 76. «Omtrent 76» eller «omtrent 77» er godt nok." },
    { grad: 3, sp: "Bruk tidstrappa, der hvert trinn er 500 år.\n\na) Hvilket trinn hører 1526 til på?\n\nb) På hvilket trinn står en som er 5000 år bakover i tid? Hva slags periode var det i Norge da?", svar: "a) Første trinn ned (2026 − 1526 = 500). b) Trinn 10 (5000 : 500). Det var steinalder i Norge, rundt 3000 f.Kr." },
    { grad: 4, sp: "Pyramiden til Kheops ble bygd rundt 2560 f.Kr. Kleopatra, som var dronning i Egypt, døde i 30 f.Kr. Er Kleopatra nærmest pyramidene eller nærmest oss i tid? Vis hvordan du regner.", svar: "Fra 2560 f.Kr. til 30 f.Kr. er det 2530 år. Fra 30 f.Kr. til 2026 er det omtrent 2055 år. Kleopatra levde altså nærmere oss enn byggingen av pyramiden." },
    { grad: 5, sp: "En antikvitetshandler selger et «ekte romersk sverd». På skaftet står det: *Laget i det 1. århundret før Kristus.* Skriv to setninger til handleren om hva som er galt. Foreslå så hvordan man kunne funnet ut hvor gammelt sverdet virkelig er.", linjer: 3, svar: "For eksempel: Ingen som levde før Kristus, kunne skrive «før Kristus». Teksten må være laget senere, så sverdet er enten falskt eller skrevet på etterpå. En arkeolog kan sammenligne formen med sverd fra trygge funn og undersøke metallet." }
  ] },
  /* ---------- 2B ---------- */
  { navn: "Kilder: Hvem, når og hvorfor?", ferd: ["sf5-kilder"], km: "KM14686", inn: [
    `Ingen av oss har vært i steinalderen eller i Romerriket. Alt vi vet om fortiden, kommer fra **kilder**. En kilde er noe eller noen vi får kunnskap fra.`,
    { tab: [["Slags kilde", "Eksempler", "I saken om Sennif"], ["**Skriftlig**", "brev, avis, lov, dagbok, regnskap", "det løse arket, lista over kart på skolen"], ["**Muntlig**", "en som forteller, et intervju, et sagn", "Torunn, som har sett kartet siden 2009"], ["**Gjenstand**", "øks, mynt, hus, skår, bein", "selve veggkartet"], ["**Bilde**", "helleristning, maleri, foto, film", "(ingen ennå)"]], t: "Fire slags kilder. Gjenstander som er blitt igjen fra fortiden, kalles også **levninger**." },
    `### Var de der selv?
    En **førstehåndskilde** kommer fra noen som var der selv. En **andrehåndskilde** er laget av noen som har hørt eller lest om det.

    Er førstehånd best, da? Det kommer an på hva du vil vite. En som løp fra en brann, vet hvordan røyken luktet. En forsker som skriver om brannen hundre år senere, har lest avisene, brevene og rapporten fra brannvesenet, og vet mer om hvor mange hus som brant. De er gode til ulike ting.`,
    { les: "Mannen i isen", av: "En ekte historie fra Alpene", tekst: `I september 1991 gikk et tysk ektepar i fjellet på grensen mellom Italia og Østerrike. I smeltevannet fra en isbre så de en død mann. De trodde han var en fjellklatrer som var omkommet for noen år siden.

    Så begynte forskerne å undersøke ham. Ved siden av ham lå ei øks av kobber, en bue som ikke var ferdig, og sko fôret med gress. Prøver viste at han hadde levd for omtrent 5300 år siden. Han fikk navnet Ötzi, etter dalen Ötztal.

    I ti år trodde mange at Ötzi hadde gått seg bort og frosset i hjel. I 2001 så noen nøye på et nytt røntgenbilde. Der, bak skulderen, satt en liten pilspiss av stein. Han var blitt skutt bakfra.

    Senere fant forskerne magesekken hans. Det siste måltidet var kjøtt av steinbukk og hjort, og korn. Kornet forteller at det fantes bønder i dalene. Hvem som skjøt, og hvorfor, vet vi fortsatt ikke.` },
    { tab: [["Dette vet vi", "Dette er trolig", "Dette vet vi ikke"], ["Han levde for omtrent 5300 år siden.", "Han døde av pilskuddet.", "Hvem skjøt?"], ["Han hadde spist kjøtt og korn.", "Han kjente folk som dyrket jorda.", "Hva het han?"], ["Det satt en pilspiss i skulderen hans.", "Den som skjøt, var ikke ute etter kobberøksa, for den lå igjen.", "Hva var de uenige om?"]], t: "Gode historikere og arkeologer skiller mellom det de vet, det de tror og det de ikke vet." },
    { tenk: "I ti år sto det i mange bøker at Ötzi frøs i hjel. Var bøkene løgn?", svar: "Nei. Forfatterne skrev det forskerne trodde ut fra det de visste da. Så kom det et nytt spor, og da måtte forklaringen endres. Å skrive om historien når vi får vite mer, er et tegn på god forskning." },
    `### Tre spørsmål til hver kilde
    **Hvem** har laget den? **Når**? Og **hvorfor**? Det siste er ofte det viktigste. En som vil selge deg noe, skryte av seg selv eller få deg over på sin side, forteller ikke alt.`,
    { eks: "Rundt 1274 f.Kr. kjempet farao Ramses 2. mot hettittene ved byen Kadesj. På tempelveggene i Egypt sto det at Ramses vant nesten alene, mens soldatene hans flyktet. Hvem vant egentlig?", los: ["**Hvem?** Ramses bestemte selv hva som skulle stå på tempelveggene. Han er avsenderen.", "**Når?** Like etter slaget. Det er nært i tid, og det er bra.", "**Hvorfor?** En konge vil se sterk ut. Det gir grunn til å tvile på det han skryter av.", "**Finn en kilde til.** Tekster fra hettittene sier at Ramses måtte trekke seg tilbake, og at de tok landet han hadde kommet for å erobre.", "**Hva er de enige om?** At det var et stort slag ved Kadesj. Mange historikere tror at ingen av dem vant helt. Omtrent femten år senere sluttet de fred, og avtalen finnes fortsatt."] },
    { feil: "Når to kilder forteller ulikt om det samme, må én av dem lyve.", rett: "De kan ha sett hver sin del, husket ulikt eller syntes at ulike ting var viktige. Let etter hva de er **enige** om, og finn gjerne en tredje kilde." },
    `### Når kildene krangler om en dato
    I år 79 fikk vulkanen Vesuv et voldsomt utbrudd, og byen Pompeii ble begravd i aske. En mann som het Plinius, så det på avstand som ung og skrev om det i et brev. I kopiene vi har av brevet, står det at det skjedde i august.

    I 2018 fant arkeologer noe skrevet med kull på en vegg i Pompeii. Det var en dato som tilsvarer 17. oktober. Kull viskes lett bort, så mange mente at det måtte være skrevet like før utbruddet. Da kan ikke byen ha gått under i august! Andre svarte at kullet kan ha vært der i et år eller mer. Forskerne er fortsatt uenige.

    Brevet er ikke det Plinius selv skrev. Det er skrevet av for hånd mange ganger gjennom tusen år, og den som skrev av, kan ha gjort feil. Også gode kilder kan ha feil i seg.`,
    `### 5B undersøker arket
    Nå er klassen klar for sin egen kilde. De legger det løse arket ved siden av en ekte side fra bind 10.`,
    { tab: [["", "Ekte side i leksikonet", "Det løse arket"], ["**Hvem?**", "Forfatteren står nederst.", "Ingen har skrevet under."], ["**Papiret**", "Tynt og glatt, med sidetall.", "Vanlig skrivepapir, uten sidetall."], ["**Når?**", "Bind 10 ble trykt i 1981.", "Brødet koster «3 euro»."]], t: "To kilder ved siden av hverandre." },
    `«Euro!» roper Oskar. «Hadde de euro i 1981?»

    Det hadde de ikke. Folk fikk euro som mynter og sedler 1. januar **2002**. En tekst kan ikke være eldre enn det yngste den forteller om. Altså er arket skrevet i 2002 eller senere, og lagt inn i leksikonet etterpå. Det er bevis nummer åtte.

    På kontoret finner de ei gammel liste over alt skolen eier. *Europakart, kjøpt 1996* står det. Det passer med grensene, som sa mellom 1993 og 2003. Og Torunn så øya på kartet i 2009.`,
    { f: F.tidslinje([[1996, "skolen kjøper kartet", "bla"], [2002, "euro i lomma", "rod"], [2009, "Torunn ser øya", "gronn"]], { fra: 1990, til: 2014, perioder: [[1993, 2003, "grensene", "bla"], [2002, 2009, "øya og arket?", "rod"]] }), t: "Fire kilder sammen: Er det de samme som har laget øya og arket, skjedde det mellom 2002 og 2009." },
    { regel: "Hvem har laget kilden? Når? Hvorfor? Hva sier andre kilder? Og husk: En kilde kan ikke være eldre enn det yngste den nevner.", navn: "Detektivens spørsmål" }
  ], oppg: [
    { grad: 2, sp: "Skriv om det er en førstehåndskilde eller en andrehåndskilde til Ötzis liv.\n\na) kobberøksa hans\n\nb) en bok om Ötzi fra 2015\n\nc) maten i magen hans\n\nd) en film om Ötzi", svar: "a) førstehånd. b) andrehånd. c) førstehånd. d) andrehånd." },
    { grad: 3, sp: "Torunn sier at øya var på kartet i 2009. Hva kan hun ikke fortelle noe om? Hvorfor er hun likevel en viktig kilde?", svar: "Hun vet ikke hvem som tegnet øya, eller når, for den var der da hun kom. Men hun kan fortelle at det må ha skjedd i 2009 eller før." },
    { grad: 4, sp: "Finn feilen i denne tanken: «Arket er skrevet i 2002 eller senere. Altså er det skrevet i 2002.»", svar: "2002 er det tidligste det kan være, ikke det eneste mulige. Arket kan like gjerne være fra 2005 eller 2008. Vi trenger flere spor for å komme nærmere." },
    { grad: 4, sp: "To elever forteller om den samme fotballkampen. Målvakten: «Dommeren ødela alt.» Dommeren: «Kampen var jevn og rolig.»\n\na) Hva kan de være enige om?\n\nb) Hvorfor forteller de så ulikt?\n\nc) Hvilken tredje kilde ville du ha lett etter?", svar: "a) At kampen ble spilt, hvem som var med, og trolig resultatet. b) De hadde ulike oppgaver og følelser, og begge vil fremstå godt. c) For eksempel en video, en tilskuer som ikke holdt med noen, eller kamprapporten." },
    { grad: 5, sp: "Lag en liten kilde fra «år 1950» på et halvt ark: et brev, en handleliste eller en billett. Gjem én feil i den, noe som ikke fantes da. Bytt med en medelev og finn feilen i hverandres.", linjer: 4, svar: "For eksempel et brev fra 1950 der noen skriver at de skal «sende en melding når bussen kommer», eller en handleliste med frossenpizza. Skriv gjerne «laget for øving» på baksiden, så ingen blir lurt på ordentlig." }
  ] },
  /* ---------- 2C ---------- */
  { navn: "Øyer som lurte hele verden", ferd: [], km: "KM14686", inn: [
    `«Ingen voksne kartmakere ville gått på noe sånt,» sier Oskar. Der tar han feil. Dette er ekte historier.`,
    { les: "Frisland", av: "Øya som ble tegnet av i over hundre år", tekst: `I 1558 ga en mann i Venezia ut en bok med et kart. Han het Nicolò Zeno. Kartet viste en stor øy sør for Island, og den het Frisland. Der var det byer og bukter med navn. Zeno skrev at slektningene hans hadde vært der i 1390-årene, og at han bygde på gamle brev som lå hjemme hos familien.

    Ingen andre hadde sett øya. Likevel begynte de beste kartmakerne i Europa å tegne den. De så den på andres kart og tegnet av. Slik ble Frisland stående på kart i over hundre år. Først da mange nok skip hadde seilt gjennom havet der uten å støte på land, forsvant den.` },
    { les: "Sandy Island", av: "Øya som ble borte i 2012", tekst: `Stillehavet, november 2012. Et forskningsskip fra Australia er på vei mot Sandy Island. Øya skal være over tjue kilometer lang, og den står på sjøkart, i atlas og på digitale kart. Den har vært der i over hundre år.

    Kapteinen er urolig, for han vil ikke grunnstøte om natta. Men da skipet kommer fram, er det ingenting der. Bare bølger. De måler dybden: over 1300 meter.

    Trolig hadde et skip på 1800-tallet sett noe som lignet på land, kanskje et stort flak av flytende vulkanstein. Noen tegnet det inn på et kart. Andre tegnet av. Til slutt kom øya inn i de digitale kartene også, uten at noen dro for å se etter. Etter turen ble den slettet.` },
    `### Mange som sier det samme, eller én som er tegnet av?
    Hedda sa det den første dagen: «Det står to steder.» Hundre kart viste Frisland. Men de hundre kartene var egentlig én kilde, for alle hadde tegnet av den samme. To kilder støtter bare hverandre når de har fått vite det **hver for seg**.

    Slik er det på nettet også. Den samme setningen kan stå på femti nettsider fordi alle har kopiert fra én.`,
    { f: F.flyt(["Én forteller om en øy", "En kartmaker tegner den inn", "Ti andre tegner av kartet", "Folk sier: «Den må finnes, for den er på alle kartene!»"], { d: -1 }), t: "Slik kan en feil se ut som en sannhet." },
    { tenk: "Sennif står på veggkartet og på det løse arket. Teller det som én kilde eller to? Hva må du vite for å svare?", svar: "Vi må vite om de er laget av de samme. Har den som tegnet øya, også skrevet arket, er det egentlig bare én kilde. Det ser slik ut, for ingen andre steder nevner øya." },
    { snakk: "Hva kan grunnen være til at noen tegner en øy som ikke finnes? Finn minst fire ulike grunner. Er noen av dem greie? Hvilke er ikke det?", navn: "Hvorfor gjør noen slikt?" }
  ], oppg: [
    { grad: 1, sp: "Hvor lenge er det siden boka om Frisland kom ut (1558)? Regn til året du leser dette.", svar: "I 2026 er det 2026 − 1558 = 468 år." },
    { grad: 2, sp: "Hva var likt i historiene om Frisland og Sandy Island? Finn to ting.", svar: "For eksempel: Folk tegnet av andres kart uten å sjekke. Øyene sto på kart i over hundre år. De ble borte fra kartene fordi skip dro dit og ikke fant noe." },
    { grad: 3, sp: "Du ser den samme oppsiktsvekkende setningen på fem nettsider. Skriv tre ting du kan gjøre for å finne ut om den stemmer.", linjer: 3, svar: "For eksempel: Finn ut hvor setningen kom først. Se etter hvem som har skrevet den, og når. Let etter en kilde som har undersøkt saken selv, for eksempel en forsker, et leksikon med navn på forfatteren eller en avis med redaktør." },
    { grad: 4, sp: "Hvorfor er det så mye vanskeligere å få bort en feil fra kartene enn å sette den inn?", svar: "Det er nok at én tegner feilen, så kan andre kopiere den uten arbeid. For å fjerne den må noen dra dit og undersøke, og alle som har kopiert, må få vite det. Dessuten er det flaut eller farlig å fjerne noe som kanskje finnes: Et skip kan gå på grunn." },
    { grad: 5, sp: "Noen kart har hatt små feil med vilje, for eksempel en gate som ikke finnes. Hvorfor kan en kartmaker ha gjort det? Er det riktig eller galt, synes du?", linjer: 3, svar: "Da kunne kartmakeren avsløre andre som kopierte kartet uten lov: Hadde de med gaten som ikke fantes, var det bevis. Det beskytter arbeidet hans, men de som bruker kartet, får feil opplysninger. Begge syn kan begrunnes." }
  ] }
  ],
  sam: [
    "**f.Kr.** teller bakover: 800 f.Kr. er eldre enn 300 f.Kr. Det finnes ikke noe **år 0**.",
    "Fra f.Kr. til e.Kr. **legger** du sammen årene. På samme side av Kristus **trekker** du fra.",
    "1700-tallet er årene fra 1700 til 1799. Lange tider kalles **perioder**, for eksempel jernalderen.",
    "**Førstehåndskilde:** fra en som var der. **Andrehåndskilde:** fra en som har hørt eller lest om det.",
    "Spør alltid: **Hvem** har laget kilden, **når** og **hvorfor**?",
    "To kilder støtter hverandre bare når de ikke har tatt etter hverandre.",
    "Skill mellom det vi **vet**, det vi **tror** og det vi **ikke vet**. Nye spor kan endre historien.",
    "Saken så langt: åtte bevis. Øya og arket er trolig laget mellom 2002 og 2009."
  ]
},
