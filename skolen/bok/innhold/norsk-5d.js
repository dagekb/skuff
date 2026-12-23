/* Norsk 5, kapittel 4: Hva er det som uler? Tegnesakene og rammen er forklart øverst i norsk-5.js. */
{
const { NATT, SNO, SNO2, SNO3, VARM, TRE, TRE2, PAP, BLEKK, TX5, p5, c5, e5, r5, g5, t5, ark5, ton5, glod5, klipp5, snofall5, folk5, byste5, hytte5, rypestrek5, spor5, scene5, bokark5, bordet5, skaal5, lykt5, bok5, O, marg5, lapp5 } = BOKER["norsk-5"].v;
// Vinden over pipa og pusten over flaska
const uler = () => { const virvel = (x, y, s) => p5(`M${x} ${y}c${10 * s} ${-9 * s} ${24 * s} ${2 * s} ${16 * s} ${12 * s}c${-6 * s} ${7 * s} ${-16 * s} ${2 * s} ${-12 * s} ${-5 * s}`, "none", "#2f78b8", 3), pil = (x, y, b) => p5(`M${x} ${y}h${b}m-9 -6l9 6 -9 6`, "none", "#2f78b8", 4); return ark5(640, 270, r5(0, 0, 640, 270, "#eaf2fb", 10)
  + r5(0, 214, 320, 56, TRE) + p5("M0 214L320 176V214Z", TRE) + p5("M0 212L320 174", "none", "#fff", 9) + r5(130, 92, 14, 122, "#7d7f8c") + r5(190, 92, 14, 122, "#7d7f8c") + r5(144, 92, 46, 160, "#d3dbe8") + pil(28, 62, 84) + pil(28, 82, 78) + virvel(142, 82, 1.500) + virvel(176, 74, 1.200) + pil(214, 66, 78)
  + p5("M167 116V204M160 126l7 -10 7 10M160 194l7 10 7 -10", "none", "#c23f1c", 3) + t5(214, 142, "Lufta inni", { a: "start", s: 15 }) + t5(214, 161, "pipa dirrer", { a: "start", s: 15 }) + t5(28, 40, "vind", { a: "start", s: 16, f: "#1f5f95" })
  + p5("M320 24V246", "none", "#b7c6dc", 2, `stroke-dasharray="5 7"`)
  + p5("M452 96H480V130C480 146 502 152 502 172V236C502 243 498 246 492 246H440C434 246 430 243 430 236V172C430 152 452 146 452 130Z", "#cfe6d6", "#4f8f6c", 3) + p5("M432 196H500V236C500 242 496 244 492 244H440C436 244 432 242 432 236Z", "#8fc3e8") + pil(362, 82, 72) + virvel(454, 86, 1.200) + p5("M466 112V186M459 122l7 -10 7 10M459 176l7 10 7 -10", "none", "#c23f1c", 3) + t5(516, 164, "Lufta inni", { a: "start", s: 15 }) + t5(516, 183, "flaska dirrer", { a: "start", s: 15 }) + t5(362, 60, "pust", { a: "start", s: 16, f: "#1f5f95" }), 640, "Vind som blåser over åpningen på ei pipe, og pust som blåser over åpningen på ei flaske. I begge dirrer lufta inni."); };
// Kart med ruter over Vindskaret
const skarkart = (alt = "Kart over Vindskaret med rutene A til E og 1 til 4") => { const B = 112, H = 92, X = i => 34 + i * B, Y = i => 30 + i * H, b = 34 + 5 * B + 10, h = 30 + 4 * H + 84, topp = (x, y, s, n) => g5(x, y, s, p5("M-40 22L-8 -30L8 -12L18 -22L46 22Z", "#a9b4c6") + p5("M-8 -30L-20 -11L-10 -14L-4 -8L4 -16L8 -12Z", "#fff")) + t5(x, y + 38, n, { s: 13, halo: "#fff" });
  const hus = (x, y) => r5(x - 9, y - 6, 18, 13, "#c23f1c") + p5(`M${x - 13} ${y - 5}L${x} ${y - 17}L${x + 13} ${y - 5}Z`, "#8a2a12"), buss = (x, y) => r5(x - 14, y - 12, 28, 17, "#2f78b8", 4) + r5(x - 10, y - 9, 8, 6, "#dcecfa") + r5(x + 1, y - 9, 8, 6, "#dcecfa") + c5(x - 7, y + 6, 3.500, "#222") + c5(x + 7, y + 6, 3.500, "#222"), skred = (x, y, b, h) => { const l = []; for (let k = -h; k < b; k += 14) l.push(`M${x + Math.max(k, 0)} ${y + Math.max(-k, 0)}L${x + Math.min(k + h, b)} ${y + Math.min(h, b - k)}`); return r5(x, y, b, h, "#e34a33", 8, `opacity=".12"`) + p5(l.join(""), "none", "#d23f2a", 2.200, `opacity=".65"`); };
  return ark5(b, h, r5(0, 0, b, h, "#fff", 8) + r5(X(0), Y(0), 5 * B, 4 * H, "#eef5ee") + p5(`M${X(0)} ${Y(1.8)}C${X(1.2)} ${Y(1.2)} ${X(1.8)} ${Y(1)} ${X(2.5)} ${Y(.9)}S${X(4)} ${Y(1)} ${X(5)} ${Y(1.500)}V${Y(0)}H${X(0)}Z`, "#f7fafc")
    + skred(X(3) + 8, Y(0) + 10, B - 16, 2 * H - 30)
    + p5(`M${X(1.750)} ${Y(0)}C${X(1.6)} ${Y(1)} ${X(1.3)} ${Y(1.6)} ${X(1.5)} ${Y(2.5)}S${X(1.2)} ${Y(3.5)} ${X(1.3)} ${Y(4)}`, "none", "#5fa3d8", 5)
    + e5(X(3.5), Y(2.42), 42, 22, "#8cc3ea", `stroke="#5fa3d8" stroke-width="2"`) + t5(X(3.5), Y(2.86), "Lemenvatnet", { s: 13, halo: "#eef5ee" })
    + topp(X(.55), Y(.42), 1, "Rypetoppen") + topp(X(4.5), Y(.5), .9, "Kvasstind")
    + p5(`M${X(4.42)} ${Y(3.42)}C${X(4)} ${Y(3.42)} ${X(3.4)} ${Y(3.5)} ${X(3)} ${Y(3.2)}S${X(2.500)} ${Y(2.2)} ${X(2.500)} ${Y(1.8)}`, "none", "#1d1a2f", 3, `stroke-dasharray="2 8"`) + p5(`M${X(2.400)} ${Y(1.720)}C${X(2.1)} ${Y(2)} ${X(1.8)} ${Y(2.450)} ${X(1.5)} ${Y(2.500)}S${X(.7)} ${Y(3)} ${X(.5)} ${Y(3.3)}`, "none", "#1d1a2f", 3, `stroke-dasharray="2 8"`)
    + r5(X(1.5) - 13, Y(2.5) - 5, 26, 10, "#8a4b2a", 2) + t5(X(1.55) + 16, Y(2.5) + 22, "Steinbrua", { s: 13, halo: "#eef5ee" })
    + g5(X(2.5), Y(1.5), 1, hus(0, 0)) + t5(X(2.5), Y(1.5) - 22, "Stormbu", { s: 14, halo: "#fff" }) + buss(X(.5), Y(3.45)) + t5(X(.5), Y(3.45) + 24, "Lidalen", { s: 14, halo: "#eef5ee" }) + hus(X(4.5), Y(3.45)) + hus(X(4.72), Y(3.52)) + t5(X(4.55), Y(3.52) + 24, "Austdalen", { s: 14, halo: "#eef5ee" })
    + Array.from({ length: 6 }, (_, i) => p5(`M${X(i)} ${Y(0)}V${Y(4)}`, "none", "#9aa6bb", 1.200)).join("") + Array.from({ length: 5 }, (_, i) => p5(`M${X(0)} ${Y(i)}H${X(5)}`, "none", "#9aa6bb", 1.200)).join("")
    + ["A", "B", "C", "D", "E"].map((q, i) => t5(X(i + .5), 21, q, { s: 17 })).join("") + [1, 2, 3, 4].map((q, i) => t5(18, Y(i + .5) + 6, q, { s: 17 })).join("")
    + g5(X(5) - 20, Y(2) + 28, 1, p5("M0 -20L8 6L0 1L-8 6Z", TX5) + t5(0, 22, "N", { s: 14 }))
    + g5(X(0), Y(4) + 26, 1, hus(14, 6) + t5(34, 9, "hus eller hytte", { a: "start", s: 13, v: 600 }) + buss(158, 4) + t5(180, 9, "buss", { a: "start", s: 13, v: 600 }) + p5("M232 4h46", "none", TX5, 3, `stroke-dasharray="2 8"`) + t5(290, 9, "løype om vinteren", { a: "start", s: 13, v: 600 }) + skred(424, -8, 32, 24) + t5(464, 9, "skredfare", { a: "start", s: 13, v: 600 }) + r5(1, 30, 26, 10, "#8a4b2a", 2) + t5(34, 40, "bru", { a: "start", s: 13, v: 600 }) + e5(158, 35, 16, 8, "#8cc3ea", `stroke="#5fa3d8" stroke-width="2"`) + t5(180, 40, "vann", { a: "start", s: 13, v: 600 }) + p5("M232 35h46", "none", "#5fa3d8", 5) + t5(290, 40, "elv", { a: "start", s: 13, v: 600 })), 620, alt); };
// To plakater til samme foredrag
// Mattis med de tre flaskene: jo mer vann, desto lysere tone
const flasker5 = () => { const flaske = (x, y, vann) => g5(x, y, 1, klipp5(p5("M-13 -118h26v26c0 16 19 20 19 40v44q0 8 -8 8h-48q-8 0 -8 -8v-44c0 -20 19 -24 19 -40z", "#000"), r5(-34, -120, 68, 122, "#cfe6d8") + r5(-34, -vann, 68, vann + 2, "#7fb9e6") + (vann ? p5(`M-34 ${-vann}h68`, "none", "#fff", 2.500) : "") + r5(-22, -46, 5, 34, "#fff", 2.500, `opacity=".55"`)) + p5("M-13 -118h26v26c0 16 19 20 19 40v44q0 8 -8 8h-48q-8 0 -8 -8v-44c0 -20 19 -24 19 -40z", "none", "#4a9168", 3) + r5(-16, -122, 32, 8, "#4a9168", 3)), tone = (x, y, t, n) => p5(Array.from({ length: n }, (_, i) => `M${x - 24} ${y + i * 7}q12 -8 24 0t24 0`).join(""), "none", "#ffd98a", 2.600) + t5(x, y - 14, t, { s: 17, f: "#ffeccb", v: 700 });
  return ark5(700, 280, klipp5(r5(0, 0, 700, 280, "#000", 12), r5(0, 0, 700, 280, "#4a2a1c") + [46, 92, 138, 184].map(y => p5(`M0 ${y}H700`, "none", "#3b2015", 2)).join("") + glod5(610, 170, 210) + folk5("Mattis", { x: 70, y: 34, s: 1.500, mine: "undrer", blikk: 1.500 }) + r5(0, 214, 700, 66, "#a9683f") + r5(0, 214, 700, 5, "#c98d57") + p5("M0 246H700", "none", "#915632", 2) + flaske(300, 250, 0) + flaske(420, 250, 44) + flaske(540, 250, 92) + tone(300, 86, "dyp", 1) + tone(420, 86, "lysere", 2) + tone(540, 86, "lysest", 3) + lykt5(650, 240, 1.150)), 540, "Mattis bak et bord med tre flasker. Den tomme gir en dyp tone, den halvfulle en lysere, og den nesten fulle gir den lyseste."); };
const plakat = god => ark5(280, 190, r5(4, 4, 272, 182, "#fff", 6, `stroke="#8a93ad" stroke-width="2"`) + (god ? t5(140, 40, "Hvorfor uler det?", { s: 23 }) + g5(14, 58, .394, uler().replace(/^<svg[^>]*>|<\/svg>$/g, "")) .replace(/^/, `<g>`) + "</g>" : t5(140, 26, "Vinden og hvorfor den lager lyd i pipa på hytta", { s: 10.500 }) + Array.from({ length: 13 }, (_, i) => p5(`M18 ${40 + i * 10.500}H${[262, 250, 258, 240, 262, 254, 200, 262, 246, 258, 262, 236, 170][i]}`, "none", "#6b7390", 2.600, `stroke-dasharray="${[14, 22, 9, 17][i % 4]} 4"`)).join("") + F.dyr("lemen", { x: 192, y: 118, b: 78, skygge: false })), 280, god ? "Plakat med stor overskrift og ett stort bilde" : "Plakat full av bitte liten skrift");

BOKER["norsk-5"].mer = [...(BOKER["norsk-5"].mer || []), () => [
  {
    navn: "Hva er det som uler?",
    laer: ["Finne nøkkelord og skrive korte notater du forstår senere", "Lese tekst, tabell og diagram sammen", "Lese kart med ruter og tidslinjer", "Finne fram i ei fagbok og velge gode søkeord", "Vurdere om du kan stole på en kilde, og vise hvor du har noe fra", "Bygge en fagtekst med innledning, hoveddel og avslutning", "Holde et foredrag"],
    inn: [
      { les: "Dag 4", av: "Torsdag 18. februar", f: ark5(760, 330, scene5(760, 330, { natt: true, storm: true, x: 380, y: 250, s: 1.050, spor: false }), 760, "Stormbu om natta. Snøen driver vannrett forbi vinduene."), t: "Natt til torsdag", tekst: `Om natta skiftet lyden. Til nå hadde det ult i pipa. Nå *sang* det, langt og lyst, og så falt tonen og ble til et stønn.

«Hører dere?» hvisket Kasper i mørket. «Det er han som bodde her før.»

«Ingen har bodd her før», sa Idris. «Det er ei hytte.»

«Han som aldri kom fram, da.»

Det ble så stille i køyene at de hørte hverandre ikke sove. Så sa Mattis: «Det er v-vinden.»

«Vet du det?» sa Linh. «Eller tror du det?»

Det var et godt spørsmål, og ved frokosten var det fremdeles ikke svart på. Herman dunket knokene i bordet. «Vi har 23 bøker, en vindmåler på taket, en radio og fire voksne hoder hvis vi teller hunden», sa han. «Hver av dere velger én ting dere lurer på. I kveld holder dere foredrag. Hvem vil finne ut hva det er som uler?»

Mattis rakte opp hånda. Han så ut til å angre før den var helt oppe.

«Du slipper å holde foredrag hvis du ikke vil», sa Herman lavt.

«Jeg v-vil finne det ut», sa Mattis. «Så får jeg se.»

Idris skrev i vindloggen: *18. februar 2027, klokka 8: 27 meter i sekundet.* Så ble han sittende med blyanten i været. «18. februar», sa han. «Siden i hytteboka. Det er nøyaktig seksti år siden i dag.»

En tallerken glapp på kjøkkenet. Den knuste ikke. Bergljot sa at den var glatt.` },
      { tenk: "Linh spør: «Vet du det? Eller tror du det?» Hva er forskjellen? Finn én ting du *vet*, og én ting du bare *tror*.", svar: "Når du vet noe, kan du vise hvordan du vet det: Du har sett det, målt det eller lest det hos en du kan stole på. Når du tror, mangler beviset.", linjer: 3 },
      { tenk: "To ting i teksten har med året 1967 å gjøre. Hvilke?", svar: "Idris oppdager at det er nøyaktig seksti år siden siden i hytteboka ble skrevet, og rett etterpå mister Bergljot en tallerken." }
    ],
    del: [
      {
        navn: "Ordene som bærer teksten", ferd: ["l5-nokkelord"], antall: [1, 1, 1, 1, 1],
        inn: [
          `Mattis fant fram *Fjellboka*, den tykkeste i hylla. Den hadde fire hundre sider, og han hadde én dag. Da må man lese på en annen måte enn når man leser en fortelling. Han var ute etter **nøkkelord**: de viktigste ordene, de som bærer resten av teksten slik stolpene bærer et tak.`,
          { les: "Derfor uler det", av: "Fra «Fjellboka», side 12", f: uler(), t: "Pipa og flaska virker på samme måte", tekst: `Vind er luft som flytter på seg. I seg selv er den nesten stille. Lyden kommer først når lufta møter noe som står i veien.

Når vinden treffer en skarp kant, for eksempel et hushjørne eller toppen av ei pipe, klarer den ikke å følge kanten rundt. Lufta snurrer og danner små virvler. Virvlene kommer tett etter hverandre og dytter på lufta omkring, og det er disse dyttene øret ditt oppfatter som lyd.

Står det et hulrom rett ved, blir lyden mye sterkere. Lufta inni ei pipe begynner å dirre fram og tilbake, akkurat som i ei flaske når du blåser over åpningen. Ei lang pipe gir en dyp tone. Et lite nøkkelhull gir en lys.

Blåser det hardere, kommer virvlene raskere, og tonen stiger. Løyer vinden, synker den igjen. Derfor kan det høres ut som om pipa jamrer. Det er altså ikke noen som klager. Det er lufta i ditt eget hus som spiller.` },
          `### Stryk-prøven
Hvordan vet du hvilke ord som er nøkkelord? Stryk ordet, og les setningen på nytt. Blir den uforståelig, var ordet viktig. Prøv på den andre setningen i det andre avsnittet:

> Lufta snurrer og danner små virvler.

Stryk *små*: *Lufta snurrer og danner virvler.* Det går bra. Stryk *virvler*: *Lufta snurrer og danner små.* Nå er meningen borte. *Virvler* er et nøkkelord.

### Setningen som er sjef
Hvert avsnitt i en god fagtekst har én **temasetning**. Det er setningen som sier hva hele avsnittet handler om, og resten av setningene forklarer den. Temasetningen står oftest først, men den kan også stå til slutt. I det tredje avsnittet er den: *Står det et hulrom rett ved, blir lyden mye sterkere.* Resten av avsnittet forteller hvordan.

Har du dårlig tid, leser du temasetningene først. Da har du skjelettet til hele teksten.

### Et notat du forstår i morgen
Mattis skrev notat på to måter. Først slik: *Lufta dirrer og sånn. Flaske.* Så leste han det en time senere og skjønte ingenting. Neste forsøk ble et notat i to kolonner:`,
          { tab: [["Spørsmål", "Stikkord"], ["Når lager vind lyd?", "når lufta møter en kant"], ["Hva skjer ved kanten?", "virvler dytter på lufta"], ["Hvorfor så høyt i pipa?", "hulrom dirrer, som flaske"], ["Hvorfor opp og ned?", "hard vind: lys tone"]], t: "Mattis' notat. Dekk til den høyre kolonnen, så kan du høre deg selv." },
          { regel: "**1. Kort:** to til fem ord på hver linje.\n\n**2. Tydelig:** Du skal forstå det om en uke. *Og sånn* sier ingenting.\n\n**3. Sant:** Det må stemme med teksten.\n\n**4. Dine ord:** Tenk først, skriv etterpå. Da er det hodet som arbeider, og ikke bare hånda.", navn: "Et godt notat" },
          { eks: "Finn nøkkelordene og skriv et notat til dette avsnittet:\n\n*Fjellreven kan leve i mer enn førti kuldegrader. Pelsen er så tett at kulda ikke slipper inn, og reven har til og med hår under potene. Når den sover, legger den den tykke halen over snuta.*", los: ["Hva handler avsnittet om? **Temasetningen** er den første: Fjellreven tåler ekstrem kulde.", "Stryk-prøven: *til og med* og *så* kan gå. *Pels, hår under potene* og *hale* må bli, for det er de som forklarer hvordan reven klarer det.", "**Notat:** Fjellrev, –40 grader: tett pels, hår under potene, hale over snuta."] },
          { feil: "Mange streker under nesten alt i en tekst når de leter etter nøkkelord.", rett: "Er alt viktig, er ingenting viktig. Les hele avsnittet *før* du tar fram blyanten, og velg høyst tre til fem ord i hvert avsnitt." },
          { gjor: "Fyll ei tom glassflaske halvfull med vann. Blås over åpningen til du får en tone. Hell ut litt, og blås igjen. Ble tonen lysere eller dypere? Skriv ned hva du gjorde, og hva som skjedde, med høyst ti ord." }
        ],
        oppg: [
          O(1, "Hva er temasetningen i det siste avsnittet i «Derfor uler det»?\n\na) Blåser det hardere, kommer virvlene raskere, og tonen stiger.\n\nb) Det er altså ikke noen som klager.", "a. Hele avsnittet forklarer hvorfor tonen går opp og ned."),
          O(2, "Hvor får du den dypeste tonen: i ei lang pipe eller i et nøkkelhull? Hvor i teksten står det?", "I ei lang pipe. Det står i det tredje avsnittet."),
          O(3, "Bruk stryk-prøven på denne setningen, og skriv de tre viktigste ordene: *Lemen lever hele vinteren i små ganger under den myke snøen.*", "lemen, ganger, (under) snøen. *Vinteren* kan også være med. *Hele, små* og *myke* kan strykes.", { linjer: 1 }),
          O(4, "Finn en fagtekst på en halv til en hel side, i ei annen skolebok eller et blad. Lag et notat i to kolonner med minst fire spørsmål. Forklar teksten for noen ved hjelp av notatet.", "Du vurderer selv. Klarte du å forklare teksten uten å se i boka, var notatet godt.", { fri: true }),
          O(5, "Hvorfor husker man mer av et notat med egne ord enn av en avskrift? Skriv en forklaring på fire til fem setninger, med et eksempel du har opplevd.", "For å skrive med egne ord må du forstå innholdet og velge hva som er viktigst. Skriver du av, kan du gjøre det uten å tenke. Eksempelet ditt er like viktig som forklaringen.", { linjer: 7 })
        ]
      },
      {
        navn: "Når tekst og tall hører sammen", ferd: ["l5-fakta"], antall: [1, 0, 1, 0, 0],
        inn: [
          `Idris hadde valgt vinden. Ikke lyden, men farten. Han fant en tekst med en tabell i, og det første han gjorde, var å hoppe over tabellen. Det gjør mange. Men i en fagtekst er tabellen en del av teksten, og ofte står det beste der.`,
          { les: "Da vinden fikk navn", av: "Fra «Fjellboka», side 8", tekst: `Hvor mye blåser det når det «blåser litt»? For en som henger opp klær, er svaret ett. For en som skal over havet i en seilbåt, er det et helt annet.

Den irske sjøoffiseren Francis Beaufort ville ha ord som alltid betydde det samme. I 1806 begynte han derfor å bruke en liste med faste trinn i dagboka si. Han målte ikke vinden, for det fantes ikke gode instrumenter om bord. I stedet så han på seilene. Trinnet ble bestemt av hvor mye seil skipet kunne føre uten at noe røk.

I dag måler vi vinden i meter i sekundet, men navnene bruker vi ennå. Skalaen går fra 0, som er stille, til 12, som er orkan. En orkan er så sjelden inne i landet at mange aldri opplever en. Langs kysten og på fjellet må folk regne med å møte den.

Legg merke til at tallene ikke øker jevnt. Fra bris til kuling merker du mest at lua letter. Fra storm til orkan er det huset du må tenke på.` },
          { tab: [["Navn", "Styrke", "Meter i sekundet", "Det du kan se på land"], ["Svak vind", "2", "1,6–3,3", "Du kjenner vinden i ansiktet. Løvet rører på seg."], ["Frisk bris", "5", "8,0–10,7", "Små løvtrær svaier."], ["Sterk kuling", "8", "17,2–20,7", "Kvister brekker. Det er tungt å gå mot vinden."], ["Full storm", "10", "24,5–28,4", "Trær rykkes opp med rota. Store skader på hus."], ["Orkan", "12", "32,7 og mer", "Uvanlig store ødeleggelser."]], t: "Fem av de tretten trinnene på Beauforts skala" },
          { regel: "**Slik leser du en tabell:**\n\n1. Les bildeteksten: Hva handler tabellen om?\n2. Les overskriften i hver kolonne. Der står det hva tallene betyr.\n3. Finn raden din, og gå bortover til riktig kolonne.\n\nTall og korte fakta står ofte i tabellen. **Hvorfor** og **hvordan** står ofte i teksten.", navn: "Først overskriftene, så tallene" },
          { eks: "Vindmåleren på Stormbu viste 27 meter i sekundet torsdag morgen. Hva heter en slik vind, og hvorfor brukte Beaufort seil for å finne det ut?", los: ["To spørsmål, to steder. Det første er et **tall**: Jeg går til tabellen.", "Kolonnen heter *Meter i sekundet*. Tallet 27 ligger mellom 24,5 og 28,4. Raden er **full storm**.", "Det andre begynner med *hvorfor*: Jeg går til teksten. **Det fantes ikke gode instrumenter om bord**, så han så på seilene i stedet."] },
          `### Et bilde av tallene
Idris leste av måleren hver morgen klokka 8. Tallet fra mandag, før de kom, lå i minnet på måleren. Så tegnet han et **søylediagram**. I en tabell må du sammenligne tallene i hodet. I et diagram ser du det med en gang.`,
          { f: F.soyler([["Mandag", 12, "bla"], ["Tirsdag", 22, "bla"], ["Onsdag", 25, "bla"], ["Torsdag", 27, "bla"]], { over: true, b: 460 }), t: "Vind på Stormbu klokka 8, i meter i sekundet" },
          `Diagrammet viser *at* det blåser mer for hver dag. Det viser ikke *hvorfor*. Skal du vite det, må du lese, spørre eller undersøke.`,
          { feil: "Mange svarer på spørsmål til en fagtekst med det de husker fra før. «Orkan er 30 meter i sekundet, det har jeg hørt på TV.»", rett: "Svaret skal komme fra teksten du har foran deg. Der står det 32,7 og mer. Er du uenig med teksten, kan du undersøke det etterpå, men først må du vite hva den sier." }
        ],
        oppg: [
          O(1, "Hvilken styrke på skalaen har sterk kuling, og hva kan du se på land?", "Styrke 8. Kvister brekker, og det er tungt å gå mot vinden."),
          O(2, "Hvor mye mer blåste det torsdag enn mandag, ifølge diagrammet til Idris?", "15 meter i sekundet mer (27 – 12 = 15)."),
          O(3, "Er svaret i teksten, i tabellen eller i begge?\n\na) Når begynte Beaufort å bruke lista si?\n\nb) Hvor mange meter i sekundet er frisk bris?\n\nc) Hvilket tall har orkan på skalaen?", "a) i teksten (1806) b) i tabellen (8,0–10,7) c) i begge (12)"),
          O(4, "Mål noe hver dag i fem dager: temperatur, skritt, antall biler forbi vinduet på fem minutter, eller noe annet. Lag en tabell med overskrifter og et søylediagram. Skriv tre setninger om hva tallene viser, og én om hva de *ikke* viser.", "Du vurderer selv. Sjekk at kolonnene har overskrift, og at den siste setningen handler om noe tallene ikke kan svare på, for eksempel hvorfor.", { fri: true }),
          O(5, "En avis skriver: «Orkan i natt! Vinden var oppe i 26 meter i sekundet.» Hva er galt? Skriv en høflig beskjed til avisen der du viser til tabellen.", "26 meter i sekundet er full storm, ikke orkan. Orkan begynner på 32,7. En god beskjed sier hva som er feil, hva som er riktig, og hvor du har det fra.", { linjer: 5 })
        ]
      },
      {
        navn: "Kart og tidslinjer", ferd: ["l5-figur"], antall: [1, 1, 1, 1, 1],
        inn: [
          `På radioen klokka seks spurte Røde Kors hvor skredfaren var størst. «Der bratta er», sa Kasper. «Hvilken bratte?» sa radioen. Det finnes ganske mange på et fjell.

Noen ting er vanskelige å si med ord og lette å vise. Et **kart** viser *hvor*. En **tidslinje** viser *når*. Et **diagram** viser *hvor mye*.`,
          { f: skarkart(), t: "Vindskaret mellom Lidalen og Austdalen" },
          { regel: "**1. Finn nord.** På kart er nord nesten alltid opp. Da er sør ned, øst til høyre og vest til venstre.\n\n**2. Les tegnforklaringen.** Den sier hva hvert tegn og hver farge betyr.\n\n**3. Bruk rutene.** Først bokstaven, så tallet. Stormbu ligger i **C2**.", navn: "Tre ting å gjøre med et kart" },
          `Nå kan Kasper svare: «Skredfaren er størst i D1 og D2.» Det er fire tegn, og ingen kan ta feil.

Kartet forteller mer enn det som står på det. Se på løypa fra Stormbu til Austdalen. Den går ikke rett øst, selv om det er kortest. Hvorfor ikke? Følg den med fingeren, og se hva den går utenom. Å lese et kart er litt som å lese mellom linjene.

Mange kart sier også hvor langt noe er i virkeligheten. Det kalles **målestokk**. Her er hver rute omtrent én kilometer bred. Fra Stormbu til Lidalen er det to ruter bortover og to nedover, altså nesten tre kilometer om du kunne fly. Løypa svinger, så på ski blir det litt lenger.

### Tida på en strek
En tidslinje går fra venstre mot høyre. Det som skjedde først, står lengst til venstre. Er det langt mellom to prikker, gikk det lang tid.`,
          { f: F.tidslinje([[1923, "Laftes i Austdalen"], [1946, "Tyttebærår", "oransje"], [1967, "Fem døgn storm", "rod"], [2027, "Vi er her!", "gronn"]], { fra: 1915, til: 2035, d: 0, b: 480 }), t: "Stormbu på en strek" },
          { eks: "Hvor lang tid gikk det fra stormen i hytteboka til elevene kom til Stormbu?", los: ["Finn de to prikkene: 1967 og 2027.", "Regn ut avstanden: 2027 – 1967 = **60 år**.", "Sjekk med øyet: Avstanden er større enn den mellom 1923 og 1967. Det stemmer, for der er det 44 år."] },
          { feil: "Mange tror at et diagram eller en tidslinje forklarer hvorfor noe skjedde.", rett: "Tidslinja viser at hytta ble laftet i 1923. At den måtte bygges to ganger, og hvorfor, må du finne i en tekst. Spør alltid: Hva viser denne figuren, og hva sier den ingenting om?" },
          { gjor: "**Gjem og finn med ruter.** Tegn et kart over klasserommet, hjemmet ditt eller skolegården, med ruter fra A til E og 1 til 4. Lag tegnforklaring. Gjem en liten ting på stedet, og fortell bare hvilken rute den er i." }
        ],
        oppg: [
          O(1, "Hvilken rute ligger disse i?\n\na) Lidalen b) Austdalen c) Lemenvatnet", "a) A4 b) E4 c) D3"),
          O(2, "Du står på Stormbu og skal til bussen i Lidalen. Hvilken himmelretning går du mot, og hva må du over på veien?", "Mot sørvest (vest og sør er også greit hvis du sier begge). Du må over elva på Steinbrua."),
          O(3, "Hvorfor går ikke vinterløypa rett fra C2 til E4? Bruk tegnforklaringen.", "Den går utenom D2, der det er skredfare, og sør for Lemenvatnet.", { linjer: 2 }),
          O(4, "Lag en tidslinje over ditt eget liv med minst fem hendelser. La avstanden mellom prikkene vise hvor lang tid det gikk. Skriv så to setninger om noe tidslinja ikke kan fortelle.", "Du vurderer selv. Bruk linjal: Er ett år to centimeter, må to år være fire.", { fri: true }),
          O(5, "Røde Kors skal hjelpe folk fra Stormbu til Austdalen, men sikten er dårlig. Skriv en beskrivelse av løypa som kan leses høyt på radio. Bruk ruter og himmelretninger, og nevn hva de må passe på.", "For eksempel: Gå mot sør fra Stormbu i C2, gjennom C3. Hold dere borte fra D1 og D2, der er det skredfare. Når dere har kommet til C4, svinger dere mot øst og går sør for Lemenvatnet, gjennom D4, til Austdalen i E4.", { linjer: 7 })
        ]
      },
      {
        navn: "Finn fram, og finn ut om det er sant", ferd: ["l5-finnfram"], km: "KM14173", antall: [1, 1, 1, 1, 1],
        inn: [
          `Linh la mobilen på bordet, midt mellom to talglys, og så på den. «Hvordan fant folk ut av ting før?» spurte hun.

Herman pekte på hylla.

Å lete i en fagbok er å søke. Du trenger bare å vite hvor søkefeltet er. En fagbok har to: ett foran og ett bak.`,
          { rad: [{ f: lapp5("Innhold", ["Været i høyden … 7", "Dyr og fugler … 29", "Snø og skred … 49", "Når noe går galt … 63", "Førstehjelp … 77", "Kart og løyper … 95"]), t: "Foran: **innholdsfortegnelsen**. Kapitlene i den rekkefølgen de kommer." }, { f: lapp5("Register", ["fjellrev 31–34", "fjellrype 35–39", "fonn 14, 52", "frostskade 79, 81", "lemen 40–43", "lirype 44"]), t: "Bak: **registeret**. Viktige ord i alfabetisk rekkefølge, med sidetall." }] },
          `Bruk innholdsfortegnelsen når du vil vite mye om et stort emne. Bruk registeret når du leter etter ett bestemt ord. I registeret betyr **31–34** alle sidene fra 31 til 34, og **14, 52** betyr to steder.

Begynner to ord likt, er det den første *ulike* bokstaven som bestemmer. *Fjellrev* og *fjellrype* er like til og med *r*. Så kommer *e* og *y*, og *e* er først i alfabetet.

### På biblioteket
Bibliotekene deler bøkene i to. **Skjønnlitteratur** er diktet opp: romaner, dikt, tegneserier. **Faglitteratur** handler om virkeligheten: dyr, historie, kokebøker. Finner du ikke fram, spør du bibliotekaren. Det er ikke et tegn på at du er dårlig til å lete. Det er slik flinke folk gjør.

### Gode søkeord
På nettet er det du som må finne ordene. Tenk slik: *Hvilke ord står det på siden som har svaret?* To til fire presise ord er best.`,
          { tab: [["Du lurer på", "Svakt søk", "Bedre søk"], ["Hvordan holder rypa varmen om natta?", "ryper", "rype snøhule natt varme"], ["Hvor gammel kan et lemen bli?", "dyr alder", "lemen levealder"], ["Når kommer det nordlys i kveld?", "lys himmel", "nordlysvarsel i kveld"]], t: "Søkeord som treffer" },
          `### Kan du stole på det?
Stedet du har opplysningene fra, kalles en **kilde**. Kasper leste opp fra ei gammel bok: «Når lemenet blir riktig sint, sprekker det.» Linh fant det motsatte i *Fjellboka*: «Lemen kan være hissige, men de sprekker ikke. Døde lemen med hull i pelsen er tatt av rovdyr.» To bøker, to svar. Hvem har rett? Still fire spørsmål til kilden:`,
          { regel: "**Hvem** har laget den? Kan de noe om dette?\n\n**Når** ble den laget? Har vi lært mer siden da?\n\n**Hvorfor** ble den laget? For å forklare, for å selge noe, eller for å få oss til å le?\n\n**Hva sier andre?** Finn minst én kilde til som ikke har skrevet av den første.", navn: "Fire spørsmål til en kilde" },
          { eks: "Kaspers bok heter *Sagn og skrøner fra fjellet* og er fra 1911. *Fjellboka* er skrevet av to biologer i 2019. Hvem bør vi stole på når det gjelder lemenet?", los: ["**Hvem?** Biologer studerer dyr. Den som samlet skrøner, ville bevare gode historier.", "**Når?** Mellom 1911 og 2019 har forskere funnet ut mye om lemen.", "**Hvorfor?** Den ene vil underholde, den andre forklare.", "**Svar:** *Fjellboka*. Men skrønene er en fin kilde til noe annet: hva folk trodde før."] },
          { f: byste5("Bergljot", { mine: "undrer", maks: 150 }), t: "Bergljot Moen (71)", side: true },
          `Det samme gjelder på nettet og når du spør et KI-program. Et KI-program kan svare feil med akkurat like sikker stemme som når det svarer riktig. Spør det gjerne, men sjekk svaret i en kilde du vet hvem som har laget.

### Mennesker er også kilder
Linh ville skrive om hvordan det var på Stormbu før. Den beste kilden satt på en krakk og skrelte poteter.`,
          { les: "«Æ lærte å kok graut te mange»", av: "Intervju med Bergljot Moen, verten på Stormbu. Spørsmål: Linh. Referat: Ylva.", tekst: `**Hvor lenge har du vært vert her?**
«Det her e vinter nummer trettiåtte.»

**Hva er det verste som har skjedd?**
«Det va den gangen vi gikk tom for kaffe.»

**Og det beste?**
«At folk som itj kjente hverandre da dæm kom, står og græt på trappa når dæm skal hver te sitt.»

**Når var du på Stormbu aller første gang?**
«Å. Æ va elleve.»

**Hvem var du sammen med?**
«Han far. Han skulle reparer ovnen. Det tok litt lenger tid enn vi hadd tenkt.»

**Hva gjorde dere hele dagen?**
«Hørt på vinden. Og æ lærte å kok graut te mange. Om kvelden satt vi her og fortalte.»

**Skrev du i hytteboka?**
«No trur æ potetan koke tørr.»

**De står ikke på ennå.**
«Da får æ sett dæm på», sa Bergljot og reiste seg. Intervjuet var slutt.` },
          `Et **intervju** er en samtale der den ene spør for å få vite noe. Gode spørsmål begynner ofte med *hva, hvordan* eller *hvorfor*. Da kan den andre ikke bare svare ja eller nei. Ylva har skrevet svarene slik Bergljot sa dem, på dialekt. Da hører vi stemmen. Legg merke til hva Bergljot svarer på, og hva hun ikke svarer på.

### Si hvor du har det fra
Bruker du kilder i en tekst, må leseren få vite hvilke. Da kan andre sjekke, og de som gjorde arbeidet, får æren. Skriv en liste til slutt:`,
          { tab: [["Kilde", "Slik skriver du den"], ["Bok", "Etternavn, fornavn (år): *Tittel*. Forlag."], ["Nettside", "Navnet på siden, tittelen, adressen og datoen du leste den."], ["Person", "Navnet på den du snakket med, og datoen. Husk å spørre om lov."]], t: "Slik ser en kildeliste ut" },
          { feil: "«Kilde: Google» eller «Kilde: internett».", rett: "En søkemotor er en vei til kilden, ikke kilden selv. Å skrive det er som å svare «i et hus» når noen spør hvor du bor. Skriv navnet på siden du leste." }
        ],
        oppg: [
          O(1, "Hvor leter du: i innholdsfortegnelsen eller i registeret?\n\na) Du vil lese alt om skred.\n\nb) Du vil vite hva ordet *fonn* betyr.", "a) i innholdsfortegnelsen («Snø og skred», side 49) b) i registeret (*fonn*, side 14 og 52)"),
          O(2, "Skriv ordene slik de skal stå i et register: *skred, ski, snøhule, skare, storm*", "skare, ski, skred, snøhule, storm", { linjer: 1 }),
          O(2, "Lag gode søkeord (to til fire ord) til disse spørsmålene:\n\na) Hvor lenge varer en vanlig storm?\n\nb) Hva spiser fjellreven når det ikke finnes lemen?", "For eksempel: a) storm varighet timer b) fjellrev mat uten lemen"),
          O(3, "Hvilket spørsmål i intervjuet svarer Bergljot ikke på? Hva gjør hun i stedet?", "Om hun skrev i hytteboka. Hun begynner å snakke om poteter som ikke engang er satt på, og reiser seg.", { linjer: 2 }),
          O(4, "Bergljot er 71 år i februar 2027. Regn ut omtrent hvilket år hun var på Stormbu første gang. Sammenlign med tidslinja i del 4C. Skriv det du tenker, og gjem det til kapittel 8.", "2027 – 71 = 1956. 1956 + 11 = **1967**. Hva det kan bety, må du finne ut selv.", { linjer: 4 }),
          O(4, "Intervju en voksen om hvordan det var å være 10 år. Lag minst seks spørsmål først, og sørg for at høyst ett av dem kan besvares med ja eller nei. Skriv intervjuet på samme måte som Ylva.", "Du vurderer selv. Spurte du videre når du fikk et spennende svar? Da har du gjort det gode intervjuere gjør.", { fri: true }),
          O(5, "To kilder er uenige: Skiltet på veggen sier at Stormbu er fra 1923. Heftet sier at hytta ble satt opp i 1924. Kan begge ha rett? Bruk det du vet fra kapittel 1, og skriv en setning som skiltet burde ha hatt i tillegg.", "Ja. Hytta ble laftet i Austdalen i 1923 og satt sammen på fjellet i 1924. For eksempel: «Laftet i Austdalen 1923, reist på Vindskaret 1924.»", { linjer: 4 })
        ]
      },
      {
        navn: "Skriv en fagtekst", ferd: ["s5-fagtekst"], antall: [1, 1, 1, 1, 1],
        inn: [
          `Kasper hadde valgt lemen. Han liker lemen fordi de er små og sinte. Slik begynte teksten hans:

> Lemen er kjempesøte og de er sinte. De er 15 cm. Jeg så en i fjor på hytta til tanta mi og den hvinte. De spiser mose. Om vinteren er de under snøen. Noen tror de sprekker. De veier 110 gram. Reven spiser dem og ugla. Mose er det beste de vet tror jeg.

Alt det viktige er med. Likevel er det slitsomt å lese, for opplysningene ligger hulter til bulter som i en ryggsekk noen har tømt på golvet. En **fagtekst** skal gi leseren kunnskap, og da må den som skriver, rydde først.`,
          { regel: "**Innledning:** Kort. Si hva emnet er, gjerne med en setning som *Et lemen er …*\n\n**Hoveddel:** Lengst. Ett avsnitt til hver ting: utseende, mat, vinteren. Gi hvert avsnitt en **mellomtittel** når teksten er lang.\n\n**Avslutning:** Samle trådene med ord som *altså, derfor* eller *kort sagt*. Ingen nye fakta her.", navn: "Tre deler" },
          { f: F.dyr("lemen", { b: 230 }), side: true, t: "Lemen. Ingen annen norsk smågnager har så sterke farger." },
          `### Rydd før du skriver
Kasper skrev hver opplysning på en lapp og la lappene i hauger. *Jeg så en i fjor* fikk ingen haug, for den handlet om Kasper. *Kjempesøte* måtte ut, for det er noe han *synes*, og ikke noe man kan sjekke.

### Fakta eller mening?
Et **faktum** kan sjekkes: *Lemen spiser mose.* En **mening** er noe noen synes: *Lemen er søte.* I en fagtekst holder du meningene dine utenfor. Du kan fortsatt skrive levende. *Halen er så kort at du må lete etter den* er både sant og litt morsomt.

### Fagord må forklares
Bruker du et ord leseren kanskje ikke kan, forklarer du det med en gang, gjerne mellom to komma: *Lemen er gnagere, dyr med fortenner som vokser hele livet.*`,
          { feil: "Mange begynner fagteksten med «Jeg skal skrive om lemen fordi jeg synes det er et kult dyr».", rett: "Leseren vil vite noe om lemenet, ikke om deg. Gå rett på: «Et lemen er en liten gnager som lever på fjellet.»" },
          `Her er den ferdige teksten. Legg merke til at hvert avsnitt har én jobb.`,
          marg5([["**Lemen: fjellets lille kjempe**", "Tittelen sier hva teksten handler om, og gjør oss litt nysgjerrige."], ["Et lemen er en liten gnager som lever på fjellet i Norge, Sverige og Finland og på Kolahalvøya i Russland.", "**Innledning.** *Et lemen er …* Nå vet vi hva slags dyr det er, og hvor det bor."], ["**Utseende**\n\nLemenet blir opptil 15 centimeter langt og veier vanligvis ikke mer enn 110 gram. Pelsen er oransje, svart og gulhvit. Halen er så kort at du må lete etter den.", "**Hoveddel.** Ett avsnitt til hver haug. Alle målene står samlet, med *centimeter* og *gram* skrevet ut."], ["**Mat og vinter**\n\nLemen spiser mose, gress og andre planter. De sover ikke om vinteren. Under snøen graver de ganger, og der er det lunere enn over.", "Kasper sjekket det han trodde om mose, i *Fjellboka*. Det stemte."], ["**Et dyr med rykte**\n\nMange har hørt at lemen blir så sinte at de sprekker. Det er ikke sant. Men de er modige: Et lemen kan hvese og hyle mot et dyr som er mange ganger så stort.", "Han tok med myten, men sa tydelig fra at det er en myte."], ["Lemenet er altså et lite dyr som tåler mye: kulde, lange vintre og et dårlig rykte.", "**Avslutning.** *Altså* samler det vi har lest. Ingenting nytt."], ["Kilde: *Fjellboka* (2019), side 40–43.", "Leseren kan sjekke."]], "", "Kaspers fagtekst, tredje utkast, med kommentarer fra Herman"),
          `Den er ikke lenger enn den måtte være. Kasper leste den to ganger for seg selv og én gang høyt. Så sa han at hånda hans var blitt bedre.`,
          { eks: "Finn feilene i denne avslutningen: *Rypa er altså godt tilpasset vinteren. Jeg synes den er pen. Den kan veie 670 gram.*", los: ["*Altså* er fint. Leseren skjønner at teksten går mot slutten.", "*Jeg synes den er pen* er en mening. Ut.", "*670 gram* er et nytt faktum. Det hører til i hoveddelen, under *Utseende*.", "**Forslag:** Rypa er altså godt tilpasset vinteren, både i farge og i måten den sover på."] }
        ],
        oppg: [
          O(1, "Fakta eller mening?\n\na) Fjellrypa er hvit om vinteren.\n\nb) Fjellrypa er finere enn kråka.\n\nc) Fjellrypa har fjær på tærne.", "a) fakta b) mening c) fakta"),
          O(2, "Kasper strøk to opplysninger fra det første utkastet. Hvilke, og hvorfor?", "At lemen er kjempesøte (en mening), og at han så en i fjor (den handler om Kasper, ikke om lemen).", { linjer: 2 }),
          O(3, "Sett lappene om fjellrypa i tre hauger, og gi hver haug en mellomtittel:\n\n*hvit om vinteren – graver seg ned i snøen om natta – spiser knopper og kvister – hannen har svart stripe ved øyet – fjær på tærne – leter etter mat der vinden har blåst bort snøen*", "For eksempel **Utseende:** hvit om vinteren, svart stripe ved øyet, fjær på tærne. **Mat:** knopper og kvister, der vinden har blåst bort snøen. **Slik holder den varmen:** graver seg ned i snøen om natta. *Fjær på tærne* kan også stå her.", { linjer: 5 }),
          O(4, "Skriv fagteksten om fjellrypa ferdig. Bruk lappene, og ha med innledning, tre korte avsnitt med mellomtittel og en avslutning uten nye fakta.", "Du vurderer selv. Begynner den med hva ei fjellrype er? Handler hvert avsnitt om én ting? Er alle meninger ute?", { linjer: 13 }),
          O(5, "Finn en fagtekst om et dyr eller en ting på nettet eller i ei bok. Undersøk: Hva er innledningen? Hvilke mellomtitler finnes? Er det noen meninger i den? Skriv en vurdering på fem til sju setninger: Hva gjør teksten bra, og hva kunne vært bedre?", "Du vurderer selv. En god vurdering viser til bestemte steder i teksten.", { linjer: 8 })
        ]
      },
      {
        navn: "Hold foredrag", km: "KM14170",
        inn: [
          `Når du holder foredrag, er det stemmen, kroppen og det du viser fram, som skal bære kunnskapen din. Den største forskjellen fra en skriftlig tekst er at tilhørerne ikke kan bla tilbake. Derfor må du være enda tydeligere: si hva du skal snakke om, ta én ting om gangen, og si det viktigste til slutt en gang til.`,
          { les: "Foredraget til Mattis", av: "Slik Ylva skrev det ned", tekst: `Klokka var sju. Alle satt rundt bordet. Mattis hadde satt tre gamle flasker foran seg, og ved siden av dem lå det en liten lapp med fem stikkord på.

Han sa ingenting. Han løftet den første flaska og blåste. Det kom en lang, dyp tone. Han tok den neste, som var halvfull av vann. Den var lysere. Den tredje var nesten full, og den peip.

Muohta reiste seg. Ute svarte pipa.

«D-det er ikke han som bodde her før», sa Mattis. Han så på Kasper, og Kasper måtte le.

Så fortalte han. Om lufta som ikke kommer rundt hjørnet. Om virvlene som dytter. Noen ganger ble et ord sittende fast, og da ventet han på det. De andre ventet også. Det var ikke farlig stille. Det var bare stille.

«Når dere ligger der i natt», sa han til slutt, «så husk at p-pipa er ei flaske. En ganske s-stor en.»

Så tok han den dype flaska og blåste en gang til, helt til det ikke var mer luft igjen.` },
          { tenk: "Hva gjorde Mattis for å fange tilhørerne før han hadde sagt et eneste ord? Hvorfor virket det?", svar: "Han blåste i flaskene. Alle hørte den samme lyden som ute, og ble nysgjerrige på sammenhengen. Han viste det han skulle forklare.", linjer: 3 },
          { regel: "**1. Fang dem.** Begynn med en lyd, en ting, et spørsmål eller et kort øyeblikk.\n\n**2. Si hva det handler om.** «Jeg skal forklare hvorfor pipa uler.»\n\n**3. Ta tre poeng.** Flere er vanskelig å huske.\n\n**4. Slutt tydelig.** Si det viktigste en gang til. «Takk for meg» er greit, men si noe godt først.", navn: "Oppskrift på et foredrag" },
          `### Stikkord, ikke manus
Leser du opp en ferdig tekst, ser du ned i arket, og stemmen blir flat. Skriv heller **stikkord**. Da vet du *hva* du skal si, men finner setningene mens du snakker. Da høres det ut som deg.`,
          { rad: [{ f: bokark5([{ t: "1 blås i tre flasker", s: 19 }, { t: "2 kant → virvler", s: 19 }, { t: "3 hulrom dirrer", s: 19 }, { t: "4 hard vind: lys tone", s: 19 }, { t: "5 pipa = stor flaske", s: 19 }], { b: 300, alt: "Lapp med fem stikkord til foredraget" }), t: "Lappen til Mattis" }, { f: plakat(true), t: "Denne plakaten støtter den som snakker." }, { f: plakat(false), t: "Denne konkurrerer med den som snakker." }] },
          `### Det du viser
Du kan vise en ting, en plakat eller en digital presentasjon. Reglene er de samme: stor skrift, få ord, ett bilde om gangen. Står alt på veggen, leser tilhørerne i stedet for å høre på deg. Husk å skrive hvor bildene er fra.

Et foredrag *uten* noe å vise fram går også fint. Da må ordene lage bildene.

### Øv høyt
Øv minst tre ganger: først alene, så foran speilet eller en venn, og til slutt med klokke. Tenker du bare gjennom det, oppdager du ikke hvor det stokker seg. Er du nervøs, er det fordi du bryr deg. Pust ut før du begynner, finn ett vennlig ansikt, og snakk til det.`,
          { tab: [["Den som snakker", "De som hører på"], ["ser opp og snakker litt saktere enn vanlig", "ser på den som snakker, og legger bort det de har i hendene"], ["tar pause etter noe viktig", "venter når det blir stille, også når den som stammer, leter etter et ord"], ["forklarer fagord", "spør når det er tid for spørsmål"], ["sier hvor kunnskapen kommer fra", "sier noe de lærte, etterpå"]], t: "Et foredrag har to parter" },
          { feil: "Mange tror at man må snakke feilfritt for å holde et godt foredrag.", rett: "Tilhørerne husker det de forsto og det som overrasket dem. Et ord som setter seg fast, eller en lapp som faller i golvet, glemmer de før du har kommet hjem." },
          { gjor: "Skriv dagens side i skriveboka som **fagtekst**. Velg noe du lurer på i huset der du bor eller på skolen: Hvorfor knirker trappa? Hvor blir vannet av når du drar ut proppen? Bruk minst to kilder, og skriv dem til slutt.\n\nLag så et foredrag på to minutter av den samme teksten, med høyst fem stikkord, og hold det for noen.", navn: "Din side i hytteboka" }
        ],
        oppg: [
          O(1, "Hvor mange stikkord hadde Mattis på lappen?", "Fem."),
          O(2, "Hvilken åpning fanger tilhørerne best? Forklar valget ditt.\n\na) Hei, jeg skal snakke litt om hval.\n\nb) Hold pusten. Klarer du det i nitti minutter?\n\nc) Jeg rakk ikke å øve så mye.", "Mange velger b. Den får tilhørerne til å gjøre noe og lure på hva som kommer. Åpning c ber om unnskyldning før foredraget har begynt.", { linjer: 2 }),
          O(3, "Gjør denne teksten om til høyst fem stikkord som du kunne ha holdt foredrag etter:\n\n*Fjellrypa graver seg ned i snøen om natta. Snøen er full av luft og holder på varmen. Der nede ser heller ikke reven den. Om morgenen flyr rypa rett opp av snøen.*", "For eksempel: 1 graver seg ned 2 luft i snø = varmt 3 gjemt for reven 4 rett opp om morgenen", { linjer: 4 }),
          O(4, "Lag en plakat til et foredrag om noe du kan godt. Høyst ti ord og ett stort bilde. Vis den til noen uten å si noe. Hva tror de foredraget handler om?", "Du vurderer selv. Gjettet de riktig, er plakaten tydelig. Lurte de på mer, er den god.", { fri: true }),
          O(5, "Sammenlign et foredrag og en fagtekst om det samme emnet. Hva kan foredraget gjøre som teksten ikke kan, og omvendt? Skriv minst to ting om hver.", "For eksempel: Foredraget kan bruke lyd, ting og stemme, og tilhørerne kan spørre. Teksten kan leses flere ganger, i eget tempo, og den kan være lenger og mer nøyaktig.", { linjer: 7 })
        ]
      }
    ],
    sam: ["Nøkkelord bærer teksten. Stryk ordet: Blir setningen uforståelig, var det viktig.", "Temasetningen sier hva avsnittet handler om. Et godt notat er kort, tydelig, sant og skrevet med dine egne ord.", "Les overskriften i kolonnen før tallet. Svaret skal komme fra teksten du har foran deg.", "Kart viser hvor, tidslinjer når og diagrammer hvor mye. Ingen av dem forklarer hvorfor.", "Innholdsfortegnelsen står foran, registeret bak. Gode søkeord er de ordene som står på siden med svaret.", "Spør en kilde: Hvem, når, hvorfor, og hva sier andre? Skriv hvor du har det fra.", "En fagtekst har innledning, hoveddel med ett emne i hvert avsnitt, og avslutning uten nye fakta.", "I et foredrag har du stikkord, tre poeng og en tydelig slutt. Den som hører på, har også en jobb."],
    samf: flasker5()
  }
]];
}
