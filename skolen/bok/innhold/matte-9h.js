/* Matte 9, kapittel 8: Sannsynlighet. Tegnesakene og tallene i rammen står i matte-9.js. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, NM, kart, kompass, stiplet, ROM, rom, boks, prikker, tregren, venn, akse, kurve, bilag, dobbel, maskin, kode, ark, tabell, stolper, O, abc, svar } = BOKER["matte-9"].hj;
// Tre kjøringer av 600 terningkast, laget i Python (random.seed 5, 4 og 2): [kast, andel seksere]
const KAST6 = [[[20,0.25],[40,0.15],[60,0.15],[80,0.15],[100,0.15],[120,0.133],[140,0.143],[160,0.15],[180,0.15],[200,0.145],[220,0.145],[240,0.158],[260,0.165],[280,0.171],[300,0.18],[320,0.175],[340,0.168],[360,0.161],[380,0.158],[400,0.155],[420,0.15],[440,0.152],[460,0.157],[480,0.163],[500,0.162],[520,0.163],[540,0.163],[560,0.164],[580,0.166],[600,0.165]],[[20,0.05],[40,0.125],[60,0.1],[80,0.125],[100,0.15],[120,0.15],[140,0.143],[160,0.131],[180,0.128],[200,0.12],[220,0.127],[240,0.133],[260,0.146],[280,0.139],[300,0.133],[320,0.128],[340,0.129],[360,0.131],[380,0.129],[400,0.13],[420,0.129],[440,0.136],[460,0.137],[480,0.135],[500,0.134],[520,0.137],[540,0.143],[560,0.139],[580,0.14],[600,0.145]],[[20,0.25],[40,0.125],[60,0.117],[80,0.15],[100,0.17],[120,0.175],[140,0.171],[160,0.175],[180,0.172],[200,0.175],[220,0.173],[240,0.175],[260,0.169],[280,0.171],[300,0.167],[320,0.166],[340,0.162],[360,0.167],[380,0.166],[400,0.172],[420,0.171],[440,0.173],[460,0.18],[480,0.185],[500,0.182],[520,0.183],[540,0.183],[560,0.18],[580,0.184],[600,0.182]]];
const TERN = (test, farge = "oransje") => { const s = 40, x0 = 58, y0 = 54; let u = tx(x0 + 3 * s, 16, "Terning 1", { s: 15, f: "graa" }) + `<g transform="rotate(-90 14 ${y0 + 3 * s})">${tx(14, y0 + 3 * s, "Terning 2", { s: 15, f: "graa" })}</g>`; for (let i = 0; i < 6; i++) { u += tx(x0 + i * s + s / 2, 44, i + 1, { s: 16, f: "bla" }) + tx(40, y0 + i * s + 26, i + 1, { s: 16, f: "bla" }); for (let j = 0; j < 6; j++) u += R(x0 + i * s, y0 + j * s, s, s, test(i + 1, j + 1) ? farge : "var(--kort)", { o: test(i + 1, j + 1) ? .5 : 1, w: 1.4 }) + tx(x0 + i * s + s / 2, y0 + j * s + 26, i + j + 2, { s: 16 }); } return svg(310, 304, u, "Tabell over summen av to terninger", 330); };
// Hjul med ulike felt: [[grader, tekst, farge]]
const HJUL = l => { const c = 100, r = 90, p = (a, q = r) => `${n1(c + q * Math.sin(a * Math.PI / 180))} ${n1(c - q * Math.cos(a * Math.PI / 180))}`; let g = 0, u = "", t = ""; l.forEach(([v, n, f]) => { u += P(`M${c} ${c}L${p(g)}A${r} ${r} 0 ${v > 180 ? 1 : 0} 1 ${p(g + v)}z`, f, { o: .5, w: 2 }); const [x, y] = p(g + v / 2, 58).split(" ").map(Number); t += tx(x, y + 6, n, { s: 16 }); g += v; }); return svg(200, 204, u + t + C(c, c, 6, "ink"), "Lykkehjul: " + l.map(x => x[1] + " " + x[0] + " grader").join(", "), 220); };
// Signalflagg: tre plasser med antall valg
const FLAGG = () => { const F0 = [["rod", "5"], ["gul", "4"], ["bla", "3"]]; let u = L(20, 14, 340, 14, { b: 2.4 }); F0.forEach(([f, t], i) => { const x = 34 + i * 106; u += P(`M${x} 14h64v44h-64z`, f, { o: .5, w: 2 }) + tx(x + 32, 82, t + " valg", { s: 16 }) + (i < 2 ? tx(x + 85, 44, "·", { s: 26 }) : ""); }); return svg(360, 92, u, "Tre flagg på rad: 5 valg, 4 valg og 3 valg", 380); };
const HAND = n => { const c = 92, r = 70, p = i => [c + r * Math.sin(2 * Math.PI * i / n), c - r * Math.cos(2 * Math.PI * i / n)]; let u = ""; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) u += L(...p(i), ...p(j), { f: "bla", b: 1.8 }); for (let i = 0; i < n; i++) u += C(...p(i), 13, "oransje", { k: "oransje" }) + F.tx(p(i)[0], p(i)[1] + 6, "ABCDEFGH"[i], { s: 16 }); return svg(184, 184, u, n + " personer med en strek mellom hvert par", 200); };
const KORT = () => { const h = (x, n, f1, f2, t1, t2) => tx(x + 47, 16, n, { s: 15 }) + [[0, f1, t1], [50, f2, t2]].map(([d, f, t]) => R(x + d, 26, 44, 62, f === "hvit" ? "var(--kort)" : f, { o: f === "hvit" ? 1 : .5, w: 2, r: 4 }) + tx(x + d + 22, 63, t, { s: 16 })).join(""); return svg(400, 96, h(14, "kort A", "rod", "rod", "A1", "A2") + h(152, "kort B", "hvit", "hvit", "B1", "B2") + h(290, "kort C", "rod", "hvit", "C1", "C2"), "For- og bakside av tre kort: A er rødt på begge sider, B er hvitt på begge sider, C er rødt på den ene og hvitt på den andre", 420); };
BOKER["matte-9"].mer = [...(BOKER["matte-9"].mer || []), () => [
{ navn: "Sannsynlighet", laer: [
    "Regne ut sannsynligheter i spill, også når utfallene ikke er like sannsynlige",
    "Avgjøre om et spill er rettferdig ved å regne ut gevinsten i det lange løp",
    "Telle muligheter med produktregelen, også når rekkefølgen ikke betyr noe",
    "Bruke valgtre når flere ting skjer etter hverandre",
    "Lese og lage krysstabeller og venndiagram",
    "Anslå en sannsynlighet ved å prøve, og vite hvor mye du kan stole på anslaget"],
  inn: [
    { les: "Bilag 8: Et leserbrev og et svar", av: "Tangnes Avis, tirsdag 30. juni 1959", tekst: D`«I førti år har jeg seilt på denne kysten. Når vinden står fra nordvest, er lufta klar. Skodda kommer med sørvesten. Den som skriver i loggen sin at det var skodde 20. juni, har ikke vært der ute.» *Gammel skipper*

      *Svar fra fyrvokter Holm:* «Jeg har notert været ved Gråskallen hver dag i juni fra 1955 til 1958, i alt 120 dager. På 48 av dem var vinden nordvestlig. På 18 dager var det skodde, og på 4 av disse var vinden nordvestlig. Ellers viser jeg til journalen.»` },
    D`Skipperen har erfaring. Fyrvokteren har tall. De kan godt ha rett begge to, for de snakker ikke om det samme. Den ene sier hva som er *vanlig*, den andre hva som er *mulig*. Sannsynlighet er språket for forskjellen.`],
  del: [
/* ---------------------------------------------------------------- 8A */
  { navn: "Sannsynlighet i spill", ferd: ["m9-sannsyn"], antall: [0, 0, 1, 1, 1], inn: [
      D`Er alle utfallene like sannsynlige, kan du telle: gunstige utfall delt på mulige. En slik modell kalles **uniform**. En vanlig terning, en mynt og en god kortstokk er uniforme.`,
      { regel: D`I en uniform modell er

        $$P(A)=\frac{\text{antall gunstige utfall}}{\text{antall mulige utfall}}$$

        $P(A)$ leses «sannsynligheten for A». Den er alltid fra 0 til 1. Sannsynlighetene for alle utfallene er til sammen 1, så $P(\text{ikke } A)=1-P(A)$.`, navn: "Like sannsynlige utfall" },
      { rad: [{ f: TERN((a, b) => a + b === 7), t: "Summen 7 kan bli til på seks måter av 36." }, { f: HJUL([[180, "0 kr", "graa"], [120, "10 kr", "bla"], [60, "40 kr", "gul"]]), t: "Et hjul med tre ulike felt." }] },
      D`Utfallene er *ikke* alltid like sannsynlige. Summen av to terninger kan bli 2, 3, 4 og så videre til 12. Det er elleve summer, men sjansen for hver av dem er ikke $\frac{1}{11}$. Teller du rutene, ser du at 7 har seks og 2 har bare én. Det er *rutene* som er like sannsynlige, ikke summene.

      Hjulet har tre felt, men heller ikke de er like. Der bruker du vinklene: $P(40\text{ kr})=\frac{60}{360}=\frac{1}{6}$.`,
      { eks: D`Hva er sannsynligheten for at summen av to terninger er minst 10? Hva er sannsynligheten for at den er mindre enn 10?`, los: [
        D`Tell ruter: Summen 10 har 3, 11 har 2 og 12 har 1. $P(\text{minst 10})=\frac{6}{36}=\frac{1}{6}$.`,
        D`Mindre enn 10 er alt det andre: $1-\frac{1}{6}=\frac{5}{6}$. Du slipper å telle 30 ruter.`] },
      D`### Er spillet rettferdig?
      Du betaler 15 kr for å snurre hjulet over. Bør du? Tenk deg at du snurrer 360 ganger. Omtrent 180 ganger får du ingenting, 120 ganger 10 kr og 60 ganger 40 kr.`,
      { eks: D`Hvor mye får du igjen per snurr i det lange løp? Hvem tjener på spillet?`, los: [
        D`Utbetalt på 360 snurr: $120\cdot 10+60\cdot 40=1200+2400=3600$ kr.`,
        D`Per snurr: $3600:360=10$ kr. Raskere: $\frac{1}{3}\cdot 10+\frac{1}{6}\cdot 40=10$.`,
        D`Du betaler 15 og får i snitt igjen 10. Du taper i gjennomsnitt 5 kr per gang. Spillet er rettferdig bare når prisen er 10 kr.`] },
      D`Tallet 10 kr kalles **forventet gevinst**. Du kan ikke få nøyaktig 10 kr i snitt på noen få snurr, og én gang imellom får du 40. Men den som *eier* hjulet, vet hva som skjer i lengden. Slik er alle pengespill laget. Hadde de vært rettferdige, ville ingen tjent på å lage dem. Tar spill for stor plass for deg selv eller noen du kjenner, kan man ringe Hjelpelinjen, 800 800 40.`,
      { feil: D`Det har kommet rødt fem ganger på rad, så nå må det snart komme svart.`, rett: D`Hjulet husker ingenting. Sjansen er den samme hver gang. Fem røde på rad *før* du begynner, er lite sannsynlig. Men når de alt er kommet, teller de ikke lenger.` }
    ], oppg: [
      O(1, D`En pose har 5 røde, 3 blå og 2 gule kuler. Du trekker én. Finn sannsynligheten for a) rød, b) ikke gul, c) grønn.`, D`a) $\frac{5}{10}=0,5$ b) $\frac{8}{10}=0,8$ c) 0`),
      O(2, D`Du trekker et kort fra en vanlig kortstokk med 52 kort. Hva er sannsynligheten for et ess? For en hjerter? For et bildekort (knekt, dame, konge)?`, D`$\frac{4}{52}=\frac{1}{13}$, $\;\frac{13}{52}=\frac{1}{4}$ og $\frac{12}{52}=\frac{3}{13}$.`),
      O(3, D`To terninger kastes. Finn sannsynligheten for at a) begge viser det samme, b) summen er et oddetall, c) forskjellen er 3 eller mer.`, D`a) $\frac{6}{36}=\frac{1}{6}$ b) $\frac{18}{36}=\frac{1}{2}$ c) $\frac{12}{36}=\frac{1}{3}$ (forskjell 3: 6 ruter, 4: 4 ruter, 5: 2 ruter)`),
      O(3, D`En skoleklasse selger 200 lodd til 25 kr. Premiene er én på 1000 kr og ti på 100 kr. Finn forventet gevinst per lodd. Hvor mye tjener klassen på hvert lodd?`, D`Utbetalt: 2000 kr, altså 10 kr per lodd. Klassen tjener 15 kr per lodd, 3000 kr i alt.`),
      O(4, D`Lag et lykkehjul med fire ulike felt der det koster 20 kr å spille, og der spilleren i det lange løp taper nøyaktig 5 kr per gang. Skriv vinklene og gevinstene.`, D`Forventet gevinst må være 15 kr. For eksempel 90° med 0 kr, 90° med 5 kr, 90° med 15 kr og 90° med 40 kr: $\frac{0+5+15+40}{4}=15$.`),
      O(4, D`To spillere kaster to terninger. A vinner hvis *produktet* er et partall, B hvis det er et oddetall. B får 3 poeng når hen vinner, A får 1. Er spillet rettferdig?`, D`Produktet er oddetall bare når begge er oddetall: $\frac{9}{36}=\frac{1}{4}$. På fire runder får B i snitt $1\cdot 3$ og A $3\cdot 1$ poeng. Ja, det er rettferdig.`),
      O(5, D`Tre terninger: X har sidene 2, 2, 4, 4, 9, 9. Y har 1, 1, 6, 6, 8, 8. Z har 3, 3, 5, 5, 7, 7. Finn sannsynligheten for at X slår Y, at Y slår Z og at Z slår X. Hva er rart? Hvem bør velge terning først?`, D`Alle tre er $\frac{5}{9}$. X slår Y, Y slår Z, og Z slår X. Det finnes ingen best terning. Du bør la motstanderen velge først og så ta den som slår den.`)
    ] },
/* ---------------------------------------------------------------- 8B */
  { navn: "Hvor mange måter?", ferd: ["m9-kombinatorikk"], antall: [1, 1, 0, 0, 0], inn: [
      D`Før du kan dele på antall mulige, må du vite hvor mange det er. Å skrive opp alle går bra med seks, men ikke med seks tusen.

      Du har 2 jakker og 3 par sko. Til hver jakke er det tre valg av sko, så det blir $2\cdot 3=6$ antrekk. Med fire luer i tillegg får hvert av de seks fire utgaver: 24. Slik er det hver gang ett valg følger etter et annet.`,
      { regel: D`Skal du gjøre flere valg etter hverandre, **ganger** du antall muligheter i hvert valg.`, navn: "Produktregelen" },
      { eks: D`Om bord har du fem ulike signalflagg. Du kan heise tre på rad, og rekkefølgen har betydning. Hvor mange signaler kan du lage?`, f: FLAGG(), los: [
        D`Øverst er det 5 flagg å velge mellom. Så er ett brukt.`,
        D`På neste plass er det 4, og på den siste 3.`,
        D`$5\cdot 4\cdot 3=60$ signaler. Hadde du hatt mange av hvert flagg, ville det blitt $5\cdot 5\cdot 5=125$.`] },
      D`Det første du må avgjøre, er altså om det samme kan velges *om igjen*. I en firesifret kode kan det det: $10^4=10\,000$ koder. Når fire løpere skal komme i mål, kan det ikke: $4\cdot 3\cdot 2\cdot 1=24$ rekkefølger.

      ### Når rekkefølgen ikke betyr noe
      Fem personer møtes, og alle håndhilser på alle. Hver av de fem hilser på fire andre. $5\cdot 4=20$. Men tell strekene i figuren: Det er bare ti.`,
      { f: HAND(5), t: "Fem personer, ti håndtrykk." },
      D`Da vi ganget, telte vi A som hilser på B, og B som hilser på A. Det er samme håndtrykk. Alle er talt to ganger, så vi må dele på 2.`,
      { eks: D`En klubb har 6 medlemmer som vil sitte i styret. a) På hvor mange måter kan de velge leder og kasserer? b) På hvor mange måter kan de velge to som skal male brygga? c) Hva med *tre* som skal male?`, los: [
        D`a) Rekkefølgen betyr noe, for det er forskjell på å være leder og kasserer: $6\cdot 5=30$.`,
        D`b) Den spiller ingen rolle: $\frac{6\cdot 5}{2}=15$.`,
        D`c) $6\cdot 5\cdot 4=120$ rekkefølger. De samme tre personene kan stå i $3\cdot 2\cdot 1=6$ rekkefølger, så hver gruppe er talt seks ganger: $\frac{120}{6}=20$.`] },
      { feil: D`Tre gensere og fire bukser gir $3+4=7$ antrekk.`, rett: D`7 er antall *plagg*. Hver genser kan brukes med alle fire bukser: $3\cdot 4=12$. Du legger bare sammen når du skal velge *enten* det ene *eller* det andre.` },
      { tenk: D`Hvilken er vanskeligst å gjette: en kode på 4 bokstaver fra A til Z, eller en på 6 sifre?`, svar: D`6 sifre: $10^6=1\,000\,000$. 4 bokstaver: $26^4=456\,976$. Sifrene vinner så vidt. Men 6 *bokstaver* gir over 300 millioner. Lengden betyr mest.` }
    ], oppg: [
      O(1, D`En kafé har 4 slags brød, 6 slags pålegg og 3 slags drikke. Hvor mange måltider med én av hver er det?`, D`$4\cdot 6\cdot 3=72$`),
      O(2, D`På hvor mange måter kan fem bilder henge på rad?`, D`$5\cdot 4\cdot 3\cdot 2\cdot 1=120$`),
      O(3, D`Åtte lag skal møte hverandre én gang. Hvor mange kamper blir det? Hvor mange blir det hvis de møtes både hjemme og borte?`, D`$\frac{8\cdot 7}{2}=28$, og 56 med hjemme og borte.`),
      O(3, D`Et bilskilt har to bokstaver og fem sifre. Hvor mange skilt finnes det hvis det kan brukes 20 ulike bokstaver, og det første sifferet ikke kan være 0?`, D`$20\cdot 20\cdot 9\cdot 10^4=36\,000\,000$`),
      O(4, D`En kode har tre sifre fra 0 til 9. Hvor mange koder har minst ett sjutall? Gå omveien om dem som ikke har det.`, D`Uten sjutall: $9^3=729$. Med minst ett: $1000-729=271$.`),
      O(4, D`Du har glemt rekkefølgen, men vet at koden på hengelåsen er laget av sifrene 2, 5, 7 og 9. Hvor mange må du prøve i verste fall? Hva om sifrene er 2, 5, 5 og 9?`, D`$4\cdot 3\cdot 2\cdot 1=24$. Med to femmere: Hver kode telles to ganger, så det er 12.`),
      O(4, D`En elev skal finne ut hvor mange par man kan lage av 7 personer, og svarer $7\cdot 7=49$. Finn to feil.`, D`Man kan ikke være i par med seg selv, så det er $7\cdot 6$. Og hvert par er talt to ganger: $\frac{42}{2}=21$.`),
      O(5, D`I Lotto trekkes 7 av 34 tall, og rekkefølgen betyr ikke noe. Skriv opp regnestykket for antall rekker, og regn det ut på kalkulator. Fyller du ut én rekke hver uke, hvor mange år går det i snitt mellom hver gang du har sju rette?`, D`Telleren er $34\cdot 33\cdot 32\cdot \ldots\cdot 28$ (sju tall), og nevneren er $7\cdot 6\cdot \ldots\cdot 1$. Det blir 5 379 616 rekker. Delt på 52 uker blir det over 103 000 år.`)
    ] },
/* ---------------------------------------------------------------- 8C */
  { navn: "Valgtre og flere trekk", ferd: ["m9-valgtre"], antall: [0, 1, 1, 1, 0], inn: [
      D`En ung skiskytter treffer blinken på 70 % av skuddene. Hen skyter to ganger. Hva er sjansen for å treffe begge? Tenk deg 100 slike forsøk. I omtrent 70 av dem treffer det første skuddet. I 70 % av *de* treffer også det andre: 49. Sjansen er 0,49. Regnestykket er $0,7\cdot 0,7$.`,
      { f: tregren([["treff", "0,7", [["treff", "0,7", null, "gronn"], ["bom", "0,3", null, "rod"]], "gronn"], ["bom", "0,3", [["treff", "0,7", null, "gronn"], ["bom", "0,3", null, "rod"]], "rod"]], { slutt: ["0,49", "0,21", "0,21", "0,09"] }), t: "Tallene til høyre er grenene ganget sammen. De blir 1 til sammen." },
      { regel: D`- **Langs** en vei i treet ganger du.
        - **Mellom** ulike veier legger du sammen.
        - Grenene ut fra samme punkt er alltid 1 til sammen.
        - «Minst én» er lettest baklengs: $1-P(\text{ingen})$.`, navn: "Regning i valgtre" },
      { eks: D`Bruk treet. Finn sjansen for a) nøyaktig ett treff, b) minst ett treff.`, los: [
        D`a) Det kan skje på to måter, treff og bom eller bom og treff: $0,21+0,21=0,42$.`,
        D`b) Alt unntatt to bom: $1-0,09=0,91$. Kontroll: $0,49+0,42=0,91$.`] },
      D`### Når det første endrer det andre
      I skytingen var det andre skuddet like lett som det første. Trekker du kuler *uten å legge tilbake*, endrer innholdet i posen seg. Da må du se på hva som er igjen.`,
      { eks: D`En pose har 4 røde og 2 blå kuler. Du trekker to uten å legge tilbake. Hva er sjansen for å få to like?`, f: tregren([["rød", "4/6", [["rød", "3/5", null, "rod"], ["blå", "2/5", null, "bla"]], "rod"], ["blå", "2/6", [["rød", "4/5", null, "rod"], ["blå", "1/5", null, "bla"]], "bla"]], { slutt: ["12/30", "8/30", "8/30", "2/30"] }), los: [
        D`Rød og rød: $\frac{4}{6}\cdot \frac{3}{5}=\frac{12}{30}$. Etter én rød er det 3 røde av 5 igjen.`,
        D`Blå og blå: $\frac{2}{6}\cdot \frac{1}{5}=\frac{2}{30}$.`,
        D`To like: $\frac{12}{30}+\frac{2}{30}=\frac{14}{30}\approx 0,47$.`] },
      D`### Avhengig eller uavhengig?
      Hendelser som ikke påvirker hverandre, kalles **uavhengige**. To terningkast er uavhengige. To kort fra samme bunke er det ikke, for det første kortet er borte når du trekker det andre. I et valgtre ser du forskjellen med en gang: Er de uavhengige, står de samme tallene på grenene øverst og nederst.

      Du trenger ikke tegne hele treet hver gang. Med tre skudd har det åtte veier, og med ti har det over tusen. Tegn bare den veien du skal bruke, og tenk gjennom hvor mange slike veier det finnes. Nøyaktig ett treff på tre skudd kan skje på tre måter, og alle har sannsynligheten $0,7\cdot 0,3\cdot 0,3=0,063$. Svaret er $3\cdot 0,063=0,189$.`,
      { feil: D`Sjansen for en sekser er $\frac{1}{6}$, så på fire kast er sjansen $4\cdot \frac{1}{6}=\frac{2}{3}$ for minst én.`, rett: D`Med sju kast ville det blitt mer enn 1. Regn baklengs: $1-(\frac{5}{6})^4\approx 0,52$.` },
      { visste: D`På 1600-tallet lurte spilleren Chevalier de Méré på hvorfor det lønte seg å satse på minst én sekser i 4 kast, men ikke på minst én dobbeltsekser i 24 kast med to terninger. Han spurte matematikeren Pascal. Brevene mellom Pascal og Fermat i 1654 regnes som starten på sannsynlighetsregningen. Svaret er 0,518 mot 0,491.` }
    ], oppg: [
      O(1, D`Du kaster en mynt tre ganger. Tegn valgtreet. Hva er sjansen for tre kron? For nøyaktig to kron?`, D`$\frac{1}{8}$ og $\frac{3}{8}$.`),
      O(2, D`Sjansen for regn er 0,4 på lørdag og 0,3 på søndag. Vi regner som om dagene ikke påvirker hverandre. Finn sjansen for en helg uten regn, og for regn minst én av dagene.`, D`$0,6\cdot 0,7=0,42$ og $1-0,42=0,58$.`),
      O(3, D`Du trekker to kort uten å legge tilbake. Hva er sannsynligheten for to ess?`, D`$\frac{4}{52}\cdot \frac{3}{51}=\frac{12}{2652}=\frac{1}{221}$`),
      O(3, D`En pose har 3 røde og 5 gule karameller. Du tar to uten å se. Hvilken er mest sannsynlig: to like eller to ulike? Regn ut begge.`, D`To ulike: $\frac{3}{8}\cdot \frac{5}{7}+\frac{5}{8}\cdot \frac{3}{7}=\frac{30}{56}\approx 0,54$. To like: $\frac{26}{56}\approx 0,46$. To ulike.`),
      O(4, D`En lanterne virker med sannsynlighet 0,95. Du har én i reserve som også virker med sannsynlighet 0,95. Hva er sjansen for at minst én virker? Regnestykket forutsetter noe som ikke alltid stemmer. Hva?`, D`$1-0,05^2=0,9975$. Det forutsetter at feilene ikke har noe med hverandre å gjøre. Ligger begge i samme våte skap, ryker de gjerne samtidig.`),
      O(4, D`I valgtreet for skytingen står det at andre skudd har samme sjanse som det første. Er det en rimelig modell for et menneske? Tegn et tre der sjansen øker til 0,8 etter treff og synker til 0,6 etter bom. Hva blir sjansen for minst ett treff?`, D`Kanskje ikke: Man blir varm, sliten eller nervøs. $P(\text{bom, bom})=0,3\cdot 0,4=0,12$, så sjansen for minst ett treff er 0,88.`),
      O(5, D`Hvor mange må være i et rom for at det skal være mer enn 50 % sjanse for at minst to har bursdag samme dag? Regn ut sjansen for at *alle er ulike*: $\frac{365}{365}\cdot \frac{364}{365}\cdot \frac{363}{365}$ og så videre. Bruk regneark eller kalkulator.`, D`23. Da er sjansen for at alle er ulike 0,493, og for minst to like 0,507. Det er færre enn de fleste tror, for det er *par* som teller, og 23 personer gir $\frac{23\cdot 22}{2}=253$ par.`)
    ] },
/* ---------------------------------------------------------------- 8D */
  { navn: "Krysstabell og venndiagram", ferd: ["m9-krysstabell"], antall: [1, 0, 0, 1, 0], inn: [
      D`Ofte er en gruppe delt på to måter samtidig. Da holder en **krysstabell** orden. Radene er den ene delingen, kolonnene den andre, og summene står ytterst. Tabellen viser passasjerene på 1. og 3. klasse da «Titanic» gikk ned i 1912. Bak hvert tall er det mennesker. Granskingen etterpå spurte blant annet om de på 3. klasse hadde fått dårligere hjelp enn de andre.`,
      { tab: [["", "Overlevde", "Omkom", "Sum"], ["1. klasse", "203", "122", "325"], ["3. klasse", "178", "528", "706"], ["Sum", "381", "650", "1031"]], t: "Tall fra den britiske granskingen i 1912. 2. klasse og mannskapet er ikke med." },
      { eks: D`Vi ser på én tilfeldig av disse passasjerene. Hva er sannsynligheten for a) at personen overlevde, b) at en på 1. klasse overlevde, c) at en på 3. klasse overlevde, d) at en som overlevde, reiste på 1. klasse?`, los: [
        D`a) Av alle: $\frac{381}{1031}\approx 0,37$.`,
        D`b) Bare raden for 1. klasse teller: $\frac{203}{325}\approx 0,62$.`,
        D`c) $\frac{178}{706}\approx 0,25$.`,
        D`d) Nå er det *kolonnen* som teller: $\frac{203}{381}\approx 0,53$.`] },
      { regel: D`Finn først hvem spørsmålet gjelder. De er **nevneren**.

        - «av alle»: totalsummen
        - «av dem på 3. klasse»: summen i den raden
        - «av dem som overlevde»: summen i den kolonnen`, navn: "Hvem deler du på?" },
      D`b og d ser nesten like ut på papiret, men de svarer på helt ulike spørsmål. Å bytte dem om er en av de vanligste feilene i aviser og i rettssaler.

      Se også på forskjellen mellom 0,62 og 0,25. Hadde klassen ikke betydd noe, ville andelen vært omtrent den samme i begge radene. Tabellen viser at den ikke er det. Hvorfor sier den ikke. Det må du lete etter andre steder: hvor lugarene lå, hvem som fikk beskjed, og hvem som ble sluppet opp på dekk. En tabell kan vise *at* noe henger sammen, men sjelden *hvorfor*.

      Når du bare får prosenter, kan du ofte lage tabellen selv. Tenk deg 1000 personer, og fyll ut rute for rute. Hele tall er lettere å holde styr på enn prosenter av prosenter, og summene avslører regnefeil. Oppgaver om tester og alarmer blir mye enklere slik.

      ### Venndiagram
      Skal du telle hvem som hører til to grupper som overlapper, er et **venndiagram** enklere å se på. På et sjøvettkurs er det 45 personer. 28 har båt, 19 har kajakk, og 11 har begge deler.`,
      { f: venn(17, 11, 8, 9, "båt", "kajakk"), t: "Begynn alltid med overlappen. 28 − 11 = 17, 19 − 11 = 8, og 45 − 17 − 11 − 8 = 9." },
      { eks: D`En av de 45 trekkes ut. Hva er sannsynligheten for at personen har båt *eller* kajakk?`, los: [
        D`«Eller» betyr minst én av delene: $17+11+8=36$.`,
        D`$28+19=47$ blir galt, for da er de 11 talt to ganger: $47-11=36$.`,
        D`$\frac{36}{45}=0,8$.`] },
      { feil: D`28 har båt, så feltet «båt» i diagrammet skal være 28.`, rett: D`Hele *sirkelen* er 28. Feltet utenfor overlappen er de som *bare* har båt: 17.` }
    ], oppg: [
      O(1, D`Lag en krysstabell: 60 elever, 32 på 8. trinn og resten på 9. trinn. 20 fra 8. og 15 fra 9. trinn skal på tur. Hvor mange blir igjen på skolen?`, D`9. trinn har 28. Hjemme: 12 fra 8. og 13 fra 9., i alt 25.`),
      O(2, D`I en klasse på 28 har 18 søsken og 12 kjæledyr. 4 har ingen av delene. Hvor mange har begge?`, D`24 har minst én av delene. $18+12-24=6$.`),
      O(3, D`Fra tabellen om «Titanic»: Hvor mange prosent av dem som omkom, reiste på 3. klasse? Hvor mange prosent av dem på 3. klasse omkom?`, D`$\frac{528}{650}\approx 81$ % og $\frac{528}{706}\approx 75$ %.`),
      O(3, D`Av 200 lyspærer er 120 fra fabrikk A og 80 fra B. 9 fra A og 8 fra B er defekte. Hvilken fabrikk er best? Du finner en defekt pære. Hva er sjansen for at den er fra A?`, D`A: $\frac{9}{120}=7,5$ %. B: $\frac{8}{80}=10$ %. A er best. Likevel er $\frac{9}{17}\approx 53$ % av de defekte fra A, for A lager flest.`),
      O(4, D`Lag en krysstabell med 100 personer der det *ikke* er noen sammenheng mellom å ha briller og å spille piano. 40 har briller, og 25 spiller piano.`, D`Andelen må være lik i begge gruppene: 25 % av 40 er 10, og 25 % av 60 er 15. Briller: 10 og 30. Uten briller: 15 og 45.`),
      O(4, D`En test finner 90 % av alle falske sedler, men gir også alarm på 5 % av de ekte. Av 1000 sedler er 20 falske. Lag en krysstabell. Hvor stor andel av alarmene gjelder falske sedler?`, D`Falske: 18 med alarm, 2 uten. Ekte: 49 med alarm, 931 uten. $\frac{18}{67}\approx 27$ %.`),
      O(5, D`Tre fag: 50 elever. 24 tar musikk, 20 tar fransk og 15 tar programmering. 8 tar musikk og fransk, 6 tar musikk og programmering, 5 tar fransk og programmering, og 3 tar alle tre. Tegn et venndiagram med tre sirkler. Hvor mange tar ingen av fagene?`, D`Begynn i midten: 3. Overlapp to og to uten den tredje: 5, 3 og 2. Bare musikk: $24-3-5-3=13$. Bare fransk: $20-3-5-2=10$. Bare programmering: $15-3-3-2=7$. I alt er det 43, så 7 tar ingen.`)
    ] },
/* ---------------------------------------------------------------- 8E */
  { navn: "Relativ frekvens og store tall", ferd: ["m9-store-tall"], antall: [1, 1, 1, 0, 1], inn: [
      D`Noen sannsynligheter kan ikke regnes ut. Hvor ofte lander en vinkork stående? Hvor ofte er det skodde ved et fyr i juni? Da må du prøve, eller se på det som alt har skjedd. **Relativ frekvens** er antall treff delt på antall forsøk, og den er et *anslag* på sannsynligheten.

      Du har møtt store talls lov før: Jo flere forsøk, desto nærmere pleier den relative frekvensen å komme sannsynligheten. Her har en datamaskin kastet en terning 600 ganger, i tre omganger:`,
      { f: kurve([["", KAST6[0], "bla"], ["", KAST6[1], "oransje"], ["", KAST6[2], "gronn"], ["", [[20, .167], [600, .167]], "graa", true]], { x: [0, 600], y: [0, .3], steg: 100, stegY: .05, prikk: false, h: 250 }), t: "Andelen seksere etter 20, 40, 60 kast og så videre. Den stiplede linja er 1/6." },
      D`Etter 20 kast er de tre langt fra hverandre. Etter 600 ligger alle nær $\frac{1}{6}\approx 0,167$, men ingen er helt der. Slik er det alltid. Loven lover at det blir *bedre*, ikke at det blir nøyaktig.

      ### Andelen jevner seg ut, ikke antallet
      Mange tror at seriene må «rette seg opp», at mange mynt må følges av mange kron. Se på et program som kastet kron og mynt:`,
      { tab: [["Kast", "Kron", "Avstand til halvparten", "Andel"], ["100", "40", "10", "0,400"], ["1000", "466", "34", "0,466"], ["10 000", "4932", "68", "0,493"], ["100 000", "49 818", "182", "0,498"]] },
      { regel: D`Når antall forsøk øker, nærmer *andelen* seg sannsynligheten. Avstanden målt i *antall* kan godt vokse på samme tid.`, navn: "Store talls lov" },
      D`Det mangler 182 kron etter 100 000 kast, mot 10 etter hundre. Ingenting ble rettet opp. Men 182 er svært lite i forhold til hundre tusen.`,
      { eks: D`En kork er kastet 50 ganger og landet stående 4 ganger. En annen gruppe kastet samme slags kork 400 ganger og fikk 22 stående. Hva er det beste anslaget på sannsynligheten? Hvor mange stående kan du vente på 1000 kast?`, los: [
        D`Den første gruppen fikk $\frac{4}{50}=0,08$ og den andre $\frac{22}{400}=0,055$.`,
        D`Det beste er å slå dem sammen: $\frac{26}{450}\approx 0,058$. Ikke ta gjennomsnittet av 0,08 og 0,055, for den andre gruppen har åtte ganger så mange forsøk.`,
        D`På 1000 kast: omtrent 58. Mellom 40 og 75 ville ikke vært rart.`] },
      { gjor: D`Kast en vinkork eller en skrukork 20 ganger, og noter hvor ofte den lander stående. Skriv andelen på tavla sammen med alle de andre i klassen. Hvor stor er forskjellen mellom den høyeste og den laveste? Slå så sammen alle kastene. Hvilket tall ville du stolt på?`, navn: "Korken" },
      { feil: D`Jeg kastet terningen 12 ganger og fikk fire seksere. Den er juksete.`, rett: D`Ventet er to, men fire eller flere skjer i omtrent hvert åttende forsøk med 12 kast. Kast 600 ganger. Får du 200 seksere da, har du et godt argument.` }
    ], oppg: [
      O(1, D`En basketspiller har truffet på 84 av 120 straffekast. Finn den relative frekvensen. Hvor mange treff kan hen vente på 30 kast?`, D`0,70. Omtrent 21.`),
      O(2, D`Hva av dette kan regnes ut på forhånd, og hva må prøves? a) sum 5 på to terninger b) at en brødskive lander med syltetøyet ned c) at bussen er for sein d) å gjette riktig på en flervalgsoppgave med fire svar`, D`a og d kan regnes ut ($\frac{4}{36}$ og $\frac{1}{4}$). b og c må prøves.`),
      O(3, D`Tre personer kastet samme tegnestift: 12 av 20, 61 av 100 og 171 av 280 landet på siden. Hvem har det beste anslaget? Hva blir det når alle slås sammen?`, D`Den med 280 kast. Sammen: $\frac{244}{400}=0,61$.`),
      O(3, D`En familie har fått fire jenter. Noen sier at den neste «må» bli gutt. Hva svarer du?`, D`Sjansen er omtrent en halv, som før. Store talls lov retter ikke opp det som har skjedd. Den sier bare at fire barn er lite i forhold til tusenvis.`),
      O(4, D`På hvilken av disse er det mest sannsynlig å få over 60 % kron: 10 kast eller 1000 kast? Hvilken bør du velge hvis du vinner når andelen er mellom 45 % og 55 %? Begrunn.`, D`Over 60 %: 10 kast, for med få kast er store avvik vanlige. Mellom 45 og 55 %: 1000 kast, for da ligger andelen nesten alltid nær 50 %.`),
      O(4, D`To sykehus: På det store blir det født 45 barn hver dag, på det lille 15. Hvilket har flest dager i året der mer enn 60 % av de nyfødte er gutter?`, D`Det lille. Små grupper svinger mest. De fleste som får spørsmålet, svarer feil at det er likt.`),
      O(5, D`Finn sannsynligheten for noe ingen kan regne ut: at en bok som slippes, lander med forsiden opp, eller at en papirkule treffer kurven fra to meter. Gjør minst 100 forsøk, og før den relative frekvensen for hvert tiende. Tegn grafen. Hvor sikkert mener du at anslaget er?`, D`Åpen oppgave. Med 100 forsøk kan anslaget lett bomme med 0,05 og av og til med 0,1. Grafen bør svinge mindre og mindre.`)
    ] },
/* ---------------------------------------------------------------- 8F */
  { navn: "Test deg selv", inn: [
      D`I denne delen må du selv finne ut om du skal telle, tegne et valgtre, lage en tabell eller prøve. Ofte kan du løse oppgaven på to måter. Gjør det når du er usikker, for to ulike veier til samme svar er et godt tegn.`,
      { eks: D`I en klasse på 25 er det 15 som liker havet, og 10 som ikke gjør det. To trekkes ut tilfeldig til en seiltur. Hva er sjansen for at begge liker havet? Hva er sjansen for at minst én gjør det?`, los: [
        D`Uten tilbakelegging: $\frac{15}{25}\cdot \frac{14}{24}=\frac{210}{600}=0,35$.`,
        D`Ingen: $\frac{10}{25}\cdot \frac{9}{24}=\frac{90}{600}=0,15$. Minst én: $1-0,15=0,85$.`,
        D`Kontroll ved å telle par: $\frac{15\cdot 14}{2}=105$ av $\frac{25\cdot 24}{2}=300$. $\frac{105}{300}=0,35$.`] },
      { eks: D`I en hatt ligger tre kort. Ett er rødt på begge sider, ett er hvitt på begge sider, og ett er rødt på den ene og hvitt på den andre. Du trekker et kort og legger det på bordet uten å se på baksiden. Forsiden er rød. Hva er sannsynligheten for at baksiden også er rød?`, f: KORT(), los: [
        D`De fleste svarer $\frac{1}{2}$: Det må være det røde eller det blandede kortet. Men de to er ikke like sannsynlige lenger.`,
        D`Tell *sider* i stedet for kort. Det er seks sider, og alle er like sannsynlige. Tre av dem er røde: A1, A2 og C1.`,
        D`Bak A1 er det rødt, bak A2 er det rødt, og bak C1 er det hvitt. Sannsynligheten er $\frac{2}{3}$.`,
        D`Er du i tvil, lager du kortene og prøver 60 ganger. Tell bare med de gangene forsiden er rød.`] },
      D`### Protokollen, linje 8
      Leserbrevet sier: *Det var ikke skodde 20. juni, for vinden var nordvestlig.*

      Sett fyrvokterens tall inn i en krysstabell:`,
      { tab: [["", "Skodde", "Klart", "Sum"], ["Nordvest", "4", "44", "48"], ["Annen vind", "14", "58", "72"], ["Sum", "18", "102", "120"]] },
      D`Skipperen har rett i at skodde er sjeldnere når vinden er nordvestlig: $\frac{4}{48}\approx 8$ % mot $\frac{14}{72}\approx 19$ %. Men 8 prosent er ikke null. Det er omtrent hver tolvte dag. *Uvanlig* og *umulig* er to forskjellige ting. Noe uvanlig skjer hver eneste dag, for det er så mye som kan skje.

      Dessuten trenger vi ikke sannsynlighet her. Se i journalen: Kl. 13.50 sto skodda ved fyret. Skriv *holder ikke*.

      Les nå Astris logg en gang til (bilag 3): «13.50 Skodde.» Det er samme klokkeslett. Den ene notatboka lå i et fyr, den andre i en båt, og ingen av dem visste om den andre. Diktet hun opp tidspunktet, måtte hun hatt uvanlig flaks. Deler vi de ti timene på turen inn i bolker på ti minutter, er det 60 å velge mellom, så sjansen for å treffe riktig er omtrent $\frac{1}{60}$.

      Hva med kl. 14.00, som også står begge steder? Kan vi gange og si $\frac{1}{60}\cdot \frac{1}{60}$? Nei. Har hun først truffet på skodda, er det ikke lenger tilfeldig hva som passer etterpå. Å gange krever at hendelsene ikke har med hverandre å gjøre. En god etterforsker regner heller litt for forsiktig. Mappa har nå to klokker å tenke på. Skriv i margen: *Hvordan kan to klokker være enige med hverandre og uenige med brygga?*

      ### Før du begynner
      - Er utfallene like sannsynlige? Hvis ikke, kan du ikke bare telle.
      - Etter hverandre: gang. På ulike måter: legg sammen. Minst én: gå baklengs.
      - Legges det tilbake? Betyr rekkefølgen noe?
      - Hvem er nevneren?`
    ], oppg: [
      O(1, D`Du kaster to terninger. Hva er sannsynligheten for sum 4? For at summen ikke er 4?`, D`$\frac{3}{36}=\frac{1}{12}$ og $\frac{11}{12}$.`),
      O(1, D`Hvor mange tosifrede tall kan du lage av sifrene 3, 5, 7 og 8 når et siffer bare kan brukes én gang?`, D`$4\cdot 3=12$`),
      O(2, D`Sjansen for at bussen er i rute, er 0,8. Hva er sjansen for at den er i rute tre dager på rad?`, D`$0,8^3=0,512$`),
      O(2, D`Av 80 gjester har 50 bestilt fisk, og 30 av dem vil ha dessert. Til sammen skal 45 ha dessert. Hvor mange skal verken ha fisk eller dessert?`, D`15 med dessert uten fisk. $30-15=15$.`),
      O(3, D`Et spill koster 10 kr. Du kaster en terning. Sekser gir 30 kr, femmer gir 15 kr, resten ingenting. Finn forventet gevinst, og hvor mye du taper på 60 spill.`, D`$\frac{30+15}{6}=7,50$ kr. Du taper 2,50 kr per spill, omtrent 150 kr på 60.`),
      O(3, D`En pose har 6 hvite og 4 svarte brikker. Du tar to uten å legge tilbake. Finn sannsynligheten for én av hver.`, D`$\frac{6}{10}\cdot \frac{4}{9}+\frac{4}{10}\cdot \frac{6}{9}=\frac{48}{90}\approx 0,53$`),
      O(4, D`Værmeldingen sier 30 % sjanse for regn. Det regner. Var meldingen feil? Hvordan kunne du undersøkt om værmeldingene er gode?`, D`Nei. 30 % betyr at det regner på omtrent tre av ti slike dager. Samle alle dagene det ble meldt 30 %, og se om det regnet på omtrent 30 % av dem.`),
      O(4, D`En tippekonge på nett har tippet riktig på ti kamper på rad. 5000 andre har også prøvd. Hvor mange av dem ville du ventet skulle klare det ved å gjette mellom to utfall?`, D`$5001\cdot (\frac{1}{2})^{10}\approx 4,9$, altså omtrent fem. Det er ikke imponerende at *noen* klarte det.`),
      O(5, D`Lag tre oppgaver der svaret er $\frac{1}{12}$: en med to terninger, en med valgtre uten tilbakelegging og en med telling av muligheter.`, D`For eksempel: summen 4 på to terninger. En pose med 1 rød, 1 blå og 2 hvite, først rød og så blå: $\frac{1}{4}\cdot \frac{1}{3}$. Å gjette leder og kasserer når de velges tilfeldig blant 4: $\frac{1}{4\cdot 3}$.`)
    ] }
  ],
  sam: [
    D`Er alle utfallene like sannsynlige, er sannsynligheten gunstige delt på mulige. $P(\text{ikke } A)=1-P(A)$.`,
    D`Forventet gevinst er det du får igjen per spill i det lange løp. Er den lik prisen, er spillet rettferdig.`,
    D`Flere valg etter hverandre: gang. Betyr ikke rekkefølgen noe, må du dele på antall ganger hver gruppe er talt.`,
    D`I et valgtre ganger du langs veiene og legger sammen mellom dem. «Minst én» er 1 minus «ingen».`,
    D`I en krysstabell er nevneren summen av dem spørsmålet gjelder.`,
    D`Relativ frekvens er et anslag på sannsynligheten. Flere forsøk gir et bedre anslag, men gamle resultater blir ikke rettet opp.`] }
]];
}
