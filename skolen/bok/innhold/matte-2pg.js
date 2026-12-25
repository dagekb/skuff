/* Lærebok: Matematikk 2P, kapittel 7: målestokk, formlikhet, praktisk geometri og arbeidstegninger. Tegnesakene og tallene i den røde tråden står i matte-2p.js.
   Figurene laget med skala(bredde, høyde i mm) måler riktig når boka skrives ut på A4 i full størrelse (100 %). Tjuekroningen er 27,5 mm (Norges Bank).
   Trappeformelen 2 opptrinn + 1 inntrinn = 620 ± 20 mm: veiledningen til TEK17 § 12-14. */
{
const { D, K, n1, tx, L, R, C, P, svg, maal, graf, geo, stang, skala, tabell, stolper, O, paastand, dom } = BOKER["matte-2p"].hj;
const H = (x, y, u, m = {}) => F.tx(x, y, u, { s: 15, v: 500, ...m });
// Mørkerommet i plan, 1 : 50. 4200 x 3000 mm er 84 x 60 mm på arket
const plan = skala(118, 83, m => { const x = 18, y = 12, b = 84, h = 60, v = m(1.6); let s = `<path d="M${m(x)} ${m(y)}H${m(x + b)}V${m(y + h)}H${m(x + 26)}M${m(x + 8)} ${m(y + h)}H${m(x)}V${m(y)}" fill="none" stroke="${K}" stroke-width="${v}" stroke-linecap="square"/>`; s += P(`M${m(x + 8)} ${m(y + h)}V${m(y + h - 18)}A${m(18)} ${m(18)} 0 0 1 ${m(x + 26)} ${m(y + h)}`, "none", { b: 1.4 }); s += R(m(x + 1), m(y + 1), m(b - 2), m(12), "bla", { o: .2 }) + H(m(x + b / 2), m(y + 9), "benk"); s += R(m(x + 34), m(y + 26), m(32), m(18), "gul", { o: .3 }) + H(m(x + 50), m(y + 37), "bord"); return s + maal(m(x), m(5), m(x + b), m(5), "4200", { dy: -4, s: 15.5 }) + maal(m(9), m(y), m(9), m(y + h), "3000", { dx: -4, dy: 22, s: 15.5, a: "middle" }).replace(/<text /, `<text transform="rotate(-90 ${m(5)} ${m(y + h / 2)})" `) + maal(m(x + 8), m(y + h + 5), m(x + 26), m(y + h + 5), "900", { dy: 17, s: 15.5 }); }, "Plantegning av et rom på 4200 x 3000 mm i målestokk 1 : 50, med benk, bord og en dør på 900 mm");
const mynt = skala(120, 32, m => C(m(60), m(16), m(13.75), "gul", { o: .5, b: 1.6 }) + F.tx(m(60), m(18), "20", { s: 26 }) + maal(m(60 - 13.75), m(16), m(20), m(16), "", {}) + H(m(18), m(17.5), "27,5 mm", { a: "end" }) + H(m(80), m(17.5), "målestokk 1 : 1", { a: "start" }), "En sirkel med diameter 27,5 mm, like stor som en tjuekroning");
// Kart 1 : 20 000. Trykkeriet (20, 58), skolen (84, 58): 64 mm. Kaia (20, 10): 48 mm fra trykkeriet
const kart = skala(130, 78, m => { let s = P(`M0 0H${m(130)}V${m(16)}Q${m(96)} ${m(24)} ${m(66)} ${m(14)}Q${m(40)} ${m(4)} 0 ${m(12)}Z`, "bla", { o: .28, k: "none" }) + `<path d="M${m(108)} ${m(78)}Q${m(100)} ${m(50)} ${m(112)} ${m(34)}Q${m(118)} ${m(26)} ${m(110)} ${m(18)}" fill="none" stroke="${FARGE.bla}" stroke-width="7" stroke-opacity=".45"/>`; s += L(m(20), m(60), m(84), m(60), { b: 2.6 }) + L(m(20), m(60), m(20), m(12), { b: 2.6 }) + L(m(84), m(60), m(130), m(66), { b: 2.6 }); [[20, 60, "trykkeriet", "start", 3, 6], [84, 60, "skolen", "middle", 0, 7], [20, 12, "kaia", "start", 3, 1.5]].forEach(([x, y, t, a, dx, dy]) => { s += C(m(x), m(y), 5, "rod") + H(m(x + dx), m(y + dy), t, { a }); }); s += H(m(100), m(9), "fjorden", { s: 15.5 }); return s + `<rect x="1" y="1" width="${m(130) - 2}" height="${m(78) - 2}" fill="none" stroke="${K}" stroke-width="1.6"/>` + H(m(127), m(75), "1 : 20 000", { a: "end" }); }, "Kart over Elvestrand i målestokk 1 : 20 000. Fra trykkeriet er det 64 mm til skolen og 48 mm til kaia");
// Scenen i plan og fra siden, 1 : 50. 3600 x 2400 mm er 72 x 48 mm
const scene = skala(108, 88, m => { const x = 20, y = 12, b = 72, h = 48; let s = R(m(x), m(y), m(b), m(h), "gul", { o: .16, b: 2.4 }); for (let i = 0; i < 7; i++) s += R(m(x + i * 12 - (i ? (i === 6 ? 1 : .5) : 0)), m(y), m(1), m(h), "graa", { o: .5, b: 1 }); s += R(m(x), m(y), m(b), m(1), "graa", { o: .5, b: 1 }) + R(m(x), m(y + h - 1), m(b), m(1), "graa", { o: .5, b: 1 }); s += maal(m(x), m(6), m(x + b), m(6), "3600", { dy: -4, s: 15.5 }) + maal(m(x + 12), m(y + 22), m(x + 24), m(y + 22), "600", { dy: -5, s: 15.5 }) + maal(m(12), m(y), m(12), m(y + h), "2400", { dx: 0, dy: 0, s: 15.5 }).replace(/<text /, `<text transform="rotate(-90 ${m(10)} ${m(y + h / 2)})" `); const z = 72; s += R(m(x), m(z), m(b), m(6), "gul", { o: .3, b: 2.2 }) + maal(m(x + b + 4), m(z), m(x + b + 4), m(z + 6), "", {}) + H(m(x + b + 6), m(z + 4.6), "300", { a: "start", s: 15.5, f: "rod" }) + H(m(x), m(z - 3), "sett fra siden", { a: "start" }); return s; }, "Arbeidstegning av en scene på 3600 x 2400 mm og 300 mm høy, i målestokk 1 : 50, med bjelker for hver 600 mm");
// Trapp med 15 opptrinn à 180 og 14 inntrinn à 260, 1 : 50: 72,8 x 54 mm
const trapp = skala(112, 74, m => { const x = 14, y = 62, i = 5.2, o = 3.6; let d = `M${m(x)} ${m(y)}`; for (let j = 0; j < 15; j++) d += `V${m(y - o * (j + 1))}` + (j < 14 ? `H${m(x + i * (j + 1))}` : ""); return P(d + `H${m(x + i * 14 + 10)}`, "none", { b: 2.4 }) + L(m(4), m(y), m(x + 84), m(y), { b: 2.4 }) + maal(m(x + 84), m(y), m(x + 84), m(y - 54), "", {}) + H(m(x + 86), m(y - 26), "2700", { a: "start", f: "rod", s: 15.5 }) + maal(m(x), m(y + 5), m(x + 72.8), m(y + 5), "3640", { dy: 18, s: 15.5 }); }, "Trapp i målestokk 1 : 50, sett fra siden. Høyden er 2700 mm og lengden 3640 mm, med 15 opptrinn");
// To formlike rettvinklede trekanter ved siden av hverandre: pinne og tre
const tre = svg(480, 236, L(10, 200, 470, 200) + P("M40 200V20L270 200", "none", { f: "graa", b: 1.8 }) + L(40, 200, 40, 40, { b: 7, f: "graa" }) + C(40, 52, 34, "gronn", { o: .4, k: "gronn" }) + P("M350 200V155L407.5 200", "none", { b: 1.8 }) + L(350, 200, 350, 155, { b: 5, f: "oransje" }) + maal(40, 216, 270, 216, "6,9 m", { dy: 18 }) + maal(350, 216, 407.5, 216, "1,8 m", { dy: 18 }) + tx(338, 182, "1,4 m", { s: 16, a: "end", f: "rod" }) + tx(88, 30, "x", { s: 20, f: "rod" }) + tx(200, 124, "sol", { s: 15.5 }) + L(218, 118, 246, 140, { pil: true, b: 2, f: "oransje" }), "Et tre med skygge på 6,9 m og en pinne på 1,4 m med skygge på 1,8 m. Trekantene er formlike", 560);
// A-formatene lagt inni hverandre
const aform = svg(330, 456, [["A0", 0, 0, 841, 1189]].map(() => { const k = 440 / 1189, x0 = 8, y0 = 8; let s = "", x = 0, y = 0, b = 841, h = 1189; const f = ["bla", "gul", "oransje", "gronn", "lilla", "rod"]; s += R(x0, y0, b * k, h * k, "none", { b: 2.2 }); for (let i = 1; i <= 6; i++) { if (i % 2) { h /= 2; s += R(x0 + x * k, y0 + y * k, b * k, h * k, f[i - 1], { o: .26 }) + F.tx(x0 + (x + b / 2) * k, y0 + (y + h / 2) * k + 7, "A" + i, { s: Math.max(15, 30 - i * 3) }); y += h; } else { b /= 2; s += R(x0 + x * k, y0 + y * k, b * k, h * k, f[i - 1], { o: .26 }) + F.tx(x0 + (x + b / 2) * k, y0 + (y + h / 2) * k + 7, "A" + i, { s: Math.max(15, 30 - i * 3) }); x += b; } } return s; }).join(""), "Et A0-ark delt i to A1. Den ene A1 er delt i to A2, og slik fortsetter det til A6", 300);
BOKER["matte-2p"].mer = [...(BOKER["matte-2p"].mer || []), () => [
/* ============================================================ Kapittel 7 */
{ navn: "Formlikhet og målestokk", laer: [
    "Regne mellom kart, tegning og virkelighet, og finne målestokken",
    "Forklare hva som skjer med areal og volum når alle lengder ganges med det samme tallet",
    "Bruke formlikhet til å finne mål du ikke kan måle",
    "Regne ut det du trenger til en vegg, et gulv, en trapp og et tak",
    "Lese og lage en arbeidstegning i riktig målestokk"],
  inn: [D`Siste episode skulle ha publikum, og den skulle gå i trykkeriet. Det betydde plakater. Den som ble sendt til biblioteket for å kopiere, kom tilbake med en påstand fra bibliotekaren:`,
    { f: paastand(7) },
    D`Tarjei syntes den var for enkel til en hel episode. Men så skulle han bygge en scene og Jon Isak ville lage en modell av mikrofonen i tre, og da ble «dobbelt så stort» plutselig et dyrt spørsmål. Dobbelt så stort *hva*?

    Mange av tegningene i dette kapittelet er laget i riktig målestokk. Skriver du ut boka på A4 i full størrelse (100 %), kan du måle på dem med linjal. På en skjerm går det ikke, for der bestemmer skjermen størrelsen.`,
    { f: mynt, t: "Legg en tjuekroning på sirkelen. Passer den, er arket skrevet ut i riktig størrelse." }],
  del: [
/* ---------------------------------------------------------------- 7A */
  { navn: "Målestokk, areal og volum", ferd: ["m11-malestokk"], antall: 1, inn: [
      D`**Målestokken** sier hvor mange ganger lengre virkeligheten er enn tegningen. 1 : 20 000 betyr at 1 cm på kartet er 20 000 cm i terrenget. Det er 200 m. Du slipper å velge mellom cm og mm, for forholdet er det samme uansett enhet.`,
      { f: kart, t: "Elvestrand i målestokk 1 : 20 000." },
      { eks: D`På kartet er det 64 mm fra trykkeriet til skolen. Hvor langt er det i virkeligheten?`, los: [
        D`Fra kart til virkelighet ganger vi: $64\text{ mm}\cdot 20\,000=1\,280\,000$ mm.`,
        D`Gjør om: $1\,280\,000$ mm $=1\,280$ m, for det er 1 000 mm i en meter.`,
        D`Det er omtrent 1,3 km. Rimelig? Ja, 1 cm er 200 m, og 6,4 cm er litt over 6 slike.`] },
      { regel: D`$$\text{virkelighet}=\text{tegning}\cdot\text{målestokktallet}$$

        $$\text{tegning}=\frac{\text{virkelighet}}{\text{målestokktallet}}$$

        For å finne målestokken gjør du begge lengdene om til samme enhet, og deler virkeligheten på tegningen.`, navn: "Fra tegning til virkelighet og tilbake" },
      { eks: D`Et rom er 4,8 m langt. På tegningen er det 96 mm. Hva er målestokken?`, los: [
        D`Samme enhet: 4,8 m er 4 800 mm.`,
        D`$\frac{4\,800}{96}=50$. Målestokken er 1 : 50.`] },
      D`Er tegningen *større* enn virkeligheten, står det største tallet først. En skrue tegnet i 5 : 1 er fem ganger så lang på arket som i hånda. Tjuekroningen i begynnelsen av kapittelet er tegnet i 1 : 1.

      Målestokken bestemmer også hvor nøyaktig du kan lese av. Med linjal treffer du kanskje på en millimeter. På kartet over Elvestrand er det 20 meter. På et turkart i 1 : 50 000 er det 50 meter, og en liten bekk er tegnet mye bredere enn den er, for ellers ville du ikke ha sett den. Svar derfor ikke med flere sifre enn du kan stå for: «omtrent 1,3 km» er et bedre svar enn «1 283 m».

      ### Når noe blir dobbelt så stort
      Ta et kvadrat, og gjør sidene dobbelt så lange. Da får du plass til fire av det opprinnelige kvadratet, ikke to. Det skjer fordi arealet vokser i *to* retninger. En terning vokser i *tre*, så der blir det plass til åtte.`,
      { f: svg(480, 176, R(14, 104, 50, 50, "bla", { o: .34 }) + [0, 1].map(i => [0, 1].map(j => R(104 + i * 50, 54 + j * 50, 50, 50, "bla", { o: .34 })).join("")).join("") + F.tx(39, 172, "1", { s: 16 }) + F.tx(154, 172, "4", { s: 16 }) + (() => { const kub = (x, y, a) => { const d = a * .42; return P(`M${x} ${y}l${d} ${-d}h${a}v${a}l${-d} ${d}h${-a}z`, "var(--kort)", { o: 1 }) + P(`M${x} ${y}h${a}v${a}h${-a}z`, "oransje", { o: .34 }) + P(`M${x} ${y}l${d} ${-d}h${a}l${-d} ${d}z`, "oransje", { o: .2 }) + P(`M${x + a} ${y}l${d} ${-d}v${a}l${-d} ${d}z`, "oransje", { o: .5 }); }; let s = kub(258, 114, 40); const d = 40 * .42; [1, 0].forEach(z => [0, 1].forEach(yy => [0, 1].forEach(xx => { s += kub(348 + xx * 40 + z * d, 114 - yy * 40 - z * d, 40); }))); return s + F.tx(282, 172, "1", { s: 16 }) + F.tx(398, 172, "8", { s: 16 }); })(), "Et kvadrat med doble sider er fire kvadrater. En terning med doble sider er åtte terninger", 560), t: "Dobbel lengde gir fire ganger så stort areal og åtte ganger så stort volum." },
      { regel: D`Ganges alle lengder med $k$, blir

        - alle **arealer** ganget med $k^2$
        - alle **volumer** ganget med $k^3$

        Vinklene endrer seg ikke.`, navn: "Lengde, areal og volum" },
      { eks: D`En modell av en fiskebåt er laget i 1 : 25. Modellen er 48 cm lang, har 9 dm² skrog som skal males, og lasterommet tar 0,8 liter. Hva er målene på den ekte båten?`, los: [
        D`Lengde: $48\text{ cm}\cdot 25=1\,200$ cm $=12$ m.`,
        D`Areal: $9\cdot 25^2=9\cdot 625=5\,625$ dm². Det er 100 dm² i 1 m², så det blir 56,25 m².`,
        D`Volum: $0,8\cdot 25^3=0,8\cdot 15\,625=12\,500$ liter $=12,5$ m³.`] },
      { feil: D`Tomta er 6 cm² på et kart i 1 : 1 000. Da er den $6\cdot 1\,000=6\,000$ cm², altså 0,6 m².`, rett: D`Svaret avslører seg selv, for ingen selger 0,6 m². Arealet skal ganges med $1\,000^2$: $6\cdot 1\,000\,000=6\,000\,000$ cm² $=600$ m². Eller gjør det slik: 1 cm er 10 m, så 1 cm² er $10\cdot 10=100$ m².` },
      D`Den siste måten er ofte tryggest. Gjør først om 1 cm på kartet til meter, og tenk så på hva én rute på 1 cm² er i virkeligheten.`,
      { tenk: D`En pizza med diameter 40 cm koster 260 kr, og en med diameter 30 cm koster 170 kr. Hvilken gir mest for pengene?`, svar: D`Lengdefaktoren er $\frac{40}{30}\approx 1,33$ og arealfaktoren $1,33^2\approx 1,78$. Prisfaktoren er $\frac{260}{170}\approx 1,53$. Du får 78 % mer pizza for 53 % mer penger, så den store er billigst per bit.` }
    ], oppg: [
      O(1, D`Et kart har målestokk 1 : 50 000. Hvor langt er: a) 1 cm b) 7 cm c) 2,5 mm?`, D`a) 500 m b) 3,5 km c) 125 m`),
      O(1, D`Du skal tegne en hage på 18 m × 12 m i målestokk 1 : 200. Hvor lange blir sidene på arket?`, D`9 cm og 6 cm`),
      O(2, D`To byer ligger 34 km fra hverandre. På et kart er det 8,5 cm. Finn målestokken.`, D`$\frac{3\,400\,000}{8,5}=400\,000$, altså 1 : 400 000.`),
      O(2, D`Alle sidene i en eske blir tre ganger så lange. Hvor mange ganger så store blir: a) overflaten b) volumet?`, D`a) 9 ganger b) 27 ganger`),
      O(3, D`Se på kartet over Elvestrand. Det er 48 mm fra trykkeriet til kaia. Du går 5 km/h. Hvor lang tid tar det å gå fra kaia via trykkeriet til skolen?`, D`$(48+64)\cdot 20\,000=2\,240\,000$ mm $=2,24$ km. $\frac{2,24}{5}=0,448$ timer, omtrent 27 minutter.`),
      O(3, D`En innsjø dekker 14 cm² på et kart i målestokk 1 : 50 000. Hvor mange kvadratkilometer er den?`, D`1 cm er 0,5 km, så 1 cm² er 0,25 km². $14\cdot 0,25=3,5$ km².`),
      O(4, D`Et akvarium rommer 60 liter. Et annet har samme form, men er 50 % lengre i alle retninger. a) Hvor mye rommer det? b) Glasset i det lille koster 400 kr, og prisen følger arealet. Hva koster glasset i det store?`, D`a) $60\cdot 1,5^3=202,5$ liter. b) $400\cdot 1,5^2=900$ kr.`),
      O(5, D`En flaske rommer 0,5 liter. En annen har samme form og rommer 1,5 liter. Hvor mange ganger så høy er den? Hvor mange ganger mer plast trengs det, hvis plasten er like tykk?`, D`$k^3=3$ gir $k=\sqrt[3]{3}\approx 1,44$. Arealet er $k^2\approx 2,08$ ganger så stort. Den store flaska rommer tre ganger så mye med bare litt over dobbelt så mye plast.`)
    ] },
/* ---------------------------------------------------------------- 7B */
  { navn: "Formlike figurer", ferd: ["m12p-formlikhet"], antall: [1, 1, 1, 1, 1], inn: [
      D`To figurer er **formlike** når de har samme form, men kan ha ulik størrelse. Et kart er formlikt med terrenget, og et bilde på mobilen er formlikt med det samme bildet på en skjerm. Da er alle vinklene like, og alle lengdene i den ene er ganget med det *samme tallet*. Det tallet heter **forholdet**.`,
      { regel: D`Er to figurer formlike, er forholdet mellom sider som hører sammen, det samme overalt:

        $$\frac{\text{side i den ene}}{\text{samme side i den andre}}=k$$

        I to **trekanter** er det nok at vinklene er parvis like. Da er de formlike.`, navn: "Formlikhet" },
      D`### Mål uten å klatre
      Det er vanskelig å måle høyden på et tre med målebånd. Skyggen er lett. Sola står så langt borte at strålene er så godt som parallelle. Da lager treet og skyggen en trekant med de samme vinklene som en pinne og skyggen dens.`,
      { f: tre, t: "Målt på samme tidspunkt, på flat mark." },
      { eks: D`En pinne på 1,4 m kaster en skygge på 1,8 m. Treet kaster en skygge på 6,9 m. Hvor høyt er treet?`, los: [
        D`Trekantene er formlike, så forholdet mellom høyde og skygge er likt: $\frac{x}{6,9}=\frac{1,4}{1,8}$.`,
        D`Gang med 6,9 på begge sider: $x=\frac{1,4}{1,8}\cdot 6,9\approx 5,4$.`,
        D`Treet er omtrent 5,4 m. Rimelig? Skyggen til treet er nesten fire ganger så lang som skyggen til pinnen, og $4\cdot 1,4=5,6$.`] },
      { feil: D`Et foto på 10 cm × 15 cm er formlikt med en ramme på 15 cm × 20 cm, for begge sidene er 5 cm lengre.`, rett: D`Formlikhet handler om å *gange*, ikke legge til. $\frac{15}{10}=1,5$, men $\frac{20}{15}\approx 1,33$. Bildet passer ikke uten å bli beskåret. En ramme på 15 cm × 22,5 cm ville passet.` },
      D`### Arket som er formlikt med seg selv
      Brett et A4-ark på midten, så får du et A5-ark. Det har *samme form* som A4. Prøver du det samme med et vanlig foto, går det ikke. Hvorfor virker det med A4?`,
      { f: aform, t: "A0 er 1 m². Hvert format er halvparten av det forrige." },
      { eks: D`Et ark har bredde 1 og lengde $x$. Når det brettes på midten, skal det nye arket ha samme form. Finn $x$.`, los: [
        D`Det nye arket har bredde $\frac{x}{2}$ og lengde 1.`,
        D`Samme form betyr at lengde delt på bredde er likt: $\frac{x}{1}=\frac{1}{\frac{x}{2}}$, altså $x=\frac{2}{x}$.`,
        D`Gang med $x$: $x^2=2$, så $x=\sqrt{2}\approx 1,414$.`,
        D`Kontroll: A4 er 210 mm × 297 mm, og $\frac{297}{210}\approx 1,414$.`] },
      D`### Tyngre enn du tror
      Jon Isak ville lage en modell av mikrofonen i tre, til å stå på scenen. Han hadde laget en liten på 12 cm. Den veide 150 gram. «Vi trenger en som er dobbelt så høy», sa han. «Da veier den 300 gram.» Eldbjørg hadde boka i fanget og skrev uten å se ned.

      Er modellen dobbelt så høy og har samme form, er den også dobbelt så bred og dobbelt så dyp. Vekta følger *volumet*, og det blir $2^3=8$ ganger så stort. Den nye veier $150\cdot 8=1\,200$ gram.`,
      { tab: [["Høyde", "Overflate (lakk)", "Vekt"], ["12 cm", "1 gang", "150 g"], ["24 cm", "4 ganger", "1 200 g"], ["36 cm", "9 ganger", "4 050 g"], ["120 cm", "100 ganger", "150 kg"]], t: "Den samme formen i fire størrelser. Det forklarer hvorfor store skulpturer ofte er hule." },
      { eks: D`To formlike kaffebeger rommer 2,5 dl og 4 dl. Det minste er 9 cm høyt. Hvor høyt er det største?`, los: [
        D`Volumfaktoren er $\frac{4}{2,5}=1,6$, så $k^3=1,6$.`,
        D`$k=\sqrt[3]{1,6}\approx 1,17$.`,
        D`Høyden er $9\cdot 1,17\approx 10,5$ cm. Bare halvannen centimeter mer gir 60 % mer kaffe.`] },
      { tenk: D`Er alle kvadrater formlike? Er alle rektangler?`, svar: D`Alle kvadrater er det, for alle sidene er like og alle vinklene er 90°. Rektangler er det ikke. En dør og et fotballmål er begge rektangler, men har helt ulik form.` }
    ], oppg: [
      O(1, D`To formlike trekanter har sidene 6, 8 og 10 cm, og 9, $x$ og $y$ cm, der 6 og 9 hører sammen. Finn $x$ og $y$.`, D`$k=1,5$. $x=12$ cm og $y=15$ cm.`),
      O(1, D`Er de formlike? a) Rektangler på 4 × 6 og 10 × 15. b) Rektangler på 5 × 8 og 7 × 10.`, D`a) Ja, forholdet er 2,5 begge veier. b) Nei, 1,4 og 1,25.`),
      O(2, D`Et hus kaster en skygge på 11,2 m. Samtidig kaster Nora, som er 1,68 m, en skygge på 2,1 m. Hvor høyt er huset?`, D`$\frac{1,68}{2,1}\cdot 11,2=8,96$ m, omtrent 9 m.`),
      O(3, D`Et bilde er 4 000 × 3 000 piksler. Du skal skrive det ut 30 cm bredt. a) Hvor høyt blir det? b) Rammen er 30 cm × 20 cm. Hvor mange centimeter må du kutte av høyden?`, D`a) $\frac{3\,000}{4\,000}\cdot 30=22,5$ cm b) 2,5 cm`),
      O(3, D`En tennisball har diameter 6,7 cm, og en basketball 24 cm. Hvor mange ganger så stort volum har basketballen?`, D`$k=\frac{24}{6,7}\approx 3,58$ og $k^3\approx 46$. Omtrent 46 ganger.`),
      O(4, D`En snømann på 1,2 m veier 90 kg. Barna i nabolaget vil lage verdens største og snakker om en med samme form på 6 m. Hva vil den veie?`, D`$k=5$ og $k^3=125$. $90\cdot 125=11\,250$ kg, altså over 11 tonn.`),
      O(4, D`En stige står mot en vegg. En person som er 1,75 m høy, står 0,6 m fra der stigen treffer bakken, og toppen av hodet berører akkurat stigen. Stigen står 1,5 m fra veggen nederst. Hvor høyt når den?`, D`$\frac{x}{1,5}=\frac{1,75}{0,6}$ gir $x\approx 4,4$ m.`),
      O(5, D`Kaffen koster 32 kr for 2,5 dl og 42 kr for 4 dl. Begrene er formlike. a) Hvilket er billigst per desiliter? b) Koppene får en papphylse, og prisen på den følger arealet. Hvor mange prosent mer papp trengs til den store?`, D`a) 12,80 kr og 10,50 kr per dl. Det store. b) $k^2=1,6^{\frac{2}{3}}\approx 1,37$, altså 37 % mer.`)
    ] },
/* ---------------------------------------------------------------- 7C */
  { navn: "Vegg, gulv, tak og trapp", ferd: ["m11-geometri"], antall: [1, 1, 1, 1, 0], inn: [
      D`Mørkerommet skulle males før siste episode. Tarjei stakk innom med tommestokken og kom tilbake med tre tall: 4,2 m langt, 3,0 m bredt og 2,3 m under taket. Det holder til å regne ut det meste som skal gjøres i et rom.`,
      { eks: D`Hvor mye maling trengs det til veggene? Døra er 0,9 m × 2,0 m. En liter dekker 8 m², og det skal males to strøk.`, los: [
        D`Alle fire veggene til sammen er ett langt rektangel: $2\cdot(4,2+3,0)=14,4$ m langt og 2,3 m høyt. $14,4\cdot 2,3=33,12$ m².`,
        D`Trekk fra døra: $33,12-0,9\cdot 2,0=31,32$ m².`,
        D`To strøk: $2\cdot 31,32=62,64$ m². $\frac{62,64}{8}\approx 7,83$ liter.`,
        D`Selges malingen i bokser på 2,7 liter, trenger de $\frac{7,83}{2,7}=2,9$, altså 3 bokser. Rund alltid *opp* når du skal ha nok.`] },
      { tab: [["Figur", "Formel"], ["Rektangel, areal", "$A=l\\cdot b$"], ["Trekant, areal", "$A=\\frac{g\\cdot h}{2}$"], ["Sirkel, areal", "$A=\\pi r^2$"], ["Sirkel, omkrets", "$O=2\\pi r$"], ["Prisme og sylinder, volum", "$V=G\\cdot h$"], ["Rettvinklet trekant", "$a^2+b^2=c^2$"]], t: "$G$ er grunnflaten. I den siste er $c$ den lengste siden, hypotenusen." },
      { feil: D`En rund gryte er 24 cm i diameter og 15 cm høy. Volumet er $\pi\cdot 24^2\cdot 15$.`, rett: D`I formelen står *radius*, og den er 12 cm. $\pi\cdot 12^2\cdot 15\approx 6\,786$ cm³ $\approx 6,8$ liter. Bruker du diameteren, blir svaret fire ganger for stort. Der har du $k^2$ igjen.` },
      D`### Taket
      Pytagoras' setning er arbeidshesten på en byggeplass. Et saltak på en garasje består av to like halvdeler. Er garasjen 7,2 m bred og mønet 1,5 m høyere enn veggen, er hver **sperre** hypotenusen i en trekant med sidene 3,6 m og 1,5 m.`,
      { f: svg(440, 190, P("M40 130L220 55L400 130", "none", { b: 5 }) + L(40, 130, 400, 130, { b: 2 }) + L(40, 130, 40, 180, { b: 4 }) + L(400, 130, 400, 180, { b: 4 }) + L(220, 55, 220, 130, { stiplet: true, f: "rod", b: 2 }) + tx(210, 104, "1,5 m", { s: 16, f: "rod", a: "end" }) + maal(222, 146, 398, 146, "3,6 m", { dy: 20 }) + tx(332, 82, "x", { s: 20, f: "oransje" }) + P("M220 118h12v12", "none", { b: 1.6 }), "Garasjetak med halv bredde 3,6 m og høyde 1,5 m. Sperra er x", 500), t: "Halve taket er en rettvinklet trekant." },
      { eks: D`Hvor lange må sperrene være når de skal stikke 0,5 m utenfor veggen, målt langs taket?`, los: [
        D`$x^2=3,6^2+1,5^2=12,96+2,25=15,21$`,
        D`$x=\sqrt{15,21}=3,9$ m`,
        D`Med utstikket: $3,9+0,5=4,4$ m.`,
        D`Er taket 6 m langt, er det $2\cdot 4,4\cdot 6=52,8$ m² som skal tekkes.`] },
      D`### Er hjørnet rett?
      Pytagoras virker også baklengs. Er sidene 3, 4 og 5, *må* vinkelen mellom de to korteste være rett. Snekkere måler derfor 3 meter ut den ene veggen og 4 meter ut den andre. Er det nøyaktig 5 meter mellom merkene, er hjørnet på 90°. Er rommet lite, brukes 60, 80 og 100 cm. Det er den samme trekanten i mindre målestokk, og formlike trekanter har like vinkler. Slik henger de to delkapitlene sammen.

      ### Trappa
      En trapp som er feil med en centimeter, merker du i knærne. **Opptrinnet** er høyden på hvert trinn, og **inntrinnet** er dybden du setter foten på. Veiledningen til byggteknisk forskrift (TEK17) har en formel for trapper som er gode å gå i:

      $$2\cdot\text{opptrinn}+1\cdot\text{inntrinn}=620\text{ mm}\;\pm\;20\text{ mm}$$

      620 mm er omtrent lengden på et vanlig skritt.`,
      { eks: D`Høyden fra kjelleren til trykkeriet er 2 700 mm. Foreslå en trapp, og finn hvor lang den blir.`, los: [
        D`Prøv 15 opptrinn: $\frac{2\,700}{15}=180$ mm.`,
        D`Inntrinn: $620-2\cdot 180=260$ mm.`,
        D`Det er ett inntrinn mindre enn opptrinn, for det siste steget er gulvet oppe: $14\cdot 260=3\,640$ mm.`,
        D`Er det ikke plass til 3,64 m, kan de prøve 14 opptrinn på 193 mm. Formelen gir da inntrinn på 234 mm, men forskriften krever minst 250. Med 250 mm blir summen $2\cdot 193+250=636$ mm, og det er innenfor. Trappa blir $13\cdot 250=3\,250$ mm lang, altså kortere og brattere.`] },
      { f: trapp, t: "Trappa i målestokk 1 : 50. Den er 72,8 mm lang og 54 mm høy på arket." },
      { tenk: D`Hvor lang er skrålinja langs trappa fra nederst til øverst, når den er 2,70 m høy og 3,64 m lang?`, svar: D`$\sqrt{2,70^2+3,64^2}\approx 4,53$ m. Så langt må rekkverket minst være.` }
    ], oppg: [
      O(1, D`Et gulv er 5,2 m × 3,5 m. Parketten selges i pakker på 2,2 m². Hvor mange pakker trengs med 10 % ekstra til kapp?`, D`$18,2\cdot 1,1=20,02$ m². $\frac{20,02}{2,2}=9,1$, altså 10 pakker.`),
      O(1, D`I en rettvinklet trekant er de to korteste sidene 5 m og 12 m. Finn den lengste.`, D`$\sqrt{25+144}=13$ m`),
      O(2, D`En regntønne er en sylinder med radius 0,45 m og høyde 1,2 m. Hvor mange liter rommer den?`, D`$\pi\cdot 0,45^2\cdot 1,2\approx 0,763$ m³, altså omtrent 763 liter.`),
      O(2, D`En TV er oppgitt til 55 tommer. Det er diagonalen, og 1 tomme er 2,54 cm. Bredden er 121,8 cm. Finn høyden.`, D`Diagonalen er 139,7 cm. $\sqrt{139,7^2-121,8^2}\approx 68,4$ cm.`),
      O(3, D`En terrasse er et rektangel på 6 m × 4 m der det er spart ut et blomsterbed formet som en kvart sirkel med radius 2 m i det ene hjørnet. Finn arealet av terrassen.`, D`Kvartsirkelen er $\frac{\pi\cdot 2^2}{4}\approx 3,14$ m². Arealet er $24-3,14\approx 20,9$ m².`),
      O(3, D`Finn opptrinn og inntrinn for en trapp som skal være 2 550 mm høy med 15 opptrinn. Bruk trappeformelen.`, D`Opptrinn 170 mm. Inntrinn $620-340=280$ mm. (Alt fra 260 til 300 mm er innenfor.)`),
      O(4, D`Naboen har støpt en platting på 3,0 m × 5,0 m. Den ene diagonalen er 5,86 m og den andre 5,80 m. Er hjørnene rette? Forklar.`, D`I et rektangel er begge diagonalene $\sqrt{34}\approx 5,83$ m. Her er de ulike, med 6 cm forskjell, så plattingen er litt skjev.`),
      O(5, D`Du har 24 m gjerde og vil lage et rektangel med størst mulig areal inntil en husvegg, så du bare trenger gjerde på tre sider. Prøv deg fram i en tabell. Hvilke mål er best?`, D`Er dybden $x$, er lengden $24-2x$ og arealet $x(24-2x)$. $x=5$ gir 70, $x=6$ gir 72 og $x=7$ gir 70. Best er 6 m × 12 m, 72 m².`)
    ] },
/* ---------------------------------------------------------------- 7D */
  { navn: "Arbeidstegninger", ferd: ["m12p-tegning"], antall: [1, 1, 1, 1, 1], inn: [
      D`En **arbeidstegning** skal gjøre det mulig for en annen å lage det du har tenkt, uten å ringe deg. Derfor følger den faste regler:

      - Alle mål står i **millimeter**, uten enhet. 4200 betyr 4,2 meter.
      - Målene skrives på egne **målelinjer** ved siden av tegningen.
      - **Målestokken** står på arket.
      - Den kan ha flere **riss**: sett ovenfra (**plan**), forfra eller fra siden.`,
      { f: plan, t: "Mørkerommet sett ovenfra. Målestokk 1 : 50, alle mål i millimeter." },
      { eks: D`Benken er 12 mm dyp på tegningen, og bordet er 32 mm langt. Hvor store er de i virkeligheten?`, los: [
        D`Benken: $12\cdot 50=600$ mm, altså 60 cm.`,
        D`Bordet: $32\cdot 50=1\,600$ mm, altså 1,6 m.`,
        D`Er det skrevet et mål på tegningen, er det alltid *det* som gjelder. Papir kan krympe, og en skriver kan ha skalert arket.`] },
      D`### Velg målestokk
      Tegningen skal være stor nok til å leses og liten nok til å få plass. Et A4-ark er 210 mm × 297 mm, og med marger har du omtrent 190 mm × 270 mm å bruke.`,
      { eks: D`Et hus på 11,4 m × 8,2 m skal tegnes på et A4-ark. Hvilken av målestokkene 1 : 20, 1 : 50 og 1 : 100 passer best?`, los: [
        D`Lengden er 11 400 mm. 1 : 20 gir $\frac{11\,400}{20}=570$ mm. For stort.`,
        D`1 : 50 gir 228 mm × 164 mm. Det får plass når arket ligger på tvers, med litt rom til målelinjer rundt.`,
        D`1 : 100 gir 114 mm × 82 mm. Det får plass, men blir unødvendig lite.`,
        D`Vi velger 1 : 50.`] },
      { tab: [["Målestokk", "Brukes til", "1 mm på arket er"], ["1 : 1 og 1 : 5", "møbler og detaljer", "1 og 5 mm"], ["1 : 20", "et skap eller et bad", "2 cm"], ["1 : 50", "et rom eller en etasje", "5 cm"], ["1 : 100", "et hus", "10 cm"], ["1 : 1 000", "en tomt med nabolag", "1 m"]], t: "Vanlige valg. De er lette å regne med, og det er en grunn i seg selv." },
      D`### Fra tegning til handleliste
      Scenen til siste episode er 3 600 mm × 2 400 mm og 300 mm høy. Tarjei tegnet den på baksiden av et manus, og Jon Isak tegnet den på nytt i riktig målestokk.`,
      { f: scene, t: "Scenen. Målestokk 1 : 50, mål i millimeter. De grå strekene er bjelker som er 48 mm tykke." },
      { eks: D`Hvor mange meter bjelke går med, og hvor mange plater på 1 200 mm × 2 400 mm trengs til gulvet?`, los: [
        D`To lange bjelker, foran og bak: $2\cdot 3\,600=7\,200$ mm.`,
        D`Bjelkene på tvers står for hver 600 mm: $\frac{3\,600}{600}=6$ mellomrom, og det gir 7 bjelker. Tenk på et gjerde: Det er alltid én stolpe mer enn mellomrom.`,
        D`De på tvers ligger mellom de lange, så hver er $2\,400-2\cdot 48=2\,304$ mm. $7\cdot 2\,304=16\,128$ mm.`,
        D`Til sammen $7\,200+16\,128=23\,328$ mm, altså 23,3 m. Med 10 % til kapp: omtrent 25,7 m.`,
        D`Platene: $\frac{3\,600}{1\,200}=3$. Tre plater dekker gulvet nøyaktig. Det er derfor scenen har de målene.`] },
      D`Det siste er verdt å merke seg. Den som tegner, kan spare mye ved å vite hvilke mål materialene selges i. En scene på 3 700 mm × 2 500 mm hadde trengt en fjerde plate, og det meste av den ville blitt avkapp.

      Før han skrudde den sammen, målte Tarjei begge diagonalene. De skal være like lange, $\sqrt{3\,600^2+2\,400^2}\approx 4\,327$ mm. Er de ikke det, er ikke hjørnene rette.`,
      { feil: D`Gulvet er $3\,600\cdot 2\,400=8\,640\,000$, så det trengs 8 640 000 kvadratmeter.`, rett: D`Tallet er i kvadratmillimeter. Gjør om til meter først: $3,6\cdot 2,4=8,64$ m². Fra mm² til m² er det en million, ikke tusen.` },
      { gjor: D`Mål et rom hjemme eller på skolen. Tegn det i plan i målestokk 1 : 50 på et A4-ark, med dører, vinduer og to møbler. Skriv målene på egne målelinjer. Gi tegningen til en annen, og be om å få svar på to spørsmål du vet svaret på, for eksempel: Går det inn en seng på 1 400 mm × 2 000 mm langs vinduet?`, navn: "Tegn rommet" }
    ], oppg: [
      O(1, D`Gjør om: a) 2 750 mm til m b) 0,48 m til mm c) 3,2 m² til mm²`, D`a) 2,75 m b) 480 mm c) 3 200 000 mm²`),
      O(1, D`På en tegning i 1 : 20 er et skap 45 mm bredt og 90 mm høyt. Hva er målene i virkeligheten?`, D`900 mm × 1 800 mm`),
      O(2, D`Et gjerde på 14,4 m skal ha stolper for hver 1,8 m, også i begge endene. Hvor mange stolper trengs?`, D`$\frac{14,4}{1,8}=8$ mellomrom gir 9 stolper.`),
      O(2, D`Et rom er L-formet: et rektangel på 5 400 × 4 000 mm der et hjørne på 1 500 × 1 600 mm er kuttet bort. Finn gulvarealet i m² og omkretsen i m.`, D`$5,4\cdot 4,0-1,5\cdot 1,6=19,2$ m². Omkretsen er den samme som uten kuttet: 18,8 m.`),
      O(3, D`Mål på tegningen av mørkerommet (på papir), eller bruk at bordet er 32 mm × 18 mm på arket. Hvor stor er bordplata i m²? Hvor mye plass er det mellom bordet og benken, når avstanden på arket er 13 mm?`, D`1,6 m × 0,9 m = 1,44 m². Avstanden er 650 mm.`),
      O(3, D`Bjelkene til scenen koster 64 kr per meter, og platene 415 kr per stykk. Regn med 25,7 m bjelke. Hva koster materialene?`, D`$25,7\cdot 64+3\cdot 415=1\,644,80+1\,245=2\,889,80$ kr. Omtrent 2 900 kr.`),
      O(4, D`En balkong er 6,3 m × 2,1 m. Den skal tegnes på et A4-ark med minst 20 mm marg rundt. a) Hvilken av 1 : 20, 1 : 25 og 1 : 50 er den største som får plass? b) Hvor stor blir tegningen?`, D`Plassen er 170 mm × 257 mm. 1 : 20 gir 315 mm, for langt. 1 : 25 gir 252 mm × 84 mm. Den får akkurat plass på lengden.`),
      O(5, D`Lag en arbeidstegning av en kasse uten lokk: 600 mm lang, 400 mm bred og 300 mm høy, utvendig, av 18 mm tykke plater. Velg målestokk, og tegn tre riss. Lag kappeliste med mål på alle fem delene når bunnen ligger innenfor sidene.`, D`1 : 5 eller 1 : 10 passer. En løsning: to langsider $600\times 300$, to kortsider $364\times 300$ (mellom langsidene: $400-36$) og en bunn på $564\times 364$. Andre løsninger er også riktige. Kontroller at målene utvendig blir 600, 400 og 300.`)
    ] },
/* ---------------------------------------------------------------- 7E */
  { navn: "Dommen, og test deg selv", km: "KM453", inn: [
      D`På kopimaskinen på biblioteket står det *A4 → A3: 141 %*. Ikke 200 %. Det var der det begynte å bli interessant. Vi har alt vi trenger for å forklare det tallet.`,
      { eks: D`Hva skjer med lengder, areal og vekt når du kopierer fra A4 til A3? A4 er 210 mm × 297 mm, og A3 er 297 mm × 420 mm. Papiret veier 80 gram per kvadratmeter.`, navn: "Påstand 7", los: [
        D`Lengder: $\frac{297}{210}\approx 1,414$ og $\frac{420}{297}\approx 1,414$. Alle lengder blir 41 % lengre.`,
        D`Areal: $1,414^2\approx 2$. Arket er dobbelt så stort. Du kan legge to A4-ark side om side på et A3-ark.`,
        D`Vekt: A0 er 1 m², og A4 er en sekstendedel av det. $\frac{80}{16}=5$ gram. A3 veier 10 gram, for papiret er like tykt.`,
        D`En bokstav som er 4 mm høy på A4, er $4\cdot 1,414\approx 5,7$ mm på A3. Den er *ikke* 8 mm.`] },
      { f: svg(480, 236, R(20, 66, 105, 148.5, "bla", { o: .16, b: 2 }) + R(190, 6, 148.5, 210, "oransje", { o: .16, b: 2 }) + F.tx(72.5, 160, "A", { s: 78 }) + F.tx(264, 138, "A", { s: 110.3 }) + F.tx(72.5, 232, "A4", { s: 16 }) + F.tx(264, 232, "A3", { s: 16 }) + tx(356, 72, "Arket: 2 ganger", { s: 16, a: "start", f: "oransje" }) + tx(356, 98, "Høyden: 1,41", { s: 16, a: "start", f: "oransje" }) + tx(356, 124, "Bredden: 1,41", { s: 16, a: "start", f: "oransje" }), "Bokstaven A på et A4-ark og på et A3-ark. Arket er dobbelt så stort, men bokstaven er bare 1,41 ganger så høy", 560), t: "Bokstaven er blitt dobbelt så stor i *areal*, men ikke dobbelt så høy." },
      { f: dom(7), t: "Ett ord ut, ett ord inn." },
      D`«Så den eneste gangen noe faktisk blir dobbelt så stort, er når vi sier hva vi mener», sa Jon Isak. Det var så godt sagt at de lot det stå uten å regne på det.

      Da plakaten var ferdig kopiert, hang de den i vinduet på trykkeriet. Den viste tid, sted og påstandene fra våren med rettelser i rødt. Noen hadde alt vært der og satt et lite spørsmålstegn med blyant ved siden av bildet av koppen. Ingen av dem ville si hvem.

      ### Skal du ha den dobbelt så høy?
      Vil du at teksten virkelig skal bli dobbelt så høy, må lengdene ganges med 2 og ikke med 1,41. Da er arealet fire ganger så stort, og du trenger et ark som er fire ganger så stort som A4. Det er A2, og det er to steg opp i stedet for ett. Hvert steg opp ganger lengdene med $\sqrt{2}$, og $\sqrt{2}\cdot\sqrt{2}=2$.

      Det samme gjelder motsatt vei. Kopierer du to A4-sider ned på ett A4-ark, blir hver side som et A5-ark. Da er lengdene 71 % av det de var, og teksten som var 12 punkt høy, er blitt 8,5. Mange kaller det «halv størrelse», og det er riktig om arealet og galt om bokstavene. Øyet legger merke til høyden, og derfor kjennes det ikke så lite ut som en skulle tro.

      Jon Isak brukte det han hadde lært. Den nye modellen av mikrofonen ble 24 cm høy og veide 1,2 kg, akkurat som regnet ut. Tarjei fikk den på tåa første dagen.

      ### Test deg selv
      Oppgavene er blandet. Avgjør først om det spørres etter en lengde, et areal eller et volum. Er det en av de to siste, er det ikke nok å gange med målestokken én gang. Sjekk også at alt er i samme enhet før du begynner, og spør deg til slutt om svaret kunne vært sant på en byggeplass.`,
      { tab: [["Lengdefaktor", "Arealfaktor", "Volumfaktor"], ["1,41", "2", "2,83"], ["2", "4", "8"], ["3", "9", "27"], ["10", "100", "1 000"], ["$k$", "$k^2$", "$k^3$"]], t: "Går du baklengs, tar du kvadratrot fra areal og kubikkrot fra volum." }
    ], oppg: [
      O(1, D`Et kart har målestokk 1 : 25 000. Hvor mange centimeter på kartet er 4 km?`, D`$\frac{400\,000}{25\,000}=16$ cm`),
      O(1, D`Du forstørrer et bilde til 300 %. Hvor mange ganger mer blekk går med?`, D`9 ganger, for blekket følger arealet.`),
      O(2, D`En flaggstang kaster en skygge på 9,6 m når en loddrett pinne på 1 m kaster en skygge på 1,2 m. Hvor høy er stanga?`, D`8 m`),
      O(3, D`En hage er 7,5 cm² på en tegning i målestokk 1 : 200. Hvor stor er den i m²?`, D`1 cm er 2 m, så 1 cm² er 4 m². $7,5\cdot 4=30$ m².`),
      O(3, D`En vinkelhylle skal ha en skråstiver fra et punkt 24 cm nede på veggen til et punkt 32 cm ut på hylla. Hvor lang må den være?`, D`$\sqrt{24^2+32^2}=40$ cm`),
      O(4, D`A5 er halvparten av A4. Hvor mange prosent står det på kopimaskinen når du forminsker fra A4 til A5? Hva om du går fra A3 til A5?`, D`$\frac{1}{\sqrt{2}}\approx 0,707$, altså 71 %. Fra A3 til A5 er det to steg: 50 %.`),
      O(4, D`Rett påstanden: «En rund ballong med dobbel diameter trenger dobbelt så mye helium.»`, D`For eksempel: «En rund ballong med dobbel diameter trenger åtte ganger så mye helium.» $2^3=8$.`),
      O(5, D`Du skal tegne trykkerihallen på 18 m × 11 m på et A3-ark (297 mm × 420 mm). a) Finn en passende målestokk, og målene på arket. b) Du kopierer tegningen ned til A4. Hvilken målestokk gjelder da?`, D`a) 1 : 50 gir 360 mm × 220 mm og får plass. b) Lengdene ganges med 0,707, så målestokken blir $1:\frac{50}{0,707}\approx 1:70,7$. Det er derfor det bør stå «A3» ved siden av målestokken.`)
    ] }
  ],
  sam: [
    D`**Målestokk:** Gang når du går fra tegning til virkelighet, og del når du går den andre veien.`,
    D`**Lengder ganges med** $k$, arealer med $k^2$ og volumer (og vekt) med $k^3$.`,
    D`**Formlike figurer** har like vinkler og samme forhold mellom alle sider som hører sammen.`,
    D`**Pytagoras** gir sperrer og diagonaler. 3-4-5 viser om et hjørne er rett.`,
    D`**Arbeidstegning:** millimeter, målelinjer, riss og målestokk. Målet som er skrevet, gjelder.`,
    D`**Materialer:** Rund opp, legg til kapp, og husk at det er én stolpe mer enn mellomrom.`,
    D`**A-formatene** har forholdet $\sqrt{2}$. Ett steg opp: 141 % lengde og dobbelt areal.`],
  samf: svg(500, 150, [[1, 20, "k = 1"], [2, 120, "k = 2"], [3, 290, "k = 3"]].map(([k, x, t]) => { const a = 34 * k, y = 118 - a; let s = ""; for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) s += R(x + i * 34, y + j * 34, 34, 34, ["bla", "oransje", "gronn"][k - 1], { o: .3 }); return s + F.tx(x + a / 2, 142, t, { s: 16 }) + tx(x + a + 10, y + a / 2 + 6, String(k * k), { s: 20, a: "start", f: ["bla", "oransje", "gronn"][k - 1] }); }).join(""), "Kvadrater med side 1, 2 og 3. Arealene er 1, 4 og 9", 560) }
]];
}
