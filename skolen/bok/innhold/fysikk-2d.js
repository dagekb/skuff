/* Fysikk 2, kapittel 4. Tegnesakene kommer fra fysikk-2.js */
{
const { r, S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, KULL, MORK, HVIT, BRUN, NATT, P, C, E, R, G, TX, strek, pil, maalpil, fig, seri, terning, pkt, t3, diagram, stabel, krefter, KF, soyler, stolper, flytkort, blande, kode, rute4, samfig, rakettF, satF, folkF, kloden, kryssF, prikkF, buePil, vinkelF, logg } = BOKER["fysikk-2"].v;
/* ---------- Figurene i kapittel 4 ---------- */
/* Feltlinjer regnet ut: ladninger [[x, y, q]] i piksler, n linjer per enhet ladning */
const feltlinjer = (Q, b, h, n = 12, o = {}) => { const E0 = (x, y) => { let ex = 0, ey = 0; for (const [a, c, q] of Q) { const dx = x - a, dy = y - c, d = Math.hypot(dx, dy); ex += q * dx / d ** 3; ey += q * dy / d ** 3; } return [ex, ey]; };
  let u = ""; const kilde = Q.some(z => z[2] > 0) ? 1 : -1; for (const [a, c, q] of Q.filter(z => z[2] * kilde > 0)) { const N = Math.round(n * Math.abs(q)); for (let i = 0; i < N; i++) { const v = (i + (o.fase ?? .5)) / N * 2 * Math.PI; let x = a + 17 * Math.cos(v), y = c + 17 * Math.sin(v); const p = [[x, y]]; let slutt = false; for (let k = 0; k < 2600 && !slutt; k++) { const [ex, ey] = E0(x, y), L = Math.hypot(ex, ey); x += kilde * ex / L * 1.6; y += kilde * ey / L * 1.6; if (k % 4 === 0) p.push([x, y]); if (x < 0 || y < 0 || x > b || y > h) slutt = true; for (const [aa, cc, qq] of Q) if (qq * kilde < 0 && Math.hypot(x - aa, y - cc) < 16) slutt = true; }
    if (kilde < 0) p.reverse(); u += strek("M" + p.map(z => `${rd(z[0])} ${rd(z[1])}`).join("L"), o.f || ORANSJE, 2); const m = Math.min(p.length - 2, Math.max(2, Math.round(Math.min(p.length * .5, 26)))); const m2 = kilde < 0 ? p.length - 2 - Math.round(Math.min(p.length * .4, 18)) : m; if (p[m2 + 1] && p.length > 6) u += pil(...p[Math.max(0, m2 - 2)], ...p[m2 + 1], o.f || ORANSJE, 2); } }
  return u; };
const lad = (x, y, q, s = 17) => C(x, y, s, q > 0 ? "#d9584a" : "#4a7fc0", 2) + strek(`M${x - s * .5} ${y}h${s}` + (q > 0 ? `M${x} ${y - s * .5}v${s}` : ""), "#fff", 3.4);
const aapning4 = () => { const q = terning(41); return fig(640, 330, R(0, 0, 640, 330, "#eef3f8", 10, 0) + P("M0 268C160 246 480 246 640 268V320Q640 330 630 330H10Q0 330 0 320Z", "#9fc3a6", 0) + TX(320, 306, "hele jorda drar nedover", { s: 19 }) + E(200, 80, 62, 50, "#e88b8b", 2.4) + P("M200 130L193 140H207Z", "#e88b8b", 2) + strek("M200 140C206 160 190 170 198 190", S, 1.6) + seri(5, i => strek(`M${166 + i * 17} ${108 + (i % 2) * 6}h10`, S, 2.4)) + seri(13, i => { const x = 118 + i * 14, y = 150 + q() * 84; return G(x, y, 1, R(-5, -3, 10, 6, "#fff", 1, 1.4), q() * 180); }) + pil(292, 236, 292, 146, ORANSJE, 5) + pil(322, 176, 322, 240, BLA, 5) + TX(292, 134, "F", { s: 22, i: true, f: ORANSJE }) + TX(336, 226, "G", { s: 22, i: true, f: BLA, a: "start" }) + TX(400, 82, "én ballong, gnidd mot håret", { s: 18, a: "start", v: 500 }).replace('x="400"', 'x="392"') + TX(392, 120, "omtrent 0,00000005 C", { s: 18, a: "start" }) + TX(392, 158, "Hvem vinner?", { s: 20, a: "start", v: 700 }), "En ballong som er gnidd mot håret, trekker papirbiter opp fra bakken. En pil F peker opp mot ballongen og en kortere pil G peker ned. Under står det at hele jorda drar nedover"); };
const feltkart = () => { const b = 296, h = 250; return fig(640, 300, G(0, 34, 1, `<g>${feltlinjer([[92, 125, 1], [204, 125, -1]], b, h, 14)}</g>` + lad(92, 125, 1) + lad(204, 125, -1)) + G(344, 34, 1, feltlinjer([[92, 125, 1], [204, 125, 1]], b, h, 12) + lad(92, 125, 1) + lad(204, 125, 1)) + TX(148, 18, "ulike ladninger", { s: 19, v: 700 }) + TX(492, 18, "like ladninger", { s: 19, v: 700 }), "Feltlinjer rundt to ladninger. Til venstre går linjene i buer fra den positive til den negative. Til høyre bøyer linjene fra to positive ladninger unna hverandre, og midt imellom er det ingen linjer"); };
const superF = () => { const A = [120, 250], B = [440, 250], Pp = [280, 130], k = 108, c = .8, s = .6; return fig(600, 296, strek(`M${A}L${Pp}L${B}`.replace(/,/g, " "), GRA, 1.8, 'stroke-dasharray="6 6"') + strek(`M${A[0]} 250H${B[0]}`, GRA, 1.8, 'stroke-dasharray="6 6"') + lad(...A, 1) + lad(...B, -1) + pil(...Pp, Pp[0] + k * c, Pp[1] - k * s, "#d9584a", 4) + pil(...Pp, Pp[0] + k * c, Pp[1] + k * s, "#4a7fc0", 4) + pil(...Pp, Pp[0] + 2 * k * c, Pp[1], ORANSJE, 5) + strek(`M${Pp[0] + k * c} ${Pp[1] - k * s}L${Pp[0] + 2 * k * c} ${Pp[1]}L${Pp[0] + k * c} ${Pp[1] + k * s}`, GRA, 1.6, 'stroke-dasharray="4 5"') + C(...Pp, 6, KULL) + TX(Pp[0] - 12, Pp[1] - 10, "P", { s: 20, i: true, a: "end" }) + TX(Pp[0] + 74, Pp[1] - 74, "E_1", { s: 20, i: true, f: "#c4402f" }) + TX(Pp[0] + 62, Pp[1] + 74, "E_2", { s: 20, i: true, f: "#3767a8" }) + TX(Pp[0] + 184, Pp[1] + 6, "E", { s: 22, i: true, f: "#b35c14", a: "start" }) + TX(280, 276, "8,0 cm + 8,0 cm", { s: 18, v: 500 }) + TX(182, 178, "10 cm", { s: 18, v: 500, halo: "#fff" }) + TX(120, 288, "+6,0 nC", { s: 18 }) + TX(440, 288, "−6,0 nC", { s: 18 }), "To ladninger 16 centimeter fra hverandre, pluss til venstre og minus til høyre. I punktet P over midten peker feltet fra plussladningen skrått opp til høyre og feltet fra minusladningen skrått ned til høyre. Summen peker rett mot høyre", 540); };
const kulerF = () => { const x = 240, y = 20, L = 210, a = 24 * Math.PI / 180, X = L * Math.sin(a), Y = y + L * Math.cos(a), g = 72; const k = (s) => strek(`M${x} ${y}L${rd(x + s * X)} ${rd(Y)}`, "#a3722b", 2.4) + C(x + s * X, Y, 12, "#d9584a", 2); return fig(560, 316, strek(`M${x - 70} ${y - 6}H${x + 70}`, S, 5) + strek(`M${x} ${y}V${rd(Y)}`, GRA, 1.8, 'stroke-dasharray="6 6"') + k(-1) + k(1) + vinkelF(x, y, 66, -90, -66, "α", { d: 88 }) + pil(x + X, Y, x + X, Y + g, BLA, 4.4) + pil(x + X, Y, x + X + g * Math.tan(a), Y, ORANSJE, 4.4) + pil(x + X, Y, x + X - g * Math.tan(a), Y - g, KF.S, 4.4) + TX(x + X + 12, Y + g - 4, "G", { s: 20, i: true, f: BLA, a: "start" }) + TX(x + X + g * Math.tan(a) + 8, Y + 7, "F", { s: 20, i: true, f: "#b35c14", a: "start" }) + TX(x + X - 8, Y - 58, "S", { s: 20, i: true, f: KF.S, a: "start" }) + maalpil(x - X, Y + 40, x + X - 8, Y + 40, S, 1.8) + TX(x - 20, Y + 64, "10 cm", { s: 18, v: 500 }) + TX(x - 78, 120, "50 cm", { s: 18, v: 500, a: "end" }), "To like ladde kuler henger i hver sin snor fra samme punkt og holder seg fra hverandre. På den høyre kula virker tyngden ned, snordraget langs snora og en vannrett elektrisk kraft utover", 480); };
const plateF = () => fig(620, 268, R(60, 20, 360, 16, "#d9584a", 2, 2) + R(60, 210, 360, 16, "#4a7fc0", 2, 2) + seri(9, i => strek(`M${80 + i * 40} 28h12M${86 + i * 40} 22v12`, "#fff", 2) + strek(`M${80 + i * 40} 218h12`, "#fff", 2) + pil(86 + i * 40, 42, 86 + i * 40, 204, "#e8a56d", 2)) + C(146, 120, 12, "#d9584a", 2) + strek("M140 120h12M146 114v12", "#fff", 2.4) + pil(146, 134, 146, 182, GRONN, 5) + C(306, 120, 12, "#4a7fc0", 2) + strek("M300 120h12", "#fff", 2.4) + pil(306, 106, 306, 58, GRONN, 5) + maalpil(446, 36, 446, 210) + TX(458, 130, "d", { s: 21, i: true, a: "start" }) + TX(446, 26, "U", { s: 21, i: true, a: "middle" }).replace('y="26"', 'y="20"') + TX(490, 90, "E = U/d", { s: 22, a: "start", f: "#b35c14" }) + TX(490, 124, "likt overalt", { s: 18, a: "start", v: 500 }) + TX(490, 170, "F = qE", { s: 22, a: "start", f: GRONN }) + TX(126, 256, "langs feltet", { s: 18, v: 500 }) + TX(306, 256, "mot feltet", { s: 18, v: 500 }), "To parallelle plater, pluss øverst og minus nederst, med jevne feltlinjer nedover. En positiv ladning får kraft nedover langs feltet, og et elektron får kraft oppover mot feltet", 580);
const avbF = () => { const y0 = 130; return fig(640, 270, R(20, 100, 74, 60, "#dfe6ee", 6, 2) + TX(57, 136, "kanon", { s: 17.5 }) + R(150, 58, 170, 12, "#d9584a", 2, 2) + R(150, 190, 170, 12, "#4a7fc0", 2, 2) + TX(235, 48, "+", { s: 22 }) + TX(235, 226, "−", { s: 22 }) + strek(`M94 ${y0}H590`, GRA, 1.6, 'stroke-dasharray="6 6"') + strek(`M94 ${y0}H150` + "Q235 130 320 96" + `L584 ${rd(96 - 264 * .4)}`.replace(/584 .*/, "560 0"), BLA, 3.4) + R(560, 6, 10, 236, "#8b96a0", 2, 1.6) + pil(235, 122, 235, 82, GRONN, 4) + TX(247, 102, "F", { s: 20, i: true, f: GRONN, a: "start" }) + pil(98, y0, 142, y0, ORANSJE, 4) + TX(120, y0 - 14, "v", { s: 20, i: true, f: "#b35c14" }) + maalpil(150, 240, 320, 240) + TX(235, 262, "L", { s: 20, i: true }) + TX(440, y0 + 26, "rett fram uten felt", { s: 18, v: 500 }) + TX(388, 40, "kast", { s: 18, f: BLA, a: "end" }).replace(">kast<", "><") + TX(590, 262, "skjerm", { s: 18, v: 500, a: "end" }), "Elektroner fra en kanon går inn mellom to plater. Mellom platene bøyes de i en bue mot den positive plata, som i et kast. Etterpå går de rett fram på skrå og treffer en skjerm", 600); };
const millikanF = () => fig(560, 236, R(80, 16, 260, 14, "#d9584a", 2, 2) + R(80, 196, 260, 14, "#4a7fc0", 2, 2) + TX(62, 32, "+", { s: 22 }) + TX(62, 212, "−", { s: 22 }) + pil(210, 100, 210, 46, GRONN, 5) + pil(210, 126, 210, 180, BLA, 5) + C(210, 113, 14, "#e7c04c", 2) + TX(224, 66, "qE", { s: 20, i: true, f: GRONN, a: "start" }) + TX(224, 172, "mg", { s: 20, i: true, f: BLA, a: "start" }) + TX(372, 96, "dråpen svever når", { s: 18, a: "start", v: 500 }) + TX(372, 128, "qU/d = mg", { s: 21, a: "start", f: ROD }), "En oljedråpe mellom to ladde plater, den positive øverst. Den elektriske kraften peker opp og er like lang som tyngden ned", 520);
const haugF = () => { const k = 8.99e9 * 1.6e-19 * 1e10; return diagram({ b: 600, h: 320, L: 70, x: [0, 5, 1], y: [-40, 40, 20], xn: "avstand (10⁻¹⁰ m)", yn: "potensiell energi (eV)", serier: [{ p: pkt(x => k / x, .36, 5, 60), f: ROD, navn: "to protoner", sted: [1.9, 15] }, { p: pkt(x => -k / x, .36, 5, 60), f: BLA, navn: "proton og elektron", sted: [2.3, -17] }], alt: "Potensiell energi mot avstand. For to protoner er energien positiv og stiger bratt når de kommer nær hverandre. For et proton og et elektron er den negativ og faller bratt" }); };
const samfig4 = () => samfig([
  { t: "To ladninger", f: "#e7eff7", u: lad(54, 100, 1, 15) + lad(254, 100, -1, 15) + pil(74, 100, 126, 100, GRONN, 4) + pil(234, 100, 182, 100, GRONN, 4) + TX(154, 74, "F = k_eq_1q_2/r²", { s: 20 }) + TX(154, 150, "like: fra, ulike: mot", { s: 18, v: 500 }) },
  { t: "Felt", f: "#e7eff7", u: TX(16, 70, "E = F/q", { s: 21, a: "start", f: "#b35c14" }) + TX(16, 104, "punkt: E = k_eQ/r²", { s: 19, a: "start" }) + TX(16, 138, "plater: E = U/d", { s: 19, a: "start" }) },
  { t: "Fart fra spenning", f: "#fbf0d8", u: TX(16, 74, "qU = ½mv²", { s: 21, a: "start", f: "#b35c14" }) + TX(16, 108, "1 eV = 1,60 · 10^{−19} J", { s: 19, a: "start" }) + TX(16, 142, "gjelder når v er mye mindre enn c", { s: 17, a: "start", v: 500 }) },
  { t: "På tvers av feltet", f: "#fbf0d8", u: R(24, 50, 130, 8, "#d9584a", 1, 1.4) + R(24, 142, 130, 8, "#4a7fc0", 1, 1.4) + strek("M24 100Q90 100 154 66", BLA, 3.4) + TX(172, 88, "som et kast:", { s: 18, a: "start", v: 500 }) + TX(172, 118, "a = eE/m", { s: 20, a: "start" }) }
], "Fire ruter: Coulombs lov, feltstyrke, fart fra spenning, og en bane på tvers av feltet");
BOKER["fysikk-2"].mer = [...(BOKER["fysikk-2"].mer || []), () => [
{ navn: "Elektriske felt", f: aapning4(),
  laer: ["regne med Coulombs lov og sammenligne den med gravitasjonsloven", "beskrive elektriske felt med feltlinjer og feltstyrke, og legge sammen felt som vektorer", "regne om mellom spenning, energi i elektronvolt og fart", "finne banen til en ladd partikkel i et homogent elektrisk felt", "forklare hvordan man fant ut at ladning kommer i like store porsjoner"],
  inn: [
    r`Rakettene fra Andøya skytes opp for å måle på nordlyset. Der oppe treffer elektroner lufta, og lufta lyser. Elektronene kommer fra verdensrommet, men det er ikke tyngdekraften som får dem ned. Målinger fra raketter og satellitter viser at de fleste har en energi på mellom 1 og 10 kiloelektronvolt når de treffer. De har fått et ordentlig dytt på veien, i elektriske felt noen tusen kilometer over bakken.

Hvor sterk må en kraft være for å være sterkere enn gravitasjonen? Svaret er forbausende: nesten ingenting. Gni en ballong mot håret, og hold den over noen papirbiter. De hopper. På den ene siden drar hele jorda, $6 \cdot 10^{24}$ kilo. På den andre siden drar en gummiballong med noen titalls milliarddels coulomb for mye. Ballongen vinner.

Husk den ballongen. Den kommer tilbake.`
  ],
  del: [
  { navn: "Ladning, kraft og felt", ferd: ["fy2-efelt"], km: "KM5138", antall: [1, 1, 1, 1, 1], inn: [
    r`Ladning finnes i to slag, positiv og negativ. Like ladninger frastøter hverandre, ulike tiltrekker. Den minste ladningen vi finner på frie partikler, er **elementærladningen** $e = 1,60 \cdot 10^{-19}$ C. Protonet har $+e$, elektronet $-e$. Et stoff er nøytralt når det er like mange av hver.`,
    { regel: r`Kraften mellom to punktladninger $q_1$ og $q_2$ med avstanden $r$ er

$$F = \frac{k_e q_1q_2}{r^2}$$

der $k_e = 8,99 \cdot 10^9\text{ N·m}^2\text{/C}^2$. Regn med størrelsen av ladningene, og finn retningen av fortegnene: like frastøter, ulike tiltrekker. Kraften er like stor på begge.`, navn: "Coulombs lov" },
    r`Formelen er en kopi av gravitasjonsloven. Ladning har tatt plassen til masse, og $k_e$ plassen til $G$. Men se på konstantene: $G$ er $10^{-11}$ og $k_e$ er $10^{10}$. Det er 20 tierpotenser imellom.`,
    { eks: r`I et hydrogenatom er elektronet omtrent $5,3 \cdot 10^{-11}$ m fra protonet. Sammenlign den elektriske kraften med gravitasjonskraften mellom dem.`, navn: "Den største forskjellen i fysikken", los: [
      r`**Elektrisk:** $F_e = \frac{8,99 \cdot 10^9 \cdot (1,60 \cdot 10^{-19})^2}{(5,3 \cdot 10^{-11})^2}\text{ N} = 8,2 \cdot 10^{-8}\text{ N}$.`,
      r`**Gravitasjon:** $F_g = \frac{6,67 \cdot 10^{-11} \cdot 9,11 \cdot 10^{-31} \cdot 1,67 \cdot 10^{-27}}{(5,3 \cdot 10^{-11})^2}\text{ N} = 3,6 \cdot 10^{-47}\text{ N}$.`,
      r`**Forholdet:** $\frac{F_e}{F_g} = 2,3 \cdot 10^{39}$. Avstanden forkortes, så tallet er det samme på alle avstander.`,
      r`**Hva betyr det?** Gravitasjonen spiller ingen rolle inne i atomer. Vi kan også alltid se bort fra tyngden når vi regner på frie elektroner i felt.`] },
    { tenk: r`Hvis elektriske krefter er $10^{39}$ ganger sterkere, hvorfor er det da gravitasjonen som styrer planeter og stjerner?`, svar: r`Ladning finnes i to slag og opphever seg selv. En planet har like mange protoner som elektroner, så den elektriske kraften på noe langt unna er null. Masse finnes bare i ett slag. Gravitasjonen er svak, men den legger seg sammen og kan ikke skjermes. Over store avstander er det bare den som er igjen. Helt inntil, der atomer er ved siden av hverandre, er det omvendt.` },
    r`### Å måle en ladning

Coulombs lov kan brukes til å måle hvor mye ladning det er på noe, bare med snor, vekt og linjal.`,
    { f: kulerF(), t: "Tre krefter i likevekt. Den elektriske kraften er vannrett." },
    { eks: r`To like kuler på 1,0 g henger i hver sin 50 cm lange snor fra samme punkt. Begge får like stor ladning, og da blir de hengende 10 cm fra hverandre. Hvor stor er ladningen på hver kule?`, navn: "Ladningen på ei kule", los: [
      r`**Vinkelen:** Hver kule er 5,0 cm ut fra midten: $\sin\alpha = \frac{5,0}{50}$, så $\alpha = 5,7°$.`,
      r`**Likevekt:** $S\cos\alpha = mg$ og $S\sin\alpha = F$, så $F = mg\tan\alpha = 0,0010 \cdot 9,81 \cdot 0,1005\text{ N} = 9,9 \cdot 10^{-4}\text{ N}$.`,
      r`**Ladningen:** $q = \sqrt{\frac{Fr^2}{k_e}} = \sqrt{\frac{9,9 \cdot 10^{-4} \cdot 0,10^2}{8,99 \cdot 10^9}}\text{ C} = 3,3 \cdot 10^{-8}\text{ C} = 33\text{ nC}$.`,
      r`**Rimelig?** Det er $2 \cdot 10^{11}$ elektroner for mye eller for lite. Det høres mye ut, men kula har omtrent $10^{23}$ elektroner. Bare ett av hver $10^{12}$ mangler.`] },
    { gjor: r`**Mål:** Anslå ladningen på en ballong.

**Utstyr:** to like ballonger, to like lange snorer (minst 1 m), målebånd, vekt, et tørt ullplagg.

**Slik:** Vei ballongene. Heng dem i samme punkt. Gni begge like godt med ulla, og mål avstanden mellom *sentrene* når de har roet seg. Regn som i eksempelet.

**Feilkilder:** Ballonger er ikke punkter, og ladningen lekker ut i fuktig luft. Mål raskt. Hvilken vei trekker disse feilene svaret?`, navn: "Forsøk: ballongene (hjemme eller på skolen)" },
    r`### Elektrisk felt

En ladning gjør noe med rommet rundt seg. **Den elektriske feltstyrken** $E$ i et punkt er kraften per ladning på det stedet:

$$E = \frac{F}{q} \qquad \text{rundt en punktladning:}\quad E = \frac{k_eQ}{r^2}$$

Enheten er N/C. Feltet er en vektor, og retningen er *retningen til kraften på en positiv ladning*. Da peker feltet bort fra pluss og inn mot minus. En negativ ladning får kraft **mot** feltet.`,
    { f: feltkart(), t: "Feltlinjer. De går fra pluss til minus og krysser aldri hverandre. Der de ligger tett, er feltet sterkt." },
    r`Er det flere ladninger, regner du ut feltet fra hver av dem for seg og legger dem sammen som *vektorer*. Akkurat som med gravitasjonsfeltet lager hver ladning sitt felt uten å bry seg om de andre.`,
    { eks: r`To ladninger på +6,0 nC og −6,0 nC er 16 cm fra hverandre. Finn feltet i et punkt P, 6,0 cm rett over midtpunktet mellom dem.`, navn: "To felt i samme punkt", f: superF(), los: [
      r`**Avstanden** fra hver ladning til P: $\sqrt{8,0^2 + 6,0^2}\text{ cm} = 10\text{ cm}$.`,
      r`**Hvert felt:** $E_1 = E_2 = \frac{8,99 \cdot 10^9 \cdot 6,0 \cdot 10^{-9}}{0,10^2}\text{ N/C} = 5,4 \cdot 10^3\text{ N/C}$.`,
      r`**Retninger:** $\vec{E}_1$ peker bort fra pluss, $\vec{E}_2$ mot minus. De loddrette komponentene opphever hverandre. De vannrette er like: $E_1 \cdot \frac{8,0}{10}$ hver.`,
      r`**Sum:** $E = 2 \cdot 5,4 \cdot 10^3 \cdot 0,80\text{ N/C} = 8,6 \cdot 10^3\text{ N/C}$, parallelt med linja mellom ladningene og mot den negative.`,
      r`**Rimelig?** Figuren er symmetrisk, så svaret må være vannrett. Å bruke symmetrien først halverer arbeidet.`] },
    { feil: r`Mange tror at feltlinjene viser banen en ladning vil følge.`, rett: r`Feltlinjene viser retningen til *kraften*, altså akselerasjonen. Farten kan peke en annen vei. Et kast følger heller ikke gravitasjonsfeltets linjer, for da ville det gått rett ned.` }
  ], oppg: [
    { grad: 2, sp: r`To små kuler med ladningene 2,0 nC og 5,0 nC er 3,0 cm fra hverandre. Finn kraften mellom dem. Hva blir den hvis avstanden økes til 9,0 cm?`, svar: r`$F = \frac{8,99 \cdot 10^9 \cdot 2,0 \cdot 10^{-9} \cdot 5,0 \cdot 10^{-9}}{0,030^2} = 1,0 \cdot 10^{-4}$ N, frastøtende. Tre ganger avstanden gir en nidel: $1,1 \cdot 10^{-5}$ N.` },
    { grad: 3, sp: r`En ladning på 9,0 nC og en på 1,0 nC er 40 cm fra hverandre. Finn punktet på linja mellom dem der feltet er null. Er det et slikt punkt også når den lille er −1,0 nC?`, svar: r`$\frac{9,0}{x^2} = \frac{1,0}{(0,40 - x)^2}$, så $x = 3(0,40 - x)$ og $x = 0,30$ m fra den store.
Med −1,0 nC peker feltene samme vei mellom ladningene. Da ligger nullpunktet *utenfor*, på den andre siden av den lille: $\frac{9,0}{(0,40 + y)^2} = \frac{1,0}{y^2}$ gir $y = 0,20$ m.` },
    { grad: 4, sp: r`Hvor sterkt elektrisk felt må til for å holde et elektron oppe mot tyngden? Hvilken vei må det peke? Sammenlign med feltet 1 m fra en ladning på 1 nC.`, svar: r`$eE = mg$ gir $E = \frac{9,11 \cdot 10^{-31} \cdot 9,81}{1,60 \cdot 10^{-19}} = 5,6 \cdot 10^{-11}$ N/C, rettet *nedover*, siden elektronet er negativt.
1 nC på 1 m avstand gir 9 N/C, altså $10^{11}$ ganger mer. Tyngden på et fritt elektron kan aldri merkes i et vanlig rom.` },
    { grad: 5, sp: r`Vis at feltet i et punkt langt ute på midtnormalen mellom $+Q$ og $-Q$, med avstanden $d$ mellom ladningene, er omtrent $\frac{k_eQd}{r^3}$ når $r$ er mye større enn $d$. Forklar hvorfor det avtar raskere enn feltet fra én ladning.`, svar: r`Feltet fra hver ladning er $\frac{k_eQ}{s^2}$, der $s = \sqrt{r^2 + \left(\frac{d}{2}\right)^2} \approx r$. Den vannrette delen er $\frac{k_eQ}{s^2} \cdot \frac{d/2}{s}$. To like store gir $\frac{k_eQd}{s^3} \approx \frac{k_eQd}{r^3}$.
Langt unna ser de to ladningene nesten ut som én nøytral ting. Det er bare den lille forskjellen i plassering som gir et felt.` }
  ] },
  { navn: "Spenning og ladde partikler", ferd: ["fy2-potensial"], km: "KM5138", antall: [1, 1, 1, 1, 1], inn: [
    r`Løfter du en stein, øker den potensielle energien i gravitasjonsfeltet. Flytter du en positiv ladning mot feltet, øker den elektriske potensielle energien på samme måte. **Spenningen** mellom to punkter er energi per ladning:

$$U = \frac{W}{q}$$

Én volt er én joule per coulomb. Spenning er alltid *mellom* to punkter, som en høydeforskjell.

### Homogent felt

Mellom to parallelle, ladde plater er feltet det samme overalt, bortsett fra ved kantene. Et slikt felt er **homogent**. Kraften $qE$ er da konstant, og arbeidet over avstanden $d$ er $qE \cdot d$. Det skal være lik $qU$. Dermed er

$$E = \frac{U}{d}$$

V/m er altså det samme som N/C.`,
    { f: plateF(), t: "Kraften på en ladning mellom platene er like stor hele veien fra den ene til den andre." },
    r`### Elektronvolt

Joule er en upraktisk enhet for ett elektron. Vi bruker **elektronvolt**: energien et elektron får over én volt.

$$1\text{ eV} = 1,60 \cdot 10^{-19}\text{ C} \cdot 1\text{ V} = 1,60 \cdot 10^{-19}\text{ J}$$

Da blir regningen kort: Et elektron som er akselerert over 5000 V, har 5000 eV, eller 5 keV. Ingen kalkulator trengs. Den trengs først når du vil vite farten.`,
    { regel: r`En ladning $q$ som starter i ro og går gjennom spenningen $U$, får den kinetiske energien

$$\frac{1}{2}mv^2 = qU \quad\Rightarrow\quad v = \sqrt{\frac{2qU}{m}}$$

Energien avhenger ikke av massen, men farten gjør det. Formelen gjelder når farten er mye mindre enn lysfarten.`, navn: "Fart fra spenning" },
    { eks: r`Et elektron i nordlyset er akselerert over 5,0 kV noen tusen kilometer over bakken. Hvor fort går det? Hvor lang tid bruker det på de siste 1000 kilometerne?`, navn: "Fem kiloelektronvolt", los: [
      r`**Farten:** $v = \sqrt{\frac{2eU}{m}} = \sqrt{\frac{2 \cdot 1,60 \cdot 10^{-19} \cdot 5000}{9,11 \cdot 10^{-31}}}\text{ m/s} = 4,2 \cdot 10^7\text{ m/s}$.`,
      r`**Tida:** $t = \frac{1,0 \cdot 10^6}{4,2 \cdot 10^7}\text{ s} = 0,024\text{ s}$, hvis det går rett fram. (Det gjør det ikke. Se kapittel 5.)`,
      r`**Rimelig?** Farten er 14 % av lysfarten. Da gir relativitetsteorien et svar som er 0,6 % lavere, så formelen er god nok her. Ved 100 keV ville den tatt grundig feil.`,
      r`**Sammenlign:** FramSat-1 går 7,6 km/s. Elektronet er 5500 ganger så fort. Det har ikke fått farten av å falle.`] },
    { feil: r`Mange tror at et proton får mindre energi enn et elektron over samme spenning, siden det går så mye saktere.`, rett: r`Energien er $qU$, og ladningene er like store. Begge får 5 keV over 5 kV. Protonet er 1836 ganger så tungt, så farten blir $\sqrt{1836} = 43$ ganger lavere.` },
    r`### På tvers av feltet: et kast til

Skytes et elektron inn mellom platene på tvers av feltet, er situasjonen kjent. Vannrett virker ingen kraft, og farten er konstant. Loddrett er kraften konstant, og akselerasjonen også. Det er et kast, bare at «tyngden» peker mot den positive plata og er enormt mye sterkere.`,
    { f: avbF(), t: "Bue mellom platene, rett linje etterpå. Avbøyningen er overdrevet." },
    { eks: r`Elektroner akselereres over 2000 V og går inn mellom to plater som er 5,0 cm lange og 2,0 cm fra hverandre. Spenningen mellom platene er 100 V. Hvor mye bøyes de av mellom platene, og hvor langt fra midten treffer de en skjerm 20 cm bak platene?`, navn: "Elektronstrålen", los: [
      r`**Farten inn:** $v = \sqrt{\frac{2e \cdot 2000}{m}} = 2,65 \cdot 10^7\text{ m/s}$.`,
      r`**Tida mellom platene:** $t = \frac{L}{v} = \frac{0,050}{2,65 \cdot 10^7}\text{ s} = 1,89 \cdot 10^{-9}\text{ s}$.`,
      r`**Akselerasjonen:** $E = \frac{100}{0,020}\text{ V/m} = 5000\text{ V/m}$, og $a = \frac{eE}{m} = 8,8 \cdot 10^{14}\text{ m/s}^2$.`,
      r`**Avbøyningen:** $y = \frac{1}{2}at^2 = 1,6\text{ mm}$.`,
      r`**Ut mot skjermen** går de rett fram. $v_y = at = 1,66 \cdot 10^6\text{ m/s}$, så $\tan\alpha = \frac{v_y}{v} = 0,0625$. På 20 cm blir det 12,5 mm til. **Sum:** 14 mm.`,
      r`**Rimelig?** Akselerasjonen er nesten $10^{14}g$, men den varer i to milliarddels sekund. Elektronene treffer ikke platene, for 1,6 mm er mindre enn 1,0 cm.`] },
    r`Slik virket de gamle bildeskjermene. Slik virker også et oscilloskop med rør. Det fine er at avbøyningen er proporsjonal med spenningen, og at elektronene er så lette at de følger med selv om spenningen skifter millioner av ganger i sekundet.

### Dråpen som svever

I 1909 satte Robert Millikan i gang med å måle ladningen til ett elektron. Han sprayet små oljedråper inn mellom to plater. Dråpene ble litt ladde og falt sakte. Så skrudde han opp spenningen til en dråpe *stoppet i lufta*.`,
    { f: millikanF(), t: "To krefter, like store og motsatt rettet." },
    { eks: r`En oljedråpe med massen $3,6 \cdot 10^{-15}$ kg svever når spenningen er 442 V og platene er 6,0 mm fra hverandre. Finn ladningen. Hvor mange elementærladninger er det?`, navn: "Hva holder dråpen oppe?", los: [
      r`**Likevekt:** $q\frac{U}{d} = mg$, så $q = \frac{mgd}{U} = \frac{3,6 \cdot 10^{-15} \cdot 9,81 \cdot 0,0060}{442}\text{ C} = 4,8 \cdot 10^{-19}\text{ C}$.`,
      r`**Antall:** $\frac{4,8 \cdot 10^{-19}}{1,60 \cdot 10^{-19}} = 3$.`,
      r`**Rimelig?** Ett tall sier lite. Millikan målte på mange dråper og fant aldri noe annet enn hele antall ganger det samme tallet. Slik visste han at ladning kommer i porsjoner.`] },
    r`Tre elektroner for mye er nok til å bære en dråpe med flere hundre milliarder atomer. Her har vi for første gang i boka noe som *faktisk* holdes oppe, helt i ro, uten å falle rundt noe. Og det er en elektrisk kraft som gjør det.`
  ], oppg: [
    { grad: 2, sp: r`Spenningen mellom to plater som er 4,0 cm fra hverandre, er 1200 V. Finn feltstyrken og kraften på et elektron. Hvor mye energi får elektronet hvis det går fra den ene plata til den andre? Svar i eV og J.`, svar: r`$E = \frac{1200}{0,040} = 3,0 \cdot 10^4$ V/m. $F = eE = 4,8 \cdot 10^{-15}$ N. Energien er 1200 eV $= 1,9 \cdot 10^{-16}$ J.` },
    { grad: 3, sp: r`En alfapartikkel har ladningen $2e$ og 7300 ganger massen til et elektron. Begge akselereres fra ro over samme spenning. Finn forholdet mellom energiene og forholdet mellom fartene.`, svar: r`Alfapartikkelen får dobbelt så stor energi. $v = \sqrt{\frac{2qU}{m}}$, så farten er $\sqrt{\frac{2}{7300}} = 0,017$ ganger farten til elektronet. Elektronet går 60 ganger så fort.` },
    { grad: 4, sp: r`I eksempelet «Elektronstrålen» byttes elektronene ut med protoner som akselereres over de samme 2000 V (med motsatt fortegn). Hvor mye bøyes *de* av? Finn svaret ved å vise at $y = \frac{UL^2}{4dU_0}$, der $U_0$ er akselerasjonsspenningen.`, svar: r`$y = \frac{1}{2} \cdot \frac{eU}{md} \cdot \frac{L^2}{v^2}$ og $v^2 = \frac{2eU_0}{m}$. Både $m$ og $e$ forkortes, og $y = \frac{UL^2}{4dU_0} = \frac{100 \cdot 0,050^2}{4 \cdot 0,020 \cdot 2000} = 1,6$ mm.
Protonene bøyes like mye, men mot den negative plata. De går saktere, men er til gjengjeld tyngre.` },
    { grad: 5, sp: r`Elektronene i oppgaven over går inn midt mellom platene. Hvor stor spenning mellom platene er den største som slipper dem ut på den andre siden? Hvor stor avbøyning på skjermen gir det? Drøft hvorfor kanteffektene betyr mer jo kortere platene er.`, svar: r`Største avbøyning er $\frac{d}{2} = 1,0$ cm: $U = \frac{4dU_0y}{L^2} = \frac{4 \cdot 0,020 \cdot 2000 \cdot 0,010}{0,050^2} = 640$ V.
$\tan\alpha = \frac{UL}{2dU_0} = 0,40$, så avbøyningen på skjermen er $1,0 + 0,40 \cdot 20 = 9,0$ cm.
Feltet stopper ikke brått ved kanten av platene, men buer ut omtrent en plateavstand til hver side. Er platene bare et par ganger så lange som avstanden mellom dem, er det en stor del av hele strekningen, og $E = \frac{U}{d}$ passer dårlig der.` }
  ] },
  { navn: "Test deg selv", km: "KM5138 KM5116", inn: [
    r`Nå har du to felt å holde styr på. De ligner så mye at det lønner seg å lære dem sammen, og så merke seg de få stedene der de er ulike.`,
    { tab: [["", "Gravitasjon", "Elektrisk"], ["virker på", "masse", "ladning"], ["kraft", "$\\frac{GMm}{r^2}$", "$\\frac{k_eQq}{r^2}$"], ["felt", "$g = \\frac{GM}{r^2}$", "$E = \\frac{k_eQ}{r^2}$"], ["potensiell energi", "$-\\frac{GMm}{r}$", "$\\frac{k_eQq}{r}$"], ["fortegn", "alltid tiltrekning", "begge deler"], ["kan skjermes", "nei", "ja, med metall"]], t: "Samme oppskrift, ulike råvarer." },
    r`Den potensielle energien i et elektrisk **sentralfelt** har samme form som i gravitasjonsfeltet, og null er fortsatt uendelig langt unna. Med ulike ladninger blir den negativ, som for en satellitt. Med like ladninger blir den *positiv*: Det koster energi å skyve dem sammen, og de farer fra hverandre når du slipper.

Det gir en metode vi kan bruke til å måle noe ingen har sett.`,
    { eks: r`På begynnelsen av 1900-tallet skjøt Ernest Rutherfords gruppe alfapartikler ($q = 2e$) mot gull ($Q = 79e$). Noen få spratt rett tilbake. Hvor nær gullkjernen kommer en alfapartikkel med energien 5,5 MeV?`, navn: "Hvor liten er kjernen?", los: [
      r`**Energibevaring:** Langt unna er all energi kinetisk. Der partikkelen snur, er all energi potensiell: $E_k = \frac{k_eQq}{r}$.`,
      r`**Energien i joule:** $5,5 \cdot 10^6 \cdot 1,60 \cdot 10^{-19}\text{ J} = 8,8 \cdot 10^{-13}\text{ J}$.`,
      r`**Avstanden:** $r = \frac{k_e \cdot 79e \cdot 2e}{E_k} = \frac{8,99 \cdot 10^9 \cdot 158 \cdot (1,60 \cdot 10^{-19})^2}{8,8 \cdot 10^{-13}}\text{ m} = 4,1 \cdot 10^{-14}\text{ m}$.`,
      r`**Rimelig?** Et gullatom er omtrent $3 \cdot 10^{-10}$ m i diameter. All den positive ladningen må altså være samlet i en klump som er flere tusen ganger mindre enn atomet. Resten av atomet er nesten tomt.`] },
    r`Ta et øyeblikk på den siste setningen. Gull er tungt og hardt, og det er nesten bare tomrom. Hva er det da du tar på når du tar på det? Spørsmålet får stå.

### Uten kalkulator

- Dobles den ene ladningen, dobles kraften. Dobles begge, blir den fire ganger så stor.
- Halveres avstanden, blir kraften fire ganger så stor og den potensielle energien dobbelt så stor.
- Fire ganger så høy spenning gir dobbel fart.
- Halv plateavstand med samme spenning gir dobbelt felt, men *samme* energi til den som går hele veien.`,
    { f: haugF(), t: "To protoner ser en haug foran seg, et proton og et elektron ser en brønn. Nullpunktet er uendelig langt unna." },
    r`### To svar på samme spørsmål

*«Et elektron slippes i ro mellom to ladde plater. Beskriv bevegelsen, og forklar hva som skjer med energien.»*`,
    { les: "Middels svar", tekst: r`Elektronet blir tiltrukket av plussplata og går dit med konstant fart. Når det er nærmere plussplata, blir det tiltrukket sterkere, så det går fortere og fortere. Energien øker.` },
    { les: "Godt svar", tekst: r`Feltet mellom platene er homogent, så kraften $eE$ er like stor overalt og rettet mot den positive plata, altså mot feltretningen. Elektronet får konstant akselerasjon $\frac{eE}{m}$, og farten øker jevnt. Tyngden er omtrent $10^{14}$ ganger mindre og kan sløyfes. Elektrisk potensiell energi går over til kinetisk energi. Har det gått hele veien, er den kinetiske energien $eU$, uansett hvor langt det er mellom platene. Summen av kinetisk og potensiell energi er konstant.` },
    r`Det middels svaret motsier seg selv: «konstant fart» og «fortere og fortere». Kraften øker heller ikke nær plata. Det ville den gjort nær en *punktladning*. Skriv derfor alltid ned hva slags felt det er, homogent eller sentralt, før du begynner å forklare noe som helst.

Det gode svaret begynner med feltet, går videre til kraften, så til akselerasjonen og farten, og slutter med energien. Den rekkefølgen virker for nesten alle spørsmål om ladninger i felt, også når magnetfeltet kommer med i neste kapittel. Det tar også stilling til tyngden, med et tall, i stedet for å late som om den ikke finnes. Å si *hvorfor* noe kan sløyfes, er en del av svaret.`,
    logg(4, r`Elektriske krefter er rundt $10^{39}$ ganger sterkere enn gravitasjonen mellom de samme partiklene. En ballong slår en planet. Det er spenninger på noen tusen volt, ikke tyngden, som gir elektronene i nordlyset fart.`, r`En oljedråpe *kan* holdes oppe, helt i ro, av tre elektroner. Atomer er nesten tomme.`, r`Hvorfor nordlyset kommer som en ring rundt polene, og ikke over hele jorda. Elektronene blir styrt av noe mer enn elektriske felt.`)
  ], oppg: [
    { grad: 2, sp: r`Uten kalkulator: Kraften mellom to ladninger er 36 µN. Hva blir den hvis a) avstanden tredobles, b) begge ladningene halveres, c) avstanden halveres og den ene ladningen dobles?`, svar: r`a) $\frac{36}{9} = 4$ µN. b) $\frac{36}{4} = 9$ µN. c) $36 \cdot 4 \cdot 2 = 288$ µN.` },
    { grad: 3, sp: r`En røntgenmaskin akselererer elektroner over 60 kV. Finn energien i eV og J. Regn ut farten med formelen i dette kapitlet. Hva forteller svaret om formelen?`, svar: r`60 keV $= 9,6 \cdot 10^{-15}$ J. $v = \sqrt{\frac{2 \cdot 9,6 \cdot 10^{-15}}{9,11 \cdot 10^{-31}}} = 1,45 \cdot 10^8$ m/s, 48 % av lysfarten. Så nær lysfarten gjelder ikke $\frac{1}{2}mv^2$. Riktig svar er lavere (45 %), og hvordan det regnes ut, står i kapittel 7.` },
    { grad: 4, sp: r`En støvpartikkel på $2,0 \cdot 10^{-12}$ kg har ladningen $+3,2 \cdot 10^{-16}$ C og svever mellom to vannrette plater 1,5 cm fra hverandre. a) Hvilken plate er positiv, og hvor stor er spenningen? b) Spenningen dobles brått. Beskriv bevegelsen, og finn akselerasjonen.`, svar: r`a) Kraften må peke opp, og partikkelen er positiv, så den *nederste* plata er positiv. $U = \frac{mgd}{q} = \frac{2,0 \cdot 10^{-12} \cdot 9,81 \cdot 0,015}{3,2 \cdot 10^{-16}} = 920$ V.
b) Den elektriske kraften blir $2mg$ oppover, så summen er $mg$ oppover. Akselerasjonen er 9,81 m/s² *oppover*.` },
    { grad: 5, sp: r`To protoner skal smelte sammen i en stjerne. Da må de så nær hverandre som omtrent $2 \cdot 10^{-15}$ m. a) Hvor stor potensiell energi har de der, i MeV? b) I sentrum av sola har protonene i snitt en kinetisk energi på omtrent 2 keV. Hva skulle du tro om fusjonen i sola? (Svaret på gåten kommer i kapittel 8.)`, svar: r`a) $E_p = \frac{k_ee^2}{r} = \frac{8,99 \cdot 10^9 \cdot (1,60 \cdot 10^{-19})^2}{2 \cdot 10^{-15}} = 1,15 \cdot 10^{-13}$ J = 0,72 MeV.
b) Energien er flere hundre ganger for liten. Selv de raskeste protonene når ikke opp. Etter klassisk fysikk skulle sola ikke lyse. Den lyser. Noe mangler i modellen.` }
  ] }
  ],
  sam: ["$F = \\frac{k_eq_1q_2}{r^2}$. Like ladninger frastøter, ulike tiltrekker. Elektriske krefter er enormt mye sterkere enn gravitasjon, men opphever seg i nøytrale ting.", "$E = \\frac{F}{q}$ peker dit en positiv ladning ville blitt dyttet. Elektroner får kraft mot feltet.", "Flere felt legges sammen som vektorer. Bruk symmetrien først.", "Mellom parallelle plater er feltet homogent, $E = \\frac{U}{d}$.", "$qU = \\frac{1}{2}mv^2$ når farten er mye mindre enn lysfarten. 1 eV er $1{,}60 \\cdot 10^{-19}$ J.", "På tvers av et homogent felt går ladningen i en parabel, som i et kast.", "Millikan fant at ladning kommer i hele antall elementærladninger."],
  samf: samfig4() }
]];

}
