/* Kunst og håndverk 8, kapittel 3: se og tegne. Tegnekurset har åtte øvelser som bygger på hverandre, og arbeid 11 er slutten på det. Rammen står øverst i kunst-8.js. */
{
const { S, ROD, GRONN, BLA, GUL, GRA, PAPIR, TRE, BJORK, STAL, MORK, P, C, E, R, G, TX, strek, pil, fig, inn, seri, klipp, stol, TONER, spor, arbeid, sjekk, kv, steg, mm } = BOKER["kunst-8"].v;
TONER.neg = ["#fff", "#fff", "#fff"];

// Siktemåling: en stol, en strak arm og blyanten som målestokk
const sikte = () => fig(640, 340, G(30, 322, .275, stol({ tone: "hvit", w: 7, hull: 0 })) + strek("M10 322H240M10 70H240M10 196H240", BLA, 1.8, 'stroke-dasharray="7 6"') + TX(228, 142, "1", { s: 26, f: BLA }) + TX(228, 268, "1", { s: 26, f: BLA })
  + G(0, 32, 1, P("M640 250Q560 226 500 214L396 192Q378 188 380 176Q384 164 402 168L506 184Q576 180 640 190Z", "#d9a87e") + P("M640 186Q600 178 572 180L566 242Q600 246 640 256Z", "#4f7f8c") + P("M372 60h14v130h-14Z", GUL) + P("M372 60l7 -20l7 20Z", BJORK) + P("M376 49l3 -9l3 9Z", S, 1) + P("M400 196Q376 200 372 184Q370 168 386 158Q396 154 398 164Q396 176 412 178Z", "#d9a87e") + strek("M379 38H250M379 164H250", BLA, 1.8, 'stroke-dasharray="4 6"') + TX(510, 150, "strak arm", { s: 19 }) + TX(486, 60, "tuppen av blyanten", { s: 18, v: 500 }) + TX(520, 284, "tommelen merker av", { s: 18, v: 500 }) + strek("M470 268L396 200", S, 1.8)), "En strak arm holder en blyant loddrett foran en stol. Tuppen ligger ved øverste kant og tommelen midt på. Avstanden går litt over to ganger i høyden.");
// Stolen som negative former: bare rommene rundt og mellom er farget
const negstol = () => fig(620, 350, G(10, 10, 1, R(0, 0, 280, 300, "#fff", 4, 2) + G(52, 288, .3, stol({ tone: "hvit", w: 6, hull: 0 })) + TX(140, 328, "stolen", { s: 20 })) + G(330, 10, 1, klipp(`<rect width="280" height="300" rx="4"/>`, R(0, 0, 280, 300, "#2f3a4a", 0, 0) + G(52, 288, .3, stol({ tone: "neg", w: 6, hull: 0 }).replace(/stroke="[^"]*"/g, 'stroke="#fff"'))) + R(0, 0, 280, 300, "none", 4, 2) + TX(140, 328, "mellomrommene", { s: 20 })), "Til venstre en stol tegnet med strek. Til høyre er bare rommene rundt og mellom beina og ryggen farget mørke, og stolen står igjen som en hvit form.");
// Fire trinn i tegningen av stolen
const stolsteg = () => {
  const k = .3, boks = P("M0 0V-240H50L170 -240V-34L120 0Z", "none", 0), ram = strek("M0 0H120V-129H0ZM0 -129L48 -163H168L120 -129M48 -163V-274H168V-163M48 -163V-34M168 -163V-34M0 0L48 -34H168L120 0", BLA, 2, 'stroke-dasharray="7 5"');
  const n = [ram, ram.replace(/stroke-dasharray="7 5"/, 'stroke-dasharray="4 6" opacity=".7"') + strek("M6 -4V-126M114 -4V-126M156 -30V-160M54 -110V-268M162 -160V-268M0 -129L48 -163H168L120 -129ZM54 -258H162M54 -214H162", S, 2.6), G(0, 0, k, stol({ tone: "hvit", w: 7, hull: 0 })), P("M0 2L120 2L226 -30L178 -34L48 -34Z", "#b9bcc2", 0) + G(0, 0, k, stol({ tone: "graa", w: 6, hull: 0 }))];
  return fig(640, 700, n.map((x, i) => G(50 + (i % 2) * 320, 296 + (i >> 1) * 350, 1, R(-46, -290, 300, 330, "#fff", 6, 2) + C(-22, -266, 15, "#fff", 2) + TX(-22, -260, String(i + 1), { s: 18 }) + x)).join(""), "Fire steg i en tegning av en stol: en kasse med lette linjer, plassering av sete, bein og rygg, tykkelsen på delene, og til slutt skygge.", 560);
};
// Malingslagene under lupa
const lag = () => { const l = (x, a) => a.map(([h, f, t], i) => { const y = 30 + a.slice(0, i).reduce((q, z) => q + z[0], 0); return R(x, y, 180, h, f, 0, 1.6) + TX(x + 196, y + h / 2 + 6, t, { s: 18, a: "start", v: 500 }); }).join(""); return fig(640, 260, l(10, [[34, "#7f9b79", "grønt"], [10, "#5b4f3c", "smuss"], [30, "#6d95b8", "blått"], [120, BJORK, "tre"]]) + l(360, [[34, "#7f9b79", "grønt"], [160, TRE, "tre"]]) + TX(100, 252, "nr. 14", { s: 20 }) + TX(450, 252, "nr. 1–13", { s: 20 }), "Snitt gjennom malingen sett i lupe. På nummer 14 ligger det nederst tre, så blått, så et tynt, mørkt lag smuss, og øverst grønt. På de andre ligger grønt rett på treet."); };
// Fotografiet fra 7. november 1953, i gråtoner: fire kvinner ved et bord og en stol med en pose på siden
const foto53 = () => {
  const g = ["#d8d4cb", "#b9b4a9", "#8e8a80", "#5e5b54", "#35332f", "#efece4"], per = (x, y, s, kj, haar, stil) => G(x, y, s, P("M-46 130Q-50 44 -22 34H22Q50 44 46 130Z", kj, 2, g[4]) + P("M-12 40V20H12V40Z", g[0], 0) + E(0, 0, 25, 30, g[0], 2, g[4]) + P(stil ? "M-28 2Q-34 -38 0 -40Q34 -38 28 2Q24 -16 4 -20Q-18 -20 -28 2Z" : "M-30 16Q-38 -36 0 -40Q38 -36 30 16Q26 4 24 -12Q0 -26 -24 -12Q-26 4 -30 16Z", haar, 2, g[4]) + C(-9, 0, 2.4, g[4], 0) + C(9, 0, 2.4, g[4], 0) + strek("M-7 12q7 5 14 0", g[4], 2));
  return fig(640, 408, R(0, 0, 632, 400, "#f5f1e6", 2, 2, g[2]) + klipp(`<rect x="16" y="16" width="600" height="368"/>`, R(16, 16, 600, 250, g[1], 0, 0) + seri(16, i => strek(`M${16 + i * 40} 16V266`, "#aaa598", 2)) + R(16, 262, 600, 130, g[2], 0, 0) + R(60, 36, 110, 130, g[5], 0, 4, g[3]) + strek("M115 36V166M60 100H170", g[3], 4)
    + per(120, 150, 1, g[3], g[4], 1) + per(226, 142, 1, g[0], g[3]) + per(330, 150, 1, g[2], g[0], 1) + per(434, 150, 1, g[4], g[2]) + P("M50 262H440L466 300H26Z", g[5], 2.2, g[4]) + R(40, 300, 412, 16, g[1], 0, 2, g[4]) + strek("M60 316V384M430 316V384", g[4], 8) + P("M90 280q60 -22 130 -4q50 12 100 -6l20 20h-270Z", g[1], 2, g[4]) + G(474, 384, .24, stol({ tone: "graa", w: 7, knagg: 1, pose: "#d8d4cb" }))), "Et gammelt fotografi i gråtoner. Fire kvinner sitter og står ved et bord med stoff på. Foran til høyre står en enkel stol, og på siden av den henger en pose.", 640);
};
const bakside = () => fig(560, 150, R(4, 4, 548, 138, "#efe6cf", 3, 2, "#8a7447") + TX(40, 50, "Syforeningen, Fram, 7. november 1953.", { s: 22, a: "start", v: 500, f: "#3d3a55" }) + TX(40, 84, "Fra venstre: Borghild, Inga, Solveig, Dagny.", { s: 22, a: "start", v: 500, f: "#3d3a55" }) + TX(40, 118, "Foto: O. S.", { s: 22, a: "start", v: 500, f: "#3d3a55" }), "Baksiden av fotografiet: Syforeningen, Fram, 7. november 1953. Fra venstre: Borghild, Inga, Solveig, Dagny. Foto: O. S.");
const ov = (n, navn, tid, t, trenger = "skissebok og blyant (HB eller 2B)") => ({ gjor: `**Tid:** ${tid}. **Trenger:** ${trenger}.\n\n${t}`, navn: `Øvelse ${n}: ${navn}` });
Object.assign(BOKER["kunst-8"].v, { sikte, negstol, stolsteg, lag, foto53, bakside, ov });

BOKER["kunst-8"].mer.push(() => [
{ navn: "Se og tegne", laer: ["å tegne det du ser, med måling, mellomrom, kontur og skygge", "å beskrive og velge farger med tone, lyshet og metning", "å plassere delene i et bilde så blikket går dit du vil", "å styre lys og skarphet når du fotograferer"],
  inn: [
    `«Tegn den», sier Viggo. Han har satt nummer 14 midt på gulvet, og de tolv elevene som er på skolen denne mandagen i november, sitter i ring rundt den. «Ikke fotografer den. Dere har sett på den i tre måneder. Jeg tror ikke dere har sett den.»

    Etter tjue minutter rekker Hedvig opp hånda. «Ryggbrettene er ikke like langt fra hverandre som jeg trodde. Jeg har tegnet dem feil tre ganger.»

    Det er det tegning er til. Et fotografi tar alt med på et hundredels sekund, og derfor trenger du ikke velge. Når du tegner, må du bestemme deg for hver eneste strek: Hvor begynner den? Hvor lang er den? Hva er den nær? Du trenger ingen spesiell evne for å lære det. Du trenger en metode og nok forsøk.`,
    `Dette kapitlet er et **tegnekurs med åtte øvelser**, og sju til kommer i kapittel 4 til 6. De bygger på hverandre, så ta dem i rekkefølge. Skriv dato på alle, og kast ingen. Den aller første tegner du nå, før du har lest noe som helst.`,
    BOKER["kunst-8"].v.ov(1, "før kurset", "10 minutter", `Sett en stol to–tre meter unna. Tegn den så godt du kan, over en hel side. Skriv dato, og skriv én setning om hva som var vanskelig.

    Ikke visk ut noe. Du skal bruke denne tegningen igjen i øvelse 8.`),
    kv("kollwitz_selv", 400),
    `Käthe Kollwitz laget over hundre selvportretter. Dette er fra 1915, året etter at sønnen Peter ble drept i første verdenskrig. Tell omtrent hvor mange streker som må til for å lage ansiktet. Se så på øynene: Hvor er det mørkest, og hvor har hun latt papiret være i fred?`
  ],
  del: [
    { navn: "Tegnekurs: mål, mellomrom og skygge", ferd: ["kh8-frihand"], antall: [2, 1, 1, 1, 1], inn: [
      `Hjernen er rask til å gjette. Den vet at en stol har fire like lange bein, så den vil at du skal tegne fire like lange bein. Men fra der du sitter, er de *ikke* like lange på papiret. De første øvelsene handler om å lure den vanen.`,
      `### Følg kanten med øyet
      En **kontur** er linja rundt en form. Den trenger ikke være like tykk hele veien. Tykk strek får en form til å virke tung eller ligge i skygge. Tynn strek virker lett.`,
      BOKER["kunst-8"].v.ov(2, "uten å se på arket", "10 minutter", `Se på hånda di. La øyet gå langs kanten så sakte som en maur, og la blyanten følge med *uten at du ser ned på arket*. Gjør det tre ganger.

      Tegningene blir rare, og det er meningen. **Se etter:** Finnes det ett sted der strekene er riktigere enn du ville klart ellers? Ofte er det en fold eller en negl. Der så du virkelig.`),
      `### Siktemåling
      1. Strekk armen helt ut, og lukk ett øye.
      2. Hold blyanten loddrett. La tuppen ligge ved øverste kant av det du måler, og sett tommelen ved den nederste.
      3. Behold armen strak, og flytt målet. Hvor mange ganger går det i høyden? I bredden?

      Bøyer du armen, forandrer målet seg, og da må du begynne på nytt.`,
      { f: BOKER["kunst-8"].v.sikte(), t: "Avstanden fra toppen av ryggen til setet går litt over to ganger i høyden.", stor: true },
      { eks: "Stolen fra Fram er 400 mm bred og 800 mm høy sett rett forfra. Du vil tegne den 12 cm høy. Hvor bred blir den, og hvor høyt kommer setet?", los: ["Bredden er halvparten av høyden: 12 : 2 = 6 cm.", "Setet er 430 mm over gulvet. 430 : 800 = 0,54.", "0,54 · 12 cm = 6,5 cm fra bunnen. Setet ligger litt *over* midten. Mange tegner det for lavt."] },
      BOKER["kunst-8"].v.ov(3, "merk av før du tegner", "15 minutter", `Velg en ting som er høyere enn den er bred. Bruk siktemåling, og sett fire små merker på arket: topp, bunn, venstre og høyre. Finn midten, og finn ut hva som ligger der. Først da tegner du.

      **Se etter:** Fikk hele tingen plass på arket? Det er halve gevinsten med å merke av først.`),
      `### Tegn det som ikke er der
      Rommet mellom beina på en stol er også en form. Den kalles en **negativ form**. Hjernen vet hvordan en stol «skal» se ut, men den vet ingenting om hullet mellom to bein. Derfor blir hullet ofte riktigere enn stolen.`,
      { f: BOKER["kunst-8"].v.negstol(), stor: true },
      BOKER["kunst-8"].v.ov(4, "bare hullene", "20 minutter", `Tegn en stol ved å tegne *bare* mellomrommene: under setet, mellom ryggbrettene, trekanten bak beinet. Fyll dem med mørk blyant etter hvert. Tegn ingen strek som hører til stolen.

      **Se etter:** Myser du, skal stolen stå hvit på arket. Er ett bein for tykt, er det hullet ved siden av som er for smalt.`),
      kv("iriser", 520),
      `Ogata Kōrin malte irisene på en brettbar skjerm med bladgull i Japan på 1700-tallet. Vannet er ikke malt. Likevel skjønner du at det er der. Dekk til brua med hånda, og se på de tomme, gylne flatene mellom blomstene. Er de like store?`,
      `### Lyset lager formen
      En sirkel blir til en kule når du viser hvor lyset treffer. **Høylyset** er papiret du lar stå. **Kjerneskyggen** er mørkest på selve kula, litt innenfor kanten. **Slagskyggen** ligger på bordet, og den er mørkest nærmest tingen.`,
      { f: F.bilde("lysogskygge", { navn: true }), stor: true },
      `Med **skravering** lager du grått av streker. Tettere streker gir mørkere tone, og et nytt lag på tvers gir enda mørkere. Lar du strekene følge formen, ser den rundere ut.`,
      { rad: [{ f: F.skravering("parallell", .5), t: "parallell" }, { f: F.skravering("kryss", .7), t: "kryss" }, { f: F.skravering("form", .5), t: "følger formen" }, { f: F.skravering("utgnidd", .5), t: "gnidd ut" }] },
      BOKER["kunst-8"].v.ov(5, "fem toner", "15 minutter", `Tegn fem ruter på rad, 2 × 2 cm. La den første være hvit. Skraver de andre jevnt mørkere til den femte er så mørk som blyanten klarer. Bruk bare streker, ikke gni.

      **Se etter:** Hold arket en meter unna, og mys. Er det like stort hopp mellom alle rutene? Den tredje pleier å bli for lik den fjerde.`),
      { f: F.tegnesteg("kopp", "alle", { tekst: false }), t: "Åpningen og bunnen er ellipser. Bunnen er litt rundere enn åpningen, fordi du ser mer ovenfra på den.", stor: true },
      BOKER["kunst-8"].v.ov(6, "koppen under lampa", "25 minutter", `Sett en kopp på et hvitt ark med én lampe fra siden. Slå av taklyset.
      1. Sikt inn bredde mot høyde.
      2. Tegn ellipsene, og så mellomrommet i hanken.
      3. Mys til du bare ser lyst og mørkt. Legg inn tre toner: papirhvitt, grått og mørkt.

      **Se etter:** Snu tegningen opp ned ved siden av koppen. Er bredden, høyden og skyggen på rett plass, har du sett godt.`),
      `### Mennesker måles i hoder
      En voksen er omtrent 7½ hoder høy, og øynene sitter omtrent midt i hodet, ikke oppe i panna. Tallene er gjennomsnitt til hjelp. Ingen kropp er feil, og det du ser, går foran regelen.`,
      { f: F.kroppmaal({ alder: "voksen", linjer: true, tall: true }), t: "Hodelengden brukt som målestokk", stor: true },
      BOKER["kunst-8"].v.ov(7, "tre minutter hver", "15 minutter", `Be noen sitte på en stol i tre minutter. Tegn hele kroppen, og begynn med vinkelen på ryggen, ikke med ansiktet. Bytt stilling, og gjør det fem ganger. Spør om lov før du viser tegningene til andre.

      **Se etter:** Kan en annen kjenne igjen stillingen? Da er tegningen god nok, selv om den mangler hender.`),
      arbeid(11, "tegningen av stolen", { tid: "to timer", trenger: "skissebok eller A3-ark, blyanter HB, 2B og 4B, viskelær, én lampe.", bytt: "Har du bare én blyant, lager du mørkere toner med flere lag i stedet for å trykke hardere." }),
      { f: BOKER["kunst-8"].v.stolsteg(), stor: true },
      `1. Bruk siktemåling, og tegn en lett kasse som stolen får plass i. Gulvlinjene til beina skal gå innover på skrå.
      2. Merk av setet, ryggstolpene og beina med lette streker. Kontroller med mellomrommene.
      3. Gi alle delene tykkelse. Tegn de fremste delene ferdig først, så ser du hva som skjules.
      4. Bestem hvor lyset kommer fra. Legg én grå tone på alt som vender bort fra det. Mørkest er det under setet. Legg slagskyggen på gulvet, så stolen ikke svever.`,
      BOKER["kunst-8"].v.ov(8, "se igjen", "10 minutter", `Legg tegningen fra øvelse 1 ved siden av arbeid 11. Finn tre steder der du ser forskjell, og skriv dem ned med ord fra kapitlet: siktemåling, negativ form, kjerneskygge, slagskygge.

      Skriv også én ting som er *bedre* i den første. Ofte er strekene friskere.`),
      sjekk("Stoltegningen", "alle fire bein står på det samme gulvet, setet ligger litt over midten av høyden, og en annen kan peke på hvor lampa sto.", "Ser den ut til å velte, er det gulvlinjene: Tegn en strek mellom de to forbeina og en mellom de to bakbeina. De skal gå samme vei. Er alt grått, mangler du hvitt. Løft fram høylyset med viskelæret.", "Tegn stolen fra et sted der ingen ser den til vanlig: nedenfra, eller bakfra med lyset imot. Eller sett et spor av den som bruker den, på setet.")
    ], oppg: [
      { grad: 2, sp: "Hvorfor skal armen være strak når du måler med blyanten?", svar: "Da er avstanden fra øyet til blyanten den samme hver gang. Bøyer du armen, kommer blyanten nærmere, og det samme målet på tingen får en annen lengde på blyanten." },
      { grad: 3, sp: "En dør er 200 cm høy og 80 cm bred. Du vil tegne den 15 cm høy. Hvor bred blir den?", svar: "80 : 200 = 0,4. 0,4 · 15 cm = 6 cm." },
      { grad: 4, sp: "En elev har tegnet en kule som ser flat ut. Den har jevn, grå tone over det hele og ingen skygge på bordet. Gi tre konkrete råd i den rekkefølgen du ville gjort dem.", svar: "For eksempel: 1. Bestem hvor lyset kommer fra, og la papiret være hvitt der det treffer. 2. Gjør tonen mørkere mot den andre siden, med kjerneskyggen litt innenfor kanten. 3. Legg en slagskygge på bordet på motsatt side av lyset, mørkest nærmest kula." },
      { grad: 5, sp: "Viggo sa: «Ikke fotografer den.» Finn én opplysning om stolen som er lettere å oppdage når du tegner, og én som er sikrere å ta vare på med et fotografi.", svar: "Tegning: forhold og avstander, for eksempel at ryggbrettene ikke er like langt fra hverandre, for da må du måle og velge. Fotografi: farger, riper og skrift slik de var akkurat den dagen, fordi kameraet tar med det du ikke la merke til. En undersøkelse trenger ofte begge." }
    ] },

    { navn: "Farge har tre ratt", ferd: ["kh8-farge"], antall: [2, 1, 1, 1, 1], inn: [
      `Claude Monet malte den samme kirken over tretti ganger. Veggen er grå stein. Likevel er det ene bildet nesten blått og det andre gult. Farge er ikke noe tingen *har*. Den blir til i lyset og ved siden av andre farger.

      Dette delkapitlet trenger farge. Leser du i svart-hvitt, må du se på figurene på en skjerm eller på et ark der noen har skrevet det ut i farger.`,
      { f: F.sammenlign("katedral_blaa", "katedral_sol", { tittel: true }), t: "Samme vegg, samme maler, samme år. Hvilken er malt i skygge?", stor: true },
      `### Tone, lyshet, metning
      Alle farger kan beskrives med tre egenskaper.
      1. **Fargetone:** rød, gul, blågrønn.
      2. **Lyshet:** hvor lys eller mørk den er.
      3. **Metning:** hvor ren den er. Lite metning er nær grått.`,
      { f: F.fargetrapp("blå", { slag: "lyshet", n: 7 }), t: "Samme tone, ulik **lyshet**: fra mørkeblå til lyseblå", stor: true },
      { f: F.fargetrapp("oransje", { slag: "metning", n: 7 }), t: "Samme tone, ulik **metning**: fra gråbrun til ren oransje", stor: true },
      `Vil du dempe en farge, blander du inn litt av fargen som står rett overfor i sirkelen. Da blir den roligere uten å bli hvitere. Slike par kalles **komplementærfarger** eller motfarger: gul og fiolett, blå og oransje, rød og grønn. Side om side får de hverandre til å lyse.`,
      { f: F.fargesirkel({ deler: 12, navn: true }), t: "Fargesirkelen for maling. Motfargene står rett overfor hverandre.", stor: true },
      { feil: "«Rødt, grønt og blått blir hvitt, det har jeg lært i naturfag. Så da blander jeg de tre tubene og får hvitt.»", rett: "Det gjelder **lys**, som legges til hverandre på en skjerm. **Maling** tar bort lys. Blander du tre sterke farger, får du mørk brun. Hvitt må du ha fra egen tube." },
      { gjor: `Finn en ting ute som er grønn: et blad, litt mose, en postkasse. Legg den på arket ved siden av deg. Du har bare gult, blått, rødt og hvitt.

      1. Tegn åtte ruter på 3 × 3 cm.
      2. Bland gult og litt blått i rute 1. Sammenlign, og spør i denne rekkefølgen: Er tonen riktig, eller skal den mot gult eller blått? Er den for lys eller for mørk? Er den for sterk?
      3. Endre *én* ting i hver ny rute. Skriv under hva du la til.
      4. Stopp når prøven blir borte mot fargen. Klarer du det ikke på åtte, tar du en rad til.

      **Slik vet du at det virker:** Hold tingen inntil den siste ruta, og mys. Ser du ikke kanten, har du truffet. Se så på alle rutene: Du har laget åtte grønne som ikke finnes på tube. De fleste trenger mer rødt enn de tror, for grønt i naturen er sjelden helt rent.`, navn: "Treff en grønn (30 minutter)" },
      `### Fargen ved siden av
      Den samme grå lappen ser lys ut på svart og mørk ut på hvitt. Derfor hjelper det lite å velge farge fra en prøve i butikken. Ta prøven hjem, og hold den ved siden av det den skal være sammen med.`,
      { sim: "fargekontrast", o: { par: "lys", str: 60, bro: "ja" }, tid: 0, t: "De to firkantene har den samme fargen. Broen mellom dem viser det." },
      { rad: [{ f: F.kunstverk("japansk_lykt", { tittel: true, maks: 260 }) }, { f: F.kunstverk("blaatt_interior", { tittel: true, maks: 260 }) }] },
      `Begge bildene er nesten helt blå. Oda Krohg lar lykta være det eneste varme lyset. Harriet Backer lar vinduet gjøre hele rommet blått og setter inn litt rødt. Dekk til det varme med en finger. Hva skjer med det blå?`,
      { regel: `**Én hovedfarge** på det meste. **Én støttefarge** ved siden av. **Litt av en kontrastfarge** der blikket skal.

      Farger betyr ikke det samme overalt. Hvitt er for eksempel bryllup noen steder og sorg andre steder. Undersøk det før du velger farge til et budskap.`, navn: "En trygg måte å velge på" },
      `### Malingen på stolene
      Hedvig skraper et lite skrått hakk i malingen på nummer 14 med et skalpellblad, slik en konservator gjør. Så ser hun på det i lupe, og Silje holder lampa.`,
      { f: BOKER["kunst-8"].v.lag(), stor: true },
      `Mellom det blå og det grønne ligger det en tynn, mørk stripe. «Smuss», sier Viggo. «Slikt fett og støv som kommer av hender. Hadde noen malt grønt rett etter at det blå var tørt, ville det ikke vært der.»

      Torill har funnet en kvittering i en eske på loftet i Fram: grønn oljemaling, oktober 1958. «Til alle stolene», har noen skrevet med blyant.`,
      { tenk: "Sett disse i rekkefølge for nummer 14: grønn maling, smuss, laget av tre, beina kappet, blå maling. Hvor sikker er du på hver av dem?", svar: "Laget av tre, blå maling, smuss og kapping av bein, grønn maling. Rekkefølgen tre–blått–smuss–grønt er sikker, for lagene ligger oppå hverandre. Beina ble kappet etter det blå og før det grønne, men om det skjedde før eller etter at smusset samlet seg, kan vi ikke vite. Nr. 14 ble altså brukt en tid som blå før oktober 1958." },
      spor([["Smuss mellom blått og grønt.", "Stolen var i bruk mens den var blå.", "Hvor lenge? Uker eller år?"], ["De tretten har grønt rett på treet.", "De ble malt kort tid etter at de var laget.", "Hvorfor ble alle grønne?"], ["Grønnfargen er fra oktober 1958.", "Nr. 14 fantes før det.", "Var den i huset hele tiden?"]], "Arbeidsboka, 16. november"),
      `«Da er den ikke den siste», sier Bashir. «Den er i hvert fall ikke laget *etter* oktober.» Matheo tenker på bestefaren sin og sier ingenting.`,
      arbeid(12, "samme motiv, tre fargevalg", { tid: "to timer", trenger: "tre ark på 15 × 20 cm, vannfarge eller gouache, pensler, vannglass, klut, tre enkle ting fra kjøkkenet, én lampe.", bytt: "Fargeblyanter virker også, hvis du legger flere lag. Med mobil eller nettbrett kan du male i et tegneprogram." }),
      { rad: [{ f: F.fargemotiv("stilleben", ["mørkeblå", "blå", "lyseblå", "lysegrå", "hvit"]), t: "én farge, ulik lyshet" }, { f: F.fargemotiv("stilleben", "komplementær"), t: "to motfarger" }], t: "Den tredje maler du i tre nabofarger, for eksempel gul, gulgrønn og grønn." },
      `1. Sett opp tre ting med litt overlapp. Tegn omrisset én gang, og overfør det til tre ark mot et vindu.
      2. Bland fargene på en tallerken før du begynner. Lag minst fire trinn mellom lys og mørk.
      3. Mal det *første* bildet i én farge. Bruk vann eller hvitt til det lyse.
      4. Mal det *andre* i tre nabofarger, og det *tredje* i to motfarger. La den ene motfargen få mest plass.
      5. Heng dem ved siden av hverandre. Skriv ett ord under hver om stemningen, og spør to andre om de ville valgt det samme ordet.`,
      sjekk("De tre bildene", "motivet fortsatt er tydelig når du tar et bilde av arket og gjør det grått.", "Forsvinner formene i grått, har du for lik lyshet. Gjør bakgrunnen mørkere bak det lyseste. Er malingen blitt gjørme, har du blandet begge motfargene i alt: Vask penselen, og legg en ren farge på toppen når det er tørt.", "Mal det fjerde med fargene fra et rom du er glad i. Skriv ned hvor du fant dem.")
    ], oppg: [
      { grad: 1, sp: "Beskriv fargen på genseren din med tre ord: tone, lyshet og metning.", svar: "For eksempel: blå, mørk, lite mettet. Svaret er godt når en annen kan peke ut riktig genser blant flere blå." },
      { grad: 3, sp: "Du skal dempe en for sterk oransje. Hvilken farge blander du inn litt av, og hvorfor ikke hvitt?", svar: "Litt blå, som er motfargen. Da går metningen ned. Hvitt ville gjort den lysere, altså endret lysheten." },
      { grad: 4, sp: "To plakater har den samme teksten. Den ene har rød skrift på grønn bunn, den andre mørkeblå skrift på lysegul. Hvilken er lettest å lese? Bruk ordene tone og lyshet, og tenk også på dem som ikke skiller godt mellom rødt og grønt.", svar: "Mørkeblått på lysegult. Der er forskjellen i lyshet stor. Rødt og grønt er langt fra hverandre i tone, men kan være nesten like lyse, og da flimrer kanten. For den som ikke skiller godt mellom rødt og grønt, kan teksten nesten forsvinne." },
      { grad: 5, sp: "«Smuss mellom to malingslag beviser at stolen var gammel da den ble malt.» Vurder påstanden.", svar: "Den går for langt. Smusset viser at det gikk tid med bruk mellom de to lagene, men ikke hvor lenge. I et fjøs eller på et verksted kan det samle seg på uker, i et rent rom på år. For å si noe om alder trenger vi en dato fra et annet sted." }
    ] },

    { navn: "Hvor blikket går", ferd: ["kh8-komposisjon"], antall: [1, 1, 1, 1, 1], inn: [
      `Se på bildet under i fem sekunder. Lukk boka, og pek i lufta på det du så først, så det neste. Mange begynner ved månen og går ned til de to mennene, eller omvendt. Så følger de greinene tilbake. Det er ikke tilfeldig. Hvordan delene er ordnet til en helhet, heter **komposisjon**.`,
      kv("maanen", 480),
      `Caspar David Friedrich malte ofte folk bakfra. Da står vi der sammen med dem og ser på det samme. Treet rammer inn månen, og de mørke formene samler seg rundt det ene lyse punktet.`,
      `### Seks grep`,
      { rad: [{ f: F.komposisjon("tredel", "fyr", { linjer: true }), t: "**Tredeling:** det viktige ligger nær en linje eller et kryss." }, { f: F.komposisjon("symmetri", "tre", { linjer: true }), t: "**Symmetri:** likt på begge sider. Rolig og høytidelig." }] },
      { rad: [{ f: F.komposisjon("diagonal", "person", { linjer: true }), t: "**Diagonal:** skrå linjer gir fart og uro." }, { f: F.komposisjon("ramme", "båt", { linjer: true }), t: "**Ramme:** noe nært holder rundt noe fjernt." }] },
      { rad: [{ f: F.komposisjon("tomrom", "person"), t: "**Tomrom:** luft gir stillhet eller ensomhet." }, { f: F.komposisjon("linjer", "person", { linjer: true }), t: "**Linjer:** en vei eller et gjerde peker for deg." }], t: "Dette er hjelpemidler, ikke lover. Et motiv midt på kan være helt riktig." },
      `Et bilde uten symmetri kan likevel være i **balanse**. En liten, mørk form kan veie opp en stor, lys flate, omtrent som en stein mot en pute. Prøv å dekke til den lille formen. Tipper bildet?`,
      { rad: [{ f: F.kunstverk("stetind", { tittel: true, maks: 250 }) }, { f: F.kunstverk("torvmyr", { tittel: true, maks: 260 }) }] },
      `Peder Balke satte Stetind midt i bildet i 1864. Toppen er mørk, foten er borte i tåka, og alt er nesten uten farge. Kitty Kielland gjorde det motsatte i 1882. Hun valgte den flate myra på Jæren, der ingenting stikker seg ut, og bygde bildet av vannrette bånd og hauger som blir mindre innover. Hvor er tyngden i hvert av dem?`,
      `### Fra kanten av arket og innover
      Et bilde er flatt. Likevel kan du gå langt inn i det. Gustave Caillebotte malte en regnværsdag i Paris i 1877. Gatene der var nesten nye. Maleriet er nesten tre meter bredt, så menneskene foran er omtrent i naturlig størrelse.`,
      kv("paris_regn", 480),
      { tab: [["Grep som gir dybde", "Finn det i bildet"], ["størrelse", "paret foran og mannen midt i gata"], ["overlapping", "paraplyen dekker huset bak"], ["linjer som møtes", "gesimsene på huset i midten"], ["mindre detaljer", "brosteinene langt borte"], ["blekere farger", "husene innerst i gata"]], t: "Fem grep som virker i tegning, maleri og fotografi" },
      `Lyktestolpen deler bildet i to. Til venstre er det tomt og langt, til høyre er det tett og nært. Dekk til stolpen med en blyant. Hva skjer med de to delene?

      Mange bilder har tre lag: **forgrunn**, **mellomgrunn** og **bakgrunn**. Mangler ett av dem, blir bildet flatere. Det kan være et valg. Plakaten til Toulouse-Lautrec i neste kapittel har nesten ingen bakgrunn, og derfor ser du bare henne.`,
      { gjor: `Riv tre ark: et mørkt, et mellomgrått og et lyst. Avispapir, gråpapir og hvitt papir virker. Lag et landskap eller en gate av dem uten å tegne. Det mørkeste skal være nærmest og ha størst former. Det lyseste ligger lengst bak. Lim når du har prøvd minst tre plasseringer.

      Bytt så om på det mørke og det lyse på et nytt ark. Nå er det lyst foran og mørkt bak.

      **Slik vet du at det virker:** En annen kan si hva som er nærmest i begge bildene. Snakk om hvilket av dem som ligner kveld, tåke eller sterkt lys.`, navn: "Tre lag av revet papir (30 minutter)" },
      { eks: "Undersøk et bilde i fire trinn. Her med Pikene på broen av Edvard Munch (bildet står under).", los: ["**Mys.** Hvilke tre store former ser du? Den mørke trekronen, det lyse huset, og jentene som én samlet form.", "**Kontrasten.** Hvor er den sterkest? Ved de lyse kjolene mot det mørke, og ved huset.", "**Linjene.** Rekkverket går skrått innover og drar blikket med seg.", "**Flytt.** Hva om jentene sto midt på? Da ville rekkverket ikke ført noe sted, og roen ville tatt over."] },
      kv("pikene_broen", 400),
      `### Utsnittet bestemmer historien
      Det du klipper bort, er like viktig som det du tar med. Legg hånda over høyre del av bildet over. Så over venstre. Du har to nye bilder, og de forteller ikke det samme.`,
      arbeid(13, "ett sted, fire bilder", { tid: "to timer", trenger: "et stykke stiv papp med hull på 4 × 6 cm, skissebok, blyant, ett A4-ark, tusj, vannfarge eller klippet papir.", bytt: "Bruk to pappvinkler i stedet for et hull, så kan du gjøre utsnittet smalt eller bredt." }),
      `1. Velg et sted du går forbi hver dag: et busskur, en trapp, kjøkkenbenken.
      2. Hold vinduet foran øyet. Finn ett utsnitt for hvert av fire grep: symmetri, diagonal, ramme og tomrom.
      3. Tegn hvert utsnitt i 4 × 6 cm. Bare tre toner: hvitt, grått og svart. Fem minutter på hver.
      4. Vis dem til noen, uten å si hva du har tenkt. Hvilket stopper de ved?
      5. Tegn det valgte i fire ganger lengden, altså 16 × 24 cm, og gjør det ferdig med ett materiale. 4 · 4 = 16 og 6 · 4 = 24, så formen er den samme.`,
      sjekk("Serien", "en annen kan si hvilket grep du brukte i hver rute, bare ved å se.", "Er alle fire like, har du stått på det samme stedet. Flytt kroppen, ikke bare vinduet: ned på kne, helt inntil, rundt hjørnet. Blir den store tegningen kjedelig, har du trolig fylt tomrommet. Mal over noe av det.", "La alle fire bli med i det ferdige verket, som ruter i en tegneserie uten ord."),
      `Silje velger en stol i gangen for femte gang denne høsten. Hun får spørsmål om hun ikke er lei. «Jo», sier hun. «Men nå vet jeg hvor lyset kommer.»`
    ], oppg: [
      { grad: 2, sp: "Et bilde av en syklist skal vise fart. Skal vegen gå vannrett, eller på skrå? Og skal det være mest luft foran eller bak syklisten?", svar: "På skrå, for skrå linjer gir fart. Vanligvis er det mest luft foran, så syklisten har noe å sykle inn i. Legger du lufta bak, kan det se ut som syklisten er på vei ut av bildet, og det kan også være et poeng." },
      { grad: 3, sp: "Et utsnitt er 4 × 6 cm. Du vil ha en ferdig tegning som er 30 cm bred og har samme form (6 cm er bredden). Hvor høy blir den?", svar: "30 : 6 = 5 ganger så stor. 5 · 4 cm = 20 cm." },
      { grad: 4, sp: "Lag to skisser av det samme rommet: én som får det til å virke trangt, og én som får det til å virke stort. Skriv hvilke grep du brukte.", svar: "Trangt: nært utsnitt, ting som er kuttet av kanten, lite tomrom, mørke flater. Stort: liten person, mye gulv eller tak, linjer som går langt inn, lyse flater. Skissene er vellykkede når en annen kan si hvilken som er hvilken." },
      { grad: 5, sp: "En avis beskjærer et fotografi av en demonstrasjon så bare én person med knyttet neve er igjen. Bildet er ikke endret på noen annen måte. Er det greit? Diskuter.", svar: "Et godt svar ser at utsnitt kan endre budskapet uten å lyve om enkeltdeler. Beskjæringen kan gjøre det tydelig hva saken handler om, men kan også få en fredelig demonstrasjon til å virke truende. Spør: Hva ville leseren trodd annerledes med hele bildet? Er svaret «mye», burde avisa vise mer eller skrive hva som er utenfor." }
    ] },

    { navn: "Skrive med lys", ferd: ["kh8-foto"], antall: [1, 1, 1, 1, 1], inn: [
      `Ordet fotografi betyr «å skrive med lys». Julia Margaret Cameron tok dette bildet i 1867. Det er ikke helt skarpt, og noen kritikere mente at det var en feil. Hun mente noe annet.`,
      kv("cameron", 360),
      `Se etter hvor lyset kommer fra. Halve ansiktet er borte i mørket. Bruk hånda, og dekk til den lyse siden. Hva er igjen?`,
      `### Tre måter å styre lyset på
      Sammen heter de **eksponeringen**.
      1. **Blender:** hvor stor åpningen er. f/2 er stor åpning, f/16 er liten.
      2. **Lukkertid:** hvor lenge lyset slipper inn. 1/1000 er kort, 1/15 er langt.
      3. **ISO:** hvor følsomt kameraet er.`,
      { rad: [{ f: F.foto({ blender: 2, tid: 1, iso: 1 }), t: "**f/4:** bakgrunnen er uskarp" }, { f: F.foto({ blender: 6, tid: 3, iso: 3 }), t: "**f/16:** nesten alt er skarpt" }], t: "Blenderen styrer også **dybdeskarpheten**: hvor mye som er skarpt innover i bildet." },
      { rad: [{ f: F.foto({ blender: 2, tid: 1, iso: 1 }), t: "**1/1000 sekund:** farten står stille" }, { f: F.foto({ blender: 6, tid: 7, iso: 1 }), t: "**1/15 sekund:** farten blir en stripe, og det kommer inn mer lys" }], t: "Er tiden lengre enn omtrent 1/60, kan din egen skjelving gjøre alt uskarpt. Støtt kameraet mot noe." },
      `### Alt er byttehandel
      Hvert trinn dobler eller halverer lyset:

      f/2 – 2,8 – 4 – 5,6 – 8 – 11 – 16

      ISO 100 – 200 – 400 – 800 – 1600

      Åpner du blenderen ett trinn, må tiden bli halvparten så lang hvis bildet skal bli like lyst. Høy ISO redder bilder i mørket, men gir korn, som kalles **støy**.`,
      { eks: "Bildet blir passe lyst med f/8, 1/60 sekund og ISO 100. Men hunden er uskarp. Du vil ha 1/250. Hva kan du gjøre?", los: ["Fra 1/60 til 1/125 til 1/250 er to trinn mindre lys.", "Du må hente to trinn et annet sted.", "Åpne blenderen to trinn: f/8 til 5,6 til f/4. Bakgrunnen blir mer uskarp.", "Eller øk ISO to trinn: 100 til 200 til 400. Da får du litt mer støy, men beholder skarpheten bak."] },
      `Mobilen velger alt dette selv. Du kan likevel styre: Rør ved motivet for å sette fokus, og dra lysstyrken opp eller ned. Mange har også et eget valg der du setter tid og ISO selv.`,
      `### Hvor du står
      Nedenfra virker folk mektige, ovenfra mindre. Lewis Hine holdt kameraet i høyde med barnet da han fotograferte jenta på spinneriet i 1908. Han fotograferte barn i fabrikker og gruver i USA, og bildene ble brukt i kampen for lover mot barnearbeid.`,
      kv("hine", 440),
      `Linjene i maskinen løper bakover, og hun blir enda mindre. Hva ville skjedd med bildet hvis han hadde stått på en krakk?`,
      { regel: `**Spør før du tar bildet, og spør igjen før du deler det.** Et ja til å bli fotografert er ikke et ja til å havne på nettet. Den som er med, kan ombestemme seg.

      Del aldri nakenbilder av noen, heller ikke bilder andre har sendt deg. Har det skjedd noe slikt, er det ikke din skyld, og du kan ringe Alarmtelefonen for barn og unge på **116 111**, hele døgnet.`, navn: "Folk på bilder" },
      kv("buerbreen", 270),
      `Knud Knudsen fotograferte Buerbreen i 1870. Han reiste med tungt kamera og glassplater og solgte mange av bildene til turister. Breen er mye mindre i dag. Et fotografi kan altså bli bevis på noe fotografen ikke tenkte på.`,
      `### Bildet i esken
      Den siste mandagen i november kommer Torill med esken fra loftet. Nederst ligger et fotografi med tagget kant.`,
      { f: BOKER["kunst-8"].v.foto53(), stor: true },
      { f: BOKER["kunst-8"].v.bakside(), t: "Baksiden" },
      `«Posen!» roper Matheo. Den henger på siden av stolen, akkurat der hullet er. Noen har satt en pinne i det.

      Bashir måler på bildet. Høyden på setet er litt over halve høyden på stolen, som på nummer 14. «Den er i hvert fall av samme slag», sier han. «Fem år før regningen.»

      «Eller så er det en helt annen stol», sier Hedvig. «Vi ser ikke fargen. Vi ser ikke merket. Vi ser at det *fantes* en slik stol i 1953.»`,
      spor([["En stol med pose på siden, 7. november 1953.", "Hullet var til en knagg.", "Er det nr. 14?"], ["Regningen er fra 1958 og sier «etter modell».", "Aasen kan ha brukt en slik stol som modell.", "Hvem laget modellen?"], ["Bildet er i gråtoner.", "Vi kan ikke se om stolen er blå.", "Finnes det flere bilder?"]], "Arbeidsboka, slutten av november"),
      { tenk: "Arne Vik ble født i 1941. Regn ut hvor gammel han var da bildet ble tatt. Hva betyr det for forklaringen til bestefaren?", svar: "1953 − 1941 = 12, så han var 12 år, eller 11 hvis han ikke hadde hatt bursdag ennå. Er stolen på bildet nummer 14, kan Arne Vik neppe ha laget den, og han begynte ikke som lærling før i 1957. Men først må klassen vise at det er den samme stolen." },
      arbeid(14, "én ting, seks bilder", { tid: "halvannen time", trenger: "mobil eller kamera, en ting med tydelig overflate (en sko, en gulrot, et verktøy), et vindu eller én lampe, et hvitt og et mørkt ark.", bytt: "Uten kamera kan du tegne de seks bildene i små ruter med tre toner.", trygt: "En lampe med vanlig pære blir varm. Hold den unna papir og stoff." }),
      { rad: [{ f: F.kroppsform("kule", { lys: "foran" }), t: "lys forfra" }, { f: F.kroppsform("kule", { lys: "venstre" }), t: "fra siden" }, { f: F.kroppsform("kule", { lys: "bak" }), t: "bakfra" }, { f: F.kroppsform("kule", { lys: "over" }), t: "ovenfra" }], t: "De fire første bildene" },
      `1. Ta fire bilder fra det samme stedet, med lys forfra, fra siden, bakfra og ovenfra. Flytt lampa, ikke kameraet.
      2. Velg det lyset som passer best til tingen. Ta to bilder til: ett nedenfra og ett så nært at tingen nesten ikke kan kjennes igjen.
      3. Legg de seks ved siden av hverandre. Velg tre, og sett dem i en rekkefølge.
      4. Gi serien en tittel som sier noe bildene ikke viser.
      5. Skriv under: navnet ditt, dato, og hvilket lys du brukte.`,
      sjekk("Serien", "formen og overflaten er tydeligst i bildet med sidelys, og en annen kan si hva de tre valgte bildene har til felles.", "Er alt flatt, er lyset forfra. Er det hvite ødelagt og uten detaljer, drar du lysstyrken ned før du tar bildet. Er bildet kornete, trenger du mer lys, ikke mer redigering.", "Fotografer den samme tingen hver dag i en uke, på samme klokkeslett. Bytt bare det som er rundt den.")
    ], oppg: [
      { grad: 1, sp: "Du vil ha en skarp blomst og en helt uskarp bakgrunn. Velger du f/2 eller f/16?", svar: "f/2, altså stor åpning." },
      { grad: 3, sp: "Et bilde er riktig med f/4 og 1/250 ved ISO 100. Du går til f/8. Hvilken lukkertid trenger du nå, med samme ISO?", svar: "Fra f/4 til f/5,6 til f/8 er to trinn mindre lys. Tiden må bli fire ganger så lang: 1/250 til 1/125 til 1/60 sekund." },
      { grad: 4, sp: "Lyset i en gymsal er svakt, og du skal fotografere en håndballkamp. Hvilke av de tre innstillingene bestemmer du først, og hva må du ofre?", svar: "Lukkertiden først, for eksempel 1/500, ellers blir spillerne striper. Så åpner du blenderen mest mulig. Er det fortsatt for mørkt, øker du ISO. Du ofrer dybdeskarphet, så det er lettere å bomme på fokus, og du får støy." },
      { grad: 5, sp: "Bruk fotografiet fra 1953, og lag en liste med tre påstander: én som bildet beviser, én som det gjør sannsynlig, og én som det ikke kan si noe om.", svar: "Beviser (hvis datoen på baksiden er riktig): Det fantes en stol av denne typen med hull og pose i Fram i 1953. Sannsynlig: Hullet i de andre stolene er kopiert fra en slik stol. Kan ikke si noe om: hvilken farge den hadde, eller hvem som laget den. Husk at også teksten på baksiden er skrevet av et menneske som kan ta feil." }
    ] }
  ],
  sam: ["Tegn det du ser, ikke det du vet. Mål med strak arm.", "Mellomrommene er former. De røper feil du ellers overser.", "Høylys, kjerneskygge og slagskygge gjør en flate til en form.", "Farge har tone, lyshet og metning. Er bildet tydelig i grått, har du nok forskjell i lyshet.", "Komposisjon er å bestemme hvor blikket går. Utsnittet bestemmer hva historien handler om.", "Blender, lukkertid og ISO bytter lys med hverandre. Spør før du tar og deler bilder av folk."] }
]);
}
