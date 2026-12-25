/* Fysikk 2, kapittel 8. Tegnesakene kommer fra fysikk-2.js */
{
const { r, S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, KULL, MORK, HVIT, BRUN, NATT, P, C, E, R, G, TX, strek, pil, maalpil, fig, seri, terning, pkt, t3, diagram, stabel, krefter, KF, soyler, stolper, flytkort, blande, kode, rute4, samfig, rakettF, satF, folkF, kloden, kryssF, prikkF, buePil, vinkelF, logg } = BOKER["fysikk-2"].v;
/* ---------- Figurene i kapittel 8 ---------- */
const boelge = (x0, x1, y, a, l, f, w = 3) => { const n = Math.round(Math.abs(x1 - x0) / 2), p = Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return [x, y + a * Math.sin((x - x0) / l * 2 * Math.PI)]; }); return strek("M" + p.map(z => z.map(rd).join(" ")).join("L"), f, w); };
const fotonP = (x0, x1, y, f, l = 15) => { const d = Math.sign(x1 - x0); return boelge(x0, x1 - d * 12, y, 7, l * d, f, 3) + pil(x1 - d * 13, y, x1 + d * 2, y, f, 3); };
const aapning8 = () => { const q = terning(88), id = "f8a"; const g = (n, f, t) => `<linearGradient id="${id}${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f}" stop-opacity="0"/><stop offset="${t}" stop-color="${f}" stop-opacity=".9"/><stop offset="1" stop-color="${f}" stop-opacity="0"/></linearGradient>`; let u = ""; for (let i = 0; i < 46; i++) { const x = 20 + i * 8.4, y = 176 + 16 * Math.sin(i * .21) + 6 * Math.sin(i * .7), H = 88 + q() * 34; u += `<rect x="${rd(x)}" y="${rd(y - H)}" width="10" height="${rd(H)}" fill="url(#${id}g)"/><rect x="${rd(x)}" y="${rd(y - H - 74)}" width="10" height="110" fill="url(#${id}r)" opacity=".75"/>`; } return fig(640, 316, `<defs>${g("g", "#4fe08a", .82)}${g("r", "#e0506a", .55)}<clipPath id="${id}"><rect width="640" height="316" rx="10"/></clipPath></defs><g clip-path="url(#${id})">` + R(0, 0, 640, 316, "#0e1a30", 10, 0) + seri(40, () => C(q() * 640, q() * 180, .9 + q(), "#fff", 0)) + u + P("M0 262L60 232L104 250L168 206L214 246L276 222L330 258L420 246L520 262L640 254V320H0Z", "#1b2a3d", 0) + P("M0 280H640V320H0Z", "#c7b48c", 0) + folkF(330, 292, 1.5, "#0b1220") + "</g>" + TX(420, 66, "rødt: over 200 km\n630,0 nm", { s: 18.5, a: "start", f: "#ff9db0" }) + TX(420, 142, "grønt: 100–150 km\n557,7 nm", { s: 18.5, a: "start", f: "#8df0b1" }), "Nordlys over fjell og en strand med en person. Den nederste delen av nordlyset er grønn, 557,7 nanometer, og den øverste er rød, 630,0 nanometer", 620); };
const nivaaF = () => { const linje = (x, b, y, t, u) => strek(`M${x} ${y}H${x + b}`, S, 3) + TX(x - 10, y + 6, t, { s: 17.5, a: "end" }) + (u ? TX(x + b + 8, y + 6, u, { s: 17.5, a: "start", v: 500 }) : ""); const Yo = e => 262 - e * 50, Yh = e => 262 - (e + 13.6) * 15.4; return fig(640, 300, TX(150, 20, "oksygen", { s: 19, v: 700 }) + linje(90, 150, Yo(0), "0") + linje(90, 150, Yo(1.97), "1,97") + linje(90, 150, Yo(4.19), "4,19") + pil(130, Yo(4.19) + 2, 130, Yo(1.97) - 3, "#2f9a5a", 4) + TX(142, (Yo(4.19) + Yo(1.97)) / 2 + 6, "557,7 nm", { s: 18, a: "start", f: "#2f7a4a" }) + pil(130, Yo(1.97) + 2, 130, Yo(0) - 3, ROD, 4) + TX(142, (Yo(0) + Yo(1.97)) / 2 + 6, "630,0 nm", { s: 18, a: "start", f: ROD }) + TX(480, 20, "hydrogen", { s: 19, v: 700 }) + linje(410, 150, Yh(-13.6), "−13,6", "n = 1") + linje(410, 150, Yh(-3.4), "−3,40", "n = 2") + linje(410, 150, Yh(-1.51), "−1,51", "") + strek(`M410 ${Yh(0)}H560`, S, 2, 'stroke-dasharray="6 5"') + TX(568, Yh(0) + 2, "0: fritt", { s: 17.5, a: "start", v: 500 }) + TX(568, Yh(-1.51) + 10, "n = 3", { s: 17.5, a: "start", v: 500 }) + pil(450, Yh(-1.51) + 1, 450, Yh(-3.4) - 2, ROD, 3.6) + TX(462, Yh(-2.45) + 7, "656 nm", { s: 18, a: "start", f: ROD }) + pil(450, Yh(-3.4) + 2, 450, Yh(-13.6) - 3, LILLA, 4) + TX(462, Yh(-8.5) + 6, "122 nm, usynlig", { s: 18, a: "start", f: LILLA }) + TX(320, 294, "energi i eV", { s: 18, v: 500 }), "Energinivåer. Oksygen: nivåer på 0, 1,97 og 4,19 elektronvolt. Hoppet fra 4,19 til 1,97 gir grønt lys på 557,7 nanometer, hoppet fra 1,97 til 0 gir rødt lys på 630,0. Hydrogen: nivåer på −13,6, −3,40 og −1,51 elektronvolt"); };
const comptonF = () => fig(560, 210, fotonP(20, 200, 110, "#6b56a8", 14) + C(224, 110, 13, "#4a7fc0", 2) + strek("M218 110h12", "#fff", 2.4) + strek("M224 110H470", GRA, 1.6, 'stroke-dasharray="6 6"') + G(240, 100, 1, fotonP(0, 170, 0, "#a08bd8", 21), -38) + pil(238, 122, 326, 176, "#3767a8", 4) + vinkelF(224, 110, 74, 0, 38, "θ", { d: 92 }) + TX(110, 84, "λ", { s: 20, i: true, f: LILLA }) + TX(388, 36, "λ′, lengre", { s: 19, a: "start", f: LILLA }) + TX(334, 190, "elektronet får energi", { s: 18, a: "start", f: "#3767a8" }), "Et foton treffer et elektron i ro. Fotonet går videre skrått opp med lengre bølgelengde, og elektronet farer skrått ned", 500);
const einF = () => { const h = 6.6e-34 / 1.6e-19 * 1e14; return diagram({ b: 580, h: 340, x: [0, 10, 2], y: [-3, 2, 1], xn: "frekvens (10¹⁴ Hz)", yn: "stoppspenning (V)", serier: [{ p: [[0, -2.342], [5.707, 0]], f: ROD, stiplet: true }, { p: [[5.707, 0], [9.6, .4104 * 9.6 - 2.342]], f: ROD }, { p: [[8.219, 1.02], [7.407, .71], [6.881, .49], [6.098, .15]], f: KULL, linje: false, punkt: true }], ekstra: (X, Y) => TX(X(.3), Y(-2.342) + 26, "−W/e", { s: 18, a: "start", f: ROD, halo: "#fff" }) + TX(X(5.4), Y(0) - 12, "grensefrekvens", { s: 18, a: "end", halo: "#fff" }) + TX(X(3), Y(-1.7), "stigningstall h/e", { s: 18, a: "start", f: ROD, halo: "#fff" }), alt: "Stoppspenningen mot frekvensen: fire målepunkter på en rett linje som skjærer frekvensaksen ved 5,7 ganger ti i fjortende og spenningsaksen ved −2,34 volt" }); };
const spalteF = () => { const q = terning(4711), I = x => { const a = x * 1.05, s = Math.abs(a) < 1e-6 ? 1 : Math.sin(a) / a; return s * s * Math.cos(x * 5.2) ** 2; }; const prikk = (n, b, h) => { let d = ""; for (let i = 0; i < n;) { const x = (q() * 2 - 1) * 3; if (q() < I(x)) { d += `M${rd(b / 2 + x / 3 * b / 2)} ${rd(4 + q() * (h - 8))}h.1`; i++; } } return d; }; const del = (x, n, w) => G(x, 0, 1, R(0, 0, 200, 170, "#101d33", 4, 0) + `<path d="${prikk(n, 200, 170)}" stroke="#ffe08a" stroke-width="${w}" stroke-linecap="round" fill="none"/>` + TX(100, 196, `${n} elektroner`, { s: 18.5 })); return fig(640, 206, del(0, 12, 4) + del(220, 150, 3.2) + del(440, 1500, 2), "Skjermen bak to spalter etter 12, 150 og 1500 elektroner. Først ser prikkene tilfeldige ut. Etter hvert viser det seg tydelige striper"); };
const pakkeF = () => { const p2 = Array.from({ length: 241 }, (_, i) => { const x = i; return [370 + x, 62 + 34 * Math.exp(-(((x - 120) / 26) ** 2)) * Math.sin((x - 120) / 15 * 2 * Math.PI + 1.57)]; }); return fig(640, 176, boelge(10, 280, 62, 26, 27, BLA, 3) + strek("M" + p2.map(z => z.map(rd).join(" ")).join("L"), BLA, 3) + TX(145, 124, "skarp bølgelengde", { s: 18.5 }) + TX(145, 150, "Hvor er den? Overalt.", { s: 18, v: 500 }) + TX(490, 124, "skarp posisjon", { s: 18.5 }) + TX(490, 150, "Hvilken bølgelengde? Mange.", { s: 18, v: 500 }), "Til venstre en lang, jevn bølge med tydelig bølgelengde. Til høyre en kort bølgepakke på ett sted"); };
const atomE = () => diagram({ b: 580, h: 350, x: [0, 20, 5], y: [-40, 40, 20], xn: "størrelsen på atomet, r (10⁻¹¹ m)", yn: "energi (eV)", serier: [{ p: pkt(r => 381.9 / r / r, 3.1, 20, 80), f: ORANSJE, navn: "kinetisk", sted: [6.4, 26] }, { p: pkt(r => -143.84 / r, 3.6, 20, 80), f: BLA, navn: "potensiell", sted: [8.4, -27] }, { p: pkt(r => 381.9 / r / r - 143.84 / r, 2.03, 20, 160), f: ROD, w: 4 }], ekstra: (X, Y) => C(X(5.3), Y(-13.54), 6, KULL, 1.6) + TX(X(8.4), Y(-5), "sum", { s: 18, f: ROD, halo: "#fff" }) + strek(`M${rd(X(5.3))} ${rd(Y(-13.5))}V${rd(Y(-40))}`, S, 1.8, 'stroke-dasharray="5 6"') + TX(X(5.3) + 8, Y(-36), "5,3", { s: 18, a: "start", halo: "#fff" }), alt: "Energien i et hydrogenatom mot størrelsen. Den kinetiske energien stiger bratt når atomet blir lite, den potensielle faller. Summen har et bunnpunkt på −13,5 elektronvolt ved 5,3 ganger ti i minus ellevte meter" });
const tunnelF = () => { const K = .035, x1 = 270, x2 = 340, p = []; for (let x = 20; x <= x1; x += 2) p.push([x, 120 - 34 * Math.sin((x - x1) / 26 * 2 * Math.PI + 2.2)]); const a0 = 34 * Math.sin(2.2); for (let x = x1; x <= x2; x += 2) p.push([x, 120 - a0 * Math.exp(-K * (x - x1))]); const a1 = a0 * Math.exp(-K * (x2 - x1)); for (let x = x2; x <= 580; x += 2) p.push([x, 120 - a1 * Math.cos((x - x2) / 26 * 2 * Math.PI)]); return fig(620, 236, R(x1, 34, x2 - x1, 156, "#d9d2c4", 0, 2) + strek("M20 190H600", S, 2.2) + strek(`M20 120H600`, GRA, 1.4, 'stroke-dasharray="5 6"') + strek("M" + p.map(z => z.map(rd).join(" ")).join("L"), BLA, 3.4) + TX(305, 24, "vegg: 10 eV", { s: 18 }) + TX(140, 62, "elektron: 5,5 eV", { s: 18, f: BLA }) + TX(470, 84, "en liten sjanse", { s: 18, f: BLA }) + maalpil(x1, 208, x2, 208) + TX((x1 + x2) / 2, 232, "0,10 nm", { s: 18 }), "En bølge møter en vegg som er høyere enn energien til elektronet. Inne i veggen avtar bølgen raskt, og på den andre siden fortsetter den med liten høyde", 560); };
const stmF = () => fig(540, 220, seri(11, i => C(60 + i * 40, 188, 19, "#d9b04a", 2)) + C(220, 154, 19, "#8fb3db", 2) + P("M232 20H288L266 96Q260 116 254 96Z", "#a7b0ba", 2.4) + seri(4, i => strek(`M260 ${114 + i * 10}v5`, BLA, 3)) + TX(300, 60, "spiss", { s: 18, a: "start" }) + TX(290, 134, "elektronene tunnelerer", { s: 18, a: "start", f: BLA }) + TX(4, 60, "0,1 nm nærmere:\nni ganger så stor strøm", { s: 18, a: "start", v: 500 }), "Et sveipetunnelmikroskop: en metallspiss rett over en rekke atomer. Elektroner tunnelerer over gapet", 480);
const pauliF = () => { const v = (x, t, n, f) => G(x, 0, 1, seri(4, i => strek(`M20 ${200 - i * 46}H150`, S, 2.6)) + n.map(([l, k]) => C(k === 1 ? 85 : 64 + k * 42, 200 - l * 46 - 10, 9, f, 1.8)).join("") + TX(85, 236, t, { s: 18.5 })); return fig(620, 246, v(0, "uten Pauli", [[0, -.4], [0, 0.05], [0, .5], [0, .95], [0, 1.4]], "#c7ccd2") + v(210, "med Pauli", [[0, .25], [0, .8], [1, .25], [1, .8], [2, .25]], "#4a7fc0") + TX(400, 60, "Hvert nivå har plass\ntil to elektroner.", { s: 18, a: "start" }) + TX(400, 126, "Resten må opp, og det\nkoster energi.", { s: 18, a: "start", v: 500 }), "Fem elektroner i en trang boks. Uten Pauli-prinsippet ville alle ligget i det laveste nivået. Med prinsippet er det to i hvert nivå, så de siste må ha høyere energi", 580); };
const iceF = () => fig(600, 330, R(0, 0, 600, 60, "#cfe3f3", 0, 0) + R(0, 60, 600, 270, "#1f3c63", 0, 0) + strek("M0 60H600", "#fff", 3) + R(214, 34, 70, 26, "#c4402f", 2, 2) + TX(249, 26, "Sørpolen", { s: 18 }) + seri(9, i => strek(`M${110 + i * 34} 60V300`, "#7fa9d4", 1.4) + seri(9, j => C(110 + i * 34, 158 + j * 17, 3.6, "#e8eef5", 0))) + strek("M20 322L462 130", "#ffb067", 3.4) + P("M462 130L300 164M462 130L372 242", "none", 2, "#8fd0ff") + seri(5, i => { const x = 206 + i * 48, y = 322 - (x - 20) * .4344; return C(x, y, 9 - Math.abs(i - 3) * 1.2, "none", 2.4, "#8fd0ff"); }) + TX(478, 128, "myon", { s: 18, a: "start", f: "#ffb067" }) + TX(478, 180, "lysglimt", { s: 18, a: "start", f: "#8fd0ff" }) + maalpil(434, 158, 434, 296, "#fff") + TX(446, 256, "1 km", { s: 18, a: "start", f: "#fff" }) + TX(16, 270, "nøytrino", { s: 18, a: "start", f: "#ffd9b5" }), "IceCube: lange kabler med lysdetektorer mellom 1450 og 2450 meter nede i isen på Sørpolen. Et nøytrino kommer nedenfra, treffer en atomkjerne og lager et myon som sender ut blålige lysglimt", 560);
const samfig8 = () => samfig([
  { t: "Foton", f: "#e7eff7", u: fotonP(16, 130, 74, "#e2a100") + TX(150, 80, "E = hf = hc/λ", { s: 20, a: "start" }) + TX(16, 114, "p = h/λ", { s: 20, a: "start" }) + TX(16, 146, "E_{foton} = E_{høy} − E_{lav}", { s: 19, a: "start" }) },
  { t: "Fotoelektrisk effekt", f: "#e7eff7", u: TX(16, 76, "E_k = hf − W", { s: 21, a: "start", f: ROD }) + TX(16, 110, "eU_s = E_k", { s: 20, a: "start" }) + TX(16, 144, "ett foton, ett elektron", { s: 18, a: "start", v: 500 }) },
  { t: "Materiebølger", f: "#fbf0d8", u: TX(16, 76, "λ = h/p", { s: 21, a: "start" }) + boelge(130, 290, 70, 12, 26, BLA, 3) + TX(16, 112, "sannsynlighet,", { s: 18, a: "start", v: 500 }) + TX(16, 138, "ikke en bane", { s: 18, a: "start", v: 500 }) },
  { t: "Uskarphet", f: "#fbf0d8", u: TX(16, 76, "Δx · Δp ≥ h/4π", { s: 21, a: "start", f: ROD }) + TX(16, 110, "trangt gir energi", { s: 18, a: "start", v: 500 }) + TX(16, 138, "derfor har atomer størrelse", { s: 18, a: "start", v: 500 }) },
  { t: "Bare for små ting", f: "#eaf4ec", u: TX(16, 72, "superposisjon", { s: 18.5, a: "start" }) + TX(16, 100, "sammenfiltring", { s: 18.5, a: "start" }) + TX(16, 128, "tunnelering", { s: 18.5, a: "start" }) + TX(16, 156, "Pauli-prinsippet", { s: 18.5, a: "start" }) },
  { t: "Partikler", f: "#eaf4ec", u: TX(16, 74, "proton = uud", { s: 20, a: "start" }) + TX(16, 106, "nøytron = udd", { s: 20, a: "start" }) + TX(16, 142, "kvarker, leptoner, bosoner", { s: 18, a: "start", v: 500 }) }
], "Seks ruter: fotonet, fotoelektrisk effekt, materiebølger, uskarphetsrelasjonen, kvantevirkninger og partikler");
BOKER["fysikk-2"].mer = [...(BOKER["fysikk-2"].mer || []), () => [
{ navn: "Kvantefysikk", f: aapning8(),
  laer: ["regne på fotoner og på lyset fra atomer som skifter energinivå", "forklare fotoelektrisk effekt, og finne Plancks konstant fra målinger", "regne ut bølgelengden til partikler og forklare dobbeltspalteforsøket", "bruke uskarphetsrelasjonen til å forklare hvorfor atomer har en størrelse", "beskrive superposisjon, sammenfiltring og tunnelering, og hvor de brukes", "beskrive Standardmodellen og bruke bevaringslover på partikkelreaksjoner"],
  inn: [
    r`Forrige kapittel sluttet i sanden. Du står på den. Sanden er atomer, atomene er nesten tomme, og likevel går du ikke rett gjennom. Vi kunne ha svart «fordi elektronene frastøter hverandre» og vært ferdige. Men det svaret holder ikke. Et atom har like mye pluss som minus, så to atomer burde ikke merke stort til hverandre før de var inne i hverandre. Og hvorfor faller ikke elektronene ned i kjernen, når kjernen trekker så hardt?

Fysikken fra kapittel 1 til 7 har ikke noe svar. Den kan ikke engang forklare fargen på nordlyset. Skal et atom virke, må vi gi slipp på noe vi har brukt på hver eneste side til nå: at ting *har* en posisjon og en fart.

Det er greit å synes at dette er rart. Alle gjør det. Regnestykkene er til gjengjeld enklere enn i de forrige kapitlene, og på det beste stemmer svarene med målingene på tolv siffer.`
  ],
  del: [
  { navn: "Fargen på nordlyset", ferd: ["fy2-foton"], km: "KM5121", antall: [1, 1, 1, 1, 1], inn: [
    r`Lys er en bølge. Det vet du fra Fysikk 1. Men lys gir fra seg energi i *porsjoner*, og en slik porsjon heter et **foton**. Det finnes ikke halve fotoner.`,
    { regel: r`Energien til ett foton med frekvensen $f$ og bølgelengden $\lambda$:

$$E = hf = \frac{hc}{\lambda}$$

$h = 6,63 \cdot 10^{-34}$ J·s er **Plancks konstant**. Fotonet har ikke masse, men det har **bevegelsesmengde**: $p = \frac{h}{\lambda}$.`, navn: "Fotonet" },
    r`Fargen bestemmer hvor stor porsjonen er. Lysstyrken bestemmer hvor *mange* det er. De to blandes ofte sammen, og nesten alt i dette kapitlet handler om å holde dem fra hverandre. En svak ultrafiolett lampe sender ut få og store porsjoner. Et bål sender ut enormt mange små. Bålet varmer mest, men det er bare lampa som kan gi deg solbrent hud.

Porsjonene kom inn i fysikken i 1900, da Max Planck måtte anta dem for å forklare fargen på glødende ting. Han trodde selv det var et regnetriks. Fem år senere foreslo Einstein at de var virkelige.

Det er greit å kunne regne raskt mellom bølgelengde og elektronvolt: $E = \frac{1240\text{ eV·nm}}{\lambda}$. Synlig lys ligger mellom 1,8 eV (rødt) og 3,1 eV (fiolett).`,
    { eks: r`En grønn laserpeker sender ut 1,0 mW lys med bølgelengden 532 nm. Hvor mange fotoner er det i sekundet?`, navn: "Regn av porsjoner", los: [
      r`**Ett foton:** $E = \frac{hc}{\lambda} = \frac{6,63 \cdot 10^{-34} \cdot 3,00 \cdot 10^8}{532 \cdot 10^{-9}}\text{ J} = 3,74 \cdot 10^{-19}\text{ J} = 2,34\text{ eV}$.`,
      r`**Antall per sekund:** $\frac{1,0 \cdot 10^{-3}}{3,74 \cdot 10^{-19}} = 2,7 \cdot 10^{15}$.`,
      r`**Rimelig?** Med så mange er det ikke rart at lyset ser jevnt ut. Øyet ditt klarer likevel å merke en håndfull fotoner i et helt mørkt rom.`] },
    r`### Atomer har trapp, ikke rampe

Et elektron i et atom kan ikke ha hvilken energi som helst. Det har noen få tillatte **energinivåer**, og det kan hoppe mellom dem. Hopper det ned, sender atomet ut ett foton som har nøyaktig energiforskjellen:

$$hf = E_{\text{høy}} - E_{\text{lav}}$$

Hvert grunnstoff har sine egne nivåer og derfor sine egne farger. Et **spektrum** er et fingeravtrykk. Slik vet vi hva stjerner er laget av uten å ha vært der, og slik kan raketter og kameraer på bakken måle hva som finnes i lufta hundre kilometer oppe.

Motsatt vei virker det også. Et foton med *nøyaktig* riktig energi kan bli tatt opp og løfte elektronet. Et foton med litt for mye eller litt for lite går rett forbi. Atomet gir ikke igjen vekslepenger.`,
    { f: nivaaF(), t: "Energinivåene til oksygen (bare de tre som lager nordlys) og hydrogen. Sammenlign lengden på pilene med bølgelengden." },
    { eks: r`Elektronene i nordlyset slår oksygenatomer opp i høyere nivåer. Nivåene ligger 1,97 eV og 4,19 eV over det laveste. Hvilke farger kan de gi?`, navn: "Grønt og rødt", los: [
      r`**Fra 4,19 til 1,97:** $\Delta E = 2,22\text{ eV}$, og $\lambda = \frac{1240}{2,22}\text{ nm} = 558\text{ nm}$. Det er det grønne.`,
      r`**Fra 1,97 til 0:** $\lambda = \frac{1240}{1,97}\text{ nm} = 630\text{ nm}$. Det er det røde.`,
      r`**Fra 4,19 til 0:** 296 nm. Det er ultrafiolett. Det slipper ikke ned til bakken, og vi kunne ikke sett det uansett.`,
      r`**Rimelig?** Et elektron i nordlyset kommer med 5000 eV. Hvert støt tar noen få titalls eV, så det rekker over hundre slike støt før det er tomt.`] },
    r`Hvorfor er det røde øverst? Oksygenatomet blir sittende i 1,97-nivået i nesten to minutter i snitt før det sender ut sitt røde foton. Det er en evighet for et atom. Lavere enn 200 kilometer er lufta så tett at atomet rekker å støte borti noe annet og miste energien uten å lyse. Det grønne hoppet tar bare 0,7 sekunder og rekker det ned til omtrent 100 kilometer. Fargen på nordlyset forteller altså hvor høyt oppe det er. Den kanten nederst som noen ganger er rosa, kommer fra nitrogen.

I hydrogen er energinivåene $E_n = -\frac{13,6\text{ eV}}{n^2}$. Minusen betyr at elektronet er *bundet*, akkurat som for satellitten i kapittel 3. Er energien null, har det sluppet fri.

### Lys kan dytte

Fotoner har bevegelsesmengde, så lys gir trykk. Et blankt seil på 100 m² i sollyset ved jorda blir dyttet med omtrent 0,9 mN. Det er lite, men det virker hele tida, og seil med sollys som eneste drivkraft er prøvd i rommet.

I 1923 viste Arthur Compton at fotonet støter som en kule. Han sendte røntgenstråling mot elektroner. Strålingen som kom ut på skrå, hadde *lengre* bølgelengde, for fotonet hadde gitt fra seg energi og bevegelsesmengde til elektronet:

$$\lambda' - \lambda = \frac{h}{mc}(1 - \cos\theta)$$`,
    { f: comptonF(), t: "Comptoneffekten. Energi og bevegelsesmengde er bevart i støtet, som mellom to biljardkuler." }
  ], oppg: [
    { grad: 2, sp: r`Et elektron i hydrogen hopper fra nivå 4 til nivå 2. Finn energien og bølgelengden til fotonet. Hvilken farge har det?`, svar: r`$E_4 = -0,85$ eV og $E_2 = -3,40$ eV. $\Delta E = 2,55$ eV. $\lambda = \frac{1240}{2,55} = 486$ nm, blågrønt.` },
    { grad: 3, sp: r`En lampe som brukes til å drepe bakterier, sender ut 254 nm med effekten 8,0 W. a) Finn energien per foton i eV. b) Hvor mange fotoner sendes ut i sekundet? c) Hvorfor dreper den bakterier når en 60 W varmelampe ikke gjør det?`, svar: r`a) $\frac{1240}{254} = 4,9$ eV. b) $\frac{8,0}{7,83 \cdot 10^{-19}} = 1,0 \cdot 10^{19}$.
c) Hvert UV-foton har nok energi til å bryte bindinger i DNA. Fotonene fra varmelampa har under 2 eV hver. De varmer, men ingen av dem kan bryte en slik binding, uansett hvor mange de er.` },
    { grad: 4, sp: r`Hydrogen i grunntilstanden bestråles med elektroner på 12,5 eV. a) Hvilke nivåer kan atomet løftes til? b) Hvilke bølgelengder kan det sende ut etterpå? c) Hva ville vært annerledes med *fotoner* på 12,5 eV?`, svar: r`a) Til nivå 2 trengs 10,2 eV og til nivå 3 trengs 12,1 eV. Nivå 4 krever 12,75 eV, så bare 2 og 3.
b) $3 \rightarrow 2$: 1,89 eV, 656 nm. $2 \rightarrow 1$: 10,2 eV, 122 nm. $3 \rightarrow 1$: 12,1 eV, 103 nm.
c) Elektronet kan gi fra seg *noe* av energien og beholde resten. Et foton må gi fra seg alt eller ingenting. 12,5 eV passer ikke med noe hopp, så atomet tar ikke imot fotonet.` },
    { grad: 5, sp: r`Et røntgenfoton på 60 keV spres 90° i et elektron i ro. a) Finn bølgelengden før og etter. b) Finn den kinetiske energien elektronet får. c) Hvorfor merkes ikke comptoneffekten med synlig lys?`, svar: r`a) $\lambda = \frac{1,240}{60}\text{ nm} = 20,7$ pm. $\frac{h}{mc} = 2,43$ pm, så $\lambda' = 23,1$ pm.
b) $E' = \frac{1240}{0,0231}\text{ eV} = 53,7$ keV. Elektronet får 6,3 keV.
c) Endringen er høyst $2 \cdot 2,43 = 4,9$ pm. For lys på 500 nm er det en hundretusendel, altfor lite til å synes.` }
  ] },
  { navn: "Lyset som slår løs", ferd: ["fy2-fotoelektrisk"], km: "KM5121 KM5117", antall: [1, 1, 1, 1, 1], inn: [
    r`Lys kan slå elektroner løs fra et metall. Det er fotoelektrisk effekt, og på slutten av 1800-tallet var den en irriterende liten gåte. Fire ting ble målt, og alle stred mot bølgeteorien:

- Svakt ultrafiolett lys virker. Sterkt rødt lys gjør det ikke, uansett hvor sterkt.
- Sterkere lys gir *flere* elektroner, men ikke raskere.
- Høyere frekvens gir raskere elektroner.
- Elektronene kommer med en gang. Var lys en jevn strøm av energi, burde svakt lys trenge tid på å fylle opp.

Einstein løste den i 1905 med én tanke: Lyset kommer i porsjoner. **Ett foton treffer ett elektron**, og gir det alt eller ingenting.`,
    { regel: r`$$E_k = hf - W$$

$W$ er **løsrivningsarbeidet**, energien det koster å komme ut av metallet. $E_k$ er energien til de raskeste elektronene.

Lyset virker bare når $hf \geq W$. **Grensefrekvensen** er $f_g = \frac{W}{h}$.`, navn: "Fotoelektrisk effekt" },
    r`Tenk på en automat som tar 20 kroner. Den tar imot en tjuekrone og gir deg ingenting for hundre kronestykker, for den tar bare én mynt om gangen. Har du en hundrelapp, får du varen og 80 kroner i retur. Det røde lyset er en bøtte med kronestykker.

Bildet forklarer alle de fire punktene. Fargen er størrelsen på mynten, og den avgjør om du får noe i det hele tatt. Lysstyrken er hvor mange mynter du har, og den avgjør hvor mange varer det blir. Vekslepengene er den kinetiske energien, og de avhenger bare av mynten. Og automaten svarer med en gang, enten du har én mynt eller tusen.`,
    { sim: "fotoelektrisk", o: { m: "na", l: 400, n: 3 }, tid: 1.5, t: "Fiolett lys på 400 nm mot natrium. Hvert foton har 3,1 eV, og 2,36 av dem går med til å komme løs." },
    { eks: r`Ultrafiolett lys på 300 nm treffer kalsium, der løsrivningsarbeidet er 2,87 eV. a) Finn den største farten elektronene får. b) Hvilken bølgelengde er den lengste som virker?`, navn: "Ut av metallet", los: [
      r`**a) Fotonet:** $\frac{1240}{300}\text{ eV} = 4,13\text{ eV}$. **Elektronet:** $E_k = 4,13\text{ eV} - 2,87\text{ eV} = 1,26\text{ eV} = 2,0 \cdot 10^{-19}\text{ J}$.`,
      r`**Farten:** $v = \sqrt{\frac{2E_k}{m}} = \sqrt{\frac{2 \cdot 2,0 \cdot 10^{-19}}{9,11 \cdot 10^{-31}}}\text{ m/s} = 6,7 \cdot 10^5\text{ m/s}$.`,
      r`**b)** Når $E_k = 0$, er $\lambda = \frac{1240}{2,87}\text{ nm} = 432\text{ nm}$, fiolett.`,
      r`**Rimelig?** Farten er 0,2 % av lysfarten, så $\frac{1}{2}mv^2$ holder.`] },
    r`### Å måle Plancks konstant

Hvordan måler man energien til elektroner som farer ut av en metallplate? Man bremser dem. Sett en plate rett overfor og gjør den negativ. Skru opp spenningen til de aller raskeste akkurat ikke når fram. Da er $eU_s = E_k$, der $U_s$ er **stoppspenningen**. Sett det inn:

$$U_s = \frac{h}{e}f - \frac{W}{e}$$

Det er likningen for en rett linje. Mål $U_s$ for flere farger, tegn, og les av.`,
    { tab: [["$\\lambda$ (nm)", "$f$ ($10^{14}$ Hz)", "$U_s$ (V)"], ["365", "8,22", "1,02"], ["405", "7,41", "0,71"], ["436", "6,88", "0,49"], ["492", "6,10", "0,15"]], t: "Eksempel på målinger med natrium. Tallene er laget for boka. De fire fargene er skilt ut med filtre foran en kvikksølvlampe." },
    { f: einF(), t: "Målingene fra tabellen med beste rette linje." },
    { eks: r`Regresjon på målingene gir $U_s = 4,10 \cdot 10^{-15}f - 2,34$ (SI-enheter). Finn Plancks konstant, løsrivningsarbeidet og grensefrekvensen.`, navn: "Les linja", los: [
      r`**Plancks konstant:** $h = 4,10 \cdot 10^{-15} \cdot 1,60 \cdot 10^{-19}\text{ J·s} = 6,6 \cdot 10^{-34}\text{ J·s}$.`,
      r`**Løsrivningsarbeidet:** $W = 2,34\text{ eV}$, fra skjæringen med spenningsaksen.`,
      r`**Grensefrekvensen:** $f_g = \frac{2,34}{4,10 \cdot 10^{-15}}\text{ Hz} = 5,7 \cdot 10^{14}\text{ Hz}$.`,
      r`**Rimelig?** Tabellverdien for $h$ er 6,63, så avviket er under 1 %. Punktene spriker omtrent 0,01 V fra linja, og det gir en usikkerhet i $h$ på omtrent 0,2. Bytter du natrium med et annet metall, får du en linje med *samme* stigning, bare flyttet.`] },
    r`Robert Millikan, han med oljedråpene, brukte ti år på dette forsøket. Han var overbevist om at Einstein tok feil. Målingene ga Einstein rett, og Millikan publiserte dem likevel. Det er god forskning: å la målingene vinne over det man tror. Nobelprisen fikk han for dette og for oljedråpene. Einstein hadde da allerede fått sin, for forklaringen av fotoelektrisk effekt og ikke for relativitetsteorien.

Effekten er i bruk i alt fra solceller til kameraer, selv om elektronene der bare blir løftet til et høyere nivå inne i materialet og ikke farer ut.`,
    { gjor: r`**Mål:** Anslå Plancks konstant med lysdioder.

**Utstyr:** fire lysdioder med kjent bølgelengde (rød, gul, grønn, blå), regulerbar spenningskilde 0–5 V, motstand på 330 Ω i serie, voltmeter, et rør som skygger.

**Slik:** Skru opp spenningen til dioden *akkurat* begynner å lyse, sett gjennom røret i et mørkt rom. Les av spenningen over dioden. Energien $eU$ er da omtrent $hf$. Tegn $U$ mot $f$ og finn stigningstallet.

**Drøft:** Hvem avgjør at den «akkurat lyser»? La to personer måle uten å se hverandres tall. Går linja gjennom origo? Hva betyr det hvis den ikke gjør det?

**Risiko:** Uten seriemotstand kan dioden bli ødelagt. Ikke se rett inn i sterke dioder.`, navn: "Forsøk: h med lysdioder (på skolen)" }
  ], oppg: [
    { grad: 2, sp: r`Løsrivningsarbeidet for sink er 4,3 eV. Hva skjer når sink blir bestrålt med a) sterkt blått lys på 450 nm og b) svakt ultrafiolett lys på 254 nm?`, svar: r`a) Fotonene har 2,8 eV. Ingen elektroner løsner. b) Fotonene har 4,9 eV. Elektroner løsner med inntil 0,6 eV, men det blir få av dem siden lyset er svakt.` },
    { grad: 3, sp: r`En måling gir stoppspenningen 1,30 V når bølgelengden er 350 nm. Finn løsrivningsarbeidet. Hva blir stoppspenningen hvis lysstyrken dobles? Hva hvis bølgelengden halveres?`, svar: r`$W = \frac{1240}{350} - 1,30 = 2,24$ eV. Dobbel styrke: fortsatt 1,30 V, men dobbelt så mange elektroner. Halv bølgelengde: $7,09 - 2,24 = 4,8$ V.` },
    { grad: 4, sp: r`Tegn (i samme diagram) grafen av $E_k$ mot $f$ for to metaller med løsrivningsarbeid 2,0 eV og 4,0 eV. Forklar hva som er likt, og hva som er ulikt. Hvordan kan diagrammet brukes til å avgjøre hvilket metall en ukjent plate er laget av?`, svar: r`To parallelle linjer med stigningstall $h$. De skjærer frekvensaksen i $4,8 \cdot 10^{14}$ Hz og $9,7 \cdot 10^{14}$ Hz og (forlenget) energiaksen i −2,0 og −4,0 eV. Mål stoppspenningen for minst to frekvenser, tegn punktene inn, og les av skjæringspunktet. Det gir $W$, som kan sammenlignes med en tabell.` },
    { grad: 5, sp: r`En lampe på 1,0 W lyser likt i alle retninger. 3,0 m unna er det en natriumplate. Anta (som i bølgeteorien) at et atom fanger opp lyset som treffer en sirkel med radius 0,10 nm. a) Hvor lang tid ville det tatt å samle 2,36 eV? b) Målinger viser at det tar mindre enn en milliarddels sekund. Hva forteller det?`, svar: r`a) Intensiteten er $\frac{1,0}{4\pi \cdot 3,0^2} = 8,8 \cdot 10^{-3}$ W/m². Arealet er $3,1 \cdot 10^{-20}$ m². Effekten er $2,8 \cdot 10^{-22}$ W. $t = \frac{2,36 \cdot 1,60 \cdot 10^{-19}}{2,8 \cdot 10^{-22}} = 1,4 \cdot 10^3$ s, over tjue minutter.
b) Energien blir ikke samlet opp jevnt. Den kommer samlet, i ett foton. De fleste atomene får ingenting, og noen få får alt på en gang.` }
  ] },
  { navn: "Partikler som bølger", ferd: ["fy2-materiebolger"], km: "KM5121", antall: [1, 1, 1, 1, 1], inn: [
    r`Lys, som vi trodde var en bølge, oppfører seg som partikler når det gir fra seg energi. I 1924 snudde Louis de Broglie på det i doktoravhandlingen sin. Hva om elektroner, som vi trodde var partikler, også er bølger? Sensorene var usikre på om de skulle godkjenne den. De spurte Einstein.`,
    { regel: r`Alt som har bevegelsesmengde $p$, har en bølgelengde

$$\lambda = \frac{h}{p} = \frac{h}{mv}$$

Den siste likheten gjelder når farten er mye mindre enn lysfarten.`, navn: "De Broglies bølgelengde" },
    { eks: r`Finn bølgelengden til a) et elektron akselerert over 1000 V og b) en fotball på 0,43 kg i 25 m/s.`, navn: "Fra atom til fotball", los: [
      r`**a)** $p = mv = \sqrt{2meU} = \sqrt{2 \cdot 9,11 \cdot 10^{-31} \cdot 1,60 \cdot 10^{-19} \cdot 1000}$ $\text{ kg·m/s} = 1,71 \cdot 10^{-23}\text{ kg·m/s}$.`,
      r`**Bølgelengden:** $\lambda = \frac{6,63 \cdot 10^{-34}}{1,71 \cdot 10^{-23}}\text{ m} = 3,9 \cdot 10^{-11}\text{ m}$. Det er mindre enn et atom.`,
      r`**b)** $\lambda = \frac{6,63 \cdot 10^{-34}}{0,43 \cdot 25}\text{ m} = 6,2 \cdot 10^{-35}\text{ m}$.`,
      r`**Rimelig?** Bølgeegenskaper viser seg når bølgelengden er omtrent like stor som det bølgen møter. For elektronet finnes det noe slikt: atomer i en krystall. For fotballen finnes det ingenting, ikke engang i prinsippet, som er så lite. Derfor er fotball et klassisk spill.`] },
    r`I 1927 sendte Clinton Davisson og Lester Germer elektroner på 54 eV mot en nikkelkrystall. De kom tilbake i bestemte retninger, akkurat som røntgenstråling gjør. Regnestykket ga 0,17 nm fra krystallen og 0,17 nm fra de Broglie. Elektroner *er* bølger.

Et vanlig mikroskop kan ikke vise noe mye mindre enn bølgelengden til lyset, rundt 500 nm. Et **elektronmikroskop** bruker elektroner. Med 100 000 V er bølgelengden 0,004 nm, og da kan man se enkeltatomer.

### Ett om gangen

Send elektroner mot en plate med to smale spalter. På skjermen bak kommer det striper, som for lys. Det er **interferens**: Der bølgene fra de to spaltene er i takt, blir det sterkt. Der de er i utakt, blir det ingenting. Avstanden mellom stripene følger den samme formelen som for lys, $\Delta y = \frac{\lambda a}{d}$, der $d$ er avstanden mellom spaltene og $a$ avstanden til skjermen.

Så langt er det bare en bølge. Men skru ned strålen til det bare er *ett eneste* elektron i apparatet om gangen. Det har ingen å interferere med. Hva skjer?`,
    { f: spalteF(), t: "Beregnet, men slik så det ut da forsøket ble gjort i Japan i 1989." },
    r`Hvert elektron lager én liten prikk. Alltid et helt elektron, alltid på ett sted. Prikkene ser tilfeldige ut. Så, etter noen hundre, kommer stripene fram.

Tenk på hva det betyr. Det finnes steder på skjermen der ingen elektroner lander når begge spaltene er åpne, men der de *gjerne* lander når bare den ene er det. Å åpne en dør til gjør at færre kommer fram. Hvert enkelt elektron må på en eller annen måte forholde seg til begge spaltene, selv om det alltid blir funnet på ett sted.

Beskrivelsen vi bruker, heter **bølgefunksjonen**. Den er ikke en bølge av materie eller en smurt utover-versjon av elektronet. Den gir *sannsynligheten* for å finne elektronet på et sted, og det er den som går gjennom begge spaltene og interfererer.

### Og hvis du kikker?

Sett en detektor ved spaltene, så du vet hvilken vei elektronet tok. Da forsvinner stripene. Du får to vanlige hauger. Ikke fordi noen ser på, og ikke fordi du er klønete, men fordi enhver måling som skiller de to veiene, knytter elektronet til noe annet som «vet». Da finnes ikke de to mulighetene sammen lenger.`,
    { feil: r`Mange tror at stripene kommer av at elektronene støter borti hverandre.`, rett: r`De kommer også når elektronene sendes ett og ett, med lang tid mellom. Det er sannsynlighetsbølgen til *hvert* elektron som interfererer med seg selv.` },
    { tab: [["", "Fotball", "Elektron"], ["posisjon og fart", "har begge", "ikke skarpt samtidig"], ["to åpninger", "tar den ene", "sannsynligheten tar begge"], ["energi i en brønn", "hva som helst", "bestemte nivåer"], ["forutsigelse", "hvor den lander", "sjansen for å lande der"]], t: "Hva som skiller klassiske objekter fra kvanteobjekter." },
    r`Hvor går grensen? Ingen har funnet den. I 2019 fikk en gruppe i Wien molekyler på inntil 2000 atomer til å interferere. Store ting er ikke unntatt fra kvantefysikken. De blir bare så ofte truffet av lys og luft at bølgeegenskapene viskes ut med en gang.`,
    { tenk: r`Hvorfor må et elektronmikroskop ha vakuum inni seg, og hvorfor blir bildet skarpere når spenningen økes?`, svar: r`Luftmolekyler ville spredd elektronene. Høyere spenning gir større bevegelsesmengde og kortere bølgelengde, og da kan mindre detaljer skilles.` }
  ], oppg: [
    { grad: 2, sp: r`Finn bølgelengden til et proton med farten $2,0 \cdot 10^5$ m/s. Hvilken fart må et elektron ha for å få den samme bølgelengden?`, svar: r`$\lambda = \frac{6,63 \cdot 10^{-34}}{1,67 \cdot 10^{-27} \cdot 2,0 \cdot 10^5} = 2,0 \cdot 10^{-12}$ m. Samme bølgelengde krever samme $p$, så farten må være $\frac{1,67 \cdot 10^{-27}}{9,11 \cdot 10^{-31}} = 1833$ ganger større: $3,7 \cdot 10^8$ m/s. Det er over lysfarten, så her må det regnes relativistisk.` },
    { grad: 3, sp: r`Elektroner akselereres over 1000 V og sendes mot to spalter 1,0 µm fra hverandre. Skjermen er 1,0 m bak. Hvor langt er det mellom stripene? Foreslå to måter å gjøre avstanden større på.`, svar: r`$\Delta y = \frac{\lambda a}{d} = \frac{3,9 \cdot 10^{-11} \cdot 1,0}{1,0 \cdot 10^{-6}} = 0,039$ mm. Den blir større med lavere spenning (lengre bølgelengde), mindre spalteavstand eller lengre vei til skjermen.` },
    { grad: 4, sp: r`Vis at bølgelengden til et elektron som er akselerert over spenningen $U$, er $\lambda = \frac{h}{\sqrt{2meU}}$. Hvor stor spenning trengs for at bølgelengden skal bli 0,10 nm? Hva skjer med bølgelengden når spenningen blir fire ganger så stor?`, svar: r`$\frac{p^2}{2m} = eU$ gir $p = \sqrt{2meU}$. $U = \frac{h^2}{2me\lambda^2}$ $= \frac{4,40 \cdot 10^{-67}}{2,92 \cdot 10^{-69}}\text{ V}$ $= 1,5 \cdot 10^2\text{ V}$. Fire ganger så høy spenning gir halv bølgelengde.` },
    { grad: 5, sp: r`En elev skriver: «Elektronet deler seg i to og går gjennom begge spaltene. Når vi ser på det, blir det redd og går gjennom bare én.» Finn det som er galt, og skriv en bedre forklaring på 4–6 setninger.`, svar: r`Galt: Elektronet deler seg ikke (vi finner alltid hele elektroner), og det har ingen følelser. Det er heller ikke bevisst «ser på» som teller.
Bedre: Vi beskriver elektronet med en bølgefunksjon som gir sannsynligheten for å finne det på ulike steder. Den har bidrag fra begge spaltene, og bidragene interfererer. Derfor er noen steder på skjermen mer sannsynlige enn andre. Hvert elektron gir likevel bare ett treff. Setter vi inn en detektor som registrerer veien, blir elektronet knyttet til detektoren, bidragene fra de to spaltene kan ikke lenger interferere, og stripene forsvinner. Det skjer enten noen leser av detektoren eller ikke.` }
  ] },
  { navn: "Hvorfor atomer ikke faller sammen", ferd: ["fy2-usikkerhetsrelasjon"], km: "KM5121", antall: [1, 1, 1, 1, 1], inn: [
    r`Nå kan vi ta gåten fra innledningen. Kjernen drar i elektronet. Etter fysikken i kapittel 4 og 5 burde elektronet gå i ring rundt den, sende ut stråling, miste energi og spiralere inn i kjernen på noen hundredels *nano*sekund. Verden burde vært over før den begynte.

Svaret ligger i noe helt alminnelig ved bølger.`,
    { f: pakkeF(), t: "En bølge kan ikke både ha én bestemt bølgelengde og være på ett bestemt sted." },
    r`Bølgelengde er bevegelsesmengde, $p = \frac{h}{\lambda}$. En bølge med én bestemt bølgelengde har skarp $p$, men er utstrakt over alt. Skal den være samlet på ett sted, må den settes sammen av mange bølgelengder, og da er $p$ uskarp. Du kan velge, men ikke få begge deler. En tone på en orgelpipe har en klar tonehøyde fordi den varer lenge. Et klapp er kort og presist i tid, men har ingen tonehøyde i det hele tatt. Det er den samme sammenhengen, og den har ingenting med kvantefysikk å gjøre før vi sier at *partikler* er beskrevet av bølger.`,
    { regel: r`$$\Delta x \cdot \Delta p \geq \frac{h}{4\pi}$$

$\Delta x$ er uskarpheten i posisjon, og $\Delta p$ er uskarpheten i bevegelsesmengde i samme retning. $\frac{h}{4\pi} = 5,28 \cdot 10^{-35}$ J·s.`, navn: "Uskarphetsrelasjonen (Heisenberg, 1927)" },
    { eks: r`Finn den minste uskarpheten i fart for a) et elektron i et område på størrelse med et atom, $\Delta x = 0,10$ nm, og b) en fotball på 0,43 kg med $\Delta x = 1,0$ µm.`, navn: "Hvem bryr seg?", los: [
      r`**a)** $\Delta p = \frac{5,28 \cdot 10^{-35}}{1,0 \cdot 10^{-10}}\text{ kg·m/s} = 5,3 \cdot 10^{-25}\text{ kg·m/s}$, så $\Delta v = \frac{\Delta p}{m} = 5,8 \cdot 10^5\text{ m/s}$.`,
      r`**b)** $\Delta v = \frac{5,28 \cdot 10^{-35}}{1,0 \cdot 10^{-6} \cdot 0,43}\text{ m/s} = 1,2 \cdot 10^{-28}\text{ m/s}$.`,
      r`**Rimelig?** Farten til elektronet er uskarp med hundretusener av meter i sekundet. Å snakke om en *bane* har ingen mening. Fotballen er uskarp med mindre enn en atombredde på hele universets alder.`] },
    { feil: r`Mange tror at uskarpheten skyldes dårlige måleinstrumenter, eller at vi dytter på partikkelen når vi måler.`, rett: r`Den er en egenskap ved naturen. Elektronet *har* ikke en skarp posisjon og en skarp bevegelsesmengde samtidig, enten noen måler eller ikke.` },
    r`### Trangt koster energi

Her er poenget som bærer resten av boka. Steng et elektron inne på et lite område. Da er $\Delta x$ liten, $\Delta p$ må være stor, og elektronet *må* ha kinetisk energi. Jo trangere, jo mer. Bevegelsesmengden er omtrent $\frac{h}{2\pi r}$ når området har størrelsen $r$, og energien er

$$E_k = \frac{p^2}{2m} \approx \frac{h^2}{8\pi^2mr^2}$$

Halv størrelse gir fire ganger så stor kinetisk energi. Den potensielle energien, $-\frac{k_ee^2}{r}$, blir bare dobbelt så lav. Trekker atomet seg sammen, taper det altså på det til slutt.

Sammenlign med en satellitt. Den kan ha hvilken baneradius som helst, og litt luftmotstand får den til å synke litt og litt. For elektronet finnes det en størrelse der det *ikke går an* å ha lavere energi. Grafen viser den som et bunnpunkt.`,
    { f: atomE(), t: "Et atom velger størrelsen med lavest energi. Den er 5,3 · 10⁻¹¹ m, og energien er −13,5 eV." },
    { eks: r`Regn ut den kinetiske, den potensielle og den samlede energien til elektronet i et hydrogenatom med $r = 5,3 \cdot 10^{-11}$ m. Hva skjer hvis atomet klemmes til halv størrelse?`, navn: "Atomet finner sin størrelse", los: [
      r`**Kinetisk:** $\frac{h^2}{8\pi^2mr^2} = \frac{(6,63 \cdot 10^{-34})^2}{8\pi^2 \cdot 9,11 \cdot 10^{-31} \cdot (5,3 \cdot 10^{-11})^2}\text{ J} = 2,18 \cdot 10^{-18}\text{ J} = 13,6\text{ eV}$.`,
      r`**Potensiell:** $-\frac{k_ee^2}{r} = -\frac{8,99 \cdot 10^9 \cdot (1,60 \cdot 10^{-19})^2}{5,3 \cdot 10^{-11}}\text{ J} = -27,1\text{ eV}$. **Sum:** $-13,5\text{ eV}$.`,
      r`**Halv størrelse:** $4 \cdot 13,6\text{ eV} - 2 \cdot 27,1\text{ eV} = 0,2\text{ eV}$. Det koster nesten 14 eV.`,
      r`**Rimelig?** Målt energi er −13,6 eV. At vi traffer så godt, er flaks: Vi valgte $p = \frac{h}{2\pi r}$, dobbelt så mye som det minste relasjonen krever. Et annet valg gir et annet tall, men av samme størrelse. Det er størrelsen regningen forklarer.`] },
    r`Atomet er altså ikke en liten ball med hard kant. Det er en balanse. Den elektriske kraften vil ha elektronet inn, og bølgeegenskapene gjør det dyrt å være trangt. Hele størrelsen på atomet, og dermed på alt annet, er bestemt av $h$, $m$, $e$ og $k_e$. Var Plancks konstant dobbelt så stor, ville atomene vært fire ganger så store, og du også.`,
    { f: F.bilde("elektronsky", { navn: true }), t: "Vi tegner ikke baner, men hvor sannsynlig det er å finne elektronet." },
    r`Elektronet går ikke i bane, og det faller ikke. Det bare *er* der, i en sky, i tilstanden med lavest energi. Det kan ikke gi fra seg mer. Derfor lyser ikke et atom som er i grunntilstanden, og derfor er de like store i dag som for ti milliarder år siden.

Fysikerne har målt dette på mange måter. Selv helium som er kjølt til nesten det absolutte nullpunkt, fryser ikke til is ved vanlig trykk. Atomene er så lette at den bevegelsen de *må* ha når de sitter trangt, er nok til å holde dem flytende. Den bevegelsen kan ikke kjøles bort, for den er ikke varme. Den er prisen for å være på ett sted.`
  ], oppg: [
    { grad: 2, sp: r`Posisjonen til et proton er kjent med $\Delta x = 2,0 \cdot 10^{-12}$ m. Finn den minste uskarpheten i farten.`, svar: r`$\Delta p = \frac{5,28 \cdot 10^{-35}}{2,0 \cdot 10^{-12}} = 2,6 \cdot 10^{-23}$ kg·m/s. $\Delta v = \frac{2,6 \cdot 10^{-23}}{1,67 \cdot 10^{-27}} = 1,6 \cdot 10^4$ m/s.` },
    { grad: 3, sp: r`Lys sendes gjennom en smal spalte. Jo smalere spalten er, jo mer sprer lyset seg på den andre siden. Forklar det med uskarphetsrelasjonen.`, svar: r`Spalten bestemmer posisjonen til fotonet på tvers av retningen: $\Delta x$ er omtrent spaltebredden. Når den blir mindre, må uskarpheten i bevegelsesmengde på tvers bli større. Da spriker retningene mer, og lyset brer seg ut.` },
    { grad: 4, sp: r`Tidlig trodde man at det måtte finnes elektroner inne i atomkjernen. Bruk $p \approx \frac{h}{2\pi r}$ med $r = 5,0 \cdot 10^{-15}$ m. a) Finn bevegelsesmengden. b) Finn energien, som for så raske partikler er $E \approx pc$. c) Elektroner fra beta-stråling har noen få MeV. Hva kan du slutte?`, svar: r`a) $p = 2,1 \cdot 10^{-20}$ kg·m/s. b) $pc = 6,3 \cdot 10^{-12}$ J = 40 MeV.
c) Elektroner som var stengt inne i kjernen, måtte hatt minst 40 MeV, ti ganger mer enn dem vi måler. De kan ikke ha vært der. De blir laget i det øyeblikket kjernen omdannes.` },
    { grad: 5, sp: r`Et myon er 207 ganger så tungt som elektronet og har samme ladning. Det kan ta elektronets plass i et hydrogenatom. Bruk formlene i dette delkapitlet til å finne hvor stort atomet blir, og hvor hardt myonet er bundet. (Se på hvordan $r$ og energien avhenger av $m$.) Hvorfor er slike atomer interessante for fusjon?`, svar: r`Summen $\frac{A}{mr^2} - \frac{B}{r}$ er lavest når $r = \frac{2A}{mB}$, så $r$ er omvendt proporsjonal med massen: $\frac{5,3 \cdot 10^{-11}}{207} = 2,6 \cdot 10^{-13}$ m. Energien er proporsjonal med massen: $-13,6 \cdot 207 = -2,8$ keV.
Atomet er 200 ganger mindre. To kjerner som deler et myon, kommer 200 ganger nærmere hverandre enn i et vanlig molekyl, og da kan de tunnelere sammen og fusjonere selv uten høy temperatur. (Myonet lever dessverre bare 2 µs, så det lønner seg ikke.)` }
  ] },
  { navn: "Både og, og rett gjennom", ferd: ["fy2-kvantesystem"], km: "KM5121", antall: [1, 1, 1, 1, 1], inn: [
    r`Bølgefunksjonen har noen følger som ikke har noe motstykke i den klassiske verden. Her er fire av dem. To av dem har gitt nobelpriser de siste årene. Den siste er grunnen til at det finnes kjemi.

### 1. Superposisjon

En mynt under en kopp er krone eller mynt. Du vet bare ikke hvilken. Et kvanteobjekt med to muligheter kan være i en **superposisjon**, en kombinasjon av begge. Vi skriver tilstanden som

$$\psi = a \cdot \psi_0 + b \cdot \psi_1 \qquad \text{der}\quad a^2 + b^2 = 1$$

Tallene $a$ og $b$ kalles amplituder. Kvadratet av dem er sannsynligheten for å få 0 og 1 når du måler. Målingen gir alltid enten 0 eller 1. Etterpå *er* objektet i den tilstanden.

Hvordan vet vi at det ikke bare er en mynt under en kopp? Fordi amplituder kan ha fortegn, og da kan de oppheve hverandre. Det gjør ikke sannsynligheter. Stripene bak de to spaltene er beviset.`,
    { eks: r`En **kvantebit** har $a = 0,60$ og $b = 0,80$. a) Hva er sannsynligheten for å måle 0? b) Du lager 500 slike og måler alle. Hvor mange 0 venter du, og hvor mye kan tallet variere? c) Du måler den samme kvantebiten en gang til. Hva får du?`, navn: "Å måle en kvantebit", los: [
      r`**a)** $a^2 = 0,36$. (Kontroll: $0,36 + 0,64 = 1$.)`,
      r`**b)** $500 \cdot 0,36 = 180$. Standardavviket er $\sqrt{500 \cdot 0,36 \cdot 0,64} = 11$, så noe mellom 160 og 200 er vanlig.`,
      r`**c)** Det samme som første gang. Målingen endret tilstanden, og superposisjonen er borte.`] },
    r`En **kvantedatamaskin** regner med mange kvantebiter i superposisjon. Den er ikke en raskere vanlig datamaskin. Den er bedre på noen få typer oppgaver, som å simulere molekyler. Problemet er å skjerme kvantebitene, for det minste støt fra omgivelsene fungerer som en måling.

### 2. Sammenfiltring

To fotoner kan lages slik at de har *én* felles tilstand. Mål på det ene, og resultatet er tilfeldig. Mål på det andre på samme måte, og det passer alltid med det første, selv om de er kilometer fra hverandre. De er **sammenfiltret**.`,
    { f: F.bilde("sammenfiltring", { navn: true }), t: "Resultatene er tilfeldige hver for seg, men passer sammen." },
    r`Er det så rart? Legger du en høyrehanske og en venstrehanske i hver sin eske, passer de også sammen. Einstein mente at det måtte være slik: Svaret lå i fotonene fra begynnelsen. I 1964 fant John Bell en måte å prøve det på. Hvis svarene er bestemt på forhånd, kan sammenhengen mellom målinger i ulike retninger ikke være sterkere enn en viss grense. Alain Aspect, John Clauser og Anton Zeilinger målte den og fikk nobelprisen i 2022. Naturen bryter grensen. Fotonene er *ikke* hansker.

Sammenfiltring kan likevel ikke brukes til å sende beskjeder fortere enn lyset. Du kan ikke bestemme hvilket resultat du får, så den andre ser bare tilfeldige tall. Først når dere sammenligner listene, over telefon, ser dere mønsteret.

### 3. Tunnelering

Triller du en ball mot en bakke uten nok fart, ruller den tilbake. Bølgefunksjonen til et elektron stopper derimot ikke brått ved en vegg. Den avtar raskt inne i veggen. Er veggen tynn, er det litt igjen på den andre siden, og da er det en viss sjanse for å finne elektronet *der*.`,
    { f: tunnelF(), t: "Skisse, ikke i riktig mål. Hver tidels nanometer vegg gjør sjansen omtrent ni ganger mindre." },
    r`Sannsynligheten avtar omtrent eksponentielt med tykkelsen, $P \approx e^{-2KL}$, der $K$ øker med massen og med hvor mye energi som mangler. Lette partikler og tynne vegger er alt.

Her er svaret på gåten fra kapittel 4. Protonene i sola mangler energi til å komme nær nok hverandre til å smelte sammen. De tunnelerer det siste stykket. For hvert enkelt støt er sjansen forsvinnende liten, men sola har mange protoner og god tid. Uten tunnelering ville den vært mørk.

Et **sveipetunnelmikroskop** måler strømmen av elektroner som tunnelerer fra en metallspiss til en overflate. Strømmen er så følsom for avstanden at enkeltatomer blir synlige som hauger. Nobelprisen i 2025 gikk til John Clarke, Michel Devoret og John Martinis, som i 1980-årene viste tunnelering i en elektrisk krets som er stor nok til å holde i hånda. Slike kretser er kvantebitene i mange av dagens kvantedatamaskiner.`,
    { f: stmF(), t: "Et sveipetunnelmikroskop måler avstand med en strøm." },
    r`### 4. Pauli-prinsippet

To elektroner kan ikke være i samme tilstand. Det kalles **Paulis utelukkelsesprinsipp**, og det gjelder alle partiklene som stoff er bygd av. I hvert energinivå i en boks er det plass til to, fordi elektroner har en egenskap til, *spinn*, med to mulige verdier. Når nivået er fullt, må neste elektron høyere opp.`,
    { f: pauliF(), t: "Fem elektroner i en trang boks." },
    r`Uten Pauli ville alle elektronene i et gullatom ligget i det laveste nivået, og atomet ville vært knøttlite. Alle grunnstoffene ville vært kjemisk nesten like. Det er dette prinsippet som gir oss periodesystemet.

Tenk også på følgen for to atomer som skyves inn i hverandre. Elektronene kan ikke bruke de samme tilstandene. Noen av dem må opp i energi, og det må noen betale for.

Prinsippet virker i stor skala også. Sirius B, som du møtte i Fysikk 1, er en stjerne som har sluppet opp for brensel. Den har like stor masse som sola og er mindre enn jorda. Ingen varme holder den oppe lenger. Det er elektronene som gjør det, fordi de ikke har flere steder å gå. En teskje av den ville veid over ti tonn.`
  ], oppg: [
    { grad: 2, sp: r`En kvantebit har $a = 0,80$. Finn sannsynligheten for å måle 1. Hvor mange ganger venter du å få 1 på 200 like kvantebiter?`, svar: r`$b^2 = 1 - 0,64 = 0,36$. $200 \cdot 0,36 = 72$ ganger.` },
    { grad: 3, sp: r`Sjansen for at et elektron tunnelerer gjennom en vegg på 0,20 nm er 0,013. Regn som om sannsynligheten avtar eksponentielt. Hva er den for a) 0,10 nm og b) 0,40 nm?`, svar: r`Dobbel tykkelse kvadrerer sannsynligheten. a) $\sqrt{0,013} = 0,11$. b) $0,013^2 = 1,7 \cdot 10^{-4}$.` },
    { grad: 4, sp: r`Spissen i et sveipetunnelmikroskop fører en strøm på 1,0 nA. Strømmen blir ni ganger mindre for hver 0,10 nm avstanden øker. Hvor mye har avstanden endret seg når strømmen er a) 0,50 nA og b) 3,0 nA? Hvorfor må apparatet stå veldig støtt?`, svar: r`Strømmen er $9^{-\Delta L/0,10}$ ganger den første. a) $\Delta L = 0,10 \cdot \frac{\lg 2}{\lg 9} = 0,032$ nm lenger unna. b) $0,10 \cdot \frac{\lg 3}{\lg 9} = 0,050$ nm nærmere.
Et atom er 0,2–0,3 nm. Vibrasjoner på noen hundredels nanometer er nok til å ødelegge bildet.` },
    { grad: 5, sp: r`Amina og Jon får hvert sitt foton fra 1000 sammenfiltrede par. De måler på samme måte og får alltid like svar. a) Kan Amina bruke dette til å sende Jon en melding uten andre hjelpemidler? b) Kan de bruke det til å lage en hemmelig nøkkel? c) Hvordan kan de oppdage at noen har målt på fotonene underveis?`, svar: r`a) Nei. Hun kan ikke velge hva hun får, og Jon ser bare en tilfeldig rekke, akkurat som han ville gjort uansett.
b) Ja. Begge får den samme tilfeldige rekka av 0 og 1, som ingen andre har, og kan bruke den til å låse en melding.
c) De måler noen av parene i andre, tilfeldig valgte retninger og sammenligner svarene åpent. En som har målt underveis, har brutt sammenfiltringen, og da er sammenhengen mellom svarene svakere enn den skal være.` }
  ] },
  { navn: "Alt er laget av dette", ferd: ["fy2-partikler"], km: "KM5115 KM5121", antall: [1, 1, 1, 1, 1], inn: [
    r`Atomer har elektroner og en kjerne. Kjernen er laget av protoner og nøytroner. De er laget av **kvarker**. Der stopper det, så vidt vi vet. Oversikten over de minste bitene heter **Standardmodellen**.`,
    { f: F.bilde("standardmodell", { navn: true }), t: "Alt du kan ta på, er bygd av bare tre av dem: opp-kvark, ned-kvark og elektron." },
    r`Det er tre grupper:

- **Kvarker** (seks) finnes aldri alene. De er pakket sammen to og to eller tre og tre av den sterke kraften.
- **Leptoner** (seks) er elektronet, de to tunge slektningene myon og tau, og tre **nøytrinoer**, som nesten ikke merker noe.
- **Bosoner** formidler kreftene: fotonet den elektromagnetiske, gluonet den sterke, og W og Z den svake. Higgs-bosonet hører til feltet som gir partiklene masse.

Hver partikkel har en **antipartikkel** med samme masse og motsatt ladning. Kvarkene har ladninger som er brøker: opp-typene $+\frac{2}{3}e$ og ned-typene $-\frac{1}{3}e$. Et proton er to opp og en ned (uud): $\frac{2}{3} + \frac{2}{3} - \frac{1}{3} = 1$. Et nøytron er udd: null.

Her er en overraskelse. Legg sammen massene til de tre kvarkene i et proton, og du får omtrent én prosent av protonmassen. Resten er *energi*, fra kvarker og gluoner i vill bevegelse på et trangt sted. Uskarphet og $E_0 = mc^2$ til sammen. Når du går på badevekta, er det mest den energien du veier.`,
    { regel: r`En reaksjon kan bare skje hvis alt dette er likt før og etter:

- energi og bevegelsesmengde
- elektrisk ladning
- **baryontall**: 1 for proton og nøytron, −1 for antipartiklene deres, 0 for elektroner, pioner og fotoner
- **leptontall**: 1 for elektron, myon og nøytrinoer, −1 for antipartiklene deres`, navn: "Bevaringslover" },
    { eks: r`Avgjør om reaksjonene kan skje. a) $n \rightarrow p + e^- + \overline{\nu}$ (et nøytron blir til et proton, et elektron og et antinøytrino). b) $p \rightarrow e^+ + \gamma$ (et proton blir til et positron og et foton).`, navn: "Lov eller ikke?", los: [
      r`**a) Ladning:** $0 = 1 - 1 + 0$. Stemmer. **Baryontall:** $1 = 1 + 0 + 0$. Stemmer. **Leptontall:** $0 = 0 + 1 - 1$. Stemmer. **Energi:** Nøytronet er litt tyngre enn de andre til sammen. Stemmer.`,
      r`Dette er betastråling. En ned-kvark er blitt til en opp-kvark.`,
      r`**b) Ladning:** $1 = 1 + 0$. Stemmer. **Baryontall:** 1 før, 0 etter. **Leptontall:** 0 før, −1 etter. Reaksjonen er forbudt.`,
      r`**Rimelig?** Forskere har passet på titusenvis av tonn vann i flere tiår for å se om et proton noen gang faller fra hverandre. Ingen har sett det. Det er betryggende, siden du er laget av dem.`] },
    r`### Maskinen

De tunge partiklene finnes ikke rundt oss. De må lages, og det koster energi, $E = mc^2$. Ved forskningssenteret **CERN** ved Genève ble protoner sendt rundt i den 27 km lange ringen **LHC** og kollidert med 6,8 TeV hver. En kollisjon har da nok energi til å lage tusenvis av nye partikler, men det er de sjeldne og tunge man er ute etter.

Stor energi er også et godt mikroskop. Bølgelengden til et slikt proton er $\frac{hc}{E} = 1,8 \cdot 10^{-19}$ m, nesten ti tusen ganger mindre enn bredden på protonet selv.

**Higgs-bosonet** ble funnet i 2012 av to forsøk, ATLAS og CMS, nesten femti år etter at det var forutsagt. Det har massen 125 GeV, 133 ganger protonmassen, og lever i omtrent $10^{-22}$ sekunder. Det kommer altså aldri fram til detektoren. Man måler det som blir igjen, og regner bakover. LHC ble slått av sommeren 2026 for å bygges om, og en kraftigere utgave skal starte i 2030.

### Gjester som ikke merkes

I dette øyeblikket går det omtrent 60 milliarder nøytrinoer fra sola gjennom tommelneglen din, hvert sekund. Du merker ingenting, og det gjør nesten ikke jorda heller. Skal man fange et nøytrino, trenger man noe stort og gjennomsiktig.`,
    { f: iceF(), t: "IceCube: en kubikkilometer is med over 5000 lysdetektorer. Sporet kommer nedenfra, tvers gjennom jorda." },
    r`**IceCube** ligger på Sørpolen. Av og til treffer et nøytrino en atomkjerne i isen, og det kommer ut et myon som går fortere enn lyset gjør *i is*. Da lager det en kjegle av blått lys, som smellet fra et overlydsfly. I 2017 kom det et spor med så høy energi at det ikke kunne være fra sola. Teleskoper over hele verden snudde seg i retningen det pekte, og fant en galakse med et aktivt sort hull nesten fire milliarder lysår unna. Nobelprisen i fysikk i 2026 gikk til Francis Halzen for dette arbeidet. Over 450 forskere fra 14 land står bak målingene.

### Det som mangler

Standardmodellen har bestått nesten alle prøver i femti år, og likevel vet alle at den ikke er ferdig. Gravitasjonen er ikke med. **Mørk materie**, som det er fem ganger mer av enn vanlig materie, er ikke med. Og den forklarer ikke hvorfor det finnes noe her i det hele tatt: Universet burde ha startet med like mye materie og antimaterie, og da skulle alt ha blitt til lys.`
  ], oppg: [
    { grad: 2, sp: r`Finn ladningen til partiklene a) uuu, b) $u\overline{d}$ (en opp-kvark og en anti-ned-kvark), c) dds, der sær-kvarken s har ladningen $-\frac{1}{3}e$.`, svar: r`a) $+2e$. b) $\frac{2}{3} + \frac{1}{3} = +1e$ (et positivt pion). c) $-1e$.` },
    { grad: 3, sp: r`Avgjør om reaksjonene kan skje. Hvis ikke, si hvilken lov som brytes. a) $\pi^+ \rightarrow \mu^+ + \nu$. b) $p + p \rightarrow p + p + \pi^+$. c) $p + \overline{p} \rightarrow \gamma + \gamma$.`, svar: r`a) Ja. Ladning 1 = 1, leptontall 0 = −1 + 1 (antimyonet har −1).
b) Nei. Ladningen er 2 før og 3 etter.
c) Ja. Baryontall 1 − 1 = 0, ladning 0.` },
    { grad: 4, sp: r`I isen er lysfarten $\frac{c}{1,31}$. a) Hvor stor fart må et myon minst ha for å gå fortere enn lyset i isen? b) Finn $\gamma$ og den minste totale energien, når hvileenergien er 106 MeV. c) Bryter dette relativitetsteorien?`, svar: r`a) $\frac{c}{1,31} = 0,763c$. b) $\gamma = \frac{1}{\sqrt{1 - 0,763^2}} = 1,55$, så $E = 1,55 \cdot 106 = 164$ MeV. c) Nei. Grensen er lysfarten i *vakuum*. Lyset går saktere i is, og da kan andre være raskere.` },
    { grad: 5, sp: r`Et nøytrino IceCube målte, hadde energien 290 TeV. a) Hvor mange joule er det? b) Sammenlign med den kinetiske energien til en mygg på 2,0 mg som flyr 0,40 m/s. c) Hvorfor er det likevel oppsiktsvekkende?`, svar: r`a) $290 \cdot 10^{12} \cdot 1,60 \cdot 10^{-19}\text{ J}$ $= 4,6 \cdot 10^{-5}\text{ J}$. b) Myggen har $\frac{1}{2} \cdot 2,0 \cdot 10^{-6} \cdot 0,40^2\text{ J}$ $= 1,6 \cdot 10^{-7}\text{ J}$, tre hundre ganger mindre.
c) All energien sitter i *én* partikkel som er mye lettere enn et elektron. Myggen har omtrent $10^{20}$ atomer å dele på. Energien er 40 ganger større enn den til protonene i LHC, så det finnes noe der ute som akselererer partikler mye bedre enn vi klarer.` }
  ] },
  { navn: "Test deg selv", km: "KM5121 KM5115", inn: [
    r`Seks nye begreper er mye, men de henger sammen i én tråd: Lys kommer i porsjoner. Partikler har bølgelengde. Bølger kan ikke være skarpe på både sted og bølgelengde. Derfor koster det energi å være trang, og derfor har atomer størrelse, nivåer og farger.

Kompetansemålet ber deg om to ting: å si hva som *skiller* kvanteobjekter fra klassiske, og å beskrive *situasjoner* der vi ser det. Lær deg minst tre situasjoner så godt at du kan tegne dem, si hva som måles, og si hva en klassisk modell ville gitt i stedet:

- Fotoelektrisk effekt: Rødt lys virker ikke, uansett styrke. En klassisk bølge ville virket til slutt.
- Dobbeltspalten med ett elektron om gangen: striper. Små kuler ville gitt to hauger.
- Spekteret fra en gass: noen få skarpe farger. Klassisk ville det vært en jevn regnbue.
- Tunnelmikroskopet: strøm uten kontakt. Klassisk ville den vært null.

### Hvilken formel?`,
    { tab: [["Spørsmålet nevner", "Tenk"], ["foton, farge, bølgelengde", "$E = \\frac{hc}{\\lambda}$"], ["elektroner ut av metall", "$E_k = hf - W$"], ["bølgelengden til en partikkel", "$\\lambda = \\frac{h}{p}$"], ["innestengt, trangt, uskarp", "$\\Delta x \\cdot \\Delta p \\geq \\frac{h}{4\\pi}$"], ["reaksjon mellom partikler", "bevaringslovene"]], t: "Regn alltid ut $p$ i SI-enheter. Bare energi kan oppgis i eV." },
    { eks: r`Et elektron på 5,0 keV i nordlyset treffer et oksygenatom og løfter det til nivået 4,19 eV. a) Hvilken bølgelengde har elektronet før støtet? b) Hvor stor del av energien mister det? c) Atomet sender ut et grønt foton på 557,7 nm. Hvor mye energi har atomet igjen?`, navn: "Ett støt i nordlyset", los: [
      r`**a)** $p = \sqrt{2meU} = \sqrt{2 \cdot 9,11 \cdot 10^{-31} \cdot 1,60 \cdot 10^{-19} \cdot 5000}$ $\text{ kg·m/s} = 3,82 \cdot 10^{-23}\text{ kg·m/s}$, og $\lambda = \frac{h}{p} = 1,7 \cdot 10^{-11}\text{ m}$.`,
      r`**b)** $\frac{4,19}{5000} = 0,08\,\%$.`,
      r`**c)** Fotonet har $\frac{1240}{557,7}\text{ eV} = 2,22\text{ eV}$. Igjen er det $4,19\text{ eV} - 2,22\text{ eV} = 1,97\text{ eV}$, altså det nivået som gir rødt lys.`,
      r`**Rimelig?** Bølgelengden er mindre enn atomet, så elektronet «ser» detaljer i det. Restenergien går oftest tapt i et støt, siden lufta er tett der det grønne lages.`] },
    { f: F.bilde("foton", { navn: true }), t: "Regn ut bølgelengden til hvert av de fire fotonene ut fra energien. (690, 540, 410 og 250 nm.)" },
    r`### To svar på samme spørsmål

*«Forklar hvorfor elektronet i et hydrogenatom ikke faller inn i kjernen.»*`,
    { les: "Middels svar", tekst: r`Elektronet går i bane rundt kjernen med så stor fart at det ikke faller inn, slik som jorda går rundt sola. Det har bestemte baner som det må følge.` },
    { les: "Godt svar", tekst: r`Et elektron i klassisk bane ville sendt ut stråling og falt inn på en brøkdel av et nanosekund, så planetmodellen kan ikke være riktig. Elektronet har bølgeegenskaper. Er det stengt inne i et lite område, er uskarpheten i posisjon liten, og etter uskarphetsrelasjonen må uskarpheten i bevegelsesmengde være stor. Da har det stor kinetisk energi. Jo mindre atomet er, jo høyere blir den kinetiske energien, og den øker raskere enn den potensielle synker. Den samlede energien er lavest når atomet er omtrent $5 \cdot 10^{-11}$ m. Der er elektronet i grunntilstanden, og det har ingen lavere tilstand å gå til.` },
    r`Det middels svaret bruker en modell som ble forlatt for hundre år siden. Den er fristende fordi den ligner på kapittel 3. Men satellitten *faller* hele tida. Elektronet gjør ikke det. Det er hele forskjellen.

Det gode svaret gjør tre ting. Det sier først hvorfor den gamle modellen ikke holder. Så følger det én kjede av årsaker, fra bølge til uskarphet til energi, uten hopp. Til slutt sammenligner det to energier og sier hvor summen er lavest. Ordet «uskarphet» alene ville ikke gitt uttelling. Det er sammenhengen som er svaret.

Legg også merke til hva som *ikke* står der. Svaret sier ikke at elektronet «vibrerer», «vil» noe eller «blir dyttet ut» av en egen kraft. Det finnes ingen slik kraft. Det er regnskapet som ikke går opp på noen annen måte.`,
    logg(8, r`Fargene på nordlyset er energiforskjeller i oksygen. Atomer har en størrelse fordi det koster energi å stenge inne et elektron.`, r`To elektroner kan ikke være i samme tilstand. Når atomer skyves sammen, må noen opp i energi, og det må noen betale for. En hel stjerne kan bli holdt oppe av det.`, r`Ingen ny fysikk. Alle bitene ligger på bordet. Prøv å sette dem sammen selv før du leser kapittel 10. Hva holder *deg* oppe?`)
  ], oppg: [
    { grad: 2, sp: r`Uten kalkulator: Hva skjer med a) energien til fotonene når bølgelengden dobles, b) antallet fotoner i sekundet når effekten dobles, c) bølgelengden til et elektron når farten dobles, d) bølgelengden til et elektron når akselerasjonsspenningen dobles?`, svar: r`a) Den halveres. b) Det dobles. c) Den halveres. d) Den deles på $\sqrt{2}$.` },
    { grad: 3, sp: r`Et foton og et elektron har begge energien 5,0 eV (for elektronet er det kinetisk energi). Hvem har kortest bølgelengde?`, svar: r`Fotonet: $\frac{1240}{5,0} = 248$ nm. Elektronet: $E_k = 8,0 \cdot 10^{-19}$ J gir $p = \sqrt{2mE_k}$ $= 1,21 \cdot 10^{-24}$ kg·m/s, og $\lambda = 0,55$ nm. Elektronet, 450 ganger kortere.` },
    { grad: 4, sp: r`Et elektron er stengt inne i en boks med lengden $L = 0,50$ nm. Bølgefunksjonen må være null i endene, så lengden må være et helt antall halve bølgelengder. a) Vis at de tillatte energiene er $E_n = \frac{n^2h^2}{8mL^2}$. b) Finn $E_1$ og $E_2$ i eV. c) Hvilken bølgelengde har fotonet når elektronet går fra 2 til 1?`, svar: r`a) $L = n\frac{\lambda}{2}$ gir $\lambda = \frac{2L}{n}$, $p = \frac{nh}{2L}$ og $E = \frac{p^2}{2m} = \frac{n^2h^2}{8mL^2}$.
b) $E_1 = \frac{h^2}{8mL^2}$ $= \frac{4,40 \cdot 10^{-67}}{1,82 \cdot 10^{-48}}\text{ J}$ $= 2,4 \cdot 10^{-19}\text{ J}$ = 1,5 eV. $E_2 = 4E_1 = 6,0$ eV.
c) $\Delta E = 4,5$ eV, $\lambda = \frac{1240}{4,5} = 2,7 \cdot 10^2$ nm.` },
    { grad: 5, sp: r`To venner er uenige. Den ene sier: «Kvantefysikk viser at alt er tilfeldig, så vitenskapen kan ikke forutsi noe.» Den andre sier: «Elektronet har egentlig en bestemt posisjon, vi vet bare ikke hvilken.» Bruk det du har lært, til å svare begge.`, svar: r`Til den første: Enkelthendelser er tilfeldige, men sannsynlighetene er nøyaktig bestemt og stemmer med målinger på mange desimaler. Stripene bak spaltene kan regnes ut på forhånd. Energinivåer og farger er helt skarpe.
Til den andre: Da skulle elektronet gått gjennom én bestemt spalte, og mønsteret med to åpne spalter ville vært summen av mønstrene fra hver av dem. Det er det ikke. Forsøkene med sammenfiltrede fotoner viser det samme enda tydeligere: Resultatene kan ikke forklares med at svarene lå klare hos hver partikkel på forhånd.` }
  ] }
  ],
  sam: ["Fotoner har energien $E = hf = \\frac{hc}{\\lambda}$ og bevegelsesmengden $p = \\frac{h}{\\lambda}$. Atomer sender ut fotoner med energien $E_{\\text{høy}} - E_{\\text{lav}}$.", "Fotoelektrisk effekt: $E_k = hf - W$. Fargen avgjør om, styrken avgjør hvor mange.", "Alt med bevegelsesmengde har bølgelengden $\\lambda = \\frac{h}{p}$. Bølgefunksjonen gir sannsynligheter, ikke baner.", "$\\Delta x \\cdot \\Delta p \\geq \\frac{h}{4\\pi}$. Det koster energi å stenge noe inne, og derfor har atomer en størrelse.", "Kvanteobjekter kan være i superposisjon, være sammenfiltret og tunnelere. To elektroner kan ikke være i samme tilstand (Pauli).", "Standardmodellen har kvarker, leptoner og bosoner. Ladning, energi, bevegelsesmengde, baryontall og leptontall er bevart."],
  samf: samfig8() }
]];

}
