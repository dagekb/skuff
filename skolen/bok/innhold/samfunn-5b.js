/* Samfunnsfag 5, kapittel 2 (tid og kilder) og 3 (jordbruk, Mesopotamia og Egypt). Se samfunn-5.js for rammen og figurene som deles (V).
   Folketall før 1950 er anslag (Our World in Data, HYDE og FN). Fem millioner i 10 000 f.Kr. og 250 millioner i år 1 er rundet av. */
{
const V = BOKER["samfunn-5"].v, G = "var(--ink)";
// Tidstrappa: 24 trinn på 500 år, fra i dag og ned til de første bøndene
V.tidstrapp = () => {
  const X = n => 34 + n * 22, Y = n => 66 + n * 10.5; let d = `M${X(0) - 26} ${Y(0)}H${X(1) - 11}`; for (let n = 1; n <= 24; n++) d += `V${rd(Y(n))}H${n === 24 ? 594 : X(n + 1) - 11}`;
  const L = [[0, "i dag", 26, "rod", "start", -14], [2, "vikinger", 50, "oransje", "start", 0], [4, "Romerriket", 72, "oransje", "start", 0], [9, "pyramidene", 98, "lilla", "start", 0], [11, "skriften", 124, "lilla", "start", 0], [12, "åkrer i Norge", 148, "gronn", "start", 0], [24, "de første bøndene", 196, "gronn", "end", 14]];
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
// Oppslagstavla i sammendragene: hva klassen vet så langt. svar = lappene under de tre delene av remsa
V.tavle = ({ bevis, naar, sub, hvem, svar, lapp }) => {
  const kort = (x, b, v, tittel, inni) => `<g transform="rotate(${v} ${x + b / 2} 80)"><rect x="${x + 3}" y="28" width="${b}" height="108" fill="#0003"/><rect x="${x}" y="23" width="${b}" height="108" fill="#fffdf4" stroke="#7a6a4a" stroke-width="1.500"/><text x="${x + b / 2}" y="51" font-size="16" font-weight="800" text-anchor="middle" fill="#7a4d22">${tittel}</text>${inni}<circle cx="${x + b / 2}" cy="26" r="6" fill="${FARGE.rod}" stroke="#fff" stroke-width="1.500"/></g>`;
  const t = (x, y, s, v, f = "#1d1a2f") => `<text x="${x}" y="${y}" font-size="${s}" font-weight="800" text-anchor="middle" fill="${f}">${v}</text>`;
  const ruter = Array.from({ length: 10 }, (_, i) => { const x = 42 + (i % 5) * 28, y = 62 + Math.floor(i / 5) * 26; return `<rect x="${x}" y="${y}" width="19" height="19" rx="3" fill="${i < bevis ? "#d9f0e1" : "#fff"}" stroke="#5a3a16" stroke-width="1.800"/>` + (i < bevis ? `<path d="M${x + 4} ${y + 10}l4 5l8 -10" fill="none" stroke="#15803d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` : ""); }).join("");
  const barn = (x, h, f, n) => `<path d="M${x - 15} 112v-${h}q15 -12 30 0v${h}z" fill="${FARGE[f]}"/><circle cx="${x}" cy="${112 - h - 13}" r="11" fill="#e8b98f"/><path d="M${x - 12} ${112 - h - 12}q1 -15 12 -15t12 15q-12 -7 -24 0z" fill="#4a2f1a"/>` + t(x, 127, 13.5, n);
  const under = [[92, 128], [320, 210], [530, 110]].map(([x], i) => { const b = Math.max(34, svar[i].length * 8.2 + 16); return `<path d="M${x} 206v10" stroke="${FARGE.rod}" stroke-width="2.500"/><rect x="${rd(x - b / 2)}" y="216" width="${rd(b)}" height="25" rx="4" fill="#fffdf4" stroke="#7a6a4a" stroke-width="1.500"/>` + t(x, 234, 15, svar[i], svar[i] === "?" ? "#c22a1c" : undefined); }).join(""), lb = lapp.length * 8 + 28;
  return F.svg(620, 288, `<rect x="4" y="4" width="612" height="280" rx="10" fill="#c79a63" stroke="#7a4d22" stroke-width="7"/>` + kort(24, 172, -1.5, "Bevis mot øya", ruter) + kort(222, 172, 1, "Når ble den tegnet?", t(308, 89, naar.length > 5 ? 23 : 34, naar) + t(308, 116, 13.5, sub)) + kort(420, 176, -1, "Hvem gjorde det?", hvem ? hvem.map((n, i) => barn(452 + i * 56, [22, 38, 27][i], ["rod", "oransje", "turkis"][i], n)).join("") : t(508, 112, 48, "?", "#c22a1c"))
    + `<rect x="22" y="156" width="576" height="50" fill="#efdfb8" stroke="#8a6234" stroke-width="2"/>${V.egtall(124, 34, 194, "#5a3a16").ut}<text x="320" y="189" font-size="21" font-weight="700" text-anchor="middle" fill="#5a3a16" letter-spacing="1">ΣΙΜΟΝ · ΦΡΙΔΑ · ΛΑΡΣ</text><text x="530" y="189" font-size="21" font-weight="700" text-anchor="middle" fill="#5a3a16" letter-spacing="3">MMIV</text>` + under + `<rect x="${rd(310 - lb / 2)}" y="249" width="${rd(lb)}" height="26" fill="#ffe680" stroke="#7a6a4a" stroke-width="1.200"/>` + t(310, 267, 15, lapp), { maks: 600, alt: `Oppslagstavla til 5B: ${bevis} av 10 bevis. Når: ${naar}. Hvem: ${hvem ? hvem.join(", ") : "ukjent"}. Remsa under kartet: ${svar.map(s => s === "?" ? "ikke løst" : s).join("; ")}. ${lapp}` });
};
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

    Men etter 1 f.Kr. kommer 1 e.Kr. Det finnes ikke noe år 0. Dionysius regnet med romertall, og de har ikke noe tegn for null.`,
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
  ],
  samf: V.tavle({ bevis: 8, naar: "2002–2009", sub: "euro på arket, og Torunn", svar: ["?", "?", "?"], lapp: "Hva betyr tegnene under kartet?" })
},

/* ==================== 3 DE FØRSTE BØNDENE OG BYENE ==================== */
{
  navn: "De første bøndene og byene",
  laer: ["Forklare hvordan jordbruket forandret livet til folk, på godt og vondt", "Fortelle hvorfor de første byene vokste fram ved elver", "Fortelle om skrift, lover og arbeid i Mesopotamia og Egypt", "Lese og skrive tall med egyptiske tegn"],
  inn: [
    `«Bevis ni,» sier Oskar. «Potetene.»

    Han har lest på arket igjen. *Allerede i steinalderen, rundt 4000 f.Kr., dyrket bøndene på Sennif poteter og mais.*

    «Hva er galt med det?» spør Jakub. «Folk dyrket jo jorda i steinalderen.»

    Det har han rett i. Men hva dyrket de? Og hvorfor begynte noen å dyrke jorda i det hele tatt? For å svare må vi langt ned i tidstrappa, til trinn 24.`
  ],
  del: [
  /* ---------- 3A ---------- */
  { navn: "Fra jakt til jordbruk", ferd: ["sf5-jordbruk"], km: "KM14685", inn: [
    `I nesten hele historien har alle mennesker vært **jegere og sankere**. De jaktet, fisket og samlet røtter, nøtter, egg og bær. Når det ble lite mat ett sted, gikk de videre. De eide bare det de klarte å bære.

    De var ikke dumme eller hjelpeløse. Barna lærte tidlig å kjenne igjen planter, følge spor og lage redskaper. De hadde også et husdyr lenge før de ble bønder: **hunden**.

    ### Noen begynner å så
    For rundt 12 000 år siden var siste istid slutt, og klimaet ble mildere. I **Den fruktbare halvmånen** i Midtøsten vokste det vill hvete og ville linser. Folk samlet frøene. Så begynte noen å legge litt til side og så det med vilje.

    År etter år sådde de frø fra de beste plantene, og sakte forandret plantene seg. Slik ble det med dyrene også: De villeste geitene ble spist først, og de roligste fikk unger. Etter mange generasjoner var de husdyr.`,
    { f: F.kart("verden", { d: -1, punkt: [["hvete, sau, geit", 34, 41, "rod", "v"], ["ris, soya", 32, 112, "gronn", "h"], ["mais, gresskar", 19, -99, "oransje", "h"], ["poteter, lama", -14, -72, "lilla", "v"], ["kaffe", 8, 38, "bla", "v"], ["bananer, sukkerrør", -6, 144, "rosa", "v"]] }), t: "Jordbruket ble funnet opp mange steder, uten at folk visste om hverandre." },
    `Se på poteter og mais. De kommer fra **Amerika**. Folk i Europa hadde aldri sett dem før Kristoffer Columbus krysset Atlanterhavet i 1492. Ingen kan ha dyrket poteter i Nord-Atlanteren 5500 år før det! Der har du bevis nummer ni.`,
    { tenk: "Hvilke av disse rettene kunne en bonde i Europa ha laget i år 1000: grøt av bygg, tomatsuppe, stekt fisk, popkorn, ertesuppe, pommes frites?", svar: "Grøt av bygg, stekt fisk og ertesuppe. Tomater, mais og poteter kommer fra Amerika og var ukjente i Europa." },
    `### Åkeren kan ikke flyttes
    Den som sår korn, må passe på det og vente til det er modent. Derfor måtte bønder **bo fast**. Så skjedde det én ting til. En god åker ga mer mat enn familien trengte. Det som blir til overs, heter **overskudd**.`,
    { f: F.flyt(["Folk dyrker korn og bor fast", "Avlingen gir overskudd", "Noen slipper å lage mat selv", "De blir pottemakere, vevere, smeder og prester", "Landsbyer vokser til byer"], { d: -1 }), t: "Det ene førte til det andre, men det tok flere tusen år." },
    `At folk har ulike jobber og bytter med hverandre, heter **arbeidsdeling**. Uten overskudd av mat hadde det ikke funnets verken tannleger, dataspill eller skoler.`,
    { les: "Byen uten gater", av: "Çatalhöyük i Tyrkia, for rundt 9000 år siden", f: V.catal(), t: "Slik kan det ha sett ut. Taket var både gate og stue.", tekst: `Du skal hjem til en venn, men du finner ingen dør. Du finner ikke noen gate heller. Husene står vegg i vegg, som ruter i en sjokoladeplate. Du må opp en stige, gå bortover takene og klatre ned gjennom et hull i taket hans.

    Slik bodde flere tusen mennesker i Çatalhöyük, et av de første stedene på jorda der så mange bodde tett sammen. De dyrket hvete og erter og holdt sauer og geiter. Veggene var pusset hvite, og noen hadde malerier av ville dyr. De døde ble gravlagt under gulvet, der familien sov.

    Arkeologene kan se på skjelettene at det ikke bare var fint å bo slik. Røyken fra ildstedet gikk ut samme hull som folk klatret gjennom. Mange hadde hull i tennene, og sykdom smittet lett.` },
    `### Var det egentlig bedre?`,
    { tab: [["", "Jegere og sankere", "Bønder"], ["Mat", "variert, men usikker", "mye av det samme, men et lager til vinteren"], ["Arbeid", "jakt og sanking, ofte med mye fri", "lange dager, særlig om våren og høsten"], ["Helse", "få smittsomme sykdommer", "mer hull i tennene og mer smitte fra folk og dyr"], ["Farer", "dårlig jakt, ulykker", "tørke, skadedyr og krig om god jord"], ["Eiendeler", "det du kan bære", "hus, jord, dyr. Noen eier mye, andre ingenting"]], t: "Forskerne kan lese mye av dette ut av skjeletter, frø og avfall." },
    `Hvorfor fortsatte de, hvis det var så slitsomt? Én grunn er at en åker kan mette mange flere enn en skog kan. Familiene ble større. Etter noen generasjoner var de så mange at det ikke gikk an å snu.`,
    { f: F.soyler([["10 000 f.Kr.", 5, "bla"], ["år 1", 250, "bla"], ["1500", 500, "gronn"], ["1800", 1000, "gronn"], ["1900", 1650, "oransje"], ["2022", 8000, "rod"]], { over: true, b: 520, h: 230 }), t: "Omtrent hvor mange millioner mennesker det var på jorda. Tallene fram til 1900 er anslag. Kilde: Our World in Data og FN." },
    `Se på den siste søylen. På 1800- og 1900-tallet kom **maskiner**, **kunstgjødsel** og bedre medisiner. En traktor gjør arbeidet til mange hester og mennesker. For 200 år siden arbeidet de fleste i Norge med mat. I dag er det bare to eller tre av hundre, selv om vi teller med både jordbruk, skogbruk og fiske. Fortsatt gjelder den gamle regelen: Når færre lager maten, kan flere gjøre noe annet, og byene vokser.`,
    { feil: "En dag fant noen opp jordbruket, og så ble alle bønder.", rett: "Forandringen tok tusenvis av år. Til Oslofjorden kom de første bøndene for rundt 6000 år siden. Lenge levde folk der av både åker, jakt og fiske, og mange steder i Norge var fisket viktigst helt til vår tid." },
    { visste: "Noen flytter med dyrene sine i stedet for å bo fast. De kalles **nomader**. Samer har i flere hundre år fulgt tamrein mellom vinterbeite og sommerbeite. I dag bor familiene i vanlige hus og bruker snøskuter og GPS, men reinen flytter fortsatt med årstidene. Det er ikke det samme som å jakte på villrein, for en reineier passer på dyrene sine og kjenner dem på merket i øret.", navn: "Å flytte med reinen" },
    { eks: "Hvordan har jordbruket påvirket hvor du bor? Finn en kjede av årsak og virkning.", los: ["**Start nå:** Jeg bor i et tettsted med butikker og skole.", "**Hvorfor kan folk bo tett her?** Fordi noen andre lager maten og frakter den hit.", "**Hvorfor kan de lage så mye?** Fordi maskiner, gjødsel og gode kornslag gir stort overskudd.", "**Hvor begynte det?** Med dem som for 12 000 år siden la av frø og sådde dem.", "Mellom årsakene og virkningen kan det gå tusenvis av år."] },
    { gjor: "Gå gjennom det du spiste i går. Velg fem ting, og finn ut hvor planten eller dyret først ble temmet. Sett dem på et verdenskart. Hvor mange av rettene dine var umulige i Norge før 1492?", navn: "Middagen din på kartet" }
  ], oppg: [
    { grad: 1, sp: "Hvilke av disse hører til bønder, og hvilke hører til jegere og sankere? *flytter ofte · har lager av korn · eier bare det de kan bære · bor i faste hus · har åker*", svar: "Bønder: har lager av korn, bor i faste hus, har åker. Jegere og sankere: flytter ofte, eier bare det de kan bære." },
    { grad: 3, sp: "Bruk søylediagrammet over folketallet.\n\na) Omtrent hvor mange ganger så mange var vi i 2022 som i 1800?\n\nb) Hvorfor vokste folketallet så fort i den tida? Nevn to grunner.", svar: "a) 8000 : 1000 = 8 ganger så mange. b) For eksempel maskiner, kunstgjødsel, bedre medisiner og renere vann." },
    { grad: 4, sp: "En arkeolog finner dette på en boplass: brente hvetekorn, en slitt kvernstein, bein av unge geiter og restene av et hus med tykt gulv. Hva kan hun si om dem som bodde der? Hvilke spor bygger hun det på?", linjer: 3, svar: "De var trolig bønder. Hvetekornene og kvernsteinen tyder på at de dyrket korn og malte mel. Mange unge geiter tyder på husdyr. Et hus med solid gulv tyder på at de bodde fast." },
    { grad: 5, sp: "En forfatter har kalt jordbruket «det største feilgrepet i historien». Andre mener at det er den viktigste oppfinnelsen vi har gjort. Skriv ett godt argument for hver side. Hva mener du?", linjer: 4, svar: "Feilgrep: Folk fikk hardere arbeid, dårligere helse, større forskjeller og flere kriger om jord. Viktigste oppfinnelse: Uten overskudd av mat hadde vi ikke hatt byer, skrift, vitenskap eller leger, og jorda kunne ikke mettet så mange. Begge syn er greie når du begrunner dem." }
  ] },
  /* ---------- 3B ---------- */
  { navn: "Mesopotamia: byen, skriften og loven", ferd: ["sf5-elver"], km: "KM14685 KM14697", inn: [
    `For over 5000 år siden vokste de første store byene fram. De fleste lå ved elver. Finn dem på kartet.`,
    { f: F.kart("midtosten", { d: -1, utsnitt: [21.5, 26, 38.5, 53], elver: ["Nilen", "Eufrat", "Tigris"], punkt: [["Babylon", 32.5, 44.4, "rod", "v"], ["Ur", 30.96, 46.1, "rod", "h"], ["Memfis", 29.85, 31.25, "oransje", "v"], ["Theben", 25.7, 32.6, "oransje", "h"]], tekst: [["Mesopotamia", 34.2, 47.4, "ink", 14], ["Egypt", 27.4, 28.6, "ink", 14], ["Eufrat", 34.2, 38.9, "bla", 12], ["Tigris", 36.6, 44.6, "bla", 12], ["Nilen", 23.3, 31.3, "bla", 12]] }), t: "Mesopotamia betyr «landet mellom elvene». Det ligger der Irak er i dag." },
    `Hvorfor akkurat der, i et land der det nesten ikke regner? Fordi elvene gikk over breddene og la igjen næringsrik gjørme, **slam**. Folk gravde kanaler og ledet vannet ut til åkrene. Det heter **kunstig vanning**. Med vann og slam ga åkrene så mye korn at det ble mat til en hel by.

    Men en kanal kan ingen grave alene. Noen måtte bestemme hvem som skulle grave, hvem som fikk vann først, og hvem som skulle betale skatt i korn. Slik fikk byene konger, prester og skrivere.`,
    `### Skriften begynte som regnskap
    Vi vet ikke navnet på den som fant opp skriften, men vi vet hva den ble brukt til først. Ikke eventyr og ikke brev, men *lister*: så mange krukker korn, så mange sauer. De trykte tegn i våt leire med et strå. Tegnene ser ut som små kiler, så vi kaller det **kileskrift**. Leire som er tørket eller brent, varer lenge. Derfor har vi hundretusener av leirtavler i dag.`,
    { rad: [{ f: V.kile(3), t: "3" }, { f: V.kile(12), t: "12" }, { f: V.kile(35), t: "35" }], t: "Tall i kileskrift: En stående kile er 1, og en vinkel er 10." },
    { visste: "I Mesopotamia talte de i grupper på 60. Derfor er det 60 sekunder i et minutt, 60 minutter i en time og 360 grader i en sirkel. Hver gang du ser på klokka, bruker du noe de fant på for 4000 år siden.", navn: "Klokka di er babylonsk" },
    `### En sint kunde
    Rundt 1750 f.Kr. fikk en kobberhandler i byen **Ur** et brev. Han het Ea-nasir. Avsenderen het Nanni, og han var rasende.`,
    { f: F.kilde("Du lovte meg kobber av god kvalitet. Men du viste sendebudet mitt noe som ikke var bra, og sa: «Ta det eller la være!»\n\nHvem tror du at jeg er, siden du behandler meg slik? Jeg sendte folk etter pengene mine, og du sendte dem hjem med tomme hender, enda de måtte gjennom fiendeland.\n\nFra nå av tar jeg ikke imot dårlig kobber fra deg. Jeg velger ut hvert stykke selv.", { slag: "brev", tittel: "Til Ea-nasir, fra Nanni", hvem: "Kortet ned og gjenfortalt. Leirtavlen er i British Museum i London", naar: "ca. 1750 f.Kr." }), t: "Kanskje verdens eldste klagebrev." },
    `Leirtavlen ble funnet i et hus i Ur sammen med flere brev fra misfornøyde kunder. Hva kan vi lære av den? At folk handlet over lange avstander. At noen leverte skikkelig dårlig vare. Og at det gikk an å bli like sint for 3700 år siden som i dag.

    Men husk detektivens spørsmål. Vi har bare Nannis side av saken. Svaret fra Ea-nasir, hvis han svarte, er aldri funnet.

    ### Havnebyen uten hav
    Ur var en rik by med skip fra fjerne land. I dag ligger ruinene midt i tørt land, over 200 kilometer fra kysten. Hva har skjedd? Eufrat og Tigris har båret med seg slam i tusenvis av år, og nytt land har vokst utover i Persiabukta. Elva skiftet også løp. Da skipene ikke lenger kom fram, og åkrene manglet vann, flyttet folk. Naturen formet livet til folk, akkurat som i kapittel 1.`,
    { f: F.flyt(["Elvene fører slam mot havet", "Nytt land vokser fram", "Elva og havet flytter seg bort fra Ur", "Skipene og vannet blir borte", "Byen blir forlatt"], { d: -1 }), t: "Hvorfor Ur ble en havn uten hav." },
    `### Kong Hammurabis lover
    Rundt 1750 f.Kr. fikk kong **Hammurabi** i Babylon hogd nesten 300 lover inn i en svart stein på over to meter. Den kan du se på museet Louvre i Paris. Loven gjaldt vanning, handel, lønn, ekteskap og skader. Øverst sto det at loven skulle hindre at den sterke skadet den svake.

    Det var nytt og viktig at lovene sto der alle kunne se dem. Da kunne ikke dommeren finne på en ny regel fra dag til dag. Men les denne tabellen, og se hva som mangler.`,
    { tab: [["Hvis en fri mann ødelegger øyet til …", "er straffen …"], ["en annen fri og mektig mann", "at han selv mister et øye"], ["en vanlig, fattigere mann", "å betale omtrent et halvt kilo sølv"], ["en annens slave", "å betale eieren halvparten av det slaven var verdt"]], t: "Gjenfortalt fra Hammurabis lover." },
    { tenk: "Hva er bra med Hammurabis lover, og hva er urettferdig?", svar: "Bra: Lovene var skrevet ned, så folk kunne vite hva som gjaldt. Urettferdig: Straffen var avhengig av hvem du var. En slave var verdt mindre enn en rik mann. Straffene var også svært harde. I dag sier norsk lov at alle er like for loven." },
    `**Slaver** var mennesker som andre eide. Noen var krigsfanger, andre hadde gjeld de ikke klarte å betale. Det fantes slaver i alle rikene du leser om i dette og det neste kapitlet, og mye av det vi beundrer fra den tida, bygde på arbeidet deres.`,
    { regel: "**M**esopotamia ligger **m**ellom elvene. **P**yramider, **p**apyrus og farao hører til Egypt.", navn: "Hold dem fra hverandre" }
  ], oppg: [
    { grad: 1, sp: "Hvilke to elver lå Mesopotamia mellom, og i hvilket land er det i dag?", svar: "Eufrat og Tigris. Det meste ligger i Irak." },
    { grad: 2, sp: "Hvilke tall står på leirtavlene?", f: F.svg(470, 68, [[21, 24, 89], [14, 144, 126], [43, 302, 173]].map(([v, x, w], i) => F.tx(x - 11, 38, "abc"[i], { s: 18 }) + V.inni(V.kile(v), x, 2, w * .96, 64)).join(""), { maks: 460, alt: "Tre leirtavler, a, b og c, med tall i kileskrift" }), svar: "a) 21. b) 14. c) 43." },
    { grad: 3, bred: true, sp: "Hvorfor var de første tekstene i verden lister og regnskap, og ikke fortellinger? Hvordan tror du fortellingene ble tatt vare på?", svar: "En by måtte holde orden på mye korn, mange dyr og skatt fra mange folk. Det klarer ingen å huske. Fortellinger kunne man lære utenat og fortelle videre, så det trengte man ikke skrift til. Først senere ble de skrevet ned." },
    { grad: 4, sp: "Skriv brevet som Ea-nasir kunne ha sendt tilbake til Nanni. La ham forklare saken fra sin side. Bruk høyst seks setninger.", linjer: 4, svar: "For eksempel: «Nanni, sendebudet ditt kom to uker for sent, og da hadde jeg solgt det beste kobberet. Jeg tilbød ham det jeg hadde igjen. Pengene får du når du har betalt det du skylder meg fra i fjor.» Et godt svar gir en grunn og forklarer noe Nanni ikke har sagt." },
    { grad: 5, sp: "Historien om Ur viser hva som kan skje når naturen forandrer seg rundt en by. Finn et sted i verden i dag der folk kan bli nødt til å flytte fordi havet, elva eller klimaet forandrer seg. Hva kan man gjøre?", linjer: 3, svar: "For eksempel lave øystater i Stillehavet, som Tuvalu, der havet stiger, eller Bangladesh, som har mange flommer. Man kan bygge diker, plante trær langs kysten, flytte hus til høyere land, og land kan samarbeide om å slippe ut mindre klimagasser." }
  ] },
  /* ---------- 3C ---------- */
  { navn: "Egypt: Nilens gave", ferd: [], km: "KM14685 KM14697", inn: [
    `Hver sommer hendte det samme i Egypt. Langt i sør regnet det kraftig i fjellene, og Nilen steg. Den la hele dalen under vann. Når vannet trakk seg tilbake, lå det igjen svart, fet jord. Så kunne bøndene så. På begge sider av den smale, grønne stripa lå ørkenen.

    Ble flommen for lav, ble det sult. Ble den for høy, tok den husene. Derfor målte egypterne hvor høyt elva sto, hvert eneste år. I dag holder en stor demning ved Aswan vannet igjen. Den ble ferdig i 1970, og flommen kommer ikke lenger.`,
    `### Farao og folket
    Kongen het **farao**, og folk mente at han stod guden nær. De fleste faraoene var menn, men **Hatsjepsut** var kvinne og styrte i omtrent tjue år. Under farao var det prester, skrivere, håndverkere og soldater, og så de aller fleste: bønder, som betalte skatt i korn. Nederst sto slavene.

    Egypterne trodde på et liv etter døden. Derfor tok de vare på kroppen til de døde som **mumier**, og de første store faraoene fikk pyramider til graver.`,
    { f: V.kheops(), t: "Pyramiden til farao Kheops, rundt 2560 f.Kr. I nesten 4000 år var ingen byggverk i verden høyere." },
    { feil: "Pyramidene ble bygd av slaver som ble pisket.", rett: "Arkeologer har funnet landsbyen der pyramidebyggerne bodde. Der var det hus, steder å bake brød, rester av mye kjøtt, og graver med fine innskrifter. Mange var bønder som arbeidet for farao en del av året som skatt, andre var faste håndverkere. De kunne nok ikke si nei. Men de var trolig ikke slaver." },
    `### Formannen Merer
    I 2013 fant forskerne noe ved Rødehavet som var enda eldre enn de hadde håpet: biter av **papyrus**, et slags papir laget av sivplanter. Det var arbeidsboka til en formann. Han het Merer og hadde rundt 40 mann. De fraktet hvit kalkstein med båt på Nilen til en byggeplass. Byggeplassen var Kheops' pyramide.

    Merer skrev ikke noe om hvor mektig farao var. Han skrev hvor de var om morgenen, hvor de sov om natta, og hvor mye brød de fikk. Det er 4500 år siden, og det er den eldste papyrusen med skrift som er funnet.`,
    { f: F.kilde("• syk\n• stukket av en skorpion\n• moren hans var syk\n• laget øl\n• vondt i øyet\n• begravelse i familien", { slag: "bok", tittel: "Grunner til å være borte fra jobben", hvem: "En skriver i arbeiderlandsbyen Deir el-Medina", naar: "ca. 1250 f.Kr." }).replace("Fra en bok", "Skrevet på en stein"), t: "Noen av grunnene på ei fraværsliste for 40 arbeidere som laget graver til faraoene." },
    { snakk: "Tempelveggene forteller om konger og seire. Fraværslista forteller om skorpioner og øl. Hvilken av kildene lærer du mest av? Hva ville folk om 3000 år fått vite om oss hvis de bare fant fraværet i 5. klasse?", navn: "Store og små kilder" },
    `### Skriften ingen kunne lese
    Egypterne skrev med bildetegn, **hieroglyfer**. Noen tegn betydde et ord, andre en lyd. Etter hvert sluttet folk å bruke dem, og i over tusen år kunne ingen i verden lese dem.

    Så, i 1799, fant franske soldater en stein ved byen Rosetta. På den sto den samme teksten tre ganger: med hieroglyfer, med egyptisk hverdagsskrift og på gresk. Gresk kunne de lese! Nå hadde de en nøkkel. Likevel tok det over tjue år før franskmannen Champollion knekte koden i 1822.`,
    { regel: "En strek er 1, en bue er 10, og en spiral er 100. Tegn det du trenger av hver, og legg sammen. Det finnes ikke noe tegn for null.", navn: "Egyptiske tall", f: V.egnokkel() },
    { eks: "Hvilket tall er dette?", f: V.egfig(243, 220), los: ["**Spiraler:** 2 stykker. Det er $2 \\cdot 100 = 200$.", "**Buer:** 4 stykker. Det er $4 \\cdot 10 = 40$.", "**Streker:** 3 stykker. Det er 3.", "**Legg sammen:** $200 + 40 + 3 = 243$."] },
    `### Det Risten ser på kartet
    «Vent,» sier Risten. Hun har lånt ei trappestige og står med nesa helt inntil veggkartet. «Det der er ikke pynt.»

    Helt til venstre i remsa under kartet står det noen krøller. Alle har sett dem hundre ganger. Bla tilbake til bildet av kartet, og se selv.`,
    { tenk: "Hva står det med egyptiske tall nederst på veggkartet?", svar: "Én spiral, to buer og fire streker: 100 + 20 + 4 = 124." },
    `### Folk møtes, og ideer reiser
    Egypt hadde lite tømmer. Derfor seilte de til kysten av Libanon og kjøpte sedertre. Mesopotamia manglet både stein og metall, og hentet det langveisfra. Med varene fulgte ideer: hvordan man lager hjul, regner med stjerner eller støper bronse.

    Også andre steder vokste det fram byer ved elver, blant annet ved **Indus** i det som nå er Pakistan og India, og ved **Huang He** i Kina. I Indusdalen hadde mange hus bad og avløp for over 4000 år siden. Skriften deres har ingen klart å lese ennå. Kanskje mangler vi en Rosettastein.`,
    `### I kjelleren
    Tilbake til krøllene på kartet. Et tall er det. Men hva slags tall? Ikke et årstall, og ikke et sidetall. Klassen prøver alt fra rom til telefonnumre.

    «Numrene på eskene,» sier Oskar plutselig. «Nederst i tidstrappa.»

    Torunn låser opp kjellerrommet. Eske 122. Eske 123. Så står den der, brun og støvete.`,
    { f: V.eske(), stor: true, t: "Det som lå i eske 124." },
    `Øverst ligger en kladd til kartet av Sennif, i fargeblyant. Så er det en mynt av leire, malt med gullmaling. Det er en liten bok med tittelen *Grunnlov for Sennif*, en reisebrosjyre med store bokstaver, og et bilde av tre barn. De holder kartet foran ansiktene sine, så bare håret synes.

    Nederst ligger to brev og en konvolutt. Alle tre er limt igjen.

    «Åpne dem!» roper noen.

    «Nei,» sier Idil. «Det er ikke vi som skal ha dem.»

    Hun har rett. Det er forbudt å åpne andres brev, også når de er gamle. Først må klassen finne ut hvem som eier dem. Simon har ikke sagt et ord. Han ser på konvolutten lenge, og så går han og henter seg et glass vann.`,
    { gjor: "Skriv alderen din, fødselsåret ditt og et hemmelig romnummer med egyptiske tall. La en medelev løse dem. Hvor mange tegn trenger du for å skrive 999? Hvor mange trenger vi med våre tall?", navn: "Skriv som en skriver" }
  ], oppg: [
    { grad: 1, sp: "Skriv tallene med våre tall.", f: F.svg(520, 56, [32, 105, 214].map((v, i) => { const r = V.egtall(v, [28, 204, 372][i], 42); return r.ut + F.tx([10, 186, 354][i], 34, "abc"[i], { s: 18 }); }).join(""), { maks: 480, alt: "Tre tall, a, b og c, med egyptiske talltegn" }), svar: "a) 32. b) 105. c) 214." },
    { grad: 2, sp: "Tegn disse tallene med egyptiske tegn: a) 16 b) 120 c) 303", linjer: 2, svar: "a) 1 bue og 6 streker. b) 1 spiral og 2 buer. c) 3 spiraler og 3 streker." },
    { grad: 3, sp: "Hvorfor var Rosettasteinen så viktig? Bruk ordene *gresk* og *samme tekst* i svaret.", svar: "På steinen sto den samme teksten med hieroglyfer og på gresk. Forskerne kunne lese gresk. Derfor kunne de sammenligne og finne ut hva hieroglyfene betydde." },
    { grad: 4, sp: "Lag en tabell som sammenligner Mesopotamia og Egypt. Ha med elver, skrift, hva de skrev på, hvem som styrte og store byggverk.", linjer: 5, svar: "Mesopotamia: Eufrat og Tigris, kileskrift, leirtavler, konger som Hammurabi, trappetårn. Egypt: Nilen, hieroglyfer, papyrus og stein, farao, pyramider og templer." },
    { grad: 5, sp: "Hva kan fraværslista fortelle som en tempelvegg ikke kan? Og hva må vi passe på før vi sier at «alle i Egypt hadde det slik»?", linjer: 3, svar: "Lista viser hverdagen: at folk var syke, laget øl, og fikk fri til begravelser. Den er laget for å holde orden, så skriveren hadde liten grunn til å skryte. Men den gjelder bare 40 arbeidere på ett sted. De var dyktige håndverkere og hadde det trolig bedre enn mange bønder og slaver." }
  ] }
  ],
  sam: [
    "**Jegere og sankere** flyttet etter maten. For rundt 12 000 år siden begynte noen i **Den fruktbare halvmånen** å dyrke korn.",
    "Jordbruket ga **overskudd**. Da kunne noen gjøre andre ting enn å skaffe mat, og byer vokste fram.",
    "Alt ble ikke bedre: hardere arbeid, mer sykdom og større forskjeller. Men folketallet vokste.",
    "**Mesopotamia:** mellom Eufrat og Tigris, kileskrift på leire, Hammurabis lover.",
    "**Egypt:** ved Nilen, hieroglyfer, papyrus, farao og pyramider.",
    "Skriften ble først brukt til lister og regnskap.",
    "Egyptiske tall: strek = 1, bue = 10, spiral = 100.",
    "Saken så langt: ni bevis. Kartet sa **124**, og i eske 124 lå det et bilde av tre barn, en grunnlov og tre lukkede konvolutter."
  ],
  samf: V.tavle({ bevis: 9, naar: "2002–2009", sub: "euro på arket, og Torunn", hvem: ["?", "?", "?"], svar: ["124 = esken", "?", "?"], lapp: "Tre konvolutter er lukket" })
}
]];
}
