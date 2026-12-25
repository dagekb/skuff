/* Naturfag SF, kapittel 2: Bølger og kommunikasjon. Juli 2025. Ute etter dette: sola, satellitter og fly, mobilmasta.
   Ekte: Kronebreen (Köhler m.fl. 2019), Pettit m.fl. 2015, WHO om trygg lytting, pakkene i standarden IEEE 802.15.4 (2450 MHz, 250 kbit/s). Tegnesakene kommer fra natur-sf.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, ISBLA, DYP, KULL, LILLA, HAV, JORD, MORK, HVIT, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, soylediagram, lapper, mistenkt, antenne, kongskart, STED } = BOKER["natur-sf"].v;
const bolge = (x0, x1, y, a, l, fase = 0) => { let d = ""; for (let x = x0; x <= x1 + .01; x += 1) d += `${d ? "L" : "M"}${rd(x)} ${rd(y - a * Math.sin((x - x0) / l * 2 * Math.PI + fase))}`; return d; };
const kalving = () => fig(640, 300, P("M0 176L60 60L112 40L128 176Z", "#e9f3f8", 2.2, "#8fb6c9") + strek("M72 66L84 176M98 50L104 176", "#a9cfe0", 2.4) + P("M136 176L146 128L176 134L186 176Z", "#dceef6", 2.2, "#8fb6c9", 'transform="rotate(14 160 160)"') + R(118, 176, 402, 62, "#9ec7da", 0, 0) + P("M0 238H520V176L560 168H640V300H0Z", "#cbbfa8", 2, "#8a7a62") + P("M0 176H128V238H0Z", "#dfeef5", 0) + R(560, 140, 30, 28, ROD, 0, 1.8) + P("M556 140L575 124L594 140Z", "#5a4a42", 1.8) + R(600, 148, 22, 20, "#e0b04a", 0, 1.8) + pil(190, 112, 546, 112, ORANSJE, 3.4) + TX(368, 98, "luft: 45 sekunder", { s: 19, f: ORANSJE }) + pil(200, 208, 512, 208, BLA, 3.4) + TX(352, 198, "vann: 10 sekunder", { s: 19, f: MORK }) + pil(170, 270, 566, 270, ROD, 3.4) + TX(368, 260, "fjell: 3 sekunder", { s: 19, f: MORK }) + TX(64, 28, "Kronebreen", { s: 19 }) + TX(586, 98, "Ny-\nÅlesund", { s: 18 }), "En isblokk faller fra Kronebreen. Rystelsen når Ny-Ålesund på tre veier: gjennom fjellet på omtrent 3 sekunder, gjennom vannet på 10 og gjennom lufta på 45", 600);
const skaal = () => fig(640, 240, [[126, 128, 12, "0,7 GHz", "43 cm"], [440, 128, 3.4, "2,45 GHz", "12 cm"]].map(([x, y, b, f, l], i) => P(`M${x} ${y}L${x + 190} ${y - b * 5}V${y + b * 5}Z`, i ? "#fdf0c8" : "#dbe8f5", 0) + G(x, y, 1, P("M10 -52C-22 -30 -22 30 10 52C2 26 2 -26 10 -52Z", HVIT, 2.6, KULL), 0) + strek(`M${x} ${y}L${x + 190} ${y - b * 5}M${x} ${y}L${x + 190} ${y + b * 5}`, i ? "#c79a2f" : BLA, 2, 'stroke-dasharray="6 5"') + TX(x + 60, 26, f, { s: 19 }) + TX(x + 60, 222, "bølgelengde " + l, { s: 18, v: 500 })).join(""), "Den samme skåla med to frekvenser. Med lange bølger blir synsfeltet bredt, med korte blir det smalt", 600);
const dopplergraf = () => { const p = []; for (let t = -5; t <= 5.01; t += .25) { const x = 7600 * t * 60; p.push([t, -2.45e6 * 7600 / 3e8 * x / Math.hypot(x, 550e3)]); } return diagram({ x: [-5, 5, 1], y: [-80, 80, 20], xn: "minutter før og etter at den er nærmest", yn: "endring i frekvens (kHz)", b: 520, h: 310, L: 50, serier: [{ p, f: ROD, punkt: false, navn: "slik ville en\nsatellitt sett ut", sted: [2.6, 56] }, { p: Array.from({ length: 11 }, (_, i) => [i - 5, [1, 0, 1, -1, 0, 1, 0, -1, 1, 0, 0][i]]), f: BLA, linje: false, navn: "ropene", sted: [-3.6, -14] }], alt: "En rød kurve faller fra pluss 60 til minus 60 kilohertz når en satellitt passerer. De blå punktene, som er ropene, ligger hele tida på null" }); };
const nokler = () => { const bits = [1, 0, 1, 1, 0], X = i => 118 + i * 100, rad = (y, f) => bits.map((b, i) => strek(bolge(X(i), X(i + 1), y, ...f(b)), BLA, 2.6)).join(""); return fig(640, 310, bits.map((b, i) => TX(X(i) + 50, 24, String(b), { s: 22 }) + strek(`M${X(i)} 34V300`, S, 1, 'opacity=".25" stroke-dasharray="4 5"')).join("") + strek("M618 34V300", S, 1, 'opacity=".25" stroke-dasharray="4 5"') + TX(8, 24, "bitene", { s: 18, a: "start" }) + rad(76, b => [b ? 24 : 6, 20]) + TX(8, 82, "styrken", { s: 18, a: "start" }) + rad(164, b => [24, b ? 14.286 : 25]) + TX(8, 170, "frekvensen", { s: 18, a: "start" }) + rad(252, b => [24, 20, b ? 0 : Math.PI]) + TX(8, 258, "fasen", { s: 18, a: "start" }), "Bitene 1, 0, 1, 1, 0 sendt på tre måter: ved å endre styrken, frekvensen eller fasen til bærebølgen", 620); };
const pakke = () => { const l = [["32 nuller", "våkn opp", 126, "#dbe8f5"], ["start", "nå kommer\ndet", 84, "#dbe8f5"], ["til", "alle", 78, "#fdf0c8"], ["fra", "et nummer", 100, "#dcead4"], ["innhold", "«Er det noen\nder?»", 132, "#f6dccb"], ["kontroll", "stemmer\ntallene?", 104, "#e3dcf0"]]; let x = 2; return fig(640, 172, l.map(([a, b, w, f]) => { const u = R(x, 30, w, 48, f, 4, 2) + TX(x + w / 2, 61, a, { s: 18, f: MORK }) + TX(x + w / 2, 104, b, { s: 17, v: 500 }); x += w + 2; return u; }).join("") + pil(2, 158, 632, 158, S, 2.2) + TX(318, 150, "4 tusendels sekund", { s: 17, v: 500 }) + TX(2, 18, "ett rop", { s: 18, a: "start" }), "Ett rop delt opp: først 32 nuller, så en startkode, hvem det er til (alle), hvem det er fra (et nummer), innholdet og til slutt et kontrolltall. Hele pakken varer fire tusendels sekunder", 620); };
const baand = () => { const X = g => 40 + Math.log10(g / .08) / Math.log10(50 / .08) * 580, l = [[.0875, .108, "FM", 0, "#c9d1d9"], [.174, .24, "DAB", 0, "#c9d1d9"], [.38, .4, "nødnett", 0, "#c9d1d9"], [.7, .96, "mobil", 1, "#7fa9d4"], [1.8, 2.69, "mobil", 1, "#7fa9d4"], [3.4, 3.8, "mobil", 1, "#7fa9d4"], [1.56, 1.6, "GPS", 0, "#9fc48a"], [2.4, 2.4835, "wifi, Bluetooth,\nmikrobølgeovn", 2, "#eeb43a"], [5.15, 6.4, "wifi", 2, "#eeb43a"]], Y = [78, 134, 190]; let u = `<rect x="${rd(X(2))}" y="30" width="${rd(X(32) - X(2))}" height="256" fill="#f4c3b0" opacity=".4"/>` + TX((X(2) + X(32)) / 2 + 26, 50, "forbudt å sende", { s: 18, f: ROD });
  u += l.map(([a, b, n, r, f]) => R(X(a), Y[r], Math.max(5, X(b) - X(a)), 26, f, 2, 1.6) + (n === "mobil" && a > 1 ? "" : TX(n.includes("ovn") ? X(a) - 8 : (X(a) + X(b)) / 2 + (n === "wifi" ? 24 : 0), n.includes("ovn") ? Y[r] + 10 : n === "wifi" ? Y[r] + 19 : Y[r] - 8, n, { s: 17, a: n.includes("ovn") ? "end" : n === "wifi" ? "start" : "middle", v: 500 }))).join("");
  u += R(X(2), 244, X(14) - X(2), 26, "#e3dcf0", 2, 1.6) + TX(X(2) - 8, 263, "antennene lytter", { s: 17, a: "end", v: 500 }) + strek(`M36 286H628`, S, 2.2) + [[.1, "100 MHz"], [1, "1 GHz"], [10, "10 GHz"]].map(([g, t]) => strek(`M${rd(X(g))} 286v9`, S, 2) + TX(X(g), 314, t, { s: 17, v: 500 })).join(""); return fig(640, 322, u, "Frekvenser fra 100 megahertz til 30 gigahertz. FM, DAB, nødnett, GPS og de lave mobilbåndene ligger under 2 gigahertz. De høyere mobilbåndene, trådløst nett, Bluetooth og mikrobølgeovnen ligger over 2 gigahertz, der det er forbudt å sende og der antennene lytter", 620); };
BOKER["natur-sf"].mer = [...(BOKER["natur-sf"].mer || []), () => [

/* ==================== 2 BØLGER OG KOMMUNIKASJON ==================== */
{ navn: "Bølger og kommunikasjon", f: kalving(),
  laer: ["beskrive en bølge og regne med fart, frekvens og bølgelengde", "forklare hva som skjer når bølger møter hindringer og hverandre", "forklare hvordan lyd virker, og hva som skader hørselen", "forklare hvordan en radiobølge kan bære lyd, bilder og beskjeder", "vurdere hvilken frekvens som passer til hva"],
  inn: [
    `En kveld i juli løsner et isfjell på størrelse med en boligblokk fra Kronebreen, 15 kilometer fra Ny-Ålesund. Først merker et måleinstrument i fjellet det. Så hører en mikrofon under vann det. Etter tre kvart minutt kommer et langt rumle gjennom lufta, og folk ser opp fra kveldskaffen. Nesten en time senere legger det seg en lav dønning mot kaia.

Den samme hendelsen har kommet fire ganger, med fire slags bølger. Ingen is, luft eller vann har reist 15 kilometer. Det er bare *beskjeden* som har gjort det.

Dette kapitlet handler om hvordan bølger bærer med seg energi og beskjeder. Til slutt åpner Eirin et av ropene og ser hva som står inni.`
  ],
  del: [
  { navn: "Energi på reise", ferd: ["nfs-bolger"], antall: [2, 2, 1, 2, 1], inn: [
    `En **bølge** er en svingning som brer seg og flytter energi uten å flytte stoff. Ute på fjorden ligger det en drivstokk. Når dønningen fra breen går under den, løftes den og senkes, omtrent på samme sted. Vannet svinger. Bølgen drar videre.`,
    { f: F.bilde("bolge", { navn: true }), t: "Amplituden måles fra likevektslinjen til toppen, ikke fra bunn til topp." },
    `Fire størrelser beskriver bølgen:

- **Bølgelengden** $\\lambda$ (lambda) er avstanden fra topp til topp.
- **Amplituden** er det største utslaget fra likevekt. Den sier noe om energien.
- **Frekvensen** $f$ er antall svingninger i sekundet, målt i hertz (Hz).
- **Perioden** $T$ er tiden for én svingning, så $T = \\frac{1}{f}$.

I løpet av én periode flytter bølgen seg akkurat én bølgelengde. Fart er strekning delt på tid, altså $\\lambda$ delt på $T$. Det er hele grunnen til at denne likningen stemmer:`,
    { regel: "$$v = \\lambda \\cdot f$$\n\nFarten er bølgelengden ganger frekvensen. Bruk meter, hertz og meter per sekund.\n\n**Kilden** bestemmer frekvensen. **Stoffet** bølgen går gjennom, bestemmer farten. Bølgelengden må rette seg etter begge.", navn: "Bølgelikningen" },
    { eks: "Dønningen fra breen er 60 meter fra topp til topp, og det kommer en ny topp hvert 6,2. sekund. Hvor fort går toppene, og når er dønningen framme ved kaia, 15 kilometer unna?", los: ["Frekvensen: $f = \\frac{1}{T} = \\frac{1}{6{,}2\\,\\text{s}} \\approx 0{,}16\\,\\text{Hz}$.", "Farten: $v = \\lambda \\cdot f = 60 \\cdot 0{,}161 \\approx 9{,}7\\,\\text{m/s}$.", "En topp ville brukt $t = \\frac{15\\,000\\,\\text{m}}{9{,}7\\,\\text{m/s}} \\approx 1550\\,\\text{s}$, altså 26 minutter.", "Men på dypt vann er det en hake: Toppene løper gjennom dønningen og dør ut i fronten av den. Selve dønningen, og energien, går bare halvparten så fort. Den er framme etter omtrent 52 minutter. Du rekker å gå ned på kaia."] },
    `### To måter å svinge på

I en **tverrbølge** svinger stoffet på tvers av veien bølgen går, som når du rister i et tau. I en **langsbølge** svinger det fram og tilbake *langs* veien, og bølgen er fortetninger som flytter seg. Lyd er langsbølger. Radiobølger og lys er tverrbølger, men der er det elektriske og magnetiske felt som svinger. Derfor trenger de ikke noe stoff, og derfor kan de komme fra en kvasar.`,
    { f: F.bilde("langs", { navn: true }), t: "Øverst en tverrbølge, nederst en langsbølge." },
    `### Når bølgen møter noe

Fire ting kan skje, og ofte skjer flere samtidig.

**Refleksjon.** Bølgen kastes tilbake. Skåla på et radioteleskop er formet slik at alt som kommer rett inn, reflekteres mot ett punkt foran skåla, der mottakeren sitter. Den virker som et hulspeil.

**Brytning.** Bølgen skifter retning når farten endrer seg. Et sugerør i et glass ser knekt ut fordi lys går saktere i vann. Radiobølgene fra kvasarene bremses også av lufta, som om veien var over to meter lengre. Det meste kan regnes ut fra lufttrykket. Vanndampen er verre: Den gir noen centimeter til, og de endrer seg hele tida. Når målet er en millimeter, må også den regnes bort.

**Diffraksjon**, eller bøyning. Bølger sprer seg rundt kanter og gjennom åpninger. Hvor mye avhenger av bølgelengden: Er åpningen eller hindringen omtrent like stor som bølgelengden, bøyer bølgen seg godt av. Er den mye større, går bølgen rett fram og lager skygge.`,
    { sim: "diffraksjon", o: { w: 3, l: 3 }, t: "Åpningen er like bred som bølgelengden. Bølgene sprer seg i en vid bue." },
    { sim: "diffraksjon", o: { w: 14, l: 2 }, t: "Åpningen er sju bølgelengder. Bølgene går mest rett fram." },
    `**Interferens.** Når to bølger møtes, legges utslagene sammen. Topp på topp gir høyere topp (*konstruktiv* interferens). Topp på bunn kan bli til ingenting (*destruktiv*). Hodetelefoner med støydemping gjør dette med vilje: De lager en lydbølge som er speilvendt av støyen.

Interferens er også beviset for at noe *er* en bølge. Tidlig på 1800-tallet sendte Thomas Young lys gjennom to smale spalter og fikk et mønster av lyse og mørke striper. To strømmer av små kuler kan ikke slukke hverandre. Det kan to bølger.`,
    { sim: "interferens", o: { l: 3, d: 9, p: 0 }, t: "To kilder som svinger i takt. Der bølgene har gått like langt, blir det sterkt. Der veiforskjellen er en halv bølgelengde, blir det svakt." },
    `### Hvorfor skåla må være stor

En skål er også en åpning. Bølger som kommer inn, sprer seg litt, og derfor ser et radioteleskop aldri et punkt. Det ser en flekk. Jo flere bølgelengder det er plass til over skåla, desto smalere blir flekken, og desto bedre vet du *hvor* signalet kommer fra.`,
    { f: skaal(), t: "Samme skål, to frekvenser. Korte bølger gir smalere synsfelt." },
    { eks: "Hvor lang er bølgen til et rop på 2,45 GHz, og hvor mange bølgelengder er skåla på 13,2 meter?", los: ["Radiobølger går med lysfarten, $c = 3{,}00 \\cdot 10^8\\,\\text{m/s}$.", "$\\lambda = \\frac{c}{f} = \\frac{3{,}00 \\cdot 10^8}{2{,}45 \\cdot 10^9} \\approx 0{,}122\\,\\text{m}$", "Bølgen er 12,2 cm lang, omtrent som en hånd.", "$13{,}2 : 0{,}122 \\approx 108$ bølgelengder. Det gir et synsfelt på omtrent en halv grad, like bredt som månen på himmelen."] },
    `Eirins lille retningsantenne er til sammenligning bare et par bølgelengder stor. Derfor måtte hun svinge den fram og tilbake og leve med ± 2 grader.`
  ], oppg: [
    { grad: 1, sp: "En fugl ligger på vannet mens det går bølger forbi. Kommer den til land av seg selv? Forklar.", svar: "Ikke på grunn av bølgene. De flytter energi, ikke vann, så fuglen løftes opp og ned omtrent på stedet. Vind og strøm kan derimot føre den til land." },
    { grad: 2, sp: "Tegn en bølge med bølgelengde 4 cm og amplitude 1 cm. Tegn så en bølge med halv bølgelengde og dobbel amplitude. Hvilken har høyest frekvens hvis farten er den samme?", svar: "Den første har 4 cm fra topp til topp og går 1 cm over og under midtlinjen. Den andre har 2 cm fra topp til topp og går 2 cm over og under. Den andre har høyest frekvens, dobbelt så høy, siden $f = v : \\lambda$. Amplituden har ingenting med frekvensen å gjøre." },
    { grad: 3, sp: "Bølger er ofte lange og lave ute på fjorden og kortere og høyere inne ved stranda. Frekvensen er den samme. Bruk bølgelikningen til å forklare hvorfor de blir kortere.", svar: "Frekvensen er bestemt av kilden og endrer seg ikke. På grunt vann går bølgene saktere. Når $v$ blir mindre og $f$ er lik, må $\\lambda = v : f$ bli mindre. Energien presses sammen på kortere plass, og derfor blir de også høyere." },
    { grad: 4, sp: "Mobilmasta i Ny-Ålesund sender på 700, 800 og 900 MHz. Regn ut bølgelengdene. Bak et hus får en telefon likevel dekning, mens lampelys fra masta gir skarp skygge. Forklar.", svar: "$3{,}00 \\cdot 10^8 : 7{,}00 \\cdot 10^8 \\approx 0{,}43$ m, og 0,38 m og 0,33 m for de to andre.\nRadiobølgene er noen desimeter lange. Det er ikke så langt fra størrelsen på hjørner og vinduer, og bølgene bøyer seg rundt huset (og reflekteres fra andre vegger). Lyset har bølgelengder under en tusendels millimeter. For det er huset enormt, og lyset går rett fram." },
    { grad: 5, sp: "Noen foreslår å bygge en skål på 100 meter som måler på 0,7 GHz, i stedet for den på 13,2 meter på 14 GHz. Hvilken får det smaleste synsfeltet? Hvilke andre fordeler og ulemper ser du?", svar: "Tell bølgelengder. 100 m : 0,429 m ≈ 233. 13,2 m : 0,0214 m ≈ 616. Den lille skåla på høy frekvens får det smaleste synsfeltet, nesten tre ganger så smalt.\nDen store samler mer energi (arealet er rundt 57 ganger så stort) og hører svakere kilder. Men den er tung, dyr og treg å svinge, og på 0,7 GHz er det mobilnett. En liten skål kan flytte seg raskt mellom mange kvasarer, og det er det observatoriet trenger." }
  ] },

  { navn: "Lyd fra en bre", ferd: ["nfs-lyd"], antall: [1, 2, 1, 1, 2], inn: [
    `I slutten av august 2016 rigget forskere seg til ved Kronebreen. I to uker lyttet og så de med seismometre i bakken, mikrofoner under vann, kameraer og laser. De ville vite hvor stor del av breen som forsvinner ved at blokker faller ned, det som heter **kalving**, og hvor stor del som smelter under vann der ingen ser det. Svaret ble at kalvingen bare sto for rundt en firedel. Resten smeltet.

De brukte altså lyd til å måle is. For å skjønne hvordan, må vi vite hva lyd er.

### Et dytt som blir gitt videre

Når noe svinger, dytter det på stoffet rundt seg. Partiklene presses sammen i en **fortetning**, dytter på de neste og svinger tilbake. Slik går dyttet videre som en langsbølge. Uten stoff er det ingen å dytte på, og i verdensrommet er det derfor stille.

Farten avhenger av hvor stivt stoffet er. I fast stoff sitter partiklene bundet til hverandre, og dyttet går raskt videre.`,
    { tab: [["Stoff", "Lydfart", "Tid på 15 km"], ["luft, 20 °C", "340 m/s", "44 s"], ["luft, 0 °C", "331 m/s", "45 s"], ["sjøvann", "ca. 1500 m/s", "10 s"], ["stål", "5900 m/s", "2,5 s"]], t: "I kald luft går lyden litt saktere, fordi partiklene beveger seg langsommere." },
    `Hvor mange svingninger det er i sekundet, hører du som hvor *lys* tonen er. Unge mennesker hører fra rundt 20 til 20 000 Hz. Lyd med høyere frekvens heter **ultralyd**, og brukes av flaggermus, leger og ekkolodd.

### Ekkoet deler du på to

Et ekko har gått både fram og tilbake. Glemmer du det, blir alt dobbelt så langt unna:

$$s = \\frac{v \\cdot t}{2}$$

Et ekkolodd som får svar etter 0,40 sekunder i sjøvann, har $1500 \\cdot 0{,}40 : 2 = 300$ meter vann under seg.

### Desibel: en skala som ganger

Den svakeste lyden du kan høre, og den som gjør vondt, skiller seg med en faktor på omtrent en billion. Slike tall er upraktiske. **Desibelskalaen** gjør om ganging til pluss:

- **+10 dB** er ti ganger så stor lydintensitet.
- **+20 dB** er hundre ganger.
- **+3 dB** er omtrent det dobbelte.

Øret opplever 10 dB mer som omtrent dobbelt så høyt. Intensiteten er likevel ti ganger så stor, og det er den som sliter på øret.`,
    { f: F.bilde("desibel", { navn: true }), t: "Hvor høyt er høyt?" },
    `### Hårceller vokser ikke ut igjen

I det indre øret sitter celler med små hår som gjør svingninger om til nervesignaler. Høy lyd bøyer dem så hardt at de dør, og hos mennesker kommer de ikke tilbake. Det gjør ikke nødvendigvis vondt. Du merker det kanskje som en pipelyd, eller først mange år senere, når det er vanskelig å følge en samtale i et bråkete rom.

Skaden avhenger av nivå *og* tid. På jobb i Norge er grensen 85 dB i snitt over åtte timer. Verdens helseorganisasjon (WHO) har laget en tabell for det du velger selv, som musikk på øret:`,
    { tab: [["Lydnivå", "Trygg tid per uke"], ["80 dB", "40 timer"], ["90 dB", "4 timer"], ["100 dB", "20 minutter"]], t: "WHOs råd for trygg lytting. Ti desibel mer er ti ganger så mye intensitet, og da er tida brukt opp omtrent ti ganger så fort." },
    `Musikk på fullt volum kan komme opp mot 100 dB. WHO foreslår høyst 60 % av fullt volum. Støydempende hodetelefoner hjelper også, fordi du slipper å overdøve bussen. Får du piping i ørene som ikke går over på et døgn eller to, snakk med helsesykepleier eller fastlege.`,
    { visste: "Nær breer er det bråk under vann. Isen er full av små luftbobler som har ligget sammenpresset i hundrevis av år. Når isen smelter, spretter de ut. I 2015 viste forskere at slike fjorder i Alaska og Antarktis er blant de mest støyende stedene som er målt i havet, og at det meste av støyen kommer fra bobler, ikke fra isblokker som faller. Selv kan du høre det samme i et glass vann med gamle isbiter fra en bre.", navn: "Sprakingen i fjorden" },
    `### Dopplereffekten, og et navn som ryker

En ambulanse med sirenen på kjører mot deg. Hver ny bølgetopp sendes ut litt nærmere deg enn den forrige, så toppene kommer tettere: Du hører en lysere tone. Når den har passert, kommer toppene med lengre mellomrom, og tonen synker. Dette er **dopplereffekten**, og den gjelder alle bølger, også radio og lys.`,
    { sim: "doppler", o: { u: 30, f: 800 }, t: "Foran bilen er bølgene presset sammen. Bak er de strukket ut." },
    `Eirin bruker den på ropene. En satellitt i lav bane farer forbi med rundt 7,6 kilometer i sekundet. På vei mot henne ville den gitt en frekvens som var omtrent 60 kilohertz for høy, og på vei bort 60 kilohertz for lav. Hun kan måle endringer på et par kilohertz, og ropene ligger dønn stille.`,
    { f: dopplergraf(), t: "Det en satellitt ville gitt, og det Eirin målte." },
    `Et fly i 200 meter i sekundet ville gitt rundt 1,6 kilohertz, altså så vidt for lite til å merkes. Men fly er borte etter noen minutter. Ropene har holdt på i seks uker.`
  ], oppg: [
    { grad: 1, sp: "Hvorfor kan du ikke høre en eksplosjon på sola, selv om du kan se den?", svar: "Lyd trenger et stoff å svinge i, og mellom sola og jorda er det nesten tomt. Lyset er elektromagnetiske bølger, og de trenger ikke noe stoff." },
    { grad: 2, sp: "Fra en båt sendes en lydpuls rett ned. Svaret kommer etter 0,24 sekunder. Hvor dypt er det? En elev svarer 360 meter. Hva har gått galt?", svar: "$1500 \\cdot 0{,}24 : 2 = 180$ meter. Eleven har glemt å dele på to: Lyden har gått både ned og opp." },
    { grad: 3, sp: "Bruk tabellen fra WHO. Du hører på musikk på 90 dB i en time hver dag.\na) Hvor mange timer blir det i uka, og er det innenfor rådet?\nb) Du skrur ned til 80 dB. Hvor mange ganger mindre blir lydintensiteten?", svar: "a) 7 timer. Rådet er høyst 4 timer, så det er for mye.\nb) 10 dB mindre er en tidel av intensiteten. Da er 40 timer i uka greit." },
    { grad: 4, sp: "To like gressklippere står ved siden av hverandre. Den ene alene gir 90 dB. Hvor mange desibel gir begge? En elev svarer 180. Forklar feilen, og gi riktig svar.", svar: "To klippere gir dobbelt så stor lydintensitet, og det er 3 dB mer: 93 dB. Desibel kan ikke legges sammen, for skalaen ganger. 180 dB ville vært en milliard ganger så mye som 90 dB (90 dB mer er $10^9$ ganger)." },
    { grad: 5, sp: "Forskerne ved Kronebreen brukte både seismometre i fjellet og mikrofoner i vannet. Foreslå hvorfor det er bedre med to metoder enn én. Tenk på feilkilder, og på hva hver av dem kan høre som den andre ikke hører.", svar: "Hver metode har sine egne forstyrrelser. Seismometeret kan plukke opp jordskjelv, sprekker inne i breen og folk som går. Mikrofonen kan plukke opp båter, sel og bobler. En hendelse som kommer på begge samtidig, er nesten sikkert en kalving.\nDe hører også ulikt: Rystelser i fjellet kommer langt og viser de store blokkene, mens mikrofonen kan høre små blokker og is som løsner under vann. Når tallene fra to uavhengige metoder stemmer overens, blir usikkerheten mindre. Og de kan sammenlignes med lasermålingene, som viser hvor mye is som faktisk forsvant." }
  ] },
  { navn: "Hva sier det?", ferd: ["nfs-kommunikasjon"], antall: [2, 2, 1, 2, 2], inn: [
    `Mandag 7. juli har Eirin lånt en mottaker som gjør mer enn å måle styrke. Den tar opp selve bølgen, milliarder av svingninger, og kan spille den av sakte. Hun sikter mot stranda, venter ti minutter og fanger et rop. Det varer i fire tusendels sekund.

Så forstørrer hun det. En støykilde som sola ville sett ut som krusete vann. Dette ser ut som en strekkode.

### En jevn bølge sier ingenting

En radiobølge som bare går og går, forteller at senderen er på. Det er alt. Skal den bære en beskjed, må noe ved den *endre seg* i takt med beskjeden. Det heter **modulasjon**, og bølgen som endres, heter **bærebølgen**.

På gamle radiosendere var det enten styrken eller frekvensen som fulgte lyden. **AM** er amplitudemodulasjon: Høyden på bølgen endres. **FM** er frekvensmodulasjon: Bølgene ligger tettere og løsere.

Fordelen med FM er at støy fra lyn og motorer mest endrer styrken. Mottakeren bryr seg bare om frekvensen, og støyen blir borte. Ulempen er at FM trenger bredere plass.`,
    { sim: "modulasjon", o: { type: "am", f: 2, a: 90 }, t: "AM: Signalet øverst styrer høyden på bærebølgen." },
    { sim: "modulasjon", o: { type: "fm", f: 2, a: 100 }, t: "FM: Høyden er den samme hele tida. Tettheten følger signalet." },
    `### Fra lyd til tall

I dag sendes nesten alt **digitalt**, altså som tall skrevet med nuller og enere. En null eller en ener heter en **bit**. Med to biter kan du lage fire ulike verdier (00, 01, 10, 11), med åtte biter 256, og med $n$ biter $2^n$.

For å gjøre en lyd om til tall måler telefonen lydtrykket i mikrofonen tusenvis av ganger i sekundet. Det heter **sampling**. Hver måling rundes av til nærmeste trinn og skrives som et tall.`,
    { sim: "digitalisering", o: { m: 12, b: 3 }, t: "12 målinger med 3 biter hver. Trappa følger kurven, men dårlig." },
    { sim: "digitalisering", o: { m: 32, b: 5 }, t: "32 målinger med 5 biter hver. Nå er det vanskelig å se forskjell." },
    { eks: "Musikk på en CD måles 44 100 ganger i sekundet, med 16 biter per måling og to kanaler (stereo). Hvor mye plass tar en sang på 3 minutter?", los: ["Per sekund: $44\\,100 \\cdot 16 \\cdot 2 = 1\\,411\\,200$ bit.", "3 minutter er 180 sekunder: $1\\,411\\,200 \\cdot 180 \\approx 254$ millioner bit.", "Det går åtte biter på en *byte*: $254 : 8 \\approx 32$ megabyte.", "Vanlig strømming sender en firedel eller mindre. De fjerner det øret likevel ikke hører, og det heter komprimering."] },
    `Tallet 44 100 er ikke tilfeldig. Skal en svingning kunne gjenskapes, må den måles minst to ganger per periode. Øret hører opp til 20 000 Hz, så det trengs over 40 000 målinger i sekundet.

### Tre måter å si 1 og 0 på

Så skal bitene ut i lufta. Avsenderen kan endre styrken, frekvensen eller **fasen**, som er hvor i svingningen bølgen er.`,
    { f: nokler(), t: "De samme fem bitene sendt på tre måter. Nederst starter bølgen på vei opp for 1 og på vei ned for 0." },
    `Trådløst nett og mobil endrer både styrke og fase på en gang, i mange små trinn, og får med opptil 8 eller 10 biter i hvert steg. Det går bra når signalet er sterkt. Er det svakt, blir trinnene vanskelige å skille, og telefonen går over til færre og tydeligere trinn. Derfor blir nettet *tregt* før det blir borte.

### Hvorfor digitalt vant

Et analogt signal som har fått støy på seg, er ødelagt for godt, for ingen vet hva som var støy. Et digitalt signal er enten 0 eller 1. En litt skitten ener er fortsatt en ener, og kan sendes videre ren. I tillegg kan digitale signaler

- pakkes sammen, så de tar mindre plass
- få med **kontrolltall**, så mottakeren merker om noe ble feil og kan be om det en gang til
- **krypteres**, altså stokkes om med en nøkkel, så bare den som har nøkkelen, kan lese dem.

Det siste er viktigere for radio enn for kabel. Radiobølger går i alle retninger, og hvem som helst kan høre dem. Ulempen med digitalt er at det ikke blir gradvis dårligere. Det virker helt til det slutter å virke.`,
    { f: F.kode(["for tegn in \"ROP\":", "    tall = ord(tegn)", "    print(tegn, tall, format(tall, \"08b\"))"], { ut: ["R 82 01010010", "O 79 01001111", "P 80 01010000"] }), t: "Bokstaver er tall for en datamaskin. Her er ROP skrevet med åtte biter per tegn." },
    `### Hvem får sende hvor?

Alle deler den samme lufta. To sendere på samme frekvens samme sted ødelegger for hverandre, og derfor er frekvensene delt opp i **frekvensbånd**. I Norge er det Nasjonal kommunikasjonsmyndighet (Nkom) som bestemmer hvem som får bruke hva. Mobilselskapene betaler milliarder for båndene sine. Båndet rundt 2,4 GHz er fritt for alle, så lenge senderen er svak. Der er det trangt.`,
    { f: baand(), t: "Et utvalg av frekvensbåndene, og sonen som gjelder innen 20 kilometer fra Ny-Ålesund. Skalaen ganger: Hver store strek er ti ganger den forrige." },
    { regel: "**Lav frekvens:** lang bølge. Rekker langt, bøyer seg rundt åser og går gjennom vegger. Plass til lite data.\n\n**Høy frekvens:** kort bølge. Stoppes av vegger, trær og regn. Plass til mye data.\n\nDet er ikke frekvensen i seg selv som bærer data, men *bredden* på båndet. Ved 700 MHz er det 60 MHz å dele på. Rundt 3,6 GHz er det 400.", navn: "Langt eller mye" },
    `Derfor bruker 5G begge deler: lave bånd på bygda og høye bånd i byen, der det er mange brukere og kort mellom mastene.

### Det som skjer når du sier hei

1. Mikrofonen gjør lyden om til en spenning som svinger.
2. Telefonen måler spenningen, lager tall, komprimerer og krypterer dem.
3. Bitene deles i **pakker**. Hver pakke får en adresse, et nummer og et kontrolltall.
4. Senderen modulerer en bærebølge, og antennen sender den ut.
5. **Basestasjonen** med best forbindelse tar imot. Området den dekker, heter en *celle*. Beveger du deg, tar neste celle over.
6. Resten av veien går pakkene mest i fiberkabel, som lys.
7. I den andre enden går alt baklengs, og det hele tar under en femtedels sekund.`,
    { f: F.bilde("mobilnett", { navn: true }), t: "Bare den første og den siste biten av veien er trådløs." },
    `**GPS** er noe annet. Der sender telefonen ingenting. Satellitter 20 200 kilometer over bakken roper ut hva klokka er og hvor de er. Telefonen måler hvor forsinket hvert signal er, og regner ut avstanden til hver satellitt. Med fire satellitter får den tre koordinater, og den fjerde retter opp klokka i telefonen. En feil på et milliarddels sekund gir 30 centimeter feil, og derfor har satellittene atomklokker.

En GPS-mottaker virker altså i Ny-Ålesund uten å bryte reglene. Den bare lytter.

### Ropet, åpnet

Eirin kjenner igjen formen. Den følger en åpen standard for små sendere med lite batteri, slike som sitter i lyspærer, termometre og låser. I den er 250 biter hver tusendels sekund det normale, og et rop på fire tusendels sekund er da 1000 biter.`,
    { f: pakke(), t: "Ett rop. Rekkefølgen er bestemt i standarden, slik at sender og mottaker er enige om hva som er hva." },
    `De første 32 bitene er bare nuller. De sier ingenting, men gir en mottaker tid til å våkne og finne takten. Så kommer adressen, og den er *til alle*. Avsenderen er et tall uten navn. Innholdet er kryptert, bortsett fra en kode som sier hva slags melding det er, og den koden kan Noor slå opp: Senderen spør om det finnes en basestasjon i nærheten.

Etter hvert rop er det stille i et kvart sekund. Senderen lytter. Så skrur den seg av.

Eirin skriver i loggen: *7. juli, 15.20. Det er et spørsmål. «Er det noen der?» Den har spurt over 4000 ganger, og ingen har svart.*`,
    { gjor: "**Mål lysfarten med sjokolade.** En mikrobølgeovn lager bølger på 2450 MHz. Inni ovnen går de fram og tilbake og danner et fast mønster, der det er varmest med omtrent en halv bølgelengde mellom.\n\n1. Ta ut snurreplata og det som får den til å snurre. Sett inn en stor tallerken opp ned, så maten ligger høyt og stille.\n2. Legg en stor sjokoladeplate på bakepapir oppå. Ingen folie.\n3. Varm på full styrke i 15–20 sekunder. Stans med en gang du ser to flekker smelte.\n4. Mål avstanden mellom midten av flekkene. Det er en halv bølgelengde. Gang med to, og med frekvensen fra merket bak på ovnen.\n\nMønsteret har tre retninger, så avstandene varierer. 6 cm gir $0{,}12 \\cdot 2{,}45 \\cdot 10^9 = 2{,}9 \\cdot 10^8$ m/s.\n\n**Risiko:** Smeltet sjokolade er varm nok til å brenne. Vent litt før du tar i den. Aldri metall i ovnen, og kjør den aldri tom. Brent sukker kan ta fyr, så bli stående.\n**Avfall:** Spis det.", navn: "Gjør selv" }
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på en bærebølge og et signal? Bruk ordet *modulasjon* i svaret.", svar: "Signalet er det du vil si, for eksempel lyden. Bærebølgen er den jevne radiobølgen som skal frakte det. Modulasjon er å endre bærebølgen i takt med signalet." },
    { grad: 2, sp: "En værstasjon måler temperaturen hvert minutt og lagrer hver måling med 12 biter.\na) Hvor mange ulike verdier kan én måling ha?\nb) Hvor mange biter blir det på et døgn?\nc) Hvor lang tid tar det å sende dem med 250 000 bit i sekundet?", svar: "a) 2¹² = 4096\nb) 60 · 24 = 1440 målinger, 1440 · 12 = 17 280 bit\nc) 17 280 : 250 000 ≈ 0,07 sekunder. Derfor kan en liten sender sove nesten hele tida." },
    { grad: 3, sp: "Bruk kodetabellen under og les beskjeden. Den er skrevet med åtte biter per tegn.\n01010011  01010110  01000001  01010010", f: F.tabell([["Tegn", "Tall", "Biter"], ["A", "65", "01000001"], ["R", "82", "01010010"], ["S", "83", "01010011"], ["V", "86", "01010110"]]), svar: "SVAR" },
    { grad: 4, sp: "Et enkelt kontrolltall lages slik: Legg sammen alle sifrene, og ta med det siste sifferet i summen til slutt. Meldingen 4719 sendes som 47191, siden 4 + 7 + 1 + 9 = 21.\na) Hvilken av disse har fått feil på veien: 30586 eller 62971?\nb) En annen melding har byttet om to siffer underveis. Finner kontrolltallet feilen?\nc) Foreslå en bedre regel.", svar: "a) 3 + 0 + 5 + 8 = 16, siste siffer 6: stemmer. 6 + 2 + 9 + 7 = 24, siste siffer 4. Der står det 1, så 62971 er feil.\nb) Nei. Summen er den samme uansett rekkefølge.\nc) La plassen telle: Gang første siffer med 1, andre med 2 og så videre før du legger sammen. Da endrer summen seg når to siffer bytter plass. Kontrollsifrene i fødselsnummer og kontonummer er laget etter den samme ideen." },
    { grad: 5, sp: "Du skal lage en måler som følger temperaturen i 40 snøskavler på et fjell. Den skal vare i to år på ett batteri, og nærmeste vei er 6 km unna. Velg frekvens (870 MHz eller 2,4 GHz), hvor ofte den skal måle og sende, og om den skal vente på svar. Begrunn, og si hva du ofrer.", svar: "Et godt svar kan være: 870 MHz, fordi den rekker lenger og går bedre gjennom snø. Måle hver time, men samle opp og sende én gang i døgnet, fordi det er sendingen som bruker strøm. Vente kort på et svar med et kontrolltall, så målingene kan sendes på nytt hvis de ikke kom fram.\nDet du ofrer: Du får dataene et døgn for sent, og det er plass til mindre data. Med 40 målere bør de sende på ulike tidspunkter, ellers roper de i munnen på hverandre.\n2,4 GHz kan forsvares hvis målerne sender til hverandre over korte avstander." }
  ] },

  { navn: "Test deg selv", km: "KM13883 KM13890", inn: [
    `Oppgavene her er blandet. Når du ikke vet hva en oppgave handler om, se etter enhetene. Hertz, meter og meter per sekund hører til bølgelikningen. Desibel hører til lyd. Bit og GHz hører til trådløst.`,
    { tab: [["Ser du …", "tenk på …"], ["«hvor lang er bølgen»", "$\\lambda = v : f$, og hvilken fart?"], ["ekko, ekkolodd, tilbake", "del på to"], ["dB", "+10 er ti ganger, +3 er dobbelt"], ["nærmer seg, fjerner seg", "doppler"], ["rundt hjørnet, inn i dalen", "diffraksjon, lang bølge"], ["rekkevidde eller mye data", "lav eller høy frekvens"]] },
    { feil: "Radiobølger er en slags lyd, siden vi hører radio.", rett: "Radiobølger er elektromagnetiske bølger. De går med lysfarten og trenger ikke noe stoff. Det er høyttaleren som gjør signalet om til lyd." },
    { feil: "Høyere frekvens betyr at bølgen går fortere.", rett: "Farten er bestemt av stoffet. I luft går alle radiobølger like fort. Når frekvensen øker, blir bølgelengden kortere." },
    { eks: "«På en festival måles 100 dB 10 meter fra scenen. Arrangøren skrur ned til 94 dB. En avis skriver at lyden er 6 % svakere. Hva er riktig?»", navn: "Slik tenker du når tallene lurer deg", los: ["**Hvilken skala er det?** Desibel. Da er ikke prosent av tallet noe som betyr noe.", "**Hvor mye er forskjellen?** 6 dB, altså to ganger 3 dB.", "**Regn:** 3 dB ned er halvparten. En gang til er en firedel.", "**Hva hører øret?** 10 dB oppleves som halvparten så høyt, så 6 dB høres tydelig, men ikke som en firedel.", "**Svar:** Lydintensiteten er 75 % lavere. Med tabellen fra WHO kan publikum være der omtrent fire ganger så lenge før det er for mye. «6 %» er å regne på et tall som ikke er laget for det."] },
    `### Loggen: noe som spør

*Tirsdag 8. juli. Møte på kjøkkenet. Til stede: Eirin, Tormod, Noor, Hanna, Kasper og en halv bløtkake.*

Eirin legger fram det hun har. Ropet er digitalt. Alle ropene begynner likt, med de samme 32 nullene og det samme avsendernummeret. Det er *én* sender, ikke mange. Den spør, lytter i et kvart sekund og sovner.

«Da er sola ute», sier Noor. «Den har aldri spurt meg om noe.»

Satellittene ryker også. Frekvensen er den samme fra første til siste rop, og det finnes ingen måte å fare forbi i 7,6 kilometer i sekundet uten at det synes. Dessuten kommer signalet fra bakken. Fly forsvinner med samme strøk.

Så masta. Den sender på 700, 800 og 900 megahertz. En sender kan riktignok lekke litt på det tredobbelte av sin egen frekvens, og $3 \\cdot 817$ blir omtrent 2450. Eirin har sjekket det. Masta lekker ikke noe hun kan måle, og uansett står den i ro.

Det gjør ikke avsenderen. Nå har de to mottakere, en på observatoriet og en i Ny-Ålesund. To retninger som krysser hverandre, gir et punkt på kartet. I den siste uka har punktet flyttet seg, men aldri mer enn 400 meter på en time. Det går fram og tilbake mellom Solvatnet, den vesle dammen ved bebyggelsen, og stranda.

Tormod stryker tre navn. Så skriver han på et nytt.`,
    mistenkt([["-Sola", "flest rop når den står høyt", "ropet er en digital pakke"], ["-Satellitt eller fly", "mange av dem sender", "ingen doppler, og det kommer fra bakken"], ["-Mobilmasta", "sender hele tida", "feil frekvens, og den står i ro"], ["Skip og båter", "stranda, og cruiseskip om sommeren", "Solvatnet er en dam"], ["Glemt måle-instrument", "små målere bruker akkurat slike pakker", "hvorfor flytter det seg?"], ["Noen som går rundt med noe", "400 meter i timen er rusletempo", "klokka tre om natta også?"]]),
    `«Vi strøk jo folks telefoner i juni», sier Kasper.

«Vi strøk dem fordi retningen sto stille. Nå gjør den ikke det», sier Tormod. «Da må de få komme tilbake på lista.» Han ser ikke ut til å like det. Men en strek er bare så god som grunnen til at den ble satt.

Hanna har ikke sagt noe på en stund. Hun ser ut av vinduet, mot Solvatnet, der det er fullt av fugl, en ærfugl med unger og en student som teller dem. Så tar hun kakestykket med seg og går. Hun har 40 reir å se etter før midnatt, og midnatt er like lys som alt annet.`
  ], oppg: [
    { grad: 1, sp: "Skriv riktig enhet bak hver størrelse: bølgelengde, frekvens, periode, bølgefart, lydnivå.", svar: "meter (m), hertz (Hz), sekund (s), meter per sekund (m/s), desibel (dB)" },
    { grad: 2, sp: "Tordenen kommer 6 sekunder etter lynet.\na) Hvor langt unna var det?\nb) Hvorfor deler du ikke på to her, slik du gjør ved ekko?", svar: "a) 340 · 6 = 2040 m, altså rundt 2 km.\nb) Lyden har bare gått én vei, fra lynet til deg. Lyset bruker så kort tid at det ikke teller." },
    { grad: 3, sp: "Regn ut bølgelengden, og sett dem i rekkefølge fra lengst til kortest: FM-radio på 100 MHz, en tone på 440 Hz i luft, trådløst nett på 5,0 GHz.", svar: "FM: 3,00 · 10⁸ : 1,00 · 10⁸ = 3,0 m. Tonen: 340 : 440 ≈ 0,77 m. Nettet: 3,00 · 10⁸ : 5,0 · 10⁹ = 0,060 m. Rekkefølgen er FM, tonen, nettet. Pass på at tonen bruker lydfarten og de to andre lysfarten." },
    { grad: 3, sp: "Et rop varer i 4,0 tusendels sekund. På et døgn kom det 114. Hvor stor del av døgnet sender senderen? Hva kan det fortelle om strømkilden?", svar: "114 · 0,0040 s = 0,456 s av 86 400 s. Det er omtrent 0,0005 % av døgnet. Den bruker altså svært lite strøm og kan klare seg med et bittelite batteri. Den er laget for å spare." },
    { grad: 4, sp: "Kasper foreslår: «Vi kan svare den. Da får vi vite hvem det er.» Hva må de tenke gjennom før de gjør det? Finn minst tre ting.", svar: "Reglene: Det er forbudt å sende på 2–32 GHz uten unntak fra Nkom. Målingene: Et svar kan forstyrre antennene, som lytter akkurat der. Virkningen: De vet ikke hva senderen gjør når den får svar. Den kan begynne å sende mye mer. Eieren: Det er noen andres utstyr, og det bør være eieren som bestemmer. Dessuten vil den bare svare en stasjon som kjenner nøkkelen." },
    { grad: 5, sp: "Tormod satte «folks telefoner» tilbake på lista. Er det et tegn på at de har rotet, eller på at de gjør det riktig? Skriv 5–8 setninger, og bruk et eksempel til fra vitenskapen.", svar: "Et godt svar sier at en hypotese strykes på grunn av bestemte målinger. Når nye målinger fjerner grunnen, må den vurderes på nytt. Da er det riktig å ta den tilbake. Det gale ville vært å la streken stå fordi det er flaut å snu.\nEksempler: Kontinentaldrift ble avvist fordi ingen kunne forklare hva som flyttet landene, og tatt opp igjen da havbunnen ble kartlagt. Lys ble først regnet som partikler, så som bølger etter Young, og i dag trengs begge beskrivelsene." }
  ] }
  ],
  sam: ["En **bølge** flytter energi, ikke stoff. $v = \\lambda \\cdot f$.", "Kilden bestemmer frekvensen, stoffet bestemmer farten.", "Bølger kan reflekteres, brytes, bøyes og legges sammen. Lange bølger bøyer seg best rundt hindringer.", "Lyd er langsbølger i et stoff. +10 dB er ti ganger så stor intensitet.", "Hørselen skades av nivå og tid sammen, og hårceller vokser ikke ut igjen.", "**Modulasjon** er å endre en bærebølge i takt med beskjeden.", "Digitale signaler tåler støy, kan rettes og kan krypteres.", "Lav frekvens rekker langt. Høye frekvenser har plass til mer data."],
  samf: flytkort([["lyd", "#dbe8f5"], ["biter\n0110…", "#fdf0c8"], ["pakke med\nadresse", "#f6dccb"], ["modulert\nbølge", "#dcead4"], ["antenne", "#e3dcf0"]], { alt: "Fra lyd til biter, pakke med adresse, modulert bølge og antenne" })
}
]];
}
