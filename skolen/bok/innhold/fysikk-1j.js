/* Fysikk 1, kapittel 10. Tegnesakene står i fysikk-1.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, KULL, MORK, HVIT, BRUN, NATT, P, C, E, R, G, TX, strek, pil, maalpil, fig, seri, terning, pkt, t3, diagram, stabel, krefter, KF, soyler, stolper, flytkort, blande, lok, vogn, tog, vognkasse, PROFIL, profil, TUR, turer, kode, rute4, samfig, rulle, forside } = BOKER["fysikk-1"].v;
/* ---------- Figurene i kapittel 10 ---------- */
const gullfolie = () => { const at = (x, y) => C(x, y, 27, "#fbf0d8", 1.6) + C(x, y, 4.5, ROD, 0), bane = (d, x, y, v, f) => strek(d, f, 3) + `<path d="M0 0L-15 -7V7Z" transform="translate(${x} ${y}) rotate(${v})" fill="${f}"/>`; return fig(640, 330, R(14, 126, 70, 78, "#6b7480", 6, 2.4) + TX(49, 230, "alfakilde", { s: 18 }) + seri(5, i => at(330, 52 + i * 56) + at(385, 52 + i * 56)) + bane("M86 136H596", 610, 136, 0, BLA) + bane("M86 150H596", 610, 150, 0, BLA) + bane("M86 180H596", 610, 180, 0, BLA) + bane("M86 194H596", 610, 194, 0, BLA) + bane("M86 170H300C340 171 390 186 560 262", 572, 267, 24, GRONN) + bane("M86 164.5H318C327 164.5 322 158 306 150L176 82", 163, 75, 208, ROD) + TX(600, 118, "de fleste: rett fram", { s: 18, a: "end", halo: "#fff" }) + TX(560, 298, "noen få: bøyd", { s: 18, a: "end", halo: "#fff" }) + TX(152, 58, "omtrent 1 av 8000: tilbake", { s: 18, a: "middle", halo: "#fff" }) + TX(358, 322, "gullfolie", { s: 18 }), "Alfapartikler skytes mot en tynn gullfolie. De fleste går rett gjennom, noen få blir bøyd, og omtrent en av 8000 kommer tilbake"); };
const nivaaer = () => { const Y = E => 44 - E * 46, N = [[2, -5.45], [3, -2.42], [4, -1.36], [5, -.87]], F = [["656 nm", "#d8322e", 200, 3], ["486 nm", "#1b9bb8", 310, 4], ["434 nm", "#3a49c9", 420, 5]]; return fig(640, 390, TX(40, 26, "energi (10⁻¹⁹ J)", { s: 18, a: "start" }) + strek(`M120 ${Y(0)}H540`, GRA, 2, 'stroke-dasharray="6 5"') + TX(540, Y(0) - 10, "fritt elektron: 0", { s: 17, a: "end" }) + N.map(([n, E]) => strek(`M120 ${rd(Y(E))}H540`, S, 3) + TX(110, Y(E) + 6, t3(E, 2), { s: 17, a: "end", v: 500 }) + TX(550, Y(E) + 6, `n = ${n}`, { s: 18, a: "start" })).join("") + strek("M120 366H540", S, 3) + TX(110, 372, "−21,8", { s: 17, a: "end", v: 500 }) + TX(550, 372, "n = 1", { s: 18, a: "start" }) + strek("M318 322l12 7-20 8 12 7", GRA, 2) + F.map(([t, f, x, n]) => pil(x, Y(N[n - 2][1]) + 2, x, Y(-5.45) - 3, f, 5) + TX(x + 10, Y(-4.3), t, { s: 18, a: "start", f, halo: "#fff" })).join(""), "Energinivåene i hydrogen. Tre sprang ned til nivå 2: fra nivå 3 gir 656 nanometer, fra nivå 4 gir 486, og fra nivå 5 gir 434"); };
const spektroskop = () => fig(640, 250, R(70, 60, 380, 130, "#d8c3a2", 3, 2.6) + strek("M70 100v30", "#fff", 7) + pil(8, 115, 66, 115, GUL, 5) + TX(20, 86, "lys", { s: 18, a: "start" }) + TX(92, 86, "smal spalte", { s: 18, a: "start" }) + P("M72 115L446 98V132Z", "#fbf3dc", 0, 'opacity=".9"') + R(444, 92, 9, 46, "#7d93b5", 1, 1.6) + TX(434, 166, "gitter", { s: 18, a: "end" }) + ["#d8322e", "#e8a33a", "#3fa24c", "#2f6fd0", "#6a3fb0"].map((f, i) => strek(`M454 115L512 ${66 + i * 9}`, f, 3)).join("") + R(512, 40, 26, 150, "#2a2f36", 5, 2) + C(511, 92, 7, "#9fc3e8", 2) + TX(552, 120, "kamera", { s: 18, a: "start" }) + TX(260, 226, "tett eske, svart innvendig", { s: 18, v: 500 }), "Et enkelt spektroskop: en tett eske med smal spalte i den ene enden og et gitter i den andre, og et kamera som ser inn gjennom gitteret");
const kalibrering = () => diagram({ b: 600, h: 320, x: [300, 1000, 100], y: [400, 650, 50], xn: "plass i bildet (piksel)", yn: "bølgelengde (nm)", serier: [{ p: [[320, .3594 * 320 + 288], [980, .3594 * 980 + 288]], f: BLA, w: 2.6 }, { p: [[412, 436], [718, 546], [899, 611]], f: S, punkt: true, linje: false }], ekstra: (X, Y) => strek(`M${rd(X(838))} ${rd(Y(400))}V${rd(Y(589.1))}H${rd(X(300))}`, ROD, 2, 'stroke-dasharray="6 5"') + TX(X(310), Y(597), "ukjent linje: 589 nm", { s: 18, a: "start", f: ROD, halo: "#fff" }) + [[412, 436, "436 nm"], [718, 546, "546 nm"], [899, 611, "611 nm"]].map(([x, y, n]) => TX(X(x) + 12, Y(y) + 22, n, { s: 18, a: "start", halo: "#fff" })).join(""), alt: "Bølgelengden mot plassen i bildet for tre kjente linjer. De ligger på en rett linje. En ukjent linje ved piksel 838 har bølgelengden 589 nanometer" });
const BIND = [[1, 0], [2, 1.11], [3, 2.7], [4, 7.07], [6, 5.33], [9, 6.46], [12, 7.68], [16, 7.98], [20, 8.03], [24, 8.26], [28, 8.45], [32, 8.49], [40, 8.55], [48, 8.72], [56, 8.79], [62, 8.79], [84, 8.72], [98, 8.64], [120, 8.5], [138, 8.39], [184, 8.01], [197, 7.92], [208, 7.87], [235, 7.59], [238, 7.57]];
const bindingskurve = () => diagram({ b: 600, h: 370, x: [0, 240, 40], y: [0, 10, 2], xn: "antall nukleoner i kjernen", yn: "bindingsenergi per nukleon (MeV)", serier: [{ p: BIND, f: BLA, w: 3 }], ekstra: (X, Y) => [[4, 7.07, "helium-4", 12, 24, "start"], [2, 1.11, "deuterium", 12, 5, "start"], [12, 7.68, "", 0, 0, "start"], [235, 7.59, "uran-235", 4, 30, "end"]].map(([a, b, n, dx, dy, p]) => C(X(a), Y(b), 5.5, BLA, 1.8) + (n ? TX(X(a) + dx, Y(b) + dy, n, { s: 18, a: p, halo: "#fff" }) : "")).join("") + TX(X(59), Y(9.3), "toppen: jern og nikkel", { s: 18, halo: "#fff" }) + pil(X(26), Y(2.4), X(26), Y(6), GRONN, 5) + TX(X(31), Y(3.9), "fusjon gir energi", { s: 18, a: "start", f: "#2f7d46" }) + pil(X(226), Y(6.1), X(160), Y(6.9), ORANSJE, 5) + TX(X(192), Y(5.3), "fisjon gir energi", { s: 18, a: "middle", f: "#a8561b" }), alt: "Bindingsenergien per nukleon mot antall nukleoner. Kurven stiger bratt for lette kjerner, er høyest ved jern og nikkel, og synker sakte mot uran" });
const stjernebalanse = () => fig(640, 300, C(210, 150, 96, "#f5c542", 2.6) + C(210, 150, 34, "#fbe9b0", 1.8) + TX(210, 157, "fusjon", { s: 18 }) + seri(8, i => { const v = (i * 45 + 22.5) * Math.PI / 180, c = Math.cos(v), s = Math.sin(v); return pil(210 + 142 * c, 150 + 142 * s, 210 + 102 * c, 150 + 102 * s, BLA, 5); }) + seri(8, i => { const v = i * 45 * Math.PI / 180, c = Math.cos(v), s = Math.sin(v); return pil(210 + 42 * c, 150 + 42 * s, 210 + 88 * c, 150 + 88 * s, ROD, 5); }) + pil(410, 100, 446, 100, BLA, 5) + TX(458, 106, "tyngden innover", { s: 18, a: "start" }) + pil(410, 150, 446, 150, ROD, 5) + TX(458, 156, "trykket utover", { s: 18, a: "start" }) + TX(410, 212, "Like store så lenge\nfusjonen gir varme nok.", { s: 18, a: "start", v: 500 }), "En stjerne i balanse. Tyngden presser innover, og trykket fra den varme gassen presser utover");
const samfig10 = () => samfig([
  { t: "Atomet", f: "#e7eff7", u: TX(16, 72, "gullfolien: en liten kjerne", { s: 18, a: "start", v: 500 }) + TX(16, 106, "linjene: faste nivåer", { s: 18, a: "start", v: 500 }) + TX(16, 140, "elektronbølger: en sky", { s: 18, a: "start", v: 500 }) },
  { t: "Lyset", f: "#e7eff7", u: TX(16, 72, "E = h · f = h · c : λ", { s: 19, a: "start" }) + TX(16, 106, "hopp ned: foton ut", { s: 18, a: "start", v: 500 }) + TX(16, 140, "hopp opp: foton inn", { s: 18, a: "start", v: 500 }) },
  { t: "Fusjon", f: "#fbf0d8", u: TX(16, 72, "E = Δm · c²", { s: 19, a: "start" }) + TX(16, 106, "lette kjerner, høy temperatur", { s: 18, a: "start", v: 500 }) + TX(16, 140, "slutt ved jern og nikkel", { s: 18, a: "start", v: 500 }) },
  { t: "Stjernene", f: "#fbf0d8", u: TX(16, 72, "L = 4πR² · σ · T⁴", { s: 19, a: "start" }) + TX(16, 106, "massen avgjør skjebnen", { s: 18, a: "start", v: 500 }) + TX(16, 140, "tunge lever kort", { s: 18, a: "start", v: 500 }) }
], "Fire ruter: atommodellene, lyset og energinivåene, fusjon, og stjernene");
BOKER["fysikk-1"].mer = [...(BOKER["fysikk-1"].mer || []), () => [
{ navn: "Atomer og stjerner", f: F.spekter("sola", { type: "absorpsjon" }),
  laer: ["forklare hvilke observasjoner som støttet og felte atommodellene", "regne med fotoner og energinivåer", "bestemme et grunnstoff ut fra spekteret", "regne ut energien fra en fusjon", "forklare hvor ulike grunnstoffer blir laget", "bruke HR-diagrammet og finne størrelsen til en stjerne"],
  inn: [
    `I 1835 skrev den franske filosofen Auguste Comte at vi aldri ville kunne finne ut hva stjernene er laget av. Det hørtes fornuftig ut. Ingen kunne reise dit og hente en prøve.

Det gikk 24 år. Så gjorde Gustav Kirchhoff det. Du møtte ham i kapittel 7, som studenten på 21 år med lovene om strøm og spenning. Nå var han 35, og sammen med kjemikeren Robert Bunsen i Heidelberg fant han natrium i sola uten å forlate laboratoriet. Bildet over viser hvordan: Sollyset mangler noen farger.

Dette kapitlet begynner med det minste vi kjenner og ender med det største. Det er samme fysikk.`
  ],
  del: [
  { navn: "Atommodeller", ferd: ["fy1-atommodeller"], antall: [1, 1, 1, 1, 1], inn: [
    `Tenk deg en forseglet eske. Du får ikke åpne den. Du får riste den, veie den og skyte små kuler på den. Etter en stund har du en god idé om hva som er inni, og du kan forutsi hva som skjer neste gang du rister. Slik er all atomfysikk.

En **modell** er ikke et bilde av hvordan noe ser ut. Den er en påstand om hvordan det *oppfører* seg. Den skal gi forutsigelser, og den lever til en måling sier nei.`,
    { f: F.bilde("modeller", { navn: true }), t: "Fem modeller. Hver av dem ble laget fordi den forrige ikke kunne forklare et forsøk." },
    `**Dalton** (rundt 1803) så at stoffer reagerer i faste forhold. Det er lett å forstå hvis stoffene består av små, udelelige kuler.

**Thomson** fant i 1897 en negativ partikkel som er nesten 2000 ganger lettere enn det letteste atomet: elektronet. Da kunne ikke atomet være udelelig. Han tenkte seg elektronene spredt i en positiv masse.

### Granaten og silkepapiret

I Manchester skjøt Hans Geiger og studenten Ernest Marsden i 1909 **alfapartikler** mot tynne metallfolier. En alfapartikkel er tung og positiv, og den kommer i rundt 15 000 kilometer i sekundet. Var atomet slik Thomson trodde, skulle alle gå nesten rett gjennom.`,
    `De aller fleste gjorde det. Men omtrent én av 8000 kom *tilbake*. Ernest Rutherford, som ledet laboratoriet, sammenlignet det senere med å skyte en granat mot et silkepapir og få den i retur. Med det du kan fra kapittel 4, ser du hvorfor han ble så overrasket.`,
    { f: gullfolie(), t: "Skjematisk. Kjernene er tegnet mange tusen ganger for store. I riktig målestokk ville du ikke sett dem." },
    { eks: "En alfapartikkel med farten $v_1$ treffer rett på:\n\na) et elektron i ro. Alfapartikkelen har 7300 ganger så stor masse.\n\nb) en gullkjerne i ro. Den har 49 ganger så stor masse som alfapartikkelen.\n\nStøtet er elastisk. Hvilken fart får alfapartikkelen etterpå?", navn: "Hva kan stoppe en alfapartikkel?", los: [
      "**Likningene fra 4D:** $m_1v_1 = m_1u_1 + m_2u_2$ og $u_2 - u_1 = v_1$.",
      "**Løs på forhånd:** Sett $u_2 = v_1 + u_1$ inn i den første. Da blir $u_1 = \\frac{m_1 - m_2}{m_1 + m_2} \\cdot v_1$.",
      "**a)** Med $m_1 = 7300m_2$: $u_1 = \\frac{7299}{7301} \\cdot v_1 = 0{,}9997v_1$. Den merker det knapt.",
      "**b)** Med $m_2 = 49m_1$: $u_1 = \\frac{1 - 49}{1 + 49} \\cdot v_1 = -0{,}96v_1$. Minustegnet betyr tilbake, med nesten full fart.",
      "**Rimelig?** Ingen mengde elektroner kan snu en alfapartikkel. Det må være noe tungt i veien, og siden så få treffer det, må det være lite."] },
    `Rutherford konkluderte i 1911: Nesten hele massen og all den positive ladningen sitter i en ørliten **kjerne**. Resten er tomrom med elektroner.

Hvor lite er det? Et gullatom er $2{,}9 \\cdot 10^{-10}$ m tvers over, og kjernen $1{,}4 \\cdot 10^{-14}$ m. Forholdet er 20 000. Var kjernen en ert på 6 mm, ville atomet vært 120 meter bredt: erten på midtmerket i en fotballbane, og de ytterste elektronene bak målene.

### To problemer og en dristig regel

Modellen til Rutherford hadde to hull. Et elektron som går i bane, er en ladning som svinger, og den skal stråle, slik vi så i 9A. Da mister det energi og faller inn i kjernen på en brøkdel av et sekund. Dessuten lyser gasser bare med *bestemte* farger, og det kunne ingen forklare.

**Niels Bohr** foreslo i 1913 at elektronet bare kan ha bestemte **energinivåer**, og at det *ikke* stråler så lenge det er i et av dem. Regelen var dristig, for den hadde ingen begrunnelse. Men den traff bølgelengdene til hydrogen svært nøyaktig.

Så begynte hullene å vise seg der også. Modellen bommer på helium og alle tyngre atomer. Og i 1927 viste forsøk at elektroner som treffer en krystall, lager bølgemønster. En bølge har ingen bane. I **kvantemekanikken** kan vi bare regne ut hvor *sannsynlig* det er å finne elektronet på et sted. Resultatet tegnes som en **elektronsky**.`,
    { tab: [["Observasjon", "Støtter", "Utfordrer"], ["faste masseforhold i reaksjoner", "Dalton", ""], ["elektronet, 1897", "Thomson", "Dalton"], ["alfapartikler som snur, 1909", "Rutherford", "Thomson"], ["gasser gir linjer", "Bohr", "Rutherford"], ["helium stemmer ikke", "", "Bohr"], ["elektroner lager bølgemønster, 1927", "elektronsky", "Bohr"]], t: "Denne tabellen er kjernen i kompetansemålet: hvilken måling, hvilken modell, og hvorfor." },
    { feil: "«De gamle modellene er feil, så dem kan vi glemme.»", rett: "Kulemodellen er god nok til å forklare trykket i en gass, og Bohrs modell til å regne ut spekteret til hydrogen. Bruk den enkleste modellen som svarer på spørsmålet ditt, og vit hvor den slutter å virke." },
    { tenk: "Hvis atomer mest er tomrom, hvorfor faller du ikke gjennom gulvet?", svar: "Fordi elektronene i sålene og i gulvet frastøter hverandre lenge før kjernene er i nærheten av hverandre. Kvantemekanikken har også en regel som hindrer elektroner i å dele samme tilstand. Normalkraften er elektrisk." }
  ], oppg: [
    { grad: 2, sp: "Hva ville Geiger og Marsden sett hvis Thomsons modell var riktig? Hva så de?", svar: "Med Thomsons modell: alle nesten rett fram, med bitte små avvik.\nDe så at de fleste gikk rett fram, men at noen få ble bøyd mye, og at omtrent én av 8000 kom tilbake." },
    { grad: 3, sp: "Radien til en kjerne er omtrent $1{,}2 \\cdot 10^{-15}\\text{ m} \\cdot A^{\\frac{1}{3}}$, der $A$ er antall nukleoner. Ett nukleon veier $1{,}66 \\cdot 10^{-27}$ kg.\na) Vis at tettheten er den samme for alle kjerner, og regn den ut.\nb) Hvor mange malmtog på 8000 tonn veier en kubikkcentimeter kjernestoff?", svar: "a) Volumet er proporsjonalt med $A$, og massen også. Da forsvinner $A$.\n$\\frac{1{,}66 \\cdot 10^{-27}}{\\frac{4}{3}\\pi(1{,}2 \\cdot 10^{-15})^3}$\n$= 2{,}3 \\cdot 10^{17}$ kg/m³\nb) $2{,}3 \\cdot 10^{11}$ kg, omtrent 29 000 tog" },
    { grad: 4, sp: "Rutherford prøvde også med folie av lettere metall. Aluminium har $A = 27$, og alfapartikkelen har $A = 4$. Regn ut farten etter et støt rett på en aluminiumskjerne i ro. Hva kan man lære om kjernen ved å måle farten til dem som kommer tilbake?", svar: "$u_1 = \\frac{4 - 27}{4 + 27}v_1 = -0{,}74v_1$\nFarten avhenger av massen til kjernen. Måler man den, kan man finne ut hvilket grunnstoff folien består av. Metoden brukes i dag og heter Rutherford-spredning." },
    { grad: 5, sp: "«Bohrs modell er bevist, for den gir riktige bølgelengder for hydrogen.» Drøft påstanden. Bruk begrepene *forutsigelse*, *støtte* og *utfordre*.", svar: "At en forutsigelse stemmer, gir støtte, ikke bevis. Andre modeller kan gi de samme tallene, og det gjør kvantemekanikken.\nModellen utfordres av helium, av at den ikke sier hvilke linjer som er sterke, og av at elektroner oppfører seg som bølger.\nÉn sikker måling som er i strid med modellen, er nok til at den må endres eller få et begrenset gyldighetsområde." }
  ] },
  { navn: "Spektre", ferd: ["fy1-spektre"], antall: [1, 1, 1, 1, 1], inn: [
    `Kirchhoff og Bunsen drysset salt i en gassflamme og så på den gjennom et prisme. En skarp, gul strek dukket opp, alltid på samme sted. Så sendte de sollys *gjennom* flammen. På nøyaktig samme sted ble det mørkt. Da visste de at det er natrium i sola.`,
    { f: F.bilde("spektertyper", { navn: true }), t: "Et varmt fast stoff gir alle farger. En varm gass gir bare noen linjer. En kaldere gass foran en lyskilde tar bort de samme linjene." },
    `Det øverste spekteret er strålingen fra kapittel 9, og det sier noe om temperaturen. De to andre sier hva gassen er laget av. Men hvorfor linjer?

### Lys i porsjoner

Lys kommer i pakker som heter **fotoner**. Ett foton har energien`,
    { regel: "$$E = hf = \\frac{hc}{\\lambda}$$\n\n$h = 6{,}63 \\cdot 10^{-34}$ Js er **Plancks konstant**, $f$ er frekvensen og $c = 3{,}00 \\cdot 10^8$ m/s. Kort bølgelengde betyr mye energi per foton.", navn: "Energien til et foton" },
    `Rødt lys på 656 nm har fotoner på

$$E = \\frac{6{,}63 \\cdot 10^{-34} \\cdot 3{,}00 \\cdot 10^8}{656 \\cdot 10^{-9}}\\text{ J} = 3{,}03 \\cdot 10^{-19}\\text{ J}$$

Så små tall skrives ofte i **elektronvolt**, der $1\\text{ eV} = 1{,}60 \\cdot 10^{-19}$ J. Det er energien et elektron får av en spenning på 1 V, altså $W = QU$ fra kapittel 7. Det røde fotonet har 1,9 eV. Synlig lys ligger mellom 1,7 og 3,3 eV.

### Energien til elektronet

I Bohrs modell for hydrogen kan elektronet bare ha energiene

$$E_n = -\\frac{B}{n^2}, \\qquad B = 2{,}18 \\cdot 10^{-18}\\text{ J}, \\qquad n = 1, 2, 3 \\dots$$

Minustegnet betyr at elektronet er bundet. Null er energien til et elektron som så vidt er sluppet fri, og det *mangler* energi for å komme dit.`,
    { f: nivaaer(), t: "Energinivåene i hydrogen. Alle sprang ned til n = 2 fra de nærmeste nivåene gir synlig lys. Avstanden ned til n = 1 er forkortet på tegningen." },
    `Når elektronet hopper *ned*, må energien bli av et sted. Den går ut som ett foton, med akkurat forskjellen mellom nivåene. Når det hopper *opp*, må det ta opp et foton med nøyaktig samme energi. Passer det ikke, går lyset forbi. Dermed er begge spektrene forklart på en gang: samme nivåer, samme forskjeller, samme bølgelengder.`,
    { eks: "Hvilken bølgelengde får lyset når elektronet i hydrogen hopper fra $n = 3$ til $n = 2$?", navn: "Den røde linja", los: [
      "**Energien:** $E_3 - E_2 = B\\left(\\frac{1}{2^2} - \\frac{1}{3^2}\\right) = \\frac{5}{36}B$, så $\\Delta E = 3{,}028 \\cdot 10^{-19}\\text{ J}$",
      "**Bølgelengden:** $\\lambda = \\frac{hc}{\\Delta E} = \\frac{6{,}63 \\cdot 10^{-34} \\cdot 3{,}00 \\cdot 10^8}{3{,}028 \\cdot 10^{-19}}\\text{ m} = 657\\text{ nm}$",
      "**Rimelig?** Målt verdi er 656 nm. Avviket kommer av avrundede konstanter. Linja gir gasståkene på himmelen den røde fargen."] },
    { feil: "Å trekke bølgelengder fra hverandre for å finne et sprang.", rett: "Det er *energiene* som legges sammen og trekkes fra. Regn alltid ut $\\Delta E$ først, og gjør om til bølgelengde til slutt." },
    { visste: "Under en solformørkelse i 1868 så astronomene en gul linje i sola som ikke passet til noe kjent grunnstoff. De kalte det helium, etter Helios, solguden. Først 27 år senere ble gassen funnet på jorda. Det andre letteste grunnstoffet ble altså oppdaget 150 millioner kilometer unna.", navn: "Funnet på sola først" },
    `### Mål det selv`,
    { gjor: `**Du trenger:** en eske, svart papir, tape, to rette kanter av stiv, svart kartong til spalten, en bit gitterfilm (500 linjer per mm) og en mobil. En CD kan brukes i stedet for gitteret, som speil.

1. Lag en spalte på under en halv millimeter i den ene enden og et hull med gitterfilm i den andre. Tett alt annet.
2. Lås fokus og eksponering på kameraet. Ta bilde av spekteret til et *lysrør* eller en gammel sparepære. Kvikksølvet og lysstoffet i det gir kjente linjer: 436, 546 og 611 nm.
3. Finn plassen til linjene i bildet, i piksler, og tegn bølgelengden mot plassen.
4. Ta bilde av en ukjent lampe *uten å flytte noe*, og les av.

**Risiko:** Se aldri mot sola, verken med øyet eller gjennom gitteret. En sparepære inneholder litt kvikksølv: Bruk en hel.`, navn: "Et spektroskop av en eske" },
    { f: spektroskop(), t: "Gitteret sender hver farge i sin retning. Kameraet gjør retningene om til plass i bildet." },
    { eks: "En gruppe finner linjene 436, 546 og 611 nm ved pikslene 412, 718 og 899. En ukjent, gul lampe gir én sterk linje ved piksel 838. Hvilket grunnstoff er det?", navn: "Den ukjente lampen", f: kalibrering(), los: [
      "**Lineær tilpasning** av de tre kjente punktene gir $\\lambda = 0{,}359 \\cdot x + 288$, i nanometer.",
      "**Kontroll:** Formelen gir 436, 546 og 611 for de tre. Avvikene er under 0,1 nm, så linja er en god modell i dette området.",
      "**Den ukjente:** $\\lambda = 0{,}359 \\cdot 838 + 288 = 589$ nm.",
      "**Sammenlign:** Natrium har en dobbel, gul linje ved 589,0 og 589,6 nm. Lampen er en natriumlampe, som i gamle gatelykter.",
      "**Usikkerhet:** Linja er omtrent 6 piksler bred, så plassen er kjent på ±3 piksler. Det gir ±1 nm. De to natriumlinjene kan altså ikke skilles med denne esken."] },
    { tenk: "Hydrogengass i et glass er gjennomsiktig ved romtemperatur, selv om den har en linje på 656 nm. Hvorfor tar den ikke opp det røde lyset? (Regn med enkeltatomer, selv om de egentlig henger sammen to og to.)", svar: "For å ta opp 656 nm må elektronet stå på $n = 2$ fra før. Ved romtemperatur er nesten alle på $n = 1$, og derfra trengs minst 10,2 eV, som er ultrafiolett. I en varm stjerne er noen alt på $n = 2$." }
  ], oppg: [
    { grad: 2, sp: "En laserpeker sender ut 1,0 mW rødt lys på 650 nm.\na) Hvor stor energi har ett foton, i joule og i eV?\nb) Hvor mange fotoner sender den ut i sekundet?", svar: "a) $3{,}06 \\cdot 10^{-19}$ J, eller 1,9 eV\nb) $\\frac{1{,}0 \\cdot 10^{-3}}{3{,}06 \\cdot 10^{-19}} = 3{,}3 \\cdot 10^{15}$" },
    { grad: 3, sp: "Regn ut bølgelengden når elektronet i hydrogen hopper:\na) fra $n = 4$ til $n = 2$\nb) fra $n = 2$ til $n = 1$\n\nHvilken av dem kan du se?", svar: "a) $\\Delta E = 4{,}09 \\cdot 10^{-19}$ J\n$\\lambda = 487$ nm, blågrønt\nb) $\\Delta E = 1{,}64 \\cdot 10^{-18}$ J\n$\\lambda = 122$ nm, ultrafiolett\nBare a) er synlig." },
    { grad: 4, sp: "I kapittel 9 målte vi strålingen fra et hjul på 250 °C, med toppen på 5,5 µm. Kan et foton fra toppen løfte elektronet i hydrogen fra $n = 1$ til $n = 2$? Fra $n = 7$ til $n = 8$? Hjulet sender ut mange andre bølgelengder også. Endrer det svaret? Regn.", svar: "Fotonet har $\\frac{hc}{\\lambda} = 3{,}6 \\cdot 10^{-20}$ J.\nFra 1 til 2 trengs $1{,}64 \\cdot 10^{-18}$ J, 45 ganger så mye. Nei.\nFra 7 til 8: $B\\left(\\frac{1}{49} - \\frac{1}{64}\\right) = 1{,}0 \\cdot 10^{-20}$ J. Energien er stor nok, men den må passe *nøyaktig*, så heller ikke dette fotonet kan brukes.\nMen spranget svarer til 19 µm, og der sender hjulet også ut en del (se figuren i 9A). De fotonene passer. Fra 1 til 2 trengs 122 nm, og så korte bølger sender hjulet i praksis ikke ut." },
    { grad: 5, sp: "Du får spekteret fra en stjerne. Den har svake hydrogenlinjer, sterke linjer fra natrium og kalsium, og mest lys i det røde. En medelev sier: «Stjernen har lite hydrogen.» Vurder påstanden.", svar: "Mest lys i det røde betyr at overflaten er kald, rundt 3000–4000 K. Da er nesten alle hydrogenatomene på $n = 1$, og de synlige linjene, som krever $n = 2$, blir svake selv om det er mye hydrogen.\nStyrken på linjene avhenger altså både av *hvor mye* det er av stoffet og av temperaturen. Man må kjenne temperaturen før man kan si noe om mengden. Cecilia Payne viste dette i 1925, og fant at stjerner mest er hydrogen og helium." }
  ] },
  { navn: "Fusjon", ferd: ["fy1-fusjon"], antall: [1, 1, 1, 1, 1], inn: [
    `På 1800-tallet var sola et problem. Man visste hvor mye energi den sender ut, og hvor stor masse den har. Var den laget av kull, ville den vart i 5000 år. Samtidig fant geologene steiner som måtte være mange millioner år gamle. En av gruppene måtte ta feil, eller så fantes det en energikilde ingen kjente.

### Masse som mangler

Svaret er **fusjon**: Lette atomkjerner smelter sammen til tyngre. Veier vi kjernene før og etter, viser det seg at de er blitt litt lettere. Forskjellen heter **massesvinnet** $\\Delta m$, og Albert Einstein hadde i 1905 vist hva den er verdt:`,
    { regel: "$$E = \\Delta m \\cdot c^2$$\n\nMassen måles i **atommasseenheter**, $1\\text{ u} = 1{,}66 \\cdot 10^{-27}$ kg. I en kjernereaksjon er summen av **nukleontallene** (øverst) og summen av **ladningstallene** (nederst) den samme før og etter.", navn: "Energien i massesvinnet" },
    `$c^2$ er et enormt tall. Ett gram masse svarer til $9 \\cdot 10^{13}$ J, eller 25 millioner kWh. Det er strømmen til 1700 norske husstander i et år.`,
    { f: F.bilde("fusjon", { navn: true }), t: "Den reaksjonen som er lettest å få til på jorda: deuterium og tritium, to tunge utgaver av hydrogen." },
    { eks: "Regn ut energien som frigjøres når deuterium (2,01410 u) og tritium (3,01605 u) blir til helium-4 (4,00260 u) og et nøytron (1,00866 u).", navn: "Fra masse til energi", los: [
      "**Reaksjonen:** ${}^2_1\\text{H} + {}^3_1\\text{H} \\to {}^4_2\\text{He} + {}^1_0\\text{n}$. Øverst: $2 + 3 = 4 + 1$. Nederst: $1 + 1 = 2 + 0$.",
      "**Massesvinnet:** $\\Delta m = 5{,}03015\\text{ u} - 5{,}01126\\text{ u} = 0{,}01889\\text{ u}$",
      "**I kilogram:** $0{,}01889 \\cdot 1{,}66 \\cdot 10^{-27}\\text{ kg} = 3{,}136 \\cdot 10^{-29}\\text{ kg}$",
      "**Energien:** $E = 3{,}136 \\cdot 10^{-29} \\cdot (3{,}00 \\cdot 10^8)^2\\text{ J} = 2{,}82 \\cdot 10^{-12}\\text{ J}$, eller 17,6 MeV.",
      "**Rimelig?** Det er rundt ni millioner ganger så mye som fotonet i den røde hydrogenlinja. Kjernekrefter er i en annen liga enn kreftene på elektronene. Ta med alle desimalene i massene, for svaret ligger i den tredje og fjerde."] },
    `### Hvorfor må det være så varmt?

Kjernene er positive og frastøter hverandre kraftig. Først når de er rundt $10^{-15}$ m fra hverandre, tar den **sterke kjernekraften** over og trekker dem sammen. For å komme så nær må de ha enorm fart, altså høy temperatur. Midt i sola er det 15,7 millioner kelvin, og et proton har i snitt

$$\\frac{3}{2}kT = \\frac{3}{2} \\cdot 1{,}38 \\cdot 10^{-23} \\cdot 1{,}57 \\cdot 10^7\\text{ J} = 3{,}2 \\cdot 10^{-16}\\text{ J}$$

Det er likevel altfor lite til å komme helt inntil med ren fart. At det går, skyldes to ting: Noen få partikler er mye raskere enn snittet, og kvantemekanikken lar dem av og til slippe *gjennom* sperren. Et proton i sentrum av sola venter i gjennomsnitt flere milliarder år på å bli med i en reaksjon. Men det er mange av dem.`,
    { f: F.bilde("protonkjede", { navn: true }), t: "Protonkjeden i sola. Fire hydrogenkjerner blir til slutt én heliumkjerne." },
    `Regnet fra start til slutt mangler det 0,7 % av massen. Sola sender ut $3{,}83 \\cdot 10^{26}$ W, og det koster $\\frac{3{,}83 \\cdot 10^{26}}{(3{,}00 \\cdot 10^8)^2}\\text{ kg} = 4{,}3 \\cdot 10^9$ kg i sekundet. Over fire milliarder kilo, hvert sekund, og på 4,6 milliarder år har den likevel mistet bare 0,03 % av massen på denne måten.

### Bakken med en topp

Hvor lenge kan man holde på å smelte sammen kjerner? Figuren viser hvor mye energi det i snitt koster å rive løs hvert nukleon. Jo høyere en kjerne ligger, jo fastere er den bundet, og jo mer energi er alt gitt fra seg.`,
    { f: bindingskurve(), t: "Alt som beveger seg oppover på kurven, avgir energi. Derfor gir både fusjon av lette kjerner og *fisjon*, spalting av tunge kjerner, energi." },
    `Fra hydrogen til helium er det et voldsomt sprang. Etterpå flater det ut, og ved jern og nikkel er det *slutt*. Å smelte sammen kjerner som er tyngre enn det, koster energi. Legg merke til denne toppen. Den bestemmer hvordan store stjerner dør.

### På jorda

Fusjon gir mye energi av lite brensel, ingen CO₂ og lite langlivet avfall. Men gassen må være over 100 millioner grader, tett nok og innelukket lenge nok på en gang. I 2023 ga anlegget JET i England 69 MJ over noen sekunder, men brukte mer enn det på å varme. NIF i USA fikk i 2025 ut 8,6 MJ av 2,1 MJ laserlys, men laserne trekker flere hundre MJ fra strømnettet for hvert skudd. Det store anlegget ITER i Frankrike skal etter planen begynne med forsøk i 2034. Per 2026 finnes det ingen fusjonskraftverk som leverer strøm.`,
    { feil: "«I en fusjon blir atomene ødelagt, og massen forsvinner.»", rett: "Alle nukleonene er der etterpå. Det er bindingen mellom dem som er blitt sterkere, og den energien som er gitt fra seg, hadde masse. Massen følger med energien ut." },
    { visste: "Sola er elendig som ovn. Den gir bare 0,2 milliwatt per kilo. Du gir over 1 watt per kilo, 6000 ganger så mye. Når sola likevel er varm, er det fordi den er stor: Mye masse bak hver kvadratmeter overflate.", navn: "Kilo for kilo" },
    { tenk: "Fusjon i sola går saktere hvis kjernen utvider seg og kjølner. Hvorfor er det en god ting?", svar: "Det gjør sola stabil. Går det litt for fort, blir den varmere, utvider seg, kjølner, og farten synker. Det er en dempende tilbakekopling, som i 9D." }
  ], oppg: [
    { grad: 2, sp: "Hva er X i disse reaksjonene?\na) ${}^2_1\\text{H} + {}^2_1\\text{H} \\to {}^3_2\\text{He} + \\text{X}$\nb) ${}^{12}_6\\text{C} + {}^4_2\\text{He} \\to \\text{X}$", svar: "a) ${}^1_0\\text{n}$, et nøytron\nb) ${}^{16}_8\\text{O}$, oksygen-16" },
    { grad: 3, sp: "Fire hydrogenatomer (1,00783 u hver) blir til ett heliumatom (4,00260 u).\na) Hvor mange prosent av massen forsvinner?\nb) Hvor mange kilo hydrogen må sola bruke hvert sekund for å gi $3{,}83 \\cdot 10^{26}$ W?", svar: "a) $\\frac{0{,}02872}{4{,}03132} = 0{,}71$ %\nb) $\\frac{4{,}3 \\cdot 10^9}{0{,}0071} = 6{,}0 \\cdot 10^{11}$ kg" },
    { grad: 4, sp: "Et framtidig fusjonskraftverk skal gi 1000 MW elektrisk effekt med 35 % virkningsgrad. Hvert kilo D–T-brensel gir $3{,}4 \\cdot 10^{14}$ J.\na) Hvor mange kilo brensel trengs i døgnet?\nb) Et kullkraftverk med samme virkningsgrad bruker kull med 30 MJ/kg. Hvor mange av malmtogene våre, med 6800 tonn last, måtte komme hver dag?", svar: "a) $\\frac{1000}{0{,}35} = 2860$ MW\n$\\frac{2{,}86 \\cdot 10^9 \\cdot 86\\,400}{3{,}4 \\cdot 10^{14}} = 0{,}73$ kg\nb) $8{,}2 \\cdot 10^6$ kg, altså 8200 tonn eller vel ett tog" },
    { grad: 5, sp: "«Fusjonskraft er alltid tretti år unna, så det er bortkastet å forske på det.» Drøft. Hva kan fysikken si om det, og hva kan den ikke si?", svar: "Fysikken kan si at reaksjonen virker, hvor mye energi den gir, og hvilke krav som må oppfylles til temperatur, tetthet og tid. Resultatene er blitt mye bedre på femti år, men avstanden til et kraftverk er fortsatt stor: Hele anlegget må gi mer enn det bruker, døgnet rundt.\nDen kan ikke si når det lykkes, hva det vil koste, eller om pengene burde vært brukt på noe som virker i dag. Det siste er et verdivalg." }
  ] },
  { navn: "Stjerner og grunnstoffer", ferd: ["fy1-stjerner"], antall: [1, 0, 1, 1, 1], inn: [
    `Veier du 70 kg, er omtrent 7 kg av deg hydrogen. De protonene er 13,8 milliarder år gamle, fra **big bang**. I de første minuttene var hele universet så varmt at en del av dem ble til helium, og ørlite til litium. Så ble det for kaldt. Resten av deg er laget senere, og et annet sted.

### En stjerne er en balanse

En sky av gass trekkes sammen av sin egen tyngde. Den blir tettere og varmere, til fusjonen starter i midten.`,
    { f: stjernebalanse(), t: "I balanse holder trykket fra den varme gassen tyngden i sjakk. Det kan vare i millioner eller milliarder av år." },
    `Sola har stått slik i 4,6 milliarder år og har nok til omtrent fem milliarder til. Hva som skjer etterpå, avgjøres av **massen**.

**Som sola:** Når hydrogenet i kjernen er brukt opp, svulmer stjernen til en rød kjempe. Den lager karbon og oksygen av helium. Så blåses de ytre lagene bort, og igjen ligger en **hvit dverg**, på størrelse med jorda.

**De tunge:** Der blir det varmt nok til å gå videre. Karbon blir til neon og magnesium, oksygen til silisium, og for hvert trinn går det fortere. Det siste trinnet varer noen dager. Så er kjernen kommet til toppen på kurven i 10C. Fusjon gir ikke mer energi, trykket svikter, og kjernen faller sammen på under et sekund. De ytre lagene slynges ut i en **supernova**, og alt stjernen har laget, blandes med gass som en dag blir til nye stjerner og planeter. Igjen blir en *nøytronstjerne* eller et *sort hull*.`,
    { f: F.bilde("stjerneliv", { navn: true }), t: "Øverst: stjerner som sola. Nederst: stjerner som er mer enn rundt åtte ganger så tunge." },
    `Tunge stjerner lever kort. De har mer brensel, men sløser med det. En stjerne på 10 solmasser lyser tusenvis av ganger sterkere enn sola og varer i noen titalls millioner år.

### Forbi toppen

Hvordan finnes det da gull? Ikke ved fusjon, men ved at kjerner fanger **nøytroner**. De har ingen ladning og blir ikke frastøtt. Inne i kjernen kan et nøytron bli til et proton, og da er det blitt et nytt grunnstoff. I røde kjemper skjer det langsomt. Det finnes også steder der det skjer på sekunder.

17. august 2017 registrerte tre detektorer gravitasjonsbølger fra to nøytronstjerner som kolliderte, rundt 130 millioner lysår unna. Under to sekunder senere kom et glimt av gammastråling, og utover dagen fant teleskoper over hele verden et nytt lyspunkt i galaksen NGC 4993. Spekteret viste spor av tunge grunnstoffer. Hvor stor del av gullet på jorda som kommer fra slike kollisjoner, og hvor mye som kommer fra sjeldne typer supernovaer, er fortsatt ikke avgjort.`,
    { tab: [["Grunnstoff", "Laget i"], ["hydrogen, det meste av heliumet", "big bang"], ["karbon og nitrogen", "mest stjerner som sola og litt tyngre"], ["oksygen, magnesium, silisium", "tunge stjerner, spredt av supernovaer"], ["gull, platina, uran", "raske nøytronfangster, blant annet når nøytronstjerner kolliderer"], ["jern", "?"]], t: "Én rute står åpen med vilje. Du har nok fysikk til å begynne på den. Kapittel 11 fyller den ut." },
    `### Stjernene på ett kart

Astronomene sorterer stjernene i et **HR-diagram**, etter Ejnar Hertzsprung og Henry Norris Russell. Temperaturen får vi fra fargen (Wien), og den utstrålte effekten $L$, *luminositeten*, fra lyset vi mottar og avstanden: $L = E \\cdot 4\\pi r^2$.`,
    { f: F.bilde("hrdiagram", { navn: true }), t: "Merk at temperaturen øker mot venstre, og at begge aksene går i ganger, ikke i pluss." },
    `Ni av ti stjerner ligger på *hovedserien*, der de bruker hydrogen. Når de forlater den, flytter de seg til høyre og opp. Diagrammet viser altså ikke bare ulike stjerner, men også ulike aldre. Og plasseringen forteller hvor *store* de er, for en kule med radius $R$ sender ut $L = 4\\pi R^2 \\cdot \\sigma T^4$. Deler vi på det samme for sola, faller konstantene bort:

$$\\frac{L}{L_{\\text{sol}}} = \\left(\\frac{R}{R_{\\text{sol}}}\\right)^2 \\cdot \\left(\\frac{T}{T_{\\text{sol}}}\\right)^4$$`,
    { eks: "Betelgeuse i stjernebildet Orion har temperaturen 3600 K og sender ut omtrent 87 000 ganger så mye som sola. Hvor stor er den?", navn: "En stjerne på størrelse med en bane", los: [
      "**Løs for radien:** $\\frac{R}{R_{\\text{sol}}} = \\sqrt{\\frac{L}{L_{\\text{sol}}}} \\cdot \\left(\\frac{T_{\\text{sol}}}{T}\\right)^2$, altså $\\sqrt{87\\,000} \\cdot \\left(\\frac{5780}{3600}\\right)^2 = 760$ ganger radien til sola",
      "**I meter:** $760 \\cdot 6{,}96 \\cdot 10^8\\text{ m} = 5{,}3 \\cdot 10^{11}\\text{ m}$, som er 3,5 ganger avstanden fra jorda til sola.",
      "**Rimelig?** Stod den der sola står, ville den slukt Mars. Det er stort, men en rød stjerne som lyser så sterkt, *må* være enorm, for hver kvadratmeter gir lite. Avstanden til Betelgeuse er usikker, så effekten er det også. Andre målinger gir 600–900 solradier."] },
    { feil: "«En rød stjerne er varm, og en blå er kald.»", rett: "Motsatt av fargene på kranen. Kort bølgelengde betyr høy temperatur: Blå stjerner har over 10 000 K, røde rundt 3000–4000 K." },
    { tenk: "Astronomene sier at vi ser stjernene slik de *var*. Lyset fra kollisjonen i 2017 hadde vært underveis i 130 millioner år. Hva fantes på jorda da det begynte?", svar: "Dinosaurer. Det var i kritt, lenge før de døde ut for 66 millioner år siden." }
  ], oppg: [
    { grad: 2, sp: "Sett i riktig rekkefølge for en stjerne på 20 solmasser: supernova, gassky, rød superkjempe, nøytronstjerne eller sort hull, hovedserien.", svar: "Gassky, hovedserien, rød superkjempe, supernova, nøytronstjerne eller sort hull" },
    { grad: 3, sp: "Den hvite dvergen Sirius B har temperaturen 25 000 K og sender ut 0,024 ganger så mye som sola.\na) Hvor stor er radien? (Sola: $6{,}96 \\cdot 10^8$ m.)\nb) Den har omtrent like stor masse som sola. Sammenlign med jorda, som har radius 6370 km.", svar: "a) $\\sqrt{0{,}024} \\cdot \\left(\\frac{5780}{25\\,000}\\right)^2 = 0{,}0083$\n$R = 5{,}8 \\cdot 10^6$ m\nb) Litt mindre enn jorda, men med massen til en hel stjerne. En teskje av den veier flere tonn." },
    { grad: 4, sp: "To stjerner har samme farge, men den ene sender ut 10 000 ganger så mye som den andre.\na) Hvor mange ganger så stor radius har den?\nb) Hvor ligger de i HR-diagrammet i forhold til hverandre?\nc) Kan spekteret alene avgjøre hvem som er hvem?", svar: "a) Samme $T$ gir $\\sqrt{10\\,000} = 100$ ganger.\nb) Rett over hverandre.\nc) Ikke toppen av strålingen, for den er lik. Man trenger avstanden. (I virkeligheten hjelper linjene: De er smalere i kjemper, der gassen er tynn.)" },
    { grad: 5, sp: "«Vi er stjernestøv.» Hvor riktig er det? Bruk massene i kroppen (oksygen 65 %, karbon 18 %, hydrogen 10 %, nitrogen 3 %) og svar både etter masse og etter antall atomer.", svar: "Etter masse: Alt unntatt hydrogenet, rundt 90 %, er laget i stjerner.\nEtter antall: Hydrogen er lett. I 100 g kropp er det 10 mol H, $\\frac{65}{16} = 4{,}1$ mol O, 1,5 mol C og 0,2 mol N. Da er 10 av 16, altså litt over 60 %, av atomene fra big bang.\nPåstanden er riktig etter masse og litt overdrevet etter antall." }
  ] },
  { navn: "Test deg selv", km: "KM5127 KM5128 KM5130 KM5136", inn: [
    `Fysikken i dette kapitlet er ny, men regningen er den gamle: Energien er bevart, og noe går ut når noe annet blir mindre. Det vanskeligste er å holde styr på enhetene.

### Hvilken formel?`,
    { tab: [["Du vet", "Du får"], ["bølgelengden til lyset", "$E = \\frac{hc}{\\lambda}$"], ["to nivåer i hydrogen", "$\\Delta E = B\\left(\\frac{1}{n^2} - \\frac{1}{m^2}\\right)$"], ["massene før og etter", "$E = \\Delta m \\cdot c^2$"], ["temperatur og radius", "$L = 4\\pi R^2 \\sigma T^4$"], ["fargen til en stjerne", "$T = \\frac{a}{\\lambda_{\\text{topp}}}$"]], t: "I den andre linja er n det laveste nivået. Fire av fem gir en energi eller en effekt." },
    `### Vanlige feller

- **Bølgelengde i nanometer.** Sett inn meter. $656\\text{ nm} = 656 \\cdot 10^{-9}$ m.
- **eV og joule i samme regnestykke.** Velg én av dem, og hold på den.
- **Avrundede masser.** Massesvinnet ligger langt bak komma. Behold alle desimalene til du har trukket fra.
- **Motsatt vei i HR-diagrammet.** Varmt er til venstre.
- **Spekter og temperatur.** *Hvor* linjene ligger, sier hva gassen er laget av. *Toppen* av det sammenhengende spekteret sier hvor varmt det er.
- **Fusjon eller fisjon.** Fusjon smelter sammen, fisjon spalter. Begge gir energi bare når de går mot toppen av kurven.`,
    { eks: "Hvor lenge kan sola vare? Massen er $1{,}99 \\cdot 10^{30}$ kg, og 71 % av den var hydrogen da sola ble dannet. Regn med at omtrent en tidel av hydrogenet er i kjernen, der det er varmt nok, og at 0,71 % av massen som smelter sammen, blir til energi. Effekten er $3{,}83 \\cdot 10^{26}$ W.", navn: "Fra masse til levetid", los: [
      "**Brenselet:** $0{,}71 \\cdot 0{,}10 \\cdot 1{,}99 \\cdot 10^{30}\\text{ kg} = 1{,}41 \\cdot 10^{29}\\text{ kg}$",
      "**Masse til energi:** $\\Delta m = 0{,}0071 \\cdot 1{,}41 \\cdot 10^{29}\\text{ kg} = 1{,}0 \\cdot 10^{27}\\text{ kg}$",
      "**Energi:** $E = 1{,}0 \\cdot 10^{27} \\cdot (3{,}00 \\cdot 10^8)^2\\text{ J} = 9{,}0 \\cdot 10^{43}\\text{ J}$",
      "**Tid:** $t = \\frac{E}{P} = \\frac{9{,}0 \\cdot 10^{43}}{3{,}83 \\cdot 10^{26}}\\text{ s} = 2{,}4 \\cdot 10^{17}\\text{ s}$, som er 7,5 milliarder år.",
      "**Rimelig?** Mer detaljerte modeller gir rundt ti milliarder. Vi gjettet på en tidel, og traff riktig størrelsesorden. Sammenlign med kullet: 5000 år. Det er slik fysikken avgjorde striden med geologene."] },
    `Samme regning viser hvorfor tunge stjerner lever kort. Tiden er brensel delt på forbruk. En stjerne på 10 solmasser har ti ganger så mye brensel, men sender ut rundt 5000 ganger så mye energi. Da varer den $\\frac{10}{5000}$ av levetiden til sola, altså 20 millioner år. Den er født, har levd og er død på en brøkdel av den tida det har vært dyr på land.

Legg merke til hva vi trengte: en masse, en effekt og én prosentsats fra laboratoriet. Ingen må vente og se på. En astronom får aldri se en stjerne bli gammel, men ser mange stjerner i ulike aldre på en gang, og fysikken setter dem i rekkefølge. Slik kunne en besøkende fra et annet sted forstått et menneskeliv på fem minutter, bare ved å se seg rundt på en jernbanestasjon.

### To svar på samme spørsmål

*«Hvordan kan vi vite hva sola er laget av, når ingen har vært der?»*`,
    { les: "Middels svar", tekst: "Forskerne ser på spekteret til sola. Der er det mørke linjer, og hvert grunnstoff har sine egne linjer. Derfor kan de se at det er hydrogen og helium i sola." },
    { les: "Godt svar", tekst: "Elektronene i et atom kan bare ha bestemte energier. Når lys med alle farger går ut gjennom de ytre gasslagene i sola, tar atomene der opp akkurat de fotonene som passer til et sprang mellom to nivåer. De fargene blir svakere i det vi mottar. Nivåene er forskjellige i hvert grunnstoff, så mønsteret av linjer er som et fingeravtrykk. Vi måler de samme linjene fra gasser i laboratoriet og sammenligner. Linja på 656 nm passer for eksempel med spranget mellom nivå 2 og 3 i hydrogen. Dette sier hva *overflaten* er laget av. For det indre trenger vi andre bevis, som nøytrinoene fra fusjonen, og de er også målt." },
    "Middelssvaret er riktig, men sier ikke *hvorfor* linjene er der. Det gode svaret går hele veien fra energinivå til linje, gir et eksempel med tall og sier hva metoden ikke kan.",
    { les: "Togets regnskap, etter kapittel 10", tekst: `**Løst:** Vi kan lese av hva noe er laget av, på hvilken som helst avstand, så lenge det kommer lys derfra.

**Sikkert:** Grunnstoffer er ikke evige. De blir til, hvert av dem på sitt sted. Fusjon gir energi bare til toppen av kurven.

**Åpent:** Det andre spørsmålet fra kapittel 1. Nå har du det du trenger for å svare selv. Gjør et forsøk før du går videre: Hvorfor finnes det så *mye* av akkurat dette metallet, og hvordan slapp det ut fra stedet der det ble laget?` }
  ], oppg: [
    { grad: 2, sp: "Et foton har energien 2,1 eV.\na) Regn om til joule.\nb) Finn bølgelengden. Hvilken farge er det?", svar: "a) $2{,}1 \\cdot 1{,}60 \\cdot 10^{-19} = 3{,}4 \\cdot 10^{-19}$ J\nb) $\\lambda = 590$ nm, gult" },
    { grad: 3, sp: "I sola smelter to helium-3 (3,01603 u) sammen til helium-4 (4,00260 u) og to hydrogen-1 (1,00783 u hver).\na) Skriv reaksjonen, og kontroller at tallene går opp.\nb) Regn ut energien i joule og MeV.", svar: "a) $2\\,{}^3_2\\text{He} \\to {}^4_2\\text{He} + 2\\,{}^1_1\\text{H}$\nØverst: $6 = 4 + 2$\nNederst: $4 = 2 + 2$\nb) $\\Delta m = 0{,}01380$ u\n$E = 2{,}06 \\cdot 10^{-12}$ J $= 12{,}9$ MeV" },
    { grad: 4, sp: "Proxima Centauri er 2990 K og sender ut 0,0016 ganger så mye som sola. Den har 0,12 solmasser.\na) Finn radien i forhold til sola.\nb) Anslå levetiden etter metoden i eksempelet. Små stjerner rører om, så regn med at *alt* hydrogenet kan brukes.", svar: "a) $\\sqrt{0{,}0016} \\cdot \\left(\\frac{5780}{2990}\\right)^2 = 0{,}15$\nb) Brenselet er $0{,}12 \\cdot 10 = 1{,}2$ ganger så stort som det sola kan bruke.\n$\\frac{1{,}2}{0{,}0016} \\cdot 7{,}5$ milliarder år\n$= 5{,}6 \\cdot 10^{12}$ år. Det er 400 ganger universets alder." },
    { grad: 5, sp: "Du skal forklare en tiendeklassing hvordan vi vet at atomet har en kjerne, uten å bruke ordet «Rutherford» og uten formler. Skriv 8–10 setninger. Strek så under hver setning som er en *observasjon*, og hver som er en *tolkning*.", svar: "Et godt svar skiller dem tydelig.\nObservasjon: De fleste partiklene gikk rett gjennom. Noen få kom tilbake.\nTolkning: Atomet er mest tomrom. Det finnes noe lite og tungt. Det er positivt, siden det dytter vekk noe positivt.\nEt sterkt svar har også et bilde, for eksempel kuler som skytes inn i en høysekk der det ligger noen få steiner, og sier hva bildet *ikke* viser." }
  ] }
  ],
  sam: ["En atommodell støttes av det den forutsier, og utfordres av det den ikke kan forklare.", "Gullfolien viste kjernen. Linjespektrene viste energinivåene. Elektronbølgene ga elektronskyen.", "Fotonet: $E = \\frac{hc}{\\lambda}$. Hydrogen: $E_n = -\\frac{B}{n^2}$.", "Et sprang ned sender ut et foton. Et sprang opp krever et foton som passer nøyaktig.", "Fusjon av lette kjerner gir energi: $E = \\Delta m \\cdot c^2$. Det stopper ved toppen av bindingskurven.", "Big bang laget hydrogen og helium. Stjerner laget det meste av resten, og de tyngste grunnstoffene krever nøytroner.", "$L = 4\\pi R^2 \\sigma T^4$ gir størrelsen på stjerner."],
  samf: samfig10() }
]];
}
