/* Naturfag SF, kapittel 3: Stråling. August 2025. Ute etter dette: skip og båter, og noen som går rundt med noe (ropet flytter seg 5,9 km over land mellom to rop).
   Kilder: DSA (StrålevernRapport 2015:12, dosetabell for røntgen og CT, radon), FHI (januar 2026, radiofrekvente felt), Kreftregisteret/FHI (melanom 2025), NILU/MOSJ (UV i Ny-Ålesund), WMO/UNEP 2022 (ozonlaget), Pinglot m.fl. 2003 (iskjerner), Mattilsynet (cesium). */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, ISBLA, DYP, KULL, LILLA, HAV, JORD, MORK, HVIT, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, soylediagram, mistenkt, antenne, kongskart, STED, gaas } = BOKER["natur-sf"].v;
const energistige = () => { const X = e => 20 + (Math.log10(e) + 5.6) / 12.2 * 600; let u = R(20, 112, X(10) - 20, 34, "#cfe0ef", 0, 1.8) + R(X(10), 112, 620 - X(10), 34, "#f2b8a2", 0, 1.8) + TX((20 + X(10)) / 2, 135, "kan ikke slå løs elektroner", { s: 18, f: MORK }) + TX((X(10) + 620) / 2, 135, "ioniserende", { s: 18, f: MORK });
  u += [[1e-5, "ropene", "0,00001 eV", 1], [.12, "varme fra\nkroppen", "0,1 eV", 0], [2.3, "synlig lys", "2–3 eV", 1], [4.1, "UVB", "4 eV", 0], [5e4, "røntgen", "50 000 eV", 1], [6.62e5, "gamma", "660 000 eV", 0]].map(([e, n, v, o]) => { const x = X(e), a = e < 1e-3 ? "start" : e > 6e5 ? "end" : "middle", d = e < 1e-3 ? -10 : e > 6e5 ? 22 : e === 4.1 ? 14 : 0, l = n.split("\n").length; return strek(`M${rd(x)} ${o ? 74 : 184}V${o ? 108 : 150}`, S, 2) + C(x, 129, 0, S, 0) + TX(x + d, o ? 42 : 206, n, { s: 18, a }) + TX(x + d, o ? 64 : 206 + l * 22, v, { s: 17, a, v: 500 }); }).join("");
  return fig(640, 262, u, "Energien i ett foton på en skala der hvert steg ganger. Ropene 0,00001 elektronvolt, varme fra kroppen 0,1, synlig lys 2 til 3, UVB 4. Grensen for å slå løs elektroner går ved omtrent 10. Røntgen har 50 000 og gamma 660 000", 620); };
const kryss = () => { const a = [70, 300], b = [560, 316], m = [388, 96], kile = (p, f) => { const v = Math.atan2(m[1] - p[1], m[0] - p[0]), L = 470, q = d => `${rd(p[0] + L * Math.cos(v + d))} ${rd(p[1] + L * Math.sin(v + d))}`; return `<path d="M${p[0]} ${p[1]}L${q(-.05)}L${q(.05)}Z" fill="${f}" opacity=".32"/>` + strek(`M${p[0]} ${p[1]}L${rd(p[0] + L * Math.cos(v))} ${rd(p[1] + L * Math.sin(v))}`, f, 2.4, 'stroke-dasharray="8 5"'); };
  return fig(640, 372, `<defs><clipPath id="sfkr"><rect width="640" height="372"/></clipPath></defs><g clip-path="url(#sfkr)">` + kile(a, ROD) + kile(b, BLA) + "</g>" + C(m[0], m[1], 26, "none", 3, S) + TX(m[0] - 38, m[1] - 8, "her er den", { s: 19, a: "end" }) + antenne(a[0], 338, .4, 20) + antenne(b[0], 340, .4, -20) + TX(18, 366, "observatoriet", { s: 18, a: "start" }) + TX(630, 366, "Ny-Ålesund", { s: 18, a: "end" }) + TX(170, 280, "2,7 km ± 2°", { s: 18, f: ROD, a: "start" }) + TX(452, 268, "0,6 km ± 2°", { s: 18, f: BLA, a: "end" }), "To mottakere peiler hver sin retning mot senderen. Hver retning er en smal kile. Der kilene krysser, er senderen", 600); };
const kuler = (x, y, p, n, r, fro) => { const t = terning(fro), l = Array.from({ length: p + n }, (_, i) => i < p).map(v => [t(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]); return l.map((e, i) => { const k = l.length - 1 - i, q = r * 1.18 * Math.sqrt(k), v = k * 2.39996; return C(x + q * Math.cos(v), y + q * Math.sin(v), r, e ? "#d9694f" : "#9fb6cc", 1.3, KULL); }).join(""); };
const omdanning = () => fig(620, 370, [
  [58, "alfa (α)", [12, 16, 5], [10, 14, 9], pil(410, 46, 476, 46, ROD, 3) + kuler(508, 44, 2, 2, 8, 4), "2 protoner og\n2 nøytroner ut"],
  [186, "beta (β)", [6, 8, 5], [7, 7, 8], pil(410, 172, 492, 172, BLA, 3) + C(508, 172, 6, GUL, 1.8, KULL), "ett nøytron ble proton,\net elektron ut"],
  [312, "gamma (γ)", [8, 8, 5], [8, 8, 5], strek("M410 300q6 -14 12 0t12 0t12 0t12 0t12 0", LILLA, 3) + pil(470, 300, 500, 300, LILLA, 3), "bare energi ut"]
].map(([y, n, a, b, c, t]) => TX(2, y + 6, n, { s: 19, a: "start" }) + kuler(166, y, a[0], a[1], 8, a[2]) + pil(228, y, 278, y, S, 2.8) + kuler(338, y, b[0], b[1], 8, b[2]) + c + TX(410, y + 22, t, { s: 18, v: 500, a: "start" })).join("") + strek("M2 122H616M2 250H616", S, 1, 'opacity=".25"'), "Alfa: kjernen mister to protoner og to nøytroner. Beta: et nøytron blir til et proton, og et elektron sendes ut. Gamma: kjernen er den samme, men sender ut energi", 600);
const radongraf = () => diagram({ x: [0, 12, 2], y: [0, 1000, 200], xn: "runder", yn: "kjerner igjen", b: 520, h: 310, serier: [{ p: Array.from({ length: 49 }, (_, i) => [i / 4, 1000 * (5 / 6) ** (i / 4)]), f: ROD, punkt: false, navn: "beregnet", sted: [2.2, 850] }, { p: [1000, 847, 704, 577, 476, 393, 321, 267, 210, 181, 161, 132, 111].map((v, i) => [i, v]), f: BLA, linje: false, navn: "programmet", sted: [8.4, 330] }], alt: "Tallet på kjerner faller fra 1000 til omtrent 500 etter knapt fire runder, 250 etter knapt åtte og 111 etter tolv. Punktene fra programmet ligger tett på den beregnede kurven" });
const csgraf = () => diagram({ x: [1986, 2106, 30], y: [0, 100, 25], xt: v => String(v), xn: "år", yn: "cesium-137 igjen (%)", b: 520, h: 300, serier: [{ p: Array.from({ length: 121 }, (_, i) => [1986 + i, 100 * .5 ** (i / 30)]), f: LILLA, punkt: false }, { p: [[1986, 100], [2016, 50], [2046, 25], [2076, 12.5], [2106, 6.25]], f: LILLA, linje: false }, { p: [[2026, 39.7]], f: ROD, linje: false, navn: "2026: 40 %", sted: [2042, 45] }], alt: "Cesium-137 fra 1986 halveres hvert 30. år: 100 prosent i 1986, 50 i 2016, 25 i 2046. I 2026 er omtrent 40 prosent igjen" });
const iskjerne = () => { const y0 = 24, H = 300, Y = d => y0 + d / 24 * H, akt = d => 6 + 150 * Math.exp(-(((d - 18.7) / .5) ** 2)) + 58 * Math.exp(-(((d - 20.4) / .5) ** 2)) + 40 * Math.exp(-(((d - 9.4) / .4) ** 2)); let d = "M"; for (let i = 0; i <= 240; i++) d += `${i ? "L" : ""}${rd(300 + akt(i / 10) * 1.6)} ${rd(Y(i / 10))}`;
  return fig(640, 366, R(96, y0, 96, H, IS, 8, 2.4, "#7fa3b5") + seri(23, i => strek(`M98 ${rd(Y(i + 1))}h92`, ISBLA, i % 3 ? 1.2 : 2.4)) + `<rect x="97" y="${rd(Y(18.2))}" width="94" height="${rd(H / 24)}" fill="${ROD}" opacity=".45"/><rect x="97" y="${rd(Y(9))}" width="94" height="${rd(H / 24 * .8)}" fill="${ORANSJE}" opacity=".4"/>` + strek(`M300 ${y0}V${y0 + H}`, S, 2) + strek(d, BLA, 3) + [0, 6, 12, 18, 24].map(v => TX(84, Y(v) + 6, v + " m", { s: 17, a: "end", v: 500 })).join("") + TX(388, Y(9.4) + 6, "1986: Tsjornobyl", { s: 18, a: "start" }) + TX(400, Y(16.2), "1963: prøvesprengninger", { s: 18, a: "start", f: ROD }) + TX(300, 354, "mer radioaktivitet →", { s: 17, a: "start", v: 500 }) + TX(144, 354, "is", { s: 17, v: 500 }), "En iskjerne som er 24 meter lang. Ved siden av går en kurve over radioaktiviteten. Den har en liten topp ved 1986 og en stor ved 1963, omtrent 19 meter nede", 600); };
const aarsdose = () => { const l = [["radon", 2.5, "#e0a04a"], ["røntgen og CT", 1.1, "#7fa9d4"], ["mat og drikke", .53, "#9fc48a"], ["bakken og husene", .47, "#b9a68f"], ["verdensrommet", .35, "#9c8cc9"], ["thoron", .22, "#e3c48f"]]; return fig(640, 272, l.map(([n, v, f], i) => TX(176, 32 + i * 42, n, { s: 19, a: "end", v: 500 }) + R(188, 12 + i * 42, v * 156, 30, f, 2, 1.8) + TX(198 + v * 156, 33 + i * 42, tall(v), { s: 19, a: "start" })).join("") + strek("M188 4V262", S, 2), "Gjennomsnittlig stråledose i Norge, i millisievert per år: radon 2,5, røntgen og CT 1,1, mat og drikke 0,53, bakken og husene 0,47, verdensrommet 0,35 og thoron 0,22", 600); };
const doseskala = () => { const X = v => 30 + (Math.log10(v) + 3.2) / 7.2 * 590; let u = strek("M24 150H628", S, 2.6) + [.001, .01, .1, 1, 10, 100, 1000, 10000].map(v => strek(`M${rd(X(v))} 143v14`, S, 2) + TX(X(v), 178, tall(v), { s: 16, v: 500 })).join("") + TX(628, 204, "mSv", { s: 17, a: "end" });
  u += [[.0015, "tannbilde", 118, "start", -14], [.04, "flytur over\nAtlanteren", 62, "middle", 0], [.1, "lungebilde", 118, "start", -10], [5.2, "ett år\ni Norge", 62, "end", 14], [10, "CT av\nmagen", 104, "start", -6], [100, "sikker\nkreftrisiko", 48, "middle", 0], [1000, "akutt\nstrålesyke", 104, "start", -14]].map(([v, n, y, a, d]) => strek(`M${rd(X(v))} ${y + (n.includes("\n") ? 30 : 8)}V146`, v >= 100 ? ROD : BLA, 2.4) + C(X(v), 150, 6, v >= 100 ? ROD : BLA, 1.8) + TX(X(v) + d, y, n, { s: 17, a })).join("");
  return fig(640, 212, u, "Doser på en skala der hvert steg er ti ganger så mye. Tannbilde 0,0015 millisievert, flytur over Atlanteren 0,04, lungebilde 0,1, ett år i Norge 5,2, CT av magen 10. Fra omtrent 100 er økt kreftrisiko godt påvist, og fra omtrent 1000 på kort tid kommer akutt strålesyke", 620); };
const spranget = () => kongskart({ id: "sp", enkel: true, obsH: true, over: strek(`M${STED.vann[0]} ${STED.vann[1]}L64 128`, ROD, 3.4, 'stroke-dasharray="9 6"') + C(STED.vann[0], STED.vann[1], 8, ROD, 2, "#fff") + C(60, 125, 8, ROD, 2, "#fff") + TX(56, 108, "13.20", { s: 20, f: ROD, halo: "#f3f0e8" }) + TX(232, 232, "13.10", { s: 20, f: ROD, halo: "#f3f0e8", a: "start" }), alt: "Kart. Klokka 13.10 kommer ropet fra Solvatnet ved Ny-Ålesund. Klokka 13.20 kommer det fra sletta ute på halvøya, nesten seks kilometer lenger vest" });
BOKER["natur-sf"].mer = [...(BOKER["natur-sf"].mer || []), () => [

/* ==================== 3 STRÅLING ==================== */
{ navn: "Stråling", f: energistige(),
  laer: ["sortere strålingstypene etter energi og forklare hva grensen for ioniserende stråling betyr", "holde ozonlaget og drivhuseffekten fra hverandre", "forklare alfa, beta og gamma og bruke halveringstid som klokke", "skille mellom becquerel, gray og sievert og sammenligne doser", "vurdere påstander om stråling og helse"],
  inn: [
    `«Den går jo rett gjennom oss», sier Kasper en kveld i august. Han står med brødkniven i hånda og har tenkt på det lenge. «Hver gang den roper. Hundre ganger om dagen. Er det farlig?»

Eirin har lyst til å si nei. Men hun merker at hun bare vet at svaret er nei. Hun kan ikke forklare det.

«Spør deg selv om tre ting», sier Noor. «Hva slags stråling er det? Hvor mye er det? Og sammenlignet med hva?»

De tre spørsmålene er hele dette kapitlet. De virker på ropet, på solbrenthet, på røntgenbilder, på radon i kjelleren og på neste overskrift du ser med ordet *stråling* i.`
  ],
  del: [
  { navn: "Hva slags stråling?", ferd: ["nfs-stralingem"], antall: [2, 2, 1, 1, 1], inn: [
    `**Stråling** er energi som brer seg ut fra en kilde. Det sier ingenting om fare. Lyset fra denne boksiden er stråling, og varmen fra en kakkelovn er det også.

Radiobølger, mikrobølger, infrarødt lys, synlig lys, ultrafiolett lys, røntgen og gamma er alle **elektromagnetisk stråling**. Det er samme slags bølger, med samme fart i tomt rom. Det eneste som skiller dem, er frekvensen.`,
    { f: F.bilde("emspekter", { navn: true }), t: "Det vi ser, er en smal stripe midt i." },
    `### Pakker av energi

Én ting skjønte ingen før 1905. Da foreslo Albert Einstein at lys også kommer i pakker, som senere fikk navnet **fotoner**. Bakgrunnen var et rart forsøk: Lys kan slå elektroner ut av en metallplate, men bare hvis frekvensen er høy nok. Rødt lys fikk ikke ut et eneste elektron, uansett hvor sterkt det var. Svakt ultrafiolett lys klarte det med en gang. Det gir ingen mening hvis lys bare er en bølge som øser energi jevnt. Det gir mening hvis hvert elektron får *ett* foton, og fotonet enten er stort nok eller ikke. Einstein fikk nobelprisen for dette.`,
    { regel: "$$E = h \\cdot f$$\n\nEnergien i ett foton er Plancks konstant $h = 6{,}63 \\cdot 10^{-34}\\,\\text{J s}$ ganger frekvensen. Dobbelt så høy frekvens gir dobbelt så mye energi per foton.\n\nSå små energier måles gjerne i **elektronvolt** (eV): $1\\,\\text{eV} = 1{,}60 \\cdot 10^{-19}\\,\\text{J}$.", navn: "Energien i ett foton" },
    `For å slå et elektron løs fra et molekyl i kroppen trengs det rundt 10 elektronvolt. Stråling med så store fotoner heter **ioniserende**. Den kan bryte bindinger og skade DNA. Stråling med mindre fotoner er **ikke-ioniserende**. Den kan få molekyler til å riste, altså varme dem opp, men ikke rive dem i stykker.

To elever dytter på en låst dør. Er de for svake, hjelper det ikke at tusen andre dytter etter tur. Slik er det med fotoner. *Mange* svake er ikke det samme som *ett* sterkt.`,
    { eks: "Hvor stor energi har ett foton fra ropet på 2,45 GHz? Sammenlign med grensen på 10 eV.", los: ["$E = h f = 6{,}63 \\cdot 10^{-34} \\cdot 2{,}45 \\cdot 10^9 = 1{,}62 \\cdot 10^{-24}\\,\\text{J}$", "Gjør om: $\\frac{1{,}62 \\cdot 10^{-24}}{1{,}60 \\cdot 10^{-19}} \\approx 0{,}00001\\,\\text{eV}$", "$10 : 0{,}00001 = 1\\,000\\,000$", "Fotonet er en million ganger for lite til å slå løs et elektron. Første svar til Kasper: Det er *ikke-ioniserende* stråling."] },
    `Mikrobølgeovnen bruker de samme små fotonene, men 800 watt av dem, sperret inne i en metallboks. De får vannmolekylene til å vri på seg, og maten blir varm. Når ovnen er av, er strålingen borte, akkurat som lyset i et rom. Maten blir ikke radioaktiv.

### Ultrafiolett: midt på grensen

Fotonene i UVB har rundt 4 elektronvolt. Det er for lite til å ionisere, men nok til å lime sammen to naboer i DNA-tråden. Cellen reparerer det meste. Blir det for mange skader på en gang, tar cellen livet av seg, og du blir rød og flasser. Skader som slipper gjennom, kan flere tiår senere gi hudkreft.

I 2025 fikk 3097 mennesker i Norge melanom (føflekkreft), og Norge er blant landene med flest tilfeller i verden. Sol er den viktigste årsaken. Rådet fra DSA er å beskytte seg når **UV-indeksen** er 3 eller mer: pause fra sola, klær og solkrem. Snø kaster tilbake så mye som 80 % av UV-strålingen, så på påskefjellet får du den to ganger. Solarium har 18-årsgrense.

UV gir også vitamin D. Det trengs lite: noen minutter på armer og ansikt midt på dagen om sommeren.`,
    { visste: "Ozonlaget ble oppdaget å være tynt av folk som gjorde det samme hver dag i mange år. Britiske forskere i Antarktis hadde målt ozon siden 1950-tallet, og i 1985 kunne de vise at det forsvant om våren. To år senere ble landene enige om Montrealprotokollen, og stoffene som ødela laget, ble faset ut. FNs vurdering fra 2022 er at laget er tilbake på 1980-nivå rundt 2045 over Arktis og 2066 over Antarktis.", navn: "Kjedelige målinger" },
    `### Ozonlaget og drivhuseffekten

De to blandes stadig. De har nesten ingenting med hverandre å gjøre.

**Ozonlaget** ligger 10–35 kilometer oppe og består av $\\text{O}_3$. Ozon tar opp UV-stråling og går i stykker, bygges opp igjen, og tar opp mer. Klorholdige gasser (KFK) fra spraybokser og kjøleskap ødela det raskere enn det ble bygd opp. Ett kloratom kan bryte ned tusenvis av ozonmolekyler, fordi det slipper fri igjen hver gang.

I Ny-Ålesund har UV-strålingen vært målt siden 1990-årene. Våren 1997, 2011 og 2020 var ozonlaget over Arktis uvanlig tynt.

**Drivhuseffekten** handler om varmestråling. Alt som er varmt, sender ut stråling, og hvor varmt det er, bestemmer hvilken bølgelengde det blir mest av.`,
    { sim: "straling", o: { T: 5800 }, t: "Sola er 5800 kelvin (K) på overflaten. Toppen ligger i synlig lys. 0 °C er 273 K." },
    `Jorda er omtrent 288 kelvin. Da ligger toppen rundt 10 mikrometer, langt inne i det infrarøde. Sollyset slipper inn gjennom lufta. Varmestrålingen på vei ut treffer vanndamp, $\\text{CO}_2$ og metan, og de molekylene kan svinge i takt med akkurat de bølgelengdene. De tar opp strålingen og sender den ut igjen i alle retninger, også ned. Uten drivhuseffekten ville det vært rundt 33 grader kaldere. Mer $\\text{CO}_2$ gjør den sterkere.`,
    { f: F.bilde("drivhus", { navn: true }), t: "Lyset slipper inn. Varmen slipper tregere ut." },
    { tab: [["", "Ozonlaget", "Drivhuseffekten"], ["Stopper", "UV på vei inn", "varme på vei ut"], ["Gassen", "ozon, $\\text{O}_3$", "vanndamp, $\\text{CO}_2$, metan"], ["Problemet", "KFK gjorde laget tynt", "utslipp gjør den sterkere"], ["Følgen", "mer UV ved bakken", "varmere klima"], ["Status", "blir bedre", "blir verre"]], t: "Forskjellen i en tabell." },
    `### To retninger gir et punkt

Eirin bruker stråling til noe helt annet: å finne ut *hvor*. En mottaker på observatoriet og en i Ny-Ålesund hører det samme ropet og måler hver sin retning. Der de to linjene krysser hverandre, er senderen. Hver retning har en usikkerhet på 2 grader, så det blir ikke et punkt, men en liten firkant.`,
    { f: kryss(), t: "Peiling med to stasjoner. Jo lenger unna, desto bredere kile: 2 grader er 21 meter på 600 meter, men 94 meter på 2,7 kilometer." },
    `Så sjekker hun svaret med en helt annen metode. Fra kapittel 1 vet du at strålingen fra en liten kilde avtar med *kvadratet* av avstanden: $E = \\frac{k}{r^2}$. Hvis avstandene er riktige, skal $E \\cdot r^2$ bli det samme tallet begge steder, uansett hvor senderen er.`,
    { tab: [["Rop", "Observatoriet", "Ny-Ålesund", "$E r^2$"], ["10.02", "2,7 km: 14", "0,60 km: 281", "102 og 101"], ["11.12", "2,9 km: 12", "0,75 km: 183", "101 og 103"], ["12.32", "2,5 km: 16", "0,40 km: 630", "100 og 101"]], t: "Styrken er målt i Eirins egne enheter. Produktet er omtrent 100 hver gang." },
    `To uavhengige metoder gir samme svar. Det er én sender, den er like sterk hele tida, og den er der de tror.`,
    { gjor: "**Se det usynlige.** Ta fram en fjernkontroll, og se på pæra foran mens noen holder en knapp inne. Du ser ingenting. Se på den samme pæra gjennom kameraet på en telefon, gjerne selfiekameraet. Mange kameraer registrerer infrarødt lys med bølgelengde nær det synlige, og pæra blinker hvitt eller lilla.\n\n1. Hvor mye lengre bølger har lyset fra fjernkontrollen (omtrent 940 nm) enn rødt lys (700 nm)?\n2. Virker fjernkontrollen gjennom et ark, et glass vann, en hånd? Lag en tabell.\n3. Blinkingen er et signal. Hva slags modulasjon er dette?\n\n**Risiko:** Ingen. Lyset er svakt. **Avfall:** Ingen.", navn: "Gjør selv" }
  ], oppg: [
    { grad: 1, sp: "Sett i rekkefølge etter energi per foton, minst først: røntgen, synlig lys, mikrobølger, UV, infrarødt.", svar: "Mikrobølger, infrarødt, synlig lys, UV, røntgen." },
    { grad: 2, sp: "Hva er galt? «Det er hull i ozonlaget, så varmen slipper inn og gir global oppvarming.»", svar: "Ozonlaget stopper UV-stråling, ikke varme. Oppvarmingen kommer av at mer CO₂ og andre drivhusgasser holder igjen varmestrålingen fra jorda. Det er to ulike problemer med ulike årsaker." },
    { grad: 3, sp: "Et rop måles til 25 enheter på observatoriet. Bruk $E \\cdot r^2 = 100$, der $r$ er i kilometer. Hvor langt unna er senderen? Hvorfor er dette svaret mindre sikkert enn det fra to retninger?", svar: "$r^2 = 100 : 25 = 4$, så $r = 2$ km.\nMetoden forutsetter fri sikt. Står det et hus eller en haug i veien, blir signalet svakere, og senderen virker lenger unna enn den er. Avstanden sier heller ikke *hvilken* retning." },
    { grad: 4, sp: "Kroppen din er 310 kelvin og sender ut varmestråling med topp rundt 9 mikrometer. Et varmekamera ser den, men øynene dine gjør det ikke.\na) Regn ut frekvensen.\nb) Regn ut energien til ett foton i elektronvolt.\nc) Forklar hvorfor øyet ville vært ubrukelig hvis det kunne se dette lyset.", svar: "a) $f = 3{,}00 \\cdot 10^8 : 9{,}0 \\cdot 10^{-6} = 3{,}3 \\cdot 10^{13}$ Hz\nb) $6{,}63 \\cdot 10^{-34}$ $\\cdot\\; 3{,}3 \\cdot 10^{13}$ $= 2{,}2 \\cdot 10^{-20}$ J, som er omtrent 0,14 eV.\nc) Øyet selv er 310 kelvin og lyser i det samme lyset. Det ville vært som å se med en lampe inni øyet. Gode varmekameraer må kjøles ned av samme grunn." },
    { grad: 5, sp: "En nettbutikk selger et klistremerke til telefonen for 299 kroner. Det «nøytraliserer 97 % av strålingen» og «påvirker ikke dekningen». Skriv et svar på 6–10 setninger der du bruker fysikk fra dette delkapitlet og kapittel 2.", svar: "Et godt svar peker på selvmotsigelsen: Det er strålingen som *er* dekningen. Ble 97 % borte, ville telefonen miste forbindelsen eller skru opp sendestyrken. «Nøytralisere» er ikke et begrep i fysikken; stråling kan tas opp, reflekteres eller slippe gjennom.\nSå spør det hva problemet er: Radiobølger er ikke-ioniserende og kan bare varme. Telefoner som selges i Norge, må holde seg under en grense for det. En gjennomgang fra FHI i 2026 fant ingen klare helseeffekter under grenseverdiene.\nTil slutt: Hvem har målt de 97 prosentene, hvor, og med hvilken frekvens? Selgeren tjener på at du blir redd." }
  ] },

  { navn: "Kjerner som forandrer seg", ferd: ["nfs-ioniserende"], antall: [2, 2, 2, 1, 2], inn: [
    `På breene rundt Kongsfjorden snør det hver vinter, og snøen blir til is lag for lag. Borer man seg ned gjennom en slik bre på Svalbard, finner man et sted et tynt lag som er *radioaktivt*. Det er fra 1963. Året før hadde USA og Sovjetunionen sprengt de siste av de store atombombene sine i lufta, blant annet over Novaja Zemlja, og støvet falt med snøen. Over det ligger et svakere lag fra 1986, da reaktoren i Tsjornobyl (ofte skrevet Tsjernobyl) eksploderte.

For forskerne er lagene gull verdt. De vet nøyaktig hvilket år isen er fra. Men hvorfor er laget fortsatt der etter over 60 år, og hvorfor blir det likevel svakere?`,
    { f: iskjerne(), t: "Forenklet etter en iskjerne fra Lomonosovfonna på Svalbard, der laget fra 1963 lå 18,5–19 meter nede." },
    `### Ustabile kjerner

En atomkjerne holdes sammen av sterke krefter mellom protoner og nøytroner. Noen blandinger er ustabile. Før eller siden forandrer kjernen seg og sender ut energi. Slike stoffer er **radioaktive**, og strålingen er ioniserende. Det finnes tre hovedtyper.`,
    { f: omdanning(), t: "Røde kuler er protoner, blå er nøytroner. Ved alfa og beta blir det et nytt grunnstoff." },
    { f: F.bilde("radioaktiv", { navn: true }), t: "Hva som stopper hva." },
    `**Alfa** er store og tunge partikler. De gjør mye skade på kort vei, og stanses derfor av et ark eller det ytterste hudlaget. Kommer kilden *inn* i kroppen, er de derimot farligst av alle. **Beta** er elektroner i stor fart og stoppes av noen millimeter aluminium. **Gamma** er fotoner med svært høy energi. De svekkes av bly og betong, men aldri helt.

En omdanning kan skrives som en **kjernelikning**. Øverst står massetallet (protoner pluss nøytroner), nederst antall protoner. Summen må være lik på begge sider:

$\${}^{226}_{88}\\text{Ra} \\to {}^{222}_{86}\\text{Rn} + {}^{4}_{2}\\text{He}$$

Radium blir til gassen radon, som siver opp av bakken og inn i kjelleren. Mer om den i neste del.

### Terningen som ikke husker

Ingen kan si når én bestemt kjerne omdannes. Den har ingen alder og blir ikke sliten. Hver kjerne har bare en fast *sannsynlighet* for å omdannes det neste døgnet, akkurat som en terning har for å lande på seks. Men har du svært mange kjerner, blir resultatet forutsigbart: Halvparten er borte etter en fast tid, **halveringstiden**.

Her er 1000 kjerner. I hver runde «kaster» programmet en terning for hver av dem. Får den en sekser, er kjernen omdannet.`,
    { f: F.kode(["import random", "random.seed(1)", "kjerner = 1000", "for runde in range(1, 13):", "    igjen = 0", "    for i in range(kjerner):", "        if random.random() > 1/6:", "            igjen = igjen + 1", "    kjerner = igjen", "    if runde % 4 == 0:", "        print(runde, kjerner)"], { ut: ["4 476", "8 210", "12 111"] }), t: "Den ytre løkka er rundene. Den indre går gjennom hver kjerne." },
    { f: radongraf(), t: "Programmet følger den beregnede kurven, men ikke helt. Det er tilfeldigheter, og de synes mest når det er få kjerner igjen." },
    `Halveringstiden blir 3,8 runder. Det er et morsomt sammentreff: Radon-222 har en halveringstid på 3,8 døgn. Ett terningkast i døgnet er en nesten perfekt modell av radon.`,
    { regel: "Etter $n$ halveringstider er andelen som er igjen\n\n$$\\left(\\frac{1}{2}\\right)^n$$\n\nEn: 50 %. To: 25 %. Tre: 12,5 %. Ti: omtrent en tusendel.\n\nHalveringstiden kan ikke endres med varme, trykk eller kjemi.", navn: "Halveringstid" },
    { tab: [["Stoff", "Halveringstid", "Der du møter det"], ["fluor-18", "110 minutter", "PET-bilder på sykehus"], ["radon-222", "3,8 døgn", "kjelleren"], ["jod-131", "8 døgn", "utslipp, behandling"], ["cesium-137", "30 år", "sopp, rein, sau"], ["karbon-14", "5730 år", "alt som har levd"], ["kalium-40", "1,25 milliarder år", "bananer og deg"]], t: "Fra minutter til milliarder av år." },
    `Cesium-137 fra Tsjornobyl falt med regnet over blant annet Valdres, Gudbrandsdalen og Trøndelag i 1986. Sopp og lav tok det opp, og derfra gikk det videre til sau og rein. I over 30 år måtte dyr fra noen områder spise rent fôr før slakting. De siste grenseverdiene ble opphevet 1. januar 2025, fordi nivåene hadde falt så mye.`,
    { f: csgraf(), t: "Cesium-137 fra 1986. I naturen går det fortere, fordi noe også vaskes ut og bindes i jorda." },
    `### En klokke i knokkelen

Alt som lever, tar opp karbon, og en bitteliten andel er **karbon-14**. Når plantene eller dyret dør, stopper påfyllet, og karbon-14 halveres hvert 5730. år. Måler du hvor mye som er igjen, vet du når det døde.

Langs kysten av Svalbard ligger gamle strandvoller som trappetrinn oppover land, for landet har hevet seg siden isen smeltet. I vollene ligger det hvalbein. De forteller når stranda var der.`,
    { eks: "Et hvalbein har 60 % av karbon-14 igjen. Hvor gammelt er det?", los: ["Det er mellom null og én halveringstid, altså yngre enn 5730 år.", "En løkke kan lete seg fram: Start på 100 %, og gå ett år om gangen til det er 60 % igjen.", { t: "Hvert år ganges andelen med $0{,}5^{1/5730}$.", f: F.kode(["andel = 100", "aar = 0", "while andel > 60:", "    andel = andel * 0.5 ** (1/5730)", "    aar = aar + 1", "print(aar)"], { ut: ["4223"] }) }, "Beinet er omtrent 4200 år. Det siste sifferet er ikke noe å stole på: Målingen av de 60 prosentene er kanskje usikker med ± 1 prosentpoeng, og det gir over hundre år hver vei."] },
    { gjor: "**Halveringstid med 60 terninger** (eller 100 mynter, der kron er omdannet).\n\n1. Kast alle. Ta bort seksere. Noter hvor mange som er igjen.\n2. Fortsett i 12 runder.\n3. Tegn punktene, og legg en glatt kurve gjennom dem. Les av når halvparten er borte.\n4. Legg sammen tallene fra hele klassen, og tegn en ny kurve.\n\nHvilken kurve ligger nærmest 3,8 runder? Hvorfor?\n\n**Risiko:** Ingen, bortsett fra terninger på gulvet.", navn: "Gjør selv" }
  ], oppg: [
    { grad: 1, sp: "Hvilken strålingstype er det?\na) stoppes av et ark\nb) er et elektron\nc) endrer ikke hvilket grunnstoff det er", svar: "a) alfa  b) beta  c) gamma" },
    { grad: 2, sp: "Fullfør kjernelikningene.\na) ${}^{14}_{6}\\text{C} \\to {}^{14}_{7}\\text{N} + \\;?$\nb) ${}^{222}_{86}\\text{Rn} \\to \\;? + {}^{4}_{2}\\text{He}$", svar: "a) Et elektron, ${}^{0}_{-1}\\text{e}$: 14 = 14 + 0 og 6 = 7 − 1. Det er betastråling.\nb) ${}^{218}_{84}\\text{Po}$, polonium: 222 − 4 = 218 og 86 − 2 = 84." },
    { grad: 3, sp: "Et sykehus lager 800 enheter fluor-18 klokka 7.10. Halveringstiden er 110 minutter. Hvor mye er igjen klokka 12.40? Hva betyr det for hvor stoffet må lages?", svar: "Fra 7.10 til 12.40 er det 330 minutter, altså 3 halveringstider. 800 → 400 → 200 → 100 enheter.\nStoffet kan ikke lagres eller sendes langt. Det må lages på sykehuset eller i nærheten samme dag." },
    { grad: 4, sp: "Laget fra 1963 i isen er i dag svakere enn det var. Regn ut omtrent hvor stor del av cesium-137 som er igjen i 2026. Når vil laget være så svakt som en hundredel av det opprinnelige? Bruk at $\\left(\\frac{1}{2}\\right)^{6{,}6} \\approx \\frac{1}{100}$.", svar: "63 år er 2,1 halveringstider. $0{,}5^{2{,}1} \\approx 0{,}23$, altså knapt en firedel.\nEn hundredel: 6,6 · 30 år ≈ 200 år etter 1963, altså rundt 2160. Da må forskerne finne andre årslag å telle fra." },
    { grad: 5, sp: "En venn sier: «Terningmodellen er feil, for ekte kjerner blir jo eldre, og da må de være mer ustabile.» Forklar hva som ville sett annerledes ut i grafen hvis det var sant. Hva sier målingene?", svar: "Hvis kjerner ble mer ustabile med alderen, ville kurven falle sakte først og så raskere og raskere. Halveringstiden ville blitt kortere for hver gang. I stedet måler vi at det tar like lang tid fra 100 til 50 % som fra 50 til 25 %. Det passer bare hvis sannsynligheten er den samme hele tida, uansett alder. Det er slik det er for terninger, men ikke for mennesker og bilbatterier: De har kurver der de fleste ryker omtrent samtidig." }
  ] },
  { navn: "Hvor mye, og sammenlignet med hva?", ferd: ["nfs-dose"], antall: [1, 1, 2, 2, 2], inn: [
    `«Det ble målt 400 becquerel!» Er det mye? Ingen kan svare på det uten å vite mer. 400 becquerel i en hel person er lite, for kroppen din har rundt 4000 becquerel kalium-40 i seg fra naturens side. 400 becquerel radon i hver kubikkmeter luft på soverommet er for mye.

Vi trenger tre størrelser, og de svarer på hver sin ting.`,
    { tab: [["Størrelse", "Enhet", "Svarer på"], ["**aktivitet**", "becquerel (Bq)", "Hvor mange kjerner omdannes i sekundet, i kilden?"], ["**absorbert dose**", "gray (Gy) = J/kg", "Hvor mye energi har vevet tatt opp?"], ["**effektiv dose**", "sievert (Sv)", "Hvor mye øker risikoen for skade?"]], t: "Becquerel handler om kilden. Gray og sievert handler om kroppen." },
    `Veien fra gray til sievert går gjennom en **vektfaktor**. Alfa lager så tett med skader at faktoren er 20. For beta, gamma og røntgen er den 1.`,
    { eks: "En kropp på 60 kg tar opp 0,012 J fra stråling. Hvor stor er dosen hvis det er gammastråling? Hva hvis det er alfastråling?", los: ["Absorbert dose: $D = \\frac{E}{m} = \\frac{0{,}012\\,\\text{J}}{60\\,\\text{kg}} = 0{,}00020\\,\\text{Gy} = 0{,}20\\,\\text{mGy}$", "Gamma: $0{,}20 \\cdot 1 = 0{,}20\\,\\text{mSv}$", "Alfa: $0{,}20 \\cdot 20 = 4{,}0\\,\\text{mSv}$", "Energien er like stor, og den er latterlig liten: 0,012 joule varmer kroppen med under en timilliondels grad. Det er ikke varmen som skader, men at energien kommer i pakker som bryter bindinger."] },
    `### Ett år i Norge

DSA, Direktoratet for strålevern og atomsikkerhet, har regnet ut hva en gjennomsnittlig innbygger får i løpet av et år. Summen er 5,2 millisievert.`,
    { f: aarsdose(), t: "Millisievert per år, i snitt. Tallene er fra 2015 og er fortsatt de nyeste samlede. Thoron er en annen radongass." },
    `Rundt fire femdeler er naturlig. Resten er stort sett CT-bilder på sykehus. Nedfall fra Tsjornobyl og bombene er 0,01 millisievert, og ligger inne i søylen for mat.

### Radon: den du kan gjøre noe med

Radon er gass uten lukt og farge. Den siver opp fra grunnen gjennom sprekker, og hopes opp i hus om vinteren, når det er varmere inne enn ute og huset suger luft fra bakken. Du puster den inn, og stoffene den blir til, setter seg i lungene og sender ut alfa akkurat der huden ikke beskytter.

Radon har en del av skylda i rundt 12 % av lungekrefttilfellene i Norge, og medvirker til knapt 300 dødsfall i året. For den som røyker, er risikoen fra radon rundt 20 ganger så stor som for den som aldri har røykt. DSA sier: Mål i vinterhalvåret, gjør tiltak over **100 Bq/m³**, og hold deg alltid under **200 Bq/m³**. En måler koster noen hundrelapper, men bare to av ti boligeiere har målt.

### Små og store doser

Stråling skader på to måter.

**Store doser på kort tid** dreper så mange celler at organer svikter. Det heter akutt strålesyke, og begynner rundt 1000 millisievert. Slike ulykker er svært sjeldne. I strålebehandling mot kreft brukes dette med vilje: Svulsten får rundt 60 gray, delt opp i små porsjoner, så friskt vev rekker å reparere seg.

**Små doser** gjør ingenting du kan merke. Men en reparasjon kan bli feil, og feilen kan bli kreft mange år senere. Over omtrent 100 millisievert er økningen godt påvist. Under det er den så liten at den drukner i all annen kreft. Strålevernet regner likevel med at risikoen følger dosen helt ned, omtrent 5 prosentpoeng per *sievert*. Det er en forsiktig regel for å sette grenser. Den er ikke laget for å telle dødsfall blant millioner som har fått nesten ingenting.`,
    { f: doseskala(), t: "Hvert steg på skalaen er ti ganger så mye." },
    { eks: "Du skal ta CT av magen, og leser at det gir 10 mSv. Det er to år med vanlig stråling på ett minutt. Bør du si nei?", los: ["Regelen gir $5\\,\\% \\cdot 0{,}010 = 0{,}05$ prosentpoeng. Det er 1 av 2000.", "Uten bildet er det rundt 1 av 3 som får en kreftdiagnose før de er 75. Risikoen endres altså svært lite.", "Hva er nytten? Legen leter etter noe som kan være farlig *nå*, som blindtarmbetennelse eller indre blødning.", "Det rimelige spørsmålet til legen er: Kan ultralyd eller MR gi samme svar? De bruker ikke ioniserende stråling. Kan de ikke det, er CT et godt valg."] },
    { regel: "**Tid:** Vær der kortest mulig. Halv tid gir halv dose.\n\n**Avstand:** Dobbelt så langt unna gir en firedel.\n\n**Skjerming:** Sett noe tett imellom. Bly for røntgen, betong for gamma.\n\nÅ bli *bestrålt* gjør deg ikke radioaktiv. Det blir du bare hvis stoffet kommer på deg eller i deg.", navn: "Slik holdes dosen nede" },
    `### Fem spørsmål til en påstand

Ordet *stråling* selger klikk, klistremerker og kurs. Disse fem spørsmålene tar det meste:

1. **Hva slags stråling?** Ioniserende eller ikke?
2. **Hvor mye?** Finnes det et tall med enhet?
3. **Sammenlignet med hva?** Et år i Norge, en grenseverdi, eller i går?
4. **Hvem sier det,** og tjener de på at du tror det?
5. **Hva sier all forskningen samlet?** Én studie kan være flaks. En kunnskapsoppsummering veier mer.`,
    { tab: [["Overskrift", "Hva mangler?", "Dom"], ["«Strålingen økte 50 % etter uværet»", "Fra hva? Regn vasker radon ned fra lufta, og bakgrunnen går litt opp i noen timer.", "Sant og ufarlig"], ["«Basestasjon på skolens tak bekymrer foreldre»", "Målingen. DSA oppgir nivåer fra tusendeler til hundredeler av grensen.", "Bekymringen er ekte. Faren er ikke påvist."], ["«Sol i solarium først, så blir du ikke brent i Syden»", "At brunfargen *er* et tegn på skade.", "Galt"]], t: "Tre overskrifter gjennom de fem spørsmålene." },
    `Om mobilstråling finnes det mye forskning. I januar 2026 la Folkehelseinstituttet fram en gjennomgang av studier fra hele verden om kreft, fruktbarhet, fostre og plager. Konklusjonen var at det ikke er funnet klare helseeffekter av radiofrekvente felt under grenseverdiene. Det betyr ikke at noen har *bevist* null virkning, for det er umulig. Det betyr at mange har lett lenge, og at det som eventuelt finnes, må være lite.

### Svaret til Kasper

Eirin regner det ut på en serviett. Hun vet omtrent hvor sterk senderen er: 1 milliwatt. På 10 meters avstand er det fordelt på en kuleflate:

$$\\frac{0{,}001\\,\\text{W}}{4 \\pi \\cdot (10\\,\\text{m})^2} \\approx 0{,}000\\,000\\,8\\,\\text{W/m}^2$$

Grenseverdien for folk flest er 10 watt per kvadratmeter. Ropet er over ti millioner ganger svakere, og det varer i fire tusendels sekund hvert tiende minutt.

«Hva slags: ikke-ioniserende. Hvor mye: nesten ingenting. Sammenlignet med hva: en brødrister er verre», sier hun.

Kasper ser på servietten. «Du kunne bare sagt nei», sier han.

«Da hadde du ikke hatt noen grunn til å tro meg.»`
  ], oppg: [
    { grad: 1, sp: "Hvilken enhet hører til?\na) så mye energi fikk svulsten per kilo\nb) så mange kjerner omdannes i sekundet i prøven\nc) så mye øker risikoen for kreft", svar: "a) gray  b) becquerel  c) sievert" },
    { grad: 2, sp: "Bruk tallene i figuren over ett år i Norge. Hvor mange prosent av dosen kommer fra radon? Hvor stor blir dosen til en som bor i et hus helt uten radon og aldri er på sykehus?", svar: "$2{,}5 : 5{,}17 \\approx 48\\,\\%$.\n$5{,}17 - 2{,}5 - 1{,}1 \\approx 1{,}6$ mSv." },
    { grad: 3, sp: "Snittet i norske eneboliger er 88 Bq/m³, og det gir 2,5 mSv i året. En familie måler 320 Bq/m³ i stua i kjelleren.\na) Hvor stor blir dosen hvis de er like mye der som folk flest er hjemme?\nb) Hva bør de gjøre, og hva hjelper det?", svar: "a) $320 : 88 \\approx 3{,}6$, og $3{,}6 \\cdot 2{,}5 \\approx 9$ mSv i året.\nb) Nivået er over 200, som er den øvre grensen, så de bør gjøre tiltak: tette sprekker mot grunnen, bedre lufting, eventuelt en radonbrønn. Så måle på nytt neste vinter. I mellomtiden kan de sove i en annen etasje. Røykeslutt gir enda mer." },
    { grad: 4, sp: "En forsker står 50 cm fra en liten gammakilde i 10 minutter og får 0,08 mSv. Hun kan enten halvere tida eller gå til 1,5 meter. Regn ut dosen i begge tilfeller. Hvilket tiltak er best, og hva må hun passe på?", svar: "Halv tid: 0,04 mSv. Tre ganger så langt unna: $0{,}08 : 9 \\approx 0{,}009$ mSv. Avstand er best. Men hvis arbeidet tar lengre tid med lang tang, kan noe av gevinsten gå tapt: Tar det 20 minutter, blir det 0,018 mSv, som fortsatt er best." },
    { grad: 5, sp: "En gruppe foreldre krever at basestasjonen på skoletaket fjernes. Rektor ber deg skrive en halv side til møtet. Bruk de fem spørsmålene. Du skal ta bekymringen på alvor, være ærlig om hva man ikke kan bevise, og komme med ett konkret forslag.", svar: "Et godt svar har med: Strålingen er ikke-ioniserende. Nivåene er vanligvis langt under grensen, og FHI (2026) har ikke funnet klare helseeffekter under grensen. At noe ikke er funnet, er ikke det samme som et bevis på null, men det er lett etter lenge.\nEt poeng mange ikke vet: Fjernes stasjonen, må telefonene sende sterkere for å nå neste mast, og telefonen er nærmere hodet enn masta. \nKonkret forslag: Be om en måling i klasserommene, og legg fram tallene sammen med grenseverdien.\nDet trekker ned å skrive at foreldrene er dumme, eller at det er «100 % bevist trygt»." }
  ] },

  { navn: "Test deg selv", km: "KM13882 KM13879 KM13890", inn: [
    `Blandede oppgaver fra hele kapitlet. Bruk de tre spørsmålene til Noor når du står fast: Hva slags, hvor mye, sammenlignet med hva?`,
    { tab: [["Ser du …", "tenk på …"], ["frekvens og energi", "$E = hf$, grensen rundt 10 eV"], ["døgn, år, «hvor mye er igjen»", "halveringstid, tell antall"], ["Bq", "kilden, ikke kroppen"], ["mSv", "sammenlign med 5 mSv i året"], ["avstand dobles", "del på fire"], ["ozon eller $\\text{CO}_2$", "UV inn, eller varme ut?"]] },
    { feil: "Etter to halveringstider er alt borte, for to halve er en hel.", rett: "Etter den første er halvparten igjen. Den andre halverer det som er *igjen*, så en firedel står tilbake." },
    { feil: "Maten er bestrålt, så den er radioaktiv.", rett: "Bestråling dreper bakterier. Maten blir like lite radioaktiv av det som du blir av et røntgenbilde." },
    { eks: "«Forskere målte 25 becquerel cesium per kilo i multebær fra Valdres. Kari spiser 4 kilo i året. Er det farlig?» Oppgitt: 80 000 becquerel cesium-137 gir 1 mSv når du spiser det.", navn: "Slik tenker du når en overskrift skal vurderes", los: ["**Hva slags stråling?** Cesium-137 sender ut beta og gamma. Den er ioniserende, så spørsmålet er verdt å ta på alvor.", "**Hvor mye får Kari i seg?** $25 \\cdot 4 = 100$ becquerel i løpet av året.", "**Hvor stor dose?** $\\frac{100}{80\\,000} \\approx 0{,}001$ mSv.", "**Sammenlignet med hva?** Snittet er 5,2 mSv i året. Bærene gir under en firetusendel av det, omtrent som to timer av et vanlig år.", "**Svar:** Nei. Målingen er riktig, og faren er forsvinnende liten. Det er mer enn hundre ganger så mye stråling fra kaliumet hun likevel har i kroppen."] },
    `### Loggen: 13.10 og 13.20

*Tirsdag 19. august 2025. Seks grader og frisk bris.*

Siden juli har avsenderen holdt seg innenfor en ring på et par kilometer. Eirin har sluttet å se på kartet for hvert rop. Det går av seg selv nå: To mottakere, to retninger, én prikk.

Klokka 13.10 ligger prikken ved Solvatnet, som vanlig.

Klokka 13.20 ligger den ute på sletta vest for observatoriet.`,
    { f: spranget(), t: "To rop med ti minutter mellom. Avstanden er 5,9 kilometer i rett linje." },
    `«Feil», sier Tormod. Så regner de $E \\cdot r^2$ for begge rop, og får 101 og 99. Det er samme sender, og den *er* der.

5,9 kilometer på ti minutter er 35 kilometer i timen. Det er det minste den kan ha gjort. Den kan ha ventet i sju minutter og så hatt det veldig travelt.

Båter går ikke over land. Det er en steinete slette uten vei, uten snø i august, og det er forbudt å kjøre på den. Ingen går i 35 kilometer i timen. To navn til ryker.

«Hva med dyrene deres?» spør Eirin. Hanna har svart på det før hun er ferdig med setningen. Biologene har merket både rein og rev på halvøya, men merkene sender på 401 megahertz, og hvert eneste ett er søkt om og godkjent. Hun legger ei liste på bordet. Det er 23 merker, og ingen av dem bruker 2,45 gigahertz. Tormod stryker dem.

«Drone, da», sier Noor. Droner flyr fort og styres på 2,4 gigahertz. Men batteriet på en drone varer en halvtime, og denne har holdt på siden våren.

Kasper har en egen teori. Fjellreven stjal hansken hans i forrige uke. «Den kan jo ha tatt en måler også.»

Ingen ler så mye som han hadde regnet med.`,
    mistenkt([["-Skip og båter", "stranda", "flyttet seg over land"], ["-Noen som går rundt med noe", "rusletempo i juli", "minst 35 km/t uten vei"], ["-Biologenes merker", "dyr flytter seg", "401 MHz, og alle 23 står på ei liste"], ["-Drone", "flyr, og bruker 2,4 GHz", "batteriet varer en halvtime"], ["Glemt måle-instrument", "små målere bruker slike pakker", "må i så fall ha blitt båret"], ["Ballong på avveie", "kan ha solceller og driver med vinden", "hvordan kom den tilbake dagen etter?"]]),
    `For den gjør det. Dagen etter, klokka 11, ligger prikken ved Solvatnet igjen, som om ingenting har hendt.

Fire navn er strøket på én dag. Eirin burde være fornøyd. Men hun ser på lista og får ikke til å like den. Alle strekene er begrunnet. Spørsmålet er om alle begrunnelsene er like gode.`
  ], oppg: [
    { grad: 1, sp: "Riktig eller galt? Rett opp det som er galt.\na) Radiobølger er ikke-ioniserende.\nb) Halveringstiden blir kortere hvis du varmer opp stoffet.\nc) Halvparten av stråledosen i Norge kommer fra radon.", svar: "a) Riktig.\nb) Galt. Halveringstiden kan ikke påvirkes av varme.\nc) Riktig, omtrent 48 %." },
    { grad: 2, sp: "Jod-131 har halveringstiden 8 døgn. Hvor mange prosent er igjen etter 32 døgn? Hvor mange døgn går det før det er mindre enn 1 % igjen?", svar: "32 døgn er 4 halveringstider: 50, 25, 12,5, 6,25 %.\nVidere: 3,1, 1,6, 0,8 %. Etter 7 halveringstider, 56 døgn, er det under 1 %." },
    { grad: 3, sp: "Regn ut energien i elektronvolt til et foton med bølgelengde 100 nm. Er strålingen ioniserende? Bruk $f = \\frac{c}{\\lambda}$ og $E = hf$.", svar: "$f = 3{,}00 \\cdot 10^8 : 1{,}00 \\cdot 10^{-7} = 3{,}00 \\cdot 10^{15}$ Hz. $E = 6{,}63 \\cdot 10^{-34}$ $\\cdot\\; 3{,}00 \\cdot 10^{15}$ $= 1{,}99 \\cdot 10^{-18}$ J ≈ 12,4 eV. Ja, det er over 10 eV. Slik UV finnes i lyset fra sola, men stoppes høyt oppe i atmosfæren." },
    { grad: 3, sp: "Programmet skal finne hvor mange år det går før cesium-137 (halveringstid 30 år) er under 10 %. Det har én feil. Finn den, og rett den.", f: F.kode(["andel = 100", "aar = 0", "while andel < 10:", "    andel = andel / 2", "    aar = aar + 30", "print(aar)"]), svar: "Betingelsen er snudd. Løkka skal gå så lenge andelen er *over* 10: while andel > 10. Slik den står, starter andelen på 100, og løkka går aldri. Programmet skriver da ut 0.\nMed rettelsen: 50, 25, 12,5, 6,25, altså 120 år." },
    { grad: 4, sp: "Hanna strøk biologenes merker fordi ingen av de 23 på lista bruker 2,45 GHz. Hva forutsetter hun når hun bruker den lista? Finn minst to ting som må være sanne for at streken skal holde.", svar: "At lista er fullstendig: at alle merker på halvøya står der, også fra andre land og tidligere år. At alle merkene sender på den frekvensen de er godkjent for. At ingen har kommet til etter at lista ble laget.\nLista viser hva som er *søkt om*. Den viser ikke hva som finnes." },
    { grad: 5, sp: "Regn ut farten i to tilfeller: a) Senderen flyttet seg jevnt fra 13.10 til 13.20. b) Den sto stille i sju minutter og brukte de tre siste. Hva ville du målt neste gang for å skille mellom dem? Hvilke mistenkte skiller de to tallene mellom?", svar: "a) 5,9 km : (10 : 60) h ≈ 35 km/t.\nb) 5,9 km : (3 : 60) h ≈ 118 km/t.\nRopene kommer bare hvert tiende minutt, så farten underveis kan ikke måles med dem. Men flere hopp på ulike dager gir flere tall, og det høyeste av dem er den beste nedre grensen. Styrken på ropet kan også si om det er fri sikt, altså om senderen er høyt over bakken.\nEn rev kan løpe i 35 km/t en stund, men ikke i 118. En ballong går bare så fort som vinden og bare dit vinden vil, så der er det værdataene som avgjør." }
  ] }
  ],
  sam: ["All **elektromagnetisk stråling** er samme slags bølger. Høyere frekvens gir mer energi per **foton**.", "**Ioniserende** stråling kan slå løs elektroner og skade DNA. Radio, mikrobølger og synlig lys kan bare varme.", "**Ozonlaget** stopper UV på vei inn. **Drivhusgassene** holder igjen varme på vei ut.", "Alfa stoppes av papir, beta av aluminium, gamma svekkes av bly.", "Etter én **halveringstid** er halvparten igjen, etter to en firedel.", "**Becquerel** måler kilden, **gray** energien i vevet, **sievert** risikoen.", "Snittet i Norge er 5,2 mSv i året. Halvparten er **radon**, og den kan du måle.", "Spør: Hva slags, hvor mye, sammenlignet med hva, hvem sier det, og hva sier forskningen samlet?"],
  samf: flytkort([["hva slags?", "#dbe8f5"], ["hvor mye?", "#fdf0c8"], ["sammenlignet\nmed hva?", "#dcead4"], ["hvem\nsier det?", "#f6dccb"], ["forskningen\nsamlet?", "#e3dcf0"]], { alt: "Fem spørsmål til en påstand om stråling: hva slags, hvor mye, sammenlignet med hva, hvem sier det, og hva sier forskningen samlet" })
}
]];
}
