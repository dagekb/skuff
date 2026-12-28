/* Gjennomgang av temaene i matte på førskolen, del 3: Mønster og sortering, Hvor er det?, Måle og sammenligne, og Pluss og minus i fortellinger */
{
const { TG, S, RO, BL, GR, GU, LI, OR, RS, FA, G, P, C, E, R, tx, em, rk, xer, B, lev, SEL, BARN, T0, ting, boble, tell, tallrad, form, pil, buepil, lapp, kryss, hake, hopp, haand, fig, fisk, mus, katt, hund, hus, tre } = SC;
const perler = (l, y, { d = .4, steg = .4, dx = 100, r = 42, midt = 480 } = {}) => `<path d="M${midt - l.length * dx / 2 - 20} ${y}H${midt + l.length * dx / 2 + 20}" stroke="#8d8aa3" stroke-width="7" stroke-linecap="round"/>` + xer(l.length, midt, dx).map((x, i) => l[i] === "?" ? C(x, y, r, "#fff", 5, 'stroke-dasharray="11 9"') + tx(x, y + r * .4, "?", { s: r * 1.2, f: RO }) : A.inn(C(x, y, r, l[i], 5) + E(x - r * .32, y - r * .36, r * .2, r * .13, "#fff", 0, 'opacity=".7"'), d + i * steg)).join("");
const ramme = (x, y, b, h, d, f = GR) => TG(R(x, y, b, h, "none", 30, 8, `style="stroke:${f}"`), d, .7);
const busk = (x, y, q = 1) => G(x, y, q, P("M-110 40C-150 0 -120 -50 -80 -48C-70 -100 -10 -110 10 -74C40 -104 100 -80 92 -40C136 -36 140 20 104 40Z", "#4fa65a", 5) + P("M-60 -10Q-44 4 -28 -10M10 -34Q26 -20 42 -34M44 8Q60 20 76 8", "none", 4));

/* ================= Mønster og sortering ================= */
gang("m0-monster", {
  film: [
    { t: "Selma trer perler på en snor. Rød, blå, rød, blå. Ser du at det gjentar seg?", s: 7, f: () => fig(B.strand() + SEL({ h: [60, -94] }) + perler([RO, BL, RO, BL, RO, BL], 270, { midt: 640, dx: 96, d: .6, steg: .55 }), "Røde og blå perler på en snor") },
    { t: "Noe som gjentar seg igjen og igjen, kaller vi et mønster. Finn biten som gjentar seg: rød, blå.", s: 8, f: () => fig(B.ark("#e9f4ff") + perler([RO, BL, RO, BL, RO, BL], 260, { dx: 135, r: 54, d: 0, steg: 0 }) + rk(3).map(i => ramme(84 + i * 270, 180, 252, 160, 1.6 + i * 1.3)).join(""), "Biten rød, blå har en ramme rundt seg tre ganger") },
    { t: "Hva kommer nå? Si mønsteret høyt!", s: 3.5, valg: ["Rød", "Blå", "Gul"], svar: 1, ja: "Ja, blå! Rød, blå, rød, blå, rød, blå.", nei: "Si det høyt: rød, blå, rød, blå, rød …", f: () => fig(B.ark("#fff0dc") + perler([RO, BL, RO, BL, RO, "?"], 260, { dx: 140, r: 56, d: .3, steg: .35 }), "Et mønster der den siste perlen mangler") },
    { t: "Biten kan være lengre. Her er den eple, eple, banan.", s: 7.5, f: () => fig(B.ark("#eafbe8") + xer(9, 480, 101).map((x, i) => A.inn(ting(i % 3 < 2 ? "eple" : "banan", x, 260, .78), .3 + i * .3)).join("") + rk(3).map(i => ramme(30 + i * 303, 185, 290, 150, 3.4 + i * .8)).join(""), "Mønsteret eple, eple, banan tre ganger") },
    { t: "Mønster finnes på klær, på tepper og på dyr. Se på sokkene!", s: 5.5, f: () => fig(B.rom() + BARN("mira", 170, 505) + [470, 760].map((x, k) => { const st = rk(6).map(i => `<rect x="${x - 90}" y="${70 + i * 44}" width="260" height="22" fill="${k ? GU : RO}"/>`).join(""), d = `M${x - 55} 70H${x + 45}V260Q${x + 50} 300 ${x + 110} 310Q${x + 135} 360 ${x + 90} 370H${x - 20}Q${x - 60} 360 ${x - 55} 300Z`; return `<clipPath id="gsokk${k}"><path d="${d}"/></clipPath><g clip-path="url(#gsokk${k})"><rect x="${x - 90}" y="60" width="280" height="330" fill="${k ? LI : "#fff"}"/>${st}</g>` + P(d, "none", 6); }).join(""), "To stripete sokker") },
    { t: "Pass på! Se på hele mønsteret, ikke bare på det siste bildet.", s: 5.5, f: () => fig(B.ark("#ffe9ef") + xer(5, 400, 125).map((x, i) => ting(i % 3 < 2 ? "eple" : "banan", x, 260, 1.05)).join("") + A.inn(ting("banan", 780, 260, 1.05), 2) + ramme(80, 170, 390, 170, .6) + pil(700, 260, 730, 260, "#8d8aa3", 6), "Eple, eple, banan, eple, eple, og så banan") }
  ],
  les: {
    inn: "Et mønster er noe som gjentar seg igjen og igjen. Når du har funnet biten som gjentar seg, vet du hva som kommer.",
    del: [
      ["Noe som gjentar seg", "Rød, blå, rød, blå, rød, blå. Det er et mønster, for det samme kommer om og om igjen.", 0],
      ["Finn biten", "Hvor begynner det på nytt? Biten her er **rød, blå**.", 1],
      ["Lengre biter", "Biten kan ha tre eller flere deler: **eple, eple, banan**.", 3],
      ["Se på alt", "Det holder ikke å se på det siste bildet. Etter et eple kan det komme et eple til, eller en banan. Hele mønsteret gir svaret.", 5]
    ],
    husk: ["Si mønsteret høyt.", "Finn biten som gjentar seg.", "Se fra begynnelsen."],
    ord: [["mønster", "noe som gjentar seg"], ["gjenta", "å gjøre det samme en gang til"], ["bit", "den delen som kommer igjen"]],
    gjor: ["Legg mønster med knapper, pasta eller klosser.", "Klapp et mønster: klapp, tramp, klapp, tramp.", "Let etter mønster på klær, tapet og gjerder."]
  }
});

gang("m0-monster-lag", {
  film: [
    { t: "I dag er vi mønsterdetektiver! Et mønster kan ha stor og liten.", s: 7, f: () => fig(B.ark("#f1ebff") + G(110, 480, 1.35, SC.person("una", { munn: "ler" })) + xer(6, 610, 115).map((x, i) => A.inn(form("sirkel", x, 270, i % 2 ? 26 : 54, i % 2 ? "oransje" : "lilla"), .6 + i * .5)).join(""), "Store og små sirkler annenhver gang") },
    { t: "Vi kan gjøre et mønster med kroppen også. Klapp, klapp, tramp. Bli med!", s: 9, f: () => fig(B.eng() + rk(6).map(i => A.inn(em(i % 3 < 2 ? "👏" : "🦶", 130 + i * 140, 290, 92) + tx(130 + i * 140, 360, i % 3 < 2 ? "klapp" : "tramp", { s: 32, hvit: true }), .8 + i * 1.1)).join(""), "Klapp, klapp, tramp to ganger") },
    { t: "Samme mønster kan lages med andre ting. To like og så én annen, begge steder.", s: 7.5, f: () => fig(B.ark("#eafbe8") + xer(6, 480, 140).map((x, i) => A.inn(ting(i % 3 < 2 ? "frosk" : "kylling", x, 160, .95), .3 + i * .15) + A.inn(ting("kloss", x, 380, 1.25, i % 3 < 2 ? BL : GU), 2.4 + i * .15)).join(""), "To rader med samme mønster") },
    { t: "Oi! Her er det en feil. Hvilken kloss er på feil plass?", s: 3.5, valg: ["Nummer 2", "Nummer 4", "Nummer 6"], svar: 1, ja: "Ja! Nummer fire skulle vært blå.", nei: "Si det høyt: rød, blå, rød … hva skulle komme nå?", f: () => fig(B.ark("#ffe9ef") + xer(6, 480, 140).map((x, i) => ting("kloss", x, 250, 1.7, i === 3 ? RO : i % 2 ? BL : RO) + tx(x, 380, i + 1, { s: 44 })).join(""), "Seks klosser i et mønster med én feil") },
    { t: "Vi bytter den ut. Nå er mønsteret helt igjen!", s: 5, f: () => fig(B.ark("#ffe9ef") + xer(6, 480, 140).map((x, i) => i === 3 ? A.ut(ting("kloss", x, 250, 1.7, RO), .6) + A.inn(ting("kloss", x, 250, 1.7, BL), 1.2) : ting("kloss", x, 250, 1.7, i % 2 ? BL : RO)).join("") + hake(480, 430, 40, 2.2), "Mønsteret er rettet") },
    { t: "Nå kan du lage ditt eget mønster. Velg to ting, og gjenta dem.", s: 5.5, f: () => fig(B.rom() + SEL() + xer(6, 640, 104).map((x, i) => A.inn(i % 2 ? em("🍂", x, 480, 82) : ting("stein", x, 460, .8), .5 + i * .4)).join(""), "Et mønster av steiner og blader") }
  ],
  les: {
    inn: "Mønster kan lages av størrelser, bevegelser og lyder, ikke bare av farger.",
    del: [
      ["Stor og liten", "Stor, liten, stor, liten. Her er det **størrelsen** som gjentar seg.", 0],
      ["Med kroppen", "Klapp, klapp, tramp. Gjør det mange ganger etter hverandre, så blir det et mønster.", 1],
      ["Samme mønster, andre ting", "Frosk, frosk, kylling har samme mønster som blå, blå, gul: **to like og så én annen**.", 2],
      ["Finn feilen", "Si mønsteret høyt mens du peker. Der stemmen og fingeren ikke er enige, er det feil.", 4]
    ],
    husk: ["Mønster kan være farge, form, størrelse, lyd eller bevegelse.", "Si det høyt for å finne feil."],
    ord: [["detektiv", "en som finner ut av ting"], ["annenhver", "først den ene, så den andre, hele tiden"], ["feil", "noe som ikke stemmer"]],
    gjor: ["Lag et mønster av steiner og blader på tur.", "Lag en feil i et mønster, og la barnet finne den. Bytt så roller.", "Dans et mønster: hopp, hopp, snurr."]
  }
});

const kurv = (x, y, f, t) => R(x - 150, y, 300, 170, "#fff", 26, 7, `style="stroke:${f}"`) + (t ? lapp(x, y + 170, t, { s: 32, f: "#fff" }) : "");
gang("m0-sortere", {
  film: [
    { t: "Oi, så mye rot! Skal vi rydde? Når vi legger like ting sammen, sorterer vi.", s: 6, f: () => fig(B.rom() + BARN("leo", 120, 505, 1.5, { munn: "o" }) + [["sirkel", 340, 470, "rod", 36], ["trekant", 440, 390, "gul", 40], ["sirkel", 560, 470, "gul", 30], ["trekant", 660, 400, "rod", 34], ["sirkel", 760, 480, "rod", 28], ["trekant", 860, 460, "gul", 42]].map(([t, x, y, f, q]) => form(t, x, y, q, f)).join(""), "Røde og gule former i et rot") },
    { t: "Vi kan sortere etter farge. De røde her, og de gule der.", s: 6.5, f: () => fig(B.ark("#e9f4ff") + kurv(260, 300, RO) + kurv(700, 300, GU) + [["sirkel", 170, 390, "rod", 36, 200, -260], ["trekant", 260, 390, "rod", 38, 300, -300], ["sirkel", 350, 390, "rod", 28, 90, -280], ["trekant", 610, 390, "gul", 38, -260, -290], ["sirkel", 700, 390, "gul", 32, -140, -240], ["trekant", 790, 390, "gul", 42, -80, -300]].map(([t, x, y, f, q, a, b], i) => A.flytt(form(t, x, y, q, f), { fra: [a, b], d: .8 + i * .55, v: .8 })).join(""), "Formene er sortert etter farge") },
    { t: "Eller etter form: sirkler her og trekanter der. Da spiller ikke fargen noen rolle.", s: 7, f: () => fig(B.ark("#eafbe8") + kurv(260, 300, BL) + kurv(700, 300, BL) + [["sirkel", 170, 390, "rod", 36, 200, -260], ["sirkel", 260, 390, "gul", 32, 300, -300], ["sirkel", 350, 390, "rod", 28, 90, -280], ["trekant", 610, 390, "gul", 38, -260, -290], ["trekant", 700, 390, "rod", 36, -140, -240], ["trekant", 790, 390, "gul", 42, -80, -300]].map(([t, x, y, f, q, a, b], i) => A.flytt(form(t, x, y, q, f), { fra: [a, b], d: .8 + i * .55, v: .8 })).join(""), "Formene er sortert etter form") },
    { t: "Vi kan også sortere etter størrelse: store for seg og små for seg.", s: 6, f: () => fig(B.rom() + [170, 320].map((x, i) => A.inn(ting("ball", x, 410, 1.7, FA[i]), .4 + i * .4)).join("") + [620, 720, 820].map((x, i) => A.inn(ting("ball", x, 450, .7, FA[i + 2]), 1.8 + i * .4)).join("") + lapp(245, 290, "store", { d: 1, s: 46 }) + lapp(720, 290, "små", { d: 3, s: 46 }), "Store og små baller hver for seg") },
    { t: "Hvor skal denne ligge når vi sorterer etter farge?", s: 3.5, valg: ["Hos de røde", "Hos de blå"], svar: 1, ja: "Ja! Den er blå, så den skal ligge hos de blå.", nei: "Se på fargen, ikke på formen.", f: () => fig(B.ark("#fff0dc") + kurv(250, 320, RO) + kurv(710, 320, BL) + form("trekant", 200, 410, 40, "rod") + form("trekant", 300, 410, 40, "rod") + form("sirkel", 660, 410, 36, "bla") + form("kvadrat", 760, 410, 36, "bla") + A.puls(form("trekant", 480, 150, 74, "bla"), .4, 3), "En blå trekant skal legges i en av to kurver") },
    { t: "Husk: Bestem deg for én ting å se på om gangen. Farge, form eller størrelse.", s: 6, f: () => fig(B.strand() + SEL({ h: [58, -96] }) + lapp(640, 150, "farge", { d: .5, s: 50, f: "#ffd0c4" }) + lapp(640, 270, "form", { d: 1.4, s: 50, f: "#cfe2ff" }) + lapp(640, 390, "størrelse", { d: 2.3, s: 50, f: "#c5efc3" }), "Farge, form eller størrelse") }
  ],
  les: {
    inn: "Å sortere er å legge sammen ting som er like på én måte. Det gjør vi når vi rydder.",
    del: [
      ["Etter farge", "Alle de røde for seg og alle de gule for seg. Formen spiller ingen rolle.", 1],
      ["Etter form", "Nå er sirklene for seg og trekantene for seg. Fargen spiller ingen rolle.", 2],
      ["Etter størrelse", "De store for seg og de små for seg.", 3],
      ["Velg én ting", "En stor rød ball kan ligge hos de store **eller** hos de røde. Derfor må du bestemme deg først.", 5]
    ],
    husk: ["Velg hva du skal se på: farge, form eller størrelse.", "De samme tingene kan sorteres på flere måter."],
    ord: [["sortere", "å legge sammen det som er likt"], ["lik", "samme slag"], ["ulik", "ikke samme slag"]],
    gjor: ["Sorter klesvasken sammen: sokker for seg og bukser for seg.", "Rydd bestikket på plass i skuffen.", "La barnet sortere leker på sin egen måte, og gjett hva det tenkte på."]
  }
});

/* ================= Hvor er det? ================= */
const KATT = (x, y, s = 1.45) => G(x, y, s, katt({ munn: "ler" })), HUND = (x, y, s = 1.35) => G(x, y, s, hund({ munn: "ler" }));
gang("m0-plassering", {
  film: [
    { t: "Pus elsker å gjemme seg. Kan du si hvor den er?", s: 5, f: () => fig(B.rom() + BARN("una", 140, 505) + G(600, 480, 1.6, T0.bord()) + KATT(860, 490), "En katt ved et bord") },
    { t: "Nå er pus på bordet. Den står oppå, og er borti bordet.", s: 6, f: () => fig(B.rom() + G(480, 490, 1.8, T0.bord()) + hopp(KATT(480, 310), { fra: [330, 170], d: .8, v: 1, h: 130 }) + lapp(150, 170, "på", { d: 2.2, s: 60, f: GU }), "Katten er på bordet") },
    { t: "Nå er pus under bordet. Den er lenger ned enn bordplata.", s: 6, f: () => fig(B.rom() + KATT(480, 495, 1.3) + G(480, 490, 1.8, T0.bord()) + TG(pil(150, 260, 150, 400, BL), 1.6, .6) + lapp(150, 170, "under", { d: 1, s: 54, f: GU }), "Katten er under bordet") },
    { t: "Bien flyr over bordet. Den er høyt oppe, og er ikke borti.", s: 6.5, f: () => fig(B.rom() + G(480, 490, 1.8, T0.bord()) + `<g class="b-flyt" style="--v:1.6s;--ax:40px;--ay:-14px">${ting("bie", 470, 130, 1.5)}</g>` + TG(pil(690, 290, 690, 150, BL), 1.6, .6) + lapp(160, 170, "over", { d: 1, s: 54, f: GU }), "En bie flyr over bordet") },
    { t: "Hunden er ved siden av esken. Frosken er i esken.", s: 7, f: () => fig(B.rom() + HUND(300, 490, 1.7) + ting("frosk", 620, 330, 1.35) + G(620, 440, 1.6, R(-60, -34, 120, 88, "#d9a066", 4, 4) + P("M-60 -34L-86 -50M60 -34L86 -50", "none", 9)) + lapp(290, 150, "ved siden av", { d: .8, s: 40, f: GU }) + lapp(570, 150, "i", { d: 3, s: 60, f: GU }), "En hund ved siden av en eske med en frosk i") },
    { t: "Hvor er ballen?", s: 3, valg: ["På bordet", "Under bordet", "Over bordet"], svar: 1, ja: "Ja, ballen er under bordet!", nei: "Se på bordplata. Er ballen lenger opp eller lenger ned?", f: () => fig(B.rom("#e6f3ff") + ting("ball", 480, 455, 1.2, RO) + G(480, 490, 1.8, T0.bord()), "En ball og et bord") },
    { t: "Pass på! Er den borti, er den på. Er det luft imellom, er den over.", s: 6.5, f: () => fig(B.ark("#eafbe8") + G(250, 480, 1.2, T0.bord()) + ting("ball", 250, 317, 1.1, RO) + lapp(250, 110, "på", { d: .8, s: 52, f: GU }) + G(710, 480, 1.2, T0.bord()) + ting("ballong", 710, 200, 1, BL) + lapp(870, 110, "over", { d: 2, s: 46, f: GU }), "En ball på et bord og en ballong over et bord") }
  ],
  les: {
    inn: "Små ord forteller hvor noe er. Med dem kan du forklare det så alle finner fram.",
    del: [
      ["På", "Katten er **på** bordet. Den står oppå og er borti.", 1],
      ["Under", "Katten er **under** bordet. Den er lenger ned enn bordplata.", 2],
      ["Over", "Bien er **over** bordet. Den er høyere oppe, og det er luft imellom.", 3],
      ["I og ved siden av", "Frosken er **i** esken. Hunden er **ved siden av** esken.", 4]
    ],
    husk: ["På: borti.", "Over: luft imellom.", "Under: lenger ned."],
    ord: [["på", "oppå og borti"], ["over", "høyere oppe, uten å være borti"], ["under", "lenger ned"], ["ved siden av", "like ved, på samme høyde"]],
    gjor: ["Gjem en bamse, og gi hint: «Den er under noe!»", "Be barnet legge ting på, under og ved siden av stolen.", "Bruk ordene når dere leter etter noe hjemme."]
  }
});

gang("m0-foran-bak", {
  film: [
    { t: "Vi leker gjemsel! Reven er bak busken. Busken skjuler nesten hele reven.", s: 6.5, f: () => fig(B.eng() + A.flytt(em("🦊", 520, 330, 170), { fra: [240, 40], d: .5, v: 1.2 }) + busk(520, 420, 1.6) + lapp(180, 150, "bak", { d: 2, s: 60, f: GU }), "En rev bak en busk") },
    { t: "Nå er reven foran busken. Vi ser hele reven, og den skjuler litt av busken.", s: 6.5, f: () => fig(B.eng() + busk(520, 340, 1.6) + em("🦊", 520, 480, 170) + lapp(180, 150, "foran", { d: 1, s: 60, f: GU }), "En rev foran en busk") },
    { t: "Kaninen står mellom katten og hunden. Det er én på hver side av den.", s: 6.5, f: () => fig(B.eng() + KATT(220, 480, 1.7) + A.puls(ting("kanin", 480, 390, 1.7), .8, 3) + HUND(750, 480, 1.7) + TG(pil(300, 180, 400, 270, BL), 2, .5) + TG(pil(660, 180, 560, 270, BL), 2, .5) + lapp(480, 130, "mellom", { d: 1.4, s: 52, f: GU }), "En kanin mellom en katt og en hund") },
    { t: "Sauene er innenfor gjerdet. Hunden er utenfor.", s: 6, f: () => fig(B.eng() + R(80, 250, 520, 240, "#a9dc93", 20, 0) + [[220, 370], [430, 430]].map(([x, y]) => em("🐑", x, y, 116)).join("") + rk(8).map(i => R(80 + i * 73, 440, 16, 70, "#c98f55", 4, 4) + R(80 + i * 73, 226, 16, 60, "#c98f55", 4, 4)).join("") + `<path d="M80 470H606M80 252H606M88 252V470M600 252V470" stroke="#c98f55" stroke-width="11"/>` + HUND(780, 480, 1.6) + lapp(340, 130, "innenfor", { d: .8, s: 42, f: GU }) + lapp(780, 210, "utenfor", { d: 2.6, s: 42, f: GU }), "To sauer innenfor et gjerde og en hund utenfor") },
    { t: "Hvem står mellom de to andre?", s: 3, valg: ["Leo", "Mira", "Una"], svar: 2, ja: "Ja! Una har én på hver side.", nei: "Se etter den som har noen på begge sider.", f: () => fig(B.eng() + ["leo", "una", "mira"].map((n, i) => BARN(n, 250 + i * 230, 460, 1.45) + lapp(250 + i * 230, 500, ["Leo", "Una", "Mira"][i], { s: 32 })).join(""), "Leo, Una og Mira ved siden av hverandre") },
    { t: "I en kø venter alle på det samme. Den som er nærmest huset, står foran de andre.", s: 6.5, f: () => fig(B.eng() + G(150, 430, 1.75, hus({ vindu: 2 })) + ["leo", "mira", "una"].map((n, i) => BARN(n, 390 + i * 190, 460, 1.35)).join("") + lapp(390, 150, "foran", { d: 1, s: 40, f: GU }) + lapp(770, 150, "bak", { d: 2.4, s: 40, f: GU }) + TG(pil(780, 80, 330, 80, GR), .3, .8), "Tre barn i kø foran et hus") }
  ],
  les: {
    inn: "Her lærer du ord for hvor noen står i forhold til andre.",
    del: [
      ["Bak", "Står reven **bak** busken, skjuler busken en del av reven.", 0],
      ["Foran", "Står reven **foran** busken, ser vi hele reven.", 1],
      ["Mellom", "**Mellom** betyr at det er én på hver side.", 2],
      ["Innenfor og utenfor", "Sauene er på innsiden av gjerdet: **innenfor**. Hunden er på den andre siden: **utenfor**.", 3],
      ["I en kø", "Den som er nærmest det alle venter på, står **foran**. Den neste står **bak**.", 5]
    ],
    husk: ["Bak er skjult.", "Mellom har noen på hver side.", "I en kø er foran nærmest det vi venter på."],
    ord: [["foran", "nærmest den som ser"], ["bak", "på den andre siden, lengre unna"], ["mellom", "med noe på hver side"], ["innenfor", "på innsiden"]],
    gjor: ["Lek gjemsel, og fortell etterpå hvor dere gjemte dere.", "Hvem sitter mellom hvem ved middagsbordet?", "Still opp figurer, og ta bilde. Hvem står foran, og hvem står bak?"]
  }
});

/* ================= Måle og sammenligne ================= */
const taarn = (n, x, y, f, s = 50, d) => rk(n).map(i => { const k = G(x, y - s / 2 - i * s, s / 58, T0.kloss(f)); return d === undefined ? k : A.inn(k, d + i * .18); }).join("");
const slange = (x, y, l, f, rett) => `<path d="${rett ? `M${x} ${y}H${x + l}` : `M${x} ${y}` + rk(Math.round(l / 100)).map(() => "q25 -56 50 0t50 0").join("")}" fill="none" stroke="${S}" stroke-width="42" stroke-linecap="round" stroke-linejoin="round"/><path d="${rett ? `M${x} ${y}H${x + l}` : `M${x} ${y}` + rk(Math.round(l / 100)).map(() => "q25 -56 50 0t50 0").join("")}" fill="none" stroke="${f}" stroke-width="32" stroke-linecap="round" stroke-linejoin="round"/>` + C(x + 2, y - 5, 6, "#fff", 2) + C(x + 1, y - 5, 2.6, S, 0) + `<path d="M${x - 18} ${y + 4}h-20l-8-6m8 6l-8 6" fill="none" stroke="${RO}" stroke-width="4"/>`;
gang("m0-storst", {
  film: [
    { t: "Hvem er størst, og hvem er minst?", s: 5, f: () => fig(B.eng() + A.inn(em("🐘", 250, 440, 330), .2) + A.inn(em("🐖", 580, 440, 150), .8) + A.inn(em("🐁", 810, 440, 66), 1.4), "En elefant, en gris og en mus") },
    { t: "Elefanten er størst. Den er større enn alle de andre. Musa er minst.", s: 6.5, f: () => fig(B.eng() + em("🐘", 250, 440, 330) + em("🐖", 580, 440, 150) + em("🐁", 810, 440, 66) + lapp(250, 70, "størst", { d: .7, s: 46, f: GU }) + lapp(810, 290, "minst", { d: 3, s: 46, f: GU }), "Elefanten er størst og musa er minst") },
    { t: "Vil vi vite hva som er lengst, må tingene begynne på samme sted.", s: 7.5, f: () => fig(B.ark("#e9f4ff") + TG(`<path d="M150 70V470" stroke="${GR}" stroke-width="9" stroke-dasharray="16 13" fill="none"/>`, .3, .5) + A.flytt(ting("blyant", 170, 170, 1.5, 300, GU), { fra: [170, 0], d: 1, v: 1 }) + ting("blyant", 170, 370, 1.5, 390, BL) + lapp(860, 370, "lengst", { d: 3, s: 34, f: GU, b: 150 }), "To blyanter som begynner på samme strek") },
    { t: "Tårnet som når lengst opp, er høyest. Det som er kortest, er lavest.", s: 6.5, f: () => fig(B.rom("#e6f3ff") + taarn(3, 220, 470, RO, 58, .3) + taarn(6, 480, 470, BL, 58, .3) + taarn(4, 740, 470, GR, 58, .3) + lapp(480, 70, "høyest", { d: 2, s: 40, f: GU }) + lapp(220, 230, "lavest", { d: 3.4, s: 40, f: GU }), "Tre tårn med ulik høyde") },
    { t: "Vi kan stille dem på rekke, fra minst til størst.", s: 6, f: () => fig(B.eng() + [[-260, 0], [130, 0], [-130, 0], [260, 0]].map((f, i) => A.flytt(ting("ball", 150 + i * 215, 400 - i * 22, .7 + i * .55, FA[i]), { fra: [f[0], f[1]], d: .8, v: 1.8 })).join(""), "Fire baller fra minst til størst") },
    { t: "Hvilken slange er lengst?", s: 3.5, valg: ["Den grønne", "Den røde"], svar: 0, ja: "Ja, den grønne! Den er krokete, så den er lengre enn den ser ut.", nei: "Tenk deg at du strekker ut den krokete slangen.", f: () => fig(B.ark("#fff0dc") + slange(180, 210, 600, "#58b368") + slange(180, 390, 600, "#ef7a63", true), "En krokete og en rett slange") },
    { t: "Strekk den ut før du måler. Da ser du hvor lang den egentlig er!", s: 6, f: () => fig(B.ark("#fff0dc") + A.ut(slange(90, 210, 600, "#58b368"), 1, .3) + A.voks(slange(90, 210, 780, "#58b368", true), "hoyre", 1.3, 1) + slange(90, 390, 600, "#ef7a63", true), "Den grønne slangen er strukket ut og er lengst") }
  ],
  les: {
    inn: "Når vi sammenligner, ser vi på to eller flere ting og finner ut hva som er størst, lengst eller høyest.",
    del: [
      ["Størst og minst", "Den **største** er større enn alle de andre. Den **minste** er mindre enn alle de andre.", 1],
      ["Lengst og kortest", "Legg tingene slik at de begynner på **samme sted**. Den som stikker lengst ut, er lengst.", 2],
      ["Høyest og lavest", "Tårnene må stå på det samme gulvet. Da er det lett å se hvem som når lengst opp.", 3],
      ["På rekke", "Begynn med den minste, og finn den som er litt større, helt til du har den største.", 4],
      ["Krokete ting", "En krokete slange er lengre enn den ser ut. Strekk den ut før du sammenligner.", 6]
    ],
    husk: ["Begynn på samme sted når du måler lengde.", "Strekk ut det som er krokete."],
    ord: [["lengst", "den som har størst lengde"], ["høyest", "den som når lengst opp"], ["sammenligne", "å se på forskjellen mellom ting"]],
    gjor: ["Still skoene til familien fra minst til størst.", "Hvem har lengst hånd? Legg dem mot hverandre, og begynn ved håndleddet.", "Bygg to tårn, og finn ut hvilket som er høyest."]
  }
});

const klossrad = (x, y, n, { d, s = 78, hull = 0, f = BL, nr = true } = {}) => rk(n).map(i => { const X = x + s / 2 + i * (s + hull); return (d === undefined ? ting("kloss", X, y, s / 58, f) : A.inn(ting("kloss", X, y, s / 58, f), d + i * .45)) + (nr ? boble(X, y + 82, i + 1, (d || 0) + n * .45 + .4 + i * .55, RO, 26) : ""); }).join("");
gang("m0-lengde", {
  film: [
    { t: "Hvor lang er blyanten? Vi kan måle den med klosser!", s: 5, f: () => fig(B.rom() + BARN("leo", 130, 505) + ting("blyant", 340, 260, 1.6, 340, GU) + rk(3).map(i => ting("kloss", 420 + i * 120, 450, 1.1, BL)).join(""), "En blyant og noen klosser") },
    { t: "Legg klossene på rad under blyanten. Begynn der blyanten begynner. Så teller vi: én, to, tre, fire, fem.", s: 9, f: () => fig(B.ark("#e9f4ff") + ting("blyant", 291, 170, 1, 369, GU) + klossrad(270, 270, 5, { d: 1.2 }), "Blyanten er fem klosser lang") },
    { t: "Nå kan vi sammenligne ting som ikke ligger sammen. Fem klosser er lengre enn tre.", s: 7, f: () => fig(B.ark("#eafbe8") + ting("blyant", 151, 110, 1, 369, GU) + klossrad(130, 185, 5, { nr: false, d: .3 }) + lapp(720, 160, "5 klosser", { d: 2.6, s: 40, f: GU }) + R(130, 325, 234, 46, RS, 14, 4) + klossrad(130, 420, 3, { nr: false, d: 3, f: GR }) + lapp(560, 400, "3 klosser", { d: 4.6, s: 40 }), "Fem klosser og tre klosser") },
    { t: "Hvor mange klosser lang er fisken?", s: 3.5, valg: ["3", "4", "5"], svar: 1, ja: "Ja, fire klosser!", nei: "Tell klossene under fisken.", f: () => fig(B.ark("#fff0dc") + `<path d="M324 150Q380 70 500 84Q590 96 620 130L680 90V230L620 190Q590 236 480 240Q380 236 324 160Z" fill="${OR}" stroke="${S}" stroke-width="6" stroke-linejoin="round"/>` + C(390, 145, 11, S, 0) + klossrad(324, 330, 4, { s: 89, nr: false, f: BL }), "En fisk med fire klosser under") },
    { t: "Pass på! Klossene må ligge tett inntil hverandre. Her er det hull, og da blir det feil.", s: 7, f: () => fig(B.ark("#ffe9ef") + ting("blyant", 291, 170, 1, 369, GU) + klossrad(270, 270, 3, { s: 78, hull: 78, nr: false }) + rk(2).map(i => TG(E(387 + i * 156, 270, 36, 52, "none", 8, `style="stroke:${RO}"`), 1 + i * .8, .5)).join("") + kryss(480, 420, 40, 3), "Klosser med hull imellom") }
  ],
  les: {
    inn: "Å måle er å finne ut hvor lang, høy eller bred en ting er. Vi trenger ikke linjal. Klosser, skritt og hender virker også.",
    del: [
      ["Klosser på rad", "Legg klosser langs tingen. Begynn akkurat der tingen begynner, og stopp der den slutter. Tell klossene.", 1],
      ["Sammenlign", "Er blyanten 5 klosser og viskelæret 3 klosser, er blyanten **lengst**. Du trenger ikke å legge dem ved siden av hverandre.", 2],
      ["Tett i tett", "Er det hull mellom klossene, får du for få. Ligger de oppå hverandre, får du for mange.", 4],
      ["Like klosser", "Alle klossene må være like store. Ellers kan vi ikke sammenligne."]
    ],
    husk: ["Begynn der tingen begynner.", "Klossene skal ligge tett.", "Bruk like store klosser."],
    ord: [["måle", "å finne ut hvor lang eller stor noe er"], ["lang", "langt fra den ene enden til den andre"], ["tett", "uten mellomrom"]],
    gjor: ["Hvor mange føtter lang er stua? Sett hælen rett foran tåa.", "Mål bordet med hender. Får barnet og den voksne samme svar? Hvorfor ikke?", "Tegn rundt barnet på et stort ark, og mål med klosser."]
  }
});

const vekt = (v, h, helling = 0, d = .6) => { const g = 16 * helling, a = x => 200 + x * Math.sin(g * Math.PI / 180) * 1; const skaal = (x, inni) => `<path d="M${x} ${rd(a(x - 480))}L${x - 80} ${rd(a(x - 480) + 120)}M${x} ${rd(a(x - 480))}L${x + 80} ${rd(a(x - 480) + 120)}" stroke="${S}" stroke-width="4"/>` + G(x, a(x - 480) + 120, 1, inni) + P(`M${x - 100} ${rd(a(x - 480) + 118)}H${x + 100}Q${x + 80} ${rd(a(x - 480) + 170)} ${x} ${rd(a(x - 480) + 170)}Q${x - 80} ${rd(a(x - 480) + 170)} ${x - 100} ${rd(a(x - 480) + 118)}Z`, GU, 5);
  const alt = (inni, x) => skaal(x, inni); return R(468, 190, 24, 300, "#8d8aa3", 6, 5) + R(360, 480, 240, 28, "#8d8aa3", 10, 5) + `<path d="M230 ${rd(a(-250))}L730 ${rd(a(250))}" stroke="${S}" stroke-width="22" stroke-linecap="round"/><path d="M230 ${rd(a(-250))}L730 ${rd(a(250))}" stroke="${OR}" stroke-width="13" stroke-linecap="round"/>` + C(480, 200, 17, RO, 5) + alt(v, 230) + alt(h, 730); };
gang("m0-tyngde", {
  film: [
    { t: "Omar løfter en stein. Uff, den er tung! Mira løfter en fjær. Den er lett.", s: 7, f: () => fig(B.eng() + BARN("omar", 260, 500, 1.5, { munn: "o", h: [50, -96] }) + ting("stein", 380, 300, 1.4) + BARN("mira", 660, 500, 1.5, { h: [50, -112] }) + `<g class="b-flyt" style="--v:2.6s;--ay:-16px">${ting("fjaer", 790, 270, 1.4)}</g>` + lapp(400, 150, "tung", { d: 1, s: 44, f: GU }) + lapp(640, 150, "lett", { d: 3.6, s: 44, f: GU }), "Omar med en stein og Mira med en fjær") },
    { t: "En skålvekt viser hva som er tyngst. Den tyngste siden går ned.", s: 7, f: () => fig(B.ark("#e9f4ff") + A.rekke([[vekt("", ""), 1.6], [vekt(ting("stein", 0, -36, 1.3), ting("fjaer", 0, -48, 1.2), -1), 4]]) + TG(pil(70, 210, 70, 390), 2.6, .6), "Skålvekt der steinen er tyngst") },
    { t: "Er det like tungt på begge sider, står vekta rett.", s: 5.5, f: () => fig(B.ark("#eafbe8") + vekt(ting("eple", 0, -42, 1.2), ting("eple", 0, -42, 1.2, GR)) + lapp(480, 80, "like tungt", { d: 1.2, s: 40, f: GU }), "Skålvekt med ett eple på hver side") },
    { t: "Hva er tyngst?", s: 3.5, valg: ["Bilen", "Ballen"], svar: 1, ja: "Ja, ballen! Den siden er nede.", nei: "Hvilken side har gått ned?", f: () => fig(B.ark("#fff0dc") + vekt(ting("bil", 0, -32, 1.1), ting("ball", 0, -44, 1.2, RO), 1), "Skålvekt der ballen er nederst") },
    { t: "Vi kan måle med klosser. Eplet veier like mye som fire klosser.", s: 6.5, f: () => fig(B.ark("#f1ebff") + vekt(ting("eple", 0, -42, 1.2), [[-32, -24], [32, -24], [-32, -72], [32, -72]].map(([x, y], i) => A.inn(ting("kloss", x, y, .8, FA[i]), .8 + i * .6)).join("")) + lapp(730, 110, "4", { d: 3.4, s: 60, f: GU }), "Et eple veier like mye som fire klosser") },
    { t: "Pass på! Noe som er stort, er ikke alltid tungt. Ballongen er stor, men steinen er tyngst.", s: 7, f: () => fig(B.ark("#ffe9ef") + vekt(ting("stein", 0, -28, 1), ting("ballong", 0, -130, 1.9, BL), -1), "En liten stein er tyngre enn en stor ballong") }
  ],
  les: {
    inn: "Noen ting er tunge, og noen er lette. Du kan kjenne det i hendene, og du kan se det på en vekt.",
    del: [
      ["Kjenn etter", "Løft én ting i hver hånd. Den som drar mest nedover, er **tyngst**.", 0],
      ["Skålvekta", "Legg én ting i hver skål. Den **tyngste** siden går ned, og den letteste går opp.", 1],
      ["Like tungt", "Står vekta rett, veier de to sidene like mye.", 2],
      ["Mål med klosser", "Legg klosser i den ene skåla til vekta står rett. Da vet du hvor mange klosser tingen veier.", 4],
      ["Stort er ikke alltid tungt", "En stor ballong er full av luft og veier nesten ingenting. En liten stein kan være mye tyngre.", 5]
    ],
    husk: ["Den tyngste siden går ned.", "Rett vekt betyr like tungt.", "Størrelsen forteller ikke hvor tungt det er."],
    ord: [["tung", "veier mye"], ["lett", "veier lite"], ["vekt", "noe vi måler tyngde med"]],
    gjor: ["Gjett først, og løft etterpå: Hva er tyngst, melka eller brødet?", "Lag en vekt av en kleshenger og to poser.", "Finn noe stort og lett, og noe lite og tungt."]
  }
});

const nr = (x, y, n, d) => boble(x, y, n, d, FA[n - 1], 36);
gang("m0-tid", {
  film: [
    { t: "Først er det et egg. Etterpå kommer kyllingen ut!", s: 7, f: () => fig(B.eng() + A.ut(ting("egg", 480, 330, 3), 2.6, .2) + A.inn(ting("kylling", 480, 250, 2.6), 2.9, .7) + A.vis(G(480, 330, 3, `<g>${P("M-30 6L-20 -4L-10 8L0 -4L10 8L20 -4L30 6C30 30 16 42 0 42C-16 42 -30 30 -30 6Z", "#fff8ea", 4)}</g>`), 2.7, .2), "En kylling kommer ut av et egg") },
    { t: "Ting skjer i en rekkefølge. Først, etterpå og til slutt.", s: 8, f: () => fig(B.ark("#eafbe8") + [["🌱", "først"], ["🌷", "etterpå"], ["💐", "til slutt"]].map(([e, t], i) => A.inn(R(50 + i * 300, 110, 260, 260, "#fff", 28, 5) + em(e, 180 + i * 300, 300, 150), .4 + i * 1.8) + lapp(180 + i * 300, 440, t, { d: .9 + i * 1.8, s: 40, f: GU })).join("") + [0, 1].map(i => TG(pil(314 + i * 300, 240, 344 + i * 300, 240), 1.9 + i * 1.8, .3)).join(""), "En spire, en blomst og en bukett") },
    { t: "Slik er det om morgenen også: Du våkner, du kler på deg, og så går du ut.", s: 8.5, f: () => fig(B.ark("#e9f4ff") + ["🛏️", "👕", "🎒"].map((e, i) => A.inn(R(50 + i * 300, 130, 260, 260, "#fff", 28, 5) + em(e, 180 + i * 300, 320, 150), .4 + i * 2) + nr(180 + i * 300, 100, i + 1, .8 + i * 2)).join(""), "Seng, genser og sekk") },
    { t: "Hva gjør du først?", s: 3.5, valg: ["Tar på sokker", "Tar på sko"], svar: 0, ja: "Ja! Først sokkene, så skoene.", nei: "Prøv å tenke deg det. Får du sokkene på utenpå skoene?", f: () => fig(B.rom() + BARN("leo", 180, 505) + em("🧦", 520, 380, 190) + em("👟", 780, 380, 190), "Sokker og sko") },
    { t: "Noe tar kort tid, som å klappe. Noe tar lang tid, som å sove en hel natt.", s: 7.5, f: () => fig(B.natt() + R(60, 90, 360, 330, "#fff6df", 30, 5) + em("👏", 240, 310, 170) + lapp(240, 450, "kort tid", { d: .8, s: 40, f: GU }) + R(540, 90, 360, 330, "#fff6df", 30, 5) + em("😴", 720, 310, 170) + lapp(720, 450, "lang tid", { d: 3, s: 40, f: GU }), "Klapping tar kort tid, søvn tar lang tid") },
    { t: "I går er forbi. I dag er nå. I morgen kommer etter at du har sovet i natt.", s: 8, f: () => fig(B.ark("#fff0dc") + [["i går", "#d9d2f3"], ["i dag", GU], ["i morgen", "#c5efc3"]].map(([t, f], i) => A.inn(R(40 + i * 300, 170, 270, 190, f, 30, 5) + tx(175 + i * 300, 285, t, { s: 50 }), .4 + i * 2)).join(""), "I går, i dag og i morgen") }
  ],
  les: {
    inn: "Tid handler om hva som skjer først, hva som skjer etterpå, og hvor lenge noe varer.",
    del: [
      ["Først og etterpå", "Det må være et egg **før** det kan bli en kylling. Kyllingen kommer **etterpå**.", 0],
      ["Til slutt", "Det siste som skjer, sier vi skjer **til slutt**.", 1],
      ["Hver dag", "Mange ting gjør vi i den samme rekkefølgen hver dag.", 2],
      ["Kort og lang tid", "Å klappe tar **kort** tid. Å sove en natt tar **lang** tid.", 4],
      ["I går, i dag, i morgen", "**I går** er dagen før denne. **I morgen** er dagen etter denne.", 5]
    ],
    husk: ["Først skjer før alt det andre.", "Til slutt er det siste.", "Rekkefølgen kan være viktig."],
    ord: [["først", "før alt det andre"], ["etterpå", "når det første er ferdig"], ["til slutt", "aller sist"]],
    gjor: ["Fortell om dagen sammen: Hva gjorde vi først?", "Lag tre tegninger fra en historie, og legg dem i riktig rekkefølge.", "Ta tiden: Hva tar lengst tid, å pusse tennene eller å ta på jakka?"]
  }
});

/* ================= Pluss og minus i fortellinger ================= */
const grein = P("M0 380Q480 340 960 390L960 414Q480 368 0 404Z", "#9a6a42", 5) + P("M120 372Q150 330 200 326M760 366Q800 320 850 330", "none", 9, 'style="stroke:#9a6a42"') + E(208, 322, 22, 12, GR, 3) + E(860, 326, 22, 12, GR, 3);
gang("m0-tallvenner-5", {
  film: [
    { t: "Noen tall er gode venner. Tallvenner til fem er to tall som blir fem til sammen.", s: 7, f: () => fig(B.ark("#ffe9ef") + BARN("leo", 170, 480, 1.5) + BARN("mira", 790, 480, 1.5) + tallrad([3, 2], 250, { d: .8, steg: 1, dx: 190, s: 100 }) + lapp(480, 440, "5", { d: 3, s: 64, f: GU }), "Tallene 3 og 2 er tallvenner til 5") },
    { t: "Her er tre røde og to blå klosser. Det blir fem!", s: 6.5, f: () => fig(B.ark("#e9f4ff") + xer(5, 480, 142).map((x, i) => A.inn(ting("kloss", x, 220, 2.2, i < 3 ? RO : BL), .4 + i * .45 + (i > 2 ? .5 : 0))).join("") + lapp(338, 380, "3", { d: 2, s: 64 }) + lapp(693, 380, "2", { d: 3.4, s: 64 }) + `<path d="M130 312H545M620 312H765" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`, "Tre røde og to blå klosser") },
    { t: "Prøv med hånda! Bøy ned én finger. Fire er oppe, og én er nede.", s: 7, f: () => fig(B.eng() + A.rekke([[haand(5, 480, 330, 2.1), 2.2], [haand(4, 480, 330, 2.1), 4]]) + lapp(200, 200, "4 oppe", { d: 3, s: 44 }) + lapp(770, 380, "1 nede", { d: 4, s: 44 }), "En hånd med fire fingre oppe") },
    { t: "Her er alle vennene: null og fem, én og fire, to og tre, tre og to, fire og én, fem og null.", s: 12, f: () => fig(B.ark("#eafbe8") + rk(6).map(r => rk(5).map(i => A.inn(ting("kloss", 330 + i * 76, 62 + r * 84, 1.16, i < r ? RO : BL), .4 + r * 1.5)).join("") + A.inn(tx(230, 84 + r * 84, r, { s: 56, f: RO }) + tx(740, 84 + r * 84, 5 - r, { s: 56, f: BL }), .4 + r * 1.5)).join(""), "Alle måter å dele fem på") },
    { t: "Vi har tre epler og skal ha fem. Hvor mange mangler?", s: 4, valg: ["1", "2", "3"], svar: 1, ja: "Ja, to! Tre og to er fem.", nei: "Tell videre fra tre: fire, fem. Hvor mange var det?", f: () => fig(B.rom() + xer(5, 480, 165).map((x, i) => i < 3 ? ting("eple", x, 290, 1.5) : C(x, 290, 62, "#ffffff80", 5, 'stroke-dasharray="13 11"')).join(""), "Tre epler og to tomme plasser") },
    { t: "Vennene kan bytte plass. Tre og to er fem, og to og tre er også fem.", s: 7, f: () => fig(B.ark("#f1ebff") + xer(5, 480, 142).map((x, i) => ting("kloss", x, 160, 2, i < 3 ? RO : BL) + A.inn(ting("kloss", x, 390, 2, i < 2 ? BL : RO), 1.6 + i * .3)).join("") + pil(480, 245, 480, 300, GR), "3 og 2, og 2 og 3") }
  ],
  les: {
    inn: "Tallvenner er to tall som blir et bestemt tall til sammen. Vi begynner med vennene til fem, for du har fem fingre på hver hånd.",
    del: [
      ["To tall som blir fem", "**3** og **2** er tallvenner. Til sammen er de 5.", 1],
      ["Bruk hånda", "Bøy ned noen fingre. De som er oppe, og de som er nede, er alltid fem til sammen.", 2],
      ["Alle vennene", "Når det ene tallet blir én større, blir det andre én mindre. Se på klossene: Det er alltid fem på hver rad.", 3],
      ["Bytt plass", "Det spiller ingen rolle hvem som kommer først. 3 og 2 er like mye som 2 og 3.", 5]
    ],
    husk: ["0 og 5, 1 og 4, 2 og 3 er tallvenner til fem.", "Vennene kan bytte plass."],
    ord: [["til sammen", "når vi legger alt i én haug"], ["mangle", "det som må til for å få nok"], ["bytte plass", "å ta plassen til hverandre"]],
    gjor: ["Gjem noen av fem knapper i hånda. Hvor mange er borte?", "Spør: «Jeg har fire. Hvor mange til for å få fem?»", "Kast to terninger, og rop når det blir fem."]
  }
});

gang("m0-pluss-historie", {
  film: [
    { t: "Tre fugler sitter på en grein og synger.", s: 5, f: () => fig(B.eng() + grein + rk(3).map(i => lev(ting("fugl", 180 + i * 140, 318, 1.15, [BL, RO, LI][i]), 1.6 + i * .3)).join("") + em("🎵", 300, 200, 60) + em("🎶", 480, 180, 60), "Tre fugler på en grein") },
    { t: "Så kommer det to til!", s: 5, f: () => fig(B.eng() + grein + rk(3).map(i => ting("fugl", 180 + i * 140, 318, 1.15, [BL, RO, LI][i])).join("") + rk(2).map(i => A.flytt(ting("flyfugl", 640 + i * 150, 318, 1.15, [GR, OR][i]), { fra: [380, -280], d: .6 + i * .9, v: 1.5 })).join(""), "To fugler til lander på greina") },
    { t: "Hvor mange er det nå? Vi teller alle sammen: én, to, tre, fire, fem.", s: 7.5, f: () => fig(B.eng() + grein + rk(5).map(i => A.puls(ting("fugl", 180 + i * 150, 318, 1.15, [BL, RO, LI, GR, OR][i]), .6 + i * .9, 1) + boble(180 + i * 150, 215, i + 1, .7 + i * .9, RO, 32)).join(""), "Fem fugler blir telt") },
    { t: "Et triks: Du vet at det var tre. Da kan du telle videre: tre, og så fire, fem.", s: 7.5, f: () => fig(B.eng() + grein + rk(5).map(i => ting("fugl", 180 + i * 150, 318, 1.15, [BL, RO, LI, GR, OR][i])).join("") + TG(E(330, 320, 225, 78, "none", 8, `style="stroke:${GR}"`), .6, .8) + boble(330, 185, 3, 1.4, GR, 42) + boble(630, 205, 4, 3, RO, 36) + boble(780, 205, 5, 4.2, RO, 36), "Tre, og så fire og fem") },
    { t: "Når noen kommer til, blir det flere. Det kan vi skrive slik: tre pluss to.", s: 6.5, f: () => fig(B.ark("#fff0dc") + tx(300, 330, 3, { s: 200, f: BL }) + A.inn(tx(480, 320, "+", { s: 170 }), .8) + A.inn(tx(660, 330, 2, { s: 200, f: OR }), 1.5) + SEL({}, 110, 530, 1.1) + lapp(480, 440, "blir 5", { d: 3, s: 56, f: GU }), "3 + 2") },
    { t: "To barn leker ute. Så kommer det to til. Hvor mange er det nå?", s: 4.5, valg: ["3", "4", "5"], svar: 1, ja: "Ja, fire barn!", nei: "Begynn på to, og tell videre: tre …", f: () => fig(B.eng() + BARN("leo", 230, 490, 1.4) + BARN("una", 400, 490, 1.4) + A.flytt(BARN("mira", 620, 490, 1.4), { fra: [420, 0], d: .8, v: 1.6 }) + A.flytt(BARN("omar", 800, 490, 1.4), { fra: [420, 0], d: 1.2, v: 1.6 }), "To barn får besøk av to til") }
  ],
  les: {
    inn: "Pluss begynner med en fortelling: Noen er der, og så kommer det noen til.",
    del: [
      ["Fortellingen", "Tre fugler sitter på en grein. Så kommer det **to til**.", 1],
      ["Tell alle", "Du kan telle alle fra begynnelsen: 1, 2, 3, 4, 5. Det er blitt fem.", 2],
      ["Tell videre", "Du vet at det var tre. Da kan du begynne der, og telle videre: **4, 5**.\nPass på: Det neste tallet er fire, ikke tre.", 3],
      ["Plusstegnet", "Når noen kommer til, skriver vi et **plusstegn**: 3 + 2.", 4]
    ],
    husk: ["Når noen kommer, blir det flere.", "Tell videre fra det du vet."],
    ord: [["pluss", "å legge til"], ["til sammen", "alle på en gang"], ["flere", "et større antall"]],
    gjor: ["Fortell små historier ved middagsbordet: «To poteter, og så får du én til.»", "Lek med biler som kjører inn i garasjen.", "La barnet finne på en fortelling selv."]
  }
});

gang("m0-minus-historie", {
  film: [
    { t: "Fem frosker soler seg på en lang stein.", s: 5, f: () => fig(B.dam() + P("M150 420C140 350 300 330 500 334C720 330 830 350 820 420Z", "#9aa0b4", 5) + rk(5).map(i => lev(ting("frosk", 240 + i * 122, 315, 1), 2 + i * .2)).join(""), "Fem frosker på en stein") },
    { t: "Plask! To av dem hopper i vannet.", s: 5.5, f: () => fig(B.dam() + P("M150 420C140 350 300 330 500 334C720 330 830 350 820 420Z", "#9aa0b4", 5) + rk(5).map(i => i < 3 ? ting("frosk", 240 + i * 122, 315, 1) : A.ut(hopp(ting("frosk", 240 + i * 122, 315, 1), { til: [70, 175], d: .8 + (i - 3) * .9, v: .9, h: 120 }), 1.6 + (i - 3) * .9, .2) + A.inn(em("💦", 320 + i * 122, 510, 76), 1.7 + (i - 3) * .9)).join(""), "To frosker hopper i vannet") },
    { t: "Hvor mange er igjen på steinen? Vi teller: én, to, tre.", s: 6, f: () => fig(B.dam() + P("M150 420C140 350 300 330 500 334C720 330 830 350 820 420Z", "#9aa0b4", 5) + rk(3).map(i => A.puls(ting("frosk", 240 + i * 122, 315, 1), .7 + i * .9, 1) + boble(240 + i * 122, 215, i + 1, .8 + i * .9, RO, 32)).join(""), "Tre frosker igjen") },
    { t: "Når noen går, blir det færre. Det kan vi skrive slik: fem minus to.", s: 6.5, f: () => fig(B.ark("#e9f4ff") + tx(300, 330, 5, { s: 200, f: GR }) + A.inn(tx(480, 320, "−", { s: 170 }), .8) + A.inn(tx(660, 330, 2, { s: 200, f: RO }), 1.5) + SEL({}, 110, 530, 1.1) + lapp(480, 440, "blir 3", { d: 3, s: 56, f: GU }), "5 − 2") },
    { t: "Vi kan telle bakover også. Fra fem går vi to tilbake: fire, tre.", s: 7, f: () => fig(B.ark("#eafbe8") + `<path d="M90 340H870" stroke="${S}" stroke-width="7" stroke-linecap="round"/>` + rk(6).map(i => `<path d="M${130 + i * 140} 322v36" stroke="${S}" stroke-width="6"/>` + tx(130 + i * 140, 420, i, { s: 54, f: i === 3 || i === 5 ? RO : S })).join("") + [0, 1].map(i => TG(buepil(830 - i * 140, 690 - i * 140, 306, 62, BL), 1.4 + i * 1.6, .8)).join(""), "Tallinje med to hopp tilbake fra fem til tre") },
    { t: "Fire kjeks ligger på fatet. Leo spiser én. Hvor mange er igjen?", s: 4.5, valg: ["3", "4", "5"], svar: 0, ja: "Ja, tre igjen!", nei: "Ikke tell den Leo spiste. Hvor mange ligger på fatet?", f: () => fig(B.rom() + BARN("leo", 130, 505, 1.5, { h: [48, -100] }) + E(610, 430, 270, 46, "#fff", 6) + rk(4).map(i => { const k = C(445 + i * 110, 412, 48, "#d9a066", 5) + [[-16, -12], [14, -16], [18, 14], [-10, 16]].map(([a, b]) => C(445 + i * 110 + a, 412 + b, 6, "#6b3f22", 0)).join(""); return i ? k : A.flytt(A.ut(k, 1.8, .3), { til: [-250, -60], d: .8, v: 1 }); }).join(""), "Leo tar én av fire kjeks") },
    { t: "Pass på! Ikke tell dem som gikk. Vi vil vite hvor mange som er igjen.", s: 5.5, f: () => fig(B.strand() + SEL({ h: [58, -96] }) + rk(5).map(i => i < 3 ? ting("frosk", 430 + i * 115, 410, .95) : `<g opacity=".25">${ting("frosk", 430 + i * 115, 410, .95)}</g>` + kryss(430 + i * 115, 405, 30, .8 + (i - 3) * .6)).join(""), "Tre frosker er igjen, og to er borte") }
  ],
  les: {
    inn: "Minus begynner også med en fortelling: Noen er der, og så er det noen som går.",
    del: [
      ["Fortellingen", "Fem frosker sitter på steinen. To hopper i vannet.", 0],
      ["Tell dem som er igjen", "Tell bare dem som fortsatt sitter på steinen: 1, 2, 3. Det er **tre igjen**.", 2],
      ["Minustegnet", "Når noen går, skriver vi et **minustegn**: 5 − 2.", 3],
      ["Tell bakover", "Du kan også begynne på fem og gå to tilbake: **4, 3**.", 4]
    ],
    husk: ["Når noen går, blir det færre.", "Tell dem som er igjen, ikke dem som gikk."],
    ord: [["minus", "å ta bort"], ["igjen", "de som fortsatt er der"], ["færre", "et mindre antall"]],
    gjor: ["Spis rosiner, og tell hvor mange som er igjen for hver gang.", "Syng en sang der det blir én færre for hvert vers.", "Kegler: Hvor mange står igjen etter kastet?"]
  }
});
}
