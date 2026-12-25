/* Naturfag VG1 yrkesfag, kapittel 6: elektrisk energi. Tråden: strømmen til låven.
   Kilder: Elsikkerhetsportalen (DSB) om hva ufaglærte kan gjøre selv, SSB (kraftproduksjon 2025: 161,8 TWh, vann 89,9, vind 8,6, sol 0,2 %; strømpris 141,7 øre), UNECE 2021 (utslipp per kWh gjennom livsløpet),
   Høyesterett 11.10.2021 (Fosen), NVE (samlet magasinkapasitet omtrent 87 TWh), portalens tall for virkningsgrader og kabeltrommel.
   Strømmen: 3 · 230 V · 63 A = 43 470 W, 80 % = 34 776 W. Fast 18 kW (varmetap 8, lyd og lys 6, kjøkken 4). Per gjest 46 W varme + 8 W vifte = 54 W. 16 776 : 54 = 310,7, avrundet 310. Med 269 gjester: 32,5 kW. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, DYP, KULL, TRE, TREM, BETONG, STAAL, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, soylediagram, boks, staurer, folk } = BOKER["natur-yf"].v;
/* ---------- Festivaldagen time for time ---------- */
const DAG = [[9, 4], [10, 6], [11, 6], [12, 9], [13, 8], [14, 11], [15, 15], [16, 18], [17, 22], [18, 27], [19, 31], [20, 34], [21, 34], [22, 32], [23, 14]];
const dagskurve = () => { const X = i => 54 + i * 38.6, Y = v => 236 - v * 5; return fig(640, 292, [10, 20, 30, 40].map(v => strek(`M50 ${Y(v)}H634`, "#d5dbe1", 1.4) + TX(44, Y(v) + 6, v, { s: 17, a: "end", v: 500 })).join("") + DAG.map(([t, v], i) => R(X(i), Y(v), 33, 236 - Y(v), v > 30 ? "#e08a63" : "#9cc0e0", 2, 1.6) + (i % 2 ? "" : TX(X(i) + 16, 257, t, { s: 17, v: 500 }))).join("") + strek("M50 236H634", S, 2.4) + strek(`M50 ${Y(34.8)}H634`, ROD, 3, 'stroke-dasharray="9 7"') + TX(60, Y(34.8) - 8, "grensen til Marit: 34,8 kW", { s: 18, a: "start", f: ROD }) + TX(6, 16, "kW", { s: 18, a: "start" }) + TX(632, 284, "klokka", { s: 18, a: "end" }), "Søyler for effekten i låven time for time fra klokka 9 til 23. Den stiger fra 4 kilowatt om morgenen til 34 mellom 20 og 22. En stiplet linje viser grensen på 34,8 kilowatt", 600); };
/* ---------- Kursen med tre apparater ---------- */
const kurs = () => fig(640, 214, boks(8, 74, 124, 66, "sikring\n16 A", "#fdf0c8", { s: 20 }) + strek("M132 107H610", "#8a4a22", 7) + [["vannkoker", "2000 W", 200], ["vaffeljern", "1000 W", 372], ["kaffetrakter", "1500 W", 544]].map(([n, w, x]) => strek(`M${x} 107v32`, "#8a4a22", 5) + boks(x - 72, 140, 144, 66, n + "\n" + w, "#dbe8f5", { s: 19 }) + C(x, 107, 7, KULL, 0)).join("") + TX(370, 32, "her går strømmen til alle tre på én gang", { s: 19 }) + pil(210, 42, 168, 98, S, 3), "En sikring på 16 ampere og en ledning videre til tre apparater: vannkoker 2000 watt, vaffeljern 1000 watt og kaffetrakter 1500 watt", 600);
/* ---------- Kabeltrommelen ---------- */
const trommel = () => { const hjul = (x, fullt) => C(x, 104, 78, "#e8b13c", 2.6) + C(x, 104, fullt ? 62 : 34, fullt ? "#b8402e" : "#f7f1e2", 2) + (fullt ? [56, 49, 42, 35].map(r => strek(`M${x - r} 104a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`, "#6d2418", 3)).join("") : "") + C(x, 104, 24, "#c98f22", 2.2); return fig(640, 246, hjul(140, true) + strek("M218 108Q262 116 276 160", "#b8402e", 7) + TX(150, 210, "rullet sammen", { s: 20 }) + TX(150, 236, "høyst 1000 W", { s: 20, f: ROD }) + hjul(420, false) + strek("M440 180Q520 206 546 160T590 96T632 60", "#3a3f48", 7) + TX(470, 210 + 16, "rullet ut: høyst 3500 W", { s: 20, f: "#2c7a45" }), "To kabeltromler. Den ene er rullet sammen med kabelen i lag på lag og tåler høyst 1000 watt. Den andre er rullet helt ut og tåler 3500 watt", 570); };
const produksjon = () => soylediagram([["vannkraft", 89.9, "#6ba3d6"], ["vindkraft", 8.6, "#a9cc9a"], ["varmekraft", 1.3, "#d99a7c"], ["solkraft", .2, "#f2d27a"]], { b: 540, h: 260, xn: "", yn: "prosent av strømmen laget i Norge i 2025", alt: "Søylediagram: vannkraft 89,9 prosent, vindkraft 8,6, varmekraft 1,3 og solkraft 0,2 prosent" });
/* ---------- Én kilowattime på fem måter ---------- */
const enkwh = () => { const l = [["1000 kg vann", "løftet 367 meter", "#cfe3f3"], ["11 liter vann", "varmet fra 10 til 90 °C", "#fbe3d6"], ["6 kg batteri", "av litiumtypen", "#e2ecd5"], ["1 desiliter diesel", "som brennes", "#e8e0d0"], ["30 gram hydrogen", "som reagerer med oksygen", "#e6def2"]]; return fig(620, l.length * 52, l.map(([a, b, f], i) => R(0, i * 52, 620, 46, f, 6, 2) + TX(18, 30 + i * 52, a, { s: 21, a: "start" }) + TX(290, 30 + i * 52, b, { s: 20, a: "start", v: 500 })).join(""), "Fem måter å lagre én kilowattime på: 1000 kilo vann løftet 367 meter, 11 liter vann varmet fra 10 til 90 grader, 6 kilo litiumbatteri, 1 desiliter diesel eller 30 gram hydrogen", 540); };
const nett = () => { const mast = x => strek(`M${x} 150L${x + 14} 50L${x + 28} 150M${x + 5} 116L${x + 25} 84M${x + 23} 116L${x + 3} 84M${x - 10} 62H${x + 38}`, KULL, 3), tr = x => C(x - 9, 118, 18, "none", 4) + C(x + 9, 118, 18, "none", 4); return fig(640, 226, R(4, 84, 88, 66, "#cfe3f3", 4, 2.4) + TX(48, 124, "11 kV", { s: 19 }) + strek("M92 118H124", KULL, 3.4) + tr(150) + strek("M176 118Q196 70 220 62Q300 92 364 62Q400 74 432 118", KULL, 3.4) + mast(206) + mast(350) + TX(292, 44, "420 kV", { s: 21, f: ROD }) + tr(460) + strek("M486 118H540", KULL, 3.4) + P("M540 150V100L586 68L632 100V150Z", "#f2d9b0", 2.4) + TX(586, 130, "230 V", { s: 19 }) + strek("M0 150H640", "#6f8f55", 4) + TX(48, 178, "kraftverk", { s: 18 }) + TX(150, 200, "opp", { s: 18 }) + TX(292, 178, "høyspentlinje", { s: 18 }) + TX(460, 200, "ned", { s: 18 }) + TX(586, 178, "verksted", { s: 18 }), "Strømnettet fra venstre til høyre: kraftverk med 11 kilovolt, transformator opp, høyspentlinje med 420 kilovolt, transformator ned, og verksted med 230 volt", 600); };
const trykkluft = () => { const rad = (y, n, l) => TX(0, y - 10, n, { s: 20, a: "start" }) + l.map(([t, v, f], i, a) => { const x = a.slice(0, i).reduce((s, q) => s + q[1] * 6.2, 0); return R(x, y, v * 6.2, 46, f, 0, 2) + (v > 14 ? TX(x + v * 3.1, y + 30, t, { s: 18 }) : ""); }).join(""); return fig(640, 210, rad(30, "luftverktøy", [["", 10, "#a9cc9a"], ["varme og lekkasje 90", 90, "#e6a58c"]]) + TX(31, 98, "10 nyttig", { s: 17, a: "middle", v: 500 }) + rad(140, "elektrisk verktøy", [["nyttig 80", 80, "#a9cc9a"], ["20", 20, "#e6a58c"]]), "To striper på 100 enheter strøm. Med luftverktøy blir 10 til nyttig arbeid og 90 til varme og lekkasje. Med elektrisk verktøy blir 80 nyttig og 20 varme", 580); };
const kortstrom = () => { const l = [["effekt", "P = U · I\nwatt", "#fdf0c8"], ["energi", "E = P · t\nkWh", "#fbe3d6"], ["grense", "sikring\nog kabel", "#dbe8f5"], ["lager og\nreise", "gang alle\ntapene", "#e2ecd5"]]; return fig(640, 128, l.map(([a, b, f], i) => R(i * 162, 0, 154, 126, f, 8, 2) + TX(i * 162 + 77, 32, a, { s: 21 }) + TX(i * 162 + 77, a.includes("\n") ? 84 : 68, b, { s: 18.5, v: 500 })).join(""), "Fire kort. Effekt: P er U ganger I, i watt. Energi: E er P ganger t, i kilowattimer. Grense: sikring og kabel. Lager og reise: gang alle tapene", 620); };

BOKER["natur-yf"].mer = [...(BOKER["natur-yf"].mer || []), () => [

/* ==================== 6 ELEKTRISK ENERGI ==================== */
{ navn: "Elektrisk energi", f: nett(),
  laer: ["skille mellom effekt og energi, og regne ut strømforbruk og pris", "forklare hvorfor en sikring går, og hvorfor lange kabler tar spenning", "forklare vekselstrøm og likestrøm, og drøfte måter å lage strøm på", "sammenligne måter å lagre og flytte energi på"],
  inn: [
    `Lørdag 26. september. Prøvekjøring. Lyset på scenen er på. Lydanlegget er på. Hodan setter på vannkokeren.

Klikk.

Det blir så stille at de hører mus i veggen.

«Hvem var det?» sier Tiril i mørket.

«Alle sammen», sier Yusuf. «Det er det som er poenget.»`,
    `Yusuf får regne, tegne og måle på det som har støpsel. Det faste anlegget rører han ikke. Det gjør installatøren Marit, fra et firma som er registrert for slikt arbeid. Den grensen er ikke der for syns skyld, og du skal vite hvorfor når kapitlet er slutt.`
  ],
  del: [
  { navn: "Hvor fort, og hvor mye?", ferd: ["nfy-effekt"], antall: [1, 1, 1, 1, 0], inn: [
    `To ord blandes hele tida, også i aviser: **effekt** og **energi**. Tenk på en vannkran. Effekten er hvor mye som renner *hvert sekund*. Energien er hvor mye som har rent ut *til slutt*. En kraftig stråle i ti sekunder og en tynn stråle i en time kan fylle samme bøtte.

### Effekt

Effekt måles i **watt** (W). Én watt er én joule i sekundet. I en ledning kommer den an på to ting: **spenningen** $U$, som er det som dytter, målt i volt, og **strømmen** $I$, som er hvor mye ladning som går forbi, målt i ampere.`,
    { regel: "**Effekt:** $P=U\\cdot I$\n\n**Energi:** $E=P\\cdot t$\n\nBruker du kilowatt og timer, får du **kilowattimer** (kWh). 1 kWh er 1 kW i 1 time, som er 3 600 000 J." },
    { eks: "Merkeskiltet på en varmluftspistol sier 230 V og 1800 W. Hvor stor strøm trekker den, og hva bruker den på 20 minutter?", los: ["$I=\\dfrac{P}{U}=\\dfrac{1800}{230}\\approx7{,}8$ A.", "20 minutter er $\\dfrac{20}{60}=\\dfrac{1}{3}$ time, og 1800 W er 1,8 kW.", "$E=1{,}8\\cdot\\dfrac{1}{3}=0{,}6$ kWh."] },
    { tab: [["Apparat", "Effekt", "Strøm ved 230 V"], ["LED-pære", "8 W", "0,03 A"], ["bærbar PC", "60 W", "0,3 A"], ["hårføner", "2000 W", "8,7 A"], ["sirkelsag", "1400 W", "6,1 A"], ["storkjøkkenovn, trefase", "10 000 W", "egen kurs"]], t: "Typiske verdier. Det riktige tallet står på merkeskiltet." },
    `Mønsteret er lett å huske: Alt som skal lage **varme**, har høy effekt. Alt som lager lys, lyd og bilde, har lav. Det forklarer hvorfor det alltid er kjøkkenet og salongen som sliter med sikringene, og sjelden kontoret. To frisører med hver sin føner trekker over 17 ampere til sammen.

### Men se på tida

Høy effekt i kort tid kan bety mindre enn lav effekt hele året.`,
    { eks: "En vannkoker på 2000 W er i bruk 4 minutter om dagen. En ruter på 10 W står alltid på. Hvem bruker mest i året?", los: ["Vannkokeren: $2\\cdot\\dfrac{4}{60}\\cdot365\\approx49$ kWh.", "Ruteren: Et år har $24\\cdot365=8760$ timer. $0{,}01\\cdot8760\\approx88$ kWh.", "Effekten til ruteren er bare en tohundredel av vannkokerens. Likevel bruker den nesten dobbelt så mye energi. Tida gjør jobben.", "I kroner, med 1,42 kr per kWh: omtrent 69 og 124 kr."] },
    `Slik leter fagfolk etter sløsing: Først det som har høy effekt *og* går lenge, som varme, ventilasjon og kjøling. Så det som går når ingen er der.

### Strømregningen har to deler

Du betaler for energien, altså kilowattimene. Men nettselskapet må bygge ledninger som tåler det verste øyeblikket. Derfor har nettleien også et ledd for hvor høy effekt du bruker på det meste. For husholdninger regnes det gjerne av de høyeste timene i måneden. Da lønner det seg å ikke lade bilen, steke middag og dusje samtidig. En lader med **lastbalansering** senker ladingen av seg selv når resten av huset trenger strømmen.`,
    { f: dagskurve(), t: "Plan for effekten i låven på festivaldagen. Hodan flyttet kokingen av suppa til dagen før." },
    `Diagrammet forteller to historier på én gang. Høyden på søylene er effekten, og den må holde seg under streken. Til sammen er søylene energien. Legg også merke til formen: Et anlegg må bygges for toppen klokka åtte om kvelden, selv om det nesten ikke brukes klokka ni om morgenen. Slik er det med strømnettet til hele landet også. Det er dimensjonert for en kald morgen i januar. Legger du sammen alle tallene, får du kilowattimene for hele dagen, fordi hver søyle varer i én time.

### Løsninger som sparer

En **energieffektiv** løsning gir samme nytte med mindre energi.`,
    { tab: [["Før", "Etter", "Sparer omtrent"], ["halogen 50 W", "LED 6 W", "88 %"], ["panelovn 1000 W", "varmepumpe 350 W", "65 %"], ["lys i tomt lager", "bevegelsessensor", "det som ble brent for ingen"], ["vifte på fullt", "vifte som følger behovet", "halvparten eller mer"]] },
    `Den siste er spesiell. For vifter og pumper gjelder en regel som overrasker: Halveres farten, trengs i teorien bare *en åttedel* av effekten ($\\frac{1}{2}\\cdot\\frac{1}{2}\\cdot\\frac{1}{2}$). Det er fordi en vifte som går halvt så fort, både flytter mindre luft og dytter den svakere.`,
    { eks: "En vifte på 2 kW går døgnet rundt. Hva sparer verkstedet på å halvere farten i de 12 timene ingen er der?", los: ["Før: $2\\cdot24=48$ kWh i døgnet.", "Om natta: $2:8=0{,}25$ kW i 12 timer, altså 3 kWh. Om dagen: $2\\cdot12=24$ kWh.", "Etter: $24+3=27$ kWh. Spart: 21 kWh i døgnet, omtrent 7700 kWh i året.", "Det er mer enn å bytte alle lyspærene. Og viften varer lenger."] },
    { gjor: "Vær strømdetektiv. Strømmåleren i sikringsskapet viser hvor mye huset bruker akkurat nå, i kW eller W. Les av (bare les, og ikke rør noe annet i skapet). Slå på vannkokeren, og les av igjen. Stemmer økningen med merkeskiltet? Slå så av alt du kan, og se hva som er igjen. Hva er det som fortsatt går? Regn ut hva det koster i året.", navn: "Hvem bruker strøm når ingen gjør det?" }
  ], oppg: [
    { grad: 1, sp: "Er det effekt eller energi?\na) 2000 W\nb) 6 kWh\nc) hvor fort et apparat bruker strøm\nd) det du ser på strømregningen til slutt", svar: "a) effekt\nb) energi\nc) effekt\nd) energi (og i nettleien også et ledd for effekt)" },
    { grad: 2, sp: "En varmeovn på 1500 W står på i 6 timer. Hvor mange kWh bruker den, og hva koster det med 1,42 kr per kWh?", svar: "1,5 · 6 = 9 kWh. 9 · 1,42 = 12,78 kr." },
    { grad: 3, sp: "En hårføner trekker 8 A ved 230 V. Hva er effekten? Hvor mye energi bruker den på 15 minutter?", svar: "P = 230 · 8 = 1840 W = 1,84 kW. 15 minutter er 0,25 h. E = 1,84 · 0,25 = 0,46 kWh." },
    { grad: 4, sp: "Et bakeri har en ovn på 12 kW, en eltemaskin på 3 kW og en vaskemaskin på 6 kW. I dag går alle klokka 5 om morgenen. Nettleien har et tillegg på 90 kr per kW for den høyeste timen i måneden. Hva kan de spare, og hva bør de spørre de ansatte om?", svar: "I dag: 12 + 3 + 6 = 21 kW. Flyttes vaskemaskinen til klokka 9, når ovnen er av, blir toppen 15 kW.\nSpart: 6 · 90 = 540 kr i måneden, 6480 kr i året, uten å kjøpe noe.\nSpørsmål til de ansatte: Må formene være rene klokka 5? Blir noen hengende igjen lenger for å tømme maskinen? Bråker den når kundene kommer?" },
    { grad: 5, sp: "Presenter én energieffektiv løsning i et bygg på omtrent 120 ord. Ta med hvordan den virker, et regnestykke med dine egne tall, og en situasjon der den ikke lønner seg.", svar: "Eksempel: «Lagerhallen vår har 60 lamper på 40 W som står på fra 6 til 22. En bevegelsessensor merker varmen fra folk som går forbi og tenner lyset i den gangen de er i. Vi målte at hver gang er i bruk omtrent 3 av de 16 timene.\nFør: 60 · 40 W = 2,4 kW i 16 timer = 38,4 kWh i døgnet. Etter: 2,4 · 3 = 7,2 kWh. Vi sparer 31,2 kWh i døgnet.\nDet lønner seg ikke der folk er hele tida, eller der lyset må være på av hensyn til sikkerhet, som i en trapp. Da er LED med lavere lys om natta et bedre valg.»" }
  ] },

  { navn: "Hvorfor sikringen går", ferd: ["nfy-belastning"], antall: [1, 1, 1, 1, 0], inn: [
    `Først det viktigste. **Strøm fra nettet kan drepe.** Det er ikke spenningen i seg selv som skader, men strømmen den driver gjennom kroppen, og hvor lenge det varer.`,
    { tab: [["Strøm gjennom kroppen", "Hva kan skje"], ["omtrent 1 mA", "det kiler"], ["over omtrent 10 mA", "musklene låser seg, du får ikke sluppet"], ["over omtrent 30 mA", "hjertet kan begynne å flimre"]], t: "Omtrentlige grenser for vekselstrøm. 1 mA er en tusendels ampere." },
    { eks: "En kropp med fuktig hud kan ha en motstand på 2000 Ω. Hvor stor strøm driver 230 V gjennom den?", los: ["Ohms lov: $I=\\dfrac{U}{R}=\\dfrac{230}{2000}=0{,}115$ A.", "Det er 115 mA, nesten fire ganger det som kan stoppe hjertet.", "En lommelykt på 3 V gir med samme motstand 1,5 mA. Derfor er det batterier vi eksperimenterer med på skolen, og aldri stikkontakten."] },
    `**Ohms lov** binder sammen spenning, motstand og strøm: $U=R\\cdot I$. Stor motstand gir liten strøm, og dobbelt så stor spenning gir dobbelt så stor strøm.`,
    { sim: "ohm", o: { u: 6, r: 20 }, tid: 1, t: "6 volt og 20 ohm gir 0,3 ampere." },
    `### Alle på samme ledning

I et bygg er alt koblet i **parallell**. Hvert apparat får hele spenningen, og ett kan slås av uten at de andre stopper. Prisen er at strømmene *legges sammen* i ledningen tilbake til sikringen.`,
    { f: kurs(), t: "En kurs på kjøkkenet. Ledningen fra sikringen må bære strømmen til alle tre." },
    { eks: "Tåler kursen de tre apparatene på 2000, 1000 og 1500 W samtidig?", los: ["Kursen tåler $P=230\\cdot16=3680$ W.", "Sammen bruker de $2000+1000+1500=4500$ W.", "Strømmen blir $4500:230\\approx19{,}6$ A. Sikringen på 16 A går.", "Den gjør jobben sin. Hva skulle ellers blitt varmt? Ledningen inne i veggen, der ingen ser den."] },
    `En **sikring** er altså der for å beskytte *ledningen*, ikke deg. Bytter noen den med en større, blir ledningen det svakeste punktet. Mange branner har startet slik.

Det som beskytter *deg*, er **jordfeilbryteren**. Den sammenligner strømmen som går ut, med den som kommer tilbake. Er det forskjell, har noe tatt en annen vei, for eksempel gjennom et menneske. Da bryter den på en brøkdel av et sekund, vanligvis ved 30 mA. Den har en testknapp, som skal prøves et par ganger i året.

Når sikringen går: Trekk ut støpslene på kursen. Slå den på igjen. Sett i ett apparat om gangen. Går den når ett bestemt apparat kobles til, er det feil på det. Merk det og legg det bort. Går den uten at noe er koblet til, ringer du elektriker.`,
    { f: F.bilde("sikring", { navn: ["maaler", "hoved", "automat", "kurs", "jord"], anim: false }), t: "Sikringsskapet. Å lese av måleren og slå en automat av og på er greit. Alt annet er for elektriker." },
    `### Kabelen som spiser spenning

Scenen ligger 60 meter fra sikringsskapet. Lyset der blir merkbart svakere. En ledning har også motstand, og jo lengre og tynnere den er, desto mer.`,
    { regel: "**Spenningsfall:** $\\Delta U=\\dfrac{2\\cdot\\rho\\cdot L\\cdot I}{A}$\n\n$\\rho$ (rho) er 0,0175 for kobber, $L$ er lengden i meter, $I$ er strømmen i ampere, og $A$ er tverrsnittet i mm². Totallet er der fordi strømmen må fram *og* tilbake." },
    { eks: "Kabelen til scenen er 60 m, har tverrsnitt 1,5 mm² og fører 12 A. Hva er spenningen ved scenen? Hva skjer med 4 mm²?", los: ["$\\Delta U=\\dfrac{2\\cdot0{,}0175\\cdot60\\cdot12}{1{,}5}=16{,}8$ V. Igjen: $230-16{,}8\\approx213$ V.", "Tapet blir til varme i kabelen: $16{,}8\\cdot12\\approx202$ W, som to gamle lyspærer strukket ut over 60 meter.", "Med 4 mm²: $\\dfrac{25{,}2}{4}=6{,}3$ V. Mye bedre."] },
    `Det samme merker de på byggeplassen: En sag i enden av tre skjøteledninger mister kraft, går varm og blir ødelagt.

### Trommelen`,
    { f: trommel(), t: "Grenser for en vanlig kabeltrommel. Tallene står på merkelappen." },
    `Varmen i en kabel som ligger rett ut, forsvinner i lufta. Ligger den i ti lag på en trommel, kommer den ikke ut. Du har sett det før: Det er den samme historien som oljefillen i kapittel 4. Rull **alltid helt ut**.

### Hva har du lov til?

Svaret fra myndighetene er «forsvinnende lite». Som ufaglært kan du blant annet skifte støpsel på en ledning, koble en lampe til en sukkerbit i taket, og skifte deksel på en stikkontakt, hvis du vet hvordan. Alt annet på det faste anlegget skal gjøres av en registrert virksomhet. Det gjelder også varmekabler: Du kan ikke legge dem selv og få elektrikeren til å koble til etterpå.`,
    { regel: "**Når noen har fått strøm i seg:**\n1. Bryt strømmen *før* du rører personen.\n2. Får du ikke brutt den, holder du avstand. Ved høyspent: minst 20 meter.\n3. Ring 113. Puster personen ikke normalt, start hjerte- og lungeredning.\n4. Alle som har hatt strøm gjennom kroppen, skal til lege, også når de føler seg fine. Hjerterytmen kan bli påvirket etterpå.", navn: "Strømulykke" },
    { feil: "«Jeg slo av sikringen, så da kan jeg bytte stikkontakten selv.»", rett: "Da er du kanskje trygg mens du skrur. Men faren kommer *etterpå*: En skrue som er litt løs, gir dårlig kontakt, dårlig kontakt gir varme, og varmen er inne i veggen om natta. Derfor kreves det fagfolk, og derfor måler og dokumenterer de jobben." }
  ], oppg: [
    { grad: 1, sp: "Hva beskytter en sikring først og fremst?\na) deg mot støt\nb) ledningen mot å bli for varm\nc) apparatet mot støv\nd) strømregningen", svar: "b) ledningen mot å bli for varm" },
    { grad: 2, sp: "En motstand på 12 Ω kobles til 6 V. Hvor stor blir strømmen?", svar: "I = 6 : 12 = 0,5 A." },
    { grad: 3, sp: "En byggtørker bruker 2000 W. Hvor mange kan stå på samme kurs på 16 A og 230 V?", svar: "Kursen tåler 230 · 16 = 3680 W. 3680 : 2000 = 1,84. Bare én. To gir 4000 W, og sikringen går." },
    { grad: 4, sp: "En maskin skal ha minst 220 V. Den trekker 10 A og står 80 meter fra uttaket på 230 V. Finn minste tverrsnitt av kobberkabel. Vanlige tverrsnitt er 1,5, 2,5, 4 og 6 mm².", svar: "Spenningsfallet kan være 10 V.\nA = 2 · 0,0175 · 80 · 10 : 10 = 2,8 mm².\n2,5 mm² er litt for lite (da blir fallet 28 : 2,5 = 11,2 V). Velg 4 mm², som gir 28 : 4 = 7 V." },
    { grad: 5, sp: "På en byggeplass går den samme sikringen hver morgen klokka ni. Noen foreslår å bytte den fra 16 til 20 A. Skriv en kort melding til byggelederen som forklarer problemet, hvorfor forslaget er farlig, og hva dere bør gjøre i stedet.", svar: "Eksempel: «Klokka ni slår vi på kaffetrakteren (1500 W) mens to varmevifter (2000 W hver) allerede går på samme kurs. Det blir 5500 W, og kursen tåler 3680.\nEn sikring på 20 A slipper gjennom mer strøm enn ledningen er laget for. Da er det ledningen som blir varm, og den ligger i en vegg av tre.\nForslag: 1. Flytt den ene viften til kursen på østveggen i dag. 2. Be elektrikeren om en egen kurs til brakka. 3. Tett døra i vindfanget, så vi klarer oss med én vifte.»\nGode svar har regnestykke, fare, et tiltak som kan gjøres med en gang, og et som varer." }
  ] },

  { navn: "To slags strøm", ferd: ["nfy-stromtyper"], antall: [1, 1, 1, 1, 0], inn: [
    `Strømmen i mobilen og strømmen i veggen er ikke av samme slag.

**Likestrøm** (DC) går samme vei hele tida. Den kommer fra batterier og solceller, og all elektronikk bruker den. **Vekselstrøm** (AC) snur fram og tilbake. I Norge svinger den 50 ganger i sekundet, altså med **frekvensen** 50 hertz (Hz).`,
    { f: F.bilde("vekselstrom", { navn: true, anim: false }), t: "Spenningen i stikkontakten. Vi sier 230 volt, men på det høyeste er den omtrent 325." },
    `230 V er **effektivverdien**: Vekselspenningen varmer en ovn like mye som 230 V likespenning ville gjort.

### Den kommer av noe som snurrer`,
    { f: F.bilde("generator", { navn: ["magnet", "spole", "ringer", "borster", "sveiv", "lampe"], anim: false }), t: "Når spolen dreier i magnetfeltet, dyttes elektronene først den ene veien, så den andre." },
    `Når en spole roterer i et magnetfelt, blir det spenning i den. Det heter **induksjon**, og Michael Faraday viste det i 1831. En halv omdreining gir strøm den ene veien, den neste halve gir strøm motsatt vei. Vekselstrøm er altså fotavtrykket av noe som går rundt. I kraftverkene er det vann, vind eller damp som dytter.

### Hvorfor vant vekselstrømmen?

Fordi den lar seg heve og senke så lett. En **transformator** er to spoler rundt en jernkjerne. Vekselstrømmen i den ene lager et magnetfelt som hele tida endrer seg, og det lager spenning i den andre. Likestrøm lager et felt som står stille, og da skjer det ingenting.`,
    { regel: "**Transformator:** $\\dfrac{U_2}{U_1}=\\dfrac{N_2}{N_1}$\n\nHalvparten så mange vindinger gir halvparten så stor spenning. Strømmen går motsatt vei: Den blir dobbelt så stor. Effekten er nesten den samme." },
    { eks: "En transformator til lavvoltslys har 1000 vindinger på den siden som er koblet til 230 V, og skal gi 12 V. Hvor mange vindinger trengs?", los: ["$\\dfrac{12}{230}\\approx0{,}052$.", "$N_2=1000\\cdot0{,}052\\approx52$ vindinger.", "Er lyset på 60 W, går det $60:12=5$ A på lavvoltssiden, men bare $60:230\\approx0{,}26$ A inn. Derfor er ledningene til lavvoltslys tykke."] },
    `### Fram og tilbake

En **likeretter** gjør vekselstrøm til likestrøm. Den sitter i hver eneste lader. En **vekselretter** gjør det motsatte, for eksempel mellom solcellene på taket og huset. Hver gang går noen få prosent tapt. Kjenn på laderen: Varmen er tapet.

Elbilen gjør begge deler på én dag. Den lades med vekselstrøm hjemme, og laderen i bilen gjør den om til likestrøm. Ved en hurtiglader sitter likeretteren i stolpen i stedet. Den er på størrelse med et skap, og det er grunnen til at den kan gi så mye. Når bilen kjører, gjør en vekselretter likestrømmen fra batteriet om til vekselstrøm til motoren.

### Sol blir strøm uten noe som snurrer`,
    { f: F.bilde("solcelle", { navn: ["sol", "n", "felt", "p", "kontakt", "elektron", "lampe"], anim: false }), t: "Lyset slår løs elektroner, og grensesjiktet sørger for at de bare kommer ut på den ene siden." },
    { eks: "Halvparten av låvetaket, 150 m², vender mot sør. Hva kan solceller med virkningsgrad 20 prosent gi?", los: ["I full sol treffer omtrent 1000 W hver kvadratmeter. $150\\cdot1000\\cdot0{,}20=30\\,000$ W $=30$ kW på det meste.", "I løpet av et år regner man i Sør-Norge med omtrent 850 kWh per kW: $30\\cdot850=25\\,500$ kWh.", "Men på en grå dag i november gir hele anlegget kanskje 10 kWh. Festivalen trenger omtrent 270.", "Gudrun kan dekke mye av strømmen til gården i juni. Festivalen får klare seg med nettet."] },
    `Solceller gir spenning så lenge det er lyst, også når hovedbryteren er av. Derfor er det fagfolk som monterer dem, og derfor vil brannvesenet vite om dem.

### Hvor kommer strømmen fra?`,
    { f: produksjon(), t: "Norge laget 161,8 TWh strøm i 2025 (SSB). Én TWh er en milliard kilowattimer." },
    `Vi er i en uvanlig situasjon. I verden kommer fortsatt over halvparten av strømmen fra kull, gass og olje. Men også strøm uten røyk har en pris.`,
    { tab: [["Kilde", "g CO₂ per kWh", "Styrke", "Svakhet"], ["vann", "11", "kan spares i magasin", "endrer elver"], ["vind", "12", "billig, også om vinteren", "areal, reinbeite, støy"], ["sol", "37", "på tak som finnes", "lite om vinteren"], ["kjernekraft", "5", "jevn hele året", "dyrt, avfall i tusenvis av år"], ["gass", "430", "kan slås av og på", "klimagass"], ["kull", "1000", "kan lagres i haug", "klimagass, luftforurensning"]], t: "Utslipp gjennom hele livsløpet, også bygging (UNECE, 2021)." },
    { eks: "«Solceller har bare 20 prosent virkningsgrad. Vannkraft har 90. Da er solceller dårlig teknologi.» Vurder.", navn: "Mønstersvar: tall som ikke kan sammenlignes", los: ["**Hva tallene betyr:** Vannkraftverket får ut 90 prosent av energien i fallet. Solcella får ut 20 prosent av lyset som treffer.", "**Hvorfor de ikke kan sammenlignes:** Virkningsgrad er viktigst når kilden koster noe eller er knapp. Solskinn på et tak er gratis og ville ellers varmet takstein.", "**Bedre spørsmål:** Hvor mange kWh får vi per krone, per kvadratmeter og per kilo CO₂? Og kommer strømmen når vi trenger den?", "**Vurdering:** Solceller er gode der taket finnes, og der noen bruker strøm om sommeren, som en butikk med kjøledisker. De erstatter ikke vannkraft en kveld i januar."] },
    `Noen ganger veier rettigheter tyngst. I oktober 2021 slo Høyesterett fast at to vindkraftanlegg på Fosen krenket retten reindriftssamene har til å utøve kulturen sin. Fornybar energi er ikke automatisk rettferdig energi. Den som skal bygge, må spørre dem som bruker området, *før* gravemaskinen kommer.`
  ], oppg: [
    { grad: 1, sp: "Likestrøm eller vekselstrøm?\na) et knappcellebatteri\nb) stikkontakten\nc) en solcelle\nd) det som går inn i en transformator", svar: "a) likestrøm\nb) vekselstrøm\nc) likestrøm\nd) vekselstrøm" },
    { grad: 2, sp: "En transformator har 800 vindinger inn og 40 ut. Spenningen inn er 230 V. Hva er den ut?", svar: "40 : 800 = 0,05. 230 · 0,05 = 11,5 V." },
    { grad: 3, sp: "Hvorfor virker ikke en transformator med likestrøm fra et batteri?", svar: "Spenningen i den andre spolen kommer av at magnetfeltet *endrer* seg. Likestrøm gir et magnetfelt som står stille. Bare i det øyeblikket strømmen slås av eller på, kommer det et lite rykk." },
    { grad: 4, sp: "Et skolekjøkken har strømmen fra solceller på taket. Følg energien fra sola til en varm kopp kakao, og list opp alle omformingene. Hvor går det mest tapt?", svar: "Strålingsenergi → elektrisk energi (likestrøm) i solcella → vekselstrøm i vekselretteren → varme i platen → varme i kjelen → varme i melka.\nMest tapt i solcella: rundt 80 prosent av lyset blir til varme i taket eller reflekteres. Så kommer platen og kjelen, der noe varmer opp lufta. Vekselretteren taper bare noen få prosent." },
    { grad: 5, sp: "En kommune kan bygge ut et vindkraftanlegg på et fjellområde med reinbeite eller fylle takene på alle kommunale bygg med solceller, som gir en femdel så mye strøm. Drøft valget. Bruk minst to tall fra kapitlet.", svar: "Et godt svar har med:\nEnergi: Vind gir fem ganger så mye, og også om vinteren, når behovet er størst.\nKlima: Begge er lave, 12 og 37 g per kWh, mot 430 for gass. Forskjellen mellom dem betyr lite.\nAreal og natur: Takene finnes. I fjellet trengs veier, og leveområder deles opp.\nRettigheter: Reindriften er beskyttet. Fosen-dommen viser at tillatelser kan være ugyldige når den ikke blir hørt.\nØkonomi: Vind kan gi inntekter til kommunen.\nTredje vei: Energisparing i de samme byggene (kapittel 5), som verken trenger fjell eller tak.\nStandpunkt med hva som veide tyngst." }
  ] },

  { navn: "Spare til senere", ferd: ["nfy-lagring"], antall: [1, 1, 1, 1, 0], inn: [
    `Strøm må lages i det øyeblikket den brukes. Når du slår på en lampe, må en turbin et sted dytte litt hardere. Men sola går ned klokka fire i november, og vinden tar pause når den vil. Derfor trenger vi **energilagre**. Du har flere rundt deg: verktøybatteriet, varmtvannstanken, fjæra i en klokke og maten i kjøleskapet.

### Hvor mye er én kilowattime?`,
    { f: enkwh(), t: "Omtrent 1 kWh, lagret på fem måter. Tapene når energien skal ut igjen, er ikke regnet med." },
    `Se lenge på den figuren. Én kilowattime er å løfte en liten bil 367 meter rett opp. Det er *mye arbeid*. Eller det er å varme en bøtte vann. Eller en desiliter diesel. Nå forstår du hvorfor diesel ble så populært, og hvorfor det er så vanskelig å slutte.

### Batteriet`,
    { f: F.bilde("ladebatteri", { navn: true, anim: false }), t: "Når batteriet brukes, går litiumionene gjennom væska inni, og elektronene tar veien utenom, gjennom maskinen." },
    `I et **litiumionbatteri** er energien lagret kjemisk. Elektronene vil over til den andre polen, men skilleveggen slipper bare ionene gjennom. Den eneste veien for elektronene er gjennom ledningen, og på den veien får vi dem til å arbeide. Laderen dytter alt tilbake.`,
    { eks: "Et verktøybatteri er merket 18 V og 5,0 Ah. Hvor mye energi er det, og hvor lenge driver det en vinkelsliper på 600 W?", los: ["Amperetimer ganger volt gir wattimer: $18\\cdot5{,}0=90$ Wh $=0{,}09$ kWh.", "Tid: $90:600=0{,}15$ h, altså 9 minutter uten stopp.", "Til sammenligning: En varmtvannstank på 200 liter som varmes 60 grader, tar vare på $200\\cdot4{,}2\\cdot60=50\\,400$ kJ $=14$ kWh. Den er som 155 slike batterier."] },
    `Varmtvannstanken er altså et av de største energilagrene i et vanlig hus. Lades den om natta, når strømmen ofte er billigst, er den et batteri som ikke trenger litium. Men termostaten bør stå på minst 70 grader (FHI), ellers kan bakterien *Legionella* vokse i tanken. Den møter du i kapittel 8.

Batterier varer lenger når de slipper sterk varme, og når de ikke står helt fulle eller helt tomme i ukevis.`,
    { regel: "**Lad trygt:** Bruk laderen som hører til. Lad på noe som ikke brenner, med røykvarsler i rommet, og ikke mens du sover. Er batteriet bulkete, hovent eller uvanlig varmt, slutter du å bruke det og leverer det som farlig avfall. Begynner det å ryke: Kom deg ut, lukk døra og ring 110. Røyken er giftig. Er et knappcellebatteri svelget, ringer du 113 med en gang.", navn: "Litium" },
    `### Vann på et fjell

Norges største batteri er vått. Vannmagasinene kan til sammen lagre omtrent 87 TWh, over halvparten av strømmen vi lager på et år. Energien er **stillingsenergi**.`,
    { eks: "Hvor mye energi har 1 m³ vann (1000 kg) som ligger 367 meter over kraftverket?", los: ["$E=m\\cdot g\\cdot h=1000\\cdot9{,}81\\cdot367\\approx3\\,600\\,000$ J.", "Det er 1 kWh. Med virkningsgrad 90 prosent får vi ut 0,9 kWh.", "Tapper du 1 m³ i sekundet, gir det 3240 kW. Ett sekund med vann varmer en dusj på tre minutter."] },
    `I et **pumpekraftverk** pumpes vannet opp igjen når det blåser mye og strømmen er billig. Omtrent tre firedeler av energien kommer ut igjen. Slik kan norske fjell lagre dansk vind.

### Hydrogen

Med strøm kan vi dele vann i **hydrogen** og oksygen. Det heter **elektrolyse**. I en **brenselcelle** går de sammen igjen til vann, og gir strøm. Det som kommer ut av eksosrøret, er vanndamp.`,
    { f: F.bilde("hydrogenenergi", { navn: true, anim: false }), t: "Fra strøm til hydrogen til strøm igjen." },
    { eks: "Elektrolysen har virkningsgrad 65 prosent og brenselcella 55 prosent. Hva er den til sammen? Sammenlign med et batteri på 90 prosent.", los: ["Gang dem: $0{,}65\\cdot0{,}55\\approx0{,}36=36\\,\\%$.", "Av 100 kWh får vi 36 igjen. Batteriet gir 90.", "Da må hydrogen ha en annen fordel. Det har det: 1 kg inneholder 33 kWh, og et batteri som holder like mye, veier omtrent 200 kg. For en ferge på en lang strekning eller et stålverk kan det avgjøre."] },
    { feil: "«Virkningsgradene er 65 og 55 prosent, så gjennomsnittet er 60.»", rett: "Tapene kommer etter hverandre. Det andre leddet får bare det som er igjen etter det første. Derfor skal virkningsgradene *ganges*, og hvert ekstra ledd gjør svaret mindre." },
    { tab: [["Lager", "Passer til", "Ulempe"], ["batteri", "timer, bil, verktøy", "metaller som må graves ut"], ["vannmagasin", "uker og måneder", "trenger fjell"], ["varmt vann, stein", "døgn, bygg", "kan bare bli varme"], ["hydrogen", "tungt og langt", "stort tap, brennbar gass"], ["svinghjul, fjær", "sekunder", "lite energi"]] },
    `Batterier trenger litium, kobber, nikkel og noen ganger kobolt. Gruvene ligger ofte langt unna dem som kjører bilen. Lang levetid, reparasjon og gjenvinning er derfor en del av teknologien, ikke noe som kommer etterpå. Et bilbatteri som er blitt for svakt for bilen, kan ha mange år igjen som lager i et bygg.`,
    { snakk: "Yusuf foreslår å leie en batteripakke på 50 kWh i en tilhenger til festivalen, i stedet for et dieselaggregat som reserve. Batteriet koster tre ganger så mye å leie. Hvor lenge kan det holde låven i gang når alt er på (se på dagskurven)? Hva bør en reserve egentlig holde liv i? Hva ville dere valgt?" }
  ], oppg: [
    { grad: 1, sp: "Er energien lagret kjemisk, som stilling eller som varme?\na) ved i skjulet\nb) vann i et magasin\nc) en termos med te\nd) et mobilbatteri", svar: "a) kjemisk\nb) stilling\nc) varme\nd) kjemisk" },
    { grad: 2, sp: "Et batteri er merket 12 V og 60 Ah. Hvor mange kWh er det?", svar: "12 · 60 = 720 Wh = 0,72 kWh." },
    { grad: 3, sp: "Strøm lagres i trykkluft: kompressor 70 prosent, lagring 95 prosent, turbin 60 prosent. Hva er virkningsgraden til sammen?", svar: "0,70 · 0,95 · 0,60 ≈ 0,40 = 40 prosent." },
    { grad: 4, sp: "En hytte uten strøm bruker 1,5 kWh i døgnet. Finn ut hvor stort batteri den trenger for å klare tre dager uten sol, når batteriet ikke bør tømmes under 20 prosent. Hva ville du gjort for å gjøre batteriet mindre?", svar: "Tre dager: 1,5 · 3 = 4,5 kWh. Det skal være 80 prosent av batteriet: 4,5 : 0,8 ≈ 5,6 kWh.\nMindre batteri: Bruk vedovn til varme og gass til koking. LED-lys. Skru av det som står på vent. Kjøleskap som slås av når ingen er der. Halveres forbruket, holder det med 2,8 kWh. Det billigste batteriet er det du ikke trenger." },
    { grad: 5, sp: "Et fergeselskap velger mellom batteri og hydrogen på to strekninger: 6 km med avgang hver halvtime, og 95 km én gang om dagen. Drøft hva som passer hvor, og hva de må vite mer om.", svar: "6 km: Batteri. Lite energi per tur, tid til å lade ved kai, og 90 prosent virkningsgrad mot 36. Utfordring: høy effekt i korte ladepauser. Et batteri på land som lades jevnt, kan hjelpe.\n95 km: Batteriet blir svært tungt og tar lang tid å lade. Hydrogen veier lite, men krever omtrent to og en halv gang så mye strøm, og dessuten tanker, sikkerhetssoner og opplæring, for gassen er svært brennbar.\nMå vite: bølger og vind på strekningen, hva nettet tåler ved kaia, pris og hvor hydrogenet kommer fra. Er det laget av naturgass uten fangst av CO₂, er mye av gevinsten borte.\nEt godt svar bruker virkningsgrad *og* vekt, og sier hva som avgjør." }
  ] },

  { navn: "Energi på reise", ferd: ["nfy-overforing"], antall: [1, 1, 1, 1, 0], inn: [
    `Energien i vinkelsliperen til Wiktoria falt som regn på et fjell for noen uker siden. Siden da har den vært gjennom et rør, en turbin, en generator, to eller tre transformatorer, noen mil med linje, en likeretter og et batteri. Hvert ledd har tatt sin del. Å velge riktig vei er en stor del av industrifaget, og det samme spørsmålet går igjen hver gang: Hva får vi ut i den andre enden, og hva ble igjen på veien?

### Strømnettet`,
    `Først i kapitlet ser du den lange veien: Spenningen heves før reisen og senkes før husene. Hvorfor alt dette strevet? Fordi samme effekt kan sendes på to måter: lav spenning og mye strøm, eller høy spenning og lite strøm. Og tapet i ledningen kommer an på strømmen *i andre*: $P_{\\text{tap}}=R\\cdot I^2$.`,
    { eks: "En bygd trenger 1 MW (1 000 000 W). Ledningen har motstand 2 Ω. Hvor mye går tapt ved 10 000 V og ved 100 000 V?", los: ["Ved 10 kV: $I=\\dfrac{1\\,000\\,000}{10\\,000}=100$ A. Tap: $2\\cdot100^2=20\\,000$ W $=20$ kW.", "Ved 100 kV: $I=10$ A. Tap: $2\\cdot10^2=200$ W.", "Ti ganger så høy spenning gir en *hundredel* av tapet. Slik kan strøm fra Vestlandet nå Oslo med små tap. I hele det norske nettet går rundt 5–8 prosent bort på veien."] },
    `### Tannhjul og reimer

Inne i maskinen er det ofte mekanikk som tar over. Et lite hjul som driver et stort, gir **lavere fart og større dreiemoment**. Du bytter det ene mot det andre. Slik virker giret på sykkelen også.`,
    { sim: "tannhjul", o: { z1: 12, z2: 36, kob: "tenner" }, tid: 1, t: "12 tenner driver 36. Det store hjulet går en tredel så fort." },
    { eks: "En motor går 1500 omdreininger i minuttet med dreiemoment 10 Nm. Den har 12 tenner og driver et hjul med 36. Hva skjer?", los: ["Forholdet er $36:12=3$.", "Farten: $1500:3=500$ omdreininger i minuttet.", "Dreiemomentet: $10\\cdot3=30$ Nm, litt mindre når vi regner med friksjon.", "En drill på lavt gir gjør akkurat dette. Skal du skru inn en grov skrue, trenger du 30 Nm, ikke 1500 omdreininger."] },
    `### Hydraulikk

Væske kan nesten ikke presses sammen. Trykker du på den ett sted, blir trykket likt overalt. **Trykk** er kraft delt på areal, så et lite stempel med liten kraft gir et stort stempel stor kraft.`,
    { sim: "hydraulikk", o: { F: 200, A1: 5, A2: 300, s: 10 }, tid: 1, t: "200 newton på det lille stempelet gir 12 000 på det store." },
    { eks: "Hva kan jekken i figuren løfte, og hva er haken?", los: ["Trykket: $\\dfrac{200}{5}=40$ N per cm².", "På det store stempelet: $40\\cdot300=12\\,000$ N. Delt på 9,81 blir det 1223 kg, en liten bil.", "Haken: Det store stempelet er 60 ganger så stort, så det flytter seg en sekstidel så langt. Trykker du 30 cm ned, løftes bilen 0,5 cm. Du må pumpe mange ganger.", "Kraft ganger vei er like stort på begge sider. Energien er bevart, som alltid."] },
    `Hydraulikk er grunnen til at en gravemaskin kan rive en vegg med en motor på størrelse med den i en bil. Oljen kan ledes i slanger rundt hjørner og ut i ledd der ingen aksel hadde kommet til. Prisen er friksjon i slanger og ventiler, som varmer oljen. Kjenn på returslangen etter en arbeidsdag: Varmen er de 15–30 prosentene som ikke ble til arbeid. Mange maskiner har egen kjøler til oljen.`,
    { regel: "**En stråle av hydraulikkolje under høyt trykk går rett gjennom hanske og hud.** Stikket ser ufarlig ut og gjør kanskje ikke vondt. Det er likevel en akutt skade, for oljen ødelegger vevet innenfra. **Ring 113**, og si at det er en høytrykksskade. Let aldri etter lekkasje med hånda. Bruk en pappbit. Slipp ut trykket før du åpner noe.", navn: "Det lille stikket" },
    `### Trykkluft

På verkstedet er luftverktøy populært: lett, robust og uten gnister der det kan være eksplosjonsfare. Men luft som presses sammen, blir varm, og den varmen går ut i rommet. Resten siver ut av slangene.`,
    { f: trykkluft(), t: "Hva som blir igjen av 100 enheter strøm. Tallene er omtrentlige." },
    { eks: "En sliper skal gi 500 W på skiva. Hvor mye strøm trengs med trykkluft (10 prosent) og med elektrisk motor (80 prosent)?", los: ["Trykkluft: $500:0{,}10=5000$ W.", "Elektrisk: $500:0{,}80=625$ W.", "Åtte ganger så mye. Å feie gulvet med trykkluft er trolig den dyreste kosten i bygget. Det er også farlig: Støv og spon virvles opp, og luft under trykk kan gå inn gjennom et sår."] },
    { tab: [["Måte", "Virkningsgrad", "Styrke"], ["tannhjul", "95–99 %", "presist, tåler mye"], ["reim eller kjede", "90–98 %", "enkel, demper støt"], ["hydraulikk", "70–85 %", "enorm kraft på liten plass"], ["trykkluft", "5–15 %", "gnistfritt, lett verktøy"]], t: "Omtrentlige virkningsgrader." },
    `### Varme i rør

I et **fjernvarmenett** går varmt vann i isolerte rør fra for eksempel et avfallsanlegg, en fabrikk eller et datasenter til bygg i nærheten. Varmen ville ellers gått til fjorden. Det lønner seg der folk bor tett. I en dal med fire kilometer mellom gårdene ville røret ha varmet mest jord.

Samme tanke finnes i det små: På et storkjøkken kan varmen fra kjøledisken varme vaskevannet. I et fjøs kan varmen fra den nymelkede melka gjøre det samme. Melka må kjøles fort uansett.`,
    { snakk: "Verkstedet på skolen har et gammelt trykkluftanlegg som lekker så mye at kompressoren går om natta. Hvilke tre ting ville dere gjort først, og i hvilken rekkefølge? Hvem på skolen må si ja?" }
  ], oppg: [
    { grad: 1, sp: "Hva brukes til å heve og senke spenningen i strømnettet?", svar: "Transformatorer." },
    { grad: 2, sp: "Et tannhjul med 15 tenner driver ett med 45. Det lille går 900 omdreininger i minuttet. Hvor fort går det store?", svar: "45 : 15 = 3. 900 : 3 = 300 omdreininger i minuttet." },
    { grad: 3, sp: "En hydraulisk presse har stempler på 4 cm² og 200 cm². Du trykker med 150 N på det lille. Hvor stor kraft gir det store?", svar: "Trykk: 150 : 4 = 37,5 N per cm². Kraft: 37,5 · 200 = 7500 N." },
    { grad: 4, sp: "En lærling merker at det er vått under en hydraulikkslange og vil kjenne etter hvor det kommer fra. Hva sier du, og hva gjør dere, steg for steg?", svar: "«Stopp! Ikke bruk hånda.» En tynn stråle under høyt trykk kan gå gjennom huden og gi en alvorlig skade.\n1. Stopp maskinen og slipp ut trykket. Senk det som er løftet, eller støtt det opp.\n2. Tørk av slangen og se etter sprekker.\n3. Må lekkasjen finnes med trykk på, bruker noen med opplæring en pappbit og vernebriller, og holder avstand.\n4. Bytt slangen, ikke teip den. Samle opp oljen.\n5. Meld fra, så de andre slangene av samme alder blir sjekket." },
    { grad: 5, sp: "En fabrikk har 90 °C varmt vann til overs. 800 meter unna ligger en skole, og 6 km unna et boligfelt. Drøft om varmen bør brukes, til hvem, og hva som må undersøkes først.", svar: "Skolen: Kort vei, stort bygg, behov om dagen når fabrikken går. Lite tap i 800 meter godt isolert rør.\nBoligfeltet: 6 km rør er dyrt å grave og taper mer varme. Det kan likevel lønne seg hvis det er mange boliger tett.\nUndersøk: Hvor mye varme er det, og når? Går fabrikken i helger og ferier? Hva brukes som reserve? Hvem betaler for røret, og hva hvis fabrikken legges ned?\nAlternativ: Bruk varmen inne i fabrikken først (trinn 1 og 2 i rekkefølgen fra kapittel 5).\nStandpunkt: Begynn med skolen, og lag røret stort nok til at flere kan koble seg på." }
  ] },

  { navn: "Test deg selv", km: "KM13904 KM13905 KM13933", inn: [
    `### Stauren til Yusuf

Marit har sett på anlegget. Inn i låven kommer tre faser, hver på 230 V med sikring på 63 A.

«Hvorfor kan vi ikke bare bruke alt?» spør Yusuf.

«Fordi sikringen skal gå når noe er *galt*», sier hun. «Ikke når noen setter på kaffe.»

Hun vil ha 20 prosent luft opp til grensen.`,
    { eks: "Hvor mye effekt har de å bruke?", los: ["Alle tre fasene: $3\\cdot230\\cdot63=43\\,470$ W.", "80 prosent av det: $43\\,470\\cdot0{,}80=34\\,776$ W $\\approx34{,}8$ kW."], navn: "Tallet på døra: strømmen, del 1" },
    `Noe av effekten går uansett om det kommer én eller tre hundre: 8 kW for varmen som forsvinner gjennom vegger, tak og gulv, 6 kW til lyd og lys, og 4 kW på kjøkkenet. Til sammen 18 kW.

Resten følger gjestene. I kapittel 5 så du at hver gjest trenger 46 W for å varme friskluften sin, utover det kroppen gir. Vifta bruker 8 W per gjest. Det blir 54 W.`,
    { eks: "Hvor mange gjester holder strømmen til?", los: ["Igjen til gjestene: $34\\,776-18\\,000=16\\,776$ W.", "Antall: $16\\,776:54\\approx310$."], navn: "Tallet på døra: strømmen, del 2" },
    { f: staurer(6), t: "Yusuf skriver «310 gjester». Lufta er fortsatt lavest." },
    `Så svarer han på lappen til Sanna: Holder strømmen til den større vifta, som ga luft til 269?`,
    { eks: "Hvor stor effekt trengs med 269 personer?", los: ["$18\\,000+269\\cdot54=18\\,000+14\\,526=32\\,526$ W.", "Det er under 34 776. Ja, den holder, med litt over 2 kW til overs.", "Men da må ingen sette på vannkokeren klokka ni om kvelden."], navn: "Svar til Sanna" },
    `Han skriver «ja» på lappen, og på vaktlista skriver han: *Kjøkkenet varmer vann før klokka 19.* Det koster ingenting og flytter en topp på 2 kW.

### Hvem får strøm når noe svikter?

Marit har ett spørsmål til: «Hva skal gå når strømmen er borte?» Da de prøvde, ble det mørkt og stille. Det er greit på en tirsdag med fire elever. Det er farlig med flere hundre mennesker.

Yusuf lager en liste. Øverst: nødlys over dørene, for folk må finne ut. Så en høyttaler som kan si hva som skjer. Så lys ute, der folk samles. Lydanlegget, varmen og vafflene står ikke på lista. De tre tingene som gjør det, trenger til sammen 300 W.`,
    { eks: "Hvor lenge holder et batteri på 1,2 kWh når bare 80 prosent kan brukes?", los: ["Brukbart: $1{,}2\\cdot0{,}8=0{,}96$ kWh $=960$ Wh.", "Tid: $960:300=3{,}2$ timer.", "Å tømme låven tar noen minutter. Batteriet holder med god margin, og det koster en brøkdel av et aggregat som skulle drevet alt."], navn: "Reserven" },
    `Se hva som skjedde med problemet. «Vi trenger reservestrøm til 35 kW» ble til «vi trenger 300 W i en halvtime». Det var ikke elektronikk som løste det. Det var å spørre hva strømmen skulle brukes *til*.

### Når to svar er riktige

En oppgave i drøfting har sjelden én løsning. Se hvordan dette svaret viser begge sider før det velger.`,
    { eks: "Et bakeri må ha reservestrøm til kjølerommet. Det kan velge et dieselaggregat til 20 000 kr eller et batteri til 60 000 kr. Drøft.", navn: "Mønstersvar: drøfte", los: ["**Behovet først:** Kjølerommet bruker 1 kW. Et kjølerom som er lukket, holder seg kaldt i noen timer. Reserven trengs ved lange brudd, kanskje én gang i året.", "**For aggregatet:** Billigst, og det går så lenge noen fyller på diesel. **Mot:** Det må startes og prøves jevnlig, eksosen er giftig, så det må stå ute, og diesel som blir stående i årevis, blir dårlig.", "**For batteriet:** Starter av seg selv midt på natta. Det kan også tjene penger resten av året ved å ta toppene klokka fem om morgenen. **Mot:** Dyrt, og 10 kWh er tomt etter ti timer.", "**Valget:** Kan batteriet senke nettleien med 500 kr i måneden, er forskjellen på 40 000 kr spart inn på under sju år. Da velger jeg batteriet. Kan det ikke det, velger jeg aggregatet.", "**Forbeholdet:** Jeg vet ikke hvor ofte strømmen går der bakeriet ligger. Det er det første jeg ville spurt nettselskapet om."] },
    `Svaret snur altså på *ett* tall, og det sier hvilket. Slik viser du at du har skjønt hva valget avhenger av. Det er bedre enn å late som om det var åpenbart.

### Blandede oppgaver`,
    { regel: "- Watt eller kilowattimer? Spør om det er *hvor fort* eller *hvor mye*.\n- Går sikringen? Legg sammen effektene og sammenlign med $U\\cdot I$.\n- Er det flere ledd etter hverandre? Gang virkningsgradene.\n- Er det fast anlegg? Da er svaret «elektriker».", navn: "Kjenn igjen oppgaven" }
  ], oppg: [
    { grad: 1, sp: "Hva gjør du først når en kollega sitter fast i en strømførende maskin?", svar: "Bryter strømmen, uten å røre personen. Så ringer du 113." },
    { grad: 2, sp: "En elbillader gir 7,4 kW i 5 timer. Hvor mye energi er det?", svar: "7,4 · 5 = 37 kWh." },
    { grad: 3, sp: "En oppvaskmaskin på 3 kW, en frityr på 3 kW og et lysanlegg på 0,5 kW skal på samme kurs på 25 A og 230 V. Går det?", svar: "Kursen tåler 230 · 25 = 5750 W. Sammen: 3000 + 3000 + 500 = 6500 W. Nei. Frityren eller oppvaskmaskinen må ha egen kurs, eller de må ikke gå samtidig." },
    { grad: 3, sp: "Regn ut hvor mange kilowattimer låven bruker mellom klokka 19 og 23 etter dagskurven i 6A. Søylene for klokka 19, 20, 21 og 22 viser 31, 34, 34 og 32 kW.", svar: "Hver søyle varer én time: 31 + 34 + 34 + 32 = 131 kWh." },
    { grad: 4, sp: "Et lite verksted bruker 6 kW trykkluft til tre slipere som går 4 timer om dagen. Lekkasjen er 30 prosent, og kompressoren står på døgnet rundt for å holde trykket. Foreslå tiltak i riktig rekkefølge, og regn på minst ett.", svar: "1. Slå av kompressoren når ingen er der. Dekker den bare lekkasjen om natta, bruker den omtrent 0,30 · 6 = 1,8 kW i 16 timer = 28,8 kWh per natt. Det er gratis å stoppe.\n2. Finn og tett lekkasjene med såpevann på koblingene.\n3. Bytt sliperne til elektriske. Trenger de 600 W på skiva til sammen, går strømmen fra 6 kW til 600 : 0,8 = 750 W.\n4. Behold trykkluft bare der det er fare for eksplosjon.\nMål før og etter, så dere vet at det virket." },
    { grad: 5, sp: "«Norge har så mye vannkraft at vi ikke trenger å spare strøm.» Drøft påstanden. Bruk effekt, energi, lagring og natur.", svar: "For: 90 prosent av strømmen kom fra vann i 2025, utslippet er lavt (11 g per kWh), og magasinene kan spare vann til vinteren.\nMot: *Effekt* er ikke det samme som energi. En iskald morgen i januar kan nettet være på grensen selv om magasinene er fulle. *Energi*: I tørre år er det mindre vann. Vi får også nye behov, som biler, ferger og industri. *Natur*: Ny kraft betyr nye inngrep i elver og fjell. Den kilowattimen som ikke brukes, trenger ingen av delene. *Europa*: Strøm vi sparer, kan erstatte kull (1000 g per kWh) et annet sted.\nStandpunkt: For eksempel at sparing der det er billig og ikke går ut over folk, bør komme før utbygging." }
  ] }
  ],
  sam: [
    "Effekt er hvor fort (watt), energi er hvor mye til slutt (kilowattimer). $P=U\\cdot I$ og $E=P\\cdot t$.",
    "En sikring på 16 A og 230 V tåler 3680 W. Den beskytter ledningen. Jordfeilbryteren beskytter deg.",
    "Lange, tynne kabler tar spenning og blir varme. Rull kabeltrommelen helt ut. Fast anlegg er for registrerte fagfolk.",
    "Generatorer gir vekselstrøm, batterier og solceller gir likestrøm. Transformatorer virker bare med vekselstrøm.",
    "Når energi går gjennom flere ledd, ganges virkningsgradene. Hydrogen gir omtrent 36 prosent tilbake, et batteri omtrent 90.",
    "Høy spenning gir lite strøm og lite tap. Trykkluft er praktisk, men taper det meste."
  ],
  samf: kortstrom()
}
]];
}
