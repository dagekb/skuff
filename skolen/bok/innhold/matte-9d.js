/* Matte 9, kapittel 4: Overflate og volum. Tegnesakene og tallene i rammen står i matte-9.js. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, NM, kart, kompass, stiplet, ROM, rom, boks, prikker, tregren, venn, akse, kurve, bilag, dobbel, maskin, kode, ark, tabell, stolper, O, abc, svar } = BOKER["matte-9"].hj;
// Terning med linjer fra midten til hjørnene: seks pyramider
const SEKS = () => { const s = 150, dx = 63, dy = 45, x = 8, y = 53, h = [[x, y], [x + s, y], [x + s, y + s], [x, y + s]], b = h.map(([a, c]) => [a + dx, c - dy]), M = [x + (s + dx) / 2, y + (s - dy) / 2], m = p => p.map(n1).join(" "); return svg(s + dx + 16, s + dy + 16, P(`M${m(h[3])}L${m(h[2])}L${m(b[2])}L${m(b[3])}z`, "gul", { o: .5, w: 1.4 }) + P(`M${m(h[3])}L${m(h[2])}L${m(M)}z`, "gul", { o: .5, w: 1.6 }) + P(`M${m(h[2])}L${m(b[2])}L${m(M)}z`, "gul", { o: .3, w: 1.6 }) + [...h, ...b].map(q => stiplet(`M${m(q)}L${m(M)}`, "bla")).join("") + P(`M${h.map(m).join("L")}z`, "none", { w: 2.2 }) + P(`M${m(h[0])}L${m(b[0])}L${m(b[1])}L${m(h[1])}M${m(b[1])}L${m(b[2])}L${m(h[2])}`, "none", { w: 2.2 }) + stiplet(`M${m(b[0])}L${m(b[3])}L${m(b[2])}M${m(b[3])}L${m(h[3])}`) + C(...M.map(n1), 4, "ink"), "Terning med linjer fra midtpunktet til alle hjørnene. En av de seks pyramidene er fargelagt", 270); };
// Stabel med skiver, rett og skjev
const STABEL = skjev => { let u = ""; for (let i = 0; i < 12; i++) { const y = 128 - i * 9, x = 12 + (skjev ? 34 + 30 * Math.sin(i / 11 * Math.PI * 1.2 - .4) : 0); u += P(`M${n1(x)} ${y}h96l26 -18h-96z`, "bla", { o: .28, w: 1.2 }) + P(`M${n1(x)} ${y}h96v8h-96z`, "bla", { o: .5, w: 1.2 }) + P(`M${n1(x + 96)} ${y}l26 -18v8l-26 18z`, "bla", { o: .35, w: 1.2 }); } return svg(skjev ? 210 : 146, 146, u, skjev ? "Skjev stabel av tolv like skiver" : "Rett stabel av tolv like skiver", skjev ? 230 : 160); };
// Snittene i beviset for kula: halvkule, og sylinder med en kjegle fjernet. t: høyden der det skjæres, som del av radien
const KULEBEVIS = () => { const r = 92, t = .55, y0 = 128, x1 = 108, x2 = 326, y = y0 - r * t, hv = Math.sqrt(1 - t * t) * r; return svg(434, 172, P(`M${x1 - r} ${y0}a${r} ${r} 0 0 1 ${2 * r} 0z`, "lilla", { o: .22 }) + L(x1 - hv, y, x1 + hv, y, { f: "rod", b: 4 }) + L(x1, y0, x1, y, { f: "gronn", b: 2.4 }) + L(x1, y0, x1 + hv, y, { b: 2 }) + tx(x1 - 9, y0 - 18, "x", { f: "gronn", a: "end" }) + tx(x1 + hv / 2 + 12, y0 - 14, "r", {}) + P(`M${x2 - r} ${y0}v${-r}L${x2} ${y0}zM${x2 + r} ${y0}v${-r}L${x2} ${y0}z`, "oransje", { o: .3 }) + stiplet(`M${x2 - r} ${y0 - r}h${2 * r}`) + L(x2 - r, y, x2 - r * t, y, { f: "rod", b: 4 }) + L(x2 + r * t, y, x2 + r, y, { f: "rod", b: 4 }) + L(x2, y0, x2, y, { f: "gronn", b: 2.4 }) + stiplet(`M${n1(x2 - r * t)} ${n1(y)}H${n1(x2 + r * t)}`) + tx(x2 + 8, y0 - 24, "x", { f: "gronn", a: "start" }) + tx(x2 + r * t / 2, y - 7, "x", { f: "gronn" }) + F.tx(x1, 160, "halvkule", { s: 16 }) + F.tx(x2, 160, "sylinder uten kjegle", { s: 16 }), "Snitt gjennom en halvkule og gjennom en sylinder der en kjegle er tatt ut. Begge er skåret i høyden x", 540); };
// Utbrettet eske og sylinder i riktige forhold
const NETTESKE = (l, b, h, k = 20) => { const x = 8 + h * k, y = 8 + h * k; const q = (a, c, w, v, f, t) => R(a, c, w * k, v * k, f, { o: .3 }) + F.tx(a + w * k / 2, c + v * k / 2 + 6, t, { s: 15.5 }); return svg(2 * h * k + l * k + 16, 2 * h * k + 2 * b * k + 16, q(x, y, l, b, "bla", "bunn") + q(x, 8, l, h, "gul", "side") + q(x, y + b * k, l, h, "gul", "side") + q(8, y, h, b, "gronn", "side") + q(x + l * k, y, h, b, "gronn", "side") + q(x, y + (b + h) * k, l, b, "bla", "topp"), "En eske brettet ut til seks rektangler", 360); };
const NETTSYL = (r, h, { k = 22 } = {}) => { const w = 2 * Math.PI * r * k, H = h * k, a = r * k, x = 8, y = 2 * a + 8; return svg(w + 62, H + 4 * a + 16, C(x + w / 2, a + 8, a, "turkis", { o: .3 }) + R(x, y, w, H, "turkis", { o: .16 }) + C(x + w / 2, y + H + a, a, "turkis", { o: .3 }) + L(x + w / 2, a + 8, x + w / 2 + a, a + 8, { f: "rod" }) + tx(x + w / 2 + a / 2, a + 2, "r", { f: "rod", s: 17 }) + maal(x + 3, y + 22, x + w - 3, y + 22, "2πr", { s: 18, dy: 20 }) + tx(x + w + 10, y + H / 2 + 6, "h", { f: "gronn", s: 18, a: "start" }), "En sylinder brettet ut: to sirkler og et rektangel som er like langt som omkretsen av sirkelen", 380); };
// Kjegle klippet opp: sektor med radius s og buelengde 2πr
const SEKT = (r, s, { k = 26 } = {}) => { const v = 2 * Math.PI * r / s, a = s * k, cx = a + 16, cy = 14, p = w => `${n1(cx + a * Math.sin(w))} ${n1(cy + a * Math.cos(w))}`, u = -v / 2, H = cy + a + 34; return svg(2 * a + 32, H + (v > Math.PI ? a * .1 + 60 : 0), `<g transform="translate(0 ${v > Math.PI ? n1(-a * Math.cos(v / 2)) : 0})">` + P(`M${cx} ${cy}L${p(u)}A${a} ${a} 0 ${v > Math.PI ? 1 : 0} 0 ${p(-u)}z`, "oransje", { o: .26 }) + tx(cx + a / 2 * Math.sin(-u) + 14, cy + a / 2 * Math.cos(-u) - 6, "s", { f: "bla", s: 18 }) + tx(cx, cy + a + 22, "buen er 2πr", { f: "rod", s: 16.5 }) + "</g>", "Kjeglen klippet opp og brettet ut til en sektor", 330); };
const SEKTBIT = (n = 12) => { const a = 96, w = 24, x0 = 10; let u = ""; for (let i = 0; i < n; i++) { const x = x0 + i * w / 2 * 1, o = i % 2; u += P(o ? `M${n1(x + w / 2)} ${a + 8}L${n1(x)} 8q${w / 2} -4 ${w} 0z` : `M${n1(x + w / 2)} 8L${n1(x)} ${a + 8}q${w / 2} 4 ${w} 0z`, o ? "gul" : "oransje", { o: .45, w: 1.4 }); } const W = x0 + (n + 1) * w / 2; return svg(W + 34, a + 44, u + tx(x0 + n * w / 4, a + 34, "πr", { f: "rod", s: 18 }) + tx(W + 8, a / 2 + 12, "s", { f: "bla", s: 18, a: "start" }), "Sektoren delt i tynne biter som ligger annenhver vei, nesten som et parallellogram", 250); };
const TANK = () => { const k = 74, r = .6 * k, x = 24, y = 34, w = 3 * k; return svg(2 * x + 2 * r + w, y + 2 * r + 34, P(`M${x + r} ${y}h${w}a${r} ${r} 0 0 1 0 ${2 * r}h${-w}a${r} ${r} 0 0 1 0 ${-2 * r}z`, "bla", { o: .2, w: 2.4 }) + stiplet(`M${x + r} ${y}v${2 * r}M${x + r + w} ${y}v${2 * r}`) + maal(x, 18, x + 2 * r + w, 18, "4,2 m", { s: 16, dy: -5 }) + maal(x + r + w / 2, y + 3, x + r + w / 2, y + 2 * r - 3, "1,2 m", { s: 16 }) + tx(x + r + w / 4, y + r + 6, "?", { f: "rod", s: 20 }) + maal(x + r + 2, y + 2 * r + 16, x + r + w - 2, y + 2 * r + 16, "?", { s: 18, f: "rod", dy: 20 }), "Tank sett fra siden: en sylinder med en halvkule i hver ende", 380); };
BOKER["matte-9"].mer = [...(BOKER["matte-9"].mer || []), () => [
{ navn: "Overflate og volum", laer: [
    "Forklare hvorfor volumet av et prisme og en sylinder er grunnflate ganger høyde",
    "Forklare hvorfor det skal deles på tre i pyramider og kjegler, og hvor formelen for kula kommer fra",
    "Regne ut volum og overflate av alle de vanlige romfigurene",
    "Snu formlene for å finne en ukjent høyde eller radius",
    "Dele opp sammensatte figurer og velge riktig enhet"],
  inn: [
    { les: "Bilag 4: Målebrevet og et notat", av: "Tangnes Seilforening, 1959", tekst: D`«Terna». Seilnummer 17. Lengde i vannlinja 5,76 m. Største bredde 1,95 m. Fortrengning 1,4 m³. Kjøl av jern, 60 dm³. Utstyr: pøs på 8 liter.

      *Notat ved loggens linje kl. 12.10:* «Tjuetre pøser! Det er bortimot et badekar fullt. Var det så mye vann i en så liten båt, ville den gått til bunns. Dette har hun funnet på. K. S.»` },
    D`Hvor mye er tjuetre pøser? Og hvor dypt ville vannet stått i bunnen av båten? For å svare må vi regne ut volumet av noe som verken er en eske eller en sylinder. Vi begynner enkelt og bygger opp formlene én etter én. Ingen av dem skal du måtte tro på uten å ha sett hvorfor.`],
  del: [
/* ---------------------------------------------------------------- 4A */
  { navn: "Prisme og pyramide", ferd: ["m9-prisme"], antall: [0, 1, 0, 1, 0], inn: [
      D`Et **prisme** har samme form hele veien. Skjærer du det i skiver på tvers, blir alle skivene like. Volumet er derfor arealet av én skive, **grunnflata** $G$, ganget med hvor langt prismet er. Den lengden kaller vi høyden $h$, også når prismet ligger på siden.`,
      { rad: [{ f: rom([ROM.telt(3, 2, 6, { k: 24, t: ["b", "h", ""] })], { maks: 250 }), t: "Liggende prisme: Grunnflata er trekanten foran." }, { f: STABEL(false), t: "Tolv like skiver." }, { f: STABEL(true), t: "Skjøvet på skrå: like mye papir." }] },
      D`En stabel med ark viser noe nyttig. Skyver du den på skrå, endrer formen seg, men volumet er det samme, for det er de samme arkene. Slik er det alltid: *Har to figurer like store skiver i alle høyder, har de like stort volum.* Denne ideen kommer til å gi oss både kjeglen og kula.

      ### Hvorfor en tredjedel?
      En **pyramide** smalner av mot en topp. Ta en terning med side $s$, og trekk linjer fra midtpunktet til alle hjørnene. Terningen deles i seks like pyramider, én for hver sideflate.`,
      { f: SEKS(), t: "Hver av de seks pyramidene har en sideflate i terningen som grunnflate og toppen i midten." },
      D`Hver pyramide har volumet $\frac{s^3}{6}$. Grunnflata er $G=s^2$, og høyden er halve siden, $h=\frac{s}{2}$. Et prisme med samme grunnflate og høyde har volumet $G\cdot h=s^2\cdot \frac{s}{2}=\frac{s^3}{2}$. Pyramiden er nøyaktig en tredjedel av det.

      Gjelder det andre pyramider også? Ja. Gjør vi pyramiden dobbelt så høy, blir hver tynne skive dobbelt så tykk, og volumet dobles, akkurat som for prismet. Har grunnflata en annen form, men samme areal, er skivene like store i hver høyde. Forholdet er alltid en tredjedel.`,
      { regel: D`Prisme: $\;V=G\cdot h\qquad$ Pyramide: $\;V=\frac{G\cdot h}{3}$

        Høyden måles alltid vinkelrett på grunnflata.`, navn: "Volum av prisme og pyramide" },
      { eks: D`I bunnen av «Terna» samler vannet seg i en renne. Den ligner et liggende prisme, der trekanten har spissen ned. Ingen målte vannet den dagen, men si at vannflata var 60 cm bred, at vannet var 20 cm dypt på det dypeste, og at rennen var 3 m lang. Hvor mange pøser på 8 liter er det?`, f: rom([ROM.telt(6, 2, 15, { k: 17, t: ["60 cm", "20", "3 m"], ned: true, f: "turkis" })], { maks: 400, alt: "Vannet i bunnen av båten som et trekantet prisme" }), los: [
        D`Alle mål i desimeter: 6 dm, 2 dm og 30 dm. Da kommer svaret rett i liter, for 1 dm³ er 1 liter.`,
        D`Grunnflata er trekanten: $G=\frac{6\cdot 2}{2}=6$ dm².`,
        D`Volumet: $V=6\cdot 30=180$ dm³ = 180 liter.`,
        D`Antall pøser: $180:8=22,5$. Hun ville brukt 23.`] },
      { eks: D`Glasspyramiden ved museet Louvre i Paris har en kvadratisk grunnflate på omtrent 35,4 m x 35,4 m og er omtrent 21,6 m høy. Hvor stort er volumet?`, los: [
        D`$G=35,4^2\approx 1253$ m².`,
        D`$V=\frac{1253\cdot 21,6}{3}\approx 9020$ m³. En vanlig enebolig på 150 m² med 2,4 m takhøyde er 360 m³, så det er plass til omtrent 25 slike.`] },
      { feil: D`En pyramide er halvparten av et prisme, for en trekant er halvparten av et rektangel.`, rett: D`En trekant blir smalere i *én* retning. En pyramide blir smalere i *to* retninger på en gang og mister derfor mer. Den er en tredjedel.` }
    ], oppg: [
      O(1, D`Et telt er 1,8 m bredt, 1,2 m høyt og 2,5 m langt. Fronten er en trekant. Finn volumet.`, D`$\frac{1,8\cdot 1,2}{2}\cdot 2,5=2,7$ m³`),
      O(2, D`En pyramide har grunnflate 45 cm² og høyde 8 cm. Finn volumet. Hvor høy måtte et prisme med samme grunnflate vært for å ha det samme volumet?`, D`$\frac{45\cdot 8}{3}=120$ cm³. $120:45\approx 2,67$ cm, altså en tredjedel av høyden.`),
      O(3, D`En pyramide med kvadratisk grunnflate har volum 400 cm³ og høyde 12 cm. Hvor lang er siden i grunnflata?`, D`$G=\frac{3\cdot 400}{12}=100$ cm², så siden er 10 cm.`),
      O(3, D`Et basseng er 10 m langt og 4 m bredt. Bunnen skråner jevnt fra 1 m til 2 m dybde. Hvor mange liter rommer det? Tegn siden av bassenget først.`, D`Siden er et trapes: $\frac{(1+2)\cdot 10}{2}=15$ m². $V=15\cdot 4=60$ m³ = 60 000 liter.`),
      O(3, D`Tenk deg at vannet i «Terna» sto bare halvparten så dypt, og at vannflata da var halvparten så bred. Hvor mange pøser ville det vært?`, D`$\frac{3\cdot 1}{2}\cdot 30=45$ L, altså 6 pøser. En firedel av vannet, for både bredden og dybden er halvert.`),
      O(4, D`Et hustak har form som en pyramide med grunnflate 8 m x 8 m og høyde 3 m, og huset under er en eske med høyde 5 m. Hvor stort er hele volumet? Hvor høyt måtte et flatt hus med samme grunnflate vært for å romme like mye?`, D`$8\cdot 8\cdot 5+\frac{8\cdot 8\cdot 3}{3}=320+64=384$ m³. $384:64=6$ m.`),
      O(4, D`En terning med side 6 cm deles i tre like, skjeve pyramider, som alle har toppen i det samme hjørnet. Hvor stort volum har hver? Hvordan passer det med formelen?`, D`$216:3=72$ cm³. Hver har en sideflate som grunnflate ($36$ cm²) og høyde 6 cm: $\frac{36\cdot 6}{3}=72$. Formelen gjelder også når toppen ligger rett over et hjørne.`),
      O(5, D`En sjokolade er formet som et prisme der grunnflata er en likesidet trekant med side 3,5 cm. Den er 20 cm lang. Produsenten lager en ny utgave med samme trekant og samme lengde, men med tre hakk på 1,5 cm. Regn ut hvor mange prosent sjokolade som er borte, og diskuter om det er greit at prisen er den samme.`, D`Hakkene er $3\cdot 1,5=4,5$ cm av 20 cm: 22,5 % er borte. Du trenger ikke arealet av trekanten, for den er den samme. Om det er greit, kan diskuteres: Vekten står på pakken, men formen og størrelsen på esken kan gi inntrykk av at ingenting er endret.`)
    ] },
/* ---------------------------------------------------------------- 4B */
  { navn: "Sylinder, kjegle og kule", ferd: ["m9-volum"], antall: [1, 1, 0, 0, 0], inn: [
      D`En **sylinder** er en stabel med like sirkler. Hver sirkel har arealet $\pi r^2$, så volumet er $\pi r^2h$. En **kjegle** forholder seg til sylinderen slik en pyramide forholder seg til prismet. Hvorfor? Ta en pyramide med like stor grunnflate og like stor høyde som kjeglen. Halvveis opp er begge krympet til halv bredde, og skivene er like store. Slik er det i alle høyder. Etter ideen med skivene har de samme volum: en tredjedel.`,
      { f: rom([ROM.sylinder(3, 5, { k: 18, t: ["r", "h"] }), ROM.kjegle(3, 5, { k: 18, t: ["r", "h"] }), ROM.kule(3, { k: 18, t: ["r"] })], { navn: ["sylinder", "kjegle", "kule"], maks: 480, alt: "Sylinder, kjegle og kule med samme radius" }) },
      D`### Kula
      Kula er vanskeligst, og løsningen er noe av det fineste i hele geometrien. Arkimedes fant den for over 2200 år siden. Se på en halvkule med radius $r$. Ved siden av setter vi en sylinder med samme radius og høyde $r$, og tar ut en kjegle med spissen ned.`,
      { f: KULEBEVIS(), t: "Begge figurene er skåret over i høyden x. De røde strekene viser snittflatene fra siden." },
      D`Skjær begge i høyden $x$. I halvkula er snittet en sirkel. Radien og $x$ er kateter i en trekant med hypotenus $r$, så Pytagoras sier at kvadratet av radien er $r^2-x^2$. Arealet er $\pi(r^2-x^2)$.

      I den andre figuren er snittet en ring: hele sirkelen $\pi r^2$ minus hullet. Kjeglen er like høy som den er bred, så hullet har radius $x$ og areal $\pi x^2$. Ringen er $\pi r^2-\pi x^2$. Det er *det samme*. Skivene er like store i alle høyder, og da er volumene like:

      $$\text{halvkule}=\text{sylinder}-\text{kjegle}=\pi r^2\cdot r-\frac{\pi r^2\cdot r}{3}=\frac{2}{3}\pi r^3$$

      Hele kula er to slike.`,
      { regel: D`Sylinder: $V=\pi r^2h\qquad$ Kjegle: $V=\frac{\pi r^2h}{3}\qquad$ Kule: $V=\frac{4}{3}\pi r^3$`, navn: "Runde figurer" },
      { eks: D`Stemmer det at pøsen i «Terna» tar 8 liter, når den er en sylinder med diameter 22 cm og høyde 21 cm?`, los: [
        D`Radien er halve diameteren: 11 cm.`,
        D`$V=\pi\cdot 11^2\cdot 21=\pi\cdot 2541\approx 7980$ cm³.`,
        D`1 liter er 1000 cm³, så det er omtrent 8,0 liter. Det stemmer.`] },
      { eks: D`Du legger en kule med is på toppen av et kjeks formet som en kjegle. Kula har radius 3 cm. Kjekset har radius 3 cm og er 12 cm dypt. Isen smelter. Renner det over? (Vi regner med at isen har samme volum når den er smeltet.)`, los: [
        D`Kula: $\frac{4}{3}\pi\cdot 3^3=36\pi\approx 113$ cm³.`,
        D`Kjekset: $\frac{\pi\cdot 3^2\cdot 12}{3}=36\pi\approx 113$ cm³.`,
        D`Nøyaktig like mye. La $\pi$ stå til slutt, så ser du det uten avrunding. I virkeligheten er det luft i isen, så det blir god plass.`] },
      { feil: D`Diameteren i en kule er 10 cm, så volumet er $\frac{4}{3}\pi\cdot 10^3\approx 4189$ cm³.`, rett: D`Formelen bruker *radien*, 5 cm: $\frac{4}{3}\pi\cdot 5^3\approx 524$ cm³. Svaret med diameteren ble åtte ganger for stort. En kule på 10 cm må dessuten få plass i en terning på 1000 cm³, så 4189 er umulig.` },
      { tenk: D`En kule får akkurat plass i en sylinder. Hvor stor del av sylinderen fyller den?`, svar: D`Sylinderen har radius $r$ og høyde $2r$, altså volum $2\pi r^3$. Kula er $\frac{4}{3}\pi r^3$, og det er $\frac{2}{3}$. Arkimedes var så fornøyd med dette at han ville ha figuren på gravsteinen sin.` }
    ], oppg: [
      O(1, D`Finn volumet av en sylinder med radius 4 cm og høyde 10 cm, og av en kjegle med samme mål.`, D`$160\pi\approx 503$ cm³ og $\frac{160\pi}{3}\approx 168$ cm³.`),
      O(1, D`En kule har radius 6 cm. Finn volumet.`, D`$288\pi\approx 905$ cm³`),
      O(2, D`En hermetikkboks har diameter 8 cm og høyde 11 cm. Hvor mange desiliter rommer den?`, D`$\pi\cdot 16\cdot 11\approx 553$ cm³, altså omtrent 5,5 dL.`),
      O(2, D`Sand faller fra et transportbånd og legger seg som en kjegle med radius 3 m og høyde 2 m. Sanden veier 1,6 tonn per kubikkmeter. Hvor tung er haugen?`, D`$\frac{\pi\cdot 9\cdot 2}{3}\approx 18,8$ m³, og $18,8\cdot 1,6\approx 30$ tonn.`),
      O(3, D`Et glass er en sylinder med diameter 6 cm. Du heller i 2 dL. Hvor høyt står vannet?`, D`2 dL er 200 cm³. $h=\frac{200}{\pi\cdot 9}\approx 7,1$ cm.`),
      O(3, D`En fortøyningsbøye er en kule med diameter 40 cm. Den er av plast og veier 3 kg. Hvor mange kilo sjøvann skyver den unna når den er helt under vann? Omtrent hvor mye kan den da bære? (Sjøvann: 1,03 kg per liter.)`, D`$\frac{4}{3}\pi\cdot 2^3\approx 33,5$ dm³. Det er $33,5\cdot 1,03\approx 34,5$ kg sjøvann. Den bærer omtrent $34,5-3\approx 31$ kg før den går under.`),
      O(4, D`Tre tennisballer ligger akkurat i et sylinderformet rør. Radien i hver ball er 3,3 cm. Hvor stor del av røret er luft? Trenger du radien for å svare?`, D`Røret er $\pi r^2\cdot 6r=6\pi r^3$, og ballene er $3\cdot \frac{4}{3}\pi r^3=4\pi r^3$. Lufta er $\frac{2}{6}=\frac{1}{3}$. Radien forkortes bort.`),
      O(4, D`Et kremmerhus er 12 cm høyt og fylles med saft til halv høyde. Hvor stor del av kremmerhuset er fylt? Tegn, og bruk formlikhet.`, D`Den fylte delen er en formlik kjegle med halv radius og halv høyde. $\frac{1}{2}\cdot \frac{1}{2}\cdot \frac{1}{2}=\frac{1}{8}$, altså 12,5 %.`),
      O(5, D`Du skal lage et mål på nøyaktig 1 liter. Finn mål for en sylinder, en kjegle og en kule som alle rommer 1 liter. Hvilken av dem ville du laget på et verksted, og hvilken av dem er vanskeligst å fylle nøyaktig? Begrunn.`, D`For eksempel: sylinder med radius 5 cm og høyde $\frac{1000}{25\pi}\approx 12,7$ cm, kjegle med radius 6 cm og høyde $\frac{3000}{36\pi}\approx 26,5$ cm, kule med radius omtrent 6,2 cm ($\frac{4}{3}\pi\cdot 6,2^3\approx 998$). Vide åpninger gir størst feil, for en millimeter for mye er da mye vann. Kjeglen med spissen ned er videst på toppen.`)
    ] },
/* ---------------------------------------------------------------- 4C */
  { navn: "Overflate av prisme og sylinder", ferd: ["m9-overflate"], antall: [1, 1, 1, 0, 0], inn: [
      D`Volumet sier hvor mye noe rommer. **Overflaten** sier hvor mye som trengs for å dekke det utvendig: maling, papp, stoff, isolasjon. Det er et areal, så enheten er cm² eller m².

      Det sikreste er å brette ut figuren i tankene og regne ut flatene én for én.`,
      { rad: [{ f: NETTESKE(5, 3, 2, 20), t: "En eske har tre par like flater." }, { f: NETTSYL(1.1, 3.2, { k: 21 }), t: "En sylinder blir to sirkler og et rektangel." }] },
      D`Klipp opp en papprull på langs og brett den ut. Du får et rektangel. Høyden er høyden av rullen, og lengden er veien *rundt* sirkelen, altså omkretsen $2\pi r$. Derfor er sideflaten $2\pi r\cdot h$.`,
      { regel: D`Eske: $\;O=2lb+2lh+2bh$

        Sylinder: $\;O=2\pi r^2+2\pi rh$

        Tell bare de flatene som finnes. En kopp mangler lokk, og et rør mangler begge endene.`, navn: "Overflate" },
      { eks: D`En hermetikkboks har radius 3,5 cm og høyde 11 cm. Hvor mye metall går med? Hvor mye papir til etiketten, som går rundt hele siden og overlapper 1 cm?`, los: [
        D`To sirkler: $2\cdot \pi\cdot 3,5^2=24,5\pi\approx 77$ cm².`,
        D`Siden: $2\cdot \pi\cdot 3,5\cdot 11=77\pi\approx 242$ cm².`,
        D`Metallet er omtrent $77+242=319$ cm².`,
        D`Etiketten: lengden er $2\pi\cdot 3,5+1\approx 23$ cm. $23\cdot 11=253$ cm².`] },
      { eks: D`Et telt har trekantede ender med bredde 2 m og høyde 1,5 m, og er 3 m langt. Hvor mye duk trengs, uten bunn?`, f: rom([ROM.telt(2, 1.5, 3, { k: 62, t: ["2 m", "1,5 m", "3 m"] })], { maks: 330, alt: "Telt med trekantet front" }), los: [
        D`To ender: $2\cdot \frac{2\cdot 1,5}{2}=3$ m².`,
        D`Taksidene er rektangler. Den ene siden er 3 m, den andre er skrå. Pytagoras gir $\sqrt{1^2+1,5^2}\approx 1,80$ m.`,
        D`To taksider: $2\cdot 3\cdot 1,80=10,8$ m². I alt omtrent 13,8 m², pluss sømmer.`] },
      { gjor: D`Ta en tom boks fra kjøkkenet. Finn diameteren ved å måle *omkretsen* med en tråd og dele på $\pi$. Regn ut hvor stor etiketten er. Riv den av, brett den ut og mål. Hvor mange prosent bommet du?`, navn: "Etiketten" },
      D`### Mer enn formelen sier
      I praksis trenger du nesten alltid mer enn overflaten. En eske har klaffer som skal limes, klær har sømmer, og når du skjærer sirkler ut av en plate, blir det biter til overs. Skal du skjære ut en sirkel av et kvadrat, blir $\frac{\pi}{4}\approx 79$ % av kvadratet brukt. Resten er svinn. Derfor legger man til noen prosent, og derfor er mange vanlige esker *ikke* laget for å bruke minst mulig papp. De skal også kunne stables, åpnes og bæres med én hånd.`,
      { feil: D`En eske med dobbelt så stort volum trenger dobbelt så mye papp.`, rett: D`Volum og overflate følger ikke hverandre. En terning med side 10 cm rommer 1 liter og har overflate 600 cm². En flat eske på 50 cm x 20 cm x 1 cm rommer også 1 liter, men har overflate 2140 cm². Formen betyr mye.` }
    ], oppg: [
      O(1, D`Finn overflaten av en eske på 4 cm x 5 cm x 10 cm.`, D`$2\cdot 20+2\cdot 40+2\cdot 50=220$ cm²`),
      O(2, D`En sylinder har radius 5 cm og høyde 8 cm. Finn overflaten med og uten lokk.`, D`Med lokk: $50\pi+80\pi=130\pi\approx 408$ cm². Uten: $105\pi\approx 330$ cm².`),
      O(2, D`Et rom er 4 m langt, 3 m bredt og 2,4 m høyt. Du skal male vegger og tak. Dør og vindu er 3,5 m² til sammen. En liter dekker 8 m², og du maler to strøk. Hvor mange liter trenger du?`, D`Vegger: $2\cdot (4+3)\cdot 2,4=33,6$ m². Tak: 12 m². Minus 3,5: 42,1 m². To strøk: 84,2 m². $84,2:8\approx 10,5$ liter.`),
      O(3, D`En terning har overflate 294 cm². Finn volumet.`, D`Hver side er $294:6=49$ cm², så kanten er 7 cm. $V=343$ cm³.`),
      O(3, D`Et A4-ark (21 cm x 29,7 cm) kan rulles til et rør på to måter. Hvilket rør rommer mest? Gjett først.`, D`Omkrets 29,7 og høyde 21: $r\approx 4,73$, og $V\approx 1474$ cm³. Omkrets 21 og høyde 29,7: $r\approx 3,34$, og $V\approx 1042$ cm³. Det lave og tykke rommer mest, enda arealet er det samme.`),
      O(4, D`En tank på 2000 liter skal enten være en eske med kvadratisk bunn på 1 m x 1 m, eller en sylinder med diameter 1,2 m. Hvilken trenger minst plate?`, D`Esken er 2 m høy: $O=2\cdot 1+4\cdot 2=10$ m². Sylinderen: $r=0,6$, $\;h=\frac{2}{0,36\pi}\approx 1,77$ m, $\;O=2\pi\cdot 0,36+2\pi\cdot 0,6\cdot 1,77\approx 2,26+6,67\approx 8,9$ m². Sylinderen.`),
      O(4, D`En kakepynter skal dekke en rund kake med diameter 24 cm og høyde 8 cm med marsipan, oppå og på siden. Marsipanen er 3 mm tykk. Hvor mange gram trengs hvis 1 cm³ veier 1,2 g?`, D`Toppen: $144\pi\approx 452$ cm². Siden: $24\pi\cdot 8\approx 603$ cm². I alt 1055 cm². Volumet: $1055\cdot 0,3\approx 317$ cm³, og $317\cdot 1,2\approx 380$ g.`),
      O(5, D`Finn mål på en eske med volum 1000 cm³ som har overflate nøyaktig 700 cm². Bruk regneark eller prøv deg fram, og skriv ned hvordan du nærmet deg. Finnes det mer enn én?`, D`For eksempel: kvadratisk bunn med side 10 og høyde 10 gir 600, for lite. Side 20 gir høyde 2,5 og overflate 1000, for mye. Side omtrent 15,2 gir høyde omtrent 4,3 og overflate omtrent 725. Side 14,7 gir høyde 4,63 og overflate $\approx 704$. Side omtrent 14,6 treffer. Det finnes uendelig mange, for eksempel også en høy og smal med side omtrent 6,5.`)
    ] },
/* ---------------------------------------------------------------- 4D */
  { navn: "Overflate av pyramide, kjegle og kule", ferd: ["m9-overflate-spiss"], antall: [1, 1, 0, 0, 0], inn: [
      D`En pyramide med kvadratisk grunnflate har fire trekanter på utsiden. For å finne arealet av dem trenger du **sidehøyden** $s$, høyden i trekanten. Den ligger på utsiden og er lengre enn høyden $h$ inni pyramiden. De to høydene og halve grunnlinja lager en rettvinklet trekant.`,
      { f: rom([ROM.pyramide(6, 4, { k: 34, t: ["g", "h", "s"] })], { maks: 380, alt: "Pyramide med høyden h inni og sidehøyden s på utsiden" }), t: "h går loddrett ned til midten. s går på utsiden, midt på sideflaten." },
      { eks: D`Et tak er en pyramide med grunnflate 6 m x 6 m og høyde 4 m. Hvor mange kvadratmeter takstein trengs?`, los: [
        D`Fra midten og ut til kanten er det 3 m. Sidehøyden: $s=\sqrt{3^2+4^2}=5$ m.`,
        D`Hver trekant: $\frac{6\cdot 5}{2}=15$ m². Fire av dem: 60 m².`,
        D`Grunnflata skal ikke ha takstein, så den er ikke med.`] },
      D`### Kjeglen
      Klipp opp en kjegle langs siden og brett den ut. Du får en sektor, et kakestykke av en stor sirkel med radius $s$. Buen er like lang som omkretsen av bunnen, $2\pi r$. Del sektoren i mange tynne biter, og legg dem annenhver vei:`,
      { rad: [{ f: SEKT(2, 5, { k: 24 }), t: "Kjegleflaten brettet ut." }, { f: SEKTBIT(), t: "Halve buen ligger oppe, halve nede." }] },
      D`Det ligner et parallellogram. Lengden er halve buen, $\pi r$, og høyden er $s$. Jo tynnere bitene er, desto mindre blir feilen. Arealet er $\pi rs$.

      ### Kula
      Tenk deg at kula er bygd av tusenvis av tynne pyramider med toppen i sentrum og grunnflata på overflaten. Alle har høyde $r$. Volumet av alle til sammen er $\frac{O\cdot r}{3}$, der $O$ er hele overflaten. Men volumet av kula kjenner vi:

      $$\frac{O\cdot r}{3}=\frac{4}{3}\pi r^3\quad\Rightarrow\quad O=4\pi r^2$$

      Overflaten er altså nøyaktig fire ganger så stor som en sirkel med samme radius.`,
      { regel: D`Pyramide: grunnflata pluss trekantene, med sidehøyden $s$ fra Pytagoras.

        Kjegle: $\;O=\pi r^2+\pi rs\quad$ der $\;s=\sqrt{r^2+h^2}$

        Kule: $\;O=4\pi r^2$`, navn: "Overflate av spisse og runde figurer" },
      { eks: D`En kjegle har radius 3 cm og høyde 4 cm. Finn overflaten.`, f: rom([ROM.kjegle(3, 4, { k: 32, t: ["3 cm", "4 cm", "s"] })], { maks: 240 }), los: [
        D`$s=\sqrt{3^2+4^2}=5$ cm.`,
        D`Bunnen: $\pi\cdot 3^2=9\pi$. Siden: $\pi\cdot 3\cdot 5=15\pi$.`,
        D`$O=24\pi\approx 75,4$ cm².`] },
      { feil: D`Siden på kjeglen er $\pi\cdot r\cdot h=\pi\cdot 3\cdot 4\approx 37,7$ cm².`, rett: D`Høyden $h$ går inni kjeglen. Det er *utsiden* du skal dekke, og den følger $s$. Riktig er $\pi\cdot 3\cdot 5\approx 47,1$ cm².` },
      D`### To høyder
      Den vanligste feilen med spisse figurer er å blande de to høydene. Spør deg selv hva du skal finne. Skal du *fylle* figuren, trenger du høyden $h$, som går rett ned inne i den. Skal du *kle* den, trenger du $s$, som du kan legge en linjal langs på utsiden. $s$ er alltid lengst.`,
      { eks: D`Jordas radius er omtrent 6371 km. Hvor stor er overflaten? Omtrent 71 % er hav. Hvor stort er det?`, los: [
        D`$4\pi\cdot 6371^2\approx 5,10\cdot 10^8$ km², altså 510 millioner km².`,
        D`$0,71\cdot 510\approx 362$ millioner km².`] }
    ], oppg: [
      O(1, D`Finn overflaten av en kule med radius 5 cm.`, D`$100\pi\approx 314$ cm²`),
      O(2, D`En pyramide har kvadratisk grunnflate med side 10 cm og sidehøyde 13 cm. Finn hele overflaten og høyden.`, D`$100+4\cdot \frac{10\cdot 13}{2}=360$ cm². Høyden er $\sqrt{13^2-5^2}=12$ cm.`),
      O(2, D`En festhatt uten bunn er 24 cm høy og har radius 7 cm. Hvor mye papp trengs?`, D`$s=\sqrt{24^2+7^2}=25$ cm, og $\pi\cdot 7\cdot 25\approx 550$ cm².`),
      O(3, D`En fotball har omkrets 69 cm. Finn radien, overflaten og volumet.`, D`$r=\frac{69}{2\pi}\approx 11,0$ cm. $O\approx 4\pi\cdot 10,98^2\approx 1515$ cm², og $V\approx \frac{4}{3}\pi\cdot 10,98^3\approx 5545$ cm³, altså omtrent 5,5 liter.`),
      O(3, D`En halvkule av tre har radius 6 cm. Hele overflaten skal males, også den flate siden. Hvor stor er den?`, D`Halve kula: $2\pi\cdot 36=72\pi$. Den flate sirkelen: $36\pi$. I alt $108\pi\approx 339$ cm².`),
      O(4, D`En kjegle og en sylinder har samme radius 6 cm og samme høyde 8 cm. Hvilken har størst overflate? Hvor mange ganger så stort volum har sylinderen? Sammenlikn de to svarene.`, D`Kjegle: $s=10$, $\;O=36\pi+60\pi=96\pi\approx 302$ cm². Sylinder: $72\pi+96\pi=168\pi\approx 528$ cm². Sylinderen har 3 ganger så stort volum, men bare 1,75 ganger så stor overflate.`),
      O(4, D`Finn feilen: «Kula har radius 3, så $O=4\pi\cdot 9\approx 113$ og $V=\frac{4}{3}\pi\cdot 27\approx 113$. Altså er overflaten og volumet like store i alle kuler.»`, D`Tallene er like bare når $4\pi r^2=\frac{4}{3}\pi r^3$, og det er når $r=3$. Med radius 6 er de 452 og 905. Dessuten er det ene kvadratcentimeter og det andre kubikkcentimeter, så «like store» gir ikke mening. Bytter du til millimeter, er ikke tallene like lenger.`),
      O(5, D`En sektor er en halv sirkel med radius 12 cm. Du ruller den til en kjegle. Finn radien i bunnen, høyden og volumet. Hva skjer med kjeglen hvis du bruker tre firedeler av sirkelen i stedet?`, D`Buen er $12\pi$ cm $=2\pi r$, så $r=6$ og $s=12$. $h=\sqrt{144-36}\approx 10,4$ cm, og $V\approx \frac{\pi\cdot 36\cdot 10,39}{3}\approx 392$ cm³. Med tre firedeler: $r=9$, $\;h=\sqrt{144-81}\approx 7,9$ cm. Kjeglen blir videre og lavere, og $V\approx 673$ cm³.`)
    ] },
/* ---------------------------------------------------------------- 4E */
  { navn: "Test deg selv", inn: [
      D`Mange ting er satt sammen av flere figurer. Da deler du dem opp, regner ut bitene og legger sammen, eller trekker fra det som mangler. Skriv alltid hvilke biter du bruker, for det er der feilene gjemmer seg.`,
      { eks: D`En gasstank er en sylinder med en halvkule i hver ende. Diameteren er 1,2 m, og hele tanken er 4,2 m lang. Hvor mange liter rommer den, og hvor mange kvadratmeter skal males?`, f: TANK(), los: [
        D`Halvkulene har radius 0,6 m og tar 0,6 m hver av lengden. Sylinderen er $4,2-1,2=3,0$ m lang.`,
        D`To halvkuler er én kule. $V=\pi\cdot 0,6^2\cdot 3+\frac{4}{3}\pi\cdot 0,6^3=1,08\pi+0,288\pi=1,368\pi\approx 4,30$ m³, altså omtrent 4300 liter.`,
        D`Overflaten: $2\pi\cdot 0,6\cdot 3+4\pi\cdot 0,6^2=3,6\pi+1,44\pi=5,04\pi\approx 15,8$ m². Sirklene mellom delene er ikke med, for de er ikke på utsiden.`] },
      { eks: D`Et lodd til å måle havdybde er støpt i bly. Det er en sylinder med radius 2,0 cm og høyde 6,0 cm, og på toppen sitter en kjegle med samme radius og høyde 3,0 cm. Hvor tungt er det? Hvor stor radius får det hvis blyet smeltes om til en kule? Bly veier 11,3 g/cm³.`, f: rom([ROM.sylinder(2, 6, { k: 15, t: ["2,0", "6,0"] }), ROM.kjegle(2, 3, { k: 15, t: ["2,0", "3,0"] }), ROM.kule(2.76, { k: 15, t: ["r"] })], { navn: ["sylinder", "kjegle", "kule"], maks: 330, alt: "Sylinder og kjegle med radius 2, og en kule med like stort volum som de to til sammen" }), los: [
        D`Loddet: $\pi\cdot 2^2\cdot 6+\frac{\pi\cdot 2^2\cdot 3}{3}=24\pi+4\pi=28\pi\approx 88$ cm³.`,
        D`Massen: $88\cdot 11,3\approx 990$ g, altså omtrent en kilo.`,
        D`Kula skal ha samme volum: $\frac{4}{3}\pi r^3=28\pi$. Del på $\pi$, og gang med $\frac{3}{4}$: $\;r^3=21$, så $r=\sqrt[3]{21}\approx 2,8$ cm.`,
        D`Se hva som skjer når $\pi$ får stå: Den forkortes bort, og hele oppgaven blir lettere.`] },
      D`### Protokollen, linje 4
      Sand skriver i notatet: *Tjuetre pøser er umulig i en så liten båt.*

      Går vi ut fra målene i 4A, trenger ikke vannet å stå dypere enn 20 cm i bunnen for å bli 180 liter. Det veier omtrent 185 kg, mindre enn tre voksne. Målebrevet sier at båten har en fortrengning på 1,4 m³. Det er volumet av vannet den skyver unna, så den veier omtrent $1,4\cdot 1030\approx 1440$ kg. 185 kg mer er ubehagelig og farlig hvis det fortsetter, men det senker den ikke. Å øse med en gang var riktig, og tidspunktet i loggen passer med at hun holdt orden også da.

      Skriv *holder ikke*. Sand har brukt øyemål, og øyet er dårlig på volum. Hvor dårlig ser du i neste kapittel.

      Legg merke til at Sand har rett i én ting: 180 liter *er* bortimot et badekar. Men et badekar er også mye mindre enn en båt. Et tall blir ikke stort eller lite før du sammenlikner det med noe, og Sand valgte badekaret.

      Sand skrev ned en konklusjon uten et eneste regnestykke. Du har brukt tre tall fra målebrevet og loggen, og hvem som helst kan regne etter. Det er forskjellen på en påstand og et bevis.

      ### Før du begynner
      - Er det volum eller overflate? Rommer eller dekker?
      - Finn radien, ikke diameteren.
      - Spiss figur: Husk å dele på tre i volumet, og å bruke sidehøyden i overflaten.
      - Velg enhet først. Regner du i desimeter, kommer volumet i liter.`
    ], oppg: [
      O(1, D`Finn volumet av et prisme med grunnflate 12 cm² og høyde 7 cm, og av pyramiden med samme mål.`, D`84 cm³ og 28 cm³.`),
      O(1, D`En sylinder har radius 2 cm og høyde 6 cm. Finn volum og overflate. La $\pi$ stå.`, D`$V=24\pi$ cm³, $\;O=8\pi+24\pi=32\pi$ cm².`),
      O(2, D`Et akvarium er 80 cm x 35 cm x 40 cm. Hvor mange liter rommer det når vannet skal stå 5 cm under kanten?`, D`$8\cdot 3,5\cdot 3,5=98$ liter`),
      O(2, D`En kjegle har volum 100 cm³ og grunnflate 25 cm². Hvor høy er den?`, D`$h=\frac{3\cdot 100}{25}=12$ cm`),
      O(3, D`Et rør av kobber er 2 m langt. Den ytre diameteren er 22 mm og den indre 20 mm. Hvor mye veier det? Kobber: 8,9 g/cm³.`, D`$\pi\cdot (1,1^2-1,0^2)\cdot 200=42\pi\approx 132$ cm³, og $132\cdot 8,9\approx 1170$ g, altså omtrent 1,2 kg.`),
      O(3, D`En silo er en sylinder med diameter 5 m og høyde 9 m, og den har et kjegletak som er 2 m høyt. Finn volumet av hele siloen.`, D`$\pi\cdot 6,25\cdot 9+\frac{\pi\cdot 6,25\cdot 2}{3}\approx 176,7+13,1\approx 190$ m³.`),
      O(4, D`En kule av bly med radius 3 cm smeltes om til små kuler med radius 0,5 cm. Hvor mange blir det? Hvor mange ganger så stor blir den samlede overflaten?`, D`$\frac{3^3}{0,5^3}=216$ kuler. Overflaten: $216\cdot 4\pi\cdot 0,25=216\pi$ mot $36\pi$, altså 6 ganger så stor.`),
      O(4, D`En elev skal finne ut hvor mye luft det er i klasserommet, og svarer 210 cm³. Rommet er 10 m x 7 m x 3 m. Hva er galt? Hvor mange kubikkcentimeter er det riktige svaret?`, D`Målene er i meter, så det er 210 m³. $210\cdot 1\,000\,000=2,1\cdot 10^8$ cm³. 210 cm³ er et lite glass.`),
      O(5, D`Regndråper og store appelsiner er omtrent kuler. Skallet på en appelsin med diameter 8 cm er 5 mm tykt. Hvor mange prosent av appelsinen er skall? Hva blir svaret når appelsinen er dobbelt så stor og skallet like tykt?`, D`Hele: $\frac{4}{3}\pi\cdot 4^3$. Fruktkjøttet: $\frac{4}{3}\pi\cdot 3,5^3$. Andel: $\frac{42,875}{64}\approx 0,67$, så 33 % er skall. Dobbelt så stor: $\frac{7,5^3}{8^3}\approx 0,82$, så 18 % er skall.`),
      O(5, D`Bygg en eske av et ark på 20 cm x 30 cm ved å klippe bort like store kvadrater i hjørnene og brette opp kantene. Hvor stort bør kvadratet være for at esken skal romme mest? Lag en tabell, for hånd eller i regneark.`, D`$V=x(20-2x)(30-2x)$. $x=3$ gir 1008, $\;x=4$ gir 1056 og $x=5$ gir 1000 cm³. Best er omtrent $x=3,9$, som gir omtrent 1056 cm³.`)
    ] }
  ],
  sam: [
    D`Prisme og sylinder: volumet er grunnflata ganger høyden. Pyramide og kjegle er en tredjedel av det.`,
    D`Kule: $V=\frac{4}{3}\pi r^3$. Halvkula har like store skiver som en sylinder der en kjegle er tatt ut.`,
    D`Overflaten er summen av flatene på utsiden. Brett ut figuren, og tell bare de flatene som finnes.`,
    D`Sylinder: $O=2\pi r^2+2\pi rh$. Kjegle: $O=\pi r^2+\pi rs$, der $s$ er sidehøyden. Kule: $O=4\pi r^2$.`,
    D`Sidehøyden finner du med Pytagoras. Høyden i volumformlene går inni figuren.`,
    D`1 dm³ er 1 liter, og 1 m³ er 1000 liter.`] }
]];
}
