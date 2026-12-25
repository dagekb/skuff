/* Fysikk 2, kapittel 2. Tegnesakene kommer fra fysikk-2.js */
{
const { r, S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, KULL, MORK, HVIT, BRUN, NATT, P, C, E, R, G, TX, strek, pil, maalpil, fig, seri, terning, pkt, t3, diagram, stabel, krefter, KF, soyler, stolper, flytkort, blande, kode, rute4, samfig, rakettF, satF, folkF, kloden, kryssF, prikkF, buePil, vinkelF, logg } = BOKER["fysikk-2"].v;
/* ---------- Figurene i kapittel 2 ---------- */
const aapning2 = () => { const x = 250, y = 168, q = 134; return fig(640, 336, R(0, 0, 640, 336, "#101d33", 10, 0) + C(x, y, q, "none", 2.4, "#dbe6f2", 'stroke-dasharray="8 8"') + kloden(x, y, 78, { w: 1.4 }) + [60, 180, 290].map(g => { const a = g * Math.PI / 180, X = x + q * Math.cos(a), Y = y - q * Math.sin(a); return pil(X, Y, X - 62 * Math.sin(a), Y - 62 * Math.cos(a), "#ffb067", 4) + pil(X, Y, X - 48 * Math.cos(a), Y + 48 * Math.sin(a), "#ff8d7d", 4) + satF(X, Y, .9, 0); }).join("") + TX(424, 92, "fart: langs banen", { s: 20, a: "start", f: "#ffb067" }) + TX(424, 128, "akselerasjon:\nhvilken vei?", { s: 20, a: "start", f: "#ff8d7d" }) + TX(424, 206, "speedometeret ville\nstått stille", { s: 18, a: "start", f: "#dce6f0", v: 500 }), "En satellitt tegnet tre steder i en sirkelbane rundt jorda. Fartspilen peker langs banen. En kortere pil peker inn mot jorda", 600); };
const sirkelUtled = () => { const x = 170, y = 190, q = 150, a = [70, 105].map(g => g * Math.PI / 180), p = a.map(t => [x + q * Math.cos(t), y - q * Math.sin(t)]), L = 96, w = a.map(t => [L * Math.sin(t), L * Math.cos(t)]), X = 430, Y = 60, k = 1.75;
  return fig(640, 260, strek(`M${rd(x + q * Math.cos(.15))} ${rd(y - q * Math.sin(.15))}A${q} ${q} 0 0 0 ${rd(x + q * Math.cos(2.75))} ${rd(y - q * Math.sin(2.75))}`, GRA, 2.4) + p.map(z => strek(`M${x} ${y}L${rd(z[0])} ${rd(z[1])}`, GRA, 1.8, 'stroke-dasharray="6 6"')).join("") + pil(p[0][0], p[0][1], p[0][0] + w[0][0], p[0][1] + w[0][1], BLA, 4) + pil(p[1][0], p[1][1], p[1][0] + w[1][0] , p[1][1] + w[1][1], GRONN, 4) + p.map(z => C(z[0], z[1], 7, KULL)).join("") + C(x, y, 4, KULL) + vinkelF(x, y, 42, 70, 105, "φ", { d: 60 }) + TX(x + 48, y - 40, "r", { s: 20, i: true }) + TX(p[0][0] + w[0][0] + 8, p[0][1] + w[0][1] + 20, "v_2", { s: 21, i: true, f: BLA }) + TX(p[1][0] + 34, p[1][1] - 22, "v_1", { s: 21, i: true, f: GRONN })
    + pil(X, Y, X + w[1][0] * k, Y + w[1][1] * k, GRONN, 4) + pil(X, Y, X + w[0][0] * k, Y + w[0][1] * k, BLA, 4) + pil(X + w[1][0] * k, Y + w[1][1] * k, X + w[0][0] * k + 2, Y + w[0][1] * k - 4, ROD, 4) + vinkelF(X, Y, 52, -20, 15, "φ", { d: 72 }) + TX(X + 64, Y - 32, "v_1", { s: 21, i: true, f: GRONN }) + TX(X + 84, Y + 62, "v_2", { s: 21, i: true, f: BLA }) + TX(X + w[0][0] * k + 14, Y + 20, "Δv", { s: 22, i: true, f: ROD, a: "start" }) + TX(X + 80, 190, "samme vinkel φ:\nsamme fasong på trekantene", { s: 18, v: 500 }), "Til venstre to posisjoner på en sirkel med vinkelen φ mellom radiene, og fartspilene v1 og v2 langs tangenten. Til høyre er de to pilene tegnet fra samme punkt, med samme vinkel φ mellom seg og Δv mellom spissene"); };
const slippKule = () => { const sp = (x, t, u) => G(x, 0, 1, C(80, 110, 62, "none", 2, GRA, 'stroke-dasharray="6 6"') + C(80, 110, 4, KULL) + strek("M80 110V48", "#a3722b", 2) + u + C(80, 48, 9, "#c95f4a") + TX(80, 208, t, { s: 20, v: 700 })); return fig(600, 216, sp(20, "A", strek("M80 48C120 48 150 24 160 2", BLA, 3) + pil(156, 14, 162, 0, BLA, 3)) + sp(220, "B", pil(80, 48, 176, 48, BLA, 3.4)) + sp(420, "C", pil(80, 48, 80, -4, BLA, 3.4)), "Tre forslag til veien ei kule tar når snora ryker øverst i sirkelen. A: en bue utover. B: rett fram langs tangenten. C: rett ut fra sentrum"); };
const koniskF = () => { const x = 200, y = 20, a = 32 * Math.PI / 180, L = 230, X = x + L * Math.sin(a), Y = y + L * Math.cos(a), g = 96, sn = g / Math.cos(a); return fig(560, 330, strek(`M${x - 60} ${y - 6}H${x + 60}`, S, 5) + strek(`M${x} ${y}V${rd(Y)}`, GRA, 1.8, 'stroke-dasharray="6 6"') + E(x, Y, X - x, 26, "none", 2, GRA, 'stroke-dasharray="7 7"') + strek(`M${x} ${y}L${rd(X)} ${rd(Y)}`, "#a3722b", 2.6) + vinkelF(x, y, 60, -90, -90 + 32, "α", { d: 80 }) + pil(X, Y, X, Y + g, BLA, 4.4) + pil(X, Y, X - sn * Math.sin(a), Y - g, KF.S, 5) + pil(X, Y, X - sn * Math.sin(a), Y, ROD, 4.4) + C(X, Y, 11, "#c95f4a") + TX(X + 14, Y + 70, "G", { s: 22, i: true, f: BLA, a: "start" }) + TX(X - 24, Y - 84, "S", { s: 22, i: true, f: KF.S, a: "start" }) + TX(X - 74, Y + 6, "ΣF", { s: 20, i: true, f: ROD, a: "end", halo: "#fff" }) + TX(390, 70, "S har to jobber:", { s: 19, a: "start" }) + TX(390, 100, "S cos α holder\nmot tyngden", { s: 18, a: "start", v: 500 }) + TX(390, 152, "S sin α svinger\nkula", { s: 18, a: "start", v: 500 }), "Ei kule i snor går i vannrett sirkel. Tyngden peker rett ned og snordraget skrått opp langs snora. Summen peker vannrett inn mot sentrum"); };
/* Bil sett bakfra, bunnen midt i (0, 0) */
const bilBak = (x, y, s, v) => G(x, y, s, R(-42, -13, 14, 15, "#22262c", 3, 0) + R(28, -13, 14, 15, "#22262c", 3, 0) + P("M-46 -14V-36Q-44 -44 -36 -46L-28 -68Q-26 -72 -20 -72H20Q26 -72 28 -68L36 -46Q44 -44 46 -36V-14Q46 -8 40 -8H-40Q-46 -8 -46 -14Z", "#6e93bd", 2) + P("M-26 -47L-20 -65H20L26 -47Z", "#dbe8f3", 1.6) + R(-42, -36, 14, 8, "#c4402f", 2, 1) + R(28, -36, 14, 8, "#c4402f", 2, 1), v);
const svingF = () => { const flat = G(0, 0, 1, strek("M10 220H290", S, 3) + bilBak(150, 218, 1.05, 0) + pil(150, 180, 150, 268, BLA, 4.4) + pil(150, 180, 150, 92, GRONN, 4.4) + pil(150, 214, 62, 214, ROD, 4.4) + TX(160, 262, "G", { s: 21, i: true, f: BLA, a: "start" }) + TX(160, 108, "N", { s: 21, i: true, f: GRONN, a: "start" }) + TX(66, 200, "R", { s: 21, i: true, f: ROD, a: "end" }) + TX(150, 30, "flat sving", { s: 19, v: 700 }) + TX(150, 54, "friksjonen svinger bilen", { s: 18, v: 500 }));
  const a = 22 * Math.PI / 180, cx = 160, cy = 196, g = 88, n = g / Math.cos(a); const dos = G(330, 0, 1, P(`M20 262H300V${rd(262 - 280 * Math.tan(a))}Z`, "#d9dfe6", 2.4) + bilBak(cx, cy + 8, 1.05, -22) + pil(cx - 14, cy - 28, cx - 14, cy - 28 + g, BLA, 4.4) + pil(cx - 14, cy - 28, cx - 14 - n * Math.sin(a), cy - 28 - g, GRONN, 4.4) + pil(cx - 14, cy - 28, cx - 14 - n * Math.sin(a) , cy - 28, ORANSJE, 4) + vinkelF(20, 262, 62, 0, 22, "α", { d: 80 }) + TX(cx - 4, cy + 56, "G", { s: 21, i: true, f: BLA, a: "start", halo: "#d9dfe6" }) + TX(cx - 38, cy - 104, "N", { s: 21, i: true, f: GRONN, a: "start" }) + TX(cx - 62, cy - 24, "ΣF", { s: 20, i: true, f: ORANSJE, a: "end" }) + TX(160, 30, "dossert sving", { s: 19, v: 700 }) + TX(160, 54, "veien svinger bilen", { s: 18, v: 500 }));
  return fig(640, 276, flat + dos, "To biler sett bakfra, begge svinger mot venstre. I den flate svingen er normalkraften like stor som tyngden, og friksjonen peker innover. I den dosserte svingen er normalkraften skrå, og summen av normalkraft og tyngde peker vannrett innover"); };
const loopF = () => { const x = 200, y = 160, q = 124; return fig(620, 330, C(x, y, q, "none", 5, "#6a737d") + strek(`M10 ${y + q}H400`, "#6a737d", 5) + G(x, y - q + 5, 1, R(-19, 0, 38, 20, "#c95f4a", 5, 2)) + G(x, y + q - 5, 1, R(-19, -20, 38, 20, "#c95f4a", 5, 2)) + pil(x - 7, y - q + 14, x - 7, y - q + 56, BLA, 4.4) + pil(x + 9, y - q + 14, x + 9, y - q + 56, GRONN, 4.4) + TX(x - 16, y - q + 56, "G", { s: 20, i: true, f: BLA, a: "end" }) + TX(x + 20, y - q + 56, "N", { s: 20, i: true, f: GRONN, a: "start" }) + pil(x - 7, y + q - 16, x - 7, y + q + 26, BLA, 4.4) + pil(x + 9, y + q - 16, x + 9, y + q - 156, GRONN, 4.4) + TX(x - 16, y + q + 28, "G", { s: 20, i: true, f: BLA, a: "end" }) + TX(x + 22, y + 26, "N", { s: 20, i: true, f: GRONN, a: "start" }) + TX(360, 26, "toppen: begge peker\nmot sentrum", { s: 18, a: "start" }).replace(/x="360"/g, 'x="344"') + TX(344, 76, "mg + N = mv²/r", { s: 20, a: "start", f: ROD }) + TX(344, 190, "bunnen: bare N peker\nmot sentrum", { s: 18, a: "start" }) + TX(344, 240, "N − mg = mv²/r", { s: 20, a: "start", f: ROD }), "En sirkelformet loop med ei vogn på toppen og ei i bunnen. På toppen peker både tyngden og normalkraften nedover mot sentrum. I bunnen peker tyngden ned og en mye lengre normalkraft opp"); };
const huskeF = () => { const x = 170, y = 24, L = 230; const p = g => [x + L * Math.sin(g * Math.PI / 180), y + L * Math.cos(g * Math.PI / 180)]; const a = p(50), b = p(0), k = .19; return fig(600, 420, strek(`M${x - 70} ${y - 6}H${x + 70}`, S, 5) + strek(`M${rd(p(-50)[0])} ${rd(p(-50)[1])}A${L} ${L} 0 0 0 ${rd(a[0])} ${rd(a[1])}`, GRA, 2, 'stroke-dasharray="7 7"') + strek(`M${x} ${y}L${rd(a[0])} ${rd(a[1])}M${x} ${y}V${rd(b[1])}`, "#a3722b", 2.4) + [a, b].map(z => C(z[0], z[1], 11, "#6e93bd")).join("") + pil(a[0], a[1], a[0], a[1] + 275 * k * 2, BLA, 4) + pil(a[0], a[1], a[0] - 177 * k * 2 * Math.sin(50 * Math.PI / 180), a[1] - 177 * k * 2 * Math.cos(50 * Math.PI / 180), KF.S, 4) + pil(b[0] + 5, b[1], b[0] + 5, b[1] + 275 * k * 2, BLA, 4) + pil(b[0] + 5, b[1], b[0] + 5, b[1] - 471 * k * 2, KF.S, 4) + vinkelF(x, y, 60, -90, -40, "50°", { d: 84 }) + TX(a[0] + 12, a[1] + 100, "G", { s: 20, i: true, f: BLA, a: "start" }) + TX(a[0] - 4, a[1] - 40, "S", { s: 20, i: true, f: KF.S, a: "start" }) + TX(b[0] + 18, b[1] + 100, "G", { s: 20, i: true, f: BLA, a: "start" }) + TX(b[0] - 10, b[1] - 110, "S", { s: 20, i: true, f: KF.S, a: "end" }) + TX(400, 60, "ytterst: v = 0,\nS mindre enn G", { s: 18, a: "start", v: 500 }) + TX(400, 330, "nederst: størst fart,\nS større enn G", { s: 18, a: "start", v: 500 }), "Ei huske i ytterstilling, 50 grader ut, og nederst. Ytterst er snordraget kortere enn tyngden. Nederst er snordraget nesten dobbelt så langt som tyngden", 480); };
const samfig2 = () => samfig([
  { t: "Sirkel med jevn fart", f: "#e7eff7", u: C(84, 100, 56, "none", 2.2, GRA) + pil(84, 44, 148, 44, ORANSJE, 4) + pil(84, 44, 84, 88, ROD, 4) + C(84, 44, 7, KULL) + TX(170, 82, "a = v²/r", { s: 21, a: "start", f: ROD }) + TX(170, 114, "= 4π²r/T²", { s: 21, a: "start", f: ROD }) + TX(170, 146, "mot sentrum", { s: 18, a: "start", v: 500 }) },
  { t: "Hva svinger?", f: "#e7eff7", u: TX(16, 64, "friksjon, snordrag, tyngde,\nnormalkraft, magnetkraft …", { s: 18, a: "start", v: 500 }) + TX(16, 126, "Summen innover er mv²/r.", { s: 18, a: "start" }) },
  { t: "Dossert, uten friksjon", f: "#fbf0d8", u: P("M20 150H150V98Z", "#d9dfe6", 2) + vinkelF(20, 150, 44, 0, 22, "α", { d: 62 }) + TX(170, 104, "tan α = v²/(rg)", { s: 20, a: "start", f: ROD }).replace('x="170"', 'x="164"') },
  { t: "Loop", f: "#fbf0d8", u: C(74, 100, 52, "none", 4, "#6a737d") + pil(74, 54, 74, 90, BLA, 4) + TX(148, 70, "toppen: N = 0 gir", { s: 18, a: "start", v: 500 }) + TX(148, 98, "v² = gr", { s: 20, a: "start", f: ROD }) + TX(148, 132, "start: 2,5 r", { s: 18, a: "start" }) }
], "Fire ruter: akselerasjonen i en sirkel, kreftene som kan svinge noe, dossert sving uten friksjon og loopen");
BOKER["fysikk-2"].mer = [...(BOKER["fysikk-2"].mer || []), () => [
{ navn: "Sirkelbevegelse", f: aapning2(),
  laer: ["forklare hvorfor noe som går i sirkel, akselererer selv om banefarten er konstant", "regne med sentripetalakselerasjon, omløpstid og frekvens", "finne hvilken kraft som svinger en gjenstand", "regne på flate og dosserte svinger, bakketopper og looper", "forklare hva som er galt med «sentrifugalkraften»"],
  inn: [
    r`FramSat-1 bruker 95,8 minutter på en runde, 6936 kilometer fra jordas sentrum. Farten ligger nesten fast på 7,58 km/s, døgnet rundt. Det høres ut som en kjedelig bevegelse. Ingen gass, ingen brems, ingen forandring.

Men en satellitt som gikk rett fram, ville vært ute av solsystemet for lengst. Den svinger. Den svinger hele tida, like mye hvert sekund, og etter 48 minutter går den den motsatte veien av det den gjorde.

I kapittel 1 så vi at en sving er en akselerasjon. Da må det være en kraft. Nøyaktig hvor stor er den, og hvilken vei peker den? Når vi kan svare på det for en satellitt, kan vi svare for en bil i en sving, en vaskemaskin og ei vogn som er opp ned. Det er samme formel.`
  ],
  del: [
  { navn: "Rundt og rundt", ferd: ["fy2-sirkel"], km: "KM5124", antall: [1, 1, 1, 1, 1], inn: [
    r`Noe som går i sirkel med konstant banefart, har en fartsvektor som er like lang hele tida, men som alltid skifter retning. Fartsvektoren peker langs **tangenten** til sirkelen. Radien står vinkelrett på den.

### Akselerasjonen

Se på to øyeblikk like etter hverandre. Mellom dem har tingen dreid en vinkel $\varphi$. Da har fartsvektoren også dreid $\varphi$, for den står alltid vinkelrett på radien.`,
    { f: sirkelUtled(), t: "Trekanten med to radier og trekanten med to fartspiler er formlike. Begge er likebeinte med samme toppvinkel." },
    r`I formlike trekanter er forholdet mellom sidene likt. Grunnlinja i den første trekanten er omtrent buen som tingen har gått, $v \cdot \Delta t$, og jo kortere tid, jo riktigere er det:

$$\frac{\Delta v}{v} = \frac{v \cdot \Delta t}{r} \quad\Rightarrow\quad \frac{\Delta v}{\Delta t} = \frac{v^2}{r}$$

Når $\varphi$ er liten, står $\Delta\vec{v}$ nesten vinkelrett på $\vec{v}$. Den peker altså *inn mot sentrum*. Det gjelder på hvert sted i sirkelen.`,
    { regel: r`I en sirkel med radius $r$ og konstant banefart $v$ er akselerasjonen alltid rettet mot sentrum og har størrelsen

$$a = \frac{v^2}{r}$$

En runde er $2\pi r$ og tar **omløpstida** $T$, så $v = \frac{2\pi r}{T}$ og

$$a = \frac{4\pi^2 r}{T^2}$$

**Frekvensen** $f = \frac{1}{T}$ er antall runder per sekund.`, navn: "Sentripetalakselerasjon" },
    r`Ordet *sentripetal* er latin og betyr «som søker mot sentrum».

De to formlene ser ut til å si hver sin ting om radien. I den første står $r$ under brøkstreken, i den andre over. Begge er riktige. Det kommer an på hva som holdes fast. To biler med *samme fart* har størst akselerasjon i den krappeste svingen. To barn på samme karusell har *samme omløpstid*, og da har den som sitter ytterst, størst akselerasjon.`,
    { eks: r`FramSat-1 går i en bane med radius 6936 km (regnet fra jordas sentrum) og bruker 95,8 minutter per runde. Finn banefarten og akselerasjonen.`, navn: "FramSat-1 svinger", los: [
      r`**Tida i sekunder:** $T = 95,8 \cdot 60\text{ s} = 5748\text{ s}$.`,
      r`**Banefarten:** $v = \frac{2\pi r}{T} = \frac{2\pi \cdot 6,936 \cdot 10^6\text{ m}}{5748\text{ s}} = 7,58 \cdot 10^3\text{ m/s}$.`,
      r`**Akselerasjonen:** $a = \frac{v^2}{r} = \frac{(7,58 \cdot 10^3)^2}{6,936 \cdot 10^6}\text{ m/s}^2 = 8,28\text{ m/s}^2$.`,
      r`**Retningen:** mot sentrum, altså mot jorda. Alltid.`,
      r`**Rimelig?** 8,28 m/s² er 84 % av $g$. Det er mistenkelig likt en tyngdeakselerasjon, men litt for lite. Vi skriver det i loggen og går videre.`] },
    r`### Hva er det som svinger den?

Newtons andre lov gjelder som før: $\Sigma \vec{F} = m\vec{a}$. Peker akselerasjonen mot sentrum, må summen av kreftene gjøre det også:

$$\Sigma F = \frac{mv^2}{r}$$

Den summen kalles ofte **sentripetalkraften**. Det er et uheldig navn, for det høres ut som en ny kraft på lista. Det er den ikke. Det er et navn på en *jobb*, og jobben gjøres av krefter du kjenner fra før.`,
    { tab: [["Hva går i sirkel?", "Hvem gjør jobben?"], ["slegge på vei rundt kasteren", "snordraget i wiren"], ["bil i flat sving", "friksjonen fra veien"], ["klær i en vaskemaskin", "normalkraften fra trommelen"], ["satellitt", "kommer i kapittel 3"], ["elektron i magnetfelt", "kommer i kapittel 5"]], t: "Samme jobb, ulike krefter." },
    { feil: r`Mange tror at det finnes en sentrifugalkraft som drar deg utover i en sving, og tegner den på figuren.`, rett: r`Sett fra veien finnes den ikke. Du fortsetter rett fram mens bilen svinger inn under deg, til døra tar deg igjen og dytter deg *innover*. Den eneste vannrette kraften på deg peker mot sentrum.` },
    r`Hvorfor føles det da så tydelig? Fordi du bruker bilen som referanse, og bilen akselererer. I et system som akselererer, ser frie ting ut til å bli dyttet av krefter uten avsender. Det problemet blir hovedsaken i kapittel 7. I denne boka tegner vi kreftene sett fra bakken.`,
    { tenk: r`Ei kule går i vannrett sirkel i ei snor. Snora ryker når kula er øverst på figuren, på vei mot høyre. Hvilken vei går den, sett ovenfra?`, svar: r`B, rett fram langs tangenten. Når snora er borte, er det ingen kraft innover, og da beholder kula fartsvektoren den hadde. A ville krevd en kraft som svinger den utover. C ville krevd at farten mot høyre forsvant.` },
    { f: slippKule(), t: "Tre forslag. Bare ett av dem følger Newtons første lov." },
    { eks: r`Forskningsraketter spinner rundt sin egen akse for å holde retningen. En rakett med radius 18 cm gjør 3,5 runder i sekundet. a) Finn akselerasjonen til et instrument helt ute ved skallet. b) Et lite måleapparat slippes fra kanten. Hvor fort fjerner det seg?`, navn: "Raketten som spinner", los: [
      r`**a)** $T = \frac{1}{3,5}\text{ s} = 0,286\text{ s}$ og $a = \frac{4\pi^2 r}{T^2} = 4\pi^2 r f^2 = 4\pi^2 \cdot 0,18 \cdot 3,5^2\text{ m/s}^2 = 87\text{ m/s}^2$. Det er nesten 9 ganger $g$, og instrumentet må være skrudd fast deretter.`,
      r`**b)** Når festet løsner, fortsetter apparatet langs tangenten med banefarten $v = 2\pi r f = 2\pi \cdot 0,18 \cdot 3,5\text{ m/s} = 4,0\text{ m/s}$, målt fra raketten.`,
      r`**Hva brukes det til?** Raketten kan slippe flere små målere uten motorer og fjærer. Etter ett minutt er de 240 meter unna, på hver sin side. Da kan de måle hva som skjer flere steder i nordlyset *samtidig*.`] },
    r`### Arbeid og energi

Kraften mot sentrum står vinkelrett på farten. Da gjør den ikke arbeid ($W = Fs\cos 90° = 0$), og den kinetiske energien er uendret. Derfor kan en satellitt gå rundt i årevis uten drivstoff. Å svinge koster kraft, men ikke energi.

Endrer banefarten seg i tillegg, har akselerasjonen også en komponent *langs* banen. Summen av kreftene peker da ikke mot sentrum. Komponenten inn mot sentrum er likevel $\frac{mv^2}{r}$, med farten i det øyeblikket. Det får vi bruk for i looper og husker.

### Kule i snor: en kraft med to jobber`,
    { f: koniskF(), t: "Summen av tyngden og snordraget må peke vannrett inn mot sentrum, for kula verken stiger eller synker." },
    { eks: r`Ei kule på 0,20 kg henger i ei 0,80 m lang snor og svinges i en vannrett sirkel, så snora danner vinkelen 25° med loddrett. Finn banefarten, omløpstida og snordraget.`, navn: "Kula i snora", los: [
      r`**Loddrett** er det ingen akselerasjon: $S\cos\alpha = mg$, så $S = \frac{0,20 \cdot 9,81}{\cos 25°}\text{ N} = 2,2\text{ N}$.`,
      r`**Vannrett** inn mot sentrum: $S\sin\alpha = \frac{mv^2}{r}$. Del den nederste likningen på den øverste, så forsvinner både $S$ og $m$: $\tan\alpha = \frac{v^2}{rg}$.`,
      r`**Radien** er *ikke* snorlengden: $r = L\sin\alpha = 0,80 \cdot \sin 25°\text{ m} = 0,338\text{ m}$.`,
      r`**Farten:** $v = \sqrt{rg\tan\alpha} = \sqrt{0,338 \cdot 9,81 \cdot 0,466}\text{ m/s} = 1,24\text{ m/s}$.`,
      r`**Omløpstida:** $T = \frac{2\pi r}{v} = \frac{2\pi \cdot 0,338}{1,24}\text{ s} = 1,7\text{ s}$.`,
      r`**Rimelig?** Snordraget er litt større enn tyngden (1,96 N), som det må være når snora henger skrått. Massen spiller ingen rolle for farten.`] },
    { gjor: r`**Mål:** Undersøk om kula i snora følger teorien. Setter du sammen formlene over, får du $T = 2\pi\sqrt{\frac{h}{g}}$, der $h = L\cos\alpha$ er høyden fra kula opp til festet.

**Utstyr:** snor, liten myk ball, målebånd, stoppeklokke. En medelev som måler høyden.

**Slik:** Hold festet i ro mot en dørkarm. Sving ballen i en jevn sirkel. Mål $h$ og tida for ti runder. Gjør det for fem ulike høyder.

**Risiko:** Hold god plass rundt, og bruk en ball som ikke gjør vondt.

**Bearbeiding:** Tegn $T^2$ mot $h$. Stigningstallet skal være $\frac{4\pi^2}{g} = 4,02\text{ s}^2\text{/m}$. Hvilken måling gir størst usikkerhet, $h$ eller $T$?`, navn: "Forsøk: kule i snor (hjemme eller på skolen)" }
  ], oppg: [
    { grad: 2, sp: r`En vaskemaskin sentrifugerer med 1400 runder per minutt. Trommelen har radius 25 cm. Finn akselerasjonen til tøyet, også i antall $g$. Hvilken kraft svinger tøyet, og hvorfor går vannet ut gjennom hullene?`, svar: r`$f = \frac{1400}{60} = 23,3$ Hz. $a = 4\pi^2 \cdot 0,25 \cdot 23,3^2 = 5,4 \cdot 10^3$ m/s², omtrent $550g$. Normalkraften fra trommelen svinger tøyet. Der det er hull, er det ingenting som dytter vannet innover, så det fortsetter rett fram, langs tangenten.` },
    { grad: 3, sp: r`En mynt ligger 12 cm fra aksen på en platespiller. Friksjonstallet er 0,30. Hvor mange runder i minuttet kan plata gjøre før mynten sklir? Hva om det ligger to mynter oppå hverandre?`, svar: r`Friksjonen er høyst $\mu mg = 4\pi^2 mrf^2$, så $f = \sqrt{\frac{0,30 \cdot 9,81}{4\pi^2 \cdot 0,12}} = 0,79$ Hz, altså 47 runder i minuttet. Massen forkortes, så to mynter gir samme svar.` },
    { grad: 4, sp: r`Jorda roterer. Regn ut sentripetalakselerasjonen til en person ved ekvator ($r = 6378$ km) når ett omløp tar 86 164 s. Vis at ei badevekt som viser kraft, vil vise 0,35 % for lite der. Hvor kort måtte døgnet vært for at vekta skulle vise null?`, svar: r`$a = \frac{4\pi^2 \cdot 6,378 \cdot 10^6}{86\,164^2} = 0,0339$ m/s². Mot sentrum: $mg - N = ma$, så $N = m(g - a)$. $\frac{0,0339}{9,81} = 0,35\,\%$.
$N = 0$ når $a = g$: $T = 2\pi\sqrt{\frac{r}{g}} = 2\pi\sqrt{\frac{6,378 \cdot 10^6}{9,81}} = 5,07 \cdot 10^3$ s, altså 84 minutter. Det tallet dukker opp igjen i kapittel 3.` },
    { grad: 5, sp: r`En kloss med massen $m$ ligger på et glatt bord. Snora fra klossen går gjennom et hull i bordet og ned til et lodd med massen $M$, som henger i ro. Klossen går i sirkel med radius $r$. Finn omløpstida uttrykt ved $m$, $M$, $r$ og $g$. Beskriv hva som skjer hvis noen dytter forsiktig på klossen så den får høyere fart.`, svar: r`Loddet i ro: $S = Mg$. Klossen: $S = \frac{4\pi^2 mr}{T^2}$. Da er $T = 2\pi\sqrt{\frac{mr}{Mg}}$.
Øker farten, er $Mg$ for lite til å holde klossen i samme sirkel. Den går ut i en større bane og drar loddet oppover, til kinetisk energi er blitt til potensiell energi. Deretter snur det. Klossen går i en bane som veksler mellom å være nær og langt unna, som en planet.` }
  ] },
  { navn: "Svinger, bakketopper og looper", ferd: ["fy2-sving"], km: "KM5124", antall: [1, 1, 1, 1, 1], inn: [
    r`Oppskriften er alltid den samme:

1. Tegn de *virkelige* kreftene på gjenstanden.
2. Finn sentrum i sirkelen. Velg positiv retning dit.
3. Sett summen av kreftene mot sentrum lik $\frac{mv^2}{r}$.
4. Er det ingen akselerasjon på tvers av det, er summen der null.

### Flat sving

I en flat sving er det bare friksjonen som peker innover. Den kan høyst være $\mu N = \mu mg$, der $\mu$ er friksjonstallet mellom dekk og vei. Grensen er

$$\mu mg = \frac{mv^2}{r} \quad\Rightarrow\quad v = \sqrt{\mu gr}$$

Massen faller bort. En lastebil og en småbil har samme grense hvis dekkene er like gode.`,
    { tab: [["Føre", "$\\mu$", "Største fart, $r = 80$ m"], ["tørr asfalt", "0,80", "90 km/h"], ["våt asfalt", "0,50", "71 km/h"], ["is", "0,15", "39 km/h"]], t: "Typiske friksjonstall for gode dekk. Tallene varierer mye." },
    r`Se på siste linje. Fra tørt til is er friksjonen mer enn fem ganger så liten, men farten bare litt mer enn halvert, på grunn av rota. Mange opplever det motsatte: Farten som var trygg i går, er ikke i nærheten av trygg i dag.

### Dossert sving

Heller veien innover, er svingen **dossert**. Da peker normalkraften litt inn mot sentrum, og den kan ta over jobben til friksjonen.`,
    { f: svingF(), t: r`Til høyre er normalkraften større enn tyngden: Den må både bære bilen og svinge den.` },
    r`Ved én bestemt fart trengs det ingen friksjon i det hele tatt. Bilen flytter seg vannrett, så akselerasjonen er vannrett. Derfor deler vi $\vec{N}$ i en loddrett og en vannrett del, *ikke* langs veien slik vi gjorde på skråplanet:

$$N\cos\alpha = mg \qquad N\sin\alpha = \frac{mv^2}{r}$$

Del den siste på den første:

$$\tan\alpha = \frac{v^2}{rg}$$

Det er samme formel som for kula i snora. Der var det snordraget som sto skrått, her er det normalkraften. Regnestykket merker ikke forskjell.`,
    { eks: r`I en innendørs sykkelbane heller svingene 42°, og radien er 25 m. Hvilken fart gjør at syklisten ikke trenger friksjon på tvers av banen?`, navn: "Sykkelbanen", los: [
      r`**Formelen:** $v = \sqrt{rg\tan\alpha}$.`,
      r`**Tall:** $v = \sqrt{25 \cdot 9,81 \cdot \tan 42°}\text{ m/s} = 14,9\text{ m/s} = 53\text{ km/h}$.`,
      r`**Normalkraften:** $N = \frac{mg}{\cos 42°} = 1,35mg$. Syklisten føler seg 35 % tyngre i svingen.`,
      r`**Rimelig?** Det er omtrent farten gode banesyklister holder. Går de saktere, må friksjonen holde dem *oppe* i banen, og den peker da utover og oppover langs flata. Ved svært lav fart sklir de ned.`] },
    { feil: r`Mange tror at normalkraften alltid er $mg\cos\alpha$ på en skrå vei.`, rett: r`Det gjelder når bilen kjører rett opp eller ned bakken, for da er det ingen akselerasjon vinkelrett på veien. I en dossert sving er $N = \frac{mg}{\cos\alpha}$, altså *større* enn $mg$. Formler hører til situasjoner. Tegn kreftene på nytt hver gang.` },
    r`### Over en bakketopp

På toppen av en rund bakke er sentrum *under* bilen. Tyngden peker mot sentrum, normalkraften bort fra det:

$$mg - N = \frac{mv^2}{r}$$

Jo fortere bilen går, jo mindre blir $N$. Når $v = \sqrt{gr}$, er $N = 0$. Da har veien sluttet å bære bilen, og den tar av. Med $r = 60$ m skjer det ved 87 km/h. Lenge før det har du mistet det meste av friksjonen, både til å svinge og til å bremse med.

### Loop`,
    { f: loopF(), t: "Pilene er tegnet i riktig forhold til hverandre for eksempelet under." },
    { eks: r`Ei vogn på 500 kg starter fra ro 24 m over bakken og ruller uten friksjon gjennom en loop med radius 8,0 m. a) Finn normalkraften på toppen. b) Finn normalkraften i bunnen. c) Hvor høyt må vogna minst starte?`, navn: "Vogna i loopen", los: [
      r`**a) Farten på toppen**, 16 m over bakken, fra energibevaring: $v^2 = 2g(24 - 16) = 157\text{ m}^2\text{/s}^2$.

Mot sentrum: $mg + N = \frac{mv^2}{r}$, så $N = 500 \cdot \left(\frac{157}{8,0} - 9,81\right)\text{ N} = 4,9\text{ kN}$.`,
      r`**b) I bunnen** er $v^2 = 2g \cdot 24 = 471\text{ m}^2\text{/s}^2$, og $N - mg = \frac{mv^2}{r}$ gir $N = 500 \cdot \left(\frac{471}{8,0} + 9,81\right)\text{ N} = 34\text{ kN}$.`,
      r`**c) Grensen** er når tyngden alene klarer jobben på toppen, $N = 0$: $mg = \frac{mv^2}{r}$, så $v^2 = gr$. Energi: $gh = g \cdot 2r + \frac{1}{2}gr$, altså $h = 2,5r = 20\text{ m}$.`,
      r`**Rimelig?** På toppen er $N$ like stor som tyngden. Passasjerene sitter i setet med vanlig tyngde, men opp ned. I bunnen er $N = 7mg$, og det er for mye for de fleste. Derfor er ekte looper ikke sirkler. De har form som en dråpe, med stor radius nederst, der farten er høy, og liten øverst.`] },
    r`Mange husker bare sluttsvaret, $2,5r$. Det gjelder uten friksjon, fra ro, og for noe som *glir*. Det du skal ta med deg, er de to tankene bak: Energi gir farten, og kreftene mot sentrum gir normalkraften.`,
    { tenk: r`Hva skjer med vogna hvis den starter fra 18 m, litt under grensen? Stopper den på toppen og faller rett ned?`, svar: r`Nei. Den slipper skinnene *før* toppen, mens den ennå har fart, og fortsetter som et skrått kast. Den kommer aldri til toppen med farten null, for da ville det vært et punkt lenger nede der den allerede var for treg til å følge sirkelen.` },
    { sim: "looping", o: { H: 24, r: 8 }, tid: 1, t: "Loopen i eksempelet: start i 24 meters høyde og radius 8 meter." }
  ], oppg: [
    { grad: 2, sp: r`En bil kjører i 60 km/h gjennom en flat sving med radius 50 m. Hvor stort må friksjonstallet minst være? Går det på våt asfalt med $\mu = 0,50$?`, svar: r`$v = 16,7$ m/s. $\mu = \frac{v^2}{rg} = \frac{278}{50 \cdot 9,81} = 0,57$. Nei, ikke med 0,50. Bilen sklir utover.` },
    { grad: 3, sp: r`Du svinger ei bøtte vann i en loddrett sirkel med radius 0,90 m. Hvor stor må farten minst være på toppen? Hvor lang tid ville en runde tatt med den farten hele veien?`, svar: r`$v = \sqrt{gr} = \sqrt{9,81 \cdot 0,90} = 3,0$ m/s. $T = \frac{2\pi \cdot 0,90}{2,97} = 1,9$ s. I praksis går bøtta fortere nederst, så en runde kan ta litt kortere tid.` },
    { grad: 4, sp: r`En fjellvei har en sving med radius 60 m og dosseringsvinkel 12°. a) Hvilken fart krever ingen friksjon? b) Friksjonstallet er 0,35 på vinterføre. Tegn kreftene når bilen kjører så fort den kan uten å skli, og vis at $v^2 = rg\frac{\sin\alpha + \mu\cos\alpha}{\cos\alpha - \mu\sin\alpha}$. Regn ut farten.`, svar: r`a) $v = \sqrt{60 \cdot 9,81 \cdot \tan 12°} = 11,2$ m/s = 40 km/h.
b) Bilen vil skli utover, så friksjonen $\mu N$ peker innover og nedover langs veien.
Vannrett: $N\sin\alpha + \mu N\cos\alpha = \frac{mv^2}{r}$.
Loddrett: $N\cos\alpha - \mu N\sin\alpha = mg$.
Divisjon gir uttrykket. $v = 18,9$ m/s = 68 km/h. Flat sving ville gitt 52 km/h.` },
    { grad: 5, sp: r`En liten kule ligger på toppen av ei glatt halvkule med radius $R$ og får et bitte lite dytt. Den glir nedover flata. Vis at den slipper flata når den har sunket $\frac{R}{3}$. (Vinkelen $\alpha$ måles fra loddrett.)`, svar: r`Når kula har dreid vinkelen $\alpha$, har den sunket $R(1 - \cos\alpha)$, så $v^2 = 2gR(1 - \cos\alpha)$.
Mot sentrum: $mg\cos\alpha - N = \frac{mv^2}{R}$. Den slipper når $N = 0$: $g\cos\alpha = 2g(1 - \cos\alpha)$, altså $\cos\alpha = \frac{2}{3}$ (48°).
Da har den sunket $R\left(1 - \frac{2}{3}\right) = \frac{R}{3}$. Verken $g$ eller massen betyr noe. Det ville skjedd på samme sted på månen.` }
  ] },
  { navn: "Test deg selv", km: "KM5124 KM5119", inn: [
    r`Her er oppgavene blandet, også med stoff fra kapittel 1. Overskriften røper ikke lenger om det er en sving, en loop eller et kast, og det gjør den ikke på eksamen heller. De fleste feil i sirkeloppgaver kommer av at noen begynner med formelen i stedet for figuren. Bruk denne lista til du ikke trenger den lenger:`,
    { tab: [["Spørsmål", "Hvorfor"], ["Hvor er sentrum?", "For kula i snora er det *ikke* der snora er festet."], ["Hvilke krefter er virkelige?", "Alt som drar eller dytter, har en avsender. Finn den."], ["Hvilke peker mot sentrum?", "Bare komponenten den veien teller i $\\frac{mv^2}{r}$."], ["Endrer farten seg?", "Bruk energi til å finne $v$ på det stedet du ser på."]], t: "Fire spørsmål før du regner." },
    r`### Huska

Ei huske er ikke en jevn sirkelbevegelse. Farten er null ytterst og størst nederst. Likevel gjelder $\Sigma F = \frac{mv^2}{r}$ for komponenten inn mot sentrum, i hvert øyeblikk, med den farten som er der.`,
    { f: huskeF(), t: "Kreftene på et barn i huska. Pilene er tegnet i riktig forhold til hverandre." },
    { eks: r`Et barn på 28 kg slippes fra ro når tauene på ei 3,0 m lang huske danner 50° med loddrett. Finn det samlede snordraget a) i det øyeblikket barnet slippes, og b) nederst.`, navn: "Tyngre nederst", los: [
      r`**a) Ytterst** er $v = 0$, så summen langs tauet er null: $S - mg\cos 50° = 0$. $S = 28 \cdot 9,81 \cdot \cos 50°\text{ N} = 177\text{ N}$.`,
      r`**b) Farten nederst:** Barnet har sunket $h = 3,0(1 - \cos 50°)\text{ m} = 1,07\text{ m}$, så $v^2 = 2gh = 21,0\text{ m}^2\text{/s}^2$.`,
      r`**Snordraget nederst:** $S - mg = \frac{mv^2}{r}$ gir $S = 28 \cdot 9,81 + \frac{28 \cdot 21,0}{3,0} = 471\text{ N}$.`,
      r`**Rimelig?** Tyngden er 275 N. Tauet drar 1,7 ganger så hardt nederst, og bare 0,64 ganger så hardt ytterst. Det er forskjellen du kjenner i magen. Tauene må tåle mer enn vekta av den som husker.`] },
    r`Mellom de to punktene peker summen av kreftene verken langs tauet eller langs banen, men på skrå. Da er det lettest å dele tyngden i to. Når tauet danner vinkelen $\alpha$ med loddrett, er komponenten $mg\sin\alpha$ *langs* banen den som endrer banefarten. Komponenten $mg\cos\alpha$ er langs tauet og hører til regnestykket mot sentrum:

$$S - mg\cos\alpha = \frac{mv^2}{r}$$

Med $\alpha = 50°$ og $v = 0$ får du a) i eksempelet, og med $\alpha = 0$ får du b). Når én likning gir begge ytterpunktene, er det et godt tegn på at den er riktig. Slik kan du kontrollere mange uttrykk: Sett inn et tilfelle der du kjenner svaret, og se om det kommer ut.

Legg også merke til at $S$ er størst nederst av *to* grunner. Farten er størst der, og hele tyngden peker rett bort fra sentrum. Skal du finne ut hvor en snor ryker eller et feste svikter, er det nederst du skal lete. Det gjelder alt som henger og svinger.

### To svar på samme spørsmål

*«Hvorfor renner ikke vannet ut av ei bøtte som svinges i en loddrett sirkel, når den er opp ned?»*`,
    { les: "Middels svar", tekst: r`Når bøtta svinges, dytter sentrifugalkraften vannet utover. Går bøtta fort nok, er den større enn tyngden, og vannet blir liggende i bunnen.` },
    { les: "Godt svar", tekst: r`Vannet faller faktisk, men det gjør bøtta også. På toppen peker både tyngden og normalkraften fra bunnen av bøtta nedover, mot sentrum. Summen gir vannet akselerasjonen $\frac{v^2}{r}$ nedover. Er $\frac{v^2}{r}$ større enn $g$, er ikke tyngden nok til å svinge vannet så krapt. Bunnen av bøtta må dytte i tillegg, og da ligger vannet inntil den. Er farten så lav at $\frac{v^2}{r}$ er mindre enn $g$, faller vannet brattere enn bøtta svinger, og det renner ut. Grensen er $v = \sqrt{gr}$.` },
    r`Det gode svaret nevner bare krefter som finnes, sier hvilken vei de peker, og ender i en betingelse du kan regne på. Legg også merke til den første setningen. Den kan virke som et ordspill. Det er den ikke, og i neste kapittel blir den viktig.`,
    logg(2, r`FramSat-1 har en akselerasjon på 8,28 m/s², og den peker mot jorda hele tida. Da er det en kraft på satellitten, og summen av kreftene er *ikke* null.`, r`Å svinge koster kraft, men ikke energi. Derfor trenger den ikke motor. «Vannet faller, men det gjør bøtta også.» Kanskje ordet *oppe* er en del av problemet.`, r`Hvilken kraft som når 565 kilometer opp og gir akkurat 8,28 m/s², når det er 9,81 på bakken.`)
  ], oppg: [
    { grad: 2, sp: r`En kunstløper drar partneren rundt i en sirkel med radius 1,5 m. Partneren (50 kg) glir så godt som uten friksjon og bruker 1,8 s på en runde. Hvor stor kraft må armene tåle?`, svar: r`$F = \frac{4\pi^2 mr}{T^2} = \frac{4\pi^2 \cdot 50 \cdot 1,5}{1,8^2} = 0,91$ kN. Det er nesten dobbelt av partnerens tyngde (491 N).` },
    { grad: 3, sp: r`Et fly svinger i vannrett sirkel med radius 4,0 km og farten 180 m/s. Kraften fra lufta på vingene står vinkelrett på vingene. Hvor mye må flyet krenge? Hvor mye tyngre føler passasjerene seg?`, svar: r`$\tan\alpha = \frac{v^2}{rg} = \frac{180^2}{4000 \cdot 9,81} = 0,826$, så $\alpha = 40°$. Kraften fra setet er $\frac{mg}{\cos 40°} = 1,30mg$, altså 30 % tyngre. Kaffen i koppen heller ikke, for den følger med.` },
    { grad: 4, sp: r`En stein på 0,10 kg svinges i en loddrett sirkel med radius 0,70 m. Snora ryker når draget blir 9,0 N. Hvor i sirkelen ryker den, og hvilken fart har steinen da? Steinen er da 1,2 m over bakken. Hvor langt unna lander den?`, svar: r`Draget er størst nederst, der farten er størst og tyngden peker bort fra sentrum. $S - mg = \frac{mv^2}{r}$ gir $v = \sqrt{\frac{0,70 \cdot (9,0 - 0,981)}{0,10}} = 7,5$ m/s, vannrett.
Vannrett kast fra 1,2 m: $t = \sqrt{\frac{2,4}{9,81}} = 0,495$ s og $x = 7,5 \cdot 0,495 = 3,7$ m.` },
    { grad: 5, sp: r`En romstasjon skal lage kunstig tyngde ved å rotere. Den er en ring med radius 100 m. a) Hvor lang tid må en runde ta for at gulvet ytterst skal gi $9,81\text{ m/s}^2$? b) En astronaut slipper en ball fra 2,0 m over gulvet. Forklar, sett utenfra, hvordan ballen beveger seg, og hvorfor den ikke lander rett under hånda.`, svar: r`a) $T = 2\pi\sqrt{\frac{r}{g}} = 2\pi\sqrt{\frac{100}{9,81}} = 20$ s.
b) Sett utenfra virker det ingen kraft på ballen etter at den er sluppet. Den går rett fram med farten hånda hadde, i radius 98 m, og treffer gulvet et stykke framme. Gulvet går fortere enn hånda (radius 100 m), så det har rukket lenger rundt enn ballen når den treffer. Sett fra astronauten faller ballen skrått bakover mot rotasjonen.
Jo større stasjonen er i forhold til fallhøyden, jo mindre er avviket.` }
  ] }
  ],
  sam: ["I jevn sirkelbevegelse er banefarten konstant, men fartsvektoren skifter retning. Akselerasjonen peker mot sentrum.", "$a = \\frac{v^2}{r} = \\frac{4\\pi^2 r}{T^2}$. Samme fart: størst i den krappeste svingen. Samme omløpstid: størst lengst ute.", "«Sentripetalkraft» er et navn på summen av de virkelige kreftene mot sentrum. Tegn den aldri i tillegg til dem.", "Kraften mot sentrum gjør ikke arbeid, så banefarten endres ikke av den.", "Flat sving: $v = \\sqrt{\\mu gr}$. Dossert uten friksjon: $\\tan\\alpha = \\frac{v^2}{rg}$. Del $N$ loddrett og vannrett.", "I en loop eller ei huske finner du farten med energi og kraften med $\\Sigma F = \\frac{mv^2}{r}$ i det punktet."],
  samf: samfig2() }
]];

}
