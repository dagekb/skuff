/* Naturfag VG1 yrkesfag, kapittel 10: lyd og trådløst. Tråden: lyden, det eneste tallet som er et minstetall.
   Kilder: Arbeidstilsynet (hørselsvern skal tilbys fra 80 dB og brukes fra 85 dB over 8 timer, 3 dB halverer tida), Helsedirektoratet «Musikkanlegg og helse» (99 dB i snitt over 30 minutter, varsling fra 92 dB, stillesoner under 85),
   FHI 2026 (paraplyoversikt: ingen klare helseeffekter av svake radiofrekvente felt under grenseverdiene), FHI/DSA (solbeskyttelse fra UV-indeks 3), Nkom 2026 (reservestrøm: 2 timer i tettsteder over 20 000, ellers 4 timer i snitt), FM-nettet slukket i 2017.
   Låven: V = 1500 m³, tom A = 92 m² gir T = 2,6 s. For 1,2 s trengs A = 200 m², altså 108 til. Med 0,5 m² per person: 216.
   48 000 · 24 · 2 = 2,304 Mbit/s, i 90 minutter 1555 MB. UV 300 nm (1,0 · 10¹⁵ Hz) mot Wi-Fi 2,4 · 10⁹ Hz: 417 000 ganger. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, KULL, TRE, TREM, LAAVE, STAAL, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, soylediagram, boks, staurer, grunnplan, folk } = BOKER["natur-yf"].v;
/* ---------- Samme klapp i to rom: 400 piksler per sekund ---------- */
const klapp = () => { const r = terning(101), spor = (y, T, f, t) => R(20, y, 600, 104, "#1f2530", 6, 0) + strek(`M20 ${y + 52}H620`, "#4b5563", 1.4) + strek(seri(200, i => { const x = 34 + i * 2.9, a = 45 * Math.pow(10, -3 * (i * 2.9 / 400) / T) * (.55 + .45 * r()); return `M${x.toFixed(1)} ${(y + 52 - a).toFixed(1)}V${(y + 52 + a).toFixed(1)}`; }), f, 2.1) + TX(606, y + 26, t, { s: 20, f: "#fff", a: "end" }); return fig(640, 266, spor(4, .5, "#8fd0ff", "klasserommet") + spor(120, 2.6, "#ffc46b", "den tomme låven") + [0, .5, 1, 1.4].map(t => strek(`M${34 + t * 400} 226v8`, S, 2) + TX(34 + t * 400, 254, t ? tall(t) + " s" : "0", { s: 18 })).join(""), "To lydopptak av det samme klappet. I klasserommet er lyden borte etter et kvart sekund. I den tomme låven dør den sakte ut gjennom hele opptaket", 610); };
/* ---------- Hvor lenge øret tåler det ---------- */
const tidstabell = () => { const l = [[85, 8, "8 timer"], [88, 4, "4 timer"], [91, 2, "2 timer"], [94, 1, "1 time"], [97, .5, "30 min"], [100, .25, "15 min"]]; return fig(640, 246, l.map(([d, t, n], i) => TX(70, 30 + i * 38, d + " dB", { s: 19, a: "end" }) + R(84, 12 + i * 38, t * 56, 26, ["#9cc4a0", "#c3d59a", "#ecdc93", "#f3c07c", "#eb9c78", "#d9786a"][i], 3, 1.8) + TX(94 + t * 56, 31 + i * 38, n, { s: 18, v: 500, a: "start" })).join(""), "Stolper som blir halvert for hver tredje desibel: 85 dB 8 timer, 88 dB 4 timer, 91 dB 2 timer, 94 dB 1 time, 97 dB 30 minutter og 100 dB 15 minutter", 580); };
/* ---------- Dobbel avstand: 34 piksler per meter ---------- */
const avstand = () => { const X = m => 58 + m * 34; return fig(640, 196, [1, 2, 4, 8, 16].map((m, i) => `<path d="M${X(m)} 40Q${X(m) + 10 + i * 2} 90 ${X(m)} 140" fill="none" stroke="${["#d9786a", "#eb9c78", "#f3c07c", "#d9c56a", "#9cc4a0"][i]}" stroke-width="${7 - i}"/>` + TX(X(m), 30, String(100 - i * 6), { s: 19 }) + TX(X(m), 166, m + " m", { s: i < 2 ? 16 : 18, v: 500 })).join("") + R(14, 52, 38, 76, KULL, 5, 2) + C(33, 76, 10, "#6b7280", 2) + C(33, 106, 14, "#6b7280", 2) + TX(X(16), 190, "avstand fra høyttaleren", { s: 17, v: 500, a: "end" }), "En høyttaler utendørs. Lydnivået er 100 desibel på 1 meter, 94 på 2 meter, 88 på 4, 82 på 8 og 76 på 16 meter", 600); };
/* ---------- Hva som skjer med lyden i et rom ---------- */
const rom = () => fig(640, 262, R(140, 14, 470, 210, "#f7f3ea", 2, 9, "#8c8578") + R(566, 20, 38, 198, "#b98fb0", 0, 1.6) + strek(seri(4, i => `M${574 + i * 8} 22V216`), "#8f6a88", 1.6) + R(168, 128, 40, 88, KULL, 5, 2) + C(188, 154, 10, "#6b7280", 2) + C(188, 188, 14, "#6b7280", 2) + folk(478, 220, .95, "#33475b") + pil(216, 160, 452, 144, GRONN, 5) + TX(330, 182, "rett fram", { s: 19, f: GRONN }) + strek("M214 138L340 22", ORANSJE, 5) + pil(340, 22, 458, 116, ORANSJE, 5) + TX(338, 96, "kastes tilbake", { s: 19, f: ORANSJE }) + pil(498, 92, 562, 70, "#7a4b73", 5) + TX(520, 52, "dempes", { s: 19, f: "#7a4b73" }) + pil(162, 176, 78, 176, ROD, 5) + TX(66, 208, "går gjennom", { s: 18, f: ROD }) + TX(585, 250, "gardin", { s: 17, v: 500 }), "Et rom sett fra siden med en høyttaler og en som lytter. Noe av lyden går rett fram, noe kastes tilbake fra taket, noe dempes i en tykk gardin, og noe går gjennom veggen til naborommet", 610);
const etterklang = () => diagram({ x: [0, 3, .5], y: [40, 100, 10], xn: "sekunder etter at lyden ble slått av", yn: "lydnivå (dB)", b: 520, h: 290, L: 46, serier: [{ p: [[0, 100], [.6, 40]], f: GRONN, glatt: false, punkt: false, navn: "klasserom", sted: [.78, 50], a: "start" }, { p: [[0, 100], [3, 40]], f: ROD, glatt: false, punkt: false, navn: "gymsal", sted: [1.9, 70], a: "start" }], alt: "Diagram: I klasserommet synker lyden fra 100 til 40 desibel på 0,6 sekunder. I gymsalen tar det 3 sekunder", maks: 520 });
/* ---------- Frekvensene: 187 piksler per tierpotens fra 10 MHz ---------- */
const band = () => { const X = f => 34 + (Math.log10(f) - 1) * 200, l = [["kortlesing", 13.56, "13,6 MHz", 0], ["DAB-radio", 200, "200 MHz", 0], ["mobil", 700, "700 MHz", 1], ["Wi-Fi", 2400, "2,4 GHz", 0], ["5G", 3600, "3,6 GHz", 1], ["Wi-Fi", 5500, "5–6 GHz", 2]]; return fig(640, 236, `<defs><linearGradient id="yfband"><stop offset="0" stop-color="#9cc4a0"/><stop offset="1" stop-color="#e9b27c"/></linearGradient></defs>` + R(14, 150, 612, 26, "url(#yfband)", 13, 2) + l.map(([n, f, t, h]) => { const y = [112, 62, 12][h]; return strek(`M${X(f)} 150V${y + 32}`, S, 2) + C(X(f), 163, 6, "#fff", 2) + TX(X(f), y + 8, n, { s: 18, halo: "#fff" }) + TX(X(f), y + 27, t, { s: 16, v: 500, halo: "#fff" }); }).join("") + TX(20, 206, "lang bølge, rekker langt", { s: 18, a: "start" }) + TX(622, 206, "kort bølge, plass til mye", { s: 18, a: "end" }), "En linje med radiofrekvenser. Fra lave til høye: kortlesing 13,6 MHz, DAB-radio 200 MHz, mobil 700 MHz, Wi-Fi 2,4 GHz, 5G 3,6 GHz og Wi-Fi 5 til 6 GHz. Lave frekvenser rekker langt, høye har plass til mye", 600); };
const uv = () => diagram({ x: [7, 21, 2], y: [0, 7, 1], xn: "klokka", yn: "UV-indeks", b: 500, h: 280, L: 40, serier: [{ p: [[7, .4], [9, 1.7], [11, 4], [12, 5.1], [13.3, 5.8], [14.6, 5.1], [15.6, 4], [17.6, 1.7], [19.6, .4], [21, 0]], f: ORANSJE, punkt: false }], ekstra: (X, Y) => strek(`M${X(7)} ${Y(3)}H${X(21)}`, ROD, 2.2, 'stroke-dasharray="7 6"') + TX(X(20.9), Y(3) - 8, "vern fra 3", { s: 16, f: ROD, a: "end" }), alt: "Diagram: UV-indeksen en klar julidag i Sør-Norge. Den er over 3 fra omtrent klokka 10 til 16.30 og høyest litt etter klokka 13", maks: 500 });
const nettplan = () => grunnplan({ pub: [8.5, 3.2], vifte: (X, Y) => { const ap = (mx, my, t, ax, ay) => `<circle cx="${X(mx)}" cy="${Y(my)}" r="92" fill="${BLA}" opacity=".1"/>` + `<circle cx="${X(mx)}" cy="${Y(my)}" r="92" fill="none" stroke="${BLA}" stroke-width="2" stroke-dasharray="7 6"/>` + C(X(mx), Y(my), 11, BLA, 2.4) + TX(ax, ay, t, { s: 18, f: BLA, halo: "#fff" }); return ap(6.2, 9.6, "1", X(6.2), Y(9.6) - 18) + ap(16, 3.9, "2", X(16), Y(3.9) - 18); }, alt: "Låven sett ovenfra med to aksesspunkter. Nummer 1 henger nær scenen, nummer 2 nær mat og garderobe. En stiplet sirkel viser hvor signalet er godt" });
const kortlyd = () => { const l = [["85 dB", "3 opp,\nhalv tid", "#fbe3d6"], ["klang", "hardt kaster,\nmykt tar", "#fdf0c8"], ["stråling", "energien i\nett foton", "#e6def2"], ["trådløst", "rekkevidde\neller fart", "#dbe8f5"]]; return fig(640, 112, l.map(([a, b, f], i) => R(i * 162, 0, 154, 110, f, 8, 2) + TX(i * 162 + 77, 32, a, { s: 21 }) + TX(i * 162 + 77, 66, b, { s: 18, v: 500 })).join(""), "Fire kort. 85 dB: 3 opp, halv tid. Klang: hardt kaster, mykt tar. Stråling: energien i ett foton. Trådløst: rekkevidde eller fart", 620); };

BOKER["natur-yf"].mer = [...(BOKER["natur-yf"].mer || []), () => [

/* ==================== 10 LYD OG TRÅDLØST ==================== */
{ navn: "Lyd og trådløst", f: klapp(),
  laer: ["regne med frekvens, bølgelengde og desibel, og ta vare på hørselen", "forklare etterklang, demping og interferens, og bedre lyden i et rom", "beskrive ulike typer elektromagnetisk stråling og hva som er farlig", "forklare hvordan trådløs kommunikasjon virker, og velge løsning til et sted"],
  inn: [
    `Ivar står midt på låvegulvet med en mobil i hånda. «Klapp», sier han. Tiril klapper én gang.

Så tar de opp det samme klappet i klasserommet. Samme hender, samme mobil, samme avstand. Se på de to opptakene. Det er det samme lille smellet. Forskjellen er alt som kommer *etterpå*.`,
    `Ivar går på informasjonsteknologi og medieproduksjon. Han har ventet på dette kapitlet siden august. De andre har regnet på hvor mange låven tåler. Han skal finne ut hvor mange den *trenger*.`
  ],
  del: [
  { navn: "Luft som dytter på luft", ferd: ["nfy-lyd"], antall: [1, 1, 1, 1, 0], inn: [
    `Legg en finger på strupen og si «aaa». Det som kiler, er stemmebåndene. Noe som svinger, dytter på lufta ved siden av, som dytter på den neste lufta. Slik går dyttet videre til det treffer trommehinnen til en annen.`,
    { f: F.bilde("lyd", { navn: true, anim: false }), t: "Lufta blir der den er. Det er svingningen som reiser." },
    `Der lufta er tett, er det en **fortetning**. Der den er tynn, er det en **fortynning**. Lyd trenger altså et stoff å gå i. I tomt rom er det helt stille, uansett hva filmene sier.

### To tall om en tone

**Frekvens** er antall svingninger per sekund, målt i **hertz** (Hz). Høy frekvens gir lys tone. Unge ører hører fra omtrent 20 til 20 000 Hz, og de høyeste forsvinner med alderen. **Amplituden** er hvor kraftig det svinger. Den gir styrken.

**Bølgelengden** er hvor langt lyden kommer på én svingning. Lyd går omtrent 340 meter i sekundet i luft.

$$\\lambda=\\dfrac{v}{f}$$`,
    { sim: "tone", o: { f: 400, a: 6 }, tid: 1, t: "En tone på 400 Hz. Dobles frekvensen, blir bølgene halvparten så lange." },
    { eks: "Hvor lang er bølgen til en basstone på 50 Hz, og til en lys tone på 5000 Hz?", los: ["Bass: $\\dfrac{340}{50}=6{,}8$ meter. Lengre enn en stor varebil.", "Lys: $\\dfrac{340}{5000}=0{,}068$ meter, altså 7 centimeter.", "Den lange bølgen går rundt folk, stolper og hjørner. Den korte blir stoppet av hodet til mannen foran deg.", "Derfor hører naboen bare bassen, og derfor henges diskanthøyttalere høyt."] },
    `Lyden er treg sammenlignet med lys. Filmer du en scene på 34 meters avstand, kommer lyden et tidels sekund etter bildet, og munnen til vokalisten stemmer ikke lenger. En klipper retter det ved å flytte lydsporet. En tømrer ser det når noen slår på den andre siden av en stor byggeplass: Hammeren er på vei opp igjen før du hører slaget.

### Desibel er en rar skala

Lydnivå måles i **desibel** (dB). Skalaen er laget slik at den dekker alt fra pust til jetfly uten milliontall. Prisen er at vanlig pluss ikke virker.`,
    { regel: "- **+3 dB** er dobbelt så mye lydenergi. To like maskiner i stedet for én.\n- **+10 dB** er ti ganger så mye energi, og høres omtrent *dobbelt så høyt* ut.\n- **Dobbel avstand** utendørs gir omtrent **6 dB** mindre.", navn: "Tre regler for desibel" },
    { f: avstand(), t: "Lydnivå i dB fra en høyttaler ute. Det skjer mest de første meterne." },
    { eks: "En kompressor gir 82 dB der Wiktoria står. Hun starter en til av samme slag rett ved siden av. Hva blir nivået?", los: ["Ikke 164. Så høy lyd finnes knapt.", "Dobbelt så mye energi er +3 dB: $82+3=85$ dB.", "Så lite er det som skiller «greit» fra «hørselsvern på».", "Går hun fra 2 til 4 meters avstand, er hun nede på omtrent $85-6=79$ dB. Å flytte seg er gratis."] },
    `### Hårceller vokser ikke ut igjen

I sneglehuset har du rundt 15 000 små hårceller i hvert øre. Sterk lyd bøyer dem til de knekker, og hos mennesker kommer de ikke tilbake. Først ryker de som tar de lyse tonene. Da hører du at noen snakker, men ikke *hva* de sier. Mange får i tillegg **tinnitus**, en pipelyd som ikke går av.`,
    { f: F.bilde("ore", { navn: ["gang", "trommehinne", "hammer", "snegle", "nerve"], anim: false }), t: "I sneglehuset sitter hårcellene som gjør svingninger om til nervesignaler." },
    { f: tidstabell(), t: "Så lenge kan du være i lyden på en dag uten vern. For hver tredje desibel halveres tida." },
    `Er snittet over arbeidsdagen 85 dB eller mer, *skal* du bruke hørselsvern. Alt fra 80 dB skal arbeidsgiveren ha det klart til deg. Øret skiller ikke mellom kappsag og favorittlåta. Lydteknikere, frisører med føner hele dagen og barnehageansatte er like utsatt som folk på verksted.`,
    { eks: "En lydtekniker står ved miksebordet i to timer. Måleren viser 97 dB i snitt. Propper demper 15 dB. Hva blir konklusjonen?", los: ["Uten propper: 97 dB gir 30 minutter. Hen skal stå i 120. Det er fire ganger for lenge.", "Med propper: $97-15=82$ dB ved øret. Under 85, altså greit.", "Men tas proppene ut bare i 15 minutter for å «høre ordentlig», er halve dagskvoten brukt på et kvarter.", "Propper for musikere demper alle toner omtrent like mye. Da låter det likt, bare lavere."] },
    { feil: "«Ørene mine er vant til det. Det piper bare litt dagen etter.»", rett: "Pipingen er ikke et tegn på trening. Den er et tegn på at hårceller er skadet eller overbelastet. Noen kommer seg igjen etter et døgn, andre ikke. At det høres svakere ut enn før, kan bety at du har mistet noe av hørselen. Varer pipingen i mer enn et par dager, bør du kontakte lege." }
  ], oppg: [
    { grad: 1, sp: "Hva måles i hertz?\na) lydstyrke\nb) antall svingninger per sekund\nc) farten til lyden\nd) lengden på bølgen", svar: "b) antall svingninger per sekund" },
    { grad: 2, sp: "En fløyte lager en tone på 850 Hz. Hvor lang er bølgen i luft?", svar: "340 : 850 = 0,4 meter." },
    { grad: 3, sp: "En vinkelsliper gir 100 dB ved øret. Du bruker øreklokker som demper 25 dB. Hva er nivået ved øret nå? Hvor lenge kunne du jobbet uten?", svar: "100 − 25 = 75 dB. Uten vern: 15 minutter på hele dagen." },
    { grad: 4, sp: "Du er lærling i en barnehage. Måleren på veggen viser 82 dB i snitt inne og 90 dB i garderoben de 30 minuttene alle skal ut. Er det et problem? Foreslå to tiltak som ikke er hørselsvern.", svar: "82 dB er under 85, men så høyt at arbeidsgiveren skal tilby hørselsvern. 90 dB tåles i omtrent to og en halv time, så en halvtime er innenfor. Til sammen kommer dagen likevel nær grensen, og støy sliter også på konsentrasjon og stemme.\nTiltak: Send ut barna i mindre grupper, så det aldri er tjue i garderoben på en gang. Heng akustikkplater i taket, og sett filt under stolbein. Begge deler hjelper barna også, og de kan ikke gå med øreklokker hele dagen." },
    { grad: 5, sp: "En utested-eier sier: «Gjestene velger selv å være her, så lydnivået er deres ansvar.» Drøft påstanden. Ta med gjestene, de ansatte og musikerne.", svar: "Gjestene: De kan gå, men de færreste vet hvor høyt det er eller hvor kort tid det tar. Helsedirektoratet anbefaler høyst 99 dB i snitt over 30 minutter, og at det gis informasjon og hørselsvern når det er høyt.\nAnsatte: De har ikke valgt lyden, og de er der i åtte timer. Arbeidsgiveren har plikt til å måle, dempe og dele ut vern. 85 dB gjelder også her.\nMusikerne: De er ofte de mest utsatte, og mange vil ikke ha propper fordi de er redde for å spille dårligere.\nStandpunkt: Et valg er bare fritt når du vet hva du velger. Eieren har ansvar for nivået og informasjonen, gjesten for å bruke proppene." }
  ] },

  { navn: "Rommet er et instrument", ferd: ["nfy-akustikk"], antall: [1, 1, 1, 1, 0], inn: [
    `Du har kanskje sunget i dusjen og låtet bedre enn du fortjener. Flisene kaster stemmen tilbake mange ganger, og hver runde legger seg oppå den forrige. **Akustikk** handler om hva rommet gjør med lyden.`,
    { f: rom(), t: "Fire ting kan skje med lyden." },
    { tab: [["Flate", "Tar opp av lyden"], ["betong", "2 %"], ["vindu", "5 %"], ["gulvteppe", "30 %"], ["tykk gardin", "50 %"], ["akustikkplate", "90 %"]], t: "Omtrentlige tall for mellomtoner. Bass er vanskeligere å stoppe." },
    `Harde og glatte flater kaster nesten alt tilbake. Myke og **porøse** flater har tusenvis av små hull. Lufta svinger inn og ut av hullene og gnir mot veggene i dem, og energien blir til en ørliten smule varme. Loven fra kapittel 5 gjelder her også: Lyden forsvinner ikke, den skifter form.

### Etterklang

**Etterklangstiden** er tida det tar før lyden har sunket 60 dB etter at kilden er stille.`,
    { f: etterklang(), t: "Et klasserom bør ligge på rundt 0,6 sekunder. En gymsal kan ha 3." },
    `Tale trenger kort etterklang, ellers ligger forrige stavelse fortsatt i lufta når den neste kommer. Den som hører dårlig eller har et annet morsmål, merker det først. Et kor kan ha to sekunder og kle det. Et band med trommer trenger omtrent ett, ellers blir det grøt.

Tida kan regnes ut omtrent:

$$T=0{,}16\\cdot\\dfrac{V}{A}$$

*V* er volumet i kubikkmeter. *A* er **absorpsjonsarealet**: hver flate ganger andelen den tar opp.`,
    { eks: "En frisørsalong er på 120 m³. Gulv, vegger og speil gir $A=8$ m². Kundene klager over støy. Hvor mange kvadratmeter akustikkplate trengs for å komme ned i 0,8 sekunder?", los: ["Nå: $T=0{,}16\\cdot\\dfrac{120}{8}=2{,}4$ sekunder. Det er som et trapperom.", "Ønsket: $A=0{,}16\\cdot\\dfrac{120}{0{,}8}=24$ m².", "Mangler: $24-8=16$ m². Platene tar opp 90 prosent: $16:0{,}9\\approx18$ m².", "Det får plass i taket. Der er det ingen som søler hårfarge på dem."] },
    `Legg merke til at lydnivået synker også. Når fønere, prat og musikk ikke får sprette rundt, slipper folk å heve stemmen for å høres. Så slipper de andre å heve sin.

### Når bølger møtes

To bølger på samme sted legger seg sammen. Møtes topp og topp, blir det sterkere. Møtes topp og bunn, kan det bli nesten stille. Det heter **interferens**.`,
    { eks: "Ivar har satt en basshøyttaler på hver side av scenen. På ett sted ved garderoben er bassen på 50 Hz helt borte. Hvorfor?", los: ["Bølgelengden er 6,8 meter. En halv bølge er 3,4 meter.", "Han måler: 14,0 meter til den ene høyttaleren og 17,4 til den andre. Forskjellen er $17{,}4-14{,}0=3{,}4$ meter.", "Den ene kommer med en topp når den andre kommer med en bunn. De slukker hverandre *akkurat der*.", "Løsning: Sett begge bassene samlet midt foran scenen. Da er veien omtrent like lang fra begge, uansett hvor du står."] },
    { sim: "interferens", o: { l: 4, d: 8, p: 3 }, tid: 1, t: "To kilder. Der veiene er en halv bølge ulike, slukker de hverandre." },
    `Støydempende hodetelefoner gjør det samme med vilje. En mikrofon hører støyen utenfor, og høyttaleren spiller den opp ned. Det virker best på jevn, dyp dur fra fly og ventilasjon, og dårlig på plutselige smell. De er derfor ikke godkjent hørselsvern, med mindre det står på dem.

Mellom to vegger kan en basstone bli en **stående bølge**. Noen steder i rommet er den dobbelt så sterk, andre steder nesten borte. Mikser du med hodet på et slikt sted, retter du på en feil som bare finnes der du sitter.

### Hylet

Alle har hørt det: Noen går foran høyttaleren med en mikrofon, og salen fylles av et hyl. Mikrofonen hører sin egen lyd, sender den ut igjen, litt sterkere, og hører den en gang til. Etter noen runder er det bare én tone igjen. Kuren er å holde mikrofonen *bak* høyttalerne og nær munnen, og skru ned. Å legge hånda rundt mikrofonhodet gjør det verre.

### Demping er ikke isolering`,
    { feil: "«Vi limer skumplater på veggen, så slipper naboen å høre oss.»", rett: "Skum tar opp lys lyd *inne i* rommet. Bassen går rett gjennom. For å stoppe lyd til naboen trengs *tyngde* og *tetthet*: tunge plater, gjerne to vegger som ikke berører hverandre, og tetting av alle sprekker. En åpning på størrelse med et nøkkelhull kan ødelegge en dyr vegg. Ikke bruk vanlig skumgummi på vegger uansett. Den brenner voldsomt. Bruk plater som er brannklassifisert." },
    { gjor: "Mål etterklangen i tre rom på skolen: et trapperom, et klasserom og et rom med mye tekstil. Bruk et lydopptaksprogram som viser bølgeformen. Klapp én gang, hardt, på samme avstand hver gang. Les av hvor lang tid det tar til kurven er like lav som bakgrunnen. Ta tre klapp i hvert rom og regn ut gjennomsnittet. Skriv så to grunner til at metoden din gir et *for kort* tall sammenlignet med definisjonen på 60 dB.", navn: "Klapp i rom" }
  ], oppg: [
    { grad: 1, sp: "Hvilken flate tar opp mest lyd?\na) flislagt vegg\nb) stort vindu\nc) tykk gardin\nd) betonggulv", svar: "c) tykk gardin" },
    { grad: 2, sp: "Et rom på 200 m³ har absorpsjonsareal 40 m². Regn ut etterklangstiden. Passer det best til kor eller undervisning?", svar: "0,16 · 200 : 40 = 0,8 sekunder. Undervisning. Et kor vil gjerne ha lengre." },
    { grad: 3, sp: "En kantine på 500 m³ har etterklangstid 2 sekunder. Hvor stort er absorpsjonsarealet? Hvor mange m² plate som tar opp 90 prosent, trengs for å komme ned i 1 sekund?", svar: "Nå: A = 0,16 · 500 : 2 = 40 m². Ønsket: 0,16 · 500 : 1 = 80 m². Mangler 40 m². 40 : 0,9 ≈ 44 m² plate." },
    { grad: 4, sp: "Et tannlegekontor vil at pasientene på venterommet ikke skal høre boret eller samtalene. Eieren har kjøpt tepper og puter. Hva hjelper det, hva hjelper det ikke, og hva ville du gjort?", svar: "Tepper og puter gir kortere etterklang på venterommet, så det blir roligere der. De stopper lite av lyden som kommer gjennom veggen.\nJeg ville begynt med døra: tettelister rundt hele og en terskel som slutter tett. Døra er som regel det svakeste punktet. Så tetting rundt rør og ventiler, og et ekstra lag tung plate på veggen.\nLav musikk på venterommet kan dekke over resten. Det er viktig, for samtalene er taushetsbelagte." },
    { grad: 5, sp: "Et gammelt fjøs skal bli selskapslokale for både taler og dans. Lag et forslag som gjør at rommet passer til begge, og forklar hvilke valg som er kompromisser. Husk brann, renhold og pris.", svar: "Eksempel:\nTaler trenger omtrent 0,8 sekunder, dans med band rundt 1.\nFast: brannklassifiserte plater i taket mellom bjelkene. De tar mye, er ute av veien og trenger lite renhold.\nVariabelt: tunge, brannhemmende gardiner på skinner langs én vegg. Trekkes for ved taler, fra ved dans.\nGulvet: hardt, fordi det skal danses og vaskes. Det er kompromisset. Et teppe hadde hjulpet lyden, men ikke overlevd rødvinen.\nFor naboene: tett porten, og hold bassen samlet og lav.\nPris: Platene er dyrest, gardinene kan komme året etter.\nGode svar regner på minst ett tall med T = 0,16 · V : A og skiller mellom demping og isolering." }
  ] },

  { navn: "Fra radio til røntgen", ferd: ["nfy-straling"], antall: [1, 1, 1, 1, 0], inn: [
    `Lyset i lampa, signalet til mobilen og røntgenbildet hos tannlegen er den samme sorten bølge. De heter **elektromagnetisk stråling**. I motsetning til lyd trenger de ikke noe stoff å gå i. De går gjennom tomt rom med 300 000 kilometer i sekundet, over sju ganger rundt jorda før du har sagt «ett».`,
    { f: F.bilde("emspekter", { navn: true, anim: false }), t: "Det elektromagnetiske spekteret. Øyet ser bare en smal stripe." },
    { tab: [["Type", "Møter du på jobb i"], ["radiobølger", "mobil, Wi-Fi, walkie-talkie"], ["mikrobølger", "mikrobølgeovn, radar, Wi-Fi"], ["infrarødt", "varmekamera, varmelampe, fiber"], ["synlig lys", "arbeidslys, laser i vater"], ["ultrafiolett (UV)", "sol, sveising, herding av negler"], ["røntgen", "tannlege, sveisekontroll, flyplass"], ["gamma", "kreftbehandling, sterilisering av utstyr"]] },
    `Farten er den samme for alle. Derfor henger bølgelengde og frekvens sammen på samme måte som for lyd, bare med lysfarten *c*:`,
    { eks: "Hvor lang er bølgen til Wi-Fi på 2,4 GHz? G betyr milliard.", los: ["$\\lambda=\\dfrac{c}{f}=\\dfrac{3{,}0\\cdot10^8}{2{,}4\\cdot10^9}$", "Det er 0,125 meter, altså 12,5 centimeter.", "Hullene i døra på mikrobølgeovnen er et par millimeter. Bølgene er mye større enn hullene og slipper nesten ikke ut. Lyset er mye mindre og gjør det. Derfor kan du se maten uten å bli varmet."] },
    `### Pakkene

Strålingen kommer i små pakker, **fotoner**. Energien i hver pakke øker med frekvensen. Det er *den* som avgjør om strålingen kan skade DNA, ikke hvor mange pakker det er.

Tenk på en automat som bare tar tiere. Kommer du med tusen kroner i femtiøringer, får du ingenting. Én tier er nok. Et radiofoton er en femtiøring. Et røntgenfoton er langt over prisen.`,
    { f: F.bilde("ionisering", { navn: true, anim: false }), t: "Et foton med nok energi slår løs et elektron. Skjer det i DNA, kan cellen bli skadet." },
    { regel: "**Ioniserende:** røntgen, gamma og den mest energirike UV-strålingen. Kan slå løs elektroner og skade DNA.\n\n**Ikke-ioniserende:** radio, mikrobølger, infrarødt og synlig lys. Kan varme, men ikke bryte bindinger i DNA.\n\n**Vanlig UV fra sola** ligger på grensen. Den ioniserer ikke, men skader DNA likevel og kan gi hudkreft." },
    { eks: "Sammenlign energien i et UV-foton på $1{,}0\\cdot10^{15}$ Hz med et Wi-Fi-foton på $2{,}4\\cdot10^9$ Hz.", los: ["Energien følger frekvensen, så vi kan dele frekvensene på hverandre.", "$\\dfrac{1{,}0\\cdot10^{15}}{2{,}4\\cdot10^9}\\approx417\\,000$", "Ett UV-foton har over fire hundre tusen ganger så mye energi. Solbrent av ruteren blir du ikke."] },
    `### Hva med mobilen?

Folkehelseinstituttet gikk gjennom forskningen på nytt i 2026. De fant ingen klare helseskader av mobil og trådløse nett når strålingen er under grenseverdiene. Grensene er satt for å hindre at kroppen varmes opp, med god margin. Det er ikke det samme som at spørsmålet er lukket for alltid. Noen er uenige i konklusjonen, og forskerne følger med fordi teknologien endrer seg. Men for vanlig bruk er det mobilen i hånda *mens du kjører*, som er den store helserisikoen.

### Sola er på jobb når du er det`,
    { f: uv(), t: "UV-indeksen en klar dag i juli i Sør-Norge (omtrentlige tall)." },
    `Gartnere, taktekkere, veiarbeidere og barnehageansatte er ute midt på dagen hele sommeren. Fra UV-indeks **3** anbefales vern: skygge, klær, caps med nakkeklaff, solbriller og krem. Kremen kommer sist fordi klær ikke må smøres på nytt. UV går gjennom tynne skyer og reflekteres av snø, sand og vann. Norge er blant landene i verden med mest føflekkreft. En føflekk som vokser, endrer farge eller blør, skal du vise til lege.

### Tre situasjoner å kunne`,
    { tab: [["Situasjon", "Gjør dette"], ["røntgen", "personalet går ut eller bak skjerm"], ["laser og fiber", "se aldri inn i strålen eller fiberenden"], ["sveising", "riktig maske, skjerm mot andre"]] },
    `**Røntgen:** Pasienten får én liten dose og har nytte av bildet. Den som jobber der, ville fått tusenvis av små doser uten noen nytte. Derfor går de ut.

**Fiber:** Lyset i en fiberkabel er vanligvis infrarødt. Du ser ingenting, og nettopp derfor blunker du ikke. Bitene av kuttet glass er tynnere enn et hårstrå og samles i en egen boks.

**Sveising:** Lysbuen sender ut sterk UV. Et par sekunder uten maske kan gi *sveiseblink*, som kjennes som sand i øynene noen timer senere.`,
    { eks: "En pasient spør: «Hvis det er ufarlig for meg, hvorfor går du ut?» Hva svarer helsesekretæren?", los: ["«Det er en veldig liten dose, og den gir legen svar han trenger.»", "«Du tar kanskje ett bilde i året. Jeg tar tjue om dagen. Tjue ganger to hundre dager er 4000.»", "«Så jeg går ut for min egen del, ikke fordi det er farlig for deg.»", "Svaret er sant, bruker et tall og tar uroen på alvor."] }
  ], oppg: [
    { grad: 1, sp: "Hvilken av disse er ioniserende?\na) radiobølger\nb) infrarød stråling\nc) røntgen\nd) synlig lys", svar: "c) røntgen" },
    { grad: 2, sp: "Sett i rekkefølge fra lengst til kortest bølgelengde: UV, radio, synlig lys, gamma, infrarødt.", svar: "Radio, infrarødt, synlig lys, UV, gamma." },
    { grad: 3, sp: "DAB-radio sender på omtrent 200 MHz (200 millioner Hz). Hvor lang er bølgen?", svar: "3,0 · 10⁸ : 2,0 · 10⁸ = 1,5 meter." },
    { grad: 4, sp: "Et takfirma har fem ansatte ute fra klokka 7 til 15 i juli. Bruk kurven over UV-indeksen og lag en plan som gir mindre UV uten færre timer. Hva taler mot planen?", svar: "Indeksen er over 3 fra omtrent klokka 10. Eksempel: Start klokka 6, og gjør taket ferdig til klokka 11. Bruk resten av dagen på arbeid i skygge, som kapping, lasting og befaring. Lange, lette ermer, hjelm med nakkeklaff og solbriller hele tida. Krem på ansikt og hender.\nMot: Naboene liker ikke hamring klokka 6, og kommunen kan ha regler for støy. Noen skal levere barn. Kunden vil kanskje ha folk til stede.\nEt kompromiss er å starte klokka 7 med hamring og ta pausen lang midt på dagen under duk." },
    { grad: 5, sp: "En kunde nekter å la deg montere en ruter fordi hen har lest at strålingen er farlig. Skriv samtalen. Du skal være ærlig om hva vi vet og ikke vet, og vise respekt. Ta med minst ett tall eller en sammenligning.", svar: "Eksempel:\n«Jeg skjønner at du vil være på den sikre siden. Hva er det du har lest?»\n«At det gir kreft.»\n«Folkehelseinstituttet gikk gjennom forskningen på nytt i 2026 og fant ingen klare skader under grensene. De sier også at de fortsetter å følge med. Grunnen til at de er ganske rolige, er at pakkene i Wi-Fi har over fire hundre tusen ganger mindre energi enn dem i UV-lys. De klarer ikke å ødelegge DNA.»\n«Men du kan ikke love det?»\n«Nei, ingen kan bevise at noe aldri skjer. Det jeg kan gjøre, er å henge den i gangen i stedet for ved senga, og vise deg hvordan du slår den av om natta. Eller vi kan legge kabel. Det er ditt hjem, så du bestemmer.»\nGode svar gjør ikke narr, lyver ikke og gir kunden et valg." }
  ] },

  { navn: "Beskjeder uten ledning", ferd: ["nfy-tradlos"], antall: [1, 1, 1, 1, 0], inn: [
    `Billetten skannes i døra. Maten betales med et kort som ikke berører noe. Vaktene snakker sammen over gårdsplassen. Lyden fra mikrofonen går gjennom lufta til miksebordet. Ingen tenker på det før det slutter å virke.

### Å gi en bølge noe å bære på

En sender får elektroner i en **antenne** til å svinge fram og tilbake. Da går det ut en bølge. Når den treffer en annen antenne, begynner elektronene der å svinge i samme takt. Det er hele tryllekunsten.

En jevn bølge sier ingenting. Den må endres i takt med det du vil fortelle. Det heter **modulasjon**.`,
    { rad: [{ f: simTegn("modulasjon", { type: "am", f: 2, a: 80 }, 1), t: "AM: Høyden endres." }, { f: simTegn("modulasjon", { type: "fm", f: 2, a: 80 }, 1), t: "FM: Tettheten endres." }] },
    `Lyn og elektriske motorer lager støy som stort sett endrer høyden. Derfor sprakte AM mer enn FM. I 2017 slukket Norge FM-sendingene til de riksdekkende kanalene, som første land i verden, og gikk over til DAB, som er digital.

### Nuller og enere

**Digitalt** betyr at signalet er gjort om til tall. Datamaskinen måler det tusenvis av ganger i sekundet og skriver hver måling med **bit**, altså nuller og enere.`,
    { f: F.bilde("digital", { navn: true, anim: false }), t: "Fra en jevn kurve til tall." },
    `For å få med en tone må du måle mer enn dobbelt så ofte som den svinger. Vi hører til 20 000 Hz. Derfor brukes 44 100 eller 48 000 målinger per sekund.

Mottakeren trenger bare å avgjøre om det var null eller én. Litt støy gjør ingenting, og ekstra kontrollbit avslører feil. Derfor er digital lyd perfekt helt til den plutselig er borte. Den gamle radioen ga deg i det minste et forvarsel.`,
    { eks: "Ivar skal ta opp 90 minutter konsert: 48 000 målinger i sekundet, 24 bit per måling, to kanaler. Hvor stor blir fila?", los: ["Per sekund: $48\\,000\\cdot24\\cdot2=2\\,304\\,000$ bit, altså 2,3 Mbit.", "90 minutter er 5400 sekunder: $2{,}304\\cdot5400\\approx12\\,440$ Mbit.", "1 byte er 8 bit: $12\\,440:8\\approx1555$ MB, omtrent 1,6 GB.", "Med 20 Mbit/s opp tar det $12\\,440:20=622$ sekunder å sende den, vel ti minutter. Pass på: *b* er bit og *B* er byte."] },
    `### Langt eller mye`,
    { f: band(), t: "Frekvenser du bruker hver dag. Hvert steg på linja er ganger, ikke pluss." },
    `Lave frekvenser går langt og kommer lett gjennom vegger. Høye frekvenser har plass til mer data, men stoppes fort. Det finnes ingen frekvens som er best til alt. Derfor bruker 5G flere.

Vegger er ikke like. Omtrent halvparten av et Wi-Fi-signal kommer gjennom gips. Gjennom armert betong kan det være én prosent. Metall stopper nesten alt. Vann tar også mye, og et menneske er mest vann. En sal full av folk er dårligere for Wi-Fi enn en tom sal.`,
    { f: nettplan(), t: "Ivars plan. To aksesspunkter høyt oppe i bjelkene, over hodene på folk." },
    { eks: "Hvorfor to, og hvorfor høyt?", los: ["Dobbel avstand i åpent rom gir en *firedel* av styrken. Låven er 24 meter lang. Med ett aksesspunkt i enden blir det svakt i den andre.", "To punkter deler dessuten brukerne mellom seg. Betalingen i kiosken får sitt eget.", "Høyt, fordi signalet da går ned til folk i stedet for *gjennom* dem.", "De får hver sin kanal, så de ikke snakker i munnen på hverandre."] },
    `### Veien til den andre mobilen`,
    { f: F.bilde("mobilnett", { navn: true, anim: false }), t: "Mesteparten av veien går meldingen i glass." },
    `Mobilen snakker aldri rett med den andre mobilen. Den når en **basestasjon**, og derfra går det i fiber. Hver basestasjon dekker en **celle**. Er mange i samme celle og sender video samtidig, blir det kø. Slik er det når en stor kamp er ferdig.

Går strømmen, lever basestasjonen på batteri. Minstekravet er to timer i de største tettstedene og fire timer i snitt ellers (Nkom, 2026). Politi, brann og helse har et eget **nødnett**. En vaktplan som sier «vi ringes», trenger derfor en linje til: *Virker ikke telefonen, møtes vi ved flaggstanga.*

### Hvor er jeg?

**GPS** finner stedet ditt med klokker. Satellittene sender ut hva klokka er. Mottakeren regner ut hvor lenge signalet har vært på vei, og ganger med lysfarten. Tre avstander gir et sted, og en fjerde satellitt retter klokka i mobilen. Mobilen bare *lytter*. En traktor med GPS kjører med få centimeters feil og sparer både gjødsel og diesel.

### Alle kan høre deg`,
    { regel: "Radiobølger stopper ikke ved veggen din. Derfor må det du sender, **krypteres**.\n\n- Bruk WPA2 eller WPA3 og et langt passord.\n- Gjester får et eget nett. Betaling og kunderegister skal ikke dele nett med gjestene.\n- Bytt passordet ruteren kom med.\n- Å forstyrre signaler med vilje er forbudt. Det kan ramme nødnett og fly." },
    { feil: "«Vi har full dekning på mobilen, så nettet er raskt.»", rett: "Strekene viser hvor sterkt signalet er, ikke hvor mange du deler det med. Du kan ha fulle streker og stå i kø. Test med å laste opp noe på samme tid og sted som det skal brukes, helst med folk til stede." }
  ], oppg: [
    { grad: 1, sp: "Hvor mange bit er det i én byte?", svar: "8" },
    { grad: 2, sp: "Hvorfor bør ikke ruteren stå i et metallskap?", svar: "Metall stopper nesten hele signalet. Det kommer bare ut gjennom sprekker. Den bør stå åpent, høyt og midt i området som skal ha dekning." },
    { grad: 3, sp: "En fotograf skal levere 6 GB bilder (6000 MB) med 50 Mbit/s opplasting. Hvor lang tid tar det?", svar: "6000 · 8 = 48 000 Mbit. 48 000 : 50 = 960 sekunder = 16 minutter." },
    { grad: 4, sp: "En kafé har ett nett til alt: gjester, kasse og overvåkingskamera. Forklar to ting som kan gå galt, og tegn eller beskriv en bedre løsning.", svar: "1. Sikkerhet: En gjest på samme nett kan prøve å nå kassa eller kameraet. Har de svake passord, er det lett.\n2. Fart: Når gjestene ser film, blir betalingen treg, og køen vokser.\nBedre: Tre adskilte nett på samme utstyr: ett for kassa med høyest prioritet, ett for kamera og ett for gjester med fartsgrense. Helst kabel til kassa. Eget passord til hvert, og oppdateringer slått på." },
    { grad: 5, sp: "Et hjemmesykepleierteam bytter fra papir til nettbrett. Lag en liste over hva som må virke når mobilnettet er nede i fire timer, og drøft hva som bør finnes på papir likevel.", svar: "Må virke: adressene for dagen, nøkler eller koder, medisinlister, allergier, telefonnumre til pårørende og en måte å si fra på hvis noe haster.\nLøsning: Nettbrettet lagrer dagens lister kryptert på forhånd, så de kan leses uten nett. Et avtalt møtested og tidspunkt. Bilen har radio eller en telefon på et annet nett.\nPapir: Et ark med ruter og nummer i en lukket mappe kan være lurt. Men medisinlister på papir kan bli gamle og havne på avveier. Den som bruker en gammel liste, kan gi feil medisin.\nVurdering: Papir til det som ikke endrer seg og ikke er følsomt. Kryptert lagring til resten. Øv på det en gang i halvåret." }
  ] },

  { navn: "Test deg selv", km: "KM13946 KM13947", inn: [
    `### Stauren til Ivar

Den tomme låven har 900 kvadratmeter tre som tar opp 8 prosent av lyden, og 40 kvadratmeter scene med tepper og folk som tar opp 50.`,
    { eks: "Hvor lang er etterklangen i den tomme låven?", los: ["$A=900\\cdot0{,}08+40\\cdot0{,}5=72+20=92$ m².", "$T=0{,}16\\cdot\\dfrac{1500}{92}\\approx2{,}6$ sekunder.", "Det stemmer med klappet først i kapitlet. For et band er det mer enn dobbelt så mye som det bør være."], navn: "Regn før du klager" },
    `Akustikkplater til hele taket koster mer enn hele festivalen. Ivar blir sittende og bla i tabellen over hva ulike ting demper. Langt nede står det han leter etter: en voksen person med klær, omtrent 0,5 kvadratmeter.

«Publikum er akustikkplater», sier han. «Med jakke på.»`,
    { eks: "Hvor mange må komme for at etterklangen skal bli 1,2 sekunder?", los: ["Trenger: $A=0{,}16\\cdot\\dfrac{1500}{1{,}2}=200$ m².", "Mangler: $200-92=108$ m².", "Folk: $108:0{,}5=216$."], navn: "Tallet på døra: lyden" },
    { f: staurer(10, { tall: { 4: 269 } }), t: "Ti staurer, med den store vifta på plass. Den siste er blå, for den er annerledes." },
    `De ni andre staurene sier *høyst*. Denne sier *minst*. Kommer det færre enn 216, låter det som en svømmehall. Kommer det flere enn 266, er det ikke plass til bilene. Festivalen har fått et gulv og et tak, og det er femti mellom dem.`,
    { eks: "Hva gjør de hvis det bare kommer 120?", navn: "Mønstersvar: en plan B med tall", los: ["**Mangler:** $120\\cdot0{,}5=60$ m² fra folk. De trenger 108. Det er 48 igjen.", "**Alternativ 1:** Tykke gardiner tar opp 50 prosent: $48:0{,}5=96$ m² gardin. Skolens teater har 60. De gir 30 m² og en etterklang på omtrent 1,3 sekunder.", "**Alternativ 2:** Halmballer langs veggen demper godt. Men halm i et rom med scenelys er brannfare. Det forslaget stryker Tiril med rød penn.", "**Alternativ 3:** Mindre forsterkning. Spill lavere, og la folk stå tett ved scenen. Da hører de mest av den *direkte* lyden, og klangen betyr mindre.", "**Konklusjon:** De henger opp de 60 kvadratmeterne og tar nummer 3 i tillegg. De spør brannvesenet om gardinene er godkjent før de henges."] },
    `### Rapporten til naboen

På andre siden av jordet bor en nabo som skal opp klokka fem. Ivar går dit med en måler, ikke med en unnskyldning.`,
    { eks: "Porten står åpen, og lyden er 88 dB ti meter utenfor. Hva er den hos naboen, 320 meter fra porten?", los: ["Hver dobling gir 6 dB mindre: $10\\rightarrow20\\rightarrow40\\rightarrow80\\rightarrow160\\rightarrow320$. Det er fem doblinger.", "$88-5\\cdot6=58$ dB. Omtrent som en samtale i rommet, men mest bass.", "Med porten lukket synker det kanskje 15 dB til: 43 dB.", "Ivar lover to ting: Porten er lukket mens det spilles, og det er slutt klokka elleve. Han gir fra seg et telefonnummer. Naboen spør om det finnes billetter."], navn: "Hvor høyt er det der borte?" },
    `Tallet er et anslag. Vind, bakke og skog kan flytte det flere desibel hver vei. Men et anslag gir noe å avtale ut fra, og noe å måle mot etterpå.

### Lyden inne

Publikum skal kunne gå hjem med hårcellene i behold. Ivar skriver tre linjer på arket som henger ved miksebordet:

- Høyst 99 dB i snitt over 30 minutter. Måleren står fremme, så alle kan se den.
- Gratis propper ved døra, og et stille rom under 85 dB.
- De som jobber, bytter på å stå nærmest. Alle har propper.

De to første følger rådene fra Helsedirektoratet. Den siste følger av kapitlet: Publikum er der i noen timer, men vaktene er på jobb.

### Når nettet ligger nede

I dalen er det én basestasjon. En vanlig kveld deler tretti hus på den.`,
    { eks: "Etter den beste låta vil 100 personer laste opp hver sin video på 20 MB samtidig. Basestasjonen klarer 50 Mbit/s opp. Hvor lenge er det kø?", los: ["Til sammen: $100\\cdot20=2000$ MB $=16\\,000$ Mbit.", "Tid: $16\\,000:50=320$ sekunder, over fem minutter.", "I de fem minuttene kan kiosken få problemer med betalingen, og vaktene kan ikke stole på meldinger."], navn: "Fem minutter er lenge" },
    `Ivar gjør tre ting. Kiosken får kabel til Gudruns hus, som har fiber. Vaktene får walkie-talkier, som snakker rett med hverandre uten noen basestasjon imellom. Og på vaktlista skriver han med blokkbokstaver hvor de møtes hvis alt er dødt. Ved fare for liv ringer man 113 fra den telefonen som virker, og nødanrop går gjennom hvilket nett som helst som har dekning.

### Blandede oppgaver`,
    { regel: "- Bølgelengde? Lyd går 340 m/s, lys og radio $3{,}0\\cdot10^8$ m/s.\n- Desibel? +3 er dobbel energi og halv tid. Dobbel avstand er −6.\n- Dårlig lyd *i* rommet: demp. Lyd *til naboen*: tungt og tett.\n- Farlig stråling? Spør om energien i ett foton, så om dosen.\n- Fil og fart? Gjør om byte til bit først.", navn: "Kjenn igjen oppgaven" }
  ], oppg: [
    { grad: 1, sp: "Hva går fortest: lyd i luft, lyd i vann eller radiobølger?", svar: "Radiobølger (300 000 km/s). Lyd i vann går omtrent 1500 m/s og i luft 340 m/s." },
    { grad: 2, sp: "En maskin gir 91 dB. Hvor lenge kan du være der uten hørselsvern på en dag?", svar: "2 timer." },
    { grad: 3, sp: "Et øvingsrom på 60 m³ har A = 6 m². Regn ut etterklangen før og etter at det henges opp 10 m² akustikkplate (90 prosent).", svar: "Før: 0,16 · 60 : 6 = 1,6 s. Etter: A = 6 + 9 = 15 m². 0,16 · 60 : 15 = 0,64 s." },
    { grad: 3, sp: "En brannkonstabel ser et lyn og hører tordenen 6 sekunder senere. Hvor langt unna er det? Hvorfor trenger hen ikke regne med tida lyset bruker?", svar: "340 · 6 = 2040 meter, omtrent 2 km. Lyset bruker under et hundretusendels sekund på den veien, og det merkes ikke." },
    { grad: 4, sp: "En kantine har støy på 80 dB i lunsjen, etterklang på 2,2 sekunder og dårlig Wi‑Fi når den er full. Forklar hvorfor de tre problemene henger sammen med folk og rom, og foreslå ett tiltak til hvert.", svar: "Støy: Mange snakker, og hver må heve stemmen for å høres over de andre.\nEtterklang: Harde flater kaster lyden tilbake, så støyen bygger seg opp. Plater i taket gir kortere etterklang og lavere støy på en gang.\nWi-Fi: Kroppene er mest vann og tar opp signalet, og mange deler samme punkt. Heng to punkter i taket.\nTiltak mot støyen i tillegg: filt under stolene og to lunsjgrupper.\nFine svar ser at folk *demper* etterklangen, men lager så mye mer lyd at det ikke hjelper." },
    { grad: 5, sp: "Kommunen vil sette opp en mobilmast på taket av et sykehjem. Pårørende protesterer. Skriv et innlegg på omtrent 150 ord der du forklarer hva vi vet, hva som er usikkert, og hva kommunen bør gjøre før den bestemmer seg.", svar: "Eksempel: «Mange er urolige for masten, og det skal vi ta på alvor. Mobilstråling er radiobølger. Hvert foton har for lite energi til å skade DNA. Det som kan skje, er oppvarming, og grensene er satt langt under det nivået. Folkehelseinstituttet gikk gjennom forskningen i 2026 og fant ingen klare skader under grensene. De følger med videre.\nAntennen sender utover, ikke rett ned. Rett under er nivået ofte lavt. Er dekningen god, sender dessuten mobilene i huset svakere.\nMasten gir også noe: Trygghetsalarmer og nødanrop virker bedre.\nKommunen bør likevel måle før og etter, vise tallene til alle, fortelle hvem som har ansvar, og si hva som skjer hvis målingene er høyere enn lovet. Den bør også svare på om det finnes et annet sted med like god dekning. Uro forsvinner ikke av å bli kalt uvitenhet.»" }
  ] }
  ],
  sam: [
    "Lyd er svingninger i et stoff. Bølgelengden er farten delt på frekvensen.",
    "+3 dB er dobbel energi og halv trygg tid. Fra 85 dB over en arbeidsdag er hørselsvern påbudt.",
    "Etterklang: T = 0,16 · V : A. Porøse flater demper. Tunge og tette vegger isolerer.",
    "Bølger kan forsterke eller slukke hverandre. Det heter interferens.",
    "Elektromagnetisk stråling går med lysfarten. Høy frekvens betyr mye energi i hvert foton. Røntgen og gamma er ioniserende.",
    "Lave frekvenser rekker langt, høye har plass til mye data. Det som sendes, må krypteres."
  ],
  samf: kortlyd()
}
]];
}
