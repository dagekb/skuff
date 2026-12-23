/* Norsk 5, kapittel 6: Kvelden uten strøm. Tegnesakene og rammen er forklart øverst i norsk-5.js. */
{
const { NATT, SNO, SNO2, SNO3, VARM, TRE, TRE2, PAP, BLEKK, TX5, p5, c5, e5, r5, g5, t5, ark5, ton5, glod5, klipp5, snofall5, folk5, byste5, hytte5, rypestrek5, spor5, scene5, bokark5, bordet5, skaal5, lykt5, bok5, hund5, O, marg5, lapp5, felt5 } = BOKER["norsk-5"].v;
// Snakkeboble: linjer med tekst, spissen peker mot (tx, ty)
const boble = (x, y, l, tx, ty, { s = 15.500, tanke } = {}) => { const b = Math.max(...l.map(q => q.length)) * s * .53 + 24, h = l.length * (s + 4) + 14; const dx = Math.max(-b / 2 + 16, Math.min(b / 2 - 16, (tx - x) * .4)), v = ty < y - h / 2 ? -1 : 1; return (tanke ? c5(x + dx + (tx - x - dx) * .4, y + h / 2 + (ty - y - h / 2) * .35, 6, "#fff", `stroke="${TX5}" stroke-width="2"`) + c5(x + dx + (tx - x - dx) * .75, y + h / 2 + (ty - y - h / 2) * .7, 3.500, "#fff", `stroke="${TX5}" stroke-width="2"`) : p5(`M${x + dx - 9} ${y + v * (h / 2 - 2)}L${tx} ${ty}L${x + dx + 9} ${y + v * (h / 2 - 2)}Z`, "#fff", TX5, 2)) + r5(x - b / 2, y - h / 2, b, h, "#fff", tanke ? h / 2 : 12, `stroke="${TX5}" stroke-width="2"`) + (tanke ? "" : p5(`M${x + dx - 7} ${y + v * (h / 2 - 1)}h14`, "none", "#fff", 4)) + l.map((q, i) => t5(x, y - h / 2 + s + 6 + i * (s + 4), q, { s, v: 650 })).join(""); };
const hvitrype = (x, y, b, snu) => F.dyr("rypevinter", { x, y, b, snu, skygge: false }), lemen = (x, y, b, snu) => F.dyr("lemen", { x, y, b, snu, skygge: false });
// Tegneserien: seks ruter
const serie = () => { const R = 316, H = 212, rute = (i, himmel, inni) => g5(4 + (i % 2) * (R + 8), 4 + (i >> 1) * (H + 8), 1, klipp5(r5(0, 0, R, H, "#000", 3), r5(0, 0, R, H, himmel) + inni) + r5(0, 0, R, H, "none", 3, `stroke="${TX5}" stroke-width="3"`)), sno = (y, f = "#fff") => p5(`M0 ${y}C80 ${y - 14} 180 ${y + 10} 316 ${y - 8}V212H0Z`, f), lyd = (x, y, t, s, f, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})">${t5(0, 0, t, { s, f, v: 900, halo: "#fff" })}</g>`;
  return ark5(2 * R + 16, 3 * H + 24,
    rute(0, "#bcd6ee", rygg(0) + sno(140) + p5("M176 164C176 142 252 142 252 164Z", SNO2) + klipp5(r5(160, 60, 110, 98, "#000"), lemen(160, 92, 108)) + p5("M172 160C186 152 240 152 258 161C240 168 190 168 172 160Z", "#fff") + p5("M184 118l-14 -16M214 106v-20M244 118l14 -16", "none", TX5, 3) + lyd(98, 84, "PLOPP!", 40, "#c23f1c", -10))
    + rute(1, "#cfe2f4", sno(132) + lemen(10, 122, 104, true) + e5(228, 186, 56, 9, SNO2) + c5(228, 146, 42, "#fff", `stroke="${SNO3}" stroke-width="3"`) + p5("M232 108q26 6 32 30", "none", SNO2, 3) + c5(204, 138, 6, TX5) + c5(206, 136, 1.800, "#fff") + boble(128, 40, ["En snøball", "med øye!"], 84, 124))
    + rute(2, "#cfe2f4", sno(146) + lemen(4, 134, 96, true) + hvitrype(172, 84, 140) + boble(196, 36, ["Jeg er ingen snøball.", "Jeg er ei rype."], 200, 100) + boble(88, 104, ["Det sier alle."], 72, 146, { s: 14 }))
    + rute(3, "#f6cf8e", hvitrype(46, 6, 330) + boble(74, 44, ["Bevis det.", "Fly!"], 12, 122) + boble(56, 178, ["Nei."], 100, 118, { s: 19 }))
    + rute(4, "#bcd6ee", rygg(1) + sno(120) + spor5(16, 180, 7, 24, -5, "#7f97bd", 1.050) + hvitrype(186, 66, 118, true) + boble(116, 34, ["Jeg går."], 206, 92, { s: 19 }) + lyd(62, 146, "tass tass tass", 17, "#2f5f95", -8))
    + rute(5, "#26315f", Array.from({ length: 22 }, (_, i) => c5((i * 73) % 316, (i * 37) % 100, 1 + i % 3 * .5, "#fff")).join("") + sno(140, "#cddbf0") + lemen(26, 120, 104, true) + c5(226, 152, 28, "#fff", `stroke="${SNO3}" stroke-width="2"`) + p5("M210 142q12 -10 24 -4", "none", SNO2, 3) + boble(130, 48, ["Unnskyld … er du", "også ei rype?"], 98, 122)), 2 * R + 16, "Tegneserie i seks ruter om et lemen som ikke tror at rypa er ei rype"); };
const rygg = k => p5(k ? "M0 128L60 70L108 104L176 50L238 100L276 78L316 118V160H0Z" : "M0 120L46 64L98 106L150 82L214 110L262 58L316 112V160H0Z", "#9db7d8");
// Tre utsnitt av samme scene
const utsnitt = k => ark5(210, 158, g5(0, 6, 1, klipp5(r5(0, 0, 210, 150, "#000", 5), k === 0 ? scene5(210, 150, { natt: true, storm: true, s: .42, x: 105, y: 112, spor: false }) : r5(0, 0, 210, 150, "#5a331f") + p5("M0 40H210M0 80H210M0 120H210", "none", "#4a2716", 3) + glod5(150, 110, 120, VARM, .6) + (k === 1 ? folk5("Mattis", { x: 52, y: 32, s: 1.060, mine: "noytral" }) + r5(-4, 134, 220, 20, "#c98d4f") + lykt5(178, 134, .8) : folk5("Mattis", { x: -62, y: -78, s: 3.350, mine: "noytral" }))) + r5(1, 1, 208, 148, "none", 5, `stroke="${TX5}" stroke-width="2.500"`)), 210, ["Hele hytta i storm", "Mattis fra livet og opp, med ei lykt", "Ansiktet til Mattis helt tett på"][k]);
// Uttrykk tegnet helt bokstavelig
const bokst = k => ark5(180, 170, r5(0, 0, 180, 170, ["#e4eef9", "#fdeecb", "#e8f4e4"][k], 8) + [() => g5(44, 8, .92, `<svg x="0" y="0" width="100" height="118" viewBox="0 0 100 118">${folk5("Idris", { mine: "glad" })}</svg>`) + p5("M52 112C48 140 52 164 56 170H124C128 164 132 140 128 112Z", "#2f78b8") + r5(66, 118, 48, 44, "#dff1ff", 12, `stroke="#1f5f95" stroke-width="2.500"`) + [[72, 124], [90, 130], [76, 142], [95, 146]].map(([x, y], i) => `<g transform="rotate(${[8, -12, -6, 10][i]} ${x + 7} ${y + 7})">${r5(x, y, 15, 15, "#a8d8f5", 3, `stroke="#5fa3d8" stroke-width="1.800"`)}</g>`).join(""), () => p5("M0 142C50 134 130 134 180 142V170H0Z", "#c5e2f5") + p5("M20 150l40 -4M90 158l60 -4", "none", "#fff", 3) + `<g transform="rotate(-24 90 90)">` + g5(56, 16, .66, `<svg x="0" y="0" width="100" height="118" viewBox="0 0 100 118">${folk5("Kasper", { mine: "snakker" })}</svg>`) + p5("M74 92L62 128M104 92L118 122", "none", "#33507e", 13) + p5("M70 88L38 72M108 88L140 66", "none", "#3f9a5b", 11) + p5("M50 130h22M108 126l24 0", "none", "#3a3f55", 5) + "</g>", () => g5(46, 20, .88, `<svg x="0" y="0" width="100" height="118" viewBox="0 0 100 118">${folk5("Ylva", { mine: "undrer" })}</svg>`) + [[62, 118], [88, 126], [114, 118], [76, 148], [104, 150]].map(([x, y], i) => g5(x, y, .8, p5("M0 0C-4 -14 -18 -12 -14 -2C-20 6 -6 12 0 2C6 12 20 6 14 -2C18 -12 4 -14 0 0Z", ["#e8562b", "#f0bf37", "#7a4bb3", "#2f78b8", "#d6476b"][i], "#fff", 1) + p5("M0 -8V8", "none", TX5, 2.500))).join("")][k](), 180, ["Idris med isbiter tegnet i magen", "Kasper som sklir på isen", "Ylva med sommerfugler foran magen"][k]);
// Alle synger: tre byster tett sammen med åpne munner
const rypeklem = () => ark5(560, 170, klipp5(r5(0, 0, 560, 170, "#000", 10), r5(0, 0, 560, 170, "#4a2716") + glod5(280, 120, 260, VARM, .6) + ["Idris", "Sunniva", "Kasper", "Ylva", "Linh"].map((m, i) => folk5(m, { x: 6 + i * 108, y: 26 + (i % 2) * 8, s: 1.160, mine: i === 2 ? "ler" : "snakker", blikk: i < 2 ? 1 : i > 2 ? -1 : 0 })).join("") + [[92, 34, "♪"], [212, 24, "♫"], [330, 30, "♪"], [452, 26, "♫"]].map(([x, y, t]) => t5(x, y, t, { s: 27, f: VARM })).join("")), 560, "Fem elever synger");
// Scenen i skuespillet
const scenen = () => ark5(760, 340, klipp5(r5(0, 0, 760, 340, "#000", 10), r5(0, 0, 760, 340, "#3b2a55") + glod5(380, 170, 300, VARM, .45) + r5(0, 282, 760, 58, "#7d4a2b") + p5("M0 300H760M0 322H760", "none", "#5f3018", 2)
  + p5("M120 40H640", "none", "#5f3018", 9) + g5(250, 116, 1.250, `<svg x="0" y="0" width="100" height="118" viewBox="0 0 100 118">${folk5("Kasper", { mine: "lei" })}</svg>`) + p5("M292 146L286 114L300 128L312 106L324 128L338 114L332 146Z", "#a8d8f5", "#5fa3d8", 2.500) + p5("M256 258C240 270 234 284 230 296H392C388 284 382 270 370 258C340 268 286 268 256 258Z", "#e4eef9") + p5("M284 254L268 296M342 254L358 296", "none", "#c4d5ea", 3)
  + r5(420, 240, 150, 12, "#c98d4f") + r5(430, 252, 10, 44, "#a96f38") + r5(550, 252, 10, 44, "#a96f38") + r5(516, 196, 40, 44, "#3a3f55", 4) + p5("M524 208h24M524 218h24M524 228h14", "none", "#8fc3e8", 3) + g5(434, 122, 1, `<svg x="0" y="0" width="100" height="118" viewBox="0 0 100 118">${folk5("Bergljot", { mine: "undrer" })}</svg>`) + r5(420, 238, 150, 14, "#c98d4f") + lykt5(604, 296, .9)
  + g5(94, 156, 1.050, `<svg x="0" y="0" width="100" height="118" viewBox="0 0 100 118">${folk5("Linh", { mine: "snakker" })}</svg>`) + p5("M88 276C70 286 66 292 62 300H232C226 290 214 282 200 276C170 284 120 284 88 276Z", "#bcd6ee")
  + p5("M0 0H130C126 90 96 170 20 214V282H0Z", "#a83232") + p5("M760 0H630C634 90 664 170 740 214V282H760Z", "#a83232") + p5("M34 0C36 80 30 140 14 200M78 0C78 70 60 130 24 180M726 0C724 80 730 140 746 200M682 0C682 70 700 130 736 180", "none", "#7f2222", 4) + p5("M0 0H760V26C700 50 660 22 610 40C560 56 520 24 470 42C420 58 380 26 330 42C280 56 230 24 180 42C130 56 80 24 0 34Z", "#a83232") + p5("M0 34C80 24 130 56 180 42C230 24 280 56 330 42C380 26 420 58 470 42C520 24 560 56 610 40C660 22 700 50 760 26", "none", "#f0bf37", 5)), 760, "En scene med rødt teppe. Kasper sitter med krone av is, Bergljot ved et skrivebord, og Linh spiller vinden.");

BOKER["norsk-5"].mer = [...(BOKER["norsk-5"].mer || []), () => [
  {
    navn: "Kvelden uten strøm",
    laer: ["Finne sammenligninger og lage dine egne", "Lese dikt og finne rim, gjentakelse og bilder", "Forklare hva som er morsomt i en vits, og leke med språket", "Lese og spille et skuespill", "Se hvordan bilder og ord virker sammen i tegneserier, film og spill", "Skrive en anmeldelse"],
    inn: [
      { les: "Dag 6", av: "Lørdag 20. februar", f: bordet5([["Kasper", "ler"], ["Sunniva", "glad"], ["Mattis", "noytral"], ["Linh", "snakker"], ["Bergljot", "noytral"], ["Risten", "glad"], ["Herman", "undrer"]], { ting: lykt5(200, 282) + lykt5(380, 290, 1.150) + lykt5(575, 282) + bok5(300, 300, .7) }), t: "Klokka åtte, med bare levende lys", tekst: `Midt under lunsjen sluknet lampa. Så sluknet det lille grønne lyset på vindmåleren. «Batteriet er tomt», sa Bergljot. «Sola har itj funnet solcellan på fem daga.»

Radioen gikk på egne batterier og visste mer enn dem. Vinden skulle løye i kveld. Men i bratta lå det snø nok til å begrave en kirke, og ingen fikk gå noe sted før mandag.

«Da har vi en kveld uten strøm og uten en eneste ting å gjøre», sa Kasper.

«Da har vi en kveld med scene», sa Herman og hengte to ulltepper over ei snor.

Hele ettermiddagen øvde de. Sunniva skrev om ei vise. Kasper samlet på vitser, og Linh fant et hefte i hylla med et skuespill for fire. Hun og Kasper tok hver sin rolle, og Mattis sa at han kunne være telefonen, for den er det greit om hakker litt. Men de manglet en konsulent.

«Du, Bergljot?» Linh rakte henne heftet.

Bergljot tørket hendene på forkleet. De var tørre fra før. «Æ ha itj brillan», sa hun.

Brillene satt i panna hennes. Alle så dem. Ingen sa noe, ikke engang Kasper.

«Les du det høgt for mæ», sa Bergljot. «En gang. Så ser vi.»

Linh leste. Det var fjorten replikker, og hver av dem måtte komme på akkurat rett sted. Bergljot satt med hendene i fanget og så inn i flammen. Så nikket hun og reiste seg.

Hun husket hvert eneste ord.` },
      { tenk: "Bergljot sier at hun ikke har brillene. Hva er det som ikke stemmer? Hvorfor tror du ingen sa noe?", svar: "Brillene sitter i panna hennes, og alle ser det. Kanskje skjønner de at det er noe hun ikke vil snakke om, og at det ville gjort henne flau å bli rettet på.", linjer: 3 },
      { tenk: "Lag en liste over alle gangene i boka der Bergljot har latt være å lese eller skrive noe selv. Bla tilbake. Hvor mange finner du?", svar: "For eksempel: Hun ba Ylva lese husreglene (kapittel 1), fortalte uten bok (3), svarte ikke på spørsmålet om hytteboka (4), kunne slutten på eventyret uten å se på arket (5) og fikk Linh til å lese rollen (6).", linjer: 5 }
    ],
    del: [
      {
        navn: "Som om fjellet sov", ferd: ["l5-sammenligning"], antall: [1, 1, 1, 1, 1],
        inn: [
          `Klokka ni den kvelden sluttet vinden. Ylva satte seg i vinduskarmen etterpå og prøvde å skrive hvordan det var. Les teksten sakte, helst høyt.`,
          { les: "Da det ble stille", av: "Ylva, i hytteboka", tekst: `Det sluttet midt i et hyl. Det var som om noen hadde løftet et tungt teppe av hodene våre.

Vi listet oss ut på trappa. Snøen lå i bølger som hadde glemt å falle. Fjellet så ut som en kjempestor, hvit hval som sov, og stjernene var så mange at himmelen lignet et kjøkkengolv der noen har mistet sukkerskåla.

Vi sto tett. Pusten vår steg rett opp, som røyk fra ni små piper. Snøen var så hard og blank at lyset fra døra rant bortover den som smør.

Kasper åpnet munnen for å si noe, og lukket den igjen. Stillheten var som et glass fylt helt til randen. Ingen ville være den som dyttet borti det.

Så nøs Muohta.` },
          `Ylva kunne ha skrevet: *Det var mange stjerner, og det var veldig stille.* Det er sant, men du ser det ikke. I stedet låner hun noe du kjenner fra før, et kjøkkengolv fullt av sukker, og plutselig står himmelen der.

En **sammenligning** sier at noe ligner på noe annet. Den består av tre deler:`,
          { tab: [["Det vi beskriver", "Bindeord", "Bildet", "Hva er likt?"], ["pusten vår", "som", "røyk fra ni små piper", "grå, stiger rett opp"], ["himmelen", "lignet", "et kjøkkengolv med sukker", "tusenvis av hvite prikker"], ["stillheten", "som", "et glass fylt til randen", "man tør nesten ikke røre den"], ["det at vinden sluttet", "som om", "noen løftet et teppe av hodene våre", "plutselig er det lett"]], t: "Fire av bildene til Ylva" },
          { regel: "Se etter **som, lik, ligner, så … som** og **som om**.\n\nSpør så: *Er det virkelig sånn, eller ligner det bare?* Ligner det bare, er det en sammenligning.\n\nForklar til slutt **hva som er likt**. Da har du forstått bildet.", navn: "Slik finner du dem" },
          { eks: "Hvilken setning har en sammenligning?\n\na) Risten jobber som oversetter.\n\nb) Risten arbeider som en maur.", los: ["Begge har ordet *som*. Det holder altså ikke å lete etter det.", "a: *Er* hun virkelig oversetter? Ja, det er jobben hennes. **Ikke** en sammenligning.", "b: Er hun en maur? Nei. Men hun ligner på en: Hun er flittig og gir seg ikke. **Sammenligning.**"] },
          `### Slitte bilder og nye bilder
Noen sammenligninger er brukt så ofte at de er blitt faste uttrykk: *sterk som en bjørn, sta som et esel, frisk som en fisk, rød som en tomat*. De er greie å ha, men ingen ser bjørnen lenger. Bildet er slitt.

Vil du at leseren skal våkne, må du lage ditt eget. Slik gjør du det: Skriv *hva* du vil fram til (for eksempel *stille*). Tenk på alt annet som er stille (*et bibliotek, en katt på jakt, et rom der noen nettopp har kranglet*). Velg det som passer til *akkurat denne* stillheten. Er den koselig eller nifs?`,
          { feil: "Mange velger bilder som er morsomme, men som sier noe annet enn det de mener: *Hun danset lett som en flodhest.*", rett: "Sjekk hva som er likt. En flodhest er ikke lett. Vil du si at hun danset tungt, er bildet fint. Vil du si at hun danset lett, må du finne noe som svever: *et løv, ei såpeboble, en tanke*." },
          { gjor: "**Bytt bilde.** Alle skriver to ting på hver sin lapp: en følelse (*redd, lettet*) og en ting (*ei gummistøvel, en heis*). Legg lappene i to hauger, trekk én fra hver, og lag en sammenligning: «Å være lettet er som en heis som …»" }
        ],
        oppg: [
          O(1, "Hva sammenligner Ylva fjellet med? Hva er likt?", "Med en kjempestor, hvit hval som sover. Den er stor, hvit, rund og ligger stille."),
          O(2, "Sammenligning eller ikke?\n\na) Bestefar snorker som en motorsag.\n\nb) Hun var kledd ut som pirat.\n\nc) Det føltes som om magen var full av maur.\n\nd) Jeg liker de samme bøkene som deg.", "a) ja b) nei c) ja d) nei"),
          O(3, "«Så nøs Muohta.» Hva skjer med stillheten da? Bruk bildet med glasset når du svarer.", "Glasset velter, eller det renner over. Noen dyttet borti det likevel, og det var den eneste som ikke visste at alle holdt pusten.", { linjer: 3 }),
          O(4, "Lag nye sammenligninger som ingen har hørt før:\n\na) sulten som … b) trøtt som … c) glad som … d) å vente på noen er som …", "Du vurderer selv. Kan du forklare hva som er likt? Da er bildet godt. For eksempel: *trøtt som en mobil på én prosent*.", { linjer: 5 }),
          O(5, "Beskriv et sted du kjenner, på seks til åtte setninger, slik at leseren skjønner om det er et godt eller et nifst sted. Du skal bruke minst tre sammenligninger, men ikke ordene *god, fin, nifs* eller *skummel*.", "Du vurderer selv. La noen lese og gjette stemningen. Gjetter de riktig, har bildene gjort jobben.", { linjer: 9 })
        ]
      },
      {
        navn: "Dikt og viser", ferd: ["l5-dikt"], antall: [1, 0, 0, 1, 0],
        inn: [
          `Et **dikt** sier mye med få ord. Du ser på siden at det er et dikt: Linjene er korte, og det er luft rundt dem. Noen linjer som hører sammen, kalles et **vers** eller en **strofe**.

Lyset var tent og teppet dratt for da Mattis reiste seg. Han hadde ikke fortalt noen at han skulle.`,
          { les: "Stamme", av: "Mattis", dikt: true, tekst: `Jeg stammer.
Det gjør trærne også.

Uten stamme
ingen greiner,
ingen fugl
som har et sted
å sitte mens den venter på
å synge.` },
          { f: ark5(300, 190, r5(0, 0, 300, 190, "#eef4fb", 10) + p5("M0 160C80 150 200 168 300 156V190H0Z", "#fff") + p5("M140 162C146 120 138 100 142 60C142 40 146 26 150 14C154 30 154 44 156 60C160 100 152 124 162 162Z", TRE2) + p5("M146 92C120 84 104 66 92 44M108 66C96 66 86 62 78 56M154 78C176 70 190 54 202 32M182 58C196 58 208 54 218 46M146 118C126 114 112 104 104 94", "none", TRE2, 7) + p5("M92 44l-4 -16M92 44l-16 -6M202 32l2 -16M202 32l14 -8M78 56l-14 -2M218 46l12 0M104 94l-12 -4", "none", TRE2, 3.500) + F.dyr("dompap", { x: 172, y: 2, b: 56, skygge: false }), 190), t: "Bjørka som er avbildet i hytteboka", side: true },
          `Det er helt greit om du leser det en gang til. Dikt er laget for det. Første gang hører du på lyden. Andre gang spør du: *Hva ser jeg? Hva mener den som snakker?*

*Å stamme* er et verb, og *en stamme* er en del av et tre. Mattis lar de to ordene møtes, og plutselig er det han strever med, det som bærer hele treet. Diktet rimer ikke. Det trenger det ikke. Det har korte linjer, en **gjentakelse** (*ingen … ingen*) og et **bilde**.`,
          { feil: "Mange tror at det bare finnes ett riktig svar på hva et dikt betyr, og at læreren har fasiten.", rett: "Du kan tolke et dikt på flere måter. Men du må kunne peke på ord i diktet som støtter det du sier. «Jeg tror fuglen er ordene hans, for den *venter på å synge*.» Det er en god tolkning." },
          `### Når dikt rimer
To ord **rimer** når de låter likt fra den siste trykksterke vokalen og ut: *hus – mus, taket – braket*. Vi viser mønsteret med bokstaver. Linjer som rimer på hverandre, får samme bokstav.`,
          { tab: [["AABB – to og to", "ABAB – annenhver", "ABBA – som en klem"], ["Lyset er lite, og mørket er stort. **A**\n\nIngen vet helt hva de andre har gjort. **A**\n\nNoen har nappet en bit av min skive. **B**\n\nNoen skal snart få en unnskyldning å skrive. **B**", "Snøen den kom, og den dekket hver rute. **A**\n\nIngen kan gå før det tiner til vår. **B**\n\nMuohta fikk lov til å løpe der ute, **A**\n\nkom inn igjen som en isbit med hår. **B**", "Det knirker i golvet, det knaker i taket. **A**\n\nEr det en bjørn? Er det en mann? **B**\n\nDet er bare Herman, så stille han kan. **B**\n\nSå datt det en kjeksboks så kjelleren braket. **A**"]], t: "Tre rimmønstre" },
          `Det er *lyden* som bestemmer, ikke bokstavene. *Smell* og *kveld* rimer, enda de skrives forskjellig.

Dikt har også **rytme**. Klapp mens du leser den midterste strofen: **SNØ**-en den **KOM**, og den **DEK**-ket hver **RU**-te. Klappene kommer jevnt, som skritt. Derfor går det an å synge den. Sunniva hadde nemlig skrevet den på en melodi alle kunne: «Pål sine høner». Hun skrev den på bokmål, så alle skulle kunne synge med. Prøv!`,
          { les: "Stormbuvisa", av: "Sunniva. Melodi: «Pål sine høner»", f: rypeklem(), t: "Alle sang med på refrenget", dikt: true, tekst: `Snøen den kom, og den dekket hver rute,
ingen kan gå før det tiner til vår.
Muohta fikk lov til å løpe der ute,
kom inn igjen som en isbit med hår.

  *Ul, ul, ul, sa pipa på taket,*
  *ul, ul, ul, sa pipa på taket.*
  *Vi satt tett og hørte det braket:*
  *«Nå får vi ikke komme hjem til ho mor!»*

Grøten var seig, og den satt fast i skjea.
Kasper han dro, og den slapp med et smell.
Klatten fløy rundt over bordet og benken,
Herman fikk grøt midt i skjegget i kveld.

  *Ul, ul, ul, sa pipa på taket …*` },
          `Den delen som kommer igjen etter hvert vers, heter **refreng**. Alle lærer den fort, og derfor kan alle synge med. Så du at de fire linjene i andre vers bare rimer *ett* sted? Det er ABCB, og det er vanlig i gamle viser.`,
          { eks: "Finn rimmønsteret:\n\n> Muohta er sulten og snuser i krå,\n> luktene leder henne dit hun må gå.\n> Bak ei kasse, under et fat,\n> ligger det noe som kanskje er mat.", los: ["Se på det siste ordet i hver linje: *krå, gå, fat, mat*.", "*Krå* og *gå* rimer: Begge får **A**.", "*Fat* er en ny lyd og får **B**. *Mat* rimer på *fat*: også **B**.", "Mønsteret er **AABB**."] },
          { snakk: "Hva betyr mest for deg i en sang: teksten eller melodien? Finn en sang der de to passer godt sammen, og forklar hvorfor." }
        ],
        oppg: [
          O(1, "Hvor mange vers har «Stamme», og hvor mange linjer har hvert vers?", "To vers. Det første har to linjer, det andre seks."),
          O(2, "Hvilke ord rimer?\n\n*lue – kveld – smelle – snue – telle – smell*", "lue – snue, kveld – smell, smelle – telle"),
          O(2, "Finn rimmønsteret i denne strofen:\n\n> Idris har målt hver en krok av vår stue,\n> Linh har talt lysene, ett etter ett.\n> Risten har strikket den tiende lue.\n> Ingen er sulten, men ingen er mett.", "ABAB (stue – lue, ett – mett)"),
          O(3, "Hva tror du fuglen i diktet «Stamme» er? Pek på minst ett ord i diktet som støtter det du sier.", "For eksempel at fuglen er ordene eller stemmen hans: Den *venter på å synge*, altså kommer lyden til slutt. Eller at fuglen er andre mennesker som får et sted å være.", { linjer: 4 }),
          O(4, "Skriv et vers til på «Stormbuvisa». Det skal handle om enten Linh, Idris eller Risten, ha fire linjer, og linje to og fire skal rime. Syng det for å sjekke rytmen.", "Du vurderer selv. Går det an å synge verset uten å snuble, er rytmen i orden.", { linjer: 5 }),
          O(5, "Finn et ord med to betydninger, slik Mattis gjorde med *stamme* (for eksempel *bark, rot, blad, bølge, slag, tone*). Skriv et dikt uten rim på seks til ti linjer der begge betydningene er med.", "Du vurderer selv. Les det høyt. Kommer den andre betydningen som en liten overraskelse, har du fått det til.", { linjer: 10 })
        ]
      },
      {
        navn: "Kaspers kvarter", ferd: ["l5-ordspill"], antall: [1, 1, 1, 1, 1],
        inn: [
          `Så kom Kasper ut fra bak teppet med Hermans lue bak fram.`,
          { les: "Kaspers kvarter", av: "Skrevet ned av Linh, som ikke klarte å la være å le", tekst: `«Mine damer og herrer og hund! Hvorfor har ovnen så dårlig humør? Den er **utbrent**.

Hva sa vinduet til vinden? *Ikke press meg.*

Jeg spurte Idris om han hadde **tatt tida**. Han sa nei, det var ikke han, men han kunne hjelpe til å lete.

I går **trakk** det i gangen. Men det hjalp ikke, for døra går innover.

Bergljot ba meg **legge på** litt ved. Så jeg la på meg to kilo.

Og til slutt en gåte: Jeg har fire bein om dagen og seks om natta. Hva er jeg?»

Ingen klarte den.

«**Ei seng**», sa Kasper. «Når du ligger i den.»

«Men da har den jo seks om dagen også, hvis du er syk», sa Idris.

«Mine damer og herrer», sa Kasper, «vi har en ekspert i salen.»` },
          `Hvorfor ler vi? Prøv å forklare vitsen om gangen som *trakk*. **Å trekke** kan bety at det kommer kald luft inn, og det kan bety å dra i noe. Først tenker du på det ene. Så viser det seg å være det andre. Hjernen din gjør et lite hopp, og det hoppet er morsomt.

De fleste **ordspill** virker slik: *ett* ord, *to* betydninger.`,
          { regel: "Forstår du ikke en vits, leter du etter **det ene ordet som passer på to måter**. Som oftest står det rett før slutten.\n\nSpør: Hva betyr ordet i begynnelsen av vitsen? Hva betyr det i slutten?", navn: "Finn ordet" },
          `### Ikke ta det bokstavelig
Språket er fullt av uttrykk som ikke betyr det ordene sier. Tar du dem **bokstavelig**, går det slik:`,
          { rad: [{ f: bokst(0), t: "Han har **is i magen**." }, { f: bokst(1), t: "Han er **ute på glattisen**." }, { f: bokst(2), t: "Hun har **sommerfugler i magen**." }] },
          `Å ha *is i magen* er å være rolig og vente når andre blir urolige. Å være *ute på glattisen* er å snakke om noe man ikke kan. Å ha *sommerfugler i magen* er å være spent. Slike uttrykk kan være vanskelige for den som lærer norsk. Prøv å forklare *å ta beina på nakken*!

### Lek med lyd og bokstaver`,
          { tab: [["Navn", "Hva er det?", "Eksempler"], ["**Palindrom**", "Likt forfra og bakfra", "Anna, Otto, radar, regninger. Prøv også *Agnes i senga*."], ["**Bokstavrim**", "Et kort, fast uttrykk der ordene begynner på samme lyd", "hus og hjem, folk og fe, vind og vær, ild og is"], ["**Tungekrøll**", "En lang setning som er vanskelig å si fort", "Sju sjøsyke skiløpere sklei skjelvende ned skaret."], ["**Gåte**", "Beskriver noe uten å si hva det er", "Jeg blir større jo mer du tar av meg. (Et hull.)"]], t: "Fire slags lek" },
          `Bokstavrim er mye eldre enn vanlige rim på norsk. Dikterne i vikingtida bygde diktene sine på dem, og vi har mange igjen i faste uttrykk.

### Slik lager du en gåte
Velg en ting. Skriv ned hva den *har*, hva den *gjør*, og hva den *ikke* kan. Velg noe som høres ut som et menneske eller et dyr. *En kam har tenner, men biter ikke. Ei klokke har visere, men …*`,
          { eks: "Hva er morsomt? *Hvorfor er snømenn så dårlige til å krangle? De smelter med en gang noen er varme mot dem.*", los: ["Let etter ordet som passer på to måter. Det må være *varm*. *Smelte* passer også på to måter.", "Betydning 1: Å være *varm* mot noen er å være snill. Da *smelter* den andre og blir blid igjen.", "Betydning 2: En snømann tåler ikke *varme*. Den blir til vann.", "Først tenker du på krangelen, og så ser du dammen på golvet."] },
          { feil: "Mange leter etter noe morsomt i hele vitsen, og blir skuffet når de ikke finner det.", rett: "Det er som regel bare *ett* ord som gjør jobben. Og er det en dårlig vits, så er det kanskje ikke deg det er noe galt med." }
        ],
        oppg: [
          O(1, "Hvilke av ordene er palindromer? *Otto, Ole, rotor, melk, Eve, tut*", "Otto, rotor, Eve og tut"),
          O(2, "Forklar vitsen: «Bergljot ba meg legge på litt ved. Så jeg la på meg to kilo.» Hvilket uttrykk har to betydninger?", "*Å legge på*: å legge mer ved i ovnen, eller *å legge på seg*, som er å bli tyngre.", { linjer: 2 }),
          O(3, "Hva betyr uttrykkene?\n\na) å ta noe på sparket b) å ha to venstrehender c) å skumme fløten d) å stå på pinne for noen e) å ta beina på nakken", "a) å gjøre noe uten å ha planlagt det b) å være klønete c) å ta det beste selv, uten å gjøre arbeidet d) å gjøre alt en annen ber om e) å løpe sin vei så fort man kan"),
          O(4, "Lag to gåter om ting i rommet du sitter i. Bruk minst ett ord fra kroppen (*tenner, øye, hals, føtter, rygg*). Prøv dem på noen.", "For eksempel: Jeg har rygg, men ingen mage. Jeg har mange blader, men er ikke et tre. (Ei bok.)", { linjer: 6 }),
          O(5, "Finn et uttrykk på et annet språk du kan eller kan spørre noen om. Hva sier det bokstavelig, og hva betyr det? Finnes det noe som ligner på norsk?", "For eksempel engelsk: *It's raining cats and dogs* (det regner katter og hunder), som betyr at det regner svært mye. På norsk sier vi at det *øser ned* eller *bøtter ned*.", { linjer: 5 })
        ]
      },
      {
        navn: "Teppet går opp", ferd: ["l5-skuespill"], antall: [1, 0, 0, 0, 1],
        inn: [
          `Et **skuespill** er skrevet for å bli spilt. Det har ingen forteller som sier hva folk tenker. Alt du får vite, må du skjønne av det de **sier**, og det de **gjør**.

Før du leser: Slå opp ordene *rekvisitt* og *sceneanvisning* i ordlista bak i boka. Sett deg så sammen med tre andre, fordel rollene, og les stykket høyt. Er du alene, leser du med fire ulike stemmer.`,
          { les: "Kong Vinter søker jobb", av: "Skuespill i én scene", tekst: `**Roller:** KONG VINTER, KONSULENTEN, VINDEN, TELEFONEN

**Rekvisitter:** et skrivebord, to stoler, en bunke papirer, en telefon, ei krone av is

*(Et kontor. KONSULENTEN sitter og skriver. Døra går opp. VINDEN løper inn, feier papirene ned fra bordet og løper ut igjen.)*

KONSULENTEN: *(uten å se opp)* Dør!

KONG VINTER: *(kommer inn og lukker døra forsiktig)* Unnskyld. Han er med meg.

KONSULENTEN: Navn?

KONG VINTER: Vinter.

KONSULENTEN: Fornavn?

KONG VINTER: Kong.

KONSULENTEN: *(ser opp)* Sett deg. *(Han setter seg. Stolen knaker av frost.)* Hva har du jobbet med?

KONG VINTER: Is.

KONSULENTEN: Iskrem?

KONG VINTER: Bare is.

KONSULENTEN: Og hvor lenge har du hatt den jobben?

KONG VINTER: Noen millioner år. Med fri om sommeren.

KONSULENTEN: Hvorfor vil du slutte?

KONG VINTER: *(ser i golvet)* De er lei av meg. Hver mars. «Går den aldri over?» sier de. De måker meg vekk. De strør salt på meg.

KONSULENTEN: *(skriver)* Lett å såre.

KONG VINTER: Jeg ser at du skriver det.

KONSULENTEN: *(blar)* Vi har en ledig jobb i et svømmebasseng.

*(KONG VINTER ser på henne. Det begynner å snø litt over skrivebordet.)*

KONSULENTEN: Nei. Fryselager for fiskepinner?

KONG VINTER: Er det folk der?

KONSULENTEN: Nei.

KONG VINTER: Da er det ikke noe for meg. *(Lavt.)* Jeg liker lyden av folk. Når de tror at de faller, og så gjør de ikke det. Når den første om morgenen trekker fra gardinen og roper på de andre.

*(TELEFONEN ringer. KONSULENTEN løfter av røret.)*

KONSULENTEN: Jobbkontoret … Hvem? … *(rekker røret over bordet)* Det er til deg.

TELEFONEN: *(med barnestemme)* Hei! Er det vinteren? Når kommer du? Jeg har fått ski. De er brukt, men de er mine. Jeg har øvd i gangen siden oktober.

*(Pause.)*

KONG VINTER: I gangen?

TELEFONEN: Det går bra. Men det er kort.

KONG VINTER: *(reiser seg så stolen blir med)* Si at jeg er på vei.

KONSULENTEN: Men skjemaet?

KONG VINTER: *(i døra)* Skriv at jeg fant noe.

*(VINDEN løper inn, river med seg resten av papirene og løper ut etter ham. KONSULENTEN blir sittende. Så holder hun ut hånda. Det snør i den. Hun smiler.)*

KONSULENTEN: Dør!

*(Lyset slukner.)*` },
          { f: scenen(), t: "Kasper som Kong Vinter, Bergljot som konsulenten og Linh som vinden" },
          { tab: [["Ord", "Hva det betyr", "Eksempel fra stykket"], ["**Replikk**", "Det en person sier. Navnet foran leses ikke høyt.", "KONG VINTER: Bare is."], ["**Sceneanvisning**", "Beskjed om hva som skjer, eller hvordan noe sies. Står i parentes.", "*(ser i golvet)*"], ["**Rekvisitt**", "Ting skuespillerne bruker", "telefonen, krona"], ["**Rolle**", "Personen du spiller. Det kan være hva som helst.", "VINDEN"]], t: "Teaterord" },
          `### Det som ikke blir sagt
Kong Vinter sier aldri at han er ensom. Men han ser i golvet, og så spør han: *Er det folk der?* En god skuespiller finner ut hva personen føler *bak* replikken, og lar oss se det.

Den samme replikken kan bety to ting. Konsulenten sier *Dør!* både først og sist. Første gang er hun irritert, for hun ser ikke engang opp. Hva er hun siste gang? Sceneanvisningen rett foran sier det.`,
          { regel: "**1. Les først** hele stykket stille. Hva vil personen min? Hva er hun redd for?\n\n**2. Merk replikkene dine**, og les sceneanvisningene *foran* dem.\n\n**3. Snakk til den andre**, ikke til papiret. Se opp før du begynner på replikken.\n\n**4. Våg pausene.** Når det står *(Pause.)*, skal det være helt stille. Tell til tre.", navn: "Når du skal spille" },
          { eks: "Hvordan skal TELEFONEN si «Det går bra. Men det er kort»?", los: ["Hva vet vi? Et barn har fått brukte ski og har øvd inne i gangen i flere måneder.", "Klager barnet? Nei. Det sier at det *går bra*. Det er tålmodig og litt stolt.", "**Forslag:** Lyst og helt alvorlig. Da blir det morsomt for publikum og rørende for Kong Vinter på samme tid."] },
          { feil: "Mange leser sceneanvisningene høyt når de leser et skuespill sammen, og så blir alt rotete.", rett: "Velg én som leser bare det som står i parentes, eller la være å lese det høyt og *gjør* det i stedet." },
          { gjor: "Spill stykket for noen. Dere trenger ikke kostymer: Ei krone av sølvpapir og et ullteppe holder. Prøv å bytte roller halvveis. Hva skjer med Kong Vinter når en annen spiller ham?" }
        ],
        oppg: [
          O(1, "Hvilke roller er med? Hvem av dem er ikke mennesker?", "Kong Vinter, konsulenten, vinden og telefonen. Kong Vinter og vinden er ikke mennesker. Telefonen er stemmen til et barn."),
          O(2, "Hvorfor vil Kong Vinter slutte i jobben sin?", "Han tror at alle er lei av ham. De klager i mars, måker ham vekk og strør salt."),
          O(2, "Skriv denne fortellingen som skuespill, med sceneanvisning og to replikker:\n\n*Kasper kom inn i stua med snø i håret. «Hvem låste døra?» spurte han sint. Linh gjemte nøkkelen bak ryggen. «Hvilken dør?» sa hun.*", "For eksempel: *(KASPER kommer inn i stua med snø i håret.)* KASPER: *(sint)* Hvem låste døra? LINH: *(gjemmer nøkkelen bak ryggen)* Hvilken dør?", { linjer: 5 }),
          O(3, "Hva er det i telefonsamtalen som får Kong Vinter til å ombestemme seg? Han sier det ikke selv.", "At et barn har øvd på ski i gangen siden oktober. Da skjønner han at noen gleder seg til at han kommer.", { linjer: 3 }),
          O(4, "Skriv en ny scene på en halv til en hel side: En av de andre årstidene, eller VINDEN, kommer til konsulenten og søker jobb. Bruk roller, rekvisitter, sceneanvisninger og minst åtte replikker.", "Du vurderer selv. Kan andre spille det uten å spørre deg om noe? Da er sceneanvisningene gode nok.", { fri: true }),
          O(5, "Konsulenten smiler til slutt. Hva tror du hun har tenkt i løpet av scenen? Skriv tankene hennes på tre steder: når Kong Vinter kommer inn, når han snakker om lyden av folk, og når det snør i hånda hennes.", "Du vurderer selv. Tankene bør endre seg: først irritert eller travel, så litt nysgjerrig eller rørt, og til slutt glad.", { linjer: 8 })
        ]
      },
      {
        navn: "Bilder som forteller", km: "KM14183",
        inn: [
          `Da skuespillet var ferdig, tegnet Linh. Neste morgen hang det en tegneserie på døra til utedoen, for der var hun sikker på å få lesere. En tegneserie er en **sammensatt tekst**: Ord og bilder deler på jobben. Les den to ganger. Andre gang holder du for snakkeboblene.`,
          { f: serie(), t: "«Rypa og lemenet», av Linh. Les fra venstre mot høyre, rad for rad.", stor: true },
          { tab: [["Virkemiddel", "Hva det gjør"], ["**Rute**", "Ett øyeblikk. Mellom rutene går det tid, og den må du fylle ut selv."], ["**Snakkeboble**", "Spissen peker på den som snakker. Ei boble med små rundinger under er en tanke."], ["**Lydord**", "PLOPP! Formen på bokstavene viser hvor høy og hvor brå lyden er."], ["**Streker**", "Viser fart, støt og overraskelse."], ["**Farge**", "Gir stemning. Hvorfor er rute fire oransje, tror du?"], ["**Utsnitt**", "Hvor nær vi er. Tett på et ansikt ser vi følelser. Langt unna ser vi hvor lite noe er."]], t: "Tegneseriens verktøykasse" },
          `Prøv å fortelle serien bare med ord: *Rypa gikk bort fra lemenet uten å fly.* Det blir ikke like morsomt. Prøv så bare med bilder. Da mister vi *Det sier alle.* Verken ordene eller bildene klarer jobben alene.

### Kameraet bestemmer
Film bruker de samme grepene, og legger til lyd og bevegelse. Den som filmer, velger **utsnitt**:`,
          { rad: [{ f: utsnitt(0), t: "**Total:** Hvor er vi?" }, { f: utsnitt(1), t: "**Halvnær:** Hva gjør personen?" }, { f: utsnitt(2), t: "**Nær:** Hva føler personen?" }] },
          `Tenk deg de tre bildene etter hverandre, med bare vindlyd. Du skjønner at Mattis er inne i den hytta, og at han lytter. Ingen har sagt det. Det er rekkefølgen som forteller.

**Lyden** gjør mer enn du tror. Den samme trappa blir koselig med gitarmusikk og uhyggelig med én lang, dyp tone. Prøv å slå av lyden i en film du liker, og se hva som blir borte.

### Si hva du mener om det
Et spill er også en tekst du kan lese, vurdere og anbefale. Det kalles en **anmeldelse**. Linh skrev om et spill hun har på nettbrettet hjemme. Se på kommentarene ved siden av.`,
          marg5([["**«Lykt»: det mørkeste spillet jeg har likt**", "Tittelen sier hva hun mener."], ["I «Lykt» er du en liten figur uten navn som går gjennom et hus der strømmen er borte. Du har én lykt, og lyset i den blir litt mindre for hvert skritt.", "**Hva er det?** Kort, uten å røpe slutten."], ["Det smarte er at du ikke kan vinne over mørket. Du må velge hva du vil se. Går du mot lyden, eller går du mot døra? Begge deler rekker du ikke.", "**Hvordan virker det?** Hun forklarer det som gjør spillet spesielt."], ["Bildene er nesten bare svarte og gule. Det er ingen musikk, bare golv som knirker og en klokke som går. Jeg tok meg selv i å holde pusten.", "**Bilde og lyd.** Hun sier hva som ble gjort, *og* hva det gjorde med henne."], ["Det som ikke er like bra, er at figuren går veldig sakte. Tredje gang jeg måtte tilbake til kjelleren, hadde jeg lyst til å bære ham.", "**Minus.** En ærlig anmelder nevner begge deler."], ["Er du lett å skremme, bør du vente litt. Liker du å tenke mens du spiller, er dette noe for deg. **Fem av seks lys.**", "**Hvem passer det for?** Dommen kommer til slutt."]], "", "Linhs anmeldelse. Spillet er funnet på til denne boka."),
          { regel: "**1.** Si hva det er, uten å røpe slutten.\n\n**2.** Beskriv minst to ting: handling, bilder, lyd, regler, personer.\n\n**3.** Si hva som er bra og hva som ikke er det, og **hvorfor**.\n\n**4.** Si hvem det passer for, og gi en dom.", navn: "Slik skriver du en anmeldelse" },
          { feil: "«Det var kjempebra. Alle må se det!»", rett: "Det sier at du likte det, men ikke hvorfor. Leseren vil vite om *de* kommer til å like det. Pek på noe bestemt: «Lyden av golvet som knirker, gjorde at jeg holdt pusten.»" },
          { gjor: "Lag en **tegneserie på fire til seks ruter** om noe som skjedde i dag, eller noe som kunne ha skjedd. Den skal ha minst ett lydord, ett nærbilde og én rute helt uten ord. Planlegg med strekfigurer først: Hva er overraskelsen, og i hvilken rute kommer den?\n\nTegn i skriveboka, og skriv datoen under. Alle sider i hytteboka har dato.", navn: "Din side i hytteboka" }
        ],
        oppg: [
          O(1, "I hvilken rute er vi tettest på rypa? Hva sier hun der?", "I rute fire. Hun sier «Nei.»"),
          O(2, "Hvordan viser Linh at rypa går, uten at hun beveger seg på papiret?", "Hun tegner spor bak rypa og skriver lydordene «tass tass tass». Rypa sier det også selv."),
          O(3, "Hvorfor er den siste ruta morsom? Hva har lemenet lært, og hva har det ikke lært?", "Nå er lemenet høflig og spør først, men denne gangen er det virkelig en snøball. Det har lært å ikke være så sikker, men ikke å se forskjell.", { linjer: 3 }),
          O(4, "Skriv en anmeldelse av en film, et spill, ei bok eller en serie du kjenner. Bruk de fire punktene. Fortell om noe som er bra, og noe som kunne vært bedre.", "Du vurderer selv. Sjekk at du har skrevet *hvorfor* etter hver mening, og at du ikke har røpet slutten.", { linjer: 13 }),
          O(5, "Lag en plan for en film på ett minutt om noen som venter. Tegn seks små ruter. Skriv under hver rute hvilket utsnitt du bruker, hva vi ser, og hva vi hører. Hvilken rute er den viktigste?", "Du vurderer selv. Prøv å bruke alle de tre utsnittene, og la lyden fortelle noe som bildet ikke viser.", { fri: true })
        ]
      }
    ],
    sam: ["En sammenligning låner et bilde. Se etter *som, lik* og *som om*, og forklar hva som er likt.", "Et dikt kan ha rim eller klare seg uten. Rim, gjentakelse, rytme og bilder er verktøy. AABB, ABAB og ABBA er rimmønstre.", "Du kan tolke et dikt på flere måter, men du må kunne peke på ordene som støtter deg.", "Mange vitser og gåter hviler på ett ord med to betydninger. Uttrykk skal ofte ikke tas bokstavelig.", "I et skuespill får du vite alt gjennom replikker og sceneanvisninger.", "I tegneserier, film og spill deler ord, bilder og lyd på jobben. Utsnittet bestemmer hvor nær vi kommer.", "En anmeldelse sier hva, hvordan, hva du mener, hvorfor, og hvem det passer for."]
  }
]];
}
