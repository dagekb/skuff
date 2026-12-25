/* Fysikk 1, kapittel 5. Tegnesakene står i fysikk-1.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, KULL, MORK, HVIT, BRUN, NATT, P, C, E, R, G, TX, strek, pil, maalpil, fig, seri, terning, pkt, t3, diagram, stabel, krefter, KF, soyler, stolper, flytkort, blande, lok, vogn, tog, vognkasse, PROFIL, profil, TUR, turer, kode, rute4, samfig, rulle, forside } = BOKER["fysikk-1"].v;
/* ---------- Figurene i kapittel 5 ---------- */
const euler = (a, dt, n, v0 = 0) => { let v = v0, s = 0; const L = [[0, v0, 0]]; for (let i = 1; i <= n; i++) { v += a(v) * dt; s += v * dt; L.push([i * dt, v, s]); } return L; };
const RN2 = v => 50200 + 149 * v + 103 * v * v, MT = 8312000, tdrag = v => (Math.min(1200000, 10.8e6 / Math.max(v, .1)) - RN2(v)) / MT;
const rulling = () => { const L = euler(v => -RN2(v) / MT, 2, 1163, 60 / 3.6).filter(q => q[1] >= 0), p = L.filter((_, i) => i % 12 === 0).map(q => [q[2] / 1000, q[1] * 3.6]); return diagram({ b: 620, h: 320, x: [0, 20, 5], y: [0, 70, 10], xn: "kilometer etter at strømmen ble slått av", yn: "fart (km/h)", serier: [{ p: [...p, [17.76, 0]], f: BLA, areal: true, w: 3.2 }], ekstra: (X, Y) => C(X(8.83), Y(40), 6, ROD) + TX(X(8.83) + 12, Y(40) - 6, "40 km/h etter 8,8 km", { s: 18, a: "start", halo: "#fff" }) + TX(X(6), Y(14), "8312 tonn ruller", { s: 18, f: BLA }), alt: "Farten til toget mot hvor langt det har rullet uten strøm på flat bane. Den synker fra 60 kilometer i timen til 40 etter 8,8 kilometer og til null etter knapt 18" }); };
const trapp = () => { const L = euler(tdrag, 20, 6), g = euler(tdrag, .5, 260); return diagram({ b: 600, h: 330, x: [0, 120, 20], y: [0, 16, 4], xn: "tid (s)", yn: "fart (m/s)", serier: [{ p: g.filter((_, i) => i % 10 === 0 && i <= 240).map(q => [q[0], q[1]]), f: GRA, w: 2.4 }, { p: L.map(q => [q[0], q[1]]), f: ORANSJE, punkt: true, w: 2.6 }], ekstra: (X, Y) => strek(`M${rd(X(0))} ${rd(Y(13.89))}H${rd(X(120))}`, S, 1.4, 'stroke-dasharray="5 5"') + TX(X(4), Y(13.89) - 8, "50 km/h", { s: 17.5, a: "start" }) + TX(X(66), Y(11.2), "seks steg på 20 s", { s: 18, f: ORANSJE, a: "end" }) + TX(X(98), Y(10.6), "små steg", { s: 18, f: "#6b7480", a: "start" }), alt: "Farten til toget regnet med seks steg på 20 sekunder, sammen med en kurve regnet med små steg. De følges ad i starten, og de lange stegene ligger litt over til slutt" }); };
const fallpiler = () => { const F = (x, t, L, a) => G(x, 0, 1, R(4, 4, 196, 252, "#f3f5f8", 8, 2) + TX(102, 30, t, { s: 18 }) + P("M66 116L78 150H126L138 116Q102 128 66 116Z", "#e9c9a6", 2) + krefter([[96, 150, 270, 1, "G", KF.G, { a: "end", dx: -8 }], ...(L ? [[108, 128, 90, L, "L", KF.L]] : [])], 70) + TX(102, 246, a, { s: 17.5, v: 500 })); return fig(640, 262, F(2, "slippes", 0, "a = 9,8 m/s²") + F(218, "etter 0,15 s", .4, "a = 5,9 m/s²") + F(434, "etter 1 s", 1, "a = 0"), "Tre bilder av en muffinsform som faller. Først virker bare tyngden. Så kommer luftmotstanden og er omtrent fire tideler av tyngden. Til slutt er de to like store"); };
const VGM = Math.sqrt(.0012 * 9.81 / .003);
const fallgraf = () => diagram({ b: 600, h: 330, x: [0, 1, .2], y: [0, 5, 1], xt: v => v ? t3(v) : "0", xn: "tid (s)", yn: "fart nedover (m/s)", serier: [{ p: [[0, 0], [.5, 4.905]], f: GRA, w: 2.6 }, { p: pkt(t => VGM * Math.tanh(9.81 * t / VGM), 0, 1, 50), f: BLA, w: 3.2 }], ekstra: (X, Y) => strek(`M${rd(X(0))} ${rd(Y(VGM))}H${rd(X(1))}`, S, 1.4, 'stroke-dasharray="5 5"') + TX(X(.52), Y(4.5), "uten luft", { s: 18, f: "#6b7480", a: "start" }) + TX(X(.99), Y(2.2), "grensefarten 1,98 m/s", { s: 18, a: "end", halo: "#fff" }) + TX(X(.62), Y(1.4), "med luft", { s: 18, f: BLA, a: "start" }), alt: "Farten til tre muffinsformer mot tida. Med luft flater kurven ut mot grensefarten 1,98 meter per sekund etter omtrent et halvt sekund. Uten luft stiger den rettlinjet" });
const muffinrigg = () => { const M = (x, y, n) => seri(n, i => P(`M${x - 34} ${y - i * 6}L${x - 22} ${y + 26 - i * 6}H${x + 22}L${x + 34} ${y - i * 6}Q${x} ${y + 9 - i * 6} ${x - 34} ${y - i * 6}Z`, i % 2 ? "#e9c9a6" : "#f0d8bd", 1.8)); return fig(600, 300, strek("M20 282H580", S, 3) + R(250, 22, 22, 260, "#e3c06a", 1, 2) + seri(11, i => strek(`M250 ${rd(22 + i * 26)}h${i % 5 ? 9 : 16}`, S, 1.4)) + M(170, 42, 3) + pil(170, 80, 170, 128, "#b0267a", 4) + strek("M96 152H330M96 282H330", ROD, 2, 'stroke-dasharray="6 5"') + maalpil(320, 154, 320, 280, ROD, 2.2) + TX(334, 212, "mål tida her", { s: 18.5, f: ROD, a: "start" }) + TX(334, 236, "siste 1,00 m", { s: 18, f: ROD, a: "start", v: 500 }) + TX(334, 60, "slipp fra 2,00 m", { s: 18.5, a: "start" }) + TX(334, 84, "farten når å bli konstant", { s: 18, a: "start", v: 500 }), "Tre muffinsformer inni hverandre slippes fra to meters høyde ved siden av en målestokk. Tida måles på den siste meteren"); };
const MUF = [[1, 1.32, .06], [2, 2.69, .18], [3, 3.84, .30], [4, 5.41, .50], [5, 6.57, .67]];
const muffingraf = () => diagram({ b: 580, h: 340, x: [0, 6, 1], y: [0, 8, 2], xn: "antall former n", yn: "v² (m²/s²)", serier: [{ p: [[0, 0], [5.8, 7.656]], f: ROD, w: 2.6 }, ...MUF.map(([n, v, u]) => ({ p: [[n, v]], linje: false, punkt: true, feil: u, f: BLA }))], ekstra: (X, Y) => TX(X(3.1), Y(5.9), "stigningstall 1,32 m²/s²", { s: 18, f: ROD, a: "end", halo: "#fff" }), alt: "Kvadratet av grensefarten mot antall former. Fem punkter ligger på en rett linje gjennom origo med stigningstall 1,32" });
const steglengde = () => { const a = v => 9.81 - 2.5 * v * v, S1 = (dt, n) => euler(a, dt, n).map(q => [q[0], q[1]]); return diagram({ b: 600, h: 350, x: [0, 1.5, .3], y: [-1, 4, 1], xt: v => v ? t3(v) : "0", xn: "tid (s)", yn: "fart nedover (m/s)", serier: [{ p: S1(.01, 150).filter((_, i) => i % 3 === 0), f: BLA, w: 3.2 }, { p: S1(.1, 15), f: GRONN, punkt: true, w: 2 }, { p: S1(.3, 5), f: ROD, punkt: true, w: 2.4 }], ekstra: (X, Y) => TX(X(.42), Y(3.3), "steg 0,30 s", { s: 18, f: ROD, a: "start" }) + TX(X(.9), Y(1.2), "0,01 s og 0,10 s", { s: 18, a: "start", halo: "#fff" }), alt: "Farten regnet med tre steglengder. Med 0,01 og 0,10 sekunder flater den pent ut mot 2 meter per sekund. Med 0,30 sekunder hopper den vilt opp og ned, også under null" }); };
const hopper = () => { let v = 0, s = 0, t = 0, dt = .01; const p = [[0, 0]]; for (let i = 1; i <= 6000; i++) { const k = s < 2000 ? .3 : 29; v += (9.81 - k / 90 * v * v) * dt; s += v * dt; t += dt; if (i % (t > 40.5 && t < 43 ? 5 : 40) === 0) p.push([t, v]); } return diagram({ b: 620, h: 330, x: [0, 60, 10], y: [0, 60, 10], xn: "tid (s)", yn: "fart nedover (m/s)", serier: [{ p, f: BLA, w: 3.2 }], ekstra: (X, Y) => TX(X(22), Y(47), "54 m/s uten skjerm", { s: 18, halo: "#fff" }) + TX(X(59), Y(10), "5,5 m/s med", { s: 18, a: "end", halo: "#fff" }) + TX(X(42.5), Y(34), "skjermen åpnes", { s: 18, a: "start", halo: "#fff" }), alt: "Farten til en fallskjermhopper mot tida. Den stiger mot 54 meter per sekund, faller brått når skjermen åpnes etter 41 sekunder og blir liggende på 5,5" }); };
const samfig5 = () => samfig([
  { t: "Euler, om og om igjen", f: "#e7eff7", u: TX(16, 70, "1. a av kreftene nå", { s: 18, a: "start", v: 500 }) + TX(16, 98, "2. v = v + a · dt", { s: 18, a: "start" }) + TX(16, 126, "3. s = s + v · dt", { s: 18, a: "start" }) + TX(16, 154, "4. t = t + dt", { s: 18, a: "start" }) },
  { t: "Er steget lite nok?", f: "#e7eff7", u: TX(16, 72, "halver det", { s: 18, a: "start", v: 500 }) + TX(16, 106, "samme svar: ja", { s: 18, a: "start", v: 500 }) + TX(16, 140, "nytt svar: halver igjen", { s: 18, a: "start", v: 500 }) },
  { t: "Luftmotstand", f: "#fbf0d8", u: TX(16, 72, "L = k · v²", { s: 19, a: "start" }) + TX(16, 106, "k: størrelse, form og luft", { s: 18, a: "start", v: 500 }) + TX(16, 140, "gjelder ikke støvkorn", { s: 18, a: "start", v: 500 }) },
  { t: "Grensefart", f: "#fbf0d8", u: TX(16, 72, "mg = kv²", { s: 19, a: "start" }) + TX(16, 106, "farten er konstant", { s: 18, a: "start", v: 500 }) + TX(16, 140, "tyngden er der fortsatt", { s: 18, a: "start", v: 500 }) }
], "Fire ruter: Eulers metode i fire linjer, kontroll av steglengden, luftmotstanden og grensefarten");
BOKER["fysikk-1"].mer = [...(BOKER["fysikk-1"].mer || []), () => [
{ navn: "Numeriske metoder", f: rulling(),
  laer: ["regne ut en bevegelse steg for steg når akselerasjonen endrer seg", "skrive og lese et lite Python-program som gjør det samme", "kontrollere at tidssteget er lite nok", "lage en modell for luftmotstand og finne grensefarten", "måle luftmotstanden på en muffinsform, og vurdere hvor god modellen er"],
  inn: [
    `Toget holder 60 km/h på flat bane, og føreren slår av strømmen. Hvor langt ruller det?

Du kjenner motstanden. Du kjenner massen. Likevel er ingen av de fire likningene fra kapittel 2 til hjelp, for de krever at akselerasjonen er konstant. Her er motstanden 81 kN i 60 km/h og 50 kN når toget nesten står. Farten bestemmer motstanden, og motstanden bestemmer farten.

Slik er det med nesten alt som beveger seg i virkeligheten. Løsningen er overraskende enkel: Del tida i biter så korte at akselerasjonen *nesten* er konstant, og regn dem ut én for én. Noen av de aller første datamaskinene ble bygd for nettopp dette, og det er slik været blir varslet i dag.`
  ],
  del: [
  { navn: "Steg for steg", ferd: ["fy1-numerisk"], antall: [1, 1, 1, 1, 1], inn: [
    `Et tog starter fra ro på flat bane. I kapittel 3 fant vi akselerasjonen 0,138 m/s² og sa at det tar 100 sekunder å nå 50 km/h. Det er ikke helt riktig. Over 32 km/h klarer ikke lokomotivene å trekke like hardt lenger, og motstanden øker. Tida må være lengre. Men hvor mye?

### Eulers metode

Vi velger et **tidssteg** $\\Delta t$ og later som akselerasjonen er konstant så lenge steget varer. Da er alt vi trenger, definisjonene fra kapittel 2:`,
    { regel: "Gjenta disse fire linjene:\n\n1. Regn ut kreftene *nå*, og akselerasjonen: $a = \\frac{\\Sigma F}{m}$\n2. Ny fart: $v_{\\text{ny}} = v + a \\cdot \\Delta t$\n3. Ny posisjon: $s_{\\text{ny}} = s + v_{\\text{ny}} \\cdot \\Delta t$\n4. Ny tid: $t_{\\text{ny}} = t + \\Delta t$", navn: "Eulers metode" },
    `Metoden er oppkalt etter Leonhard Euler, som beskrev den på 1700-tallet. (I noen bøker brukes den *gamle* farten i linje 3. Da blir tallene litt andre, men forskjellen forsvinner når steget er lite.) En **numerisk** metode gir et svar i tall, ikke en formel. Svaret er alltid litt feil, men du kan gjøre feilen så liten du vil.

### For hånd først

Motstanden til toget er målt til $R = 50{,}2 + 0{,}149v + 0{,}103v^2$ kN, når $v$ er i m/s. Trekkraften er 1200 kN opp til 9,0 m/s, og $\\frac{10\\,800}{v}$ kN etterpå. Vi tar steg på 20 sekunder. I første linje er farten null, så $a = \\frac{1200 - 50{,}2}{8312} = 0{,}138$ m/s². Da er den nye farten $0 + 0{,}138 \\cdot 20 = 2{,}77$ m/s, og så begynner vi på nytt med den.`,
    { tab: [["$t$ (s)", "$F - R$ (kN)", "$a$ (m/s²)", "$v$ (m/s)"], ["0", "", "", "0"], ["20", "1200 − 50", "0,138", "2,77"], ["40", "1200 − 51", "0,138", "5,53"], ["60", "1200 − 54", "0,138", "8,29"], ["80", "1200 − 59", "0,137", "11,03"], ["100", "979 − 64", "0,110", "13,23"], ["120", "816 − 70", "0,090", "15,03"]], t: "Hver linje bruker farten i linja over. I den femte er 10 800 : 11,03 = 979 kN." },
    { f: trapp(), t: "De seks stegene og en kurve regnet med mye kortere steg. Toget når 50 km/h etter omtrent 107 s med lange steg og 112 s med korte." },
    `Seks steg er greit. Tusen er kjedelig, og kjedelige ting overlater vi til en maskin som ikke kjeder seg.`,
    { eks: "Skriv et program som finner hvor lang tid og hvor lang vei toget bruker på å nå 50 km/h fra ro.", navn: "Toget i Python", los: [
      { t: "**Startverdiene** står øverst. **Løkka** gjentar de fire linjene så lenge farten er for lav.", f: kode(`m = 8312000      # masse i kg
P = 10800000     # effekt i W
v = 0
s = 0
t = 0
dt = 0.1
while v < 50/3.6:
    if v < 9:
        F = 1200000
    else:
        F = P/v
    R = 50200 + 149*v + 103*v**2
    a = (F - R)/m
    v = v + a*dt
    s = s + v*dt
    t = t + dt
print(round(t, 1), "s", round(s), "m")`, `111.7 s 835 m`) },
      "**Les løkka:** «v = v + a\\*dt» er ikke en likning. Den betyr: Regn ut høyre side med de gamle tallene, og kall svaret for «v».",
      "**Akselerasjonen må stå inne i løkka.** Står den over, blir den regnet ut én gang og er konstant resten av tida. Da er vi tilbake i kapittel 2.",
      "**Rimelig?** 112 s mot 100 s med konstant kraft. Litt lenger, som ventet, og fram til 32 km/h skal svarene være nesten like."] },
    `### Er steget lite nok?

Et program som kjører uten feilmelding, kan godt gi galt svar. Den viktigste kontrollen er enkel: **Halver tidssteget, og kjør igjen.** Endrer svaret seg ikke i de sifrene du bryr deg om, er steget lite nok. Her gir steg på 1 s svaret 112 s, 0,1 s gir 111,7 og 0,01 s gir 111,7. Altså er 0,1 s mer enn godt nok.

En annen kontroll er å gi programmet en oppgave du kan svaret på. Sett motstanden til null og trekkraften til et fast tall. Da skal det gi det samme som $v = v_0 + at$.

### Hvor langt ruller toget?

Nå kan vi svare på spørsmålet fra starten. Bytt ut trekkraften med null, start med 60 km/h, og la løkka gå til farten er 40.`,
    { f: kode(`m = 8312000
v = 60/3.6
s = 0
t = 0
dt = 0.1
while v > 40/3.6:
    R = 50200 + 149*v + 103*v**2
    a = -R/m
    v = v + a*dt
    s = s + v*dt
    t = t + dt
print(round(t/60, 1), "min", round(s/1000, 1), "km")`, `10.7 min 8.8 km`), t: "Toget ruller nesten ni kilometer på flat bane mens farten synker fra 60 til 40 km/h." },
    `Ni kilometer uten å bruke strøm. Til sammenligning mister en bil i 60 km/h så mye fart på noen hundre meter. Forskjellen er stålhjul på stålskinner. *Legg det bak øret.*

### Metoden baklengs

Har du *målt* posisjonen med jevne mellomrom, virker metoden den andre veien. Farten i hver bit er $\\frac{\\Delta s}{\\Delta t}$, og akselerasjonen er $\\frac{\\Delta v}{\\Delta t}$. Og har du målt farten, er strekningen summen av alle bitene $v \\cdot \\Delta t$. Det var det du gjorde med filmen av golfballen. Arealet under en graf er en sum av smale stolper, enten du teller ruter, bruker et regneark eller skriver en løkke.`,
    { feil: "Å stole på et svar fordi det har mange desimaler.", rett: "Python skriver gjerne ut 16 siffer. De fleste av dem betyr ingenting. Steglengden, modellen og tallene du matet inn, bestemmer hvor mange som er til å stole på." },
    { tenk: "I et program står linja «t = t + dt» ved et uhell utenfor løkka, etter at den er ferdig. Løkka begynner med «while t < 10:». Hva skjer?", svar: "Tida endrer seg aldri inne i løkka, så «t < 10» er sant for alltid. Programmet stopper ikke av seg selv. Det gir ingen feilmelding, for det gjør akkurat det du ba om." }
  ], oppg: [
    { grad: 2, sp: "Farten til en syklist som triller, følger modellen $a = -0{,}10 - 0{,}020v$ (i m/s²). Startfarten er 8,0 m/s. Regn ut farten og strekningen etter tre steg på 2,0 s for hånd.", svar: "$a = -0{,}26$: $v = 7{,}48$, $s = 14{,}96$\n$a = -0{,}2496$: $v = 6{,}98$, $s = 28{,}92$\n$a = -0{,}2396$: $v = 6{,}50$, $s = 41{,}9$\nEtter 6,0 s er farten 6,5 m/s og strekningen 42 m." },
    { grad: 3, sp: "Forklar hva dette programmet regner ut, og finn feilen. Hva skriver det ut slik det står?", f: kode(`v = 25
s = 0
dt = 0.01
a = -0.5 - 0.004*v**2
while v > 0:
    v = v + a*dt
    s = s + v*dt
print(round(s))`), svar: "Det skal regne ut hvor langt en bil triller fra 25 m/s til den stopper, når motstanden øker med farten. Linja med «a» står utenfor løkka, så akselerasjonen er −3,0 m/s² hele tida. Da blir svaret 104 m ($\\frac{25^2}{2 \\cdot 3{,}0}$).\nMed linja inne i løkka blir det 224 m, for bilen bremses mye mindre når farten er lav." },
    { grad: 4, sp: "En rakettmodell har massen 0,10 kg og en motor som gir 5,0 N i 1,2 s. Den går rett opp. Sett opp et program (på papir eller maskin) som finner høyden når motoren stopper, uten luftmotstand. Hvordan kan du kontrollere svaret uten datamaskin? Hva må endres om raketten blir lettere underveis fordi den brenner drivstoff?", svar: "Løkka: «F = 5 - m\\*9.81», «a = F/m», «v = v + a\\*dt», «s = s + v\\*dt», «t = t + dt», med «while t < 1.2:».\nKontroll: $a = \\frac{5{,}0 - 0{,}981}{0{,}10} = 40{,}2$ m/s² er konstant, så $s = \\frac{1}{2} \\cdot 40{,}2 \\cdot 1{,}2^2 = 29$ m.\nBlir den lettere, må massen regnes ut på nytt i hver runde, for eksempel «m = 0.10 - 0.010\\*t». Da øker akselerasjonen, og likningen fra kapittel 2 virker ikke lenger, men programmet gjør det." },
    { grad: 5, sp: "Endre programmet som lar toget rulle, slik at banen ikke er flat, men faller 2 promille. Hvor stor er tyngdekomponenten? Hva skjer med farten? Finn hvilken fart toget får til slutt, både ved å regne og ved å tenke på hva programmet gjør.", svar: "$G_\\parallel = 81{,}5\\text{ MN} \\cdot 0{,}002 = 163$ kN. Linja for akselerasjonen blir «a = (163000 - R)/m».\nMotstanden er 81 kN i 60 km/h, så summen er positiv, og toget øker farten.\nTil slutt er $R = 163$ kN: $50{,}2 + 0{,}149v + 0{,}103v^2 = 163$, som gir $v = 32{,}4$ m/s, altså 117 km/h. Programmet vil krype mot den farten og aldri gå over.\nEn bakke som ingen kan se, holder altså toget i gang alene. (Fartsgrensen gjør at føreren må bremse lenge før.)" }
  ] },
  { navn: "Fall med luftmotstand", ferd: ["fy1-luftmotstand"], antall: [1, 1, 1, 1, 1], inn: [
    `Slipp en golfball og en muffinsform av papir samtidig. Golfballen vinner stort. Legg så fem former inni hverandre og slipp dem ved siden av én. De fem kommer først. Galilei hadde altså rett når lufta ikke betyr noe, og folk flest har rett når den gjør det.

### En modell for lufta

En ting som beveger seg, må dytte unna lufta foran. Går den dobbelt så fort, treffer den dobbelt så mye luft hvert sekund, *og* hver bit luft får dobbelt så stor fart. Kraft er endring i bevegelsesmengde per tid (kapittel 4), så kraften blir fire ganger så stor:

$$L = kv^2$$

Tallet $k$ avhenger av hvor stor tingen er, hvilken form den har, og hvor tett lufta er. Enheten er kg/m. Modellen passer for baller, folk, biler og tog. For støv og små dråper som siger sakte, flyter lufta rolig rundt, og der er $L = kv$ en bedre modell. Alle modeller har et område de gjelder i.

### Grensefarten

Vi velger nedover som positiv retning. Newtons andre lov gir $mg - kv^2 = ma$, altså

$$a = g - \\frac{k}{m}v^2$$

Akselerasjonen er $g$ i det øyeblikket tingen slippes. Så blir den mindre og mindre.`,
    { f: fallpiler(), t: "Tre muffinsformer inni hverandre, til sammen 1,2 g. Tyngden er like stor hele tida. Luftmotstanden vokser til den er like stor." },
    `Når luftmotstanden er blitt lik tyngden, er summen av kreftene null, og farten endrer seg ikke mer. Den kalles **grensefarten**:

$$mg = kv_g^2 \\quad\\text{så}\\quad v_g = \\sqrt{\\frac{mg}{k}}$$

Her ser du hvorfor den tunge vinner: Med samme form og større masse er grensefarten høyere. Fire ganger så stor masse gir dobbelt så stor grensefart.`,
    { f: fallgraf(), t: "I starten følger de to kurvene hverandre, for i lav fart er luftmotstanden nesten ingenting. Etter et halvt sekund er formene så godt som i grensefart." },
    `### Finn k med muffinsformer

I kapittel 2 fikk du i oppgave å planlegge et fallforsøk med muffinsformer. Fartsgrafen flater ut, så stigningstallet kan *ikke* brukes til å finne $g$. Men utflatingen er gull verdt. Den gir $k$.

Legger du $n$ like former inni hverandre, er formen og $k$ de samme, men massen er $n$ ganger så stor. Da er $v_g^2 = \\frac{m_1 g}{k} \\cdot n$. Tegner du $v_g^2$ mot $n$, skal det bli en rett linje gjennom origo.`,
    { gjor: "Kan gjøres hjemme eller på skolen.\n\n**Utstyr:** fem store muffinsformer av papir, målebånd, telefon med film i 120 eller 240 bilder i sekundet, kjøkkenvekt.\n\n**Slik gjør du:**\n\n1. Vei alle formene samlet (én er for lett for vekta), og del på antallet.\n2. Merk av 1,00 m over gulvet på veggen. Slipp fra 2,00 m.\n3. Film rett fra siden, i høyde med merket. Tell bilder på den siste meteren.\n4. Gjør det med 1, 2, 3, 4 og 5 former, tre ganger hver.\n5. Regn ut $v = \\frac{1{,}00\\text{ m}}{t}$ og tegn $v^2$ mot $n$.\n\n**Risiko:** ingen. Stå på gulvet, ikke på en stol.\n\n**Feilkilder:** trekk fra vinduer, former som ikke er helt like, og at de tyngste ikke rekker å nå grensefarten på den første meteren.", navn: "Forsøk: grensefarten til en muffinsform" },
    { f: muffinrigg(), t: "Den første meteren er til for at farten skal bli konstant." },
    { tab: [["Antall $n$", "Tid (s)", "$v$ (m/s)", "$v^2$ (m²/s²)"], ["1", "0,87", "1,15", "1,32 ± 0,06"], ["2", "0,61", "1,64", "2,69 ± 0,18"], ["3", "0,51", "1,96", "3,84 ± 0,30"], ["4", "0,43", "2,33", "5,41 ± 0,50"], ["5", "0,39", "2,56", "6,57 ± 0,67"]], t: "Målinger laget for boka. Tida er usikker med 0,02 s, og det betyr mest når tida er kort." },
    { f: muffingraf(), t: "Den bratteste og den slakeste linja som passer, gir stigningstallet 1,32 ± 0,13 m²/s²." },
    { eks: "Hver form veier 0,40 g. Bruk stigningstallet 1,32 ± 0,13 m²/s² til å finne $k$.", navn: "Fra stigningstall til k", los: [
      "**Stigningstallet** er $\\frac{m_1 g}{k}$, så $k = \\frac{m_1 g}{1{,}32} = \\frac{0{,}00040 \\cdot 9{,}81}{1{,}32}\\text{ kg/m} = 0{,}0030\\text{ kg/m}$.",
      "**Usikkerheten:** 0,13 av 1,32 er 10 %, så $k = 0{,}0030 \\pm 0{,}0003$ kg/m.",
      "**Rimelig?** Linja går gjennom origo innenfor usikkerheten. Hadde $L = kv$ vært riktig, ville $v$ og ikke $v^2$ vært proporsjonal med $n$. Prøv: Fra én til fire former øker farten fra 1,15 til 2,33, altså til det dobbelte, ikke det firedobbelte. Modellen med $v^2$ består prøven."] },
    `### Hele fallet, med Euler

Nå har vi alt vi trenger for å regne ut hele bevegelsen. Vi tar tre former: $m = 0{,}0012$ kg og $k = 0{,}0030$ kg/m, så $a = 9{,}81 - 2{,}5v^2$. Med steg på 0,05 s blir de første linjene slik:`,
    { tab: [["$t$ (s)", "$a$ (m/s²)", "$v$ (m/s)", "$s$ (m)"], ["0", "", "0", "0"], ["0,05", "9,81", "0,49", "0,025"], ["0,10", "9,21", "0,95", "0,072"], ["0,15", "7,55", "1,33", "0,138"], ["0,20", "5,40", "1,60", "0,218"], ["0,25", "3,42", "1,77", "0,307"]], t: "Regn etter: I tredje steg er $a = 9{,}81 - 2{,}5 \\cdot 0{,}951^2 = 7{,}55$ m/s²." },
    { f: kode(`g = 9.81
m = 0.0012
k = 0.0030
v = 0
s = 0
t = 0
dt = 0.001
while s < 2.00:
    L = k*v**2
    a = (m*g - L)/m
    v = v + a*dt
    s = s + v*dt
    t = t + dt
print(round(t, 2), "s", round(v, 2), "m/s")`, `1.15 s 1.98 m/s`), t: "Bare to linjer er nye: luftmotstanden og summen av kreftene. Uten luft ville fallet tatt 0,64 s." },
    `### Når steget er for langt

Hva skjer om du velger lange steg for å bli fort ferdig? Med 0,10 s blir svaret litt feil. Med 0,30 s går det galt: Etter ett steg har programmet latt formen falle fritt i 0,30 s, og farten er 2,94 m/s. Det er langt over grensefarten. Da er luftmotstanden mye større enn tyngden, og neste steg gir så stor akselerasjon oppover at farten blir −0,61 m/s. Formen *stiger*, ifølge programmet.`,
    { f: steglengde(), t: "Blå kurve: steg på 0,01 s. Grønn: 0,10 s. Rød: 0,30 s. Programmet er det samme. Bare tallet for «dt» er endret." },
    { tab: [["Steg (s)", "$s$ etter 0,40 s (m)", "Feil (m)"], ["0,10", "0,664", "0,142"], ["0,05", "0,594", "0,071"], ["0,025", "0,558", "0,036"], ["0,01", "0,537", "0,014"], ["0,001", "0,524", "0,001"]], t: "Det riktige svaret er 0,523 m. Halveres steget, halveres feilen. Det er kjennetegnet på Eulers metode." },
    { feil: "«I grensefart er det ingen krefter på hopperen.»", rett: "Tyngden er der like fullt, og luftmotstanden er akkurat like stor den andre veien. *Summen* er null. Derfor er farten konstant." },
    { visste: "Katter som faller fra stor høyde, sprer beina ut til siden. Da øker $k$, og grensefarten synker til omtrent 100 km/h, halvparten av et menneskes. Lange fall ender likevel ofte med alvorlige skader. Sikre vinduene.", navn: "Kattens luftmotstand" }
  ], oppg: [
    { grad: 1, sp: "En fallskjermhopper med utstyr veier 90 kg og har $k = 0{,}30$ kg/m før skjermen åpnes. Finn grensefarten i m/s og km/h.", svar: "$v_g = \\sqrt{\\frac{90 \\cdot 9{,}81}{0{,}30}} = 54$ m/s, altså 195 km/h." },
    { grad: 3, sp: "Bruk tabellen for hånd til å regne ut to steg til (til $t = 0{,}35$ s). Hvor mange prosent av grensefarten er nådd?", svar: "$v = 1{,}769$: $a = 9{,}81 - 2{,}5 \\cdot 1{,}769^2 = 1{,}98$, $v = 1{,}87$, $s = 0{,}400$\n$a = 9{,}81 - 2{,}5 \\cdot 1{,}869^2 = 1{,}08$, $v = 1{,}92$, $s = 0{,}496$\n$\\frac{1{,}92}{1{,}98} = 97$ %." },
    { grad: 4, sp: "En regndråpe på 4 mm i diameter har grensefarten rundt 9 m/s. Hvor fort ville den truffet bakken fra 1500 m uten luftmotstand? Massen øker med diameteren i tredje, og $k$ med diameteren i andre. Vis hva det betyr for grensefarten til en dråpe som er 1 mm. Hvorfor stemmer det trolig dårlig for en tåkedråpe på 0,01 mm?", svar: "Uten luft: $\\sqrt{2 \\cdot 9{,}81 \\cdot 1500} = 172$ m/s, altså 620 km/h.\n$v_g = \\sqrt{\\frac{mg}{k}}$, og $\\frac{m}{k}$ er proporsjonal med diameteren. En firedel så stor diameter gir halve grensefarten: 4–5 m/s.\nEn tåkedråpe er så liten og langsom at lufta flyter rolig rundt den. Da er $L = kv$ en bedre modell. (Den faller med noen få millimeter i sekundet, langt mindre enn de 45 cm/s denne modellen gir.)" },
    { grad: 5, sp: "En hopper på 90 kg faller i 54 m/s, og skjermen åpnes. Med skjermen er $k = 29$ kg/m. Hvor stor er luftmotstanden i det øyeblikket modellen bytter fra $k = 0{,}30$ til $k = 29$? Hvor mange ganger tyngden er det? Hva sier svaret om modellen, og hvordan ville du endret programmet?", svar: "$L = 29 \\cdot 54^2 = 85$ kN, omtrent 96 ganger tyngden. Ingen overlever det, og ingen skjerm tåler det.\nModellen er gal akkurat der, fordi en skjerm ikke åpnes på et øyeblikk. Den brettes ut over noen sekunder, nettopp for å forlenge tida (impuls, kapittel 4).\nEn bedre modell lar $k$ øke jevnt over for eksempel 4 s: «k = 0.30 + 28.7\\*(t - t0)/4» så lenge $t$ er mellom $t_0$ og $t_0 + 4$." }
  ] },
  { navn: "Test deg selv", km: "KM5133 KM5136", inn: [
    `Numeriske metoder er ikke et eget tema i fysikken. De er et verktøy du kan ta fram når som helst i resten av boka: når noe kjøles ned, når en strøm endrer seg, eller når jorda varmes opp. Oppgavene her handler derfor like mye om å vurdere svar som om å regne dem ut.

### Tre slags feil

Når programmet og virkeligheten ikke er enige, er det bra å vite hvor du skal lete.`,
    { tab: [["Slags feil", "Kjennetegn", "Kontroll"], ["feil i koden", "galt også i enkle tilfeller", "prøv med konstant $a$"], ["for langt steg", "svaret endrer seg når $\\Delta t$ halveres", "halver igjen"], ["feil i modellen", "svaret er stabilt, men målingene er uenige", "hvilken kraft mangler?"]], t: "Rekkefølgen er viktig. Det er meningsløst å skylde på modellen før de to første er sjekket." },
    `Den siste typen er den interessante. Når koden er riktig og steget er lite nok, forteller avviket noe om *naturen*. Slik ble planeten Neptun funnet i 1846: Uranus fulgte ikke banen som var regnet ut, og feilen lå verken i regningen eller i loven, men i at en planet manglet i modellen.`,
    { eks: "En hopper på 90 kg hopper ut fra 3000 m og åpner skjermen etter 2000 m fall. Bruk $k = 0{,}30$ kg/m uten skjerm og 29 kg/m med. Et program gir grafen under. Les den, og kontroller tre av verdiene uten å programmere.", navn: "Kontroller en datamaskin", f: hopper(), los: [
      "**Starten:** Stigningstallet er bratt først og flater ut. De første sekundene skal farten øke med nesten 10 m/s hvert sekund, og det gjør den.",
      "**Første grensefart:** $\\sqrt{\\frac{90 \\cdot 9{,}81}{0{,}30}}\\text{ m/s} = 54\\text{ m/s}$. Stemmer med grafen.",
      "**Andre grensefart:** $\\sqrt{\\frac{90 \\cdot 9{,}81}{29}}\\text{ m/s} = 5{,}5\\text{ m/s}$. Stemmer.",
      "**Tida til skjermen åpnes:** Hadde hele fallet gått i 54 m/s, ville 2000 m tatt 37 s. Grafen sier 41 s. Litt mer er riktig, for det tar tid å få opp farten.",
      "**Det som ikke er troverdig:** Farten faller loddrett når skjermen åpnes. Det er modellen sin feil, ikke steglengden sin. Ekte skjermer åpnes over flere sekunder."] },
    `### Uten å programmere

Alt i dette kapitlet kan gjøres i et regneark. Skriv startverdiene i rad 2, og formlene for $a$, $v$, $s$ og $t$ i rad 3, der hver celle bruker tallene i raden over. Kopier rad 3 nedover så langt du trenger. Konstantene $m$, $k$, $g$ og $\\Delta t$ legger du i egne celler og låser med dollartegn, så du kan endre dem ett sted.

Regnearket er greit når du skal legge målinger ved siden av modellen. Programmet er greit når du trenger mange steg eller vil gjenta det samme med andre tall. Fysikken er den samme, og feilene er det også: Glemmer du at farten skal hentes fra raden *over*, får du galt svar uten feilmelding. Tegn derfor alltid grafen med det samme, og se om den ser fornuftig ut.

### To svar på samme spørsmål

*«Du har laget et program for et fall med luftmotstand. Hvordan vet du at svaret er riktig?»*`,
    { les: "Middels svar", tekst: "Jeg kjørte programmet, og det kom ingen feilmelding. Svaret ble 1,980865 m/s, så det er veldig nøyaktig. Jeg brukte et tidssteg på 0,001 s, og det er lite." },
    { les: "Godt svar", tekst: "Jeg gjorde tre ting. Først satte jeg $k = 0$, og da ga programmet det samme som $v = gt$, så koden regner riktig i et tilfelle jeg kan svaret på. Så halverte jeg tidssteget, og de tre første sifrene endret seg ikke. Til slutt sammenlignet jeg med noe utenfor programmet: Grensefarten skal være $\\sqrt{mg/k}$ = 1,98 m/s, og målingene mine ga 1,96 ± 0,08 m/s. Jeg oppgir svaret som 2,0 m/s, for $k$ er bare kjent med 10 % usikkerhet. Flere siffer i utskriften gjør ikke målingen bedre." },
    "Forskjellen er at det gode svaret kontrollerer mot noe *utenfor* programmet. Det skiller også mellom hvor mange siffer maskinen skriver, og hvor mange fysikken har råd til.",
    { les: "Togets regnskap, etter kapittel 5", tekst: `**Sikkert:** På flat bane ruller et lastet tog nesten 9 km mens farten synker fra 60 til 40 km/h. Bare 2 promille fall er nok til å holde det i gang.

**Nytt:** Det betyr noe *når* føreren slår av strømmen, ikke bare hvor fort toget går. To turer kan ha samme snittfart og likevel bruke strøm på helt ulike steder.

**Mangler:** Hva som skjer med energien i bremsene. Det er det neste kapitlet handler om.` }
  ], oppg: [
    { grad: 2, sp: "Et program skal regne ut fallet til en stein med luftmotstand. Hvilken av linjene er feil, og hva blir galt?", f: kode(`L = k*v**2
a = (m*g + L)/m
v = v + a*dt
s = s + v*dt
t = t + dt`), svar: "Linje 2. Nedover er positivt, så luftmotstanden skal trekkes fra: «(m\\*g - L)/m». Slik det står, øker akselerasjonen jo fortere steinen faller, og farten vokser uten grense." },
    { grad: 3, sp: "Luftmotstanden på en syklist er $L = 0{,}20v^2$ (i newton når $v$ er i m/s), og rullemotstanden er 4,0 N. Syklisten kan holde effekten 200 W.\na) Vis at farten på flat vei blir omtrent 9,3 m/s.\nb) Hvor mye effekt må til for å sykle 10 % fortere?\nc) Forklar hvorfor svaret i b er så mye mer enn 10 %.", svar: "a) $P = (0{,}20v^2 + 4{,}0)v$. For $v = 9{,}3$: $(17{,}3 + 4{,}0) \\cdot 9{,}3 = 198$ W. Stemmer.\nb) $v = 10{,}2$: $(20{,}8 + 4{,}0) \\cdot 10{,}2 = 253$ W, 28 % mer.\nc) Luftmotstanden øker med $v^2$, og effekten er kraft ganger fart, så den delen øker med $v^3$: $1{,}1^3 = 1{,}33$." },
    { grad: 4, sp: "En stein kastes rett opp i 30 m/s. Med luftmotstand: Hva peker luftmotstanden mot på vei opp, og på vei ned? Hvordan må linja for akselerasjonen skrives for at samme program skal virke begge veier, når oppover er positivt? Blir turen opp eller ned kortest i tid? Begrunn.", svar: "Luftmotstanden peker alltid mot farten: ned på vei opp, og opp på vei ned.\n«a = -g - k/m\\*v\\*abs(v)». Når $v$ er positiv, er leddet negativt, og når $v$ er negativ, blir det positivt.\nOpp er kortest. På vei opp drar begge kreftene samme vei, så akselerasjonen er større enn $g$. På vei ned er den mindre enn $g$. Høyden er den samme, og da tar den veien med minst akselerasjon lengst tid." },
    { grad: 5, sp: "Et tog kjører ned en 5,0 km lang bakke på 10 promille og så 10 km på flat bane. Fører A holder 50 km/h i hele bakken med bremsene og bruker motoren på flata for å holde 50. Fører B lar toget øke farten til 60 km/h i bakken, bremser bare så mye at det holdes der, og lar det så rulle på flata uten motor. Bruk tallene i dette kapitlet og kapittel 4 til å sammenligne hvor mye energi motoren må gi i de to tilfellene. Kommer B fram til enden av flata uten å bruke motoren?", svar: "A må dekke motstanden på flata: 72,2 kN over 10 km = $7{,}22 \\cdot 10^8$ J = 201 kWh.\nB går inn på flata med 60 km/h og ruller. Farten er 40 km/h etter 8,8 km, og toget kan rulle i 17,8 km før det stopper. Etter 10 km går det fortsatt i omtrent 37 km/h. Motoren gir null.\nPrisen er litt ujevn fart: B er raskere først og saktere til slutt. Bruker motoren mer senere for å få opp farten igjen, må det tas med. Energien for å gå fra 37 til 50 km/h er $223 \\cdot (1 - 0{,}55) \\approx 100$ kWh, fortsatt det halve av A." }
  ] }
  ],
  sam: ["Bevegelseslikningene krever konstant akselerasjon. Endrer kreftene seg, deler du tida i små steg.", "Eulers metode: regn ut $a$ av kreftene, så ny $v$, ny $s$ og ny $t$. Akselerasjonen må regnes ut på nytt i hver runde.", "Halver tidssteget for å se om det er lite nok. Kontroller også mot et tilfelle du kan svaret på.", "Luftmotstanden er omtrent $L = kv^2$. Dobbel fart gir fire ganger så stor motstand.", "Grensefarten er $v_g = \\sqrt{\\frac{mg}{k}}$. Da er summen av kreftene null.", "Er koden riktig og steget lite nok, forteller avvik fra målinger noe om modellen."],
  samf: samfig5() }
]];
}
