/* Gjennomgang av temaene i matte på førskolen, del 2: Tallene, og Former */
{
const { TG, S, RO, BL, GR, GU, LI, OR, RS, FA, G, P, C, E, R, tx, em, rk, xer, B, lev, SEL, BARN, T0, ting, boble, tell, tallrad, terning, form, hjorner, pil, buepil, lapp, kryss, hake, hopp, haand, fig, fisk, mus, katt, hund, hus } = SC;
// Klosser oppå hverandre, med bunnen i y
const taarn = (n, x, y, f = BL, { d, s = 40, steg = .15 } = {}) => rk(n).map(i => { const k = G(x, y - s / 2 - i * s, s / 58, T0.kloss(f)); return d === undefined ? k : A.inn(k, d + i * steg); }).join("");
// Strekene hver for seg, og hvor lang tid hver av dem får: [bane, start, varighet]. Uten dette tegnes alle strekene samtidig
const strekene = (bane, d, v) => { const l = bane.match(/M[^M]+/g), len = s => { let x = 0, y = 0, u = 0, i = 0; s.replace(/([MLHVC])([^MLHVC]*)/g, (_, k, t) => { const n = t.trim().split(/[\s,]+/).map(Number); for (let j = 0; j < n.length; j += k === "H" || k === "V" ? 1 : 2) { const a = k === "V" ? x : n[j], b = k === "V" ? n[j] : k === "H" ? y : n[j + 1]; if (i++) u += Math.hypot(a - x, b - y); x = a; y = b; } }); return u; }, L = l.map(len), sum = L.reduce((a, b) => a + b, 0), paa = v > .1 ? .35 : 0, tid = v - paa * (l.length - 1); let t = d; return l.map((s, i) => { const w = tid * L[i] / sum, u = [s, +t.toFixed(2), +w.toFixed(2)]; t += w + paa; return u; }); };
// Sifrene som streker man kan skrive, i en rute på 100 x 140. Samme rekkefølge som i øvingen (Skriveboka)
const SIF = { 0: "M54 14C10 14 12 126 50 126C90 126 92 14 54 14", 1: "M50 14V126", 2: "M22 42C24 2 84 6 78 46C74 74 40 98 20 124H84", 3: "M24 28C40 4 82 12 74 44C70 62 54 66 46 66C64 66 84 76 80 100C74 134 28 132 18 108", 4: "M62 14L18 92H88M66 60V128", 5: "M34 16L28 62C46 50 82 56 80 90C78 130 32 132 20 110M34 16H76", 6: "M70 14C38 30 22 64 22 92C24 134 80 134 80 94C78 60 34 60 24 88", 7: "M18 18H82L42 126", 8: "M74 32C62 6 22 14 26 40C30 64 80 72 80 98C80 134 20 134 20 98C20 72 72 62 74 32", 9: "M78 44C74 8 24 8 24 44C24 78 72 76 78 44C78 80 74 108 62 126" };
const siffer = (n, x, y, q, { d = 0, v = 1.6, f = RO } = {}) => `<g transform="translate(${x} ${y}) scale(${q})"><path d="${SIF[n]}" fill="none" stroke="#00000016" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>${strekene(SIF[n], d, v).map(([s, t, w]) => TG(`<path d="${s}" fill="none" stroke="${f}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`, t, w)).join("")}</g>`;
const start = (n, x, y, q, d = 0) => { const [, a, b] = /M(\d+) (\d+)/.exec(SIF[n]); return A.puls(C(x + a * q, y + b * q, 17, GR, 4), d, 2); };
const lok = (x, y) => G(x, y, 1.35, P("M-52 26V-22H-20V-46H10V-22H30L44 26Z", RO, 4) + R(-44, -14, 22, 20, "#fff", 4, 3) + R(16, -44, 12, 22, "#4b4666", 2, 3) + C(-32, 32, 13, "#4b4666", 4) + C(20, 32, 13, "#4b4666", 4));
const vogn = (x, y, t, f, uten) => R(x - 48, y - 48, 96, 78, uten ? "#fff" : f, 14, 5) + C(x - 26, y + 40, 13, "#4b4666", 4) + C(x + 26, y + 40, 13, "#4b4666", 4) + (t === "" ? "" : tx(x, y + 13, t, { s: 54, f: uten ? RO : "#fff" }));
const tog = (l, { x = 230, y = 330, d = .3, steg = .3, dx = 116, spor = true } = {}) => (spor ? `<path d="M0 ${y + 56}H960" stroke="#7b6a58" stroke-width="8"/>` : "") + lok(x - 108, y - 2) + l.map((t, i) => A.inn(vogn(x + i * dx, y, t, FA[i % 6], t === "?"), d + i * steg)).join("");

gang("m0-tallene", {
  film: [
    { t: "Et tall forteller hvor mange. Dette er tallet tre. Tre epler!", s: 6, f: () => fig(B.ark("#ffe9ef") + SEL({ h: [58, -96] }) + A.inn(tx(460, 330, 3, { s: 230, f: RO }), .5) + rk(3).map(i => A.inn(ting("eple", 640 + i * 110, 270, 1.15), 1.6 + i * .4)).join(""), "Tallet 3 og tre epler") },
    { t: "Her er tallene fra én til fem. Hvert tårn er én kloss høyere enn det forrige.", s: 7, f: () => fig(B.ark("#e9f4ff") + xer(5, 480, 165).map((x, i) => taarn(i + 1, x, 410, FA[i], { d: .5 + i * .9, s: 56, steg: .12 }) + A.inn(tx(x, 490, i + 1, { s: 66 }), .6 + i * .9)).join(""), "Fem tårn med én til fem klosser") },
    { t: "Så kommer seks, sju, åtte, ni og ti.", s: 6.5, f: () => fig(B.ark("#eafbe8") + xer(5, 480, 165).map((x, i) => taarn(i + 6, x, 420, FA[i], { d: .5 + i * .85, s: 38, steg: .05 }) + A.inn(tx(x, 498, i + 6, { s: 66 }), .6 + i * .85)).join(""), "Fem tårn med seks til ti klosser") },
    { t: "Null betyr ingen. Fatet er tomt!", s: 5, f: () => fig(B.rom() + BARN("leo", 150, 505, 1.5, { munn: "o", oye: "stor" }) + E(520, 400, 170, 42, "#fff", 6) + E(520, 396, 110, 24, "#eef3f8", 3) + A.inn(tx(800, 370, 0, { s: 220, f: BL }), 1.2), "Et tomt fat og tallet 0") },
    { t: "Hvilket tall passer til fiskene?", s: 3, valg: ["2", "4", "5"], svar: 1, ja: "Ja, fire! Det er fire fisker.", nei: "Tell fiskene, og prøv igjen.", f: () => fig(B.strand() + [[300, 260], [520, 330], [700, 250], [820, 340]].map(([x, y], i) => `<g class="b-flyt" style="--v:${2.4 + i * .4}s;--ax:-14px">${G(x, y, 2.1, fisk([OR, RS, GU, LI][i]))}</g>`).join(""), "Fire fisker i vannet") },
    { t: "Pass på seks og ni! Seks har ringen nederst. Ni har ringen øverst.", s: 7.5, f: () => fig(B.ark("#fff0dc") + siffer(6, 180, 110, 2.3, { d: .5, v: 1.4, f: BL }) + siffer(9, 560, 110, 2.3, { d: 2.4, v: 1.4, f: RO }) + TG(C(298, 312, 86, "none", 6, `style="stroke:${GR}"`), 4.2, .7) + TG(C(678, 210, 82, "none", 6, `style="stroke:${GR}"`), 5, .7), "Tallene 6 og 9 med ring rundt ringen i tallet") }
  ],
  les: {
    inn: "Tall er tegn som forteller hvor mange. Når du kjenner dem igjen, kan du lese hvor mange det er uten å telle.",
    del: [
      ["Tallet og tingene", "Tallet **3** betyr tre av noe: tre epler, tre biler eller tre barn. Det er alltid like mange, uansett hva det er.", 0],
      ["1 til 5", "Hvert tall er **én mer** enn det forrige. Derfor blir tårnet én kloss høyere hver gang.", 1],
      ["6 til 10", "Nå blir tårnene høye. **10** er skrevet med to sifre: 1 og 0.", 2],
      ["Null er ingen", "Er fatet tomt, er det **null** igjen. Null er også et tall.", 3],
      ["6 og 9", "De to ligner på hverandre. Se hvor ringen er: **6** har den nederst, og **9** har den øverst.", 5]
    ],
    husk: ["Et tall sier hvor mange.", "Null betyr ingen.", "6 har ringen nederst, og 9 har den øverst."],
    ord: [["tall", "et tegn eller ord som sier hvor mange"], ["siffer", "tegnene 0 til 9 som vi skriver tall med"], ["null", "ingen"]],
    gjor: ["Gå på talljakt ute: på hus, busser og skilt.", "Lag kort med tallene 0 til 10, og legg riktig antall knapper på hvert kort.", "Finn tallet på alderen til alle i familien."]
  }
});

gang("m0-tall-mater", {
  film: [
    { t: "Samme tall kan vises på mange måter. Vi begynner med fingrene. Her er det tre.", s: 6, f: () => fig(B.eng() + BARN("mira", 160, 505) + haand(3, 560, 350, 1.9) + rk(3).map(i => boble(560 - 100 + i * 60, 90, i + 1, 1 + i * .6, RO, 26)).join(""), "En hånd med tre fingre oppe") },
    { t: "Vi kan tegne streker. Én strek for hver ting vi teller. Den femte streken går på tvers.", s: 8, f: () => fig(B.ark("#eafbe8") + rk(4).map(i => TG(`<path d="M${320 + i * 90} 130L${316 + i * 90} 380" stroke="${BL}" stroke-width="20" stroke-linecap="round" fill="none"/>`, .8 + i * .8, .5) + boble(320 + i * 90, 450, i + 1, 1.1 + i * .8, BL, 30)).join("") + TG(`<path d="M250 340L670 170" stroke="${RO}" stroke-width="20" stroke-linecap="round" fill="none"/>`, 4.6, .8) + boble(740, 150, 5, 5.4, RO, 42), "Fem telle-streker") },
    { t: "Prikker, klosser, fingre og streker. Alt dette er fire!", s: 7, f: () => fig(B.ark("#e9f4ff") + A.inn(tx(480, 330, 4, { s: 190, f: RO }), .3) + A.inn(terning(4, 180, 150, 170, BL), 1.1) + A.inn(haand(4, 780, 170, 1.15), 2) + A.inn(xer(4, 200, 64).map((x, i) => ting("kloss", x, 420, .95, GR)).join(""), 2.9) + A.inn(rk(4).map(i => `<path d="M${700 + i * 44} 350V470" stroke="${LI}" stroke-width="14" stroke-linecap="round"/>`).join(""), 3.8), "Tallet 4 vist på fire måter") },
    { t: "Er det mer enn fem? Da bruker vi begge hendene. Fem og to er sju.", s: 6.5, f: () => fig(B.eng() + A.inn(haand(5, 280, 330, 1.8, "#8d5a3b"), .4) + A.inn(haand(2, 620, 330, 1.8, "#8d5a3b"), 1.6) + lapp(850, 240, "7", { d: 3, s: 90, b: 150 }), "En hånd med fem fingre og en med to") },
    { t: "Hvilket tall er dette?", s: 3, valg: ["4", "5", "6"], svar: 1, ja: "Ja, fem! Fire streker, og den femte på tvers.", nei: "Tell streken på tvers også.", f: () => fig(B.ark("#f1ebff") + rk(4).map(i => `<path d="M${345 + i * 90} 140L${341 + i * 90} 400" stroke="${S}" stroke-width="20" stroke-linecap="round"/>`).join("") + `<path d="M275 360L695 180" stroke="${S}" stroke-width="20" stroke-linecap="round"/>`, "En bunt med streker") },
    { t: "Hvor mange år er du? Vis det med fingrene!", s: 6, f: () => fig(B.strand() + SEL() + BARN("omar", 470, 500, 1.5, { h: [48, -110] }) + haand(5, 740, 330, 1.7, "#d7a172"), "Omar viser fem fingre") }
  ],
  les: {
    inn: "Tallet fire kan være et tegn, fire fingre, fire prikker eller fire streker. Det er fire på alle måter.",
    del: [
      ["Fingrene", "Fingrene har du alltid med deg. Du kan vise tallet med hvilke fingre du vil, så lenge det er riktig antall.", 0],
      ["Streker", "Sett én strek for hver ting du teller. Den **femte** streken går på tvers. Da blir det en bunt, og den er lett å kjenne igjen som fem.", 1],
      ["Mange måter, samme tall", "Tall, prikker, klosser, fingre og streker kan alle bety **fire**.", 2],
      ["Mer enn fem", "Én hånd er fem. Resten tar du på den andre hånda. Sju er fem og to.", 3]
    ],
    husk: ["Streken på tvers skal også telles.", "Én hel hånd er fem.", "Det er like mange, uansett hvordan du viser det."],
    ord: [["strek", "en linje vi tegner"], ["på tvers", "skrått over de andre"], ["bunt", "noe som er samlet"]],
    gjor: ["Tell røde biler på turen, og sett en strek for hver.", "Vis et tall med fingrene, og la barnet finne like mange steiner.", "Lek speil: Den ene viser et tall, og den andre viser det samme på en annen måte."]
  }
});

gang("m0-skriv-tall", {
  film: [
    { t: "Nå skal vi skrive tall! Begynn ved den grønne prikken, og følg streken.", s: 6.5, f: () => fig(B.ark("#fffdf5") + SEL({ h: [60, -92] }) + siffer(1, 480, 100, 2.4, { d: 2.2, v: 1.6 }) + start(1, 480, 100, 2.4, .8), "Tallet 1 blir skrevet") },
    { t: "Null er en rund ring. Én er én strek rett ned.", s: 6.5, f: () => fig(B.ark("#e9f4ff") + siffer(0, 190, 120, 2.2, { d: .8, v: 2 }) + start(0, 190, 120, 2.2, 0) + siffer(1, 560, 120, 2.2, { d: 3.6, v: 1.6, f: BL }) + start(1, 560, 120, 2.2, 3), "Tallene 0 og 1") },
    { t: "To: en bue, skrått ned og så bortover. Tre: to buer under hverandre.", s: 7.5, f: () => fig(B.ark("#eafbe8") + siffer(2, 190, 120, 2.2, { d: .8, v: 2.2 }) + start(2, 190, 120, 2.2, 0) + siffer(3, 560, 120, 2.2, { d: 4, v: 2.2, f: BL }) + start(3, 560, 120, 2.2, 3.2), "Tallene 2 og 3") },
    { t: "Fire: skrått ned og bortover. Så løfter du blyanten og lager en strek ned. Fem: ned og en stor mage. Så et tak på toppen.", s: 9, f: () => fig(B.ark("#fff0dc") + siffer(4, 190, 120, 2.2, { d: .8, v: 2.6 }) + start(4, 190, 120, 2.2, 0) + siffer(5, 560, 120, 2.2, { d: 4.8, v: 2.4, f: BL }) + start(5, 560, 120, 2.2, 4), "Tallene 4 og 5") },
    { t: "Seks: en lang bue ned og en ring nederst. Sju: bortover og skrått ned.", s: 7.5, f: () => fig(B.ark("#f1ebff") + siffer(6, 190, 120, 2.2, { d: .8, v: 2.4 }) + start(6, 190, 120, 2.2, 0) + siffer(7, 560, 120, 2.2, { d: 4.2, v: 1.8, f: BL }) + start(7, 560, 120, 2.2, 3.4), "Tallene 6 og 7") },
    { t: "Åtte svinger seg rundt to ganger. Ni: en ring øverst og en strek ned.", s: 8, f: () => fig(B.ark("#ffe9ef") + siffer(8, 190, 120, 2.2, { d: .8, v: 2.8 }) + start(8, 190, 120, 2.2, 0) + siffer(9, 560, 120, 2.2, { d: 4.6, v: 2.2, f: BL }) + start(9, 560, 120, 2.2, 3.8), "Tallene 8 og 9") },
    { t: "Pass på at tallene ikke blir speilvendt. Hvilken tre er riktig?", s: 3, valg: ["Den til venstre", "Den til høyre"], svar: 1, ja: "Ja! Åpningen på tretallet er mot venstre, og magene er mot høyre.", nei: "Se på buene. De skal bue ut mot høyre.", f: () => fig(B.ark("#fff6df") + `<g transform="translate(410 0) scale(-1 1)">${siffer(3, 0, 120, 2.2, { v: .01 })}</g>` + siffer(3, 560, 120, 2.2, { v: .01 }), "To tretall. Det ene er speilvendt") },
    { t: "Ti skriver vi med to sifre: først én, så null. Nå kan du prøve selv!", s: 6.5, f: () => fig(B.ark("#e9f4ff") + SEL({ v: [-58, -100], h: [60, -100] }) + siffer(1, 450, 130, 2.1, { d: .8, v: 1.4 }) + siffer(0, 640, 130, 2.1, { d: 2.6, v: 1.8 }), "Tallet 10") }
  ],
  les: {
    inn: "Tallene er lettest å skrive når du begynner på riktig sted og går riktig vei. Følg streken med fingeren først.",
    del: [
      ["Begynn ved prikken", "Den grønne prikken viser hvor du begynner. Nesten alle tallene begynner **øverst**.", 0],
      ["0 og 1", "**0** er en ring. **1** er én strek rett ned.", 1],
      ["2 og 3", "**2** er en bue, en strek på skrå og en strek bortover. **3** er to buer.", 2],
      ["4 og 5", "**4** trenger to streker: først skrått ned og bortover, så en strek ned. **5** trenger også to: først ryggen og magen, så taket på toppen.", 3],
      ["6 og 7", "**6** er en lang bue som ender i en ring nederst. **7** er en strek bortover og en strek på skrå.", 4],
      ["8 og 9", "**8** er én strek som krysser seg selv på midten. **9** er en ring øverst og en strek ned.", 5]
    ],
    husk: ["Begynn øverst.", "Magene på 2, 3 og 5 buer ut mot høyre.", "10 er først 1, så 0."],
    ord: [["bue", "en rund strek"], ["på skrå", "verken rett ned eller rett bort"], ["speilvendt", "snudd feil vei, som i et speil"]],
    gjor: ["Skriv tall i sand, snø eller mel på et stekebrett.", "Tegn tallet på ryggen til hverandre, og gjett.", "Mange barn skriver tall speilvendt i starten. Det går seg til. Vis riktig vei uten å gjøre noe stort ut av det."]
  }
});

gang("m0-tallrekka", {
  film: [
    { t: "Tuut! Her kommer talltoget. Vognene står alltid i samme rekkefølge.", s: 6.5, f: () => fig(B.eng() + A.flytt(tog([1, 2, 3, 4, 5, 6], { d: 0, steg: 0, spor: false, y: 400 }), { fra: [960, 0], d: .3, v: 2.6 }), "Et tog med vognene 1 til 6") },
    { t: "Hva kommer etter fire? Tell videre: fire, fem. Tallet etter er alltid én mer.", s: 7.5, f: () => fig(B.eng() + tog([1, 2, 3, 4, "?"], { d: 0, steg: 0, y: 400, x: 280 }) + TG(buepil(628, 744, 338, 52), 1.2, .8) + A.inn(vogn(744, 400, 5, LI), 2.6) + lapp(480, 130, "4, 5", { d: 3, s: 70 }), "Fem kommer etter fire") },
    { t: "Hva kommer før fire? Da går vi én tilbake: tre. Tallet før er alltid én mindre.", s: 7.5, f: () => fig(B.eng() + tog([1, 2, "?", 4, 5], { d: 0, steg: 0, y: 400, x: 280 }) + TG(buepil(628, 512, 338, 52, BL), 1.2, .8) + A.inn(vogn(512, 400, 3, GR), 2.6) + lapp(480, 130, "3, 4", { d: 3, s: 70 }), "Tre kommer før fire") },
    { t: "En vogn mangler tallet sitt. Hvilket tall skal stå der?", s: 3.5, valg: ["5", "6", "8"], svar: 1, ja: "Ja, seks! Fem, seks, sju.", nei: "Tell vognene fra begynnelsen: fire, fem …", f: () => fig(B.eng() + tog([4, 5, "?", 7, 8], { d: 0, steg: 0, y: 400, x: 280 }), "Et tog der ett tall mangler") },
    { t: "Vi kan telle baklengs også. Fem, fire, tre, to, én, null!", s: 8, f: () => fig(B.natt() + A.rekke([5, 4, 3, 2, 1, 0].map(n => [tx(260, 300, n, { s: 240, f: GU }), n ? 1.05 : 2])) + A.flytt(em("🚀", 680, 420, 230), { til: [60, -620], d: 6, v: 1.8 }), "En rakett og nedtelling") },
    { t: "Et triks: Vet du ikke hva som kommer? Begynn på én, og tell høyt til du er der.", s: 6.5, f: () => fig(B.strand() + SEL({ oye: "ned" }) + tallrad([1, 2, 3, 4, 5, 6], 270, { midt: 635, dx: 102, s: 50, d: 1, steg: .6 }), "Selma teller fra én") }
  ],
  les: {
    inn: "Tallene står i en fast rekkefølge, som vognene på et tog. Derfor kan vi alltid finne ut hva som kommer etter og før.",
    del: [
      ["Alltid samme rekkefølge", "1, 2, 3, 4, 5, 6 … Slik er det hver eneste gang.", () => fig(B.eng() + tog([1, 2, 3, 4, 5, 6], { d: 0, steg: 0, y: 400 }), "Et tog med tallene 1 til 6")],
      ["Tallet etter", "Tallet **etter** er alltid **én mer**. Etter fire kommer fem.", 1],
      ["Tallet før", "Tallet **før** er alltid **én mindre**. Før fire kommer tre.", 2],
      ["Baklengs", "Når en rakett skal opp, teller vi baklengs: 5, 4, 3, 2, 1, 0. Da blir tallene mindre og mindre.", () => fig(B.natt() + tallrad([5, 4, 3, 2, 1, 0], 210, { dx: 140, s: 58, d: 0, steg: 0 }) + em("🚀", 480, 500, 190), "Nedtelling fra fem til null")],
      ["Hvis du glemmer", "Begynn på én og tell høyt. Da kommer du fram til svaret.", 5]
    ],
    husk: ["Etter betyr én mer.", "Før betyr én mindre."],
    ord: [["etter", "det som kommer like bak"], ["før", "det som kommer like foran"], ["baklengs", "motsatt vei"]],
    gjor: ["Tell ned sammen før dere løper: 5, 4, 3, 2, 1, 0!", "Si et tall, og la barnet si det neste.", "Heng opp tallene 1 til 10, ta bort ett, og spør hvilket som mangler."]
  }
});

gang("m0-en-til", {
  film: [
    { t: "Tre frosker sitter på bladene sine. Så kommer det én til!", s: 6, f: () => fig(B.dam() + xer(4, 540, 170).map((x, i) => E(x, 470, 66, 20, "#4fa65a", 4) + (i < 3 ? ting("frosk", x, 425, 1.05) : hopp(ting("frosk", x, 425, 1.05), { fra: [170, -150], d: 1.4, v: 1.1, h: 110 }))).join(""), "Tre frosker, og én til hopper bort") },
    { t: "Nå er det fire. Én til er det samme som neste tall: tre, fire.", s: 6.5, f: () => fig(B.dam() + xer(4, 540, 170).map((x, i) => E(x, 470, 66, 20, "#4fa65a", 4) + ting("frosk", x, 425, 1.05)).join("") + lapp(330, 150, "3", { d: .5, s: 84, b: 130 }) + TG(pil(420, 150, 590, 150), 1.4, .6) + tx(505, 118, "+1", { s: 44 }) + lapp(680, 150, "4", { d: 2.2, s: 84, b: 130, f: GU }), "Fra tre til fire") },
    { t: "Fem fugler sitter på en grein. Én flyr bort.", s: 6, f: () => fig(B.eng() + P("M0 330Q480 290 960 340L960 362Q480 316 0 354Z", "#9a6a42", 4) + xer(5, 460, 150).map((x, i) => i < 4 ? ting("fugl", x, 280, 1.05, FA[i]) : A.flytt(ting("flyfugl", x, 280, 1.05, FA[i]), { til: [280, -260], d: 1.8, v: 1.8 })).join(""), "Én av fem fugler flyr bort") },
    { t: "Nå er det fire igjen. Én færre er tallet før: fem, fire.", s: 6.5, f: () => fig(B.eng() + P("M0 420Q480 380 960 430L960 452Q480 406 0 444Z", "#9a6a42", 4) + xer(4, 385, 150).map((x, i) => ting("fugl", x, 370, 1.05, FA[i])).join("") + lapp(330, 150, "5", { d: .5, s: 84, b: 130 }) + TG(pil(420, 150, 590, 150, BL), 1.4, .6) + tx(505, 118, "−1", { s: 44 }) + lapp(680, 150, "4", { d: 2.2, s: 84, b: 130, f: GU }), "Fra fem til fire") },
    { t: "Det er seks epler i kurven. Selma legger i ett til. Hvor mange er det nå?", s: 4, valg: ["5", "6", "7"], svar: 2, ja: "Ja, sju! Sju kommer rett etter seks.", nei: "Hva kommer etter seks når vi teller?", f: () => fig(B.rom() + SEL({ h: [62, -92] }) + ting("kurv", 640, 410, 1.7) + lapp(640, 440, "6", { s: 70, b: 120 }) + A.flytt(ting("eple", 640, 170, 1), { fra: [-190, 60], til: [0, 60], d: .8, v: 1.2 }), "Ett eple til på vei ned i kurven") },
    { t: "Husk: Én til gir et større tall. Én bort gir et mindre tall.", s: 5.5, f: () => fig(B.ark("#eafbe8") + BARN("leo", 260, 470, 1.5, { v: [-50, -120], h: [50, -120] }) + BARN("una", 700, 470, 1.5) + lapp(260, 110, "+1 større", { d: .5, s: 46, f: "#c5efc3" }) + lapp(700, 110, "−1 mindre", { d: 1.6, s: 46, f: "#ffd0c4" }), "Pluss én gir større tall, minus én gir mindre tall") }
  ],
  les: {
    inn: "Når det kommer én til, eller når én går, trenger du ikke å telle alle på nytt. Du trenger bare å vite hvilket tall som er nabo.",
    del: [
      ["Én til", "Tre frosker får besøk av én til. Da er det **neste tall**: fire.", 1],
      ["Én færre", "Én av fem fugler flyr. Da er det **tallet før**: fire.", 3],
      ["Tenk på tallrekka", "Én til er ett steg fram. Én færre er ett steg tilbake.", 5]
    ],
    husk: ["Én til er neste tall.", "Én færre er tallet før.", "Du trenger ikke å telle alle på nytt."],
    ord: [["én til", "én mer enn det var"], ["én færre", "én mindre enn det var"], ["nabotall", "tallet rett før eller rett etter"]],
    gjor: ["«Du har fire druer. Hvor mange har du når du får én til?»", "Hva om du spiser én? Tell etter.", "Gå på ruter: ett steg fram for «én til», ett steg tilbake for «én færre»."]
  }
});

gang("m0-ordenstall", {
  film: [
    { t: "Dyrene står i kø for å komme inn i huset. Hvem er først?", s: 5.5, f: () => fig(B.eng() + G(140, 430, 1.75, hus({ vindu: 2 })) + ["🐢", "🐇", "🐘", "🐖", "🐁"].map((e, i) => em(e, 340 + i * 130, 450, i === 2 ? 122 : 88)).join(""), "Fem dyr i kø foran et hus") },
    { t: "Den som er nærmest huset, er først. Det er skilpadden.", s: 5.5, f: () => fig(B.eng() + G(140, 430, 1.75, hus({ vindu: 2 })) + ["🐢", "🐇", "🐘", "🐖", "🐁"].map((e, i) => { const x = em(e, 340 + i * 130, 450, i === 2 ? 122 : 88); return i ? `<g opacity=".45">${x}</g>` : A.puls(x, .8, 3); }).join("") + lapp(440, 270, "først", { d: 1, s: 46, f: GU }), "Skilpadden er først") },
    { t: "Første, andre, tredje, fjerde og femte.", s: 7.5, f: () => fig(B.eng() + G(140, 430, 1.75, hus({ vindu: 2 })) + ["🐢", "🐇", "🐘", "🐖", "🐁"].map((e, i) => em(e, 340 + i * 130, 450, i === 2 ? 122 : 88) + boble(340 + i * 130, 285, i + 1 + ".", .7 + i * 1.1, FA[i], 42)).join(""), "Dyrene har fått plassene 1 til 5") },
    { t: "Den som står lengst bak, er sist. Det er musa.", s: 5, f: () => fig(B.eng() + G(140, 430, 1.75, hus({ vindu: 2 })) + ["🐢", "🐇", "🐘", "🐖", "🐁"].map((e, i) => { const x = em(e, 340 + i * 130, 450, i === 2 ? 122 : 88); return i < 4 ? `<g opacity=".45">${x}</g>` : A.puls(x, .8, 3); }).join("") + lapp(850, 300, "sist", { d: 1, s: 46, f: GU }), "Musa er sist") },
    { t: "Hvem er nummer tre i køen?", s: 3, valg: ["Kaninen", "Elefanten", "Grisen"], svar: 1, ja: "Ja! Skilpadde, kanin, elefant. Elefanten er den tredje.", nei: "Begynn ved huset, og tell: første, andre …", f: () => fig(B.eng() + G(140, 430, 1.75, hus({ vindu: 2 })) + ["🐢", "🐇", "🐘", "🐖", "🐁"].map((e, i) => em(e, 340 + i * 130, 450, i === 2 ? 122 : 88)).join(""), "Fem dyr i kø") },
    { t: "Pass på! Begynn alltid der køen starter. Her er starten på den andre siden.", s: 6, f: () => fig(B.eng() + G(820, 430, 1.75, hus({ farge: BL, vindu: 2 })) + [3, 2, 1].map((n, i) => BARN(["una", "leo", "mira"][i], 170 + i * 180, 470, 1.35) + boble(170 + i * 180, 160, n + ".", 3 - n * .8 + .6, FA[n], 38)).join("") + TG(pil(120, 80, 600, 80, GR), 0, .1), "Tre barn i kø med huset til høyre") }
  ],
  les: {
    inn: "Noen tall sier hvor mange. Andre tall sier hvilken plass man har. De heter ordenstall.",
    del: [
      ["Først", "Den som er nærmest der køen starter, er **først**.", 1],
      ["Plassene i køen", "Vi sier **første, andre, tredje, fjerde** og **femte**. Vi teller fra starten av køen.\nNår vi skriver det med tall, setter vi et punktum bak: 1., 2., 3.", 2],
      ["Sist", "Den som står lengst bak, er **sist**. Kommer det en ny, er det den som blir sist.", 3],
      ["Hvor starter køen?", "Se etter hva de venter på. Der er starten. Den kan være til venstre eller til høyre.", 5]
    ],
    husk: ["Begynn der køen starter.", "Først er nærmest, og sist er lengst bak."],
    ord: [["først", "foran alle de andre"], ["sist", "bak alle de andre"], ["ordenstall", "tall som sier hvilken plass: første, andre, tredje"]],
    gjor: ["Hvem fikk på seg skoene først? Hvem ble nummer to?", "Still bamser i kø, og spør hvem som er den tredje.", "Snakk om rekkefølgen når dere kler på: Hva tar vi på først?"]
  }
});

/* ================= Former ================= */
const hjr = (t, x, y, q, d) => hjorner(t, x, y, q, d);
gang("m0-former", {
  film: [
    { t: "Former er overalt. I dag skal vi bli kjent med fire av dem.", s: 5, f: () => fig(B.ark("#f1ebff") + ["sirkel", "trekant", "kvadrat", "rektangel"].map((t, i) => A.inn(form(t, [140, 360, 580, 815][i], 270, 88, ["rod", "bla", "gronn", "oransje"][i]), .4 + i * .5)).join(""), "En sirkel, en trekant, et kvadrat og et rektangel") },
    { t: "Sirkelen er helt rund. Den har ingen hjørner, så den kan trille!", s: 6.5, f: () => fig(B.eng() + A.flytt(`<g class="g-trill">${form("sirkel", 160, 330, 90, "rod")}${P("M160 330L160 250", "none", 7)}</g>`, { til: [560, 0], d: .8, v: 3 }), "En sirkel triller bortover") },
    { t: "Trekanten har tre hjørner og tre sider. Tell dem: én, to, tre!", s: 6.5, f: () => fig(B.ark("#e9f4ff") + form("trekant", 480, 300, 180, "bla") + hjr("trekant", 480, 300, 180, 1.4), "En trekant med tre hjørner") },
    { t: "Kvadratet har fire hjørner, og alle de fire sidene er like lange.", s: 7, f: () => fig(B.ark("#eafbe8") + form("kvadrat", 480, 270, 180, "gronn") + hjr("kvadrat", 480, 270, 180, .8) + [["M345 60H615", 4], ["M690 135V405", 4.4], ["M615 480H345", 4.8], ["M270 405V135", 5.2]].map(([d, t]) => TG(`<path d="${d}" stroke="${OR}" stroke-width="12" stroke-linecap="round" fill="none"/>`, t, .4)).join(""), "Et kvadrat med like lange sider") },
    { t: "Rektangelet har også fire hjørner. Her er to sider lange og to sider korte.", s: 7, f: () => fig(B.ark("#fff0dc") + form("rektangel", 480, 270, 180, "oransje") + [["M260 95H700", 1.2, BL], ["M260 445H700", 1.8, BL], ["M185 165V375", 3.2, RO], ["M775 165V375", 3.8, RO]].map(([d, t, f]) => TG(`<path d="${d}" stroke="${f}" stroke-width="13" stroke-linecap="round" fill="none"/>`, t, .5)).join(""), "Et rektangel med to lange og to korte sider") },
    { t: "Hvilken form er dette?", s: 2.5, valg: ["Sirkel", "Trekant", "Kvadrat"], svar: 1, ja: "Ja! Den er skjev, men den har tre hjørner. Da er det en trekant.", nei: "Tell hjørnene. Hvor mange er det?", f: () => fig(B.ark("#ffe9ef") + form("skjev", 480, 285, 190, "lilla"), "En form") },
    { t: "En trekant er en trekant, selv om den er snudd, stor, liten eller skjev.", s: 6.5, f: () => fig(B.ark("#fff6df") + form("trekant", 170, 270, 100, "rod") + A.snu(form("trekant", 400, 270, 90, "bla"), { til: 180, x: 400, y: 270, d: .8 }) + form("skjev", 640, 270, 100, "gronn", 20) + form("trekant", 850, 270, 48, "oransje", 40), "Fire ulike trekanter") }
  ],
  les: {
    inn: "Vi kjenner igjen en form på hjørnene og sidene.",
    del: [
      ["Sirkel", "En **sirkel** er helt rund. Den har ingen hjørner og ingen rette sider.", () => fig(B.ark("#ffe9ef") + form("sirkel", 480, 270, 190, "rod"), "En sirkel")],
      ["Trekant", "En **trekant** har tre hjørner og tre sider. Navnet sier det: tre kanter!", 2],
      ["Kvadrat", "Et **kvadrat** har fire hjørner. Alle de fire sidene er like lange.", 3],
      ["Rektangel", "Et **rektangel** har fire hjørner. Sidene rett overfor hverandre er like lange. En dør er ofte et rektangel.", 4],
      ["Snudd, stor og skjev", "Formen er den samme når vi snur den eller gjør den større. Tell hjørnene når du er i tvil.", 6]
    ],
    husk: ["Tell hjørnene.", "Fargen og størrelsen spiller ingen rolle.", "Kvadrat og rektangel har begge fire hjørner."],
    ord: [["hjørne", "stedet der to sider møtes"], ["side", "en rett strek i formen"], ["form", "hvordan noe ser ut i kanten"]],
    gjor: ["Tegn formene i sanda eller i luften.", "Kjenn på formene i en putekasse uten å se.", "Lag former av pinner. Hvor mange trenger dere til en trekant?"]
  }
});

const klokke = (x, y, q) => C(x, y, q, "#fff", 7) + rk(12).map(i => { const v = i * Math.PI / 6; return C(x + Math.sin(v) * q * .8, y - Math.cos(v) * q * .8, i % 3 ? 3 : 6, S, 0); }).join("") + P(`M${x} ${y}V${y - q * .55}M${x} ${y}L${x + q * .4} ${y + q * .1}`, "none", 8) + C(x, y, 7, RO, 3);
const dor = (x, y, b, h) => R(x - b / 2, y - h, b, h, "#c9683f", 6, 6) + R(x - b / 2 + 18, y - h + 20, b - 36, h * .32, "#dd8a5f", 4, 4) + R(x - b / 2 + 18, y - h * .5, b - 36, h * .38, "#dd8a5f", 4, 4) + C(x + b / 2 - 16, y - h * .52, 8, GU, 3);
const pizza = (x, y, q) => P(`M${x} ${y + q}L${x - q * .8} ${y - q * .62}Q${x} ${y - q * 1.05} ${x + q * .8} ${y - q * .62}Z`, "#ffd36b", 6) + P(`M${x - q * .8} ${y - q * .62}Q${x} ${y - q * 1.05} ${x + q * .8} ${y - q * .62}L${x + q * .7} ${y - q * .42}Q${x} ${y - q * .8} ${x - q * .7} ${y - q * .42}Z`, "#c98341", 6) + [[-.28, -.25], [.3, -.2], [0, .22]].map(([a, b]) => C(x + a * q, y + b * q, q * .14, RO, 4)).join("");
gang("m0-former-ting", {
  film: [
    { t: "Kom, så går vi på formjakt! Hvilke former finner vi i huset?", s: 5, f: () => fig(B.rom() + BARN("mira", 160, 505, 1.5, { h: [50, -104] }) + klokke(420, 140, 78) + dor(590, 422, 150, 290), "Mira ser etter former i et rom") },
    { t: "Klokka er en sirkel. Kjeksen er også en sirkel.", s: 6, f: () => fig(B.ark("#e9f4ff") + klokke(290, 260, 135) + C(680, 260, 130, "#d9a066", 7) + [[-50, -40], [40, -60], [60, 30], [-20, 50], [-70, 30], [5, -5]].map(([a, b]) => C(680 + a, 260 + b, 14, "#6b3f22", 0)).join("") + TG(C(290, 260, 160, "none", 11, `style="stroke:${RO}"`), 1, 1.1) + TG(C(680, 260, 156, "none", 11, `style="stroke:${RO}"`), 2.8, 1.1), "En klokke og en kjeks") },
    { t: "Pizzabiten ligner en trekant. Tell hjørnene: én, to, tre.", s: 6, f: () => fig(B.ark("#eafbe8") + pizza(480, 260, 190) + boble(480, 455, 1, 1.2, BL, 32) + boble(320, 135, 2, 1.9, BL, 32) + boble(640, 135, 3, 2.6, BL, 32), "En pizzabit med tre hjørner") },
    { t: "Døra er et rektangel. To lange sider og to korte sider.", s: 6, f: () => fig(B.rom("#e6f3ff") + dor(480, 480, 240, 420) + [["M342 80V460", 1.2, BL], ["M618 80V460", 1.7, BL], ["M380 36H580", 2.8, RO], ["M380 506H580", 3.3, RO]].map(([d, t, f]) => TG(`<path d="${d}" stroke="${f}" stroke-width="13" stroke-linecap="round" fill="none"/>`, t, .5)).join(""), "En dør") },
    { t: "Et hus kan tegnes med former. Trekant til tak og kvadrater til vegg og vinduer.", s: 7.5, f: () => fig(B.eng() + A.inn(form("kvadrat", 480, 370, 130, "oransje"), .6) + A.inn(`<path d="M320 250L480 96L640 250Z" fill="${RO}" stroke="${S}" stroke-width="5" stroke-linejoin="round"/>`, 1.8) + A.inn(form("kvadrat", 430, 335, 30, "gul"), 3) + A.inn(form("kvadrat", 530, 335, 30, "gul"), 3.5) + A.inn(R(452, 402, 56, 85, BL, 4, 5), 4.2), "Et hus satt sammen av former") },
    { t: "Hvilken form har et trafikkskilt som ser slik ut?", s: 3, valg: ["Trekant", "Sirkel", "Rektangel"], svar: 0, ja: "Ja, en trekant! Det er et fareskilt.", nei: "Tell hjørnene på skiltet.", f: () => fig(B.eng() + R(470, 330, 20, 200, "#9aa0b4", 4, 4) + P("M480 90L640 360H320Z", "#fff", 5) + P("M480 90L640 360H320Z", "none", 26, `style="stroke:${RO}"`) + tx(480, 322, "!", { s: 130 }), "Et skilt med tre hjørner") },
    { t: "Se på formen, ikke på fargen eller hva tingen brukes til. Hva finner du der du er nå?", s: 6, f: () => fig(B.rom() + SEL({ v: [-60, -92], h: [60, -92], oye: "stor" }) + klokke(430, 170, 66) + dor(570, 422, 120, 240), "Selma i et rom") }
  ],
  les: {
    inn: "Formene er ikke bare på papiret. De er i kjøkkenet, i trafikken og ute i naturen.",
    del: [
      ["Runde ting", "Klokka, kjeksen, tallerkenen og hjulet er **sirkler** når vi ser dem rett forfra.", 1],
      ["Trekanter", "En pizzabit, et hustak og et fareskilt har form som en **trekant**. Tell hjørnene for å være sikker.\nSkorpa på pizzabiten er litt rund, så den er ikke en helt nøyaktig trekant.", 2],
      ["Rektangler", "Døra, boka og telefonen er **rektangler**. De har to lange sider og to korte.", 3],
      ["Bygg med former", "Mange tegninger er satt sammen av enkle former. Prøv å tegne et hus med en trekant og et kvadrat.", 4]
    ],
    husk: ["Se på kanten av tingen.", "Tell hjørnene.", "Fargen spiller ingen rolle."],
    ord: [["rund", "uten hjørner"], ["kant", "der tingen slutter"], ["tak", "det øverste på huset"]],
    gjor: ["Velg én form, og finn fem ting med den formen hjemme.", "Se på skiltene når dere er ute.", "Klipp ut former av papir, og lim dem sammen til et bilde."]
  }
});

const tri = (d, f) => `<path d="${d}" fill="${f}" stroke="${S}" stroke-width="5" stroke-linejoin="round"/>`, ruteP = (x, y, f, hull) => `<rect x="${x}" y="${y}" width="80" height="80" fill="${f}" stroke="${S}" stroke-width="4"${hull ? ' stroke-dasharray="10 8"' : ""}/>`;
gang("m0-puslespill", {
  film: [
    { t: "Her mangler det en bit! Se på hullet. Hvilken form har det?", s: 5.5, f: () => fig(B.ark("#e9f4ff") + BARN("omar", 140, 480, 1.4) + R(320, 70, 380, 380, BL, 24, 6) + form("trekant", 510, 275, 100, "#fff6df"), "Et brett med et hull som er en trekant") },
    { t: "Biten må ha samme form og være like stor som hullet. Denne passer!", s: 6.5, f: () => fig(B.ark("#e9f4ff") + R(120, 70, 380, 380, BL, 24, 6) + form("trekant", 310, 275, 100, "#fff6df") + form("kvadrat", 640, 160, 60, "gronn") + form("trekant", 830, 160, 55, "oransje") + A.flytt(form("trekant", 720, 385, 100, "rod"), { til: [-410, -110], d: 1.4, v: 1.6 }), "Trekanten flyttes ned i hullet") },
    { t: "Vi kan lage nye former av andre former. To trekanter blir til et kvadrat!", s: 7, f: () => fig(B.ark("#eafbe8") + A.flytt(tri("M340 130H620L340 410Z", RO), { fra: [-170, -20], d: 1, v: 1.4 }) + A.flytt(tri("M620 130V410H340Z", BL), { fra: [170, 20], d: 1, v: 1.4 }) + hake(780, 280, 36, 3.2), "To trekanter møtes og blir et kvadrat") },
    { t: "Og to kvadrater ved siden av hverandre blir til et rektangel.", s: 5.5, f: () => fig(B.ark("#fff0dc") + A.flytt(R(290, 170, 190, 190, OR, 2, 5), { fra: [-150, 0], d: .8, v: 1.2 }) + A.flytt(R(480, 170, 190, 190, GR, 2, 5), { fra: [150, 0], d: .8, v: 1.2 }), "To kvadrater blir et rektangel") },
    { t: "En bit er den samme når vi snur den. Snu den til den passer.", s: 7, f: () => fig(B.ark("#f1ebff") + `<g opacity=".9">${form("trekant", 700, 270, 120, "#fff")}</g>` + A.flytt(A.snu(form("trekant", 260, 270, 120, "lilla"), { fra: 130, til: 0, x: 260, y: 270, d: .8, v: 1.8 }), { til: [440, 0], d: 3, v: 1.4 }), "En trekant snus og legges på plass") },
    { t: "Hvor mange ruter må biten ha for å fylle hullet?", s: 3.5, valg: ["2", "3", "4"], svar: 1, ja: "Ja, tre ruter!", nei: "Tell de tomme rutene en gang til.", f: () => fig(B.ark("#e9f4ff") + rk(3).map(y => rk(4).map(x => { const h = y === 1 && x < 3 && x > 0 || y === 2 && x === 2; return ruteP(320 + x * 80, 140 + y * 80, h ? "#fff" : BL, h); }).join("")).join(""), "Et brett med tre tomme ruter") }
  ],
  les: {
    inn: "I et puslespill må biten ha riktig form, riktig størrelse og ligge riktig vei.",
    del: [
      ["Se på hullet", "Begynn med hullet. Har det hjørner? Er det rundt? Let etter en bit som ser lik ut.", 0],
      ["Lik form og like stor", "Biten må være en trekant hvis hullet er en trekant. Den må også være **like stor**.", 1],
      ["To former blir én", "To like trekanter kan bli et kvadrat. To kvadrater kan bli et rektangel.", 2],
      ["Snu biten", "Passer det ikke? Prøv å snu den. Det er fortsatt den samme biten.", 4]
    ],
    husk: ["Se på formen og størrelsen.", "Snu biten før du gir opp.", "Tell rutene i hullet."],
    ord: [["bit", "en liten del av noe større"], ["hull", "et sted der noe mangler"], ["snu", "å dreie noe rundt"]],
    gjor: ["Legg et puslespill sammen, og snakk om hvorfor en bit passer eller ikke.", "Klipp et kvadrat i to trekanter, og sett det sammen igjen.", "Bygg med klosser, og finn en kloss som fyller hullet."]
  }
});
}
