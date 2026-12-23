/* Matte 9, kapittel 5: Hva skjer hvis vi endrer?. Tegnesakene og tallene i rammen står i matte-9.js. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, NM, kart, kompass, stiplet, ROM, rom, boks, prikker, tregren, venn, akse, kurve, bilag, dobbel, maskin, kode, ark, tabell, stolper, O, abc, svar } = BOKER["matte-9"].hj;
// Kvadrater med side 1, 2 og 3, delt i ruter
const RUTER = () => { const k = 34; let x = 8, u = ""; [1, 2, 3].forEach((n, i) => { const y = 8 + (3 - n) * k; for (let a = 0; a < n; a++) for (let c = 0; c < n; c++) u += R(x + a * k, y + c * k, k, k, a || c ? "bla" : "oransje", { o: a || c ? .2 : .55, b: 1.2 }); u += tx(x + n * k / 2, 3 * k + 32, ["1 rute", "4 ruter", "9 ruter"][i], { s: 16 }); x += n * k + 40; }); return svg(x - 24, 3 * k + 42, u, "Kvadrater med side 1, 2 og 3. De har 1, 4 og 9 ruter", 330); };
const TREK4 = () => { const p = [[10, 118], [210, 118], [150, 10]], m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d = q => `M${q.map(z => z.join(" ")).join("L")}z`, [a, b, c] = p, ab = m(a, b), bc = m(b, c), ca = m(c, a); return svg(220, 128, P(d([a, ab, ca]), "oransje", { o: .55 }) + P(d([ab, b, bc]), "bla", { o: .2 }) + P(d([ca, bc, c]), "bla", { o: .2 }) + P(d([ab, bc, ca]), "bla", { o: .32 }), "Trekant delt i fire like trekanter, formlike med den store", 230); };
// Kvadrat med side s som blir 1 lengre
const PLUSS1 = () => { const s = 108, e = 26, x = 40, y = 10; return svg(230, s + e + 40, R(x, y + e, s, s, "bla", { o: .22 }) + R(x + s, y + e, e, s, "oransje", { o: .45 }) + R(x, y, s, e, "oransje", { o: .45 }) + R(x + s, y, e, e, "rod", { o: .4 }) + tx(x + s / 2, y + e + s / 2 + 6, "s²", { s: 20 }) + tx(x + s / 2, y + 19, "s", { s: 17 }) + tx(x + s + e / 2, y + e + s / 2 + 6, "s", { s: 17 }) + tx(x + s + e / 2, y + 19, "1", { s: 17 }) + tx(x + s / 2, y + s + e + 24, "s", { s: 17 }) + tx(x + s + e / 2, y + s + e + 24, "1", { s: 17 }), "Kvadrat med side s, to striper på s ganger 1 og et hjørne på 1 ganger 1", 240); };
// Terninger bygd av små
const TERN = (n, k = 22) => { const d = .42 * k, e = .32 * k, W = n * (k + d), H = n * (k + e); let u = ""; const y0 = n * e; for (let a = 0; a < n; a++) for (let c = 0; c < n; c++) { u += P(`M${n1(a * k)} ${n1(y0 + c * k)}h${k}v${k}h${-k}z`, "bla", { o: .2, w: 1.2 }) + P(`M${n1(a * k + c * d)} ${n1(y0 - c * e)}h${k}l${n1(d)} ${n1(-e)}h${-k}z`, "bla", { o: .36, w: 1.2 }) + P(`M${n1(n * k + a * d)} ${n1(y0 - a * e + c * k)}l${n1(d)} ${n1(-e)}v${k}l${n1(-d)} ${n1(e)}z`, "bla", { o: .5, w: 1.2 }); } return [W, H, u]; };
const TERNER = () => { let x = 8, u = ""; const T = [1, 2, 3].map(n => TERN(n)), H = T[2][1]; T.forEach(([w, h, t], i) => { u += `<g transform="translate(${n1(x)} ${n1(H - h + 4)})">${t}</g>` + tx(x + w / 2, H + 26, ["1", "8", "27"][i], { s: 18 }); x += w + 46; }); return svg(x - 34, H + 36, u, "Terninger med side 1, 2 og 3, bygd av 1, 8 og 27 små terninger", 340); };
// Sammendraget: lengde, areal og volum når alle mål ganges med 1, 2 og 3
const KKK = () => { const k = 24, X = [104, 196, 330]; let u = "";
  [["lengder", "ganger k", 48], ["arealer", "ganger k²", 104], ["volumer", "ganger k³", 210]].forEach(([a, b, y]) => { u += F.tx(4, y, a, { s: 15.5, a: "start" }) + F.tx(4, y + 19, b, { s: 15.5, a: "start", f: "bla" }); });
  [1, 2, 3].forEach((n, i) => { const x = X[i]; u += F.tx(x + n * k / 2, 16, `k = ${n}`, { s: 15.5, f: "bla" });
    for (let a = 0; a <= n; a++) u += L(x + a * k, 43, x + a * k, 55); u += L(x, 49, x + n * k, 49, { b: 3 }) + F.tx(x + n * k + 12, 55, String(n), { s: 17, a: "start" });
    for (let a = 0; a < n; a++) for (let c = 0; c < n; c++) u += R(x + a * k, 80 + c * k, k, k, "gronn", { o: .3, w: 1.4 }); u += F.tx(x + n * k + 12, 80 + n * k / 2 + 6, String(n * n), { s: 17, a: "start" });
    const [w, h, t] = TERN(n, k); u += `<g transform="translate(${x} 172)">${t}</g>` + F.tx(x + w + 10, 172 + h / 2 + 6, String(n ** 3), { s: 17, a: "start" }); });
  return svg(480, 274, u, "Når k er 1, 2 og 3, blir lengdene 1, 2 og 3 ganger så store, arealene 1, 4 og 9 og volumene 1, 8 og 27", 540); };
// To glass
const GLASS = () => rom([ROM.sylinder(1, 3, { k: 26, t: ["", ""] }), ROM.sylinder(1, 6, { k: 26, t: ["", ""] }), ROM.sylinder(2, 3, { k: 26, t: ["", ""] })], { navn: ["A", "B", "C"], maks: 340, alt: "Tre glass: A er lite, B er dobbelt så høyt, C er dobbelt så bredt" });
// Rektangler med omkrets 24
const REKT = () => { const k = 11; let x = 8, u = ""; [[1, 11], [2, 10], [4, 8], [6, 6]].forEach(([b, h], i) => { const y = 8 + (11 - h) * k; u += R(x, y, b * k, h * k, ["graa", "gul", "bla", "gronn"][i], { o: .35 }) + tx(x + b * k / 2, 8 + 11 * k + 22, String(b * h), { s: 18 }); x += b * k + 34; }); return svg(x - 14, 8 + 11 * k + 32, u, "Fire rektangler med omkrets 24. Arealene er 11, 20, 32 og 36", 330); };
// Rektangelet (6 − d)(6 + d) lagt oppå kvadratet
const FLYTT = () => svg(360, 206, R(10, 50, 80, 120, "gronn", { o: .24 }) + R(90, 50, 40, 120, "oransje", { o: .45 }) + tx(50, 116, "36 − 6d", { s: 15.5 }) + tx(110, 116, "6d", { s: 16 }) + tx(50, 194, "6 − d", { s: 16 }) + tx(110, 194, "d", { s: 16 }) + L(150, 110, 192, 110, { f: "ink" }) + P("M192 104l11 6l-11 6z", "ink") + R(222, 50, 80, 120, "gronn", { o: .24 }) + R(222, 10, 80, 40, "oransje", { o: .45 }) + R(302, 10, 40, 40, "rod", { o: .35 }) + tx(322, 36, "d²", { s: 17 }) + tx(262, 194, "6 − d", { s: 16 }) + tx(310, 116, "6", { s: 16, a: "start" }), "Et kvadrat på 6 ganger 6 der en stripe med bredde d er klippet av og lagt på toppen. En bit på d ganger d stikker utenfor", 400);
BOKER["matte-9"].mer = [...(BOKER["matte-9"].mer || []), () => [
{ navn: "Hva skjer hvis vi endrer?", laer: [
    "Forutsi hva som skjer med arealet når lengdene i en figur endres",
    "Forutsi hva som skjer med overflaten og volumet når en gjenstand blir større eller mindre",
    "Forklare hvorfor store og små ting oppfører seg forskjellig",
    "Finne rektangelet med størst areal når omkretsen er bestemt, og begrunne svaret"],
  inn: [
    { les: "Bilag 5: To båter og et leserbrev", av: "Målebrevene, og Tangnes Avis torsdag 25. juni 1959", tekst: D`- *«Terna»:* vannlinje 5,76 m, bredde 1,95 m, seil 22 m², fortrengning 1,4 m³
      - *«Havørn»:* vannlinje 9,00 m, bredde 3,05 m, seil 54 m², fortrengning 5,3 m³

      «Folk spør meg om ikke en liten båt kan ha vært heldig. Svaret er nei. *Havørn* er halvannen gang så stor som *Terna*, og da er den også halvannen gang så rask. Det er enkel matematikk.» Konrad Sand, regattasjef` },
    D`De to båtene har nesten nøyaktig samme form. Den ene er en forstørrelse av den andre. Spørsmålet i kapitlet er hva «halvannen gang så stor» egentlig betyr. Svaret er at det ikke betyr noe som helst før du har sagt *hva* du måler.`],
  del: [
/* ---------------------------------------------------------------- 5A */
  { navn: "Når lengdene endres: areal", ferd: ["m9-endre-areal"], antall: [1, 0, 0, 1, 0], inn: [
      D`Et kvadrat med side 1 har arealet 1. Gjør siden tre ganger så lang. Hvor stort blir arealet?`,
      { rad: [{ f: RUTER(), t: "Side 1, 2 og 3." }, { f: TREK4(), t: "Trekanten med dobbelt så lange sider har plass til fire." }] },
      D`Ikke tre, men ni. Figuren blir tre ganger så bred *og* tre ganger så høy, og $3\cdot 3=9$. Det gjelder ikke bare kvadrater. Alle flater kan dekkes av små ruter, og når alle lengder ganges med 3, blir hver liten rute til ni. Det spiller ingen rolle om flata er en sirkel, en trekant eller et kart over Finnmark.`,
      { regel: D`Ganger du alle lengdene i en figur med $k$, blir omkretsen $k$ ganger så stor og arealet $k^2$ ganger så stort.`, navn: "Lengde og areal" },
      { eks: D`En pizza med diameter 20 cm koster 95 kr. En med diameter 30 cm koster 170 kr. Hvilken gir mest for pengene?`, los: [
        D`Lengdene er $30:20=1,5$ ganger så store. Arealet er $1,5^2=2,25$ ganger så stort.`,
        D`Var prisen like god, ville den store kostet $95\cdot 2,25\approx 214$ kr.`,
        D`Den koster 170 kr, så den store er klart billigst per kvadratcentimeter. Du trenger verken radius eller $\pi$.`] },
      D`### Når bare noen av målene endres
      Et rektangel har arealet $l\cdot b$. Ganger du lengden med 2 og bredden med 5, blir det nye arealet $2l\cdot 5b=10lb$. Hver faktor virker for seg. Det gjør det lett å regne med prosent også, for en økning på 40 % er å gange med 1,4.`,
      { eks: D`Lengden i et rektangel øker med 40 %, og bredden minker med 30 %. Hva skjer med arealet?`, los: [
        D`Lengden ganges med 1,40 og bredden med 0,70.`,
        D`Arealet ganges med $1,40\cdot 0,70=0,98$. Det minker altså med 2 %.`,
        D`Mange svarer +10 %, for $40-30=10$. Men de to prosentene er av hver sin side og kan ikke trekkes fra hverandre.`] },
      { eks: D`Alle sidene i et kvadrat blir 1 cm lengre. Hvor mye øker arealet?`, f: PLUSS1(), los: [
        D`Her *legger* vi til i stedet for å gange, og da finnes det ingen fast faktor. Tegn figuren og se hva som er nytt.`,
        D`Det kommer to striper på $s\cdot 1$ og et hjørne på $1\cdot 1$. Økningen er $2s+1$.`,
        D`Er siden 5 cm, øker arealet med 11 cm². Er den 50 cm, øker det med 101 cm². Samme centimeter gir mer på en stor figur.`] },
      { feil: D`Bildet skal bli dobbelt så stort, så jeg skriver 200 % i kopimaskinen.`, rett: D`200 % dobler *lengdene*, og da blir bildet fire ganger så stort i areal. Skal arealet dobles, må lengdene ganges med $\sqrt{2}\approx 1,41$, altså 141 %. Det er derfor kopimaskiner har en knapp for 141 %: Den gjør A4 til A3.` },
      { tenk: D`Et kart er i 1 : 50 000. Hvor mange ganger så stort er arealet i virkeligheten som på kartet?`, svar: D`Lengdene er 50 000 ganger så store, så arealet er $50\,000^2=2,5\cdot 10^9$ ganger så stort. 1 cm² på kartet er en firedels kvadratkilometer.` }
    ], oppg: [
      O(1, D`Alle sidene i et rektangel på 3 cm x 4 cm blir fem ganger så lange. Hvor mange ganger så stor blir omkretsen, og hvor mange ganger så stort blir arealet? Kontroller ved å regne ut begge figurene.`, D`Omkretsen 5 ganger (14 cm og 70 cm), arealet 25 ganger (12 cm² og 300 cm²).`),
      O(2, D`Radien i en sirkel blir halvparten så lang. Hvor stor del av arealet er igjen?`, D`$0,5^2=0,25$, altså en firedel.`),
      O(2, D`En hage er 12 m x 8 m. Et gjerde rundt koster 9000 kr og ny plen 14 000 kr. Hva ville det kostet for en hage på 24 m x 16 m, med samme priser?`, D`Gjerdet følger lengden: 18 000 kr. Plenen følger arealet: 56 000 kr.`),
      O(3, D`En rektangulær åker blir 20 % lengre og 20 % bredere. Hvor mange prosent større blir arealet?`, D`$1,2\cdot 1,2=1,44$, altså 44 % større.`),
      O(3, D`Lengden i et rektangel øker med 25 %. Hvor mange prosent må bredden minke for at arealet skal være det samme?`, D`Faktoren må være $\frac{1}{1,25}=0,8$. Bredden må minke med 20 %.`),
      O(4, D`En elev sier: «Når grunnlinja i en trekant dobles og høyden halveres, blir det en helt annen trekant, så arealet må bli et annet.» Undersøk med tall og med bokstaver.`, D`Trekanten blir en annen, men arealet er det samme: $\frac{2g\cdot \frac{h}{2}}{2}=\frac{g\cdot h}{2}$.`),
      O(4, D`En avis vil vise at eksporten er blitt dobbelt så stor, og tegner to fisker. Den nye er dobbelt så lang og dobbelt så høy. Hva er galt? Hvor lang burde den vært?`, D`Den dekker fire ganger så stort areal, og øyet leser arealet. Den burde vært $\sqrt{2}\approx 1,4$ ganger så lang og høy.`),
      O(5, D`A4-papir veier 80 gram per kvadratmeter. A0 er 1 m², og hver gang du deler et ark på midten, kommer du til neste nummer. Hvor mye veier et A4-ark? Hvor mange ganger så lange er sidene i A0 som i A4? Hvor mye veier en bok på 300 sider i A5?`, D`A4 er $1:2^4=\frac{1}{16}$ m², altså 5 g. Arealet er 16 ganger så stort, så sidene er 4 ganger så lange. A5 veier 2,5 g, og 300 sider er 150 ark: 375 g uten omslag.`)
    ] },
/* ---------------------------------------------------------------- 5B */
  { navn: "Når lengdene endres: volum", ferd: ["m9-endre-volum"], antall: [1, 0, 1, 1, 1], inn: [
      D`Bygg en terning med dobbelt så lange kanter. Den blir dobbelt så bred, dobbelt så høy og dobbelt så dyp. Da går det med $2\cdot 2\cdot 2=8$ små terninger.`,
      { f: TERNER(), t: "Terninger med side 1, 2 og 3, og hvor mange små det er i hver." },
      { regel: D`Ganger du alle lengdene i en romfigur med $k$, blir

        - alle lengder $k$ ganger så store,
        - overflaten $k^2$ ganger så stor,
        - volumet $k^3$ ganger så stort. Er materialet det samme, gjelder det vekten også.`, navn: "Lengde, overflate og volum" },
      { eks: D`En modell av «Terna» er bygd i målestokk 1 : 10. Hvor stort seil har den, og hvor mye vann skyver den unna?`, los: [
        D`Seilet er et areal. Det er $10^2=100$ ganger så stort i virkeligheten: $22:100=0,22$ m². Det er 2200 cm², omtrent som tre og et halvt A4-ark.`,
        D`Fortrengningen er et volum: $1,4:10^3=0,0014$ m³. Det er 1,4 liter, så modellen veier 1,4 kg i ferskvann.`,
        D`Båten er altså bare ti ganger så lang som modellen, men tusen ganger så tung.`] },
      { eks: D`Glass B er dobbelt så høyt som glass A. Glass C er dobbelt så bredt som A. Hvilket rommer mest?`, f: GLASS(), los: [
        D`Volumet er $\pi r^2h$. Dobles høyden, dobles volumet: B rommer 2 ganger så mye.`,
        D`Dobles bredden, dobles radien. Radien er i andre potens, så volumet blir $2^2=4$ ganger så stort.`,
        D`C rommer dobbelt så mye som B. De fleste tipper B, for vi legger mest merke til høyden. Når noen sier at det er «bortimot fullt», er det lurt å måle.`] },
      D`### Hvorfor det ikke finnes kjemper
      Forstørr et menneske ti ganger i alle retninger. Vekten blir tusen ganger så stor, men beina er bare hundre ganger så tykke målt i tverrsnitt. Hver kvadratcentimeter bein må bære ti ganger så mye, og kjempen ville trolig brukket beina på det første skrittet. Galilei skrev om dette i 1638. Derfor har elefanter tykke bein og edderkopper tynne.

      Det virker andre veien også. Små ting har mye overflate for hvert gram. En kopp kaffe blir kald på en halvtime, mens en full tank holder varmen i dagevis. En mus må spise ofte og mye, i forhold til vekten, for å erstatte varmen som går ut gjennom huden.`,
      { tab: [["Kant", "Overflate", "Volum", "Overflate per volum"], ["1 cm", "6 cm²", "1 cm³", "6"], ["2 cm", "24 cm²", "8 cm³", "3"], ["10 cm", "600 cm²", "1000 cm³", "0,6"]], t: "Jo større terningen er, desto mindre overflate har den i forhold til volumet." },
      { feil: D`Den nye tanken er 50 % større i alle mål, så den rommer 50 % mer.`, rett: D`$1,5^3=3,375$. Den rommer 237,5 % mer, altså mer enn tre ganger så mye som før.` }
    ], oppg: [
      O(1, D`En snøball med diameter 10 cm rulles til den er 30 cm. Hvor mange ganger så mye snø er det i den, hvis den er like hardt pakket?`, D`$3^3=27$`),
      O(2, D`Alle mål i en eske halveres. Hvor stor del av volumet og av pappen er igjen?`, D`$\frac{1}{8}$ av volumet og $\frac{1}{4}$ av pappen.`),
      O(3, D`En pepperkakemann er 12 cm høy og veier 40 g. Hvor mye veier en på 18 cm med samme form, når den er *like tykk*? Hva om også tykkelsen vokser?`, D`Like tykk: Arealet ganges med $1,5^2=2,25$, så den veier 90 g. Også tykkere: $1,5^3=3,375$, altså 135 g.`),
      O(3, D`To kuler av samme metall veier 2 kg og 54 kg. Hvor mange ganger så stor diameter har den store? Hvor mange ganger så mye maling trengs?`, D`$54:2=27=3^3$. Diameteren er 3 ganger så stor, og overflaten 9 ganger.`),
      O(3, D`Et firma vil doble volumet i en sylinderformet boks uten å endre høyden. Hvor mange ganger så stor må radien bli?`, D`$k^2=2$, så $k=\sqrt{2}\approx 1,41$.`),
      O(4, D`Hvilket prosjekt tåler best å få dobbelt så store mål: en bro av pasta, et ark papir du skal male, eller en ballong du skal blåse opp? Forklar for hvert av dem hva som blir 2, 4 og 8 ganger så stort.`, D`Broa: vekten 8 ganger, tverrsnittet av pastaen 4 ganger, så den tåler *dårligere* sin egen vekt. Papiret: 4 ganger så mye maling. Ballongen: 8 ganger så mye luft, 4 ganger så mye gummi. Å male er enklest å forutsi, og broa er den som kan ryke.`),
      O(4, D`En isbit på 2 cm x 2 cm x 2 cm knuses til åtte like terninger. Hvor mye øker overflaten? Hvorfor kjøler knust is fortere?`, D`Fra 24 cm² til $8\cdot 6=48$ cm²: dobbelt så stor. Varmen går gjennom overflaten, så isen smelter og kjøler fortere.`),
      O(5, D`Hvor mange ganger så stor må kanten i en terning bli for at volumet skal bli dobbelt så stort? Finn svaret med tre desimaler ved å prøve deg fram på kalkulator. Hvorfor er ikke svaret 2 eller $\sqrt{2}$?`, D`$1,26^3\approx 2,0004$ og $1,2599^3\approx 1,9999$, så omtrent 1,260. Med 2 blir volumet 8 ganger så stort, og med $\sqrt{2}$ blir det omtrent 2,83 ganger. Tallet er kubikkrota av 2.`)
    ] },
/* ---------------------------------------------------------------- 5C */
  { navn: "Samme omkrets, ulikt areal", ferd: ["m9-fast-omkrets"], antall: [0, 1, 1, 0, 0], inn: [
      D`Du har 24 meter gjerde og skal lage en rektangulær innhegning. Gjerdet er det samme uansett. Er plassen det?`,
      { f: REKT(), t: "Alle fire har omkrets 24. Tallene er arealene." },
      D`Langt ifra. Det smaleste rektangelet har arealet 11, og kvadratet har 36, over tre ganger så mye. Kaller vi den ene siden $x$, må den andre være $12-x$, for de to er halve omkretsen til sammen. Arealet er $x(12-x)$. Et regneark kan prøve alle verdiene på et øyeblikk:`,
      { rad: [{ f: `<div style="font-size:.88em">${ark([["Side", "Areal"], ["1", "=A2*(12-A2)"], ["2", "=A3*(12-A3)"], ["3", "=A4*(12-A4)"]], ["B2"])}</div>`, t: "Kopier formelen nedover." }, { f: kurve([["", Array.from({ length: 13 }, (_, i) => [i, i * (12 - i)]), "bla"]], { x: [0, 12], y: [0, 40], steg: 2, stegY: 10, b: 330, h: 220 }), t: "Arealet er størst når siden er 6." }] },
      D`Grafen ser overbevisende ut, men den beviser ikke at 6 er best. Kanskje 6,1 er litt bedre? Her er et bevis. Begynn med kvadratet på 6 x 6. Alle andre rektangler med omkrets 24 har en side som er litt kortere, $6-d$, og en som er like mye lengre, $6+d$. Klipp en stripe med bredde $d$ av kvadratet og legg den på toppen:`,
      { f: FLYTT(), t: "Stripa er for lang. Den røde biten på d ganger d får ikke plass og må klippes bort." },
      D`Rektangelet har alltid $d^2$ *mindre* enn kvadratet. Uansett hvilken $d$ du velger, taper du. Kvadratet vinner. Er $d=0,1$, taper du bare 0,01 m², så i praksis gjør det ikke noe om du bommer litt.

      Snu spørsmålet: Hvilket rektangel på 36 m² trenger *minst* gjerde? Tenk deg at et annet rektangel klarte seg med under 24 m. Da kunne du ha forstørret det til omkretsen ble 24 m, og arealet ville blitt større enn 36. Men vi har nettopp vist at ingen rektangler med omkrets 24 m har mer enn 36. Altså er det kvadratet som trenger minst.

      Får formen være hva som helst, er det sirkelen som vinner. Folk har trodd det siden oldtiden, men et fullstendig bevis kom først på 1800-tallet. Det er for vanskelig til å stå her, men du kan kontrollere det for de figurene du kjenner.`,
      { regel: D`Av alle rektangler med samme omkrets har **kvadratet** størst areal. Får formen være hva som helst, vinner **sirkelen**.

        Motsatt: Av alle rektangler med samme areal har kvadratet *minst* omkrets.`, navn: "Størst plass" },
      { eks: D`Hvor stort areal får du med 24 m gjerde i en likesidet trekant, et kvadrat og en sirkel?`, los: [
        D`Trekant: Sidene er 8 m, og høyden er $4\cdot \sqrt{3}\approx 6,93$ m. Arealet er $\frac{8\cdot 6,93}{2}\approx 27,7$ m².`,
        D`Kvadrat: $6^2=36$ m².`,
        D`Sirkel: $r=\frac{24}{2\pi}\approx 3,82$ m, og $\pi\cdot 3,82^2\approx 45,8$ m².`,
        D`Jo flere og jevnere kanter, desto større plass.`] },
      { eks: D`Innhegningen skal stå inntil en vegg, så den siden trenger ikke gjerde. Hva er det største arealet du kan få med 24 m?`, los: [
        D`Kall sidene ut fra veggen $x$. Da er det $24-2x$ igjen til siden langs veggen. Arealet er $x(24-2x)$.`,
        D`Prøv: $x=5$ gir 70, $\;x=6$ gir $6\cdot 12=72$, og $x=7$ gir 70.`,
        D`Best er 6 m x 12 m, altså et *halvt kvadrat*. Speil det i veggen, så får du et helt kvadrat på 12 x 12. Det forklarer hvorfor.`] },
      { feil: D`To tomter med samme omkrets er like store. Jeg gikk rundt begge på 4 minutter.`, rett: D`Å gå rundt noe sier hvor lang kanten er, ikke hvor mye som er innenfor. En lang, smal stripe kan ha stor omkrets og nesten ikke noe areal.` }
    ], oppg: [
      O(1, D`Skriv opp alle rektangler med omkrets 20 cm der sidene er hele centimeter. Hvilket har størst areal, og hvilket har minst?`, D`1 x 9, 2 x 8, 3 x 7, 4 x 6 og 5 x 5. Størst er 5 x 5 med 25 cm², minst er 1 x 9 med 9 cm².`),
      O(2, D`Et rektangel har omkrets 50 m, og den ene siden er 10 m. Finn arealet. Hvor mye større kunne det vært med samme omkrets?`, D`$10\cdot 15=150$ m². Kvadratet har side 12,5 m og areal 156,25 m², altså 6,25 m² mer. (Her er $d=2,5$ og $d^2=6,25$.)`),
      O(3, D`Et rektangel skal ha areal 36 m². Lag en tabell med minst fem muligheter, og finn omkretsen til hver. Finnes det en største omkrets?`, D`For eksempel 6 x 6: 24 m, 4 x 9: 26 m, 3 x 12: 30 m, 2 x 18: 40 m, 1 x 36: 74 m. Det finnes ingen største: 0,1 x 360 gir over 720 m.`),
      O(3, D`Hva er lurest for en brødprodusent som vil ha mye skorpe: ett rundt brød eller mange smale? Bruk det du vet om omkrets og areal.`, D`Smale. Sirkelen har minst omkrets for arealet sitt, så et rundt brød har lite skorpe per skive. Smale former har mye.`),
      O(4, D`Tre like store kvadratiske innhegninger skal ligge på rekke, med felles gjerde mellom. Du har 100 m gjerde. Hvor stor blir hver? Hvor stor ville hver blitt om de sto hver for seg?`, D`På rekke går det med $4+3+3=10$ sider: 10 m hver, altså 100 m². Hver for seg er det 12 sider: 8,33 m, altså omtrent 69 m².`),
      O(4, D`Bruk figuren med den røde biten til å regne ut $19\cdot 21$ og $48\cdot 52$ i hodet.`, D`$20^2-1^2=399$ og $50^2-2^2=2496$.`),
      O(4, D`Rektangler med omkrets 24 gir grafen i avsnittet. Hvordan ser den ut hvis sidene bare kan være hele tall? Hvorfor er den symmetrisk?`, D`Da er det bare punktene som teller, ikke linja mellom dem. Den er symmetrisk fordi 5 x 7 og 7 x 5 er samme rektangel, snudd.`),
      O(5, D`En eske med kvadratisk bunn og uten lokk skal romme 4 liter. Undersøk med regneark hvilken bunnside som gir minst papp. Sammenlikn med en med lokk. Hva ligner svarene på?`, D`Uten lokk: $O=s^2+\frac{4\cdot 4000}{s}$. $s=20$ gir høyde 10 og $O=1200$ cm², og det er minst. Med lokk er terningen best: $s\approx 15,9$ cm. Esken uten lokk er en halv terning, akkurat som innhegningen mot veggen var et halvt kvadrat.`)
    ] },
/* ---------------------------------------------------------------- 5D */
  { navn: "Test deg selv", inn: [
      D`Det finnes to spørsmål å stille hver gang noe skal bli «større». Det første er om alle lengdene endres, eller bare noen. Det andre er om du skal finne en lengde, en flate eller et volum. Svarer du på begge før du begynner å regne, er resten som regel ett regnestykke.`,
      { eks: D`En vannballong har form som en kule. Du heller i dobbelt så mye vann. Hvor mange prosent øker diameteren og overflaten?`, los: [
        D`Volumet ganges med 2, så $k^3=2$ og $k\approx 1,26$.`,
        D`Diameteren øker med omtrent 26 %.`,
        D`Overflaten ganges med $k^2\approx 1,59$ og øker med omtrent 59 %.`,
        D`Baklengs må du altså ta *røtter*: kvadratrota når du kjenner arealet, kubikkrota når du kjenner volumet.`] },
      D`### Protokollen, linje 5
      Sand skriver i avisa: *«Havørn» er halvannen gang så stor og halvannen gang så rask.*

      Lengdene først: $9,00:5,76=1,5625$. Så langt er «halvannen gang» et brukbart ord. Men båtene er formlike, og da vet du resten:`,
      { tab: [["", "Faktor", "Venter", "Målt"], ["Seil", "$1,5625^2\\approx 2,44$", "53,7 m²", "54 m²"], ["Volum", "$1,5625^3\\approx 3,81$", "5,3 m³", "5,3 m³"]], t: "Terna: 22 m² seil og 1,4 m³ fortrengning." },
      D`«Havørn» har nesten to og en halv gang så stort seil og er nesten fire ganger så tung. Er den da halvannen gang så rask? Skrogfarten følger *kvadratrota* av vannlinja, og $\sqrt{1,5625}=1,25$. En båt som er fire ganger så tung, er altså bare en firedel raskere.

      Skriv *holder ikke*. Merk deg tallet 1,25: Bruker «Havørn» 4 timer på en strekning under like gode forhold, skal «Terna» bruke omtrent 5. Du får bruk for det.

      Sands feil er vanlig, og den er lett å skjule bak ordet «stor». Når du leser at noe er dobbelt så stort, bør du spørre: dobbelt så langt, dobbelt så mye overflate eller dobbelt så tungt? Er alle tre ment, er det umulig.

      Resten av brevet er verdt en merknad. «Det er enkel matematikk» er ikke et argument. Det er en måte å si at du ikke bør spørre mer. Matematikk er tvert imot det du *kan* spørre om, for alle trinnene kan legges fram og prøves av andre.

      ### Før du begynner
      - Alle lengder ganger $k$: areal ganger $k^2$, volum ganger $k^3$.
      - Bare noen mål endres: Sett de nye målene inn i formelen.
      - Kjenner du forholdet mellom arealene eller volumene, går du baklengs med rot.
      - Fast omkrets gir størst areal i et kvadrat.`
    ], oppg: [
      O(1, D`Sidene i et kvadrat blir sju ganger så lange. Hva skjer med omkretsen og arealet?`, D`7 ganger og 49 ganger så stort.`),
      O(1, D`Et rektangel har omkrets 40 cm. Hva er det største arealet det kan ha?`, D`$10^2=100$ cm²`),
      O(2, D`En figur i målestokk 1 : 25 er 8 cm høy og veier 60 g. Hvor høy er originalen, og hvor mye veier den, hvis den er massiv og av samme stoff?`, D`2 m. $60\cdot 25^3=937\,500$ g, altså omtrent 940 kg.`),
      O(2, D`Lengden i en eske dobles, bredden tredobles og høyden halveres. Hva skjer med volumet?`, D`$2\cdot 3\cdot 0,5=3$ ganger så stort.`),
      O(3, D`Prisen på en vare settes opp 25 % og så ned 20 %. Hva har det med rektangler å gjøre?`, D`$1,25\cdot 0,80=1$, så prisen er som før. Det er det samme som når den ene siden øker 25 % og den andre minker 20 %: Arealet er uendret.`),
      O(3, D`En lampe skal lyse opp en vegg. Flyttes den dobbelt så langt unna, blir lysflekken dobbelt så bred og dobbelt så høy. Hva skjer med lyset på hver kvadratmeter?`, D`Lyset fordeles på fire ganger så stor flate, så det blir en firedel så sterkt.`),
      O(4, D`Skriv en kort forklaring til Konrad Sand på hva han har gjort galt. Bruk et eksempel han må være enig i, og unngå bokstaver.`, D`For eksempel: To terninger, den ene dobbelt så høy som den andre. Fyll den lille med vann og tøm i den store: Det må åtte til. «Dobbelt så stor» om høyden er åtte ganger så mye om vekten. Slik er det med båtene også.`),
      O(4, D`En rund bordplate skal ha dobbelt så god plass som en på 80 cm i diameter. Holder det med 120 cm?`, D`$120:80=1,5$, og $1,5^2=2,25$. Ja, det er litt mer enn dobbelt så stort areal. 113 cm holder ($80\cdot \sqrt{2}$). Regnes plassen i stoler rundt kanten, må diameteren være 160 cm.`),
      O(5, D`Et rektangel har omkrets $p$. Skriv et uttrykk for det største arealet det kan ha. Finn det tilsvarende for en sirkel, og regn ut hvor mange prosent mer sirkelen gir.`, D`Kvadrat: $\frac{p^2}{16}$. Sirkel: $r=\frac{p}{2\pi}$, og arealet er $\frac{p^2}{4\pi}$. Forholdet er $\frac{16}{4\pi}=\frac{4}{\pi}\approx 1,27$, altså 27 % mer, uansett hvor stor $p$ er.`),
      O(5, D`Finn to gjenstander hjemme som har samme form, men ulik størrelse: skjeer, gryter, bokser. Mål en lengde på begge, regn ut hva forholdet mellom vektene eller volumene skulle vært, og kontroller med vekt eller vann. Forklar avviket.`, D`Åpen oppgave. Ofte er den store lettere enn regelen sier, fordi tykkelsen på materialet er omtrent lik i begge. Rominnholdet passer som regel bedre enn vekten.`)
    ] }
  ],
  samf: KKK(),
  sam: [
    D`Ganges alle lengder med $k$, ganges arealer med $k^2$ og volumer med $k^3$.`,
    D`Endres bare noen av målene, ganger du inn hver faktor i formelen. Et mål i andre potens, som radien, teller to ganger.`,
    D`Prosentendringer på to sider ganges sammen som vekstfaktorer. De kan ikke legges sammen.`,
    D`Små ting har stor overflate i forhold til volumet. Store ting har liten.`,
    D`Av rektangler med samme omkrets har kvadratet størst areal. Avviker sidene med $d$, mister du $d^2$.`,
    D`«Dobbelt så stort» betyr ingenting før du vet om det gjelder lengde, areal eller volum.`] }
]];
}
