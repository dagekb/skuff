/* Norsk 6, kapittel 2: Plakaten. Tegnesakene og rammen er forklart øverst i norsk-6.js. */
{
const { TEPPE, GULL, NATT, PAPP, PAPP2, PAPIR, SOT, KANT, SERIF, p6, c6, e6, r6, g6, t6, ark6, ton6, glod6, klipp6, slump6, scene6, dukke6, hefte6, O } = BOKER["norsk-6"].v;
// Gjør en tegning om til et gammelt, brunt fotografi
const brun = s => s.replace(/#([0-9a-f]{6})/gi, (m, h) => { const [r, g, b] = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)), l = (r * .3 + g * .59 + b * .11) / 255, f = [58, 40, 28], t = [244, 229, 203]; return "#" + f.map((v, i) => Math.round(v + (t[i] - v) * l).toString(16).padStart(2, "0")).join(""); });
// Trykket på plakaten: bygda om natta, og en foss som er spart ut, så papiret er hvitt
const trykk = (b, h) => { const r = slump6(11); return r6(0, 0, b, h, "#1b2a49") + c6(b * .8, h * .2, 17, PAPIR) + p6(`M0 ${h * .62}L${b * .12} ${h * .34}L${b * .24} ${h * .5}L${b * .37} ${h * .16}H${b * .63}L${b * .74} ${h * .44}L${b * .87} ${h * .3}L${b} ${h * .52}V${h}H0Z`, "#0d1528") + p6(`M${b * .43} ${h * .16}H${b * .57}C${b * .54} ${h * .4} ${b * .6} ${h * .6} ${b * .64} ${h * .84}H${b * .36}C${b * .4} ${h * .6} ${b * .46} ${h * .4} ${b * .43} ${h * .16}Z`, PAPIR)
  + [.06, .17, .27, .69, .8, .9].map((q, i) => { const x = b * q, w = 26 + (i % 3) * 6, y = h * .84; return r6(x, y - 24, w, 26, "#8c1c2b") + p6(`M${x - 5} ${y - 22}L${x + w / 2} ${y - 42}L${x + w + 5} ${y - 22}Z`, "#1b2a49", PAPIR, 1.500) + r6(x + w / 2 - 5, y - 16, 10, 10, i === 4 ? "#1b2a49" : GULL); }).join("") + r6(0, h * .84, b, h * .16, "#8c1c2b") + p6(`M0 ${h * .84}H${b}`, "none", PAPIR, 2); };
const plakat = () => { const b = 540, h = 590, m = b / 2, L = (y, a, c) => t6(62, y, a, { s: 18, a: "start", v: 700, font: SERIF }) + t6(b - 62, y, c, { s: 18, a: "end", v: 400, font: SERIF }) + p6(`M${74 + a.length * 12} ${y - 3}H${b - 72 - c.length * 9.200}`, "none", SOT, 1.300, `stroke-dasharray="1 5"`);
  return ark6(b, h, r6(0, 0, b, h, PAPIR, 3) + `<rect x="12" y="12" width="${b - 24}" height="${h - 24}" fill="none" stroke="#1b2a49" stroke-width="3"/>` + t6(m, 46, "DUNFOSS FOLKETS HUS", { s: 24, font: SERIF, v: 800, ls: 1.500, f: "#1b2a49" }) + t6(m, 71, "Lørdag 13. desember 1952 kl. 19", { s: 19, font: SERIF, v: 600 }) + g6(26, 84, 1, klipp6(r6(0, 0, b - 52, 170, "#000"), trykk(b - 52, 170))) + t6(m, 296, "DA FOSSEN TIDDE", { s: 44, font: SERIF, v: 800, f: TEPPE }) + t6(m, 323, "Skuespill i fire akter av E. Lund", { s: 20, font: SERIF, v: 400, kurs: true })
    + L(357, "NATTVAKTEN", "Johan Moan") + L(381, "KJØPMANNEN", "Halfdan Brekke") + L(405, "GAMLA", "Anne Nilsen") + L(429, "INGENIØREN", "Henning Krogh") + L(453, "JENTA", "Åsta Bakken") + r6(38, 467, b - 76, 60, "#1b2a49") + t6(m, 492, "Og hvem spiller DEN SJETTE ROLLEN?", { s: 21, font: SERIF, v: 700, f: PAPIR }) + t6(m, 516, "Svaret får De i 4. akt!", { s: 19, font: SERIF, v: 400, f: "#ffd98a", kurs: true }) + t6(m, 548, "Voksne kr 2,–  ·  Barn kr 1,–", { s: 17.500, font: SERIF, v: 600 }) + t6(m, 568, "Publikum bes kle seg godt.", { s: 15, font: SERIF, v: 400 }), 480, "Plakat fra 1952 for Da fossen tidde: fem rollenavn med skuespillere, og spørsmålet: Og hvem spiller den sjette rollen? Svaret får De i 4. akt! Nederst: Publikum bes kle seg godt."); };
const luka = () => ark6(680, 300, r6(0, 0, 680, 300, "#7a2430", 10) + Array.from({ length: 17 }, (_, i) => p6(`M${20 + i * 40} 0V300`, "none", "#69202b", 4)).join("") + r6(0, 226, 680, 74, "#4b2c1b") + r6(0, 222, 680, 8, "#8a5b39") + r6(190, 52, 190, 150, "#4b2c1b", 6) + r6(202, 64, 166, 126, "#120d14", 4) + r6(176, 196, 218, 16, "#8a5b39", 3) + t6(285, 40, "BILLETTER", { s: 21, f: GULL, font: SERIF, ls: 4 }) + p6("M202 64L250 64L228 190L202 190Z", "#2a2030") + c6(338, 180, 7, GULL) + c6(326, 184, 6, "#c98f2d") + g6(470, 150, 1, r6(-6, -92, 24, 200, "#e9d9b3", 11) + e6(6, -92, 12, 5, "#cdb98f") + e6(6, -92, 5, 2, "#8a7348") + p6("M-6 -20h24M-6 -8h24", "none", "#b3452f", 4), " rotate(16)") + g6(90, 214, 1, r6(-34, -60, 68, 72, "#e9d9b3", 2) + t6(0, -36, "Utsolgt", { s: 15, font: SERIF }) + t6(0, -14, "lørdag", { s: 13, font: SERIF, v: 400 }), " rotate(-5)"), 680, "Billettluka i Folkets Hus. Ved siden av luka lener det seg en gammel papirrull. Et skilt sier Utsolgt lørdag.");
// Fotografiet fra prøvene: fem i kostyme, god plass i midten, og alle vender hodet samme vei
const foto = () => ark6(560, 330, r6(0, 0, 560, 330, "#efe2c6", 3) + g6(18, 16, 1, klipp6(r6(0, 0, 524, 266, "#000"), brun(r6(0, 0, 524, 266, "#8d8578") + p6("M0 190L90 90L170 160L262 60L360 150L450 96L524 170V266H0Z", "#6d675c") + r6(0, 206, 524, 60, "#4d463c") + p6("M0 0H60C50 80 58 150 44 212H0ZM524 0H464C474 80 466 150 480 212H524Z", "#3a332c") + dukke6("Nattvakten", { x: 92, y: 234, s: 1.050, pinne: 0 }) + dukke6("Gamla", { x: 184, y: 240, s: 1.050, pinne: 0 }) + dukke6("Jenta", { x: 340, y: 246, s: 1.050, pinne: 0 }) + p6("M356 196L374 172L366 158", "none", "#f3cfae", 8) + dukke6("Ingeniøren", { x: 418, y: 234, s: 1.050, pinne: 0 }) + dukke6("Kjøpmannen", { x: 482, y: 240, s: 1.050, pinne: 0 })).replace(/stroke-width="9"/g, `stroke-width="0"`))) + t6(280, 310, "Fra prøvene, 2. desember 1952. Alle medvirkende.", { s: 16.500, font: SERIF, kurs: true, v: 400 }), 560, "Gammelt brunt fotografi fra en scene. Fem mennesker i kostyme står på rekke. Mellom Gamla og Jenta er det en stor åpning. Jenta holder hånda bak øret.");
const vinkel = opp => ark6(280, 230, klipp6(r6(0, 0, 280, 230, "#000", 8), opp ? r6(0, 0, 280, 230, "#2c4672") + p6("M0 190L140 176L280 190V230H0Z", "#7d5233") + glod6(140, 60, 130, "#ffe2a0", .5) + g6(140, 262, [1.900, 1.560], dukke6("Ingeniøren", { pinne: 0 })) : r6(0, 0, 280, 230, "#7d5233") + Array.from({ length: 9 }, (_, i) => p6(`M${-60 + i * 50} 230L${20 + i * 30} 0`, "none", "#5c3a22", 2)).join("") + e6(150, 156, 34, 9, "#3a2314", `opacity=".5"`) + g6(142, 152, [.62, .46], dukke6("Ingeniøren", { pinne: 0 }))), 280, opp ? "Ingeniøren sett nedenfra: han fyller hele bildet" : "Ingeniøren sett ovenfra: han er liten på et stort gulv");
// Ord på rekke fra negativt til positivt
const vekt = rader => { const b = 600, h = 44 + rader.length * 54; return ark6(b, h, ["negativt", "nøytralt", "positivt"].map((t, i) => t6(100 + i * 200, 22, t, { s: 14.500, f: "var(--ink)", v: 600 })).join("") + rader.map((r, j) => r.map((o, i) => r6(8 + i * 200, 36 + j * 54, 184, 42, ["#f6cfc6", "#ece7dc", "#cfe8cf"][i], 6) + t6(100 + i * 200, 63 + j * 54, o, { s: 17 })).join("")).join(""), 600, "Ord ordnet i negativt, nøytralt og positivt"); };
const nettkort = (t, u, f) => `<div style="max-width:20em;margin:0 auto;border:1px solid var(--strek);border-radius:8px;overflow:hidden;text-align:left;font-family:var(--bhode)"><div style="background:${f};color:#fff;padding:1.1em .9em;font-weight:800;font-size:1.12em;line-height:1.2">${T(t)}</div><div style="padding:.55em .9em;font-size:.88em">${T(u)}</div></div>`;
const utkast = (nr, inni, t1, t2, alt) => ark6(220, 300, r6(0, 0, 220, 300, "#fffdf6", 4) + `<rect x="1" y="1" width="218" height="298" rx="4" fill="none" stroke="#b9ab92" stroke-width="2"/>` + g6(12, 12, 1, klipp6(r6(0, 0, 196, 180, "#000", 3), inni)) + t6(110, 224, t1, { s: 17, v: 800 }) + t6(110, 250, t2, { s: 14, v: 500 }) + t6(110, 282, "Utkast " + nr, { s: 12, v: 600, f: "#7a6f62" }), 220, alt);

BOKER["norsk-6"].mer = [...(BOKER["norsk-6"].mer || []), () => [
  {
    navn: "Plakaten", f: luka(),
    laer: ["hvordan bilde og tekst arbeider sammen i plakater, bildetekster og fotografier", "å kjenne igjen ladde ord og bytte dem ut", "å gjennomskue klikkagn", "når du skal ha stor bokstav, og hvordan du skriver forkortelser"],
    inn: [
      { les: "Møtereferat, torsdag 30. september", av: "Møteleder: Teodor. Referent: Teodor. (Han foreslo seg selv til begge deler.)", tekst: `**Til stede:** Nayla, Eskil, Wiktoria, Teodor, Oline, Lamin. Oddvar satt på bakerste rad og påsto at han ikke var der.

**Sak 1. Skal vi spille Da fossen tidde?** Seks stemmer for, ingen mot. Møtelederen minnet om at vi bare har én av rollene, og at vi ikke vet hvordan stykket slutter. Lamin sa at det er slik det pleier å være med alt.

**Sak 2. Rydding.** Det ble vedtatt å rydde billettluka. Møtelederen hadde ikke tid til å være med, siden han skrev referat.

**Sak 3. Funn.** Bak billettluka fant Wiktoria en papprull. Inni lå det en plakat og et fotografi. Alle ropte i munnen på hverandre i omtrent fire minutter. Møtelederen ba om ro. Ingen hørte det.

**Sak 4. Den sjette rollen.** Plakaten har fem navn og et spørsmål. Møtelederen sier at det er en spion. Det ble ikke vedtatt.

**Eventuelt:** Oddvar, som ikke var der, sa: «Dere bør lese det som står med liten skrift.»` },
      { f: plakat(), t: "Plakaten fra papprullen. Den er trykt i tre farger: blått, rødt og gult. Det hvite er papiret selv." },
      { tenk: "Gjør som Oddvar sier. Hva står det med den minste skriften på plakaten? Hvilken grunn kan de ha hatt til å skrive det?", svar: "«Publikum bes kle seg godt.» Mange grunner er mulige. Den som ligger nærmest, er at det var kaldt i salen i desember. Ta vare på svaret. Det er ikke sikkert det er hele grunnen." }
    ],
    del: [
      {
        navn: "Det bildet ikke forteller", ferd: ["l6-bildetekst"], antall: [1, 1, 0, 1, 1],
        inn: [
          `I papprullen lå det også et fotografi. Se på det i et halvt minutt før du leser videre. Ikke tenk på hva det *betyr*. Tenk bare på hva du *ser*.`,
          { f: foto(), t: "Fotografiet fra papprullen. Noen har skrevet under det med blekk." },
          `«Fem folk i utkledningstøy», sa Teodor. Så ble de stående. Det var Nayla som fikk øye på det første: Det er en stor åpning midt i rekka. Lamin så det neste: Ingen smiler, slik folk pleier når de blir fotografert. Og Eskil pekte på Jenta. Hun holder hånda bak øret.

Når du leser et bilde, gjør du det i to trinn. Først ser du: *Hva er det i bildet?* Så tolker du: *Hva kan det bety?* Blander du de to, risikerer du å se det du allerede tror.`,
          { tab: [["Det jeg ser", "Det det kan bety"], ["fem mennesker i kostyme", "de har øvd i klærne de skal spille i"], ["en åpning midt i rekka", "noen gikk ut av bildet, eller noen skulle stått der"], ["en jente med hånda bak øret", "hun spiller at hun lytter, eller hun hører faktisk noe"]] },
          `### Hva en bildetekst er til for
Under bildet står det **Alle medvirkende**. Det er en god bildetekst, for den sier noe du *ikke* kan se selv. Og nettopp derfor blir bildet merkelig. *Alle?* På plakaten er det seks roller. Her er det fem mennesker og et tomrom.

«Fem personer på en scene» ville vært en dårlig bildetekst. Det ser vi jo. En **bildetekst** skal fortelle det øyet ikke får med seg: hvem det er, når det var, hva som skjedde rett før, eller hvorfor bildet er viktig.`,
          { regel: "En god bildetekst\n\n- gjentar ikke det alle kan se\n- forteller hvem, hvor eller når, hvis det betyr noe\n- får deg til å se på bildet én gang til." },
          `### Fotografen har valgt for deg
Et bilde er ikke virkeligheten. Det er et utsnitt av den, og noen har bestemt hvor kanten skal gå. De har også valgt **vinkel**. Bøyer fotografen seg ned og ser opp på noen, blir personen mektig. Står fotografen høyt og ser ned, blir den samme personen liten.`,
          { rad: [{ f: vinkel(true), t: "Nedenfra: Ingeniøren bestemmer." }, { f: vinkel(false), t: "Ovenfra: Er det ingen som vil snakke med ham?" }], t: "Samme papirdukke, to vinkler" },
          `Lyset og fargene virker også. Varmt, gult lys gjør et rom trygt. Blått og kaldt lys gjør det samme rommet ensomt.

### Når bilde og tekst er uenige
Eskil tok et bilde av prøverommet slik det så ut etter ryddingen: tomme pizzaesker, tre stiger, én sko. Under skrev han: «Et profesjonelt teater i arbeid.» Alle lo. Når teksten sier det motsatte av det bildet viser, kalles det **ironi**. Leseren skjønner at det ikke er alvorlig ment, *fordi* bildet avslører det.

I en **tegneserie** skjer noe lignende mellom rutene. I den ene ruta løfter Teodor en stige. I den neste ligger han under den. Ingen har tegnet fallet. Det har du laget selv, i hodet.`,
          { feil: "Mange tror at et bilde alltid er et bevis, fordi «kameraet lyver ikke».", rett: "Kameraet viser bare det noen har pekt det mot. Spør alltid hva som er *utenfor* kanten. I dag kan bilder dessuten endres eller lages helt på nytt av en datamaskin, så du må også spørre hvem som har laget bildet, og hvor det først ble vist." }
        ],
        oppg: [
          O(1, "Bildet viser en eldre mann som sover på en rad med røde stoler. Hvilken bildetekst er best? a) En mann sover. b) Oddvar passer på huset, også når han hviler øynene. c) Røde stoler i en sal.", "b) Den forteller hvem det er, og gir bildet en ny betydning. De andre sier bare det vi ser."),
          O(2, "Se på fotografiet fra prøvene igjen. Skriv tre ting du *ser*, og én ting du *tolker*.", "Eksempel: Jeg ser fem mennesker i kostyme, et malt bakteppe og en jente med hånda bak øret. Jeg tolker at de har stoppet midt i en scene. Det du ser, skal alle kunne være enige om.", { linjer: 4 }),
          O(3, "Skriv to bildetekster til det samme bildet: en jente alene på en stor scene. Den første skal gjøre bildet trist, den andre skal gjøre det spennende.", "Eksempler: «Ingen andre møtte opp til prøven.» og «Om ti minutter åpnes dørene, og salen er utsolgt.»", { linjer: 3 }),
          O(4, "Nayla skal fotografere Teodor til programmet. Han vil se ut som en streng direktør. Hvordan bør hun velge vinkel, lys og utsnitt? Begrunn hvert valg.", "Eksempel: Nedenfra, så han virker stor og mektig. Kaldt lys fra siden, så ansiktet får harde skygger. Nært utsnitt, så han fyller hele bildet og ingen kan se noe annet.", { linjer: 5 }),
          O(5, "«Alle medvirkende» kan være skrevet av en som tok feil, av en som tøyset, eller av en som mente det. Hva ville hver av de tre forklaringene bety for hvordan vi skal forstå bildet?", "Tok feil: Den sjette var kanskje borte den dagen, og teksten er bare unøyaktig. Tøyset: Teksten er ironisk, og åpningen er en spøk. Mente det: Da er den sjette faktisk med på bildet, selv om vi ikke ser hvor. Vi kan ikke avgjøre det ut fra bildet alene.", { linjer: 6 })
        ]
      },
      {
        navn: "Plakaten som lagarbeid", ferd: ["s6-sammensatt"], antall: [1, 1, 1, 1, 0],
        inn: [
          `En **sammensatt tekst** bruker flere uttrykk på en gang: skrift, bilder, farger, lyd eller film. En plakat er et godt eksempel. Den har tre sekunder på seg. Folk går forbi på vei til butikken, og enten stopper de, eller så gjør de det ikke.

Plakaten fra 1952 løser oppgaven på en smart måte. Tegneren har bare hatt tre farger. Der fossen skulle vært, er det *ingen* farge. Papiret er tomt. Stykket heter **Da fossen tidde**, og fossen er det eneste på bildet som mangler. Ordet og bildet sier det samme på hvert sitt språk. (*Tidde* er fortidsformen av *å tie*: ikke lage lyd.)`,
          { tab: [["På plakaten", "Hva den delen gjør"], ["**Blikkfanget:** det hvite feltet midt i alt det mørke", "stopper den som går forbi"], ["**Tittelen:** store, røde bokstaver", "sier hva det gjelder"], ["**Spørsmålet:** «Hvem spiller den sjette rollen?»", "gjør deg nysgjerrig"], ["**Opplysningene:** sted, dag, klokkeslett, pris", "gjør det mulig å komme"], ["**Den lille skriften**", "det du bør vite, men ikke det som skal lokke"]], t: "En plakat leses i en bestemt rekkefølge. Den som lager den, bestemmer rekkefølgen med størrelse, farge og plass." },
          `### Tre måter å samarbeide på
Når du setter sammen bilde og ord, har du tre valg. De kan **si det samme**, de kan **legge til noe for hverandre**, eller de kan **si det motsatte**. Gruppa prøvde alle tre til sin egen plakat.`,
          { rad: [
            { f: utkast(1, r6(0, 0, 196, 180, "#17223f") + p6("M78 0H118C112 60 126 120 136 180H60C70 120 84 60 78 0Z", "#8cc4e0"), "En foss", "Fredag kl. 18", "Utkast 1: bilde av en foss, teksten En foss"), t: "**Sier det samme.** Tydelig, men litt flatt." },
            { f: utkast(2, r6(0, 0, 196, 180, "#17223f") + glod6(98, 90, 90) + dukke6("Jenta", { x: 98, y: 156, s: 1, pinne: 0 }), "Hun har ventet i 75 år", "Fredag kl. 18", "Utkast 2: bilde av Jenta, teksten Hun har ventet i 75 år"), t: "**Legger til noe.** Teksten får oss til å se på jenta en gang til." },
            { f: utkast(3, r6(0, 0, 196, 180, "#d9c9a8") + g6(98, 132, 1, r6(-60, -8, 120, 10, "#7d5233") + p6("M-46 2V40M46 2V40", "none", "#7d5233", 7) + p6("M-50 -8L-30 -60L10 -40L30 -76L54 -8Z", "#8c1c2b") + r6(-34, -26, 40, 18, "#fff", 2) + c6(28, -18, 10, GULL)), "Alt er under kontroll", "Fredag kl. 18", "Utkast 3: bilde av et rotete bord, teksten Alt er under kontroll"), t: "**Sier det motsatte.** Morsomt, men passer det til stykket?" }
          ] },
          `De stemte. Utkast 2 vant med fem mot én. (Møtelederen likte best utkast 1, for der var bokstavene størst.)

### Slik lager du en plakat
1. Skriv én setning: *Hva vil jeg at den som går forbi, skal gjøre?*
2. Velg ett blikkfang. Har du tre, har du ingen.
3. La bildet gjøre noe ordene ikke gjør. Da får du mer på samme plass.
4. Ta med hvem, hva, hvor og når. Be en annen sjekke at de faktisk kan komme, bare ved hjelp av plakaten.
5. Heng den opp, gå fire meter unna, og se. Hva leser du først?`,
          { eks: "Lamin vil ha en katt på plakaten fordi «alle liker katter». Skal de si ja?", los: ["Spør: Hva gjør katten som ordene ikke gjør? Den får folk til å se. Det er ikke ingenting.", "Spør så: Hva kommer folk til å tro at stykket handler om? Katter. Det er ingen katt i stykket.", "Katten er **pynt**. Den stjeler blikket og leder det til feil sted.", "Bedre: et bilde som hører til saken, og som like mange vil stoppe for."] },
          { feil: "Mange tror at en plakat blir bedre jo mer som står på den.", rett: "Det motsatte er oftest riktig. Tomrom hjelper øyet. På plakaten fra 1952 er det viktigste stedet et felt uten trykk i det hele tatt." }
        ],
        oppg: [
          O(1, "Hvilke av disse er sammensatte tekster? En tegneserie, et brev skrevet med penn, en film med tekst, en værmelding på TV, en ordliste uten bilder.", "En tegneserie, en film med tekst og en værmelding på TV."),
          O(2, "Bildet viser et tomt teater. Skriv én tekst som sier det samme, én som legger til noe, og én som sier det motsatte.", "Eksempler: «Et tomt teater.» «Her satt det to hundre mennesker i går.» «Kom tidlig, det er nesten fullt!»", { linjer: 3 }),
          O(3, "Hvorfor tror du navnene på skuespillerne står på plakaten fra 1952, og ikke bare rollene?", "Eksempel: I en liten bygd kjente alle hverandre. Når folk så at naboen eller tanta var med, fikk de lyst til å kjøpe billett.", { linjer: 3 }),
          O(4, "Du skal lage en kort film som får folk til å komme på stykket. Du har ti sekunder og ingen tale. Hva ser vi, og hva hører vi? Skriv en liste med tider: 0–3 sekunder, 3–7 sekunder, 7–10 sekunder.", "Du vurderer selv. Gode svar bruker lyd og bilde til ulike ting, for eksempel at vi hører mange skritt mens bildet viser en tom scene, og avslutter med tid og sted.", { linjer: 5 }),
          O(5, "Tegn en plakat til *Da fossen tidde* på et ark. Skriv etterpå fire setninger om valgene dine: blikkfang, farger, samspillet mellom bilde og tekst, og hva du har latt være å ta med.", "Du vurderer selv. Sjekk at du kan svare på *hvorfor* for hvert valg, og at en som ikke vet noe, finner tid og sted.", { linjer: 5 })
        ]
      },
      {
        navn: "Ord med vekt i lommene", ferd: ["l6-ordvalg"], antall: [1, 1, 1, 1, 1],
        inn: [
          `Til programmet trengte de noen linjer om huset. Oline skrev én utgave og Teodor en annen. De hadde sittet i samme sal på samme tid.`,
          { rad: [{ f: F.ark("Folkets Hus er en **perle** fra 1920-årene. Den **koselige** salen har plass til hele to hundre, og de **ærverdige** stolene **forteller** sin egen historie.", { tittel: "Olines utgave", farge: "gronn" }) }, { f: F.ark("Folkets Hus er en **trekkfull rønne** fra 1920-årene. Den **trange** salen har plass til bare to hundre, og de **slitte** stolene **jamrer** seg.", { tittel: "Teodors utgave", farge: "rod" }) }] },
          `Begge snakker sant. Huset er fra 1920-årene, det er to hundre plasser, og stolene knirker. Likevel får du lyst til å gå dit etter den første teksten og til å holde deg hjemme etter den andre. Forskjellen ligger i **ladde ord**.

Et **nøytralt** ord sier bare hva noe er: *hus, sal, gammel*. Et **ladd** ord har en følelse med i lommene: *perle, rønne, ærverdig, slitt*. Følelsen kan være positiv eller negativ. (Du kan også skrive *ladet*. Begge former er riktige.)`,
          { f: vekt([["stinker", "lukter", "dufter"], ["gjerrig", "bruker lite penger", "sparsommelig"], ["skravler", "snakker mye", "forteller livlig"], ["dumdristig", "tar sjanser", "modig"]]), t: "Ord på samme rad kan brukes om den samme personen eller tingen. Hvilket du velger, røper hva du mener." },
          `### Byttetesten
Er du i tvil om et ord er ladd, bytter du det ut med det mest kjedelige ordet du kan komme på. *Stolene jamrer seg* blir *stolene lager lyd*. Forsvant følelsen? Da var ordet ladd.

### Tall kan også være ladd
Se på *hele to hundre* og *bare to hundre*. Tallet er det samme. De små ordene foran forteller deg om du skal bli imponert eller skuffet. *Hele, bare, nesten, knapt, allerede* og *fortsatt* er små, men de veier mye.`,
          { eks: "Finn de ladde ordene, og skriv setningen nøytralt: *Den masete gjengen tvang seg inn i det stakkars, forlatte teatret.*", los: ["Gå gjennom ordene som sier hvordan noe er: *masete, stakkars, forlatte*. Alle har følelser med. *Forlatte* er ladd fordi det høres ut som om noen har sviktet huset.", "Se på verbet: *tvang seg inn*. De hadde jo fått nøkkelen. Nøytralt: *gikk inn*.", "Se på substantivet: *gjengen*. Nøytralt: *gruppa*.", "Nøytral utgave: *Gruppa gikk inn i teatret, som ikke hadde vært i bruk på en stund.*"] },
          `Ladde ord er ikke forbudt. Uten dem ville fortellinger og anmeldelser vært grå som havregrøt. Poenget er å vite *når* de passer. I en fortelling skal leseren føle noe, så der hører de hjemme. I en nyhet skal leseren få vite hva som har skjedd, og bestemme selv hva hen mener. Finner du mange ladde ord i en nyhet, bør du bli på vakt.

Reklame er noe for seg selv. Der er ordene nesten alltid ladd, og alltid i samme retning. Ingen selger *middels gode* sko.`,
          { feil: "Mange tror at ladde ord er det samme som løgn.", rett: "En setning kan være helt sann og full av ladde ord, slik både Oline og Teodor viser. Derfor er det ikke nok å spørre «Er det sant?». Du må også spørre «Hva vil de at jeg skal føle?»." },
          { snakk: "Velg en ting i rommet. Den ene skal beskrive den så den kan selges dyrt, den andre så ingen vil ha den. Dere har ikke lov til å si noe som ikke er sant. Hvilke ord gjorde jobben?" }
        ],
        oppg: [
          O(1, "Positivt, negativt eller nøytralt?\n\na) glis\n\nb) smil\n\nc) snuble\n\nd) glitre\n\ne) dør (i en vegg)", "a) negativt (oftest) b) positivt eller nøytralt c) nøytralt, men litt negativt i noen setninger d) positivt e) nøytralt. Noen av ordene kan diskuteres, for det kommer an på setningen."),
          O(2, "Bytt ut det ladde ordet med et nøytralt.\n\na) Oddvar **lurket** på bakerste rad.\n\nb) Gruppa **raserte** billettluka.\n\nc) Lamin **hoverte** da han vant.", "Eksempler: a) satt b) ryddet (eller: tømte) c) var glad"),
          O(3, "«Bare tolv billetter er solgt» og «Allerede tolv billetter er solgt». Hvem kan ha skrevet de to setningene, og hva vil de?", "Den første kan være skrevet av en som er bekymret, eller som vil at flere skal kjøpe. Den andre er skrevet av en som vil at det skal høres ut som om det går bra. Tallet er likt.", { linjer: 3 }),
          O(4, "Skriv om skolegården din to ganger, tre setninger hver gang. I den første skal en ny elev glede seg til å begynne. I den andre skal hen grue seg. Alt må være sant.", "Du vurderer selv. Sett strek under de ladde ordene i begge tekstene. Er det noe i den ene teksten som ikke er sant? Da har du gått for langt.", { linjer: 7 }),
          O(5, "En avis skriver at noen «innrømmer» at de er glade i gammel musikk. En annen skriver at de «forteller» det. Hva er forskjellen? Finn ett verb til som gjør det samme som *innrømmer*.", "*Innrømmer* får det til å høres ut som noe man bør skamme seg over. *Forteller* er nøytralt. Andre verb: *hevder* (vi tror ikke helt på det), *påstår*, *skryter av*, *tilstår*.", { linjer: 4 })
        ]
      },
      {
        navn: "Svaret får De i fjerde akt!", ferd: ["l6-klikk"], antall: [1, 1, 1, 1, 1],
        inn: [
          `«Og hvem spiller den sjette rollen? Svaret får De i 4. akt!»

Den som skrev det, visste hva som virker på mennesker. Vi tåler dårlig å gå rundt med et spørsmål uten svar. Det klør. I 1952 måtte folk kjøpe billett for å bli kvitt kløen. I dag holder det med ett klikk.

En god overskrift gir deg det viktigste med en gang, så du selv kan velge om du vil lese resten. **Klikkagn** gjør det motsatte. Overskriften gjemmer det viktigste, for å få deg til å åpne saken. Ordet er laget av *klikk* og *agn*, det som henger på fiskekroken.`,
          { rad: [{ f: nettkort("Elever fant 75 år gammel plakat i Folkets Hus", "Den lå bak billettluka og har fem navn og ett spørsmål.", "#1f5f8a"), t: "Du får vite hvem, hva og hvor." }, { f: nettkort("De åpnet billettluka. Det de så, får deg til å GRÅTE", "Du kommer aldri til å gjette hva som skjedde etterpå …", "#a02a2a"), t: "Du får vite nesten ingenting." }], t: "Samme sak, to overskrifter" },
          `### Hvorfor gjør de det?
Mange nettsteder tjener penger på reklame. Jo flere som åpner siden, desto flere ser reklamen. Da er det *klikket* de får betalt for, ikke om du ble klokere. Kjeden ser slik ut: Du blir nysgjerrig → du klikker → du ser reklame → nettstedet får penger. Legg merke til at kjeden er ferdig før du har begynt å lese.

### Fire triks`,
          { tab: [["Trikset", "Slik høres det ut"], ["**Holder tilbake** det viktigste", "«Dette fant de bak luka»"], ["**Overdriver**", "«Tidenes funn!» «SJOKK!»"], ["Gjør deg redd for å **gå glipp av noe**", "«Siste sjanse!» «Alle andre har sett det»"], ["Lar deg **tro noe annet** enn det som er sant", "«Kjent skuespiller fant skatt» (skuespilleren er Teodor)"]] },
          { eks: "Hvilke triks bruker overskriften *«Læreren åpnet papprullen. Sekunder senere var ALT forandret»*?", los: ["Hva får vi vite? At en lærer åpnet en papprull. Hva lå i den? Det står ikke. Overskriften **holder tilbake** det viktigste.", "*ALT forandret* er en **overdrivelse**. De fant en plakat.", "*Sekunder senere* gir følelsen av at det haster, men det er ikke en frist for leseren. Det er altså ikke «gå glipp av»-trikset.", "Ærlig utgave: *Lærer og elever fant teaterplakat fra 1952*."] },
          `### Er plakaten fra 1952 klikkagn?
Gruppa ble uenige. Teodor mente ja: Den holder tilbake det viktigste. Oline mente nei: Den er ærlig om at det er en gåte. Du får vite tittel, sted, tid og pris, og du kan bestemme deg uten å bli lurt. Et teaterstykke *skal* ha en hemmelighet.

Oline har et godt poeng. Forskjellen er ikke om en tekst gjør deg nysgjerrig. Det skal gode overskrifter også gjøre. Forskjellen er om den **holder det den lover**. Klikkagn lover mer enn det gir. Om plakaten holdt det den lovet, vet vi ikke ennå.`,
          { f: BOKER["norsk-6"].v.vegg6("30. september", [["«Publikum bes", "kle seg godt.»"], ["Fem på bildet,", "seks roller."], ["Hvorfor holder", "Jenta hånda", "bak øret?"]]), t: "Veggen i Folkets Hus. Spørsmålene henger der til noen har svart på dem. Klikkagn har du glemt til i morgen. En god gåte blir hengende." },
          { regel: "Før du åpner eller deler en sak:\n\n- Får jeg vite hva det handler om?\n- Hvem har laget den, og hva tjener de på klikket mitt?\n- Har jeg lest mer enn overskriften? Hvis ikke, bør jeg ikke dele den." },
          { feil: "Mange tror at klikkagn bare er irriterende, og at det ikke gjør noen skade.", rett: "Ofte er det bare irriterende. Men en overskrift kan gi et galt inntrykk av et menneske, og de fleste som ser den, leser aldri saken. Noen ganger er agnet dessuten svindel: «Du har vunnet!» er laget for å få tak i navn, passord eller penger. Da lukker du siden og sier fra til en voksen." }
        ],
        oppg: [
          O(1, "Vanlig overskrift eller klikkagn?\n\na) Biblioteket holder stengt i høstferien\n\nb) Hun åpnet boka på side 40. Du vil ikke tro hva som sto der!\n\nc) Jentelaget vant 3–1 mot Lidal", "a) vanlig b) klikkagn c) vanlig"),
          O(2, "Skriv om til en ærlig overskrift: *«Rektor sa DETTE til 6. trinn. Nå koker det i skolegården»*. Saken handler om at alle får ti minutter lengre friminutt på fredager.", "Eksempel: «6. trinn får ti minutter lengre friminutt på fredager».", { linjer: 2 }),
          O(3, "Lag klikkagn av denne kjedelige nyheten, og skriv hvilke triks du brukte: *Kommunen har byttet lyspærer i gangveien.*", "Eksempel: «De skrudde bare på én liten ting. Nå ser hele byen annerledes ut». Triks: holder tilbake og overdriver.", { linjer: 3 }),
          O(4, "En nettavis skriver: «Slik kan du bli rik på en uke». Når du leser saken, handler den om en mann som fant en gammel mynt. Hvilket triks er brukt, og hvorfor er det verre enn å overdrive litt?", "Den lar deg tro noe annet enn det som er sant. Du tror du skal få et råd du kan bruke, men det er en historie om flaks. Leseren blir lurt om hva saken i det hele tatt handler om.", { linjer: 4 }),
          O(5, "Er denne overskriften klikkagn? *«Hvorfor får vi gåsehud?»* Den gir jo ikke svaret. Begrunn svaret ditt.", "Nei, ikke hvis saken svarer på spørsmålet. Leseren får vite nøyaktig hva saken handler om, og kan velge. Den gjør nysgjerrig, men den skjuler ikke emnet, overdriver ikke og lover ikke noe den ikke holder.", { linjer: 4 })
        ]
      },
      {
        navn: "STORE og små bokstaver", ferd: ["s6-stor-bokstav"], antall: [1, 1, 1, 1, 1],
        inn: [
          `På en plakat kan man skrive hva som helst med store bokstaver. I vanlige tekster er det regler, og Teodors første utkast til plakattekst brøt de fleste av dem:

> Fredag 26. November Kl 18 blir det Skuespill på Norsk i folkets hus. Ta med Venner Familie Osv

La oss ta det fra begynnelsen.

### Navn får stor bokstav, resten får liten
**Navn** er det som bare hører til én bestemt: *Nayla, Dunfoss, Norge, Glomma*. De får stor forbokstav. Alt annet får liten, også når det virker viktig. *Skuespill* og *venner* er vanlige ord.

Er et navn satt sammen av flere ord, får ofte bare det første ordet stor bokstav: *Det hvite hus*, *Norges idrettsforbund*. Men er det et egennavn inni, eller har de som eier navnet, bestemt noe annet, følger vi dem. *Folkets Hus* skriver mange med stor H fordi det er slik husene heter.`,
          { tab: [["Liten forbokstav på norsk", "Eksempler"], ["språk", "norsk, polsk, nordsamisk"], ["folk", "nordmenn, svensker, samer"], ["ord laget av stedsnavn", "bergensk, en osloborger, svensk ost"], ["ukedager og måneder", "fredag, november"], ["høytider", "jul, påske, id, 17. mai"]] },
          `Hvorfor blir så mange lurt? Fordi vi leser mye engelsk. Der skriver man *Friday, November, Norwegian*. På norsk er tanken at det finnes mange fredager og mange nordmenn. Det er ikke navn på én bestemt. *Norge* finnes det bare ett av, så det får stor.`,
          { visste: "Tyskerne har en helt annen regel. De skriver *alle* substantiver med stor bokstav: *das Haus, der Hund*. Slik var det på dansk og norsk også før i tida. I gamle bøker kan du se at både *Huus* og *Hund* har stor H. I norske skoler gikk man over til små bokstaver på slutten av 1800-tallet." },
          `### Forkortelser
En **forkortelse** er et ord vi kutter for å spare plass. Punktumet viser hvor vi har kuttet.`,
          { tab: [["Forkortelse", "Betyr", "Punktum?"], ["f.eks.", "for eksempel", "etter begge delene"], ["bl.a.", "blant annet", "etter begge delene"], ["osv.", "og så videre", "bare til slutt"], ["pga.", "på grunn av", "bare til slutt"], ["t.o.m.", "til og med", "etter alle delene"], ["kl.", "klokka", "ja"], ["nr.", "nummer", "ja"], ["km, kg, cm, kr", "kilometer, kilo, centimeter, kroner", "nei, måleenheter og kr får ikke punktum"]] },
          { eks: "Rett Teodors plakattekst.", los: ["*November* er en måned: liten n.", "*Kl* mangler punktum og skal ha liten k: *kl. 18*.", "*Skuespill, Norsk, Venner, Familie* er ikke navn: små bokstaver. *Folkets Hus* er navnet på huset: stor bokstav.", "*Osv* skal ha liten o og punktum. Det trengs også komma mellom ting i en liste.", "**Ferdig:** *Fredag 26. november kl. 18 blir det skuespill på norsk i Folkets Hus. Ta med venner, familie osv.* Slutter setningen med en forkortelse, holder det med ett punktum."] },
          `Etter et tall med punktum, som i *26. november*, er punktumet også en slags forkortelse. Det står for «tjuesjette». Derfor skal det være liten bokstav etterpå. Setningen er ikke slutt.

I fortellinger skriver du helst hele ordet: *Klokka var ti*, ikke *Kl. var 10*. Forkortelser passer best der det er trangt: i lister, tabeller, skilt og plakater.`,
          { feil: "Mange tror at ordene i en overskrift skal ha store forbokstaver: *Seks Elever Fant Gammel Plakat*.", rett: "Det er en engelsk skikk. På norsk skriver vi overskrifter som vanlige setninger: *Seks elever fant gammel plakat*. Bare det første ordet og navn får stor bokstav." }
        ],
        oppg: [
          O(1, "Skriv riktig: *I påsken skal wiktoria til polen. Der snakker de polsk, og bestemor bor i kraków.* Tre ord mangler stor bokstav.", "I påsken skal **W**iktoria til **P**olen. Der snakker de polsk, og bestemor bor i **K**raków.", { linjer: 2 }),
          O(2, "Skriv med forkortelser: *for eksempel, og så videre, nummer 7, 12 kilometer, klokka 18*.", "f.eks., osv., nr. 7, 12 km, kl. 18", { linjer: 2 }),
          O(3, "Hvorfor skriver vi *Norge* med stor bokstav, men *norsk* med liten? Forklar regelen med egne ord, og lag et tilsvarende par med et annet land.", "Norge er navnet på ett bestemt land. Norsk er et språk eller et ord som beskriver noe, og er ikke et navn. Eksempel: Frankrike – fransk, Somalia – somalisk.", { linjer: 3 }),
          O(4, "Finn og rett de fem feilene: *«Den Danske ingeniøren kom på en Mandag i August. Han hadde med seg 40 kg. verktøy, tegninger osv og gikk rett til kjøpmannen.»*", "Den **d**anske ingeniøren kom på en **m**andag i **a**ugust. Han hadde med seg 40 **kg** verktøy, tegninger **osv.** og gikk rett til kjøpmannen.", { linjer: 3 }),
          O(5, "I det gamle rolleheftet står det «kl. 7», på plakaten «kl. 19» og i Olines fortelling «klokka sju om kvelden». Alle tre er riktige. Når passer hver av dem best?", "«kl. 19» passer på plakater og i programmer, der ingen må ta feil av morgen og kveld. «klokka sju om kvelden» passer i fortellinger, der språket skal flyte. «kl. 7» er kort og passer når alle vet at det er kveld, for eksempel i en beskjed til skuespillerne.", { linjer: 5 })
        ]
      }
    ],
    sam: ["Les bilder i to trinn: Hva **ser** jeg? Hva kan det **bety**? En god bildetekst sier det bildet ikke viser.", "I en **sammensatt tekst** kan bilde og ord si det samme, legge til noe for hverandre eller si det motsatte.", "**Ladde ord** har en følelse med seg. Bytt dem ut med et nøytralt ord og se hva som skjer.", "**Klikkagn** holder tilbake, overdriver, haster eller villeder. En ærlig overskrift holder det den lover.", "Navn får stor bokstav. Språk, folk, dager, måneder og høytider får liten. Forkortelser får punktum, måleenheter får det ikke."]
  }
]];
}
