/* Fysikk 1, kapittel 2. Tegnesakene står i fysikk-1.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, KULL, MORK, HVIT, BRUN, NATT, P, C, E, R, G, TX, strek, pil, maalpil, fig, seri, terning, pkt, t3, diagram, stabel, krefter, KF, soyler, stolper, flytkort, blande, lok, vogn, tog, vognkasse, PROFIL, profil, TUR, turer, kode, rute4, samfig, rulle, forside } = BOKER["fysikk-1"].v;
/* ---------- Figurene i kapittel 2 ---------- */
const ST = [["Narvik", 0], ["Straumsnes", 10.06], ["Rombak", 17.16], ["Katterat", 26.03], ["Bjørnfjell", 36.72]];
const aapning2 = () => { const X = k => 60 + k / 36.72 * 500, y = 116; let u = R(0, 0, 640, 236, "#eef2f7", 10, 0) + strek(`M30 ${y}H620`, S, 4) + ST.map(([n, k], i) => strek(`M${rd(X(k))} ${y - 8}V${y + 8}`, S, 2.4) + TX(X(k), y + (i % 2 ? 58 : 34), n, { s: 18, a: "middle" })).join("");
  u += seri(5, i => { const k = 36.72 - 50 * i / 6; return R(X(k), y - 16, 34, 11, "#7b4a3a", 1, 1.2) + R(X(k) - 9, y - 18, 9, 13, "#3d4f66", 1, 1.2) + strek(`M${rd(X(k) - 9)} ${y - 22}V58`, ROD, 1.4, 'stroke-dasharray="4 4"') + TX(X(k) - 9, 50, `${i * 10} min`, { s: 18, f: ROD, v: 600 }); }) + TX(20, 214, "s = 0 i Narvik", { s: 18, a: "start", i: true }) + pil(470, 208, 600, 208, S, 2.6) + TX(460, 214, "positiv retning", { s: 18, a: "end" });
  return fig(640, 236, u, "Banen mellom Bjørnfjell og Narvik som en rett linje med fem stasjoner. Et tog er tegnet hvert tiende minutt, med lik avstand mellom hver gang"); };
const posgraf = () => diagram({ b: 600, h: 340, x: [0, 12, 1], y: [-2, 8, 2], xn: "tid t (s)", yn: "posisjon s (m)", serier: [{ p: [[0, 0], [4, 6], [7, 6], [12, -1.5]], f: BLA, punkt: true }], ekstra: (X, Y) => [["A", 1.6, 4.1], ["B", 5.5, 7], ["C", 10.3, 3]].map(([t, x, y]) => TX(X(x), Y(y), t, { s: 22, f: ROD })).join(""), alt: "Posisjonsgraf i tre deler. A stiger fra 0 til 6 meter på 4 sekunder, B er flat til 7 sekunder, C synker til minus 1,5 meter ved 12 sekunder" });
const rutegraf = () => diagram({ b: 620, h: 420, L: 116, x: [0, 50, 10], y: [0, 40, 40], yt: () => "", xn: "minutter etter kl. 12.00", yn: "stasjon", serier: [{ p: [[0, 36.72], [36.72 / 50 * 60, 0]], f: ROD }, { p: [[0, 0], [36.72 / 45 * 60, 36.72]], f: BLA }], ekstra: (X, Y) => ST.map(([n, k]) => strek(`M${X(0)} ${rd(Y(k))}H${X(50)}`, S, 1, 'opacity=".35"') + TX(X(0) - 8, Y(k) + 6, n, { s: 17.5, a: "end", v: 500 })).join("") + C(X(23.19), Y(17.39), 7, GUL) + TX(X(10), Y(31.6), "lastet, 50 km/h", { s: 18, f: ROD, a: "start", halo: "#fff" }) + TX(X(37), Y(24.4), "tomt, 45 km/h", { s: 18, f: BLA, halo: "#fff", a: "start" }), alt: "Grafisk togrute med stasjonene oppover og tid bortover. Linja for det lastede toget synker, linja for det tomme stiger, og de krysser hverandre ved Rombak etter 23 minutter" });
const tangent = () => diagram({ b: 580, h: 340, x: [0, 5, 1], y: [0, 14, 2], xn: "tid t (s)", yn: "posisjon s (m)", serier: [{ p: pkt(t => .5 * t * t, 0, 5), f: BLA }, { p: [[1.5, 0], [5, 10.5]], f: ROD, w: 2.6 }], ekstra: (X, Y) => C(X(3), Y(4.5), 6, ROD) + strek(`M${X(2)} ${Y(1.5)}H${X(4)}V${Y(7.5)}`, S, 1.8, 'stroke-dasharray="5 5"') + TX(X(3.2), Y(1.5) + 22, "2 s", { s: 18 }) + TX(X(4) + 10, Y(4) , "6 m", { s: 18, a: "start" }), alt: "En posisjonsgraf som krummer oppover, med tangenten ved 3 sekunder. Et trekantmål viser at tangenten stiger 6 meter på 2 sekunder" });
const heis = () => diagram({ b: 620, h: 330, x: [0, 60, 10], y: [0, 20, 5], xn: "tid t (s)", yn: "fart v (m/s)", serier: [{ p: [[0, 0], [17, 17], [41.8, 17], [58.8, 0]], f: BLA, areal: true }], ekstra: (X, Y) => strek(`M${rd(X(17))} ${Y(17)}V${Y(0)}M${rd(X(41.8))} ${Y(17)}V${Y(0)}`, BLA, 1.8, 'stroke-dasharray="5 5"') + TX(X(11.6), Y(3.6), "144,5 m", { s: 18, halo: "#dbe6f2" }) + TX(X(29.4), Y(8), "421 m", { s: 18, halo: "#dbe6f2" }) + TX(X(47.2), Y(3.6), "144,5 m", { s: 18, halo: "#dbe6f2" }), alt: "Fartsgraf for en gruveheis. Farten øker jevnt til 17 meter per sekund på 17 sekunder, er konstant i 24,8 sekunder og avtar jevnt til null. Arealet er delt i to trekanter og et rektangel" });
const fortegn = () => { const K = (x, y, vr, ar, t, u2) => G(x, y, 1, R(0, 0, 312, 132, "#f5f7fa", 10, 1.8) + G(0, 0, 1, R(126, 62, 60, 24, "#3d4f66", 5, 2) + C(140, 88, 7, "#8f979f") + C(172, 88, 7, "#8f979f") + strek("M20 96H292", S, 2)) + (vr > 0 ? pil(192, 74, 272, 74, BLA, 4.5) + TX(280, 62, "v", { s: 20, f: BLA, i: true }) : pil(120, 74, 40, 74, BLA, 4.5) + TX(32, 62, "v", { s: 20, f: BLA, i: true })) + (ar > 0 ? pil(126, 46, 196, 46, ORANSJE, 4.5) + TX(206, 44, "a", { s: 20, f: ORANSJE, i: true, a: "start" }) : pil(186, 46, 116, 46, ORANSJE, 4.5) + TX(106, 44, "a", { s: 20, f: ORANSJE, i: true, a: "end" })) + TX(156, 22, t, { s: 18 }) + TX(156, 120, u2, { s: 18, v: 500 })); return fig(640, 312, K(0, 0, 1, 1, "v > 0 og a > 0", "øker farten forover") + K(328, 0, 1, -1, "v > 0 og a < 0", "bremser") + K(0, 146, -1, -1, "v < 0 og a < 0", "øker farten bakover") + K(328, 146, -1, 1, "v < 0 og a > 0", "bremser på vei bakover") + TX(230, 306, "positiv retning", { s: 18, a: "end" }) + pil(244, 300, 400, 300, S, 2.6), "Fire vogner med piler for fart og akselerasjon. Når pilene peker samme vei, øker banefarten. Når de peker hver sin vei, bremser vogna"); };
const treGrafer = () => stabel([0, 60, 10], [{ yn: "posisjon s (m)", y: [0, 800, 200], serier: [{ p: [...pkt(t => .5 * t * t, 0, 17, 17), ...pkt(t => 144.5 + 17 * (t - 17), 17, 41.76, 4), ...pkt(t => 710 - .5 * (58.76 - t) ** 2, 41.76, 58.76, 17)] }] }, { yn: "fart v (m/s)", y: [0, 20, 5], serier: [{ p: [[0, 0], [17, 17], [41.76, 17], [58.76, 0]], areal: true }] }, { yn: "akselerasjon a (m/s²)", y: [-2, 2, 1], h: 170, serier: [{ p: [[0, 1], [17, 1]], areal: true, f: ORANSJE }, { p: [[17, 0], [41.76, 0]], f: ORANSJE }, { p: [[41.76, -1], [58.76, -1]], areal: true, f: ORANSJE }] }], "Tre grafer under hverandre for gruveheisen. Posisjonen krummer oppover, går rett og flater ut ved 710 meter. Farten er et trapes. Akselerasjonen er pluss 1, null og minus 1", { merke: [17, 41.76] });
const utled = () => diagram({ b: 580, h: 330, x: [0, 6, 6], y: [0, 10, 10], uten: true, yt: () => "", xn: "tid", yn: "fart", serier: [{ p: [[0, 3], [5, 3]], f: GRONN, areal: true, w: 2 }, { p: [[0, 3], [5, 8.5]], f: BLA }], ekstra: (X, Y) => P(`M${X(0)} ${Y(3)}L${X(5)} ${Y(8.5)}V${Y(3)}Z`, "#eeb43a", 0, S, 'opacity=".45"') + strek(`M${X(5)} ${Y(8.5)}V${Y(0)}`, S, 1.8, 'stroke-dasharray="5 5"') + strek(`M${X(0)} ${Y(3)}L${X(5)} ${Y(8.5)}`, BLA, 3.4) + TX(X(2.5), Y(1.2), "v_0 · t", { s: 21 }) + TX(X(3.3), Y(4.1), "½ · at · t", { s: 21 }) + TX(X(0) - 8, Y(3) + 6, "v_0", { s: 20, a: "end" }) + TX(X(5) + 10, Y(8.5) + 4, "v", { s: 20, a: "start" }) + TX(X(5), Y(0) + 24, "t", { s: 20 }) + maalpil(X(5) + 12, Y(8.1), X(5) + 12, Y(3.1), S, 1.8) + TX(X(5) + 20, Y(5.4), "at", { s: 20, a: "start" }), alt: "Fartsgraf som stiger jevnt fra v null til v. Arealet er delt i et rektangel med arealet v null ganger t og en trekant med arealet en halv a t i andre" });
const bremser = () => stolper([10, 20, 30, 40, 50, 60].map(k => [`${k} km/h`, (k / 3.6) ** 2 / .4, k === 30 || k === 60 ? "#e0956a" : "#9fbbd9", `${tall(Math.round((k / 3.6) ** 2 / .4))} m`]), { topp: "bremselengde når akselerasjonen er −0,20 m/s²", L: 100, alt: "Stolper for bremselengden ved ulike farter. 30 kilometer i timen gir 174 meter, og 60 gir 694 meter, fire ganger så mye" });
const innhenting = () => diagram({ b: 580, h: 330, x: [0, 12, 2], y: [0, 90, 15], xn: "tid t (s)", yn: "posisjon s (m)", serier: [{ p: [[0, 0], [12, 72]], f: ORANSJE, navn: "sykkel", sted: [4.6, 38] }, { p: pkt(t => .6 * t * t, 0, 12), f: BLA, navn: "buss", sted: [7.4, 20] }], ekstra: (X, Y) => C(X(10), Y(60), 7, GUL), alt: "Posisjonen til en sykkel er en rett linje, og posisjonen til en buss er en parabel. Kurvene krysser hverandre i null og etter 10 sekunder ved 60 meter" });
const strobe = () => { const y0 = 26, sk = 166; let u = R(0, 0, 420, 420, "#f3f6fa", 10, 0); [0, 1].forEach(k => { const x = 120 + k * 190; u += seri(6, i => { const y = y0 + sk * .5 * 9.81 * (i * .1) ** 2 * 1.65; return (k ? E(x, y, 13, 6, "#d9a441", 1.8) : C(x, y, 13, "#5f6b78", 1.8)); }); }); u += seri(6, i => { const y = y0 + sk * .5 * 9.81 * (i * .1) ** 2 * 1.65; return strek(`M28 ${rd(y)}H392`, S, 1, 'stroke-dasharray="3 6" opacity=".45"'); }) + TX(120, 408, "2,0 kg", { s: 18 }) + TX(310, 408, "0,010 kg", { s: 18 }); return fig(420, 420, u, "En tung kule og en lett mynt som slippes samtidig, tegnet hvert tidels sekund. De er like langt nede hele veien, og avstanden mellom bildene øker", 400); };
const kast = () => stabel([0, 2.5, .5], [{ yn: "høyde s (m)", y: [0, 8, 2], serier: [{ p: pkt(t => 12 * t - 4.905 * t * t, 0, 2.446) }] }, { yn: "fart v (m/s)", y: [-12, 12, 6], serier: [{ p: [[0, 12], [2.446, -12]] }] }, { yn: "akselerasjon a (m/s²)", y: [-15, 5, 5], h: 160, serier: [{ p: [[0, -9.81], [2.446, -9.81]], f: ORANSJE }] }], "Tre grafer for en ball som kastes rett opp med 12 meter per sekund. Høyden er en parabel med topp 7,3 meter etter 1,22 sekunder. Farten synker rettlinjet fra 12 til minus 12. Akselerasjonen er minus 9,81 hele tida", { merke: [1.223] });
const FALL = { t: [0, .05, .1, .15, .2, .25, .3, .35, .4, .45, .5], s: [0, 1.5, 5.9, 12.9, 21.7, 33.1, 46.9, 64, 82.6, 103.8, 127.5], v: [.59, 1.14, 1.58, 2.02, 2.52, 3.09, 3.57, 3.98, 4.49] };
const fallgraf = () => diagram({ b: 580, h: 350, x: [0, .5, .1], y: [0, 5, 1], rute: true, xn: "tid t (s)", yn: "fart v (m/s)", serier: [{ p: [[0, .1225], [.49, .1225 + 9.7233 * .49]], f: ROD, w: 2.6, navn: "v = 9,72 t + 0,12", sted: [.15, 3.1] }, { p: FALL.v.map((v, i) => [(i + 1) * .05, v]), linje: false, punkt: true, feil: .08, f: BLA }], alt: "Farten til en ball som faller, målt hvert 0,05 sekund, med feilfelt. Punktene ligger på en rett linje med stigningstall 9,72" });
const rigg = () => { let u = R(0, 0, 420, 330, "#f3f6fa", 10, 0) + strek("M20 300H400", S, 3) + R(96, 24, 22, 276, "#f0d58c", 2, 2) + seri(14, i => strek(`M96 ${44 + i * 19}h${i % 5 === 0 ? 14 : 8}`, S, 1.4)) + C(156, 40, 11, "#c4402f") + seri(3, i => C(156, 40 + (i + 2) ** 2 * 13, 11, "none", 1.4, ROD, 'stroke-dasharray="4 4"')) + R(330, 130, 30, 58, "#2c2e36", 5, 2) + R(326, 150, 6, 12, "#8fa0b3", 1, 1.4) + strek("M345 188V300M345 230L322 300M345 230L368 300", S, 3) + strek("M322 156L122 30M322 156L122 296", S, 1.2, 'stroke-dasharray="5 6" opacity=".6"') + R(136, 292, 44, 8, "#9fbbd9", 2, 1.6); return fig(420, 330, u + TX(140, 20, "ball", { s: 18, a: "start" }) + TX(86, 170, "målestav", { s: 18, k: 'transform="rotate(-90 86 170)"' }) + TX(345, 118, "telefon", { s: 18 }) + TX(192, 286, "matte", { s: 18, a: "start" }), "En ball slippes foran en loddrett målestav. En telefon på stativ filmer fra siden, i høyde med midten av staven", 400); };
const samfig2 = () => { const K = (x, t, u2, f) => R(x, 52, 160, 92, f, 10, 2) + TX(x + 80, 92, t, { s: 21, i: true }) + TX(x + 80, 122, u2, { s: 18, v: 500 }); return fig(640, 200, K(0, "s", "posisjon", "#dfe8f1") + K(240, "v", "fart", "#dcebdf") + K(480, "a", "akselerasjon", "#fbe3cf") + pil(164, 80, 236, 80, BLA, 3) + pil(404, 80, 476, 80, BLA, 3) + pil(236, 118, 164, 118, ROD, 3) + pil(476, 118, 404, 118, ROD, 3) + TX(320, 30, "stigningstallet til grafen →", { s: 19, f: BLA }) + TX(320, 180, "← arealet under grafen", { s: 19, f: ROD }), "Posisjon, fart og akselerasjon på rad. Stigningstallet til grafen fører mot høyre, arealet under grafen fører mot venstre"); };
const rakett = () => diagram({ b: 600, h: 330, x: [0, 8, 1], y: [-40, 40, 20], xn: "tid t (s)", yn: "fart v (m/s)", serier: [{ p: [[0, 0], [1.5, 27]], f: ORANSJE, areal: true }, { p: [[1.5, 27], [4.252, 0]], f: BLA, areal: true }, { p: [[4.252, 0], [7.67, -33.56]], f: ROD, areal: true }], ekstra: (X, Y) => TX(X(1.15), Y(31), "motor", { s: 18, f: ORANSJE, halo: "#fff" }) + TX(X(3.6), Y(16), "oppover uten motor", { s: 18, f: BLA, a: "start", halo: "#fff" }) + TX(X(5.4), Y(-24), "ned", { s: 18, f: ROD, halo: "#fff" }), alt: "Fartsgraf for en rakett. Farten øker til 27 meter per sekund på 1,5 sekunder, avtar til null ved 4,25 sekunder og fortsetter til minus 34 meter per sekund ved 7,7 sekunder" });
BOKER["fysikk-1"].mer = [...(BOKER["fysikk-1"].mer || []), () => [
{ navn: "Rettlinjet bevegelse", f: aapning2(),
  laer: ["lese og tegne grafer for posisjon, fart og akselerasjon", "finne fart som stigningstall og strekning som areal", "bruke fortegn riktig når noe bremser, snur eller faller", "utlede bevegelseslikningene for konstant akselerasjon og velge den som trengs", "regne på fritt fall og kast rett opp", "måle tyngdeakselerasjonen med en telefon og skrive en rapport om det"],
  inn: [
    `Kjør til hytta i 40 km/h og hjem igjen i 60 km/h. Hva var gjennomsnittsfarten? Nesten alle svarer 50. Det er feil.

Er veien 120 kilometer, tar turen opp tre timer og turen hjem to. Det blir 240 kilometer på 5 timer, altså 48 km/h. Snittet ligger nærmest den laveste farten, for det er den du bruker mest *tid* på.

Bevegelse er det enkleste som finnes i fysikken og likevel et sted der magefølelsen stadig tar feil. Resten av boka bygger på det som står i dette kapitlet: Skal vi forstå hvorfor et tog bruker energi, må vi først kunne beskrive hva det *gjør*. Hvorfor det gjør det, spør vi om i kapittel 3.`
  ],
  del: [
  { navn: "Sted og fart", ferd: ["fy1-posisjon", "fy1-fart"], antall: 1, inn: [
    `Ofotbanen er enkeltsporet. Når et lastet tog er på vei ned mens et tomt er på vei opp, må de møtes på en stasjon med to spor. Møtes de et annet sted, er noe alvorlig galt. Den som legger ruteplanen, må derfor kunne si nøyaktig hvor to tog er, til enhver tid. Verktøyet er en graf.

### Posisjonen

Vi tenker oss at sporet er rettet ut til en linje, slik som i figuren først i kapitlet. Så velger vi et nullpunkt og en positiv retning. **Posisjonen** $s$ sier hvor på linja toget er, målt fra nullpunktet. Den kan være negativ: Det betyr bare at toget er på den andre siden.

Valget er vårt, og fysikken bryr seg ikke. Men vi må si hva vi har valgt, og holde på det hele oppgaven gjennom. Her er $s = 0$ på Narvik stasjon, og positiv retning er mot grensa. Da har et tog på vei ned til havna *avtakende* posisjon.`,
    { f: rutegraf(), t: "En grafisk togrute: tida bortover, stedet oppover. Slik tegner de som planlegger tog, ruteplanen. Farten i eksemplet er valgt av oss, men avstandene mellom stasjonene er ekte." },
    `Grafen viser et lastet tog som forlater Bjørnfjell kl. 12.00 i 50 km/h, og et tomt som samtidig forlater Narvik i 45 km/h. Der linjene krysser hverandre, er togene på samme sted til samme tid. Det skjer etter 23 minutter, nesten nøyaktig på Rombak stasjon. Det passer bra.

Bratte linjer betyr høy fart, slake linjer lav fart, og en vannret linje betyr at toget står og venter. Er det forsinket, ser man med en gang hvor den nye linja vil krysse de andre. Derfor har slike grafer hengt på veggen hos togledere i over hundre år, og i dag tegner datamaskinen dem.

En posisjonsgraf er *ikke* et bilde av banen. Den går oppover når toget kjører mot grensa og nedover når det kjører mot havna. Hadde grensa ligget i en dal, ville grafen sett akkurat like ut.

### Forflytning og tilbakelagt vei

**Forflytningen** er endringen i posisjon, $\\Delta s = s_2 - s_1$. Tegnet $\\Delta$ (delta) betyr «endring i» og er alltid *slutt minus start*. Forflytningen har fortegn. Den **tilbakelagte veien** er det skrittelleren viser, og den blir aldri mindre. Går du seks meter fram og sju og en halv tilbake, er forflytningen −1,5 meter, men du har gått 13,5. Hele turen Kiruna–Narvik–Kiruna gir forflytningen null, og det er liten trøst for den som betaler strømmen.`,
    { f: posgraf(), t: "En elev går fram og tilbake i en korridor." },
    `### Farten er stigningstallet

Jo brattere posisjonsgrafen er, desto flere meter tilbakelegges per sekund. Stigningstallet *er* farten:

$$v = \\frac{\\Delta s}{\\Delta t}$$

I del A går eleven 6 meter på 4 sekunder: $v = \\frac{6\\text{ m} - 0\\text{ m}}{4\\text{ s} - 0\\text{ s}} = 1{,}5\\text{ m/s}$. I del B er grafen flat og farten null. I del C er stigningstallet negativt:

$$v = \\frac{-1{,}5\\text{ m} - 6\\text{ m}}{12\\text{ s} - 7\\text{ s}} = \\frac{-7{,}5\\text{ m}}{5\\text{ s}} = -1{,}5\\text{ m/s}$$

Minustegnet betyr at eleven går mot negativ retning, ikke at det går saktere. I denne boka har farten alltid fortegn når bevegelsen går langs en linje. (Noen bøker kaller farten med retning for *hastighet*. Skriver vi «hvor fort», mener vi tallet uten fortegn.)`,
    `Er farten konstant, kan vi skrive posisjonen som en likning. Den er på formen $y = ax + b$ fra matematikken, med stigningstallet $v$ og konstantleddet $s_0$, som er posisjonen da klokka startet:

$$s = s_0 + vt$$

For det lastede toget er $s = 36{,}72\\text{ km} - 50\\text{ km/h} \\cdot t$, for det begynner 36,72 km fra Narvik og har negativ fart. Med slike likninger kan du *regne* deg til møtet mellom de to togene i stedet for å lese det av. Det skal du gjøre i oppgavene.`,
    { regel: "- **Gjennomsnittsfart** er hele forflytningen delt på hele tida: $\\bar v = \\frac{\\Delta s}{\\Delta t}$.\n- **Momentanfart** er farten i et bestemt øyeblikk. Det er den speedometeret viser, og stigningstallet til tangenten på posisjonsgrafen.\n- Snittet av to hastigheter er *ikke* gjennomsnittsfarten, med mindre du har holdt dem like lenge.", navn: "To slags fart" },
    `### Hvordan vet toget hvor fort det kjører?

Det vet det ikke, egentlig. Det det vet, er hvor fort hjulene går rundt. En føler på akselen teller omdreininger, og datamaskinen ganger med omkretsen av hjulet. Det samme gjør sykkelcomputeren, og speedometeret i en bil.`,
    { eks: "Et hjul har diameteren 1,25 m når det er nytt. Hvor mange omdreininger gjør det per sekund i 50 km/h? Etter lang tids bruk er diameteren blitt 1,22 m, men datamaskinen regner fortsatt med 1,25 m. Hva viser speedometeret når toget kjører i 50 km/h?", navn: "Det slitte hjulet", los: [
      "**Omkretsen** er $\\pi d = \\pi \\cdot 1{,}25\\text{ m} = 3{,}93\\text{ m}$. Så langt ruller hjulet på én omdreining.",
      "**Omdreininger per sekund:** $\\frac{13{,}9\\text{ m/s}}{3{,}93\\text{ m}} = 3{,}5$.",
      "**Slitt hjul:** Omkretsen er mindre, så hjulet må gå fortere rundt for å holde samme fart. Omdreiningstallet øker med faktoren $\\frac{1{,}25}{1{,}22} = 1{,}025$.",
      "Datamaskinen tror omkretsen er som før. Den viser derfor $50 \\cdot 1{,}025 = 51{,}2$ km/h.",
      "**Svar:** 2,5 % for mye. Den tilbakelagte veien blir like mye for lang. Husker du de to turene i kapittel 1, som var 168,7 og 168,0 km på samme skinner? Forskjellen er 0,4 %. Et hjul som er 5 mm mindre i diameter, er nok til å gi den."] },
    `Dette er en systematisk feil av det slaget som ikke forsvinner om man måler mange ganger. Den kan kontrolleres med noe helt annet: tida mellom to kilometerpæler, eller GPS.

### Når farten endrer seg

Er posisjonsgrafen krum, er stigningstallet forskjellig fra punkt til punkt. Hvordan finner vi farten akkurat i $t = 3$ s? Vi kan regne ut snittet over et kort tidsrom rundt 3 sekunder, og så gjøre tidsrommet kortere og kortere. Snittfarten nærmer seg da et bestemt tall, og linja gjennom de to punktene nærmer seg **tangenten**. I matematikken heter dette den deriverte, og $v(t) = s'(t)$.

Med graf og linjal gjør du det slik: Legg linjalen inntil kurven så den så vidt tar borti den i punktet. Tegn linja. Les av stigningstallet på et *stort* trekantmål, for da betyr avlesningsfeilen minst.`,
    { f: tangent(), t: "Tangenten stiger 6 meter på 2 sekunder. Farten i $t = 3$ s er 3 m/s." },
    `### Arealet under fartsgrafen

Nå snur vi på spørsmålet. Vi vet farten og vil finne strekningen. Er farten konstant, er $\\Delta s = v \\cdot \\Delta t$. På en fartsgraf er $v$ høyden og $\\Delta t$ bredden av et rektangel, så strekningen er *arealet* av det.

Hva om farten endrer seg? Del tida opp i så korte biter at farten nesten ikke rekker å endre seg i hver av dem. Hver bit blir et smalt rektangel, og summen av alle er arealet under kurven. Det gjelder uansett hvilken form kurven har.`,
    `Ligger fartsgrafen *under* tidsaksen, er farten negativ, og arealet teller negativt. Da får du forflytningen. Vil du ha den tilbakelagte veien, må du legge sammen størrelsen av alle arealene uten fortegn.

Eleven i korridoren er et eksempel. Fartsgrafen har høyden 1,5 m/s i fire sekunder, null i tre og −1,5 m/s i fem. Arealene er 6,0 m, 0 og −7,5 m. Summen er −1,5 m, som er forflytningen vi fant av posisjonsgrafen. Uten fortegn blir det 13,5 m, som er den tilbakelagte veien. De to grafene forteller den samme historien på hver sin måte, og du kan alltid gå fra den ene til den andre. Det eneste fartsgrafen *ikke* vet, er hvor eleven begynte.`,
    { eks: "Malmen i Kiruna hentes opp av heiser. Ifølge produsenten løfter en av dem malmen 710 meter med en største fart på 17 m/s. Vi antar at farten øker jevnt med 1,0 m/s hvert sekund, og minker like jevnt mot slutten. Hvor lang tid tar det?", navn: "Gruveheisen", f: heis(), los: [
      "**Tegn fartsgrafen:** Farten øker til 17 m/s på 17 s, er konstant en stund og avtar til null på 17 s. Figuren er et trapes, og arealet av det er 710 m.",
      "**De to trekantene:** Hver av dem er $\\frac{1}{2} \\cdot 17\\text{ s} \\cdot 17\\text{ m/s} = 144{,}5\\text{ m}$. Til sammen 289 m.",
      "**Rektangelet** må være resten: $710\\text{ m} - 289\\text{ m} = 421\\text{ m}$.",
      "**Tida i midten:** $t = \\frac{421\\text{ m}}{17\\text{ m/s}} = 24{,}8\\text{ s}$.",
      "**Svar:** $17\\text{ s} + 24{,}8\\text{ s} + 17\\text{ s} = 58{,}8\\text{ s}$, omtrent ett minutt.",
      "**Rimelig?** Gjennomsnittsfarten er $\\frac{710}{58{,}8} = 12{,}1$ m/s. Den må være mindre enn 17 m/s, og det er den."] },
    { feil: "Å lese posisjonsgrafen og fartsgrafen på samme måte. Der to *posisjonsgrafer* krysser hverandre, er tingene på samme sted. Der to *fartsgrafer* krysser hverandre, har de samme fart, men de kan være en kilometer fra hverandre.", rett: "Les alltid hva som står på den loddrette aksen før du sier noe som helst om grafen." },
    { tenk: "En posisjonsgraf er en rett linje gjennom punktene (0 s, 20 m) og (5 s, 5 m). Hva er farten, og når er posisjonen null?", svar: "$v = \\frac{5 - 20}{5 - 0} = -3$ m/s. Posisjonen er $s = 20 - 3t$, som er null når $t = \\frac{20}{3} = 6{,}7$ s." }
  ], oppg: [
    { grad: 2, sp: "Se på posisjonsgrafen for eleven i korridoren (delene A, B og C).\na) Når passerer eleven utgangspunktet på vei tilbake?\nb) Hva er gjennomsnittsfarten for alle de tolv sekundene, regnet av forflytningen?\nc) Hvor mange meter går eleven i snitt per sekund, regnet av den tilbakelagte veien?", svar: "a) Fra 6 m med −1,5 m/s tar det 4 s, altså ved $t$ = 7 + 4 = 11 s.\nb) −1,5 m : 12 s = −0,125 m/s ≈ −0,13 m/s.\nc) 13,5 m : 12 s = 1,125 m/s ≈ 1,1 m/s." },
    { grad: 3, sp: "Finn møtepunktet mellom de to togene ved regning. Det lastede har posisjonen $s_1 = 36{,}72 - 50t$, det tomme $s_2 = 45t$, med $s$ i kilometer fra Narvik og $t$ i timer. Rombak ligger 17,16 km fra Narvik. Hvor langt fra stasjonen møtes de?", svar: "Samme sted: $36{,}72 - 50t = 45t$ gir $t = \\frac{36{,}72}{95} = 0{,}3865$ h = 23,2 min.\n$s = 45 \\cdot 0{,}3865 = 17{,}39$ km, altså 0,23 km ovenfor Rombak. Det er så nær at planen virker. I praksis kjører det ene toget inn på sidesporet litt før og venter. Sporet må være lengre enn toget, som er 0,75 km langt." },
    { grad: 4, sp: "En syklist kjører fartsgrafen −4 m/s i 10 s, så 0 i 5 s, og så jevnt økende fra 0 til 8 m/s på 10 s. Tegn fartsgrafen, og skisser posisjonsgrafen under med samme tidsakse. Finn forflytningen og den tilbakelagte veien.", svar: "Arealene: −40 m, 0 og $\\frac{1}{2} \\cdot 10 \\cdot 8 = 40$ m.\nForflytningen er −40 + 0 + 40 = 0. Syklisten er tilbake der turen begynte. Den tilbakelagte veien er 80 m.\nPosisjonsgrafen: en rett linje ned til −40 m ved 10 s, flat til 15 s, og så en krum graf som blir brattere og brattere opp til 0 ved 25 s. Ved 15 s er den fortsatt flat (farten er null), så det er ingen knekk der. Ved 10 s er det en knekk, fordi farten hopper fra −4 til 0. I virkeligheten tar det litt tid." },
    { grad: 5, sp: "Kjører du halve *strekningen* i 40 km/h og halve i 60 km/h, blir snittet 48 km/h. Hva må du gjøre for at snittet skal bli nøyaktig 50? Vis det generelt med $v_1$ og $v_2$, og forklar hvorfor snittet over like strekninger alltid er mindre enn eller lik snittet over like tider.", svar: "Du må holde hver fart like lenge. Da er $\\bar v = \\frac{v_1 t + v_2 t}{2t} = \\frac{v_1 + v_2}{2}$.\nOver like strekninger: $\\bar v = \\frac{2s}{\\frac{s}{v_1} + \\frac{s}{v_2}} = \\frac{2 v_1 v_2}{v_1 + v_2}$.\nForskjellen er $\\frac{v_1 + v_2}{2} - \\frac{2v_1v_2}{v_1 + v_2} = \\frac{(v_1 - v_2)^2}{2(v_1 + v_2)}$, som aldri er negativ. Den er null bare når $v_1 = v_2$. Forklaringen er at over like strekninger bruker du lengst tid på den langsomme delen, så den teller mest." }
  ] },
  { navn: "Akselerasjon", ferd: ["fy1-akselerasjon"], antall: [1, 1, 1, 1, 1], inn: [
    `I et fly som holder 900 km/h, kan du helle opp kaffe. På en buss som bremser fra 30, kan du det ikke. Kroppen har ikke noe speedometer. Det du merker, er at farten *endrer* seg.

**Akselerasjonen** er endringen i fart per tid:

$$a = \\frac{\\Delta v}{\\Delta t} = \\frac{v - v_0}{t}$$

Her er $v_0$ farten i starten og $v$ farten etter tida $t$. Enheten er meter per sekund, per sekund, og vi skriver m/s². Er akselerasjonen 2 m/s², øker farten med 2 m/s for hvert sekund som går.`,
    { tab: [["Hva", "Akselerasjon (omtrent)"], ["lastet malmtog som starter på flat bane", "0,1 m/s²"], ["buss som starter", "1 m/s²"], ["bil som gir full gass", "3–5 m/s²"], ["bil som bråbremser på tørr asfalt", "−8 m/s²"], ["stein som faller", "9,8 m/s²"]], t: "Størrelser det er greit å ha i hodet når du skal se om et svar er rimelig." },
    { eks: "Et malmtog starter fra ro og når 50 km/h etter 100 sekunder. En bil gjør det samme på 4,0 sekunder. Sammenlign akselerasjonene.", navn: "Toget og bilen", los: [
      "**Gjør om først:** 50 km/h = 13,9 m/s.",
      "**Toget:** $a = \\frac{13{,}9\\text{ m/s} - 0}{100\\text{ s}} = 0{,}139\\text{ m/s}^2$.",
      "**Bilen:** $a = \\frac{13{,}9\\text{ m/s}}{4{,}0\\text{ s}} = 3{,}5\\text{ m/s}^2$.",
      "**Svar:** Bilen har 25 ganger så stor akselerasjon. Om bord på toget ville du knapt merket at det begynte å røre på seg.",
      "**Kontroll:** Forholdet mellom tidene er 100 : 4 = 25. Det skal være det samme, for fartsendringen er lik."] },
    `### Fortegnet er en retning

Her går mange på en felle. Negativ akselerasjon betyr *ikke* at noe bremser. Det betyr at akselerasjonen peker i negativ retning. Om det blir bremsing, kommer an på hvilken vei tingen beveger seg.`,
    { f: fortegn(), t: "Peker fart og akselerasjon samme vei, går det fortere og fortere. Peker de hver sin vei, går det saktere." },
    `Bruk toget som eksempel. Positiv retning er opp mot grensa. Et tog på vei *ned* har negativ fart, for eksempel −14 m/s. Når det bremser til −10 m/s på 20 sekunder, er

$$a = \\frac{-10\\text{ m/s} - (-14\\text{ m/s})}{20\\text{ s}} = \\frac{+4\\text{ m/s}}{20\\text{ s}} = +0{,}20\\text{ m/s}^2$$

Toget bremser, og akselerasjonen er positiv. Regnestykket ordner fortegnene for deg så lenge du setter inn med fortegn og regner *slutt minus start*.

### Tre grafer for den samme bevegelsen

Akselerasjonen er stigningstallet til fartsgrafen, akkurat som farten er stigningstallet til posisjonsgrafen. Den andre veien går det også: Arealet under *akselerasjonsgrafen* er endringen i fart. Tegner vi de tre grafene under hverandre med samme tidsakse, ser vi hvordan de henger sammen. Det er verdt å gjøre for hånd noen ganger, for da oppdager du hva du ikke har forstått.`,
    { f: treGrafer(), t: "Gruveheisen fra forrige del. Les loddrett: Der akselerasjonen er null, er fartsgrafen flat og posisjonsgrafen rett." },
    `Se spesielt på det siste stykket. Akselerasjonen er −1 m/s², fartsgrafen faller, men heisen er fortsatt på vei *opp*, for farten er positiv hele tida. Posisjonsgrafen stiger, men den flater ut. En posisjonsgraf som bøyer nedover (som en sur munn), har negativ akselerasjon, og en som bøyer oppover (som et smil), har positiv.`,
    { regel: "- Stigningstallet til posisjonsgrafen er farten.\n- Stigningstallet til fartsgrafen er akselerasjonen.\n- Arealet under fartsgrafen er forflytningen.\n- Arealet under akselerasjonsgrafen er endringen i fart.", navn: "Grafene henger sammen" },
    { feil: "«Farten er null, så akselerasjonen er null.»", rett: "Når du slipper en stein, er farten null i det øyeblikket du slipper. Var også akselerasjonen null, ville steinen blitt hengende. Farten sier hvor fort det går nå. Akselerasjonen sier om det er i ferd med å endre seg." },
    { gjor: "Last ned en gratis app som viser målingene fra telefonens sensorer (for eksempel phyphox, som er laget ved universitetet i Aachen). Velg akselerasjon uten tyngdekraft, og ta med telefonen i en heis. Hold den i ro mot veggen eller legg den på gulvet, og start målingen før heisen går.\n\nGrafen viser to topper med motsatt fortegn. Hvilken er start, og hvilken er stopp? Anslå arealet av den første toppen. Det er farten til heisen. Mål så hvor lenge den går med jevn fart, og finn omtrent hvor høyt det er mellom etasjene.\n\n**Risiko:** ingen spesiell. Ikke stå i veien for folk som skal av.\n\n**Feilkilde å tenke på:** Appen må selv finne ut hvilken vei som er ned. Holder du telefonen skjevt, blir toppene for små.", navn: "Heisen måler seg selv" }
  ], oppg: [
    { grad: 1, sp: "En fartsgraf går i rett linje fra 2 m/s ved $t = 0$ til 14 m/s ved $t = 6$ s. Finn akselerasjonen og forflytningen.", svar: "$a = \\frac{14 - 2}{6} = 2{,}0$ m/s².\nArealet er et trapes: $\\frac{2 + 14}{2} \\cdot 6 = 48$ m." },
    { grad: 3, sp: "En ball ruller oppover en slak bakke, stopper og ruller ned igjen. Positiv retning er oppover. Akselerasjonen er hele tida −0,80 m/s², og startfarten er 2,4 m/s.\na) Når snur ballen?\nb) Hva er farten etter 5,0 s?\nc) I hvilket tidsrom bremser ballen, og i hvilket går den fortere og fortere?", svar: "a) Farten er null når $2{,}4 - 0{,}80t = 0$, altså $t = 3{,}0$ s.\nb) $2{,}4 - 0{,}80 \\cdot 5{,}0 = -1{,}6$ m/s. Ballen er på vei ned.\nc) Den bremser fra 0 til 3,0 s (fart og akselerasjon har ulikt fortegn). Etter 3,0 s går den fortere og fortere, med samme akselerasjon." },
    { grad: 4, sp: "I en reklame står det: «Null til hundre på 3,2 sekunder. Farten øker like mye hvert sekund.» En test av bilen viser 0–50 km/h på 1,3 s, og 0–100 km/h på 3,2 s. Stemmer den andre setningen? Finn gjennomsnittsakselerasjonen i begge tidsrommene.", svar: "0–50: 13,9 m/s : 1,3 s = 10,7 m/s². 50–100: 13,9 m/s : 1,9 s = 7,3 m/s².\nFarten øker mindre per sekund når bilen kjører fort, så setningen stemmer ikke. Snittet over hele tida er 27,8 : 3,2 = 8,7 m/s², men akselerasjonen avtar. (En grunn er at effekten til motoren er begrenset, en annen er luftmotstanden. Begge kommer senere i boka.)" },
    { grad: 5, sp: "Tegn en akselerasjonsgraf som passer til denne bevegelsen, og finn farten ved slutten: En vogn starter fra ro, har akselerasjonen 1,5 m/s² i 4 s, holder så konstant fart i 3 s, og får til slutt akselerasjonen −2,0 m/s² i 5 s. Forklar hva som skjer det siste sekundet, og finn posisjonen til slutt.", svar: "Akselerasjonsgrafen er tre vannrette streker: 1,5 (0–4 s), 0 (4–7 s) og −2,0 (7–12 s).\nArealene gir farten: 6,0 m/s etter 4 s, 6,0 m/s etter 7 s, og $6{,}0 - 10{,}0 = -4{,}0$ m/s etter 12 s.\nFarten er null 3 s inn i den siste delen, altså ved 10 s. Etter det ruller vogna bakover, så det siste sekundet øker den farten bakover, fra −2,0 til −4,0 m/s.\nPosisjon: $\\frac{1}{2} \\cdot 4 \\cdot 6 = 12$ m, så $3 \\cdot 6 = 18$ m, så $\\frac{6{,}0 + (-4{,}0)}{2} \\cdot 5 = 5$ m. Til sammen 35 m fra start." }
  ] },
  { navn: "Bevegelseslikningene", ferd: ["fy1-likninger"], antall: [1, 1, 1, 1, 1], inn: [
    `Et tog kjører i 50 km/h og bremser. Hvor langt ruller det før det står? Du kan tegne fartsgrafen og finne arealet, som i forrige del. Men gjør du det med symboler i stedet for tall, trenger du bare å gjøre det én gang.

Vi forutsetter at **akselerasjonen er konstant**. Det er den eneste forutsetningen, og den er viktig: Er den ikke oppfylt, gjelder ingenting av det som følger.

### Fire likninger fra én graf

Med konstant akselerasjon er fartsgrafen en rett linje. Den starter i $v_0$ og har stigningstallet $a$. Etter tida $t$ er farten

$$v = v_0 + at \\qquad (1)$$

Forflytningen er arealet under grafen. Vi deler det i et rektangel og en trekant.`,
    { f: utled(), t: "Rektangelet er strekningen toget ville kommet uten akselerasjon. Trekanten er tillegget." },
    `Rektangelet har arealet $v_0 t$. Trekanten har grunnlinja $t$ og høyden $at$, for det er så mye farten har økt. Arealet er $\\frac{1}{2} \\cdot t \\cdot at$. Til sammen:

$$s = v_0 t + \\tfrac{1}{2}at^2 \\qquad (2)$$

Her er $s$ forflytningen fra stedet der vi begynte å ta tida. Vi kan også se på hele figuren som et trapes med de parallelle sidene $v_0$ og $v$:

$$s = \\frac{v_0 + v}{2} \\cdot t \\qquad (3)$$

Brøken er gjennomsnittsfarten. Det er bare når akselerasjonen er konstant at den ligger midt mellom start- og sluttfarten.

Den siste likningen får vi ved å kvitte oss med tida. Av (1) er $t = \\frac{v - v_0}{a}$. Vi setter det inn i (3):

$$s = \\frac{v + v_0}{2} \\cdot \\frac{v - v_0}{a} = \\frac{v^2 - v_0^2}{2a}$$

Telleren er konjugatsetningen. Vi ganger med $2a$ og får den **tidløse likningen**:

$$v^2 - v_0^2 = 2as \\qquad (4)$$`,
    { tab: [["Likning", "Mangler"], ["$v = v_0 + at$", "$s$"], ["$s = v_0 t + \\frac{1}{2}at^2$", "$v$"], ["$s = \\frac{v_0 + v}{2} \\cdot t$", "$a$"], ["$v^2 - v_0^2 = 2as$", "$t$"]], t: "Hver likning mangler én av de fem størrelsene. Finn den du verken vet eller spør etter, og bruk likningen der den mangler." },
    { eks: "Et lastet malmtog kjører i 50 km/h og bremser med akselerasjonen −0,20 m/s² (et tall vi har valgt, men det er rimelig for så lange tog). Hvor langt ruller det før det stopper? Hvor lang tid tar det?", navn: "Bremselengden til toget", los: [
      "**Positiv retning** er fartsretningen. **Kjent:** $v_0 = 13{,}9\\text{ m/s}$, $v = 0$, $a = -0{,}20\\text{ m/s}^2$. **Ukjent:** $s$. Tida er verken gitt eller spurt etter ennå, så vi velger (4).",
      "**Symboler:** $s = \\frac{v^2 - v_0^2}{2a}$. Med $v = 0$ blir det $s = \\frac{-v_0^2}{2a}$.",
      "**Tall:** $s = \\frac{-(13{,}9\\text{ m/s})^2}{2 \\cdot (-0{,}20\\text{ m/s}^2)} = 482\\text{ m} \\approx 0{,}48\\text{ km}$.",
      "**Tida** av (1): $t = \\frac{v - v_0}{a} = \\frac{-13{,}9}{-0{,}20}\\text{ s} = 69\\text{ s}$.",
      "**Rimelig?** Kontroller med (3): $\\frac{13{,}9 + 0}{2} \\cdot 69 = 480$ m. Ja. Toget trenger altså nesten en halv kilometer. En bil i samme fart stopper på 12–15 meter. Derfor er det toget som har forkjørsrett."] },
    `Se på symboluttrykket en gang til: $s = \\frac{v_0^2}{2|a|}$. Farten er *kvadrert*. Dobler du den, blir bremselengden fire ganger så lang. Tredobler du den, blir den ni ganger så lang. Det gjelder toget, og det gjelder mopeden. Akselerasjonen står under brøkstreken: Er veien så glatt at du bare får halvparten så stor bremsing, blir bremselengden dobbelt så lang.`,
    { f: bremser(), t: "Regnet med likning (4)." },
    `### Når to ting skal møtes

Mange oppgaver handler om to bevegelser. Skriv en likning for posisjonen til hver av dem, med *samme* nullpunkt og *samme* klokke. De møtes når posisjonene er like.`,
    { eks: "En buss starter fra et stopp med akselerasjonen 1,2 m/s² akkurat idet en syklist passerer med konstant fart 6,0 m/s. Når og hvor tar bussen igjen syklisten? Hvor fort kjører bussen da?", navn: "Bussen og syklisten", f: innhenting(), los: [
      "**Nullpunkt:** stoppet. **Klokka** starter når bussen starter.",
      "**Syklisten:** $s_1 = v_1 t$ med $v_1 = 6{,}0$ m/s. **Bussen:** $s_2 = \\frac{1}{2}at^2$, for $v_0 = 0$.",
      "**Samme sted:** $v_1 t = \\frac{1}{2}at^2$. Vi flytter over og setter $t$ utenfor: $t\\left(\\frac{1}{2}at - v_1\\right) = 0$.",
      "Det gir to løsninger. Den ene er $t = 0$, da de var side om side ved stoppet. Den andre er $t = \\frac{2v_1}{a} = \\frac{2 \\cdot 6{,}0}{1{,}2}\\text{ s} = 10\\text{ s}$.",
      "**Stedet:** $s_1 = 6{,}0 \\cdot 10 = 60\\text{ m}$. **Farten til bussen:** $v = at = 1{,}2 \\cdot 10 = 12\\text{ m/s}$.",
      "**Legg merke til:** Bussen har nøyaktig dobbelt så stor fart som syklisten når den tar igjen. Det er ikke flaks. Begge har brukt like lang tid på samme strekning, så snittfarten er lik, og bussens snitt er halvparten av sluttfarten."] },
    { feil: "Å glemme fortegnet på akselerasjonen når noe bremser. Med $a = +0{,}20$ i (4) blir bremselengden −482 meter, og det svaret forteller at noe er galt.", rett: "Bestem positiv retning først, og skriv ned fortegnet på $v_0$, $v$ og $a$ før du velger likning." },
    { tenk: "Gjelder de fire likningene for gruveheisen fra start til stopp? Hva må du gjøre?", svar: "Ikke for hele turen på en gang, for akselerasjonen er ikke den samme hele veien. Men den er konstant i hver av de tre delene. Bruk likningene på én del av gangen, der sluttfarten i en del er startfarten i den neste." }
  ], oppg: [
    { grad: 2, sp: "Et fly trenger 78 m/s for å lette, og akselererer med 2,6 m/s². Hvor lang rullebane bruker det, og hvor lang tid tar det?", svar: "$s = \\frac{v^2}{2a} = \\frac{78^2}{2 \\cdot 2{,}6} = 1170$ m ≈ 1,2 km. $t = \\frac{v}{a} = 30$ s." },
    { grad: 3, sp: "Et tog kjører i 13,9 m/s. Lokføreren ser et reinsdyr på sporet 400 m foran, bruker 2,0 s på å reagere, og bremser så med akselerasjonen −0,20 m/s². Rekker toget å stoppe? Hvor stor fart har det når det har kjørt 400 m?", svar: "Reaksjon: 13,9 · 2,0 = 27,8 m. Det er 372 m igjen. Bremselengden er 482 m, så nei.\n$v^2 = v_0^2 + 2as = 193 - 2 \\cdot 0{,}20 \\cdot 372 = 193 - 149 = 44$, så $v = 6{,}6$ m/s ≈ 24 km/h. Reinen har 27,8 : 13,9 = 2,0 s + (13,9 − 6,6) : 0,20 = 36 s, altså nesten 40 sekunder på å flytte seg. Derfor tuter føreren." },
    { grad: 4, sp: "En elev skal finne hvor lang tid en vogn bruker på 3,0 m når $v_0 = 0{,}50$ m/s og $a = 0{,}40$ m/s². Hun regner: snittfarten er 0,50 m/s, så $t = 6{,}0$ s. Finn feilen, og regn riktig.", svar: "0,50 m/s er startfarten, ikke snittfarten. Vogna går fortere og fortere, så tida må bli mindre enn 6,0 s.\n$3{,}0 = 0{,}50t + 0{,}20t^2$ gir $0{,}20t^2 + 0{,}50t - 3{,}0 = 0$.\n$t = \\frac{-0{,}50 + \\sqrt{0{,}25 + 2{,}4}}{0{,}40} = \\frac{-0{,}50 + 1{,}628}{0{,}40} = 2{,}8$ s. (Den andre løsningen er negativ og gjelder før klokka startet.)\nKontroll: sluttfart 0,50 + 0,40 · 2,82 = 1,63 m/s, snitt 1,06 m/s, og 1,06 · 2,82 = 3,0 m." },
    { grad: 5, sp: "Vis at når noe starter fra ro med konstant akselerasjon, forholder strekningene i det første, andre, tredje og fjerde sekundet seg som 1 : 3 : 5 : 7. (Galilei fant dette rundt 1604 ved å la kuler rulle ned en renne.) Hvordan kunne du brukt regelen til å undersøke om en bevegelse har konstant akselerasjon, uten å kjenne akselerasjonen?", svar: "Etter $n$ sekunder er $s_n = \\frac{1}{2}a n^2$. I sekund nummer $n$ er strekningen $s_n - s_{n-1} = \\frac{1}{2}a(n^2 - (n-1)^2) = \\frac{1}{2}a(2n - 1)$. For $n$ = 1, 2, 3, 4 er $2n - 1$ lik 1, 3, 5, 7.\nBruk: Mål strekningene i like lange tidsrom etter hverandre, for eksempel fra bilde til bilde i en film. Er *forskjellen* mellom to strekninger etter hverandre alltid like stor, er akselerasjonen konstant. Regelen 1 : 3 : 5 : 7 krever at første tidsrom begynner akkurat idet tingen slippes, men forskjellen er konstant uansett når du begynner." }
  ] },
  { navn: "Fritt fall", ferd: ["fy1-fall"], antall: [1, 1, 1, 1, 1], inn: [
    `Den 2. august 1971 sto astronauten David Scott på månen med en hammer i den ene hånda og en falkefjær i den andre. Han slapp dem samtidig. De landet samtidig. «How about that!» sa han. «Which proves that Mr. Galileo was correct in his findings.»

På jorda ville hammeren vunnet, men ikke fordi den er tung. Den ville vunnet fordi lufta bremser fjæra mer. Tar vi bort lufta, faller alt likt.`,
    { f: strobe(), t: "Uten luftmotstand: kula og mynten tegnet hvert tidels sekund. Avstanden mellom bildene øker, men de to er alltid like langt nede." },
    `### Galileis tankeforsøk

Man trenger ikke reise til månen for å skjønne at det må være slik. Galilei fant på et argument som ikke krever annet enn en stol å sitte i. Anta det motsatte: at tunge ting faller fortere enn lette. Bind så en lett stein til en tung med en snor, og slipp dem. Den lette skal falle saktere, så den vil holde igjen den tunge. Paret faller altså saktere enn den tunge alene. Men til sammen veier de to *mer* enn den tunge, så paret skal falle fortere. Begge deler kan ikke være sant. Antakelsen fører til en selvmotsigelse, og den eneste utveien er at alt faller likt.

Argumentet er vakkert, men det er forsøkene som avgjør. Det gjør de, med svært stor nøyaktighet.

### Tyngdeakselerasjonen

Når tyngden er den eneste kraften som virker, kaller vi det **fritt fall**. Akselerasjonen er da den samme for alle ting på samme sted. Den heter **tyngdeakselerasjonen** og har symbolet $g$. I Norge er den omtrent 9,82 m/s², ved ekvator 9,78 og på månen 1,62. Vi regner med 9,81 m/s². Hvorfor massen ikke betyr noe, forklarer Newton i neste kapittel.

Fritt fall er en bevegelse med konstant akselerasjon, så de fire likningene gjelder. Alt du må gjøre, er å bestemme fortegnet. Vi velger nesten alltid positiv retning *oppover*. Da er

$$a = -g = -9{,}81\\text{ m/s}^2$$

hele veien: på vei opp, på toppen og på vei ned. Tallet $g$ er positivt. Minustegnet kommer av valget vårt. Handler oppgaven bare om noe som slippes, er det enklere å velge positiv retning nedover, og da er $a = +g$.`,
    { eks: "En ball kastes rett opp med farten 12 m/s fra bakkenivå. Se bort fra luftmotstanden. Hvor høyt kommer den, når er den på toppen, og når er den tilbake?", navn: "Kast rett opp", los: [
      "**Positiv retning opp:** $v_0 = 12\\text{ m/s}$ og $a = -g$. **På toppen** er $v = 0$.",
      "**Tida til toppen** av (1): $0 = v_0 - gt$ gir $t = \\frac{v_0}{g} = \\frac{12}{9{,}81}\\text{ s} = 1{,}22\\text{ s}$.",
      "**Høyden** av (4): $0 - v_0^2 = 2 \\cdot (-g) \\cdot s$ gir $s = \\frac{v_0^2}{2g} = \\frac{144}{19{,}62}\\text{ m} = 7{,}3\\text{ m}$.",
      "**Tilbake** når $s = 0$ i (2): $0 = v_0 t - \\frac{1}{2}gt^2$ gir $t = 0$ eller $t = \\frac{2v_0}{g} = 2{,}4\\text{ s}$. Det er dobbelt så lenge som til toppen: Turen ned tar like lang tid som turen opp.",
      { t: "**Farten når den kommer ned:** $v = 12 - 9{,}81 \\cdot 2{,}446 = -12\\text{ m/s}$. Like fort som den ble kastet, men nedover.", f: kast() },
      "**Rimelig?** 7,3 meter er omtrent høyden til mønet på et hus på to etasjer. For et hardt kast fra bakken er det greit."] },
    `På toppen er farten null et øyeblikk, men se på den nederste grafen: Akselerasjonen er −9,81 m/s² også der. Hadde den vært null, ville ballen blitt hengende.`,
    { regel: "Fra ro og med positiv retning nedover blir likningene ekstra enkle:\n\n$$v = gt \\qquad s = \\tfrac{1}{2}gt^2 \\qquad v = \\sqrt{2gs}$$\n\nDe gjelder så lenge luftmotstanden er liten sammenlignet med tyngden. For en stein som faller noen meter, er det greit. For en dråpe, et løvblad eller en fallskjermhopper er det ikke det.", navn: "Slipp uten startfart" },
    { eks: "En stein slippes fra en bru, og du hører plasket etter 2,0 s. Hvor høyt over vannet er brua, og hvor fort treffer steinen? Hva med lyden?", navn: "Steinen fra brua", los: [
      "Positiv retning ned, $v_0 = 0$: $s = \\frac{1}{2} \\cdot 9{,}81\\text{ m/s}^2 \\cdot (2{,}0\\text{ s})^2 = 19{,}6\\text{ m}$.",
      "$v = gt = 9{,}81 \\cdot 2{,}0 = 19{,}6\\text{ m/s}$, omtrent 71 km/h.",
      "**Lyden** går med 340 m/s og bruker 19,6 : 340 = 0,06 s på veien opp. Steinen falt altså i 1,94 s, og da blir høyden $\\frac{1}{2} \\cdot 9{,}81 \\cdot 1{,}94^2 = 18{,}5\\text{ m}$.",
      "**Svar:** Omtrent 18–19 meter. Bommer du med 0,1 s på stoppeklokka, bommer du med 2 meter på høyden. Med to gjeldende siffer i tida er 19 m så godt som det blir."] },
    { feil: "«Ballen har en oppoverrettet kraft fra kastet med seg til den når toppen.»", rett: "Kraften fra hånda slutter i det øyeblikket ballen forlater den. Etter det virker bare tyngden. Ballen fortsetter opp fordi den allerede har fart oppover, og tyngden bruker 1,22 s på å spise den opp." }
  ], oppg: [
    { grad: 2, sp: "NASA oppga at David Scott slapp hammeren fra omtrent 1,6 m høyde. (Andre har målt på filmen og ment at det var lavere.) Hvor lenge falt den på månen ($g = 1{,}62$ m/s²), og hvor lenge ville den falt på jorda?", svar: "Månen: $t = \\sqrt{\\frac{2 \\cdot 1{,}6}{1{,}62}} = 1{,}4$ s. Jorda: $\\sqrt{\\frac{3{,}2}{9{,}81}} = 0{,}57$ s." },
    { grad: 3, sp: "Test reaksjonstida di: En medelev holder en linjal loddrett med nullpunktet mellom fingrene dine og slipper uten varsel. Du griper ved 18,5 cm. Hvor stor er reaksjonstida? Hvorfor lønner det seg å ta middelverdien av ti forsøk, og hvilken systematisk feil forsvinner ikke da?", svar: "$t = \\sqrt{\\frac{2s}{g}} = \\sqrt{\\frac{2 \\cdot 0{,}185}{9{,}81}} = 0{,}194$ s ≈ 0,19 s.\nReaksjonstida varierer fra gang til gang, og gjennomsnittet demper den tilfeldige variasjonen. Systematiske feil: at du gjetter når linjalen slippes, at fingrene bremser linjalen før de stopper den, eller at nullpunktet ikke står der fingrene er." },
    { grad: 4, sp: "En ball kastes rett opp fra 1,5 m over bakken med 12 m/s. Hvor lenge er den i lufta, og med hvilken fart treffer den bakken? Løs med én likning for hele bevegelsen, og forklar hva den negative løsningen betyr.", svar: "Positiv retning opp, nullpunkt på bakken: $0 = 1{,}5 + 12t - 4{,}905t^2$.\nRota i formelen er $\\sqrt{144 + 29{,}43} = 13{,}17$, så $t = \\frac{12 + 13{,}17}{9{,}81} = 2{,}57$ s ≈ 2,6 s.\n$v = 12 - 9{,}81 \\cdot 2{,}57 = -13{,}2$ m/s.\nDen andre løsningen er $t = \\frac{12 - 13{,}17}{9{,}81} = -0{,}12$ s. Det er tidspunktet ballen *ville* forlatt bakken hvis den var skutt opp derfra og passerte 1,5 m med 12 m/s. Den er riktig i likningen, men skjedde ikke." },
    { grad: 5, sp: "Du slipper en stein fra en bru, og ett sekund senere slipper du en til. Holder avstanden mellom dem seg konstant? Regn ut avstanden $x$ som funksjon av tida $t$ etter at den andre ble sluppet, og forklar resultatet med fartsgrafer. Hva ser en tenkt person som sitter på den ene steinen?", svar: "$x = \\frac{1}{2}g(t + 1)^2 - \\frac{1}{2}gt^2 = \\frac{1}{2}g(2t + 1) = gt + \\frac{1}{2}g$. Avstanden er 4,9 m når den andre slippes, og øker med 9,81 m hvert sekund.\nFartsgrafene er to parallelle linjer: Den første steinen er hele tida 9,81 m/s raskere, for de har lik akselerasjon. Arealet mellom linjene øker jevnt.\nEn som sitter på den ene steinen, ser den andre bevege seg bort med *konstant* fart, 9,81 m/s. Sett derfra er det ingen akselerasjon." }
  ] },
  { navn: "En hel rapport", km: "KM5114 KM5137", inn: [
    `I de andre delene står det forsøk du kan gjøre. Her står ett som er gjort ferdig, fra spørsmål til konklusjon. Det viser hva en rapport i fysikk skal inneholde, og hvor grundig den skal være. Målingene er laget for boka: De er regnet ut fra riktig fysikk med litt tilfeldig feil, slik en telefon og en målestav ville gitt.`,
    { gjor: "**Utstyr:** en liten, tung ball (stålkule eller golfball), en målestav på 1,5 m, en telefon som filmer i sakte film (120 eller 240 bilder i sekundet), stativ, en matte.\n\n**Slik gjør du:**\n\n1. Fest målestaven loddrett. Sett telefonen 2–3 meter unna, i høyde med midten av staven.\n2. Film mens en medelev slipper ballen rett foran staven, uten å dytte.\n3. Gå gjennom filmen bilde for bilde. Les av *underkanten* av ballen hvert 0,050 sekund. Med 240 bilder i sekundet er det hvert tolvte bilde.\n4. Skriv tabellen i et regneark.\n\n**Risiko:** En stålkule kan ødelegge gulv og tær. Bruk matte og sko. Ingen har hendene eller hodet under kula.\n\n**Avfall:** ingenting.", navn: "Forsøk: Fallet filmet" },
    { f: rigg(), t: "Oppstillingen. Er telefonen for nær, ser du staven på skrå i topp og bunn, og avlesningene der blir feil." },
    { les: "Rapport: Måling av tyngdeakselerasjonen med mobilkamera", tekst: `**Problemstilling.** Hvor stor er akselerasjonen til en golfball som slippes, og er den konstant gjennom fallet?

**Teori.** Virker bare tyngden, er akselerasjonen konstant, og farten er $v = v_0 + gt$. En graf av farten mot tida skal da være en rett linje med stigningstall $g$. Vi finner farten midt i et tidsrom på 0,100 s av $v = \\frac{\\Delta s}{\\Delta t}$. Med konstant akselerasjon er snittfarten i et tidsrom lik momentanfarten midt i det. Luftmotstanden på en golfball er på det meste rundt 2 % av tyngden ved farten i forsøket, så vi ser bort fra den.

**Utstyr og framgangsmåte.** Golfballen ble sluppet foran en målestav og filmet med 240 bilder i sekundet fra 2,5 m avstand. Vi leste av underkanten av ballen hvert tolvte bilde og anslo at avlesningen var riktig på 0,4 cm. Første bilde i serien er det siste der ballen ser ut til å henge i ro.` },
    `*Hvorfor dette er bra:* Problemstillingen er et spørsmål som kan besvares. Teorien inneholder akkurat det som trengs for å forstå grafen, og det som er sett bort fra, er begrunnet med et tall. Framgangsmåten er så nøyaktig at noen andre kan gjøre det samme.`,
    { tab: [["$t$ (s)", "$s$ (cm)", "$v$ (m/s)"], ["0,00", "0,0", ""], ["0,05", "1,5", "0,59"], ["0,10", "5,9", "1,14"], ["0,15", "12,9", "1,58"], ["0,20", "21,7", "2,02"], ["0,25", "33,1", "2,52"], ["0,30", "46,9", "3,09"], ["0,35", "64,0", "3,57"], ["0,40", "82,6", "3,98"], ["0,45", "103,8", "4,49"], ["0,50", "127,5", ""]], t: "Resultater. Farten ved 0,30 s er for eksempel (64,0 − 33,1) cm : 0,100 s = 3,09 m/s. Første og siste rad mangler en nabo." },
    { f: fallgraf(), t: "Farten mot tida, med den beste rette linja fra regneark. De loddrette strekene viser usikkerheten på 0,08 m/s." },
    { les: "Rapporten fortsetter", tekst: `**Usikkerhet.** Er hver posisjon usikker på 0,4 cm, er forskjellen mellom to av dem usikker på inntil 0,8 cm. Delt på 0,100 s blir usikkerheten i farten 0,08 m/s. Den bratteste linja som går gjennom alle feilfeltene, har stigningstallet 10,0 m/s², og den slakeste 9,4 m/s². Usikkerheten i $g$ er da $\\frac{10{,}0 - 9{,}4}{2} = 0{,}3$ m/s².

**Drøfting.** Punktene ligger på en rett linje innenfor usikkerheten, uten tegn til krumning. Det støtter at akselerasjonen er konstant. Linja krysser aksen ved 0,12 m/s og ikke i null. Det betyr at ballen hadde falt i omtrent 0,012 s, tre bilder, før vi trodde den ble sluppet. Det flytter linja sidelengs, men endrer ikke stigningstallet. Det er grunnen til at vi brukte fartsgrafen: Hadde vi regnet $g = \\frac{2s}{t^2}$ av siste rad alene, ville vi fått 10,2 m/s².` },
    `Kontroller det siste selv: $\\frac{2 \\cdot 1{,}275}{0{,}50^2} = 10{,}2$. Ett galt startbilde gir en feil på 4 % når man bruker ett punkt, og ingen feil når man bruker stigningstallet. Slike innsikter gir uttelling, for de viser at man har forstått *hvorfor* metoden er valgt.`,
    { les: "Rapporten slutter", tekst: `Den viktigste gjenværende feilkilden er at ballen er nærmere kameraet enn staven. Er den 5 cm foran, og kameraet 2,5 m unna, ser alle strekninger 2 % for lange ut. Det er en systematisk feil og ville gitt for *stor* $g$. Vi kunne unngått den ved å slippe ballen helt inntil staven, eller ved å flytte kameraet lenger bort.

**Konklusjon.** Akselerasjonen er konstant innenfor usikkerheten, og vi fant $g = (9{,}7 \\pm 0{,}3)$ m/s². Det stemmer med 9,82 m/s², som er verdien i Norge. Usikkerheten er 3 % og kommer mest fra avlesningen av posisjonen.

**Kilder.** Fysikk 1, kapittel 1 og 2. (Her oppgir du bøker, nettsider og hjelpemidler, også om du har brukt kunstig intelligens, og til hva.)` },
    { eks: "Kontroller tallet i rapporten: En ball er 5 cm foran målestaven, og kameraet står 2,5 m fra ballen. Hvor mange prosent for lange ser strekningene ut?", navn: "Parallakse", los: [
      "Kameraet ser ballen *mot* staven bak. To formlike trekanter har toppunkt i kameraet: Den lille går til ballen (2,50 m unna), den store til staven (2,55 m unna).",
      "En virkelig strekning $s$ ved ballen dekker strekningen $s' = s \\cdot \\frac{2{,}55}{2{,}50} = 1{,}02 \\cdot s$ på staven.",
      "**Svar:** 2 % for langt. Denne feilen heter **parallakse**. Den virker likt på alle målingene, så den synes ikke på spredningen i grafen."] },
    { regel: "- **Svarer** konklusjonen på problemstillingen, med tall og usikkerhet?\n- Kan **noen andre** gjøre forsøket ut fra teksten?\n- Har alle tabeller og grafer **enheter**?\n- Er feilkildene **konkrete**, med retning og størrelse?\n- Er det tydelig hva som er **målt**, og hva som er **regnet ut**?", navn: "Før du leverer en rapport" }
  ], oppg: [
    { grad: 2, sp: "Bruk tabellen i rapporten. Regn ut farten ved 0,15 s og ved 0,40 s, og kontroller at de stemmer med siste kolonne.", svar: "Ved 0,15 s: (21,7 − 5,9) cm : 0,100 s = 158 cm/s = 1,58 m/s.\nVed 0,40 s: (103,8 − 64,0) cm : 0,100 s = 398 cm/s = 3,98 m/s." },
    { grad: 3, sp: "En annen gruppe filmer med 30 bilder i sekundet og leser av hvert bilde med usikkerheten 0,4 cm. De finner farten mellom to bilder som følger etter hverandre. Hvor stor blir usikkerheten i farten? Hvorfor er flere bilder ikke alltid bedre?", svar: "Tida mellom bildene er 0,033 s. Usikkerheten i forskjellen er 0,8 cm, så usikkerheten i farten er 0,8 cm : 0,033 s = 24 cm/s = 0,24 m/s. Det er tre ganger så mye som i rapporten.\nJo kortere tidsrom, desto kortere strekning, og da blir avlesningsfeilen en større del av den. Et langt tidsrom gir mindre usikkerhet i hver fart, men færre punkter. Man må velge noe midt imellom." },
    { grad: 4, sp: "Her er en konklusjon fra en annen rapport: «Forsøket var vellykket. Vi fikk 9,2, og det riktige er 9,81, så vi bommet litt på grunn av luftmotstand og menneskelige feil.» Skriv tre konkrete ting som bør rettes, og skriv en bedre konklusjon. Du kan anta at usikkerheten var 0,3 m/s².", svar: "1) Enhet og usikkerhet mangler. 2) «Vellykket» svarer ikke på problemstillingen. 3) Feilkildene er ikke begrunnet. Virker luftmotstanden så mye? Avviket er 0,6 m/s², det dobbelte av usikkerheten, så noe systematisk er galt.\nBedre: «Vi fant akselerasjonen (9,2 ± 0,3) m/s². Verdien i Norge er 9,82 m/s². Forskjellen er større enn usikkerheten, så målingen har en systematisk feil som drar resultatet ned. Luftmotstanden på en golfball er for liten til å forklare den. Vi tror målestaven sto nærmere kameraet enn ballen, slik at strekningene så for korte ut. Det kan prøves ved å filme en gjenstand med kjent lengde der ballen faller.»" },
    { grad: 5, sp: "Planlegg det samme forsøket for en muffinsform av papir i stedet for en golfball. Hvordan tror du fartsgrafen ser ut? Hva ville du gjort annerledes i framgangsmåten, og hva kan stigningstallet *ikke* brukes til nå? (Du får svaret i kapittel 5.)", svar: "En papirform er lett og har stort areal, så luftmotstanden blir raskt like viktig som tyngden. Grafen starter bratt, med stigningstall nær 9,8 m/s² helt i begynnelsen, og flater ut mot en konstant fart.\nMan trenger lengre fall (minst 2 m), færre avlesninger i begynnelsen og flere mot slutten, og et rom uten trekk. Formen må slippes rett, så den ikke tipper.\nDen beste rette linja gjennom alle punktene har ikke noe med $g$ å gjøre, for akselerasjonen er ikke konstant. Bare tangenten helt i starten nærmer seg $g$." }
  ] },
  { navn: "Test deg selv", km: "KM5114", inn: [
    `Her er bevegelsesoppgaver uten overskrift. Før du regner, svar på tre spørsmål: Er akselerasjonen konstant? Hvilken vei er positiv? Hva spør de egentlig etter? Det siste høres dumt ut, men mange gode regnestykker svarer på noe annet enn det som sto i oppgaven. Spør de *hvor langt*, er svaret i meter. Spør de *hvor lenge*, er det i sekunder. Sjekk også til slutt at svaret har den enheten.`,
    { tab: [["Står det …", "… så er dette ofte veien"], ["en graf", "stigningstall eller areal"], ["«konstant fart»", "$s = vt$ og ingenting annet"], ["«jevnt», «konstant akselerasjon»", "de fire likningene"], ["«slippes», «kastes opp»", "$a = -g$, med positiv retning opp"], ["to som møtes eller tar igjen", "én posisjonslikning for hver, sett dem like"], ["farten endrer seg i flere trinn", "del opp, ett trinn av gangen"]] },
    `### Et eksempel som bruker flere ting på en gang

Oppgaver i fysikk er sjelden bare én likning. De er en kjede, og kunsten er å se hvilket ledd du mangler.`,
    { eks: "En rakettmodell skytes rett opp fra ro. Motoren gir akselerasjonen 18 m/s² i 1,5 s. Så er drivstoffet brukt opp, og raketten er i fritt fall. Se bort fra luftmotstanden. Hvor høyt kommer den, og hvor lenge er den i lufta?", navn: "Raketten i to trinn", los: [
      { t: "**Tegn fartsgrafen først.** Farten øker jevnt i 1,5 s og avtar så med 9,81 m/s hvert sekund, helt til raketten treffer bakken.", f: rakett() },
      "**Trinn 1**, med positiv retning opp: $v_1 = at = 18 \\cdot 1{,}5 = 27\\text{ m/s}$. Høyden er $s_1 = \\frac{1}{2} \\cdot 18 \\cdot 1{,}5^2 = 20{,}25\\text{ m}$.",
      "**Trinn 2:** Nå er startfarten 27 m/s og $a = -9{,}81\\text{ m/s}^2$. Til toppen: $s_2 = \\frac{27^2}{2 \\cdot 9{,}81} = 37{,}2\\text{ m}$, og det tar $\\frac{27}{9{,}81} = 2{,}75\\text{ s}$.",
      "**Høyden:** $20{,}25 + 37{,}2 = 57{,}4\\text{ m}$.",
      "**Trinn 3**, ned fra toppen: $t = \\sqrt{\\frac{2 \\cdot 57{,}4}{9{,}81}} = 3{,}42\\text{ s}$.",
      "**Svar:** Den kommer 57 meter høyt og er i lufta i 1,5 + 2,75 + 3,42 = 7,7 sekunder.",
      "**Rimelig?** Mange tror at raketten begynner å falle når motoren stopper. Det gjør den ikke. To tredeler av høyden kommer *etterpå*. I virkeligheten vil luftmotstanden gjøre turen kortere."] },
    `### To svar på samme spørsmål

Spørsmålet er: *«En ball kastes rett opp. Beskriv farten og akselerasjonen fra den forlater hånda til den er tilbake.»*`,
    { les: "Middels svar", tekst: "Ballen har høy fart i begynnelsen, og så bremser den på grunn av tyngden til den stopper på toppen. Så akselererer den nedover igjen. Akselerasjonen er negativ på vei opp og positiv på vei ned." },
    { les: "Godt svar", tekst: "Jeg velger positiv retning oppover og ser bort fra luftmotstanden. Farten er størst når ballen forlater hånda, avtar jevnt, er null på toppen og er negativ på vei ned. Fartsgrafen er én rett linje med stigningstallet −9,81 m/s², uten knekk på toppen. Akselerasjonen er altså den samme hele veien: Den peker nedover både når ballen bremser og når den øker farten, for tyngden snur ikke når ballen snur. Kommer ballen tilbake i samme høyde, har den like stor fart som i starten, med motsatt fortegn." },
    "Det første svaret har én direkte feil: Akselerasjonen skifter ikke fortegn. Den forveksler «bremser» med «negativ akselerasjon». Det andre svaret velger retning først, og da kommer resten av seg selv. Det bruker også grafen som begrunnelse, og det er som regel tydeligere enn ord.",
    `### Fire feller

- **Enheten.** Setter du 50 km/h inn i $\\frac{v^2}{2a}$, blir svaret 13 ganger for stort. Gjør om til m/s før du gjør noe annet.
- **Grafen som ligner på noe.** En posisjonsgraf som går oppover, handler ikke om en bakke. En fartsgraf som går nedover, handler ikke om å kjøre tilbake.
- **Snittfart som midten.** $\\frac{v_0 + v}{2}$ er snittfarten bare når akselerasjonen er konstant.
- **Nullpunktet som flytter seg.** I likningene er $s$ regnet fra der $t = 0$. Deler du opp bevegelsen, begynner både $s$ og $t$ på nytt i hvert trinn, og du må legge sammen til slutt.`,
    { les: "Togets regnskap, etter kapittel 2", tekst: `**Sikkert:** Fra Riksgränsen til Narvik stasjon er det 39 km. I 50 km/h tar det 47 minutter. I så lang tid er toget i nedoverbakke.

**Nytt:** Et tog som trenger en halv kilometer på å stoppe, må planlegge farten lenge i forveien. De to førerne kan ha valgt ulikt, selv om snittfarten ble nesten lik.

**Mangler:** Hva som *skal til* for å holde farten nede i bakken, eller oppe på flatene. Vi kan beskrive bevegelsen, men vi har ikke spurt hvorfor den er som den er.` }
  ], oppg: [
    { grad: 1, sp: "En heis går opp 24 m på 16 s. Hva er gjennomsnittsfarten? Hvorfor er den ikke lik den største farten heisen har?", svar: "24 m : 16 s = 1,5 m/s. Heisen starter og stopper, så i deler av tida går den saktere enn snittet. Da må den i andre deler gå fortere." },
    { grad: 2, sp: "En bil bremser fra 80 km/h til 50 km/h på 3,0 s. Finn akselerasjonen og hvor langt bilen kjører mens den bremser.", svar: "80 km/h = 22,2 m/s og 50 km/h = 13,9 m/s. $a = \\frac{13{,}9 - 22{,}2}{3{,}0} = -2{,}8$ m/s².\n$s = \\frac{22{,}2 + 13{,}9}{2} \\cdot 3{,}0 = 54$ m." },
    { grad: 3, sp: "En stein slippes fra toppen av et tårn. Den faller de siste 15 meterne på 0,50 s. Hvor høyt er tårnet?", svar: "Snittfarten på de siste 15 m er 30 m/s. Med konstant akselerasjon er det farten midt i tidsrommet, altså 0,25 s før bakken. Den farten hadde steinen etter $t = \\frac{30}{9{,}81} = 3{,}06$ s. Hele fallet tok 3,06 + 0,25 = 3,31 s.\n$h = \\frac{1}{2} \\cdot 9{,}81 \\cdot 3{,}31^2 = 53{,}7$ m ≈ 54 m." },
    { grad: 4, sp: "To tog kjører mot hverandre på samme spor i 50 km/h og 45 km/h. Begge førerne ser hverandre på 1000 m avstand og bremser straks, med akselerasjoner av størrelsen 0,20 m/s² og 0,25 m/s² (det tomme toget bremser best). Kolliderer de? Hva sier svaret om hvorfor signalene på banen må være lenger framme enn det føreren kan se?", svar: "Bremselengdene: $\\frac{13{,}9^2}{0{,}40} = 482$ m og $\\frac{12{,}5^2}{0{,}50} = 313$ m. Til sammen 795 m. De stopper med omtrent 205 m mellom seg.\nMed 2 s reaksjonstid går det enda 53 m, og det holder fortsatt. Men i en sving eller i snøvær ser man ikke 1000 m. Er sikten 700 m, går det galt. Derfor får føreren beskjed av signaler lenge før, og derfor kan bare ett tog av gangen slippes inn på strekningen mellom to stasjoner." },
    { grad: 5, sp: "En basketball slippes fra 1,80 m, treffer gulvet og spretter opp til 1,35 m. Den er i kontakt med gulvet i 0,012 s. Tegn fartsgrafen fra den slippes til den når toppen etter spretten (positiv retning opp). Finn gjennomsnittsakselerasjonen mens den berører gulvet, og sammenlign med $g$. Hva er galt med å tegne grafen med et loddrett sprang ved gulvet?", svar: "Farten rett før: $-\\sqrt{2 \\cdot 9{,}81 \\cdot 1{,}80} = -5{,}94$ m/s. Rett etter: $+\\sqrt{2 \\cdot 9{,}81 \\cdot 1{,}35} = +5{,}15$ m/s.\n$a = \\frac{5{,}15 - (-5{,}94)}{0{,}012} = 924$ m/s² ≈ 9,2 · 10² m/s², omtrent 94 ganger $g$.\nGrafen: rett linje ned fra 0 til −5,94 m/s på 0,61 s, en svært bratt linje opp til +5,15 m/s på 0,012 s, og så rett linje ned til 0 på 0,52 s. De to slake linjene er parallelle, for begge har stigningstallet −9,81 m/s².\nEt loddrett sprang ville betydd uendelig stor akselerasjon. Det ser nesten slik ut på grafen, men ballen trenger litt tid." }
  ] }
  ],
  sam: ["Velg nullpunkt og positiv retning først. Posisjon, fart og akselerasjon har fortegn.", "Farten er stigningstallet til posisjonsgrafen. Akselerasjonen er stigningstallet til fartsgrafen.", "Arealet under fartsgrafen er forflytningen. Arealet under akselerasjonsgrafen er endringen i fart.", "Noe bremser når fart og akselerasjon har *motsatt* fortegn, ikke når akselerasjonen er negativ.", "De fire bevegelseslikningene gjelder bare når akselerasjonen er konstant. Velg den som mangler størrelsen du ikke bryr deg om.", "I fritt fall er akselerasjonen 9,81 m/s² nedover hele tida, også på toppen av et kast.", "Dobbel fart gir fire ganger så lang bremselengde."],
  samf: samfig2() }
]];
}
