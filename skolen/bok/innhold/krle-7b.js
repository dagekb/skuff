/* KRLE 7, kapittel 2: pilegrimer, ritualer og funnet i gapahuken. Regnværet natt til torsdag har noe å si for slutten. */
{
BOKER["krle-7"].mer = [...(BOKER["krle-7"].mer || []), () => {
const { PAA, skisse, S, FA, G, P, L, C, El, R, TX, TL, HAND, INK, toning, fig, scene, slump, mork, portrett, dagskort, gaar, flokk, aas, snitt, skog, bjork, stein, pose, lapp, aapning, himmel, strek, kortrad, logg } = BOKER["krle-7"].v();
// Ruinen av et kloster: en mur med to buer og en som har falt
const ruin = (x, y, k) => G(x, y, k, P("M-190 0V-96L-178 -104L-160 -98L-150 -110H-60L-50 -96L-30 -100L-20 -78L10 -72L20 -50L44 -46L54 -20L80 -14L86 0Z", "#a59f90") + P("M-150 0V-46Q-128 -80 -106 -46V0ZM-84 0V-42Q-62 -76 -40 -42V0Z", "#4f5a52") + L("M-180 -80h24M-170 -60h16M-184 -36h28M-176 -16h18M-100 -92h30M-128 -96h18M-34 -62h22M-26 -36h34M-30 -14h40M20 -22h22M-100 -20h12M-36 -86h10", "#ffffff66", 3) + El(110, -4, 26, 12, "#a59f90") + El(-214, -3, 20, 9, "#8f8a7c") + L("M-190 0q10 -14 6 -26M86 0q-8 -10 -2 -20M30 -46q4 -10 12 -14", "#7f9a55", 4));
// Gapahuk sett forfra, med benk
const gapahuk = (x, y, k, inni = "") => G(x, y, k, P("M-120 0L-120 -70L120 -70L120 0Z", "#6b5238") + L("M-120 -56H120M-120 -42H120M-120 -28H120M-120 -14H120", "#54402b", 3) + R(-100, -26, 200, 9, "#c49a5e", 2) + R(-88, -17, 8, 17, "#8a683c") + R(80, -17, 8, 17, "#8a683c") + inni + P("M-146 -78L-104 -128H104L146 -78Z", "#7d5f3f") + L("M-126 -100H126M-138 -88H138M-114 -114H114", "#64492f", 3) + R(-134, -84, 12, 86, "#a67d4d") + R(122, -84, 12, 86, "#a67d4d"));
const runder = () => { const ring = (x, inni, t, u, med) => { const r = 62, pil = [30, 150, 270].map(v => { const a = v * Math.PI / 180, px = Math.cos(a) * r, py = Math.sin(a) * r * .82; return G(px, py, 1, P(med ? "M-9 -10L11 0L-9 10Z" : "M9 -10L-11 0L9 10Z", FA.rust), v + 90); }).join(""); return G(x, 100, 1, El(0, 0, r, r * .82, "none", 5, FA.rust) + pil + inni) + TL(x, 188, t, { s: 18, v: 800, f: INK }) + TL(x, 210, u, { s: 15.5, v: 500, lh: 19, f: INK }); };
  return fig(760, 254, ring(128, P("M-22 20V-18L0 -28L22 -18V20L0 28Z", "#23262c") + P("M0 -8L22 -18V20L0 28Z", "#3a3e46") + L("M-22 -8L0 0L22 -8", FA.oker, 4), ["Kaba i Mekka"], ["sju ganger", "mot klokka"], 0) + ring(380, P("M-34 26L-8 -26L0 -30L10 -22L36 26Z", "#8a949c") + P("M-8 -26L0 -30L10 -22L16 -10L6 -14L0 -6L-8 -12L-14 -12Z", "#fff"), ["Kailash i Tibet"], ["mange går med klokka,", "noen går mot"], 1) + ring(632, P("M-28 26V6H28V26ZM-38 6Q-20 2 -14 -8H14Q20 2 38 6ZM-18 -8V-16H18V-8ZM-26 -16Q-8 -20 0 -34Q8 -20 26 -16Z", "#79506f"), ["Shikoku i Japan"], ["88 templer med klokka,", "noen går mot"], 1), { maks: 700, alt: "Tre runder: rundt Kaba går pilegrimene sju ganger mot klokka. Rundt fjellet Kailash går mange med klokka og noen mot. På øya Shikoku går de fleste med klokka, og noen går mot." }); };
const utinn = () => fig(780, 262, R(1.5, 1.5, 384, 259, "#e4e9e6", 9, 2) + R(394.5, 1.5, 384, 259, "#f6e2c0", 9, 2) + TX(193, 34, "Utenfra", { s: 21, v: 800 }) + TX(587, 34, "Innenfra", { s: 21, v: 800 }) + [0, 1].map(j => G(100 + j * 394, 150, 1.15, R(-13, -26, 26, 62, "#fffaf0", 2, 2) + L("M0 -26V-34", S, 2.4) + P("M0 -34C-9 -42 -6 -54 0 -64C6 -54 9 -42 0 -34Z", FA.oker) + El(0, 38, 34, 7, FA.stein, 2) + (j ? [0, 45, 90, 135, 180, 225, 270, 315].map(v => { const a = v * Math.PI / 180; return L(`M${Math.cos(a) * 28} ${-50 + Math.sin(a) * 28}L${Math.cos(a) * 40} ${-50 + Math.sin(a) * 40}`, "#d08a1c", 3); }).join("") : ""))).join("")
  + ["Stearin og en veke.", "Lyset brenner i seks timer.", "Noen setter det på en stein.", "Ingen sier noe."].map((t, i) => TX(168, 86 + i * 32, t, { a: "start", s: 15.5, v: 500 })).join("") + ["«Jeg husker mormor.»", "«Nå er jeg ikke alene.»", "«Jeg ber for en som er syk.»", "«Jeg takker.»"].map((t, i) => TX(562, 86 + i * 32, t, { a: "start", s: 15.5, v: 600 })).join("") + R(330, 224, 120, 28, FA.papir, 14, 2) + TX(390, 243, "samme lys", { s: 16, v: 700, f: FA.rust }), { maks: 700, alt: "Det samme lyset sett på to måter. Utenfra: stearin og en veke som brenner i seks timer. Innenfra: Jeg husker mormor. Nå er jeg ikke alene. Jeg ber for en som er syk. Jeg takker." });
const funnet = () => scene(780, 300, R(0, 0, 780, 300, "#c49a5e") + snitt(0, 10, 780, 280, 60, 6, "#a67d4888", 3) + L("M0 104H780M0 206H780", "#a07642", 4) + pose(132, 150, 1.25) + stein(368, 150, 1.45, -8) + lapp(520, 40, 1, ["10 · 33 · 55 · 77"], { b: 236, v: -3, s: 27 }) + lapp(532, 156, 1, ["Den skal", "helt fram."], { b: 214, v: 4, s: 27, f: "#2f5f9a" }), { maks: 700, alt: "Det de fant: en pose av grå ull med en blå knapp, en glatt stein med en hvit ring rundt, og en lapp. På den ene siden av lappen står tallene 10, 33, 55 og 77. På den andre siden står det: Den skal helt fram." });
const fem = () => { const l = [["En geolog", ["«En stein som vann har", "slipt i tusenvis av år.»"]], ["Et lite barn", ["«Den har belte!»"]], ["En som er praktisk", ["«Tung nok og flat under.", "Den kan brukes til noe.»"]], ["En som sørger", ["«Noen holdt denne", "i hånda.»"]], ["En pilegrim", ["«Noen har båret på", "noe vondt.»"]]]; return fig(780, 356, stein(390, 178, 1.35) + l.map(([n, t], i) => { const [x, y] = [[390, 12], [134, 60], [646, 60], [160, 246], [620, 246]][i]; return G(x, y, 1, R(-124, 0, 248, 82, FA.papir, 9, 2) + TX(0, 26, n, { s: 17, v: 800, f: FA.rust }) + TL(0, 49, t, { s: 15.5, v: 500, lh: 20 })); }).join(""), { maks: 660, alt: "Den samme steinen sett av fem personer: " + l.map(q => q[0] + ": " + q[1].join(" ")).join(". ") }); };

// Et år med høytider: noen har fast dato, noen følger månen
const aaret = () => { const w = 63, x = m => 12 + (m - 1) * w; return fig(780, 280, G(0, 12, 1, ["jan.", "feb.", "mars", "april", "mai", "juni", "juli", "aug.", "sep.", "okt.", "nov.", "des."].map((m, i) => R(x(i + 1), 112, w - 3, 38, [2, 3, 4].includes(i) ? "#cfdcae" : [5, 6, 7].includes(i) ? "#f0d28a" : [8, 9, 10].includes(i) ? "#e2b28e" : "#c5d8dd", 4, 2) + TX(x(i + 1) + 30, 137, m, { s: 16, v: 700 })).join("")
  + [[12.8, "Jul", "kristne", FA.rust, 1, 0], [2.2, "Samefolkets dag", "6. februar", FA.plomme, 1, 0], [4.15, "Påske", "kristne", FA.rust, 1, 0], [5.9, "Pinse", "kristne", FA.rust, 1, 0], [9.9, "Rosh hashana", "jøder, nyttår", FA.djup, 1, 0], [4.0, "Pesach", "jøder", FA.djup, -1, 0], [5.5, "Vesak", "mange buddhister", FA.oker, -1, 0], [11.0, "Diwali", "hinduer og andre", FA.mose, -1, 0], [6.7, "Sankthans", "gammel fest", "#7c8a80", 1, 40]].map(([m, n, t, f, o, h]) => { const X = m > 12.6 ? 740 : x(m), y = o > 0 ? 106 : 156, e = o > 0 ? 72 - h : 190; return L(`M${X} ${y}V${e}`, PAA(f), 3) + C(X, y, 5, f, 1.6) + TX(X, o > 0 ? e - 24 : e + 16, n, { s: 16.5, v: 800, f: PAA(f) }) + TX(X, o > 0 ? e - 7 : e + 34, t, { s: 14.5, v: 500, f: INK }); }).join("")
  + P("M200 246H60V240L42 250L60 260V254H200Z", PAA(FA.gran), 0) + TX(210, 255, "Id og ramadan flytter seg omtrent 11 dager tidligere hvert år.", { a: "start", s: 15.5, v: 600, f: INK })), { maks: 660, alt: "Et år med høytider. Samefolkets dag 6. februar, pesach og påske i mars eller april, vesak og pinse i mai eller juni, sankthans i juni, rosh hashana i september eller oktober, diwali i oktober eller november og jul i desember. Id og ramadan flytter seg omtrent 11 dager tidligere hvert år." }); };
const kap2 = { navn: "Det noen la igjen", f: aapning(2, himmel("#5d8f9c", "#f6cf9b") + strek(260, 70, 1.1, "#ffffff88") + aas(190, 70, "#6e93a0", 12) + aas(228, 50, "#7f9a55", 5) + skog(224, 560, 1000, 14, .8, 7) + aas(258, 36, "#6b8848", 9) + ruin(300, 268, .95) + bjork(490, 272, .8) + gapahuk(790, 288, .9, pose(30, -46, .26)) + flokk(560, 312, .62, ["vy", "brage"], 60), "Kveld ved Munkeby. Til venstre står ruinene av et gammelt kloster, og til høyre en gapahuk. På benken i gapahuken ligger en liten grå pose. Vy og Brage er på vei bort til den."), laer: [
  "fortelle hvorfor folk i ulike religioner drar på pilegrimsreise",
  "forklare hva et ritual er, sett utenfra og innenfra",
  "sammenligne bønn, dåp og livsritualer i flere tradisjoner",
  "forklare hva som kan gjøre et sted eller en ting hellig for noen"
], inn: [
  { les: "Loggbok for lag 4, dag 2", av: "Skrevet av Brage", f: dagskort("brage", 2, "tirsdag 8. juni", "11 km å gå", "Skyer, så kveldssol", ["Hvorfor går folk så langt?"]), tekst: `Egentlig er det ikke så langt fra Verdal til Munkeby. Det er bare langt når Wiktor synger.

På Munkeby bygde munker et kloster for over åtte hundre år siden. Nå er det noen murer igjen i skogen, og på muren vokser det gress. Et stykke unna bor det nye munker i et nytt kloster. De kom fra Frankrike i 2009, og de lager ost. Vi fikk smake. Jorid sa at den luktet historie.

Jeg spurte Stian hvorfor vi egentlig går, når det går både buss og tog. Han sa «bare litt til», for han hørte ikke etter. Da spurte jeg Eivor. Hun sa: «Hva tror du?» Jeg skal slutte å spørre Eivor om ting.

Klokka 20.40 skjedde det noe i gapahuken. Vy sier at jeg må vente med å skrive om det, for alt skal komme i riktig rekkefølge. Egentlig er det veldig vanskelig å la være.` }
], del: [
  { navn: "Hvorfor går folk?", km: "KM14609 KM14601 KM14610", inn: [
    `«Hvis det finnes en gud, er han vel egentlig overalt», sa Brage. «Da trenger man ikke gå til Nidaros.»

«Bestemora mi går til Częstochowa hver sommer», sa Wiktor. «I ni dager, sammen med flere tusen andre.»

«Hvorfor tar hun ikke bussen?»

Wiktor tenkte seg om. «Hun tar bussen hjem», sa han.

### Et sted som betyr mer
En **pilegrimsreise** er en reise til et sted som er hellig for den som drar. Slike reiser finnes i mange religioner, og de er mye eldre enn kristendommen. Her er noen av dem som blir gått i dag.`,
    { f: F.kart("verden", { utsnitt: [2, -46, 70, 172], punkt: [["Nidaros", 63.4, 10.4, "rod", "h"], ["Santiago", 42.9, -8.5, "rod", "v"], ["Karbala", 32.6, 44, "rod", "h"], ["Mekka", 21.4, 39.8, "rod", "v"], ["Kailash", 31, 81.3, "rod", "h"], ["Shikoku", 33.7, 133.5, "rod", "h"]], d: -1, maks: 620 }), t: "Seks steder der pilegrimer går. **Hvilke av landene kan du navnet på?**" },
    { tab: [["Stedet", "Hvem som går", "Litt om reisen"], ["Nidaros", "Kristne og mange andre", "Merkede leder fra 1997. Folk går fra noen timer til flere uker."], ["Santiago de Compo\u00adstela i Spania", "Mest kato\u00adlikker, men også folk uten tro", "530 000 fikk pilegrims\u00adbevis i 2025."], ["Mekka", "Muslimer", "*Hajj*: 1,67 millioner i 2025. En plikt én gang i livet for dem som kan."], ["Karbala i Irak", "Mest sjia\u00admuslimer", "*Arbaeen*: Mange går 80 km fra byen Najaf, og folk langs veien gir gratis mat."], ["Fjellet Kailash i Tibet", "Hinduer, budd\u00adhister, jainister og bønfolk", "52 km rundt fjellet. Ingen går til toppen, av respekt."], ["Øya Shikoku i Japan", "Budd\u00adhister", "88 templer og rundt 1200 km."]] },
    `### Bestefar og de 1452 stolpene
Hawras bestefar Abbas har gått fra Najaf til Karbala fire ganger. Langs veien står det 1452 nummererte stolper, med femti meter mellom hver. «Han vet ikke hvor mange dager det tok», sa Hawra. «Men han vet at han fikk te ved stolpe 611 av en gutt på fem år.»

De som går, minnes **imam Husain**, barnebarnet til Muhammed, som ble drept ved Karbala i år 680. For mange sjiamuslimer handler vandringen om å stå på samme side som den som blir utsatt for urett.

### Mange grunner på samme sti
Spør du ti pilegrimer, kan du få ti svar. Noen går for å takke eller be om hjelp. Noen går fordi de er lei seg for noe de har gjort. Noen oppfyller en plikt, og noen minnes et menneske. Og noen vil være sammen med andre, eller være alene.

Det finnes mange flere mål enn de seks på kartet. Mange buddhister reiser til Bodh Gaya i India, der Buddha våknet. Mange sikher reiser til Det gylne tempelet i Amritsar, og mange jøder til Vestmuren i Jerusalem.

Det er heller ikke alle som synes slike reiser er viktige. Luther mente at ingen kunne gå seg til Guds nåde, og mange protestanter tenker slik i dag også. Humanister har ingen hellige steder de skal reise til. Likevel går mange humanister og andre uten religion på de gamle ledene, fordi de liker historien, stillheten eller naturen.`,
    { f: runder(), t: "Noen steder går man til. Andre steder går man rundt. Rundt fjellet Kailash går hinduer og buddhister med klokka, mens de som følger den gamle tibetanske religionen *bön*, går mot." },
    { visste: "På Shikoku går de fleste pilegrimene runden med klokka. Noen går den andre veien. En gammel fortelling handler om en rik mann som jaget bort en tigger, angret og ville finne ham igjen for å si unnskyld. Han gikk tjue runder uten å nå ham. Så snudde han og gikk mot klokka, og da møttes de. Tiggeren var den hellige munken Kobo Daishi.", navn: "Den som snudde" },
    { eks: "Er alle som går en pilegrimsled, pilegrimer?", los: ["Prøv først en **vid** definisjon: En pilegrim er en som går en pilegrimsled. Da er også joggere og kuer med.", "Prøv en **smal** definisjon: En pilegrim er en som går for å be. Da faller Wiktors onkel ut, for han går for å takke.", "Prøv en midt imellom: En pilegrim er en som reiser til et sted fordi stedet *betyr noe* for den som går.", "Ingen av dem er feil. Men vi bør si hvilken vi bruker, ellers krangler vi om ordet i stedet for saken."] }
  ], oppg: [
    { grad: 1, sp: "Hva er en pilegrimsreise? Svar med én setning.", linjer: 2, svar: "Eksempel: En reise til et sted som er hellig eller betyr mye for den som drar." },
    { grad: 1, sp: "Skriv hvilken religion de fleste som går hit, har:\na) Mekka\nb) Karbala\nc) Shikoku", svar: "a) Islam. b) Islam (mest sjiamuslimer). c) Buddhisme." },
    { grad: 2, sp: "Hawra sier at de 1452 stolpene står femti meter fra hverandre. Omtrent hvor mange kilometer blir det? Stemmer det med det som står i tabellen?", linjer: 2, svar: "1452 · 50 m = 72 600 m, altså omtrent 73 km. Tabellen sier 80 km. Det passer omtrent, for noe av veien går gjennom byene, før og etter stolpene." },
    { grad: 2, sp: "Nevn fire ulike grunner folk kan ha til å dra på pilegrimsreise.", linjer: 3, svar: "Eksempel: Å takke, å be om hjelp, å oppfylle en plikt, å minnes noen, å være sammen med andre, å være lei seg for noe de har gjort." },
    { grad: 3, sp: "Hva er likt og hva er ulikt med hajj og vandringen til Nidaros i dag? Skriv minst én ting av hvert.", linjer: 4, svar: "Eksempel: Likt: Folk reiser langt til et sted som er hellig for mange. Ulikt: Hajj er en plikt for muslimer som kan, og alle gjør de samme ritualene. Til Nidaros kan man gå når man vil, og mange går uten å være kristne." },
    { grad: 3, sp: "Hvorfor ville ikke Luther at folk skulle dra på pilegrimsreise for å få Guds nåde?", linjer: 2, svar: "Han mente at Guds nåde er en gave, og at ingen kan gjøre seg fortjent til den ved å gå langt eller betale." },
    { grad: 4, sp: "Lag din egen definisjon av *pilegrim*. Prøv den på disse tre, og si hvem som blir med: en som går til Nidaros for å takke, en som går for å slanke seg, og en som reiser til hjembyen til favorittlaget sitt.", linjer: 4, svar: "Eksempel: «En pilegrim reiser til et sted som betyr noe stort for den som drar.» Da er den første med. Den andre er ikke med, for stedet er ikke viktig. Den tredje kan bli med, og da må jeg spørre meg om definisjonen er for vid." },
    { grad: 5, sp: "«Det er ikke målet som er viktig, men veien», står det på mange kopper og plakater. Finn en pilegrimsreise fra tabellen der du tror mange ville sagt seg uenige, og forklar hvorfor.", linjer: 4, svar: "Eksempel: Hajj. Der er stedet og ritualene i Mekka selve grunnen til å reise. En som gikk hele veien, men aldri kom fram, ville neppe sagt at veien var det viktigste." }
  ] },
  { navn: "Utenfra og innenfra", ferd: ["kr7-praksis"], antall: [2, 1, 2, 1, 1], inn: [
    `Klokka i det nye klosteret ringte mens lag 4 lette etter sokker. «Munkene har allerede bedt to ganger», sa Eivor. «Den første var mens dere snorket.»

«Hver dag?» sa Vy.

«Hver dag. I nesten tusen år har noen gjort det samme, til de samme tidene.»

Et **ritual** er en fast handling som har en mening for dem som er med. Du kan beskrive det *utenfra*: hva gjør folk, når og med hva? Men da mangler halvparten. *Innenfra* handler det om hva det betyr.`,
    { f: utinn(), t: "Det samme lyset, to beskrivelser. Den til venstre kan alle kontrollere. Den til høyre må du spørre om." },
    `### Bønn på mange måter
**Bønn** er å henvende seg til Gud eller en gud, høyt eller stille. Katolske munker og nonner ber til faste tider hele døgnet, og mye av bønnen er sang fra Bibelen. I mange frikirker ber folk med egne ord. Ortodokse kristne kan be foran et **ikon**, et hellig bilde. Kvekere sitter ofte stille sammen til noen har noe å si.

I islam er **salat** en fast bønn som mange ber fem ganger om dagen, vendt mot Mekka. Før bønnen vasker man seg. Mange ber også *dua*, en fri bønn når som helst. «Mamma ber alltid. Jeg ber noen ganger. Søsteren min ber når hun har prøve», sa Hawra.

I jødedommen er det vanlig med tre bønner om dagen for dem som følger det nøye, og mange familier tenner lys når sabbaten begynner. Mange hinduer holder **puja** ved et lite alter hjemme, med lys, blomster og frukt. Buddhister kan sitte i **meditasjon**, der de øver på å samle tankene. Det er ikke det samme som å be til noen.`,
    { f: F.bilde("bonn", { navn: true, anim: false, maks: 430 }), t: "Salat har faste bevegelser. Tegningen viser noen av dem. Små ting kan være ulike fra retning til retning, for eksempel hvor man holder hendene." },
    `### Et ritual som er en jobb
Hos sikhene er **seva** å hjelpe andre uten å få noe igjen. I hver gurdwara er det **langar**, et måltid der alle er velkommen og alle sitter likt. Noen skreller gulrøtter, noen vasker opp. For mange sikher er det like hellig å vaske opp som å synge.

### Vann, og fire svar
**Dåpen** er et av de viktigste ritualene i kristendommen. Men hvem skal døpes, og når? Her svarer kirkene ulikt, og alle viser til Bibelen.`,
    { tab: [["Kirke", "Hvem", "Hvordan", "Hva de legger vekt på"], ["Den norske kirke", "mest små barn", "vann på hodet tre ganger", "Gud tar imot barnet først"], ["Den orto\u00addokse kirken", "mest små barn", "hele krop\u00adpen under vann", "et nytt liv, og barnet får natt\u00adverd med en gang"], ["Bap\u00adtister og pinse\u00advenner", "de som selv velger det", "hele krop\u00adpen under vann", "troen kommer før dåpen"], ["Frelses\u00adarmeen og kvekere", "ingen", "uten vann", "det som skjer inni men\u00adnesket"]] },
    `### Når livet skifter
Alle kjente samfunn har ritualer når noe stort skjer: når et barn blir født, når noen blir voksne, når to gifter seg, og når noen dør. Vi kaller dem **livsritualer** eller *overgangsritualer*. De gjør at ingen trenger å finne på alt selv på en dag da det er vanskelig å tenke.

Andre ritualer kommer igjen hvert år. **Kirkeåret** begynner med advent og går videre til jul, fastetid, påske og pinse. I pinsen feirer kristne at Den hellige ånd kom til disiplene. Muslimer, jøder, hinduer og buddhister har egne kalendere med sine høytider.`,
    { f: aaret(), t: "Noen høytider i løpet av et år. Mange av dem følger månen og skifter dato." },
    { tab: [["", "Et nytt barn", "På vei til å bli voksen", "Når noen dør"], ["Kristen\u00addom", "dåp", "konfir\u00admasjon i noen kirker", "begrav\u00adelse eller biset\u00adtelse"], ["Islam", "bønne\u00adropet hviskes i øret", "ikke noe felles ritual", "kroppen vaskes og svøpes i hvitt"], ["Jødedom", "hebraisk navn", "bar mitsva eller bat mitsva", "sju dagers sorg hjemme, *shiva*"], ["Hindu\u00adisme", "navne\u00adsere\u00admoni", "noen gutter får en hellig tråd", "kroppen brennes"], ["Human\u00adisme", "navne\u00adfest", "human\u00adistisk konfir\u00admasjon", "grav\u00adferd med taler og musikk"]], t: "Skikkene varierer fra familie til familie og fra land til land. Tabellen viser noe av det som er vanlig." },
    { feil: "«Alle muslimer ber fem ganger om dagen, og alle kristne går i kirken på søndag.»", rett: "Mange gjør det, og mange gjør det ikke. Skriv «mange», «noen» eller navnet på den du har spurt. Et ritual kan være viktig for noen som sjelden er med på det." },
    { snakk: "Brage skal på humanistisk konfirmasjonskurs om et par år. «Egentlig trenger jeg det jo ikke for å bli voksen», sa han. «Det trenger ingen», sa Wiktor. «Bestemor sier at hun ikke trenger kaffe heller.»\n\na) Hva kan et ritual gi, selv om man ikke *må* ha det?\n\nb) Har klassen eller familien din et ritual som ikke har noe med religion å gjøre?", navn: "Trenger vi ritualer?" }
  ], oppg: [
    { grad: 2, sp: "Beskriv et ritual fra din egen hverdag *utenfra*, som om du var en forsker som aldri hadde sett det før. Det kan være en bursdag, en fotballkamp eller slutten av en skoledag.", linjer: 4, svar: "Eksempel: Tjue mennesker står i en ring rundt en kake. De setter fyr på små pinner av voks og synger høyt og litt falskt. Det yngste barnet blåser ut flammene. Alle klapper." },
    { grad: 3, sp: "Hva er forskjellen på bønn og meditasjon? Finn også én ting de kan ha felles.", linjer: 3, svar: "Eksempel: I bønn henvender man seg til Gud eller en gud. I meditasjon øver man på å samle tankene. Felles: Man blir stille og gjør det samme på en fast måte." },
    { grad: 4, sp: "Både baptister og folk i Den norske kirke mener at dåpen er viktig. Forklar hvorfor den ene gruppen døper babyer og den andre ikke.", linjer: 4, svar: "Eksempel: I Den norske kirke legger mange vekt på at Gud tar imot barnet før det kan gjøre noe selv. Baptister legger vekt på at man må tro og velge dåpen selv, og det kan ikke en baby." }
  ] },
  { navn: "Klokka 20.40", km: "KM14601 KM14607 KM14600", inn: [
    `Det var Vy som fant den. Hun hadde sittet og tegnet murene, og så begynte det å blåse, og hun gikk inn i gapahuken for å få igjen fargene. På benken lå en pose av grå ull, lukket med en blå knapp.

«Er det noens?» ropte hun. Det var bare trærne som svarte.

I posen lå det en stein, glatt og tung, omtrent så stor som et rundstykke, og ni hundre gram på kjøkkenvekta til Hubert. Rundt den gikk en hvit ring uten begynnelse og slutt. Under steinen lå en lapp. På den ene siden sto det fire tall med blå kulepenn. På den andre siden var skriften en annen, og fargen også.`,
    { f: funnet(), t: "Funnet, fotografert og tegnet av Vy. Lappen er tegnet to ganger, så du ser begge sidene." },
    `«Den skal helt fram», leste Jorid. «Altså til Nidaros. Noen har ikke klart resten.»

«Mange pilegrimer bærer med seg en stein», sa Eivor. «På leden til Santiago står det et kors på en høyde, og der legger folk fra seg steinen sin. For noen er den sorg. For andre er den noe de har gjort. De fleste vet hva deres er, men ikke hva de andres er.»

Hallvard holdt steinen med begge hender. Så ga han den videre uten å si noe.

### Hva gjør en ting hellig?
Når noe er **hellig**, er det skilt ut fra det vanlige, og folk behandler det med ekstra respekt. Det kan ha ulike grunner:

- **Teksten sier det.** Mange muslimer vasker hendene før de tar i Koranen, og legger den høyt. I en synagoge blir Tora-rullen båret rundt, og den som leser, følger linjene med en peker og ikke med fingeren.
- **Noen har rørt den.** En **relikvie** er en rest av en helgen, eller noe helgenen har eid. I skrinet i Nidaros lå kroppen til Olav, og derfor gikk folk dit.
- **Noe skjer med den.** Brødet i nattverden er vanlig brød til det blir velsignet. Mange kristne, blant annet katolikker og lutheranere, tror at Jesus da virkelig er til stede.
- **Den hører til et sted.** En **sieidi** er en hellig stein eller klippe i samisk religion, der folk la offergaver. Den er ofte helt ubearbeidet. Det hellige ligger i stedet, ikke i det mennesker har laget.

Ordet *hellig* er religiøst. Men også folk uten religion har ting de aldri ville kastet: en ring, en bamse, en melding på telefonen. Et **symbol** er noe som viser til noe annet enn seg selv, og nesten alt kan bli et symbol for noen.`,
    { f: fem(), t: "Ingen av de fem tar feil. De svarer på ulike spørsmål. **Hvem er du mest enig med?**" },
    { regel: "Du trenger ikke tro at en ting er hellig for å behandle den med respekt. Det holder å vite at den er det for noen.", navn: "Respekt uten å være enig" },
    `### Avstemningen
De fire mulighetene kom på tavla til Stian: la den ligge, gi den til politiet, finne eieren eller bære den til Nidaros.

«På lappen står det jo hva den vil», sa Jorid.

«Steiner vil ikke noe», sa Brage.

«Den som skrev lappen, da. *Hvordan* vet du at det er den som eier steinen?» sa Hawra. Hun så på de to skriftene. Det hadde ingen tenkt på.

Fire stemte for å bære den. Hawra stemte for å finne eieren først. Hallvard stemte ikke. «Jeg vet ikke hvem sin den er», sa han.

Eivor hengte et ark i gapahuken med telefonnummeret sitt og fire ord: *Steinen er hos oss.* Så ble de enige om at en ny skulle bære den hver dag, så ingen fikk den alene.`,
    { tenk: "Skriv to lister: det lag 4 **vet** om posen, og det de **gjetter**. Hvor hører setningen «Eieren var på vei til Nidaros» hjemme?", linjer: 5, svar: "Eksempel: Vet: Posen er av grå ull med blå knapp. Steinen er glatt, veier 900 gram og har en hvit ring. Lappen har fire tall på den ene siden og en setning med en annen skrift på den andre. Gjetter: At steinen skal til Nidaros, at noen ga opp, at eieren var på vei til Nidaros. Setningen hører til det de gjetter." }
  ], oppg: [
    { grad: 1, sp: "Hva er en relikvie?", linjer: 1, svar: "En rest av en helgen, eller noe helgenen har eid." },
    { grad: 1, sp: "Hvor mange tall står det på lappen, og hva er det minste?", svar: "Fire tall. Det minste er 10." },
    { grad: 2, sp: "Hvilken grunn passer? *Teksten*, *noen har rørt den* eller *stedet*?\na) En sieidi i fjellet\nb) En Tora-rull i en synagoge\nc) Et bein i et skrin", svar: "a) Stedet. b) Teksten. c) Noen har rørt den (det er en rest av en helgen)." },
    { grad: 2, sp: "Hva er et symbol? Gi ett eksempel fra en religion og ett som ikke har med religion å gjøre.", linjer: 3, svar: "Eksempel: Et symbol viser til noe annet enn seg selv. Et kors kan vise til kristendommen. Et hjerte kan vise til kjærlighet." },
    { grad: 3, sp: "Hawra så på de to skriftene på lappen. Hvorfor er de viktige?", linjer: 3, svar: "Eksempel: To skrifter kan bety to personer. Da er det ikke sikkert at den som skrev «Den skal helt fram», er den samme som eide steinen og skrev tallene." },
    { grad: 3, sp: "Forklar med et eksempel hvordan man kan vise respekt for noe som er hellig for andre, uten å tro på det selv.", linjer: 3, svar: "Eksempel: Ta av skoene i en moske, være stille i en kirke eller la være å klatre på en gravhaug. Det viser at jeg respekterer menneskene, også når jeg ikke deler troen." },
    { grad: 4, sp: "Velg den av de fire mulighetene i avstemningen du synes er best. Skriv også den sterkeste grunnen *mot* valget ditt.", linjer: 4, svar: "Eksempel: Jeg ville ha latt den ligge, for eieren kan komme tilbake. Den sterkeste grunnen mot er at noen andre kan ta den, eller at den blir liggende der for alltid." },
    { grad: 5, sp: "Kan noe være hellig hvis bare ett eneste menneske i hele verden synes det? Skriv et ja-svar og et nei-svar, og velg det som er best begrunnet.", linjer: 6, svar: "Eksempel: Ja, for å være hellig er å være helt spesiell og urørlig for noen, og det kan være én. Nei, for hellig er et ord for noe et fellesskap er enige om å behandle på en egen måte. Er det bare én, kan vi heller si at tingen er dyrebar. Jeg synes nei-svaret er best, fordi det viser forskjellen på de to ordene." }
  ] }
], sam: [
  "Folk i mange religioner reiser til hellige steder: Nidaros, Santiago, Mekka, Karbala, Kailash og Shikoku. Grunnene er mange.",
  "Et ritual er en fast handling som har en mening for dem som er med. Det kan beskrives både utenfra og innenfra.",
  "Bønn, dåp og livsritualer finnes i mange former, også i samme religion. Humanister har livsritualer uten gud.",
  "En ting kan bli hellig på grunn av en tekst, en person, en handling eller et sted. Et symbol viser til noe annet enn seg selv.",
  "I gapahuken lå det en stein, fire tall og en setning. Det er forskjell på det laget vet, og det de gjetter."
], samf: logg(2, "88 → 77 km", ["Funnet klokka 20.40: pose, stein, lapp.", "10 · 33 · 55 · 77 (blå penn)", "«Den skal helt fram.» (en annen penn, en annen skrift)", "Vekt: 900 gram. Bæres på omgang fra i morgen.", "Spørsmål 3: Hvem sin er den?"], 480) };
return [kap2]; }];
}
