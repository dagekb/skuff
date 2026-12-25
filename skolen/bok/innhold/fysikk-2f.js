/* Fysikk 2, kapittel 6. Tegnesakene kommer fra fysikk-2.js */
{
const { r, S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, KULL, MORK, HVIT, BRUN, NATT, P, C, E, R, G, TX, strek, pil, maalpil, fig, seri, terning, pkt, t3, diagram, stabel, krefter, KF, soyler, stolper, flytkort, blande, kode, rute4, samfig, rakettF, satF, folkF, kloden, kryssF, prikkF, buePil, vinkelF, logg } = BOKER["fysikk-2"].v;
/* ---------- Figurene i kapittel 6 ---------- */
const magF = (x, y, s = 1, v = 0) => G(x, y, s, R(-13, -20, 26, 20, "#d9584a", 2, 2) + R(-13, 0, 26, 20, "#4a7fc0", 2, 2) + TX(0, -4, "N", { s: 16, f: "#fff", v: 700 }) + TX(0, 16, "S", { s: 16, f: "#fff", v: 700 }), v);
const aapning6 = () => { const ror = (x, f, k, y, n, t) => R(x - 26, 40, 52, 240, f, 3, 2.4) + R(x - 17, 40, 34, 240, k, 0, 0) + magF(x, y) + TX(x, 24, n, { s: 19, v: 700 }) + TX(x, 312, t, { s: 19, f: ROD }); return fig(640, 330, R(0, 0, 640, 330, "#eef3f8", 10, 0) + ror(110, "#dfe3e8", "#fff", 306 - 60 + 14, "plast", "0,45 s") + ror(260, "#d79a63", "#f3dcc6", 76, "kobber", "6,2 s") + TX(350, 96, "samme magnet,\nsluppet samtidig", { s: 19, a: "start", v: 500 }) + TX(350, 168, "Kobber er ikke\nmagnetisk.", { s: 19, a: "start", v: 500 }) + TX(350, 248, "Hva holder den oppe?", { s: 21, a: "start", v: 700 }), "To rør på én meter står ved siden av hverandre. I plastrøret er magneten nesten nede, tid 0,45 sekunder. I kobberrøret er den samme magneten bare så vidt kommet inn i røret, tid 6,2 sekunder"); };
const fluksF = () => { const del = (x, a, t) => { const v = a * Math.PI / 180, cx = 84, cy = 100, h = 58; const n = [Math.cos(v), Math.sin(v)]; return G(x, 0, 1, seri(6, i => pil(0, 40 + i * 24, 168, 40 + i * 24, "#9dbbdc", 2)) + strek(`M${rd(cx - h * n[1])} ${rd(cy + h * n[0])}L${rd(cx + h * n[1])} ${rd(cy - h * n[0])}`, "#a3722b", 7) + pil(cx, cy, cx + 62 * n[0], cy + 62 * n[1], KULL, 3.4) + TX(cx + 74 * n[0] + (a > 80 ? 14 : 0), cy + 74 * n[1] + (a < 10 ? -8 : 10), "n", { s: 20, i: true, halo: "#fff" }) + TX(cx, 212, t, { s: 19 })); }; return fig(620, 226, del(0, 0, "α = 0: alt") + del(222, 60, "α = 60°: halvparten") + del(444, 90, "α = 90°: ingenting"), "En sløyfe sett fra siden i et magnetfelt mot høyre, i tre stillinger. Når normalen peker langs feltet, går alt feltet gjennom. Når normalen danner 60 grader med feltet, går halvparten gjennom. Ved 90 grader går ingenting gjennom"); };
const vinduF = () => { const a = 78.2 * Math.PI / 180, L = 128; return fig(560, 246, R(0, 20, 170, 200, "#e9edf1", 0, 0) + strek("M170 20V70M170 170V220", "#8a6a4f", 9) + strek("M170 70V170", "#7fb0dc", 6) + strek("M0 220H540", S, 2.4) + pil(170, 120, 250, 120, KULL, 3.4) + TX(258, 126, "n, mot nord", { s: 19, i: true, a: "start" }) + [0, 1, 2].map(i => pil(150 + i * 34 - L * Math.cos(a) * .5, 120 - L * .5 * Math.sin(a) + 14, 150 + i * 34 + L * Math.cos(a) * .5, 120 + L * .5 * Math.sin(a) + 14, BLA, 3)).join("") + TX(250, 190, "B, 78° under vannrett", { s: 19, a: "start", f: BLA }) + TX(80, 132, "inne", { s: 19, v: 500 }) + TX(330, 50, "vinduet: 1,2 m²", { s: 19, a: "start", v: 500 }), "En vegg med et vindu mot nord, sett fra siden. Normalen peker vannrett mot nord. Jordas magnetfelt peker bratt ned, så bare en liten del går gjennom vinduet", 500); };
const cosF = () => stabel([0, .04, .01], [{ yn: "fluks gjennom spolen (mWb)", y: [-1, 1, 1], H: 150, serier: [{ p: pkt(t => Math.cos(2 * Math.PI * 50 * t), 0, .04, 120), f: BLA }] }, { yn: "spenning (V)", y: [-100, 100, 50], serier: [{ p: pkt(t => 94.2 * Math.sin(2 * Math.PI * 50 * t), 0, .04, 120), f: ROD }] }], "To grafer med samme tidsakse. Fluksen er en cosinuskurve mellom 1 og −1 milliweber. Spenningen er en sinuskurve med toppverdi 94 volt. Spenningen er størst når fluksen er null, og null når fluksen er størst", { H: 170 });
const lenzF = () => { const del = (y, inn) => G(0, y, 1, G(96, 62, 1, R(-46, -15, 46, 30, "#4a7fc0", 2, 2) + R(0, -15, 46, 30, "#d9584a", 2, 2) + TX(-23, 7, "S", { s: 18, f: "#fff", v: 700 }) + TX(23, 7, "N", { s: 18, f: "#fff", v: 700 })) + (inn ? pil(70, 26, 126, 26, ORANSJE, 4) : pil(126, 26, 70, 26, ORANSJE, 4)) + E(262, 62, 20, 50, "none", 7, "#c98a4e") + (inn ? pil(244, 74, 243, 52, ROD, 3.4) : pil(243, 50, 244, 74, ROD, 3.4)) + (inn ? pil(230, 62, 174, 62, BLA, 4) : pil(174, 62, 230, 62, BLA, 4)) + TX(310, 40, inn ? "Magneten kommer nærmere." : "Magneten trekkes ut.", { s: 18, a: "start", v: 700 }) + TX(310, 68, inn ? "Fluksen øker. Strømmen lager\net felt mot magneten." : "Fluksen minker. Strømmen lager\net felt samme vei som før.", { s: 18, a: "start", v: 500 }) + TX(310, 116, inn ? "Ringen skyver fra." : "Ringen holder igjen.", { s: 18, a: "start", f: ROD })); return fig(600, 280, del(0, true) + del(146, false), "En magnet og en kobberring i to situasjoner. Når nordpolen nærmer seg, lager ringen et felt mot magneten og skyver fra. Når magneten trekkes ut, lager ringen et felt samme vei og holder igjen", 580); };
const skinneF = () => fig(600, 236, R(60, 40, 400, 150, "#f3f6fa", 0, 0) + seri(21, i => kryssF(96 + (i % 7) * 54, 66 + Math.floor(i / 7) * 48, 6, "#9dbbdc")) + strek("M460 40H60V190H460", "#6a737d", 5) + R(46, 88, 28, 54, "#fff", 2, 2.2) + TX(34, 122, "R", { s: 21, i: true, a: "end" }) + strek("M280 28V202", "#c98a4e", 10) + pil(290, 82, 374, 82, ORANSJE, 5) + TX(382, 88, "v", { s: 21, i: true, a: "start", f: "#b35c14", halo: "#f3f6fa" }) + pil(270, 150, 196, 150, GRONN, 5) + TX(188, 156, "F", { s: 21, i: true, a: "end", f: GRONN, halo: "#f3f6fa" }) + pil(280, 140, 280, 96, ROD, 4) + TX(266, 114, "I", { s: 21, i: true, f: ROD, a: "end", halo: "#f3f6fa" }) + maalpil(490, 40, 490, 190) + TX(502, 122, "l", { s: 22, i: true, a: "start" }) + TX(260, 226, "B går inn i arket", { s: 18, f: BLA, v: 500 }), "En metallstang glir mot høyre på to skinner i et magnetfelt inn i arket. Strømmen i stanga går oppover, og magnetkraften på stanga peker mot venstre, mot bevegelsen", 540);
const spoleT = t => { const v0 = 1, g = 9.81, a = .025, N = .014, z = v0 * t + g * t * t / 2, v = v0 + g * t; return N * 3 * z / a ** 2 / (1 + (z / a) ** 2) ** 2.5 * v * -1; };
const spoleGraf = () => diagram({ b: 580, h: 300, x: [-60, 60, 20], y: [-.6, .6, .2], xn: "tid (ms)", yn: "spenning (V)", serier: [{ p: pkt(t => spoleT(t / 1000), -60, 60, 160), f: ROD, areal: true }], ekstra: (X, Y) => TX(X(-40), Y(.3), "magneten inn", { s: 18, halo: "#fff" }) + TX(X(42), Y(-.36), "magneten ut", { s: 18, halo: "#fff" }), alt: "Spenningen mens en magnet faller gjennom en spole: først en bred topp den ene veien, så en smalere og høyere topp den andre veien" });
const tetherF = () => fig(580, 290, seri(12, i => kryssF(60 + (i % 4) * 112, 60 + Math.floor(i / 4) * 76, 6, "#9dbbdc")) + P("M0 262Q290 226 580 262V290H0Z", "#9fc3a6", 0) + strek("M230 46V206", "#a3722b", 2.6) + C(230, 40, 13, "#e3e7ec", 2.2) + G(230, 214, 1, P("M-40 8L-26 -6H22L42 6V10H-40Z", "#f3f5f8", 2.2) + P("M-40 8L-46 -14L-34 -12L-26 -6Z", "#c7ccd2", 2)) + TX(252, 46, "satellitten: +", { s: 18, a: "start", f: ROD, halo: "#fff" }) + pil(286, 214, 366, 214, ORANSJE, 5) + TX(374, 220, "7,7 km/s", { s: 18, a: "start", f: "#b35c14", halo: "#fff" }) + pil(222, 128, 168, 128, GRONN, 5) + TX(160, 118, "kraft på\nkabelen", { s: 18, a: "end", f: GRONN, halo: "#fff" }) + pil(230, 170, 230, 104, ROD, 4) + TX(242, 142, "I", { s: 21, i: true, f: ROD, a: "start", halo: "#fff" }) + TX(420, 110, "19,7 km kabel\n3500 V", { s: 19, a: "start", v: 700 }) + TX(290, 282, "B mot nord, inn i arket", { s: 17.5, f: BLA }), "En romferge i bane mot øst med en satellitt i en lang kabel rett over seg. Jordas magnetfelt peker mot nord, inn i arket. Den øverste enden blir positiv, strømmen går oppover, og kraften på kabelen peker bakover", 540);
const effF = () => diagram({ b: 580, h: 300, x: [0, 40, 10], y: [-400, 400, 200], xn: "tid (ms)", yn: "spenning (V)", serier: [{ p: pkt(t => 325 * Math.sin(2 * Math.PI * t / 20), 0, 40, 120), f: ROD }, { p: [[0, 230], [40, 230]], f: BLA, stiplet: true, navn: "effektivverdi 230 V", sted: [15.6, 262] }], ekstra: (X, Y) => TX(X(5), Y(325) - 8, "325 V", { s: 18, f: ROD, halo: "#fff" }) + maalpil(X(0), Y(-368), X(20), Y(-368)) + TX(X(10), Y(-368) - 8, "20 ms", { s: 18, halo: "#fff" }), alt: "Spenningen i stikkontakten: en sinuskurve med toppverdi 325 volt og periode 20 millisekunder. En stiplet linje viser effektivverdien 230 volt" });
const kraftF = () => stolper([["vann", 89.9, "#7fa9d4", "89,9 %"], ["vind", 8.6, "#7fa9d4", "8,6 %"], ["varme", 1.3, "#7fa9d4", "1,3 %"], ["sol", .2, "#eeb43a", "0,2 %"]], { L: 80, b: 560, topp: "Norsk strømproduksjon i 2025: 161,8 TWh", alt: "Norsk strømproduksjon i 2025: vann 89,9 prosent, vind 8,6 prosent, varme 1,3 prosent og sol 0,2 prosent" });
const nettF = () => { const mast = (x, h) => strek(`M${x - 13} 170L${x} ${170 - h}L${x + 13} 170M${x - 20} ${170 - h * .78}H${x + 20}M${x - 8} ${170 - h * .4}L${x + 9} ${170 - h * .2}M${x + 8} ${170 - h * .4}L${x - 9} ${170 - h * .2}`, KULL, 2.2); const trafo = x => R(x - 17, 124, 34, 46, "#c7ccd2", 3, 2) + C(x, 140, 8, "none", 2.2) + C(x, 152, 8, "none", 2.2); return fig(640, 236, strek("M0 170H640", S, 2.4) + R(6, 104, 74, 66, "#dfe6ee", 4, 2) + TX(43, 143, "kraftverk", { s: 15.5 }) + trafo(112) + mast(172, 116) + mast(262, 116) + mast(352, 116) + strek("M112 124L152 80Q212 96 242 80Q302 96 332 80L372 80L416 124", ROD, 2.2) + trafo(416) + mast(476, 62) + strek("M416 124L456 122Q490 130 530 134", ROD, 2) + trafo(536) + P("M584 170V126L608 106L632 126V170Z", "#f0dcc0", 2.2) + strek("M553 140L584 134", ROD, 2) + TX(100, 196, "20 kV", { s: 18 }) + TX(262, 196, "420 kV", { s: 19, f: ROD }) + TX(476, 196, "22 kV", { s: 18 }) + TX(604, 196, "230 V", { s: 18 }) + TX(262, 224, "lang avstand, liten strøm", { s: 18, v: 500 }) + TX(540, 224, "kort avstand", { s: 18, v: 500 }), "Veien fra kraftverk til hus: en transformator øker spenningen fra 20 til 420 kilovolt, høye master fører strømmen langt, og to transformatorer senker spenningen til 22 kilovolt og 230 volt"); };
const toppF = () => fig(600, 260, P("M120 38H400V150Q400 160 390 160H130Q120 160 120 150Z", "#c7ccd2", 2.6) + R(130, 60, 260, 88, "#a9d3ee", 2, 0) + strek("M120 60H60", KULL, 9) + R(124, 150, 272, 10, "#e08a78", 0, 0) + R(60, 166, 400, 12, "#3b4048", 2, 2) + seri(8, i => C(150 + i * 32, 200, 9, "#d79a63", 2)) + [170, 215, 305, 350].map((x, i) => pil(x, 192, x, 142, BLA, 2.6)).join("") + TX(256, 112, "vann", { s: 18, v: 500 }) + TX(420, 142, "virvelstrøm i bunnen", { s: 18, a: "start", f: ROD }) + TX(256, 240, "spole med 20 000–100 000 svingninger i sekundet", { s: 18, v: 500 }), "Tverrsnitt av en kjele på en induksjonstopp. Under glassplata ligger en spole. Feltet går opp gjennom glasset og inn i bunnen av kjelen, der det går virvelstrømmer", 560);
const gicF = () => { const T = x => R(x - 18, 128, 36, 42, "#c7ccd2", 3, 2) + C(x, 143, 8, "none", 2) + C(x, 155, 8, "none", 2) + strek(`M${x} 170V206`, "#a3722b", 3); return fig(640, 300, R(0, 0, 640, 170, "#16243f", 0, 0) + R(0, 170, 640, 130, "#b9a58c", 0, 0) + P("M60 34Q200 6 330 34T600 30V74Q470 100 330 72T60 80Z", "#5be08f", 0, S, 'opacity=".55"') + pil(200, 52, 440, 52, "#ffd36b", 5) + TX(320, 24, "strøm i nordlyset, 100 km oppe", { s: 18, f: "#fff" }) + strek("M110 128Q320 158 530 128", "#ffb9a8", 3) + pil(300, 142, 330, 142, "#ffb9a8", 3.4) + T(110) + T(530) + pil(530, 210, 400, 252, ROD, 3.6) + strek("M400 252Q320 268 240 252", ROD, 3.4) + pil(240, 252, 112, 210, ROD, 3.6) + TX(320, 236, "tilbake gjennom bakken", { s: 18 }) + TX(320, 122, "kraftlinje, 100 km", { s: 18, f: "#fff" }) + TX(20, 290, "sløyfe: linja og bakken", { s: 18, a: "start", v: 500 }), "Nordlyset er en elektrisk strøm hundre kilometer oppe. Under går en kraftlinje mellom to transformatorer som er koblet til jord. Linja og bakken danner en sløyfe, og når magnetfeltet fra nordlyset endrer seg, går det strøm rundt i den"); };
const samfig6 = () => samfig([
  { t: "Fluks", f: "#e7eff7", u: TX(16, 74, "Φ = BA cos α", { s: 21, a: "start", f: BLA }) + TX(16, 108, "α mellom B og normalen", { s: 18, a: "start", v: 500 }) + TX(16, 140, "enhet: Wb = T·m²", { s: 18, a: "start", v: 500 }) },
  { t: "Faraday og Lenz", f: "#e7eff7", u: TX(16, 74, "ε = −N ΔΦ/Δt", { s: 21, a: "start", f: ROD }) + TX(16, 108, "stang: ε = Blv", { s: 19, a: "start" }) + TX(16, 140, "motvirker alltid endringen", { s: 18, a: "start", v: 500 }) },
  { t: "Generator", f: "#fbf0d8", u: strek("M20 104" + Array.from({ length: 41 }, (_, i) => `L${20 + i * 3} ${rd(104 - 34 * Math.sin(i / 40 * 4 * Math.PI))}`).join(""), ROD, 3) + TX(160, 84, "ε_{maks} = NBAω", { s: 19, a: "start" }) + TX(160, 118, "U_{eff} = U_{maks}/√2", { s: 19, a: "start" }) },
  { t: "Transformator", f: "#fbf0d8", u: TX(16, 74, "U_1/U_2 = N_1/N_2", { s: 20, a: "start" }) + TX(16, 108, "U_1I_1 = U_2I_2", { s: 20, a: "start" }) + TX(16, 140, "tap i linja: P = RI²", { s: 18, a: "start", f: ROD }) }
], "Fire ruter: fluks, Faradays og Lenz' lov, generatoren og transformatoren");
BOKER["fysikk-2"].mer = [...(BOKER["fysikk-2"].mer || []), () => [
{ navn: "Induksjon", f: aapning6(),
  laer: ["regne ut magnetisk fluks gjennom en flate, også når flaten står på skrå", "lage spenning med magneter på flere måter, og bruke Faradays og Lenz' lov på resultatene", "forklare hvordan generatorer gjør bevegelse til vekselspenning, og vurdere hvor bærekraftig strømmen er", "regne på transformatorer og energitap i kraftnettet", "forklare induksjon i ting du bruker, og hvorfor nordlys kan slå ut strømmen"],
  inn: [
    r`Slipp en sterk magnet gjennom et kobberrør. Kobber er ikke magnetisk. Magneten fester seg ikke til røret, og den tar ikke borti veggen. Likevel daler den nedover som om røret var fullt av sirup, og bruker seks sekunder på en meter. Et plastrør med samme mål slipper den gjennom på under et halvt sekund.

Noe holder igjen. Det kan ikke være magnetisme alene, for kobberet er ikke en magnet. Det kan ikke være elektrisitet alene, for ingen har koblet til et batteri. Svaret er at magneten *lager* strømmen selv, mens den faller.

Michael Faraday fant dette ut i 1831. Ørsted hadde vist at strøm lager magnetfelt, og Faraday lette i ti år etter det motsatte. Han la sterke magneter ved siden av ledninger og ventet på strøm. Det kom ingen. Så la han merke til at nåla på måleren rykket til i det øyeblikket strømmen i en spole ved siden av ble slått *på* eller *av*. Noen uker senere fikk han den samme virkningen ved å *flytte* en magnet.

Nesten all strømmen i Norge lages slik.`
  ],
  del: [
  { navn: "Hvor mye felt går gjennom?", ferd: ["fy2-fluks"], km: "KM5118 KM5138", antall: [1, 1, 1, 1, 1], inn: [
    r`For å forstå induksjon trenger vi et mål for hvor mye magnetfelt som går gjennom en sløyfe. Tenk på et vindu i regnvær. Hvor vått det blir på gulvet innenfor, avhenger av tre ting: hvor hardt det regner, hvor stort vinduet er, og hvor skrått regnet kommer. Regner det rett ned, kommer det ingenting inn, samme hvor hardt det regner.

Magnetfelt er ikke regn, for ingenting *beveger* seg gjennom sløyfa. Men regnestykket er det samme.`,
    { f: fluksF(), t: "Sløyfa sett fra siden, i tre stillinger. Pila n er normalen, som står vinkelrett på flaten." },
    { regel: r`Fluksen gjennom en plan flate med arealet $A$ i et homogent felt $B$ er

$$\Phi = BA\cos\alpha$$

der $\alpha$ er vinkelen mellom feltet og **normalen** til flaten. Enheten er **weber**: $1\text{ Wb} = 1\text{ T·m}^2$.`, navn: "Magnetisk fluks" },
    r`Vinkelen er den vanligste kilden til feil. Den måles fra normalen, ikke fra flaten. Står det i oppgaven at feltet danner 30° med *flaten*, er $\alpha = 60°$. Tegn normalen hver gang, så slipper du å huske om det er sinus eller cosinus. Kontroller deretter med ytterpunktene: Når feltet går rett inn gjennom flaten, skal svaret være størst mulig, og når det glir langs flaten, skal det være null.

Et annet bilde som hjelper, er feltlinjene. Fluksen er et mål for hvor mange linjer som går gjennom sløyfa. Tette linjer og stor sløyfe gir mye fluks. Dreier du sløyfa, slipper noen av linjene forbi på siden. Derfor kalles $B$ også *flukstetthet*: Det er fluksen per kvadratmeter når flaten står rett på feltet.

Normalen har to mulige retninger, og du velger selv hvilken. Valget bestemmer fortegnet på fluksen. Det viktige er at du holder på det samme valget gjennom hele oppgaven, for det er *endringer* vi er på jakt etter.

### Fluksen gjennom et vindu

Du sitter i jordas magnetfelt akkurat nå, og det går rett gjennom deg, bordet og veggene. Hvor mye av det kommer inn gjennom vinduet?`,
    { eks: r`Et vindu i en vegg mot nord i Andenes har arealet 1,2 m². Feltet er 53,7 µT og peker mot nord og 78,2° ned fra vannrett. (Vi ser bort fra at magnetisk nord ikke er helt det samme som nord.) a) Finn fluksen gjennom vinduet. b) Finn fluksen gjennom gulvet, som er 20 m².`, navn: "Vinduet mot nord", f: vinduF(), los: [
      r`**a)** Normalen til vinduet er vannrett mot nord, så $\alpha = 78,2°$: $\Phi = 53,7 \cdot 10^{-6} \cdot 1,2 \cdot \cos 78,2°\text{ Wb} = 1,3 \cdot 10^{-5}\text{ Wb}$.`,
      r`**b)** Normalen til gulvet er loddrett, så $\alpha = 90° - 78,2° = 11,8°$: $\Phi = 53,7 \cdot 10^{-6} \cdot 20 \cdot \cos 11,8°\text{ Wb} = 1,1 \cdot 10^{-3}\text{ Wb}$.`,
      r`**Rimelig?** Feltet peker nesten rett ned, så gulvet får nesten alt. Per kvadratmeter får vinduet bare en femdel av det gulvet får. Ved ekvator ville det vært omvendt.`] },
    r`### Tre måter å endre fluksen på

Formelen har tre faktorer, så det finnes tre måter å endre $\Phi$ på:

1. Endre **feltet**. Flytt en magnet nærmere, eller skru på strømmen i en spole ved siden av.
2. Endre **arealet**. Klem sløyfa sammen, eller dra den ut av feltet.
3. Endre **vinkelen**. Drei sløyfa eller magneten rundt.

Alle tre brukes i virkelige apparater, og oppgaver om induksjon begynner nesten alltid med å finne ut hvilken av dem det gjelder. De to andre er da konstanter og kan settes utenfor. En mikrofon bruker den første, en gitarpickup også. En generator bruker den tredje. Hvis bare en del av sløyfa er inne i feltet, er det arealet av *den* delen som skal inn i formelen.

Når ei sløyfe dreies jevnt med vinkelfarten $\omega$, er vinkelen $\alpha = \omega t$, og fluksen blir en cosinuskurve: $\Phi = BA\cos\omega t$. Den svinger mellom $BA$ og $-BA$. Negativ fluks betyr bare at feltet går inn gjennom den siden som var baksiden.`,
    { eks: r`En flat, sirkelformet spole med radius 10 cm ligger på gulvet i Andenes. Den snus rundt så oversiden blir underside. Hvor mye endrer fluksen gjennom hver vinding seg?`, navn: "Snu den på hodet", los: [
      r`**Før:** Normalen velges nedover. $A = \pi \cdot 0,10^2\text{ m}^2 = 0,0314\text{ m}^2$ og $\alpha = 11,8°$, så $\Phi_1 = 53,7 \cdot 10^{-6} \cdot 0,0314 \cdot \cos 11,8°\text{ Wb} = 1,65\text{ µWb}$.`,
      r`**Etter:** Normalen følger spolen og peker nå oppover. $\Phi_2 = -1,65\text{ µWb}$.`,
      r`**Endringen:** $\Delta\Phi = \Phi_2 - \Phi_1 = -3,3\text{ µWb}$.`,
      r`**Rimelig?** Mange svarer null, for «det er like mye felt gjennom den». Men sett fra spolen har feltet snudd. Å snu er å endre dobbelt så mye som å fjerne.`] },
    { feil: r`Mange tror at fluksen gjennom en spole med 100 vindinger er hundre ganger så stor som gjennom én vinding.`, rett: r`Fluksen gjennom hver vinding er den samme. Antall vindinger kommer inn i Faradays lov i neste delkapittel, der hver vinding bidrar med sin egen spenning.` }
  ], oppg: [
    { grad: 2, sp: r`En sløyfe på 40 cm² er i et felt på 0,30 T. Finn fluksen når feltet danner a) 0°, b) 60° og c) 90° med normalen. d) Hva blir den når feltet danner 60° med *flaten*?`, svar: r`$BA = 0,30 \cdot 40 \cdot 10^{-4} = 1,2$ mWb. a) 1,2 mWb. b) 0,60 mWb. c) 0. d) $\alpha = 30°$: 1,0 mWb.` },
    { grad: 3, sp: r`Et kvadratisk område med side 10 cm har et homogent felt på 0,50 T. En kvadratisk sløyfe med side 6,0 cm dras jevnt gjennom området med farten 2,0 cm/s, vinkelrett på feltet. Skisser fluksen som funksjon av tida fra sløyfa begynner å gå inn, til den er helt ute.`, svar: r`Største fluks er $0,50 \cdot 0,060^2 = 1,8$ mWb. Den øker jevnt fra 0 til 1,8 mWb på 3,0 s, er konstant i $\frac{10 - 6,0}{2,0} = 2,0$ s og minker jevnt til 0 på de siste 3,0 s. I alt 8,0 s.` },
    { grad: 4, sp: r`En lang spole med 800 vindinger per meter fører 3,0 A. Inne i den ligger en liten sløyfe med areal 5,0 cm², der normalen danner 35° med aksen i spolen. Finn fluksen gjennom sløyfa. Hva må strømmen være for at fluksen skal bli 2,0 µWb?`, svar: r`$B = \mu_0\frac{N}{L}I = 4\pi \cdot 10^{-7} \cdot 800 \cdot 3,0 = 3,0$ mT. $BA = 3,02 \cdot 10^{-3}$ $\cdot\, 5,0 \cdot 10^{-4}\text{ Wb}$ $= 1,51$ µWb, og $\Phi = 1,51 \cdot \cos 35° = 1,2$ µWb. Fluksen er proporsjonal med strømmen: $I = 3,0 \cdot \frac{2,0}{1,235} = 4,9$ A.` },
    { grad: 5, sp: r`Feltet rundt en lang, rett ledning er $\frac{\mu_0 I}{2\pi r}$. En rektangulær sløyfe ligger i samme plan som ledningen, med to sider parallelle med den. Sløyfa er 20 cm lang, og sidene ligger 2,0 cm og 10 cm fra ledningen. Strømmen er 5,0 A. Bruk integral til å finne fluksen. Hvor stor feil gjør du hvis du bruker feltet i midten av sløyfa?`, svar: r`$\Phi = \int_{0,020}^{0,10}\frac{\mu_0 I}{2\pi r} \cdot 0,20\,dr = \frac{\mu_0 I \cdot 0,20}{2\pi}\ln\frac{0,10}{0,020} = 2,0 \cdot 10^{-7} \cdot \ln 5 = 3,2 \cdot 10^{-7}$ Wb.
Midt i sløyfa er $r = 6,0$ cm og $B = 16,7$ µT. $BA = 16,7 \cdot 10^{-6} \cdot 0,016 = 2,7 \cdot 10^{-7}$ Wb, 17 % for lite. Feltet nær ledningen teller mest.` }
  ] },
  { navn: "Faraday og Lenz", ferd: ["fy2-induksjon"], km: "KM5118 KM5139 KM5117", antall: [1, 1, 1, 1, 1], inn: [
    { regel: r`Når fluksen gjennom en spole med $N$ vindinger endrer seg, blir det indusert en spenning i den:

$$\varepsilon = -N\frac{\Delta\Phi}{\Delta t} \qquad \text{i et øyeblikk:}\quad \varepsilon = -N\Phi'(t)$$

**Lenz' lov** er minustegnet: Den induserte strømmen lager et magnetfelt som *motvirker endringen* i fluksen.`, navn: "Faradays lov" },
    r`Spenningen $\varepsilon$ kalles også **elektromotorisk spenning**, forkortet ems. Navnet er gammelt og litt misvisende, for det er ingen kraft og ingen motor. Det er energien hver coulomb får på en runde i sløyfa.

Det er lett å lese loven for fort. Den sier *ikke* at mye fluks gir mye spenning. En enorm fluks som står stille, gir null. En bitte liten fluks som forsvinner på et mikrosekund, kan gi et smell.

### Forsøk: tre veier til samme spenning

Loven bør prøves, og det er mange måter å gjøre det på.`,
    { gjor: r`**Mål:** Lage spenning på minst tre måter, og undersøke én av dem nøye.

**Utstyr:** spole (400 vindinger), sterk stavmagnet, en spole til med strømkilde, datalogger for spenning (minst 1000 målinger i sekundet), målestokk, noe mykt å lande på.

**Del 1, utforsk:** Koble spolen til loggeren. a) Skyv magneten inn og ut. b) Drei magneten foran spolen. c) Legg den andre spolen inntil, og slå strømmen på og av. Skriv ned hva som gir størst utslag, og hva som ikke gir utslag i det hele tatt.

**Del 2, mål:** Slipp magneten gjennom spolen fra ulike høyder $h$, og les av den største spenningen. Farten i spolen er omtrent $v = \sqrt{2gh}$.

**Risiko:** Sterke magneter knuser hvis de slår sammen, og de klyper. Hold dem unna pacemakere og bankkort.`, navn: "Å indusere spenning (på skolen)" },
    { f: spoleGraf(), t: "En magnet faller gjennom en spole. Loggeren tegner to topper med hvert sitt fortegn." },
    r`Kurven sier mye hvis du kan lese den. Når magneten kommer, øker fluksen, og spenningen går den ene veien. Midt i spolen er fluksen størst. Da endrer den seg ikke et øyeblikk, og spenningen er null. Når magneten går ut, minker fluksen, og spenningen snur. Den andre toppen er *høyere* fordi magneten har fått større fart. Men den er også *smalere*, og arealet under de to toppene er like stort. Det må det være: Arealet er $N\Delta\Phi$, og alt som gikk inn, gikk ut igjen.`,
    { tab: [["$h$ (cm)", "$v$ (m/s)", "$U_{\\text{maks}}$ (V)", "$\\frac{U}{v}$ (V·s/m)"], ["5,0", "0,99", "0,41", "0,41"], ["10,0", "1,40", "0,57", "0,41"], ["20,0", "1,98", "0,83", "0,42"], ["40,0", "2,80", "1,15", "0,41"]], t: "Eksempel på målinger. Tallene er laget for boka. Er hypotesen «dobbelt så fort gir dobbelt så stor spenning» rimelig?" },
    r`Forholdet i den siste kolonnen er konstant innenfor noen prosent. Det er det Faradays lov forutsier: Samme fluksendring på halve tida gir dobbel spenning. En god rapport ville sagt hvor stor usikkerheten i $h$ er (en halv centimeter betyr mye når $h$ er 5 cm), og foreslått en videre undersøkelse, for eksempel med ulikt antall vindinger.

### Lenz: naturen er motvillig`,
    { f: lenzF(), t: "Ringen gjør alltid motstand mot det som skjer, aldri mot det som er." },
    r`Slik finner du strømretningen hver gang:

1. Hvilken vei går feltet gjennom sløyfa?
2. Øker eller minker fluksen?
3. Øker den, lager strømmen et felt *motsatt* vei. Minker den, lager den et felt *samme* vei.
4. Høyre hånd: tommelen langs feltet strømmen lager, og fingrene viser strømmen.

Hvorfor er det slik? Tenk deg det motsatte. Skyver du magneten litt mot ringen, og ringen *trakk* i den, ville den gått fortere, gitt mer strøm, blitt trukket enda sterkere, og så videre. Du ville fått energi av ingenting. Lenz' lov er energibevaring i forkledning.

Dermed er gåten med kobberrøret løst. Røret er som en stabel ringer. Ringene under magneten skyver den opp, ringene over holder igjen. Jo fortere den faller, jo sterkere er strømmene, og snart er bremsekraften like stor som tyngden. Da faller den med konstant fart. Energien den potensielle energien skulle blitt til, blir til varme i kobberet.

### Stanga på skinnene

Når en leder flytter seg i et magnetfelt, kan vi regne ut spenningen direkte. En stang med lengden $l$ glir med farten $v$. På tida $\Delta t$ øker arealet av sløyfa med $l \cdot v\Delta t$, og

$$\varepsilon = Blv$$`,
    { f: skinneF(), t: "Strømmen gir en kraft mot bevegelsen. Du må dra for å holde farten." },
    { eks: r`Stanga er 25 cm lang og dras med 3,0 m/s i et felt på 0,40 T. Resistansen i kretsen er 0,50 Ω. a) Finn strømmen. b) Finn kraften du må dra med. c) Vis at effektregnskapet går opp.`, navn: "Arbeid blir strøm", los: [
      r`**a)** $\varepsilon = Blv = 0,40 \cdot 0,25 \cdot 3,0\text{ V} = 0,30\text{ V}$, og $I = \frac{0,30}{0,50}\text{ A} = 0,60\text{ A}$.`,
      r`**b)** Farten er konstant, så du må dra like hardt som magnetkraften bremser: $F = BIl = 0,40 \cdot 0,60 \cdot 0,25\text{ N} = 0,060\text{ N}$.`,
      r`**c)** Du gjør arbeidet $Fv = 0,060 \cdot 3,0\text{ W} = 0,18\text{ W}$. I motstanden blir $\varepsilon I = 0,30 \cdot 0,60\text{ W} = 0,18\text{ W}$ til varme. Regnskapet går opp.`,
      r`**Rimelig?** Slår du av bryteren, blir strømmen null, og da kjenner du ingen motstand. Spenningen er der fortsatt.`] },
    { visste: r`I 1996 slapp romferga Columbia ut en satellitt i en 19,7 kilometer lang kabel. Med 7,7 km/s gjennom jordas magnetfelt ble spenningen i kabelen 3500 V. Så brant den av, etter en gnist i utstyret. Fram til da ga den en strøm på opptil en halv ampere. Det svarer til en effekt på omtrent 1,7 kW. Den energien var ikke gratis. Kraften på kabelen bremset ferga med 0,22 N, og $0,22\text{ N} \cdot 7,7\text{ km/s}$ er nettopp 1,7 kW.`, navn: "Verdens lengste stang på skinner" },
    { f: tetherF(), t: "Spenningen er $Blv$, med $l = 19,7$ km." }
  ], oppg: [
    { grad: 2, sp: r`Fluksen gjennom en spole med 500 vindinger endrer seg jevnt fra 0,80 mWb til 0,20 mWb på 0,15 s. Hvor stor er spenningen? Hvor stor er den i det neste sekundet, når fluksen holder seg på 0,20 mWb?`, svar: r`$500 \cdot \frac{0,60 \cdot 10^{-3}}{0,15} = 2,0$ V. Etterpå er den null, for fluksen endrer seg ikke.` },
    { grad: 3, sp: r`En flat spole med 500 vindinger og radius 10 cm holdes vinkelrett på jordas felt i Andenes (53,7 µT) og snus en halv runde på 0,20 s. a) Finn gjennomsnittsspenningen. b) Hvordan kan dette brukes til å måle jordfeltet et ukjent sted?`, svar: r`a) $\Delta\Phi = 2BA = 2 \cdot 53,7 \cdot 10^{-6} \cdot 0,0314 = 3,37$ µWb. $\varepsilon = 500 \cdot \frac{3,37 \cdot 10^{-6}}{0,20} = 8,4$ mV.
b) Logg spenningen og finn arealet under grafen. Det er $2NBA$ uansett hvor jevnt du snur, og da er $B$ den eneste ukjente.` },
    { grad: 4, sp: r`Et rutefly med vingespenn 60 m flyr med 250 m/s vannrett over Nordland, der den loddrette delen av feltet er 52,5 µT. a) Hvor stor spenning er det mellom vingespissene? b) Hvorfor kan den ikke brukes til å drive lamper i flyet?`, svar: r`a) $Blv = 52,5 \cdot 10^{-6} \cdot 60 \cdot 250 = 0,79$ V.
b) Ledningene til lampen måtte ligge i flyet og ville gå gjennom det samme feltet med samme fart. De får samme spenning, og rundt hele kretsen blir summen null. Sagt med fluks: Kretsen har konstant areal i et konstant felt.` },
    { grad: 5, sp: r`En magnet på 9,8 g faller med konstant fart gjennom et 1,0 m langt kobberrør på 6,2 s. a) Hvor stor effekt blir til varme i røret? b) Bremsekraften er proporsjonal med farten. Hvor fort ville en dobbelt så tung magnet med samme styrke falt? c) Røret avkjøles, så resistansen halveres. Hva skjer med farten?`, svar: r`a) $v = 0,161$ m/s. $P = mgv = 0,0098 \cdot 9,81 \cdot 0,161 = 16$ mW.
b) Bremsekraften må være dobbelt så stor. Farten blir 0,32 m/s, og tida halveres.
c) Halv resistans gir dobbel strøm og dobbel kraft ved samme fart. Magneten trenger bare halv fart for å få nok bremsekraft: 0,081 m/s.` }
  ] },
  { navn: "Strøm av vann og vind", ferd: ["fy2-generator"], km: "KM5139 KM5118", antall: [1, 1, 1, 1, 1], inn: [
    r`Drei en spole rundt i et magnetfelt, så endrer fluksen seg hele tida. Du har laget en **generator**. Resten er mekanikk: Finn noe som kan dreie den. Det kan være vann, vind, damp eller en arm på en sveiv. Damp kan komme fra kull, gass, søppel, varme i jorda eller kjernefysiske reaksjoner. Selve generatoren er den samme, enten energien er ren eller skitten. Derfor må spørsmålet om bærekraft alltid stilles til det som dreier den.`,
    { f: F.bilde("generator", { navn: true }), t: "Spolen dreier, og sleperingene fører strømmen ut. I store generatorer er det omvendt: Magneten dreier inne i en spole som står stille." },
    r`### Fra dreining til vekselspenning

Fluksen gjennom hver vinding er $\Phi = BA\cos\omega t$, der $\omega = 2\pi f$. Faradays lov ber oss derivere:

$$\varepsilon = -N\Phi'(t) = NBA\omega\sin\omega t$$

Spenningen er en sinuskurve med toppverdien $\varepsilon_{\text{maks}} = NBA\omega$.`,
    { f: cosF(), t: "Spenningen er størst når fluksen er null, for da endrer fluksen seg raskest." },
    { eks: r`En generator har 300 vindinger med areal 40 cm² i et felt på 0,25 T og går 50 runder i sekundet. Finn toppverdien og effektivverdien av spenningen.`, navn: "Liten generator", los: [
      r`**Største fluks:** $BA = 0,25 \cdot 40 \cdot 10^{-4}\text{ Wb} = 1,0\text{ mWb}$.`,
      r`**Toppverdien:** $\varepsilon_{\text{maks}} = NBA \cdot 2\pi f = 300 \cdot 1,0 \cdot 10^{-3} \cdot 2\pi \cdot 50\text{ V} = 94\text{ V}$.`,
      r`**Effektivverdien:** $\frac{94}{\sqrt{2}}\text{ V} = 67\text{ V}$.`,
      r`**Rimelig?** Går den dobbelt så fort, dobles både spenningen *og* frekvensen. Kraftverk må derfor holde farten nøyaktig og heller regulere feltet.`] },
    r`**Effektivverdien** er den likespenningen som ville gitt like mye varme i en motstand. For en sinuskurve er den toppverdien delt på $\sqrt{2}$. Når vi sier at stikkontakten har 230 V, er det effektivverdien. Toppen er 325 V, og spenningen snur hundre ganger i sekundet.`,
    { f: effF(), t: "Spenningen i stikkontakten. 50 perioder i sekundet." },
    r`### Hvor kommer energien fra?

En generator uten last går lett rundt. Skrur du på lampa, går det strøm i spolen, magnetkraften på strømmen virker mot dreiningen, og sveiva blir tung. Det er Lenz' lov en gang til. Noe må gjøre arbeidet. I Norge er det mest vann.`,
    { f: F.bilde("vannkraftverk", { navn: true }), t: "Potensiell energi i vannet blir til kinetisk energi, så til dreining, så til elektrisk energi." },
    { eks: r`Svartisen kraftverk i Nordland har fallhøyden 585 m. Når begge maskinene går for fullt, bruker de 120 m³ vann i sekundet og leverer til sammen 600 MW. a) Finn virkningsgraden. b) Hvor mye energi gir én kubikkmeter vann?`, navn: "Svartisen", los: [
      r`**a) Effekten vannet mister:** $\frac{m}{t}gh = 120 \cdot 1000 \cdot 9,81 \cdot 585\text{ W} = 689\text{ MW}$.`,
      r`**Virkningsgraden:** $\eta = \frac{600}{689} = 87\,\%$.`,
      r`**b)** $0,87 \cdot 1000 \cdot 9,81 \cdot 585\text{ J} = 5,0\text{ MJ} = 1,4\text{ kWh}$.`,
      r`**Rimelig?** Ingen varmekraftverk kommer i nærheten av 87 %, for de må kaste bort mye varme. Generatoren selv taper bare en prosent eller to. Resten går til friksjon i rør og turbin.`] },
    r`### Er det bærekraftig?`,
    { f: kraftF(), t: "Kilde: SSB. Alt bortsett fra solceller er induksjon." },
    r`I 2025 ble 99,8 % av strømmen i Norge laget ved å dreie noe rundt i et magnetfelt. **Fornybart** er nesten alt sammen. **Bærekraftig** er et større spørsmål, for da må energien dekke behovet i dag uten å ødelegge for dem som kommer etter. Tre ting må veies:

- **Klima.** Vann og vind slipper ut svært lite CO₂ over hele levetida, det meste under byggingen.
- **Natur og folk.** Et vannkraftverk tørrlegger elver og demmer opp daler. Vindturbiner trenger veier og plass og kan komme i veien for fugler, reindrift og friluftsliv.
- **Når det trengs.** Vinden blåser når den vil. Et vannmagasin er derimot et batteri. Vannet kan vente til noen skrur på ovnen.

Ta Ånstadblåheia på Sortland, sør for Andøya. 14 vindturbiner på 3,6 MW hver gir til sammen 50 MW når det blåser godt. På et år gir de omtrent 140 GWh. Hadde de gått for fullt hele tida, ville det blitt 442 GWh. **Brukstida** er altså 32 % av det største mulige. Svartisen har mer effekt enn vannet rekker til, og det med vilje, for da kan det gi mye strøm akkurat når den trengs.

Induksjon sparer også energi. Når en elbil, et tog eller en heis bremser, blir motoren til generator. En bil på 2,0 tonn i 80 km/h har den kinetiske energien 0,49 MJ, eller 0,14 kWh. Vanlige bremser gjør alt til varme. Med regenerering kan det meste tilbake i batteriet.`,
    { snakk: r`Et nytt kraftverk skal bygges et sted du kjenner. Velg vann, vind eller sol. Hvem taper noe, og hvem vinner? Hvilke *tall* trenger dere før dere kan være enige om noe, og hvilke deler av uenigheten kan ingen tall løse?` }
  ], oppg: [
    { grad: 2, sp: r`En generator gir en vekselspenning med toppverdi 48 V og periode 25 ms. Finn frekvensen og effektivverdien. Hva skjer med toppverdien, effektivverdien og frekvensen hvis generatoren går halvparten så fort?`, svar: r`$f = 40$ Hz. $U_{\text{eff}} = \frac{48}{\sqrt{2}} = 34$ V. Alle tre halveres: 24 V, 17 V og 20 Hz.` },
    { grad: 3, sp: r`En sykkeldynamo skal gi effektivverdien 6,0 V når den går 30 runder i sekundet. Magneten gir 0,12 T, og spolen har arealet 4,0 cm². Hvor mange vindinger må den ha?`, svar: r`$\varepsilon_{\text{maks}} = 6,0\sqrt{2} = 8,5$ V. $N = \frac{8,5}{0,12 \cdot 4,0 \cdot 10^{-4} \cdot 2\pi \cdot 30} = 9,4 \cdot 10^2$, omtrent 940 vindinger.` },
    { grad: 4, sp: r`En vindturbin har rotordiameter 130 m. Effekten i vinden gjennom rotoren er $\frac{1}{2}\rho Av^3$, der $\rho = 1,25$ kg/m³. a) Finn effekten i vinden ved 9,0 m/s. b) Turbinen leverer 2,6 MW ved den vindfarten. Hvor stor del er det? c) Begrunn hvorfor ingen turbin kan ta ut 100 %.`, svar: r`a) $A = \pi \cdot 65^2 = 1,33 \cdot 10^4$ m². $P = \frac{1}{2} \cdot 1,25 \cdot 1,33 \cdot 10^4 \cdot 9,0^3 = 6,0$ MW.
b) 43 %.
c) Tok den all den kinetiske energien, ville lufta stå stille bak rotoren, og ny luft ville ikke slippe til. Noe av farten må være igjen. (Den øvre grensen er 59 %.)` },
    { grad: 5, sp: r`Et pumpekraftverk pumper vann opp når strømmen er billig, og slipper det ned når den er dyr. Virkningsgraden er 88 % opp og 90 % ned. a) Hvor mye av energien får man igjen? b) Hvor stor prisforskjell må til for at det skal lønne seg? c) Diskuter hvorfor behovet for slike anlegg øker når andelen vind- og solkraft øker.`, svar: r`a) $0,88 \cdot 0,90 = 79\,\%$.
b) Prisen når man selger, må være minst $\frac{1}{0,79} = 1,26$ ganger prisen når man kjøper, bare for å dekke energitapet.
c) Sol og vind gir strøm etter været, ikke etter behovet. Når de står for mye, blir det perioder med overskudd og lav pris og perioder med underskudd og høy pris. Et lager flytter energien mellom dem. Nettet må dessuten ha akkurat like mye produksjon som forbruk i hvert øyeblikk.` }
  ] },
  { navn: "Transformatoren og nettet", ferd: ["fy2-transformator"], km: "KM5139", antall: [1, 1, 1, 1, 1], inn: [
    r`Kraftverket gir 20 000 volt. Kraftlinja har 420 000. Stikkontakten har 230, og mobilen vil ha noen få. Mellom alle disse står det en **transformator**: to spoler rundt samme jernkjerne, uten noen elektrisk forbindelse mellom seg.

Vekselstrøm i **primærspolen** lager en fluks som endrer seg hele tida. Jernet leder fluksen gjennom **sekundærspolen**, og der blir det indusert spenning. Endringen er den samme i hver eneste vinding, i begge spolene. Derfor er spenningen proporsjonal med antall vindinger.`,
    { regel: r`$$\frac{U_1}{U_2} = \frac{N_1}{N_2} \qquad \text{og, når tapet er lite:}\quad U_1I_1 = U_2I_2$$

Den siden som har flest vindinger, har høyest spenning og minst strøm.`, navn: "Transformatoren" },
    { sim: "transformator", o: { u: 230, n1: 1000, n2: 100 }, tid: 1, t: "1000 vindinger inn og 100 ut gir en tidel av spenningen." },
    { feil: r`Mange tror at en transformator kan lage mer energi, siden spenningen øker.`, rett: r`Spenning er energi *per ladning*. Når hver coulomb får ti ganger så mye energi, er det bare en tidel så mange coulomb. Effekten er den samme, minus et lite tap.` },
    r`Kobler du en transformator til et batteri, skjer det ingenting etter det første rykket. Likestrøm gir konstant fluks, og konstant fluks gir null spenning. Det er hovedgrunnen til at verden valgte vekselstrøm til strømnettet.

### Hvorfor 420 000 volt?

Ledninger har resistans, og strøm i en resistans gir varme: $P_{\text{tap}} = RI^2$. For å overføre en bestemt effekt $P = UI$ kan du velge mellom høy spenning og stor strøm. Strømmen er kvadrert i tapet, spenningen er ikke med. Da er valget enkelt. (Vi regner som om det var én leder. Ekte kraftlinjer har tre, men tankegangen er den samme.)`,
    { f: nettF(), t: "Høy spenning på de lange strekkene, lav der folk bor." },
    { eks: r`20 MW skal gjennom en linje med resistansen 5,0 Ω. Finn tapet når spenningen er a) 22 kV og b) 132 kV.`, navn: "Seks ganger så høyt", los: [
      r`**a)** $I = \frac{P}{U} = \frac{20 \cdot 10^6}{22\,000}\text{ A} = 909\text{ A}$. $P_{\text{tap}} = RI^2 = 5,0 \cdot 909^2\text{ W} = 4,1\text{ MW}$, altså 21 %.`,
      r`**b)** $I = 152\text{ A}$ og $P_{\text{tap}} = 0,11\text{ MW}$, altså 0,6 %.`,
      r`**Rimelig?** Seks ganger så høy spenning gir en sjettedel av strømmen og $\frac{1}{36}$ av tapet. $\frac{4,1}{36} = 0,11$. Det stemmer.`] },
    { feil: r`Mange regner ut tapet som $\frac{U^2}{R}$ og setter inn 132 kV.`, rett: r`132 kV er spenningen *mellom* ledningene. Spenningen *langs* linja, fra den ene enden til den andre, er bare $RI = 760$ V. Bruk $RI^2$, så går det ikke galt.` },
    r`Høyspent krever høye master, lange isolatorer og god avstand, så helt fram til huset går det ikke. I 2024 forsvant 8,3 TWh som varme i regional- og distribusjonsnettet i Norge, omtrent fem prosent av det som ble produsert.

### Induksjon på kjøkkenbenken

Under glassplata på en **induksjonstopp** ligger en flat spole med vekselstrøm som svinger titusener av ganger i sekundet. Feltet går opp i bunnen av kjelen. Den er av metall, og fluksen gjennom den endrer seg hele tida. Da går det ringer av strøm i selve bunnen, og de varmer den. Slike strømmer kalles **virvelstrømmer**. Glasset leder ikke strøm og blir bare varmt av kjelen.`,
    { f: toppF(), t: "Varmen blir til i kjelen. Bunnen må lede feltet godt, så den bør være av jern." },
    r`De samme virvelstrømmene er en plage i transformatorer, der de varmer jernkjernen til ingen nytte. Derfor er kjernen bygd av tynne plater med lakk imellom, så ringene ikke får plass.

**Trådløs lading** er en transformator uten jern: én spole i plata og én i telefonen. Uten jern lekker mye av fluksen utenom, så spolene må ligge tett. Betalingskortet i lomma har ikke batteri i det hele tatt. Terminalen lager et felt som skifter 13,56 millioner ganger i sekundet, og en liten spole i kortet får akkurat nok strøm til å svare.

### Nordlys i stikkontakten

Nå kan vi svare på det siste spørsmålet i loggen fra kapittel 5. Nordlyset er en strøm av ladninger i lufta, ofte hundretusener av ampere, omtrent 100 kilometer oppe. Under en **magnetisk storm** flytter og endrer strømmen seg raskt, og feltet på bakken endrer seg med den. En kraftlinje er koblet til jord i begge ender. Linja og bakken danner en sløyfe, og den er *enorm*.`,
    { f: gicF(), t: "Endringen i feltet er liten, men sløyfa er stor." },
    { eks: r`En kraftlinje er 100 km lang. Strømmen går tilbake gjennom bakken, og vi regner som om den i snitt går 100 km nede. Under en storm endrer feltet gjennom sløyfa seg med 20 nT hvert sekund. Resistansen rundt er 4,0 Ω. Hvor stor strøm blir indusert?`, navn: "En veldig stor sløyfe", los: [
      r`**Arealet:** $A = (1,0 \cdot 10^5\text{ m})^2 = 1,0 \cdot 10^{10}\text{ m}^2$.`,
      r`**Spenningen:** $\varepsilon = A\frac{\Delta B}{\Delta t} = 1,0 \cdot 10^{10} \cdot 20 \cdot 10^{-9}\text{ V} = 200\text{ V}$.`,
      r`**Strømmen:** $I = \frac{200}{4,0}\text{ A} = 50\text{ A}$.`,
      r`**Rimelig?** Det blir 2 V per kilometer. Regnet ut fra målinger i 1994–2011 var det største feltet i Nord-Norge 4,5 V per kilometer, så størrelsen stemmer. Modellen er grov, for strømmen i bakken går på mange dyp samtidig.`] },
    r`50 ampere høres lite ut for en linje som tåler over tusen. Problemet er at den endrer seg sakte, over minutter, så for transformatoren er den *likestrøm*. Den magnetiserer jernkjernen fast i én retning, og kjernen rekker ikke lenger å følge vekselstrømmen. Den blir varm, og nettet ustabilt.

Den 13. mars 1989 falt strømmen ut i hele Quebec i Canada på halvannet minutt. Seks millioner mennesker var uten strøm i ni timer. 30. oktober 2003 ble det mørkt i Malmö i omtrent en time. I 2024 ble en transformator ved Namsos koblet ut under en storm. Derfor følger nettselskapene med på sola, og det er en av grunnene til at noen skyter raketter fra Andøya.`
  ], oppg: [
    { grad: 2, sp: r`En transformator har 1500 vindinger på primærsiden, som er koblet til 230 V. Den skal gi 20 V til en datamaskin som bruker 65 W. Hvor mange vindinger trengs på sekundærsiden? Finn strømmen på begge sider.`, svar: r`$N_2 = 1500 \cdot \frac{20}{230} = 130$. $I_2 = \frac{65}{20} = 3,3$ A. $I_1 = \frac{65}{230} = 0,28$ A.` },
    { grad: 3, sp: r`Forklar hvorfor a) en transformator ikke virker på likestrøm, b) kjernen er laget av tynne plater, og c) en aluminiumskjele blir dårlig varmet på en vanlig induksjonstopp.`, svar: r`a) Konstant strøm gir konstant fluks, og da blir det ikke indusert spenning.
b) Fluksendringen induserer virvelstrømmer i jernet. Lakken mellom platene bryter ringene, så strømmen og varmetapet blir små.
c) Aluminium er ikke magnetisk og samler ikke feltet slik jern gjør, og det har liten resistans. Strømmen gir da lite varme.` },
    { grad: 4, sp: r`En bygd bruker 3,0 MW og ligger i enden av en 22 kV-linje. Tapet i linja er 6,0 %. a) Hvor stor er resistansen i linja? b) Bygda får et datasenter, og forbruket dobles. Hvor mange prosent tapes nå? c) Foreslå to måter å få tapet ned igjen på, og sammenlign virkningen.`, svar: r`a) $I = \frac{3,0 \cdot 10^6}{22\,000} = 136$ A. Tapet er 0,18 MW, så $R = \frac{0,18 \cdot 10^6}{136^2} = 9,7$ Ω.
b) Dobbel strøm gir fire ganger så stort tap av dobbelt så mye: 12 %.
c) Dobbelt så høy spenning gir en firedel av tapet (3 %). Dobbelt så stort tverrsnitt i ledningen gir halvparten (6 %). Høyere spenning hjelper mest, men krever nye transformatorer og isolatorer.` },
    { grad: 5, sp: r`I nettet varierer forbruket gjennom døgnet. En linje overfører enten 100 MW hele døgnet, eller 200 MW i tolv timer og 0 i de neste tolv. Vis at tapt energi er dobbelt så stor i det andre tilfellet. Hva forteller det om verdien av å lade elbilen om natta?`, svar: r`Tapet er $k P^2$ med samme $k = \frac{R}{U^2}$. Jevnt: $k \cdot 100^2 \cdot 24 = 240\,000k$. Ujevnt: $k \cdot 200^2 \cdot 12 = 480\,000k$, dobbelt så mye for samme energi.
Å flytte forbruk fra topper til daler gjør tapet mindre, og linjene kan være tynnere, siden de må tåle det høyeste forbruket.` }
  ] },
  { navn: "Test deg selv", km: "KM5118 KM5139", inn: [
    r`Hele kapitlet er ett ord: *endring*. Prøv å svare på disse uten å se tilbake. Er spenningen null eller ikke?

- En magnet ligger stille inne i en spole.
- En spole flyttes rett fram, uten å dreie, i et helt homogent felt.
- En spole dreies i et homogent felt, om en akse parallell med feltet.
- En ring av gummi blir liggende rundt en magnet som trekkes ut.

De tre første gir null, for fluksen endrer seg ikke i noen av dem, selv om noe beveger seg i to. Den fjerde er vrien. Fluksen endrer seg, så det *blir* en indusert spenning i gummiringen også. Det går bare ingen strøm, siden gummi er en isolator.

### Å lese en graf

Grafoppgaver er vanlige, og de har én nøkkel: Spenningen er *stigningstallet* til flukskurven, med motsatt fortegn. Er kurven flat, er spenningen null. Er den en rett linje, er spenningen konstant. Er den brattest, er spenningen størst.

Fortegnet er mindre viktig enn mange tror. Det sier bare hvilken vei strømmen går i forhold til den retningen du valgte som positiv. Det du må få med, er at spenningen har *motsatt* fortegn når fluksen øker og når den minker. Får du oppgitt spenningen og skal finne fluksen, går du den andre veien: Arealet under spenningskurven, delt på antall vindinger, er endringen i fluks.`,
    { f: diagram({ b: 560, h: 270, x: [0, 8, 1], y: [0, 2, .5], xn: "tid (s)", yn: "fluks (mWb)", serier: [{ p: [[0, 0], [3, 1.8], [5, 1.8], [6, 0], [8, 0]], f: BLA }], alt: "Fluksen øker jevnt fra 0 til 1,8 milliweber på 3 sekunder, er konstant til 5 sekunder og faller jevnt til null på det neste sekundet" }), t: "Fluksen gjennom en spole med 400 vindinger." },
    { eks: r`Bruk grafen over. Spolen har 400 vindinger og en samlet resistans på 2,0 Ω. a) Finn spenningen i hvert tidsrom. b) Når er strømmen størst, og hvor stor er den?`, navn: "Fire tidsrom", los: [
      r`**0–3 s:** $\varepsilon = -400 \cdot \frac{1,8 \cdot 10^{-3}}{3,0}\text{ V} = -0,24\text{ V}$.`,
      r`**3–5 s:** Fluksen er konstant, så $\varepsilon = 0$, selv om det er her fluksen er *størst*.`,
      r`**5–6 s:** $\varepsilon = -400 \cdot \frac{-1,8 \cdot 10^{-3}}{1,0}\text{ V} = +0,72\text{ V}$. **6–8 s:** 0.`,
      r`**b)** Mellom 5 og 6 s: $I = \frac{0,72}{2,0}\text{ A} = 0,36\text{ A}$.`,
      r`**Rimelig?** Fluksen brukte tre ganger så lang tid på vei opp som ned, og spenningen er en tredel så stor. Arealet under spenningskurven er like stort i begge, 0,72 V·s.`] },
    r`### To svar på samme spørsmål

*«Et kobberrør holdes loddrett, og en magnet slippes gjennom det. Forklar hvorfor den faller sakte, og hva som skjer med energien.»*`,
    { les: "Middels svar", tekst: r`Magneten induserer strøm i kobberet etter Lenz' lov. Strømmen blir magnetisk og motvirker magneten, så den faller sakte. Energien blir borte i røret.` },
    { les: "Godt svar", tekst: r`Når magneten faller, øker fluksen gjennom den delen av røret som er under den, og minker i den delen som er over. Endringen induserer en spenning, og siden kobber leder, går det virvelstrømmer rundt i røret. Etter Lenz' lov motvirker feltet fra strømmene endringen: Delen under frastøter magneten, og delen over trekker i den. Begge gir en kraft oppover. Kraften øker med farten, så magneten når raskt en konstant fart der magnetkraften er lik tyngden. Da øker ikke den kinetiske energien lenger, og hele tapet av potensiell energi blir til varme i kobberet. I et plastrør oppstår den samme spenningen, men det går ingen strøm.` },
    r`Det middels svaret har riktig stikkord, men sier ikke *hva* som motvirkes. Lenz' lov motvirker ikke magneten. Den motvirker *endringen*, og det er derfor magneten ikke stopper: Uten bevegelse ville kraften blitt borte. Energi blir heller aldri «borte». Den siste setningen i det gode svaret er en liten kontroll som viser at eleven skiller mellom spenning og strøm.

Og nå kan vi svare på spørsmålet i åpningen av kapitlet. Hva holder magneten oppe? En elektromagnetisk kraft, igjen, men denne gangen en som bare finnes så lenge den *faller*. Noe som er helt i ro inne i røret, får ingen hjelp.`,
    logg(6, r`Nordlyset kan slå ut strømmen i en by, fordi feltet på bakken endrer seg gjennom en sløyfe på størrelse med et fylke.`, r`Kraften som bremser en magnet i et kobberrør, forsvinner når magneten stopper. Induksjon kan altså bremse et fall, men aldri *stoppe* det.`, r`Et elektron går forbi en magnet: magnetkraft. En magnet går forbi et elektron i ro: Elektronet kan ikke merke magnetkraft, men det blir likevel dyttet, av et indusert elektrisk felt. Samme situasjon, to forklaringer. Er det tilfeldig? En patentfunksjonær i Bern mente nei.`)
  ], oppg: [
    { grad: 2, sp: r`Uten kalkulator: En transformator har 600 vindinger inn og 50 vindinger ut. Spenningen inn er 240 V, og strømmen ut er 6,0 A. Finn spenningen ut, strømmen inn og effekten.`, svar: r`$\frac{600}{50} = 12$. Spenning ut: 20 V. Strøm inn: 0,50 A. Effekt: 120 W.` },
    { grad: 3, sp: r`En kobberring henger i en tråd. Du fører nordpolen på en magnet raskt mot ringen langs aksen. a) Hvilken vei beveger ringen seg? b) Hva skjer når du trekker magneten raskt tilbake? c) Hva om ringen har et kutt?`, svar: r`a) Bort fra magneten. b) Den følger etter magneten. I begge tilfeller prøver den å unngå at fluksen endrer seg. c) Ingenting, for det går ingen strøm. (Det er fortsatt en spenning over kuttet.)` },
    { grad: 4, sp: r`En stang med massen 20 g og lengden 30 cm glir uten friksjon nedover to loddrette skinner med kontakt i toppen gjennom en motstand på 0,10 Ω. Feltet er 0,50 T, vinkelrett på planet med skinnene. a) Forklar hvorfor stanga får en grensefart. b) Finn den.`, svar: r`a) Farten gir spenning, spenningen gir strøm, og strømmen gir en kraft oppover som øker med farten. Når den er lik tyngden, er akselerasjonen null.
b) $BIl = mg$ og $I = \frac{Blv}{R}$ gir $v = \frac{mgR}{B^2l^2} = \frac{0,020 \cdot 9,81 \cdot 0,10}{0,50^2 \cdot 0,30^2} = 0,87$ m/s.` },
    { grad: 5, sp: r`Planlegg en undersøkelse av hvordan den induserte spenningen i en spole avhenger av *enten* vinkelfarten *eller* arealet. Beskriv oppsettet, hvilke størrelser du holder konstant, hvor mange målinger du gjør, hvordan du framstiller resultatene, og hva som ville fått deg til å forkaste hypotesen.`, svar: r`Et eksempel for vinkelfart: En spole festes til en drill med regulerbar fart mellom to magneter og kobles til en datalogger. Areal, vindinger, magneter og avstand er faste. Frekvensen leses av kurven, så den trenger ikke egen måler. Minst seks frekvenser, tre målinger på hver. Toppspenningen tegnes mot frekvensen med usikkerhetsstolper. Hypotesen er en rett linje gjennom origo med stigningstall $2\pi NBA$. Den forkastes hvis linja ikke går gjennom origo innenfor usikkerheten, eller hvis avviket fra linja er systematisk (krum). Feilkilder: Spolen er ikke i et homogent felt, så kurven blir ikke en ren sinus. Løse ledninger vikler seg.` }
  ] }
  ],
  sam: ["$\\Phi = BA\\cos\\alpha$, der $\\alpha$ er vinkelen mellom feltet og normalen til flaten.", "$\\varepsilon = -N\\frac{\\Delta\\Phi}{\\Delta t}$. Bare *endring* gir spenning. Du kan endre feltet, arealet eller vinkelen.", "Lenz' lov: Den induserte strømmen motvirker endringen. Det er energibevaring.", "En stang på tvers av feltet får $\\varepsilon = Blv$.", "En generator gir $\\varepsilon = NBA\\omega\\sin\\omega t$. Effektivverdien er toppverdien delt på $\\sqrt{2}$.", "$\\frac{U_1}{U_2} = \\frac{N_1}{N_2}$ og $U_1I_1 = U_2I_2$. Høy spenning gir liten strøm og lite tap, $P = RI^2$.", "Nesten all norsk strøm lages med induksjon, av vann og vind. Fornybart er ikke automatisk bærekraftig."],
  samf: samfig6() }
]];

}
