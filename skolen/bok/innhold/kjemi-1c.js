/* Kjemi 1, kapittel 3: Kjemispråket. Navn på salter, molekylforbindelser, syrer og organiske stoffer.
   Kilder: Méthode de nomenclature chimique (1787), IUPAC stiftet 1919, CAS-numre for kobbersulfat pentahydrat (7758-99-8) og vann (7732-18-5), kontrollsifrene er regnet ut.
   Kokepunkter: vanlige tabellverdier. Grenser for nitrat og nitritt: drikkevannsforskriften. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, KULL, LILLA, MORK, RUST, VANN, CUBLA, LYSGUL, LYSBLA, LYSGRONN, LYSROD, LYSLILLA, LYSGRA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, etikett, beger } = BOKER["kjemi-1"].v;
/* ---------- Glasset med fire lapper ---------- */
const glasset = () => { const t = terning(11), kr = seri(62, i => { const x = 246 + t() * 148, y = 214 - t() * 84, s = 9 + t() * 9; return y > 128 ? P(`M${rd(x - s)} ${rd(y)}L${rd(x - s * .3)} ${rd(y - s)}L${rd(x + s)} ${rd(y - s * .5)}L${rd(x + s * .5)} ${rd(y + s * .7)}Z`, ["#2f7fd0", "#4f9be2", "#1f66b2", "#74b5ee"][i % 4], 1.4, "#164a84") : ""; });
  const lapp = (x, y, b, a, c, v) => G(x, y, 1, R(-b / 2, -30, b, 60, "#fbf4e2", 3, 1.8, MORK) + TX(0, -5, a, { s: 20, f: MORK }) + TX(0, 19, c, { s: 17, f: "#5b5246", v: 500 }), v);
  return fig(640, 262, `<clipPath id="k3a"><rect width="640" height="262" rx="6"/></clipPath><g clip-path="url(#k3a)">` + R(0, 0, 640, 262, "#dfe6e2", 0, 0) + R(0, 214, 640, 50, "#a97b52", 0, 0) + strek("M0 214H640", "#6e4c2f", 3) + P("M232 78V206Q232 226 252 226H388Q408 226 408 206V78Q408 64 392 60V46H248V60Q232 64 232 78Z", "#f4f9fb", 0) + kr + P("M232 78V206Q232 226 252 226H388Q408 226 408 206V78Q408 64 392 60V46H248V60Q232 64 232 78Z", "none", 3, MORK) + R(240, 20, 160, 28, "#3c4652", 4, 2, MORK) + strek("M246 92V196", "#fff", 5, 'opacity=".8"')
    + strek("M196 74L240 64M196 168L236 150M444 74L400 64M444 168L404 150", "#7d7466", 1.8) + lapp(112, 72, 190, "blåstein", "maleren, 1850", -3) + lapp(112, 168, 190, "kobbervitriol", "apoteket, 1900", 2) + lapp(530, 72, 196, "kobber(II)sulfat", "læreboka", 3) + lapp(530, 168, 196, "CuSO₄ · 5 H₂O", "hele verden", -2) + "</g>", "Et glass med blå krystaller og fire lapper: blåstein, kobbervitriol, kobber(II)sulfat og formelen CuSO₄ · 5 H₂O", 640); };
/* ---------- Hvilken regel gjelder? ---------- */
const navnetre = () => { const b = (x, y, w, t, f, s = 18) => { const n = t.split("\n").length, h = 18 + n * 22; return R(x - w / 2, y, w, h, f, 6, 2) + TX(x, y + 25, t, { s, f: MORK }); };
  return fig(640, 352, b(320, 4, 380, "Er det metall eller NH₄⁺ i formelen?", LYSGUL) + pil(230, 46, 156, 86, S, 2.4) + pil(410, 46, 484, 86, S, 2.4) + TX(168, 66, "ja", { s: 18, a: "end", f: GRONN }) + TX(472, 66, "nei", { s: 18, a: "start", f: ROD }) + b(156, 90, 296, "SALT: kan metallet ha\nflere ladninger?", LYSBLA) + b(484, 90, 296, "Begynner den med H,\nog er stoffet løst i vann?", LYSBLA)
    + pil(110, 154, 78, 194, S, 2.4) + pil(200, 154, 234, 194, S, 2.4) + TX(82, 176, "nei", { s: 18, a: "end", f: ROD }) + TX(228, 176, "ja", { s: 18, a: "start", f: GRONN }) + pil(440, 154, 406, 194, S, 2.4) + pil(530, 154, 562, 194, S, 2.4) + TX(410, 176, "ja", { s: 18, a: "end", f: GRONN }) + TX(558, 176, "nei", { s: 18, a: "start", f: ROD })
    + b(78, 198, 150, "de to navnene\netter hverandre", LYSGRONN, 17) + b(238, 198, 150, "ladningen\nmed romertall", LYSGRONN, 17) + b(398, 198, 150, "SYRE:\neget navn", LYSGRONN, 17) + b(560, 198, 154, "MOLEKYL:\ntell med tallord", LYSGRONN, 17)
    + [["MgCl₂", "magnesium-\nklorid", 78], ["FeCl₃", "jern(III)-\nklorid", 238], ["H₂SO₄", "svovelsyre", 398], ["N₂O₄", "dinitrogen-\ntetraoksid", 560]].map(([a, c, x]) => TX(x, 288, a, { s: 20 }) + TX(x, 313, c, { s: 17, v: 500 })).join(""), "Et tre med spørsmål som leder til riktig regel. Metall i formelen gir et salt, med romertall hvis metallet kan ha flere ladninger. Ellers er det en syre med eget navn eller et molekyl med tallord", 620); };
/* ---------- Ladninger som klosser ---------- */
const klosser = () => { const k = (x, y, n, t, f, c) => R(x, y, n * 52 - 4, 50, f, 5, 2) + TX(x + (n * 52 - 4) / 2, y + 33, t, { s: 20, f: MORK }) + seri(n, i => TX(x + 24 + i * 52, y + (c === "+" ? -8 : 72), c, { s: 22, f: c === "+" ? ROD : BLA })); return fig(560, 210, k(20, 44, 3, "Al³⁺", "#d5dbe2", "+") + k(176, 44, 3, "Al³⁺", "#d5dbe2", "+") + k(20, 104, 2, "SO₄²⁻", "#f6e58d", "−") + k(124, 104, 2, "SO₄²⁻", "#f6e58d", "−") + k(228, 104, 2, "SO₄²⁻", "#f6e58d", "−") + TX(440, 82, "6 +", { s: 24, f: ROD }) + TX(440, 140, "6 −", { s: 24, f: BLA }) + strek("M352 22V190", GRA, 1.6, 'stroke-dasharray="5 5"') + TX(174, 204, "to og tre: Al₂(SO₄)₃", { s: 20 }), "To aluminiumioner med tre plusser hver ligger over tre sulfationer med to minuser hver. Radene er like lange", 520); };
/* ---------- Strekformler ---------- */
// p: punkter, b: [fra, til, farge, dobbel], t: [punkt, tekst, farge, dx, dy], n: [punkt, tall, dx, dy]
const strekf = ({ p, b, t = [], n = [] }) => b.map(([i, j, f = S, d]) => { const [x1, y1] = p[i], [x2, y2] = p[j], v = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(v) * 4, ny = Math.cos(v) * 4; return d ? strek(`M${rd(x1 + nx)} ${rd(y1 + ny)}L${rd(x2 + nx)} ${rd(y2 + ny)}M${rd(x1 - nx)} ${rd(y1 - ny)}L${rd(x2 - nx)} ${rd(y2 - ny)}`, f, 3.2) : strek(`M${x1} ${y1}L${x2} ${y2}`, f, 3.4); }).join("") + t.map(([i, s, f = S, dx = 0, dy = 8]) => TX(p[i][0] + dx, p[i][1] + dy, s, { s: 23, f })).join("") + n.map(([i, s, dx = 0, dy = -12]) => TX(p[i][0] + dx, p[i][1] + dy, s, { s: 17, f: GRA === "" ? S : "#5b6671" })).join("");
const navnedeler = () => fig(600, 250, G(150, 30, 1, strekf({ p: [[40, 96], [92, 66], [144, 96], [196, 66], [248, 96], [196, 6]], b: [[0, 1, GRONN], [1, 2, BLA], [2, 3, BLA], [3, 4, BLA], [3, 5, ROD]], t: [[0, "HO", GRONN, -20, 14]], n: [[1, "1", 0, -10], [2, "2", 0, 26], [3, "3", 14, -6], [4, "4", 0, 26]] }))
  + [["3-metyl", ROD, 118, "sidegruppe"], ["but", BLA, 246, "fire karbon"], ["an", "#5b6671", 330, "enkle bindinger"], ["-1-ol", GRONN, 462, "OH på nr. 1"]].map(([a, f, x, c], i) => TX([146, 236, 288, 352][i], 186, a, { s: 30, f })).join("") + [["sidegruppe", ROD, 100, 140], ["fire karbon", BLA, 222, 234], ["bare enkle", "#5b6671", 342, 290], ["OH på nr. 1", GRONN, 474, 366]].map(([t, f, x, x2]) => strek(`M${x2} 196L${x} 216`, f, 1.8) + TX(x, 236, t, { s: 18, f })).join(""), "Strekformelen til 3-metylbutan-1-ol med navnet delt i farger. Tre-metyl er sidegruppen, but er fire karbonatomer, an betyr bare enkle bindinger, og 1-ol er OH på karbon nummer 1", 580);
const skrivemater = () => fig(640, 200, [["C₃H₈O", "molekylformel", "hva og hvor mange", 82], ["CH₃CH(OH)CH₃", "kondensert formel", "hvem sitter på hvem", 268]].map(([a, c, d, x]) => TX(x, 76, a, { s: 22 }) + TX(x, 148, c, { s: 18 }) + TX(x, 174, d, { s: 17, v: 500 })).join("") + G(420, 34, 1, strekf({ p: [[0, 60], [46, 34], [92, 60], [46, -14]], b: [[0, 1], [1, 2], [1, 3]], t: [[3, "OH", ROD, 12, 4]] })) + TX(466, 148, "strekformel", { s: 18 }) + TX(466, 174, "skjelettet", { s: 17, v: 500 }) + TX(590, 76, "= C", { s: 1 }) + strek("M170 30V180M372 30V180", GRA, 1.4, 'stroke-dasharray="5 5"') + G(556, 60, 1, P("M-4 12L18 0L40 12", "none", 3.2) + pil(18, -36, 18, -8, ROD, 2.4) + TX(18, -44, "knekk = C", { s: 17, f: ROD })), "Propan-2-ol skrevet på tre måter: molekylformel, kondensert formel og strekformel, der hver knekk er et karbonatom", 620);
const tellretning = () => { const p = [[10, 40], [56, 66], [102, 40], [148, 66], [194, 40], [240, 66], [148, 116]], s = { p, b: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [3, 6, ROD]] }; return fig(600, 214, G(10, 24, 1, strekf({ ...s, n: ["1", "2", "3", "4", "5", "6"].map((t, i) => [i, t, 0, i % 2 ? 24 : -12]).map(a => a[1] === "4" ? [3, "4", -16, 20] : a) })) + G(330, 24, 1, strekf({ ...s, n: ["6", "5", "4", "3", "2", "1"].map((t, i) => [i, t, 0, i % 2 ? 24 : -12]).map(a => a[1] === "3" ? [3, "3", -16, 20] : a) })) + TX(135, 174, "4-metylheksan", { s: 20, f: ROD }) + strek("M62 168H208", ROD, 2.4) + TX(135, 202, "feil vei", { s: 18, v: 500 }) + TX(455, 174, "3-metylheksan", { s: 20, f: GRONN }) + TX(455, 202, "lavest tall", { s: 18, v: 500 }), "Den samme kjeden talt fra hver sin ende. Fra venstre får sidegruppen nummer 4, fra høyre nummer 3. Det laveste tallet er riktig", 580); };
const lag6 = () => { const O = (x, y, t, a = "start") => TX(x, y, t, { s: 21, f: ROD, a }), z = l => strek("M" + l.map(q => q.join(" ")).join("L"), S, 3), dob = (x, y, dx, dy) => strek(`M${x - 4} ${y}l${dx} ${dy}M${x + 4} ${y}l${dx} ${dy}`, S, 3), k = [["alkohol", "–OH", "etanol\n-ol", z([[10, 60], [50, 38], [84, 58]]) + O(86, 72, "OH")], ["aldehyd", "–CHO", "etanal\n-al", z([[14, 66], [56, 42], [92, 62]]) + dob(56, 42, 0, -24) + O(48, 16, "O") + TX(96, 74, "H", { s: 21, a: "start" })], ["keton", "–CO–", "propanon\n-on", z([[14, 66], [58, 42], [102, 66]]) + dob(58, 42, 0, -24) + O(50, 16, "O")], ["karboksylsyre", "–COOH", "etansyre\n-syre", z([[14, 66], [56, 42], [90, 60]]) + dob(56, 42, 0, -24) + O(48, 16, "O") + O(92, 74, "OH")], ["ester", "–COO–", "metyletanoat\n-oat", z([[4, 66], [42, 42], [70, 58]]) + dob(42, 42, 0, -24) + O(34, 16, "O") + O(72, 74, "O") + z([[92, 60], [120, 44]])], ["amin", "–NH₂", "etylamin\n-amin", z([[10, 60], [50, 38], [84, 58]]) + TX(86, 72, "NH₂", { s: 21, f: BLA, a: "start" })]];
  return fig(640, 366, k.map(([a, c, d, t], i) => { const x = 2 + (i % 3) * 214, y = 2 + (i > 2 ? 184 : 0); return R(x, y, 206, 176, "none", 8, 1.8, GRA) + TX(x + 12, y + 26, a, { s: 19, a: "start" }) + G(x + 42, y + 38, 1, t) + TX(x + 103, y + 142, d.split("\n")[0], { s: 18, v: 500 }) + TX(x + 103, y + 166, "endelse " + d.split("\n")[1], { s: 17, f: GRONN }); }).join(""), "Seks stoffklasser med strekformel og endelse: alkohol, aldehyd, keton, karboksylsyre, ester og amin", 620); };
const hydrat = () => { const t = terning(5), hg = (x, f, k) => seri(26, i => { const s = 8 + t() * 7, a = x + (t() - .5) * 104 * (1 - (i / 26) * .55), y = 128 - i / 26 * 42 - t() * 8; return P(`M${rd(a - s)} ${rd(y)}L${rd(a - s * .2)} ${rd(y - s * .9)}L${rd(a + s)} ${rd(y - s * .3)}L${rd(a + s * .4)} ${rd(y + s * .7)}Z`, f[i % 3], 1.2, k); }); return fig(640, 212, E(120, 136, 92, 16, "#e6e2d8", 2) + hg(120, ["#2f7fd0", "#4f9be2", "#74b5ee"], "#164a84") + E(520, 136, 92, 16, "#e6e2d8", 2) + hg(520, ["#f6f7f8", "#e4e8ec", "#ffffff"], "#98a2ab") + pil(236, 92, 404, 92, S, 3) + TX(320, 78, "varme", { s: 19, f: ROD }) + pil(404, 124, 236, 124, S, 3) + TX(320, 152, "vann", { s: 19, f: BLA }) + TX(120, 182, "CuSO₄ · 5 H₂O", { s: 20 }) + TX(120, 206, "249,7 g/mol", { s: 17, v: 500 }) + TX(520, 182, "CuSO₄", { s: 20 }) + TX(520, 206, "159,6 g/mol", { s: 17, v: 500 }), "Blå krystaller av kobbersulfat med krystallvann til venstre. Varme driver ut vannet og gir hvitt, vannfritt pulver til høyre. Vann gjør det blått igjen", 600); };
BOKER["kjemi-1"].mer = [...(BOKER["kjemi-1"].mer || []), () => [

/* ==================== 3 KJEMISPRÅKET ==================== */
{ navn: "Kjemispråket", f: glasset(),
  laer: ["sette navn på salter, molekylforbindelser og syrer, og skrive formelen ut fra navnet", "bruke romertall, tallord og krystallvann riktig", "lese og tegne strekformler", "gi organiske stoffer IUPAC-navn, og kjenne igjen seks stoffklasser", "forklare hvorfor et presist navn er et spørsmål om sikkerhet"],
  inn: [
    `I skapet på kjemirommet står et glass med blå krystaller. Etiketten er falt av. Reidun spør hva det er, og får fire svar.

«Blåstein», sier Birk. Bestefaren hans hadde det i fjøset. «Kobbervitriol», sier Oda, som har lest det på en gammel krukke. «Kobbersulfat», sier Yonas. «Kobber(II)sulfat med fem krystallvann», sier Reidun. Alle har rett. Bare det siste svaret er nok til å veie opp riktig mengde.

Et navn i kjemien skal gjøre én jobb: Den som hører det, skal kunne skrive formelen, og omvendt. I 1787 ga fire franske kjemikere, blant dem Antoine Lavoisier, ut et forslag til hvordan. Før det het stoffene ting som «vitriololje» og «spansk grønt». I dag er det den internasjonale kjemiunionen IUPAC som holder reglene ved like. Den ble stiftet i 1919, og den gir seg ikke.`
  ],
  del: [
  { navn: "Fra formel til navn", ferd: ["kj1-sprak"], km: "KM6209", antall: [1, 1, 1, 1, 1], inn: [
    `### Hvilken regel gjelder?

De fleste feil i navn kommer av at man bruker riktig regel på feil type stoff. Begynn derfor med å finne typen.`,
    { f: navnetre(), t: "Tre spørsmål er nok for de fleste uorganiske stoffer." },
    `### Salter

Det positive ionet står først, både i navnet og i formelen. Enkle negative ioner slutter på **-id**: klorid, oksid, sulfid, nitrid. Vi sier aldri hvor mange det er, for det følger av ladningene. MgCl₂ heter magnesiumklorid og ikke magnesiumdiklorid.

**Sammensatte ioner** er flere atomer som holder sammen som én ladd enhet. Dem må du kunne utenat. Det er kjedelig i en uke og nyttig i tre år.`,
    { tab: [["Ion", "Navn", "Syren det kommer fra"], ["NH₄⁺", "ammonium", "(fra basen ammoniakk)"], ["OH⁻", "hydroksid", "(fra vann)"], ["NO₃⁻", "nitrat", "salpetersyre, HNO₃"], ["NO₂⁻", "nitritt", "salpetersyrling, HNO₂"], ["CO₃²⁻", "karbonat", "karbonsyre, H₂CO₃"], ["HCO₃⁻", "hydrogenkarbonat", "karbonsyre, H₂CO₃"], ["SO₄²⁻", "sulfat", "svovelsyre, H₂SO₄"], ["SO₃²⁻", "sulfitt", "svovelsyrling, H₂SO₃"], ["PO₄³⁻", "fosfat", "fosforsyre, H₃PO₄"], ["CH₃COO⁻", "etanoat (acetat)", "etansyre, CH₃COOH"]], t: "Endelsen -itt betyr ett oksygenatom færre enn -at." },
    `Den siste forskjellen er liten på papiret og stor i praksis. Drikkevannsforskriften tillater 50 mg nitrat per liter vann, men bare 0,5 mg nitritt. Bytter du om to bokstaver, bommer du med en faktor hundre.

Trengs det flere av et sammensatt ion, setter du parentes: $\\text{Ca(NO}_3)_2$ har to nitrationer, altså to nitrogen og seks oksygen. Formelen finner du ved å la ladningene gå opp.`,
    { f: klosser(), t: "Aluminiumsulfat. Radene må bli like lange." },
    `### Romertall

Jern kan være Fe²⁺ eller Fe³⁺, og kobber Cu⁺ eller Cu²⁺. Da må navnet si hvilket. Romertallet er ladningen på metallionet, ikke antallet: FeCl₂ er jern(II)klorid, FeCl₃ er jern(III)klorid. Det leses «jern to klorid» og «jern tre klorid».

Metaller i gruppe 1 og 2 har bare én mulighet, og det samme gjelder aluminium (3+), sink (2+) og sølv (1+). De får ikke romertall.`,
    { regel: `Du får formelen og skal finne tallet:

1. Finn ladningen på det negative ionet, og gang med antallet.
2. Metallet må ha like mye på plussiden.
3. Del på antall metallioner. Det er romertallet.`, navn: "Romertallet, regnet baklengs" },
    { eks: "Låverød maling får fargen av Fe₂O₃. Hva heter stoffet?", los: ["Oksid er O²⁻. Tre av dem gir 6−.", "De to jernionene må til sammen ha 6+.", "6 : 2 = 3, så hvert er Fe³⁺.", "Navnet er **jern(III)oksid**. Tallene 2 og 3 i formelen skal ikke nevnes."] },
    `### Molekylforbindelser

Mellom to ikke-metaller er det ingen ladninger å regne med. Karbon og oksygen kan danne både CO og CO₂, og navnet må derfor telle: mono, di, tri, tetra, penta, heksa, hepta, okta. Det minst elektronegative grunnstoffet står først, og det siste får endelsen -id. N₂O₄ er dinitrogentetraoksid, og PCl₅ er fosforpentaklorid. «Mono» brukes nesten bare i karbonmonoksid og nitrogenmonoksid.

Noen navn er eldre enn reglene og har overlevd. Ingen sier dihydrogenmonoksid om vann, bortsett fra i spøk.`,
    { feil: "Al₂O₃ heter dialuminiumtrioksid.", rett: "Det er et salt av et metall og et ikke-metall. Tallord brukes bare når begge er ikke-metaller. Navnet er aluminiumoksid. Forholdet 2 : 3 finner alle som kan ladningene Al³⁺ og O²⁻." },
    `### Syrer og salter av dem

HCl som gass heter hydrogenklorid. Løst i vann heter det saltsyre. Formelen er den samme, men partiklene er ikke det, og derfor skriver vi **tilstanden** bak: (s) for fast, (l) for flytende, (g) for gass og (aq) for løst i vann. HCl(g) er molekyler. HCl(aq) er H⁺ og Cl⁻ med vann rundt.

Syrer med flere hydrogenatomer kan miste dem ett for ett. Fra svovelsyre får vi først hydrogensulfat, HSO₄⁻, og så sulfat, SO₄²⁻. NaHCO₃ heter natriumhydrogenkarbonat, i kjøkkenskapet natron.

### Krystallvann

Mange salter har vannmolekyler på faste plasser i gitteret. Det blå kobbersulfatet i skapet har fem for hvert kobberion. Formelen skrives med en prikk, og prikken betyr «sammen med», ikke gange: CuSO₄ · 5 H₂O.`,
    { f: hydrat(), t: "Varmer du de blå krystallene, driver du ut vannet. 36 prosent av massen forsvinner som damp." },
    `Vannet teller med når du veier. Skal du ha ett mol kobberioner fra det blå saltet, må du veie av 249,7 g. Bruker du tallet for det hvite, 159,6 g, får du en løsning som er 36 prosent for svak. Det er den vanligste feilen på kjemirommet etter å glemme brillene.

### Navnene og sikkerheten

På kjemikalieglass står det i tillegg et **CAS-nummer**. Det er et nummer i det største stoffregisteret i verden, med over 200 millioner stoffer. Kobbersulfat med fem krystallvann har 7758-99-8, og det uten vann har 7758-98-7. Er du i tvil om du har riktig glass, er det nummeret du skal sjekke. Navn kan oversettes feil. Det gjør ikke tall.`,
    { visste: "«Vitriol» kommer av det latinske ordet for glass, for krystallene ligner. Kobbervitriol er blå, jernvitriol er grønn og sinkvitriol er hvit eller fargeløs. Alle er sulfater med krystallvann, og alle tre kan vokse fram på vegger i gamle kisgruver. Svovelsyre ble laget ved å varme opp jernvitriol, og derfor het syren vitriololje.", navn: "Vitriol" },
    { tenk: "En flaske er merket «kobberklorid, 99 %». Du trenger CuCl₂ til et forsøk. Hvilke to spørsmål må du få svar på før du veier av?", svar: "Er det kobber(I)klorid, CuCl, eller kobber(II)klorid, CuCl₂? Og er det med krystallvann (CuCl₂ · 2 H₂O er vanlig) eller vannfritt? CAS-nummeret på flasken svarer på begge." }
  ], oppg: [
    { grad: 1, sp: "Hva heter:\na) KBr?\nb) Na₂SO₄?\nc) NH₄Cl?\nd) CuO?", svar: "a) Kaliumbromid. b) Natriumsulfat. c) Ammoniumklorid. d) Kobber(II)oksid." },
    { grad: 1, sp: "Skriv formelen for:\na) magnesiumhydroksid\nb) jern(III)klorid\nc) svoveldioksid\nd) sinksulfat", svar: "a) Mg(OH)₂. b) FeCl₃. c) SO₂. d) ZnSO₄." },
    { grad: 2, sp: "Skriv formelen for:\na) aluminiumnitrat\nb) ammoniumfosfat\nc) jern(II)fosfat\nd) kalsiumhydrogenkarbonat", svar: "a) Al(NO₃)₃. b) (NH₄)₃PO₄. c) Fe₃(PO₄)₂. d) Ca(HCO₃)₂." },
    { grad: 2, sp: "Finn feilen i hvert navn, og skriv det riktige.\na) CaCl₂: kalsiumdiklorid\nb) Fe₂O₃: jern(II)oksid\nc) CO: karbonoksid\nd) ZnO: sink(II)oksid", svar: "a) Kalsiumklorid, det er et salt. b) Jern(III)oksid, romertallet er ladningen og ikke antallet. c) Karbonmonoksid, det må skilles fra karbondioksid. d) Sinkoksid. Romertallet er ikke galt, men unødvendig, for sink er alltid 2+." },
    { grad: 3, sp: "I gruveganger vokser det grønne krystaller med formelen FeSO₄ · 7 H₂O.\na) Skriv det systematiske navnet.\nb) Hvor mange oksygenatomer er det i én formelenhet?\nc) Hva het stoffet på 1700-tallet?", svar: "a) Jern(II)sulfat med sju krystallvann (jern(II)sulfat heptahydrat). b) 4 + 7 = 11. c) Jernvitriol (grønn vitriol)." },
    { grad: 3, sp: "Skriv formel og navn på de tre saltene som kan lages av Na⁺ og ionene fra fosforsyre: H₂PO₄⁻, HPO₄²⁻ og PO₄³⁻.", svar: "NaH₂PO₄: natriumdihydrogenfosfat. Na₂HPO₄: natriumhydrogenfosfat. Na₃PO₄: natriumfosfat." },
    { grad: 4, sp: "Svovelkis har formelen FeS₂. En elev regner: «To S²⁻ gir 4−, så jern er 4+, og stoffet heter jern(IV)sulfid.» Målinger viser at jernet er Fe²⁺.\na) Hvor går eleven i fella?\nb) Hvilket negativt ion må det være i stoffet?", svar: "a) Eleven går ut fra at svovelet er to S²⁻. Regningen er riktig hvis det stemmer, men det gjør det ikke. b) Ladningen må være 2− for begge svovelatomene til sammen, altså ionet S₂²⁻, der de to er bundet til hverandre. Det kalles disulfid, og stoffet er jern(II)disulfid." },
    { grad: 5, sp: "Siste siffer i et CAS-nummer er et kontrollsiffer. Ta sifrene foran, bakfra, og gang dem med 1, 2, 3 og så videre. Legg sammen. Siste siffer i summen skal være kontrollsifferet.\na) Vis at 7732-18-5 (vann) stemmer.\nb) Vis at 7758-99-8 stemmer.\nc) Hva slags feil oppdager systemet, og hvilken feil kan slippe gjennom?", svar: "a) 8 · 1 + 1 · 2 + 2 · 3 + 3 · 4 + 7 · 5 + 7 · 6 = 105, siste siffer 5. b) 9 · 1 + 9 · 2 + 8 · 3 + 5 · 4 + 7 · 5 + 7 · 6 = 148, siste siffer 8. c) Det oppdager de fleste skrivefeil, som ett galt siffer eller to naboer som er byttet om. Noen feil gir samme siste siffer. Ett galt siffer på en plass som ganges med 2 eller 5, kan for eksempel slippe gjennom. Og systemet kan aldri si om nummeret hører til det stoffet du faktisk trenger." }
  ] },
  { navn: "Navn på karbonforbindelser", ferd: ["kj1-organisknavn"], km: "KM6209 KM6231", antall: [1, 1, 1, 1, 1], inn: [
    `Karbon lager fire bindinger, og det binder seg gjerne til seg selv. Resultatet er kjeder, greiner og ringer uten ende. Det finnes mange millioner organiske stoffer, og et system for navnene er ikke luksus.

Du møter dem i neste års kjemi også. Her skal du lære å lese og skrive navnene, slik at du vet hva som er i en løsning, en lapp eller et datablad.

### Tre måter å skrive det samme på`,
    { f: skrivemater(), t: "Propan-2-ol, som brukes til å desinfisere hender og overflater." },
    `I en **strekformel** er hver knekk og hver ende et karbonatom. Hydrogen på karbon tegnes ikke. Du vet hvor mange det er, for karbon skal alltid ha fire bindinger. Alle andre atomer skrives ut, og hydrogen som sitter på dem.

### Navnet har faste plasser

Et systematisk navn leses som en adresse, fra det minste til det viktigste: hva som stikker ut, hvor lang kjeden er, om den har dobbeltbindinger, og hvilken stoffklasse det er.`,
    { f: navnedeler(), t: "3-metylbutan-1-ol. Hver del av navnet svarer til en del av tegningen." },
    { tab: [["Karbon", "Stamme", "Alkan", "Kokepunkt"], ["1", "met-", "metan", "−161 °C"], ["2", "et-", "etan", "−89 °C"], ["3", "prop-", "propan", "−42 °C"], ["4", "but-", "butan", "0 °C"], ["5", "pent-", "pentan", "36 °C"], ["6", "heks-", "heksan", "69 °C"], ["7", "hept-", "heptan", "98 °C"], ["8", "okt-", "oktan", "126 °C"]], t: "Alkanene har bare enkeltbindinger. Fra fem og oppover er stammene de greske tallordene." },
    { regel: `1. Finn den funksjonelle gruppen. Den gir **endelsen**.
2. Finn den lengste karbonkjeden som gruppen sitter på. Den gir **stammen**. Kjeden kan godt være tegnet med en sving.
3. Nummerer fra den enden som gir gruppen lavest tall. Er det ingen gruppe, skal sidegruppene ha lavest tall.
4. Sett **sidegruppene** foran med hvert sitt tall. Flere like: di, tri, tetra. Ulike: alfabetisk, og da teller ikke di og tri med.
5. Komma mellom tall, bindestrek mellom tall og bokstaver.`, navn: "Slik setter du navn" },
    { f: tellretning(), t: "Tell fra begge ender før du bestemmer deg." },
    { eks: "Hva heter $\\text{(CH}_3)_2\\text{CHCH}_2\\text{CH(CH}_3)\\text{CH}_2\\text{CH}_3$?", los: ["Ingen funksjonell gruppe: alkan, endelse -an.", "Skriv ut kjeden: den lengste har seks karbonatomer. **Heksan.**", "To metylgrupper stikker ut. Fra venstre sitter de på nummer 2 og 4, fra høyre på 3 og 5.", "2 er lavere enn 3, så vi teller fra venstre: **2,4-dimetylheksan**.", "**Sjekk:** 6 + 2 = 8 karbon. Et alkan med 8 karbon skal ha 2 · 8 + 2 = 18 hydrogen: 6 + 1 + 2 + 1 + 3 + 2 + 3 = 18."] },
    `### Funksjonelle grupper

En **funksjonell gruppe** er den delen av molekylet der det skjer noe. Den bestemmer hvilken stoffklasse stoffet hører til, og stort sett hvordan det oppfører seg.`,
    { f: lag6(), t: "Seks stoffklasser og endelsene deres. I esteren står alkoholdelen først i navnet." },
    `Tallet for en gruppe står rett foran endelsen: propan-1-ol, pentan-2-on. Aldehyder og karboksylsyrer får ikke tall, for gruppen kan bare sitte ytterst, og karbonet i gruppen er alltid nummer 1.

Alkener har dobbeltbinding og endelsen -en: but-2-en har den mellom karbon 2 og 3.

### Samme formel, ulikt stoff

**Isomerer** har samme molekylformel, men er bygd ulikt. Etanol og metoksymetan er begge C₂H₆O.`,
    { rad: [{ f: F.strek("etanol", { type: "full" }), t: "Etanol, koker ved 78 °C" }, { f: F.strek("metoksymetan", { type: "full" }), t: "Metoksymetan, koker ved −24 °C" }] },
    `Det skiller 102 grader. Forklaringen har du fra kapittel 2: Etanol har hydrogen på oksygen og kan lage hydrogenbindinger. Metoksymetan har ikke det. Molekylformelen alene ville aldri fortalt deg om du hadde en væske eller en gass i flasken.

### Navn som henger igjen

På etiketter møter du ofte de gamle navnene. Lær å oversette dem: aceton er propanon, eddiksyre er etansyre, formaldehyd er metanal, isopropanol er propan-2-ol og sprit er etanol. IUPAC godtar flere av dem. Poenget er at du skal vite hva som er i flasken.

Organiske navn hører også hjemme i historien om kobberet. Når malm skal skilles fra gråstein, males den til pulver, og pulveret røres ut i vann med litt av et organisk salt, for eksempel kaliumetylxantat. Den ene enden av molekylet fester seg til kobbermineralet. Den andre er en kort, upolar hale som vender ut. Kornene blir vannavstøtende, henger seg på luftbobler og flyter opp, og steinen synker. Det heter **flotasjon**. Det som sank, havnet i en haug. I Folldal ligger slik flotasjonsavgang der ennå.`,
    { feil: "2-etylpropan er et riktig navn på et alkan med fem karbonatomer.", rett: "Tegn det: En etylgruppe på karbon 2 i en kjede med tre. Den lengste kjeden går gjennom etylgruppen og har fire karbonatomer. Riktig navn er 2-metylbutan. Finner du etyl på nummer 2, bør en bjelle ringe." },
    { gjor: `Finn fem ting hjemme med innholdsliste: et rengjøringsmiddel, en håndkrem, en neglelakkfjerner, eddik og en brus.

1. Skriv ned to stoffer fra hver som du ikke kjenner.
2. Slå opp det systematiske navnet og formelen. Bruk en kilde der du kan se hvem som står bak.
3. Finn den funksjonelle gruppen i de organiske.
4. Merk av hvilke navn som var systematiske, hvilke som var gamle, og hvilke som bare var et varemerke.`, navn: "Les etiketten" },
    `### Etiketten så langt`,
    { f: etikett(3), t: "Stoffene i flaska er sulfater. Fordampet du vannet, ville du sittet igjen med vitriol." }
  ], oppg: [
    { grad: 1, sp: "Skriv molekylformelen til:\na) propan\nb) pentan\nc) etanol\nd) metansyre", svar: "a) C₃H₈. b) C₅H₁₂. c) C₂H₆O. d) CH₂O₂." },
    { grad: 1, sp: "Hvilken stoffklasse er det?\na) butan-2-on\nb) heksansyre\nc) propan-1-ol\nd) pent-1-en", svar: "a) Keton. b) Karboksylsyre. c) Alkohol. d) Alken." },
    { grad: 2, sp: "Tegn strekformelen til:\na) 2-metylbutan\nb) butan-2-ol\nc) propanon\nd) but-2-en", svar: "a) Fire karbon i sikksakk og en ekstra strek på nummer 2. b) Fire karbon med OH på nummer 2. c) Tre karbon med dobbeltbinding til O på det midterste. d) Fire karbon med dobbeltbinding i midten." },
    { grad: 2, sp: "Finn navnet.\na) CH₃CH₂CH₂CH₂OH\nb) CH₃CH₂COOH\nc) (CH₃)₃CH\nd) CH₃CH₂NH₂", svar: "a) Butan-1-ol. b) Propansyre. c) Metylpropan. d) Etylamin (etanamin)." },
    { grad: 3, sp: "Rett opp navnene. Tegn først.\na) 3-metylbutan\nb) 1-metylpropan\nc) 4-etylpentan", svar: "a) 2-metylbutan, telt fra den andre enden. b) Butan, for «sidegruppen» sitter ytterst og er bare en del av kjeden. c) 3-metylheksan: Den lengste kjeden går gjennom etylgruppen og har seks karbon, og telt fra riktig ende sitter metylgruppen på nummer 3." },
    { grad: 3, sp: "Tegn og sett navn på alle alkoholene med formelen C₄H₁₀O.", svar: "Fire: butan-1-ol, butan-2-ol, 2-metylpropan-1-ol og 2-metylpropan-2-ol." },
    { grad: 4, sp: "En flaske neglelakkfjerner har teksten «100 % acetonfri». Innholdet er etyletanoat. En nettbutikk skriver at den «ikke inneholder kjemiske løsemidler».\na) Tegn propanon og etyletanoat. Hvilke stoffklasser er de?\nb) Er det første utsagnet sant? Er det andre?\nc) Skriv en setning om innholdet som er både kort og riktig.", svar: "a) Propanon er et keton, etyletanoat en ester. b) Det første er sant: aceton er propanon, og det er ikke med. Det andre er usant. Etyletanoat er et kjemisk stoff og et løsemiddel, og det er derfor det løser lakk. c) For eksempel: «Løsemiddel: etyletanoat. Brannfarlig, bruk der det er god lufting.»" },
    { grad: 5, sp: "Lag et eget navnekart som figuren i starten av kapitlet, men for organiske stoffer.\na) Det skal ta en strekformel og ende i et navn, og bruke høyst seks spørsmål.\nb) Prøv det på 3-metylbutan-1-ol, pentan-3-on, 2-metylpropansyre og etylmetanoat.\nc) Finn et molekyl kartet ditt ikke klarer, og si hvilken regel som mangler.", svar: "a) Et kart som virker, spør for eksempel: Er det en gruppe med oksygen eller nitrogen? Er det C=O? Hva sitter ved siden av C=O (H, C, OH eller OC)? Hvor lang er den lengste kjeden med gruppen på? Fra hvilken ende blir tallet lavest? Hva stikker ut, og hvor? b) Kartet skal gi navnene i oppgaven. c) For eksempel ringer (sykloheksan), molekyler med to ulike grupper (melkesyre) eller dobbeltbindinger der gruppene kan stå på ulike sider (cis og trans)." }
  ] },
  { navn: "Test deg selv", ferd: [], km: "KM6209 KM6225", antall: 0, inn: [
`Den som har pugget alle navnene, kan fortsatt svare feil. Feilen ligger nesten alltid i det første valget: hvilken type stoff det er. Bruk derfor fem sekunder på det før du skriver noe. Metall og ikke-metall? To ikke-metaller? Karbon med hydrogen? Et sammensatt ion?

Deretter må du se nøye på endelsen. Kjemispråket er fullt av ord som nesten er like.`,
    { tab: [["Ordet", "Formelen", "Forvekslet med"], ["sulf**id**", "S²⁻", "sulf**itt** SO₃²⁻ og sulf**at** SO₄²⁻"], ["ammon**ium**", "NH₄⁺, et ion", "ammon**iakk** NH₃, en gass"], ["nitr**id**", "N³⁻", "nitr**itt** NO₂⁻ og nitr**at** NO₃⁻"], ["**hydrogenklorid**", "HCl(g), molekyler", "**saltsyre** HCl(aq), ioner"], ["et**an**, et**en**", "C₂H₆, C₂H₄", "etan**ol** C₂H₅OH og etan**al** CH₃CHO"], ["met**yl**", "CH₃–, en sidegruppe", "met**an** CH₄, et stoff"]] },
    { eks: "På en krukke står det (NH₄)₂Fe(SO₄)₂ · 6 H₂O. Hva heter stoffet, og hvilke ioner får du hvis du løser det i vann?", navn: "Et stoff du ikke har sett før", los: ["**Type:** Metall og sammensatte ioner. Det er et salt, og da skal ingen antall være med i navnet.", "**Finn det du kjenner:** To NH₄⁺ gir 2+. To SO₄²⁻ gir 4−.", "**Finn det du ikke kjenner:** Jernet må dekke resten, 4 − 2 = 2. Det er Fe²⁺.", "**Prikken:** seks krystallvann for hver formelenhet.", "**Navnet:** ammoniumjern(II)sulfat med seks krystallvann. I gamle bøker heter det Mohrs salt.", "**I vann:** NH₄⁺, Fe²⁺ og SO₄²⁻, i forholdet 2 : 1 : 2, og krystallvannet blir borte i resten av vannet."] },
    `Du hadde ingen regel for salter med *to* ulike metaller eller positive ioner. Det gjorde ikke noe. Ladningene må gå opp uansett hvor mange slags ioner det er.

### To svar på samme spørsmål

*«Hva er forskjellen på HCl(g) og HCl(aq)?»*`,
    { les: "Middels svar", tekst: `HCl(g) er hydrogenklorid, og det er en gass. HCl(aq) er saltsyre, og den er løst i vann.` },
    { les: "Godt svar", tekst: `Formelen er den samme, men partiklene er ikke det. HCl(g) er molekyler med en polar kovalent binding, og heter hydrogenklorid. Leder du gassen ned i vann, reagerer molekylene med vannet og blir til ioner, H₃O⁺ og Cl⁻. Da heter det saltsyre. Forskjellen kan måles: Saltsyre leder strøm, og flytende hydrogenklorid gjør det nesten ikke. Formelen HCl(aq) er altså en kortform. Den sier hva som ble helt i vannet, og ikke hva som er der etterpå.` },
    `Begge svarene har riktige navn. Det andre bruker navnet som en inngang til hva stoffet *er*, og foreslår en måling som ville vist forskjellen. Legg merke til at det ikke er vanskeligere ord i det. Det er bare ett spørsmål til som er besvart: hva finnes egentlig i glasset?

### Når navnet er feil i kilden

Birk skal finne ut hvor mye nitritt det er lov å ha i vann, og en nettside svarer 50 mg/L. Forskriften sier 0,5. Han har ikke lest feil. Siden har skrevet *nitritt* der det skulle stått *nitrat*.

Den slags er lett å oppdage når du vet hva du skal se etter. Står det en formel ved siden av, så sjekk at den passer med navnet. Står det et tall, så sammenlign med en kilde til, helst den som eier tallet. Er de to uenige med en faktor ti, hundre eller tusen, er det som regel et navn, en enhet eller et komma som er byttet.

### Arket på veggen

Det gir Yonas en idé. Han skriver: **Noen har målt eller skrevet feil.** «Kanskje står det mikrogram et sted der det skulle vært milligram. Da er det tusen ganger mer kobber enn de tror, og gåten er løst.»

«Da ville elva vært omtrent som flaska», sier Oda. «Og den er klar.»

«Kobber i de mengdene ser man jo ikke», sier Birk.

De blir enige om at forslaget er godt fordi det kan *prøves*. Finnes det flere målinger, fra ulike år og ulike laboratorier? Er de like, må feilen i så fall ha vært gjort på samme måte hver gang.`
  ], oppg: [
    { grad: 1, sp: "Fyll ut:\na) KNO₃\nb) kobber(I)oksid\nc) N₂O₅\nd) ammoniumkarbonat\ne) propan-2-ol", svar: "a) Kaliumnitrat. b) Cu₂O. c) Dinitrogenpentaoksid. d) (NH₄)₂CO₃. e) CH₃CH(OH)CH₃." },
    { grad: 2, sp: "Finn formelen eller navnet.\na) kaliumpermanganat, når ionet er MnO₄⁻\nb) Cu₂S\nc) natriumsulfitt\nd) SF₆", svar: "a) KMnO₄. b) Kobber(I)sulfid: S²⁻ gir 2−, og to kobberioner deler på 2+. c) Na₂SO₃. d) Svovelheksafluorid." },
    { grad: 3, sp: "En lapp på et glass er halvveis visket ut: «…sulfat · 7 H₂O, hvit». Hvilke to stoffer er det mest sannsynlig, og hvordan ville du funnet ut hvilket?", svar: "Magnesiumsulfat (epsomsalt) og sinksulfat, begge er hvite eller fargeløse med sju krystallvann. Jern(II)sulfat er grønt og kobbersulfat blått. Se etter CAS-nummer. Finnes det ikke, må stoffet analyseres eller leveres som farlig avfall. Man bruker ikke et glass man ikke vet hva inneholder." },
    { grad: 3, sp: "Etansyre og metylmetanoat er isomerer med formelen C₂H₄O₂. Den ene koker ved 118 °C og den andre ved 32 °C. Tegn begge, og avgjør hvilken som er hvilken.", svar: "Etansyre: CH₃–C(=O)–OH, har O–H og lager sterke hydrogenbindinger, 118 °C. Metylmetanoat: H–C(=O)–O–CH₃, har ikke O–H, 32 °C." },
    { grad: 4, sp: "Skriv en veiledning på fem linjer til en elev som tror at «jern(III)» betyr tre jernatomer. Bruk FeCl₃ og Fe₂O₃.", svar: "Veiledningen bør si at romertallet er ladningen på hvert jernion, vise at det er ett jernatom i FeCl₃ og to i Fe₂O₃, og at ladningen er 3+ i begge: 3 · (1−) = 3−, og 3 · (2−) = 6− delt på to jern." },
    { grad: 5, sp: "En person advarer på nettet mot «dihydrogenmonoksid, som finnes i sur nedbør, kan gi brannskader og dreper tusenvis hvert år ved innånding».\na) Hva er stoffet?\nb) Er påstandene usanne?\nc) Hva lærer eksempelet deg om å vurdere tekster om kjemikalier?", svar: "a) Vann. b) Nei, hver for seg er de sanne: damp brenner, og folk drukner. c) Et fremmed navn og et utvalg av sanne fakta kan skape frykt. Finn ut hva stoffet er, hvor mye det er snakk om, og hva som er utelatt." }
  ] }
  ],
  sam: [
"Finn **typen** stoff først. Salt: ingen tallord. To ikke-metaller: tallord.",
    "I et salt skal **ladningene** til sammen bli null. Det gir formelen.",
    "**Romertallet** er ladningen på metallionet, og ikke antallet.",
    "**-id** er ett grunnstoff, **-at** har oksygen, og **-itt** har ett oksygen færre.",
    "**Krystallvann** står etter prikken og skal være med når du veier.",
    "**(s)**, **(l)**, **(g)** og **(aq)** forteller hvordan partiklene har det.",
    "Et organisk navn leses som sidegruppe, stamme og endelse. Den **funksjonelle gruppen** gir endelsen og det laveste tallet.",
    "**Isomerer** har samme molekylformel, men ulik oppbygning og ulike egenskaper."
  ],
  samf: fig(640, 292, [["salt", "positivt ion + negativt ion", "Fe₂(SO₄)₃", "jern(III)sulfat", LYSBLA], ["molekyl", "tallord", "N₂O₅", "dinitrogenpentaoksid", LYSGRONN], ["syre", "eget navn, (aq)", "HNO₃", "salpetersyre", LYSROD], ["hydrat", "· antall H₂O", "CuSO₄ · 5 H₂O", "kobber(II)sulfat\nmed fem krystallvann", LYSLILLA], ["organisk", "tall-gruppe + stamme + endelse", "", "2-metylpropan-1-ol", LYSGUL]].map(([a, c, d, e, f], i) => { const y = 2 + i * 58; return R(2, y, 122, 50, f, 6, 2) + TX(63, y + 32, a, { s: 20, f: MORK }) + TX(136, y + 32, c, { s: 18, a: "start", v: 500 }) + (e.includes("\n") ? TX(638, y + 20, d, { s: 18, a: "end" }) + TX(638, y + 43, "kobber(II)sulfat + vann", { s: 17, a: "end", v: 500 }) : d ? TX(638, y + 20, d, { s: 18, a: "end" }) + TX(638, y + 43, e, { s: 18, a: "end", v: 500 }) : TX(638, y + 32, e, { s: 18, a: "end" })); }).join(""), "Oversikt over navneregler: salt, molekyl, syre, hydrat og organisk stoff, med et eksempel på hver")
}
]];
}
