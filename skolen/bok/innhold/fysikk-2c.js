/* Fysikk 2, kapittel 3. Tegnesakene kommer fra fysikk-2.js */
{
const { r, S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, KULL, MORK, HVIT, BRUN, NATT, P, C, E, R, G, TX, strek, pil, maalpil, fig, seri, terning, pkt, t3, diagram, stabel, krefter, KF, soyler, stolper, flytkort, blande, kode, rute4, samfig, rakettF, satF, folkF, kloden, kryssF, prikkF, buePil, vinkelF, logg } = BOKER["fysikk-2"].v;
/* ---------- Figurene i kapittel 3 ---------- */
/* Åpningen i riktig målestokk: 1 px = 5 km. Jordradien 6371 km blir 1274 px */
const aapning3 = () => { const k = .2, x0 = 330, y0 = 316, Rj = 6371 * k, cy = y0 + Rj, id = "f3a", bue = (h, f, w, x = "") => { const q = Rj + h * k; return strek(`M-10 ${rd(cy - Math.sqrt(q * q - 340 * 340))}A${rd(q)} ${rd(q)} 0 0 1 670 ${rd(cy - Math.sqrt(q * q - 340 * 340))}`, f, w, x); }, topp = (x, h) => { const a = Math.asin((x - x0) / Rj); return [x0 + (Rj + h * k) * Math.sin(a), cy - (Rj + h * k) * Math.cos(a)]; };
  const r = (x, h, t, dx, f) => { const [a, b] = topp(x, 0), [c, d] = topp(x, h); return pil(a, b, c, d, f, 3) + TX(c + dx, d + 4, t, { s: 18, a: dx < 0 ? "end" : "start", f: "#fff", v: 500 }); };
  return fig(660, 372, `<defs><clipPath id="${id}"><rect width="660" height="372" rx="10"/></clipPath></defs><g clip-path="url(#${id})">` + R(0, 0, 660, 372, "#101d33", 10, 0) + C(x0, cy, Rj, "#3f7a5c", 0) + bue(150, "#4fd68c", 22, 'opacity=".4"') + bue(565, "#dbe6f2", 2.2, 'stroke-dasharray="8 7"') + satF(...topp(330, 565), 1, 0) + r(120, 1453, "1995: 1453 km", 14, "#ffb067") + r(196, 304, "2026: 304 km", 14, "#ffb067") + TX(356, 184, "FramSat-1: 565 km", { s: 18, a: "start", f: "#fff", v: 500 }) + TX(470, 278, "nordlys", { s: 18, a: "start", f: "#b9f5cf" }) + TX(330, 354, "jorda i samme målestokk", { s: 18, f: "#fff" }) + "</g>", "Jorda tegnet i riktig målestokk som en svakt krum flate. Nordlyset er et tynt belte like over bakken. En forskningsrakett nådde 304 kilometer, en annen 1453 kilometer. Satellitten går i 565 kilometers høyde", 640); };
const feltGraf = () => diagram({ b: 620, h: 330, x: [0, 7, 1], y: [0, 10, 2], xn: "avstand fra jordas sentrum (jordradier)", yn: "g (N/kg)", soner: [[0, 1, "#9fc3a6", "jorda"]], serier: [{ p: pkt(x => 9.81 / x / x, 1, 7, 80), f: BLA }], ekstra: (X, Y) => [[1.0887, "FramSat-1", 14, -4], [4.171, "GPS", 0, -16], [6.617, "geostasjonær", -10, -18]].map(([x, t, dx, dy]) => C(X(x), Y(9.81 / x / x), 6, ORANSJE) + TX(X(x) + dx, Y(9.81 / x / x) + dy, t, { s: 18, f: "#b35c14", a: dx > 0 ? "start" : "middle", halo: "#fff" })).join(""), alt: "Feltstyrken g mot avstanden fra jordas sentrum. Den er 9,8 ved overflaten, 8,3 ved FramSat-1, 0,56 ved GPS-satellittene og 0,22 i geostasjonær bane" });
/* Newtons fjell: baner regnet i steg, med GM = 1 og startavstand 1 */
const banep = (v, maks = 10, R0 = .84, dt = .002) => { let x = 0, y = 1, vx = v, vy = 0; const p = [[0, 1]]; for (let i = 0; i * dt < maks; i++) { const q = Math.hypot(x, y), a = -1 / q ** 3; vx += a * x * dt; vy += a * y * dt; x += vx * dt; y += vy * dt; if (i % 12 === 0) p.push([x, y]); if (Math.hypot(x, y) < R0) { p.push([x, y]); break; } if (i * dt > 1 && x < 0 && x + vx * dt * 2 >= 0 && y > 0) break; } return p; };
const newtonFjell = () => { const cx = 230, cy = 146, k = 122, d = v => "M" + banep(v).map(([x, y]) => `${rd(cx + x * k)} ${rd(cy - y * k)}`).join("L"); return fig(620, 346, kloden(cx, cy, k * .84, { uten: true }) + P(`M${cx - 26} ${cy - k * .82}L${cx} ${cy - k}L${cx + 26} ${cy - k * .82}Z`, "#8a939c", 2) + strek(d(.55), ROD, 3) + strek(d(.76), ROD, 3) + strek(d(.88), ROD, 3) + strek(d(1), GRONN, 3.6) + strek(d(1.1), BLA, 3) + TX(cx, cy + 6, "jorda", { s: 19 }) + TX(432, 60, "for sakte:\ntreffer bakken", { s: 18, a: "start", f: ROD, v: 500 }) + TX(432, 142, "akkurat:\nsirkel", { s: 18, a: "start", f: GRONN }) + TX(432, 222, "fortere: ellipse", { s: 18, a: "start", f: BLA, v: 500 }), "Jorda med et høyt fjell på toppen. Tre kuler som skytes vannrett ut med lav fart, faller i buer og treffer bakken lenger og lenger unna. Med en bestemt fart blir banen en sirkel rundt hele jorda, og med litt høyere fart en ellipse", 560); };
const faller = () => { const x0 = 96, y0 = 70, q = 900, cy = y0 + q, a = 380 / q, X = x0 + q * Math.sin(a), Y = cy - q * Math.cos(a); return fig(620, 270, `<defs><clipPath id="f3b"><rect width="620" height="270"/></clipPath></defs><g clip-path="url(#f3b)">` + C(x0, cy, q - 62, "#c3dcc5", 2.2) + C(x0, cy, q, "none", 3.4, GRONN) + "</g>" + strek(`M${x0} ${y0}H${X + 60}`, GRA, 2.2, 'stroke-dasharray="7 7"') + pil(X, y0, X, Y - 16, ROD, 4) + satF(x0, y0, 1.1) + satF(X, Y, 1.1, 23) + TX((x0 + X) / 2, y0 - 16, "uten gravitasjon: rett fram", { s: 18, v: 500 }) + TX(X + 14, (y0 + Y) / 2 + 4, "faller", { s: 19, a: "start", f: ROD }) + TX(210, 220, "bakken krummer like mye", { s: 18 }), "En satellitt til venstre. Uten gravitasjon ville den gått rett fram langs en stiplet linje. Den faller ned fra linja, men jordoverflaten under krummer like mye, så høyden er den samme", 560); };
const geoF = () => { const k = 1 / 88, cx = 100, cy = 190, Rj = 6370 * k, q = 42150 * k, la = 69.3 * Math.PI / 180, A = [cx + Rj * Math.cos(la), cy - Rj * Math.sin(la)], S2 = [cx + q, cy]; const h = [Math.sin(la), Math.cos(la)]; return fig(640, 300, kloden(cx, cy, Rj, { uten: true }) + strek(`M${cx} ${cy}H${cx + q + 30}`, GRA, 1.8, 'stroke-dasharray="6 6"') + strek(`M${cx} ${cy - Rj - 26}V${cy + Rj + 26}`, GRA, 1.8, 'stroke-dasharray="6 6"') + strek(`M${rd(A[0] - h[0] * 60)} ${rd(A[1] - h[1] * 60)}L${rd(A[0] + h[0] * 200)} ${rd(A[1] + h[1] * 200)}`, S, 2.2) + strek(`M${rd(A[0])} ${rd(A[1])}L${rd(S2[0])} ${rd(S2[1])}`, ORANSJE, 3) + C(...A, 6, ROD) + satF(...S2, 1.2) + TX(A[0] + 2, A[1] - 16, "Andøya", { s: 18, f: ROD, a: "start" }) + TX(360, 226, "vannrett på Andøya", { s: 18, v: 500 }) + strek("M352 208L306 196", S, 1.6) + TX(410, 128, "synslinje, 12° over", { s: 18, f: "#b35c14", a: "start" }) + TX(cx + q, cy + 38, "geostasjonær\nsatellitt", { s: 18 }) + TX(cx + 88, cy + 20, "ekvator", { s: 17.5, a: "start", v: 500 }), "Jorda sett fra siden i riktig målestokk, med en geostasjonær satellitt over ekvator 6,6 jordradier fra sentrum. Fra Andøya, langt mot nord, ligger satellitten bare 12 grader over den vannrette linja"); };
const asbmF = () => { const k = 1 / 135, a = 32180 * k, e = .55, b = a * Math.sqrt(1 - e * e), cx = 320, cy = 206, fx = cx - a * e; const pos = t => { let M = 2 * Math.PI * t / 16, E0 = M; for (let i = 0; i < 40; i++) E0 = M + e * Math.sin(E0); return [cx - a * Math.cos(E0), cy - b * Math.sin(E0)]; }; const sekt = (t0, t1, f) => P(`M${rd(fx)} ${cy}` + Array.from({ length: 25 }, (_, i) => pos(t0 + (t1 - t0) * i / 24)).map(z => `L${rd(z[0])} ${rd(z[1])}`).join("") + "Z", f, 1.6); return fig(640, 412, E(cx, cy, a, b, "none", 2.6, S) + sekt(-1, 1, "#f3cf9a") + sekt(7, 9, "#bcd3ea") + C(fx, cy, 6371 * k, "#7fb0dc", 2.2) + pil(...pos(0), pos(0)[0], pos(0)[1] + 82, ORANSJE, 4) + pil(...pos(8), pos(8)[0], pos(8)[1] - 24, ORANSJE, 4) + satF(...pos(8), 1.1) + TX(fx + 4, cy + 104, "2 timer nærmest", { s: 18, a: "start" }) + TX(cx + 110, cy + 66, "2 timer lengst unna", { s: 18 }) + TX(cx, 44, "like store areal", { s: 18, v: 700 }) + TX(cx + a - 26, cy - 52, "over nord", { s: 18, a: "end", v: 500 }), "En avlang ellipsebane med jorda i det ene brennpunktet. To arealer er fargelagt, ett kort og bredt nær jorda og ett langt og smalt lengst unna. De er like store og tar to timer hver", 500); };
const bronnF = () => diagram({ b: 640, h: 380, L: 74, x: [1, 5, 1], y: [-70, 10, 10], xn: "avstand fra jordas sentrum (jordradier)", yn: "energi per kg (MJ/kg)", serier: [{ p: pkt(x => -62.5 / x, 1, 5, 80), f: BLA, navn: "potensiell energi", sted: [3.6, -25] }, { p: [[1, -50.9], [1.228, -50.9]], f: ORANSJE }, { p: [[1, -28.7], [2.18, -28.7]], f: GRONN }, { p: [[1, 0], [5, 0]], f: ROD, stiplet: true }], ekstra: (X, Y) => C(X(1.228), Y(-50.9), 6, ORANSJE) + TX(X(1.228) + 14, Y(-50.9) + 6, "raketten i 1995: snur her", { s: 18, a: "start", f: "#b35c14", halo: "#fff" }) + C(X(1.0887), Y(-28.7), 6, GRONN) + TX(X(1.0887) + 6, Y(-28.7) - 12, "FramSat-1", { s: 18, a: "start", f: GRONN, halo: "#fff" }) + TX(X(3.4), Y(0) - 10, "total energi null: slipper unna", { s: 18, f: ROD, halo: "#fff" }), alt: "Den potensielle energien per kilogram mot avstanden. Kurven starter på minus 62,5 ved overflaten og stiger mot null. Tre vannrette linjer viser total energi: raketten i 1995 på minus 50,9, FramSat-1 på minus 28,7 og null for noe som så vidt slipper unna" });
const skifteF = () => { const k = .62, y0 = 150, st = (x, v, n, t, f) => R(x, v > 0 ? y0 - v * k : y0, 92, Math.abs(v) * k, f, 2, 1.8) + TX(x + 46, v > 0 ? y0 - v * k - 10 : y0 - v * k + 24, t, { s: 19 }) + TX(x + 46, v > 0 ? y0 + 24 : y0 - 12, n, { s: 18, v: 500 }); return fig(560, 240, st(60, 188, "potensiell", "+188 MJ", "#a9c5df") + st(234, -94, "kinetisk", "−94 MJ", "#f3b98a") + st(408, 94, "total", "+94 MJ", "#9fc3a6") + strek(`M30 ${y0}H530`, S, 2.4), "Tre stolper. Den potensielle energien øker med 188 megajoule, den kinetiske synker med 94, og den totale øker med 94", 480); };
/* Samme bane med de to metodene, dt = 60 s, tre timer. Regnes når figuren tegnes */
const eulerBane = (crom, dt, T) => { const GM = 3.98e14; let x = 6.936e6, y = 0, vx = 0, vy = Math.sqrt(GM / x); const p = [[x, y]]; for (let t = 0; t < T; t += dt) { const q = Math.hypot(x, y), ax = -GM * x / q ** 3, ay = -GM * y / q ** 3; if (crom) { vx += ax * dt; vy += ay * dt; x += vx * dt; y += vy * dt; } else { x += vx * dt; y += vy * dt; vx += ax * dt; vy += ay * dt; } p.push([x, y]); } return p; };
const eulerF = () => { const k = 1.12e-5, ru = (cx, crom, t, f) => C(cx, 190, 6.371e6 * k, "#7fb0dc", 1.8) + strek("M" + eulerBane(crom, 60, 6 * 3600).map(([x, y]) => `${rd(cx + x * k)} ${rd(190 - y * k)}`).join("L"), f, 2.4) + TX(cx, 24, t, { s: 19, v: 700, f }); return fig(640, 380, ru(166, false, "Euler", ROD) + ru(478, true, "Euler–Cromer", GRONN), "To baner regnet med steg på 60 sekunder i seks timer. Med Eulers metode går satellitten i en spiral utover. Med Euler–Cromer går den rundt og rundt i nesten samme bane"); };
const samfig3 = () => samfig([
  { t: "Loven", f: "#e7eff7", u: C(56, 98, 28, "#7fb0dc", 2) + C(262, 98, 12, "#c7ccd2", 2) + pil(248, 98, 184, 98, ROD, 4) + pil(86, 98, 146, 98, ROD, 4) + TX(168, 72, "F = GMm/r²", { s: 20 }) + TX(160, 154, "r fra sentrum til sentrum", { s: 18, v: 500 }) },
  { t: "Bane", f: "#e7eff7", u: C(80, 100, 26, "#7fb0dc", 2) + C(80, 100, 56, "none", 2.2, GRONN) + satF(136, 100, .8) + TX(164, 84, "v = √(GM/r)", { s: 20, a: "start", f: GRONN }) + TX(164, 116, "T² ~ r³", { s: 20, a: "start", f: GRONN }) + TX(164, 148, "høyere: saktere", { s: 18, a: "start", v: 500 }) },
  { t: "Energi", f: "#fbf0d8", u: strek("M20 60H150", ROD, 2.4, 'stroke-dasharray="7 6"') + strek("M" + pkt(x => 60 + 92 / x, 1, 6, 30).map(([a, b]) => `${rd(4 + a * 24)} ${rd(b)}`).join("L"), BLA, 3.4) + TX(168, 78, "E_p = −GMm/r", { s: 19, a: "start", f: BLA }) + TX(168, 108, "i bane:", { s: 18, a: "start", v: 500 }) + TX(168, 136, "E = −GMm/(2r)", { s: 19, a: "start", f: GRONN }) },
  { t: "Unna", f: "#fbf0d8", u: TX(16, 70, "E = 0 eller mer:", { s: 18, a: "start", v: 500 }) + TX(16, 104, "v = √(2GM/r)", { s: 20, a: "start", f: ROD }) + TX(16, 140, "11,2 km/s fra bakken", { s: 18, a: "start" }) }
], "Fire ruter: gravitasjonsloven, fart og omløpstid i sirkelbane, potensiell og total energi, og unnslipningsfarten");
BOKER["fysikk-2"].mer = [...(BOKER["fysikk-2"].mer || []), () => [
{ navn: "Gravitasjon", f: aapning3(),
  laer: ["regne med Newtons gravitasjonslov og feltstyrken $g$ på bakken og i rommet", "finne fart og omløpstid i sirkelbaner, og bruke Keplers lover på ellipser", "bruke energibevaring i gravitasjonsfeltet, også langt fra jorda", "regne ut unnslipningsfart og forklare hva total energi forteller", "beregne en satellittbane med Python og bruke energien til å avsløre en dårlig metode"],
  inn: [
    r`Den 25. januar 1995 ble en forskningsrakett skutt opp fra Andøya for å studere nordlyset. Den nådde 1453 kilometer. Det er mer enn to og en halv gang så høyt som FramSat-1 går. Etter 24 minutter var den nede igjen, i havet nær Svalbard.

Raketten i 1995 kom altså mye høyere enn satellitten. Den falt ned. Satellitten har ikke falt ned. Se på figuren, som er tegnet i riktig målestokk: Verken 304, 565 eller 1453 kilometer er langt ute i rommet. Alle tre er like ved bakken, hvis du ser på hele jorda.

Høyden er altså ikke svaret på hva som holder satellitten oppe. Tabellen i kapittel 1 har «Det er ingen tyngdekraft der oppe» som et av de vanlige svarene. Det er en påstand vi kan regne på.`
  ],
  del: [
  { navn: "Newtons gravitasjonslov", ferd: ["fy2-gravitasjon"], km: "KM5116 KM5138", antall: [1, 1, 1, 1, 1], inn: [
    r`Isaac Newton la fram gravitasjonsloven i 1687. Det nye var ikke at ting faller, for det visste alle. Det nye var at *månen* faller, av samme grunn og etter samme lov som et eple.`,
    { regel: r`To legemer med massene $M$ og $m$ trekker på hverandre med kraften

$$F = \frac{GMm}{r^2}$$

$r$ er avstanden mellom **massesentrene**, og $G = 6,67 \cdot 10^{-11}\text{ N·m}^2\text{/kg}^2$ er **gravitasjonskonstanten**. Kreftene er like store og motsatt rettet. Loven gjelder for punkter og for kuleformede legemer.`, navn: "Gravitasjonsloven" },
    r`Tre ting er verdt å merke seg:

- **Alt med masse trekker på alt med masse.** To elever på 70 kg, én meter fra hverandre, trekker på hverandre med $3 \cdot 10^{-7}$ N. Det er tyngden av et støvkorn. $G$ er så liten at en av massene må være enorm før det merkes.
- **Avstanden er fra sentrum.** Står du på bakken, er $r = 6370$ km, ikke null.
- **Dobbel avstand gir en firedel av kraften.** En slik lov kalles en *omvendt kvadratlov*. Du møter en til i kapittel 4.`,
    { f: F.bilde("gravfelt", { navn: true }), t: "Feltlinjene peker mot jordas sentrum. Der de ligger tett, er feltet sterkt." },
    r`### Feltstyrken

Et **gravitasjonsfelt** er rommet rundt en masse der andre masser blir trukket på. **Feltstyrken** i et punkt er kraften per kilogram:

$$g = \frac{F}{m} = \frac{GM}{r^2}$$

Massen $m$ til det som er i feltet, er borte. Feltstyrken er en egenskap ved *stedet*, ikke ved det du setter der. Enheten er N/kg, og det er det samme som m/s². Et legeme som bare påvirkes av gravitasjonen, har akselerasjonen $g$ på det stedet, uansett masse.

Ved jordoverflaten gir formelen

$$g = \frac{6,67 \cdot 10^{-11} \cdot 5,97 \cdot 10^{24}}{(6,37 \cdot 10^6)^2}\text{ N/kg} = 9,81\text{ N/kg}$$

Tallet du har brukt siden ungdomsskolen, er altså ikke en naturkonstant. Det er massen og radien til én bestemt planet.

For jorda er produktet $GM = 3,98 \cdot 10^{14}\text{ m}^3\text{/s}^2$. Det brukes så ofte at det lønner seg å huske.`,
    { eks: r`Finn feltstyrken 565 km over bakken, der FramSat-1 går. Sammenlign med akselerasjonen vi fant i kapittel 2.`, navn: "Er det tyngdekraft der oppe?", los: [
      r`**Avstanden fra sentrum:** $r = 6371\text{ km} + 565\text{ km} = 6936\text{ km} = 6,936 \cdot 10^6\text{ m}$.`,
      r`**Feltstyrken:** $g = \frac{GM}{r^2} = \frac{3,98 \cdot 10^{14}}{(6,936 \cdot 10^6)^2}\text{ N/kg} = 8,27\text{ N/kg}$.`,
      r`**Sammenlign:** Fra farten og radien fant vi at satellitten har akselerasjonen 8,28 m/s². Det er samme tall, funnet på to helt uavhengige måter. Den ene brukte en klokke, den andre massen til jorda.`,
      r`**Konklusjon:** Det *er* tyngdekraft der oppe, 84 % av den på bakken. Gravitasjonen er den eneste kraften på satellitten, og den er akkurat stor nok til å svinge den. Regnestykket går opp, og det er ingen kraft til overs som kan «holde den oppe».`] },
    { f: feltGraf(), t: "Feltstyrken utenfor jorda. FramSat-1 er knapt kommet i gang med å klatre." },
    r`### Eplet og månen

Newton prøvde loven på månen. Den er omtrent 60 jordradier unna. Da skal feltet fra jorda være $60^2 = 3600$ ganger svakere enn her nede. Han kunne regne ut akselerasjonen til månen på to måter, akkurat som vi gjorde med satellitten:`,
    { eks: r`Månen er $3,84 \cdot 10^8$ m unna og bruker 27,3 døgn på en runde. Vis at akselerasjonen passer med at tyngdekraften avtar med kvadratet av avstanden.`, navn: "Newtons kontroll", los: [
      r`**Fra bevegelsen:** $T = 27,3 \cdot 86\,400\text{ s} = 2,36 \cdot 10^6\text{ s}$ og $a = \frac{4\pi^2 r}{T^2} = \frac{4\pi^2 \cdot 3,84 \cdot 10^8}{(2,36 \cdot 10^6)^2}\text{ m/s}^2 = 0,00272\text{ m/s}^2$.`,
      r`**Fra loven:** Avstanden er $\frac{3,84 \cdot 10^8}{6,37 \cdot 10^6} = 60,3$ jordradier. $\frac{9,81}{60,3^2}\text{ m/s}^2 = 0,00270\text{ m/s}^2$.`,
      r`**Vurdering:** Under én prosent forskjell. Legg merke til at verken $G$ eller jordas masse trengs. Newton kjente ingen av dem.`] },
    r`### Flere felt på én gang

Er det flere tunge legemer i nærheten, lager hvert av dem sitt eget felt, som om de andre ikke var der. Det samlede feltet er *vektorsummen*. Mellom jorda og månen peker de to feltene hver sin vei. Nær jorda vinner jorda, nær månen vinner månen, og et sted imellom er summen null. Det stedet ligger ni tideler av veien ut, for jorda er 81 ganger så tung som månen, og $\sqrt{81} = 9$.

Den samme tanken forklarer hvorfor vi kan måle fra sentrum. Jorda er egentlig utallige små biter som trekker hver sin vei. Newton viste at summen fra ei kule blir nøyaktig som om hele massen satt i midten.

### Å veie jorda

Massen til jorda ble først kjent i 1798, da Henry Cavendish målte tiltrekningen mellom blykuler i et lukket rom. Når $G$ er kjent, kan vi snu formelen: $M = \frac{gr^2}{G}$. Han hadde veid jorda uten å løfte den.`,
    { feil: r`Mange tror at jorda trekker hardere på eplet enn eplet trekker på jorda.`, rett: r`Kreftene er like store. Formelen er den samme fra begge sider. Forskjellen er massen som skal akselereres: Eplet får 9,81 m/s², jorda får omtrent $10^{-25}$ m/s².` }
  ], oppg: [
    { grad: 2, sp: r`Mars har massen $6,42 \cdot 10^{23}$ kg og radien 3390 km. Finn feltstyrken på overflaten. Hvor høyt kommer en ball der hvis den kommer 10 m opp på jorda med samme fart?`, svar: r`$g = \frac{6,67 \cdot 10^{-11} \cdot 6,42 \cdot 10^{23}}{(3,39 \cdot 10^6)^2} = 3,73$ N/kg. Høyden er $\frac{v^2}{2g}$, så ballen kommer $\frac{9,81}{3,73} \cdot 10 = 26$ m opp.` },
    { grad: 3, sp: r`Hvor høyt over bakken er feltstyrken halvparten av den på overflaten? Svar i kilometer og i antall jordradier.`, svar: r`$r^2$ må bli dobbelt så stor, så $r = \sqrt{2} \cdot 6370 = 9009$ km. Høyden er 2640 km, eller 0,41 jordradier.` },
    { grad: 4, sp: r`Nyttelasten i en forskningsrakett når 304 km. Hvor mange prosent svakere er feltet der enn på bakken? Bruk svaret til å forklare om 2,44 km/s, som vi fant i kapittel 1 med konstant $g$, er for høyt eller for lavt.`, svar: r`$g = \frac{3,98 \cdot 10^{14}}{(6,674 \cdot 10^6)^2} = 8,94$ N/kg, altså 9 % svakere. Med svakere felt bremses raketten mindre på vei opp. Da trengs litt *lavere* fart enn 2,44 km/s for å nå 304 km. (Det nøyaktige svaret finner du senere i kapitlet: 2,39 km/s.)` },
    { grad: 5, sp: r`En planet har samme massetetthet som jorda, men dobbelt så stor radius. Hvor stor er feltstyrken på overflaten? Vis at $g$ er proporsjonal med $\rho R$ for en kuleformet planet.`, svar: r`$M = \rho \cdot \frac{4}{3}\pi R^3$, så $g = \frac{GM}{R^2} = \frac{4}{3}\pi G\rho R$. Med samme $\rho$ er $g$ proporsjonal med radien, altså dobbelt så stor: 19,6 N/kg.` }
  ] },
  { navn: "Satellitter og planeter", ferd: ["fy2-satellitter"], km: "KM5116", antall: [1, 1, 1, 1, 1], inn: [
    r`I kapittel 1 slapp vi to mynter fra en bordkant. Den som ble skutt vannrett ut, landet lenger unna, men like tidlig. I loggen spurte vi hva vi hadde tatt for gitt om gulvet. Svaret er at vi tok for gitt at det er *flatt*.

Newton tegnet det slik: Et fjell så høyt at lufta ikke bremser, og en kanon på toppen.`,
    { f: newtonFjell(), t: "Fem skudd i samme retning med ulik fart. Banene er regnet ut med samme program som du møter senere i kapitlet." },
    r`Kula faller i alle skuddene. Den faller like mye det første sekundet, enten den går fort eller sakte. Men jorda er rund, så bakken svinger unna mens kula er på vei. Går kula fort nok, krummer bakken nøyaktig like mye som kula faller. Da er høyden den samme hele tida.`,
    { f: faller(), t: "FramSat-1 går 7,6 km på ett sekund og faller 4,1 m. På 7,6 km krummer banen også 4,1 m." },
    r`Der er svaret på spørsmålet fra forsiden. Hva holder den oppe? **Ingenting.** Den faller hele tida, slik raketten i mars 2025 gjorde. Forskjellen er at den går så fort *sidelengs* at den bommer på jorda.

Det siste svaret i tabellen i kapittel 1, «Farten», var altså på sporet. Men fart *sidelengs* holder ingenting oppe. Den sørger for at det er noe å falle rundt.

### Hvor fort er fort nok?

Gravitasjonen gjør hele jobben med å svinge satellitten:

$$\frac{GMm}{r^2} = \frac{mv^2}{r}$$

Massen til satellitten forkortes, og vi får farten i en sirkelbane.`,
    { regel: r`**Fart i sirkelbane:** $v = \sqrt{\frac{GM}{r}}$

**Omløpstid** (sett inn $v = \frac{2\pi r}{T}$): $\frac{T^2}{r^3} = \frac{4\pi^2}{GM}$

Høyere bane gir *lavere* fart og lengre omløpstid. Massen til satellitten betyr ingenting. $M$ er massen til det den går rundt.`, navn: "Sirkelbaner" },
    { eks: r`En værsatellitt skal stå stille over det samme stedet på ekvator. Da må den bruke ett døgn (23 h 56 min = 86 160 s) på en runde. a) Hvor høyt må den gå? b) Hvor fort går den?`, navn: "Geostasjonær bane", los: [
      r`**a) Radien:** $r^3 = \frac{GMT^2}{4\pi^2} = \frac{3,98 \cdot 10^{14} \cdot 86\,160^2}{4\pi^2}\text{ m}^3 = 7,48 \cdot 10^{22}\text{ m}^3$, så $r = 4,214 \cdot 10^7\text{ m}$.`,
      r`**Høyden:** $42\,140\text{ km} - 6370\text{ km} = 35\,770\text{ km}$, omtrent 35 800 km over bakken.`,
      r`**b) Farten:** $v = \sqrt{\frac{GM}{r}} = \sqrt{\frac{3,98 \cdot 10^{14}}{4,21 \cdot 10^7}}\text{ m/s} = 3,07\text{ km/s}$.`,
      r`**Rimelig?** Den går saktere enn FramSat-1 (7,58 km/s) og har mye lenger å gå. Derfor ett døgn mot halvannen time. Det finnes bare *én* slik høyde.`] },
    { f: geoF(), t: "I riktig målestokk. Fra Andøya står en geostasjonær satellitt høyst 12 grader over horisonten, og bare når den er rett i sør." },
    r`Geostasjonære satellitter ser hele Afrika, men dårlig nord. Fra Andøya må signalet gjennom fjell eller tykk luft, og nord for 81 grader er satellitten under horisonten hele tida. Skip, fly og forsvaret i Arktis trengte noe annet.

### Ellipser og Keplers lover

Johannes Kepler fant tre lover for planetene, tidlig på 1600-tallet, ut fra målinger alene. Newton viste senere at de følger av gravitasjonsloven. De gjelder også for satellitter.`,
    { regel: r`1. Banen er en **ellipse** med det tunge legemet i det ene brennpunktet. (En sirkel er en ellipse med eksentrisitet 0.)
2. Linja mellom dem feier over **like store areal på like lang tid**. Derfor går farten opp når avstanden går ned. I det nærmeste og fjerneste punktet er $r_1v_1 = r_2v_2$.
3. $\frac{T^2}{a^3}$ er lik for alle som går rundt det samme legemet. $a$ er **den store halvaksen**, middelverdien av største og minste avstand.`, navn: "Keplers lover" },
    { f: asbmF(), t: "Banen til de norske kommunikasjonssatellittene ASBM, i riktig målestokk. De to fargede feltene er like store." },
    { eks: r`I august 2024 ble to norske kommunikasjonssatellitter for Arktis skutt opp. Banen går fra 8100 km over den sørlige halvkula til 43 500 km over den nordlige. Finn a) omløpstida og b) forholdet mellom største og minste fart. c) Hvorfor er dette en god bane for Arktis?`, navn: "Satellitter som somler over Arktis", los: [
      r`**Avstander fra sentrum:** $r_1 = 14\,470\text{ km}$ og $r_2 = 49\,870\text{ km}$. Store halvakse: $a = \frac{14\,470 + 49\,870}{2}\text{ km} = 32\,170\text{ km}$.`,
      r`**a)** $T = 2\pi\sqrt{\frac{a^3}{GM}} = 2\pi\sqrt{\frac{(3,217 \cdot 10^7)^3}{3,98 \cdot 10^{14}}}\text{ s} = 5,75 \cdot 10^4\text{ s} = 16\text{ timer}$.`,
      r`**b)** $\frac{v_1}{v_2} = \frac{r_2}{r_1} = \frac{49\,870}{14\,470} = 3,4$.`,
      r`**c)** Satellitten går 3,4 ganger så sakte når den er lengst unna, og det er over nord. Den bruker mesteparten av tida der den trengs. To satellitter bytter på, så det alltid er minst én oppe.`,
      r`**Rimelig?** Operatøren oppgir 16 timer. Det stemmer.`] },
    r`### Vektløs

Astronauter svever i romstasjonen, 420 km over bakken, der $g$ er 8,6 N/kg. De svever ikke fordi tyngdekraften mangler. De svever fordi de, stasjonen og kaffen *faller sammen*. Det du kjenner som vekt på bakken, er normalkraften fra gulvet. I fritt fall dytter ikke gulvet, for det faller like fort som deg.`,
    { visste: r`FramSat-1 møter litt luft, selv 565 km oppe. Lufta bremser den, og i desember 2026 sank den omtrent 9 meter i døgnet. Men i en lavere bane er farten *høyere*. Luftmotstanden får altså satellitten til å gå fortere. Forklaringen finner du når vi har regnet på energien.`, navn: "Bremset til høyere fart" }
  ], oppg: [
    { grad: 2, sp: r`GPS-satellittene går 20 200 km over bakken. Finn farten og omløpstida.`, svar: r`$r = 26\,570$ km. $v = \sqrt{\frac{3,98 \cdot 10^{14}}{2,657 \cdot 10^7}} = 3,87$ km/s. $T = \frac{2\pi r}{v} = 4,31 \cdot 10^4$ s, altså omtrent 12 timer.` },
    { grad: 3, sp: r`En måne rundt en fjern planet bruker 3,55 døgn på en sirkelbane med radius $6,71 \cdot 10^8$ m. Finn massen til planeten. (Tallene er for Europa. Hvilken planet er det?)`, svar: r`$T = 3,067 \cdot 10^5$ s. $M = \frac{4\pi^2 r^3}{GT^2} = \frac{4\pi^2 \cdot (6,71 \cdot 10^8)^3}{6,67 \cdot 10^{-11} \cdot (3,067 \cdot 10^5)^2} = 1,9 \cdot 10^{27}$ kg. Det er Jupiter, 318 ganger så tung som jorda.` },
    { grad: 4, sp: r`Hvor ofte passerer FramSat-1 nær Andøya? Banen går nesten over polene, omløpstida er 95,8 min, og jorda dreier under den. Regn ut hvor mange grader jorda dreier per runde, og forklar hvorfor en satellitt i en slik bane kan se hele jorda på ett døgn.`, svar: r`Jorda dreier 360° på 1436 min, altså 24,0° per runde. For hver runde krysser satellitten ekvator 24° lenger vest. På 15 runder har den vært over alle lengdegrader. Langt mot nord ligger banene tettere (de møtes nær polen), så Andøya er i nærheten av banen flere ganger hvert døgn. Derfor er stasjoner i nord gode til å hente ned data.` },
    { grad: 5, sp: r`To stjerner med massene $M_1$ og $M_2$ går i sirkler rundt sitt felles massesenter, med avstanden $d$ mellom seg. Vis at $T^2 = \frac{4\pi^2 d^3}{G(M_1 + M_2)}$. Bruk at $M_1r_1 = M_2r_2$ og $r_1 + r_2 = d$. Hva blir formelen når $M_2$ er svært liten?`, svar: r`For stjerne 1: $\frac{GM_1M_2}{d^2} = \frac{4\pi^2M_1r_1}{T^2}$, så $T^2 = \frac{4\pi^2 r_1 d^2}{GM_2}$.
Av $M_1r_1 = M_2(d - r_1)$ følger $r_1 = \frac{M_2d}{M_1 + M_2}$. Sett inn: $M_2$ forkortes, og uttrykket er vist.
Når $M_2$ er svært liten, blir det Keplers tredje lov slik den står i boka. Den tunge står da nesten stille.` }
  ] },
  { navn: "Energi langt fra bakken", ferd: ["fy2-unnslipning"], km: "KM5116", antall: [1, 1, 1, 1, 1], inn: [
    r`Formelen $E_p = mgh$ regner med at $g$ er den samme hele veien. For en heis er det riktig nok. For en rakett til 1453 km er det ikke det: Der oppe er $g$ bare to tredeler av verdien på bakken.

For å finne riktig potensiell energi må vi legge sammen arbeidet over mange små strekninger, der kraften blir litt mindre for hver. Summen er arealet under kraftgrafen, altså et integral. Med $\frac{GMm}{r^2}$ blir det overraskende enkelt: Arbeidet som må til for å flytte noe fra avstanden $r$ til uendelig langt bort, er $\frac{GMm}{r}$. Det er et *endelig* tall, selv om veien er uendelig lang.

### Hvorfor energien er negativ

Potensiell energi trenger et nullpunkt, og vi kan velge det fritt. I rommet finnes ikke noe «gulv». Det eneste stedet som er likt for alle, er uendelig langt unna, der kraften er null. Vi setter $E_p = 0$ der. Skal du dit, må du *tilføres* $\frac{GMm}{r}$. Da må du ha hatt tilsvarende mindre enn null da du startet:`,
    { regel: r`Med null uendelig langt unna er den potensielle energien i avstanden $r$ fra sentrum av $M$

$$E_p = -\frac{GMm}{r}$$

Når bare gravitasjonen gjør arbeid, er den **mekaniske energien** bevart:

$$E = \frac{1}{2}mv^2 - \frac{GMm}{r}$$

Energi per kilogram, $-\frac{GM}{r}$, kalles **gravitasjonspotensialet**. Ved jordoverflaten er det −62,5 MJ/kg.`, navn: "Energi i gravitasjonsfeltet" },
    r`Tenk på det som en brønn. Du står på bunnen, 62,5 MJ/kg nede. Jo høyere du kommer, jo nærmere null er du. Kommer du til kanten med fart til overs, er du fri.`,
    { f: bronnF(), t: "Den totale energien er en vannrett linje, for den er bevart. Avstanden fra kurven og opp til linja er den kinetiske energien. Der linja møter kurven, er farten null." },
    { eks: r`Forskningsraketten i mars 2026 nådde 304 km. Hvor stor fart ville den trengt ved bakken for å komme så høyt uten luft og med motoren av? Regn uten å anta at $g$ er konstant.`, navn: "304 kilometer opp, én gang til", los: [
      r`**Energibevaring** fra bakken ($R = 6370$ km) til toppen ($r = 6674$ km), der farten er null. Massen forkortes:

$\frac{1}{2}v^2 - \frac{GM}{R} = -\frac{GM}{r}$`,
      r`**Farten:** $v = \sqrt{2GM\left(\frac{1}{R} - \frac{1}{r}\right)}$.`,
      r`**Tall per kilogram:** $\frac{GM}{R} = 62,48$ og $\frac{GM}{r} = 59,63$ (MJ/kg). Differansen er 2,85 MJ/kg.

$v = \sqrt{2 \cdot 2,85 \cdot 10^6}\text{ m/s} = 2,39\text{ km/s}$.`,
      r`**Sammenlign:** Med konstant $g$ fikk vi 2,44 km/s. Feilen er 2 %. For 1453 km gir den enkle formelen 5,34 km/s, mens riktig svar er 4,82. Der er feilen 11 %.`] },
    r`### Å komme opp er billig. Å bli der er dyrt

Nå kan vi se hva som virkelig skiller de to rakettene fra Andøya. Vi regner per kilogram, fra ro på bakken til FramSat-1 i bane.`,
    { eks: r`Hvor mye energi per kilogram må til for å a) løfte noe til 565 km, og b) gi det banefarten der? c) Sammenlign med raketten som nådde 1453 km i 1995.`, navn: "Opp eller bortover?", los: [
      r`**a) Løftet:** $\frac{GM}{R} - \frac{GM}{r} = (62,5 - 57,4)\text{ MJ/kg} = 5,1\text{ MJ/kg}$.`,
      r`**b) Farten:** $\frac{1}{2}v^2 = \frac{1}{2} \cdot \frac{GM}{r} = 28,7\text{ MJ/kg}$.`,
      r`**Til sammen** 33,8 MJ/kg. **85 % av energien går til å gå sidelengs.** Bare 15 % går til høyden.`,
      r`**c)** Raketten i 1995 trengte $(62,5 - 50,9)\text{ MJ/kg} = 11,6\text{ MJ/kg}$. Den kom mer enn dobbelt så høyt som FramSat-1 med en tredel av energien, for den trengte ingen fart sidelengs.`,
      r`**Hva betyr det?** «I rommet» og «i bane» er to forskjellige ting. Det første har Norge klart siden 1962. Det andre klarte en rakett fra Andøya først i 2026.`] },
    r`### Total energi i en sirkelbane

I en sirkelbane er $v^2 = \frac{GM}{r}$. Da er $E_k = \frac{GMm}{2r}$, nøyaktig halvparten av tallverdien til $E_p$:

$$E = \frac{GMm}{2r} - \frac{GMm}{r} = -\frac{GMm}{2r}$$

Negativ total energi betyr at satellitten er **bundet**. Den kommer aldri vekk av seg selv.

Her er også løsningen på gåten med satellitten som bremses til høyere fart. Lufta tar energi fra den, så $E$ blir *mer negativ*. Da må $r$ bli mindre, og $v = \sqrt{\frac{GM}{r}}$ større. Satellitten taper dobbelt så mye potensiell energi som den får i kinetisk. Resten blir varme.

### Unnslipningsfart

Skal noe så vidt komme seg vekk, må total energi være null. Da stopper det først uendelig langt unna:

$$\frac{1}{2}mv^2 - \frac{GMm}{R} = 0 \quad\Rightarrow\quad v = \sqrt{\frac{2GM}{R}}$$

Fra jordoverflaten er det 11,2 km/s. Det er $\sqrt{2}$ ganger farten i en sirkelbane på samme sted. Massen og retningen spiller ingen rolle (så lenge jorda ikke er i veien). En rakett med motor trenger ikke *ha* den farten ved bakken. Den kan få energien underveis.`,
    { tab: [["Fra overflaten av", "$g$ (N/kg)", "Unnslipningsfart"], ["månen", "1,62", "2,4 km/s"], ["Mars", "3,73", "5,0 km/s"], ["jorda", "9,81", "11,2 km/s"], ["sola", "274", "618 km/s"]], t: "Regnet med formlene i dette kapitlet." },
    { feil: r`Mange tror at noe med unnslipningsfart er «utenfor jordas tyngdekraft», og at det ikke bremses lenger.`, rett: r`Feltet har ingen kant. Det bremses hele veien, men kraften avtar så fort at farten aldri når null. Med 11,2 km/s ved bakken er det fortsatt 1,4 km/s igjen når det passerer månens avstand.` }
  ], oppg: [
    { grad: 2, sp: r`Regn ut den potensielle energien til en satellitt på 200 kg a) på bakken og b) i en bane med radius 7000 km. Hvor mye øker den?`, svar: r`a) $-\frac{3,98 \cdot 10^{14} \cdot 200}{6,37 \cdot 10^6} = -12,5$ GJ.
b) $-11,4$ GJ.
Den øker med 1,1 GJ. At tallene er negative, gjør ikke noe. Det er forskjellen som teller.` },
    { grad: 3, sp: r`En rakett får farten 9,0 km/s rett opp ved bakken (se bort fra lufta). Hvor høyt over bakken snur den?`, svar: r`Per kilogram: $E = \frac{1}{2} \cdot 9000^2 - 62,48 \cdot 10^6 = -21,98$ MJ/kg. På toppen er $-\frac{GM}{r} = E$, så $r = \frac{3,98 \cdot 10^{14}}{21,98 \cdot 10^6} = 1,81 \cdot 10^7$ m. Høyden er 11 700 km. Med $v^2 = 2gh$ ville du fått 4100 km, som er helt feil.` },
    { grad: 4, sp: r`En kommet er 0,60 AE fra sola når den er nærmest og 34,4 AE når den er lengst unna (1 AE = $1,496 \cdot 10^{11}$ m, solmassen er $1,99 \cdot 10^{30}$ kg). Finn omløpstida og farten i begge punktene.`, svar: r`$a = 17,5$ AE, så $T = 17,5^{1,5} = 73$ år.
$r_1v_1 = r_2v_2$ og energibevaring gir $v_1 = \sqrt{\frac{2GMr_2}{r_1(r_1 + r_2)}} = 54$ km/s.
$v_2 = \frac{0,60}{34,4} \cdot 53,9 = 0,94$ km/s.` },
    { grad: 5, sp: r`En rund asteroide har radius 500 m og massetetthet 2000 kg/m³. Kan du hoppe vekk fra den? Anslå først hvor stor fart du klarer å hoppe med på jorda. Hva ville skje hvis du løp?`, svar: r`$M = \frac{4}{3}\pi R^3\rho = 1,05 \cdot 10^{12}$ kg. $v = \sqrt{\frac{2GM}{R}} = 0,53$ m/s.
Et hopp på 40 cm på jorda krever $v = \sqrt{2 \cdot 9,81 \cdot 0,40} = 2,8$ m/s. Du ville altså forsvunnet for godt ved et lite hopp.
Farten i sirkelbane langs bakken er $\frac{0,53}{\sqrt{2}} = 0,37$ m/s, saktere enn vanlig gange. Du ville gått i bane, eller mistet bakken ved første skritt.` }
  ] },
  { navn: "Baner med program", ferd: ["fy2-banekode"], km: "KM5120 KM5116", antall: [1, 1, 1, 1, 0], inn: [
    r`Sirkler og ellipser klarer vi med formler. Men hva om satellitten får et dytt midt i banen, møter litt luft, eller blir dratt av både jorda og månen? Da gjør vi som med fotballen: små steg.

Bare kraften er ny. Legg jorda i origo. Akselerasjonen har størrelsen $\frac{GM}{r^2}$ og peker mot origo. Retningen dit er $-\frac{x}{r}$ og $-\frac{y}{r}$, så

$$a_x = -\frac{GMx}{r^3} \qquad a_y = -\frac{GMy}{r^3} \qquad r = \sqrt{x^2 + y^2}$$

Det står $r^3$ under brøkstreken, men kraften avtar fortsatt med $r^2$. Den ekstra $r$-en er bare med for å gjøre $x$ om til en retning.`,
    { eks: r`FramSat-1 starter i $x = 6,936 \cdot 10^6$ m, $y = 0$ med farten 7575 m/s i y-retning. Regn to steg på 60 s for hånd med Euler–Cromer.`, navn: "To steg for hånd", los: [
      r`**Steg 1.** $r = 6,936 \cdot 10^6$ m. $a_x = -\frac{3,98 \cdot 10^{14}}{(6,936 \cdot 10^6)^2} = -8,27$ og $a_y = 0$ (m/s²).`,
      r`$v_x = 0 - 8,27 \cdot 60 = -496$ og $v_y = 7575$ (m/s).

$x = 6,936 \cdot 10^6 - 496 \cdot 60 = 6,906 \cdot 10^6$ og $y = 7575 \cdot 60 = 0,455 \cdot 10^6$ (m).`,
      r`**Steg 2.** $r = \sqrt{6,906^2 + 0,455^2} \cdot 10^6 = 6,921 \cdot 10^6$ m.

$a_x = -\frac{3,98 \cdot 10^{14} \cdot 6,906 \cdot 10^6}{(6,921 \cdot 10^6)^3} = -8,29$ og $a_y = -0,55$ (m/s²).`,
      r`$v_x = -496 - 8,29 \cdot 60 = -994$ og $v_y = 7575 - 0,55 \cdot 60 = 7542$ (m/s).`,
      r`**Rimelig?** Satellitten svinger mot jorda, og $a_y$ dukker opp så snart den har beveget seg i y-retning. Banefarten er $\sqrt{994^2 + 7542^2} = 7607\text{ m/s}$, litt mer enn ved start. Den skulle vært uendret. Steget er for grovt.`] },
    { f: kode(`from math import sqrt

GM = 3.98e14
x = 6.936e6
y = 0
vx = 0
vy = sqrt(GM/x)
dt = 10
t = 0
while t < 86400:
    r = sqrt(x**2 + y**2)
    ax = -GM*x/r**3
    ay = -GM*y/r**3
    vx = vx + ax*dt
    vy = vy + ay*dt
    x = x + vx*dt
    y = y + vy*dt
    t = t + dt
h = sqrt(x**2 + y**2) - 6.371e6
E = 0.5*(vx**2 + vy**2) - GM/(h + 6.371e6)
print(f"høyde {h/1000:.0f} km")
print(f"energi {E/1e6:.2f} MJ/kg")`, `høyde 561 km
energi -28.69 MJ/kg`) },
    r`Etter et døgn og femten runder er satellitten omtrent der den skal være, og energien er den samme som ved start, −28,69 MJ/kg.

### Metoden som lyver

Bytt om rekkefølgen, så posisjonen flyttes med den *gamle* farten. Det er Eulers metode. For fotballen i kapittel 1 ga de to metodene nesten samme svar. Se hva som skjer nå:`,
    { f: eulerF(), t: "Samme satellitt, samme lengde på stegene (60 s), seks timer. Begge figurene er regnet ut." },
    { tab: [["$\\Delta t$", "Euler: høyde", "Euler: energi", "Euler–Cromer: energi"], ["60 s", "16 361 km", "−8,42", "−28,69"], ["10 s", "6715 km", "−14,87", "−28,69"], ["1 s", "1758 km", "−24,44", "−28,69"]], t: "Etter ett døgn. Riktig svar er 565 km og −28,69 MJ/kg." },
    r`Eulers metode gir satellitten energi den ikke har fått av noen. Den går rett fram langs tangenten i hvert steg, og havner derfor alltid litt *for langt ut*. Feilen går samme vei hver gang, runde etter runde, og selv ett sekund per steg er for grovt. Euler–Cromer har også feil i hvert steg, men de opphever hverandre i løpet av en runde. Høyden svinger litt opp og ned, og energien holder seg.

Det er en generell lærdom. Skjermbildet av den gale banen ser helt overbevisende ut. Det er *fysikken* som avslører den: Bare gravitasjonen virker, så den mekaniske energien skal være konstant. Et program kan være uten skrivefeil, gå til siste linje og tegne en vakker figur, og likevel ta feil av hvor satellitten er. Spør derfor alltid hva som *skal* være bevart, og regn det ut ved siden av.`,
    { regel: r`1. **Bevart størrelse:** Regn ut energien underveis. Er den ikke konstant når den skal være det, er noe galt.
2. **Kjent tilfelle:** Prøv med $v = \sqrt{\frac{GM}{r}}$. Du skal få en sirkel med riktig omløpstid.
3. **Halver steget:** Endrer svaret seg, var steget for stort.
4. **Enheter:** meter, sekunder og kilogram overalt. Et program protesterer ikke mot kilometer.`, navn: "Slik kontrollerer du et baneprogram" },
    r`### Eksperimenter i bane

Et program er et sted å stille spørsmål som er dyre å stille på ekte. Endre startverdien til «vy» og se hva som skjer. Resultatene under kan du kontrollere med energien, $a = -\frac{GM}{2E}$ (der $E$ er per kilogram).`,
    { tab: [["Startfart i 565 km", "Bane"], ["7,00 km/s", "ellipse som går inn i jorda"], ["7,58 km/s", "sirkel, 96 min"], ["8,50 km/s", "ellipse ut til 5400 km, 2,5 timer"], ["10,0 km/s", "ellipse ut til 40 600 km, 12 timer"], ["10,72 km/s eller mer", "kommer aldri tilbake"]], t: "Samme sted, samme retning, ulik fart." },
    r`### Hva programmet ikke vet

Programmet regner med at jorda er en perfekt kule, og at det ikke finnes luft, måne eller sol. Ingen av delene er helt sant. Jorda er litt tykkere rundt ekvator, og det får baneplanet til FramSat-1 til å dreie langsomt, omtrent én grad i døgnet. Det er med vilje: Da følger banen med sola gjennom året, og satellitten passerer hvert sted til omtrent samme klokkeslett.

De som følger satellitter på ordentlig, har slike ledd med i programmene sine. Likevel stoler de ikke på dem lenge av gangen. Antenner over hele verden, mange av dem drevet av radioamatører, måler hvor satellittene faktisk er, og regnestykket starter på nytt fra målingen. En modell og en måling som kontrollerer hverandre, er bedre enn begge hver for seg.`
  ], oppg: [
    { grad: 3, sp: r`I programmet står det «dt = 10». Hvor mange ganger kjøres løkka? Hvor langt flytter satellitten seg i hvert steg, og hvor mye er det i forhold til banens omkrets?`, svar: r`$\frac{86\,400}{10} = 8640$ ganger. Den flytter seg 76 km per steg. Omkretsen er $2\pi \cdot 6936 = 43\,600$ km, så det er 0,17 % av runden, eller 575 steg per runde.` },
    { grad: 4, sp: r`Skriv de linjene som må endres for at programmet skal regne ut hvor høyt en rakett kommer når den skytes rett opp fra bakken med 2,39 km/s, og stoppe på toppen. Hvordan kan du bruke svaret til å kontrollere både programmet og regnestykket med energi?`, svar: r`Bare én retning trengs. Start: «x = 6.37e6» og «vx = 2390», «y = 0», «vy = 0», og et lite steg, for eksempel «dt = 0.01». Løkka: «while vx > 0:»
Resten kan stå. Skriv ut «x - 6.37e6» etterpå. Svaret skal bli omtrent 305 km, for energibevaring gir 2,386 km/s for 304 km. To metoder som ikke bygger på hverandre, gir samme svar. Det er en sterk kontroll.` },
    { grad: 5, sp: r`Du vil ta med luftmotstand på FramSat-1. Kraften er $L = kv^2$ rett mot farten, med en svært liten $k$. a) Skriv linjene for «ax» og «ay». b) Hva tror du skjer med farten og energien over tid? c) Hvorfor må du bruke et veldig lite tidssteg eller en bedre metode for å se virkningen?`, svar: r`a) «v = sqrt(vx\*vx + vy\*vy)», så «ax = -GM\*x/(r\*r\*r) - k\*v\*vx/m» og tilsvarende for «ay».
b) Energien synker, høyden synker, og farten *øker* litt.
c) Virkningen er bitte liten: Høyden synker 9 meter i døgnet. Svingningene fra metoden er på flere kilometer når steget er 10 s. Feilen i metoden må være mindre enn det du leter etter, ellers måler du metoden.` }
  ] },
  { navn: "Test deg selv", km: "KM5116 KM5119 KM5120", inn: [
    r`Nesten alle oppgaver i dette kapitlet er én av tre typer. Finn typen først:`,
    { tab: [["Du får vite eller blir spurt om", "Bruk"], ["kraft eller akselerasjon på et sted", "$F = \\frac{GMm}{r^2}$ og $g = \\frac{GM}{r^2}$"], ["noe går i sirkelbane", "gravitasjonen er lik $\\frac{mv^2}{r}$"], ["fart på to ulike steder", "energibevaring med $E_p = -\\frac{GMm}{r}$"], ["ellipse", "$r_1v_1 = r_2v_2$ og $T^2$ mot $a^3$"]], t: "Er $r$ riktig? Husk jordradien." },
    r`### Uten kalkulator

I den første delen av skriftlig eksamen har du ikke kalkulator (våren 2027). Da er det forhold som gjelder. Hva skjer hvis radien i en sirkelbane blir fire ganger så stor?

- **Feltstyrken** går som $\frac{1}{r^2}$: en sekstendel.
- **Farten** går som $\frac{1}{\sqrt{r}}$: halvparten.
- **Omløpstida** går som $\sqrt{r^3}$: $\sqrt{64} = 8$ ganger så lang.
- **Den potensielle energien** går som $-\frac{1}{r}$: en firedel, altså nærmere null.

Du trenger verken $G$, massen til jorda eller et eneste tall med mange sifre. Skriv opp formelen, stryk alt som er likt, og se hva som er igjen. Slike resonnementer er også den raskeste måten å oppdage feil på når du *har* kalkulator.

### Å skifte bane

En romstasjon blir bremset litt av lufta og må løftes av og til. Vi regner på et tenkt tilfelle: en satellitt på 100 kg som skal fra 565 km til 800 km høyde.`,
    { eks: r`Satellitten går i sirkelbane med radius 6936 km og skal over i en sirkelbane med radius 7171 km. Hvor mye energi må motoren tilføre? Hva skjer med farten?`, navn: "Gass på, fart av", los: [
      r`**Total energi** i sirkelbane er $E = -\frac{GMm}{2r}$.`,
      r`**Før:** $E_1 = -\frac{3,98 \cdot 10^{14} \cdot 100}{2 \cdot 6,936 \cdot 10^6}\text{ J} = -2,869\text{ GJ}$. **Etter:** $E_2 = -2,775\text{ GJ}$.`,
      r`**Tilført energi:** $E_2 - E_1 = 0,094\text{ GJ} = 94\text{ MJ}$.`,
      r`**Farten:** $\sqrt{\frac{GM}{r}}$ går fra 7,58 til 7,45 km/s. Motoren har gitt gass i fartsretningen, og satellitten går *saktere*.`,
      r`**Hvor ble det av energien?** Den potensielle energien har økt med 188 MJ. 94 MJ kom fra motoren, og 94 MJ fra den kinetiske energien satellitten hadde. Regnskapet går opp.`] },
    { f: skifteF(), t: "Endringene i energi når satellitten på 100 kg løftes fra 565 til 800 km." },
    r`### To svar på samme spørsmål

*«Hvorfor svever astronautene i romstasjonen?»*`,
    { les: "Middels svar", tekst: r`I verdensrommet er det ikke noe luft og ingen tyngdekraft, og derfor svever astronautene. Når de kommer ned til jorda igjen, blir de dratt ned av tyngdekraften.` },
    { les: "Godt svar", tekst: r`Romstasjonen er bare 420 km over bakken, og feltstyrken er der $\frac{GM}{r^2} = 8,6$ N/kg, altså 88 % av den på bakken. Tyngdekraften er den eneste kraften på både stasjonen og astronautene, og den gir alle den samme akselerasjonen mot jorda. De er i fritt fall. Fordi de også har en fart på 7,7 km/s på tvers av fallretningen, krummer jorda unna like fort som de faller, og høyden er konstant. Astronautene svever i forhold til stasjonen fordi gulvet faller like fort som dem og derfor ikke dytter på dem. Det er normalkraften som mangler, ikke tyngden.` },
    r`Det middels svaret kan avkreftes med ett spørsmål: Hvis det ikke er tyngdekraft der oppe, hvorfor går stasjonen i ring og ikke rett fram?

Det gode svaret gjør tre ting som er verdt å kopiere. Det regner ut et tall som avgjør saken, i stedet for bare å påstå noe. Det nevner alle kreftene, og her er det bare én. Og det sier hva «sveve» betyr: i forhold til hva? Ordene *oppe*, *vekt* og *sveve* er hverdagsord, og de skjuler alltid et referansesystem. Når et spørsmål i fysikk virker umulig, hjelper det ofte å spørre hva ordene i det egentlig betyr. Prøv det på spørsmålet på forsiden også. Hva er det egentlig som er *oppe*, og i forhold til hva? Svaret ditt i dag bør ikke bli det samme som svaret ditt i juni.`,
    logg(3, r`Ingenting holder FramSat-1 oppe. Den faller hele tida, og går så fort sidelengs at den bommer på jorda. 85 % av energien i oppskytingen gikk til det.`, r`«Oppe» er ikke noe problem i rommet. Alt der er i fritt fall. Spørsmålet på forsiden er besvart, og det er sju kapitler igjen.`, r`To ting. Massen forkortes hver eneste gang, så alt faller likt. Er det et tilfelle? Og: Rakettene skulle måle nordlyset. Det består av partikler som *ikke* faller. De blir styrt av noe som er mye sterkere enn gravitasjonen.`)
  ], oppg: [
    { grad: 2, sp: r`En sonde skal gå i sirkelbane 300 km over Mars (masse $6,42 \cdot 10^{23}$ kg, radius 3390 km). Finn farten og omløpstida.`, svar: r`$r = 3690$ km. $v = \sqrt{\frac{4,28 \cdot 10^{13}}{3,69 \cdot 10^6}} = 3,41$ km/s. $T = \frac{2\pi r}{v} = 6,81 \cdot 10^3$ s = 113 min.` },
    { grad: 3, sp: r`En tenkt planet har akkurat samme $g$ på overflaten som jorda, men halvparten så stor radius. Hvor stor masse har den i forhold til jorda? Er unnslipningsfarten den samme?`, svar: r`$M = \frac{gR^2}{G}$, så massen er en firedel av jordas. $v = \sqrt{\frac{2GM}{R}} = \sqrt{2gR}$, så unnslipningsfarten er $\frac{1}{\sqrt{2}}$ av jordas: 7,9 km/s. Samme $g$ betyr altså ikke samme brønn.` },
    { grad: 4, sp: r`I et program for en satellitt skriver en elev ut energien hvert tiende minutt og får −28,69, −28,41, −28,13 og −27,86 MJ/kg. Hva slags feil er det sannsynligvis? Hva ville du sagt hvis tallene i stedet var −28,69, −28,70, −28,71 og −28,72, og programmet hadde med luftmotstand?`, svar: r`Energien øker jevnt uten at noe tilfører energi. Det er typisk for Eulers metode: Posisjonen oppdateres før farten. Bytt rekkefølgen (Euler–Cromer) og kontroller med mindre steg.
I det andre tilfellet synker energien, og det skal den med luftmotstand. Tallene kan være riktige. Kontroller ved å sette $k = 0$: Da skal energien være konstant.` },
    { grad: 5, sp: r`En forskningsrakett når 1453 km rett opp. Anta at den på toppen, der farten er null, kunne fått et dytt sidelengs. a) Hvor stor fart måtte den fått for å gå i sirkelbane der? b) Hvor stor fart måtte den *minst* fått for ikke å treffe lufta, altså for at det laveste punktet skulle være 200 km over bakken? c) Hvorfor bruker man ikke denne metoden?`, svar: r`a) $r_2 = 7823$ km: $v = \sqrt{\frac{GM}{r_2}} = 7,13$ km/s.
b) Ellipse med $r_1 = 6570$ og $r_2 = 7823$ km. Farten lengst ute er $v_2 = \sqrt{\frac{2GMr_1}{r_2(r_1 + r_2)}} = 6,82$ km/s.
c) Uansett trengs nesten hele banefarten. Raketten måtte i tillegg brukt drivstoff på å komme unødig høyt, og på å bære drivstoffet dit. Ekte raketter svinger derfor over mot vannrett like etter start.` }
  ] }
  ],
  sam: ["$F = \\frac{GMm}{r^2}$ mellom massesentrene. Feltstyrken $g = \\frac{GM}{r^2}$ avhenger av stedet, ikke av det som er der.", "En satellitt er i fritt fall. Den går så fort sidelengs at den aldri treffer jorda.", "Sirkelbane: $v = \\sqrt{\\frac{GM}{r}}$ og $\\frac{T^2}{r^3} = \\frac{4\\pi^2}{GM}$. Høyere bane gir lavere fart.", "Ellipser: like store areal på like lang tid, $r_1v_1 = r_2v_2$ i ytterpunktene, og $a$ i stedet for $r$ i Keplers tredje lov.", "$E_p = -\\frac{GMm}{r}$ med null uendelig langt unna. I sirkelbane er total energi $-\\frac{GMm}{2r}$.", "Unnslipningsfarten $\\sqrt{\\frac{2GM}{R}}$ gir total energi null.", "I et baneprogram skal energien være konstant. Eulers metode øker den, Euler–Cromer holder på den."],
  samf: samfig3() }
]];

}
