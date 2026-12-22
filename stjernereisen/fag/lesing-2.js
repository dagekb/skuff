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
    if (t === 2) { const m = a.length, deling = k => o.slice(0, k) + " + " + o.slice(k); return { type: "valg", sp: `Hvilke to ord er det i **${o}**?`, fig: e ? em(e) : undefined, svar: deling(m), feil: r.bland([m - 1, m + 1, m + 2, m - 2].filter(k => k > 0 && k < o.length)).slice(0, 3).map(deling), hint, losning: los }; }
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
    return { type: "valg", sp: "Hvordan skriver vi ordet?", fig: em(e), svar: o, feil: [f], hint, losning: los };
  },
  rask(r, n) { const l = vindu(DOB2, n, .5), [o, e, f] = r.av(l); return { q: { f: em(e) }, svar: o, feil: [f, ...andre(r, l, 2, x => x[0] === o).map(x => x[2])] }; }
});

const LANGE2 = `ham·bur·ger 🍔|pan·ne·ka·ke 🥞|sjo·ko·la·de 🍫|kro·ko·dil·le 🐊|he·li·kop·ter 🚁|ka·len·der 📅|am·bu·lan·se 🚑|te·le·fon 📱|ed·der·kopp 🕷️|ma·ri·hø·ne 🐞|sy·ke·hus 🏥|ba·de·kar 🛁|ka·ru·sell 🎠|mi·kro·fon 🎤|spa·get·ti 🍝|vann·me·lon 🍉|sa·la·man·der 🦎|pa·ra·ply ☂️|vul·kan 🌋|fyr·ver·ke·ri 🎆|mo·tor·syk·kel 🏍️|da·ta·ma·skin 💻|trom·pet 🎺|ken·gu·ru 🦘|skil·pad·de 🐢|blekk·sprut 🐙|mi·kro·skop 🔬|sjo·ko·la·de·ka·ke 🎂|brann·slok·kings·ap·pa·rat 🧯`.split("|").map(s => { const [d, e] = s.split(" "); return { st: d.split("·"), o: d.replace(/·/g, ""), e }; }).sort((a, b) => a.st.length - b.st.length);
const KJEMPE2 = linjer(`hundehårfjerner|noe som tar bort hundehår|en hund som er redd for hår|et fjernt land med hunder
sjokoladekakespiser|en som spiser sjokoladekake|en kake som spiser sjokolade|en skje av sjokolade
snøballkonkurranse|en konkurranse med snøballer|en butikk som selger snø|en ball laget av is og ull
tannbørsteholder|noe tannbørsten kan stå i|en tann som børster håret|en lege som holder deg i hånda
bananskallsamling|mange bananskall samlet på ett sted|en banan uten skall|en ape som samler på biler
kjøleskapsmagnet|en magnet til døra på kjøleskapet|et kjøleskap på hjul|en kald mage
sokkeskuffryddedag|en dag da man rydder i sokkeskuffen|en skuff som er full av dager|en sokk som er borte i dag
pannekakestekehjelper|en som hjelper til med å steke pannekaker|en kake som hjelper panna di|en panne uten kake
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
    { t: "Triks: Sett «ikke» foran ordet. **Ikke våt?** Da er det **tørt**.", f: snakk([["🧒", "Ikke full?"], ["🥛", "Da er jeg tom!"]]) },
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
const GAATE2 = linjer(`Jeg har mange tenner, men jeg biter aldri. Jeg blir med på badet hver morgen.|en kam|en hai|en vaskeklut|💇|En kam har tenner, men de er bare til å gre håret med.
Jeg har en hals, men ikke noe hode. Du kan drikke av meg.|en flaske|en sjiraff|en skål|🍼|Den smale delen av en flaske heter flaskehals.
Jeg går og går, men jeg kommer aldri til døra.|klokka|katten|en turgåer|🕰️|Vi sier at klokka går, men den henger jo bare der!
Jeg blir våt når jeg tørker deg.|et håndkle|en hårføner|sola|🛀|Når håndkleet gjør deg tørr, får det vannet selv.
Jeg går opp når regnet kommer ned.|en paraply|en støvel|en heis|☂️|Du slår opp paraplyen når det regner.
Jeg har mange trinn, men jeg kan ikke gå. Du bruker meg for å komme opp.|en trapp|en heis|en hest|🪜|Trappa har mange trinn, men det er du som må gå.
Jeg er full av hull, men kan holde på masse vann.|en svamp|en bøtte|en ost|🧽|Vannet gjemmer seg i de små hullene i svampen.
Jeg følger etter deg når sola skinner. Når det blir mørkt, forsvinner jeg.|skyggen din|hunden din|lommelykta|🕴️|Uten lys blir det ingen skygge.
Jeg har hatt, men ikke noe hode. Jeg står på ett bein i skogen.|en sopp|en trollmann|en stork|🍄|Den øverste delen av soppen heter hatt.
Noen ganger er jeg rund som en ball. Andre ganger er jeg smal som en banan. Du ser meg ofte om natta.|månen|sola|en appelsin|🌙|Månen ser ut til å skifte form gjennom måneden.
Jeg må knekkes før du kan bruke meg.|et egg|en tallerken|en ball|🥚|Du må knekke skallet for å få ut egget.
Jeg har nese, hale og vinger, men jeg er ikke et dyr.|et fly|en papegøye|en bil|✈️|Den fremste delen av flyet heter nesa.
Jeg renner hele dagen, men blir aldri sliten.|ei elv|en løper|en buss|🏞️|Vannet i elva renner og renner.
Jeg har to hjul. Hvis ingen holder meg, kan jeg velte.|en sykkel|en bil|en trekant|🚲|En sykkel uten støttehjul kan ikke stå alene.
Jeg har mange blader, men jeg er ikke et tre. Du kan bla i meg.|ei bok|en busk|en blomst|📖|Sidene i ei bok kalles også blader.
Jeg svarer når du roper mot fjellet. Men jeg har ingen munn.|ekkoet|en geit|bestefar|🏔️|Et ekko er din egen stemme som kommer tilbake.
Jeg faller ned hele tida, men jeg slår meg aldri.|regnet|en klovn|en stein|🌧️|Regnet faller fra skyene.
Jeg har ett øye, men jeg kan ikke se. Tråden går rett gjennom øyet mitt.|ei nål|en sjørøver|en fisk|🪡|Hullet i ei nål heter nåløye.
Jo mer du tar bort av meg, jo større blir jeg.|et hull|en kake|et fjell|🕳️|Når du graver mer, blir hullet større.
Jeg er din, men alle andre bruker meg mer enn du gjør.|navnet ditt|tannbørsten din|senga di|🏷️|De andre sier navnet ditt når de roper på deg.
Jeg blir til vann når jeg får det for varmt.|en isbit|en stein|en kopp|🧊|Is smelter til vann.
Jeg står på ett bein hele livet og mister håret hver høst.|et tre|en stork|en pirat|🌳|Stammen er beinet, og bladene er håret.
Jo mer jeg spiser, jo større blir jeg. Men jeg tåler ikke vann!|et bål|en gris|en fisk|🔥|Bålet «spiser» ved. Vann slokker det.
Ingen ønsker seg meg, men mange får meg likevel. Da sier de «atsjo!»|en forkjølelse|en ball|en fisk|🤧|Når du er forkjølet, nyser du ofte.
Jo renere du blir, jo skitnere blir jeg. Du sitter midt i meg.|badevannet|senga|bilen|🛁|Møkka går fra deg og over i vannet.
Jeg har byer uten hus, skoger uten trær og hav uten vann.|et kart|en eventyrbok|en fotball|🗺️|På et kart er alt sammen bare tegnet.
Jeg kommer alltid, men jeg er aldri her i dag.|i morgen|bussen|vinteren|📅|Når i morgen kommer, heter den jo i dag!
Jeg reiser jorda rundt, men sitter hele tida i et hjørne.|et frimerke|en pilot|en edderkopp|✉️|Frimerket sitter i hjørnet på konvolutten.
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
  oppgave(n, r) { const [q, s, a, b, e, f] = r.av(vindu(GAATE2, n, .5)); return { type: "valg", sp: q, svar: s, feil: [a, b], hint: "Ordene kan bety noe annet enn du tror først.", losning: { t: `**${stor1(s)}!** ${f}`, f: em(e) } }; }
});

// spørsmål, morsomt svar, kjedelig svar, kjedelig svar, hvorfor det er morsomt
const VITS2 = linjer(`Hvorfor har sjiraffen så lang hals?|Fordi hodet er så langt oppe!|Fordi den spiser blader fra høye trær.|Fordi den er et stort dyr.|Hodet er jo høyt oppe **fordi** halsen er lang. Alt er snudd på hodet!
Hva sa den ene veggen til den andre?|Vi møtes på hjørnet!|Vegger kan ikke snakke.|Ingenting.|To vegger møtes faktisk i et hjørne.
Hva sa null til åtte?|Så fint belte du har!|Du er åtte mer enn meg.|Hei.|Tallet 8 ser ut som en null med stramt belte.
Hva har fire bein og kan fly?|To fugler!|Ingen dyr har det.|En flue har seks bein.|To fugler har fire bein til sammen.
Kelner! Det er en flue i suppa mi!|Hysj, ellers vil alle ha en!|Beklager, du skal få en ny.|Det var leit.|Kelneren later som om flua er noe godt og ekstra.
Hvorfor legger høna egg?|Fordi de ville gått i stykker hvis hun kastet dem!|Fordi det skal bli kyllinger.|Fordi hun er en fugl.|Legge kan også bety å legge noe forsiktig ned.
Hvilket dyr kan hoppe høyere enn et hus?|Alle. Hus kan ikke hoppe!|En kenguru.|Ingen, tror jeg.|Vi tror det handler om høye hopp. Men huset hopper jo ikke i det hele tatt.
Hva er verre enn å finne en mark i eplet?|Å finne en halv mark!|Å ikke ha noe eple.|Å få vondt i magen.|Hvor er den andre halvdelen? I munnen din!
Hva sier den ene snømannen til den andre?|Synes du også det lukter gulrot her?|God dag.|Det er kaldt i dag.|Snømenn har gulrot til nese. Da lukter alt gulrot!
Har du tatt et bad?|Nei, er det noen som mangler et?|Ja, i går kveld.|Nei, jeg skal bade etterpå.|Å ta et bad betyr å bade. Men her later noen som om badet er stjålet.
Hunden min kan si navnet sitt!|Så flott! Hva heter den? – Voff!|Nei, hunder kan ikke snakke.|Hvor gammel er den?|Alle hunder kan si «voff».
Hva sa havet til stranda?|Ingenting. Det bare bølget litt.|Havet er vått.|Det var høy lyd.|Vi venter på at havet skal si noe. Men det gjør jo bare det havet alltid gjør.
Hvorfor står storken på ett bein?|Fordi den ville falt hvis den løftet det andre også!|Fordi den hviler det andre beinet.|Fordi den holder varmen slik.|Uten noen bein på bakken går det dårlig!
Hvorfor kommer du så sent til skolen?|Det står jo «Skole, kjør sakte» på skiltet!|Jeg forsov meg.|Bussen var forsinket.|Skiltet er til biler. Men det var en god unnskyldning!
En skilpadde ble påkjørt av en snegle. Hva skjedde?|Jeg vet ikke. Det gikk så fort!|Skilpadda ble litt sur.|Ingenting. Den har hardt skall.|Snegler er veldig trege. For skilpadda var det altfor fort!
Hva får du når du blander en sau og en kenguru?|En ullgenser med lomme!|Det går ikke an.|To dyr.|Sauen har ull, og kenguruen har lomme på magen.
Mamma, kan jeg få tjue kroner til en mann som roper på gata?|Så snilt! Hva roper han? – «Is til salgs!»|Nei, vi har ikke råd.|Ja, her er de.|Mamma tror barnet vil hjelpe. Men barnet vil bare ha is!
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
    return { type: "valg", sp: `**${q}**\nHvilket svar gjør det til en **vits**?`, svar: s, feil: [a, b], hint: "To av svarene er helt vanlige. Ett er overraskende!", losning: { t: `**${s}**\n${f}`, f: em("😂") } };
  }
});

/* ---------- Les og forstå ---------- */
const RARE2 = linjer(`Jeg pusser tennene med en [gulrot].|tannbørste|støvel
Vi bader i [sofaen] om sommeren.|sjøen|skapet
Far steker egg i [støvelen].|steikepanna|senga
Om vinteren går vi på [bananer].|ski|bøker
Jeg fikk en [brannbil] med sjokoladesmak.|is|hammer
Fuglen bygger rede i [suppa].|treet|klokka
Når vi sover, lukker vi [knærne].|øynene|bøkene
Vi kjøpte ferskt brød hos [tannlegen].|bakeren|frisøren
Vi tente fem [isbiter] på bursdagskaka.|lys|votter
Bestemor strikker [spagetti] av ull.|votter|vafler
Det regner, så jeg slår opp [pannekaka].|paraplyen|ostehøvelen
Månen og stjernene lyser på [gulvteppet].|himmelen|bordet
Læreren skriver på tavla med en [pølse].|tusj|ballong
Brannfolkene slokker brannen med [syltetøy].|vann|ved
Edderkoppen spinner et [tog].|nett|brød
Jeg låste døra med [osten].|nøkkelen|vaffelen
Vi tok [tannbørsten] til byen, og den kjørte veldig fort.|bussen|sofaen
Sjiraffen strekker seg etter bladene med sin lange [bil].|hals|hatt
Kaptein Nina styrer [pannekaka] trygt over havet.|skipet|sykkelen
Bien lager [bensin] i kuben sin.|honning|melk
Sola steker, og det er varmt, så vi har på oss [vinterdress].|shorts|skjerf
Vi satte poteter i [taket], og om høsten gravde vi dem opp.|jorda|lufta
Dommeren blåste i [gulrota], og kampen startet.|fløyta|ballen
Astronauten reiser til månen i en [trillebår].|rakett|robåt
Vi må være [høylytte] på biblioteket, for folk leser.|stille|sultne
Jeg så på klokka. Den var halv [grønn].|fem|rund
Etter regnet kom det fram en fargerik [gaffel] på himmelen.|regnbue|støvel
Rektor sa: «Velkommen til skolen, alle [kyllinger]!»|barn|traktorer
Vi satte [lampa] i kjøleskapet så den ikke skulle bli sur.|melka|sokken
Sykkelen hadde punktert, så vi pumpet luft i [setet].|dekket|lykta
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

const REK2 = linjer(`⛄|Sara ruller en stor snøball.|Hun setter en mindre ball oppå.|Så lager hun ansikt på den øverste ballen.|Til slutt får snømannen lue på hodet.
🥞|Vi blander mel, melk og egg.|Vi heller røra i steikepanna.|Vi snur pannekaka.|Vi spiser den med syltetøy.
🥚|Høna legger et egg.|Hun ligger på egget i tre uker.|Det kommer en sprekk i skallet.|En liten kylling titter ut.
🚿|Maja tar av seg klærne.|Hun går inn i dusjen.|Hun tørker seg med et håndkle.|Hun tar på seg pysjen.
✉️|Farfar skriver et brev.|Han legger det i en konvolutt.|Han skriver adressen utenpå.|Han putter konvolutten i postkassen.
🚌|Vi venter på bussen.|Bussen stopper, og døra går opp.|Vi går om bord og finner et sete.|Bussen kjører av sted med oss.
💇|Håret til Emil er veldig langt.|Emil setter seg i stolen hos frisøren.|Frisøren klipper og klipper.|Emil ser seg i speilet. Hvem er det?
✈️|Flyet kjører fort på rullebanen.|Flyet letter.|Vi flyr høyt over skyene.|Flyet lander.
🎈|Theo finner en slapp ballong.|Han blåser litt luft i den.|Ballongen er større enn hodet hans.|Pang! Nå er det bare en gummibit igjen.
🍕|Vi ringer og bestiller en pizza.|Vi venter i en halv time.|Det ringer på døra.|Vi åpner esken. Den er tom! Hvem har spist?
⛺|Vi pakker sekken hjemme.|Vi går langt inn i skogen.|Vi setter opp teltet.|Vi sover hele natta i teltet.|Vi pakker sammen og går hjem igjen.
🎣|Mormor kaster ut snøret.|En fisk biter på kroken.|Mormor drar fisken opp i båten.|Fisken ligger i steikepanna.
🏴‍☠️|Piratene finner et gammelt kart.|De seiler til øya på kartet.|De graver der det er et kryss.|De åpner kista. Den er full av sokker!
🌻|Noor lager et hull i jorda.|Hun legger et frø i hullet.|En grønn spire stikker opp.|Blomsten er høyere enn Noor.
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
    return { type: "rekke", sp: "Sett setningene i riktig rekkefølge.", fig: em(e), svar: l, hint, losning };
  }
});

const FORT2 = [
  { t: "Bollen som rullet", e: "🥯", x: "Bestemor bakte boller. En av dem trillet ned på gulvet. Den rullet ut av døra og nedover bakken.\n\nKatten løp etter bollen. Nabohunden løp etter katten. Postbudet løp etter hunden.\n\nNederst i bakken sto Amina. Hun bøyde seg ned og tok opp bollen. «Takk for maten!» sa hun og tok en stor bit.", sp: [V("Hvor rullet bollen?", "Nedover bakken", "Opp på taket|Under senga", "Det står: «Den rullet ut av døra og nedover bakken.»"), RK("Hvem kom først? Sett dem i rekkefølge.", "Bollen|Katten|Nabohunden|Postbudet", "Katten løp etter bollen, hunden etter katten og postbudet etter hunden.", "Les det midterste avsnittet sakte."), V("Hvem spiste av bollen?", "Amina", "Katten|Postbudet", "Amina tok opp bollen og tok en stor bit."), JN("Løp postbudet foran hunden?", false, "Nei. Postbudet løp **etter** hunden.")] },
  { t: "Monsteret i skapet", e: "👹", x: "Hver kveld hørte Jonas en lyd fra skapet. Skrap, skrap.\n\nEn kveld var han modig og åpnet døra. Der satt et lite, blått monster og skalv. «Er du redd?» spurte Jonas.\n\n«Ja», sa monsteret. «Det ligger en gutt under dyna der borte. Jeg hører ham puste hver natt!»\n\nJonas lo. Så fikk monsteret låne nattlampa hans.", sp: [V("Hvor satt monsteret?", "I skapet", "Under senga|I kjelleren", "Lyden kom fra skapet, og der satt det."), V("Hvordan så monsteret ut?", "Lite og blått", "Stort og grønt|Lite og rødt", "Det står: «Der satt et lite, blått monster og skalv.»"), V("Hvem var monsteret redd for?", "Jonas", "En hund|Et annet monster", "Gutten under dyna er Jonas selv!", "Hvem er gutten som ligger under dyna?"), V("Hvorfor fikk monsteret låne nattlampa?", "Så det ikke skulle være så redd", "Så det kunne lese en bok|Fordi lampa var ødelagt", "Det står ikke rett ut. Men lys hjelper når man er redd i mørket.", "Hvorfor bruker noen nattlampe?")] },
  { t: "Den store fangsten", e: "🎣", x: "Leo og mormor satt i båten. De hadde ventet i to timer. Leo hadde spist opp all nista. «Fisk finnes ikke», sa han.\n\nDa rykket det i snøret! Leo dro og dro. Opp av vannet kom en gammel støvel.\n\nMormor lo så båten gynget. «I dag blir det støvelsuppe til middag!»", sp: [V("Hvem var Leo sammen med?", "Mormor", "Bestefar|En venn", "Det står: «Leo og mormor satt i båten.»"), V("Hvor lenge hadde de ventet?", "To timer", "To dager|Ti minutter", "Det står: «De hadde ventet i to timer.»"), V("Hva fikk Leo på kroken?", "En støvel", "En stor fisk|Nista si", "Det står: «Opp av vannet kom en gammel støvel.»"), JN("Skal de virkelig spise støvelen?", false, "Nei. Mormor tuller. Hun lo da hun sa det.", "Hva gjorde mormor mens hun sa det?")] },
  { t: "Hunden som ikke ville bade", e: "🐕", x: "Hunden Bamse hadde rullet seg i noe som luktet fryktelig. «Nå må du bade», sa Ida.\n\nBamse gjemte seg bak sofaen. Men halen stakk fram. Ida lokket med en pølse, og da kom Bamse. Plask!\n\nEtterpå ristet han seg kraftig. Nå var Bamse nesten tørr. Men Ida var gjennomvåt.", sp: [V("Hvorfor måtte Bamse bade?", "Han luktet vondt", "Han var varm|Han likte vann", "Han hadde rullet seg i noe som luktet fryktelig."), V("Hvordan fant Ida ham bak sofaen?", "Halen stakk fram", "Han bjeffet|Han luktet pølse", "Det står: «Men halen stakk fram.»"), V("Hva fikk Bamse til å komme fram?", "En pølse", "En ball|En katt", "Det står: «Ida lokket med en pølse.»"), V("Hvem var våtest til slutt?", "Ida", "Bamse|Sofaen", "Bamse ristet vannet av seg, og det traff Ida.")] },
  { t: "Regn på turdagen", e: "🌧️", x: "Klassen skulle på tur. Men det bøttet ned. «Nå blir det kjedelig», sukket Emma.\n\nLæreren tok med alle ut likevel. De hoppet i dammer og seilte med barkebåter. De fant elleve meitemark og ga dem navn.\n\nDa de kom inn igjen, var alle våte helt inn til underbuksa. «Kan vi bestille regn til neste tur også?» spurte Emma.", sp: [V("Hva betyr «det bøttet ned»?", "Det regnet veldig mye", "Noen mistet en bøtte|Det snødde", "Det er noe vi sier når det regner kraftig, som om noen heller ut ei bøtte.", "Hvordan var været?"), V("Hva ga barna navn til?", "Meitemark", "Båtene|Dammene", "Det står: «De fant elleve meitemark og ga dem navn.»"), JN("Likte Emma turen?", true, "Ja! Hun ville ha regn på neste tur også.", "Hva sier Emma helt til slutt?"), V("Hva trodde Emma før turen?", "At det ble kjedelig", "At det ble gøy|At det ble varmt", "Det står: «Nå blir det kjedelig», sukket Emma.")] },
  { t: "Verdens beste vaffel", e: "🧇", x: "Omar skulle steke vafler. Han leste oppskriften nøye.\n\nDen første vaffelen ble svart. Den andre satte seg fast i jernet. Den tredje falt på gulvet, og der sto hunden klar. Den fjerde ble gyllen og sprø.\n\nOmar la på syltetøy og tok en bit. «Mmm! Verdens beste!»\n\n«Hvorfor lager du ikke den fjerde først?» spurte lillesøster.", sp: [V("Hva var galt med den første vaffelen?", "Den var svart", "Den var for søt|Den falt i gulvet", "Det står: «Den første vaffelen ble svart.»"), V("Hvem spiste nok den tredje vaffelen?", "Hunden", "Lillesøster|Omar", "Den falt på gulvet, og «der sto hunden klar».", "Hvem sto klar på gulvet?"), V("Hvilken vaffel ble god?", "Den fjerde", "Den andre|Den tredje", "Det står: «Den fjerde ble gyllen og sprø.»"), V("Hva har ikke lillesøster forstått?", "At den fjerde alltid kommer etter tre andre", "At vafler er godt|At hunder liker vafler", "Den fjerde kan aldri være den første. Da hadde den jo ikke vært den fjerde!", "Går det an å lage den fjerde først?")] },
  { t: "Snømannen i fryseren", e: "⛄", x: "Da våren kom, begynte snømannen å smelte. Det likte ikke Sara. Hun tok hodet hans med inn og la det i fryseren. Så glemte hun det.\n\nEn varm dag i juli skulle pappa hente is. Han åpnet fryseren og skrek høyt. To svarte øyne så på ham mellom erteposene!\n\n«Hei, snømann!» ropte Sara. «Nå skal du få se sommeren!»", sp: [V("Hvorfor la Sara hodet i fryseren?", "Så det ikke skulle smelte", "For å skremme pappa|Fordi det var skittent", "Snømannen begynte å smelte, og det likte ikke Sara."), V("Når åpnet pappa fryseren?", "I juli", "Om våren|I desember", "Det står: «En varm dag i juli skulle pappa hente is.»"), V("Hvorfor skrek pappa?", "Han ble skremt av øynene", "Han frøs på hendene|Det var ikke mer is", "To svarte øyne så på ham fra fryseren."), RK("Sett det i rekkefølge.", "Snømannen begynner å smelte|Sara legger hodet i fryseren|Sara glemmer det|Pappa får sjokk", "Først kom våren. Til slutt fant pappa hodet i juli.")] },
  { t: "Månen på ferie", e: "🌙", x: "En kveld var månen borte. På himmelen hang en lapp: «Jeg er på ferie. Kommer tilbake på fredag. Hilsen månen.»\n\nNatta ble veldig mørk. Ugla krasjet i et tre. Tyvene fant ikke lommene sine.\n\nSå gikk alle i byen ut med lommelykter og lyste mot himmelen. Månen så det helt fra stranda. Den ble så glad at den kom hjem på torsdag.", sp: [V("Hvor var månen?", "På ferie", "Bak et tre|I senga", "Det sto på lappen: «Jeg er på ferie.»"), V("Hvilken dag kom månen hjem?", "Torsdag", "Fredag|Lørdag", "Lappen sa fredag, men månen kom hjem allerede på torsdag.", "Les den aller siste setningen."), V("Hva gjorde folk i byen?", "De lyste med lommelykter", "De sov|De skrev en lapp", "Det står: «Så gikk alle i byen ut med lommelykter.»"), JN("Kan dette ha skjedd på ordentlig?", false, "Nei. Månen kan ikke reise på ferie eller skrive lapper. Dette er en fantasifortelling.", "Kan månen skrive?")] },
  { t: "Lappen i boka", e: "📖", x: "Ella lånte ei bok på biblioteket. Den handlet om en drage som elsket pannekaker. Ella leste den tre ganger.\n\nDa hun skulle levere boka, fant hun en lapp på siste side: «Hei, du som leser! Likte du også dragen? Hilsen Ibrahim i 2B.»\n\nElla gikk i 2A. Hun smilte og skrev et svar. Neste dag hadde hun en ny venn.", sp: [V("Hva likte dragen i boka?", "Pannekaker", "Bøker|Barn", "Det står: «en drage som elsket pannekaker»."), V("Hvor fant Ella lappen?", "På siste side", "På gulvet|I sekken", "Det står: «... fant hun en lapp på siste side.»"), V("Hvem er den nye vennen?", "Ibrahim", "Dragen|Læreren", "Ibrahim skrev lappen, og Ella svarte.", "Hvem skrev lappen?"), JN("Gikk Ella og Ibrahim i samme klasse?", false, "Nei. Ella gikk i 2A, og Ibrahim gikk i 2B.")] },
  { t: "Den ensomme postkassen", e: "📮", x: "Ved enden av veien sto en gammel, rød postkasse. Ingen sendte brev lenger. Postkassen var ensom.\n\nEn dag fløy en liten fugl inn i den. Den bygde rede av gamle konvolutter. Snart lå det tre egg i postkassen.\n\nNoen uker senere gikk en dame forbi. «Pip, pip, pip!» sa postkassen. Nå er den aldri ensom mer.", sp: [V("Hvorfor var postkassen ensom?", "Ingen sendte brev", "Den var redd for fugler|Den var ny", "Det står: «Ingen sendte brev lenger.»"), V("Hva brukte fuglen til å bygge rede?", "Gamle konvolutter", "Kvister og gress|Hår fra en hund", "Det står: «Den bygde rede av gamle konvolutter.»"), V("Hvem sa egentlig pip, pip, pip?", "Fugleungene", "Postkassen|Damen", "Det var tre egg. Etter noen uker var det tre unger som pep.", "Hva var det inne i postkassen?"), V("Hvor mange egg lå det der?", "Tre", "To|Fem", "Det står: «Snart lå det tre egg i postkassen.»")] },
  { t: "Tanta med alle hattene", e: "👒", x: "Tante Rosa har tjuetre hatter. Hun har én til regn og én til sol. Når hun er glad, tar hun på den gule. Når hun er sint, tar hun på den svarte. Katten hennes ligger ofte i den blå.\n\nI dag kom hun på besøk uten hatt. «Er du syk?» spurte Theo.\n\n«Nei da», sa tante Rosa. «Men katten våknet ikke. Og i dag ville jeg ha den blå.»", sp: [{ type: "tall", sp: "Hvor mange hatter har tante Rosa? Skriv tallet.", svar: 23, hint: "Det står i den første setningen.", losning: "Det står: «Tante Rosa har **tjuetre** hatter.» Det er 23." }, V("Når bruker hun den gule hatten?", "Når hun er glad", "Når det regner|Når hun er sint", "Det står: «Når hun er glad, tar hun på den gule.»"), V("Hvorfor kom hun uten hatt?", "Katten sov i den hun ville ha", "Hun var syk|Hun har ingen hatter", "Katten lå i den blå hatten og våknet ikke.", "Hvem ligger ofte i den blå hatten?")] },
  { t: "Den hemmelige hytta", e: "🛖", x: "Bak skolen er det en liten skog. Der har Mikkel, Aisha og Per bygd ei hytte av greiner.\n\nFor å komme inn må du kunne det hemmelige ordet. Det er nytt hver dag. På mandag var det «vaffel». På tirsdag var det «potet».\n\nPå onsdag kom rektor på besøk. «Potet!» sa hun. «Feil!» ropte barna. «Det var i går!»", sp: [V("Hva er hytta laget av?", "Greiner", "Stein|Papp", "Det står: «ei hytte av greiner»."), V("Hva var ordet på mandag?", "Vaffel", "Potet|Skog", "Det står: «På mandag var det «vaffel».»"), V("Hvorfor slapp ikke rektor inn?", "Hun sa ordet fra dagen før", "Hun var for stor|Hun hadde glemt nøkkelen", "Hun kom på onsdag, men sa ordet fra tirsdag.", "Når var ordet «potet»? Hvilken dag kom rektor?"), V("Hvor mange barn har bygd hytta?", "Tre", "To|Fire", "Mikkel, Aisha og Per er tre barn.")] }
];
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
const PGR4 = {}; Object.entries({ a: "raus|hjelpsom|høflig|omsorgsfull|rettferdig|tålmodig|pålitelig|flittig", m: "modig|vågal", c: "sjenert|forsiktig|pessimistisk", d: "hissig|skrytete|lat|sta|sjalu|egoistisk|hovmodig", e: "glemsom", f: "kreativ|lur|nysgjerrig", o: "optimistisk" }).forEach(([g, l]) => deler(l).forEach(x => { PGR4[x] = g; }));
}
