/* Kjemi 1, kapittel 9: Syrer og baser. Protolyse, korresponderende par, sterk og svak, amfolytter, pH og pOH, indikatorer, metallioner som syrer.
   Kilder: likningene for oksidasjon og hydrolyse av jern i Folldal: DMF tiltaksplan 4.1.2022. Gorbekken: HCO₃⁻ 25–60 mg/L, pH 6,2–7,5, og pH 3–3,5 ved 1:30 (samme sted, NGI 2018).
   Farger på rødkål: samme fargekart som i skolen/tegn/stoff.js. Målingene på flaska (2,5 i august, 2,4 i oktober, 2,3 i februar) er laget for boka. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, KULL, LILLA, MORK, RUST, RUSTLYS, VANN, CUBLA, LYSGUL, LYSBLA, LYSGRONN, LYSROD, LYSLILLA, LYSGRA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, diagram, blande, flaske, etikett, ion, vannmol, kappe, beger, trippel, sym } = BOKER["kjemi-1"].v;
const kal = p => F.indikator("rodkal", p);
const glassrad = () => fig(640, 192, R(0, 146, 640, 46, "#e8edf0", 0, 0) + strek("M0 146H640", GRA, 2.4) + [2, 4, 6, 7, 8, 10, 12].map((p, i) => beger(50 + i * 90, 146, 66, 104, kal(p), .72) + TX(50 + i * 90, 176, p, { s: 22 })).join("") + TX(20, 22, "rødkålsaft ved ulik pH", { s: 18, a: "start", v: 500 }), "Sju begerglass med rødkålsaft ved pH 2, 4, 6, 7, 8, 10 og 12. Fargen går fra rød via fiolett og blå til grønn og gul", 640);
const okso = (x, y, s = 1, v = 0) => G(x, y, s, C(-11, 9, 6.5, "#fff", 1.5) + C(11, 9, 6.5, "#fff", 1.5) + C(0, -13, 6.5, "#ffd76a", 1.5) + C(0, 0, 10.5, "#e4523b", 1.6), v);
const protolyse = () => trippel(beger(102, 186, 96, 130, kal(1.5), .74) + strek("M140 14L112 60", GRA, 5) + C(108, 72, 5, "#dfe8ef", 1.2), G(52, 66, 1, C(0, 0, 19, "#8fcf86", 2) + C(23, 0, 7, "#ffd76a", 1.6)) + TX(48, 72, "Cl", { s: 17 }) + pil(84, 66, 116, 66, S, 3) + vannmol(144, 62, 1.25, 90) + strek("M18 108H186", GRA, 1.6) + C(54, 152, 20, "#8fcf86", 2) + TX(54, 158, "Cl⁻", { s: 17 }) + okso(142, 152, 1.3) + TX(142, 192, "H₃O⁺", { s: 17 }), sym(["HCl(g) + H₂O(l)", "↓", "Cl⁻(aq) + H₃O⁺(aq)"], { y: 74, d: 38, s: 18 }), "Tre bilder av hydrogenklorid i vann. Rødkålsaften blir rød. Partiklene: Et hydrogenklorid gir protonet sitt til et vannmolekyl, og det blir kloridion og oksoniumion. Symbolene: HCl + H2O gir Cl− + H3O+");
const par = () => fig(640, 168, [["NH₃", 74, LYSBLA, "base"], ["H₂O", 214, LYSROD, "syre"], ["NH₄⁺", 420, LYSROD, "syre"], ["OH⁻", 566, LYSBLA, "base"]].map(([t, x, f, n]) => R(x - 48, 48, 96, 48, f, 8, 2.2) + TX(x, 79, t, { s: 23, f: MORK }) + TX(x, 34, n, { s: 18, f: f === LYSROD ? ROD : BLA })).join("") + TX(144, 80, "+", { s: 24 }) + TX(317, 82, "⇌", { s: 30 }) + TX(494, 80, "+", { s: 24 }) + strek("M74 100V120H420V100", BLA, 2.6) + strek("M214 100V142H566V100", ROD, 2.6) + TX(247, 114, "", {}) + TX(320, 164, "to par, og bare ett H⁺ skiller dem", { s: 18, v: 500 }), "Ammoniakk og vann er i likevekt med ammonium og hydroksid. Ammoniakk og ammonium er ett par. Vann og hydroksid er det andre", 620);
const rute4 = () => { const r = terning(6), b = (x, y, n, hel) => { const l = []; let k = 0; while (l.length < n && k++ < 5000) { const a = 16 + r() * 128, c = 20 + r() * 82; if (l.every(([p, q]) => Math.hypot(p - a, q - c) > 26)) l.push([a, c]); } return R(x, y, 160, 120, "#eaf3f9", 6, 2.2) + l.map(([a, c], i) => i < hel ? C(x + a - 6, y + c, 7.5, "#8fcf86", 1.5) + C(x + a + 6, y + c, 5.5, "#ffd76a", 1.5) : C(x + a, y + c, 7.5, "#8fcf86", 1.5) + C(x + a + 15, y + c + 6, 5.5, "#e4523b", 1.5)).join(""); }; return fig(640, 322, b(230, 34, 12, 0) + b(440, 34, 4, 0) + b(230, 172, 12, 11) + b(440, 172, 4, 3) + TX(310, 22, "konsentrert", { s: 19 }) + TX(520, 22, "fortynnet", { s: 19 }) + TX(210, 88, "sterk syre", { s: 19, a: "end", f: ROD }) + TX(210, 112, "alle har gitt H⁺", { s: 17, a: "end", v: 500 }) + TX(210, 226, "svak syre", { s: 19, a: "end", f: BLA }) + TX(210, 250, "nesten alle er hele", { s: 17, a: "end", v: 500 }) + C(150, 312 - 5, 7.5, "#8fcf86", 1.5) + C(162, 312 - 5, 5.5, "#ffd76a", 1.5) + TX(176, 313, "hel syre", { s: 17, a: "start", v: 500 }) + C(300, 307, 7.5, "#8fcf86", 1.5) + TX(314, 313, "syrerest", { s: 17, a: "start", v: 500 }) + C(430, 307, 5.5, "#e4523b", 1.5) + TX(444, 313, "H₃O⁺", { s: 17, a: "start", v: 500 }), "Fire ruter. Sterk og konsentrert: mange, alle delt. Sterk og fortynnet: få, alle delt. Svak og konsentrert: mange, nesten alle hele. Svak og fortynnet: få, nesten alle hele", 620); };
/* ---------- Jern som syre ---------- */
const jernsyre = () => fig(640, 236, kappe(150, 112, 62, 6, true, 1.1) + ion(150, 112, 30, "Fe³⁺", "#e3a15f", { s: 21 }) + P("M228 116Q262 98 288 108", "none", 2.6, ROD) + pil(272, 102, 292, 110, ROD, 2.8) + vannmol(314, 122, 1.25, 90) + pil(362, 112, 412, 112, S, 3.4) + G(526, 112, 1, seri(5, i => { const a = Math.PI / 3 * (i + 1); return vannmol(rd(58 * Math.cos(a)), rd(58 * Math.sin(a)), .95, a * 180 / Math.PI - 90); }) + C(58, 0, 10.5, "#e4523b", 1.6) + C(66, 13, 6.5, "#fff", 1.5) + ion(0, 0, 28, "Fe³⁺", "#e3a15f", { s: 20 })) + okso(434, 40, 1.15) + TX(464, 34, "H₃O⁺", { s: 19, a: "start", f: ROD }) + TX(150, 218, "ladningen drar i", { s: 17, v: 500 }) + TX(150, 236 - 0, "", {}) + TX(526, 218, "OH⁻ sitter igjen", { s: 17, v: 500 }), "Et jern(III)ion med seks vannmolekyler rundt seg. Ett av dem gir et proton til et vannmolekyl utenfor. Da dannes H3O+, og det sitter igjen OH− på jernet", 620);
const regnskap = () => fig(640, 246, [["Fe²⁺", 70, LYSGRONN], ["Fe³⁺", 320, LYSGUL], ["Fe(OH)₃", 566, LYSROD]].map(([t, x, f]) => R(x - 62, 74, 124, 54, f, 8, 2.4) + TX(x, 109, t, { s: 23, f: MORK })).join("") + pil(140, 101, 248, 101, S, 4) + pil(390, 101, 496, 101, S, 4) + TX(194, 60, "oksygen og", { s: 18 }) + TX(194, 84, "bakterier", { s: 18 }) + TX(443, 60, "tre vann-", { s: 18 }) + TX(443, 84, "molekyler", { s: 18 }) + TX(194, 142, "bruker", { s: 18, v: 500 }) + TX(194, 170, "1 H⁺", { s: 24, f: BLA }) + TX(443, 142, "gir", { s: 18, v: 500 }) + TX(443, 170, "3 H⁺", { s: 24, f: ROD }) + strek("M70 196H566", S, 2) + TX(320, 228, "til sammen: 2 H⁺ for hvert jernion", { s: 21, f: ROD }), "Regnskapet for ett jernion. Fra jern(II) til jern(III) brukes ett H+. Fra jern(III) til jernhydroksid dannes tre H+. Til sammen blir det to H+ for hvert jernion", 620);
/* ---------- pH ---------- */
const skala = () => { const X = p => 28 + p * 41.7; return fig(640, 236, seri(140, i => R(X(i / 10), 84, 5.2, 40, kal(i / 10 + .05), 0, 0)) + R(X(0), 84, X(14) - X(0), 40, "none", 0, 2.4) + seri(15, i => strek(`M${rd(X(i))} 124v8`, S, 1.8) + TX(X(i), 152, i, { s: 17, v: i % 7 ? 500 : 700 })) + [["mage", 1.5, 66], ["flaska", 2.5, 40], ["eddik", 2.5, 0], ["regn", 5.6, 66], ["Folla", 7, 40], ["såpe", 10, 66], ["kalkvann", 12.4, 66]].filter(a => a[2]).map(([t, p, y]) => strek(`M${rd(X(p))} ${y + 6}V82`, S, 1.8) + TX(X(p), y, t, { s: 18, f: t === "flaska" ? RUST : MORK })).join("") + [[0, "10⁰"], [3.5, "10⁻³·⁵"], [7, "10⁻⁷"], [14, "10⁻¹⁴"]].filter(a => a[0] !== 3.5).map(([p, t]) => TX(X(p), 184, t, { s: 19, f: ROD, a: p ? p === 14 ? "end" : "middle" : "start" })).join("") + TX(X(3.5), 184, "[H₃O⁺] i mol/L:", { s: 0.01 }) + TX(28, 216, "[H₃O⁺] i mol/L. Hvert steg mot høyre deler på ti.", { s: 18, a: "start", v: 500 }), "pH-skalaen fra 0 til 14 med fargene til rødkål. Magesaft 1,5, flaska 2,5, regn 5,6, Folla 7, såpe 10 og kalkvann 12,4. Under står konsentrasjonen av H3O+: 1, 10 i minus sjuende og 10 i minus fjortende", 640); };
const tynn = () => { const f = n => { const c = 10 ** -n; return -Math.log10((c + Math.sqrt(c * c + 4e-14)) / 2); }, p = []; for (let n = 1; n <= 9; n += .1) p.push([n - 1, f(n)]); return diagram({ x: [0, 8, 1], y: [0, 8, 1], xn: "antall ganger fortynnet med ti", yn: "pH", b: 600, h: 300, serier: [{ p: [[0, 7], [8, 7]], f: GRA, linje: true, punkt: false, stiplet: true, navn: "rent vann", sted: [.1, 7.3], a: "start" }, { p, f: ROD, linje: true, punkt: false }, { p: [0, 1, 2, 3, 4, 5, 6, 7, 8].map(n => [n, f(n + 1)]), f: ROD, punkt: true, linje: false }], alt: "pH når 0,1 mol per liter saltsyre fortynnes. Den øker med én for hver tidobling fra pH 1 til 6, og flater så ut mot 7" }); };
BOKER["kjemi-1"].mer = [...(BOKER["kjemi-1"].mer || []), () => [

/* ==================== 9 SYRER OG BASER ==================== */
{ navn: "Syrer og baser", f: glassrad(),
  laer: ["bruke Brønsteds definisjon og finne korresponderende par", "skille mellom sterk og konsentrert", "regne mellom pH, pOH og konsentrasjon for sterke syrer og baser", "velge indikator eller pH-meter", "forklare hvorfor vannet i flaska blir surere av å stå"],
  inn: [
    `Alle glassene over inneholder det samme fargestoffet, kokt ut av et kålhode til 25 kroner. Det eneste som er ulikt, er hvor mange protoner som svever rundt i vannet. Fargestoffet har plasser der protoner kan feste seg, og fargen avhenger av hvor mange av plassene som er opptatt.

Et **proton**, H⁺, er et hydrogenatom som har mistet elektronet sitt. Det er en bar atomkjerne, titusener av ganger mindre enn alle andre ioner, og den slår seg aldri til ro alene. Syrer og baser handler om hvem som har det, og hvem som får det.

I februar står det 2,3 på pH-meteret til Oda. På tavla står fortsatt spørsmål nummer fem.`
  ],
  del: [
  { navn: "Hvem gir, hvem tar", ferd: ["kj1-syrebase"], km: "KM6228", antall: [1, 1, 1, 1, 1], inn: [
    `En **syre** er et stoff som gir fra seg et proton. En **base** er et stoff som tar imot det. Definisjonen er fra 1923 og har navn etter dansken Johannes Brønsted. Den sier noe viktig: En syre kan ikke være syre alene. Det må finnes noen å gi til. Reaksjonen der protonet flytter seg, heter en **protolyse**.`,
    { f: protolyse(), t: "Vannet er basen her. Protonet fester seg til et ledig elektronpar på oksygenet." },
    `Ionet som dannes, H₃O⁺, heter **oksoniumion**. Når vi skriver H⁺(aq), er det en snarvei for det samme. Alle sure løsninger har mer H₃O⁺ enn OH⁻. Alle basiske har det motsatt.

### Par som hører sammen

Når en syre har gitt fra seg protonet, er det som er igjen, i stand til å ta et tilbake. Det er en base. De to kalles et **korresponderende par**, og de er like bortsett fra ett H⁺. Ladningen blir alltid én lavere når protonet går.`,
    { f: par(), t: "Ammoniakk i vann. Mot høyre er vannet syre. Mot venstre er ammoniumionet det." },
    { tab: [["Syre", "Korresponderende base", "Slag"], ["HCl, saltsyre", "Cl⁻", "sterk"], ["HNO₃, salpetersyre", "NO₃⁻", "sterk"], ["H₂SO₄, svovelsyre", "HSO₄⁻", "sterk"], ["CH₃COOH, etansyre", "CH₃COO⁻", "svak"], ["H₂CO₃, karbonsyre", "HCO₃⁻", "svak"], ["NH₄⁺, ammonium", "NH₃", "svak"], ["H₂O, vann", "OH⁻", "svært svak"]] },
    `Jo lettere en syre gir fra seg protonet, jo mindre lyst har resten til å ta det igjen. Sterke syrer har derfor svært svake korresponderende baser. Kloridioner i vann gjør det ikke basisk.

### Sterk er ikke konsentrert

En **sterk** syre reagerer fullstendig med vann. Alle molekylene gir fra seg protonet, og vi skriver enkel pil. En **svak** syre reagerer bare delvis og havner i likevekt, ⇌. I 0,10 mol/L etansyre har omtrent 1 av 100 molekyler reagert til enhver tid.

**Konsentrert** er noe helt annet: hvor mye syre det er per liter. De to ordene svarer på hvert sitt spørsmål, og alle fire kombinasjonene finnes.`,
    { f: rute4(), t: "Se loddrett for styrke og vannrett for konsentrasjon." },
    { feil: "Etansyre er en svak syre, så den trenger mindre lut for å bli nøytralisert enn like mye saltsyre.", rett: "Den trenger like mye. Når OH⁻ fjerner protonene som er frie, forskyves likevekten, og nye molekyler gir fra seg sine. Til slutt har alle gjort det. Styrken sier hvor ivrig syren er, og ikke hvor mange protoner den har." },
    `### Stoffer som kan begge deler

En **amfolytt** kan både gi og ta et proton. Vann er den vanligste. Hydrogenkarbonat, HCO₃⁻, er den som holder liv i mange elver. Møter det noe surt, tar det protonet og blir til karbonsyre, som blir til vann og CO₂:

$$\\text{HCO}_3^- + \\text{H}_3\\text{O}^+ \\rightarrow 2\\,\\text{H}_2\\text{O} + \\text{CO}_2$$

Berggrunnen rundt Folldal er kalkrik flere steder, og vannet der har mye HCO₃⁻. Det er grunnen til at Folla har pH rundt 7 tre kilometer nedenfor en bekk som er like sur som cola. Syren er borte. Den ble nøytralisert på veien.

### Metallioner er også syrer

Så til spørsmål fem. Jern i vann er ikke nakent. Hvert ion har seks vannmolekyler rundt seg med oksygenet inn. Et ion med ladning 3+ trekker så hardt i elektronene i disse vannmolekylene at O–H-bindingene blir svakere. Da kan et av hydrogenene løsne som H⁺ og gå over til et vannmolekyl utenfor.`,
    { f: jernsyre(), t: "Det er vannet rundt jernet som gir fra seg protonet, men det er ladningen på jernet som får det til å skje." },
    `Jern(III) er altså en syre, og det er ganske drøyt når man tenker på at det ikke er noe hydrogen i det. Det stopper ikke etter ett proton. Når tre av vannmolekylene har mistet hvert sitt, er ladningen borte, og Fe(OH)₃ faller ut som rust på bunnen:

$$\\text{Fe}^{3+} + 3\\,\\text{H}_2\\text{O} \\;\\text{⇌}\\; \\text{Fe(OH)}_3\\text{(s)} + 3\\,\\text{H}^+$$

Jern(II), med bare to i ladning, er en mye svakere syre. Så lenge jernet er Fe²⁺, skjer det lite. Når bakteriene i flaska har gjort det om til Fe³⁺, begynner det.`,
    { f: regnskap(), t: "Birk hadde rett om det første steget. Reaksjonen var bare ikke ferdig." },
    { eks: "pH i flaska gikk fra 2,5 til 2,3. Er det mye jern som må ha reagert?", los: ["$[\\text{H}_3\\text{O}^+]$ gikk fra $10^{-2{,}5} = 3{,}2$ mmol/L til $10^{-2{,}3} = 5{,}0$ mmol/L.", "Økningen er 1,8 mmol/L. Med to H⁺ per jernion svarer det til 0,9 mmol/L jern.", "Det er 17,2 mmol/L jern i vannet. Så minst 5 prosent har reagert og falt ut.", "**Minst**, for noe av syren gjemmer seg: Sulfationene i vannet kan ta opp H⁺ og bli HSO₄⁻. Det virkelige tallet er høyere."] },
    `Spørsmål fem er besvart, og klassen kan stryke det fra tavla. Vannet blir surere av å stå fordi det inneholder jern som ikke er ferdig reagert. Det betyr også at bekken har med seg mer surhet enn et pH-meter viser. Hvor mye mer, kan man måle, og det skal de gjøre i neste kapittel.`
  ], oppg: [
    { grad: 1, sp: "Skriv den korresponderende basen til:\na) HNO₃\nb) NH₄⁺\nc) HSO₄⁻", svar: "a) NO₃⁻. b) NH₃. c) SO₄²⁻." },
    { grad: 1, sp: "Pek ut syren og basen på venstre side.\na) HCl + OH⁻ → Cl⁻ + H₂O\nb) CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻", svar: "a) HCl er syre, OH⁻ er base. b) Vann er syre, karbonat er base." },
    { grad: 2, sp: "Vis med to likninger at HCO₃⁻ er en amfolytt.", svar: "Som base: HCO₃⁻ + H₃O⁺ → H₂CO₃ + H₂O. Som syre: HCO₃⁻ + OH⁻ → CO₃²⁻ + H₂O." },
    { grad: 2, sp: "Beskriv løsningen med to ord: sterk eller svak, konsentrert eller fortynnet.\na) 12 mol/L HCl\nb) 0,001 mol/L HNO₃\nc) 24 prosent eddik (4 mol/L etansyre)", svar: "a) Sterk og konsentrert. b) Sterk og fortynnet. c) Svak og ganske konsentrert. Den etser likevel, for svak er ikke det samme som ufarlig." },
    { grad: 3, sp: "Skriv protolysen når det løses i vann, og si om løsningen blir sur, basisk eller nøytral.\na) NH₄Cl\nb) CH₃COONa\nc) NaCl", svar: "a) NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺, sur. b) CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻, basisk. c) Ingen protolyse av betydning, nøytral." },
    { grad: 3, sp: "Vannet i flaska har 7,41 mmol/L Al³⁺ i tillegg til jern.\na) Skriv likningen når Al³⁺ feller ut som Al(OH)₃ i vann.\nb) Hvor mange mmol H⁺ per liter gir det til sammen hvis alt feller ut?\nc) Hvorfor har det ikke skjedd i flaska?", svar: "a) Al³⁺ + 3 H₂O ⇌ Al(OH)₃ + 3 H⁺. b) 22,2 mmol/L. c) Likevekten ligger langt mot venstre ved så lav pH. Aluminium begynner først å felle ut når pH er over ca. 3,5, og det meste er ute ved 4,5. Det skjer altså når noe annet tar opp H⁺." },
    { grad: 4, sp: "Oda leser i en gammel lærebok: «Syrer er stoffer som inneholder hydrogen og smaker surt.»\na) Finn et stoff som inneholder hydrogen uten å være en syre i vann.\nb) Finn noe som gjør vann surt uten å inneholde hydrogen.\nc) Hva forklarer Brønsteds definisjon som den gamle ikke gjør? Har den noen svakhet?", svar: "a) Metan, eller sukker. b) Fe³⁺ eller Al³⁺, og CO₂. c) At det trengs en base, at vann kan være begge deler, og at ammoniakk er en base uten OH. Svakhet: Den dekker bare reaksjoner der det flyttes et proton. Det finnes syre-base-lignende reaksjoner uten, og andre definisjoner som tar dem med. Metallionene må forklares med vannet rundt." },
    { grad: 5, sp: "Lag en forklaring på spørsmål fem til resten av skolen. Det skal være én plakat med høyst 60 ord og én figur.\na) Skriv teksten.\nb) Hva har du utelatt, og hvorfor er det forsvarlig?\nc) Hvilken misforståelse er mest sannsynlig, og hvordan forebygger du den?", svar: "a) Egen tekst. Kjernen er: løst jern, bakterier og luft, rust faller ut, og vannmolekylene som ble brukt, slapp fra seg syre. b) For eksempel HSO₄⁻, elektronene og de andre metallene. De endrer ikke hovedsaken. c) At rust er surt, eller at bakteriene lager syre av ingenting. En pil fra vannmolekylet til H⁺ hjelper." }
  ] },
  { navn: "pH teller tierpotenser", ferd: ["kj1-ph"], km: "KM6228 KM6237", antall: [1, 1, 1, 1, 1], inn: [
    `Konsentrasjonen av H₃O⁺ i vann kan være alt fra mer enn 1 mol/L til under 0,00000000000001. Slike tall er umulige å lese høyt. I 1909 foreslo den danske kjemikeren Søren Sørensen, som arbeidet på laboratoriet til et bryggeri, å bare oppgi eksponenten.`,
    { regel: `$$\\text{pH} = -\\lg\\,[\\text{H}_3\\text{O}^+]$$ $$[\\text{H}_3\\text{O}^+] = 10^{-\\text{pH}}$$

Klammene betyr «konsentrasjonen av, i mol/L». Minustegnet gjør at pH som regel blir positiv, og at **lav pH betyr mye syre**. Antall gjeldende siffer i konsentrasjonen blir antall *desimaler* i pH: 0,020 gir 1,70.`, navn: "Definisjonen" },
    { f: skala(), t: "Fargene er de rødkål får. Fra flaska til Folla er det 4,5 steg, og det er omtrent 30 000 ganger." },
    `Skalaen er **logaritmisk**. Hvert steg er en faktor på ti. Da pH i flaska gikk fra 2,5 til 2,3, så det ut som en bagatell, men $10^{0{,}2} = 1{,}6$. Det ble 60 prosent mer H₃O⁺. Ta aldri gjennomsnittet av pH-verdier uten å tenke deg om, og si aldri at pH 2 er dobbelt så surt som pH 4. Det er hundre ganger.

### Vann reagerer med seg selv

Vann er en amfolytt, og noen ytterst få molekyler gir protonet til naboen:

$$2\\,\\text{H}_2\\text{O} \\;\\text{⇌}\\; \\text{H}_3\\text{O}^+ + \\text{OH}^-$$

I rent vann ved 25 °C er begge konsentrasjonene $1{,}0 \\cdot 10^{-7}$ mol/L. Derfor er pH 7,00 nøytralt. Ganger du de to med hverandre, får du det samme tallet i *alle* vannløsninger ved den temperaturen:

$$[\\text{H}_3\\text{O}^+] \\cdot [\\text{OH}^-] = 1{,}0 \\cdot 10^{-14}$$

Er det mye av den ene, må det være lite av den andre. Tar vi logaritmen av begge sider, får vi en regel som er lettere å bruke: **pH + pOH = 14,00**, der pOH er minus logaritmen til [OH⁻].

### Sterke syrer og baser

Er syren sterk, har alt reagert, og [H₃O⁺] er lik konsentrasjonen av syren. For en sterk base finner du OH⁻ først og går veien om pOH.`,
    { eks: "Finn pH i a) 0,020 mol/L HCl, b) 0,050 mol/L NaOH, c) 0,010 mol/L Ca(OH)₂.", los: ["**a)** $[\\text{H}_3\\text{O}^+] = 0{,}020$. $\\text{pH} = -\\lg 0{,}020 = 1{,}70$", "**b)** $[\\text{OH}^-] = 0{,}050$. $\\text{pOH} = 1{,}30$. $\\text{pH} = 14{,}00 - 1{,}30 = 12{,}70$", "**c)** To OH⁻ per enhet: $[\\text{OH}^-] = 0{,}020$. $\\text{pOH} = 1{,}70$. $\\text{pH} = 12{,}30$", "Er svaret rimelig? Syren er under 7, basene over. Den vanligste tabben er å glemme siste steg og oppgi pOH."] },
    { eks: "25,0 mL 0,100 mol/L HCl blandes med 15,0 mL 0,100 mol/L NaOH. Hva blir pH?", los: ["$n(\\text{H}_3\\text{O}^+) = 0{,}100 \\cdot 25{,}0 = 2{,}50$ mmol. $n(\\text{OH}^-) = 1{,}50$ mmol.", "De nøytraliserer hverandre 1 : 1. Igjen er 1,00 mmol H₃O⁺.", "Volumet er nå 40,0 mL: $[\\text{H}_3\\text{O}^+] = \\dfrac{1{,}00 \\text{ mmol}}{40{,}0 \\text{ mL}} = 0{,}0250$ mol/L", "$\\text{pH} = 1{,}60$. Selv om 60 prosent av syren er borte, har pH bare gått fra 1,0 til 1,6."] },
    `Det siste overrasker mange. pH endrer seg lite før nesten all syren er brukt opp, og så smeller det. Den effekten er grunnlaget for titrering.

### Fortynning

Tynner du en sterk syre ti ganger, stiger pH med 1. Gjør du det igjen, stiger den med 1 til. Men du kan aldri vaske en syre så godt at den blir basisk.`,
    { f: tynn(), t: "0,1 mol/L HCl fortynnet med ti, gang på gang. Til slutt er det vannets eget H₃O⁺ som bestemmer." },
    `### Svake syrer

For en svak syre kan du ikke sette konsentrasjonen rett inn i formelen. 0,10 mol/L etansyre har pH 2,88 og ikke 1,00. Regner du baklengs, er [H₃O⁺] $1{,}3 \\cdot 10^{-3}$ mol/L, og det er 1,3 prosent av syren. I Kjemi 1 måler vi pH for svake syrer. I Kjemi 2 lærer du å regne den ut.

### Å måle

En **indikator** er selv en svak syre, der syren og den korresponderende basen har ulik farge. Den skifter i et lite område, **omslagsområdet**, der omtrent halvparten har gitt fra seg protonet. Indikatorer er billige og raske, og gir et svar på en halv til én pH-enhet nær.`,
    { tab: [["Indikator", "Sur farge", "Basisk farge", "Omslag"], ["metyloransje", "rød", "gul", "3,1–4,4"], ["bromtymolblått", "gul", "blå", "6,0–7,6"], ["fenolftalein", "fargeløs", "rosa", "8,2–10"]] },
    `Et **pH-meter** måler en spenning over en tynn glassmembran og er mye mer nøyaktig, hvis det er **kalibrert**: justert mot to løsninger med kjent pH, gjerne 4,00 og 7,00. Elektroden skylles med destillert vann mellom hver måling, og den skal aldri tørke ut. Skal du måle en endring på 0,2, som i flaska, er indikatorpapir ubrukelig.

### En regnefeil i Gorbekken

Husker du forsøket fra 2018, der gruvevann ble blandet med vann fra Gorbekken? Oda vil sjekke det med det hun har lært. Bekken har i snitt rundt 0,7 mmol/L HCO₃⁻, og hvert av dem tar ett H₃O⁺. I en liter fra flaska er det 3,2 mmol H₃O⁺. Da trengs det 3,2 : 0,7 = 4,6 liter bekkevann, og så er syren borte.

I virkeligheten blandet de én del gruvevann med tretti deler bekk, mer enn seks ganger så mye som Oda kom fram til. pH ble bare 3 til 3,5.

«Regnestykket er riktig», sier Yonas.

«Ja», sier Oda. «Og svaret er helt feil.»

Etter forrige delkapittel har du nok til å si hvorfor. Bekken nøytraliserte de protonene som var der. Så ga jernet fra seg nye.`,
    { gjor: `Du trenger rødkål, kokende vann, en sil, små glass og ting fra kjøkkenet: sitronsaft, eddik, farris, melk, natron, flytende såpe. Ikke bruk rengjøringsmidler med klor, og bland ikke prøvene.

1. Hakk en neve rødkål, hell på kokende vann, vent ti minutter og sil. La den avkjøles.
2. Ha 1 ss saft i hvert glass og litt av hver prøve. Noter fargen.
3. Ranger dem fra sur til basisk ved hjelp av fargene i begynnelsen av kapitlet, og anslå pH.
4. Ha natron i eddikglasset, litt om gangen. Hva skjer med fargen, og når slutter det å bruse?
5. Hvor stor er usikkerheten i anslagene dine? Hvilke to prøver klarer du ikke å skille?`, navn: "Kål som måleinstrument" },
    { feil: "pH i en løsning med 0,001 mol/L OH⁻ er 3.", rett: "3 er pOH. pH = 14 − 3 = 11. Spør deg alltid først om løsningen er sur eller basisk, og se om svaret havner på riktig side av 7." },
    `### Etiketten så langt`,
    { f: etikett(9), t: "Den eneste linjen på etiketten som trengte to datoer." }
  ], oppg: [
    { grad: 1, sp: "Regn uten kalkulator. Hva er pH når [H₃O⁺] er:\na) 10⁻⁴ mol/L?\nb) 0,01 mol/L?\nc) 10⁻⁹ mol/L?", svar: "a) 4. b) 2. c) 9." },
    { grad: 1, sp: "Løsning A har pH 3, og løsning B har pH 6. Hvor mange ganger så høy er [H₃O⁺] i A?", svar: "1000 ganger." },
    { grad: 2, sp: "Finn pH i:\na) 0,0035 mol/L HNO₃\nb) 0,20 mol/L KOH", svar: "a) 2,46. b) pOH = 0,70, pH = 13,30." },
    { grad: 2, sp: "Magesaft har pH 1,5. Hva er [H₃O⁺]?", svar: "10⁻¹·⁵ = 0,032 mol/L, eller 0,03 med riktig antall siffer." },
    { grad: 3, sp: "30,0 mL 0,100 mol/L NaOH blandes med 20,0 mL 0,100 mol/L HCl. Finn pH.", svar: "3,00 − 2,00 = 1,00 mmol OH⁻ igjen i 50,0 mL, altså 0,0200 mol/L. pOH = 1,70, pH = 12,30." },
    { grad: 3, sp: "Hvor mange milligram natron (NaHCO₃) trengs for å ta opp det H₃O⁺ som pH-meteret viser i en halv liter med pH 2,5? Hvorfor vil pH likevel ikke bli 7?", svar: "0,00316 · 0,50 = 1,58 mmol, og 1,58 · 84,01 = 133 mg. Når pH stiger, gir Fe³⁺ og Al³⁺ fra seg flere protoner. De må også nøytraliseres." },
    { grad: 4, sp: "En kommune skriver: «Gjennomsnittlig pH i avløpsvannet var 7,0 i går, så alt var i orden.» Loggen viser pH 3,0 i 12 timer og 11,0 i 12 timer.\na) Hva er galt med å ta gjennomsnittet?\nb) Hva ville pH blitt hvis alt vannet ble samlet i en tank, og det var sterk syre og sterk base?\nc) Hvilke tall burde stått i rapporten?", svar: "a) Vannet var aldri nøytralt. Et snitt skjuler at det var svært surt halve døgnet og svært basisk resten. b) Med like store volumer er det 10⁻³ mol/L av begge, og de nøytraliserer hverandre: pH 7. I en tank stemmer altså svaret, men fisken bodde ikke i tanken. c) Høyeste og laveste verdi, hvor lenge det varte, og hvor mye vann som gikk ut." },
    { grad: 5, sp: "Hvor surt er havet? pH i overflaten har falt fra rundt 8,2 i førindustriell tid til rundt 8,1 i dag, fordi havet tar opp CO₂.\na) Hvor mange prosent har [H₃O⁺] økt?\nb) Forklar med likninger hvorfor CO₂ gjør vann surere.\nc) Skjell er laget av CaCO₃. Hva skjer med karbonationene når [H₃O⁺] øker?\nd) En kommentator skriver at «havforsuring er et skremmeord, for havet er fortsatt basisk». Skriv et svar på tre–fire setninger.", svar: "a) 10⁰·¹ = 1,26, altså 26 prosent. b) CO₂ + H₂O ⇌ H₂CO₃, og H₂CO₃ + H₂O ⇌ HCO₃⁻ + H₃O⁺. c) CO₃²⁻ + H₃O⁺ → HCO₃⁻ + H₂O. Det blir færre karbonationer, og det blir vanskeligere for dyr å bygge skall. d) Et godt svar gir rett i at pH er over 7, forklarer at «forsuring» beskriver retningen, og at det er endringen og karbonatet dyrene merker. En økning på en firedel er stor for liv som er tilpasset noe annet." }
  ] },
  { navn: "Test deg selv", ferd: [], km: "KM6228 KM6234 KM6236", antall: 0, inn: [
`Syre-base-oppgaver ser ofte ut som regneoppgaver. De fleste feilene kommer likevel før regningen, i valget mellom fire ting som ligner: om stoffet er en syre eller en base, om det er sterkt eller svakt, om det er mye eller lite av det, og om noe annet er i glasset og reagerer med det.`,
    { tab: [["Ser du …", "tenk på …"], ["en pH, og du skal ha mol/L", "$10^{-\\text{pH}}$"], ["en sterk base", "[OH⁻] først, så pOH, og pH til slutt"], ["en svak syre", "Du kan ikke sette konsentrasjonen rett inn"], ["syre *og* base i samme glass", "mol av hver, trekk fra, del på hele volumet"], ["et salt i vann", "Kan et av ionene gi eller ta et H⁺?"], ["et metallion med 3+", "Vannet rundt det gir fra seg H⁺"]] },
    { eks: "Fem glass har mistet etikettene. I hvert er det 0,10 mol/L av HCl, CH₃COOH, NaCl, Na₂CO₃ eller NaOH. pH-meteret viser 7,0, 11,6, 1,0, 13,0 og 2,9. Hvilket er hva?", navn: "Fem glass uten etikett", los: ["**Sorter først:** To er sure, ett er nøytralt og to er basiske.", "**De sure:** En sterk syre på 0,10 mol/L har pH 1,0. Det er HCl. Etansyre er svak, gir mindre H₃O⁺ og er 2,9.", "**Den nøytrale:** Verken Na⁺ eller Cl⁻ vil ha eller gi protoner. NaCl.", "**De basiske:** NaOH er sterk, pOH er 1,0 og pH 13,0. Karbonat er en svak base: $\\text{CO}_3^{2-} + \\text{H}_2\\text{O} \\;\\text{⇌}\\; \\text{HCO}_3^- + \\text{OH}^-$. Det gir 11,6.", "**Kontroll:** Drypp HCl i glasset med 11,6. Det skal bruse. Det gjør ikke NaOH.", "**Merk:** De to syrene trenger *like mye* NaOH. pH er ulik, men antallet protoner å hente er det samme."] },
    `Ingen utregning var lengre enn én linje. Det som løste oppgaven, var å vite hva hvert stoff gjør med vannet.

### To svar på samme spørsmål

*«En løsning har pH 3,0. Hva vet du om den?»*`,
    { les: "Middels svar", tekst: `Den er sur, for pH er under 7. Jo lavere pH, jo surere. [H₃O⁺] er 0,001 mol/L.` },
    { les: "Godt svar", tekst: `Den er sur, og [H₃O⁺] er 10⁻³ mol/L. Det er 10 000 ganger mer enn i rent vann. Men jeg vet ikke hvor mye *syre* det er. Er det saltsyre, er konsentrasjonen 0,001 mol/L. Er det etansyre, må den være rundt 0,06 for å gi samme pH, og da trengs det omtrent seksti ganger så mye lut for å nøytralisere den. Jeg vet heller ikke om det er metallioner i den som gir fra seg flere protoner når pH stiger. pH sier hvor mange som er løse akkurat nå, og ikke hvor mange som står i kø.` },
    `Begge regner riktig. Det andre svaret sier også hva tallet *ikke* forteller, og det er det spørsmålet egentlig er ute etter når noen spør «hva vet du om den?». Det er samme tanke som skiller et pH-meter fra det dere skal gjøre med flaska i neste kapittel.

### Fem feller

- **Å oppgi pOH som pH.** Er basen din på 1,3, har du stoppet for tidlig.
- **Å si at pH 2 er dobbelt så surt som pH 4.** Det er hundre ganger.
- **Å si «sterk» om noe som er konsentrert.** Sterk handler om hvor stor del som har reagert.
- **Å glemme det nye volumet** når to løsninger er blandet.
- **Å tro at alt som er surt, inneholder en syre på etiketten.** Fe³⁺, Al³⁺ og CO₂ gjør vann surt.

### Arket på veggen

Birk løfter pennen for å skrive *Det er for surt*. Så leser han setning nummer to på tavla og setter korken på igjen. I elva er pH rundt 7. Hydrogenkarbonatet har tatt syren.

«Men hva skjedde med kobberet da?» spør Oda.

De blar tilbake til figuren over når metallene feller ut. Jern og aluminium er for lengst ute ved pH 7. Kobberet henger igjen, og med bare noen mikrogram i literen er det ingenting som presser det ut.

Det betyr at elva kan være klar, nøytral og full av oksygen, og likevel ha noe i seg som ikke hører hjemme der. «Vi har strøket alt som *syntes*», sier Yonas. Han ser på det som står igjen, og på streken han satte under Cu²⁺(aq) i høst.`
  ], oppg: [
    { grad: 1, sp: "Hva er pH omtrent, og er det surt, nøytralt eller basisk?\na) 0,1 mol/L HCl\nb) rent vann ved 25 °C\nc) 0,1 mol/L NaOH", svar: "a) 1, surt. b) 7, nøytralt. c) 13, basisk." },
    { grad: 2, sp: "Skriv likning og pek ut begge parene: etansyre i vann.", svar: "CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺. Par 1: CH₃COOH og CH₃COO⁻. Par 2: H₃O⁺ og H₂O." },
    { grad: 2, sp: "0,37 g Ca(OH)₂ løses i vann til 500 mL.\na) Finn [OH⁻].\nb) Finn pH.", svar: "a) M = 74,10 g/mol, n = 0,0050 mol, c = 0,010 mol/L, [OH⁻] = 0,020 mol/L. b) pOH = 1,70, pH = 12,30." },
    { grad: 3, sp: "Hvorfor felles jernet i gruvevann ut når det tilsettes kalk? Svar på to måter: en gang med fellingsreglene fra kapittel 6 og en gang med likevekten fra dette kapitlet.", svar: "Felling: Kalk gir OH⁻, og Fe(OH)₃ er tungtløselig. Likevekt: Fe³⁺ + 3 H₂O ⇌ Fe(OH)₃ + 3 H⁺. OH⁻ fjerner H⁺, og likevekten forskyves mot høyre. Det er den samme hendelsen beskrevet fra to sider." },
    { grad: 3, sp: "Birk måler pH i regnvann hjemme til 5,6 og ringer kommunen om sur nedbør. Hva bør de svare?", svar: "At 5,6 er omtrent det rent regnvann får av CO₂ i lufta. Sur nedbør er lavere enn det, gjerne under 5, og skyldes svovelsyre og salpetersyre. Han bør også fortelle hva han målte med, for med indikatorpapir er usikkerheten en halv enhet." },
    { grad: 4, sp: "To løsninger har pH 3,0. Den ene er saltsyre og den andre etansyre.\na) Hvilken er mest konsentrert?\nb) Du tilsetter 0,10 mol/L NaOH til begge. Hvilken trenger mest?\nc) Hvilken tror du bruser lengst med en kalkbit?", svar: "a) Etansyren, for bare en liten del har gitt fra seg H⁺. b) Etansyren, av samme grunn. c) Etansyren. De starter omtrent like fort, men den har mye mer syre på lager." },
    { grad: 5, sp: "Et firma selger «basisk vann med pH 9,5 som avsyrer kroppen».\na) Hvor mange mmol OH⁻ er det i en liter?\nb) Magesaft har pH rundt 1,5. Hvor mange milliliter magesaft skal til for å nøytralisere hele literen?\nc) Skriv et svar til en venn som vurderer å kjøpe det. Bruk tallene, og vær hyggelig.", svar: "a) pOH = 4,5, så [OH⁻] = 3,2 · 10⁻⁵ mol/L = 0,032 mmol i en liter. b) Magesaft har 32 mmol/L H₃O⁺, altså 32 µmol i hver milliliter. Det holder med én milliliter. c) For eksempel: Magen er surere enn cola med vilje, og én milliliter magesaft gjør vannet surt igjen. Vannet er trygt og slukker tørsten, men det gjør springvannet også." }
  ] }
  ],
  sam: [
"En **syre** gir fra seg et proton, og en **base** tar imot det. Reaksjonen heter **protolyse**.",
    "Et **korresponderende par** er like bortsett fra ett H⁺.",
    "**Sterk** er hvor stor del som har reagert. **Konsentrert** er hvor mye det er per liter.",
    "$\\text{pH} = -\\lg[\\text{H}_3\\text{O}^+]$. Ett steg er en faktor på ti.",
    "pH + pOH = 14,00 ved 25 °C.",
    "Blandinger: finn mol av hver, trekk fra, og del på det nye volumet.",
    "**Fe³⁺ og Al³⁺** er syrer, for vannet rundt dem gir fra seg protoner. Når jern(II) blir oksidert og faller ut som rust, blir vannet surere.",
    "En **indikator** skifter farge i et lite område. Et **pH-meter** må kalibreres."
  ],
  samf: fig(640, 300, [["protolyse", "syren gir H⁺, basen tar", "par: bare ett H⁺ forskjell", LYSBLA], ["styrke", "sterk: alle, →   svak: noen, ⇌", "ikke det samme som konsentrert", LYSROD], ["pH", "−lg[H₃O⁺]", "ett steg er ti ganger", LYSGUL], ["pOH", "pH + pOH = 14,00", "for baser: finn OH⁻ først", LYSGRONN], ["jern", "Fe²⁺ → Fe³⁺ → Fe(OH)₃", "gir to H⁺ for hvert jernion", "#f3d3b8"]].map(([a, c, d, f], i) => { const y = 2 + i * 60; return R(2, y, 122, 52, f, 6, 2) + TX(63, y + 33, a, { s: 20, f: MORK }) + TX(140, y + 22, c, { s: 19, a: "start" }) + TX(140, y + 46, d, { s: 18, a: "start", v: 500 }); }).join(""), "Oppsummering av kapitlet: protolyse, styrke, pH, pOH og jern som syre")
}
]];
}
