/* Stjernereisen: lesing, 2. trinn. Formatet står i OPPSKRIFT.md, og planen i plan/lesing-2.js. */
{
/* ---------- Hjelpere ---------- */
// Utsnitt av en liste som er ordnet fra lett til vanskelig
const vindu = (l, n, b = .4) => l.slice(Math.floor((n - 1) * (1 - b) / 4 * l.length), Math.max(4, Math.ceil(((n - 1) * (1 - b) / 4 + b) * l.length)));
const em = (e, s = 62) => F.svg(92, 84, `<text x="46" y="${rd(42 + s * .36)}" font-size="${s}" text-anchor="middle">${e}</text>`, { maks: 120 });
const bi = (e, t) => t ? { f: em(e), t } : { f: em(e) };
// En hel setning med fargede ord på én linje: setn(["Er is ", ["varm", "rod"], "?"])
const setn = (d, s = 30) => { const l = d.map(x => Array.isArray(x) ? x : [x]), b = Math.max(180, l.map(x => x[0]).join("").length * s * .58 + 20); return F.svg(b, s * 1.5, `<text x="${rd(b / 2)}" y="${rd(s * 1.05)}" font-size="${s}" font-weight="800" text-anchor="middle" style="white-space:pre">${l.map(([t, f]) => `<tspan fill="${f ? FARGE[f] : "var(--ink)"}">${escT(t)}</tspan>`).join("")}</text>`, { maks: b }); };
const storT = (t, s = 30) => `<div style="font-size:${s}px;font-weight:800;line-height:1.35;text-align:center;max-width:480px">${T(t)}</div>`;
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor1 = s => s[0].toUpperCase() + s.slice(1);
const andre = (r, l, n, ikke = () => false) => r.bland(l).filter(x => !ikke(x)).slice(0, n);
const deler = t => t.split("|");
// Deler en tekst i linjer
const bryt = (t, m) => { const ut = [""]; String(t).split(" ").forEach(o => { const l = ut[ut.length - 1]; if (l && (l + " " + o).length > m) ut.push(o); else ut[ut.length - 1] = l ? l + " " + o : o; }); return ut; };
const erE = t => /\p{Extended_Pictographic}|\u20e3/u.test(t);
// Kort med bilde og ord på rad: [["🏠", ["h", ["us", "rod"]]], "→", …]. Ordet kan ha farge på deler.
const kort = (l, { d = .1, p = .55, s = 27 } = {}) => {
  let x = 6, ut = "";
  l.forEach((k, i) => {
    if (typeof k === "string") { ut += A.vis(F.tx(x + 16, 64, k, { s: 32, f: "graa" }), d + i * p); x += 36; return; }
    const [e, o] = k, dl = (Array.isArray(o) ? o : [o || ""]).map(q => Array.isArray(q) ? q : [q]), lengde = dl.reduce((a, q) => a + q[0].length, 0), w = Math.max(84, lengde * s * .6 + 18);
    ut += A.inn(`<rect x="${rd(x)}" y="4" width="${rd(w)}" height="${o ? 116 : 84}" rx="14" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/>` + (erE(e) ? `<text x="${rd(x + w / 2)}" y="63" font-size="48" text-anchor="middle">${e}</text>` : F.tx(x + w / 2, 64, e, { s: 46, f: "lilla" })) + (o ? `<text x="${rd(x + w / 2)}" y="104" font-size="${s}" font-weight="800" text-anchor="middle">${dl.map(([t, f]) => `<tspan fill="${fv(f)}">${escT(t)}</tspan>`).join("")}</text>` : ""), d + i * p); x += w + 10;
  });
  return F.svg(x, l.some(k => typeof k !== "string" && k[1]) ? 126 : 94, ut, { maks: Math.min(560, x * 1.15) });
};
// Snakkebobler: [["🐻", "tekst"], …]. Annenhver står til høyre, som i en tegneserie.
const snakk = (l, { d = .1, p = 1.1, m = 27 } = {}) => {
  let y = 6, ut = "";
  l.forEach(([e, t], i) => {
    const li = bryt(t, m), h = li.length * 22 + 18, w = Math.max(60, Math.max(...li.map(q => [...q].reduce((s, c) => s + (/[mwæMW]/.test(c) ? 1.5 : /[ijlt.,!' ]/.test(c) ? .6 : 1), 0))) * 10.2 + 26), hoyre = i % 2, bx = hoyre ? 308 - w : 72, H = Math.max(h, 52);
    ut += A.inn(`<text x="${hoyre ? 344 : 34}" y="${y + H / 2 + 16}" font-size="46" text-anchor="middle">${e}</text><path d="M${hoyre ? 306 : 74} ${y + H / 2 - 7}l${hoyre ? 14 : -14} 9 ${hoyre ? -14 : 14} 7z" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5" stroke-linejoin="round"/><rect x="${rd(bx)}" y="${rd(y + (H - h) / 2)}" width="${rd(w)}" height="${h}" rx="15" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/>` + li.map((q, j) => F.tx(bx + w / 2, y + (H - h) / 2 + 24 + j * 22, q, { s: 18, v: 600 })).join(""), d + i * p); y += H + 12;
  });
  const B = l.length > 1 ? 380 : Math.min(380, 90 + Math.max(...bryt(l[0][1], m).map(q => q.length)) * 10.4); return F.svg(B, y, ut, { maks: B * 1.2 });
};
// En bokside der noen setninger får gul strek etter tur: ["vanlig", ["merket"], …]
const side = (l, { d = .5, p = 1.1, tittel, m = 35 } = {}) => {
  let y = tittel ? 48 : 22, ut = tittel ? F.tx(20, 32, tittel, { s: 20, a: "start", v: 800 }) : "", k = 0;
  l.forEach(q => { const mk = Array.isArray(q), li = bryt(mk ? q[0] : q, m); li.forEach(t => { if (mk) ut += A.voks(`<rect x="14" y="${y - 3}" width="${Math.min(334, t.length * 9.1 + 12)}" height="23" rx="6" fill="#ffd23f" opacity=".75"/>`, "hoyre", d + k * p, .6); ut += `<text x="20" y="${y + 14}" font-size="17.5" font-weight="${mk ? 800 : 600}" fill="${mk ? "#1d1a2f" : "var(--ink)"}">${escT(t)}</text>`; y += 25; }); if (mk) k++; y += 3; });
  return F.svg(360, y + 10, `<rect x="4" y="4" width="352" height="${y + 2}" rx="12" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/>` + ut, { maks: 460 });
};
// Spørsmål til tekster. Flere svar skilles med |
const HT = "Les teksten en gang til. Let etter ord fra spørsmålet.";
const V = (sp, svar, feil, losning, hint = HT) => ({ type: "valg", sp, svar, feil: deler(feil), losning, hint });
const JN = (sp, ja, losning, hint = HT) => ({ type: "valg", sp, valg: ["Ja", "Nei"], svar: ja ? "Ja" : "Nei", losning, hint });
const RK = (sp, l, losning, hint = "Hva må ha skjedd før det andre kunne skje?") => ({ type: "rekke", sp, svar: deler(l), losning, hint });
// Velger en tekst som passer nivået. Høyst «maks» spørsmål, i samme rekkefølge som teksten.
const lesT = (l, n, r, maks = 4, b = .5) => { const t = r.av(vindu(l, n, b)), nr = r.trekk(t.sp.map((_, i) => i), maks); return { passasje: { tittel: t.t, tekst: t.x, fig: t.f ? t.f() : t.e ? em(t.e) : undefined }, deler: t.sp.filter((_, i) => nr.includes(i)) }; };

/* ============================================================
   1. TRINN
   ============================================================ */
const VOK = [..."aeiouyæøå"], KON = [..."bdfghjklmnprstv"];
const vokFig = (o, lang) => { const i = [...o].findIndex(b => VOK.includes(b)); return F.ord([o.slice(0, i), [o[i], lang ? "rod" : "bla"], o.slice(i + 1)].filter(q => q && q[0] !== ""), { s: 50 }) + F.svg(200, 26, A.tegn(lang ? `<path d="M20 13h160" stroke="${FARGE.rod}" stroke-width="7" stroke-linecap="round"/>` : `<path d="M90 13h20" stroke="${FARGE.bla}" stroke-width="7" stroke-linecap="round"/>`, .5, lang ? 1.4 : .3)); };
const fyllT = t => t.replace(/\[([^|\]]+)[^\]]*\]/g, "$1"), fyllS = t => /\[([^|\]]+)/.exec(t)[1];

/* ============================================================
   2. TRINN
   ============================================================ */
const linjer = t => t.split("\n").map(s => s.split("|"));

/* ---------- Ordjakt ---------- */
// del 1, del 2, ordet, bilde 1, bilde 2, bilde av ordet
const SMS2 = `snø|mann|snømann|❄️|👨|⛄
fot|ball|fotball|🦶|⚽|⚽
is|bjørn|isbjørn|🧊|🐻|🐻‍❄️
sol|briller|solbriller|☀️|👓|🕶️
brann|bil|brannbil|🔥|🚗|🚒
jord|bær|jordbær|🌍|🫐|🍓
hus|båt|husbåt|🏠|⛵|
snø|ball|snøball|❄️|⚽|
tann|lege|tannlege|🦷|👩‍⚕️|
regn|bue|regnbue|🌧️|🏹|🌈
gul|rot|gulrot|🟡|🌱|🥕
bil|nøkkel|bilnøkkel|🚗|🔑|
eple|kake|eplekake|🍎|🍰|
sko|butikk|skobutikk|👟|🏪|
hånd|ball|håndball|✋|⚽|🤾
sjø|hest|sjøhest|🌊|🐴|
flod|hest|flodhest|🏞️|🐴|🦛
vann|melon|vannmelon|💧|🍈|🍉
måne|lys|månelys|🌙|💡|
fiske|stang|fiskestang|🐟|🎋|🎣
honning|bie|honningbie|🍯|🐝|
øre|ring|ørering|👂|💍|
matte|bok|mattebok|➕|📕|
bade|kar|badekar|🏊|🥣|🛁
lomme|lykt|lommelykt|👖|💡|🔦
sommer|fugl|sommerfugl|🏖️|🐦|🦋
skole|buss|skolebuss|🏫|🚌|
hunde|hus|hundehus|🐶|🏠|
søppel|bøtte|søppelbøtte|🍌|🪣|🗑️
stjerne|skudd|stjerneskudd|⭐|💥|🌠`.split("\n").map(s => s.split("|"));
const SIST2 = linjer(`eplekake|en kake med epler i|et eple med kake i
fotball|en ball du sparker med foten|en fot som er rund
hundehus|et hus til en hund|en hund som bor i et hus
husbåt|en båt du kan bo i|et hus med plass til en båt
båthus|et hus til en båt|en båt du kan bo i
sjokolademelk|melk som smaker sjokolade|sjokolade med melk i
melkesjokolade|sjokolade med melk i|melk som smaker sjokolade
lekebil|en bil du kan leke med|en lek som handler om biler
skoeske|en eske til sko|en sko laget av eske
fuglebur|et bur til en fugl|en fugl som sitter i bur
bursdagskake|en kake til bursdagen|en bursdag uten kake
regnjakke|en jakke for regnvær|regn som faller på en jakke
steinhus|et hus av stein|en stein som ser ut som et hus
husnøkkel|nøkkelen til et hus|et hus som ser ut som en nøkkel
krabbesuppe|en suppe med krabbe i|en krabbe som spiser suppe`);
ferdighet({
  id: "l2-sammensatte", fag: "lesing", trinn: 2, kap: "Ordjakt", navn: "To ord blir ett", ikon: "⛄", om: "Finn de to små ordene som gjemmer seg i det lange.",
  forklar: () => [
    { t: "Et **sammensatt ord** er to ord som har limt seg sammen.", f: kort([["❄️", [["snø", "bla"]]], "+", ["👨", [["mann", "rod"]]], "→", ["⛄", [["snø", "bla"], ["mann", "rod"]]]], { s: 22 }) },
    { t: "Er ordet langt? Let etter et lite ord du kan. Så ser du at resten også er et ord!", f: F.brikker(["sol", "briller"], { farger: ["gul", "bla"], s: 30 }) },
    { t: "Det **siste** ordet bestemmer hva det er. En eplekake er en **kake**. Et kakeeple? Det må være et ganske rart eple!", f: setn(["eple", ["kake", "rod"]], 44) + em("🍰") },
    { t: "Bytter du plass på ordene, blir det noe annet. En **husbåt** er en båt. Et **båthus** er et hus.", f: kort([["⛵", ["hus", ["båt", "bla"]]], ["🏠", ["båt", ["hus", "rod"]]]]) },
    { t: "Pass på! Del aldri ordet med mellomrom. **Lammelår** er mat. «Lamme lår» er lår som ikke kan gå!", f: snakk([["👩‍🍳", "Lammelår til middag?"], ["🧒", "Stakkars! Er lårene lamme?"]]) }
  ],
  oppgave(n, r) {
    const l = vindu(SMS2, n, .55), w = r.av(l), [a, b, o, ea, eb, e] = w, t = r.av([[0, 0, 1], [0, 1, 1], [1, 2, 2, 3], [2, 3, 3, 4], [2, 3, 4, 4]][n - 1]), hint = "Finn det første lille ordet. Hva står igjen?", los = { t: `**${a}** + **${b}** = **${o}**`, f: F.brikker([a, b], { farger: ["bla", "rod"], s: 28 }) };
    const lik = r.bland([...SMS2.filter(x => x[2] !== o && (x[0] === a || x[1] === b)).map(x => x[2]), ...andre(r, SMS2, 6, x => x[0] === a || x[1] === b).map(x => x[2])]).slice(0, n < 3 ? 2 : 3);
    if (t === 0) return { type: "valg", sp: "Hvilket ord får du når du setter sammen bildene?", fig: kort([[ea], "+", [eb]], { p: .2 }), svar: o, feil: lik, hint: "Si navnet på begge bildene rett etter hverandre.", losning: los };
    if (t === 1) return { type: "bygg", sp: "Sett sammen ordet.", fig: kort([[ea], "+", [eb]], { p: .2 }), svar: [a, b], ekstra: r.trekk([...new Set(SMS2.filter(x => ![x[0], x[1]].some(q => q === a || q === b)).map(x => x[r.av([0, 1])]))], n < 3 ? 1 : 2), hint: "Hva heter det første bildet?", losning: los };
    if (t === 2) { const m = a.length, deling = k => o.slice(0, k) + " + " + o.slice(k); return { type: "valg", sp: `Hvilke to ord er det i **${o}**?`, fig: e ? em(e) : undefined, svar: deling(m), feil: r.bland([m - 1, m + 1, m + 2, m - 2].filter(k => k > 0 && k < o.length && !(o === "fiskestang" && k > m))).slice(0, 3).map(deling), hint, losning: los }; }
    if (t === 3) { const [q, s, f] = r.av(vindu(SIST2, n, .7)); return { type: "valg", sp: `Hva betyr **${q}**?`, svar: stor1(s), feil: [stor1(f)], hint: "Det siste ordet bestemmer hva det er.", losning: `**${stor1(q)}** betyr «${s}». Det siste ordet forteller hva det er.` }; }
    const v = r.trekk(l, 3); return { type: "sorter", sp: "Er ordet sammensatt av to ord?", kurver: ["To ord 🧲", "Bare ett ord"], ting: r.bland([...v.map(x => [x[2], 0]), ...r.trekk("elefant krokodille sjokolade tomat potet banan paraply telefon gitar appelsin krabbe ballong klokke".split(" "), 3).map(x => [x, 1])]), hint: "Prøv å dele ordet i to ord du kjenner.", losning: `To ord: ${v.map(x => `**${x[2]}** (${x[0]} + ${x[1]})`).join(", ")}` };
  }
});

// Ordet, bilde, feil skrivemåte
const DOB2 = linjer(`katt|🐱|kat
ball|⚽|bal
sopp|🍄|sop
egg|🥚|eg
hatt|🎩|hat
sol|☀️|soll
bil|🚗|bill
hus|🏠|huss
kokk|👨‍🍳|kok
sokk|🧦|sok
båt|⛵|bått
bok|📕|bokk
kopp|☕|kop
mygg|🦟|myg
kake|🍰|kakke
nese|👃|nesse
hammer|🔨|hamer
klokke|⏰|kloke
måne|🌙|månne
pære|🍐|pærre
kylling|🐥|kyling
rakett|🚀|raket
ballong|🎈|balong
drage|🐉|dragge
tromme|🥁|trome
løve|🦁|løvve
nøtt|🥜|nøt
tiger|🐯|tigger
brille|👓|brile
rose|🌹|rosse
kjøtt|🥩|kjøt
hest|🐴|hesst
fisk|🐟|fissk
frosk|🐸|frossk`);
const DOBS2 = `Huset har rødt [tak|takk].
[Takk|Tak] for maten!
Jeg skriver med en [penn|pen].
Kjolen er fin og [pen|penn].
Doktoren er en [lege|legge].
Vi må [legge|lege] oss nå.
Jenta har en [hatt|hat] på hodet.
Vi skal [bake|bakke] brød.
Vi aker ned en lang [bakke|bake].
Vi skal [mate|matte] fuglene.
Vi lærer [matte|mate] på skolen.
Sitronen er [sur|surr].
Jeg har en [venn|ven] som heter Amir.
Hunden har en lang [hale|halle].
Vi har gym i en stor [hall|hal].
Vi håper å [vinne|vine] kampen.
Du må ikke [rope|roppe] på biblioteket.
Bjørnen sover i en [hule|hulle].
En [reke|rekke] bor i havet.
Barna står på en lang [rekke|reke].
Kan du [lese|lesse] denne boka?
Fuglen satt på en [pinne|pine].
Barna satt helt [stille|stile].
[Dama|Damma] fanget en frosk.
[Rommet|Romet] mitt er rotete.
Nå skal jeg rydde på [rom|romm] nummer tre.
Bestefar er [morsom|morsomm].`.split("\n");
// feilformer som også er ekte ord: vises bare sammen med bildet
const EKTE2 = new Set("hat kok kakke kloke tigger nøt eg soll sop sok bokk dragge trome rosse".split(" "));
const ettTo = o => { const m = /([bdfgklmnprst])\1/.exec(o); return /m$/.test(o) ? `**m** står alltid alene helt til slutt i et ord: **${o}**.` : m ? `Vokalen er **kort** i **${o}**. Derfor skriver vi **${m[0]}**.` : /[aeiouyæøå][bdfghjklmnprstv]{2}/.test(o) ? `Det er alt to konsonanter etter vokalen i **${o}**. Da trenger vi ikke flere.` : `Vokalen er **lang** i **${o}**. Da holder det med én konsonant.`; };
ferdighet({
  id: "l2-dobbel", fag: "lesing", trinn: 2, kap: "Ordjakt", navn: "Dobbel konsonant", ikon: "tt", om: "Hør om vokalen er kort, og finn ut om konsonanten skal være dobbel.",
  forklar: () => [
    { t: "Les ordene: **tak** og **takk**. Hører du forskjellen? Den ene a-en er lang, den andre er kort.", f: vokFig("tak", true) + vokFig("takk", false) },
    { t: "Er vokalen **kort**, skriver vi gjerne **to** like konsonanter etter den.", f: kort([["🐱", ["ka", ["tt", "bla"]]], ["🍄", ["so", ["pp", "bla"]]], ["🔨", ["ha", ["mm", "bla"], "er"]]]) },
    { t: "Er vokalen **lang**, holder det med **én**.", f: kort([["☀️", ["so", ["l", "rod"]]], ["🚗", ["bi", ["l", "rod"]]], ["🍰", ["ka", ["k", "rod"], "e"]]]) },
    { t: "Triks: Si ordet og dra ut vokalen. Går det fint? «Sooool!» Da er den lang. Høres det rart ut? «Kaaaatt!» Da er den kort.", f: snakk([["🧒", "Kaaaaatt?"], ["🐱", "Nei! Katt! Mjau!"]]) },
    { t: "Pass på: Er det to **ulike** konsonanter fra før, trenger vi ikke flere: he**st**, fi**sk**. Og **m** står alene til slutt: ro**m**, du**m**.", f: kort([["🐴", ["he", ["st", "gronn"]]], ["🐟", ["fi", ["sk", "gronn"]]], ["🚪", ["ro", ["m", "gronn"]]]]) }
  ],
  oppgave(n, r) {
    const l = vindu(DOB2, n, .5), hint = "Dra ut vokalen når du sier ordet. Er den lang eller kort?", [o, e, f] = r.av(l), los = { t: ettTo(o), f: em(e) };
    if (n >= 2 && r.sjanse(.25 + n * .07)) { const t = r.av(vindu(DOBS2, n, .55)); return { type: "fyll", sp: "Hvilket ord passer i setningen?", tekst: t, hint: "Les setningen høyt med begge ordene. Lang eller kort vokal?", losning: { t: ettTo(fyllS(t).toLowerCase()) + "\n" + fyllT(t) } }; }
    if (n >= 3 && r.sjanse(.3)) { const v = r.trekk(l, 3); return { type: "flervalg", sp: "Trykk på alle ordene som er skrevet **riktig**.", riktige: v.map(x => x[0]), feil: r.trekk(DOB2.filter(x => !v.includes(x) && !EKTE2.has(x[2])), 3).map(x => x[2]), hint, losning: { t: `Riktig: ${og(v.map(x => `**${x[0]}**`))}.` } }; }
    if (r.sjanse(.4)) { const lang = !/([bdfgklmnprst])\1|[aeiouyæøå](st|sk)/.test(o); if (r.sjanse(.55)) return { type: "valg", sp: `Er ${/[aeiouyæøå].*[aeiouyæøå]/.test(o) ? "den **første** vokalen" : "vokalen"} lang eller kort i dette ordet?`, lyd: o, lydtekst: o, fig: em(e) + storT(o, 36), valg: ["Lang", "Kort"], svar: lang ? "Lang" : "Kort", hint: "Dra ut vokalen. Høres det fint ut, er den lang.", losning: los };
      const k = n < 3 ? 2 : 3, D = DOB2.filter(x => /([bdfgklmnprst])\1/.test(x[0])), E1 = DOB2.filter(x => !D.includes(x) && !/s[tk]/.test(x[0])), a = r.trekk(E1, k), b = r.trekk(D, k); return { type: "sorter", sp: "Si ordene sakte. Er det **én** eller **to** like konsonanter?", kurver: ["Én", "To"], ting: r.bland([...a.map(x => [bi(x[1]), 0]), ...b.map(x => [bi(x[1]), 1])]), hint, losning: `Én: ${og(a.map(x => x[0]))}\nTo: ${og(b.map(x => x[0]))}` }; }
    return { type: "valg", sp: "Hvordan skriver vi ordet?", fig: em(e), svar: o, feil: [f], hint, losning: los };
  },
  rask(r, n) { const l = vindu(DOB2, n, .5), [o, e, f] = r.av(l); return { q: { f: em(e) }, svar: o, feil: [f, ...andre(r, l, 2, x => x[0] === o).map(x => x[2])] }; }
});

const LANGE2 = `ham·bur·ger 🍔|pan·ne·ka·ke 🥞|sjo·ko·la·de 🍫|kro·ko·dil·le 🐊|he·li·kop·ter 🚁|ka·len·der 📅|am·bu·lan·se 🚑|te·le·fon 📱|ed·der·kopp 🕷️|ma·ri·hø·ne 🐞|sy·ke·hus 🏥|ba·de·kar 🛁|ka·ru·sell 🎠|mi·kro·fon 🎤|spa·get·ti 🍝|vann·me·lon 🍉|fir·fis·le 🦎|pa·ra·ply ☂️|vul·kan 🌋|fyr·ver·ke·ri 🎆|mo·tor·syk·kel 🏍️|da·ta·ma·skin 💻|trom·pet 🎺|ken·gu·ru 🦘|skil·pad·de 🐢|blekk·sprut 🐙|mi·kro·skop 🔬|sjo·ko·la·de·ka·ke 🎂|brann·slok·kings·ap·pa·rat 🧯`.split("|").map(s => { const [d, e] = s.split(" "); return { st: d.split("·"), o: d.replace(/·/g, ""), e }; }).sort((a, b) => a.st.length - b.st.length);
const KJEMPE2 = linjer(`hundehårfjerner|noe som tar bort hundehår|en hund som er redd for hår|et fjernt land med hunder
sjokoladekakespiser|en som spiser sjokoladekake|en kake som spiser sjokolade|en skje av sjokolade
snøballkonkurranse|en konkurranse med snøballer|en butikk som selger snø|en ball laget av is og ull
tannbørsteholder|noe tannbørsten kan stå i|en tann som børster håret|en lege som holder deg i hånda
bananskallsamling|mange bananskall samlet på ett sted|en banan uten skall|en ape som samler på biler
kjøleskapsmagnet|en magnet til døra på kjøleskapet|et kjøleskap som spiser magneter|en kald mage
sokkeskuffryddedag|en dag da man rydder i sokkeskuffen|en skuff der sokkene sover hele dagen|en sokk som er borte i dag
pannekakestekehjelper|en som hjelper deg å steke pannekaker|en kake som hjelper deg å vaske panna|en panne uten kake
kattemathyllenøkkel|en nøkkel til hylla med kattemat|en katt som spiser nøkler|mat som er laget av katter
melkekartongtraktor|en traktor laget av melkekartonger|en ku som kjører traktor|en kartong som er full av traktorer
vinterferieværmelding|en melding om været i vinterferien|en ferie uten noe vær|en vinter som sender brev
sommerfuglvingemaler|en som maler vinger på sommerfugler|en fugl som bare flyr om sommeren|en vinge som er malt av fugler`);
ferdighet({
  id: "l2-stavelser", fag: "lesing", trinn: 2, kap: "Ordjakt", navn: "Lange ord i biter", ikon: "🐛", om: "Del lange ord i stavelser, så klarer du å lese dem.",
  forklar: () => [
    { t: "Hvordan spiser man en elefant? Bit for bit! Slik leser vi lange ord også.", f: em("🐘") + F.brikker(["e", "le", "fant"], { s: 30 }) },
    { t: "Hver bit heter en **stavelse**. Det er en vokal i hver stavelse. Klapp når du sier dem!", f: F.brikker(["sjo", "ko", "la", "de"], { s: 28 }) },
    { t: "Les bitene sakte. Les dem fortere. Si hele ordet! **Sjokolade!**", f: snakk([["🐢", "Sjo ... ko ... la ... de"], ["🐇", "Sjokolade! Nam!"]]) },
    { t: "Er det to konsonanter midt i ordet, deler vi gjerne **mellom** dem: ham-mer, kan-ne, mus-ling.", f: F.brikker(["ham", "mer"], { s: 32 }) },
    { t: "Kjempelange ord er ofte flere ord på rad. Finn ordene, så blir det lett: **sjokolade** + **kake** + **spiser**.", f: F.brikker(["sjokolade", "kake", "spiser"], { s: 17 }) }
  ],
  oppgave(n, r) {
    const l = vindu(LANGE2, n, .5), w = r.av(l), t = r.av([[0, 1], [0, 1, 2], [1, 2, 3], [2, 3, 3], [2, 3, 3]][n - 1]), los = { t: `**${w.o}**: ${w.st.join(" - ")}`, f: F.brikker(w.st, { s: 22 }) };
    if (t === 0) return { type: "valg", sp: "Les stavelsene. Hvilket bilde passer?", fig: F.brikker(w.st, { anim: false, s: w.st.length > 4 ? 18 : 24 }), svar: bi(w.e), feil: andre(r, l, 3, x => x === w).map(x => bi(x.e)), hint: "Les bitene fortere og fortere.", losning: { ...los, f: em(w.e) } };
    if (t === 1) return { type: "bygg", sp: "Bygg ordet av stavelsene.", fig: em(w.e), svar: w.st, ekstra: n > 2 ? r.trekk(["bom", "tri", "hopp"], 1) : [], hint: `Ordet begynner med **${w.st[0]}**.`, losning: los };
    if (t === 2) return { type: "tall", sp: `Hvor mange stavelser er det i **${w.o}**?`, fig: em(w.e), svar: w.st.length, maks: 1, hint: "Klapp mens du sier ordet. Tell vokalene!", losning: los };
    const [o, s, ...f] = r.av(KJEMPE2); return { type: "valg", sp: `Klarer du dette? Hva er **${o}**?`, svar: stor1(s), feil: f.map(stor1), hint: "Finn de små ordene. Det siste forteller hva det er.", losning: `**${stor1(o)}** er ${s}.` };
  }
});

/* ---------- Rare lyder ---------- */
// ordet med lyden i klammer, bilde. Skrivemåten avgjør kurven.
const lydOrd = t => t.split(" ").reduce((a, x, i, l) => (i % 2 ? a : [...a, [x, l[i + 1]]]), []).map(([x, e]) => { const m = /\[(.+?)\]/.exec(x); return { o: x.replace(/[[\]]/g, ""), l: m[1], h: x.replace(/\[.+?\]/, "…"), e }; });
const SJ2 = lydOrd("[sj]ø 🌊 [sk]i 🎿 [skj]e 🥄 [sj]iraff 🦒 [sk]ip 🚢 [sk]y ☁️ [skj]orte 👔 [sj]okolade 🍫 [skj]egg 🧔 [skj]ell 🐚 [sk]ilt 🪧 [skj]erf 🧣 [sj]akk ♟️ [sk]øyte ⛸️ [sk]ilpadde 🐢 [sj]impanse 🐒 [skj]old 🛡️ [skj]erm 🖥️ [sj]ørøver 🏴‍☠️ [skj]elett 🩻");
const SJS2 = deler(`[Sju] [sjørøvere] spiste [sjokolade] på et [skip].|[Sjefen] mistet [skjeen] i [sjøen].|[Skilpadda] har [skjerf] og [skjørt].|[Sjiraffen] gikk på [ski] med et langt [skjerf].|En [sky] så ut som en stor [skje].|[Skjelettet] danset på [skøyter].|Bestefar har [sjokolade] i [skjegget].|Det lå et fint [skjell] i den gamle [skjorta].|[Sjimpansen] vant i [sjakk] mot [sjefen].|Læreren [skyndte] seg til [skjermen].|Det står et [skilt] ved [sjøen].|Sofie tok på seg [skjorta], men den var [skjev].`);
const KJ2 = lydOrd("[kj]ole 👗 [k]ino 🎬 [k]ylling 🐥 [kj]eks 🍪 [k]yss 💋 [kj]øtt 🥩 [k]irke ⛪ [kj]ele 🍲 [k]irsebær 🍒 [kj]øre 🚗 [k]ikkert 🔭");
const KJS2 = deler(`En [kylling] i [kjole] går på [kino].|[Tjue] små [kyllinger] [kjøpte] [kjeks].|[Kjære] katt, [kjenner] du [kyllingen]?|[Kjolen] ligger i en [kiste] på [kjøkkenet].|Et [kyss] på [kinnet], og kongen ble en frosk!|Kokken [kjøper] kake og [kjøtt].|Kua [kjører] bil til [kysten].|Jeg [kjenner] at [kjeksen] [kiler] i halsen.|Onkel Karl har [tjukk] genser i [kjelleren].|[Kjøleskapet] er fullt av [kjøttkaker].`);
const KJF2 = `Far [kjører|skjører] bil.
Vi [kjøper|skjøper] is.
Jeg fant et [skjell|kjell] på stranda.
Hun fikk et kyss på [kinnet|skinnet].
Bildet henger [skjevt|kjevt] på veggen.
[Kjære|Skjære] bestemor! Hvordan har du det?
Vi lager mat på [kjøkkenet|skjøkkenet].
Bestefar har suppe i [skjegget|kjegget].
Vi skal på [kino|skino] og spise popkorn.
Pass på så du ikke [skjærer|kjærer] deg på kniven.
Båten vugger på [sjøen|kjøen].
Nå [skinner|kinner] sola igjen.
Hunden er min [kjæreste|skjæreste] venn.
Vi må [skynde|kynde] oss til bussen!
Høna har fem små [kyllinger|skyllinger].
Det er for varmt her. Vi må [kjøle|skjøle] oss ned.`.split("\n");
ferdighet({
  id: "l2-sj", fag: "lesing", trinn: 2, kap: "Rare lyder", navn: "Sj-lyden", ikon: "🤫", om: "Hysj! Sj-lyden kan skrives på flere måter.",
  forklar: () => [
    { t: "Si «hysj!». Der har du **sj-lyden**. Men den har mange klær!", f: snakk([["🤫", "Sjjjjj!"]]) },
    { t: "Noen ganger skrives den **sj**.", f: kort([["🌊", [["sj", "rod"], "ø"]], ["🍫", [["sj", "rod"], "okolade"]]]) },
    { t: "Noen ganger skrives den **skj**.", f: kort([["🥄", [["skj", "bla"], "e"]], ["🧔", [["skj", "bla"], "egg"]], ["🧣", [["skj", "bla"], "erf"]]]) },
    { t: "Og foran **i**, **y** og **øy** holder det med **sk**.", f: kort([["🎿", [["sk", "gronn"], "i"]], ["☁️", [["sk", "gronn"], "y"]], ["⛸️", [["sk", "gronn"], "øyte"]]]) },
    { t: "Triks: Ser du **sk** foran i eller y? Si «hysj», ikke «sk». Det heter ikke «s-ki»! Men husk to dyr som gjør som de vil: **sj**iraff og **sj**impanse.", f: kort([["🎿", [["ski", "gronn"]]], ["👟", [["sko", "rod"]]]]) + setn([["sj", "gronn"], "     ", ["s-k", "rod"]], 26) }
  ],
  oppgave(n, r) {
    const w = r.av(vindu(SJ2, n, .6)), hint = /^sji/.test(w.o) ? "Dette dyret kommer fra Afrika, og navnet følger ikke regelen om i." : w.l === "sk" ? "Hvilken bokstav kommer etter? Foran **i**, **y** og **øy** er det en egen regel." : "Her er det ikke i, y eller øy etterpå. Da er det **sj** eller **skj**. Hva har du sett i bøker?", los = { t: `**${w.o}** skrives med **${w.l}**.`, f: kort([[w.e, [[w.l, "rod"], w.o.slice(w.l.length)]]]) }, t = r.av([[0, 0, 1], [0, 1, 1], [0, 1, 2, 3], [1, 2, 3, 3], [1, 2, 3, 3]][n - 1]);
    if (t === 0) return { type: "valg", sp: "Hva mangler foran i ordet?", fig: em(w.e) + storT(w.h), svar: w.l, feil: ["sj", "skj", "sk"].filter(x => x !== w.l), hint, losning: los };
    if (t === 1) return { type: "valg", sp: "Hvordan skriver vi ordet?", fig: em(w.e), svar: w.o, feil: ["sj", "skj", "sk"].filter(x => x !== w.l).map(x => w.h.replace("…", x)), hint, losning: los };
    if (t === 2) { const g = q => r.trekk(SJ2.filter(x => x.l === q), 2), v = ["sj", "skj", "sk"].flatMap((q, i) => g(q).map(x => [bi(x.e, x.o), i])); return { type: "sorter", sp: "Hvordan skrives sj-lyden her?", kurver: ["sj-", "skj-", "sk-"], ting: r.bland(v), hint: "Se på de første bokstavene i ordet.", losning: ["sj", "skj", "sk"].map((q, i) => `**${q}**: ${v.filter(x => x[1] === i).map(x => x[0].t).join(", ")}`).join("\n") }; }
    return { type: "merk", sp: "Trykk på alle ordene som har **sj-lyden** i seg.", tekst: r.av(SJS2), hint: "Les setningen høyt. Hvor hører du «sjjj»?", losning: "Sj-lyden kan skrives **sj**, **skj** og **sk** (foran i, y og øy)." };
  },
  rask(r, n) { const w = r.av(vindu(SJ2, n, .7)); return { q: `${w.e} ${w.h}`, svar: w.l, feil: ["sj", "skj", "sk"].filter(x => x !== w.l) }; }
});
ferdighet({
  id: "l2-kj", fag: "lesing", trinn: 2, kap: "Rare lyder", navn: "Kj-lyden", ikon: "🐥", om: "Kylling, kjole og kino begynner med samme lyd. Hør etter!",
  forklar: () => [
    { t: "Hvordan freser en sint katt? «Kjjjj!» Der har du **kj-lyden**.", f: snakk([["🙀", "Kjjjjj!"]]) },
    { t: "Oftest skrives den **kj**.", f: kort([["👗", [["kj", "rod"], "ole"]], ["🍪", [["kj", "rod"], "eks"]], ["🥩", [["kj", "rod"], "øtt"]]]) },
    { t: "Men foran **i** og **y** holder det med **k**.", f: kort([["🎬", [["k", "bla"], "ino"]], ["🐥", [["k", "bla"], "ylling"]], ["💋", [["k", "bla"], "yss"]]]) },
    { t: "Noen få ord har **tj**: tjue, tjukk, tjern.", f: kort([["20", [["tj", "gronn"], "ue"]]]) },
    { t: "Pass på! **Kj** og **skj** er ikke samme lyd. Smil når du sier kj. Lag trutmunn når du sier sj. **Kinn** har du på ansiktet. **Skinn** er på en bamse.", f: kort([["😊", [["k", "bla"], "inn"]], ["🧸", [["sk", "rod"], "inn"]]]) }
  ],
  oppgave(n, r) {
    const w = r.av(vindu(KJ2, n, .8)), hint = "Kommer det **i** eller **y** rett etter? Da holder det med **k**.", los = { t: `**${w.o}** skrives med **${w.l}**.`, f: kort([[w.e, [[w.l, "rod"], w.o.slice(w.l.length)]]]) }, t = r.av([[0, 1, 2], [0, 1, 2], [1, 2, 3, 4], [3, 3, 4], [3, 4, 4]][n - 1]), alt = ["kj", "k", "skj"].filter(x => x !== w.l);
    if (t === 0) return { type: "valg", sp: "Hva mangler foran i ordet?", fig: em(w.e) + storT(w.h), svar: w.l, feil: alt, hint, losning: los };
    if (t === 1) return { type: "valg", sp: "Hvordan skriver vi ordet?", fig: em(w.e), svar: w.o, feil: alt.map(x => w.h.replace("…", x)), hint, losning: los };
    if (t === 2) { const a = r.trekk(KJ2, 3), b = r.trekk(["katt 🐱", "ku 🐄", "kake 🍰", "kopp ☕", "konge 🤴", "kamel 🐫", "kanin 🐰", "krokodille 🐊"], 3).map(x => x.split(" ")); return { type: "sorter", sp: "Hør på den første lyden. Er det kj-lyden eller k-lyden?", kurver: ["🙀 Kj som i kjole", "🐱 K som i katt"], ting: r.bland([...a.map(x => [bi(x.e, x.o), 0]), ...b.map(([o, e]) => [bi(e, o), 1])]), hint: "Si ordet høyt. Freser katten, eller sier det «k»?", losning: `Kj-lyd: ${og(a.map(x => x.o))}\nK-lyd: ${og(b.map(x => x[0]))}` }; }
    if (t === 3) { const s = r.av(KJF2); return { type: "fyll", sp: "Kj-lyd eller sj-lyd? Velg ordet som passer.", tekst: s, hint: "Si begge ordene høyt. Bare ett av dem er et ekte ord som passer her.", losning: `Her passer **${fyllS(s)}**.` }; }
    return { type: "merk", sp: "Trykk på alle ordene som har **kj-lyden** i seg.", tekst: r.av(KJS2), hint: "Les høyt. Hvor freser katten?", losning: "Kj-lyden kan skrives **kj**, **k** (foran i og y) og **tj**." };
  },
  rask(r) { const w = r.av(KJ2); return { q: `${w.e} ${w.h}`, svar: w.l, feil: ["kj", "k", "skj", "tj"].filter(x => x !== w.l) }; }
});

// stum bokstav, ordet, bilde, slik høres det ut
const STUM2 = linjer(`d|hund|🐶|hunn
h|hvit|🤍|vit
d|hånd|✋|hånn
h|hval|🐋|val
g|og|➕|å
h|hjul|🛞|jul
d|land|🗺️|lann
d|vind|💨|vinn
h|hjerte|❤️|jerte
d|brød|🍞|brø
h|hva|❓|va
h|hvem|🤷|vem
d|jord|🌍|jor
h|hjelm|🪖|jelm
d|sand|🏖️|sann
g|viktig|❗|vikti
h|hvor|🧭|vor
t|det|👉|de
h|hjem|🏠|jem
g|deilig|😋|deili
d|kveld|🌆|kvell
h|hjort|🦌|jort
h|hjerne|🧠|jerne
t|huset|🏠|huse
h|hvete|🌾|vete`);
const STUMH2 = deler(`[Hvem] har [hjelm] på hodet?|[Hvor] er [hjulet] til vogna?|Hunden har et [hvitt] [hjerte] på magen.|[Hvalen] hopper høyt i havet.|[Hva] heter han som trenger [hjelp]?|Han går [hjem] fordi han er sulten.|[Hvorfor] har huset bare ett [hjørne]?|Hun tegner et [hjul] og en [hjort].|Haren [hviler] under hekken.|[Hjernen] min husker alt!|[Hvis] du hoster, må du være [hjemme].|Hesten har [hvite] hover.`);
ferdighet({
  id: "l2-stum", fag: "lesing", trinn: 2, kap: "Rare lyder", navn: "Bokstaver som tier stille", ikon: "🤐", om: "Noen bokstaver står i ordet, men sier ingenting.",
  forklar: () => [
    { t: "Noen bokstaver er med i ordet, men de **sier ingenting**. Vi kaller dem **stumme**.", f: kort([["🐶", ["hun", ["d", "graa"]]]]) + snakk([["🤐", "Mmmf!"]]) },
    { t: "**d** er ofte stum etter n og l: hund, hånd, kveld.", f: kort([["✋", ["hån", ["d", "rod"]]], ["🏖️", ["san", ["d", "rod"]]], ["💨", ["vin", ["d", "rod"]]]]) },
    { t: "**h** er stum foran **v** og **j**: hva, hvit, hjul.", f: kort([["🐋", [["h", "rod"], "val"]], ["🛞", [["h", "rod"], "jul"]], ["❤️", [["h", "rod"], "jerte"]]]) },
    { t: "**g** er stum til slutt i ord på **-ig**: viktig, deilig. I «og» hører vi bare å. Og **t** er stum i «det» og «huset».", f: kort([["😋", ["deili", ["g", "rod"]]], ["➕", ["o", ["g", "rod"]]]]) },
    { t: "Triks: Lær spørreordene som en gjeng: **hva, hvem, hvor, hvorfor, hvordan**. Alle begynner med **hv**.", f: F.brikker(["hva", "hvem", "hvor"], { s: 26 }) },
    { t: "Pass på når du leser: Hopp stille over den stumme bokstaven. Men glem den ikke når du **skriver**!", f: kort([["✏️", ["hun", ["d", "rod"]]], ["👄", ["hunn"]]]) }
  ],
  oppgave(n, r) {
    const t = r.av([[0, 0, 1], [0, 1, 1], [0, 1, 2, 3], [1, 2, 3], [2, 3, 3]][n - 1]), w = r.av(vindu(STUM2, n, .6).filter(x => t !== 1 || !["og", "det"].includes(x[1]))), [b, o, e, h] = w, i = b === "h" ? 0 : o.length - 1, los = { t: `**${stor1(o)}** høres ut som «${h}». Bokstaven **${b}** er stum.`, f: setn([o.slice(0, i), [b, "rod"], o.slice(i + 1)], 44) };   // «å» og «de» er egne ord, så de er ikke feil skrivemåter
    if (t === 0) return { type: "valg", sp: `Hvilken bokstav er stum i **${o}**?`, fig: em(e), svar: b, feil: r.bland([...new Set(o)].filter(x => x !== b && x !== "r")).slice(0, 3), hint: "Si ordet høyt. Hvilken bokstav hører du ikke?", losning: los };
    if (t === 1) return { type: "valg", sp: "Hvordan skriver vi ordet?", les: `Hvordan skriver vi ${o}?`, fig: em(e) + storT(`Det høres ut som «${h}».`, 21), svar: o, feil: [h], hint: "Det er en bokstav som gjemmer seg.", losning: los };
    if (t === 2) { const g = q => r.trekk(STUM2.filter(x => x[0] === q && x[1] !== "hva"), 2), v = ["d", "h", "g"].flatMap((q, j) => g(q).map(x => [x[1], j])); return { type: "sorter", sp: "Hvilken bokstav er stum?", kurver: ["d", "h", "g"], ting: r.bland(v), hint: "Se på den første og den siste bokstaven.", losning: ["d", "h", "g"].map((q, j) => `Stum **${q}**: ${v.filter(x => x[1] === j).map(x => x[0]).join(", ")}`).join("\n") }; }
    return { type: "merk", sp: "Trykk på alle ordene som har **stum h**.", tekst: r.av(STUMH2), hint: "Se etter **hv** og **hj**.", losning: "**h** er stum foran **v** og **j**. I ord som hund og hest hører vi h-en." };
  }
});

const NG2 = lydOrd("ri[ng] 💍 ba[nk] 🏦 se[ng] 🛏️ sla[ng]e 🐍 be[nk] 🪑 ko[ng]e 🤴 fi[ng]er ☝️ ballo[ng] 🎈 a[nk]er ⚓ pe[ng]er 💰 te[nk]e 🤔 tu[ng]e 👅 vi[nk]e 👋 e[ng]el 👼 le[nk]e 🔗 pla[nk]e 🪵 kylli[ng] 🐥");
const NGS2 = `Vi sitter på en [benk|beng] i parken.
Båten [synker|synger]! Alle må i livbåten!
Fuglen har to [vinger|vinker].
Vi [vinker|vinger] til toget.
Skipet kaster [anker|anger].
Slangen er veldig [lang|lank].
Hysj, jeg må [tenke|tenge] litt.
Jeg sover i ei [seng|senk].
Du er så [flink|fling]!
Har du [penger|penker] til is?
Skoen er for [trang|trank].
Kongen har [ringer|rinker] på alle fingrene.
Det er [mange|manke] maur i maurtua.
Hunden rekker [tunge|tunke] til katten.
Lampa [blinker|blinger] rødt.
Jeg [sprang|sprank] hele veien hjem.
Vi spiser brød med [skinke|skinge].
Vekkerklokka [ringer|rinker] klokka sju.`.split("\n");
ferdighet({
  id: "l2-ng", fag: "lesing", trinn: 2, kap: "Rare lyder", navn: "Ng og nk", ikon: "🔔", om: "To bokstaver, men bare én lyd. Hør forskjell på ng og nk.",
  forklar: () => [
    { t: "**n** og **g** sammen lager en helt ny lyd: **ng**. Si «ding dong»! Lyden sitter bak i nesa.", f: snakk([["🔔", "Ding dong!"]]) },
    { t: "Du hører ikke n, og du hører ikke g. Du hører bare **ng**: ri**ng**, se**ng**, ko**ng**e.", f: kort([["💍", ["ri", ["ng", "rod"]]], ["🛏️", ["se", ["ng", "rod"]]], ["🤴", ["ko", ["ng", "rod"], "e"]]]) },
    { t: "I **nk** er lyden den samme, men så kommer det en **k**: ba**nk**, a**nk**er.", f: kort([["🏦", ["ba", ["nk", "bla"]]], ["⚓", ["a", ["nk", "bla"], "er"]]]) },
    { t: "Triks: Hold for nesa og si «ringgg». Du kan ikke! Lyden kommer ut gjennom nesa.", f: em("👃") },
    { t: "Pass på: Én bokstav forandrer alt. En båt som **synker**, er ikke det samme som en båt som **synger**!", f: snakk([["🚢", "Tra-la-la!"], ["🧒", "Synger båten? Eller synker den?"]]) }
  ],
  oppgave(n, r) {
    const w = r.av(vindu(NG2, n, .6)), a = w.l === "ng" ? "nk" : "ng", hint = "Hører du en **k** etter ng-lyden? Da skriver vi **nk**.", k = w.h.split("…"), los = { t: `**${w.o}** skrives med **${w.l}**.`, f: kort([[w.e, [k[0], [w.l, "rod"], k[1]].filter(x => x)]]) }, t = r.av([[0, 0, 1], [0, 1, 1], [1, 2, 3], [2, 3, 3], [2, 3, 3]][n - 1]);
    if (t === 0) return { type: "valg", sp: "Hva mangler i ordet?", fig: em(w.e) + storT(w.h), svar: w.l, feil: [a, "gn"], hint, losning: los };
    if (t === 1) return { type: "valg", sp: "Hvordan skriver vi ordet?", fig: em(w.e), svar: w.o, feil: [a, w.l === "ng" ? "gn" : "kn"].map(x => w.h.replace("…", x)), hint, losning: los };
    if (t === 2) { const v = [...r.trekk(NG2.filter(x => x.l === "ng"), 3).map(x => [bi(x.e, x.h), 0]), ...r.trekk(NG2.filter(x => x.l === "nk"), 3).map(x => [bi(x.e, x.h), 1])]; return { type: "sorter", sp: "Hva mangler i ordene: ng eller nk?", kurver: ["ng", "nk"], ting: r.bland(v), hint: "Si navnet på bildet høyt.", losning: `**ng**: ${v.filter(x => !x[1]).map(x => x[0].t.replace("…", "ng")).join(", ")}\n**nk**: ${v.filter(x => x[1]).map(x => x[0].t.replace("…", "nk")).join(", ")}` }; }
    const s = r.av(NGS2); return { type: "fyll", sp: "Hvilket ord passer?", tekst: s, hint, losning: `**${stor1(fyllS(s))}** er ordet som passer.` };
  },
  rask(r, n) { const w = r.av(vindu(NG2, n, .7)); return { q: `${w.e} ${w.h}`, svar: w.l, feil: ["ng", "nk", "kn", "gn"].filter(x => x !== w.l) }; }
});

/* ---------- Ord og betydning ---------- */
// ord, det motsatte, gruppe (feilsvar hentes aldri fra samme gruppe), et ord som betyr det samme (felle)
const MOT2 = `stor liten s svær|varm kald v|ja nei x|dag natt t|glad trist f blid|opp ned p|ung gammel a|våt tørr v|inne ute p|høy lav s|hard myk m|over under p|lang kort s|sulten mett f|full tom m|søt sur f|rask treg t kjapp|åpen lukket m|ren skitten m|tung lett s|lys mørk v|tykk tynn s|sommer vinter t|venstre høyre p|sterk svak a|foran bak p|først sist t|tidlig sent t|start slutt t|kjøpe selge g|finne miste g|huske glemme g|vinne tape g|spørre svare g|modig feig f tøff|snill slem f|dyr billig a|rik fattig a|bred smal s|dyp grunn s|vanskelig enkel s|farlig trygg f|venn fiende x|mye lite s|alt ingenting s|alltid aldri t|nord sør p|stille bråkete s rolig|hel ødelagt m|le gråte f`.split("|").map(s => s.split(" "));
const MOTS2 = `Elefanten er stor, men musa er [liten|svær|tung].
Om sommeren er det varmt. Om vinteren er det [kaldt|hett|tørt].
Sneglen er treg, men geparden er [rask|sen|liten].
Snegler går sakte. Hester løper [fort|sent|lavt].
Steinen er hard, men puta er [myk|tung|gammel].
Fjæra er lett, men steinen er [tung|liten|rar].
Før middag var jeg sulten. Nå er jeg [mett|trøtt|tørst].
Sokken var skitten. Etter vasken er den [ren|våt|rar].
Heisen går opp. Etterpå går den [ned|fort|bort].
Morfar er gammel, men babyen er [ung|snill|sint].
Koppen var full. Jeg drakk opp. Nå er den [tom|varm|knust].
Sitronen er sur, men druene er [søte|gule|harde].
Om dagen er det lyst. Om natta er det [mørkt|varmt|farlig].
Vi vant på lørdag, men på søndag [tapte|sang|sov] vi.
Først var jeg trist. Så kom du, og da ble jeg [glad|sint|sulten].
Døra var lukket. Nå er den [åpen|rød|tung].
Noen husker alt. Jeg [glemmer|vet|finner] hvor jeg la lua.
Sykkelen var dyr, men ballen var [billig|rund|ny].
Den brede veien går til byen. Den [smale|lange|nye] stien går til hytta.
Trollet var slemt, men jenta var [snill|sulten|sterk].`.split("\n");
ferdighet({
  id: "l2-motsatt", fag: "lesing", trinn: 2, kap: "Ord og betydning", navn: "Motsatt!", ikon: "↔️", om: "Stor og liten, opp og ned. Finn ordet som betyr det motsatte.",
  forklar: () => [
    { t: "Noen ord er **motsetninger**. De står på hver sin side, som to lag i tautrekking.", f: kort([["🐘", [["stor", "rod"]]], "↔", ["🐭", [["liten", "bla"]]]]) },
    { t: "Opp og ned. Varm og kald. Glad og trist.", f: kort([["🔥", [["varm", "rod"]]], ["🧊", [["kald", "bla"]]]]) + kort([["😀", [["glad", "rod"]]], ["😢", [["trist", "bla"]]]]) },
    { t: "Triks: Sett «ikke» foran ordet. **Ikke våt?** Da er det **tørt**.", f: snakk([["🧒", "Ikke våt?"], ["🧦", "Da er jeg tørr!"]]) },
    { t: "Pass på feller! **Svær** er ikke det motsatte av stor. Det betyr nesten det samme.", f: kort([["🐘", "stor"], ["🐋", "svær"], ["🐭", [["liten", "gronn"]]]]) }
  ],
  oppgave(n, r) {
    const l = vindu(MOT2, n, .5), hint = "Sett «ikke» foran ordet. Hva får du da?"; let [a, b, g, felle] = r.av(l); if (r.sjanse(.4) && !felle) [a, b] = [b, a];
    if (r.sjanse(.3)) { const t = r.av(vindu(MOTS2, n, .55)); return { type: "fyll", sp: "Sett inn ordet som er **motsatt**.", tekst: t, hint: "Hvilket ord i setningen skal du finne det motsatte av?", losning: `**${stor1(fyllS(t))}** er det motsatte som passer her.` }; }
    if (n >= 2 && r.sjanse(.3)) { const v = []; r.bland(l).forEach(x => { if (v.length < (n > 3 ? 5 : 4) && !v.some(y => y[2] === x[2])) v.push(x); }); if (v.length > 2) return { type: "par", sp: "Finn ordene som er motsatte.", par: v.map(x => [x[0], x[1]]), hint: "Begynn med det paret du er sikker på.", losning: v.map(x => `**${x[0]}** og **${x[1]}**`).join("\n") }; }
    const fe = andre(r, MOT2, 3, x => x[2] === g).map(x => x[r.av([0, 1])]); if (felle && n > 1) fe[0] = felle;
    return { type: "valg", sp: `Hva er det **motsatte** av **${a}**?`, svar: b, feil: fe.slice(0, n < 3 ? 2 : 3), hint, losning: { t: `**${stor1(a)}** og **${b}** er motsetninger.`, f: setn([[a, "rod"], "  ↔  ", [b, "bla"]], 32) }, hvis: felle && n > 1 ? { [felle]: `**${stor1(felle)}** betyr nesten det samme som ${a}. Vi leter etter det motsatte.` } : undefined };
  },
  rask(r, n) { const l = vindu(MOT2, n, .6), [a, b, g] = r.av(l); return { q: a, svar: b, feil: andre(r, MOT2, 3, x => x[2] === g).map(x => x[r.av([0, 1])]) }; }
});

// ord, ord som betyr nesten det samme, gruppe, det motsatte (felle)
const SAM2 = `glad blid f trist|stor svær s liten|rask kjapp h treg|pen vakker p stygg|far pappa x|mor mamma x|løpe springe g|snakke prate g|gråte grine g le|begynne starte t slutte|slutte stoppe t begynne|venn kamerat x fiende|gave presang x|kaste hive g|rar merkelig r vanlig|morsom gøy r kjedelig|redd skremt f modig|trøtt søvnig f våken|sint rasende f blid|skitten møkkete v ren|lete søke g|smart klok a dum|doktor lege x|bråk støy l stillhet|ødelagt knust v hel|rope skrike g hviske|vei gate x|hoppe sprette g|feil galt r riktig|ofte stadig t sjelden|våt gjennomblaut v tørr|spøk vits x|jobb arbeid x|kikke titte g|reise dra g|dyrebar verdifull a verdiløs|tapper modig a feig|sulten skrubbsulten f mett`.split("|").map(s => s.split(" "));
const IKKE2 = linjer(`glad, blid, lykkelig|sint
stor, svær, diger|liten
løpe, springe, spurte|sove
redd, skremt, engstelig|modig
rask, kjapp, hurtig|treg
rope, skrike, brøle|hviske
skitten, møkkete, grisete|ren
pen, vakker, nydelig|stygg
hus, bolig, hjem|sykkel
sint, sur, rasende|blid
se, kikke, titte|høre
trøtt, søvnig, sliten|opplagt
rar, merkelig, underlig|vanlig
venn, kompis, kamerat|fiende
morsom, gøy, artig|kjedelig
kaste, hive, slenge|fange
iskald, kjølig, kald|varm
prate, snakke, skravle|tie`);
ferdighet({
  id: "l2-samme", fag: "lesing", trinn: 2, kap: "Ord og betydning", navn: "Nesten det samme", ikon: "👯", om: "Glad og blid betyr nesten det samme. Finn ordene som er tvillinger.",
  forklar: () => [
    { t: "Noen ord er nesten tvillinger. De ser ulike ut, men betyr **nesten det samme**.", f: kort([["😀", [["glad", "rod"]]], "+", ["😀", [["blid", "rod"]]]]) },
    { t: "Har du to ord for det samme, blir fortellingene dine mye mer spennende å lese.", f: snakk([["😴", "Han løp og løp og løp."], ["🤩", "Han løp, sprang og spurtet!"]]) },
    { t: "Triks: Bytt ut ordet i en setning. «Bilen er **rask**.» «Bilen er **kjapp**.» Betyr det det samme? Da er de tvillinger.", f: kort([["🏎️", [["rask", "bla"]]], "=", ["🏎️", [["kjapp", "bla"]]]]) },
    { t: "Pass på: **Rask** og **treg** handler begge om fart, men de er motsatte. Det er noe annet!", f: kort([["🐇", "rask"], "↔", ["🐌", "treg"]]) }
  ],
  oppgave(n, r) {
    const l = vindu(SAM2, n, .55), hint = "Bytt ut ordet i en setning. Betyr setningen det samme?", t = r.sjanse(.3) ? 1 : n >= 2 && r.sjanse(.3) ? 2 : n >= 3 && r.sjanse(.3) ? 3 : 0;
    if (t === 1) { const [q, s] = r.av(vindu(IKKE2, n, .6)); return { type: "valg", sp: "Tre av ordene betyr nesten det samme. Hvilket ord passer **ikke**?", svar: s, feil: q.split(", "), hint: "Finn først to ord som er tvillinger.", losning: `${stor1(og(q.split(", ")))} betyr nesten det samme. **${stor1(s)}** er noe annet.` }; }
    if (t === 2) { const v = []; r.bland(l).forEach(x => { if (v.length < 4 && !v.some(y => y[2] === x[2])) v.push(x); }); if (v.length > 2) return { type: "par", sp: "Finn ordene som betyr nesten det samme.", par: v.map(x => [x[0], x[1]]), hint, losning: v.map(x => `**${x[0]}** = **${x[1]}**`).join("\n") }; }
    if (t === 3) { const v = r.trekk(SAM2.filter(x => x[3]), 4); return { type: "sorter", sp: "Betyr ordene det samme, eller er de motsatte?", kurver: ["👯 Samme", "↔️ Motsatt"], ting: v.map((x, i) => [i < 2 ? `${x[0]} – ${x[1]}` : `${x[0]} – ${x[3]}`, i < 2 ? 0 : 1]), hint, losning: `Samme: ${v.slice(0, 2).map(x => `${x[0]} – ${x[1]}`).join(", ")}\nMotsatt: ${v.slice(2).map(x => `${x[0]} – ${x[3]}`).join(", ")}` }; }
    const [a, b, g, m] = r.av(l), fe = andre(r, SAM2, 3, x => x[2] === g).map(x => x[0]); if (m && n > 1) fe[0] = m;
    return { type: "valg", sp: `Hvilket ord betyr nesten det samme som **${a}**?`, svar: b, feil: fe.slice(0, n < 3 ? 2 : 3), hint, losning: `**${stor1(a)}** og **${b}** betyr nesten det samme.`, hvis: m && n > 1 ? { [m]: `**${stor1(m)}** er det motsatte av ${a}.` } : undefined };
  },
  rask(r, n) { const [a, b, g] = r.av(vindu(SAM2, n, .6)); return { q: a, svar: b, feil: andre(r, SAM2, 3, x => x[2] === g).map(x => x[0]) }; }
});

// gåte, svar, feil, feil, bilde, forklaring
const GAATE2 = linjer(`Jeg er hvit og kald. Du kan lage en ball av meg, men ikke av gummi.|snø|melk|papir|❄️|Snø er kald, og av den kan vi lage snøballer.
Jeg har mange tenner, men jeg biter aldri. Jeg blir med på badet hver morgen.|en kam|en hai|en vaskeklut|💇|En kam har tenner, men de er bare til å gre håret med.
Jeg har en hals, men ikke noe hode. Du kan drikke av meg.|en flaske|en sjiraff|en skål|🍼|Den smale delen av en flaske heter flaskehals.
Jeg går og går, men jeg kommer aldri til døra.|klokka|katten|en turgåer|🕰️|Vi sier at klokka går, men den henger jo bare der!
Jeg har fire bein, men jeg går aldri noe sted. Du kan sitte på meg.|en stol|en hund|et teppe|🪑|En stol har fire bein, men den står stille.
Jeg blir våt når jeg tørker deg.|et håndkle|en hårføner|sola|🛀|Når håndkleet gjør deg tørr, får det vannet selv.
Jeg går opp når regnet kommer ned.|en paraply|en støvel|en heis|☂️|Du slår opp paraplyen når det regner.
Jeg sier voff, og jeg logrer når du kommer hjem.|en hund|en katt|en ringeklokke|🐶|Hunden logrer med halen når den er glad.
Jeg har mange trinn, men jeg kan ikke gå. Du bruker meg for å komme opp.|en trapp|en heis|en hest|🪜|Trappa har mange trinn, men det er du som må gå.
Jeg er full av hull, men kan holde på masse vann.|en svamp|en bøtte|en ost|🧽|Vannet gjemmer seg i de små hullene i svampen.
Jeg har både rygg og blad, men jeg er ikke et dyr. På ryggen står navnet mitt.|ei bok|en fisk|en genser|📚|Bokryggen er det du ser når boka står i hylla.
Jeg følger etter deg når sola skinner. Når det blir mørkt, forsvinner jeg.|skyggen din|hunden din|lommelykta|🕴️|Uten lys blir det ingen skygge.
Jeg har hatt, men ikke noe hode. Jeg står på ett bein i skogen.|en sopp|en trollmann|en stork|🍄|Den øverste delen av soppen heter hatt.
Jeg bor i en boks med mange farger. Du bruker meg til å tegne sola gul.|en fargeblyant|en kanarifugl|en sitron|🖍️|En fargeblyant kan være gul, og du tegner med den.
Noen ganger er jeg rund som en ball. Andre ganger er jeg smal som en banan. Du ser meg ofte om natta.|månen|sola|en appelsin|🌙|Månen ser ut til å skifte form gjennom måneden.
Jeg må knekkes før du kan bruke meg.|et egg|en tallerken|en ball|🥚|Du må knekke skallet for å få ut egget.
Jeg har tenner, og jeg åpner døra for deg.|en nøkkel|en hund|en gaffel|🔑|Taggene på en nøkkel ligner på tenner.
Jeg har nese, hale og vinger, men jeg er ikke et dyr.|et fly|en papegøye|en bil|✈️|Den fremste delen av flyet heter nesa.
Jeg renner hele dagen, men blir aldri sliten.|ei elv|en løper|en buss|🏞️|Vannet i elva renner og renner.
Jeg har ører, men jeg hører ingenting. Du drikker kakao av meg.|en kopp|en kanin|en telefon|☕|Håndtaket på en kopp kalles et øre.
Jeg har to hjul. Hvis ingen holder meg, kan jeg velte.|en sykkel|en bil|en trekant|🚲|En sykkel uten støttehjul kan ikke stå alene.
Jeg har mange blader, men jeg er ikke et tre. Du kan bla i meg.|ei bok|en busk|en blomst|📖|Sidene i ei bok kalles også blader.
Jeg kan gråte uten øyne og fly uten vinger.|en sky|en fugl|en baby|☁️|Når skya «gråter», regner det.
Jeg svarer når du roper mot fjellet. Men jeg har ingen munn.|ekkoet|en geit|bestefar|🏔️|Et ekko er din egen stemme som kommer tilbake.
Jeg faller ned hele tida, men jeg slår meg aldri.|regnet|en klovn|en stein|🌧️|Regnet faller fra skyene.
Jeg har ett øye, men jeg kan ikke se. Tråden går rett gjennom øyet mitt.|ei nål|en sjørøver|en fisk|🪡|Hullet i ei nål heter nåløye.
Jeg har to armer og en rygg, men ingen hender. Hele familien kan sitte på meg.|en sofa|en ape|en genser|🛋️|En sofa har armlener og rygg.
Jo mer du tar bort av meg, jo større blir jeg.|et hull|en kake|et fjell|🕳️|Når du graver mer, blir hullet større.
Jeg er din, men alle andre bruker meg mer enn du gjør.|navnet ditt|tannbørsten din|senga di|🏷️|De andre sier navnet ditt når de roper på deg.
Jeg er høy når jeg er ung, og lav når jeg er gammel. Jeg liker ikke vind.|et stearinlys|en bestefar|et tre|🕯️|Lyset brenner og blir kortere og kortere. Vinden kan blåse det ut.
Jeg blir til vann når jeg får det for varmt.|en isbit|en stein|en kopp|🧊|Is smelter til vann.
Jeg står på ett bein hele livet og mister håret hver høst.|et tre|en stork|en pirat|🌳|Stammen er beinet, og bladene er håret.
Jeg har en munning, men jeg spiser ikke. Jeg ligger i ei seng, men sover aldri.|ei elv|en baby|en bjørn|🏞️|Der elva renner, heter det et elveleie, og et «leie» er et sted å ligge. Der elva møter havet, er munningen.
Jo mer jeg spiser, jo større blir jeg. Men jeg tåler ikke vann!|et bål|en gris|en fisk|🔥|Bålet «spiser» ved. Vann slokker det.
Ingen ønsker seg meg, men mange får meg likevel. Da sier de «atsjo!»|en forkjølelse|en ball|en fisk|🤧|Når du er forkjølet, nyser du ofte.
Jeg går rundt hele huset, men beveger meg aldri.|gjerdet|vaktmesteren|katten|🏡|Vi sier at gjerdet går rundt huset, men det står jo stille.
Jo renere du blir, jo skitnere blir jeg. Du sitter midt i meg.|badevannet|senga|bilen|🛁|Møkka går fra deg og over i vannet.
Jeg har byer uten hus, skoger uten trær og hav uten vann.|et kart|en eventyrbok|en fotball|🗺️|På et kart er alt sammen bare tegnet.
Jeg har knapper, men ingen skjorte. Jeg vet mye, men kan ikke tenke.|en datamaskin|en lærer|en jakke|💻|Datamaskinen har taster og knapper, men ingen hjerne.
Jeg kommer alltid, men jeg er aldri her i dag.|i morgen|bussen|vinteren|📅|Når i morgen kommer, heter den jo i dag!
Jeg reiser jorda rundt, men sitter hele tida i et hjørne.|et frimerke|en pilot|en edderkopp|✉️|Frimerket sitter i hjørnet på konvolutten.
Jeg har blitt slått hele livet, men jeg gråter ikke. Jeg lager lyd for deg.|en tromme|en stein|en radio|🥁|Trommer må du slå på for å få lyd.
Du kan holde meg uten å bruke hendene.|pusten|en ball|en gris|😮‍💨|Du holder pusten når du dukker under vann.
Jeg er lett som ei fjær, men selv den sterkeste kan ikke holde meg i en time.|pusten|en murstein|en hatt|💨|Ingen klarer å holde pusten i en hel time.`);
ferdighet({
  id: "l2-gaater", fag: "lesing", trinn: 2, kap: "Ord og betydning", navn: "Gåter", ikon: "🧠", om: "Les gåten og finn svaret. Vær lur!",
  forklar: () => [
    { t: "En **gåte** lurer deg med vilje. Den sier noe som høres helt umulig ut.", f: snakk([["🧙", "Jeg har hatt, men ikke noe hode!"]]) },
    { t: "Tenk: Kan ordet bety **noe annet** enn du tror først?", f: kort([["🎩", "hatt"], ["🍄", "hatt"]]) },
    { t: "Aha! En **sopp** har også hatt. Og den står på ett bein i skogen.", f: em("🍄") },
    { t: "Triks: Prøv hvert svar mot **alle** setningene. Passer bare den første? Da er det feil.", f: snakk([["🧒", "Er det en trollmann?"], ["🧙", "Nei! Jeg har jo hode!"]]) }
  ],
  oppgave(n, r) {
    const l = vindu(GAATE2, n, .5), x = r.av(l), [q, s, a, b, e, f] = x, t = r.tall();
    if (t < .2) return { type: "valg", sp: `Svaret er **${s}**. Hvilken gåte passer?`, fig: em(e), svar: q, feil: andre(r, l, 2, y => y[1] === s).map(y => y[0]), hint: "Prøv alle setningene i gåten. Stemmer de?", losning: { t: `**${stor1(s)}!** ${f}`, f: em(e) } };
    if (t < .4) { const p = [x, ...andre(r, l, n < 4 ? 1 : 2, y => y[1] === s)]; return { type: "par", sp: "Hvilket svar hører til hvilken gåte?", par: p.map(y => [y[0], { f: em(y[4]), t: y[1] }]), hint: "Les én gåte om gangen.", losning: p.map(y => `**${stor1(y[1])}!** ${y[5]}`).join("\n") }; }
    return { type: "valg", sp: `${q}\n**Hva er jeg?**`, svar: s, feil: [a, b], hint: "Ordene kan bety noe annet enn du tror først.", losning: { t: `**${stor1(s)}!** ${f}`, f: em(e) } };
  }
});

// spørsmål, morsomt svar, kjedelig svar, kjedelig svar, hvorfor det er morsomt
const VITS2 = linjer(`Hva heter en bjørn uten tenner?|En gummibjørn!|En gammel bjørn.|Det vet jeg ikke.|Uten tenner har den bare gummer. Og gummibjørn er jo godteri!
Hvorfor har sjiraffen så lang hals?|Fordi hodet er så langt oppe!|Fordi den spiser blader fra høye trær.|Fordi den er et stort dyr.|Hodet er jo høyt oppe **fordi** halsen er lang. Alt er snudd på hodet!
Hva sa den ene veggen til den andre?|Vi møtes på hjørnet!|Vegger kan ikke snakke.|Ingenting.|To vegger møtes faktisk i et hjørne.
Hvorfor tok gutten med seg stige på skolen?|Han ville gå i en høyere klasse!|Han skulle henge opp et bilde.|Læreren ba om det.|Høyere klasse betyr et høyere trinn. Men en stige kommer du ikke langt med!
Hva sa null til åtte?|Så fint belte du har!|Du er åtte mer enn meg.|Hei.|Tallet 8 ser ut som en null med stramt belte.
Hva har fire bein og kan fly?|To fugler!|Ingen dyr har det.|En flue har seks bein.|To fugler har fire bein til sammen.
Hvorfor er sjiraffen så dårlig til å gjemme seg?|Den stikker alltid hodet fram!|Den er gul.|Den vil ikke leke.|Med så lang hals er det vanskelig å være skjult.
Kelner! Det er en flue i suppa mi!|Hysj, ellers vil alle ha en!|Beklager, du skal få en ny.|Det var leit.|Kelneren later som om flua er noe godt og ekstra.
Hva er gult og kan ikke svømme?|En gravemaskin!|En banan flyter faktisk.|Sola.|Alle tenker på et dyr. Men en gravemaskin kan heller ikke svømme!
Hvorfor legger høna egg?|Fordi de ville gått i stykker hvis hun kastet dem!|Fordi det skal bli kyllinger.|Fordi hun er en fugl.|Legge kan også bety å legge noe forsiktig ned.
Hvilket dyr kan hoppe høyere enn et hus?|Alle. Hus kan ikke hoppe!|En kenguru.|Ingen, tror jeg.|Vi tror det handler om høye hopp. Men huset hopper jo ikke i det hele tatt.
Kan du holde på en hemmelighet?|Ja! – Det kan jeg også!|Ja, det kan jeg.|Nei, jeg glemmer det.|Du trodde du skulle få høre noe hemmelig. Men den andre holder også tett!
Hva er verre enn å finne en mark i eplet?|Å finne en halv mark!|Å ikke ha noe eple.|Å få vondt i magen.|Hvor er den andre halvdelen? I munnen din!
Hva sier den ene snømannen til den andre?|Synes du også det lukter gulrot her?|God dag.|Det er kaldt i dag.|Snømenn har gulrot til nese. Da lukter alt gulrot!
Hvorfor la jenta klokka under senga?|Hun ville sove over tida!|Hun hadde ikke nattbord.|Den falt ned.|Å sove over tida betyr å våkne for sent. Men hun sov **over** klokka!
Har du tatt et bad?|Nei, er det noen som mangler et?|Ja, i går kveld.|Nei, jeg skal bade etterpå.|Å ta et bad betyr å bade. Men her later noen som om badet er stjålet.
Hvorfor gikk tomaten over veien?|Den ville bli ketsjup på den andre siden!|Den skulle hjem.|Tomater kan ikke gå.|Ketsjup er laget av tomater. Så en tomat kan bli ketsjup!
Hunden min kan si navnet sitt!|Så flott! Hva heter den? – Voff!|Nei, hunder kan ikke snakke.|Hvor gammel er den?|Alle hunder kan si «voff».
Hva sa havet til stranda?|Ingenting. Det bare bølget litt.|Havet er vått.|Det var høy lyd.|Vi venter på at havet skal si noe. Men det gjør jo bare det havet alltid gjør.
Læreren: Hvor mye er tre og tre?|En liten skog!|Seks.|Det har jeg glemt.|Tre er både et tall og noe som vokser i skogen.
Hvorfor står storken på ett bein?|Fordi den ville falt hvis den løftet det andre også!|Fordi den hviler det andre beinet.|Fordi den holder varmen slik.|Uten noen bein på bakken går det dårlig!
Hvilken nøkkel kan ikke åpne en dør?|Nøkkelen på et noteark!|En nøkkel som er mistet.|En veldig liten nøkkel.|Foran notene står det et tegn som heter nøkkel. Den passer ikke i døra!
Hvorfor kommer du så sent til skolen?|Det står jo «Skole, kjør sakte» på skiltet!|Jeg forsov meg.|Bussen var forsinket.|Skiltet er til biler. Men det var en god unnskyldning!
En skilpadde ble påkjørt av en snegle. Hva skjedde?|Jeg vet ikke. Det gikk så fort!|Skilpadda ble litt sur.|Ingenting. Den har hardt skall.|Snegler er veldig trege. For skilpadda var det altfor fort!
Hvordan får du en elefant inn i kjøleskapet?|Du åpner døra, setter den inn og lukker døra!|Det går ikke.|Du må ha et veldig stort kjøleskap.|Vi tror svaret er vanskelig. Så er det så enkelt!
Hva får du når du blander en sau og en kenguru?|En ullgenser med lomme!|Det går ikke an.|To dyr.|Sauen har ull, og kenguruen har lomme på magen.
Mamma, kan jeg få tjue kroner til en mann som roper på gata?|Så snilt! Hva roper han? – «Is til salgs!»|Nei, vi har ikke råd.|Ja, her er de.|Mamma tror barnet vil hjelpe. Men barnet vil bare ha is!
Hvordan vet du at det har vært en elefant i kjøleskapet?|Det er fotspor i smøret!|Kjøleskapet er tomt.|Døra står åpen.|Tenk deg en elefant som tråkker i smøret!
Hvorfor kan ikke elefanter sykle?|De har ingen tommel til å ringe med ringeklokka!|De er for store og tunge.|De har aldri lært det.|Tommelen er vel det minste problemet når en elefant skal sykle.`);
ferdighet({
  id: "l2-vits", fag: "lesing", trinn: 2, kap: "Ord og betydning", navn: "Finn vitsen", ikon: "😂", om: "Velg svaret som gjør det til en vits. Og forstå hvorfor det er morsomt!",
  forklar: () => [
    { t: "En **vits** lurer deg. Du tror den går én vei, og så går den en helt annen!", f: snakk([["🧒", "Hva har fire bein og kan fly?"], ["🐦", "To fugler!"]]) },
    { t: "Du tenkte på **ett** dyr med fire bein. Men to fugler har også fire bein til sammen!", f: kort([["🐦", "2 bein"], "+", ["🐦", "2 bein"]]) },
    { t: "Hvordan finner du vitsen? Se etter svaret som er **overraskende**, men som likevel stemmer på en måte.", f: kort([["🥱", "vanlig"], ["😂", [["uventet!", "rod"]]]]) },
    { t: "Triks når du forteller: Les spørsmålet tydelig. **Vent litt.** Så kommer svaret!", f: snakk([["🧒", "..."], ["🐸", "Si det, da!"]]) }
  ],
  oppgave(n, r) {
    const l = vindu(VITS2, n, .65), v = r.av(l), [q, s, a, b, f] = v;
    if (n >= 3 && r.sjanse(.35)) { const p = r.trekk(l, 3); return { type: "par", sp: "Hvilken slutt hører til hvilken vits?", par: p.map(x => [x[0], x[1]]), hint: "Se etter ord som hører sammen.", losning: p.map(x => `**${x[0]}** ${x[1]}`).join("\n") }; }
    if (r.sjanse(.35)) return { type: "valg", sp: "Hvorfor er dette morsomt?", fig: storT(`${q}\n{rod:${s}}`, 21), svar: f, feil: andre(r, VITS2, 2, x => x === v).map(x => x[4]), hint: "Les vitsen en gang til. Hvilken forklaring handler om det samme?", losning: { t: f, f: em("😂") } };
    return { type: "valg", sp: `**${q}**\nHvilket svar gjør det til en **vits**?`, svar: s, feil: [a, b], hint: "To av svarene er helt vanlige. Ett er overraskende!", losning: { t: `**${s}**\n${f}`, f: em("😂") } };
  }
});

/* ---------- Les og forstå ---------- */
const RARE2 = linjer(`Hesten spiser [gensere] på jordet.|gress|kopper
Jeg pusser tennene med en [gulrot].|tannbørste|støvel
Vi bader i [sofaen] om sommeren.|sjøen|skapet
Far steker egg i [støvelen].|steikepanna|senga
Vi klipper papir med en [skje].|saks|sko
Om vinteren går vi på [bananer].|ski|bøker
Jeg fikk en [brannbil] med sjokoladesmak.|is|hammer
Jeg tar på meg [brødskiver] på føttene.|sokker|briller
Fuglen bygger rede i [suppa].|treet|klokka
Når vi sover, lukker vi [knærne].|øynene|bøkene
Katten drikker [bensin] av skåla si.|vann|sand
Vi kjøpte ferskt brød hos [tannlegen].|bakeren|frisøren
Vi tente fem [isbiter] på bursdagskaka.|lys|votter
Bestemor strikker [spagetti] av ull.|votter|vafler
Vi handler mat i [svømmehallen].|butikken|garasjen
Det regner, så jeg slår opp [pannekaka].|paraplyen|ostehøvelen
Månen og stjernene lyser på [gulvteppet].|himmelen|bordet
Fisken svømmer i [bokhylla].|akvariet|skuffen
Læreren skriver på tavla med en [pølse].|tusj|ballong
Brannfolkene slokker brannen med [syltetøy].|vann|ved
Læreren leste høyt fra en spennende [vaskemaskin].|bok|blomst
Edderkoppen spinner et [tog].|nett|brød
Jeg låste døra med [osten].|nøkkelen|vaffelen
Kua gir oss melk og sier [kykeliky].|mø|voff
Vi tok [tannbørsten] til byen, og den kjørte veldig fort.|bussen|sofaen
Sjiraffen strekker seg etter bladene med sin lange [bil].|hals|hatt
Kaptein Nina styrer [pannekaka] trygt over havet.|skipet|sykkelen
Vi fyrer i peisen med tørr [yoghurt].|ved|regn
Bien lager [bensin] i kuben sin.|honning|melk
Sola steker, og det er varmt, så vi har på oss [vinterdress].|shorts|skjerf
Tannlegen ba meg åpne [paraplyen] så hun kunne se tennene mine.|munnen|vinduet
Vi satte poteter i [taket], og om høsten gravde vi dem opp.|jorda|lufta
Dommeren blåste i [gulrota], og kampen startet.|fløyta|ballen
Da filmen var slutt, klappet alle med [ørene].|hendene|hårene
Astronauten reiser til månen i en [trillebår].|rakett|robåt
Vi må være [høylytte] på biblioteket, for folk leser.|stille|sultne
Jeg så på klokka. Den var halv [grønn].|fem|rund
Frisøren klippet [neglene] på hodet mitt.|håret|skoene
Etter regnet kom det fram en fargerik [gaffel] på himmelen.|regnbue|støvel
Rektor sa: «Velkommen til skolen, alle [kyllinger]!»|barn|traktorer
Først kokte vi pastaen i en stor [postkasse].|kjele|koffert
Vi satte [lampa] i kjøleskapet så den ikke skulle bli sur.|melka|sokken
Sykkelen hadde punktert, så vi pumpet luft i [setet].|dekket|lykta
Toget stoppet på stasjonen, og alle passasjerene gikk av med [sjøhestene] sine.|koffertene|fjellene
Fordi Amir var veldig tørst, drakk han et stort glass [sand].|vann|brød
Legen sa at jeg måtte holde senga fordi jeg var [frisk].|syk|glad`);
ferdighet({
  id: "l2-rare", fag: "lesing", trinn: 2, kap: "Les og forstå", navn: "Finn feilen!", ikon: "🔍", om: "Et ord har sneket seg inn der det ikke hører hjemme. Finn det!",
  forklar: () => [
    { t: "Noen har tullet med setningene! Ett ord passer ikke. Du er detektiven.", f: snakk([["🕵️", "Jeg pusser tennene med en gulrot. Hmm!"]]) },
    { t: "Les **hele** setningen først. Hva handler den om? Tannpuss!", f: em("🪥") },
    { t: "Hvilket ord ødelegger bildet i hodet ditt? **Gulrot!** Det skulle stått **tannbørste**.", f: setn(["... med en ", ["gulrot", "rod"], "."], 30) + setn(["... med en ", ["tannbørste", "gronn"], "."], 30) },
    { t: "Dette er lurt når du leser ellers også: Høres det rart ut? Stopp, og les **en gang til**. Kanskje du leste feil.", f: snakk([["🧒", "Jeg spiste en gris?"], ["🐷", "Les igjen! Det står «is»."]]) }
  ],
  oppgave(n, r) {
    const [t, s, f] = r.av(vindu(RARE2, n, .5)), fe = fyllS(t), hint = "Les hele setningen. Hvor stopper bildet i hodet ditt?", los = { t: `**${stor1(fe)}** passer ikke. Det skulle stått **${s}**.` };
    const v = r.tall(), hel = x => fyllT(x[0]), rett = x => x[0].replace(/\[.+?\]/, x[1]), tre = r.trekk(RARE2.filter(x => x[0] !== t), 5);
    if (v < .18) return { type: "valg", sp: "Bare én setning er i orden. Hvilken?", svar: t.replace(/\[.+?\]/, s), feil: tre.slice(0, n < 4 ? 2 : 3).map(hel), hint: "Lag et bilde i hodet av hver setning. Hvilket bilde kan være ekte?", losning: { t: `**${t.replace(/\[.+?\]/, s)}** Det går an!` } };
    if (v < .36) return { type: "valg", sp: "Én setning er bare tull. Hvilken?", svar: fyllT(t), feil: tre.slice(0, n < 4 ? 2 : 3).map(rett), hint, losning: los };
    if (v < .5) return { type: "sorter", sp: "Går det an, eller er det tull?", kurver: ["👍 Går an", "🤪 Tull"], ting: r.bland([[t.replace(/\[.+?\]/, s), 0], [rett(tre[0]), 0], [hel(tre[1]), 1], [hel(tre[2]), 1]]), hint: "Lag et bilde i hodet av hver setning.", losning: `Tull: ${hel(tre[1])} ${hel(tre[2])}` };
    return r.sjanse(.55) ? { type: "merk", sp: "Trykk på ordet som **ikke passer**.", tekst: t, hint, losning: los } : { type: "valg", sp: "Hva skulle det stått i stedet for det røde ordet?", fig: storT(t.replace(/\[(.+?)\]/, "{rod:$1}"), 24), svar: s, feil: [f, r.av(["elefant", "sokkeskuff", "snømann"])], hint: "Les setningen med hvert av ordene.", losning: los };
  }
});

// Setninger satt sammen av når, hvem, hva og hvor
const HV2 = {
  naar: deler("I går|På mandag|I natt|Før frokost|Klokka tre|I sommer|På julaften|Etter skolen|I helga|Tidlig i morges"),
  hvem: deler("bestefar|trollet|naboen|Amina|læreren|postbudet|Jonas|tante Rosa|rektor|bjørnen|lillesøster|Omar"),
  hva: [["bakte", "boller"], ["spiste", "tre vafler"], ["fant", "en gammel sko"], ["mistet", "en rosa vott"], ["malte", "et stort bilde"], ["så", "en elg"], ["bygde", "et tårn"], ["sang", "en lang sang"], ["kjøpte", "ti ballonger"], ["tegnet", "en drage"], ["gjemte", "en skatt"], ["spiste", "en hel kake"]],
  hvor: deler("på kjøkkenet|i skogen|på stranda|i garasjen|på bussen|på biblioteket|under bordet|på loftet|i badekaret|på taket")
};
const SPSV2 = linjer(`Hvem|Hvem spiste opp kaka?|Det var ikke meg!
Hvem|Hvem er det på bildet?|Det er tanta mi.
Hva|Hva heter hunden din?|Den heter Bolle.
Hva|Hva har du på brødskiva?|Ost og paprika.
Hvor|Hvor er katten?|Oppe i treet.
Hvor|Hvor bor du?|I et gult hus ved elva.
Når|Når legger du deg?|Klokka åtte.
Når|Når har du bursdag?|I desember.
Hvorfor|Hvorfor er du våt?|Fordi det regner.
Hvorfor|Hvorfor ler dere?|Fordi hunden har lue på.
Hvordan|Hvordan kommer du til skolen?|Jeg går.
Hvordan|Hvordan smaker sitron?|Veldig surt!
Hvor mange|Hvor mange søsken har du?|Tre. To brødre og en søster.
Hvor gammel|Hvor gammel er du?|Snart åtte år.
Hvem|Hvem skal du leke med?|Med Emil og Noor.
Når|Når kommer bussen?|Om fem minutter.
Hvorfor|Hvorfor er isen borte?|Fordi den smeltet.
Hvor|Hvor la du nøkkelen?|Under dørmatta.`);
ferdighet({
  id: "l2-hvem", fag: "lesing", trinn: 2, kap: "Les og forstå", navn: "Hvem, hva, hvor, når?", ikon: "❔", om: "Spørreordet forteller hva slags svar du skal lete etter.",
  forklar: () => [
    { t: "Et spørsmål begynner ofte med et **spørreord**. Det er en ledetråd!", f: F.brikker(["Hvem", "Hva"], { s: 24 }) + F.brikker(["Hvor", "Når"], { s: 24, farger: ["gronn", "oransje"] }) },
    { t: "**Hvem** spør etter en person eller et dyr. **Hva** spør etter en ting eller noe som skjer.", f: kort([["👵", [["hvem?", "rod"]]], ["🥯", [["hva?", "bla"]]]]) },
    { t: "**Hvor** spør etter et sted. **Når** spør etter en tid.", f: kort([["🏖️", [["hvor?", "gronn"]]], ["⏰", [["når?", "oransje"]]]]) },
    { t: "Se på setningen: **I går bakte bestefar boller på kjøkkenet.** Alle svarene er der!", f: F.svg(330, 100, [["I går", "når?", 0, 0, "oransje"], ["bestefar", "hvem?", 165, 0, "rod"], ["boller", "hva?", 0, 48, "bla"], ["på kjøkkenet", "hvor?", 165, 48, "gronn"]].map(([a, b, x, y, f], i) => A.inn(F.tx(x + 8, y + 22, a, { s: 20, a: "start" }) + F.tx(x + 8, y + 40, b, { s: 16, a: "start", f }), .2 + i * .5)).join("")) },
    { t: "**Hvorfor** spør etter en grunn. Da begynner svaret ofte med **fordi**.", f: snakk([["🧒", "Hvorfor er du våt?"], ["🐶", "Fordi jeg badet!"]]) }
  ],
  oppgave(n, r) {
    const naar = r.av(HV2.naar), hvem = r.av(HV2.hvem), [v, hva] = r.av(HV2.hva), hvor = r.av(HV2.hvor), foran = r.sjanse(.6), setning = foran ? `${naar} ${v} ${hvem} ${hva} ${hvor}.` : `${stor1(hvem)} ${v} ${hva} ${hvor} ${naar[0].toLowerCase() + naar.slice(1)}.`, D = { hvem: stor1(hvem), hva: stor1(hva), hvor: stor1(hvor), når: naar };
    const Q = { hvem: `Hvem ${v} ${hva}?`, hva: `Hva ${v} ${hvem}?`, hvor: "Hvor skjedde det?", når: "Når skjedde det?" }, t = r.av([[0, 0, 0, 1], [0, 0, 1, 2], [0, 1, 2, 3], [1, 2, 3], [1, 2, 3]][n - 1]);
    if (t === 0) { const k = r.av(["hvem", "hva", "hvor", "når"]); return { type: "valg", sp: `${setning}\n**${Q[k]}**`, svar: D[k], feil: Object.keys(D).filter(q => q !== k).map(q => D[q]), hint: { hvem: "Hvem: Let etter en person eller et dyr.", hva: "Hva: Let etter en ting.", hvor: "Hvor: Let etter et sted.", når: "Når: Let etter en tid." }[k], losning: `**${stor1(k)}** spør etter ${{ hvem: "en person eller et dyr", hva: "en ting", hvor: "et sted", når: "en tid" }[k]}. Svaret er: **${D[k]}**.` }; }
    if (t === 2) return { type: "par", sp: `${setning}\nFinn riktig svar til hvert spørreord.`, par: [["Hvem?", D.hvem], ["Hva?", D.hva], ["Hvor?", D.hvor], ["Når?", D.når]], hint: "Begynn med hvem. Det er en person eller et dyr.", losning: `Hvem: ${D.hvem}\nHva: ${D.hva}\nHvor: ${D.hvor}\nNår: ${D.når}` };
    const [q, sp, sv] = r.av(SPSV2);
    if (t === 1) return { type: "valg", sp: `Svaret er: «${sv}»\nHvilket spørsmål passer?`, svar: sp, feil: andre(r, SPSV2, n < 4 ? 2 : 3, x => x[0] === q || (/^Hvor/.test(q) && /^Hvor/.test(x[0])) || (/Hvem|Hva$/.test(q) && /Hvem|Hva$/.test(x[0]))).map(x => x[1]), hint: "Er svaret en person, et sted, en tid eller en grunn?", losning: `**${sp}** – ${sv}` };
    const p = []; r.bland(SPSV2).forEach(x => { if (p.length < (n > 4 ? 5 : 4) && !p.some(y => y[0] === x[0])) p.push(x); }); return { type: "par", sp: "Hvilket svar passer til hvilket spørsmål?", par: p.map(x => [x[1], x[2]]), hint: "Se på spørreordet først.", losning: p.map(x => `**${x[1]}** ${x[2]}`).join("\n") };
  }
});

const REK2 = linjer(`🧦|Kari finner en skitten sokk.|Hun legger den i vaskemaskinen.|Hun henger den til tørk.|Hun tar på den rene sokken.
⛄|Sara ruller en stor snøball.|Hun setter en mindre ball oppå.|Så lager hun ansikt på den øverste ballen.|Til slutt får snømannen lue på hodet.
🥞|Vi blander mel, melk og egg.|Vi heller røra i steikepanna.|Vi snur pannekaka.|Vi spiser den med syltetøy.
🥚|Høna legger et egg.|Hun ligger på egget i tre uker.|Det kommer en sprekk i skallet.|En liten kylling titter ut.
🎁|Oliver får en stor pakke.|Han river av papiret.|Han åpner esken.|Han leker med det som var inni.
🚿|Maja tar av seg klærne.|Hun går inn i dusjen.|Hun tørker seg med et håndkle.|Hun tar på seg pysjen.
✉️|Farfar skriver et brev.|Han legger det i en konvolutt.|Han skriver adressen utenpå.|Han putter konvolutten i postkassen.
🍝|Mamma setter vann på komfyren.|Vannet koker.|Hun heller i spagettien.|Vi spiser spagetti med saus.
🚌|Vi venter på bussen.|Bussen stopper, og døra går opp.|Vi går om bord og finner et sete.|Bussen kjører av sted med oss.
💇|Håret til Emil er veldig langt.|Emil setter seg i stolen hos frisøren.|Frisøren klipper og klipper.|Emil ser seg i speilet. Hvem er det?
📚|Zara låner ei bok på biblioteket.|Hun leser hele boka.|Hun går tilbake med den.|Biblioteket setter boka på plass i hylla.
✈️|Flyet kjører fort på rullebanen.|Flyet letter.|Vi flyr høyt over skyene.|Flyet lander.
🎈|Theo finner en slapp ballong.|Han blåser litt luft i den.|Ballongen er større enn hodet hans.|Pang! Nå er det bare en gummibit igjen.
🍕|Vi ringer og bestiller en pizza.|Vi venter i en halv time.|Det ringer på døra.|Vi åpner esken. Den er tom! Hvem har spist?
🎨|Jon finner fram maling og papir.|Han maler et bilde av en båt.|Han lar bildet tørke.|Han henger det på veggen.
⛺|Vi pakker sekken hjemme.|Vi går langt inn i skogen.|Vi setter opp teltet.|Vi sover hele natta i teltet.|Vi pakker sammen og går hjem igjen.
🎣|Mormor kaster ut snøret.|En fisk biter på kroken.|Mormor drar fisken opp i båten.|Fisken ligger i steikepanna.
🐶|Hunden vil ut og piper ved døra.|Lin tar på båndet.|De går en lang tur.|Hunden sovner på matta hjemme.
🏴‍☠️|Piratene finner et gammelt kart.|De seiler til øya på kartet.|De graver der det er et kryss.|De åpner kista. Den er full av sokker!
🌻|Noor lager et hull i jorda.|Hun legger et frø i hullet.|En grønn spire stikker opp.|Blomsten er høyere enn Noor.
🦋|En larve spiser og spiser.|Larven lager en puppe rundt seg.|Puppa sprekker.|En sommerfugl flyr ut.
🥛|Glasset står helt på kanten av bordet.|Katten dytter borti det.|Glasset faller i gulvet og knuser.|Far henter kosten og feier.
🦷|Tanna til Per blir løs.|Per vrikker på den hele dagen.|Tanna faller ut.|Per legger den i et glass vann ved senga.`);
ferdighet({
  id: "l2-rekkefolge", fag: "lesing", trinn: 2, kap: "Les og forstå", navn: "Hva kommer først?", ikon: "🔢", om: "Setningene har stokket seg. Sett dem i riktig rekkefølge.",
  forklar: () => [
    { t: "En fortelling har en **rekkefølge**: Først skjer det ene, så det neste.", f: kort([["🥚"], "→", ["🐣"], "→", ["🐔"]]) },
    { t: "Spør deg selv: Hva **må** ha skjedd før det andre? Du kan ikke tørke deg før du har dusjet!", f: snakk([["🧒", "Først tørker jeg meg!"], ["🚿", "Nei! Du er jo ikke våt!"]]) },
    { t: "Let etter små **tidsord**: først, så, etterpå, til slutt.", f: F.brikker(["først", "så", "til slutt"], { s: 22 }) },
    { t: "Triks: Finn den **første** og den **siste** setningen. Da er resten lett.", f: F.brikker(["1", "?", "?", "4"], { s: 30, farger: ["gronn", "graa", "graa", "gronn"] }) }
  ],
  faa: 15,
  oppgave(n, r) {
    const [e, ...l] = r.av(vindu(REK2, n, .6)), hint = "Finn det som må skje aller først.", losning = l.map((x, i) => `${i + 1}. ${x}`).join("\n");
    if (r.sjanse(n < 3 ? .4 : .2)) { const f = r.sjanse(.5); return { type: "valg", sp: f ? "Hva skjer **først**?" : "Hva skjer **til slutt**?", fig: em(e), svar: f ? l[0] : l[l.length - 1], feil: f ? l.slice(1, 4) : l.slice(0, 3), hint, losning }; }
    if (r.sjanse(.25)) { const i = r.hel(0, l.length - 2); return { type: "valg", sp: "Hva skjer **rett etter** dette?", fig: em(e) + storT(l[i], 22), svar: l[i + 1], feil: l.filter((_, j) => j !== i && j !== i + 1).slice(0, 3), hint: "Lag en film i hodet. Hva er neste bilde?", losning }; }
    return { type: "rekke", sp: "Sett setningene i riktig rekkefølge.", fig: em(e), svar: l, hint, losning };
  }
});

const FORT2 = [
  { t: "Bollen som rullet", e: "🥯", x: "Bestemor bakte boller. En av dem trillet ned på gulvet. Den rullet ut av døra og nedover bakken.\n\nKatten løp etter bollen. Nabohunden løp etter katten. Postbudet løp etter hunden.\n\nNederst i bakken sto Amina. Hun bøyde seg ned og tok opp bollen. «Takk for maten!» sa hun og tok en stor bit.", sp: [V("Hvor rullet bollen?", "Nedover bakken", "Opp på taket|Under senga", "Det står: «Den rullet ut av døra og nedover bakken.»"), RK("Hvem kom først? Sett dem i rekkefølge.", "Bollen|Katten|Nabohunden|Postbudet", "Katten løp etter bollen, hunden etter katten og postbudet etter hunden.", "Les det midterste avsnittet sakte."), V("Hvem spiste av bollen?", "Amina", "Katten|Postbudet", "Amina tok opp bollen og tok en stor bit."), JN("Løp postbudet foran hunden?", false, "Nei. Postbudet løp **etter** hunden.")] },
  { t: "Monsteret i skapet", e: "👹", x: "Hver kveld hørte Jonas en lyd fra skapet. Skrap, skrap.\n\nEn kveld var han modig og åpnet døra. Der satt et lite, blått monster og skalv. «Er du redd?» spurte Jonas.\n\n«Ja», sa monsteret. «Det ligger en gutt under dyna der borte. Jeg hører ham puste hver natt!»\n\nJonas lo. Så fikk monsteret låne nattlampa hans.", sp: [V("Hvor satt monsteret?", "I skapet", "Under senga|I kjelleren", "Lyden kom fra skapet, og der satt det."), V("Hvordan så monsteret ut?", "Lite og blått", "Stort og grønt|Lite og rødt", "Det står: «Der satt et lite, blått monster og skalv.»"), V("Hvem var monsteret redd for?", "Jonas", "En hund|Et annet monster", "Gutten under dyna er Jonas selv!", "Hvem er gutten som ligger under dyna?"), V("Hvorfor fikk monsteret låne nattlampa?", "Så det ble mindre redd", "Så det kunne lese en bok|Fordi lampa var ødelagt", "Det står ikke rett ut. Men lys hjelper når man er redd i mørket.", "Hvorfor bruker noen nattlampe?")] },
  { t: "Den store fangsten", e: "🎣", x: "Leo og mormor satt i båten. De hadde ventet i to timer. Leo hadde spist opp all nista. «Fisk finnes ikke», sa han.\n\nDa rykket det i snøret! Leo dro og dro. Opp av vannet kom en gammel støvel.\n\nMormor lo så båten gynget. «I dag blir det støvelsuppe til middag!»", sp: [V("Hvem var Leo sammen med?", "Mormor", "Bestefar|En venn", "Det står: «Leo og mormor satt i båten.»"), V("Hvor lenge hadde de ventet?", "To timer", "To dager|Ti minutter", "Det står: «De hadde ventet i to timer.»"), V("Hva fikk Leo på kroken?", "En støvel", "En stor fisk|Nista si", "Det står: «Opp av vannet kom en gammel støvel.»"), JN("Skal de virkelig spise støvelen?", false, "Nei. Mormor tuller. Hun lo da hun sa det.", "Hva gjorde mormor mens hun sa det?")] },
  { t: "Hunden som ikke ville bade", e: "🐕", x: "Hunden Bamse hadde rullet seg i noe som luktet fryktelig. «Nå må du bade», sa Ida.\n\nBamse gjemte seg bak sofaen. Men halen stakk fram. Ida lokket med en pølse, og da kom Bamse. Plask!\n\nEtterpå ristet han seg kraftig. Nå var Bamse nesten tørr. Men Ida var gjennomvåt.", sp: [V("Hvorfor måtte Bamse bade?", "Han luktet vondt", "Han var varm|Han likte vann", "Han hadde rullet seg i noe som luktet fryktelig."), V("Hvordan fant Ida ham bak sofaen?", "Halen stakk fram", "Han bjeffet|Han luktet pølse", "Det står: «Men halen stakk fram.»"), V("Hva fikk Bamse til å komme fram?", "En pølse", "En ball|En katt", "Det står: «Ida lokket med en pølse.»"), V("Hvem var våtest til slutt?", "Ida", "Bamse|Sofaen", "Bamse ristet vannet av seg, og det traff Ida.")] },
  { t: "Regn på turdagen", e: "🌧️", x: "Klassen skulle på tur. Men det bøttet ned. «Nå blir det kjedelig», sukket Emma.\n\nLæreren tok med alle ut likevel. De hoppet i dammer og seilte med barkebåter. De fant elleve meitemark og ga dem navn.\n\nDa de kom inn igjen, var alle våte helt inn til underbuksa. «Kan vi bestille regn til neste tur også?» spurte Emma.", sp: [V("Hva betyr «det bøttet ned»?", "Det regnet veldig mye", "Noen mistet en bøtte|Det snødde", "Det er noe vi sier når det regner kraftig, som om noen heller ut ei bøtte.", "Hvordan var været?"), V("Hva ga barna navn til?", "Meitemark", "Båtene|Dammene", "Det står: «De fant elleve meitemark og ga dem navn.»"), JN("Likte Emma turen?", true, "Ja! Hun ville ha regn på neste tur også.", "Hva sier Emma helt til slutt?"), V("Hva trodde Emma før turen?", "At det ble kjedelig", "At det ble gøy|At det ble varmt", "Det står: «Nå blir det kjedelig», sukket Emma.")] },
  { t: "Verdens beste vaffel", e: "🧇", x: "Omar skulle steke vafler. Han leste oppskriften nøye.\n\nDen første vaffelen ble svart. Den andre satte seg fast i jernet. Den tredje falt på gulvet, og der sto hunden klar. Den fjerde ble gyllen og sprø.\n\nOmar la på syltetøy og tok en bit. «Mmm! Verdens beste!»\n\n«Hvorfor lager du ikke den fjerde først?» spurte lillesøster.", sp: [V("Hva var galt med den første vaffelen?", "Den var svart", "Den var for søt|Den falt i gulvet", "Det står: «Den første vaffelen ble svart.»"), V("Hvem spiste nok den tredje vaffelen?", "Hunden", "Lillesøster|Omar", "Den falt på gulvet, og «der sto hunden klar».", "Hvem sto klar på gulvet?"), V("Hvilken vaffel ble god?", "Den fjerde", "Den andre|Den tredje", "Det står: «Den fjerde ble gyllen og sprø.»"), V("Hva har ikke lillesøster forstått?", "At nummer fire ikke kan bli først", "At vafler stekes i et vaffeljern|At hunder liker vafler", "Den fjerde kan aldri være den første. Da hadde den jo ikke vært den fjerde!", "Går det an å lage den fjerde først?")] },
  { t: "Snømannen i fryseren", e: "⛄", x: "Da våren kom, begynte snømannen å smelte. Det likte ikke Sara. Hun tok hodet hans med inn og la det i fryseren. Så glemte hun det.\n\nEn varm dag i juli skulle pappa hente is. Han åpnet fryseren og skrek høyt. To svarte øyne så på ham mellom erteposene!\n\n«Hei, snømann!» ropte Sara. «Nå skal du få se sommeren!»", sp: [V("Hvorfor la Sara hodet i fryseren?", "Så det ikke skulle smelte", "For å skremme pappa i juli|Fordi det var skittent", "Snømannen begynte å smelte, og det likte ikke Sara."), V("Når åpnet pappa fryseren?", "I juli", "Om våren|I desember", "Det står: «En varm dag i juli skulle pappa hente is.»"), V("Hvorfor skrek pappa?", "Han ble skremt av øynene", "Han frøs på hendene|Det var ikke mer is", "To svarte øyne så på ham fra fryseren."), RK("Sett det i rekkefølge.", "Snømannen begynner å smelte|Sara legger hodet i fryseren|Sara glemmer det|Pappa får sjokk", "Først kom våren. Til slutt fant pappa hodet i juli.")] },
  { t: "Månen på ferie", e: "🌙", x: "En kveld var månen borte. På himmelen hang en lapp: «Jeg er på ferie. Kommer tilbake på fredag. Hilsen månen.»\n\nNatta ble veldig mørk. Ugla krasjet i et tre. Tyvene fant ikke lommene sine.\n\nSå gikk alle i byen ut med lommelykter og lyste mot himmelen. Månen så det helt fra stranda. Den ble så glad at den kom hjem på torsdag.", sp: [V("Hvor var månen?", "På ferie", "Bak et tre|I senga", "Det sto på lappen: «Jeg er på ferie.»"), V("Hvilken dag kom månen hjem?", "Torsdag", "Fredag|Lørdag", "Lappen sa fredag, men månen kom hjem allerede på torsdag.", "Les den aller siste setningen."), V("Hva gjorde folk i byen?", "De lyste med lommelykter", "De sov|De skrev en lapp", "Det står: «Så gikk alle i byen ut med lommelykter.»"), JN("Kan dette ha skjedd på ordentlig?", false, "Nei. Månen kan ikke reise på ferie eller skrive lapper. Dette er en fantasifortelling.", "Kan månen skrive?")] },
  { t: "Lappen i boka", e: "📖", x: "Ella lånte ei bok på biblioteket. Den handlet om en drage som elsket pannekaker. Ella leste den tre ganger.\n\nDa hun skulle levere boka, fant hun en lapp på siste side: «Hei, du som leser! Likte du også dragen? Hilsen Ibrahim i 2B.»\n\nElla gikk i 2A. Hun smilte og skrev et svar. Neste dag hadde hun en ny venn.", sp: [V("Hva likte dragen i boka?", "Pannekaker", "Bøker|Barn", "Det står: «en drage som elsket pannekaker»."), V("Hvor fant Ella lappen?", "På siste side", "På gulvet|I sekken", "Det står: «... fant hun en lapp på siste side.»"), V("Hvem er den nye vennen?", "Ibrahim", "Dragen|Læreren", "Ibrahim skrev lappen, og Ella svarte.", "Hvem skrev lappen?"), JN("Gikk Ella og Ibrahim i samme klasse?", false, "Nei. Ella gikk i 2A, og Ibrahim gikk i 2B.")] },
  { t: "Den ensomme postkassen", e: "📮", x: "Ved enden av veien sto en gammel, rød postkasse. Ingen sendte brev lenger. Postkassen var ensom.\n\nEn dag fløy en liten fugl inn i den. Den bygde rede av gamle konvolutter. Snart lå det tre egg i postkassen.\n\nNoen uker senere gikk en dame forbi. «Pip, pip, pip!» sa postkassen. Nå er den aldri ensom mer.", sp: [V("Hvorfor var postkassen ensom?", "Ingen sendte brev", "Den var redd for fugler|Den var ny", "Det står: «Ingen sendte brev lenger.»"), V("Hva bygde fuglen rede av?", "Gamle konvolutter", "Kvister og gress|Hår fra en hund", "Det står: «Den bygde rede av gamle konvolutter.»"), V("Hvem sa egentlig pip, pip, pip?", "Fugleungene", "Postkassen|Damen", "Det var tre egg. Etter noen uker var det tre unger som pep.", "Hva var det inne i postkassen?"), V("Hvor mange egg lå det der?", "Tre", "To|Fem", "Det står: «Snart lå det tre egg i postkassen.»")] },
  { t: "Tanta med alle hattene", e: "👒", x: "Tante Rosa har tjuetre hatter. Hun har én til regn og én til sol. Når hun er glad, tar hun på den gule. Når hun er sint, tar hun på den svarte. Katten hennes ligger ofte i den blå.\n\nI dag kom hun på besøk uten hatt. «Er du syk?» spurte Theo.\n\n«Nei da», sa tante Rosa. «Men katten våknet ikke. Og i dag ville jeg ha den blå.»", sp: [{ type: "tall", sp: "Hvor mange hatter har tante Rosa? Skriv tallet.", svar: 23, hint: "Det står i den første setningen.", losning: "Det står: «Tante Rosa har **tjuetre** hatter.» Det er 23." }, V("Når bruker hun den gule hatten?", "Når hun er glad", "Når det regner|Når hun er sint", "Det står: «Når hun er glad, tar hun på den gule.»"), V("Hvorfor kom hun uten hatt?", "Katten sov i den hun ville ha", "Den blå hatten var blitt borte|Hun var syk", "Katten lå i den blå hatten og våknet ikke.", "Hvem ligger ofte i den blå hatten?")] },
  { t: "Den hemmelige hytta", e: "🛖", x: "Bak skolen er det en liten skog. Der har Mikkel, Aisha og Per bygd ei hytte av greiner.\n\nFor å komme inn må du kunne det hemmelige ordet. Det er nytt hver dag. På mandag var det «vaffel». På tirsdag var det «potet».\n\nPå onsdag kom rektor på besøk. «Potet!» sa hun. «Feil!» ropte barna. «Det var i går!»", sp: [V("Hva er hytta laget av?", "Greiner", "Stein|Papp", "Det står: «ei hytte av greiner»."), V("Hva var ordet på mandag?", "Vaffel", "Potet|Skog", "Det står: «På mandag var det «vaffel».»"), V("Hvorfor slapp ikke rektor inn?", "Hun sa ordet fra dagen før", "Hun var for stor|Hun hadde glemt nøkkelen", "Hun kom på onsdag, men sa ordet fra tirsdag.", "Når var ordet «potet»? Hvilken dag kom rektor?"), V("Hvor mange barn har bygd hytta?", "Tre", "To|Fire", "Mikkel, Aisha og Per er tre barn.")] },
{ t: "Sokken som ble borte", e: "🧦", x: "Aksel hadde bare én stripete sokk. Den andre var borte.\n\nHan lette under senga. Der fant han en byggekloss og en tørr appelsin. Han lette i skapet. Der fant han en lue.\n\nTil slutt så han på føttene sine. Der satt den stripete sokken. Begge sokkene var på samme fot!", sp: [V("Hva lette Aksel etter?", "En sokk", "En lue|En appelsin", "Det står: «Aksel hadde bare én stripete sokk. Den andre var borte.»"), V("Hva fant han under senga?", "En byggekloss og en appelsin", "En lue|Sokken", "Det står i det midterste avsnittet."), V("Hvor var sokken?", "På foten hans", "I skapet|I vasken", "Han hadde tatt begge sokkene på samme fot."), JN("Hadde noen tatt sokken?", false, "Nei. Aksel hadde den på seg hele tida!", "Hvor var sokken hele tida?")] },
  { t: "Fuglen på balkongen", e: "🐦", x: "En morgen satt det en liten fugl på balkongen til Hawa. Den prøvde å fly, men falt ned igjen.\n\nHawa ville løfte den opp. «Vent», sa pappa. «La oss se litt først.»\n\nDe satt helt stille bak vinduet. Da kom fuglemammaen med en mark i nebbet. Etter en stund flakset den lille fuglen av gårde. Den hadde bare øvd!", sp: [V("Hvor satt fuglen?", "På balkongen", "I et tre|På taket", "Det står: «... satt det en liten fugl på balkongen til Hawa.»"), V("Hva sa pappa at de skulle gjøre?", "Vente og se", "Løfte den opp|Ringe til noen", "Han sa: «La oss se litt først.»"), V("Hva hadde mammaen i nebbet?", "En mark", "En kvist|Et brød", "Det står: «Da kom fuglemammaen med en mark i nebbet.»"), V("Hva holdt den lille fuglen på med?", "Å øve på å fly", "Å lete etter mark|Å bygge rede", "Den siste setningen sier: «Den hadde bare øvd!»", "Les den siste setningen.")] },
  { t: "To senger", e: "🛏️", x: "Lea har to senger. Den ene er hos mamma, og den andre er hos pappa. Hos mamma er dyna gul. Hos pappa er den blå.\n\nKosekaninen Pus blir alltid med. Men en søndag lå Pus igjen på feil sted.\n\nPappa ringte til mamma. En time senere sto hun på trappa med Pus under armen. «Han ville også til den blå dyna», sa hun.", sp: [V("Hvilken farge har dyna hos pappa?", "Blå", "Gul|Rød", "Det står: «Hos pappa er den blå.»"), V("Hvem er Pus?", "En kosekanin", "En katt|En bror", "Det står: «Kosekaninen Pus blir alltid med.»"), V("Hva skjedde en søndag?", "Pus ble glemt", "Senga knakk|Lea ble syk", "Det står at Pus lå igjen på feil sted."), V("Hvor var Lea da mamma kom med Pus?", "Hos pappa", "Hos mamma|På skolen", "Pappa ringte, og mamma sa at Pus ville til den blå dyna. Den er hos pappa.", "Hvor er den blå dyna?")] },
  { t: "Verdens tregeste løp", e: "🐌", x: "En dag skulle alle sneglene i hagen løpe om kapp. Målet var et salatblad.\n\nDa løpet startet, skjedde det ingenting. Etter en time hadde de kommet forbi en liten stein.\n\nTil kvelden var de nesten framme. Men da hadde kaninen spist opp salaten.\n\n«Samme tid i morgen?» spurte den minste sneglen.", sp: [V("Hva var målet?", "Et salatblad", "En stein|Et tre", "Det står: «Målet var et salatblad.»"), V("Hvor langt kom de på en time?", "Forbi en liten stein", "Nesten helt til salaten|Rundt hele hagen", "Det står: «Etter en time hadde de kommet forbi en liten stein.»"), V("Hvem spiste salaten?", "Kaninen", "Den minste sneglen|En fugl", "Det står: «Men da hadde kaninen spist opp salaten.»"), V("Hva ville den minste sneglen?", "Prøve igjen i morgen", "Spise salat med kaninen|Gi opp", "Den spurte: «Samme tid i morgen?»", "Hva betyr «samme tid i morgen»?")] },
  { t: "Roboten Bolt", e: "🤖", x: "Yusuf bygde en robot av pappesker. Han kalte den Bolt. «Rydd rommet!» sa Yusuf. Bolt sto stille.\n\n«Han trenger kanskje strøm», sa storesøster Mina. Hun krøp inn i eskene. Nå begynte Bolt å gå!\n\nBolt ryddet én bil og én bok. Så satte han seg i senga og spiste kjeks. «Denne roboten er ødelagt», sa Yusuf.", sp: [V("Hva var Bolt laget av?", "Pappesker", "Jern|Tre", "Det står: «Yusuf bygde en robot av pappesker.»"), V("Hvorfor begynte Bolt å gå?", "Mina var inni", "Han fikk strøm|Yusuf dyttet ham", "Mina krøp inn i eskene.", "Hvem krøp inn i eskene?"), V("Hva gjorde Bolt til slutt?", "Spiste kjeks", "Ryddet hele rommet|Sov", "Det står: «Så satte han seg i senga og spiste kjeks.»"), V("Hvem spiste egentlig kjeksen?", "Mina", "Yusuf|En ekte robot", "Det var jo Mina som var inni Bolt!", "Hvem er inni roboten?")] },
  { t: "Kaka uten sukker", e: "🎂", x: "Pappa hadde bursdag. Sofie og bestemor bakte kake i all hemmelighet. De hadde i egg, mel og melk.\n\nPappa blåste ut lysene og tok en stor bit. Ansiktet hans ble helt rart. «Mmm», sa han tappert.\n\nSofie smakte også. Æsj! På kjøkkenbenken sto sukkeret. Posen var ikke åpnet. «Vi hadde i salt!» ropte bestemor.", sp: [V("Hvem hadde bursdag?", "Pappa", "Bestemor|Sofie", "Det står: «Pappa hadde bursdag.»"), V("Hvorfor ble ansiktet hans rart?", "Kaka smakte vondt", "Han ble overrasket|Kaka var varm", "Det var salt i kaka, ikke sukker.", "Hva var galt med kaka?"), V("Hvorfor sa pappa «mmm» likevel?", "Han ville være snill", "Han syntes det var godt|Han sov", "Sofie og bestemor hadde strevd med kaka. Pappa ville ikke såre dem.", "Hvordan tror du Sofie ville hatt det hvis han sa æsj?"), V("Hvordan fant de ut hva som var galt?", "Sukkerposen var ikke åpnet", "Pappa sa det|Det sto i oppskriften", "Det står: «Posen var ikke åpnet.»")] },
  { t: "Det modige hoppet", e: "🏊", x: "Alle i gruppa til Nikolai hadde hoppet fra kanten. Bare Nikolai sto igjen. Vannet så så dypt ut.\n\n«Du kan holde meg i hånda», sa Farida. «Jeg var også redd først.»\n\nNikolai tok hånda hennes. En, to, tre ... Plask! Da han kom opp igjen, smilte han fra øre til øre. «En gang til!» ropte han.", sp: [V("Hvorfor hoppet ikke Nikolai først?", "Han var redd", "Han var sulten|Han hadde ikke badebukse", "Han syntes vannet så dypt ut, og Farida sier at **hun også** var redd."), V("Hvordan hjalp Farida ham?", "Hun holdt ham i hånda", "Hun dyttet ham ut i vannet|Hun lo av ham", "Det står: «Nikolai tok hånda hennes.»"), V("Hva betyr det å smile fra øre til øre?", "Å smile veldig stort", "Å ha vondt i ørene|Å smile bittelitt", "Det er noe vi sier når noen smiler så bredt at det nesten når ørene."), V("Hvordan hadde Nikolai det til slutt?", "Glad og stolt", "Sint|Lei seg", "Han smilte og ropte «En gang til!»")] },
  { t: "Nissen i postkassen", e: "🎅", x: "Tidlig i desember fikk Maja et brev. Det var skrevet med bittesmå bokstaver: «Hei! Jeg bor i postkassen din. Det er kaldt her. Har du en vott? Hilsen Nisse Knøtt.»\n\nMaja la en rød vott i postkassen. Neste dag var votten borte. I stedet lå det en liten kongle med sløyfe på.\n\n«Rart», sa mamma og smilte lurt. Hun hadde lim på fingrene.", sp: [V("Hva ville nissen ha?", "En vott", "Grøt|En kongle", "Det står i brevet: «Har du en vott?»"), V("Hva fikk Maja tilbake?", "En kongle med sløyfe", "To votter|Et nytt brev", "Det står: «I stedet lå det en liten kongle med sløyfe på.»"), V("Hvem tror du har laget kongla?", "Mamma", "Postbudet|Maja", "Mamma smilte lurt og hadde lim på fingrene. Det er et spor!", "Hvem hadde lim på fingrene?"), V("Hvordan så skriften ut?", "Bitteliten", "Kjempestor|Rød", "Det står: «Det var skrevet med bittesmå bokstaver.»")] },
  { t: "Elgen på skolen", e: "🏫", x: "Midt i mattetimen så Tiril ut av vinduet. «Det står en elg i sandkassa!» sa hun.\n\n«Følg med, Tiril», sa læreren. «Det er riktig!» ropte hele klassen. Læreren snudde seg. Elgen spiste av busken og så rett på ham.\n\nAlle måtte vente inne til elgen hadde gått sin vei. Det tok et helt friminutt. Neste dag tegnet hele klassen elg.", sp: [V("Hvor sto elgen?", "I sandkassa", "I klasserommet|På veien", "Tiril sa: «Det står en elg i sandkassa!»"), V("Trodde læreren på Tiril med en gang?", "Nei, han ba henne følge med", "Ja, han løp ut|Ja, han ringte politiet", "Han sa: «Følg med, Tiril.»"), V("Hvorfor måtte alle vente inne?", "Det er farlig å gå nær en elg", "Det regnet|De hadde ikke spist", "Det står ikke rett ut. Men en elg er stor og kan sparke. Da er det lurt å holde avstand.", "Hva kan skje hvis man går nær et stort, vilt dyr?"), RK("Sett det i rekkefølge.", "Tiril ser ut av vinduet|Læreren snur seg|Elgen går sin vei|Klassen tegner elg", "Først så Tiril elgen. Tegningene laget de dagen etter.")] },
  { t: "Frøet som ingen trodde på", e: "🌻", x: "Hver elev fikk et frø. De sådde dem i hver sin kopp. Etter en uke hadde alle fått en grønn spire. Alle unntatt Kasper.\n\n«Frøet ditt er dødt», sa noen. Men Kasper vannet det hver dag likevel.\n\nI tredje uke kom det en liten spire. Da sommeren kom, plantet de alle blomstene ute. Solsikken til Kasper ble høyere enn læreren.", sp: [V("Hva fikk hver elev?", "Et frø", "En blomst|En bok", "Det står: «Hver elev fikk et frø.»"), V("Hva gjorde Kasper da ingenting skjedde?", "Han vannet videre", "Han kastet koppen|Han fikk et nytt frø", "Det står: «Men Kasper vannet det hver dag likevel.»"), V("Når kom spiren til Kasper?", "I tredje uke", "Etter en dag|Etter en uke", "Det står: «I tredje uke kom det en liten spire.»"), V("Hva kan vi lære av fortellingen?", "Det lønner seg å ikke gi opp", "Alle frø vokser like fort|Frø trenger ikke vann", "Kasper ga ikke opp, og blomsten hans ble kjempehøy.", "Hva gjorde Kasper som var lurt?")] }
].sort((a, b) => a.x.length - b.x.length);
ferdighet({
  id: "l2-fortelling", fag: "lesing", trinn: 2, kap: "Les og forstå", navn: "Les en fortelling", ikon: "📖", om: "Les en hel fortelling, og svar på spørsmål om den.", faa: 12, antall: 8,
  forklar: () => [
    { t: "Nå er du klar for litt lengre fortellinger! De er delt i **avsnitt**. Et avsnitt er noen setninger som hører sammen.", f: side(["Jonas hørte en lyd.", "Skrap, skrap.", "", "En kveld åpnet han døra."], { tittel: "Monsteret i skapet" }) },
    { t: "Først: Se på **overskriften** og bildet. Hva tror du den handler om?", f: snakk([["🧒", "Et monster! Skummelt?"]]) },
    { t: "Så leser du **hele** fortellingen. Ikke tenk på spørsmålene ennå. Bare kos deg!", f: em("🛋️") },
    { t: "Til slutt leser du spørsmålet, og går **tilbake** til teksten. Let etter stedet der svaret står.", f: side(["Han åpnet døra.", ["Der satt et lite, blått monster."], "«Er du redd?» spurte Jonas."], { d: 1 }) },
    { t: "Noen svar står **mellom linjene**. Monsteret er redd for en gutt under dyna. Hvem er gutten? Det er jo Jonas!", f: snakk([["👹", "Det er en gutt der!"], ["🧒", "Det er jo meg!"]]) }
  ],
  oppgave: (n, r) => lesT(FORT2, n, r, 4, .5)
});

const liten1 = s => s[0].toLowerCase() + s.slice(1);
/* ---------- Faktatekster ---------- */
const FL = (sp, riktige, feil, losning, hint = HT) => ({ type: "flervalg", sp, riktige: deler(riktige), feil: deler(feil), losning, hint });
const TA = (sp, svar, losning, hint = HT) => ({ type: "tall", sp, svar, losning, hint });
const FAKTA2 = [
  { t: "Beveren", e: "🦫", x: "Beveren feller trær med tennene sine. Tennene er oransje og vokser hele livet.\n\nAv greiner og jord bygger den en demning i elva. Der blir vannet dypt. Så bygger den ei hytte. Døra er under vann, så reven ikke kommer inn.", sp: [V("Hva feller beveren trær med?", "Tennene", "Halen|En øks", "Det står: «Beveren feller trær med tennene sine.»"), V("Hvilken farge har tennene?", "Oransje", "Hvite|Svarte", "Det står: «Tennene er oransje og vokser hele livet.»"), V("Hvorfor er døra under vann?", "Så reven ikke kommer inn", "Så det blir varmt|Så fisken kan komme på besøk", "Det står: «Døra er under vann, så reven ikke kommer inn.»"), V("Hvor blir vannet dypt?", "Ved demningen", "Inni hytta|Oppe på land", "Beveren bygger en demning i elva. «Der blir vannet dypt.»")] },
  { t: "Flaggermusen", e: "🦇", x: "Flaggermusen er ingen fugl. Den har pels, og ungene drikker melk av moren.\n\nFlaggermusen jakter på insekter når det er mørkt. Da roper den så lyst at vi ikke hører det. Lyden treffer insektet og kommer tilbake til ørene. Slik vet den hvor maten er. Om dagen henger den opp ned og sover.", sp: [JN("Er flaggermusen en fugl?", false, "Nei. Det står: «Flaggermusen er ingen fugl.»"), V("Hvordan finner den maten i mørket?", "Med lyd", "Med lommelykt|Med nesa", "Den roper, og lyden kommer tilbake fra insektet."), V("Hva spiser den?", "Insekter", "Gress|Ost", "Det står: «Flaggermusen jakter på insekter.»"), V("Hvordan sover den?", "Opp ned", "På magen|I vann", "Det står: «Om dagen henger den opp ned og sover.»")] },
  { t: "Åtte armer og tre hjerter", e: "🐙", x: "En blekksprut kan ha åtte armer. På armene sitter det sugekopper. Med dem holder den fast i mat og steiner.\n\nBlekkspruten har tre hjerter, og blodet er blått! Blir den redd, spruter den ut mørkt blekk. Da ser ikke fienden noe, og blekkspruten kan svømme bort.", sp: [TA("Hvor mange hjerter har blekkspruten?", 3, "Det står: «Blekkspruten har **tre** hjerter.»"), V("Hva sitter på armene?", "Sugekopper", "Hender|Pels", "Det står: «På armene sitter det sugekopper.»"), V("Hvorfor spruter den ut blekk?", "For å slippe unna", "For å skrive brev|For å vaske seg", "Når den er redd, spruter den blekk, så fienden ikke ser noe."), V("Hvilken farge har blodet?", "Blått", "Rødt|Grønt", "Det står: «... og blodet er blått!»")] },
  { t: "Hjertet ditt", e: "❤️", x: "Knytt hånda di. Omtrent så stort er hjertet ditt.\n\nHjertet er en muskel som pumper blod rundt i kroppen. Det jobber hele tida, også når du sover. Når du løper, trenger musklene mer blod. Da slår hjertet fortere. Legg hånda på brystet og kjenn!", sp: [V("Hvor stort er hjertet ditt?", "Som en knyttet hånd", "Som en ball|Som en ert", "Det står: «Knytt hånda di. Omtrent så stort er hjertet ditt.»"), V("Hva gjør hjertet?", "Pumper blod", "Tenker|Lager mat", "Hjertet er «en muskel som pumper blod rundt i kroppen»."), JN("Tar hjertet pause når du sover?", false, "Nei. Det jobber hele tida, også når du sover."), V("Når slår hjertet fortere?", "Når du løper", "Når du sover|Når du leser", "Det står: «Når du løper, trenger musklene mer blod. Da slår hjertet fortere.»")] },
  { t: "Meitemarken", e: "🪱", x: "Meitemarken har ingen øyne, ingen ører og ingen bein. Men den kjenner det når noen tramper.\n\nMeitemarken lager ganger i jorda. Da kommer det luft og vann ned til røttene. Den spiser gamle blader og lager god jord av dem. Derfor er bonden glad i meitemark.", sp: [FL("Hva har meitemarken **ikke**?", "Øyne|Ører|Bein", "Mat|Ganger i jorda", "Det står: «Meitemarken har ingen øyne, ingen ører og ingen bein.»"), V("Hva spiser den?", "Gamle blader", "Stein|Fugler", "Det står: «Den spiser gamle blader.»"), V("Hvorfor er bonden glad i den?", "Den gjør jorda god", "Den er pen|Den kan synge", "Den lager ganger og god jord, så plantene vokser bedre.")] },
  { t: "Nordlys", e: "🌌", x: "Noen vinterkvelder danser det grønt lys på himmelen. Det er nordlys.\n\nNordlyset begynner på sola. Den sender ut bittesmå deler som farer gjennom rommet. Når de treffer lufta høyt over oss, begynner lufta å lyse. Det må være mørkt og klart vær for at vi skal se det. I Nord-Norge kan man se nordlys ofte.", sp: [V("Hvilken farge er det på lyset i teksten?", "Grønt", "Brunt|Svart", "Det står: «... danser det grønt lys på himmelen.»"), V("Hvor begynner nordlyset?", "På sola", "På månen|I havet", "Det står: «Nordlyset begynner på sola.»"), FL("Hva må til for at vi skal se nordlys?", "Det må være mørkt|Det må være klart vær", "Det må regne|Det må være sommer", "Det står: «Det må være mørkt og klart vær for at vi skal se det.»"), JN("Kan man se nordlys i Nord-Norge?", true, "Ja, der kan man se det ofte.")] },
  { t: "Sola som ikke går ned", e: "🌞", x: "Helt nord i Norge går ikke sola ned om sommeren. Den skinner midt på natta også! Det heter **midnattsol**.\n\nOm vinteren er det omvendt. Da kommer ikke sola opp på mange uker. Det heter **mørketid**. Når sola endelig kommer tilbake, feirer mange med solboller.", sp: [V("Hva heter det når sola skinner om natta?", "Midnattsol", "Mørketid|Solbolle", "Det står: «Det heter midnattsol.»"), V("Når er det mørketid?", "Om vinteren", "Om sommeren|Om natta", "Det står: «Om vinteren er det omvendt. Da kommer ikke sola opp på mange uker.»"), V("Hva spiser mange når sola kommer tilbake?", "Solboller", "Is|Lutefisk", "Det står: «... feirer mange med solboller.»"), V("Hvor i Norge skjer dette?", "Helt nord", "Helt sør|I alle byer", "Teksten begynner slik: «Helt nord i Norge ...»")] },
  { t: "Reinen", e: "🦌", x: "Reinen lever i fjellet og på vidda. Den har tykk pels, så den tåler mye kulde. Hos reinen har både mor og far gevir.\n\nOm vinteren graver den i snøen med hovene for å finne lav å spise. Mange samer lever av å passe på rein. De følger flokken gjennom året.", sp: [V("Hvorfor tåler reinen kulde?", "Den har tykk pels", "Den har støvler|Den bor inne", "Det står: «Den har tykk pels, så den tåler mye kulde.»"), JN("Er det bare far som har gevir?", false, "Nei. Det står: «Hos reinen har både mor og far gevir.»"), V("Hva spiser reinen om vinteren?", "Lav", "Snø|Fisk", "Den graver i snøen «for å finne lav å spise»."), V("Hva graver den med?", "Hovene", "Geviret|Tennene", "Det står: «... graver den i snøen med hovene.»")] },
  { t: "Fra tre til papir", e: "📄", x: "Arket du skriver på, var en gang et tre.\n\nFørst blir treet hogd og kjørt til fabrikken. Der blir det kuttet i små biter. Bitene kokes til en slags grøt. Så blir grøten presset flat og tørket. Nå er det papir! Gammelt papir kan bli til nytt papir. Derfor samler vi det i en egen dunk.", sp: [V("Hva er papir laget av?", "Trær", "Stein|Melk", "Det står: «Arket du skriver på, var en gang et tre.»"), RK("Hvordan blir det papir? Sett det i rekkefølge.", "Treet blir hogd|Det blir kuttet i biter|Bitene kokes til grøt|Grøten presses og tørkes", "Les det andre avsnittet. Der står det steg for steg."), V("Hvorfor samler vi gammelt papir?", "Det kan bli nytt papir", "Det kan bli til nye trær|Vi skal spise det", "Det står: «Gammelt papir kan bli til nytt papir.»")] },
  { t: "Hvor kommer sjokolade fra?", e: "🍫", x: "Sjokolade er laget av bønner! De heter kakaobønner og vokser inni store frukter på et tre. Treet trives bare der det er varmt og regner mye.\n\nBønnene blir tørket, brent og malt til en deig. Den smaker bittert. Først når vi har i sukker, blir det sjokolade slik du kjenner den.", sp: [V("Hva heter bønnene?", "Kakaobønner", "Sukkerbønner|Kaffebønner", "Det står: «De heter kakaobønner.»"), V("Hvor trives treet?", "Der det er varmt", "På Svalbard|Under vann", "Det står: «Treet trives bare der det er varmt og regner mye.»"), V("Hvordan smaker deigen før sukkeret?", "Bittert", "Søtt|Salt", "Det står: «Den smaker bittert.»"), JN("Vokser bønnene inni frukter?", true, "Ja. De «vokser inni store frukter på et tre».")] },
  { t: "Å lese med fingrene", e: "👆", x: "Noen kan ikke se. Hvordan leser de? Med fingrene!\n\nI **blindeskrift** er hver bokstav laget av små prikker som stikker opp av arket. Leseren stryker fingeren over prikkene og kjenner hvilken bokstav det er. Skriften ble laget av Louis Braille fra Frankrike. Han var selv blind, og han var bare femten år!", sp: [V("Hva er bokstavene laget av?", "Små prikker", "Farger|Lyd", "Det står: «... er hver bokstav laget av små prikker.»"), TA("Hvor gammel var Louis Braille da han laget skriften?", 15, "Det står: «... han var bare femten år!»"), V("Hvorfor laget han skriften, tror du?", "Han var selv blind", "Han likte prikker|Han kjedet seg i Norge", "Det står at han selv var blind. Da visste han hva som trengtes.", "Hva står det om Louis Braille?"), V("Hva bruker leseren?", "Fingrene", "Ørene|Tærne", "Leseren stryker fingeren over prikkene.")] },
  { t: "Å snakke med hendene", e: "🤟", x: "Mange som ikke hører, snakker **tegnspråk**. Da lager de ord med hendene. Ansiktet er også viktig. Hever du øyenbrynene, kan det bli et spørsmål.\n\nTegnspråk er et helt eget språk. Man kan fortelle vitser, synge og krangle på det. Det finnes mange ulike tegnspråk i verden. I Norge bruker vi norsk tegnspråk.", sp: [V("Hva lager man ord med på tegnspråk?", "Hendene", "Føttene|En fløyte", "Det står: «Da lager de ord med hendene.»"), V("Hva kan øyenbrynene fortelle?", "At det er et spørsmål", "At du vil synge en sang|Hva klokka er", "Det står: «Hever du øyenbrynene, kan det bli et spørsmål.»"), JN("Er tegnspråket likt i hele verden?", false, "Nei. Det står: «Det finnes mange ulike tegnspråk i verden.»"), JN("Kan man fortelle vitser på tegnspråk?", true, "Ja! Man kan fortelle vitser, synge og krangle.")] },
  { t: "Dinosaurene", e: "🦕", x: "Dinosaurene levde for mange millioner år siden. Noen var lengre enn to busser. Andre var små som ei høne.\n\nNoen spiste kjøtt, men mange spiste bare planter. Så traff en kjempestor stein fra rommet jorda, og de fleste dyrene døde. Men noen små dinosaurer med fjær klarte seg. I dag kaller vi dem fugler!", sp: [JN("Var alle dinosaurene store?", false, "Nei. Det står: «Andre var små som ei høne.»"), V("Hva traff jorda?", "En stor stein fra rommet", "Månen|Et fly", "Det står: «... traff en kjempestor stein fra rommet jorda.»"), V("Hvilke dyr i dag er i slekt med dinosaurene?", "Fuglene", "Hundene|Fiskene", "Det står at de som klarte seg, kaller vi fugler i dag."), FL("Hva spiste dinosaurene?", "Kjøtt|Planter", "Pizza|Stein", "Det står: «Noen spiste kjøtt, men mange spiste bare planter.»")] },
  { t: "Vulkaner", e: "🌋", x: "Dypt nede i jorda er det så varmt at stein smelter. En vulkan er et fjell med en åpning ned til den varme steinen.\n\nNoen ganger spruter den ut. Da heter det **utbrudd**. Den flytende steinen heter **lava**. Når lavaen blir kald, blir den hard stein igjen. Slik kan fjellet vokse. Norge har en vulkan på øya Jan Mayen.", sp: [V("Hva heter den flytende steinen?", "Lava", "Utbrudd|Sand", "Det står: «Den flytende steinen heter lava.»"), V("Hva skjer når lavaen blir kald?", "Den blir hard stein", "Den blir til is|Den forsvinner", "Det står: «Når lavaen blir kald, blir den hard stein igjen.»"), V("Hvor har Norge en vulkan?", "På Jan Mayen", "I Oslo|På Mallorca", "Det står i den siste setningen."), V("Hvorfor smelter stein dypt nede i jorda?", "Det er veldig varmt der", "Det er vått der|Det er mørkt der", "Det står: «Dypt nede i jorda er det så varmt at stein smelter.»")] },
  { t: "Pappa på is", e: "🐧", x: "Keiserpingvinen bor i Antarktis. Der er det iskaldt.\n\nMor legger ett egg. Så går hun til havet for å spise. Far blir igjen med egget. Han holder det på føttene sine, så det ikke rører isen. Slik står han i to måneder uten mat! Når ungen er klekket, kommer mor tilbake med mat i magen.", sp: [V("Hvem passer på egget?", "Far", "Mor|En sel", "Det står: «Far blir igjen med egget.»"), V("Hvor ligger egget?", "På føttene til far", "I et reir|I snøen", "Det står: «Han holder det på føttene sine.»"), V("Hvorfor holder han det der?", "Så egget ikke blir kaldt", "Så han kan leke med det|Så ingen ser det", "Isen er veldig kald. Egget må ikke røre den.", "Hva ville skjedd med egget på isen?"), TA("Hvor mange måneder står far uten mat?", 2, "Det står: «Slik står han i **to** måneder uten mat!»")] },
  { t: "Hvorfor sover vi?", e: "😴", x: "Når du sover, hviler kroppen. Men hjernen jobber! Den rydder i alt du har lært på dagen. Derfor husker du bedre når du har sovet godt.\n\nBarn vokser også mens de sover. Når du er sju år, trenger du omtrent ti timer søvn. Alle drømmer om natta, men vi glemmer det meste før vi våkner.", sp: [V("Hva gjør hjernen når du sover?", "Rydder i det du har lært", "Ingenting|Løper", "Det står: «Den rydder i alt du har lært på dagen.»"), TA("Omtrent hvor mange timer søvn trenger du når du er sju år?", 10, "Det står: «... trenger du omtrent **ti** timer søvn.»"), JN("Er det bare noen få som drømmer?", false, "Nei. Det står: «Alle drømmer om natta.»"), V("Hvorfor er det lurt å sove godt før en skoledag?", "Du husker bedre", "Du blir sulten|Du slipper å lære", "Det står: «Derfor husker du bedre når du har sovet godt.»")] },
  { t: "Laksens lange reise", e: "🐟", x: "Laksen blir født i ei elv. Når den er noen år gammel, svømmer den ut i havet. Der spiser den og blir stor.\n\nSå skjer det noe rart. Laksen vil hjem! Den finner tilbake til den samme elva. Den svømmer mot strømmen og hopper opp fosser. I elva legger den egg, og alt begynner på nytt.", sp: [V("Hvor blir laksen født?", "I ei elv", "I havet|I en foss", "Det står: «Laksen blir født i ei elv.»"), RK("Sett laksens liv i rekkefølge.", "Den blir født i elva|Den svømmer ut i havet|Den blir stor|Den svømmer hjem igjen", "Født i elva, ut i havet, blir stor, og så hjem."), V("Hva er det rare?", "Den finner hjem igjen", "Den kan puste på land|Den kan fly", "Det står: «Den finner tilbake til den samme elva.»"), V("Hva må den hoppe opp?", "Fosser", "Trapper|Trær", "Det står: «Den svømmer mot strømmen og hopper opp fosser.»")] },
  { t: "Skipet i jorda", e: "⛵", x: "For mer enn hundre år siden gravde noen i en haug på en gård ved Tønsberg. Der fant de et helt skip! Det heter **Osebergskipet**.\n\nSkipet er fra vikingtida og er over tusen år gammelt. To kvinner var gravlagt i det. Med seg hadde de senger, sleder og ei vogn. Forskerne lærte mye av funnet.", sp: [V("Hva fant de i haugen?", "Et skip", "En dinosaur|Et tog", "Det står: «Der fant de et helt skip!»"), V("Hvor gammelt er skipet?", "Over tusen år", "Hundre år|Ti år", "Det står at skipet «er over tusen år gammelt».", "Pass på: Hva er **hundre** år siden, og hva er **tusen** år gammelt?"), FL("Hva lå sammen med kvinnene?", "Senger|Sleder|Ei vogn", "En sykkel|En telefon", "Det står: «Med seg hadde de senger, sleder og ei vogn.»"), V("Hva heter skipet?", "Osebergskipet", "Tønsberg|Vikingtida", "Det står: «Det heter Osebergskipet.»")] },
  { t: "Ny flaske av gammel flaske", e: "♻️", x: "Du kjøper en flaske vann. Når den er tom, putter du den i panteautomaten på butikken. Da får du penger tilbake.\n\nMen hva skjer med flaska? Den blir kjørt til en fabrikk, vasket og kuttet i små biter. Bitene smelter og blir til nye flasker. Kaster du flaska i naturen, kan den bli liggende i flere hundre år.", sp: [V("Hvor putter du den tomme flaska?", "I panteautomaten", "I postkassen|I havet", "Det står: «... putter du den i panteautomaten på butikken.»"), V("Hva får du igjen?", "Penger", "En ny flaske|En bok", "Det står: «Da får du penger tilbake.»"), RK("Sett det i rekkefølge.", "Flaska blir kjørt til fabrikken|Den blir vasket|Den blir kuttet i biter|Bitene blir til nye flasker", "Les det andre avsnittet en gang til."), V("Hvorfor er det dumt å kaste flaska i naturen?", "Den blir liggende veldig lenge", "Den blir til et tre|Dyrene drikker av den", "Den «kan bli liggende i flere hundre år».")] },
  { t: "Dag og natt", e: "🌍", x: "Jorda er rund som en ball. Den snurrer rundt seg selv hele tida, men vi merker det ikke.\n\nSola skinner bare på den ene sida om gangen. Der er det dag. På den andre sida er det natt. Når du spiser frokost, er det kveld et annet sted på jorda. Jorda bruker ett døgn på å snurre én gang rundt.", sp: [V("Hvorfor blir det dag og natt?", "Fordi jorda snurrer", "Fordi sola blir slått av|Fordi månen er i veien", "Jorda snurrer, så vi er på solsida om dagen og skyggesida om natta."), V("Hva skjer et annet sted når du spiser frokost?", "Det er kveld", "Det er frokost overalt|Jorda stopper", "Det står: «Når du spiser frokost, er det kveld et annet sted på jorda.»"), V("Hvor lang tid bruker jorda på å snurre én gang?", "Ett døgn", "Ett år|En time", "Det står: «Jorda bruker ett døgn på å snurre én gang rundt.»"), JN("Merker vi at jorda snurrer?", false, "Nei. Det står: «... men vi merker det ikke.»")] },
  { t: "Kompasset", e: "🧭", x: "Et kompass viser vei når du er på tur. Inni er det ei nål som peker mot nord. Snur du deg, flytter nåla seg og peker mot nord likevel!\n\nHvorfor? Nåla er en magnet. Og jorda er som en stor magnet, den også. Hold kompasset unna mobilen og kniven din. Da kan nåla bli lurt.", sp: [V("Hvor peker nåla?", "Mot nord", "Mot sør|Mot deg", "Det står: «Inni er det ei nål som peker mot nord.»"), V("Hva er nåla?", "En magnet", "En kniv|En klokke", "Det står: «Nåla er en magnet.»"), JN("Peker nåla et annet sted hvis du snur deg?", false, "Nei. Den peker mot nord likevel."), V("Hvorfor skal du holde mobilen unna?", "Nåla kan peke feil", "Mobilen kan bli våt|Kompasset ringer", "Det står: «Da kan nåla bli lurt.»")] }
].sort((a, b) => a.x.length - b.x.length);
const FORD2 = [["demning", "en mur i elva som holder på vannet"], ["blindeskrift", "bokstaver av prikker som du leser med fingrene"], ["midnattsol", "sol som skinner om natta"], ["mørketid", "ukene da sola ikke kommer opp"], ["utbrudd", "når en vulkan spruter"], ["lava", "stein som er så varm at den renner"], ["insekt", "et lite dyr med seks bein"], ["døgn", "en dag og en natt til sammen"], ["gevir", "det som vokser på hodet til reinen"], ["pante", "levere tomme flasker og få penger igjen"], ["tegnspråk", "språk som du snakker med hendene"], ["magnet", "noe som trekker til seg jern"]];
ferdighet({
  id: "l2-fakta", fag: "lesing", trinn: 2, kap: "Les og forstå", navn: "Les fakta", ikon: "🔬", om: "Les om dyr, kroppen og verden, og lær noe nytt.",
  forklar: () => [
    { t: "En **faktatekst** forteller om noe som er sant. Du leser den for å **lære**.", f: kort([["📗", "fakta"], ["🐉", "eventyr"]], { s: 21 }) },
    { t: "**Før** du leser: Se på overskriften. Hva vet du fra før? Da blir teksten lettere.", f: snakk([["🧒", "Beveren? Den har flat hale!"]]) },
    { t: "**Mens** du leser: Stopp etter hvert avsnitt. Hva lærte du nå? Si det med egne ord.", f: side(["Beveren feller trær med", "tennene sine.", "", ["Aha! Den gnager trær."]], { m: 32 }) },
    { t: "Ord i **fet skrift** er viktige fagord. Forklaringen står ofte rett ved siden av.", f: side(["Den flytende steinen", ["heter lava."]], { m: 32 }) },
    { t: "Vanlig feil: å svare det du **tror**. I en faktatekst skal svaret stå i teksten. Gå tilbake og finn det!", f: kort([["💭", [["tror", "rod"]]], "→", ["🔍", [["finner", "gronn"]]]]) }
  ],
  oppgave: (n, r) => lesT(FAKTA2, n, r, n < 2 ? 3 : 4, .45),
  rask(r) { const [o, s] = r.av(FORD2); return { q: `Hva betyr **${o}**?`, svar: s, feil: r.trekk(FORD2.filter(x => x[0] !== o), 2).map(x => x[1]) }; }
});

/* ---------- Nynorsk ---------- */
// nynorsk, bokmål, bilde
const NN2 = "mjølk melk 🥛|eg jeg|ikkje ikke|kva hva|kven hvem|auge øye 👁️|øyre øre 👂|skule skole 🏫|heim hjem|kvit hvit 🤍|raud rød 🔴|frå fra|ho hun|dei de|kvar hvor|haust høst 🍂|draum drøm 💭|kval hval 🐋|vatn vann 💧|gut gutt 👦|sommar sommer 🏖️|nase nese 👃|grøn grønn 🟢|noko noe|korleis hvordan|kvifor hvorfor|kyrkje kirke ⛪|leike leke 🪀|veke uke|høyre høre|laurdag lørdag|hovud hode|berre bare|saman sammen|svolten sulten 🍽️|morosam morsom 😄|kjærleik kjærlighet ❤️|byrje begynne".split("|").map(s => { const [n, b, e] = s.split(" "); return { n, b, e }; });
// Ord som er lov på både nynorsk og bokmål, og bilder som ligner for mye på hverandre
const BEGGE2 = new Set("mjølk kvit kval gut veke høyre skule heim ho vatn leike morosam kjærleik skole rød høst vann leke uke bare begynne øye øre hun de".split(" ")), HVITR2 = ["🤍", "❤️", "🔴", "🥛"];
const LIKT2 = "hus hund katt sol bok bil snø ball is ku båt fisk egg by sove mor far stol dag to fem".split(" ");
// nynorsk med ulike ord i klammer | bokmål | to setninger som betyr noe annet
const NNS2 = linjer(`[Eg] [heiter] Liv.|Jeg heter Liv.|Jeg ser Liv.|Hun leter etter Liv.
Vi skal [heim] [no].|Vi skal hjem nå.|Vi skal bade nå.|Vi er hjemme.
[Kva] [heiter] du?|Hva heter du?|Hvor er du?|Hvem har du med?
Katten [drikk] [mjølk].|Katten drikker melk.|Katten liker ikke melk.|Kua gir melk.
[Kvar] [bur] du?|Hvor bor du?|Hva gjør du?|Hvem er du?
[Eg] er [ikkje] redd.|Jeg er ikke redd.|Jeg er veldig redd.|Er du redd?
[Eg] [elskar] is.|Jeg elsker is.|Jeg har ikke is.|Isen er borte.
[Dei] [leikar] i snøen.|De leker i snøen.|De ligger i sanda.|Vi måker snø.
Hunden [høyrer] alt.|Hunden hører alt.|Hunden spiser alt.|Hunden er redd for alt.
Vi [syng] for bestemor.|Vi synger for bestemor.|Vi danser med bestemor.|Bestemor ser på oss.
Det er [ikkje] [farleg].|Det er ikke farlig.|Det er farlig.|Det er ikke ferdig.
På [laurdag] skal vi bade.|På lørdag skal vi bade.|På søndag skal vi bade.|På lørdag skal vi bake.
Far har [raude] [støvlar].|Far har røde støvler.|Far har rare støvler.|Far har rød stol.
[Ho] [les] ei bok om [kvalar].|Hun leser ei bok om hvaler.|Han leser ei bok om hester.|Hun ser en hval.
[Kven] har [teke] bamsen min?|Hvem har tatt bamsen min?|Hvor er bamsen min?|Hvem har sydd bamsen min?
Mor [fortel] [eit] eventyr.|Mor forteller et eventyr.|Mor tror på eventyr.|Mor skriver et eventyr.
[Kor] mange egg [ligg] i reiret?|Hvor mange egg ligger i reiret?|Hvor lenge ligger eggene i reiret?|Hvem ligger i reiret?
Sola [skin], og himmelen er blå.|Sola skinner, og himmelen er blå.|Sola er borte, og himmelen er grå.|Skinka er blå.
[Veit] du [kva] klokka er?|Vet du hva klokka er?|Vet du hvor klokka er?|Vil du ha klokka?
Om [hausten] er [lauvet] gult.|Om høsten er løvet gult.|Om høsten er løven gul.|Om våren er løvet grønt.
[Ein] liten [gut] [fann] [ein] stein.|En liten gutt fant en stein.|En stor gutt kastet en stein.|En liten gutt fikk en stein.
[Korleis] [kjem] du til [skulen]?|Hvordan kommer du til skolen?|Hvorfor kommer du til skolen?|Når kommer du til skolen?
[Kvifor] [græt] babyen?|Hvorfor gråter babyen?|Hvor er babyen?|Hvem er babyen?
[Venen] min er [morosam].|Vennen min er morsom.|Vennen min er sulten.|Vennen min er med mor.`);
ferdighet({
  id: "l2-nynorsk", fag: "lesing", trinn: 2, kap: "Mange måter å si det på", navn: "Nynorsk og bokmål", ikon: "🗣️", om: "Eg og jeg, mjølk og melk. Norge har to måter å skrive norsk på.",
  forklar: () => [
    { t: "I Norge kan vi skrive norsk på to måter: **bokmål** og **nynorsk**. Begge er like riktige.", f: snakk([["👧", "Jeg liker melk."], ["👦", "Eg likar mjølk."]]) },
    { t: "Mange ord er helt like: hus, sol, katt. Andre er litt ulike, men du kan **gjette**!", f: kort([["🥛", "melk"], "=", ["🥛", [["mjølk", "bla"]]]]) },
    { t: "Ord som begynner med **hv** på bokmål, begynner ofte med **kv** på nynorsk: hvit – kvit, hva – kva.", f: kort([["🐋", [["hv", "rod"], "al"]], "=", ["🐋", [["kv", "bla"], "al"]]]) },
    { t: "Noen små ord må du bare lære: **eg** er jeg, **ikkje** er ikke, **ho** er hun.", f: F.brikker(["eg", "ikkje", "ho"], { farger: ["bla", "gronn", "lilla"], s: 28 }) },
    { t: "Triks: Les høyt! Mange ord kjenner du igjen når du **hører** dem. Snakker noen du kjenner slik?", f: em("👂") + snakk([["👵", "Eg er heime!"]]) }
  ],
  oppgave(n, r) {
    const l = vindu(NN2, n, .5), x = r.av(l), t = r.tall(), hint = "Les ordet høyt. Hvilket ord ligner det på?", los = { t: `**${stor1(x.n)}** er nynorsk. På bokmål skriver vi gjerne **${x.b}**.`, f: kort([["nn", x.n], "=", ["bm", x.b]], { s: 21 }) };
    if (t < .2) return { type: "valg", sp: `**${stor1(x.n)}** er nynorsk. Hva heter det på bokmål?`, fig: storT(x.n, 40), svar: x.b, feil: andre(r, l, n < 3 ? 2 : 3, y => y === x).map(y => y.b), hint, losning: los };
    if (t < .32) { const y = r.av(NN2.filter(q => q.e)); return { type: "valg", sp: "Dette er et ord på **nynorsk**. Hvilket bilde passer?", fig: storT(y.n, 40), svar: bi(y.e), feil: r.trekk(NN2.filter(q => q.e && q !== y && !(HVITR2.includes(q.e) && HVITR2.includes(y.e))), 3).map(q => bi(q.e)), hint, losning: { t: `**${stor1(y.n)}** heter **${y.b}** på bokmål.`, f: em(y.e) } }; }
    if (t < .5) { const p = r.trekk(l, n < 3 ? 3 : 4); return { type: "par", sp: "Hvilke ord betyr det samme? Nynorsk står til venstre.", par: p.map(y => [y.n, y.b]), hint: "Begynn med dem som ligner mest.", losning: p.map(y => `**${y.n}** = ${y.b}`).join("\n") }; }
    if (t < .62) { const a = r.trekk(l.filter(y => !BEGGE2.has(y.n)), 3), b = n < 3 ? r.trekk(LIKT2, 2).map(o => [o, 1]) : r.trekk(NN2.filter(y => !a.includes(y) && !BEGGE2.has(y.b)), 3).map(y => [y.b, 1]); return { type: "sorter", sp: n < 3 ? "Her er ord på nynorsk. Ser de **like** ut på bokmål?" : "Passer ordet best i en tekst på **nynorsk** eller **bokmål**?", kurver: n < 3 ? ["Annerledes", "Likt"] : ["Nynorsk", "Bokmål"], ting: r.bland([...a.map(y => [y.n, 0]), ...b]), hint: "Se etter **kv**, **au**, **øy** og **-kje**.", losning: `${n < 3 ? "Annerledes" : "Nynorsk"}: ${a.map(y => `${y.n} (${y.b})`).join(", ")}` }; }
    const [s, b, f1, f2] = r.av(vindu(NNS2, n, .5)), nn = fyllT(s), los2 = `**${nn}**\nPå bokmål: **${b}**`;
    if (t < .85) return { type: "valg", sp: "Hva betyr setningen?", fig: storT(nn, 26), svar: b, feil: [f1, f2], hint: "Finn først de ordene du kjenner.", losning: los2 };
    return { type: "merk", sp: `På bokmål skriver vi: «${b}» Trykk på ordene som er **annerledes** på nynorsk.`, tekst: s, hint: "Sammenlign ett og ett ord.", losning: los2 };
  },
  rask(r, n) { const l = vindu(NN2, n, .6), x = r.av(l); return { q: x.n, svar: x.b, feil: andre(r, l, 3, y => y === x).map(y => y.b) }; }
});
const NNT2 = [
  { t: "Hunden Tass", e: "🐶", x: "Eg heiter Liv. Eg har ein hund som heiter Tass. Han er brun og kvit. Tass likar å grave i hagen. I går fann han ein gammal sko.", sp: [V("Hvem er Tass?", "En hund", "En gutt|En katt", "Det står: «Eg har ein hund som heiter Tass.»"), V("Hvilke farger har Tass?", "Brun og hvit", "Svart og hvit|Bare brun", "Det står: «Han er brun og kvit.» **Kvit** betyr hvit."), V("Hva fant Tass?", "En gammel sko", "Et bein|En ball", "Det står: «I går fann han ein gammal sko.»")] },
  { t: "Eg får ikkje sove", e: "⏰", x: "Klokka er ni. Eg ligg i senga, men eg får ikkje sove. Eg høyrer ein lyd. Tikk, tikk, tikk. Er det eit troll? Nei, det er berre klokka mi.", sp: [V("Hva betyr «eg får ikkje sove»?", "Jeg får ikke sove", "Jeg får lov å sove|Jeg sover godt", "**Eg** er jeg, og **ikkje** er ikke."), V("Hva laget lyden?", "Klokka", "Et troll|En hund", "Det står: «Nei, det er berre klokka mi.»"), JN("Er det et troll i rommet?", false, "Nei. Det var bare klokka.")] },
  { t: "Haust", e: "🍂", x: "Om hausten blir blada raude og gule. Så fell dei ned på bakken. Vi rakar blada saman i ein stor haug. Så hoppar vi i haugen!", sp: [V("Hvilken årstid handler teksten om?", "Høsten", "Våren|Vinteren", "**Haust** er nynorsk for høst."), V("Hvilke farger får bladene?", "Røde og gule", "Blå og grønne|Hvite", "Det står: «Om hausten blir blada raude og gule.» **Raud** betyr rød."), V("Hva hopper de i?", "En haug med blader", "Vannet|Senga", "Det står: «Så hoppar vi i haugen!»")] },
  { t: "Snømannen", e: "⛄", x: "Det har snødd heile natta, og alt er kvitt. Ola og Marta lagar ein snømann. Han får gulrot til nase og ein hatt på hovudet. «Han frys!» seier Marta. Ho hentar skjerfet til pappa.", sp: [V("Hva får snømannen til nese?", "En gulrot", "En stein|En kongle", "Det står: «Han får gulrot til nase.» **Nase** betyr nese."), V("Hvor er hatten?", "På hodet", "På bakken|På pappa", "**Hovudet** betyr hodet."), V("Hva henter Marta?", "Et skjerf", "Et teppe|En kopp", "Det står: «Ho hentar skjerfet til pappa.»"), V("Hvorfor henter hun det?", "Hun tror snømannen fryser", "Hun tror at pappa fryser|Hun fryser på halsen", "Marta sier: «Han frys!»")] },
  { t: "På fisketur", e: "🎣", x: "Nils og bestefar er på fisketur. Dei sit i ein liten båt. Nils får ein stor fisk på kroken. «Kva skal vi gjere med han?» spør bestefar. «Vi et han til middag!» seier Nils.", sp: [V("Hvem er Nils sammen med?", "Bestefar", "Mamma|En venn", "Det står: «Nils og bestefar er på fisketur.»"), V("Hvor sitter de?", "I en båt", "På ei brygge|I en bil", "Det står: «Dei sit i ein liten båt.»"), V("Hva spør bestefar om?", "Hva de skal gjøre med fisken", "Hva slags fisk det er på kroken|Hvor de skal fiske", "«Kva skal vi gjere med han?» betyr «Hva skal vi gjøre med den?»"), V("Hva vil Nils?", "Spise fisken", "Slippe fisken|Selge fisken", "«Vi et han til middag!» **Et** betyr spiser.")] },
  { t: "Bursdag", e: "🎂", x: "I dag fyller Amir sju år. Heile klassen syng for han. Han får ei krone av papir på hovudet. Amir har med bollar til alle. Læraren et to!", sp: [TA("Hvor gammel blir Amir?", 7, "Det står: «I dag fyller Amir **sju** år.»"), V("Hva har Amir med?", "Boller", "Baller|Kake", "Det står: «Amir har med bollar til alle.» **Bollar** er boller."), V("Hvem spiser to boller?", "Læreren", "Amir|Hele klassen", "Det står: «Læraren et to!»"), V("Hva er krona laget av?", "Papir", "Gull|Snø", "Det står: «Han får ei krone av papir.»")] },
  { t: "Regnbogen", e: "🌈", x: "Det regnar, men sola skin òg. Då ser vi ein regnboge på himmelen! Han har mange fargar: raud, oransje, gul, grøn, blå og fiolett. Kva farge likar du best?", sp: [V("Hvordan er været?", "Regn og sol", "Bare regn|Snø", "Det står: «Det regnar, men sola skin òg.» **Òg** betyr også."), V("Hva ser vi på himmelen?", "En regnbue", "En fugl|En rakett", "**Regnboge** er nynorsk for regnbue."), FL("Hvilke farger står i teksten?", "Rød|Grønn|Blå", "Svart|Hvit", "Fargene er raud, oransje, gul, grøn, blå og fiolett."), V("Hva er det siste spørsmålet?", "Hvilken farge liker du best?", "Hvilke farger har regnbuen?|Hvor gammel er du?", "«Kva farge likar du best?»")] },
  { t: "Kua Dagros", e: "🐄", x: "Kua Dagros bur på ein gard. Om sommaren et ho gras ute. Om vinteren står ho i fjøset og et høy. Kvar dag gir ho mykje mjølk. Av mjølka kan vi lage ost og smør.", sp: [V("Hvor bor Dagros?", "På en gård", "I en by|I skogen", "Det står: «Kua Dagros bur på ein gard.»"), V("Hva spiser hun om vinteren?", "Høy", "Gress ute|Ost", "Det står: «Om vinteren står ho i fjøset og et høy.»"), FL("Hva kan vi lage av melka?", "Ost|Smør", "Gress|Høy", "Det står: «Av mjølka kan vi lage ost og smør.»"), V("Hvor ofte gir hun melk?", "Hver dag", "Hver sommer|Aldri", "**Kvar dag** betyr hver dag.")] },
  { t: "Ekornet", e: "🐿️", x: "Ekornet er lite og har ein stor hale. Halen hjelper det å halde balansen når det hoppar frå tre til tre. Ekornet et frø og nøtter. Om hausten gøymer det mat i jorda. Om vinteren leitar det etter maten.", sp: [V("Hva hjelper halen med?", "Å holde balansen", "Å grave|Å svømme", "Det står: «Halen hjelper det å halde balansen.»"), V("Hva spiser ekornet?", "Frø og nøtter", "Fisk|Gress", "Det står: «Ekornet et frø og nøtter.»"), V("Når gjemmer det maten?", "Om høsten", "Om vinteren|Om sommeren", "Det står: «Om hausten gøymer det mat i jorda.»"), V("Hva betyr «gøymer»?", "Gjemmer", "Glemmer|Gjør", "«Gøymer det mat i jorda» betyr «gjemmer det mat i jorda».", "Hva gjør ekornet med maten om høsten?")] },
  { t: "Den vesle musa", e: "🐭", x: "Ei lita mus budde i eit stort hus. Ho var alltid svolten. Ein dag fann ho ein ost. Han var større enn ho sjølv! Musa åt og åt. Då ho skulle heim, var ho for tjukk til å komme inn i holet sitt.", sp: [V("Hva betyr «svolten»?", "Sulten", "Sint|Svett", "Musa var alltid sulten. Derfor spiste hun så mye.", "Hva gjør musa når hun finner osten?"), V("Hvor stor var osten?", "Større enn musa", "Like stor som huset|Bitteliten", "Det står: «Han var større enn ho sjølv!»"), V("Hvorfor kom hun ikke inn i hullet?", "Hun hadde spist for mye", "Døra var låst|Hun fant det ikke", "Det står at hun «var for tjukk til å komme inn».")] },
  { t: "Bjørnen søv", e: "🐻", x: "Om vinteren søv bjørnen i hiet sitt. Han et ikkje på mange månader. Difor må han ete mykje om hausten. Han likar bær, maur og fisk. Når våren kjem, er han tynn og svolten.", sp: [V("Hva gjør bjørnen om vinteren?", "Sover", "Fisker|Spiser maur", "Det står: «Om vinteren søv bjørnen i hiet sitt.»"), V("Når må han spise mye?", "Om høsten", "Om vinteren|Om natta", "Det står: «Difor må han ete mykje om hausten.»"), FL("Hva liker bjørnen å spise?", "Bær|Maur|Fisk", "Brød|Snø", "Det står: «Han likar bær, maur og fisk.»"), V("Hvordan er bjørnen om våren?", "Tynn og sulten", "Tykk og mett|Blid og våt", "Det står: «Når våren kjem, er han tynn og svolten.»")] },
  { t: "Kvifor er havet salt?", e: "🌊", x: "Regnet renn over stein og jord. Då tek vatnet med seg litt salt. Elvane fører saltet ut i havet. Når sola varmar havet, stig vatnet opp i lufta. Men saltet blir igjen. Difor er havet salt.", sp: [V("Hva tar regnvannet med seg fra stein og jord?", "Salt", "Sukker|Fisk", "Det står: «Då tek vatnet med seg litt salt.»"), V("Hvordan kommer saltet ut i havet?", "Med elvene", "Med bil|Med vinden", "Det står: «Elvane fører saltet ut i havet.»"), V("Hva blir igjen når vannet stiger opp?", "Saltet", "Regnet|Sola", "Det står: «Men saltet blir igjen.»"), V("Hva betyr overskriften?", "Hvorfor er havet salt?", "Hvor er havet?|Hvem salter havet?", "**Kvifor** betyr hvorfor.")] },
  { t: "Sykkelturen", e: "🚲", x: "Anna har fått ny sykkel. Han er blå og har ei stor bjølle. Ho syklar til butikken saman med mamma. På vegen møter dei ei and med sju ungar. Anna ringjer med bjølla, og alle endene kjem seg over vegen.", sp: [V("Hvilken farge har sykkelen?", "Blå", "Rød|Grønn", "Det står: «Han er blå og har ei stor bjølle.»"), V("Hvem møter de på veien?", "Ei and med unger", "En hund|Bestemor", "Det står: «På vegen møter dei ei and med sju ungar.»"), TA("Hvor mange andunger er det?", 7, "Det står: «ei and med **sju** ungar»."), V("Hvor skal Anna?", "Til butikken", "Til skolen|Til stranda", "Det står: «Ho syklar til butikken saman med mamma.»")] },
  { t: "Den nye guten", e: "⚽", x: "Det kom ein ny gut i klassen i dag. Han heiter Dawit. Han sa ikkje noko i første timen. I friminuttet spurde Eva: «Vil du vere med og spele fotball?» Då smilte han. Dawit skåra tre mål.", sp: [V("Hva heter den nye gutten?", "Dawit", "Eva|David og Eva", "Det står: «Han heiter Dawit.»"), V("Hva sa han i den første timen?", "Ingenting", "Hei|Mange vitser", "«Han sa ikkje noko» betyr «han sa ikke noe»."), V("Hvordan hadde Dawit det da Eva spurte?", "Han ble glad", "Han ble sint|Han ble redd", "Det står: «Då smilte han.»", "Hva gjorde Dawit da Eva spurte?"), TA("Hvor mange mål skåret han?", 3, "Det står: «Dawit skåra **tre** mål.»")] },
  { t: "Kven tok kaka?", e: "🍰", x: "Mor hadde baka ei kake. Ho sette kaka på bordet og gjekk ut. Då ho kom inn igjen, var halve kaka borte. «Kven har teke kaka?» spurde ho. «Ikkje eg», sa Jon. Men han hadde krem på nasen.", sp: [V("Hvor satte mor kaka?", "På bordet", "I skapet|På gulvet", "Det står: «Ho sette kaka på bordet.»"), V("Hva spurte mor om?", "Hvem som hadde tatt kaka", "Når kaka skulle spises|Hva kaka smakte", "«Kven har teke kaka?» **Kven** betyr hvem."), V("Hva svarte Jon?", "Ikke jeg", "Det var meg|Jeg vet det", "«Ikkje eg» betyr «ikke jeg»."), V("Hvem tror du tok kaka?", "Jon", "Mor|Hunden", "Jon hadde krem på nesa! Det er et spor.", "Hvem hadde krem på nesa?")] },
  { t: "Brev til bestemor", e: "✉️", x: "Kjære bestemor!\nTakk for dei fine vottane. Dei er varme og gode. I dag har eg laga eit snøslott saman med Samira. Vi drakk kakao etterpå. Kan eg komme på besøk til deg på laurdag?\nKlem frå Olav", sp: [V("Hvem har skrevet brevet?", "Olav", "Bestemor|Samira", "Nederst står det: «Klem frå Olav.» **Frå** betyr fra."), V("Hva har Olav fått av bestemor?", "Votter", "Kakao|Et slott", "Det står: «Takk for dei fine vottane.»"), V("Når vil Olav komme på besøk?", "På lørdag", "I dag|På søndag", "**Laurdag** betyr lørdag."), V("Hva drakk de?", "Kakao", "Melk|Saft", "Det står: «Vi drakk kakao etterpå.»")] }
].sort((a, b) => a.x.length - b.x.length);
ferdighet({
  id: "l2-nn-tekst", fag: "lesing", trinn: 2, kap: "Mange måter å si det på", navn: "Les på nynorsk", ikon: "eg", om: "Korte tekster på nynorsk. Du forstår mer enn du tror!", krever: ["l2-nynorsk"],
  forklar: () => [
    { t: "Nå skal du lese hele tekster på **nynorsk**. Det går bra selv om du ikke kjenner alle ordene!", f: snakk([["👦", "Eg har ein hund."], ["👧", "Å, du har en hund!"]]) },
    { t: "Les hele setningen. Ordene du **kan**, hjelper deg å gjette de andre.", f: side(["Musa var ", ["svolten."], "Ho åt heile osten."], { m: 32 }) },
    { t: "Musa spiste hele osten. Da må **svolten** bety … sulten! Du gjettet det av resten.", f: kort([["🐭", "svolten"], "=", ["🧀", "sulten"]], { s: 21 }) },
    { t: "Vanlig feil: å gi opp ved det første rare ordet. Les videre! Ofte blir det klart i neste setning.", f: snakk([["🧒", "Hovudet? Hm ..."], ["🧒", "Hatt på hovudet! Hodet!"]]) }
  ],
  oppgave: (n, r) => lesT(NNT2, n, r, n < 2 ? 3 : 4, .5)
});

/* ---------- Dialekter og skriftspråk ---------- */
// slik sier noen det | slik skriver vi det på bokmål | to som betyr noe annet
const DIAL2 = linjer(`Æ e glad.|Jeg er glad.|Han er glad.|Er du glad?
Eg vil ikkje.|Jeg vil ikke.|Jeg vil gjerne.|Vil du ikke?
Ho e snill.|Hun er snill.|Han er snill.|Hun er sint.
Vi ska heim.|Vi skal hjem.|Vi er hjemme.|Skal du hjem?
Hu bor her.|Hun bor her.|Han bor her.|Huset er her.
Dem leker ute.|De leker ute.|Vi leker ute.|De leker inne.
Ka du heite?|Hva heter du?|Hvor bor du?|Hvem er det?
Kem e det?|Hvem er det?|Hva er det?|Hvor er det?
Kor du bor?|Hvor bor du?|Hva spiser du?|Når kommer du?
I ser en båt.|Jeg ser en båt.|Du ser en båt.|Vi har en båt.
Je er sulten.|Jeg er sulten.|Er du sulten?|Hun er sulten.
Dokker må komme!|Dere må komme!|Du må gå!|Dere må gå!
Æ veit itj.|Jeg vet ikke.|Jeg vet det.|Vi vet ikke.
Korsen går det?|Hvordan går det?|Hvor går du?|Hvorfor går du?
Æ har ikkje tid.|Jeg har ikke tid.|Jeg har god tid.|Har du tid?
Kossen har du det?|Hvordan har du det?|Hvor har du vært?|Hvem har du med?
Hainn e stor.|Han er stor.|Hun er stor.|Hånda er stor.
Me skal på tur.|Vi skal på tur.|Jeg skal på tur.|Vi har vært på tur.`);
const JEGO2 = ["eg", "æ", "i", "je", "jæi"], UTT2 = linjer(`jeg|jæi
det|dæ
deg|dæi
og|å
hun|hu
hund|hunn
hva|va
tog|tåg
meg|mæi
klokke|klåkke
viktig|vikti
hvem|vem
troll|tråll
vind|vinn
sommer|såmmer
hjul|jul
kveld|kvell
morgen|måren
deilig|deili
brød|brø`), USET2 = { "jeg": "… er sju år.", "det": "Hva er …?", "deg": "Jeg ser …!", "og": "Du … jeg.", "hun": "… heter Kari.", "hund": "Voff, sier en …", "hva": "… gjør du?", "tog": "Vi tar … til byen.", "meg": "Vent på …!", "klokke": "Jeg har fått …", "viktig": "Dette er …!", "hvem": "… er det?", "troll": "Det var et …!", "vind": "Det er sterk … i dag.", "sommer": "Snart er det …!", "hjul": "Bilen har fire …", "kveld": "God …!", "morgen": "God …!", "deilig": "Kaka er …!", "brød": "Vi baker …" };
const TS2 = deler("👄 Jeg kan hviske.|👄 Jeg kan bruke ansiktet og hendene.|👄 Du kan svare meg med en gang.|👄 Jeg kan rope høyt.|👄 Jeg kan le midt i en setning.|✏️ Jeg må bruke stor bokstav og punktum.|✏️ Jeg må ha mellomrom mellom ordene.|✏️ Jeg kan viske ut og rette.|✏️ Du kan lese det mange ganger.|✏️ Jeg må tenke på hvilke bokstaver jeg skal bruke.").map(x => [x.slice(3).trim(), x.startsWith("👄") ? 0 : 1]);
ferdighet({
  id: "l2-dialekt", fag: "lesing", trinn: 2, kap: "Mange måter å si det på", navn: "Slik snakker vi", ikon: "👄", om: "Æ, eg, i, je og jeg. Vi snakker ulikt, men forstår hverandre.",
  forklar: () => [
    { t: "I Norge snakker vi på mange ulike måter. De heter **dialekter**. Alle dialekter er like fine.", f: snakk([["👩", "Æ e her!"], ["👨", "Eg er her!"], ["👧", "Jeg er her!"]]) },
    { t: "Det lille ordet **jeg** har mange former: æ, eg, i, je og jæi. Hva sier **du**?", f: F.brikker(["æ", "eg", "i", "je"], { farger: ["rod", "bla", "gronn", "lilla"], s: 30 }) },
    { t: "Når vi **skriver**, bruker vi ofte bokmål eller nynorsk. Da kan alle i hele landet lese det.", f: kort([["👄", [["æ", "rod"]]], "→", ["✏️", [["jeg", "bla"]]]]) },
    { t: "Vi skriver ikke alltid slik vi snakker. Mange **sier** «jæi» og «dæ», men vi **skriver** jeg og det.", f: kort([["👄", "dæ"], "→", ["✏️", [["det", "bla"]]]]) },
    { t: "Triks: Forstår du ikke? Hør på hele setningen, eller spør: «Hva betyr det?» Det er helt lov!", f: snakk([["👦", "Kor du bor?"], ["👧", "Å! Hvor jeg bor?"]]) }
  ],
  oppgave(n, r) {
    const l = vindu(DIAL2, n, .6), [d, b, f1, f2] = r.av(l), t = r.tall(), folk = r.av(["👩", "👨", "👵", "👴", "🧒", "👧", "👦"]), los = { t: `«${d}» betyr «${b}»`, f: snakk([[folk, d]]) };
    if (t < .32) return { type: "valg", sp: "Hva betyr dette?", fig: snakk([[folk, d]]), svar: b, feil: [f1, f2], hint: "Les det høyt. Hvilke ord ligner på ord du kan?", losning: los };
    if (t < .5) { const p = r.trekk(l, n < 3 ? 2 : 3); return { type: "par", sp: "Hva hører sammen? Til venstre står det slik noen **sier** det.", par: p.map(x => [`«${x[0]}»`, x[1]]), hint: "Begynn med den du er sikker på.", losning: p.map(x => `«${x[0]}» = ${x[1]}`).join("\n") }; }
    if (t < .72) { const [o, u] = r.av(vindu(UTT2, n, .6)); return r.sjanse(.6) ? { type: "valg", sp: `Mange sier «${u}». Hva **skriver** vi?`, fig: storT(USET2[o].replace("…", "___"), 26), svar: USET2[o][0] === "…" ? stor1(o) : o, feil: [u, ...andre(r, UTT2, 1, x => x[0] === o || /^(jeg|meg|deg)$/.test(x[0])).map(x => x[0])].map(x => USET2[o][0] === "…" ? stor1(x) : x), hint: "Tenk på hvordan ordet ser ut i bøker.", losning: `Mange sier «${u}», men skriver **${o}**.` }
      : (p => ({ type: "par", sp: "Slik høres det ofte ut. Hvordan skriver vi det?", par: p.map(x => [`👄 ${x[1]}`, `✏️ ${x[0]}`]), hint: "Si ordet høyt.", losning: p.map(x => `Mange sier «${x[1]}», men skriver **${x[0]}**.`).join("\n") }))(r.trekk(vindu(UTT2, n, .6), n < 3 ? 3 : 4)); }
    if (t < .84) return { type: "flervalg", sp: "Hvilke ord betyr **jeg**? De er fra ulike dialekter.", riktige: r.trekk(JEGO2, n < 3 ? 2 : 3), feil: r.trekk(["du", "ho", "vi", "dem", "han", "dokker", "kor", "heim", "ikkje"], 2 + (n > 2)), hint: "Hvilket ord sier folk om seg selv?", losning: "**Eg, æ, i, je** og **jæi** betyr alle sammen jeg." };
    const a = r.trekk(TS2.filter(x => !x[1]), n < 3 ? 2 : 3), c = r.trekk(TS2.filter(x => x[1]), n < 3 ? 2 : 3); return { type: "sorter", sp: "Handler det om å **snakke** eller å **skrive**?", kurver: ["👄 Snakke", "✏️ Skrive"], ting: r.bland([...a, ...c]), hint: "Tenk deg at du snakker med en venn. Så tenker du at du skriver et brev.", losning: `Snakke: ${a.map(x => x[0]).join(" ")}\nSkrive: ${c.map(x => x[0]).join(" ")}` };
  }
});

/* ---------- Biblioteket ---------- */
// tittel | forfatter (fornavn etternavn) | bilde | hylle | hva den handler om. Alle bøkene er funnet på.
const BOK2 = linjer(`Hvaler og haier|Dina Dybdal|🐋|Dyr|dyr i havet
Alt om hester|Hanne Hove|🐴|Dyr|hester
Hvorfor sover katten?|Klara Klo|🐱|Dyr|katter
Fugler i hagen|Finn Fjæra|🐦|Dyr|fugler
Dinosaurenes verden|Dag Digernes|🦕|Dyr|dyr som levde for lenge siden
Prinsen som var redd for mørket|Eira Eventyr|🤴|Eventyr|en redd prins
Dragen i kjelleren|Dagny Dahl|🐉|Eventyr|en drage
Trollet som ville bade|Tor Trollstad|👹|Eventyr|et troll
Nøkkelen til skyslottet|Nora Nattland|🗝️|Eventyr|et slott i skyene
Heksa Hulda har hikke|Heidi Heksem|🧙‍♀️|Eventyr|ei heks
100 vitser om pølser|Lars Ler|🌭|Moro|vitser
Rare gåter|Gustav Gåsvik|❓|Moro|gåter
Tegn en tegneserie|Tina Tusj|✏️|Moro|å tegne
Trylletriks for alle|Tale Tryllås|🎩|Moro|å trylle
Bli god i fotball|Bo Ballo|⚽|Sport|fotball
Lær å svømme|Vera Vann|🏊|Sport|svømming
Ski for nybegynnere|Sindre Snø|🎿|Sport|ski
Sykkelboka|Hjalmar Hjul|🚲|Sport|sykler
Bak din egen kake|Kaja Kakestad|🎂|Mat|å bake
Barnas kokebok|Gro Gryte|🍲|Mat|å lage mat
Soppen i skogen|Selma Sopp|🍄|Natur|sopp
Reisen til månen|Maria Måne|🚀|Rommet|verdensrommet
Stjernene over oss|Stella Stjernaas|⭐|Rommet|stjerner
Vulkaner|Viggo Vulk|🌋|Natur|vulkaner`).map(([t, a, e, h, o]) => ({ t, a, e, h, o, en: a.split(" ")[1] }));
const HYL2 = { Dyr: "🐾", Eventyr: "🐉", Moro: "😂", Sport: "⚽", Mat: "🍲", Rommet: "🚀", Natur: "🌲" };
const bokF = (b, f = "bla") => { const li = bryt(b.t, 12); return F.svg(170, 210, `<rect x="6" y="6" width="158" height="198" rx="8" fill="${FARGE[f]}" stroke="var(--ink)" stroke-width="3"/><rect x="6" y="6" width="16" height="198" rx="6" fill="#00000033"/>` + li.map((q, i) => `<text x="93" y="${38 + i * 21}" font-size="18" font-weight="800" fill="#fff" text-anchor="middle">${escT(q)}</text>`).join("") + `<text x="93" y="152" font-size="54" text-anchor="middle">${b.e}</text><text x="93" y="190" font-size="14" font-weight="700" fill="#fff" text-anchor="middle">${escT(b.a)}</text>`, { alt: `Bok: ${b.t}. Skrevet av ${b.a}.`, maks: 210 }); };
const BIB2 = linjer(`Koster det penger å låne ei bok på folkebiblioteket?|n|Det er gratis for alle.
Må du levere boka tilbake?|j|Ja, så andre også får lese den.
Kan du spørre en bibliotekar om hjelp?|j|Bibliotekaren vet mye om bøker og hjelper deg gjerne.
Er det lov å tegne i bøkene?|n|Mange skal lese dem etter deg.
Kan barn låne bøker?|j|Barn kan få sitt eget lånekort. En voksen hjelper til.
Finnes det bare tykke bøker på biblioteket?|n|Der er det tynne bøker, billedbøker, tegneserier og lydbøker også.
Kan du slutte å lese ei bok du ikke liker?|j|Ja. Finn ei du liker bedre!
Må du kjøpe boka når du har lest den?|n|Du låner den og leverer den tilbake.
Kan du låne flere bøker på en gang?|j|Ja, det går fint.
Skal vi rope og løpe på biblioteket?|n|Andre leser og jobber der. Vi snakker rolig.
Står det navn på den som har skrevet boka?|j|Forfatteren står foran på boka.
Er alle bøker på biblioteket på bokmål?|n|Der finnes bøker på nynorsk, samisk, engelsk og mange andre språk.`);
const LAAN2 = ["Finn ei bok du har lyst på", "Registrer lånet med lånekortet", "Ta med boka hjem", "Les boka", "Lever boka tilbake"];
const DEL2 = linjer(`tittelen|navnet på boka
forfatteren|den som har skrevet boka
illustratøren|den som har tegnet bildene
forsiden|det du ser foran på boka
baksiden|her står det ofte litt om hva boka handler om
bokryggen|det du ser når boka står i hylla
et kapittel|en del av ei lang bok
et lånekort|et kort du trenger for å låne bøker
en bibliotekar|en som jobber på biblioteket`);
ferdighet({
  id: "l2-bibliotek", fag: "lesing", trinn: 2, kap: "Bøker og dikt", navn: "På biblioteket", ikon: "📚", om: "Finn ei bok du har lyst til å lese. Hvem har skrevet den, og hvor står den?",
  forklar: () => [
    { t: "På **biblioteket** kan du låne bøker helt gratis. Du leser dem, og så leverer du dem tilbake.", f: kort([["📚"], "→", ["🏠"], "→", ["📚"]]) },
    { t: "Foran på boka står **tittelen**. Det er navnet på boka. Der står også **forfatteren**, den som har skrevet den.", f: bokF(BOK2[6], "gronn") },
    { t: "Hvordan velger du? Se på forsiden. Les baksiden. Les den første siden. Får du lyst til å lese mer? Ta den!", f: kort([["👀"], "→", ["📖"], "→", ["😀"]]) },
    { t: "Bøker om det samme står ofte sammen. Fortellinger står etter **etternavnet** til forfatteren: A først, Å til slutt.", f: F.brikker(["Ås", "Bo", "Li"], { s: 24, farger: ["graa", "graa", "graa"], anim: false }) + F.brikker(["Bo", "Li", "Ås"], { s: 24, farger: ["gronn", "gronn", "gronn"] }) },
    { t: "Finner du ikke det du leter etter? Spør **bibliotekaren**! Bibliotekaren vil gjerne hjelpe deg.", f: snakk([["🧒", "Har du ei bok om drager?"], ["🧑‍🏫", "Ja! Vi har mange!"]]) }
  ],
  oppgave(n, r) {
    const b = r.av(BOK2), t = r.tall(), f = r.av(["bla", "gronn", "rod", "lilla", "rosa"]), fig = bokF(b, f);
    if (t < .16) return { type: "valg", sp: "Hva heter **boka**?", fig, svar: b.t, feil: [b.a, r.av(BOK2.filter(x => x !== b)).t], hint: "Tittelen står øverst på boka.", losning: { t: `Tittelen er **${b.t}**.`, f: fig } };
    if (t < .32) return { type: "valg", sp: "Hvem har **skrevet** boka?", fig, svar: b.a, feil: n < 3 ? [b.t] : [b.t, r.av(BOK2.filter(x => x !== b)).a], hint: "Forfatteren er en person. Let etter et navn.", losning: { t: `Forfatteren er **${b.a}**.`, f: fig } };
    if (t < .5) { const navn = r.av(["Maja", "Ali", "Sofie", "Emil", "Zara", "Jon", "Lin", "Omar"]), fe = r.trekk(BOK2.filter(x => x.h !== b.h && !(/Rommet|Natur/.test(x.h) && /Rommet|Natur/.test(b.h))), n < 3 ? 2 : 3); return { type: "valg", sp: `${navn} vil lese om **${b.o}**. Hvilken bok passer?`, svar: b.t, feil: fe.map(x => x.t), hint: "Les titlene. Hva handler hver bok om?", losning: { t: `**${b.t}** handler om ${b.o}.`, f: fig } }; }
    if (t < .64) { const h = r.trekk(["Dyr", r.av(["Eventyr", "Moro"]), "Sport"], n < 3 ? 2 : 3), v = h.flatMap((q, i) => r.trekk(BOK2.filter(x => x.h === q), 2).map(x => [x.t, i])); return { type: "sorter", sp: "Rydd bøkene inn i riktig hylle.", kurver: h.map(q => `${HYL2[q]} ${q}`), ting: r.bland(v), hint: "Les tittelen. Hva tror du boka handler om?", losning: h.map((q, i) => `**${q}**: ${v.filter(x => x[1] === i).map(x => x[0]).join(", ")}`).join("\n") }; }
    if (t < .74 && n > 2) { const l = [], ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZÆØÅ"; r.bland(BOK2).forEach(x => { if (l.length < (n < 5 ? 3 : 4) && !l.some(y => y.en[0] === x.en[0])) l.push(x); }); l.sort((p, q) => ABC.indexOf(p.en[0]) - ABC.indexOf(q.en[0])); return { type: "rekke", sp: "Bøkene skal stå etter **etternavnet**. Hvem står først i hylla?", svar: l.map(x => `${x.en}, ${x.a.split(" ")[0]}`), hint: "Se på den første bokstaven. Hvem kommer først i alfabetet?", losning: `I alfabetet kommer ${l.map(x => `**${x.en[0]}**`).join(", så ")}.` }; }
    if (t < .86) { const [q, j, h] = r.av(BIB2); return JN(q, j === "j", `${j === "j" ? "Ja" : "Nei"}. ${h.replace(/^Ja[.,] /, "")}`.replace(/\. ([a-zæøå])/, (_, c) => ". " + c.toUpperCase()), "Tenk på hva et bibliotek er til."); }
    if (t < .92 && n < 5) { const L = n < 3 ? [0, 2, 3, 4].map(i => LAAN2[i]) : LAAN2; return { type: "rekke", sp: "Du skal låne ei bok. Hva gjør du først?", svar: L, hint: "Du må finne boka før du kan låne den.", losning: L.map((x, i) => `${i + 1}. ${x}`).join("\n") }; }
    const [o, s] = r.av(DEL2.slice(0, n < 3 ? 6 : 9)); return { type: "valg", sp: `Hva er **${o}**?`, svar: stor1(s), feil: r.trekk(DEL2.filter(x => x[0] !== o && !(/siden/.test(x[0]) && /siden/.test(o))), 2).map(x => stor1(x[1])), hint: "Tenk på ei bok du har hjemme.", losning: `**${stor1(o)}** er ${s.replace("her står det ofte", "der det ofte står")}.` };
  }
});

/* ---------- Ord som varmer ---------- */
// det som skjer | godt å si | ikke godt å si | hvorfor det første er bedre
const VARM2 = linjer(`Lillebror har tegnet en hund. Den ligner mest på en potet.|Så fine farger du har brukt!|Det der er jo ikke en hund.|Lillebror har gjort sitt beste. Si noe som er sant og fint.
Emil snubler så maten faller på gulvet.|Går det bra? Jeg kan hjelpe deg.|Så klønete du er! Nå må du tørke.|Emil er flau fra før. Hjelp gjør det bedre.
Noor har fått nye briller.|Så fine de er på deg!|Du så bedre ut før.|Det kan være litt skummelt å vise fram noe nytt.
Laget ditt tapte. Keeperen er lei seg.|Du sto bra i mål i dag!|Vi tapte på grunn av deg.|Et lag vinner og taper sammen.
En ny elev står alene i skolegården.|Vil du være med oss?|Hvorfor står du der?|Det er godt å bli spurt når man er ny.
Vennen din leser høyt og leser feil.|Ta den tida du trenger.|Kan du ikke lese ordentlig?|Alle leser feil noen ganger. Ro hjelper.
Søsteren din har grått.|Vil du fortelle hva som skjedde?|Slutt å sutre! Det er jo ingenting.|Det er godt når noen bryr seg.
Du dultet borti noen i køen.|Unnskyld, det var ikke meningen.|Flytt deg, da! Du sto i veien.|«Unnskyld» viser at du bryr deg.
Mormor har strikket en genser. Den klør litt.|Takk for at du strikket til meg!|Æsj, den klør! Jeg vil ikke ha den.|Mormor har brukt mange timer på genseren.
Kompisen din tør ikke å hoppe.|Skal jeg holde deg i hånda?|Feiging! Alle andre tør jo.|Vi blir modigere når noen hjelper.
Jenny vil leke noe annet enn deg.|Kan vi leke ditt først og så mitt?|Da er du ikke vennen min.|Da får begge leke det de vil.
Amir sier at han savner bestefar.|Vil du fortelle om ham?|Det går vel over.|Å lytte er ofte den beste hjelpen.
Pappa har laget en ny middag. Du liker den ikke så godt.|Takk for maten. Jeg liker potetene best.|Dette var ekkelt! Kan vi få pizza i stedet?|Du kan være både ærlig og snill.
Noen har glemt lua si på bussen.|Se, du glemte lua di! Her er den.|Så dum du er som glemmer ting.|Alle glemmer noe av og til.
Naboen har måkt snø for dere.|Tusen takk for hjelpen!|Du glemte et hjørne der borte.|Folk blir glade når de får takk.
Vennen din vant løpet, og du ble nummer to.|Gratulerer! Så rask du var!|Du jukset sikkert. Jeg er raskest!|Du kan være skuffet og snill samtidig.
Ida har fått klippet håret kort.|Kult! Er det deilig å ha det kort?|Du var finere før.|Ida blir glad når noen liker håret.
Broren din prøver å knyte skolissene for første gang.|Nesten! Prøv en gang til.|Det klarer du aldri.|Ordet «nesten» gir lyst til å prøve igjen.
En i klassen snakker et annet språk hjemme.|Så kult! Kan du lære meg et ord?|Snakk ordentlig, så vi skjønner deg!|Det er fint å kunne flere språk.
Du er sint fordi Leo tok ballen din.|Jeg blir sint når du tar ballen min.|Du er teit! Nå er du ikke vennen min.|Da skjønner Leo hva som er galt.`);
// brå beskjed | samme beskjed på en vennlig måte
const MYK2 = linjer(`Flytt deg!|Kan du flytte deg litt?
Gi meg saltet!|Kan du sende meg saltet, er du snill?
Vær stille!|Kan dere snakke litt lavere?
Kom hit nå!|Kan du komme hit et øyeblikk?
Ikke rør tegningen min!|Fint om du lar tegningen min være.
Det er min tur!|Er det min tur snart?
Lukk døra!|Kan du lukke døra etter deg?
Hjelp meg!|Kan du hjelpe meg litt?`);
const TONE2 = linjer(`Jeg er så glad i deg.|💛
Du er flink til å trøste.|💛
Vi savnet deg i går!|💛
Det var gøy å leke med deg.|💛
Jeg liker latteren din.|💛
Kom, det er plass til deg her.|💛
Du klarte det!|💛
Takk for at du ventet på meg.|💛
Ingen vil leke med deg.|💔
Du er dårlig til alt.|💔
Du får ikke være med.|💔
Ha-ha, du kan jo ingenting!|💔
Jeg bryr meg ikke om deg.|💔
Den tegningen er stygg.|💔
Du er ikke vennen min.|💔`);
ferdighet({
  id: "l2-ordkraft", fag: "lesing", trinn: 2, kap: "Ord mellom oss", navn: "Ord som varmer", ikon: "💛", om: "Ord kan gjøre noen glade eller lei seg. Hva velger du å si?",
  forklar: () => [
    { t: "Ord er små, men sterke. Noen ord **varmer**. Andre ord **stikker**.", f: snakk([["🧒", "Så fint du synger!"], ["😊", "Tusen takk!"]]) },
    { t: "Før du sier noe, kan du spørre deg selv: Hvordan ville **jeg** hatt det hvis noen sa det til meg?", f: kort([["🤔"], "→", ["💬"], "→", ["😊"]]) },
    { t: "Du kan si det samme på to måter. «Flytt deg!» eller «Kan du flytte deg litt?» Hva hører du helst?", f: snakk([["😠", "Flytt deg!"], ["🙂", "Kan du flytte deg litt?"]]) },
    { t: "Er du sint? Det er lov. Si hva **du** føler: «Jeg blir lei meg når …» Da forstår den andre bedre.", f: snakk([["👧", "Jeg blir lei meg når du tar ballen."], ["👦", "Å! Unnskyld."]]) },
    { t: "Sa du noe som såret? Alle gjør det av og til. Et ekte **unnskyld** kan reparere mye.", f: kort([["💔"], "→", ["💬", "unnskyld"], "→", ["❤️‍🩹"]], { s: 20 }) }
  ],
  oppgave(n, r) {
    const x = r.av(vindu(VARM2, n, .7)), t = r.tall(), hint = "Tenk at det er deg det gjelder. Hva ville du likt å høre?", los = { t: `**«${x[1]}»** ${x[3]}`, f: em("💛") };
    if (t < .34) return { type: "valg", sp: `${x[0]}\n**Hva er godt å si?**`, svar: x[1], feil: [x[2], ...(n > 2 ? [r.av(VARM2.filter(y => y !== x))[2]] : [])], hint, losning: los };
    if (t < .5) return { type: "valg", sp: `${x[0]}\nNoen sier: «${x[1]}» **Hvorfor er det bra?**`, svar: x[3], feil: r.trekk(["Da får du alltid en premie etterpå.", "Det er det korteste du kan si.", "Ordene rimer på hverandre.", "Da slipper du å tenke på andre.", "Da må den andre gi deg noe tilbake.", "Det må man si på mandager.", "Da slutter den andre å snakke til deg."], 2), hint: "Hvordan har den andre det?", losning: x[3] };
    if (t < .68) { const g = r.trekk(TONE2.filter(y => y[1] === "💛"), n < 3 ? 2 : 3), d = r.trekk(TONE2.filter(y => y[1] !== "💛"), n < 3 ? 2 : 3); return { type: "sorter", sp: "Hvordan kjennes det å høre dette?", kurver: ["Det varmer 💛", "Det stikker 💔"], ting: r.bland([...g.map(y => [y[0], 0]), ...d.map(y => [y[0], 1])]), hint: "Tenk at noen sier det til deg.", losning: `Varmer: ${g.map(y => y[0]).join(" ")}` }; }
    if (t < .85) { const [a, b] = r.av(MYK2); return r.sjanse(.5) ? { type: "valg", sp: `«${a}» Hvordan kan du si det på en **vennligere** måte?`, svar: b, feil: [`${a} Hører du?`, ...r.trekk(MYK2.filter(y => y[0] !== a), 1).map(y => y[1])], hint: "Beskjeden skal være den samme, bare snillere.", losning: `**«${b}»** Den andre skjønner det samme, men blir ikke lei seg.` } : (p => ({ type: "par", sp: "Hvilke beskjeder betyr det samme? Til høyre er de sagt på en vennlig måte.", par: p.map(y => [y[0], y[1]]), hint: "Se etter det samme ordet på begge sider.", losning: p.map(y => `${y[0]} → **${y[1]}**`).join("\n") }))(r.trekk(MYK2, n < 3 ? 2 : 3)); }
    const v = r.trekk(TONE2.filter(y => y[1] === "💛"), 1)[0], s = r.trekk(TONE2.filter(y => y[1] !== "💛"), 1)[0], god = r.sjanse(.5); return { type: "valg", sp: `Noen sier til Kim: «${god ? v[0] : s[0]}» Hvordan tror du Kim får det?`, svar: god ? { f: em("😊"), t: "glad" } : { f: em("😢"), t: "lei seg" }, feil: god ? [{ f: em("😢"), t: "lei seg" }, { f: em("😨"), t: "redd" }] : [{ f: em("😊"), t: "glad" }, { f: em("🤩"), t: "stolt" }], hint, losning: god ? "Slike ord varmer. Da blir de fleste **glade**." : "Slike ord stikker. Da blir de fleste **lei seg**." };
  }
});

/* ---------- Snakke sammen ---------- */
// mening | god grunn | noe som ikke er en grunn
const GRUNN2 = linjer(`Jeg liker sommeren best|fordi da er det lang ferie|og vinteren kommer etter høsten
Vi bør gå på tur i dag|fordi i morgen skal det regne|og jeg heter Per
Hund er et fint kjæledyr|fordi den vil være med på tur|og en hund har fire bein
Jeg vil ha lengre friminutt|fordi vi trenger tid til å leke|og friminutt er et langt ord
Vi bør ha på oss hjelm|fordi den passer på hodet hvis vi faller|og hjelmen min er rød
Jeg liker denne boka|fordi den er både skummel og morsom|og den ligger på bordet
Vi bør sortere søppel|fordi da kan ting brukes på nytt|og søppelbøtta er grønn
Jeg vil bytte plass|fordi jeg ikke ser tavla herfra|og stolen er av tre
Vi bør spise frokost|fordi vi trenger energi til å lære|og melk er hvitt
Jeg vil lære å svømme|fordi da er jeg tryggere i vannet|og vann er vått
Vi bør invitere hele klassen|fordi ingen skal føle seg utenfor|og klassen er i andre etasje
Katter er best|fordi de er myke og maler|og en katt heter pus
Vi bør dra til biblioteket|fordi der kan vi velge blant mange bøker|og biblioteket har dører
Jeg vil ikke leke krig|fordi jeg blir redd av det|og klokka er to
Det bør være stille når vi leser|fordi da er det lettere å tenke|og boka har sider
Jeg synes vi skal dele kaka i fire|fordi da får alle like mye|og kaka er rund`);
const LYTT2 = deler("Du ser på den som snakker.|Du venter til den andre er ferdig.|Du spør om det du lurer på.|Du nikker og viser at du følger med.|Du rekker opp hånda i klassen.|Du husker hva den andre sa."), UL2 = deler("Du avbryter.|Du snakker høyere enn alle andre.|Du leker med noe annet og hører ikke etter.|Du ler av det den andre mener.|Du går midt i setningen.|Du snakker hele tida selv.");
const TUR2 = linjer(`👧 Hva gjorde du i helga?|👦 Jeg var på hytta.|👧 Så gøy! Hva gjorde du der?|👦 Jeg lærte å fiske.
👦 Kan jeg være med?|👧 Ja! Du kan være keeper.|👦 Fint! Hvor er målet?|👧 Der borte, ved treet.
👵 Er du sulten?|🧒 Ja, veldig!|👵 Vil du ha suppe eller brød?|🧒 Suppe, takk.
👧 Har du sett boka mi?|👦 Hvordan ser den ut?|👧 Den er blå, med en drage på.|👦 Den ligger under stolen din!
🧒 Hvorfor er du lei deg?|👧 Jeg har mistet votten min.|🧒 Skal vi lete sammen?|👧 Ja, takk!
👨 Hvordan var det på skolen?|👧 Bra! Vi laget en vulkan.|👨 Oi! Hvordan gjorde dere det?|👧 Med natron og eddik.
👦 Jeg synes vi skal spille kort.|👧 Jeg vil heller tegne.|👦 Kan vi gjøre begge deler?|👧 Ja! Kort først, så tegning.
👩 Hallo, det er Kari.|🧒 Hei! Dette er Jon. Er mamma der?|👩 Ja, vent litt, så henter jeg henne.|🧒 Tusen takk!`);
const ENIG2 = linjer(`Jeg er ikke enig, men jeg skjønner hva du mener.|1
Godt poeng! Det hadde jeg ikke tenkt på.|1
Kan du forklare litt mer?|1
Jeg mener noe annet, fordi jeg har prøvd det.|1
Jeg er enig med deg.|1
Nå vil jeg gjerne si noe.|1
Du tar feil, så hold munn.|0
Det var det dummeste jeg har hørt.|0
Ingen bryr seg om hva du mener.|0
Bla, bla, bla!|0
Hysj, nå er det bare jeg som snakker!|0`);
ferdighet({
  id: "l2-samtale", fag: "lesing", trinn: 2, kap: "Ord mellom oss", navn: "Snakke sammen", ikon: "💬", om: "Lytt, vent på tur og si hvorfor du mener det du mener.",
  forklar: () => [
    { t: "En samtale er som å kaste ball. Først har **du** ballen. Så kaster du den til den andre.", f: snakk([["👧", "Hva liker du best?"], ["👦", "Is! Hva med deg?"]]) },
    { t: "Den som **lytter**, har også en viktig jobb. Se på den som snakker. Vent til det er din tur.", f: kort([["👂", "lytt"], ["✋", "vent"], ["💬", "snakk"]]) },
    { t: "Når du mener noe, si **hvorfor**. Da skjønner andre hva du tenker. Bruk ordet **fordi**.", f: snakk([["🧒", "Vi bør gå ut, fordi sola skinner."]]) },
    { t: "«Jeg liker is, og is er kaldt.» Er det en grunn? Nei! Grunnen må svare på **hvorfor**.", f: kort([["❓", [["hvorfor?", "bla"]]], "→", ["💡", [["fordi …", "gronn"]]]]) },
    { t: "Er dere uenige? Det er helt greit! Si «Jeg mener noe annet» i stedet for «Du er dum».", f: snakk([["👦", "Hund er best."], ["👧", "Jeg mener noe annet!"]]) }
  ],
  oppgave(n, r) {
    const [m, g, u] = r.av(vindu(GRUNN2, n, .65)), t = r.tall(), los = `**${m}, ${g}.** Det svarer på «hvorfor».`;
    if (t < .3) return { type: "valg", sp: `«${m}.» Hva er en god **grunn**?`, svar: stor1(g) + ".", feil: (n < 3 ? [u] : [u, r.av(GRUNN2.filter(x => x[0] !== m))[2]].map(q => q.replace("og ", "fordi "))).map(q => stor1(q) + "."), hint: n < 3 ? "Hvilket svar passer etter spørsmålet «hvorfor?»" : "Alle begynner med «fordi». Men hvilken grunn handler om det du mener?", losning: n < 3 ? los : `**${m}, ${g}.** Det er en ordentlig grunn.` };
    if (t < .48) { const p = r.trekk(vindu(GRUNN2, n, .65), n < 3 ? 2 : 3); return { type: "par", sp: "Finn grunnen som passer til det de mener.", par: p.map(x => [`${x[0]} …`, `… ${x[1]}.`]), hint: "Les dem sammen. Henger det på greip?", losning: p.map(x => `${x[0]} **${x[1]}**.`).join("\n") }; }
    if (t < .63) { const a = r.trekk(LYTT2, n < 3 ? 2 : 3), b = r.trekk(UL2, n < 3 ? 2 : 3); return { type: "sorter", sp: "Hva gjør en god lytter?", kurver: ["👂 God lytter", "🙉 Ikke så lurt"], ting: r.bland([...a.map(x => [x, 0]), ...b.map(x => [x, 1])]), hint: "Tenk på hvordan du vil at andre skal høre på deg.", losning: `En god lytter: ${a.join(" ")}` }; }
    if (t < .82) { const s = r.av(TUR2); if (r.sjanse(.5)) { const i = r.hel(1, 3); return { type: "valg", sp: "Hva passer best i samtalen?", fig: snakk(s.map((x, j) => [x.split(" ")[0], j === i ? "…" : x.slice(x.indexOf(" ") + 1)]), { p: .5 }), svar: s[i].slice(s[i].indexOf(" ") + 1), feil: r.trekk(TUR2.filter(x => x !== s && !/takk|👧 Ja|🧒 Ja|👦 Ja/i.test(x[i])), 2).map(x => x[i].slice(x[i].indexOf(" ") + 1)), hint: "Les det som står før og etter.", losning: s.join("\n") }; } return { type: "rekke", sp: "Samtalen har stokket seg. Hvem snakker først?", svar: s, hint: "Finn spørsmålene. Hvilket svar hører til?", losning: s.join("\n") }; }
    const a = r.trekk(ENIG2.filter(x => x[1] === "1"), n < 3 ? 1 : 2), b = r.trekk(ENIG2.filter(x => x[1] === "0"), 2); return { type: "flervalg", sp: "Du er med i en samtale. Hva kan du si, så alle har det bra?", riktige: a.map(x => x[0]), feil: b.map(x => x[0]), hint: "Det er lov å være uenig. Men hvordan sier du det?", losning: a.map(x => `«${x[0]}»`).join(" ") + " Slik kan alle være med videre." };
  }
});

/* ---------- Dikt ---------- */
// l linjer, r rimord to og to, m stemning, sp spørsmål, ja/nei ting til en tegning
const DIKT2 = [
  { t: "Regnværsdag", e: "🌧️", l: deler("Plask! sier støvelen. Plask! sier jeg.|Nå går vi i dammene nedover vei.|Regnet, det trommer på jakka mi, gul,|og pappa er nesten så våt som en fugl."), r: deler("jeg|vei|gul|fugl"), m: "glad", sp: [V("Hvor går de?", "I dammer på veien", "I skogen|På stranda", "Det står: «Nå går vi i dammene nedover vei.»"), V("Hvem er nesten så våt som en fugl?", "Pappa", "Støvelen|Mamma", "Det står i den siste linja.")], ja: deler("🌧️ regn|🥾 støvler|🧥 gul jakke"), nei: deler("⛄ snømann|🌵 kaktus") },
  { t: "Sokken", e: "🧦", l: deler("Jeg hadde to sokker. Nå finner jeg bare|den ene. Den andre er tatt av en hare!|Han bruker den nå som en stripete lue|og hopper omkring på den grønneste tue."), r: deler("bare|hare|lue|tue"), m: "morsom", sp: [V("Hvem har tatt sokken?", "En hare", "En hund|En bror", "Det står: «Den andre er tatt av en hare!»"), V("Hva bruker han sokken til?", "Lue", "Sekk|Seng", "Det står: «Han bruker den nå som en stripete lue.»")], ja: deler("🐇 hare|🧦 sokk|🌿 grønn tue"), nei: deler("🚗 bil|🐋 hval") },
  { t: "God natt, by", e: "🌃", l: deler("Nå slukkes det lys etter lys i vår by.|En måne har krøpet i seng i en sky.|En buss kjører tom gjennom gata og hjem,|og stjernene teller til femti og fem."), r: deler("by|sky|hjem|fem"), m: "rolig", sp: [V("Når på døgnet er det?", "Om natta", "Om morgenen|Midt på dagen", "Lysene slukkes, og vi ser månen og stjernene.", "Hva ser du på himmelen i diktet?"), V("Hvor er månen?", "Bak en sky", "I bussen|Under senga", "«En måne har krøpet i seng i en sky.» Det betyr at skyen skjuler den.")], ja: deler("🌙 måne|🚌 buss|⭐ stjerner"), nei: deler("☀️ sol|🏖️ strand") },
  { t: "Lyden i trappa", e: "🪜", l: deler("Det knirker i trappa når klokka er ti.|Hvem er det som lister seg stille forbi?|Jeg kikker på gløtt fra min varmeste krok.|Det er bare farmor som henter en bok!"), r: deler("ti|forbi|krok|bok"), m: "spennende", sp: [V("Hvem var det i trappa?", "Farmor", "En tyv|Katten", "Det står i den siste linja."), V("Hva skulle hun?", "Hente en bok", "Lage mat|Pusse trappa", "Det står: «... farmor som henter en bok!»")], ja: deler("👵 farmor|📕 bok|🕙 klokke"), nei: deler("🌞 sol|🐘 elefant") },
  { t: "Vennen min", e: "👭", l: deler("Min venn kan slå kråke og hinke og le,|og bygge en hule høyt oppe i et tre.|Vi deler en bolle, vi deler ei hytte,|og er jeg litt trist, ja, da kan hun lytte."), r: deler("le|tre|hytte|lytte"), m: "glad", sp: [FL("Hva gjør de to vennene sammen?", "Deler en bolle|Deler ei hytte", "Kjører buss|Krangler", "Det står: «Vi deler en bolle, vi deler ei hytte.»"), V("Hva gjør vennen når jeg er trist?", "Lytter", "Går hjem|Slår kråke", "Det står: «... er jeg litt trist, ja, da kan hun lytte.»")], ja: deler("🌳 hule i et tre|👭 to venner|🥯 bolle"), nei: deler("🐧 pingvin|🚀 rakett") },
  { t: "Per har flyttet", e: "📦", l: deler("Nå er det så stille i huset til Per.|Han flyttet i går, så han bor ikke her.|Jeg sparker en ball mot en vegg uten lyst,|og kjenner en klump både i hals og i bryst."), r: deler("Per|her|lyst|bryst"), m: "trist", sp: [V("Hvorfor er det stille i huset til Per?", "Han har flyttet", "Han sover|Han er på skolen", "Det står: «Han flyttet i går.»"), V("Hvordan har jeg-et i diktet det?", "Er lei seg og savner Per", "Er glad for å slippe Per|Er sulten", "En klump i halsen er en følelse mange får når de er lei seg.", "Hva betyr det å ha en klump i halsen?")], ja: deler("🏠 tomt hus|⚽ ball|😢 trist barn"), nei: deler("🎉 fest|🐬 delfin") },
  { t: "Snøfnugget", e: "❄️", l: deler("Et snøfnugg kom dalende ned på min vott.|Det hadde seks armer, så fint og så smått.|Jeg ville ta med det og vise det fram,|men inne ble snøfnugget bare en dam."), r: deler("vott|smått|fram|dam"), m: "rolig", sp: [TA("Hvor mange armer hadde snøfnugget?", 6, "Det står: «Det hadde **seks** armer.»"), V("Hva skjedde med snøfnugget inne?", "Det smeltet", "Det fløy bort|Det vokste", "«... ble snøfnugget bare en dam.» Snø smelter når det er varmt.", "Hva blir snø til når det er varmt?")], ja: deler("❄️ snøfnugg|🧤 vott|💧 liten dam"), nei: deler("🐝 bie|🌻 solsikke") },
  { t: "Elefanten på sykkel", e: "🐘", l: deler("En elefant syklet en tur gjennom byen.|Han ringte med bjella og vinket til skyen.|Da punkterte dekket. Det smalt, og det pep!|Nå drar han den hjem etter seg i et rep."), r: deler("byen|skyen|pep|rep"), m: "morsom", sp: [V("Hva gikk galt?", "Sykkelen punkterte", "Elefanten sovnet|Det begynte å regne", "Det står: «Da punkterte dekket.»"), V("Hvordan får han sykkelen hjem?", "Han drar den i et rep", "Han sykler|Han tar bussen", "Et **rep** er et tau. Han drar sykkelen etter seg.")], ja: deler("🐘 elefant|🚲 sykkel|🏙️ by"), nei: deler("🌊 hav|🎄 juletre") },
  { t: "Hestehoven", e: "🌼", l: deler("«Hei!» sa en hestehov, liten og gul.|«Jeg har sovet i jorda helt siden jul!»|Nå våkner en maur, og nå synger en trost.|«Ha det!» sa sola til snø og til frost."), r: deler("gul|jul|trost|frost"), m: "glad", sp: [V("Hvilken årstid kommer?", "Våren", "Høsten|Vinteren", "Hestehoven blomstrer om våren, og snøen forsvinner.", "Når kommer de første blomstene?"), V("Hva er en hestehov i diktet?", "En blomst", "Foten til en hest|En maur", "Den er liten og gul og har sovet i jorda. Det er en blomst!", "Hva er lite og gult og vokser i jorda?")], ja: deler("🌼 gul blomst|🐜 maur|🐦 fugl"), nei: deler("🎃 gresskar|⛷️ skiløper") },
  { t: "Mørket", e: "🌌", l: deler("Er mørket så farlig? Nei, hør hva jeg fant:|Det er som et teppe med stjerner på kant.|Det dekker de trøtte, de små og de store,|og brer seg så mykt over skog og på jorde."), r: deler("fant|kant|store|jorde"), m: "rolig", sp: [V("Hva ligner mørket på?", "Et teppe", "En ulv|En vegg", "Det står: «Det er som et teppe med stjerner på kant.»"), JN("Synes den som snakker, at mørket er farlig?", false, "Nei. Mørket er mykt og dekker alle som er trøtte.")], ja: deler("⭐ stjerner|🌲 skog|😴 en som sover"), nei: deler("🌞 sol|🏊 svømmer") },
  { t: "Pannekaker", e: "🥞", l: deler("Det freser i panna, det lukter så godt.|Vi steker så høyt som et tårn på et slott!|Den første er min, og den neste er din.|Den siste er skjev, men den er også fin."), r: deler("godt|slott|din|fin"), m: "glad", sp: [V("Hva lager de?", "Pannekaker", "Et slott|Suppe", "Diktet heter «Pannekaker», og de steker i panna."), V("Hva er spesielt med den siste?", "Den er skjev", "Den er svart|Den er blå", "Det står: «Den siste er skjev, men den er også fin.»")], ja: deler("🥞 pannekaker|🍳 steikepanne|😋 en sulten mage"), nei: deler("🦈 hai|🚜 traktor") },
  { t: "Borte i ei bok", e: "📖", l: deler("Jeg satt i en stol, men jeg var ikke her.|Jeg fløy på en drage blant skyer og trær.|Da ropte de «middag!». Jeg lukket min bok,|og vips var jeg hjemme igjen i min krok."), r: deler("her|trær|bok|krok"), m: "glad", sp: [V("Hva gjorde jeg-et egentlig?", "Leste ei bok", "Fløy på en drage|Laget middag", "Hun eller han satt i en stol og leste. Dragen var i boka.", "Hva ble lukket da det var middag?"), V("Hvorfor sluttet lesingen?", "Det var middag", "Boka var kjedelig|Dragen landet", "Det står: «Da ropte de «middag!».»")], ja: deler("📖 bok|🐉 drage|🪑 stol"), nei: deler("🛴 sparkesykkel|🦀 krabbe") },
  { t: "Katten vil ut", e: "🐈", l: deler("Katten vil ut, så jeg åpner en dør.|Da vil den inn igjen, akkurat som før!|Ut og så inn og så ut, sier pus.|Hvem er det egentlig som eier vårt hus?"), r: deler("dør|før|pus|hus"), m: "morsom", sp: [V("Hva vil katten?", "Ut og inn hele tida", "Bare sove|Ha mat", "Det står: «Ut og så inn og så ut, sier pus.»"), V("Hvem bestemmer i huset, tror du?", "Katten", "Hunden|Døra", "Den siste linja er en spøk: Alle må gjøre det katten vil!", "Hvem får viljen sin i diktet?")], ja: deler("🐈 katt|🚪 dør|🏠 hus"), nei: deler("🐊 krokodille|✈️ fly") },
  { t: "Lillesøster", e: "👶", l: deler("Min søster er ny, og hun kan ikke gå.|Og tærne er ti, og de er veldig små.|Hun sover og spiser og gråter og ler.|I dag så hun på meg og smilte litt mer."), r: deler("gå|små|ler|mer"), m: "glad", sp: [V("Hva betyr det at søsteren er «ny»?", "Hun er nettopp født", "Hun er kjøpt i butikken|Hun har nye klær", "Hun kan ikke gå ennå, så hun er en baby.", "Kan hun gå?"), TA("Hvor mange tær har hun?", 10, "Det står: «Og tærne er **ti**.»")], ja: deler("👶 baby|😊 et smil|🦶 små tær"), nei: deler("🦁 løve|🚁 helikopter") },
  { t: "Havet", e: "🌊", l: deler("Havet kan hviske, og havet kan slå.|I dag har det kjole på, skinnende blå.|Det leker med tærne, det ruller en stein,|og gir meg et skjell som er hvitt som et bein."), r: deler("slå|blå|stein|bein"), m: "rolig", sp: [V("Hvordan er havet i dag?", "Rolig og blått", "Vilt og svart|Frosset", "Det har «kjole på, skinnende blå», og det leker med tærne."), V("Hva får jeg-et av havet?", "Et skjell", "En fisk|En kjole", "Det står: «... og gir meg et skjell.»")], ja: deler("🌊 bølger|🐚 skjell|🦶 bare tær"), nei: deler("🐫 kamel|🎿 ski") },
  { t: "Vinden", e: "🌬️", l: deler("«Hu-hei!» sier vinden og rister i trær.|Den stjeler en hatt, og den drar i mine klær.|Den uler i pipa og banker på mur.|Men inne ved ovnen tar vi oss en lur."), r: deler("trær|klær|mur|lur"), m: "spennende", sp: [V("Hva stjeler vinden?", "En hatt", "Et tre|En ovn", "Det står: «Den stjeler en hatt.»"), V("Hva betyr «vi tar oss en lur»?", "Vi sover litt", "Vi leker gjemsel|Vi blåser i et horn", "Å ta en lur er å sove en liten stund.", "Hva passer det å gjøre ved en varm ovn?")], ja: deler("🌳 tre som bøyer seg|🎩 hatt i lufta|🔥 varm ovn"), nei: deler("🏖️ strand|🐠 fisk") }
];
const diktT = (d, skjul = -1) => `<div style="font-weight:700;font-size:20px;line-height:1.6;text-align:left;max-width:460px"><b>${d.e} ${escT(d.t)}</b><br>${d.l.map((q, i) => i === skjul ? `<span style="color:${FARGE.rod}">…</span>` : escT(q)).join("<br>")}</div>`;
const RIMG2 = [["gå", "små", "slå", "blå"], ["vott", "smått", "godt", "slott"], ["Per", "her", "trær", "klær", "ler", "mer"], ["gul", "fugl", "jul"], ["bok", "krok"]];   // rimer på tvers av diktene
const STEM2 = { glad: ["😊", "glad", ["sint", "trist"]], morsom: ["😄", "morsom", ["trist", "sint"]], rolig: ["😌", "rolig", ["sint", "vill"]], trist: ["😢", "trist", ["morsom", "sint"]], spennende: ["😮", "spennende", ["trist", "sint"]] }, STEME2 = { sint: "😠", trist: "😢", vill: "🤪", morsom: "😄" };
const LES2 = { rolig: "Rolig og lavt, nesten som en hvisken", trist: "Sakte, med litt trist stemme", spennende: "Med spenning i stemmen, og en liten pause", morsom: "Med et smil og en lur stemme", glad: "Glad og tydelig" }, IKKEL2 = { rolig: ["Så høyt du kan", "Med sint stemme"], trist: ["Mens du ler høyt", "Fort, som en kommentator"], spennende: ["Gjespende og kjedelig", "Med sint stemme"], morsom: ["Med trist stemme", "Gjespende og kjedelig"], glad: ["Med trist stemme", "Gjespende og kjedelig"] };
ferdighet({
  id: "l2-dikt", fag: "lesing", trinn: 2, kap: "Bøker og dikt", navn: "Les dikt", ikon: "🎵", om: "Les små dikt. Finn rimene, kjenn stemningen og se bildene for deg.",
  forklar: () => [
    { t: "Et **dikt** er korte linjer som klinger sammen. Les det høyt, så hører du musikken i ordene!", f: diktT(DIKT2[2]) },
    { t: "Mange dikt **rimer**. Slutten på linjene høres like ut: by – sky, hjem – fem.", f: F.brikker(["by", "sky"], { farger: ["rod", "rod"], s: 30 }) + F.brikker(["hjem", "fem"], { farger: ["bla", "bla"], s: 30 }) },
    { t: "Hør på **lyden**, ikke bare på bokstavene. «Gul» og «fugl» rimer, selv om de skrives ulikt.", f: kort([["🟡", ["g", ["ul", "rod"]]], ["🐦", ["f", ["ugl", "rod"]]]]) },
    { t: "Et dikt har en **stemning**. Det kan være glad, rolig, trist eller spennende. Les det med stemmen som passer!", f: kort([["😊", "glad"], ["😌", "rolig"], ["😢", "trist"]], { s: 21 }) },
    { t: "Dikt lager bilder med ord. «Månen har krøpet i seng.» Har månen seng? Nei, men du **ser** det for deg! Du kan tegne det, synge det eller spille det.", f: snakk([["🌙", "God natt!"]]) }
  ],
  oppgave(n, r) {
    const d = r.av(DIKT2), t = r.tall(), fig = diktT(d), i = r.hel(0, 1) * 2, a = d.r[i], b = d.r[i + 1], los = { t: `**${stor1(a)}** og **${b}** rimer.`, f: setn([[a, "rod"], "  ", [b, "rod"]], 34) };
    if (t < .27) { const q = r.av(d.sp); return { ...q, fig, losning: { t: q.losning, f: diktT(d) }, hint: q.hint === HT ? "Les diktet en gang til, og let etter svaret." : q.hint }; }
    if (t < .42) return { type: "valg", sp: `Hvilket ord rimer på **${a}** i diktet?`, fig, svar: b, feil: r.trekk(d.r.filter(x => x !== a && x !== b), 2), hint: "Se på det siste ordet i linjene. Si dem høyt.", losning: los };
    if (t < .54) { const [e, m, f] = STEM2[d.m]; return { type: "valg", sp: "Hvilken **stemning** er det i diktet?", fig, svar: { f: em(e), t: m }, feil: f.map(x => ({ f: em(STEME2[x]), t: x })), hint: "Hvordan kjennes det inni deg når du leser det?", losning: { t: `Diktet er mest **${{ glad: "gladt", morsom: "morsomt" }[m] || m}**.`, f: diktT(d) } }; }
    if (t < .64) return { type: "valg", sp: "Du skal lese diktet høyt for noen. Hvilken stemme passer?", fig, svar: LES2[d.m], feil: IKKEL2[d.m], hint: "Tenk på stemningen i diktet.", losning: `${LES2[d.m]}. Da hører de andre stemningen i diktet.` };
    if (t < .76) return { type: "flervalg", sp: "Du skal tegne diktet. Hva passer på tegningen?", fig, riktige: d.ja.slice(0, n < 3 ? 2 : 3), feil: d.nei, hint: "Hva står det om i diktet?", losning: `${stor1(og(d.ja.map(x => x.slice(x.indexOf(" ") + 1))))} passer. Tegn det gjerne på et ark!` };
    if (t < .88 && n > 1) return { type: "valg", sp: "Den siste linja mangler. Hvilken passer?", fig: diktT(d, 3), svar: d.l[3], feil: r.trekk(DIKT2.filter(x => x !== d && !x.r.includes(d.r[2])), n < 4 ? 1 : 2).map(x => x.l[3]), hint: `Linja må rime på **${d.r[2]}**.`, losning: { t: `**${stor1(d.r[2])}** og **${d.r[3]}** rimer.`, f: diktT(d) } };
    if (t < .94) { const v = r.trekk(DIKT2.filter(x => !x.r.some(y => d.r.includes(y)) && !RIMG2.some(g => g.includes(x.r[0]) && d.r.some(y => g.includes(y)))), 1)[0]; return { type: "par", sp: "Finn ordene som rimer. Si dem høyt.", par: [[d.r[0], d.r[1]], [d.r[2], d.r[3]], ...(n < 3 ? [] : [[v.r[0], v.r[1]]])], hint: "Hør på slutten av ordet.", losning: `${d.r[0]} – ${d.r[1]}, ${d.r[2]} – ${d.r[3]}` + (n < 3 ? "" : `, ${v.r[0]} – ${v.r[1]}`) }; }
    return { type: "rekke", sp: "Diktet er i rot. Sett linjene i riktig rekkefølge.", fig: em(d.e, 50), svar: d.l, hint: `Det begynner slik: ${d.l[0]} To og to linjer rimer.`, losning: { t: "Slik er diktet:", f: diktT(d) } };
  }
});

/* ---------- Rare uttrykk ---------- */
// uttrykk | betydning | feil | feil | bilde | eksempel
const UTR2 = linjer(`Det bøtter ned!|Det regner kjempemye|Noen kaster bøtter|Det er pent vær|🌧️|Ta på regntøy, for det bøtter ned!
Å ha sommerfugler i magen|Å være spent og nervøs|Å være glad i insekter|Å ha spist insekter|🦋|Jeg skal synge foran alle. Jeg har sommerfugler i magen.
Å spisse ørene|Å lytte ekstra godt|Å få spisse ører|Å stikke hull i ørene|👂|Spiss ørene! Nå kommer beskjeden.
Å gi en hjelpende hånd|Å hjelpe noen|Å låne bort hånda|Å vinke|🤝|Mia ga en hjelpende hånd da vi flyttet.
Å stå opp med feil bein|Å være sur om morgenen|Å ha vondt i det ene beinet|Å sove i feil seng|🦶|Storebror er sur. Han har visst stått opp med feil bein.
Å holde tett|Å ikke si det til noen|Å holde hardt rundt noen|Å lukke vinduet|🤐|Du kan fortelle meg det. Jeg holder tett.
Å ha grønne fingre|Å være flink med planter|Å ha malt på fingrene|Å være kald|🌱|Mormor har grønne fingre. Alt vokser hos henne!
Å legge hodet i bløt|Å tenke lenge på noe|Å vaske håret lenge|Å dykke|🤔|Vi må legge hodet i bløt for å finne på noe lurt.
Å holde øye med noe|Å passe på noe|Å ta på øyet|Å lukke øynene|👁️|Kan du holde øye med sekken min?
Å gå i surr|Å bli forvirret|Å gå i ring|Å lage lyd som en bie|😵‍💫|Det var så mange tall at jeg gikk i surr.
Å være i den sjuende himmel|Å være kjempeglad|Å fly høyt over skyene|Å sove|🥰|Da jeg fikk hund, var jeg i den sjuende himmel!
Å bite i det sure eplet|Å gjøre noe man ikke har lyst til|Å spise frukt|Å få vondt i tennene|🍏|Jeg måtte bite i det sure eplet og rydde rommet.
Å ha det som plommen i egget|Å ha det veldig godt|Å være klemt inne i et egg|Å spise frokost|🥚|Under teppet med kakao har jeg det som plommen i egget.
Å snakke i munnen på hverandre|Å snakke samtidig|Å snakke med mat i munnen|Å gå til tannlegen|🗣️|Ingen hørte noe, for alle snakket i munnen på hverandre.
Å falle i søvn|Å begynne å sove|Å ramle ut av senga|Å våkne|😴|Lillebror falt i søvn i bilen.
Å gjøre noe på null komma niks|Å gjøre noe veldig fort|Å få null poeng|Å gjøre ingenting|⏱️|Vi ryddet på null komma niks!
Å kaste bort tida|Å bruke tid på noe unyttig|Å kaste klokka i søppelet|Å vinne en konkurranse|⏳|Kom igjen, ikke kast bort tida!
Å ha mye på hjertet|Å ha mye å fortelle|Å være tung|Å ha på seg mange klær|❤️|Farfar hadde mye på hjertet da han ringte.`);
// sammenlikning med hull | ordet | to som ikke passer | hva det betyr | bilde
const SOM2 = linjer(`rask som et|lyn|fjell|hus|veldig rask|⚡
sulten som en|ulv|lampe|sky|veldig sulten|🐺
stille som ei|mus|tromme|sag|helt stille|🐭
lett som ei|fjær|bok|trapp|veldig lett|🪶
sterk som en|bjørn|sommerfugl|pinne|veldig sterk|🐻
hvit som|snø|kull|gress|helt hvit|❄️
rød som en|tomat|agurk|gris|helt rød|🍅
lur som en|rev|stein|potet|veldig lur|🦊
kald som|is|suppe|ild|veldig kald|🧊
hard som|stein|smør|bomull|veldig hard|🪨
frisk som en|fisk|sokk|gaffel|helt frisk|🐟
klok som ei|ugle|bøtte|skje|veldig klok|🦉
flat som ei|pannekake|kule|bøtte|helt flat|🥞
treg som en|snegle|rakett|gepard|veldig treg|🐌
søt som|sukker|salt|sitron|veldig søt|🍬
svart som|natta|melk|snø|helt svart|🌑`);
const STRID2 = [["ulv", "bjørn"], ["snø", "is"], ["is", "stein"]];   // «sulten som en bjørn» og «kald som snø» går også an, så disse står aldri i samme oppgave
ferdighet({
  id: "l2-uttrykk", fag: "lesing", trinn: 2, kap: "Ord og betydning", navn: "Rare uttrykk", ikon: "🦋", om: "Sommerfugler i magen? Finn ut hva folk egentlig mener.",
  forklar: () => [
    { t: "Noen ganger sier vi noe som ikke betyr akkurat det vi sier. Det heter **uttrykk**.", f: snakk([["🧒", "Jeg har sommerfugler i magen!"], ["🐶", "Har du spist dem?"]]) },
    { t: "Sommerfugler i magen betyr at du er **spent**. Det kribler inni deg, som små vinger.", f: kort([["🦋"], "→", ["😬", "spent"]]) },
    { t: "Vi **sammenlikner** også: «Rask som et lyn.» Lynet er veldig raskt. Da vet alle hvor raskt det gikk.", f: kort([["🏃"], "=", ["⚡"]]) },
    { t: "Triks: Se på resten av setningen. «Ta på regntøy, for det **bøtter ned**!» Da skjønner du at det regner mye.", f: snakk([["👵", "Ta på regntøy! Det bøtter ned!"]]) },
    { t: "Vanlig feil: å tro at det er sant, ord for ord. Tenk: Hva **mener** personen?", f: kort([["🪣", [["nei!", "rod"]]], ["🌧️", [["ja!", "gronn"]]]]) }
  ],
  oppgave(n, r) {
    const t = r.tall(), [u, b, f1, f2, e, x] = r.av(vindu(UTR2, n, .65)), [s, o, g1, g2, bt, em1] = r.av(vindu(SOM2, n, .65)), los = { t: `«${u.replace(/!$/, "")}» betyr **${liten1(b)}**.`, f: em(e) };
    if (t < .3) return { type: "valg", sp: `«${x}» Hva betyr det?`, fig: storT(u.replace(/^Å /, "å "), 26), svar: b, feil: [f1, f2], hint: "Les hele setningen. Hva mener personen egentlig?", losning: los };
    if (t < .45) { const p = r.trekk(vindu(UTR2, n, .65), n < 3 ? 2 : 3); return { type: "par", sp: "Hva betyr uttrykkene?", par: p.map(y => [y[0], y[1]]), hint: "Begynn med det du har hørt før.", losning: p.map(y => `«${y[0]}» = **${liten1(y[1])}**`).join("\n") }; }
    if (t < .72) return { type: "fyll", sp: "Hvilket ord passer?", tekst: `Så ${s.replace(/ som.*/, "")}! Du er ${s} [${o}|${g1}|${g2}].`.replace(/^Så (hvit|rød|flat|svart|lett|hard|søt|kald)! Du er/, "Så $1! Den er"), hint: `Hva er **${s.split(" ")[0]}**?`, losning: { t: `**${stor1(s)} ${o}** betyr ${bt}.`, f: em(em1) } };
    if (t < .86) { const p = r.bland(vindu(SOM2, n, .8)).filter((y, i, q) => !q.slice(0, i).some(z => STRID2.some(g => g.includes(y[1]) && g.includes(z[1])))).slice(0, n < 3 ? 3 : 4); return { type: "par", sp: "Sett sammen, så det passer.", par: p.map(y => [`${y[0]} …`, `${y[5]} ${y[1]}`]), hint: "Tenk på hvordan dyret eller tingen er.", losning: p.map(y => `${y[0]} **${y[1]}**`).join("\n") }; }
    return { type: "valg", sp: `Hva mener vi når vi sier «${s} ${o}»?`, fig: em(em1), svar: stor1(bt), feil: r.trekk(SOM2.filter(y => y[0] !== s && y[4] !== bt), 2).map(y => stor1(y[4])), hint: "Hvordan er det vi sammenlikner med?", losning: `«${stor1(s)} ${o}» betyr **${bt}**.` };
  }
});

/* ---------- Beskjeder ---------- */
const BESK2 = [
  { t: "Lapp på kjøleskapet", e: "🧲", x: "Hei, Sander!\nJeg er hos naboen. Ta en skive og et glass melk. Husk å gi Pusur mat!\nKlem fra mamma", sp: [V("Hvem har skrevet lappen?", "Mamma", "Sander|Naboen", "Navnet står nederst: «Klem fra mamma»."), V("Hvor er mamma?", "Hos naboen", "På jobb|I kjøleskapet", "Det står: «Jeg er hos naboen.»"), FL("Hva skal Sander gjøre?", "Spise en skive|Gi Pusur mat", "Rydde rommet|Gå til naboen", "Lappen sier: Ta en skive og et glass melk, og gi Pusur mat.")] },
  { t: "Du er invitert!", e: "🎈", x: "Hei, Emma!\nJeg blir åtte år. Vil du komme på bursdagen min?\n\nNår: Lørdag klokka 2\nHvor: Bakkeveien 7\nTa med: Badetøy\n\nHilsen Yasmin", sp: [V("Hvem har bursdag?", "Yasmin", "Emma|Bakken", "Yasmin skriver: «Jeg blir åtte år.»"), V("Hvilken dag er festen?", "Lørdag", "Søndag|Fredag", "Det står: «Når: Lørdag klokka 2»."), V("Hva skal Emma ha med?", "Badetøy", "Kake|Ski", "Det står: «Ta med: Badetøy»."), V("Hva tror du de skal gjøre?", "Bade", "Gå på ski|Spille sjakk", "De skal ha med badetøy. Da skal de nok bade!", "Hva bruker man badetøy til?")] },
  { t: "Savnet!", e: "🐈", x: "SAVNET!\nKatten vår, Mons, er borte. Han er grå med hvite poter. Han er redd for hunder, men glad i reker.\n\nHar du sett ham? Ring 00 00 00 00.\nDu får en stor takk og en bolle!", sp: [V("Hva er plakaten til?", "Finne en katt", "Selge en katt|Selge boller", "Det står: «Katten vår, Mons, er borte.»"), V("Hvordan ser Mons ut?", "Grå med hvite poter", "Svart med grå poter|Helt hvit", "Det står: «Han er grå med hvite poter.»"), V("Hva kan du lokke Mons med?", "Reker", "En hund|En ball", "Det står at han er «glad i reker».", "Hva liker Mons?"), V("Hva skal du gjøre hvis du ser ham?", "Ringe", "Rope høyt|Gå hjem", "Det står: «Har du sett ham? Ring ...»")] },
  { t: "Regler i svømmehallen", e: "🏊", x: "1. Dusj før du bader.\n2. Ikke løp på gulvet. Det er glatt!\n3. Ikke dytt andre uti.\n4. Kan du ikke svømme? Hold deg der du når bunnen.\n5. Hør på badevakten.", sp: [V("Hva må du gjøre først?", "Dusje", "Stupe|Spise", "Regel 1 er: «Dusj før du bader.»"), V("Hvorfor er det ikke lov å løpe?", "Gulvet er glatt", "Det bråker|Man blir varm", "Det står: «Ikke løp på gulvet. Det er glatt!»"), JN("Er det lov å dytte noen uti?", false, "Nei. Regel 3 er: «Ikke dytt andre uti.»"), V("Hvor skal du være hvis du ikke kan svømme?", "Der du når bunnen", "På det dypeste|På taket", "Det står i regel 4.")] },
  { t: "Melding fra pappa", e: "📱", x: "Hei, Ola! Bussen min er forsinket. Jeg kommer klokka 5, ikke klokka 4. Bestefar henter deg på skolen. Vi spiser taco! Hilsen pappa", sp: [V("Hvorfor kommer pappa sent?", "Bussen er forsinket", "Han må jobbe|Han sover", "Det står: «Bussen min er forsinket.»"), TA("Når kommer pappa? Skriv tallet.", 5, "Det står: «Jeg kommer klokka 5, ikke klokka 4.»"), V("Hvem henter Ola?", "Bestefar", "Pappa|Bussjåføren", "Det står: «Bestefar henter deg på skolen.»"), V("Hva blir det til middag?", "Taco", "Pizza|Fisk", "Det står: «Vi spiser taco!»")] },
  { t: "Loppemarked", e: "🛍️", x: "STORT LOPPEMARKED\npå Lia skole søndag klokka 11.\n\nKjøp brukte bøker, klær og leker!\nVafler: 10 kroner\nPengene går til nye instrumenter i korpset.", sp: [V("Hvor er loppemarkedet?", "På Lia skole", "I kirken|På biblioteket", "Det står: «på Lia skole»."), V("Hvilken dag er det?", "Søndag", "Mandag|Lørdag", "Det står: «søndag klokka 11»."), TA("Hvor mange kroner koster en vaffel?", 10, "Det står: «Vafler: 10 kroner»."), V("Hva skal de bruke pengene til?", "Nye instrumenter", "Nye bøker|En klassetur", "Det står: «Pengene går til nye instrumenter i korpset.»")] },
  { t: "Bananis", e: "🍌", x: "Du trenger:\n2 frosne bananer\n1 skje kakao\n\nSlik gjør du:\n1. Kutt bananene i biter.\n2. Ha alt i en hurtigmikser. Spør en voksen om hjelp.\n3. Miks til det blir glatt.\n4. Spis med en gang!", sp: [TA("Hvor mange bananer trenger du?", 2, "Det står: «2 frosne bananer»."), V("Hvordan må bananene være?", "Frosne", "Brune|Varme", "Det står: «2 **frosne** bananer»."), RK("Hva gjør du? Sett det i rekkefølge.", "Kutte bananene|Ha alt i mikseren|Mikse|Spise", "Følg tallene i oppskriften."), V("Hvorfor må du spise med en gang?", "Isen smelter", "Den blir sint|Du skal legge deg", "Det står ikke rett ut. Men hva skjer med is som står framme?", "Hva skjer med is når den står på bordet?")] },
  { t: "Lekser til fredag", e: "📓", x: "Lekser til fredag:\n– Les side 12 og 13 høyt for en voksen.\n– Skriv tre setninger om et dyr.\n– Øv på å lese klokka.\n\nHusk gymtøy på torsdag!", sp: [FL("Hvilke sider skal du lese?", "Side 12|Side 13", "Side 3|Side 30", "Det står: «Les side 12 og 13.»"), TA("Hvor mange setninger skal du skrive?", 3, "Det står: «Skriv **tre** setninger om et dyr.»"), V("Når trenger du gymtøy?", "På torsdag", "På fredag|Hver dag", "Det står: «Husk gymtøy på torsdag!»"), V("Hvem skal du lese for?", "En voksen", "En hund|Hele klassen", "Det står: «... høyt for en voksen».")] },
  { t: "Åpningstider", e: "📚", x: "Vik bibliotek\n\nMandag–torsdag: 10–19\nFredag: 10–16\nLørdag: 11–15\nSøndag: Stengt\n\nEventyrstund for barn hver lørdag klokka 12.", sp: [V("Når er biblioteket stengt?", "Søndag", "Lørdag|Mandag", "Det står: «Søndag: Stengt»."), V("Når er det eventyrstund?", "Lørdag klokka 12", "Søndag klokka 12|Fredag klokka 16", "Det står nederst på plakaten."), JN("Er biblioteket åpent på fredag klokka 18?", false, "Nei. På fredag stenger det klokka 16."), V("Hvor lenge er det åpent på onsdag?", "Til klokka 19", "Til klokka 15|Det er stengt", "Onsdag er mellom mandag og torsdag. Da er det åpent til klokka 19.", "Er onsdag mellom mandag og torsdag?")] },
  { t: "Været i helga", e: "⛅", x: "Fredag: Regn hele dagen.\nLørdag: Sol og varmt. 22 grader.\nSøndag: Sol om morgenen. Torden om kvelden.", sp: [V("Hvilken dag er best for å bade?", "Lørdag", "Fredag|Ingen av dem", "På lørdag er det sol og varmt."), V("Når trenger du regntøy hele dagen?", "Fredag", "Lørdag|Søndag", "Det står: «Fredag: Regn hele dagen.»"), V("Vi vil på tur på søndag. Når bør vi gå?", "Om morgenen", "Om kvelden|Om natta", "Det er sol om morgenen og torden om kvelden."), TA("Hvor mange grader blir det på lørdag?", 22, "Det står: «22 grader».")] },
  { t: "Hvem er sisten?", e: "🏃", x: "Slik leker vi «frossen sisten»:\n1. Én er sisten og løper etter de andre.\n2. Blir du tatt, må du stå helt stille med beina fra hverandre.\n3. Du blir fri når noen kryper mellom beina dine.\n4. Når alle er frosne, er leken slutt.", sp: [V("Hva må du gjøre når du blir tatt?", "Stå stille", "Løpe videre|Gå hjem", "Det står i regel 2."), V("Hvordan blir du fri igjen?", "Noen kryper mellom beina dine", "Du roper høyt|Du venter i ti minutter", "Det står i regel 3."), V("Når er leken slutt?", "Når alle er frosne", "Når klokka ringer|Når én er frossen", "Det står i regel 4."), JN("Blir du til is på ordentlig?", false, "Nei! «Frossen» betyr her at du må stå helt stille.")] },
  { t: "Pass på!", e: "⚠️", x: "PASS PÅ!\nSnø og is kan falle ned fra taket.\nGå på den andre sida av gata.\nHilsen vaktmesteren", sp: [V("Hva er farlig?", "Snø og is fra taket", "En hund|Biler på taket", "Det står: «Snø og is kan falle ned fra taket.»"), V("Hva skal du gjøre?", "Gå på den andre sida", "Klatre opp på taket|Vente til i morgen", "Det står: «Gå på den andre sida av gata.»"), V("Hvem har skrevet skiltet?", "Vaktmesteren", "Politiet|Rektor", "Det står: «Hilsen vaktmesteren»."), V("Når på året tror du skiltet henger der?", "Om vinteren", "Om sommeren|Midt i juli", "Det er snø og is på taket. Da er det vinter.", "Når er det snø på taket?")] },
  { t: "Dagens meny", e: "🍽️", x: "KAFÉ SOLSTRÅLEN\n\nTomatsuppe: 60 kr\nPannekaker med bær: 75 kr\nFiskekaker: 90 kr\nEplejuice: 25 kr\n\nBarn får gratis is til dessert!", sp: [V("Hva koster 75 kroner?", "Pannekaker med bær", "Tomatsuppe|Eplejuice", "Det står: «Pannekaker med bær: 75 kr»."), V("Hva er dyrest?", "Fiskekaker", "Tomatsuppe|Eplejuice", "Fiskekaker koster 90 kroner. Det er mest.", "Hvilket tall er størst?"), V("Hva får barn gratis?", "Is", "Juice|Suppe", "Det står: «Barn får gratis is til dessert!»"), V("Hva kan du drikke på kafeen?", "Eplejuice", "Kakao|Tomater", "Den eneste drikken på menyen er eplejuice.")] },
  { t: "Postkort fra Lofoten", e: "🏞️", x: "Kjære tante Eli!\nVi er i Lofoten. Fjellene er spisse som tenner! I går fisket vi, og Noah fikk en torsk som var nesten like lang som ham. Han måtte sitte på den for å holde den fast!\nVi kommer hjem på onsdag.\nKlem fra Ingrid", sp: [V("Hvem skal ha kortet?", "Tante Eli", "Ingrid|Noah", "Det står: «Kjære tante Eli!»"), V("Hvem fikk en stor torsk?", "Noah", "Ingrid|Tante Eli", "Det står: «... Noah fikk en torsk som var nesten like lang som ham.»"), V("Hva ligner fjellene på?", "Tenner", "Fisker|Hatter", "Det står: «Fjellene er spisse som tenner!»"), V("Når kommer de hjem?", "På onsdag", "I går|På lørdag", "Det står: «Vi kommer hjem på onsdag.»")] }
].sort((a, b) => a.x.length - b.x.length);
ferdighet({
  id: "l2-beskjed", fag: "lesing", trinn: 2, kap: "Les og forstå", navn: "Lapper og plakater", ikon: "📌", om: "Les beskjeder, invitasjoner, regler og oppskrifter. Hva skal du gjøre?",
  forklar: () => [
    { t: "Vi leser ikke bare bøker. Rundt oss er det **lapper**, **skilt**, **meldinger** og **plakater**.", f: kort([["📌", "lapp"], ["📱", "melding"], ["⚠️", "skilt"]], { s: 21 }) },
    { t: "Slike tekster vil ofte at du skal **gjøre** noe. Spør: Hvem har skrevet? Hva vil de?", f: snakk([["🧲", "Husk å gi Pusur mat!"], ["🧒", "Det skal jeg!"]]) },
    { t: "Du trenger ikke lese alt fra start til slutt. Let etter det du lurer på: **når**, **hvor** eller **hva**.", f: side(["Når: Lørdag klokka 2", ["Hvor: Bakkeveien 7"], "Ta med: Badetøy"], { m: 32 }) },
    { t: "I en oppskrift er **rekkefølgen** viktig. Følg tallene. Du kan ikke spise før du har laget maten!", f: F.brikker(["1", "2", "3"], { s: 28 }) }
  ],
  oppgave: (n, r) => lesT(BESK2, n, r, n < 2 ? 3 : 4, .5)
});
}
