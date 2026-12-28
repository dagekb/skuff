/* Gjennomgang av temaene i matte på førskolen, del 1: Telle, og Flere og færre. Formatet står i gang/scene.js */
{
const { TG, S, RO, BL, GR, GU, LI, OR, RS, FA, G, P, C, E, R, tx, em, rk, xer, B, lev, SEL, BARN, T0, ting, boble, tell, tallrad, terning, form, pil, buepil, lapp, kryss, hake, hopp, haand, fig, fisk } = SC;
const paa = (n, l, s = 1, ...o) => l.map(([x, y]) => ting(n, x, y, s, ...o)).join(""), rad = (n, midt, dx, y) => xer(n, midt, dx).map(x => [x, y]);

/* ================= Telle ================= */
gang("m0-telle-5", {
  film: [
    { t: "Hei! Jeg heter Selma. I dag skal vi telle til fem. Blir du med?", s: 5, f: () => fig(B.strand() + SEL({ h: [62, -104] }) + tallrad([1, 2, 3, 4, 5], 250, { midt: 640, dx: 118, s: 56, d: .8, steg: .35 }), "Selen Selma vinker på stranda") },
    { t: "Når vi teller, sier vi tallene i rekkefølge: én, to, tre, fire, fem.", s: 7, f: () => fig(B.ark("#e9f4ff") + tallrad([1, 2, 3, 4, 5], 270, { d: 1.6, steg: .8, dx: 170, s: 84 }), "Tallene fra 1 til 5") },
    { t: "Pek på én ting, og si ett tall. Så går du videre til den neste.", s: 6.5, f: () => fig(B.strand() + SEL() + tell(rad(4, 640, 140, 330), (x, y, i) => ting("skjell", x, y, 1.25, ["#ffb59c", "#ffd27a", "#c9b2ff", "#9fdcf0"][i]), { d: 1, steg: 1.1, dy: -92 }), "Fire skjell blir telt") },
    { t: "Det siste tallet du sier, forteller hvor mange det er. Vi sa fire til slutt. Det er fire skjell!", s: 6.5, f: () => fig(B.strand() + SEL({ h: [56, -90] }) + rad(4, 640, 140, 370).map(([x, y], i) => ting("skjell", x, y, 1.25, ["#ffb59c", "#ffd27a", "#c9b2ff", "#9fdcf0"][i])).join("") + rk(4).map(i => boble(xer(4, 640, 140)[i], 278, i + 1, 0, "#8d8aa3", 26)).join("") + A.puls(boble(850, 278, 4, .8, RO, 46), 1.6, 3) + lapp(560, 130, "4 skjell", { d: 2.4, s: 54 }), "Fire skjell. Det siste tallet er 4") },
    { t: "Nå er det din tur. Hvor mange baller ser du?", s: 3, valg: ["2", "3", "4"], svar: 1, ja: "Ja! Én, to, tre. Det er tre baller.", nei: "Ikke helt. Pek på én og én ball, og prøv igjen!", f: () => fig(B.eng() + BARN("leo", 130, 505, 1.5, { h: [48, -96] }) + paa("ball", rad(3, 610, 190, 400), 1.6), "Tre baller på en eng") },
    { t: "Du kan begynne på hvilken side du vil. Det blir like mange!", s: 7.5, f: () => fig(B.eng() + BARN("mira", 120, 505) + paa("kylling", rad(3, 620, 180, 380), 1.4) + rk(3).map(i => boble(440 + i * 180, 260, i + 1, .6 + i * .6, RO, 32) + boble(800 - i * 180, 490, i + 1, 3.2 + i * .6, BL, 32)).join(""), "Tre kyllinger telt fra begge sider") },
    { t: "Pass på! Ikke hopp over noen, og ikke tell den samme to ganger. Det hjelper å skyve tingen til side.", s: 7.5, f: () => fig(B.rom() + G(620, 470, 2.5, T0.bord()) + rk(4).map(i => A.flytt(ting("eple", 640 + i * 78, 188, .72), { til: [-310, 0], d: 1 + i * 1.1, v: .8 }) + boble(330 + i * 78, 104, i + 1, 1.7 + i * 1.1, RO, 24)).join("") + BARN("una", 120, 510), "Epler blir skjøvet til side mens de telles") },
    { t: "Bra telt! Nå kan du telle til fem.", s: 4.5, f: () => fig(B.strand() + SEL({ v: [-60, -104], h: [62, -104], oye: "lukket" }) + xer(5, 640, 120).map((x, i) => A.inn(ting("ballong", x, 240 + (i % 2) * 40, 1.3, FA[i]) + tx(x, 256 + (i % 2) * 40, i + 1, { s: 46, f: "#fff" }), .3 + i * .3)).join(""), "Selma jubler med fem ballonger") }
  ],
  les: {
    inn: "Å telle er å finne ut hvor mange det er. Vi begynner med de fem første tallene.",
    del: [
      ["Tallene i rekkefølge", "Tallene kommer alltid i den samme rekkefølgen: **én, to, tre, fire, fem**.\nSi dem høyt noen ganger. Prøv å si dem mens du går, ett tall for hvert steg.", 1],
      ["Ett tall for hver ting", "Pek på én ting, og si ett tall. Flytt fingeren til den neste tingen, og si det neste tallet.\nHver ting skal få **ett** tall. Fingeren og stemmen må følge hverandre.", 2],
      ["Det siste tallet er svaret", "Når alle tingene har fått et tall, stopper du. Det siste tallet du sa, forteller **hvor mange** det er.\nSa du «fire» til slutt? Da er det fire.", 3],
      ["Begynn hvor du vil", "Det spiller ingen rolle om du begynner til høyre eller til venstre. Så lenge alle får ett tall, blir det like mange.", 5],
      ["Skyv til side", "Noen ganger er det vanskelig å huske hva du har telt. Da kan du skyve tingen til side når den er telt.", 6]
    ],
    husk: ["Ett tall for hver ting.", "Ikke hopp over noen.", "Ikke tell den samme to ganger.", "Det siste tallet er svaret."],
    ord: [["telle", "å si ett tall for hver ting"], ["antall", "hvor mange det er"], ["til sammen", "alle på en gang"]],
    gjor: ["Tell trappetrinnene, skoene i gangen eller gafler på bordet.", "Spør «Hvor mange ble det?» når barnet er ferdig å telle. Det viser om barnet vet at det siste tallet er svaret.", "Legg fire knapper på rad og tell. Spre dem utover, og spør hvor mange det er nå."]
  }
});

gang("m0-se-antall", {
  film: [
    { t: "Noen ganger ser du hvor mange det er med en gang. Da trenger du ikke å telle!", s: 5.5, f: () => fig(B.ark("#ffe9ef") + SEL({ oye: "stor" }) + terning(2, 650, 270, 280, RO, .8), "En terning med to prikker") },
    { t: "Prikkene på terningen står alltid likt. Tre er en skrå rad.", s: 5, f: () => fig(B.ark("#e9f4ff") + terning(3, 480, 265, 330, BL, .6), "Terningen viser tre") },
    { t: "Fire er én prikk i hvert hjørne. Fem er fire hjørner og én i midten.", s: 7, f: () => fig(B.ark("#eafbe8") + terning(4, 280, 265, 290, GR, .5) + terning(5, 680, 265, 290, OR, 3) + lapp(280, 480, "4", { d: 1.6, s: 48 }) + lapp(680, 480, "5", { d: 4.4, s: 48 }), "Terninger med fire og fem") },
    { t: "Seks er to rader med tre.", s: 4.5, f: () => fig(B.ark("#f1ebff") + terning(6, 480, 255, 330, LI, .5) + TG(R(368, 108, 84, 294, "none", 40, 7, `style="stroke:${RO}"`), 2.2, .8) + TG(R(508, 108, 84, 294, "none", 40, 7, `style="stroke:${RO}"`), 3, .8), "Terningen viser seks") },
    { t: "Hvor mange prikker er det her? Prøv å se det uten å telle.", s: 2.5, valg: ["3", "4", "5"], svar: 2, ja: "Ja, fem! Fire hjørner og én i midten.", nei: "Se på hjørnene. Er det en prikk i midten også?", f: () => fig(B.rom("#e6f3ff") + BARN("omar", 140, 505, 1.5) + terning(5, 610, 250, 300, RO), "En terning") },
    { t: "Er det mange? Da kan du se etter små grupper. Her er det tre, og her er det to. Det er fem til sammen.", s: 8, f: () => fig(B.eng() + BARN("leo", 110, 505) + [[400, 300], [500, 380], [420, 430]].map(([x, y]) => ting("ball", x, y, 1.1, RO)).join("") + [[700, 330], [790, 410]].map(([x, y]) => ting("ball", x, y, 1.1, BL)).join("") + TG(E(445, 372, 125, 125, "none", 7, `style="stroke:${RO}"`), 1.4, .8) + boble(445, 210, 3, 2.2, RO, 36) + TG(E(745, 372, 120, 110, "none", 7, `style="stroke:${BL}"`), 3, .8) + boble(745, 222, 2, 3.8, BL, 36) + lapp(600, 100, "5", { d: 5.4, s: 66 }), "En gruppe på tre og en gruppe på to") },
    { t: "Pass på! Store ting er ikke flere enn små ting. Det er tre store og tre små.", s: 6.5, f: () => fig(B.ark("#fff6df") + [[190, 180], [340, 180], [265, 330]].map(([x, y]) => ting("ball", x, y, 1.9, RO)).join("") + [[650, 230], [720, 230], [685, 292]].map(([x, y]) => ting("ball", x, y, .75, BL)).join("") + lapp(265, 470, "3", { d: 2.2, s: 56 }) + lapp(685, 470, "3", { d: 3, s: 56 }), "Tre store og tre små baller") }
  ],
  les: {
    inn: "Du trenger ikke alltid å telle. Er det få ting, kan du se hvor mange det er med en gang.",
    del: [
      ["Se med en gang", "Se på øynene til en du kjenner. Du teller dem ikke, for du **ser** at det er to.\nSlik kan du lære å se tre, fire, fem og seks også.", 0],
      ["Terningen er en god hjelper", "Prikkene på en terning står alltid på den samme måten.\n**Fire** er én prikk i hvert hjørne. **Fem** er fire hjørner og én i midten.", 2],
      ["Seks er to rader", "**Seks** er to rader med tre prikker. Når du kjenner igjen bildet, vet du svaret.", 3],
      ["Se etter små grupper", "Er det mange ting, kan du dele dem opp med øynene. Ser du **tre** og **to**, er det fem til sammen.", 5],
      ["Store og små", "Tre store baller tar mye mer plass enn tre små. Men det er like mange!", 6]
    ],
    husk: ["Kjenner du igjen bildet, trenger du ikke å telle.", "Del mange ting i små grupper.", "Størrelsen sier ikke hvor mange det er."],
    ord: [["terning", "en kloss med prikker på sidene"], ["gruppe", "noen ting som står sammen"], ["hjørne", "der to sider møtes"]],
    gjor: ["Kast en terning, og si hvor mange det er så fort dere kan.", "Vis tre fingre bak ryggen, ta dem fram et øyeblikk, og spør hvor mange det var.", "Spill et brettspill med terning."]
  }
});

gang("m0-telle-10", {
  film: [
    { t: "Du kan telle til fem. Nå skal vi videre, helt til ti!", s: 4.5, f: () => fig(B.eng() + BARN("mira", 130, 505, 1.5, { h: [48, -100] }) + tallrad([5, "?", 10], 260, { midt: 620, dx: 190, s: 80, d: .5 }), "Mira skal telle fra fem til ti") },
    { t: "Etter fem kommer seks, sju, åtte, ni og ti.", s: 6.5, f: () => fig(B.ark("#e9f4ff") + tallrad([1, 2, 3, 4, 5], 170, { d: 0, steg: 0, dx: 165, s: 66, f: "#9aa3bd" }) + tallrad([6, 7, 8, 9, 10], 370, { d: 1.2, steg: .8, dx: 165, s: 66 }), "Tallene fra 1 til 10") },
    { t: "Står tingene på rad? Begynn i den ene enden, og gå bortover.", s: 8, f: () => fig(B.dam() + tell(rad(7, 500, 118, 330), (x, y, i) => ting("fugl", x, y, 1.05, FA[i % 6]), { d: .8, steg: .85, dy: -82 }), "Sju fugler på rad blir telt") },
    { t: "Er det to rader? Tell hele den øverste raden først. Så tar du den nederste.", s: 10, f: () => fig(B.ark("#fff0dc") + tell([...rad(5, 480, 150, 150), ...rad(4, 405, 150, 370)], (x, y) => ting("eple", x, y, .95), { d: 1, steg: .85, dy: -74, py: 44, r: 26 }), "To rader med epler, ni til sammen") },
    { t: "Hvor mange biler er det?", s: 3, valg: ["6", "7", "8"], svar: 2, ja: "Ja, åtte biler! Fem i den øverste raden, og tre til.", nei: "Ikke helt. Ta den øverste raden først, og pek på én og én.", f: () => fig(B.ark("#eafbe8") + rad(5, 480, 165, 170).concat(rad(3, 315, 165, 360)).map(([x, y], i) => ting("bil", x, y, 1.25, FA[i % 6])).join(""), "Biler i to rader") },
    { t: "Ligger tingene hulter til bulter? Sett et merke på hver ting når du har telt den.", s: 8.5, f: () => { const p = [[210, 170], [420, 120], [660, 180], [830, 330], [560, 330], [300, 390]]; return fig(B.ark("#f1ebff") + p.map(([x, y]) => ting("ball", x, y, 1.15, OR)).join("") + p.map(([x, y], i) => hake(x, y, 26, 1.2 + i * .9) + boble(x + 50, y - 46, i + 1, 1.4 + i * .9, LI, 25)).join(""), "Seks baller får hvert sitt merke"); } },
    { t: "Vanlig feil: Munnen teller fortere enn fingeren. Ta det rolig. Ett pek, ett tall.", s: 7, f: () => fig(B.rom() + SEL({ oye: "ned" }) + tell(rad(4, 660, 145, 330), (x, y, i) => ting("banan", x, y, 1.15), { d: .8, steg: 1.4 }), "Selma teller fire bananer rolig") },
    { t: "Flott! Nå har du ti fingre å telle med også.", s: 4.5, f: () => fig(B.eng() + haand(5, 370, 330, 1.9, "#d7a172") + G(630, 330, 1.9, haand(5, 0, 0, 1, "#d7a172"), { speil: true }) + lapp(500, 90, "10", { d: 1, s: 70 }), "To hender med ti fingre") }
  ],
  les: {
    inn: "Når du kan telle til fem, er det bare fem tall til før du er på ti.",
    del: [
      ["Fem tall til", "Etter fem kommer **seks, sju, åtte, ni** og **ti**.\nHar du ti fingre? Tell dem og se!", 1],
      ["Ting på rad", "Begynn i den ene enden, og gå bortover. Da er det lett å se hva du har telt.", 2],
      ["Flere rader", "Ta hele den øverste raden først. Fortsett på neste rad **uten** å begynne på én igjen.", 3],
      ["Hulter til bulter", "Ligger tingene i et rot, kan du sette et merke på dem du har telt. Du kan også legge dem på rad.", 5],
      ["Ikke for fort", "Mange sier tallene fortere enn de peker. Da blir det feil. Ta det rolig: ett pek, ett tall.", 6]
    ],
    husk: ["6, 7, 8, 9 og 10 kommer etter 5.", "Én rad om gangen.", "Fortsett på neste rad uten å begynne på nytt."],
    ord: [["rad", "ting som ligger ved siden av hverandre på en linje"], ["øverst", "høyest oppe"], ["nederst", "lengst nede"]],
    gjor: ["Tell ti steg når dere går ut av døra.", "Legg ti pastaskruer på bordet, og la barnet telle dem på sin måte.", "Tell til ti mens dere vasker hendene. Tell gjerne to ganger."]
  }
});

gang("m0-flytte", {
  film: [
    { t: "Oi, her var det rot! Hvordan skal vi telle nå?", s: 4.5, f: () => fig(B.rom() + BARN("leo", 130, 505, 1.5, { munn: "o", oye: "stor" }) + [[380, 470], [520, 330], [600, 480], [760, 360], [860, 480]].map(([x, y], i) => ting("ball", x, y, 1.15, FA[i])).join(""), "Leo ser på baller som ligger hulter til bulter") },
    { t: "Pek på én og én, og husk hvem du har telt. Sett gjerne et merke på dem.", s: 8, f: () => fig(B.rom() + BARN("leo", 130, 505) + tell([[380, 470], [520, 330], [600, 480], [760, 360], [860, 480]], (x, y, i) => ting("ball", x, y, 1.15, FA[i]), { d: .8, steg: 1.1, dy: -66, pek: false }), "Fem baller blir merket med tall") },
    { t: "Hva om de står i ring? Da må du huske hvor du begynte.", s: 10.5, f: () => { const p = rk(6).map(i => { const v = (-90 + i * 60) * Math.PI / 180; return [480 + 200 * Math.cos(v), 275 + 185 * Math.sin(v)]; }); return fig(B.eng() + C(...p[0], 62, "none", 8, `style="stroke:${GR}"`) + p.map(([x, y], i) => ting("kanin", x, y, .95)).join("") + p.map(([x, y], i) => boble(480 + (x - 480) * .52, 275 + (y - 275) * .42, i + 1, 1.4 + i * 1, i ? RO : GR, 27)).join("") + lapp(480, 275, "6", { d: 8, s: 40 }), "Seks kaniner i ring. Den første har grønn ring rundt seg"); } },
    { t: "Se på bilene. De står tett sammen. Det er fire.", s: 5, f: () => fig(B.ark("#dfe8f5") + xer(4, 480, 135).map((x, i) => ting("bil", x, 270, 1.15, FA[i]) + boble(x, 170, i + 1, .8 + i * .5, FA[i], 27)).join(""), "Fire biler tett sammen") },
    { t: "Så kjører de fra hverandre. Er det flere biler nå?", s: 3.5, valg: ["Ja, flere", "Nei, like mange"], svar: 1, ja: "Riktig! Det er fortsatt fire. Ingen kom, og ingen dro.", nei: "Tell dem. Kom det noen nye biler?", f: () => fig(B.ark("#dfe8f5") + xer(4, 480, 135).map((x, i) => A.flytt(ting("bil", x, 270, 1.15, FA[i]), { til: [(i - 1.5) * 95, 0], d: .6, v: 1.6 })).join(""), "Bilene kjører fra hverandre") },
    { t: "Pass på! En lang rad har ikke alltid flest. Den øverste raden er lengst, men det er fire i begge.", s: 8, f: () => fig(B.ark("#fff0dc") + xer(4, 480, 230).map((x, i) => ting("eple", x, 170, 1.05) + boble(x, 82, i + 1, 2 + i * .5, RO, 24)).join("") + xer(4, 480, 90).map((x, i) => ting("eple", x, 420, 1.05, GR) + boble(x, 332, i + 1, 4.4 + i * .5, GR, 24)).join(""), "To rader med fire epler") }
  ],
  les: {
    inn: "Ting ligger ikke alltid pent på rad. Da må vi telle på en lur måte.",
    del: [
      ["Når det er rot", "Pek på én og én, og husk hvem du har telt. Et merke, en strek eller en liten knapp ved siden av hjelper deg å huske.", 1],
      ["Når de står i ring", "En ring har ingen begynnelse og ingen slutt. Velg én, og husk den. Når du kommer tilbake til den, er du ferdig.\nDen første skal **ikke** telles en gang til.", 2],
      ["Når tingene flytter seg", "Fire biler er fire biler, også når de kjører fra hverandre.\nDet blir bare flere når noen **kommer til**, og bare færre når noen **drar**.", 4],
      ["Lang er ikke det samme som mange", "En rad kan være lang fordi det er god plass mellom tingene. Tell for å være sikker.", 5]
    ],
    husk: ["Husk hvor du begynte.", "Antallet er det samme selv om tingene flyttes.", "Tell når du er i tvil."],
    ord: [["hulter til bulter", "i et rot, uten orden"], ["ring", "når noe står rundt i en runding"], ["like mange", "det samme antallet"]],
    gjor: ["Legg fem steiner på rad, og tell. Lag en ring av dem, og spør: Er det fortsatt fem?", "Tell dem som sitter rundt bordet. Hvem begynte dere med?", "Prøv å telle ting som beveger seg, som ender på en dam."]
  }
});

gang("m0-tell-ut", {
  film: [
    { t: "Selma skal bake. Hun trenger fire epler. Kan du hente dem?", s: 5, f: () => fig(B.rom() + SEL({ h: [58, -96] }) + lapp(420, 170, "4", { d: .8, s: 80 }) + ting("kurv", 690, 420, 1.3), "Selma trenger fire epler") },
    { t: "Tell mens du legger dem i kurven: én, to, tre, fire.", s: 8, f: () => fig(B.rom() + BARN("una", 100, 505) + rk(4).map(i => hopp(ting("eple", 300 + i * 80, 395, .85), { til: [440 - i * 40, -20], d: 1 + i * 1.3, v: .8, h: 130 }) + boble(380 + i * 72, 130, i + 1, 1.7 + i * 1.3, RO, 30)).join("") + rk(3).map(i => ting("eple", 330 + i * 80, 480, .85)).join("") + ting("kurv", 800, 430, 1.35), "Fire epler hopper opp i kurven") },
    { t: "Stopp når du sier fire! Resten av eplene skal ligge igjen.", s: 5.5, f: () => fig(B.rom() + BARN("una", 100, 505, 1.5, { h: [52, -110] }) + rk(3).map(i => ting("eple", 330 + i * 80, 480, .85)).join("") + rk(4).map(i => ting("eple", 740 + i * 40, 375, .85)).join("") + ting("kurv", 800, 430, 1.35) + lapp(480, 170, "Stopp!", { d: .8, f: "#ffd0c4", s: 60 }), "Fire epler i kurven og tre på gulvet") },
    { t: "Er du usikker? Tell én gang til for å sjekke.", s: 6.5, f: () => fig(B.ark("#fff0dc") + tell(rad(4, 480, 170, 300), (x, y) => ting("eple", x, y, 1.3), { d: .7, steg: 1 }), "Eplene telles en gang til") },
    { t: "Leo skal hente tre gulrøtter. Hvilken rute har tre?", s: 3, valg: ["Den røde", "Den blå", "Den grønne"], svar: 2, ja: "Ja! I den grønne er det akkurat tre.", nei: "Tell gulrøttene i ruta en gang til.", f: () => fig(B.ark("#eafbe8") + [[180, 2, RO], [480, 4, BL], [780, 3, GR]].map(([x, n, f]) => R(x - 130, 130, 260, 270, "#fff", 26, 9, `style="stroke:${f}"`) + xer(n, x, 58).map(a => ting("gulrot", a, 265, 1)).join("")).join(""), "Tre felt med gulrøtter") },
    { t: "Pass på! Det er lett å ta med alle når man er i gang. Husk tallet du skal stoppe på.", s: 6, f: () => fig(B.rom() + SEL() + A.puls(lapp(620, 250, "4", { s: 130, b: 220 }), .8, 4), "Selma peker på tallet fire") }
  ],
  les: {
    inn: "Å hente akkurat så mange noen ber om, er litt vanskeligere enn å telle. Du må huske tallet og stoppe i tide.",
    del: [
      ["Husk tallet", "Selma trenger **fire** epler. Si tallet høyt før du begynner: fire!", 0],
      ["Tell mens du legger", "Ta ett eple, og si «én». Ta ett til, og si «to». Slik fortsetter du.", 1],
      ["Stopp i tide", "Når du kommer til tallet du skulle ha, er du ferdig. Resten skal ligge igjen.", 2],
      ["Sjekk at det stemmer", "Tell en gang til. Ble det for mange? Legg én tilbake. Ble det for få? Hent én til.", 3]
    ],
    husk: ["Si tallet før du begynner.", "Ett tall for hver ting du legger ned.", "Stopp når du kommer til tallet."],
    ord: [["hente", "å gå og ta med noe"], ["akkurat", "verken for mange eller for få"], ["resten", "de som er igjen"]],
    gjor: ["«Kan du hente fire skjeer?» Be om små antall når dere dekker bord.", "La barnet handle: «Vi trenger tre bananer.»", "Lek butikk, og tell opp varer til hverandre."]
  }
});

/* ================= Flere og færre ================= */
gang("m0-flest", {
  film: [
    { t: "Her er to fat med jordbær. Hvor er det flest?", s: 4.5, f: () => fig(B.rom() + [[290, 6], [690, 3]].map(([x, n]) => E(x, 400, 170, 40, "#fff", 5) + xer(Math.ceil(n / 2), x, 82).concat(n > 3 ? xer(Math.floor(n / 2), x, 82) : xer(1, x, 1)).slice(0, n).map((a, i) => em("🍓", a, i < Math.ceil(n / 2) ? 400 : 330, 78)).join("")).join(""), "Seks jordbær på det ene fatet og tre på det andre") },
    { t: "Flest betyr flere enn alle de andre. Færrest betyr færre enn alle de andre.", s: 7, f: () => fig(B.ark("#ffe9ef") + [[170, 2, BL, "færrest"], [480, 6, RO, "flest"], [790, 4, GR, ""]].map(([x, n, f, t], i) => R(x - 135, 90, 270, 290, "#fff", 26, 5) + rk(n).map(k => ting("ball", x - 60 + (k % 2) * 120, 150 + Math.floor(k / 2) * 88, .95, f)).join("") + (t ? lapp(x, 450, t, { d: t === "flest" ? 1 : 3.6, s: 46, f: GU }) : "")).join(""), "Tre felt med to, seks og fire baller") },
    { t: "Er du usikker? Sett dem sammen to og to. Hver kanin får én gulrot.", s: 7, f: () => fig(B.eng() + xer(4, 400, 160).map((x, i) => ting("kanin", x, 220, 1.05) + A.flytt(ting("gulrot", x, 430, .9), { til: [0, -60], d: 1 + i * .7, v: .6 }) + TG(`<path d="M${x} 275V325" stroke="${GR}" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 14"/>`, 1.5 + i * .7, .3)).join("") + ting("gulrot", 800, 370, .9), "Fire kaniner får hver sin gulrot") },
    { t: "Én gulrot ble til overs. Da er det flere gulrøtter enn kaniner.", s: 5.5, f: () => fig(B.eng() + xer(4, 400, 160).map(x => ting("kanin", x, 220, 1.05) + ting("gulrot", x, 370, .9)).join("") + A.puls(ting("gulrot", 800, 370, .9), .6, 4) + TG(C(800, 370, 72, "none", 8, `style="stroke:${RO}"`), .6, .8) + lapp(780, 490, "én til overs", { d: 1.6, s: 34 }), "Én gulrot er til overs") },
    { t: "Får alle hver sin, og ingen blir igjen? Da er det like mange.", s: 5, f: () => fig(B.eng() + xer(4, 480, 180).map((x, i) => ting("kanin", x, 220, 1.05) + A.inn(ting("gulrot", x, 370, .9), .5 + i * .5)).join("") + hake(480, 480, 34, 3), "Fire kaniner og fire gulrøtter") },
    { t: "Hvor er det flest?", s: 3, valg: ["Elefantene", "Marihønene"], svar: 1, ja: "Ja! Det er fem marihøner og bare to elefanter.", nei: "Elefantene er store, men hvor mange er de? Tell!", f: () => fig(B.eng() + em("🐘", 180, 360, 230) + em("🐘", 420, 400, 230) + [[640, 280], [760, 330], [860, 270], [690, 420], [830, 430]].map(([x, y]) => em("🐞", x, y, 62)).join(""), "To store elefanter og fem små marihøner") },
    { t: "Store ting tar mye plass. Men det er antallet som teller, ikke størrelsen.", s: 5.5, f: () => fig(B.eng() + SEL() + lapp(520, 250, "🐘 2", { d: .6, s: 70, b: 240 }) + lapp(790, 250, "🐞 5", { d: 1.4, s: 70, b: 240, f: GU }), "To elefanter og fem marihøner") }
  ],
  les: {
    inn: "Vi kan finne ut hvor det er flest på to måter: Vi kan sette dem sammen to og to, eller vi kan telle.",
    del: [
      ["Flest og færrest", "**Flest** er der det er flere enn alle de andre stedene. **Færrest** er der det er færre enn alle de andre stedene.", 1],
      ["To og to", "Gi hver kanin én gulrot. Blir det gulrøtter til overs, er det **flere** gulrøtter enn kaniner. Slik kan du sammenligne uten å telle.", 3],
      ["Like mange", "Får alle hver sin, og ingen blir igjen? Da er det **like mange**.", 4],
      ["Ikke la deg lure", "To elefanter ser mye ut. Men fem marihøner er flere, selv om de er bitte små.", 5]
    ],
    husk: ["Sett sammen to og to, eller tell.", "Er det noen til overs, er det flest der.", "Store ting er ikke alltid flest."],
    ord: [["flest", "flere enn alle de andre"], ["færrest", "færre enn alle de andre"], ["til overs", "det som er igjen når alle har fått"]],
    gjor: ["Legg en skje til hver tallerken. Er det flest skjeer eller tallerkener?", "Sorter lekebiler og dyr. Hvor er det flest?", "Bruk ordet «færre» i hverdagen. Det er vanskeligere enn «flere»."]
  }
});

gang("m0-en-til-en", {
  film: [
    { t: "Det er bursdag! Alle barna skal få én ballong hver.", s: 5, f: () => fig(B.rom("#ffe3ee") + ["leo", "mira", "una"].map((n, i) => BARN(n, 230 + i * 250, 505, 1.55)).join("") + G(480, 150, 1.6, SC.kake()), "Tre barn og en kake") },
    { t: "Vi gir én og én. Én til Leo, én til Mira og én til Una.", s: 6.5, f: () => fig(B.rom("#ffe3ee") + ["leo", "mira", "una"].map((n, i) => BARN(n, 230 + i * 250, 505, 1.55, { h: [44, -112] }) + A.flytt(ting("ballong", 298 + i * 250, 200, 1.1, FA[i]), { fra: [0, -330], d: .8 + i * 1.4, v: 1.1 })).join(""), "Hvert barn får en ballong") },
    { t: "Alle fikk, og ingen ballonger ble igjen. Det var akkurat nok!", s: 5, f: () => fig(B.rom("#ffe3ee") + ["leo", "mira", "una"].map((n, i) => BARN(n, 230 + i * 250, 505, 1.55, { h: [44, -112], oye: "lukket" }) + ting("ballong", 298 + i * 250, 200, 1.1, FA[i])).join("") + hake(500, 90, 40, 1), "Alle barna har ballong") },
    { t: "Her er fire kaniner og tre gulrøtter. Er det nok til alle?", s: 3.5, valg: ["Ja, det er nok", "Nei, det mangler"], svar: 1, ja: "Riktig. Én kanin får ingen. Vi mangler én gulrot.", nei: "Gi én gulrot til hver kanin. Hvem får ikke?", f: () => fig(B.eng() + xer(4, 480, 200).map(x => ting("kanin", x, 230, 1.2)).join("") + rk(3).map(i => A.flytt(ting("gulrot", 180 + i * 200, 440, 1), { til: [0, -55], d: .8 + i * .6 })).join(""), "Fire kaniner og tre gulrøtter") },
    { t: "Vi henter én til. Nå har alle fått.", s: 5, f: () => fig(B.eng() + xer(4, 480, 200).map((x, i) => ting("kanin", x, 230, 1.2) + (i < 3 ? ting("gulrot", x, 385, 1) : hopp(ting("gulrot", x, 385, 1), { fra: [160, 60], d: .8, v: 1 }))).join("") + hake(480, 495, 30, 2.4), "Den siste kaninen får også gulrot") },
    { t: "Pass på! Ingen skal få to før alle har fått én.", s: 5.5, f: () => fig(B.eng() + SEL({ munn: "smil", h: [58, -96] }) + ting("kanin", 520, 330, 1.2) + ting("gulrot", 490, 460, .8) + ting("gulrot", 560, 460, .8) + ting("kanin", 780, 330, 1.2) + kryss(780, 465, 28, 1) + pil(610, 460, 720, 460, GR), "Den ene kaninen har to, og den andre har ingen") }
  ],
  les: {
    inn: "Skal alle få én hver, kan vi gi én og én til det er nok, eller til vi går tomme.",
    del: [
      ["Én til hver", "Gå fra den ene til den andre, og gi **én** til hver. Da ser du om det er nok til alle.", 1],
      ["Akkurat nok", "Fikk alle, og ble ingen igjen? Da er det like mange ballonger som barn.", 2],
      ["Ikke nok", "Er det noen som ikke fikk, **mangler** det noen. Er det noen igjen når alle har fått, har vi for mange.", 3],
      ["Hent det som mangler", "Tell hvor mange som ikke har fått. Så mange må du hente til.", 4]
    ],
    husk: ["Én til hver først.", "Tre barn trenger tre ballonger.", "Mangler noen, må vi hente flere."],
    ord: [["hver", "én og én, alle sammen"], ["nok", "så mange at alle får"], ["mangle", "at det ikke er nok"]],
    gjor: ["Dekk bord sammen: én tallerken, ett glass og én gaffel til hver.", "Gi hver bamse en kopp. Er det nok kopper?", "Spør: «Hvor mange sko trenger vi til to barn?»"]
  }
});

gang("m0-flere-enn", {
  film: [
    { t: "Omar har fem biler. Una har tre. Hvor mange flere har Omar?", s: 5.5, f: () => fig(B.rom("#e6f3ff") + BARN("omar", 130, 505, 1.35) + BARN("una", 830, 505, 1.35) + rk(5).map(i => ting("bil", 300 + (i % 2) * 125, 470 - Math.floor(i / 2) * 82, 1, BL)).join("") + rk(3).map(i => ting("bil", 680 - (i % 2) * 120, 470 - Math.floor(i / 2) * 82, 1, RO)).join(""), "Omar har fem biler og Una har tre") },
    { t: "Vi setter bilene på to rader, to og to sammen.", s: 6.5, f: () => fig(B.ark("#e9f4ff") + xer(5, 480, 165).map((x, i) => A.inn(ting("bil", x, 170, 1.15, BL), .4 + i * .2)).join("") + rk(3).map(i => A.inn(ting("bil", 150 + i * 165, 370, 1.15, RO), 1.6 + i * .3) + TG(`<path d="M${150 + i * 165} 215V318" stroke="${GR}" stroke-width="8" stroke-linecap="round" stroke-dasharray="1 16"/>`, 3 + i * .5, .3)).join(""), "Bilene står to og to") },
    { t: "To biler har ingen å stå sammen med. Derfor har Omar to flere.", s: 6, f: () => fig(B.ark("#e9f4ff") + xer(5, 480, 165).map(x => ting("bil", x, 170, 1.15, BL)).join("") + rk(3).map(i => ting("bil", 150 + i * 165, 370, 1.15, RO)).join("") + TG(R(560, 105, 340, 130, "none", 34, 8, `style="stroke:${RO}"`), .8, 1) + lapp(730, 370, "2 flere", { d: 2.2, s: 56, f: GU }), "De to bilene til overs har en ring rundt seg") },
    { t: "Vi kan også si at Una har to færre. Det er den samme forskjellen.", s: 5.5, f: () => fig(B.ark("#ffe9ef") + BARN("omar", 200, 480, 1.4) + BARN("una", 760, 480, 1.4) + lapp(200, 120, "2 flere", { d: .8, s: 44, f: "#cfe2ff" }) + lapp(760, 120, "2 færre", { d: 2.2, s: 44, f: "#ffd0c4" }) + SC.pil(400, 330, 560, 330, S) + SC.pil(560, 330, 400, 330, S), "Omar har to flere, og Una har to færre") },
    { t: "Eller tell opp fra det minste tallet. Fra tre til fem er det to hopp.", s: 7, f: () => fig(B.ark("#eafbe8") + `<path d="M90 340H870" stroke="${S}" stroke-width="7" stroke-linecap="round"/>` + rk(6).map(i => `<path d="M${130 + i * 140} 322v36" stroke="${S}" stroke-width="6"/>` + tx(130 + i * 140, 420, i, { s: 54, f: i === 3 || i === 5 ? RO : S })).join("") + [0, 1].map(i => TG(buepil(550 + i * 140, 690 + i * 140, 306, 62, BL), 1.4 + i * 1.4, .8) + boble(620 + i * 140, 185, i + 1, 2 + i * 1.4, BL, 30)).join(""), "Tallinje med to hopp fra tre til fem") },
    { t: "Det er fire frosker og tre fisker. Hvor mange flere frosker er det?", s: 3.5, valg: ["1", "3", "4"], svar: 0, ja: "Ja, én flere. Bare én frosk står alene.", nei: "Sett dem sammen to og to. Hvor mange frosker står alene?", f: () => fig(B.dam() + xer(4, 480, 190).map(x => ting("frosk", x, 200, 1.1)).join("") + rk(3).map(i => G(195 + i * 190, 400, 2, fisk(OR))).join(""), "Fire frosker og tre fisker") },
    { t: "Pass på! «Hvor mange flere» er ikke det samme som «hvor mange». Vi teller bare dem som er til overs.", s: 6.5, f: () => fig(B.strand() + SEL({ h: [58, -96] }) + xer(4, 640, 130).map((x, i) => i < 3 ? `<g opacity=".4">${ting("frosk", x, 410, 1)}</g>` : A.puls(ting("frosk", x, 410, 1), .8, 4)).join(""), "Bare den ene frosken som er til overs, telles") }
  ],
  les: {
    inn: "Når vi vet at det er flest på ett sted, kan vi finne ut hvor mange flere det er.",
    del: [
      ["Sett dem to og to", "Still tingene i to rader, så hver har én rett overfor seg. De som står alene, er **til overs**.", 1],
      ["Tell dem som er til overs", "To biler står alene. Da er det **to flere** i den raden.", 2],
      ["Flere og færre", "Har Omar to flere enn Una, har Una to **færre** enn Omar. Forskjellen er den samme.", 3],
      ["Tell opp", "Du kan også begynne på det minste tallet og telle opp til det største. Tell **hoppene**, ikke tallene.", 4]
    ],
    husk: ["Tell bare dem som er til overs.", "Flere og færre er samme forskjell, sett fra hver sin side."],
    ord: [["flere", "et større antall"], ["færre", "et mindre antall"], ["forskjell", "hvor mye det er imellom"]],
    gjor: ["Bygg to tårn. Hvor mange klosser høyere er det ene?", "Hvem har flest rosiner? Hvor mange flere?", "Sammenlign alderen til to barn med fingrene."]
  }
});
}
