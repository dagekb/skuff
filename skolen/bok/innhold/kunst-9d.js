/* Kunst og håndverk 9, kapittel 4: bilder som virker, første halvdel (4A–4C). Resten av kapitlet ligger i kunst-9e.js */
{
const { S, ROD, BLA, GRONN, GUL, GRA, PAPIR, STAL, TRE, MORK, KROPP, P, C, E, R, G, TX, strek, pil, mm, fig, inn, seri, klipp, ting, rekke, verksted, etter, verk, steg, skisse, logg } = BOKER["kunst-9"].v;

/* ---------- Figurer ---------- */
const mutter = (x, y, k = 1) => G(x, y, k, P("M-22 0L-11 -19H11L22 0L11 19H-11Z", "#b9c0c5", 2.2) + C(0, 0, 9, "#fff", 2) + C(-4, -3, 0, S, 0));
const story = () => fig(640, 372, [["1 Total: Mutteren står alene.", "3 s"], ["2 Nær: Den ser hullet.", "2 s"], ["3 Halvnær: Den er for stor.", "3 s"], ["4 Total: Den blir en krage.", "2 s"]].map(([t, s], i) => { const x = 6 + (i % 2) * 318, y = 4 + Math.floor(i / 2) * 186; return R(x, y, 306, 148, "#fbfaf4", 2, 2.4) + klipp(`<rect x="${x}" y="${y}" width="306" height="148"/>`, G(x, y, 1, [strek("M0 118H306", S, 2.4) + mutter(52, 98, .9) + G(232, 72, .74, ting(3)), R(0, 0, 306, 148, "#eceae0", 0, 0) + mutter(96, 78, 2.6) + pil(170, 74, 226, 74, GRA) + R(236, -20, 120, 190, STAL, 0, 2.4), strek("M0 118H306", S, 2.4) + R(150, 8, 130, 118, STAL, 9, 2.4) + C(215, 68, 28, "#fff", 2.4) + mutter(196, 68, 1.7) + strek("M150 44l-14 -10M146 68h-18M150 92l-14 10", ROD, 3), strek("M0 118H306", S, 2.4) + G(152, 72, .86, ting(3)) + mutter(152, 72, .9)][i])) + TX(x + 2, y + 172, t, { s: 17, a: "start" }) + TX(x + 304, y + 172, s, { s: 17, a: "end", f: BLA, v: 700 }); }).join(""), "Et storyboard i fire ruter om en mutter og stålplata med hull. Først står mutteren alene, så ser den hullet, så er den for stor til å komme gjennom, og til slutt sitter den midt i hullet. Rutene varer 3, 2, 3 og 2 sekunder.");
const takt = () => fig(620, 176, [["jevn fart", i => i * 10], ["starter tregt, slutter tregt", i => 90 * (.5 - .5 * Math.cos(Math.PI * i / 9))]].map(([t, f], r) => G(10, 24 + r * 78, 1, strek("M0 24H590", GRA, 1.6) + seri(10, i => C(16 + f(i) * 6.1, 12, 11, i === 0 || i === 9 ? "#c67a4a" : "#f0d7c2", 1.8)) + TX(0, 48, t, { s: 17, a: "start" }))).join(""), "To rader med ti stillinger av en ball. I den første er avstanden lik hele veien. I den andre ligger stillingene tett i begge ender og langt fra hverandre på midten.");
const akse180 = () => fig(620, 276, strek("M40 110H580", ROD, 2.4, 'stroke-dasharray="9 6"') + [[230, "A", 1], [390, "B", -1]].map(([x, b, r]) => C(x, 110, 25, "#e8dcc4") + P(`M${x + r * 22} 100l${r * 15} 10l${-r * 15} 10Z`, "#e8dcc4", 2) + TX(x, 117, b, { s: 20, v: 700 })).join("") + [[190, 218, -60, GRONN], [310, 226, -90, GRONN], [430, 218, -120, GRONN], [310, 14, 90, ROD]].map(([x, y, v, f]) => G(x, y, 1, R(-17, -11, 26, 22, f, 3, 2) + P("M9 -6l12 -7v26l-12 -7Z", f, 2), v)).join("") + TX(310, 268, "hold deg på denne siden", { s: 18 }) + TX(340, 22, "herfra ser det ut som om\nde bytter plass", { s: 17, a: "start", f: ROD }), "To personer sett ovenfra som ser på hverandre, med en linje mellom. Tre kameraer står på samme side av linja. Ett står på den andre siden og er merket rødt.");
// Tre beskjæringer av det samme
const scene = () => R(0, 0, 420, 210, "#e9edf0", 0, 0) + R(0, 160, 420, 50, "#cfc8ba", 0, 0) + strek("M0 160H420", S, 1.6) + R(30, 122, 110, 10, TRE, 2) + R(38, 132, 8, 38, TRE, 0) + R(124, 132, 8, 38, TRE, 0) + G(74, 122, 1, C(0, -46, 11, "#6b7a84", 0) + P("M-12 -34q12 -7 24 0l2 36h14l2 38h-10l-3 -26h-29Z", "#6b7a84", 0) + P("M10 -24l14 14", "none", 6, "#6b7a84") + R(20, -18, 9, 14, MORK, 2, 0)) + [[250, 1], [296, 0], [344, 1]].map(([x, o]) => G(x, 176, 1, KROPP(98 + o * 8, o ? "#a8674a" : "#58758a")) + (o ? strek(`M${x} 100l${o * 14} -30`, "#a8674a", 7) : "")).join("") + G(262, 30, 1, seri(6, i => P(`M${i * 22} 0h16l-8 16Z`, ["#c67a4a", "#d9a02e", "#5f7d5b"][i % 3], 1.4)) + strek("M-6 0H136", S, 1.6));
const beskjaer = () => { const u = (x, y, b, h, t) => `<svg x="${x}" y="${y}" width="${b}" height="${h}" viewBox="${t}">${scene()}</svg>` + R(x, y, b, h, "none", 0, 2.4); return fig(640, 420, u(130, 4, 380, 190, "0 0 420 210") + TX(320, 220, "hele bildet", { s: 18 }) + u(4, 244, 200, 140, "10 40 150 105") + u(220, 244, 200, 140, "215 30 180 126") + u(436, 244, 200, 140, "30 20 330 231") + TX(104, 410, "A", { s: 20, v: 700 }) + TX(320, 410, "B", { s: 20, v: 700 }) + TX(536, 410, "C", { s: 20, v: 700 }), "Et bilde av en person på en benk med telefon til venstre, og tre som danser under vimpler til høyre. Under er tre utsnitt: A viser bare personen på benken, B bare de tre som danser, og C nesten alt."); };
const annonse = () => fig(640, 380, klipp('<rect width="270" height="370" rx="8"/>', R(0, 0, 270, 370, "#20364a", 0, 0) + E(135, 250, 150, 60, "#35587a", 0) + R(97, 116, 76, 150, "#e8b04a", 14, 2.4) + R(108, 96, 54, 24, "#f4ead2", 6, 2.4) + TX(135, 200, "KLAR", { s: 24, v: 800, f: "#20364a" }) + strek("M80 90l-20 -20M190 90l20 -20M135 78v-26", "#f4ead2", 5) + TX(135, 42, "DU ER NESTEN DER", { s: 23, v: 800, f: "#fff" }) + TX(135, 316, "9 av 10 merker forskjell*", { s: 18, f: "#fff" }) + TX(135, 344, "Bare denne uka", { s: 20, f: "#e8b04a", v: 800 }) + TX(135, 363, "*10 spurte", { s: 9, f: "#9fb3c4" }))
  + [[34, "1", "Hva mangler du? Teksten lager uroen selv."], [112, "2", "Varen lyser. Alt rundt er mørkt."], [262, "3", "Ni av ti hvem? Les det som er minst."], [330, "4", "Hastverk. Du skal ikke rekke å tenke."]].map(([y, n, t], i) => C(300, y, 15, ROD, 0) + TX(300, y + 6, n, { s: 18, f: "#fff", v: 700 }) + TX(326, y - 4, t.split(/(?<=[.?]) /).join("\n"), { s: 18, a: "start", v: 500 })).join(""), "En oppdiktet annonse for en drikk som heter Klar. Den lover at du er nesten der, at ni av ti merker forskjell, og at tilbudet gjelder bare denne uka. I liten skrift står det at ti ble spurt. Fire virkemidler er merket med tall.");
const personlig = () => fig(620, 178, [["merker", "bevegelse, lyd,\ntrykk, lys", STAL], ["bestemmer", "regler:\nhvis … så …", "#efe0b8"], ["svarer", "lys, lyd, bilde,\nbevegelse", "#d9e3d5"]].map(([a, b, f], i) => R(6 + i * 212, 10, 180, 126, f, 10) + TX(96 + i * 212, 46, a, { s: 22, v: 700 }) + TX(96 + i * 212, 80, b, { s: 17, v: 500 }) + (i < 2 ? pil(190 + i * 212, 73, 214 + i * 212, 73) : "")).join("") + strek("M530 142V164H96V146", GRA, 2.4, 'stroke-dasharray="7 5"') + pil(96, 156, 96, 140, GRA), "Tre bokser etter hverandre: noe som merker, noe som bestemmer, og noe som svarer. En stiplet pil går fra svaret tilbake til den som merker.");

// Tallene fra en lyssensor med grenseverdi
const grense = () => { const v = [620, 610, 628, 600, 615, 420, 180, 140, 150, 145, 390, 605, 618, 610, 330, 460, 612, 622], X = i => 74 + i * 31, Y = t => 176 - t * .25; return fig(640, 236, strek("M60 10V176H620", S, 2.4) + [[5.35, 10.0], [13.62, 14.45]].map(([a, b]) => R(X(a), 10, X(b) - X(a), 166, "#f1dc9a", 0, 0)).join("") + strek(`M60 ${Y(380)}H620`, ROD, 2.6, 'stroke-dasharray="9 6"') + strek("M" + v.map((t, i) => `${X(i)} ${rd(Y(t))}`).join("L"), BLA, 4) + TX(52, Y(380) + 6, "380", { s: 17, a: "end", f: ROD, v: 700 }) + TX(52, Y(620) + 6, "620", { s: 17, a: "end" }) + TX(52, 182, "0", { s: 17, a: "end" }) + TX(X(7.7), 200, "lampa på", { s: 18, v: 700 }) + TX(X(14.05), 200, "på", { s: 18, v: 700 }) + TX(340, 228, "tid", { s: 18 }), "Linjediagram over tallene fra en lyssensor. Linja ligger rundt 620, faller til 140 en stund, går opp igjen og har så en kort dump. En stiplet grense står på 380, og lampa er på når linja er under."); };

BOKER["kunst-9"].mer.push(() => [
{ navn: "Bilder som virker", laer: ["å planlegge og lage en kort film med utsnitt, vinkel, klipp og lyd", "å lage kunst som svarer på det publikum gjør", "å skille det du ser fra det du tror, og avsløre virkemidler i reklame", "å bruke collage, frottage og tilfeldighet til å få ideer du ikke visste at du hadde", "å bruke og avsløre bilder laget med kunstig intelligens"],
  inn: [
    `I uke 14 har Straumhamn Avis en hel side: *Byens hemmelige kunstner*. Journalisten har fotografert alle ni i kveldslys og spurt en gallerist i nabobyen, som synes de er «modne, nesten sørgmodige».

    Klassen klipper ut siden og henger den ved registeret. Den er godt skrevet. Den gir tingene det de har manglet: en forklaring.

    «Da er saken klar», sier Tarek. «Kunst.»

    Rønnaug lar den henge en uke før hun sier noe.`,
    { rad: [{ f: rekke(8, 9, 1), t: "" }, { f: fig(300, 206, R(4, 4, 292, 198, "#fbfaf4", 2, 2) + TX(150, 40, "STRAUMHAMN AVIS", { s: 22, v: 800 }) + strek("M20 52H280", S, 2) + TX(20, 84, "Byens hemmelige", { s: 24, v: 700, a: "start" }) + TX(20, 112, "kunstner", { s: 24, v: 700, a: "start" }) + seri(5, i => strek(`M20 ${134 + i * 13}H${168 - (i === 4 ? 60 : 0)}`, GRA, 3)) + R(184, 94, 98, 96, "#4a5560", 0, 0) + G(233, 142, .52, ting(1)), "En avisside med overskriften Byens hemmelige kunstner og et bilde av ting nummer 1."), t: "" }] }
  ],
  del: [
    { navn: "Film og animasjon", ferd: ["kh9-film"], antall: [1, 1, 1, 1, 2], inn: [
      `Kåre foreslår et viltkamera. «Heng det opp ved bakeriet, så har vi vedkommende på film i løpet av en uke.»

      Klassen diskuterer det en hel time. Så sier de nei. Et skjult kamera på et fortau filmer alle som går der: naboer, elever, folk på vei til legen. Ingen av dem har sagt ja. Personvern gjelder også når du er nysgjerrig.

      De bestemmer seg for å lage en film om tingene i stedet. Ingen folk, ingen ansikter.`,
      `### Tolv bilder av en hest
      Film er stillbilder som skifter så fort at vi ser bevegelse. Vanlig film viser **24 bilder i sekundet**. Før det fantes film, satte Eadweard Muybridge opp en rekke kameraer ved siden av hverandre og fanget steg øyet er for tregt til å se.`,
      verk("muybridge", "Gå fra rute til rute. Hvor mange hover er på bakken? Tallene langs bakken viser hvor langt hesten er kommet.", 500),
      `### Utsnittet sier hva som er viktig
      - **Ultratotal:** Hvor i verden er vi? Folk er små prikker i landskapet.
      - **Total:** Hvor er vi? Hele kroppen er med.
      - **Halvtotal:** Hvem er her sammen? Fra knærne og opp.
      - **Halvnær:** Hvem er det, og hva gjør de? Fra livet og opp.
      - **Nær:** Hva føler de?
      - **Ultranær:** Denne ene detaljen må du ikke gå glipp av.

      Begynn gjerne vidt, og gå nærmere når det betyr noe. Er alt nærbilder, er ingenting nært.`,
      { rad: [{ f: F.kameravinkel("frosk", { navn: true }), t: "Lavt kamera: stor, sterk, truende" }, { f: F.kameravinkel("normal", { navn: true }), t: "Øyehøyde: som deg" }, { f: F.kameravinkel("fugl", { navn: true }), t: "Høyt kamera: liten, alene" }] },
      `### Når kameraet flytter seg
      Et kamera som står stille, er et valg. Beveger det seg, må det være av en grunn.

      - **Panorering:** Kameraet står på samme sted og svinger sidelengs. Bruk det når noe er langt, eller når noen skal oppdages.
      - **Tilting:** Det samme, opp eller ned. Fra skoene og opp til ansiktet er en hel presentasjon.
      - **Kjøring:** Hele kameraet flytter seg, ved siden av eller etter noen. Da er *du* med på turen.

      Hold bildet i ro i to sekunder før og etter hver bevegelse, ellers kan det ikke klippes. Tenk også over **synsvinkelen**: Hvem ser vi dette gjennom? Viser du først et ansikt og så det personen ser på, låner publikum øynene deres.`,
      `### Klippet lager mening
      Et ansikt og så en tallerken suppe: Hun er sulten. Det samme ansiktet og så en tom stol: Hun savner noen. Det er *du* som finner på sammenhengen. Filmen ga deg bare to bilder.

      Snakker to personer sammen, holder du kameraet på samme side av linja mellom dem. Går du over, ser det ut som om de plutselig har byttet plass. Det heter **180-gradersregelen**.

      Klipper du fram og tilbake mellom to steder, tror vi at det skjer samtidig, og at de to skal møtes. Det er **kryssklipping**, og det er sånn alle jakter er laget. Pass på **kontinuiteten**: Er koppen full i ett bilde og tom i det neste, slutter publikum å høre på det folk sier. Ta et bilde av bordet før hver pause.`,
      { f: akse180(), t: "Sett ovenfra. De grønne kameraene er trygge.", stor: true },
      `### Stop motion
      I **stop motion** flytter du en ting litt, tar et bilde, flytter litt til. Mange bruker 12 bilder i sekundet. Avstanden mellom stillingene er farten: Tett er sakte, langt er raskt. Ting i virkeligheten starter og stopper gradvis, så legg stillingene tettere i begynnelsen og slutten av hver bevegelse.

      Tegner du filmen i stedet, begynner du med **hovedtegningene**: første stilling, siste stilling og ytterpunktene. Mellomtegningene kommer etterpå. Da vet du hvor bevegelsen skal ende før du har tegnet tretti bilder på vei dit.`,
      { f: takt(), t: "Ti bilder hver. Den nederste ser ut som den veier noe.", stor: true },
      { eks: "Filmen skal vare 10 sekunder med 12 bilder i sekundet. En mutter skal rulle 30 cm på 2 sekunder. Hvor mange bilder trenger du, og hvor langt flytter du mutteren hver gang?", los: ["Hele filmen: 10 · 12 = 120 bilder.", "Rullingen: 2 · 12 = 24 bilder.", "Jevn fart: 30 cm : 24 = 1,25 cm per bilde.", "Vil du ha tyngde: 0,5 cm på de fire første og fire siste, og omtrent 1,6 cm på de seksten i midten. 8 · 0,5 + 16 · 1,6 = 29,6 cm. Nært nok."] },
      `### Hør på den
      Lyd er halve filmen. En **effektlyd** er en lyd som er lagt på etterpå for å passe til bildet, og den er sjelden laget av det du ser. Ta opp lydene hver for seg, tett på: en skje i et glass, en jakke som brettes, knust knekkebrød for skritt i grus. 

      Jostein går runden med mobilen og banker forsiktig på alle ni med en blyant. Han hadde trodd at metall var metall. Men messingen synger, stålet klirrer, kobberet skramler, treet sier *tokk*, og leira sier nesten ingenting.

      «Du kan høre hvilken det er med øynene igjen», sier han. De andre lukker øynene, og han prøver dem. Åsne får ni av ni.`,
      skisse(6, "fem poser på tretti sekunder", `Én står, resten tegner. Tretti sekunder på hver stilling, fem stillinger, så bytter dere.

      Begynn med **én linje** fra hodet til foten som tyngden hviler på. Så skuldre og hofter som to skrå streker. Hender og ansikt rekker du ikke, og det er meningen. Stillingene skal være midt *i* noe: på vei til å kaste, snuble, løfte.`, F.tegnesteg("figur", "ferdig")),
      verksted(11, "Ti sekunder med vilje", { tid: "fire skoletimer, to sammen", trenger: "mobil eller nettbrett med gratis app for stop motion, stativ eller en bokstabel, teip, én lampe, en ting på høyst 10 cm som skal ville noe.", bytt: "Uten app tar dere vanlige bilder og blar fort. Eller tegn 24 bilder i hjørnet på en gammel bok.", trygt: "Film bare ting. Skal noen være med, spør du før du filmer, og en gang til før du deler." }),
      { f: story(), t: "Storyboardet til Selina og Tarek: 3 + 2 + 3 + 2 = 10 sekunder", stor: true },
      `1. Finn tingen, og bestem hva den **vil**. En film uten vilje er bare en ting som flytter seg.
      2. Tegn **storyboard** med fire ruter: utsnitt, hva som skjer og hvor mange sekunder. Summen skal bli ti.
      3. Teip fast telefonen og lampa. Lukk gardinen, for sola flytter seg mens dere jobber. Lås lys og fokus i appen.
      4. Ta 12 prøvebilder av den vanskeligste bevegelsen, og se på dem. Juster avstanden.
      5. Film rute for rute. Én flytter, én tar bilder og teller høyt.
      6. Klipp bort det som er for langt. Nesten alt er for langt.
      7. Ta opp tre lyder, og legg dem på. Bruk musikk dere har lov til å bruke, eller ingen.`,
      etter("en som ikke har vært med, ser filmen uten lyd og kan si hva tingen vil", "Blinker bildet, har lyset skiftet: Lås eksponeringen. Hopper det, har stativet flyttet seg: Teip det hardere", "Vis den samme filmen med to helt ulike lydspor")
    ], oppg: [
      { grad: 1, sp: "Hvor mange bilder trenger du til 5 sekunder stop motion med 12 bilder i sekundet?", svar: "5 · 12 = 60." },
      { grad: 2, sp: "Du vil vise at en dørnøkkel er viktig. Hvilket utsnitt bruker du, og hva viser du rett før?", svar: "Ultranær av nøkkelen. Rett før kan det være en total eller halvnær, så vi vet hvor vi er og hvem som ser den." },
      { grad: 2, sp: "Panorering, tilting eller kjøring? a) Kameraet følger ved siden av en som sykler. b) Kameraet svinger fra døra til vinduet. c) Kameraet vippes opp langs et tårn.", svar: "a) kjøring b) panorering c) tilting" },
      { grad: 3, sp: "En kloss skal gli 20 cm på 1 sekund i jevn fart. Hvor langt flytter du den mellom hvert bilde?", svar: "20 : 12 ≈ 1,7 cm." },
      { grad: 4, sp: "Klassen sa nei til et skjult kamera. Skriv ett argument for kameraet og to imot. Hvilket veier tyngst for deg?", svar: "For: De kunne fått svar raskt, og ingen ville blitt skadet av det. Imot: Mange som ikke har noe med saken å gjøre, blir filmet uten å vite det. Den som lager tingene, kan ha en grunn til å ville være i fred. Begrunnelsen din teller mer enn hvilket du velger." },
      { grad: 5, sp: "Lag et storyboard med tre ruter der det samme bildet av en stol er med to ganger, men betyr to ulike ting. Forklar hva klippet gjør.", svar: "For eksempel: stolen, så en som reiser seg og går ut, så stolen igjen. Første gang er den en ting i et rom. Andre gang er den tom. Bildet er likt. Det er rekkefølgen som gir det mening." }
    ] },

    { navn: "Interaktive uttrykk", ferd: ["kh9-interaktivt"], antall: [2, 1, 1, 1, 1], inn: [
      `Torsdag 15. april er klassen på Åpent verksted for første gang mens det er åpent. Det lukter treolje og varm støv. I det digitale rommet sitter fire stykker foran hver sin skjerm. Lyset er på.

      Åsne går for å se på metallrommet og kommer tilbake med en gang. «Det var mørkt der inne», sier hun. «Men det var noen som filte.»

      «Noen har vel glemt å slå på lyset», sier Tarek.`,
      `### Et verk som trenger deg
      Et maleri er det samme om du er der eller ikke. Et **interaktivt** verk er ikke ferdig før noen gjør noe. Går du nærmere, skjer det noe. Går du vekk, blir det stille. Da er publikum blitt et av materialene.

      Alle slike verk har tre deler, enten de er laget av kode, elektronikk eller papp:`,
      { f: personlig(), t: "Svaret får publikum til å gjøre noe nytt, og så går det rundt igjen.", stor: true },
      `### Løkker
      En **løkke** gjentar. Skal noe gå helt rundt, deler du 360 grader på antallet. Seks sirkler: 360 : 6 = 60 grader mellom hver. Endrer du ett tall, blir det et annet bilde.`,
      { rad: [{ f: F.kodebilde({ start: "gjenta 6 { hopp 60; sirkel 40; hopp -60; snu 60 }", vis: "bilde" }), t: "6 sirkler, 60° mellom" }, { f: F.kodebilde({ start: "gjenta 12 { hopp 60; sirkel 40; hopp -60; snu 30 }", vis: "bilde" }), t: "12 sirkler, 30° mellom" }, { f: F.kodebilde({ start: "gjenta 5 { hopp 60; firkant 50; hopp -60; snu 72 }", vis: "bilde" }), t: "5 firkanter, 72° mellom" }] },
      { eks: "Du skal ha 9 blader rundt i en sirkel. Hvor mange grader snur du mellom hvert?", los: ["Hele runden er 360°.", "360 : 9 = 40.", "Snu 40° mellom hvert blad.", "Prøv 41° i stedet, og gjenta 60 ganger. Da treffer du aldri helt, og mønsteret begynner å vri seg."] },
      `### Regler gir overraskelser
      Kunstnere har arbeidet med regler lenge før det fantes datamaskiner. Piet Mondrian bestemte seg for bare rette linjer, grunnfargene og svart, hvitt og grått. Inni de reglene prøvde han seg fram, bilde etter bilde.`,
      verk("mondrian_rute", "Hvor mange regler finner du? Hvor mange av dem kunne en maskin fulgt?", 350),
      `Hos Kuba-folket i Kongo broderes mønstre på stoff vevd av raffia. Der er regelen til for å brytes: Mønsteret begynner på én måte og skifter mens det blir til.`,
      verk("shoowa", "Følg et felt fra kant til kant. Hvor bestemte den som broderte, seg for noe nytt?", 360),
      `**Tilfeldighet** er et tredje verktøy. Du bestemmer reglene, og en terning fyller ut. Kjør ti ganger, og velg den beste. Det valget er også kunst.

      Når kunstneren lager reglene og lar dem lage bildet, kalles det **generativ kunst**. Vera Molnár var tidlig ute. Fra 1968 lot hun en datamaskin tegne rader med firkanter og bruke litt uorden på dem. For lite ble kjedelig, for mye ble rot. Hun lette etter stedet midt imellom, og det finnes det ingen formel for.

      ### Hvis … så …
      Et **vilkår** er en regel som venter: *Hvis* noen går forbi, *så* slås lampa på. Et lite kort med en **mikrokontroller**, en liten datamaskin som bare gjør én jobb, kan merke lys, lyd, trykk eller bevegelse gjennom en **sensor**.

      Sensoren svarer ikke «mørkt» eller «lyst». Den svarer med et tall. Tallet lagrer du i en **variabel**, en boks med navn der innholdet kan skiftes ut. Så må du bestemme en **grenseverdi**: Hvor lavt skal tallet være før vi kaller det mørkt?`,
      { eks: "En lampe skal slå seg på når noen skygger for sensoren. Uten skygge viser den 620, med en hånd over viser den 140. Hvilken grenseverdi velger du, og hvordan blir regelen?", los: ["Midt imellom: (620 + 140) : 2 = 380.", "Regelen: Hvis *lys* er mindre enn 380, så slå på lampa. Ellers slå den av.", "Prøv når det er overskyet også. Viser sensoren 400 uten noen hånd, er du farlig nær grensen.", "Mål på nytt i rommet der verket skal stå. Tallene fra klasserommet gjelder bare i klasserommet."] },
      { f: grense(), t: "Under streken er lampa på. Den korte dumpen er en som gikk forbi.", stor: true },
      `Det som lyser på slike kort, er oftest en **lysdiode** (LED). Den bruker lite strøm og blir nesten ikke varm, men strømmen går bare én vei: Det lange beinet er pluss. Lysdioder kan også sys inn i stoff med **ledende tråd**. Pluss skal til pluss, og trådene må aldri berøre hverandre.`,
      { f: F.krets_tekstil({ paa: true }), t: "Batteri på 3 volt, bryter og ett lys. Trådene går hver sin vei, uten å krysse." },
      { regel: `Bruk bare **batteri**, aldri strøm fra veggen. Berører trådene hverandre, blir det **kortslutning**, og batteriet blir varmt. Ta det ut med en gang. Knappebatterier er farlige å svelge, så de skal ikke ligge løst der småsøsken er.`, navn: "Små batterier, ordentlig varme" },
      `### Den som ikke vet
      Alt publikum kan trykke på, dra i, se eller høre, er **grensesnittet** ditt. Det verket gir tilbake, er **responsen**. Du vet hvordan de to henger sammen. Publikum vet ingenting. Still fire spørsmål:

      1. Hvordan skjønner de at de *kan* gjøre noe?
      2. Svarer det så fort at de forstår at det var de som gjorde det?
      3. Hva skjer når to kommer samtidig?
      4. Kan en som ikke ser, eller ikke hører, være med?`,
      { feil: "Et skilt der det står «Trykk her for å starte verket. Vent i ti sekunder.»", rett: "La tingen selv vise hva den vil. To fotspor på gulvet får folk til å stille seg der. Et håndtak får dem til å dra." },
      verksted(12, "Maskinen er et menneske", { tid: "to skoletimer, tre eller fire sammen", trenger: "en stor pappeske, papirkniv, tusj, ting som lager lyd, lommelykt, papirlapper.", bytt: "Har dere kort med sensor eller et blokkprogram, kan maskinen være ekte. Reglene er de samme." }),
      `1. Finn på en **handling** publikum kan gjøre uten å få beskjed: legge noe ned, komme nær, hviske, sette seg.
      2. Skriv reglene som *hvis … så …*, høyst fem. Én av dem skal ha med tilfeldighet: «Hvis noen hvisker, så kast terningen. 1–3: lys. 4–6: lyd.»
      3. Bygg eska så én av dere får plass inni eller bak. Den personen er programmet og skal følge reglene, ikke være morsom.
      4. Prøv på hverandre. Er noe uklart, er det regelen som må rettes.
      5. Hent en som ikke vet noe. Si ingenting. Vent i ett minutt, og skriv ned hva de gjør.
      6. Endre én ting, og hent en ny.
      7. Prøv til slutt med en som har bind for øynene. Virker verket ennå?`,
      etter("en ny person finner ut hva som får det til å svare, uten hjelp og på under ett minutt", "Skjer det for mye, forstår ingen hva de gjorde: Ta bort to regler. Skjer det for sent, må maskinen øve", "Lag en utgave der publikum må samarbeide for at noe skal skje")
    ], oppg: [
      { grad: 1, sp: "Hvilke tre deler har alle interaktive verk?", svar: "Noe som merker, noe som bestemmer og noe som svarer." },
      { grad: 2, sp: "Du vil ha 8 stjerner rundt i en ring. Hvor mange grader mellom hver?", svar: "360 : 8 = 45°." },
      { grad: 2, sp: "En lydsensor viser 30 når det er stille, og 150 når noen klapper. Foreslå en grenseverdi, og skriv regelen for en lampe som skal svare på klapp.", svar: "Midt imellom: (30 + 150) : 2 = 90. Hvis lyd er større enn 90, så slå på lampa." },
      { grad: 3, sp: "Skriv to regler på formen «hvis … så …» for en dør som skal virke sjenert.", svar: "For eksempel: Hvis noen går fort mot døra, så lukker den seg litt. Hvis noen står stille i fem sekunder, så åpner den seg på gløtt." },
      { grad: 4, sp: "Et museum har en skjerm som starter når du vinker. Mange går forbi uten å vinke. Foreslå to endringer, og si hvilket av de fire spørsmålene hver av dem svarer på.", svar: "For eksempel: La skjermen bevege seg svakt når noen nærmer seg, så de skjønner at den reagerer (1). La den svare på at noen står der, ikke bare på vinking (1 og 4). La den svare innen et halvt sekund (2). Et godt svar kobler endringen til spørsmålet." },
      { grad: 5, sp: "Åsne sier: «Det var mørkt, men noen filte.» Tarek sier: «Noen har glemt å slå på lyset.» Hva er observasjon og hva er tolkning her, og hvilket spørsmål burde de ha stilt?", svar: "Observasjon: Lyset var av, og det kom lyd av en fil. Tolkning: at noen hadde glemt noe. De forutsatte at en som filer, trenger lys, eller at mørket var en feil. De burde ha spurt: Hvem er der inne, og hvorfor er det mørkt? Det enkleste hadde vært å gå inn og si hei." }
    ] },

    { navn: "Bildeanalyse og reklame", ferd: ["kh9-bildeanalyse"], antall: [1, 1, 2, 1, 1], inn: [
      `Nå tar Rønnaug ned avissiden og legger den på bordet. «Strek under alt som er *sett*», sier hun. «Sett ring rundt alt som er *ment*.»

      Det blir tre streker og nitten ringer. Tarek leser strekene høyt: «Ni gjenstander. Festet til stolper. Av ulike materialer.» Resten er «hemmelig», «sørgmodig», «kunstner», «budskap».`,
      `### Fire steg
      1. **Beskriv** det du ser, uten å mene noe. Det heter **denotasjon**.
      2. **Undersøk virkemidlene:** utsnitt, vinkel, linjer, lys, farge, plassering.
      3. **Tolk:** Hva får det deg til å tenke på? Det heter **konnotasjon**. Begrunn det med noe fra steg 1 og 2.
      4. **Finn sammenhengen:** Hvem laget det, når, hvorfor og for hvem?

      Det er en enkel prøve på om du fortsatt er i steg 1: *Kan to fornuftige mennesker være uenige?* I så fall er du allerede i steg 3.`,
      verk("livets_dans", "Edvard Munch malte denne rundt 1900. Bruk ett minutt på bare å se før du leser videre.", 540),
      { tab: [["Steg", "Livets dans"], ["1 Beskriv", "Et par danser ved vannet. Hun har rød kjole. Til venstre står en kvinne i hvitt, til høyre en i svart."], ["2 Virkemidler", "De to på sidene rammer inn paret. Månen står som en søyle i vannet. Rødt i midten, hvitt og svart på hver side."], ["3 Tolk", "Tre tider i ett liv: Hun i hvitt er på vei inn, hun i svart er på vei ut."], ["4 Sammenheng", "Bildet hører til en serie Munch laget om kjærlighet, angst og død."]] },
      `En tolkning er ikke riktig eller gal slik et regnestykke er. Men noen er bedre enn andre. «Hun i svart har hendene låst foran seg, mens hun i hvitt strekker sine fram» er et argument. «Jeg bare føler det» er en start.`,
      `«Se på hendene», sier Åsne.

      «Hvilke?»

      «Alle. Ingen av dem på sidene har noen å holde i.»`,
      verk("bondebegravelse", "Erik Werenskiold malte ute i sola gjennom tre somre. Beskriv først. Hva gjør det sterke lyset med sorgen?", 520),
      `### Utsnittet lyver ikke, men det velger
      Alle bildene under er klippet av det samme. Ingen har endret noe.

      Det som er *rundt* et bilde, er med og bestemmer hva det betyr. Det kalles **kontekst**: overskriften, sida det står på, hvem som viser det, og hva du så rett før. Et bilde av en tom gate er rolig i en reisebrosjyre og urovekkende i en nyhetssending. Spør derfor alltid hvor bildet kommer fra, og let etter hele utgaven før du deler det.`,
      { f: beskjaer(), t: "Hvilken overskrift ville du satt på A? Og på B?", stor: true },
      `### Reklame vil noe
      **Reklame** er betalt kommunikasjon som skal få deg til å gjøre noe. Mange annonser følger rekkefølgen **AIDA**: oppmerksomhet, interesse, ønske (*desire*) og handling. Reklame skal være lett å kjenne igjen som reklame, også når den kommer fra en influenser. Er den gjemt i noe annet, er det skjult reklame, og det er ikke lov.

      Hver annonse har en **målgruppe**, dem den er laget for å treffe. Se på hvem som er med på bildet, hvor de er, og hva de har på seg, så finner du den. Se så etter hvem som *aldri* er med. På nett kan den samme varen ha tjue annonser, og du får se den som ligner mest på deg.

      Grepene er gamle og få: noen du ser opp til, et tall som høres vitenskapelig ut, noe som snart er slutt, en gruppe du vil være med i, eller en vits. Kan du sette navn på grepet, virker det dårligere på deg.`,
      { f: annonse(), t: "Annonsen er laget til denne boka. Drikken finnes ikke.", stor: true },
      `Å **retusjere** er å endre et bilde etter at det er tatt. Det kan være å fjerne et støvkorn fra himmelen. Det kan også være å gjøre en midje smalere eller et ansikt uten porer. Du trenger ikke kunne se det for at det skal virke på deg, og derfor finnes det en regel:`,
      { regel: `Er **kroppens fasong, størrelse eller hud** endret i en reklame, skal den merkes med «Retusjert person» øverst til venstre. Det har vært regelen siden 1. juli 2022. En kropp som er laget helt av KI, er foreløpig ikke omfattet. Et bilde uten merke er altså ikke nødvendigvis ekte.`, navn: "Merket i hjørnet" },
      `En **motreklame** snur grepene mot avsenderen: samme skrift, samme farger, samme lys, men med det annonsen ikke sa. Den virker best når den er sann.`,
      { feil: "Motreklamen har dødningehode, blod og teksten «LØGNERE».", rett: "Hold tonen like blid som originalen. «Bare denne uka. Som alle andre uker.» Folk ler først, og så tenker de." },
      verksted(13, "Ett bilde, tre sannheter", { tid: "to skoletimer", trenger: "mobil eller et stort trykt foto, to L-er av svart kartong (3 cm brede, 20 cm lange), saks, lim, A3-ark.", bytt: "To hender kan også være en ramme.", trygt: "Ta bilder av steder og ting, eller avtal med noen som vil være med. Vis dem hva du har laget før andre får se det." }),
      `1. Ta ett bilde der minst **tre ting skjer** samtidig.
      2. Legg L-ene mot hverandre som en ramme, og flytt dem over bildet. Finn tre utsnitt som forteller hver sin historie.
      3. Skriv ut eller kopier, og klipp ut alle tre i samme størrelse.
      4. Lag en overskrift til hver på høyst fem ord. Ikke lyv. Alt du skriver, må være sant om bildet.
      5. Lim opp de tre på A3 med luft imellom. Hele bildet legges i en konvolutt på baksiden.
      6. La noen se de tre først. Spør hva som har skjedd. Så tar de ut konvolutten.`,
      etter("noen blir overrasket når de åpner konvolutten, og alle tre overskriftene er sanne", "Ligner de tre på hverandre, var originalen for enkel. Ta et nytt bilde med mer i kantene", "Lag motreklame i stedet: en annonse fra bussen, med samme utseende og det den ikke sa"),
      `Klassen skriver til Straumhamn Avis og spør hvordan de vet at tingene er kunst. Svaret kommer etter en time. «Hva skulle det ellers være?»`
    ], oppg: [
      { grad: 1, sp: "Beskrivelse eller tolkning? a) Han sitter på en benk. b) Han er ensom. c) Det er tre vinduer. d) Rommet er uhyggelig.", svar: "a) beskrivelse b) tolkning c) beskrivelse d) tolkning" },
      { grad: 2, sp: "Et bilde av en lang kø foran en butikk er sant. Skriv to overskrifter som gir det helt ulik mening.", svar: "For eksempel: «Alle vil ha den nye skoen» og «Byens eneste apotek stenger». Bildet er likt. Konteksten bestemmer om køen er glede eller nød." },
      { grad: 2, sp: "Hva betyr bokstavene i AIDA?", svar: "Oppmerksomhet (attention), interesse (interest), ønske (desire) og handling (action)." },
      { grad: 3, sp: "I annonsen for «Klar» står det «9 av 10 merker forskjell», og «10 spurte» i liten skrift. Skriv tre ting du må vite før tallet betyr noe.", svar: "For eksempel: Hvem ble spurt, og hvem valgte dem ut? Forskjell fra hva? Fikk de betalt? Hadde ni av ti merket forskjell på vann i samme flaske også?" },
      { grad: 4, sp: "Gjør en bildeanalyse i fire steg av En bondebegravelse. To setninger på hvert steg.", svar: "Et godt svar holder beskrivelsen fri for meninger: en liten gruppe rundt en grav i sola, en mann leser fra ei bok. Virkemidler: sterkt lys, luft mellom menneskene, mange ser ned. Tolkning med grunn: Avstanden mellom dem kan vise at hver bærer sorgen for seg selv. Sammenheng: malt i Telemark 1883–85, da mange malere ville vise vanlige folk." },
      { grad: 5, sp: "«Hva skulle det ellers være?» svarer avisa. Hva slags argument er det, og hvorfor er det svakt?", svar: "Det er et argument fra mangel på fantasi: Vi kommer ikke på noe annet, altså er det slik. Det sier noe om avisa, ikke om tingene. Et bedre argument ville vist til noe ved tingene som passer med kunst og ikke med andre forklaringer." }
    ] },
    ...BOKER["kunst-9"].v.kap4del()
  ],
  sam: BOKER["kunst-9"].v.kap4sam }
]);
}
