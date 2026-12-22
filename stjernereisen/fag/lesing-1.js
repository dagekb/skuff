/* Stjernereisen: lesing, 1. trinn. Formatet står i OPPSKRIFT.md, og planen i plan/lesing-1.js. */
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
   FØRSKOLE
   ============================================================ */
// ordet delt i stavelser, bilde, første lyd, siste lyd («-»: lyden og bokstaven stemmer ikke, brukes ikke der), gruppe
const ORD0 = `katt 🐱 k t d|hund 🐶 h - d|ku 🐄 k u d|gris 🐷 g s d|hest 🐴 h t d|sau 🐑 s - d|mus 🐭 m s d|ka·nin 🐰 k n d|bjørn 🐻 b - d|rev 🦊 r v d|ulv 🐺 u v d|lø·ve 🦁 l e d|ti·ger 🐯 t r d|e·le·fant 🐘 e t d|a·pe 🐵 a e d|fisk 🐟 f k d|fugl 🐦 f l d|frosk 🐸 f k d|slan·ge 🐍 s - d|som·mer·fugl 🦋 s l d|bi·e 🐝 b e d|ed·der·kopp 🕷️ e p d|snegl 🐌 s l d|kro·ko·dil·le 🐊 k e d|skil·pad·de 🐢 - e d|and 🦆 a - d|ha·ne 🐓 h e d|ug·le 🦉 u e d|ping·vin 🐧 p n d|del·fin 🐬 d n d|hval 🐳 - l d|hai 🦈 h - d|krab·be 🦀 k e d|blekk·sprut 🐙 b t d|pa·pe·gøy·e 🦜 p e d|sva·ne 🦢 s e d|ka·mel 🐫 k l d|sji·raff 🦒 - f d|se·bra 🦓 s a d|pan·da 🐼 p a d|ko·a·la 🐨 k a d|nes·horn 🦏 n - d|flod·hest 🦛 f t d|geit 🐐 - t d|e·korn 🐿️ e - d|di·no·saur 🦕 d r d|dra·ge 🐉 d e d|en·hjør·ning 🦄 e - d|maur 🐜 m r d|flu·e 🪰 f e d|hø·ne 🐔 h e d|pinn·svin 🦔 p n d|flag·ger·mus 🦇 f s d|is·bjørn 🐻‍❄️ i - d|lar·ve 🐛 l e d|re·ke 🦐 r e d|ma·ri·hø·ne 🐞 m e d|ep·le 🍎 e e m|ba·nan 🍌 b n m|pæ·re 🍐 p e m|ap·pel·sin 🍊 a n m|si·tron 🍋 s n m|jord·bær 🍓 j r m|dru·er 🍇 d r m|a·na·nas 🍍 a s m|to·mat 🍅 t t m|gul·rot 🥕 g t m|po·tet 🥔 p t m|a·gurk 🥒 a k m|brok·ko·li 🥦 b i m|løk 🧅 l k m|sopp 🍄 s p n|brød 🍞 b - m|ost 🧀 o t m|egg 🥚 e g m|pøl·se 🌭 p e m|piz·za 🍕 p a m|ham·bur·ger 🍔 h r m|is 🍦 i s m|ka·ke 🍰 k e m|sjo·ko·la·de 🍫 - e m|vaf·fel 🧇 v l m|melk 🥛 m k m|hon·ning 🍯 h - m|pan·ne·ka·ker 🥞 p r m|bil 🚗 b l k|buss 🚌 b s k|tog 🚂 t g k|fly ✈️ f y k|båt ⛵ b t k|syk·kel 🚲 s l k|trak·tor 🚜 t r k|ra·kett 🚀 r t k|he·li·kop·ter 🚁 h r k|am·bu·lan·se 🚑 a e k|brann·bil 🚒 b l k|bal·long 🎈 b - t|ball ⚽ b l t|hus 🏠 h s t|telt ⛺ t t t|seng 🛏️ s - t|stol 🪑 s l t|dør 🚪 d r t|nøk·kel 🔑 n l t|klok·ke ⏰ k e t|bok 📕 b k t|bly·ant ✏️ b t t|saks ✂️ s s t|pa·ra·ply ☂️ p y t|hatt 🎩 h t t|sko 👟 s o t|sok·ker 🧦 s r t|buk·se 👖 b e t|kjo·le 👗 - e t|kro·ne 👑 k e t|bril·ler 👓 b r t|ring 💍 r - t|gi·tar 🎸 g r t|trom·pet 🎺 t t t|trom·me 🥁 t e t|fi·o·lin 🎻 f n t|ro·bot 🤖 r t t|bam·se 🧸 b e t|ga·ve 🎁 g e t|lys 🕯️ l s t|ham·mer 🔨 h r t|sag 🪚 s g t|kost 🧹 k t t|kopp ☕ k p t|ka·me·ra 📷 k a t|kof·fert 🧳 k t t|sol ☀️ s l n|må·ne 🌙 m e n|stjer·ne ⭐ - e n|regn·bu·e 🌈 r e n|blomst 🌼 b t n|ro·se 🌹 r e n|tre 🌳 t e n|kak·tus 🌵 k s n|snø·mann ⛄ s n n|vul·kan 🌋 v n n|øy·e 👁️ ø e f|ø·re 👂 ø e f|ne·se 👃 n e f|munn 👄 m n f|hånd ✋ h - f|fot 🦶 f t f|tann 🦷 t n f|ba·by 👶 b - f|spø·kel·se 👻 s e f|heks 🧙‍♀️ h s f|nis·se 🎅 n e f`
  .split("|").map(s => { const [d, e, forst, sist, gr] = s.split(" "), st = d.split("·"); return { o: st.join(""), st, e, forst, sist, gr }; });
const O0 = {}; ORD0.forEach(x => { O0[x.o] = x; });

// Bilder som kan forveksles: en rose er også en blomst, og en brannbil er også en bil. De står aldri i samme oppgave.
const FORV0 = "fugl and hane ugle pingvin svane papegøye høne|hane høne|bil brannbil ambulanse|hund ulv|bjørn isbjørn bamse panda koala|fisk hai hval delfin|hest enhjørning sebra|kake pannekaker|blomst rose|flue bie|dinosaur drage".split("|").map(s => s.split(" "));
const forveksles = (a, b) => FORV0.some(l => l.includes(a.o) && l.includes(b.o));

/* ============================================================
   1. TRINN
   ============================================================ */
const VOK = [..."aeiouyæøå"], KON = [..."bdfghjklmnprstv"];
ferdighet({
  id: "l1-vokaler", fag: "lesing", trinn: 1, kap: "Lyder og bokstaver", navn: "Vokaler og konsonanter", ikon: "aei", om: "Finn vokalene. De er med i alle ord!",
  forklar: () => [
    { t: "Bokstavene er delt i to lag. Det ene laget heter {rod:vokaler}. Det andre heter {bla:konsonanter}.", f: F.brikker(["a", "e", "i"], { farger: ["rod", "rod", "rod"] }) + F.brikker(["s", "l", "m"], { farger: ["bla", "bla", "bla"] }) },
    { t: "Det er **ni** vokaler: a, e, i, o, u, y, æ, ø og å.", f: F.brikker(VOK, { s: 24, farger: VOK.map(() => "rod") }) },
    { t: "Vokalene kan du **synge**! Munnen er åpen hele tida. Prøv: Aaaa! Oooo!", les: "Vokalene kan du synge! Munnen er åpen hele tida. Prøv å synge en lang a, og en lang o.", f: snakk([["👩‍🎤", "Aaaaa! Ooooo!"]]) },
    { t: "Når du sier en {bla:konsonant}, gjør leppene, tunga eller tennene noe. Kjenn på **m** og **t**.", f: F.brikker(["m", "t", "b", "k"], { farger: ["bla", "bla", "bla", "bla"] }) },
    { t: "Alle ord har minst én vokal. S-{rod:o}-l. K-{rod:a}-tt. Uten vokaler blir det bare grynt: «Kttn drkkr mlk!»", les: "Alle ord har minst én vokal. Sol har o. Katt har a. Uten vokaler blir det bare grynt!", f: kort([["☀️", ["s", ["o", "rod"], "l"]], ["🐱", ["k", ["a", "rod"], "tt"]]]) },
    { t: "Pass på **y**! Den ser ut som en konsonant, men den er en vokal. Du kan synge den.", f: kort([["🌆", ["b", ["y", "rod"]]], ["✈️", ["fl", ["y", "rod"]]]]) }
  ],
  oppgave(n, r) {
    const hint = "Kan du synge bokstaven med åpen munn? Da er det en vokal.", vk = b => VOK.includes(b), x = r.av(ORD0.filter(q => q.o.length < (n < 4 ? 5 : 9) && q.o !== "øye")), v = [...x.o].filter(vk), fig = F.brikker([...x.o], { s: x.o.length > 6 ? 22 : 30, farger: [...x.o].map(b => vk(b) ? "rod" : "bla") });
    const t = r.av(n < 3 ? [0, 0, 1] : [1, 2, 3, 3]);
    if (t === 0) { const a = r.trekk(VOK.slice(0, n < 2 ? 5 : 9), 2 + (n > 1 ? r.hel(0, 1) : 0)), b = r.trekk(KON, 3); return { type: "flervalg", sp: "Trykk på alle **vokalene**.", riktige: a, feil: b, hint, losning: { t: `Vokalene her er ${og(a)}. Du kan synge dem.`, f: F.brikker([...a, ...b], { s: 26, farger: [...a.map(() => "rod"), ...b.map(() => "bla")] }) } }; }
    if (t === 1) { const l = r.bland([...r.trekk(VOK, 3).map(b => [b, 0]), ...r.trekk(KON, 3).map(b => [b, 1])]); return { type: "sorter", sp: "Er det en vokal eller en konsonant?", kurver: ["Vokal 🎤", "Konsonant"], ting: l, hint, losning: { t: `Vokaler: ${og(l.filter(q => !q[1]).map(q => q[0]))}. Konsonanter: ${og(l.filter(q => q[1]).map(q => q[0]))}.`, f: F.brikker(l.map(q => q[0]), { s: 24, farger: l.map(q => q[1] ? "bla" : "rod") }) } }; }
    if (t === 2) return { type: "tall", sp: `Hvor mange vokaler er det i **${x.o}**?`, fig: em(x.e), svar: v.length, hint: "Se på én bokstav om gangen. Tell bare vokalene.", losning: { t: `${v.length > 1 ? "Vokalene er røde" : "Vokalen er rød"}: ${og(v)}. Det er **${v.length}**.`, f: fig } };
    return { type: "merk", sp: "Trykk på **vokalene** i ordet.", tekst: [...x.o].map(b => vk(b) ? `[${b}]` : b).join("  "), fig: em(x.e), hint, losning: { t: `${v.length > 1 ? "Vokalene" : "Vokalen"} i **${x.o}** er ${og(v)}.`, f: fig } };
  },
  rask: r => { const t = r.hel(0, 8), s = ["vokal", "konsonant", "tall"], k = t < 4 ? 0 : t < 8 ? 1 : 2; return { q: k === 0 ? r.av(VOK) : k === 1 ? r.av(KON) : String(r.hel(2, 9)), svar: s[k], feil: s.filter((_, i) => i !== k) }; }
});

// Korte ord å lese, fra lett til vanskelig
const LES1 = "is sol bil mus ku ape rev hus ris ost båt bok sau lys løk tog buss katt hatt ball kopp sopp sokk egg saks fisk hest telt melk gris tre fly sko stol løve måne kake rose nese eple tann munn fot and øks kost brev frosk tiger klokke krone hammer drage sykkel gulrot robot kanin banan blomst hund maur mygg".split(" ").map(o => ({ o, e: { sokk: "🧦", ris: "🍚", øks: "🪓", brev: "✉️", mygg: "🦟" }[o] || O0[o].e }));
// Ord som ligner: samme første bokstav, samme siste bokstav eller samme vokal
const lignende = (r, x, L, n, k) => { const v = o => [...o].find(b => VOK.includes(b)), p = y => (y.o[0] === x.o[0] ? 3 : 0) + (y.o.slice(-2) === x.o.slice(-2) ? 2 : 0) + (v(y.o) === v(x.o) ? 1 : 0) + (y.o.length === x.o.length ? 1 : 0), l = r.bland(L.filter(y => y.e !== x.e && !forveksles(x, y))); return n < 3 ? l.filter(y => p(y) < 2).concat(l).slice(0, k) : l.sort((a, b) => p(b) - p(a)).slice(0, k + 2).sort(() => r.tall() - .5).slice(0, k); };
const lyder = o => { const ut = []; for (let i = 0; i < o.length; i++) if (o[i] === o[i + 1]) { ut.push(o[i] + o[i]); i++; } else ut.push(o[i]); return ut; };
ferdighet({
  id: "l1-trekk", fag: "lesing", trinn: 1, kap: "Lyder og bokstaver", navn: "Trekk sammen lydene", ikon: "s-o-l", om: "Si lydene etter hverandre, så blir det et ord.",
  forklar: () => [
    { t: "Når vi leser, sier vi **lydene** i bokstavene, én etter én.", f: F.brikker(["s", "o", "l"]) },
    { t: "Så drar vi lydene sammen, som om de sitter på samme strikk. Ikke stopp mellom dem!", f: F.svg(300, 70, [["s", 30], ["o", 150], ["l", 270]].map(([b, x], i) => A.flytt(F.tx(x, 48, b, { s: 44, f: FREK[i] }), { fra: [0, 0], til: [(1 - i) * 82, 0], d: 1, v: 1.6 })).join("")) },
    { t: "Sssooolll ... **sol**!", les: "sol!", f: kort([["☀️", [["s", "rod"], ["o", "bla"], ["l", "gronn"]]]]) },
    { t: "Triks: Hold på den første lyden helt til du er klar med den neste. Mmmmmus!", les: "Triks: Hold på den første lyden helt til du er klar med den neste.", f: snakk([["🧒", "Mmmmm ... uuu ... s! Mus!"]]) },
    { t: "Pass på: Bruk **lyden**, ikke navnet på bokstaven. Det heter ikke «ess-o-ell». Det heter sol.", les: "Pass på: Bruk lyden, ikke navnet på bokstaven. Ordet er sol.", f: kort([["🙅", [["ess-o-ell", "rod"]]], ["👍", [["sol", "gronn"]]]], { s: 20 }) }
  ],
  oppgave(n, r) {
    const x = r.av(vindu(LES1.filter(y => !/nd$/.test(y.o)), n, .35)), l = lyder(x.o), hint = "Si lydene fra venstre. Ikke stopp mellom dem.", los = { t: `${l.map(q => q[0]).join(" - ")} ... **${x.o}**!`, les: `Ordet er ${x.o}.`, f: kort([[x.e, l.map((q, i) => [q, FREK[i % 4]])]]) };
    const s = r.tall();
    if (s < .2) { const i = n < 2 ? 0 : r.hel(0, l.length - 1), f = r.trekk((VOK.includes(l[i]) ? VOK.filter(q => q !== "æ") : [..."slmnrtkbf"]).filter(q => q !== l[i][0]), n < 3 ? 2 : 3).map(q => l[i].length > 1 ? q + q : q); return { type: "valg", sp: "Hvilken lyd mangler?", fig: em(x.e) + F.brikker(l.map((q, j) => j === i ? "?" : q), { s: 34, farger: l.map((_, j) => j === i ? "graa" : "bla") }), svar: l[i], feil: f, hint: "Si navnet på bildet sakte. Hvilken lyd er borte?", losning: los }; }
    if (s < .4) { const ja = r.sjanse(.5), y = ja ? x : lignende(r, x, LES1, 4, 1)[0]; return { type: "valg", sp: "Trekk sammen lydene. Passer ordet til bildet?", fig: em(x.e) + F.brikker(lyder(y.o), { s: 36 }), valg: ["Ja", "Nei"], svar: ja ? "Ja" : "Nei", hint, losning: ja ? los : { t: `Det står **${y.o}**, men bildet er **${x.o}**.`, f: kort([[y.e, y.o], [x.e, x.o]]) } }; }
    if (s < (n < 3 ? .6 : .7)) return { type: "bygg", sp: "Hvilket ord er det på bildet? Bygg det med lydene.", fig: em(x.e), svar: l, ekstra: r.trekk([..."aeiosltrmkn"].filter(b => !x.o.includes(b)), n < 2 ? 1 : n < 4 ? 2 : 3), hint: "Si ordet sakte. Hvilken lyd kommer først?", losning: los };
    return { type: "valg", sp: "Trekk sammen lydene. Hvilket bilde passer?", fig: F.brikker(l, { s: 38 }), svar: bi(x.e), feil: lignende(r, x, LES1, n, n < 3 ? 2 : 3).map(y => bi(y.e)), hint, losning: los };
  }
});

// fra | bytt ut | sett inn | til | bilde
const BYTT1 = "hus h m mus 🐭|mus m h hus 🏠|katt k h hatt 🎩|hatt h k katt 🐱|fil f b bil 🚗|kopp k s sopp 🍄|sopp s k kopp ☕|tau t s sau 🐑|sau s t tau 🪢|lus l m mus 🐭|kok k b bok 📕|fall f b ball ⚽|mann m t tann 🦷|tann t m mann 👨|sokk s k kokk 👨‍🍳|kokk k s sokk 🧦|rose r p pose 🛍️|pose p r rose 🌹|mål m b bål 🔥|bål b n nål 🪡|rake r k kake 🍰|vest v h hest 🐴|hest h v vest 🦺|rot r f fot 🦶|dag d s sag 🪚|ting t r ring 💍|bør b d dør 🚪|sel e o sol ☀️|sal a o sol ☀️|to o e te 🍵|bak a o bok 📕|løs ø y lys 🕯️|ren n v rev 🦊|mus s r mur 🧱|løv v k løk 🧅|låve å ø løve 🦁|lese l n nese 👃|låne l m måne 🌙|slo l k sko 👟|vinn i a vann 💧".split("|").map(s => s.split(" "));
ferdighet({
  id: "l1-bytt", fag: "lesing", trinn: 1, kap: "Lyder og bokstaver", navn: "Bytt en bokstav", ikon: "🪄", om: "Bytt ut én bokstav, så får du et helt nytt ord.",
  forklar: () => [
    { t: "Bokstaver er som tryllestøv. Bytter du **én**, får du et nytt ord!", f: em("🪄") },
    { t: "Her står det **hus**. Vi tar bort {rod:h} og setter inn {bla:m}.", f: F.svg(240, 90, F.tx(130, 62, "us", { s: 52, a: "start" }) + A.ut(F.tx(126, 62, "h", { s: 52, f: "rod", a: "end" }), 1, .5) + A.flytt(A.vis(F.tx(126, 62, "m", { s: 52, f: "bla", a: "end" }), 1.2), { fra: [-60, -50], d: 1.2, v: .9 })) },
    { t: "Hus ble til **mus**!", f: kort([["🏠", [["h", "rod"], "us"]], "→", ["🐭", [["m", "bla"], "us"]]]) },
    { t: "Det virker inni ordet også. Sal, sel, sol! Bare vokalen er ny.", f: kort([["💃", ["s", ["a", "rod"], "l"]], ["🦭", ["s", ["e", "rod"], "l"]], ["☀️", ["s", ["o", "rod"], "l"]]]) },
    { t: "Triks: Les det nye ordet fra start. Ikke gjett. Lyden du byttet, forandrer alt!", f: F.ord([["k", "rod"], "att"], { anim: true }) }
  ],
  oppgave(n, r) {
    const [a, ut, inn, b, e] = r.av(vindu(BYTT1, n, .5)), i = a.indexOf(ut), los = { t: `${stor1(a)} blir til **${b}**.`, f: kort([["🔤", [a.slice(0, i), [ut, "rod"], a.slice(i + 1)]], "→", [e, [b.slice(0, i), [inn, "bla"], b.slice(i + 1)]]]) }, hint = `Dekk til ${ut} med fingeren. Si ${inn} i stedet.`;
    const fig = F.brikker([...a].map((c, j) => c), { farger: [...a].map((_, j) => j === i ? "rod" : "graa"), s: 34 }), feil = andre(r, LES1, 3, x => x.e === e || x.o === a || b === "te" && x.o === "kopp").slice(0, n < 3 ? 2 : 3);
    if (n >= 2 && r.sjanse(.4)) return { type: "valg", sp: `Bytt ut den røde bokstaven med **${inn}**. Hva står det nå?`, fig, svar: b, feil: [...new Set([a, inn + a, b.slice(0, i) + a[i] + inn + b.slice(i + 1)])].filter(x => x !== b).slice(0, 3), hint, losning: los };
    if (n >= 3 && r.sjanse(.4)) return { type: "bygg", sp: `Her står det **${a}**. Bytt én bokstav, så det passer til bildet.`, fig: em(e), svar: [...b], ekstra: [ut], hint: "Hvilken bokstav er ny?", losning: los };
    return { type: "valg", sp: `Bytt ut den røde bokstaven med **${inn}**. Hvilket bilde passer?`, fig, svar: bi(e), feil: feil.map(x => bi(x.e)), hint, losning: los };
  }
});

// lang vokal | kort vokal. Nummeret er plassen til vokalen.
const LANG1 = "sol is bil hus mus bok båt tak lys rev løk ku ape måne kake stol gris nål rose nese fot tog fly brev løve kjole drage krone skål by dør ti ski tre sko".split(" "), KORT1 = "katt hatt sopp kopp ball sokk fisk hest buss egg tann munn vott takk ost penn gull hopp nøtt melk telt saks trapp klokke hammer rygg mygg vegg nisse tromme frosk krabbe flagg seng ring".split(" ");
const PARLK = "tak takk|pen penn|gul gull|bit bitt|hake hakke|mate matte|sur surr|søt søtt|våt vått|lek lekk|fin finn|vil vill|kul kull|hus huss|tur turr|bake bakke|lese lesse|pile pille|smal small".split("|").map(s => s.split(" ")).filter(p => !/^(huss|turr)$/.test(p[1]));
const HINTLK = { tak: "Det er øverst på et hus.", takk: "Det sier vi når vi får noe.", pen: "Det betyr fin.", penn: "Den skriver du med.", gul: "Det er fargen til en sitron.", gull: "En ring kan være laget av det.", bit: "Det er et lite stykke.", bitt: "En mygg kan gi deg et slikt.", hake: "Den er under munnen din.", hakke: "Det er et redskap til å grave med.", mate: "Det betyr å gi mat.", matte: "Den ligger på gulvet, og du tørker føttene på den.", sur: "Slik smaker en sitron.", surr: "Det er lyden av en bie.", søt: "En … kattunge.", søtt: "Et … eple.", våt: "En … sokk.", vått: "Et … håndkle.", lek: "Det er noe barn liker å gjøre.", lekk: "Båten har hull. Den er …", fin: "En … tegning.", finn: "Let og … nøkkelen!", vil: "Jeg … ha mer melk.", vill: "En … tiger bor i jungelen.", kul: "En … lue.", kull: "Det er svart, og det brenner i grillen.", bake: "Vi skal … boller.", bakke: "Vi sykler opp en …", lese: "Jeg kan … bøker.", lesse: "Det betyr å legge ting på en vogn.", pile: "Det betyr å løpe fort.", pille: "Det betyr å plukke på noe med fingrene.", smal: "Det motsatte av bred.", small: "Det er en høy lyd, som når en ballong sprekker." };
const vokFig = (o, lang) => { const i = [...o].findIndex(b => VOK.includes(b)); return F.ord([o.slice(0, i), [o[i], lang ? "rod" : "bla"], o.slice(i + 1)].filter(q => q && q[0] !== ""), { s: 50 }) + F.svg(200, 26, A.tegn(lang ? `<path d="M20 13h160" stroke="${FARGE.rod}" stroke-width="7" stroke-linecap="round"/>` : `<path d="M90 13h20" stroke="${FARGE.bla}" stroke-width="7" stroke-linecap="round"/>`, .5, lang ? 1.4 : .3)); };
ferdighet({
  id: "l1-lang-kort", fag: "lesing", trinn: 1, kap: "Lyder og bokstaver", navn: "Lang eller kort vokal", ikon: "aa·a", om: "Hør om vokalen er lang eller kort.",
  forklar: () => [
    { t: "Vokalen i et ord kan være {rod:lang} eller {bla:kort}.", f: vokFig("tak", true) + vokFig("takk", false) },
    { t: "Et **tak** er på et hus. Hør hvor lang a-en er: taaak.", les: "Et tak er på et hus. Hør hvor lang a-en er. Tak.", f: kort([["🏠", ["t", ["a", "rod"], "k"]]]) },
    { t: "**Takk** sier vi når vi får noe. Her er a-en kort. Den hopper vi fort over!", f: kort([["🎁", ["t", ["a", "bla"], "kk"]]]) },
    { t: "Triks: Ser du to like bokstaver etter vokalen, er vokalen nesten alltid **kort**: ka{bla:tt}, so{bla:pp}, ba{bla:ll}.", les: "Triks: Ser du to like bokstaver etter vokalen, er vokalen nesten alltid kort. Katt. Sopp. Ball.", f: kort([["🐱", ["ka", ["tt", "bla"]]], ["🍄", ["so", ["pp", "bla"]]], ["⚽", ["ba", ["ll", "bla"]]]]) },
    { t: "Pass på: Også **fisk** og **hest** har kort vokal. Det kommer to konsonanter etter den.", f: kort([["🐟", ["f", ["i", "bla"], "sk"]], ["🐴", ["h", ["e", "bla"], "st"]]]) }
  ],
  oppgave(n, r) {
    const lang = r.sjanse(.5), L = lang ? LANG1 : KORT1, o = r.av(n < 3 && !lang ? L.filter(x => /(.)\1/.test(x)) : L), hint = "Si ordet sakte. Kan du dra ut vokalen uten at ordet blir rart?", forkl = lang ? `Vokalen i **${o}** er lang. Du kan holde på den.` : `Vokalen i **${o}** er kort. Det er ${/(.)\1/.test(o) ? "to like bokstaver" : "to konsonanter"} etter den.`;
    if (n >= 3 && r.sjanse(.4)) { const p = r.av(PARLK), k = r.hel(0, 1); return { type: "valg", sp: "Hvilket ord hører du?", lyd: `${p[k]}. ${/…/.test(HINTLK[p[k]]) ? HINTLK[p[k]].replace("…", p[k]) : p[k] + "."}`, lydtekst: HINTLK[p[k]], valg: p, svar: p[k], hint: "Er vokalen lang? Da er det bare én konsonant etter den.", losning: { t: `Du hørte **${p[k]}**. Vokalen er ${k ? "kort, og da er det to like bokstaver etter den." : "lang, og da er det én konsonant etter den."}`, f: vokFig(p[k], !k) } }; }
    if (n >= 2 && r.sjanse(.4)) { const a = r.trekk(LANG1, 3), b = r.trekk(KORT1, 3); return { type: "sorter", sp: "Les ordene. Er vokalen lang eller kort?", kurver: ["Lang ▬▬▬", "Kort ▬"], ting: r.bland([...a.map(x => [x, 0]), ...b.map(x => [x, 1])]), hint, losning: `Lang vokal: ${og(a)}.\nKort vokal: ${og(b)}.` }; }
    if (r.sjanse(.4)) { const m = r.trekk(L, n < 3 ? 2 : 3), en = r.av(lang ? KORT1 : LANG1); return { type: "valg", sp: `Hvilket ord har **${lang ? "kort" : "lang"}** vokal?`, svar: en, feil: m, hint, losning: { t: `**${stor1(en)}** har ${lang ? "kort" : "lang"} vokal. De andre har ${lang ? "lang" : "kort"}.`, f: vokFig(en, !lang) } }; }
    return { type: "valg", sp: "Hør på ordet. Er vokalen lang eller kort?", lyd: o, fig: storT(o, 40), valg: ["Lang", "Kort"], svar: lang ? "Lang" : "Kort", hint, losning: { t: forkl, f: vokFig(o, lang) } };
  }
});

/* ---------- Les ord ---------- */
ferdighet({
  id: "l1-korte", fag: "lesing", trinn: 1, kap: "Les ord", navn: "Les korte ord", ikon: "📖", om: "Les ordet, og finn riktig bilde.",
  forklar: () => [
    { t: "Nå skal du lese ord helt selv. Start alltid med bokstaven til **venstre**.", f: F.svg(210, 90, F.linje(20, 80, 190, 80, { f: "rod", pil: true }) + [..."mus"].map((b, i) => A.inn(F.tx(50 + i * 52, 60, b, { s: 52, f: FREK[i] }), .3 + i * .6)).join("")) },
    { t: "Hva sto det? **Mus!** Så ser du etter bildet av en mus.", f: kort([["🐭", "mus"], ["🏠", "hus"], ["🐄", "ku"]]) },
    { t: "Triks: Les **hele** ordet. «Sol» og «sopp» begynner likt, men de er ikke det samme. Det blir rart å ha en sopp på himmelen!", f: kort([["☀️", ["so", ["l", "rod"]]], ["🍄", ["so", ["pp", "rod"]]]]) },
    { t: "Les ordet en gang til, litt fortere. Da høres det ut som når vi snakker.", f: snakk([["🧒", "s ... o ... l"], ["🧒", "Sol!"]]) }
  ],
  oppgave(n, r) {
    const x = r.av(vindu(LES1, n, .4)), fe = lignende(r, x, LES1, n, n < 2 ? 2 : 3), los = { t: `Det står **${x.o}**.`, f: kort([[x.e, lyder(x.o).map((q, i) => [q, FREK[i % 4]])]]) }, hint = "Les alle bokstavene, også den siste.";
    if (n >= 2 && r.sjanse(.25)) { const v = [x, ...fe.slice(0, n < 4 ? 2 : 3)]; return { type: "par", sp: "Les ordene. Finn bildene som passer.", par: v.map(y => [y.o, bi(y.e)]), hint, losning: { t: v.map(y => y.o).join(", "), f: kort(v.map(y => [y.e, y.o]), { s: 22 }) } }; }
    if (r.sjanse(.4)) return { type: "valg", sp: "Hva er dette? Finn riktig ord.", fig: em(x.e), svar: x.o, feil: fe.map(y => y.o), hint: "Si navnet på bildet. Hvilken lyd begynner det med?", losning: los };
    return { type: "valg", sp: "Les ordet. Hvilket bilde passer?", fig: storT(x.o, 46), svar: bi(x.e), feil: fe.map(y => bi(y.e)), hint, losning: los };
  },
  rask: (r, n) => { const x = r.av(vindu(LES1, n, .5)); return { q: bi(x.e), svar: x.o, feil: lignende(r, x, LES1, 3, 3).map(y => y.o) }; }
});

const RIM1 = "sol stol fiol|hus mus lus|katt hatt natt skatt|is gris ris pris|bil pil smil|ball fall skall|by sky fly|tre kne ble|bok krok klok|sopp kopp topp|rev brev skrev|lese nese|måne låne|sko klo tro|sau tau|ku sju du|bål mål nål skål|hest fest best|kake rake hake|stein bein|tann mann|sokk kokk|fisk disk|rose pose dose|høy tøy støy|ring ting|sang lang gang|dag sag lag|bjørn ørn|egg vegg skjegg|glass plass|bord ord jord|båt våt gråt|kjole skole|løpe kjøpe|seng streng".split("|").map(s => s.split(" "));
ferdighet({
  id: "l1-rim", fag: "lesing", trinn: 1, kap: "Les ord", navn: "Rimord", ikon: "🎶", om: "Les ordene, og finn dem som rimer.",
  forklar: () => [
    { t: "Rimord høres like ut på slutten. Ofte ser de like ut også!", f: kort([["🐱", ["k", ["att", "rod"]]], ["🎩", ["h", ["att", "rod"]]], ["🌙", ["n", ["att", "rod"]]]]) },
    { t: "Kan du lese **katt**, kan du nesten lese **hatt** og **natt** også. Bare starten er ny.", f: setn([["k", "bla"], ["att", "rod"], "  ", ["h", "bla"], ["att", "rod"], "  ", ["n", "bla"], ["att", "rod"]], 40) },
    { t: "Triks: Dekk til den første bokstaven. Er resten lik, rimer de.", f: F.brikker(["🖐️", "a", "t", "t"], { farger: ["gul", "rod", "rod", "rod"] }) },
    { t: "Pass på: **sol** og **sopp** begynner likt, men de rimer ikke.", f: kort([["☀️", ["so", ["l", "bla"]]], ["🍄", ["so", ["pp", "rod"]]]]) }
  ],
  oppgave(n, r) {
    const g = r.av(RIM1), [a, b] = r.trekk(g, 2), hint = "Se på slutten av ordene.", annet = r.bland(RIM1.filter(q => q !== g)), start = annet.flat().filter(o => o[0] === a[0]), fe = n < 3 || !start.length ? annet.slice(0, 3).map(q => r.av(q)) : [r.av(start), ...annet.filter(q => !q.some(o => o[0] === a[0])).slice(0, 2).map(q => r.av(q))];
    const los = { t: `**${stor1(a)}** og **${b}** rimer.`, f: setn([[a, "rod"], "  ", [b, "rod"]], 40) };
    if (n >= 2 && r.sjanse(.35)) { const v = r.trekk(RIM1, n < 4 ? 3 : 4).map(q => r.trekk(q, 2)); return { type: "par", sp: "Finn parene som rimer.", par: v, hint, losning: v.map(q => `${q[0]} og ${q[1]}`).join("\n") }; }
    if (n >= 3 && g.length > 2 && r.sjanse(.5)) return { type: "flervalg", sp: `Trykk på alle som rimer på **${a}**.`, riktige: g.filter(o => o !== a).slice(0, 3), feil: fe, hint, losning: { t: `${stor1(og(g))} rimer.`, f: setn(g.slice(0, 3).flatMap((o, i) => i ? ["  ", [o, "rod"]] : [[o, "rod"]]), 34) } };
    return { type: "valg", sp: `Hvilket ord rimer på **${a}**?`, svar: b, feil: n < 2 ? fe.slice(0, 2) : fe, hint, losning: los };
  },
  rask: r => { const g = r.av(RIM1), [a, b] = r.trekk(g, 2); return { q: a, svar: b, feil: r.trekk(RIM1.filter(q => q !== g), 3).map(q => r.av(q)) }; }
});

const TOKON = "fly ✈️ fl|sko 👟 sk|tre 🌳 tr|stol 🪑 st|gris 🐷 gr|frosk 🐸 fr|flue 🪰 fl|blomst 🌼 bl|brev ✉️ br|brød 🍞 br|krone 👑 kr|krabbe 🦀 kr|klokke ⏰ kl|slange 🐍 sl|svane 🦢 sv|snegl 🐌 sn|snømann ⛄ sn|traktor 🚜 tr|trompet 🎺 tr|drage 🐉 dr|druer 🍇 dr|stein 🪨 st|plaster 🩹 pl|prinsesse 👸 pr|spøkelse 👻 sp|blyant ✏️ bl|briller 👓 br|blekksprut 🐙 bl|skrue 🔩 sk|kniv 🔪 kn|klovn 🤡 kl|smør 🧈 sm|støvel 👢 st|sverd ⚔️ sv|slott 🏰 sl|bro 🌉 br|skorpion 🦂 sk|krokodille 🐊 kr|glad 😀 gl|gråter 😢 gr".split("|").map(s => { const [o, e, k] = s.split(" "); return { o, e, k }; });
ferdighet({
  id: "l1-to-kons", fag: "lesing", trinn: 1, kap: "Les ord", navn: "To konsonanter først", ikon: "fl-", om: "Les ord som fly, blå og sko.",
  forklar: () => [
    { t: "Noen ord starter med **to** konsonanter etter hverandre. De må henge tett sammen.", f: kort([["✈️", [["fl", "rod"], "y"]], ["👟", [["sk", "rod"], "o"]], ["🌳", [["tr", "rod"], "e"]]]) },
    { t: "Si f, og gli rett over til l: fffl ... **fly**!", les: "Si den første lyden, og gli rett over til den neste. Fly!", f: F.svg(220, 80, A.flytt(F.tx(50, 56, "f", { s: 48, f: "rod" }), { til: [38, 0], d: .6 }) + F.tx(108, 56, "l", { s: 48, f: "rod" }) + A.vis(F.tx(140, 56, "y", { s: 48 }), 1.6)) },
    { t: "Pass på! Mister du én lyd, blir det et annet ord. **Skål** uten s blir **kål**. **Bris** uten b blir **ris**.", f: kort([["💨", [["b", "rod"], "ris"]], "→", ["🍚", "ris"]]) },
    { t: "Triks: Les slutten først! **y** ... **ly** ... **fly**.", f: F.svg(240, 80, A.rekke([[F.tx(120, 56, "y", { s: 50 }), 1.3], [F.tx(120, 56, "ly", { s: 50 }), 1.3], [F.tx(120, 56, "fly", { s: 50, f: "rod" }), 1]])) }
  ],
  oppgave(n, r) {
    const x = r.av(n < 3 ? TOKON.slice(0, 24) : TOKON), [a, b] = x.k, rest = x.o.slice(2), hint = "Si ordet sakte. Hør på de to første lydene.", andreK = r.trekk([...new Set(TOKON.map(y => y.k))].filter(k => k !== x.k && (n < 3 || k[0] === a || k[1] === b)), 3), los = { t: `**${stor1(x.o)}** begynner med {rod:${x.k}}.`, f: kort([[x.e, [[x.k, "rod"], rest]]]) };
    const t = r.hel(0, n < 2 ? 1 : 3);
    if (t === 0) return { type: "valg", sp: "Les ordet. Hvilket bilde passer?", fig: storT(x.o, 44), svar: bi(x.e), feil: lignende(r, x, TOKON, n, n < 3 ? 2 : 3).map(y => bi(y.e)), hint: "Les de to første bokstavene sammen.", losning: los };
    if (t === 1) return { type: "fyll", sp: "Hva mangler i ordet?", fig: em(x.e), tekst: `[${[x.k, ...andreK.slice(0, n < 3 ? 2 : 3)].join("|")}]${rest}`, hint, losning: los };
    if (t === 2) return { type: "valg", sp: "Hvilket ord er riktig skrevet?", fig: em(x.e), svar: x.o, feil: [a + rest, b + rest, b + a + rest], hint, hvis: { [a + rest]: `Du mangler lyden til ${b}.`, [b + rest]: `Du mangler lyden til ${a}, helt først.`, [b + a + rest]: "De to første bokstavene har byttet plass." }, losning: los };
    const k2 = r.av([...new Set(TOKON.map(y => y.k))].filter(k => k !== x.k && TOKON.filter(y => y.k === k).length > 1)), g1 = TOKON.filter(y => y.k === x.k).slice(0, 3), g2 = TOKON.filter(y => y.k === k2).slice(0, 3); return { type: "sorter", sp: "Les ordene. Hvilke to bokstaver begynner de med?", kurver: [x.k + "-", k2 + "-"], ting: [...g1.map(y => [bi(y.e, y.o), 0]), ...g2.map(y => [bi(y.e, y.o), 1])], hint: "Se på de to første bokstavene.", losning: `${x.k}: ${og(g1.map(y => y.o))}\n${k2}: ${og(g2.map(y => y.o))}` };
  },
  rask: r => { const x = r.av(TOKON.filter(y => y.o.length < 9)); return { q: bi(x.e, "__" + x.o.slice(2)), svar: x.k, feil: r.trekk([...new Set(TOKON.map(y => y.k))].filter(k => k !== x.k), 3) }; }
});

const OFTE1 = "og jeg det er en på i vi du har han hun til med var ikke som kan vil skal for så nå her der hva hvor meg deg min din av men eller hvem også alle etter under over noen når fordi bare".split(" ");
const SMAA1 = `Jeg [er|og|en] seks år.
Katten [og|er|i] hunden leker.
Boka ligger [på|og|jeg] bordet.
[Vi|Er|Og] skal på tur.
Har du [en|på|er] ball?
Fisken bor [i|og|er] vannet.
Jeg vil [ikke|en|på] legge meg.
Skal [du|og|til] være med?
Vi går [til|er|vi] skolen.
Hun [har|og|i] en rød lue.
Jeg [kan|på|en] lese!
[Hva|Og|Til] heter du?
[Han|Og|På] er broren min.
Vi spiste [og|på|er] gikk hjem.
Klokka [var|og|til] åtte.
[Nå|Og|En] må vi gå!
[Hvor|Hva|Og] bor du?
Gi ballen til [meg|jeg|og].
Sekken står [der|er|og] borte.
Jeg liker is, [men|er|på] ikke brus.
Vil du ha saft [eller|er|på] melk?
Kan jeg bli [med|er|jeg]?
Jeg er [så|og|til] trøtt!
[Hvem|Hvor|Til] er der?
Katten hopper [over|og|er] gjerdet.
Det er [min|meg|jeg] hatt!
Hunden løp [etter|er|jeg] bilen.
[Alle|Er|På] barna lo.
Hun gråt [fordi|på|en] hun slo seg.
Vi leker ute [når|en|på] det er sol.
Bamsen ligger [under|jeg|og] senga.
[Noen|Er|Og] har spist kaka mi!
Du er snill, og det er jeg [også|er|på].
Jeg vil [bare|en|og] ha én bolle.`.split("\n");
const LT1 = {}; SMAA1.forEach(t => { const o = /\[([^|\]]+)/.exec(t)[1].toLowerCase(); LT1[o] = t.replace(/\[[^\]]*\]/, "…"); });
Object.entries({ jeg: "Hei! … heter Emma.", det: "… regner ute.", som: "Han er like høy … meg.", skal: "I morgen … vi på tur.", vil: "Jeg … så gjerne ha en hund!", for: "Takk … maten!", her: "Kom hit! Jeg er …!", der: "Ikke her, men …!", deg: "Hei, du! Jeg har lett etter …!", din: "Er du kald? Ta på deg lua …!", min: "Jeg fryser på nesa …!", av: "Skoene er våte. Ta dem …!", en: "Jeg har … hund.", ikke: "Nei, jeg vil …!", også: "Kan jeg få en is …?", hun: "Dette er Emma. … er seks år.", hvem: "… vil leke med meg?", etter: "Fem kommer rett … fire.", over: "Flyet flyr høyt … skyene.", under: "Vi gjemmer oss … bordet.", nå: "Vi kan ikke vente. Vi må gå …!", bare: "Jeg er … fem år, og du er seks.", var: "I går … det sol.", er: "Nå … klokka åtte.", kan: "Fugler … fly.", vi: "Per og jeg er venner. … leker hver dag.", på: "Jeg har sko … føttene.", i: "Jeg har penger … lomma." }).forEach(([o, t]) => { LT1[o] = t; });
const SSETN1 = SMAA1.map(t => t.replace(/\[([^|\]]+)[^\]]*\]/, "$1")), harOrd = (t, o) => t.toLowerCase().split(/[^a-zæøå]+/).includes(o);
ferdighet({
  id: "l1-smaaord", fag: "lesing", trinn: 1, kap: "Les ord", navn: "Småord du ser ofte", ikon: "og", om: "Kjenn igjen de små ordene som er med overalt.",
  forklar: () => [
    { t: "Noen små ord er med i nesten hver eneste setning: **og**, **jeg**, **det**, **er**.", f: F.brikker(["og", "jeg", "det", "er"], { s: 28 }) },
    { t: "Mange av dem skrives **ikke** slik vi sier dem. «Jeg» høres ut som «jæi». «Det» høres ut som «de».", les: "Mange av dem skrives ikke slik vi sier dem. Hør: jeg. Hør: det. Du hører ikke alle bokstavene.", f: kort([["🧒", [["jeg", "rod"]]], ["👉", [["det", "bla"]]]]) },
    { t: "Derfor lærer vi hele ordet som et **bilde**. Se på det, si det, lukk øynene, og se det for deg.", f: snakk([["👀", "Se på ordet: og"], ["😌", "Jeg ser det for meg!"]]) },
    { t: "Når du kan småordene, går lesingen mye fortere. Da kan du bruke kreftene på de lange ordene!", f: setn([["Jeg", "rod"], " har ", ["en", "rod"], " ", ["hund", "bla"]], 32) }
  ],
  oppgave(n, r) {
    const o = r.av(vindu(OFTE1, n, .5)), hint = "Se på den første og den siste bokstaven.", L = OFTE1.filter(x => x !== o), p = x => (x[0] === o[0] ? 2 : 0) + (x.slice(-1) === o.slice(-1) ? 2 : 0) + (x.length === o.length ? 1 : 0), fe = n < 3 ? r.trekk(L.filter(x => p(x) < 3), 3) : r.bland(L).sort((a, b) => p(b) - p(a)).slice(0, 3);
    const s = r.tall(), alt = LT1[o] ? { lyd: `${o}. ${LT1[o].replace(/^…/, stor1(o)).replace("…", o)}`, lydtekst: LT1[o] } : { lyd: o, lydtekst: `Et ord på ${o.length} bokstaver: ${o.toUpperCase()}` };
    if (s < .22 && SSETN1.some(t => harOrd(t, o))) { const m = SSETN1.filter(t => harOrd(t, o)), a = r.av(m), and = r.trekk(SSETN1.filter(t => t !== a), n < 3 ? 1 : 2), T3 = r.bland([a, ...and]); return { type: "merk", sp: `Trykk på ordet **${o}** hver gang du ser det.`, tekst: T3.join(" ").split(" ").map(q => { const k = /^([^a-zæøåA-ZÆØÅ]*)(.*?)([^a-zæøåA-ZÆØÅ]*)$/.exec(q); return k[2].toLowerCase() === o ? `${k[1]}[${k[2]}]${k[3]}` : q; }).join(" "), hint: "Les sakte. Ordet kan også stå først i en setning, med stor bokstav.", losning: { t: `Du skulle finne **${o}**.`, f: F.brikker([...o], { s: 32 }) } }; }
    if (s < .4 && o.length > 1) return { type: "bygg", sp: "Bygg ordet du hører.", ...alt, svar: [...o], ekstra: n < 3 ? [] : r.trekk([..."aeiorsnt"].filter(b => !o.includes(b)), n - 2), hint: "Se ordet for deg. Noen småord skrives ikke slik de høres ut.", losning: { t: `Det er ordet **${o}**.`, f: F.brikker([...o], { s: 32 }) } };
    if (s < .65) return { type: "valg", sp: "Hvilket ord hører du?", ...alt, svar: o, feil: n < 2 ? fe.slice(0, 2) : fe, hint, losning: { t: `Det er ordet **${o}**. Se godt på det!`, f: F.brikker([...o], { s: 32 }) } };
    const t = r.av(vindu(SMAA1, n, .5)), sv = /\[([^|]+)/.exec(t)[1]; return { type: "fyll", sp: "Hvilket ord mangler?", tekst: t, hint: "Les setningen med hvert av ordene. Hva høres riktig ut?", losning: { t: `**${stor1(t.replace(/\[([^|]+)[^\]]*\]/, "$1"))}** Bare «${sv.toLowerCase()}» passer her.`, f: storT(t.replace(/\[([^|]+)[^\]]*\]/, "{rod:$1}"), 26) } };
  },
  rask: r => { const o = r.av(OFTE1); return { q: o.toUpperCase(), svar: o, feil: r.bland(OFTE1.filter(x => x !== o)).sort((a, b) => (b[0] === o[0] || b.slice(-1) === o.slice(-1)) - (a[0] === o[0] || a.slice(-1) === o.slice(-1))).slice(0, 3) }; }
});

const LANGE1 = "eple kake måne løve tiger ape rose nese panda kanin banan tomat robot sebra potet kaktus gulrot hammer sitron pizza rakett delfin agurk ballong koala kamera ananas elefant dinosaur edderkopp paraply sommerfugl flaggermus appelsin spøkelse marihøne krokodille helikopter ambulanse papegøye pannekaker".split(" ").map(o => O0[o]);
ferdighet({
  id: "l1-lengre", fag: "lesing", trinn: 1, kap: "Les ord", navn: "Lengre ord i biter", ikon: "🐊", om: "Les lange ord ved å dele dem i små biter.",
  forklar: () => [
    { t: "Et langt ord kan se skummelt ut. Men det er bare korte biter på rad!", f: F.ord("krokodille", { s: 40 }) },
    { t: "Del det i **stavelser**: kro - ko - dil - le.", les: "Del det i stavelser. Krokodille.", f: F.brikker(["kro", "ko", "dil", "le"], { s: 26 }) },
    { t: "Les én bit om gangen. Så sier du alt sammen fort. **Krokodille!**", f: kort([["🐊", [["kro", "rod"], ["ko", "bla"], ["dil", "gronn"], ["le", "oransje"]]]]) },
    { t: "Triks: Det er en **vokal** i hver bit. Finn vokalene, så finner du bitene.", f: F.ord(["b", ["a", "rod"], "n", ["a", "rod"], "n"], { anim: true }) },
    { t: "Pass på: Ikke gjett ut fra starten! **Ba**nan og **ba**llong begynner likt.", f: kort([["🍌", [["ba", "rod"], "nan"]], ["🎈", [["ba", "rod"], "llong"]]]) }
  ],
  oppgave(n, r) {
    const x = r.av(vindu(LANGE1, n, .4)), hint = "Les én bit om gangen.", los = { t: `${x.st.join(" - ")}. Ordet er **${x.o}**.`, les: `Ordet er ${x.o}.`, f: kort([[x.e, x.st.map((q, i) => [q, FREK[i % 4]])]]) }, fe = lignende(r, x, LANGE1, n, n < 3 ? 2 : 3);
    if (r.sjanse(.35)) return { type: "bygg", sp: "Bygg ordet av bitene.", fig: em(x.e), svar: x.st, ekstra: n < 2 ? [] : r.trekk(["la", "mi", "so", "ne", "ku", "ra"].filter(q => !x.st.includes(q)), n < 4 ? 1 : 2), hint: "Klapp ordet. Hvilken bit kommer først?", losning: los };
    if (r.sjanse(.4)) return { type: "valg", sp: "Hva er dette? Finn riktig ord.", fig: em(x.e), svar: x.o, feil: fe.map(y => y.o), hint: "Hvilken lyd begynner det med? Hva slutter det med?", losning: los };
    return { type: "valg", sp: "Les ordet. Hvilket bilde passer?", fig: n < 4 ? F.brikker(x.st, { s: 28 }) : storT(x.o, 38), svar: bi(x.e), feil: fe.map(y => bi(y.e)), hint, losning: los };
  }
});

/* ---------- Les setninger ---------- */
// Tegninger som kan ha ulik farge, i en rute på 100 x 80. [bestemt form, ubestemt form med artikkel, intetkjønn, tegning]
const S1 = `stroke="#1d1a2f" stroke-width="3" stroke-linejoin="round"`, TING1 = [
  ["Bilen", "en", "bil", c => `<path d="M8 58V46q0-8 12-10l12-16q4-5 10-5h18q7 0 11 5l11 16q12 1 12 11v11z" fill="${c}" ${S1}/><path d="M36 34l8-11h9v11zM59 23h4q3 0 5 3l6 8H59z" fill="#dff0ff" ${S1}/><circle cx="29" cy="59" r="9" fill="#444" ${S1}/><circle cx="73" cy="59" r="9" fill="#444" ${S1}/>`],
  ["Ballen", "en", "ball", c => `<circle cx="50" cy="42" r="30" fill="${c}" ${S1}/><path d="M22 34q28 14 56 0M50 12q-14 30 0 60" fill="none" stroke="#1d1a2f" stroke-width="2.5"/>`],
  ["Huset", "et", "hus", c => `<path d="M20 74V40h60v34z" fill="${c}" ${S1}/><path d="M12 42L50 10l38 32z" fill="#8a5a2b" ${S1}/><path d="M44 74V54h13v20z" fill="#fff" ${S1}/>`],
  ["Båten", "en", "båt", c => `<path d="M50 50V8l28 34H50z" fill="#fff" ${S1}/><path d="M12 52h76q-6 20-20 20H32q-14 0-20-20z" fill="${c}" ${S1}/>`],
  ["Hatten", "en", "hatt", c => `<path d="M30 58V16q20-6 40 0v42z" fill="${c}" ${S1}/><path d="M12 58q38 12 76 0v8q-38 12-76 0z" fill="${c}" ${S1}/>`],
  ["Ballongen", "en", "ballong", c => `<path d="M50 60q-6 10 2 18" fill="none" stroke="#1d1a2f" stroke-width="2.500"/><ellipse cx="50" cy="32" rx="23" ry="28" fill="${c}" ${S1}/><path d="M46 60h8l-4-5z" fill="${c}" ${S1}/>`],
  ["Koppen", "en", "kopp", c => `<path d="M66 28h10q12 12-2 24h-8" fill="none" stroke="#1d1a2f" stroke-width="6"/><path d="M22 20h46v34q0 16-23 16T22 54z" fill="${c}" ${S1}/>`],
  ["Flagget", "et", "flagg", c => `<path d="M24 78V8" stroke="#1d1a2f" stroke-width="5" stroke-linecap="round"/><path d="M26 12q26-8 56 4v34q-30-12-56-4z" fill="${c}" ${S1}/>`],
  ["Blomsten", "en", "blomst", c => `<path d="M50 40v38" stroke="#22a559" stroke-width="6" stroke-linecap="round"/>${[0, 72, 144, 216, 288].map(v => `<circle cx="${rd(50 + 16 * Math.sin(v * Math.PI / 180))}" cy="${rd(30 - 16 * Math.cos(v * Math.PI / 180))}" r="11" fill="${c}" ${S1}/>`).join("")}<circle cx="50" cy="30" r="8" fill="#fff" ${S1}/>`]
];
const FARGE1 = [["rød", "rødt", "#ff5a45"], ["blå", "blått", "#3b82f6"], ["grønn", "grønt", "#22a559"], ["gul", "gult", "#ffd23f"], ["brun", "brunt", "#8a5a2b"], ["rosa", "rosa", "#ff9ecb"]];
const bort = (g, x, y = 0) => `<g transform="translate(${x} ${y})">${g}</g>`;
const farget = (t, f) => t[3](f[2]), ett = t => t[1] === "et", adj = (t, f) => f[ett(t) ? 1 : 0];
const DYR1 = [["Katten", "🐱", "katt", "katter"], ["Hunden", "🐶", "hund", "hunder"], ["Musa", "🐭", "mus", "mus"], ["Grisen", "🐷", "gris", "griser"], ["Apen", "🐵", "ape", "aper"], ["Bjørnen", "🐻", "bjørn", "bjørner"], ["Reven", "🦊", "rev", "rever"], ["Løven", "🦁", "løve", "løver"], ["Kaninen", "🐰", "kanin", "kaniner"], ["Frosken", "🐸", "frosk", "frosker"], ["Pandaen", "🐼", "panda", "pandaer"]];
const emo = (e, x, y, s = 40) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`;
// Et bord eller en eske i en rute på 150 x 100, med dyr på ulike steder
const BORD = `<path d="M12 50h76M23 50v44M77 50v44" stroke="#a56a3a" stroke-width="9" stroke-linecap="round"/>`, ESKE = `<path d="M18 52h64v42H18z" fill="#d9a066" ${S1}/><path d="M18 52L6 41M82 52l12-11" stroke="#1d1a2f" stroke-width="4" stroke-linecap="round"/>`;
const STED1 = [["på bordet", e => BORD + emo(e, 50, 43)], ["under bordet", e => BORD + emo(e, 50, 92, 35)], ["ved siden av bordet", e => BORD + emo(e, 120, 92)], ["i esken", e => emo(e, 50, 62, 44) + ESKE], ["ved siden av esken", e => ESKE + emo(e, 122, 92)], ["på taket", e => bort(TING1[2][3]("#ffd23f"), 24, 24) + emo(e, 74, 42, 36)], ["i båten", e => emo(e, 74, 72, 46) + bort(TING1[3][3]("#3b82f6").replace(/<path[^>]*?fill="#fff"[^>]*>/, ""), 24, 10)]];
const HAND1 = [["spiser et eple", "🍎"], ["spiser en banan", "🍌"], ["spiser is", "🍦"], ["spiser kake", "🍰"], ["spiller gitar", "🎸"], ["spiller trompet", "🎺"], ["leser en bok", "📕"], ["har en ballong", "🎈"], ["har en krone", "👑", 1], ["har en hatt", "🎩", 1], ["har en gave", "🎁"], ["drikker melk", "🥛"]];
const handFig = (e, h) => F.svg(130, 100, h[2] ? emo(e, 65, 94, 54) + emo(h[1], 65, 50, 40) : emo(e, 48, 76, 58) + emo(h[1], 102, 84, 40), { maks: 160 }), stedFig = (e, s) => F.svg(150, 100, s[1](e), { maks: 200 }), tegnFig = g => F.svg(100, 84, g, { maks: 130 });
ferdighet({
  id: "l1-setning", fag: "lesing", trinn: 1, kap: "Les setninger", navn: "Les setningen, finn bildet", ikon: "🖼️", om: "Les en kort setning, og finn bildet som passer.",
  forklar: () => [
    { t: "En **setning** er ord som hører sammen og forteller noe. Den starter med stor bokstav og slutter med punktum.", f: setn([["K", "rod"], "atten sover", [".", "rod"]], 38) },
    { t: "Les **ett** ord om gangen. Så leser du hele setningen en gang til, uten å stoppe.", f: F.svg(330, 60, ["Hunden", "har", "en", "hatt."].map((o, i) => A.inn(F.tx([12, 122, 176, 222][i], 40, o, { s: 27, a: "start", f: FREK[i] }), .2 + i * .6)).join("")) },
    { t: "Hva ser du for deg nå? En hund ... med hatt!", f: handFig("🐶", HAND1[9]) },
    { t: "Små ord kan forandre alt. **På** bordet og **under** bordet er ikke det samme!", f: stedFig("🐱", STED1[0]) + stedFig("🐱", STED1[1]) },
    { t: "Triks: Sjekk både **hvem** det er, og **hva** eller **hvor**. Begge deler må stemme med bildet.", f: kort([["🐶", "hvem?"], ["🎩", "hva?"], ["📦", "hvor?"]]) }
  ],
  oppgave(n, r) {
    const hint = "Les setningen en gang til. Stemmer alt med bildet?", t = r.av([[0, 1], [0, 1, 1, 2], [2, 2, 3, 1], [2, 3, 4, 5], [4, 5, 5, 2]][n - 1]); let l, hull;   // l: [setning, bilde], den første er riktig. hull: setningen med ett ord å velge
    const lag = (...x) => { l = x; };
    if (t === 0) { const a = r.av(TING1), [f, g, h] = r.trekk(FARGE1, 3), b = r.av(TING1.filter(x => x !== a)), q = (x, y) => [`${x[0]} er ${adj(x, y)}.`, tegnFig(farget(x, y))]; lag(q(a, f), q(a, g), n < 2 ? q(b, h) : q(a, h), q(b, f)); hull = `${a[0]} er [${adj(a, f)}|${adj(a, g)}|${adj(a, h)}].`; }
    else if (t === 1) { const [d, d2, d3] = r.trekk(DYR1, 3), [h, h2] = r.trekk(HAND1, 2), q = (x, y) => [`${x[0]} ${y[0]}.`, handFig(x[1], y)]; lag(q(d, h), q(d, h2), q(d2, h), q(d2, h2)); hull = `[${d[0]}|${d2[0]}|${d3[0]}] ${h[0]}.`; }
    else if (t === 2) { const [d, d2] = r.trekk(DYR1, 2), [a, b] = r.trekk(STED1, 2), q = (x, y) => [`${x[0]} er ${y[0]}.`, stedFig(x[1], y)]; lag(q(d, a), q(d, b), q(d2, a), q(d2, b)); if (/bordet/.test(a[0])) hull = `${d[0]} er [${[a, ...STED1.slice(0, 3).filter(x => x !== a)].map(x => x[0].replace(" bordet", "")).join("|")}] bordet.`; }
    else if (t === 3) { const [a, b] = r.trekk(TING1, 2), [f, g] = r.trekk(FARGE1, 2), q = (x, y) => [`Jeg ser ${a[1]} ${adj(a, x)} ${a[2]} og ${b[1]} ${adj(b, y)} ${b[2]}.`, F.svg(200, 84, farget(a, x) + bort(farget(b, y), 100), { maks: 200 })]; lag(q(f, g), q(g, f), q(f, f), q(g, g)); }
    else if (t === 4) { const [d, e] = r.trekk(DYR1, 2), [i, j] = r.trekk([1, 2, 3, 4], 2), ant = (k, y) => k === 1 ? (y[2] === "mus" ? "ei " : "en ") + y[2] : tallord(k) + " " + y[3], q = (a, b) => [`Det er ${ant(a, d)} og ${ant(b, e)}.`, F.svg(170, 96, Array.from({ length: a }, (_, k) => emo(d[1], 24 + k * 40, 42, 32)).join("") + Array.from({ length: b }, (_, k) => emo(e[1], 24 + k * 40, 86, 32)).join(""), { maks: 200 })]; lag(q(i, j), q(j, i), q(i, i), q(j, j)); }
    else { const [d, e] = r.trekk(DYR1, 2), [a, b, c] = r.bland(STED1.slice(0, 3)), q = (x, y, k) => [`${x[0]} er ${a[0]}, og ${y[0].toLowerCase()} er ${k[0]}.`, F.svg(150, 100, a[1](x[1]) + k[1](y[1]).replace(BORD, ""), { maks: 200 })]; lag(q(d, e, b), q(e, d, b), q(d, e, c), q(e, d, c)); }
    const [s, rett] = l[0], k = r.tall(), los = { t: `**${s}** Dette bildet passer.`, f: rett };
    if (hull && k < .2) return { type: "fyll", sp: "Hvilket ord passer til bildet?", fig: rett, tekst: hull, hint: "Se på bildet. Les setningen med hvert av ordene.", losning: { t: `**${s}**`, f: rett } };
    if (k < .45) return { type: "valg", sp: "Hvilken setning passer til bildet?", fig: rett, svar: s, feil: l.slice(1, n < 3 ? 3 : 4).map(x => x[0]), hint: "Les alle setningene. Bare én stemmer helt.", losning: { t: `**${s}**`, f: rett } };
    if (k < .65) { const ja = r.sjanse(.5), y = ja ? l[0] : r.av(l.slice(1)); return { type: "valg", sp: "Stemmer setningen med bildet?", fig: storT(y[0], 26) + rett, valg: ["Ja", "Nei"], svar: ja ? "Ja" : "Nei", hint, losning: ja ? { t: `Ja. **${s}**`, f: rett } : { t: `Nei. På bildet er det slik: **${s}**`, f: rett } }; }
    return { type: "valg", sp: "Les setningen. Hvilket bilde passer?", fig: storT(s, 28), svar: { f: rett }, feil: l.slice(1, n < 3 ? 3 : 4).map(x => ({ f: x[1] })), hint, losning: los };
  }
});

const GJOR1 = `Trykk på månen.|🌙|☀️ ☁️
Trykk på sola.|☀️|🌙 ⭐
Trykk på en katt.|🐱|🐶 🐰
Trykk på en fisk.|🐟|🐱 🐶
Trykk på et tog.|🚂|🚗 🚲
Trykk på et eple.|🍎|🍌 🍐
Trykk på en banan.|🍌|🍎 🍓
Trykk på bilen.|🚗|🚲 ✈️
Trykk på ei ku.|🐮|🐷 🐴
Trykk på et dyr.|🐴|🚗 🏠
Trykk på en is.|🍦|🍕 🍞
Trykk på det du kan spise.|🍞|👟 🔑
Trykk på båten.|⛵|🚌 🚲
Trykk på noe som kan fly.|✈️|🚗 🚲
Trykk på et tre.|🌳|🌷 🍄
Trykk på to dyr.|🐷 🐮|🍎 🚌
Trykk på en sokk.|🧦|👟 🧤
Trykk på hunden og katten.|🐶 🐱|🐭 🐷
Trykk på noe som er gult.|🍋|🍓 🫐
Trykk på to ting du kan spise.|🍕 🍌|🧦 🪑
Trykk på noe som er grønt.|🐸|🐷 🐥
Trykk på den som sier mø.|🐮|🐷 🐱
Trykk på noe du kan ha på hodet.|🎩|👟 🧦
Trykk på noe du kan lese.|📕|🥄 ⚽
Trykk på en fugl.|🦆|🐟 🐱
Trykk på noe du har på føttene.|🧦|🧤 👓
Trykk på noe du kan drikke.|🥛|🍞 🧀
Trykk på det som er rundt.|⚽|📕 ✏️
Trykk på noe du kan sitte på.|🪑|🥄 🎈
Trykk på sola og månen.|☀️ 🌙|☁️ 🌈
Trykk på noe som lyser.|🕯️|🥄 📕
Trykk på bilen og båten.|🚗 ⛵|🚲 ✈️
Trykk på noe som bor i havet.|🐙|🐮 🐔
Trykk på eplet og osten.|🍎 🧀|🍌 🥚
Trykk på alt som har hjul.|🚲 🚌|⛵ 🐴
Trykk på to ting du kan lese.|📕 📰|⚽ 🥄
Trykk på alt som er frukt.|🍐 🍌|🧀 🥚
Trykk på to ting som flyr.|🚁 ✈️|🚗 ⛵
Trykk på alt som ikke er en bamse.|🎈 🚗|🧸
Trykk på alle dyrene.|🐱 🐟 🐸|🚗 🏠
Trykk på det største dyret.|🐘|🐭 🐱
Trykk på alt du kan ha på deg.|👕 🧦 🧤|🍎 📕
Trykk på det minste dyret.|🐜|🐴 🐻
Trykk på alt som bor i vann.|🐟 🐙 🦀|🐱 🐓
Trykk på den som sier kykeliky.|🐓|🐑 🐭
Trykk på alt som er rødt.|🍓 🍅|🥕 🍌
Trykk på alle dyrene som kan fly.|🦉 🦋|🐷 🐢
Trykk på alle grønnsakene.|🥕 🥦|🍦 🍰
Trykk på det som er kaldt.|🧊 🍦|🔥 ☀️
Trykk på alle som har vinger.|🦋 🦆 🐝|🐶 🐟
Trykk på det som er varmt.|🔥 ☀️|⛄ 🧊
Trykk på det som er mykt.|🧸|🪨 🔨
Trykk på det du trenger når det regner.|☂️|🕶️ 📕
Trykk på det du kan tegne med.|🖍️ ✏️|🥄 🔑
Trykk på to ting du kan spille på.|🎸 🥁|🧹 🪑
Trykk på det som gir deg lys om kvelden.|💡 🔦|🧦 🍞
Trykk på det du kan klippe med.|✂️|🔨 🥄
Trykk på alle som har åtte bein eller åtte armer.|🕷️ 🐙|🐜 🐴
Trykk på det du kan låse opp en dør med.|🔑|🥄 ✏️
Trykk på dyret som kan ha unge i en lomme på magen.|🦘|🐷 🦆
Trykk på det du sover i.|🛏️|🛁 🚪
Trykk på den som slokker brann.|👨‍🚒|👨‍🍳 👩‍🏫
Trykk på dyret som har lang hals.|🦒|🐷 🦔
Trykk på alle tingene, men ikke på dyret.|🔑 🎈 📕|🐱
Trykk på dyret som har pigger.|🦔|🐰 🐸
Trykk på alt som ikke kan fly.|🐷 🐢|🦆 🐝
Trykk på dyret som bærer huset sitt på ryggen.|🐌|🐶 🐟
Trykk på det som kan smelte.|🍦 ⛄|🪨 🔑
Trykk på det som er laget av melk.|🧀|🍎 🥕
Trykk på alt som ikke er rødt.|🍋 🥦|🍓 🍅
Trykk på noe som er større enn deg.|🚌 🏠|🐭 🐜
Trykk på det du ser på himmelen om natta.|🌙 ⭐|☀️ 🌈
Trykk på noe som er mindre enn en sko.|🐜 🐞|🐘 🏠
Trykk på det du kan ta med i dusjen uten at det blir ødelagt.|🧼 🧽|📕 📱
Ikke trykk på dyrene. Trykk på maten.|🍕 🍞|🐱 🐶
Ikke trykk på det som er mat. Trykk på alt det andre.|🔑 🧦|🍕 🥕
Trykk på det som lager lyd, men ikke på dyret.|🔔 🎺|🐓
Trykk på det dyret som ikke har bein.|🐍|🐶 🐘
Trykk på det dyret som er stripete.|🦓|🐘 🐷
Trykk først på maten. Nei, vent! Trykk bare på leken.|🧸|🍔 🍎
Trykk på det du bruker når du spiser suppe.|🥄|🔑 ✏️
Trykk på noe du tar på hendene når det er kaldt.|🧤|👟 🕶️`.split("\n").map(s => { const [t, a, b] = s.split("|"); return { t, a: a.split(" "), b: b.split(" ") }; });
// Andre svar som også er riktige når barnet skriver hva det ser: «brev» kan være en konvolutt
const SVAR1 = Object.fromEntries("is isen iskrem softis|sol sola solen|bil bilen|mus musa musen|ku kua|ape apen apekatt|rev reven|hus huset|ris risen|ost osten|båt båten seilbåt seilbåten|bok boka boken|sau sauen lam lammet|lys lyset stearinlys stearinlyset|løk løken|tog toget lokomotiv lokomotivet|buss bussen|katt katten pus pusen|hatt hatten flosshatt flosshatten|ball ballen fotball fotballen|kopp koppen kaffe kaffekopp te|sopp soppen fluesopp|sokk sokken sokker sokkene|egg egget|saks saksa saksen|fisk fisken|hest hesten|telt teltet|melk melka melken mjølk glass|gris grisen|tre treet|fly flyet|sko skoen joggesko|stol stolen|løve løven løva|måne månen halvmåne|kake kaka kaken kakestykke|rose rosen rosa|nese nesa nesen|eple eplet|tann tanna tannen|munn munnen lepper|fot foten|and anda anden|øks øksa øksen|kost kosten feiekost|brev brevet konvolutt post|frosk frosken|tiger tigeren|klokke klokka klokken vekkerklokke vekkerklokka|krone krona kronen kongekrone|hammer hammeren|drage dragen|sykkel sykkelen|gulrot gulrota gulroten|robot roboten|kanin kaninen hare|banan bananen|blomst blomsten|hund hunden|maur mauren|mygg myggen".split("|").map(l => { const [o, ...f] = l.split(" "); return [o, [o, ...f, "en " + o, "ei " + o, "et " + o]]; }));
const FARGEB = { rød: "røde", blå: "blå", grønn: "grønne", gul: "gule", brun: "brune", rosa: "rosa" };
const BEST1 = "sola ☀️|månen 🌙|stjerna ⭐|bilen 🚗|hunden 🐶|katten 🐱|eplet 🍎|bananen 🍌|huset 🏠|fisken 🐟|ballen ⚽|boka 📕|treet 🌳|kua 🐮|isen 🍦|båten ⛵|nøkkelen 🔑|hatten 🎩|sauen 🐑|sokken 🧦|kaka 🎂|osten 🧀".split("|").map(s => s.split(" "));
ferdighet({
  id: "l1-gjor", fag: "lesing", trinn: 1, kap: "Les setninger", navn: "Gjør det det står", ikon: "👆", om: "Les beskjeden, og gjør akkurat det som står der.",
  forklar: () => [
    { t: "Noen setninger ber deg om å **gjøre** noe. Da må du lese nøye!", f: snakk([["🤖", "Trykk på eplet!"]]) },
    { t: "Først: Hva skal du gjøre? **Trykk på** ...", f: setn([["Trykk på", "rod"], " eplet."], 32) },
    { t: "Så: Hva skal du trykke på? ... **eplet!** Der er det.", f: kort([["🍌"], ["🍎"], ["🍐"]]) + F.svg(120, 40, A.vis(emo("👆", 60, 34, 32), 1.6)) },
    { t: "Pass på små ord som **to**, **alle** og **ikke**. De forandrer hele beskjeden!", f: setn(["Trykk ", ["ikke", "rod"], " på eplet!"]) }
  ],
  oppgave(n, r) {
    const sp0 = "Les beskjeden. Gjør det som står der!", h0 = "Les hele setningen. Hva skal du gjøre?", s = r.tall(), los = (t, f) => ({ t: `Beskjeden var: **${t}**`, f });
    if (s < .2) { const [f, g] = r.trekk(FARGE1, 2), [a, b] = r.trekk(TING1, 2), t = `Trykk på ${ett(a) ? "det" : "den"} ${FARGEB[f[0]]} ${a[0].toLowerCase()}.`, q = (x, y) => ({ f: tegnFig(farget(x, y)) }); return { type: "valg", sp: sp0, fig: storT(t, 26), svar: q(a, f), feil: n < 2 ? [q(a, g), q(b, g)] : [q(a, g), q(b, f), q(b, g)], hint: "Både fargen og tingen må stemme.", losning: los(t, tegnFig(farget(a, f))) }; }
    if (n > 1 && s < .38) { const l = r.trekk(BEST1, n < 4 ? 3 : 4), [a, b, c, d] = l.map(x => x[0]), t = n < 3 ? `Trykk først på ${a}, så på ${b}. Til slutt trykker du på ${c}.` : n === 3 ? `Først tar du ${a}. Så tar du ${b}, og så tar du ${c}.` : n === 4 ? `Trykk på ${a}, ${b} og ${c}. Ta ${d} til slutt.` : `Ta ${d} til slutt. Begynn med ${a}. Så tar du ${b}, og etter det ${c}.`; return { type: "rekke", sp: "Les beskjeden, og trykk i riktig rekkefølge.", fig: storT(t, 23), svar: l.map(x => bi(x[1])), liggende: true, hint: "Se etter ordene først, så og til slutt.", losning: los(t, kort(l.flatMap((x, i) => i ? ["→", [x[1]]] : [[x[1]]]))) }; }
    if (s < (n < 2 ? .3 : .52)) { const k = r.hel(0, n < 3 ? 1 : 3), x = r.av(vindu(LES1, n, .5)), a = r.hel(2, 8), [t, svar, forkl, fig] = k === 0 ? [`Skriv navnet på det du ser.`, x.o, `Det er **${x.o}**.`, em(x.e)] : k === 1 ? [`Skriv ordet ${x.o}.`, x.o, `Du skulle skrive **${x.o}**.`, ""] : k === 2 ? [`Skriv den siste bokstaven i ordet ${x.o}.`, x.o.slice(-1), `**${stor1(x.o)}** slutter på **${x.o.slice(-1)}**.`, ""] : [`Skriv ordet ${x.o} baklengs.`, [...x.o].reverse().join(""), `Baklengs blir **${x.o}** til **${[...x.o].reverse().join("")}**.`, ""]; return { type: "tekst", sp: sp0, fig: storT(t, 26) + fig, svar: k ? svar : SVAR1[svar] || svar, hint: h0, losning: { t: forkl, f: F.brikker([...svar], { s: 28 }) } }; }
    if (s < (n < 2 ? .4 : .6)) { const a = r.hel(2, n < 3 ? 5 : 9), [t, svar, fig] = r.av([[`Skriv tallet ${tallord(a)}.`, a, ""], [`Tell hundene. Skriv tallet.`, a, F.emoji("🐶", a)], [`Skriv tallet som kommer etter ${tallord(a)}.`, a + 1, ""]].slice(0, n < 2 ? 2 : 3)); return { type: "tall", sp: sp0, fig: storT(t, 26) + fig, svar, trinn: 1, hint: h0, losning: `Beskjeden var: **${t}** Svaret er **${svar}**.` }; }
    const g = r.av(vindu(GJOR1, n, .45)), felles = { sp: "Les beskjeden. Gjør det som står der!", fig: storT(g.t, 26), hint: "Les hele setningen. Se etter små ord som to, alle og ikke.", losning: { t: `Beskjeden var: **${g.t}**`, f: kort(g.a.map(e => [e])) } };
    return g.a.length > 1 ? { type: "flervalg", ...felles, riktige: g.a.map(e => bi(e)), feil: g.b.map(e => bi(e)) } : { type: "valg", ...felles, svar: bi(g.a[0]), feil: g.b.map(e => bi(e)) };
  }
});

const FYLL1 = `Bilen kjører på [veien|taket|treet].
Katten drikker [melk|bil|sko].
Hunden sier [voff|mø|kvekk].
Gutten leser en [bok|ball|bolle].
Sola er [varm|våt|sur].
Høna legger et [egg|hus|tog].
Vi sover i en [seng|sag|suppe].
Hunden har en lang [hale|bil|bok].
Fisken kan [svømme|lese|sykle].
Vi vasker hendene med [såpe|suppe|sand].
Jeg har sko på [føttene|nesa|ørene].
Kua spiser [gress|steiner|biler].
Jeg drikker saft av et [glass|tak|tog].
En banan er [gul|blå|firkantet].
Om natta er det [mørkt|lyst|grønt].
Vi klipper med en [saks|hatt|kost].
Fisken svømmer i [vannet|senga|lomma].
Jeg hører med [ørene|knærne|sokkene].
Jenta sparker en [ball|sang|sky].
Boka ligger på [bordet|suppa|bølgen].
Eplene henger på [treet|veien|båten].
Snø er kald og [hvit|varm|svart].
Musa er redd for [katten|osten|brødet].
Musa er liten, og elefanten er [stor|tynn|kort].
Jeg skriver med en [blyant|gulrot|sokk].
Jeg har på meg lue på [hodet|foten|magen].
Fuglen har to [vinger|hjul|horn].
Jeg låser døra med en [nøkkel|skje|banan].
Vi spiser suppe med [skje|kam|nål].
Vi spiser med [munnen|albuen|håret].
Fuglen bygger et [reir|tog|skap].
Far steker [fisk|sokker|klokka] til middag.
Kaninen har lange [ører|horn|hjul].
Når det regner, blir jeg [våt|tørr|rund].
Pappa lager mat på [kjøkkenet|taket|bussen].
Det er sju dager i en [uke|time|sko].
Jeg er tørst. Jeg vil ha [vann|brød|votter].
Jeg ringer til mormor på [telefonen|tavla|trommen].
Jeg er sulten. Jeg vil ha [mat|sko|luft].
Båten seiler på [havet|veien|himmelen].
Hesten løper fort på sine fire [bein|hjul|armer].
Du må ha hjelm når du [sykler|sover|spiser].
Når lyset er av, er det [mørkt|høyt|søtt].
Læreren skriver på [tavla|sola|melka].
Læreren leser en [bok|bil|bolle] for oss.
Ballongen sa [pang|mjau|takk] da den sprakk.
Det er høst, og bladene [faller|synger|smelter].
Månen lyser om [natta|osten|skoen].
Sirkelen er rund. Firkanten har fire [hjørner|føtter|farger].
Om sommeren kan vi [bade|ake|strikke] i sjøen.
Om kvelden legger jeg meg i [senga|kjøleskapet|vasken].
Toget går på [skinner|skjeer|sokker].
Bien lager [honning|syltetøy|melk].
Etter vinteren kommer [våren|natta|søndag].
Babyen gråter fordi den er [sulten|glad|mett].
Jeg fryser. Jeg tar på meg en [genser|is|vifte].
Vi trenger [egg|sand|såpe] når vi lager kake.
Hun er flink til å synge. Hun har en fin [stemme|sykkel|sko].
Jeg tar på meg [votter|shorts|sandaler] når det snør.
Jeg kan ikke finne den. Den er [borte|her|rund].
Isen smeltet fordi det var [varmt|kaldt|stille].
Bestemor leser med [briller|støvler|gafler] på nesa.
Vi må være stille. Babyen [sover|roper|kjører].
Sneglen er ikke rask. Den er [treg|høy|gul].
Ta med matpakka. Vi skal på [tur|tak|tavla].
Vi står i kø for å [kjøpe|klippe|male] is.
Tannlegen ser på [tennene|tærne|ørene] mine.
Etter mandag kommer [tirsdag|sommer|mai].
Når jeg er trist, kan jeg [gråte|fly|smelte].
Vannet koker. Pass på, det er [varmt|kaldt|tørt]!
Frosken hopper ned i [vannet|himmelen|lampa].
Hvis du deler kaka i to, får vi like [mye|dårlig|sint].
Det brenner! Vi må ringe til [brannvesenet|bakeren|tannlegen].
Han hvisket så lavt at ingen [hørte|luktet|spiste] det.
Elefanten er for [stor|liten|tynn] til å sitte på stolen min.
Trappa er høy. Vi må gå [opp|under|inni].
Nissen har langt, hvitt [skjegg|hjul|bord].
Jeg fant et fint [skjell|hus|fjell] på stranda og tok det i lomma.
Bussen gikk fra oss, så vi måtte [vente|sove|smelte] på den neste.
Jeg pusser [tennene|suppa|gresset] før jeg legger meg.
Ballen gikk gjennom vinduet, og ruta ble [knust|mett|trøtt].
Bamsen er myk. Steinen er [hard|snill|trøtt].`.split("\n");
const fyllT = t => t.replace(/\[([^|\]]+)[^\]]*\]/g, "$1"), fyllS = t => /\[([^|\]]+)/.exec(t)[1];
ferdighet({
  id: "l1-fyll", fag: "lesing", trinn: 1, kap: "Les setninger", navn: "Hvilket ord mangler?", ikon: "🧩", om: "Finn ordet som gjør at setningen gir mening.",
  forklar: () => [
    { t: "Noen har spist opp et ord! Setningen har et hull.", f: F.svg(300, 60, F.tx(10, 42, "Katten drikker", { s: 27, a: "start" }) + `<rect x="204" y="14" width="80" height="36" rx="9" fill="none" stroke="${FARGE.rod}" stroke-width="3" stroke-dasharray="7 6"/>`) },
    { t: "Prøv et ord: «Katten drikker **sko**.» He-he! Det går ikke.", f: kort([["🐱"], "+", ["👟", [["sko", "rod"]]]]) },
    { t: "Prøv et annet: «Katten drikker **melk**.» Ja! Det gir mening.", f: kort([["🐱"], "+", ["🥛", [["melk", "gronn"]]]]) },
    { t: "Triks: Les hele setningen med hvert av ordene. Ordet som passer, lager et bilde i hodet ditt.", f: snakk([["🧒", "Passer det?"], ["🐱", "Mjau! Ja!"]]) }
  ],
  oppgave(n, r) {
    const l = vindu(FYLL1, n, .4), t = r.av(l), hint = "Les setningen med hvert av ordene. Hva gir mening?";
    const alle = t => [t.replace(/\[([^|\]]+)[^\]]*\]/, "$1"), ...(/\[([^\]]*)\]/.exec(t)[1].split("|").slice(1).map(q => t.replace(/\[[^\]]*\]/, q)))];
    if (r.sjanse(.25)) { const [a, ...b] = alle(t); return { type: "valg", sp: "Hvilken setning gir mening?", svar: a, feil: b, hint, losning: { t: `**${a}** De andre er bare tull.` } }; }
    if (r.sjanse(.25)) { const [a, ...b] = alle(t), i = r.hel(0, 1), ja = r.sjanse(.5); return { type: "valg", sp: "Gir setningen mening?", fig: storT(ja ? a : b[i], 26), valg: ["Ja", "Nei"], svar: ja ? "Ja" : "Nei", hint: "Les hele setningen, og se den for deg.", losning: { t: ja ? `Ja. **${a}**` : `Nei. Det skulle stått: **${a}**` } }; }
    if (n >= 3 && r.sjanse(.4)) { const v = r.trekk(l, 2); return { type: "fyll", sp: "Sett inn ordene som passer.", tekst: v.join("\n"), hint, losning: { t: v.map(q => q.replace(/\[([^|]+)[^\]]*\]/, "**$1**")).join("\n") } }; }
    return { type: "fyll", sp: "Les setningen. Hvilket ord mangler?", tekst: t, hint, losning: { t: `**${fyllS(t)}** er det eneste ordet som passer.`, f: storT(t.replace(/\[([^|]+)[^\]]*\]/, "{rod:$1}"), 26) } };
  }
});

const JANEI1 = `Kan en hund bjeffe?|j
Er sola varm?|j
Er is kald?|j
Kan en katt mjaue?|j
Er en sitron sur?|j
Kan en stol hoppe?|n
Har du en nese?|j
Kan et hus fly?|n
Kan en bil spise?|n
Har en bil hjul?|j
Er gress blått?|n
Har en fugl vinger?|j
Kan en frosk hoppe?|j
Er snø varm?|n
Kan en fisk gå?|n
Er melk hvit?|j
Kan en ku lese?|n
Er sola en frukt?|n
Bor fisken i vann?|j
Kan en banan løpe?|n
Har en slange bein?|n
Er en bamse myk?|j
Kan vi spise en sko?|n
Kan en lampe lyse?|j
Kan du spise et eple?|j
Har en katt vinger?|n
Kan du høre med øret?|j
Kan du se med nesa?|n
Kan en skje danse?|n
Har en hund fire bein?|j
Er en ball firkantet?|n
Er en elefant tung?|j
Legger høna egg?|j
Kan vi sove i en seng?|j
Har en fisk sko på?|n
Er to og to fire?|j
Kan en gris kjøre buss?|n
Vokser epler på trær?|j
Er tre mer enn fem?|n
Vokser penger på trær?|n
Kan en stein svømme?|n
Er ti mer enn fire?|j
Kommer melk fra en ku?|j
Smelter is i sola?|j
Er mandag en måned?|n
Kan en kanin hoppe?|j
Kan en bok lese seg selv?|n
Kan en sokk bli våt?|j
Kan en ku fly over huset?|n
Er en kattunge en liten katt?|j
Kan en hai bo i et tre?|n
Har en bok sider?|j
Er sjokolade en grønnsak?|n
Er en mus større enn en elefant?|n
Kan en pingvin svømme?|j
Er en stein myk?|n
Er en traktor et dyr?|n
Har en hånd ti fingre?|n
Går bussen på hjul?|j
Har en trekant tre sider?|j
Har en edderkopp åtte bein?|j
Er et tog lengre enn en sykkel?|j
Er natta lysere enn dagen?|n
Er vinteren kaldere enn sommeren?|j
Er en baby eldre enn en bestemor?|n
Er en unge yngre enn moren sin?|j
Er det sju dager i en uke?|j
Kan en blyant skrive av seg selv?|n
Kan du lukke øynene og se tavla?|n
Er havet fullt av brus?|n
Sover bjørnen om vinteren?|j
Kan man være både glad og trøtt?|j
Finnes det svarte katter?|j
Er alle hunder svarte?|n
Kan en skilpadde løpe fra en hest?|n
Er en pose full når den er tom?|n
Blir du våt hvis du hopper i vannet?|j
Kan du ta på månen fra bakken?|n
Har en blekksprut åtte armer?|j
Kan en gutt være bror til en jente?|j
Kan en lærer bli syk?|j
Kan en hest bo i en skoeske?|n
Kan en ugle fly?|j
Kan en ballong fly bort hvis du slipper den ute?|j
Må en snømann ha votter for ikke å fryse?|n`.split("\n").map(s => s.split("|"));
ferdighet({
  id: "l1-janei", fag: "lesing", trinn: 1, kap: "Les setninger", navn: "Ja eller nei?", ikon: "❓", om: "Les spørsmålet, og svar ja eller nei.",
  forklar: () => [
    { t: "Et **spørsmål** slutter med et spørsmålstegn. Det ser ut som et øre!", f: F.brikker(["?"], { s: 50 }) },
    { t: "Les spørsmålet. Tenk: Er det sant? Da svarer du **ja**.", f: snakk([["🐤", "Er sola varm?"], ["🧒", "Ja!"]]) },
    { t: "Er det ikke sant? Da svarer du **nei**.", f: snakk([["🐟", "Kan jeg sykle?"], ["🧒", "Nei! Du er en fisk!"]]) },
    { t: "Pass på: Les hele spørsmålet før du svarer. Ett ord kan snu alt!", f: setn(["Er is ", ["kald", "bla"], "?   Er is ", ["varm", "rod"], "?"], 25) }
  ],
  oppgave(n, r) {
    const l = vindu(JANEI1, n, .45), hint = "Les hele spørsmålet, og tenk deg om.";
    if (n >= 2 && r.sjanse(.35)) { const j = r.trekk(l.filter(x => x[1] === "j"), 2), e = r.trekk(l.filter(x => x[1] === "n"), 2); return { type: "sorter", sp: "Les spørsmålene. Ja eller nei?", kurver: ["Ja 👍", "Nei 👎"], ting: r.bland([...j, ...e]).map(x => [x[0], x[1] === "j" ? 0 : 1]), hint, losning: `Ja: ${j.map(x => x[0]).join(" ")}\nNei: ${e.map(x => x[0]).join(" ")}` }; }
    if (r.sjanse(.4)) {   // spørsmål til et bilde
      const k = r.hel(0, n < 3 ? 1 : 3), ja = r.sjanse(.5), svar = ja ? "Ja" : "Nei"; let q, fig, los;
      if (k === 0) { const a = r.av(TING1), [f, g] = r.trekk(FARGE1, 2); q = `Er ${a[0].toLowerCase()} ${adj(a, ja ? f : g)}?`; fig = tegnFig(farget(a, f)); los = `${a[0]} er ${adj(a, f)}.`; }
      else if (k === 1) { const [d, e] = r.trekk(DYR1, 2), h = r.av(HAND1); q = `Er det ${ja ? d[0].toLowerCase() : e[0].toLowerCase()} som ${h[0]}?`; fig = handFig(d[1], h); los = `${d[0]} ${h[0]}.`; }
      else if (k === 2) { const d = r.av(DYR1), [a, b] = r.trekk(STED1, 2); q = `Er ${d[0].toLowerCase()} ${(ja ? a : b)[0]}?`; fig = stedFig(d[1], a); los = `${d[0]} er ${a[0]}.`; }
      else { const d = r.av(DYR1), a = r.hel(2, 6), b = a + r.av([-1, 1, 2]); q = ja || b < 2 ? `Er det ${tallord(ja ? a : a + 1)} ${d[3]} her?` : `Er det ${tallord(b)} ${d[3]} her?`; fig = F.emoji(d[1], a); los = `Det er ${tallord(a)} ${d[3]}.`; }
      return { type: "valg", sp: "Se på bildet. Svar på spørsmålet.", fig: fig + storT(q, 26), valg: ["Ja", "Nei"], svar, hint: "Les hele spørsmålet, og se på bildet en gang til.", losning: { t: `${svar}. **${los}**`, f: fig } };
    }
    const [t, s] = r.av(l); return { type: "valg", sp: "Les spørsmålet, og svar ja eller nei.", fig: storT(t, 28), valg: ["Ja", "Nei"], svar: s === "j" ? "Ja" : "Nei", hint, losning: { t: `**${t}** ${s === "j" ? "Ja, det stemmer!" : "Nei, det stemmer ikke."}`, f: em(s === "j" ? "👍" : "👎") } };
  }
});

const TULL1 = deler(`Kua kjører buss.|Fisken tar på seg sko.|Bilen spiser en bolle.|Månen er en stor ost.|Katten leser avisen.|Sola er kald og blå.|Hunden har fem haler.|Musa har en katt i lomma.|Skoene mine synger en sang.|Ugla selger is på stranda.|Pølsa løper etter hunden.|Huset gikk en tur i skogen.|Fluen løfter en hest.|Det regner boller i dag.|Senga hopper over gjerdet.|Kua la et egg.|Slangen strikker sokker.|Vi spiser suppe med en hammer.|Grisen pusser tennene på badet.|Klokka spiste opp middagen.|Osten vasker gulvet.|Apen er rektor på skolen.|Treet tok bussen til byen.|Sokken min fikk en baby.|Sneglen kjører forbi toget.|Tomaten er rød fordi den er flau.|Edderkoppen har på seg åtte støvler.|Hvalen bor i badekaret vårt.|Elefanten sitter i lomma mi.|Potetene danser på tallerkenen.|Brødet vil ikke bli med på kino.|Jeg har en løve i nesa.|Bestemor er egentlig en banan.|Ti sauer spilte kort hele natta.|Pingvinen fryser og låner skjerfet mitt.`);
const SANN1 = deler(`Vi bader i sjøen.|Mor leser en bok.|Kua spiser gress.|Det regner i dag.|Far steker pannekaker.|Bestefar har skjegg.|Katten sover i sofaen.|Hunden løper etter ballen.|Jeg har en rød lue.|Bussen kom for sent.|Fuglen sitter i treet.|Det er snø på taket.|Jeg mistet en tann.|Gutten sparker ballen.|Jenta maler et hus.|Isen smelter i sola.|Læreren skriver på tavla.|Musa spiser en ostebit.|Vi plukker bær i skogen.|Storesøster spiller gitar.|Broren min er syk i dag.|Hesten drikker vann.|Høna legger et egg.|Bamsen ligger i senga.|Vi kjøpte brød og melk.|Eplene henger på treet.|Vi spiser fisk til middag.|Naboen har en svart hund.|Vi bygger en hytte av greiner.|Jeg pusser tennene om kvelden.|Toget kjører inn i en tunnel.|Vi fant en maur i matpakka.|Tante har glemt nøkkelen sin.`);
ferdighet({
  id: "l1-tull", fag: "lesing", trinn: 1, kap: "Les setninger", navn: "Tull eller sant?", ikon: "🤪", om: "Les setningene, og finn det som bare er tull.",
  forklar: () => [
    { t: "Noen setninger **kan stemme**. De forteller om noe som kan skje på ordentlig.", f: snakk([["👩", "Katten sover i sofaen."]]) },
    { t: "Andre setninger er bare **tull**. Men det er gøy å lese tull!", f: snakk([["🤡", "Katten leser avisen!"]]) },
    { t: "Hvordan vet du det? Du leser hele setningen, og lager et bilde i hodet. Ser det rart ut?", f: kort([["🐱"], "+", ["📰"], "→", ["🤪"]], { p: .7 }) },
    { t: "Pass på: Det er ofte det **siste** ordet som avslører tullet. Så les helt til punktum.", f: setn(["Vi spiser suppe med en ", ["hammer", "rod"], "."], 24) }
  ],
  oppgave(n, r) {
    const T1 = vindu(TULL1, n, .5), S = vindu(SANN1, n, .5), hint = "Se det for deg i hodet. Kan det skje på ordentlig?", t = r.av(T1);
    if (r.sjanse(.4)) { const a = r.trekk(T1, n < 3 ? 2 : 3), b = r.trekk(S, n < 3 ? 2 : 3); return { type: "sorter", sp: "Les setningene. Er det tull, eller kan det stemme?", kurver: ["Kan stemme 👍", "Tull 🤪"], ting: r.bland([...b.map(x => [x, 0]), ...a.map(x => [x, 1])]), hint, losning: `Tull: ${a.join(" ")}\nKan stemme: ${b.join(" ")}` }; }
    if (r.sjanse(.3)) { const s = r.av(S); return { type: "valg", sp: "Hvilken setning **kan stemme**?", svar: s, feil: r.trekk(T1, 2), hint, losning: { t: `**${s}** Det kan skje på ordentlig. De andre er bare tull.` } }; }
    return { type: "valg", sp: "Hvilken setning er bare **tull**?", svar: t, feil: r.trekk(S, n < 3 ? 2 : 3), hint, losning: { t: `**${t}** Det kan ikke skje på ordentlig!`, f: em("🤪") } };
  }
});

/* ---------- Små fortellinger ---------- */
const HVEM1 = `Jeg sier voff. Jeg har hale.|🐶|🐱 🐮
Jeg sier mjau. Jeg liker fisk.|🐱|🐶 🐮
Jeg er rød. Du kan spise meg. Jeg vokser på et tre.|🍎|🍌 🍓
Jeg er rund. Du kan sparke meg.|⚽|🍎 🪑
Jeg sier mø. Jeg gir deg melk.|🐮|🐷 🐔
Jeg er rosa. Jeg sier nøff.|🐷|🐭 🐸
Jeg er rød med svarte prikker. Jeg kan fly.|🐞|🐝 🐜
Jeg er gul og varm. Jeg er på himmelen.|☀️|🌙 🍌
Jeg er kald og søt. Jeg kan smelte.|🍦|🍞 🧀
Jeg har fire hjul. Du kan sitte i meg.|🚗|🚲 ⛵
Jeg er oransje. Kaniner liker meg.|🥕|🍋 🍎
Jeg er grønn. Jeg hopper. Jeg sier kvekk.|🐸|🐢 🐭
Jeg har to hjul. Du må tråkke på meg.|🚲|🚗 🚂
Jeg har mange sider. Du kan lese meg.|📕|✏️ 🪑
Jeg går på skinner. Jeg har mange vogner.|🚂|🚌 🚲
Jeg er lang og gul. Aper liker meg.|🍌|🍋 🥕
Jeg er myk. Du kan sove med meg. Jeg er ikke levende.|🧸|🐱 🪨
Jeg er stor og tung. Jeg har snabel.|🐘|🦛 🐴
Jeg er på føttene dine. Jeg har lisser.|👟|🧤 🎩
Jeg er liten og grå. Jeg liker ost.|🐭|🐘 🐰
Jeg flyter på vannet. Jeg har et seil.|⛵|🚗 🦆
Jeg er høy og svart. Du har meg på hodet.|🎩|👟 🧤
Jeg er rund og hvit om natta. Noen ganger er bare en liten bit av meg å se.|🌙|☀️ ☁️
Jeg har fire bein og lang hale. Du kan ri på meg.|🐴|🐱 🐷
Jeg har lang hals. Jeg spiser blader fra høye trær.|🦒|🐘 🦓
Jeg er kald og hvit. Nesa mi er en gulrot.|⛄|🧊 🐰
Jeg har svarte og hvite striper. Jeg likner på en hest.|🦓|🐴 🐼
Jeg er grå og har pigger. Når jeg er redd, blir jeg en ball.|🦔|🐭 🐰
Jeg bor i havet. Jeg har åtte armer.|🐙|🐟 🦀
Jeg bærer huset mitt på ryggen. Jeg er kort og myk.|🐌|🐢 🐛
Jeg lager honning. Jeg kan stikke.|🐝|🦋 🐞
Jeg er våt. Jeg faller fra skyene. Blomstene liker meg.|🌧️|❄️ ☀️
Jeg har fire bein, men jeg kan ikke gå. Du kan sitte på meg.|🪑|🐴 🚲
Du åpner meg når det regner. Du holder meg over hodet.|☂️|🎩 🎈
Jeg er hard utenpå. En kylling kan bo i meg.|🥚|🧀 🍞
Du setter meg i låsen. Så går døra opp.|🔑|🥄 ✏️
Jeg er våken om natta. Jeg sier uhu.|🦉|🐔 🐦
Jeg har fire bein og en pute. Du drømmer oppå meg.|🛏️|🪑 🐴
Jeg er konge blant dyrene. Jeg har stor manke.|🦁|🐯 🐰
Jeg er full av sider. På biblioteket er vi mange.|📕|🧸 🪑
Jeg har røtter og blader. Du kan klatre i meg.|🌳|🌷 🍄
Jeg er varm og oransje. Du griller pølser på meg.|🔥|☀️ 🥕
Jeg faller fra himmelen om vinteren. Jeg er hvit og lett.|❄️|☀️ 🍁
Jeg står på kaka når du har bursdag. Så blåser du meg ut.|🕯️|🎁 🎈
Jeg har mange hull, men jeg er ikke ødelagt. Mus liker meg.|🧀|🧦 🍞
Jeg er pakket inn i papir. Du vet ikke hva jeg er før du åpner meg.|🎁|🎈 🧸
Jeg har vinger, men er ikke en fugl. Jeg har motor.|✈️|🦉 🚲
Jeg har strenger. Du kan spille på meg og synge.|🎸|🥁 🎺
Jeg sier tikk-takk hele dagen. Jeg har visere, men ingen fingre.|⏰|👟 🤖
Du slår på meg med to pinner. Da sier jeg bom, bom.|🥁|🎺 🎸
Jeg er en fugl, men jeg kan ikke fly. Jeg er svart og hvit.|🐧|🐦 🐼
Jeg bor i sjøen. Jeg går sidelengs og har to klør.|🦀|🐟 🐙
Jeg har ett øre, men jeg hører ingenting. Du drikker av meg.|☕|👂 🥄
Jeg har to lange ører. Jeg hopper fort, og halen min er kort.|🐰|🐸 🐱
Jeg har mange tenner, men jeg tygger ikke. Jeg kan dele en planke.|🪚|🦷 🔨
Jeg kryper på magen. Jeg har ingen bein. Jeg sier sss.|🐍|🐛 🦎
Jeg går sakte på fire bein. Jeg har skall på ryggen.|🐢|🐌 🦔
Jeg er stor og brun. Jeg sover hele vinteren i et hi.|🐻|🐴 🐮
Jeg spinner et nett. Jeg har åtte bein.|🕷️|🐜 🐝
Jeg er rød og har lang, myk hale. Jeg er lur i mange eventyr.|🦊|🐱 🐻
Jeg blir kortere og kortere når du bruker meg. Du kan tegne med meg.|✏️|✂️ 📕
Først var jeg en larve. Nå har jeg fine vinger.|🦋|🐝 🐦
Jeg henger i taket og sover med hodet ned.|🦇|🐦 🐨
Jeg har hatt av natur, men ikke noe hode. Jeg vokser i skogen.|🍄|🎩 🌳
Du kan klippe papir med meg. Jeg har to hull til fingrene.|✂️|🔨 ✏️
Jeg er full av luft og henger i en snor. Nåler er det verste jeg vet!|🎈|🧸 🍉
Jeg viser deg veien, men jeg kan ikke gå. Jeg er laget av papir.|🗺️|📕 👟
Jeg har det travelt! Jeg er rød og slokker brann.|🚒|🚑 🚕
Jeg har fire vegger og et tak. Folk bor inni meg.|🏠|📦 🚗
Du gråter når du kutter meg. Men jeg er ikke trist!|🧅|🍎 🥕
Jeg er høy. Jeg skyter opp i lufta og flyr til månen.|🚀|✈️ 🏠
Jeg kommer når det er både sol og regn. Jeg har mange farger.|🌈|☂️ ⛄
Jeg er en fugl som svømmer. Jeg sier kvakk.|🦆|🐓 🐟
Du kaster meg når du spiller. Jeg har prikker på alle sider.|🎲|🐞 🎈`.split("\n").map(s => { const [t, a, b] = s.split("|"); return { t, a, b: b.split(" ") }; });
ferdighet({
  id: "l1-hvem", fag: "lesing", trinn: 1, kap: "Små fortellinger", navn: "Hvem er jeg?", ikon: "🕵️", om: "Les ledetrådene, og gjett hvem det er.",
  forklar: () => [
    { t: "Dette er en **gåte**. Du får noen spor, og så skal du gjette.", f: snakk([["🕵️", "Jeg er rosa. Jeg sier nøff."]]) },
    { t: "Første spor: Den er **rosa**. Hva kan være rosa? En blomst? En gris? En flamingo?", f: kort([["🌷"], ["🐷"], ["🦩"]]) },
    { t: "Andre spor: Den sier **nøff**. Da er det bare én som passer!", f: kort([["🌷"], ["🐷", [["nøff!", "rod"]]], ["🦩"]]) },
    { t: "Pass på: **Alle** sporene må stemme. Ikke gjett etter det første.", f: snakk([["🧒", "En rosa blomst?"], ["🐷", "Nøff! Blomster sier ingenting!"]]) }
  ],
  oppgave(n, r) {
    const L = vindu(HVEM1, n, .45), s = r.tall(), lin = t => t.replace(/([.!]) /g, "$1\n");
    if (s < .2) { const v = []; r.bland(L).forEach(x => { if (v.length < (n < 4 ? 3 : 4) && !v.some(y => y.a === x.a)) v.push(x); }); return { type: "par", sp: "Les gåtene. Finn bildene som passer.", par: v.map(x => [x.t, bi(x.a)]), hint: "Begynn med den gåten du er sikker på.", losning: { t: "Slik hører de sammen:", f: kort(v.map(x => [x.a])) } }; }
    if (s < .4) { const x = r.av(L), y = r.trekk(L.filter(z => z.a !== x.a && !z.b.includes(x.a) && !x.b.includes(z.a)), 2); return { type: "valg", sp: "Hvilken gåte passer til bildet?", fig: em(x.a, 70), svar: x.t, feil: y.map(z => z.t), hint: "Les én setning om gangen. Stemmer alle?", losning: { t: `**${x.t}**`, f: em(x.a) } }; }
    if (s < .6) { const x = r.av(L), o = LES1.find(q => q.e === x.a); if (o) return { type: "tekst", sp: "Les gåten. Skriv hvem eller hva det er.", fig: storT(lin(x.t), 25), svar: SVAR1[o.o] || o.o, hint: `Ordet har ${tallord(o.o.length)} bokstaver, og begynner på ${o.o[0].toUpperCase()}.`, losning: { t: `Det er **${o.o}**!`, f: kort([[o.e, o.o]]) } }; }
    const g = r.av(L), fe = [...g.b, ...(n > 3 ? r.trekk(HVEM1.filter(x => x.a !== g.a && !g.b.includes(x.a)), 1).map(x => x.a) : [])]; return { type: "valg", sp: "Les gåten. Hvem er jeg?", fig: storT(g.t.replace(/([.!]) /g, "$1\n"), 25), svar: bi(g.a), feil: fe.map(e => bi(e)), hint: "Alle sporene må stemme. Prøv dem på hvert bilde.", losning: { t: `${g.t} Alle sporene passer her!`, f: em(g.a) } };
  }
});

// Små fortellinger: tittel, bilde, tekst og spørsmål
const FORT1 = [
  { t: "Myk katt", e: "🐱", x: "Katten er myk. Katten er varm. Den ligger på fanget mitt. Den sier prrr.", sp: [V("Hvordan er katten?", "Myk og varm", "Hard og kald|Våt og sur", "Det står: «Katten er myk. Katten er varm.»"), V("Hvor ligger katten?", "På fanget mitt", "På taket|I en eske", "Det står: «Den ligger på fanget mitt.»"), V("Hva sier katten?", "Prrr", "Voff|Mø", "Det står: «Den sier prrr.»")] },
  { t: "Sur is", e: "🍦", x: "Ida har is. Den er gul. Ida smaker. Æsj! Isen er sur. Det er sitron i isen.", sp: [V("Hvilken farge har isen?", "Gul", "Rosa|Blå", "Det står: «Den er gul.»"), V("Hvordan smaker isen?", "Sur", "Søt|Salt", "Det står: «Isen er sur.»"), V("Hva er det i isen?", "Sitron", "Banan|Ost", "Det står: «Det er sitron i isen.»"), JN("Liker Ida isen?", false, "Nei. Hun sier «æsj».", "Hva sier Ida når hun smaker?")] },
  { t: "Stor fisk?", e: "🎣", x: "Far fisker. Noe napper i snora. Far drar og drar. Er det en stor fisk? Nei. Det er en gammel støvel.", sp: [V("Hva gjør far?", "Han fisker", "Han sover|Han maler", "Det står: «Far fisker.»"), V("Hva får far på kroken?", "En gammel støvel", "En stor fisk|En krabbe", "Det står: «Det er en gammel støvel.»"), RK("Hva skjer først?", "Far fisker|Noe napper|Far drar opp en støvel", "Først fisker far. Så napper det. Til slutt får han opp en støvel.")] },
  { t: "Bøtte på hodet", e: "🪣", x: "Det regner. Per har ikke paraply. Han har en bøtte. Han setter bøtta på hodet. Nå er håret tørt. Men Per ser ingenting!", sp: [V("Hva har Per på hodet?", "En bøtte", "En paraply|En hatt", "Det står: «Han setter bøtta på hodet.»"), JN("Blir Per våt i håret?", false, "Nei. Det står: «Nå er håret tørt.»"), V("Hva er dumt med bøtta?", "Per kan ikke se", "Den er for liten|Den er full av vann", "Det står: «Per ser ingenting!»")] },
  { t: "Stille!", e: "👶", x: "Lillesøster sover. Alle må være stille. Mor hvisker. Far går på tå. Hunden ligger helt rolig. Så nyser bestefar. ATSJO!", sp: [V("Hvem sover?", "Lillesøster", "Far|Hunden", "Det står: «Lillesøster sover.»"), V("Hva gjør mor?", "Hun hvisker", "Hun roper|Hun synger", "Det står: «Mor hvisker.»"), V("Hvorfor må alle være stille?", "Lillesøster sover", "Hunden er syk|De er på kino", "Når noen sover, må vi være stille."), V("Hva tror du skjer nå?", "Lillesøster våkner", "Det begynner å snø|Far kjører bort", "Bestefar nøs høyt. Da våkner nok lillesøster.", "Hva skjer når noen lager en høy lyd?")] },
  { t: "Mer salt!", e: "🍲", x: "Pappa lager suppe. Han smaker. Mer salt! Mamma smaker. Mer salt! Storesøster smaker. Mer salt! Så spiser de. Nå drikker alle vann.", sp: [V("Hva lager pappa?", "Suppe", "Kake|Grøt", "Det står: «Pappa lager suppe.»"), V("Hva har de i suppa?", "Salt", "Sukker|Is", "Alle roper: «Mer salt!»"), RK("Hvem smaker først?", "Pappa|Mamma|Storesøster", "Først pappa, så mamma og til slutt storesøster.", "Les hvem som smaker, fra starten."), V("Hvorfor drikker alle vann?", "Suppa er for salt", "Suppa er borte|De skal bade", "Tre ganger salt ble altfor mye!", "Hvor mye salt kom det i suppa?")] },
  { t: "Sko i treet", e: "👟", x: "Ballen sitter fast i treet. Jon kaster en sko etter den. Nå sitter skoen også fast. Jon kaster den andre skoen. Nå har treet en ball og to sko. Jon går hjem i sokkene.", sp: [V("Hva sitter fast først?", "Ballen", "Skoen|Jon", "Det står: «Ballen sitter fast i treet.»"), V("Hva kaster Jon?", "Skoene sine", "Steiner|Epler", "Han kaster først én sko og så den andre."), { type: "tall", sp: "Hvor mange ting er det i treet til slutt?", svar: 3, hint: "Tell ballen og skoene.", losning: "Én ball og to sko er **3** ting." }, V("Hvorfor går Jon hjem i sokkene?", "Skoene er i treet", "Skoene er våte|Han liker ikke sko", "Begge skoene sitter fast i treet.")] },
  { t: "Til månen", e: "🐔", x: "Høna Hanna vil fly til månen. Hun slår med vingene. Hun hopper fra taket. Flaks, flaks! Hun lander i høyet. «Det er mykt på månen», sier Hanna.", sp: [V("Hvor vil Hanna?", "Til månen", "Til byen|Til sola", "Det står: «Høna Hanna vil fly til månen.»"), V("Hvor lander hun?", "I høyet", "På månen|I vannet", "Det står: «Hun lander i høyet.»"), V("Hva tror Hanna?", "At hun er på månen", "At hun er en ku|At det er kveld", "Hun sier at det er mykt på månen. Men hun ligger i høyet!", "Les det Hanna sier til slutt.")] },
  { t: "Esker og en ball", e: "📦", x: "Det kommer en stor bil. Den er full av esker. Noen skal flytte inn ved siden av oss. Døra går opp. Ut kommer en jente med en fotball. Jeg løper og henter skoene mine.", sp: [V("Hva er det i bilen?", "Esker", "Dyr|Boller", "Det står: «Den er full av esker.»"), V("Hva har jenta med seg?", "En fotball", "En hund|En sykkel", "Det står: «Ut kommer en jente med en fotball.»"), V("Hva skal de nok gjøre?", "Spille fotball", "Sove|Lage mat", "Jenta har en ball, og jeg henter skoene mine.", "Hvorfor henter jeg skoene?")] },
  { t: "Kua og bussen", e: "🚌", x: "En ku venter på bussen. Bussen stopper. «Har du billett?» spør sjåføren. «Mø», sier kua. «Det går bra», sier sjåføren. «Kyr kjører gratis i dag.»", sp: [V("Hva venter kua på?", "Bussen", "Toget|Bonden", "Det står: «En ku venter på bussen.»"), V("Hvem spør om billett?", "Sjåføren", "Kua|Et barn", "Det står: «... spør sjåføren.»"), JN("Må kua betale?", false, "Nei. Gratis betyr at det ikke koster noe."), V("Hva sier kua?", "Mø", "Ja, takk|Hei", "Det står: «Mø», sier kua.")] },
  { t: "To senger", e: "🧸", x: "Lykke har to hjem. Ett hos mamma og ett hos pappa. Hos mamma er senga rød. Hos pappa er senga blå. Begge steder ligger det en bamse på puta. Den ene heter Hei. Den andre heter Hallo.", sp: [V("Hvor mange hjem har Lykke?", "To", "Ett|Tre", "Det står: «Lykke har to hjem.»"), V("Hvilken farge har senga hos pappa?", "Blå", "Rød|Gul", "Det står: «Hos pappa er senga blå.»"), V("Hva er likt begge steder?", "En bamse på puta", "Navnet på bamsen|En rød seng", "Det står: «Begge steder ligger det en bamse på puta.»"), JN("Heter begge bamsene Hei?", false, "Nei. Den ene heter Hei, og den andre heter Hallo.")] },
  { t: "Gulrøtter", e: "🥕", x: "Omar åpner matboksen. Den er full av gulrøtter. Bare gulrøtter! Hvor er brødskivene? Omar ser på lokket. Der står det «Kanin». Hjemme i buret sitter kaninen og tygger på noe med ost.", sp: [V("Hva er det i boksen?", "Gulrøtter", "Brødskiver|Epler", "Det står: «Den er full av gulrøtter.»"), V("Hvem eier boksen?", "Kaninen", "Læreren|Mamma", "På lokket står det «Kanin»."), V("Hva spiser kaninen?", "Brødskivene til Omar", "Gulrøtter|Gress", "Den tygger på noe med ost. Det må være brødskivene!", "Hva mangler Omar?")] },
  { t: "Posten til Bob", e: "📮", x: "Hunden Bob bjeffer hver gang posten kommer. En dag kommer det en pakke til Bob. I pakken ligger det et stort bein. Nå logrer Bob når posten kommer.", sp: [V("Hva gjorde Bob før?", "Han bjeffet", "Han sov|Han logret", "Det står: «Hunden Bob bjeffer hver gang posten kommer.»"), V("Hva lå i pakken?", "Et bein", "En ball|En katt", "Det står: «I pakken ligger det et stort bein.»"), V("Hvorfor liker Bob posten nå?", "Han fikk et bein", "Han fikk en ny seng|Posten bjeffer", "Bob ble glad for pakken. Derfor logrer han nå.", "Hva skjedde med pakken?")] },
  { t: "Ekornet og lua", e: "🐿️", x: "Ella mister lua si i skogen. Et ekorn finner den. Ekornet bruker lua som seng. En uke etter finner Ella lua igjen. Den er full av nøtter! Ella lar lua ligge. «Jeg har ei lue til hjemme», sier hun.", sp: [V("Hvem finner lua først?", "Et ekorn", "Ella|En rev", "Det står: «Et ekorn finner den.»"), V("Hva er lua full av?", "Nøtter", "Vann|Snø", "Det står: «Den er full av nøtter!»"), V("Hvorfor lar Ella lua ligge?", "Ekornet trenger den", "Hun liker ikke nøtter|Lua er for stor", "Ekornet sover i lua. Og Ella har ei til hjemme.", "Hvem bruker lua nå?"), RK("Hva skjer først?", "Ella mister lua|Ekornet finner lua|Ella finner lua igjen", "Først mister hun lua. Så finner ekornet den. En uke etter finner Ella den igjen.")] },
  { t: "Hvem er sterkest?", e: "🐜", x: "Elefanten, hesten og mauren vil vite hvem som er sterkest. Elefanten løfter et tre. Hesten drar en vogn. Mauren løfter en smule som er større enn seg selv. «Alle er sterke på sin måte», sier ugla.", sp: [V("Hva løfter elefanten?", "Et tre", "En vogn|En smule", "Det står: «Elefanten løfter et tre.»"), V("Hva gjør hesten?", "Den drar en vogn", "Den sover|Den løfter mauren", "Det står: «Hesten drar en vogn.»"), V("Hvem løfter noe som er større enn seg selv?", "Mauren", "Elefanten|Ugla", "Mauren løfter en smule som er større enn den selv."), V("Hva mener ugla?", "Alle er sterke", "Elefanten vant|Mauren er svak", "Hun sier: «Alle er sterke på sin måte.»")] },
  { t: "På sklia", e: "🛝", x: "Amina står i kø til sklia. Et lite barn foran henne gråter. Han er redd for å skli alene. «Skal vi skli sammen?» spør Amina. Hui! De sklir fort ned. Barnet ler. «En gang til!» roper han.", sp: [V("Hva står Amina i kø til?", "Sklia", "Husken|Butikken", "Det står: «Amina står i kø til sklia.»"), V("Hvorfor gråter barnet?", "Han er redd", "Han er sulten|Han slo seg", "Det står: «Han er redd for å skli alene.»"), V("Hvordan hjelper Amina?", "De sklir sammen", "Hun går hjem|Hun henter en stige", "Hun spør: «Skal vi skli sammen?»"), V("Hvordan har barnet det til slutt?", "Han er glad", "Han er sint|Han er trøtt", "Han ler og vil skli en gang til.", "Hva roper barnet til slutt?")] },
  { t: "Snø i mai", e: "🌷", x: "Det er mai. Sola har skint i mange dager. Barna går i shorts. Så våkner de, og alt er hvitt. Snø! Ida henter skiene. Lars tar på seg badebuksa. Han vil ha sommer uansett.", sp: [V("Hvilken måned er det?", "Mai", "Desember|August", "Det står først: «Det er mai.»"), V("Hvorfor er alt hvitt?", "Det har snødd", "Noen har malt|Det er natt", "Det står: «Snø!»"), V("Hvem henter ski?", "Ida", "Lars|Mor", "Det står: «Ida henter skiene.»"), V("Hvem vil ha sommer uansett?", "Lars", "Ida|Alle", "Lars tar på seg badebuksa.")] },
  { t: "Mørkt!", e: "🕯️", x: "Plutselig blir det helt mørkt. Strømmen er borte. Mamma tenner lys. Pappa lager skygger på veggen med hendene. En hund! En fugl! Så kommer strømmen tilbake. «Å nei», sier barna. «Kan vi slå av lyset igjen?»", sp: [V("Hvorfor blir det mørkt?", "Strømmen er borte", "Mamma slår av lyset|Barna sover", "Det står: «Strømmen er borte.»"), V("Hva gjør mamma?", "Hun tenner lys", "Hun lager skygger|Hun legger seg", "Det står: «Mamma tenner lys.»"), V("Hvordan lager pappa skygger?", "Med hendene", "Med føttene|Med en hatt", "Han lager skygger på veggen med hendene."), V("Hvorfor sier barna «å nei»?", "De vil ha det mørkt", "De er redde for mørket|De er sultne", "De vil slå av lyset igjen, så de likte seg i mørket.", "Hva spør barna om?")] },
  { t: "Grisen er ren", e: "🐷", x: "Bonden vasker grisen. Grisen er rosa og ren. Bonden henter et håndkle. Plask! Grisen ligger i gjørma. Bonden vasker grisen én gang til. Han henter en børste. Plask! «Jeg gir opp», sier bonden. «Endelig», tenker grisen.", sp: [{ type: "tall", sp: "Hvor mange ganger vasker bonden grisen?", svar: 2, hint: "Tell hver gang bonden vasker.", losning: "Først én gang. Så «én gang til». Det er **2** ganger." }, V("Hvor legger grisen seg?", "I gjørma", "I senga|I høyet", "Det står: «Grisen ligger i gjørma.»"), V("Hva vil grisen?", "Ligge i gjørma", "Bli vasket mer|Sove i huset", "Grisen er glad når bonden gir opp å vaske.", "Hva tenker grisen til slutt?")] },
  { t: "Boka som ventet", e: "📕", x: "På biblioteket står det ei bok. Ingen har lånt den på lenge. Den er full av støv. En dag kommer Teo. Han blåser bort støvet. Han leser den første siden. Så ler han høyt. Boka får bli med Teo hjem.", sp: [V("Hvor står boka?", "På biblioteket", "I en butikk|På skolen", "Det står: «På biblioteket står det ei bok.»"), V("Hva er boka full av?", "Støv", "Vann|Sand", "Det står: «Den er full av støv.»"), V("Hvordan vet vi at boka er morsom?", "Teo ler", "Den er gammel|Den er tung", "Teo leser den første siden og ler høyt.", "Hva gjør Teo når han leser?"), JN("Låner Teo boka?", true, "Ja. Boka får bli med Teo hjem.")] },
  { t: "Lappen i jorda", e: "🗺️", x: "Aya finner et kart. Det er et kryss ved det gamle treet. Aya graver der. Hun finner en boks. I boksen ligger en lapp: «Hei! Jeg heter Kari. Jeg gjemte boksen da jeg var sju.» Aya skriver en ny lapp. Så graver hun ned boksen igjen.", sp: [V("Hvor er krysset på kartet?", "Ved det gamle treet", "Ved skolen|På en øy", "Det står: «Det er et kryss ved det gamle treet.»"), V("Hva ligger i boksen?", "En lapp", "Gull|Et kart", "Det står: «I boksen ligger en lapp.»"), V("Hvem gjemte boksen først?", "Kari", "Aya|En pirat", "Det står på lappen at Kari gjemte den."), V("Hva gjør Aya til slutt?", "Hun graver ned boksen", "Hun kaster boksen|Hun selger kartet", "Det står: «Så graver hun ned boksen igjen.»")] },
  { t: "Krokodille hos tannlegen", e: "🐊", x: "Krokodillen har vondt i en tann. Han går til tannlegen. Tannlegen er redd for de store tennene. Krokodillen er redd for boret. «Skal vi telle til tre sammen?» spør krokodillen. En, to, tre! Så var det over. Ingen ble bitt.", sp: [V("Hvor har krokodillen vondt?", "I en tann", "I halen|I magen", "Det står: «Krokodillen har vondt i en tann.»"), V("Hva er krokodillen redd for?", "Boret", "Tennene|Mørket", "Det står: «Krokodillen er redd for boret.»"), JN("Er tannlegen redd også?", true, "Ja. Tannlegen er redd for de store tennene."), V("Hva gjør de sammen?", "De teller til tre", "De synger|De løper", "Krokodillen spør om de skal telle til tre sammen.")] },
  { t: "Rev og sko", e: "🦊", x: "Rev ser en sko. Skoen er rød. Rev tar på seg skoen. Nå har han bare én sko. Rev hopper hjem på ett bein.", sp: [V("Hva ser Rev?", "En sko", "En hatt|En bil", "Det står: «Rev ser en sko.»"), V("Hvilken farge har skoen?", "Rød", "Blå|Gul", "Det står: «Skoen er rød.»"), V("Hvordan kommer Rev hjem?", "Han hopper på ett bein", "Han går i to røde sko|Han kjører bil", "Han hadde bare én sko, så han hoppet på ett bein.")] },
  { t: "Mus vil sove", e: "🐭", x: "Mus er trøtt. Hun vil sove. Men senga er full av ost! Mus spiser osten. Nå er Mus mett og kan sove.", sp: [V("Hva vil Mus?", "Sove", "Leke|Bade", "Det står: «Hun vil sove.»"), V("Hva er det i senga?", "Ost", "En katt|En ball", "Det står: «Senga er full av ost!»"), JN("Spiser Mus osten?", true, "Ja. Det står: «Mus spiser osten.»")] },
  { t: "En hatt på tur", e: "🎩", x: "Det blåser ute. Far mister hatten sin. Hatten ruller nedover veien. En hund tar den. Nå har hunden hatt!", sp: [V("Hvem mister hatten?", "Far", "Mor|Hunden", "Det står: «Far mister hatten sin.»"), V("Hvorfor mister han hatten?", "Det blåser", "Det regner|Han sover", "Det står først: «Det blåser ute.»"), V("Hvem har hatten til slutt?", "Hunden", "Far|En katt", "Det står: «Nå har hunden hatt!»")] },
  { t: "Kaka til bestemor", e: "🎂", x: "Ali lager kake. Han har i egg, melk og mel. Så har han i salt. Oi! Det skulle være sukker! Bestemor smaker. Hun sier: «Så ... spennende!»", sp: [V("Hva lager Ali?", "En kake", "En suppe|En pizza", "Det står: «Ali lager kake.»"), V("Hva skulle Ali ha i kaka?", "Sukker", "Salt|Sand", "Han tok salt, men det skulle være sukker."), JN("Smaker kaka godt?", false, "Nei. Den er full av salt! Bestemor er bare snill når hun sier at den er spennende.", "Tenk på hva Ali hadde i kaka.")] },
  { t: "Ku på taket", e: "🐄", x: "Det står en ku på taket. Bonden roper: «Kom ned!» Kua sier: «Mø!» Bonden henter en stige. Men kua kan ikke gå i stige. Da må bonden sove på taket, han også.", sp: [V("Hvor er kua?", "På taket", "I fjøset|I senga", "Det står: «Det står en ku på taket.»"), V("Hva henter bonden?", "En stige", "En bil|En kake", "Det står: «Bonden henter en stige.»"), JN("Kan kua gå i stige?", false, "Nei. Det står: «Kua kan ikke gå i stige.»"), V("Hvor sover bonden?", "På taket", "Hjemme|I treet", "Han må sove på taket, han også.")] },
  { t: "Tann på tur", e: "🦷", x: "Lea har en løs tann. Hun vrikker på den. Plutselig er den borte! Lea leter på gulvet. Hun leter i sofaen. Tannen ligger i grøten!", sp: [V("Hva er løst?", "En tann", "En knapp|Et hjul", "Det står: «Lea har en løs tann.»"), V("Hvor er tannen?", "I grøten", "På gulvet|I sofaen", "Det står: «Tannen ligger i grøten!»"), RK("Hvilket sted kommer først i teksten? Sett dem i rekkefølge.", "På gulvet|I sofaen|I grøten", "Først gulvet, så sofaen. Til slutt var tannen i grøten.")] },
  { t: "Fisken Finn", e: "🐟", x: "Finn er en fisk. Han bor i en bolle på bordet. Finn ser på katten. Katten ser på Finn. Finn er ikke redd. Han vet at katter hater vann!", sp: [V("Hvem er Finn?", "En fisk", "En katt|En gutt", "Det står: «Finn er en fisk.»"), V("Hvor bor han?", "I en bolle", "I havet|I et hus", "Det står: «Han bor i en bolle på bordet.»"), V("Hvorfor er ikke Finn redd?", "Katter hater vann", "Katten er snill|Finn sover", "Det står: «Han vet at katter hater vann!»")] },
  { t: "Is til hunden", e: "🍦", x: "Omar har kjøpt en is. Den er stor og rosa. Hunden ser på isen. Omar ser på en fugl. Slurp! Nå er isen borte. Hunden har rosa nese.", sp: [V("Hvilken farge har isen?", "Rosa", "Brun|Hvit", "Det står: «Den er stor og rosa.»"), V("Hva ser Omar på da isen blir borte?", "En fugl", "En bil|Hunden", "Det står: «Omar ser på en fugl.»"), V("Hvem spiste isen?", "Hunden", "Omar|Fuglen", "Hunden har rosa nese. Den kom fra isen!", "Se på nesa til hunden.")] },
  { t: "Bamse er borte", e: "🧸", x: "Bamsen til Nora er borte. Nora gråter. Hun kan ikke sove uten Bamse. Pappa leter under senga. Mamma leter i skapet. Lillebror sover med noe brunt i armene.", sp: [V("Hvorfor gråter Nora?", "Bamsen er borte", "Hun er sulten|Hun slo seg", "Det står: «Bamsen til Nora er borte.»"), V("Hvor leter pappa?", "Under senga", "I skapet|I bilen", "Det står: «Pappa leter under senga.»"), V("Hvor er nok Bamse?", "Hos lillebror", "I skapet|Under senga", "Lillebror sover med noe brunt i armene. Det er nok Bamse!", "Les den siste setningen en gang til.")] },
  { t: "Verdens lengste skjerf", e: "🧣", x: "Bestefar strikker et skjerf. Han strikker og strikker. Skjerfet går ut av døra. Det går rundt huset. Det går helt til naboen! «Nå kan hele gata bruke det samme skjerfet», sier bestefar.", sp: [V("Hva strikker bestefar?", "Et skjerf", "En lue|En sokk", "Det står: «Bestefar strikker et skjerf.»"), JN("Er skjerfet langt?", true, "Ja! Det går rundt huset og helt til naboen."), V("Hvem kan bruke skjerfet?", "Hele gata", "Bare katten|Ingen", "Bestefar sier at hele gata kan bruke det.")] },
  { t: "Snømannen som ville bade", e: "⛄", x: "En snømann så på sjøen. «Jeg vil bade om sommeren», sa han. «Da smelter du», sa måka. «Da blir jeg jo til vann», sa snømannen. «Da er jeg badet!»", sp: [V("Hva vil snømannen?", "Bade", "Sove|Gå på ski", "Han sa: «Jeg vil bade om sommeren.»"), V("Hvem snakker han med?", "En måke", "En fisk|En gutt", "Det står: «... sa måka.»"), V("Hva blir en snømann til når den smelter?", "Vann", "Is|Sand", "Han sier selv: «Da blir jeg jo til vann.»")] },
  { t: "Musikk i skogen", e: "🥁", x: "Bjørn spiller tromme. Elg spiller trompet. Mus vil også spille. Men trommen er for stor. Trompeten er for tung. Da finner Mus to pinner. Tikk, takk, tikk! Alle danser.", sp: [V("Hva spiller Bjørn?", "Tromme", "Trompet|Gitar", "Det står: «Bjørn spiller tromme.»"), V("Hva er galt med trompeten?", "Den er for tung", "Den er ødelagt|Den er for liten", "Det står: «Trompeten er for tung.»"), V("Hva spiller Mus på?", "To pinner", "En fløyte|En tromme", "Det står: «Da finner Mus to pinner.»"), JN("Liker de andre musikken til Mus?", true, "Ja. Alle danser!", "Hva gjør alle til slutt?")] },
  { t: "Feil fot", e: "🥾", x: "Det regner. Mia skal ut. Hun tar på seg støvlene selv. Men det gjør vondt å gå! «Støvlene er på feil fot», sier broren. Mia ser ned. «Nei, det er mine føtter», sier hun.", sp: [V("Hvordan er været?", "Det regner", "Det snør|Det er sol", "Det står først: «Det regner.»"), V("Hvorfor gjør det vondt å gå?", "Støvlene er på feil fot", "Støvlene er fulle av vann|Hun har falt", "Broren ser at støvlene er på feil fot."), JN("Får Mia hjelp til å ta på støvlene?", false, "Nei. Det står: «Hun tar på seg støvlene selv.»")] },
  { t: "En lang kø", e: "🐜", x: "En maur går i skogen. Bak ham går en maur til. Bak den går hundre maur. «Hvor skal vi?» roper den siste. «Vet ikke!» roper den første. «Jeg går bare tur!»", sp: [V("Hvor er maurene?", "I skogen", "I byen|På stranda", "Det står: «En maur går i skogen.»"), V("Hvem spør hvor de skal?", "Den siste", "Den første|Ingen", "Det står: «... roper den siste.»"), JN("Vet den første mauren hvor de skal?", false, "Nei. Den roper: «Vet ikke!»")] },
  { t: "Hunden på skolen", e: "🐶", x: "En hund kom inn i klasserommet. Den satte seg på stolen til Emil. Emil var syk den dagen. Læreren så på hunden. «Du er blitt litt hårete, Emil», sa hun.", sp: [V("Hvor satte hunden seg?", "På stolen til Emil", "På gulvet|På bordet til læreren", "Det står: «Den satte seg på stolen til Emil.»"), V("Hvorfor var ikke Emil der?", "Han var syk", "Han var på ferie|Han kom for sent", "Det står: «Emil var syk den dagen.»"), V("Hva gjør læreren?", "Hun tuller", "Hun gråter|Hun blir redd", "Hun later som om hunden er Emil. Det er en spøk!", "Tror læreren virkelig at det er Emil?")] },
  { t: "Natt i huset", e: "🌙", x: "Det er natt. Noe sier dunk, dunk. Er det et monster? Yusuf tar lommelykta. Han går stille ned trappa. Dunk, dunk! Der er det! Det er bare hunden. Den klør seg, og halen slår i gulvet.", sp: [V("Når skjer det?", "Om natta", "Om dagen|Om morgenen", "Det står: «Det er natt.»"), V("Hva tar Yusuf med seg?", "Ei lommelykt", "En ball|En paraply", "Det står: «Yusuf tar lommelykta.»"), V("Hva sier dunk, dunk?", "Halen til hunden", "Et monster|En klokke", "Halen slår i gulvet når hunden klør seg."), RK("Hva skjer først?", "Yusuf hører en lyd|Han tar lommelykta|Han går ned trappa|Han ser hunden", "Først hørte han lyden. Så tok han lykta, gikk ned og fant hunden.")] },
  { t: "Den late katten", e: "🐱", x: "Katten Pus ligger i sola. En mus går forbi. Pus gidder ikke å reise seg. En fugl lander ved siden av. Pus gidder ikke. Så sier noen: «Mat!» Aldri har en katt løpt så fort.", sp: [V("Hva heter katten?", "Pus", "Mus|Sus", "Det står: «Katten Pus ligger i sola.»"), JN("Prøver Pus å ta musa?", false, "Nei. Pus gidder ikke å reise seg."), V("Hva får Pus til å løpe?", "Ordet «mat»", "En hund|Regnet", "Noen sier «Mat!», og da løper Pus.")] },
  { t: "Kaptein i badekaret", e: "🛁", x: "Jonas er kaptein. Båten hans er et badekar. En badeand svømmer foran. «Land i sikte!» roper Jonas. Landet er en stor, hvit håndduk. «Nå er det middag, kaptein», sier pappa.", sp: [V("Hva er båten til Jonas?", "Et badekar", "En seng|En eske", "Det står: «Båten hans er et badekar.»"), V("Hva er det Jonas kaller land?", "En håndduk", "En øy|En såpe", "Det står: «Landet er en stor, hvit håndduk.»"), JN("Er Jonas på havet?", false, "Nei. Han leker i badekaret.", "Er det en ekte båt?")] },
  { t: "To venner bytter", e: "🥪", x: "Tuva har brød med ost. Hun liker ikke ost i dag. Sam har brød med egg. Han liker ikke egg i dag. De bytter. Nå er begge glade. I morgen bytter de tilbake.", sp: [V("Hva har Tuva på brødet?", "Ost", "Egg|Syltetøy", "Det står: «Tuva har brød med ost.»"), V("Hva spiser Sam?", "Brødet med ost", "Brødet med egg|Ingenting", "De bytter, så Sam får brødet til Tuva. Det er med ost.", "De bytter mat. Hvem får hva?"), V("Hvordan har de det til slutt?", "De er glade", "De er sinte|De er sultne", "Det står: «Nå er begge glade.»")] },
  { t: "Dragen som var redd", e: "🐉", x: "Det var en gang en drage. Den var stor og grønn. Alle i landsbyen var redde for den. Men dragen var også redd. Den var redd for mus! En dag kom det ei lita mus. Dragen løp så fort at den mistet en sko.", sp: [V("Hvordan så dragen ut?", "Stor og grønn", "Liten og rød|Stor og blå", "Det står: «Den var stor og grønn.»"), V("Hva var dragen redd for?", "Mus", "Folk|Ild", "Det står: «Den var redd for mus!»"), V("Hva mistet dragen?", "En sko", "En tann|En hatt", "Den løp så fort at den mistet en sko."), JN("Var folk redde for dragen?", true, "Ja. Alle i landsbyen var redde for den.")] },
  { t: "Frøet", e: "🌻", x: "Sofie putter et lite frø i jorda. Hun gir det vann hver dag. Først skjer det ingenting. Så kommer en grønn spire. Den vokser og vokser. Til slutt er blomsten høyere enn Sofie!", sp: [V("Hva gir Sofie frøet?", "Vann", "Melk|Mat", "Det står: «Hun gir det vann hver dag.»"), RK("Sett det i rekkefølge.", "Et frø i jorda|En liten spire|En høy blomst", "Først var det et frø, så en spire og til slutt en høy blomst."), V("Hvem er høyest til slutt?", "Blomsten", "Sofie|De er like høye", "Det står: «Til slutt er blomsten høyere enn Sofie!»")] },
  { t: "Roboten rydder", e: "🤖", x: "Kim har laget en robot. «Rydd rommet!» sier Kim. Roboten kaster ballen ut av vinduet. Den kaster bøkene ut av vinduet. Så ser den på Kim. «Nei, nei! Ikke meg!» roper Kim.", sp: [V("Hva skal roboten gjøre?", "Rydde rommet", "Lage mat|Lese en bok", "Kim sier: «Rydd rommet!»"), V("Hvordan rydder roboten?", "Den kaster alt ut", "Den legger ting i skapet|Den vasker gulvet", "Den kaster både ballen og bøkene ut av vinduet."), V("Hva er Kim redd for?", "Å bli kastet ut", "Å få mer rot|At roboten sover", "Roboten ser på Kim, og Kim roper: «Ikke meg!»", "Hva har roboten gjort med alt annet på rommet?")] }
].sort((a, b) => a.x.length - b.x.length);   // de korteste først
ferdighet({
  id: "l1-fortelling", fag: "lesing", trinn: 1, kap: "Små fortellinger", navn: "Små fortellinger", ikon: "📚", om: "Les korte fortellinger, og svar på spørsmål.",
  forklar: () => [
    { t: "En **fortelling** er setninger som hører sammen. Du kan lese den helt selv!", f: side(["Mus er trøtt.", "Hun vil sove.", "Men senga er full av ost!"], { tittel: "Mus vil sove", m: 30 }) },
    { t: "Les setningene én etter én. Stopp litt ved hvert **punktum**. Der kan du puste.", f: side([["Mus er trøtt."], ["Hun vil sove."], ["Men senga er full av ost!"]], { m: 30 }) },
    { t: "Får du et spørsmål? Da kan du se etter svaret i teksten. Det er helt lov!", f: snakk([["🧒", "Hva er i senga?"]]) + side(["Mus er trøtt. Hun vil sove.", ["Men senga er full av ost!"]], { m: 30, d: 1.2 }) },
    { t: "Triks: Let etter det samme ordet som i spørsmålet. Står det **senga** i spørsmålet? Finn **senga** i teksten.", f: kort([["❓", [["senga", "rod"]]], "→", ["📖", [["senga", "rod"]]]]) },
    { t: "Noen svar står ikke der. Da må du **tenke** selv, som en detektiv.", f: em("🕵️") }
  ],
  oppgave(n, r) {
    const o = lesT(FORT1, n, r, n < 3 ? 3 : 4, .45), t = o.passasje.tekst;
    // Av og til skal et ord i teksten finnes igjen
    if (r.sjanse(.4)) { const sett = t.split(/(?<=[.!?]) /).filter(q => !/[«»]/.test(q) && q.split(" ").length > 2 && q.split(" ").length < 10); if (sett.length > 1) { const q = r.av(sett), ordl = q.replace(/[.,!?]/g, "").split(" ").filter(w => w.length > 2 && w[0] === w[0].toLowerCase()); if (ordl.length) { const w = r.av(ordl), fe = r.bland([...new Set(t.toLowerCase().replace(/[^a-zæøå ]/g, " ").split(/\s+/))].filter(x => x.length > 2 && x !== w && !q.toLowerCase().includes(x))).slice(0, 2); if (fe.length === 2) o.deler.push({ type: "fyll", sp: "Finn setningen i teksten. Hvilket ord mangler?", tekst: q.replace(new RegExp("(^| )" + w + "(?=[ .,!?]|$)"), `$1[${w}|${fe.join("|")}]`), hint: "Let i teksten etter de første ordene i setningen.", losning: `Det står: «${q}»` }); } } }
    return o;
  }
});

/* ---------- Diftonger ---------- */
const DIF1 = "bein 🦴 ei|geit 🐐 ei|stein 🪨 ei|speil 🪞 ei|seil ⛵ ei|rein 🦌 ei|hei 👋 ei|vei 🛣️ ei|feie 🧹 ei|øy 🏝️ øy|høy 🦒 øy|papegøye 🦜 øy|øye 👁️ øy|gøy 🎢 øy|støy 📢 øy|sau 🐑 au|tau 🪢 au|maur 🐜 au|pause ⏸️ au|astronaut 🧑‍🚀 au|dinosaur 🦕 au|hai 🦈 ai|pai 🥧 ai|mai 🇳🇴 ai".split("|").map(s => { const [o, e, d] = s.split(" "); return { o, e, d }; });
const difUt = (x, f = "rod") => { const i = x.o.indexOf(x.d); return [x.o.slice(0, i), [x.d, f], x.o.slice(i + 2)].filter(q => q && q[0] !== ""); };
ferdighet({
  id: "l1-diftong", fag: "lesing", trinn: 1, kap: "Lyder og bokstaver", navn: "To vokaler i ett: ei, øy, au", ikon: "ei", om: "Les ord som bein, øy og sau.",
  forklar: () => [
    { t: "Noen ganger står to vokaler tett sammen. Da **glir** den ene over i den andre: {rod:ei}, {bla:øy}, {gronn:au}.", f: F.brikker(["ei", "øy", "au"], { farger: ["rod", "bla", "gronn"], s: 32 }) },
    { t: "Vi leser dem i **ett** jafs, ikke én og én. B-{rod:ei}-n. Bein!", les: "Vi leser dem i ett jafs, ikke én og én. Bein!", f: kort([["🦴", ["b", ["ei", "rod"], "n"]]]) },
    { t: "Kjenn på munnen når du sier **au**. Den flytter seg! Det er derfor det trengs to bokstaver.", f: kort([["🐑", ["s", ["au", "rod"]]], ["🐜", ["m", ["au", "rod"], "r"]]]) },
    { t: "En slik dobbel vokal heter en **diftong**. Det er et litt fint ord å kunne!", f: snakk([["🐑", "Jeg har en diftong!"], ["🐜", "Jeg også!"]]) },
    { t: "Pass på: Mister du den ene vokalen, blir det et annet ord. **Tau** blir til **ta**. Så se etter to vokaler på rad.", f: kort([["🪢", ["t", ["au", "rod"]]], "→", ["✋", ["t", ["a", "rod"]]]]) }
  ],
  oppgave(n, r) {
    const L = n < 3 ? DIF1.filter(x => x.d !== "ai" && x.o.length < 6) : DIF1, x = r.av(L), los = { t: `**${stor1(x.o)}** har {rod:${x.d}}.`, f: kort([[x.e, difUt(x)]]) }, s = r.tall(), hint = "Finn de to vokalene som står sammen. Les dem i ett.", LES = L.filter(y => !["høy", "gøy", "støy", "hei", "mai", "feie", "vei"].includes(y.o));
    if (s < .3) { const y = r.av(LES); return { type: "valg", sp: "Les ordet. Hvilket bilde passer?", fig: storT(y.o, 44), svar: bi(y.e), feil: r.trekk(LES.filter(z => z !== y && !(y.d === z.d && n < 2)), n < 3 ? 2 : 3).map(z => bi(z.e)), hint, losning: { t: `Det står **${y.o}**.`, f: kort([[y.e, difUt(y)]]) } }; }
    if (s < .55) return { type: "fyll", sp: "Hva mangler i ordet?", lyd: x.o, lydtekst: x.o.toUpperCase().replace(x.d.toUpperCase(), "…") + ": se på bildet, og prøv alle.", fig: em(x.e), tekst: x.o.replace(x.d, `[${[x.d, ...["ei", "øy", "au", "ai"].filter(d => d !== x.d).slice(0, n < 3 ? 2 : 3)].join("|")}]`), hint: "Si ordet sakte. Kjenn hvordan munnen flytter seg.", losning: los };
    if (s < .7 && x.o.length > 2) return { type: "merk", sp: "Trykk på de **to vokalene** som hører sammen.", fig: em(x.e), tekst: (i => [...x.o].map((b, j) => j === i || j === i + 1 ? `[${b}]` : b).join("  "))(x.o.indexOf(x.d)), hint: "Se etter to vokaler på rad.", losning: los };
    if (s < .85) { const [a, b] = r.trekk(["ei", "øy", "au"], 2), A1 = r.trekk(DIF1.filter(y => y.d === a), 2), B1 = r.trekk(DIF1.filter(y => y.d === b), 2); return { type: "sorter", sp: "Les ordene. Hvilke to vokaler har de?", kurver: [a, b], ting: [...A1.map(y => [y.o, 0]), ...B1.map(y => [y.o, 1])], hint, losning: `${a}: ${og(A1.map(y => y.o))}\n${b}: ${og(B1.map(y => y.o))}` }; }
    const i = x.o.indexOf(x.d); return { type: "bygg", sp: "Bygg ordet til bildet.", lyd: x.o, fig: em(x.e), svar: [...x.o.slice(0, i), x.d, ...x.o.slice(i + 2)].length > 1 ? [...x.o.slice(0, i), x.d, ...x.o.slice(i + 2)] : [...x.o], ekstra: ["ei", "øy", "au"].filter(d => d !== x.d).slice(0, n < 3 ? 1 : 2), hint: "Hvilke to vokaler hører du?", losning: los };
  }
});

/* ---------- Sammensatte ord ---------- */
// første del | andre del | bilde | hva det er
const SAM1 = `snø|mann|⛄|en mann av snø
brann|bil|🚒|en bil som kjører til brann
fot|ball|⚽|en ball du sparker med foten
regn|bue|🌈|en bue som kommer når det regner
is|bjørn|🐻‍❄️|en bjørn som bor på isen
sommer|fugl|🦋|noe som flyr om sommeren
tann|børste|🪥|en børste til tennene
bade|kar|🛁|et kar du bader i
jule|tre|🎄|et tre vi pynter til jul
post|kasse|📮|en kasse til posten
sol|briller|🕶️|briller du bruker i sola
hånd|ball|🤾|en ball du kaster med hånda
penge|pose|💰|en pose med penger
elve|bredd||x
gul|rot|🥕|en rot vi kan spise
nese|horn|🦏|et dyr med horn på nesa
sol|sikke|🌻|x
kaffe|kopp|☕|en kopp til kaffe
bok|hylle|📚|en hylle til bøker
sykkel|hjelm|⛑️|x
søppel|kasse|🗑️|en kasse til søppel
hode|telefoner|🎧|noe du hører musikk i
trekk|spill|🪗|et instrument du trekker i
telefon|kiosk||x
vann|melon|🍉|en melon med mye vann i
panne|kake|🥞|en kake du steker i panna
hånd|veske|👜|ei veske du har i hånda
eple|tre|🌳|et tre med epler
rom|skip|🚀|et skip som flyr i rommet
sol|hatt|👒|en hatt du bruker i sola
fugle|reir|🪺|et reir som en fugl har bygd
edder|kopp|🕷️|x
fot|spor|👣|et spor etter føtter
gull|fisk|🐠|en fisk som skinner som gull
flod|hest|🦛|et stort dyr som bader i elva
bursdags|kake|🎂|en kake vi spiser på bursdagen
lomme|lykt|🔦|ei lykt du kan ha i lomma
trafikk|lys|🚦|lys som passer på trafikken
skole|sekk|🎒|en sekk du har med på skolen
regn|jakke|🧥|ei jakke du bruker i regn
fiske|stang|🎣|ei stang du fisker med
matte|bok|📘|ei bok med matte i
ryggsekk||x|x`.split("\n").map(s => s.split("|")).filter(x => x.length === 4 && x[3] !== "x" && x[2]);
// Disse passer foran nesten alt, eller blir et annet ekte ord. De er ikke med når barnet skal finne par.
const LETT1 = ["jule", "skole", "bade", "post", "sommer", "vann", "hånd", "søppel"], EKTE1 = "brannmann|brannball|snøball|snøbriller|snøbil|snøfugl|snøbjørn|solfugl|solhjelm|solbue|fotlys|fothylle|lommebok|lommekake|isball|isbil|iskake|iskopp|iskasse|ismann|kaffekake|kaffepose|kaffekasse|bokpose|bokkasse|bokspor|romfugl|rombil|romlys|rommann|regnfugl|regnsekk|regnhjelm|regnbriller|regnveske|fiskekake|fiskekopp|fiskekasse|fiskemann|fiskebil|fiskebok|fiskefugl|fiskespill|trafikkbok|pannelykt|gullmann|gullbue|gullfugl|gulltre|gullkopp|gullball|gullhest|sandkasse|sandkake|sandtre|sandmann|bursdagsbok|bursdagsball|bursdagslys|bursdagsspill|hodelykt|hodekjelke|eplekake|eplekasse|eplepose|fuglebok|fuglefisk|fuglekasse|fuglehus|gulfisk|gulball|gulmann|nesespill|trekkfugl|trekkhest|flodfisk|flodmann|flodbue|sykkelbriller|sykkellykt|sykkelveske|tannpose|tannbok|tannspor|tannspill|matteball|mattespill|pengebok|pengefisk|pengekasse|pengespill|kaffemelon|kaffetre|kaffebok|pengeveske|gullveske|bokveske|snøjakke|fiskejakke|brannjakke|regnhatt|fiskehatt|gullhatt".split("|");
const samFig = x => F.brikker([x[0], x[1]], { farger: ["rod", "bla"], s: 26 });
ferdighet({
  id: "l1-sammensatt", fag: "lesing", trinn: 1, kap: "Les ord", navn: "To ord i ett", ikon: "🧲", om: "Les lange ord som er laget av to korte.",
  forklar: () => [
    { t: "Noen lange ord er to korte ord som er **limt sammen**: {rod:snø} + {bla:mann}.", f: F.svg(300, 90, A.flytt(F.tx(92, 58, "snø", { s: 40, f: "rod" }), { fra: [-40, 0], d: .4 }) + A.flytt(F.tx(192, 58, "mann", { s: 40, f: "bla" }), { fra: [50, 0], d: .4 })) + em("⛄") },
    { t: "Triks: Finn de to ordene først. Les det første. Les det andre. Si dem sammen!", f: samFig(["brann", "bil"]) + em("🚒") },
    { t: "Det **siste** ordet sier hva det er. En brann{bla:bil} er en {bla:bil}. En is{bla:bjørn} er en {bla:bjørn}.", f: kort([["🚒", ["brann", ["bil", "bla"]]], ["🐻‍❄️", ["is", ["bjørn", "bla"]]]], { s: 22 }) },
    { t: "Det første ordet sier **hva slags**. Fot{bla:ball} og hånd{bla:ball} er begge baller, men du bruker dem ulikt.", f: kort([["⚽", [["fot", "rod"], "ball"]], ["🤾", [["hånd", "rod"], "ball"]]], { s: 22 }) },
    { t: "Pass på: Ordene skal stå **helt inntil** hverandre. «Snø mann» med mellomrom er feil.", f: setn([["snø mann", "rod"], "  →  ", ["snømann", "gronn"]], 30) }
  ],
  oppgave(n, r) {
    const L = n < 3 ? SAM1.slice(0, 18) : SAM1, x = r.av(L), o = x[0] + x[1], s = r.tall(), los = { t: `**${stor1(o)}** er ${x[3]}.`, f: samFig(x) + em(x[2]) }, and = r.trekk(L.filter(y => y[0] !== x[0] && y[1] !== x[1] && y[2] !== x[2]), 3), gal = r.av(L.filter(y => y[0] !== x[0] && y[1] !== x[1] && y[2] !== x[2] && !LETT1.includes(y[0]) && !EKTE1.includes(y[0] + x[1])));   // «skolejakke» passer også til bildet av en regnjakke, så «gal» er en første del som ikke gir et ekte ord
    if (s < .22) return { type: "valg", sp: "Les ordet. Hvilket bilde passer?", fig: n < 3 ? samFig(x) : storT(o, 36), svar: bi(x[2]), feil: and.slice(0, n < 3 ? 2 : 3).map(y => bi(y[2])), hint: "Del ordet i to. Les én del om gangen.", losning: los };
    if (s < .44) return { type: "valg", sp: "Hva heter det på bildet?", fig: em(x[2]), svar: o, feil: [x[0] + and[0][1], gal[0] + x[1], and[2][0] + and[2][1]].filter(q => !SAM1.some(y => y[2] === x[2] && y[0] + y[1] === q)).slice(0, n < 3 ? 2 : 3), hint: "Les hele ordet, også siste del.", losning: los };
    if (s < .62) { const v = []; for (const y of r.bland(L.filter(y => !LETT1.includes(y[0])))) if (v.length < (n < 3 ? 3 : 4) && v.every(z => z[0] !== y[0] && z[1] !== y[1] && !EKTE1.includes(z[0] + y[1]) && !EKTE1.includes(y[0] + z[1]))) v.push(y); return { type: "par", sp: "Hvilke ord hører sammen? Lag lange ord.", par: v.map(y => [y[0], y[1]]), hint: "Si ordene sammen. Blir det et ord du kjenner?", losning: { t: v.map(y => `**${y[0]}${y[1]}**`).join(", "), f: kort(v.map(y => [y[2]])) }, }; }
    if (s < .8) return { type: "valg", sp: `Hva er **${o}**?`, svar: stor1(x[3]), feil: r.trekk(SAM1.filter(y => y[1] !== x[1] && y[0] !== x[0]), 2).map(y => stor1(y[3])), hint: "Se på det siste ordet først. Det sier hva det er.", losning: los };
    return { type: "bygg", sp: "Bygg ordet til bildet.", fig: em(x[2]), svar: [x[0], x[1]], ekstra: n < 2 ? [and[0][1]] : [gal[0], and[1][1]], hint: "Hva er det? Og hva slags er det?", losning: los };
  }
});

/* ---------- Finn den rette ---------- */
// Dyr med noe på hodet og noe ved siden av
const HODE1 = [["hatt", "🎩"], ["krone", "👑"], ["sløyfe", "🎀"]], VED1 = [["en ballong", "🎈"], ["en gave", "🎁"], ["en is", "🍦"], ["et eple", "🍎"], ["en gitar", "🎸"], ["en ball", "⚽"], ["en bok", "📕"], ["en paraply", "☂️"]], NAVN1 = "Bo|Kim|Lo|Ro|Mo|Pip|Tim|Lulu|Nemi|Tass|Dip|Pus".split("|").filter(x => x !== "Nemi");
const figur1 = ([d, h, v]) => F.svg(124, 112, emo(d[1], 52, 104, 54) + (h ? emo(h[1], 52, 52, 36) : "") + (v ? emo(v[1], 102, 100, 32) : ""), { maks: 150 });
ferdighet({
  id: "l1-finnhvem", fag: "lesing", trinn: 1, kap: "Les setninger", navn: "Finn den rette", ikon: "🔎", om: "Les hvordan noen ser ut, og finn dem på bildet.",
  forklar: () => [
    { t: "Her står det om **Bo**. Hvem av dem er Bo? Du må lese for å finne ut av det!", f: snakk([["🔎", "Bo er en katt. Bo har hatt."]]) },
    { t: "Første spor: **Bo er en katt.** Da kan ikke hunden være Bo.", f: figur1([DYR1[0], HODE1[0]]) + figur1([DYR1[0], HODE1[1]]) },
    { t: "Andre spor: **Bo har hatt.** Katten med krone er ikke Bo. Da er det bare én igjen!", f: figur1([DYR1[0], HODE1[0]]) },
    { t: "Triks: Les ett spor om gangen, og tenk: Hvem kan det **ikke** være?", f: kort([["🔎", "les"], "→", ["🤔", "tenk"], "→", ["👆", "finn"]], { p: .7 }) },
    { t: "Pass på ordet **ikke**. «Bo har ikke hatt» betyr at du skal lete etter en uten hatt.", f: setn(["Bo har ", ["ikke", "rod"], " hatt."]) }
  ],
  oppgave(n, r) {
    const navn = r.av(NAVN1), [d, d2] = r.trekk(DYR1, 2), [h, h2] = r.trekk(HODE1, 2), [v, v2] = r.trekk(VED1, 2), er = d[2] === "mus" ? "ei mus" : "en " + d[2], hint = "Les ett spor om gangen. Hvem kan det ikke være?";
    let l, t;
    if (n === 1) { t = r.sjanse(.5) ? [`${navn} er ${er}.`, `${navn} har ${h[0]}.`] : [`${navn} har ${h[0]}.`, `${navn} er ${er}.`]; l = [[d, h], [d, h2], [d2, h]]; }
    else if (n === 2) { t = [`${navn} er ${er}.`, `${navn} har ${v[0]}.`]; l = [[d, null, v], [d, null, v2], [d2, null, v], [d2, null, v2]]; if (r.sjanse(.5)) { t = [`${navn} har ${h[0]}.`, `${navn} har ${v[0]}.`]; l = [[d, h, v], [d, h2, v], [d, h, v2]]; } }
    else if (n === 3) { t = [`${navn} er ${er}.`, `${navn} har ${h[0]}.`, `${navn} har ${v[0]} også.`]; l = [[d, h, v], [d, h2, v], [d, h, v2], [d2, h, v]]; }
    else if (n === 4) { t = r.av([[`${navn} har ${v[0]}.`, `${navn} har ikke ${h2[0]}.`, `${navn} er ikke ${d2[2] === "mus" ? "ei mus" : "en " + d2[2]}.`], [`${navn} er ikke ${d2[2] === "mus" ? "ei mus" : "en " + d2[2]}.`, `${navn} har ${h[0]}.`, `${navn} har ikke ${v2[0]}.`]]); l = [[d, h, v], [d, h2, v], [d2, h, v], [d, h, v2]]; if (/ikke [a-z]+\.$/.test(t[1]) && t[1].includes(h2[0])) l = [[d, h, v], [d, h2, v], [d2, h, v], [d, h, v2]]; }
    else { const n2 = r.av(NAVN1.filter(x => x !== navn)); t = r.av([[`${navn} og ${n2} har begge ${h[0]}.`, `${n2} har ${v2[0]}.`, `Hvem er ${navn}?`], [`${navn} og ${n2} er samme slags dyr.`, `${n2} er ${er}.`, `${navn} har ${h[0]}, men ${n2} har ${h2[0]}.`, `Hvem er ${navn}?`]]); l = t.length === 3 ? [[d, h, v], [d2, h, v2], [d, h2, v], [d2, h2, null]] : [[d, h, v], [d, h2, v2], [d2, h, v2], [d2, h2, v]]; }
    const tekst = t.filter(x => !/^Hvem/.test(x)).join("\n"), rett = figur1(l[0]);
    if (r.sjanse(.25)) { const o = l[0], q = [`${navn} er ${er}.`, ...(o[1] ? [`${navn} har ${o[1][0]}.`] : []), ...(o[2] ? [`${navn} har ${o[2][0]}.`] : [])], gal = r.av([`${navn} er ${d2[2] === "mus" ? "ei mus" : "en " + d2[2]}.`, ...(o[1] ? [`${navn} har ${h2[0]}.`] : []), ...(o[2] ? [`${navn} har ${v2[0]}.`] : [])]), ja = r.sjanse(.5) && q.length > 1; return ja ? { type: "valg", sp: `Dette er **${navn}**. Hvilken setning er **ikke** sann?`, fig: rett, svar: gal, feil: q.slice(0, 3), hint: "Se på bildet, og sjekk én setning om gangen.", losning: { t: `**${gal}** Det stemmer ikke med bildet.`, f: rett } } : { type: "valg", sp: `Dette er **${navn}**. Hvilken setning er sann?`, fig: rett, svar: r.av(q), feil: [...new Set([gal, `${navn} har ${VED1.find(z => z !== v && z !== v2)[0]}.`, `${navn} er ${DYR1.find(z => z !== d && z !== d2)[2] === "mus" ? "ei" : "en"} ${DYR1.find(z => z !== d && z !== d2)[2]}.`])].slice(0, n < 3 ? 2 : 3), hint: "Se på bildet, og sjekk én setning om gangen.", losning: { t: q.join(" "), f: rett } }; }
    return { type: "valg", sp: `Les sporene. Hvem er **${navn}**?`, fig: storT(tekst, 24), svar: { f: rett }, feil: l.slice(1).map(x => ({ f: figur1(x) })), hint, losning: { t: `${tekst.replace(/\n/g, " ")} Da er det bare én som passer.`, f: rett } };
  }
});

/* ---------- Spørreord ---------- */
// hva de gjør: [verb i nåtid, ting, spørsmål med hva] og steder som passer
const GJOER1 = "spiser|is|i parken,på stranda,på trappa\nleser|ei bok|på biblioteket,i senga,på hytta\nspiller|fotball|på løkka,i hagen,på skolen\ntegner|en hest|på kjøkkenet,på skolen,på rommet\nbaker|boller|på kjøkkenet,hos mormor,på SFO\nplukker|bær|i skogen,i hagen,på fjellet\nflyr|drage|på stranda,på jordet,i parken\nbygger|et tårn|på rommet,i sandkassa,i barnehagen\nkaster|en ball|i parken,i hagen,på stranda\nspiller|gitar|på rommet,i kjelleren,på scenen\nmaler|et bilde|på SFO,på rommet,i garasjen\nplanter|gulrøtter|i hagen,på balkongen,hos bestefar\nsamler|pinner|i skogen,ved veien,bak låven\nfinner|et skjell|på stranda,ved sjøen,i lomma".split("\n").map(s => { const [v, t, st] = s.split("|"); return { v, t, st: st.split(",") }; });
const BARN1 = "Mia|Omar|Ida|Jonas|Aisha|Teo|Nora|Ali|Ella|Kim|Yusuf|Sofie|Lars|Amina".split("|"), TID1 = "i dag|på lørdag|etter skolen|om kvelden|i ferien|klokka tre|før middag|på mandag".split("|");
const FORDI1 = "Mia gråter|Mia|gråter|hun slo seg\nOmar ler|Omar|ler|vitsen var morsom\nHunden bjeffer|hunden|bjeffer|det ringer på døra\nIda fryser|Ida|fryser|hun glemte jakka\nTeo hvisker|Teo|hvisker|babyen sover\nNora er våt|Nora|er|hun hoppet i en dam\nAli er stolt|Ali|er|han klarte å sykle\nKatten løper|katten|løper|den så en mus\nBussen stopper|bussen|stopper|lyset er rødt\nElla er trøtt|Ella|er|hun sov dårlig\nSnømannen smelter|snømannen|smelter|sola skinner\nJonas venter|Jonas|venter|bussen er sen\nPlanten henger|planten|henger|den har fått for lite vann\nLars er glad|Lars|er|han skal på tur".split("\n").map(s => { const [t, h, v, f] = s.split("|"); return { t, sp: `Hvorfor ${v} ${h}${v === "er" ? " " + t.split(" ").pop() : ""}?`, f, h }; });
const SPO1 = [["Hvem", "en person eller et dyr", "🧒"], ["Hva", "en ting", "📦"], ["Hvor", "et sted", "📍"], ["Når", "en tid", "⏰"], ["Hvorfor", "en grunn", "💡"]];
ferdighet({
  id: "l1-sporreord", fag: "lesing", trinn: 1, kap: "Små fortellinger", navn: "Hvem, hva, hvor og når?", ikon: "🔍", om: "Les hva det spørres om, og finn riktig svar.",
  forklar: () => [
    { t: "Et spørsmål starter ofte med et **spørreord**. Det forteller hva slags svar du skal lete etter.", f: kort([["🧒", "hvem"], ["📦", "hva"], ["📍", "hvor"], ["⏰", "når"]], { s: 22 }) },
    { t: "**Hvem** spør etter noen. **Hvor** spør etter et sted.", f: snakk([["❓", "Hvem spiser is?"], ["🧒", "Mia!"], ["❓", "Hvor er hun?"], ["🧒", "I parken!"]]) },
    { t: "**Når** spør etter en tid. **Hvorfor** spør etter en grunn. Da svarer vi ofte med **fordi**.", f: snakk([["❓", "Hvorfor gråter Mia?"], ["🧒", "Fordi hun slo seg."]]) },
    { t: "Les setningen: «{rod:Mia} spiser {bla:is} {gronn:i parken} {oransje:på lørdag}.» Hver del svarer på et spørsmål!", f: kort([["🧒", [["Mia", "rod"]]], ["🍦", [["is", "bla"]]], ["📍", [["i parken", "gronn"]]], ["⏰", [["på lørdag", "oransje"]]]], { s: 17 }) },
    { t: "Pass på: «Hvor» og «hva» ser nesten like ut. Les **hele** spørreordet.", f: setn([["hvor", "gronn"], "  ", ["hva", "bla"], "  ", ["hvem", "rod"]], 36) }
  ],
  oppgave(n, r) {
    const b = r.av(BARN1), g = r.av(GJOER1), st = r.av(g.st), tid = r.av(TID1), d = [b, g.t, st, tid], hele = n < 2 ? `${b} ${g.v} ${g.t} ${st}.` : `${b} ${g.v} ${g.t} ${st} ${tid}.`, sp = [`Hvem ${g.v} ${g.t}?`, `Hva ${g.v} ${b}?`, `Hvor ${g.v} ${b} ${g.t}?`, `Når ${g.v} ${b} ${g.t}?`], i = r.hel(0, n < 2 ? 2 : 3), s = r.tall(), hint = `Spørreordet er «${SPO1[i][0].toLowerCase()}». Da leter du etter ${SPO1[i][1]}.`, F1 = ["rod", "bla", "gronn", "oransje"];
    const vis1 = d.slice(0, n < 2 ? 3 : 4), los = { t: `${sp[i]} **${stor1(d[i])}.**`, f: kort(vis1.map((q, j) => [SPO1[j][2], [[q, j === i ? "rod" : "graa"]]]), { s: 17 }) };
    if (n > 2 && s < .25) { const f = r.av(FORDI1); return r.sjanse(.5) ? { type: "valg", sp: f.sp, fig: storT(`${f.t} fordi ${f.f}.`, 25), svar: "Fordi " + f.f, feil: r.trekk(FORDI1.filter(q => q !== f), 2).map(q => "Fordi " + q.f), hint: "Finn ordet «fordi» i setningen. Grunnen står rett etter.", losning: { t: `**${f.t} fordi ${f.f}.**` } } : { type: "valg", sp: "Hvilket spørsmål passer til svaret?", fig: storT(`Fordi ${f.f}.`, 26), svar: f.sp, feil: r.trekk([f.sp.replace("Hvorfor", "Når"), f.sp.replace("Hvorfor", "Hvor"), `Hvem ser at ${f.h}${f.t.slice(f.h.length)}?`], 2), hint: "Svaret begynner med «fordi». Da er det en grunn.", losning: `**${f.sp}** Fordi ${f.f}.` }; }
    if (s < .5) return { type: "valg", sp: sp[i], fig: storT(hele, 25), svar: stor1(d[i]), feil: vis1.filter((_, j) => j !== i).map(stor1), hint, losning: los };
    if (s < .75) return { type: "fyll", sp: "Hvilket spørreord passer?", tekst: `– [${[SPO1[i][0], ...r.bland(SPO1.slice(0, n < 2 ? 3 : 4)).map(q => q[0]).filter(q => q !== SPO1[i][0]).slice(0, n < 3 ? 2 : 3)].join("|")}]${sp[i].slice(SPO1[i][0].length)}\n– ${stor1(d[i])}.`, hint: "Les svaret først. Er det en person, en ting, et sted eller en tid?", losning: los };
    const bland = r.bland([[r.av(BARN1), 0], [stor1(r.av(TID1)), 2], [stor1(r.av(g.st)), 1], ...(n < 2 ? [] : [[r.av(["Læreren", "Bestemor", "Katten", "Naboen"]), 0], [r.av(["I morgen", "Om natta", "Til sommeren"]), 2], [r.av(["Under senga", "I Norge", "På bussen"]), 1]])]);
    return { type: "sorter", sp: "Les svarene. Hvilket spørsmål svarer de på?", kurver: ["Hvem?", "Hvor?", "Når?"], ting: bland, hint: "Hvem: noen. Hvor: et sted. Når: en tid.", losning: `Hvem: ${og(bland.filter(q => q[1] === 0).map(q => q[0]))}\nHvor: ${og(bland.filter(q => q[1] === 1).map(q => q[0]))}\nNår: ${og(bland.filter(q => q[1] === 2).map(q => q[0]))}` };
  }
});

/* ---------- Setninger i rekkefølge ---------- */
const REK1 = `🪥|Jeg finner tannbørsten.|Jeg tar på tannkrem.|Jeg pusser tennene.
🍞|Jeg finner brød.|Jeg smører på smør.|Jeg legger på ost.
🌱|Vi graver et hull.|Vi legger frøet i hullet.|Det kommer en grønn spire.
⛄|Vi lager en stor snøball.|Vi setter en mindre ball oppå.|Vi gir snømannen en nese.
🐣|Høna legger et egg.|Egget får en sprekk.|En kylling kikker ut.
🎁|Jeg får en gave.|Jeg river av papiret.|Jeg ser hva det er.
👟|Jeg tar på sokker.|Jeg tar på sko.|Jeg knyter lissene.
🚌|Vi venter på bussen.|Bussen stopper.|Vi går inn og setter oss.
🛁|Vannet renner i badekaret.|Jeg setter meg i vannet.|Jeg tørker meg med et håndkle.
🎈|Jeg blåser luft i ballongen.|Ballongen blir stor.|Ballongen sprekker. Pang!
🍎|Eplet henger på treet.|Eplet faller ned.|Hesten spiser eplet.
✉️|Ida skriver et brev.|Brevet går i posten.|Mormor leser brevet.
🌧️|Det blir mørke skyer.|Det begynner å regne.|Jeg slår opp paraplyen.
🔥|Vi samler pinner.|Far tenner bålet.|Vi griller pølser.|Vi slokker bålet med vann.
🥞|Vi rører røra.|Vi heller røra i panna.|Vi snur pannekaka.|Vi spiser den med sukker.
🐶|Hunden finner en sko.|Hunden tygger på skoen.|Mor ser skoen.|Mor kjøper nye sko.
🏊|Jeg pakker badetøy.|Jeg går til svømmehallen.|Jeg svømmer i bassenget.|Jeg går hjem med vått hår.
📕|Jeg går til biblioteket.|Jeg velger ei bok.|Jeg leser boka hjemme.|Jeg leverer boka tilbake.
🎂|Vi blander egg, mel og sukker.|Kaka står i ovnen.|Kaka blir kald.|Vi pynter kaka med bær.
🚲|Jeg tar på hjelmen.|Jeg setter meg på sykkelen.|Jeg sykler til skolen.|Jeg låser sykkelen.
🛒|Vi skriver en liste.|Vi finner varene i butikken.|Vi betaler i kassa.|Vi bærer posene hjem.
🌙|Vi tar på pysjamas.|Vi legger oss i senga.|Vi leser ei bok i senga.|Vi slår av lyset.|Vi sover.
🐛|Sommerfuglen legger et egg.|En larve kryper ut.|Larven spiser og vokser.|Larven lager en puppe.|En ny sommerfugl flyr ut.
🎣|Vi går ned til vannet.|Vi kaster ut snøret.|Det napper!|Vi drar opp fisken.|Vi steker fisken til middag.
🏫|Klokka ringer inn.|Vi henger av oss jakkene.|Vi setter oss på plassene.|Skoledagen er over, og vi går hjem.
🦷|Tannen er løs.|Jeg vrikker på den.|Tannen faller ut.|Det kommer en ny tann.
⛺|Vi pakker sekken.|Vi går langt inn i skogen.|Vi setter opp teltet.|Vi sover i soveposen.|Vi våkner av fuglesang.
🧦|Jeg har skitne sokker.|Sokkene går i vaskemaskinen.|Sokkene henger til tørk.|Jeg tar på rene sokker.`.split("\n").map(s => { const [e, ...t] = s.split("|"); return { e, t }; });
// Setninger om kropp og klær kan lett passe i hverandres fortellinger. De blandes ikke.
const likRek = (a, b) => a === b || ["🪥👟🛁🧦🚲🏊🌙", "🍞🥞🎂🍎🐣🎣🔥🛒", "⛺🔥🎣🌧️", "🏫🚲🚌📕🏊", "🎁🎈🎂✉️", "🦷🪥", "🌱🍎🐛🐣"].some(l => l.includes(a.e) && l.includes(b.e));
ferdighet({
  id: "l1-rekkefolge", fag: "lesing", trinn: 1, kap: "Små fortellinger", navn: "Hva skjer først?", ikon: "1-2-3", om: "Les setningene, og sett dem i riktig rekkefølge.",
  forklar: () => [
    { t: "Setninger i en fortelling står i en **rekkefølge**. Bytter de plass, blir det rot!", f: snakk([["🤪", "Jeg tar på sko. Så tar jeg på sokker!"]]) },
    { t: "Les **alle** setningene først. Ikke velg før du har lest hele bunken.", f: kort([["1️⃣"], ["2️⃣"], ["3️⃣"]]) },
    { t: "Spør deg selv: Hva **må** ha skjedd før det andre kan skje? Egget må sprekke før kyllingen kan komme ut.", f: kort([["🥚"], "→", ["🐣"], "→", ["🐔"]], { p: .8 }) },
    { t: "Triks: Les det høyt med **først**, **så** og **til slutt** når du er ferdig. Høres det riktig ut?", f: snakk([["🧒", "Først sokker. Så sko. Til slutt lissene."]]) }
  ],
  oppgave(n, r) {
    const L = vindu(REK1, n, .55), x = r.av(L), s = r.tall(), k = x.t.length, los = { t: x.t.map((q, i) => `**${i + 1}.** ${q}`).join("\n"), f: em(x.e) }, hint = "Hva må ha skjedd før det andre kan skje?";
    if (s < .2) { const a = r.sjanse(.5); return { type: "valg", sp: a ? "Hva skjer **først**?" : "Hva skjer til **slutt**?", fig: em(x.e), svar: x.t[a ? 0 : k - 1], feil: x.t.filter((_, i) => i !== (a ? 0 : k - 1)).slice(0, 3), hint, losning: los }; }
    if (s < .4) { const i = r.hel(0, k - 2); return { type: "valg", sp: "Hva skjer rett etter dette?", fig: storT(x.t[i], 24), svar: x.t[i + 1], feil: [...x.t.filter((_, j) => j !== i && j !== i + 1), r.av(r.av(L.filter(y => !likRek(x, y))).t)].slice(0, n < 3 ? 2 : 3), hint, losning: los }; }
    if (s < .55) { const y = r.av(L.filter(q => !likRek(x, q))), ut = r.av(y.t); return { type: "valg", sp: "Hvilken setning hører **ikke** hjemme i fortellingen?", fig: em(x.e), svar: ut, feil: r.trekk(x.t, Math.min(3, k)), hint: "Les alle. Hvilken handler om noe helt annet?", losning: { t: `**${ut}** De andre hører sammen:\n${x.t.join(" ")}` } }; }
    return { type: "rekke", sp: "Les setningene. Trykk på dem i riktig rekkefølge.", fig: em(x.e, 54), svar: x.t, hint, losning: los };
  }
});

/* ---------- Vers ---------- */
// tittel, bilde, fire linjer, ordene som rimer, to ord som passer i siste linje, men ikke rimer, og et spørsmål
const VERS1 = [
  ["Musa", "🐭", "Det bor en mus i dette hus.|Hun drikker te av eget krus.|Hun baker kake til en katt|og får et nøste garn til hatt.", "hus krus katt hatt", "lue genser", "Hva baker musa?", "En kake", "Et brød|En hatt"],
  ["Snømannen", "⛄", "En snømann sto i snø og vind.|Han hadde røde eplekinn.|Så kom en sulten hare, hopp!|og spiste hele nesa opp.", "vind eplekinn hopp opp", "fort straks", "Hvem spiste nesa?", "En hare", "En hund|En snømann"],
  ["Toget", "🚂", "Toget kjører, tøff, tøff, tøff.|Grisen sier nøff, nøff, nøff.|Toget stopper i en by.|Grisen ser en rosa sky.", "tøff nøff by sky", "bil ku", "Hvor stopper toget?", "I en by", "I skogen|På en gård"],
  ["Regn", "🌧️", "Regnet sier dripp, dripp, dropp.|Paraplyen må slås opp.|Hopp i dammen, plask, plask, plask!|Nå må buksa ha en vask.", "dropp opp plask vask", "lapp pause", "Hva må buksa ha?", "En vask", "En lomme|En lapp"],
  ["Kua og muren", "🐄", "En ku gikk ut på egen tur.|Der møtte hun en gammel mur.|«Flytt deg!» sa hun. «Jeg er en ku!»|Men muren spurte: «Hva er du?»", "tur mur ku du", "dette vi", "Hva møtte kua?", "En mur", "En hest|En bil"],
  ["Ugla", "🦉", "Nå sover hund, nå sover katt,|nå sier alle god, god natt.|Men ugla, hun er helt på topp,|for det er nå hun skal stå opp.", "katt natt topp opp", "her fram", "Hvem står opp om natta?", "Ugla", "Hunden|Katten"],
  ["Frosken", "🐸", "En frosk satt på et blad og sang.|Hans sang var ti minutter lang.|Da alle fiskene dro hjem,|sa frosken: «Nå får dere fem!»", "sang lang hjem fem", "ti to", "Hvor lang var sangen?", "Ti minutter", "Én time|To minutter"],
  ["Apen på skolen", "🐵", "En ape kom på skolen vår.|Han hadde sløyfe i sitt hår.|Han skrev på tavla: «Fri i dag!»|Da ropte alle: «Godt forslag!»", "vår hår dag forslag", "arbeid nytt", "Hva hadde apen i håret?", "Ei sløyfe", "En hatt|En banan"],
  ["Skoen", "👟", "Jeg fant én sko. Jeg trenger to.|Da så jeg hunden. Hunden lo!|Han hadde skoen på sin tå.|Nå skal vi begge ut og gå.", "to lo tå gå", "spise løpe", "Hvem hadde den andre skoen?", "Hunden", "Katten|Naboen"],
  ["Ballongen", "🎈", "Ballongen min var stor og blå.|Jeg holdt den i en snor, så grå.|Så kom det vind. Ballongen fløy|langt bort til en helt ukjent øy.", "blå grå fløy øy", "by skog", "Hvorfor fløy ballongen bort?", "Det kom vind", "Den sprakk|Den var for liten"],
  ["Blekkspruten", "🐙", "En blekksprut skulle ut en dag.|Han fant fram sko av alle slag.|Han knytte sko på åtte bein.|Da han var ferdig, var han sein.", "dag slag bein sein", "glad trøtt", "Hvor mange bein hadde han?", "Åtte", "Fire|To"],
  ["Brevet", "✉️", "En gås satt ved et bord og skrev.|Hun sendte brev til gamle Rev.|«Her er det varmt, og her er sol.|Jeg hviler i en liggestol.»", "skrev Rev sol liggestol", "hengekøye seng", "Hvem fikk brevet?", "Reven", "Gåsa|Bjørnen"],
  ["Stjerna", "⭐", "En stjerne ville ned og se.|Den landet i et høyt, grønt tre.|Den lyste hele natta lang.|Så fløy den opp igjen med sang.", "se tre lang sang", "fart glede", "Hvor landet stjerna?", "I et tre", "I sjøen|På et tak"],
  ["Bia", "🐝", "En bie landet på mitt kne.|Jeg satt så stille som et tre.|Den så på meg. Jeg så på den.|Så fløy den til sin blomst igjen.", "kne tre den igjen", "straks fort", "Hvor landet bia?", "På kneet", "På nesa|På hånda"],
  ["Sykkelen", "🚲", "Jeg sykler fort, jeg sykler langt.|I bakken er det bratt og trangt.|Så stopper jeg ved mormors dør.|Hun steker vafler, slik som før.", "langt trangt dør før", "nå alltid", "Hva steker mormor?", "Vafler", "Fisk|Pannekaker"],
  ["Bursdagen", "🎂", "I dag er det min store dag.|Vi spiser kake, lag på lag.|Jeg blåser lysene. Puh, puh!|Nå er jeg ikke seks, men sju.", "dag lag puh sju", "åtte fem", "Hvor gammel er jeg nå?", "Sju år", "Seks år|Åtte år"]
].map(([t, e, l, r, f, sp, sv, fe]) => ({ t, e, l: l.split("|"), r: r.split(" "), f: f.split(" "), sp, sv, fe: fe.split("|") }));
const versT = v => `<div style="font-weight:700;font-size:20px;line-height:1.6;text-align:left;max-width:440px"><b>${escT(v.e + " " + v.t)}</b><br>${v.l.map(escT).join("<br>")}</div>`, rimer = (p, q) => p.slice(-2) === q.slice(-2) || /[aeiouyæøå]$/.test(p) && p.slice(-1) === q.slice(-1), sisteOrd = l => l.replace(/[^a-zæøåA-ZÆØÅ ]/g, "").trim().split(" ").pop();
ferdighet({
  id: "l1-vers", fag: "lesing", trinn: 1, kap: "Vers og følelser", navn: "Små vers", ikon: "🎵", om: "Les vers som rimer, og kjenn rytmen.",
  forklar: () => [
    { t: "Et **vers** er en tekst med rytme. Du kan nesten klappe til det!", f: snakk([["🥁", "Det bor en mus i dette hus."]]) },
    { t: "Linjene er korte. Ofte **rimer** det siste ordet på hver linje: h{rod:us} og kr{rod:us}.", f: side(["Det bor en mus i dette hus.", "Hun drikker te av eget krus."], { m: 34 }) },
    { t: "Triks: Les verset to ganger. Første gang for å skjønne det. Andre gang for å høre **musikken** i det.", f: kort([["📖", "les"], ["🎵", "hør"]]) },
    { t: "Når du vet at det skal rime, er det lettere å gjette det siste ordet: «Jeg er en glad og gammel **ku**. Jeg er ikke seks. Jeg er …» **sju**!", f: snakk([["🐄", "Jeg er sju!"]]) }
  ],
  oppgave(n, r) {
    const v = r.av(VERS1), s = r.tall(), fig = versT(v), i = r.hel(0, 1) * 2, a = v.r[i], b = v.r[i + 1], los = { t: `**${stor1(a)}** og **${b}** rimer.`, f: setn([[a, "rod"], "  ", [b, "rod"]], 34) };
    if (s < .3) { const siste = sisteOrd(v.l[3]), k = v.l[3].lastIndexOf(siste); return { type: "fyll", sp: "Hvilket ord mangler? Det skal rime.", fig: em(v.e, 50), tekst: `${v.l.slice(0, 3).join("\n")}\n${v.l[3].slice(0, k)}[${[siste, ...v.f.slice(0, n < 2 ? 1 : 2)].join("|")}]${v.l[3].slice(k + siste.length)}`, hint: `Hva rimer på «${v.r[2]}»?`, losning: { t: `**${stor1(v.r[2])}** og **${siste}** rimer.`, f: setn([[v.r[2], "rod"], "  ", [siste, "rod"]], 34) } }; }
    if (s < .5) return { type: "valg", sp: v.sp, fig, svar: v.sv, feil: v.fe, hint: "Les verset en gang til, og let etter svaret.", losning: { t: `**${v.sv}.** Det står i verset.`, f: versT(v) } };
    if (s < .75) return { type: "valg", sp: `Hvilket ord i verset rimer på **${a}**?`, fig, svar: b, feil: [...r.trekk(v.r.filter(q => q !== a && q !== b), 2), ...(n < 2 ? [] : [v.l[r.hel(0, 3)].toLowerCase().replace(/[^a-zæøå ]/g, "").trim().split(" ")[1]])].filter((q, j, l) => l.indexOf(q) === j && q !== b && q !== a && !rimer(q, a)), hint: "Se på det siste ordet på linjene.", losning: los };
    if (s < .88) { const w = r.bland([v.r[0], v.r[2]]), and = r.av(VERS1.filter(q => q !== v)); return { type: "par", sp: "Finn ordene som rimer.", par: [[v.r[0], v.r[1]], [v.r[2], v.r[3]], ...(and.r.some(q => v.r.includes(q)) || v.r.some(q => rimer(q, and.r[0])) || n < 3 ? [] : [[and.r[0], and.r[1]]])], fig, hint: "Si ordene høyt. Hvilke slutter likt?", losning: { t: `${v.r[0]} og ${v.r[1]}, ${v.r[2]} og ${v.r[3]}` } }; }
    return { type: "rekke", sp: "Verset er i rot. Sett linjene i riktig rekkefølge.", fig: em(v.e, 50), svar: v.l, hint: `Første linje er: ${v.l[0]} To og to linjer rimer.`, losning: { t: "Slik er verset:", f: versT(v) } };
  }
});

/* ---------- Følelser ---------- */
const FOLE1 = `Mia har mistet kosekaninen sin.|lei seg|😢|glad,stolt|Hun savner kaninen.
Omar klarer å sykle uten støttehjul!|stolt|😊|redd,sint|Han har øvd, og nå fikk han det til.
Det er helt mørkt. Ida hører en rar lyd.|redd|😨|glad,sint|Hun vet ikke hva lyden er.
Teo får en klem av bestefar.|glad|😀|redd,sint|En god klem gjør godt.
Lillebror river tegningen til Nora i to.|sint|😠|glad,stolt|Hun hadde brukt lang tid på tegningen.
Ali har lekt ute hele dagen. Han gjesper.|trøtt|😴|sint,redd|Han har brukt mye krefter.
Det er en gave på bordet med navnet ditt på. Det er ikke bursdagen din!|overrasket|😲|trøtt,sint|Du visste ikke at du skulle få en gave.
Ella skal på sirkus i morgen. Hun klarer ikke å sitte stille.|spent|🤩|lei seg,sint|Hun gleder seg så mye at det kribler.
Jonas må vente helt alene i friminuttet.|ensom|🥺|stolt,glad|Han har ingen å være sammen med.
Aisha har ikke spist siden i morges.|sulten|😋|redd,stolt|Kroppen trenger mat.
Kim sier noe feil foran hele klassen. Han blir rød i ansiktet.|flau|😳|sint,sulten|Han skulle ønske at ingen så det. Men alle sier feil av og til!
Bestevennen til Sofie skal flytte til en annen by.|lei seg|😢|stolt,sulten|Hun kommer til å savne vennen sin.
Yusuf har laget middag helt selv. Alle vil ha mer.|stolt|😊|lei seg,redd|Han fikk til noe som er vanskelig.
En stor hund uten bånd kommer løpende mot Lars.|redd|😨|trøtt,stolt|Han vet ikke hva hunden vil.
Amina har lånt bort sykkelen. Den kommer tilbake med flatt hjul, og ingen sier noe.|sint|😠|glad,stolt|Hun skulle ønske at noen hadde sagt fra.
Emil trodde alle hadde glemt bursdagen hans. Så hopper alle fram og synger!|overrasket|😲|sint,sulten|Han ventet det ikke.
Ingen vil høre på det Leah sier. De snakker over henne.|lei seg|😢|stolt,trøtt|Det er vondt når ingen hører på deg.
I morgen er første dag på ny skole. Magen kribler.|spent|🤩|sint,sulten|Man kan både glede seg og grue seg litt.`.split("\n").map(s => { const [t, f, e, fe, h] = s.split("|"); return { t, f, e, fe: fe.split(","), h }; });
// Noen har det slik | noe godt å si | noe som ikke hjelper
const SI1 = `En i klassen har mistet lua si.|Skal jeg hjelpe deg å lete?|Du mister jo alt!
En venn har tegnet et bilde.|Så fine farger du har brukt!|Det likner ikke på noe.
Noen står alene i friminuttet.|Vil du være med og leke?|Her er det fullt.
Du dyttet til noen med et uhell.|Unnskyld! Gikk det bra?|Du sto i veien.
En venn tapte i spillet.|Godt spilt! Skal vi prøve igjen?|Jeg er mye bedre enn deg.
Noen leser høyt og stopper ved et ord.|Ta den tida du trenger.|Kan du ikke lese?
Lillesøster gråter fordi hun falt.|Kom, så får du en klem.|Slutt å sutre.
En venn har fått nye briller.|De kler deg!|Du ser rar ut.
En gutt i klassen snakker et annet språk hjemme.|Kan du lære meg et ord?|Snakk som oss!
Noen gir deg en gave du ikke liker så godt.|Tusen takk for at du tenkte på meg!|Æsj, den vil jeg ikke ha.
Du og en venn vil ha den samme ballen.|Kan vi bytte på?|Den er min!
En venn er redd for å hoppe ut i vannet.|Du bestemmer selv når du er klar.|Pyse!
Bestemor har strikket en genser til deg.|Tusen takk, bestemor!|Den klør, ta den tilbake.
Noen forteller at de er lei seg.|Vil du fortelle mer?|Det er ikke noe å gråte for.
En ny jente kommer inn i klassen.|Hei! Jeg heter Kim. Hva heter du?|Hvem er det?
Læreren har mistet alle papirene på gulvet.|Jeg kan hjelpe deg!|Ha ha, så dumt!`.split("\n").map(s => s.split("|"));
const slagF = f => ["glad", "stolt", "spent", "overrasket"].includes(f) ? 0 : ["trøtt", "sulten"].includes(f) ? 1 : 2;
ferdighet({
  id: "l1-folelser", fag: "lesing", trinn: 1, kap: "Vers og følelser", navn: "Hvordan har de det?", ikon: "💛", om: "Les om følelser, og finn ord som gjør noen glade.",
  forklar: () => [
    { t: "Inni oss har vi **følelser**. De har navn: glad, lei seg, sint, redd, stolt og mange flere.", f: kort([["😀", "glad"], ["😢", "lei seg"], ["😠", "sint"], ["😨", "redd"]], { s: 21 }) },
    { t: "Når du leser, kan du finne ut hvordan noen har det. Se etter hva som **skjer** med dem.", f: snakk([["🧒", "Jeg klarte det!"]]) + kort([["😊", "stolt"]]) },
    { t: "Triks: Tenk på en gang det samme skjedde med **deg**. Hvordan kjentes det?", f: kort([["🤔"], "→", ["💛"]]) },
    { t: "Ord kan **gjøre** noe med andre. «Vil du være med?» kan gjøre en hel dag bedre.", f: snakk([["🧒", "Vil du være med?"], ["👧", "Ja!"]]) },
    { t: "Alle følelser er lov. Også å være sint. Men vi velger hvilke **ord** vi sier.", f: kort([["😠", "følelse"], "→", ["💬", "ord"]]) }
  ],
  oppgave(n, r) {
    const s = r.tall(), x = r.av(vindu(FOLE1, n, .65)), andreF = f => FOLE1.filter(q => q.f !== f).map(q => q.f).filter((q, i, a) => a.indexOf(q) === i), hint = "Tenk på hvordan du selv ville hatt det.", los = { t: `**${stor1(x.f)}.** ${x.h}`, f: kort([[x.e, x.f]]) }, E1 = Object.fromEntries(FOLE1.map(q => [q.f, q.e]));
    if (s < .35) return { type: "valg", sp: "Les. Hvordan har personen det, tror du?", fig: storT(x.t, 24), svar: { f: em(x.e), t: x.f }, feil: x.fe.map(q => ({ f: em(E1[q]), t: q })), hint, losning: los };
    if (s < .5) { const fl = r.trekk([["glad", "stolt", "spent"], ["lei seg", "ensom"], ["redd", "overrasket"], ["sint"], ["trøtt"], ["sulten"], ["flau"]], n < 3 ? 3 : 4).map(q => r.av(q)); return { type: "par", sp: "Les ordene. Finn riktig ansikt.", par: fl.map(q => [q, bi(E1[q])]), hint: "Lag ansiktet selv. Hvordan ser munnen ut?", losning: { t: "Slik hører de sammen:", f: kort(fl.map(q => [E1[q], q]), { s: 20 }) } }; }
    const y = r.av(vindu(SI1, n, .65));
    if (s < .75) return { type: "valg", sp: "Hva kan du si, så den andre får det bedre?", fig: storT(y[0], 24), svar: y[1], feil: [y[2], ...(n > 2 ? [r.av(SI1.filter(q => q !== y))[2]] : [])], hint: "Hva ville du selv blitt glad for å høre?", losning: { t: `**«${y[1]}»** Det er godt å høre.`, f: kort([["💛"]]) } };
    if (s < .9) { const g = r.trekk(SI1, n < 3 ? 2 : 3), d = r.trekk(SI1.filter(q => !g.includes(q) && !/^(Hvem er|Den er min|Den klør|Her er det|Det er ikke noe)/.test(q[2])), n < 3 ? 2 : 3); return { type: "sorter", sp: "Les det noen sier. Hvordan blir det å høre det?", kurver: ["Godt 💛", "Vondt 💔"], ting: r.bland([...g.map(q => [q[1], 0]), ...d.map(q => [q[2], 1])]), hint: "Tenk at noen sier det til deg.", losning: `Godt: ${g.map(q => `«${q[1]}»`).join(" ")}\nVondt: ${d.map(q => `«${q[2]}»`).join(" ")}` }; }
    const z = r.trekk(FOLE1.filter(q => slagF(q.f) !== slagF(x.f)), 2); return { type: "valg", sp: `Hvem er **${x.f}**?`, fig: em(x.e), svar: x.t, feil: z.map(q => q.t), hint, losning: { t: `**${x.t}** ${x.h}`, f: em(x.e) } };
  }
});

/* ---------- Faktatekster ---------- */
const FL = (sp, riktige, feil, losning, hint = HT) => ({ type: "flervalg", sp, riktige: deler(riktige), feil: deler(feil), losning, hint });
const TA = (sp, svar, losning, hint = HT) => ({ type: "tall", sp, svar, losning, hint });
const FAKTA1 = [
  { t: "Mauren", e: "🐜", x: "En maur er liten, men sterk. Den kan bære ting som er mye tyngre enn den selv. Maur bor sammen i en maurtue. I tua kan det bo mange tusen maur.", sp: [V("Hvor bor maur?", "I en maurtue", "I et reir|I en bolle", "Det står: «Maur bor sammen i en maurtue.»"), JN("Er mauren sterk?", true, "Ja. Den kan bære ting som er mye tyngre enn den selv."), V("Hvor mange maur kan bo i tua?", "Mange tusen", "Bare én|To", "Det står: «I tua kan det bo mange tusen maur.»")] },
  { t: "Pinnsvinet", e: "🦔", x: "Pinnsvinet har pigger på ryggen. Når det blir redd, ruller det seg sammen til en ball. Pinnsvinet er våkent om natta. Om vinteren sover det.", sp: [V("Hva har pinnsvinet på ryggen?", "Pigger", "Fjær|Et skall", "Det står: «Pinnsvinet har pigger på ryggen.»"), V("Hva gjør det når det blir redd?", "Det blir en ball", "Det flyr bort|Det sier voff", "Det står: «Når det blir redd, ruller det seg sammen til en ball.»"), V("Når er det våkent?", "Om natta", "Om dagen|Om vinteren", "Det står: «Pinnsvinet er våkent om natta.»")] },
  { t: "Månen", e: "🌙", x: "Månen lyser ikke selv. Det er sola som skinner på den. På månen er det ingen luft og ingen dyr. Men mennesker har gått på månen.", sp: [JN("Lager månen lys selv?", false, "Nei. Det er sola som skinner på den."), V("Hva er det **ikke** på månen?", "Luft", "Steiner|Lys fra sola", "Det står: «På månen er det ingen luft.»"), JN("Har mennesker gått på månen?", true, "Ja. Det står i den siste setningen.")] },
  { t: "Melk", e: "🥛", x: "Vi får melk fra kua. Bonden melker kyrne hver dag. Av melk kan vi lage ost, smør og yoghurt.", sp: [V("Hvem får vi melk fra?", "Kua", "Høna|Grisen", "Det står: «Vi får melk fra kua.»"), FL("Hva kan vi lage av melk?", "Ost|Smør|Yoghurt", "Saft|Syltetøy", "Det står: «Av melk kan vi lage ost, smør og yoghurt.»"), V("Hvor ofte melker bonden kyrne?", "Hver dag", "Én gang i året|Aldri", "Det står: «Bonden melker kyrne hver dag.»")] },
  { t: "Edderkoppen", e: "🕷️", x: "En edderkopp har åtte bein. Den er ikke et insekt, for insekter har seks bein. Mange edderkopper spinner nett. I nettet fanger de fluer.", sp: [TA("Hvor mange bein har en edderkopp?", 8, "Det står: «En edderkopp har åtte bein.»"), TA("Hvor mange bein har et insekt?", 6, "Det står: «Insekter har seks bein.»"), V("Hva bruker edderkoppen nettet til?", "Å fange fluer", "Å sove i|Å fiske", "Det står: «I nettet fanger de fluer.»")] },
  { t: "Epletreet", e: "🍎", x: "Om våren får epletreet lyse blomster. Biene flyr fra blomst til blomst. Om sommeren vokser eplene. Om høsten er de modne, og da kan vi plukke dem.", sp: [V("Når får treet blomster?", "Om våren", "Om vinteren|Om høsten", "Det står: «Om våren får epletreet lyse blomster.»"), RK("Hva kommer først?", "Blomstene kommer|Eplene vokser|Vi plukker eplene", "Først blomster, så vokser eplene, og til slutt plukker vi dem."), V("Hvem flyr til blomstene?", "Biene", "Hønene|Flyene", "Det står: «Biene flyr fra blomst til blomst.»")] },
  { t: "Blåhvalen", e: "🐋", x: "Blåhvalen er det største dyret på jorda. Den kan bli så lang som to busser. Den spiser bittesmå dyr som heter krill. Hvalen er ikke en fisk. Den må opp for å puste.", sp: [V("Hva er blåhvalen?", "Det største dyret", "Den minste fisken|Den raskeste fuglen", "Det står: «Blåhvalen er det største dyret på jorda.»"), V("Hva spiser den?", "Krill", "Hai|Tang", "Det står: «Den spiser bittesmå dyr som heter krill.»"), JN("Er hvalen en fisk?", false, "Nei. Det står: «Hvalen er ikke en fisk.»"), V("Hvorfor må hvalen opp?", "For å puste", "For å sove|For å se på båter", "Det står: «Den må opp for å puste.»")] },
  { t: "Hvor kommer regnet fra?", e: "🌧️", x: "Sola varmer vannet i havet. Litt av vannet stiger opp i lufta. Der oppe blir det til skyer. Når dråpene i skya blir tunge, faller de ned. Da regner det.", sp: [V("Hva varmer vannet?", "Sola", "Månen|Vinden", "Det står: «Sola varmer vannet i havet.»"), RK("Hva skjer først?", "Sola varmer vannet|Vannet stiger opp|Det blir skyer|Det regner", "Les teksten ovenfra. Der står det i riktig rekkefølge."), V("Hvorfor faller dråpene ned?", "De blir tunge", "De blir varme|De blir redde", "Det står: «Når dråpene i skya blir tunge, faller de ned.»")] },
  { t: "Brannbilen", e: "🚒", x: "Brannbilen er rød. Den har en lang stige på taket. Når sirenen uler, må andre biler slippe den fram. Brenner det, skal du ringe 110.", sp: [V("Hvilken farge har brannbilen?", "Rød", "Blå|Grønn", "Det står: «Brannbilen er rød.»"), V("Hva er på taket?", "En stige", "En båt|En seng", "Det står: «Den har en lang stige på taket.»"), TA("Hvilket nummer ringer du når det brenner?", 110, "Det står: «Brenner det, skal du ringe 110.» Det er fint å kunne utenat!")] },
  { t: "Melketenner", e: "🦷", x: "Små barn får tjue tenner. De heter melketenner. Når du er rundt seks år, begynner de å falle ut. Da kommer det nye tenner. De skal vare hele livet, så du må pusse dem godt.", sp: [V("Hva heter de første tennene?", "Melketenner", "Ostetenner|Småtenner", "Det står: «De heter melketenner.»"), TA("Hvor mange melketenner får små barn?", 20, "Det står: «Små barn får tjue tenner.»"), V("Hvorfor må du pusse de nye tennene godt?", "De skal vare hele livet", "De er blå|De faller ut hver uke", "Det står: «De skal vare hele livet.»")] },
  { t: "Ekornet", e: "🐿️", x: "Ekornet samler frø og nøtter om høsten. Det gjemmer maten i jorda og i trær. Om vinteren leter det fram maten igjen. Noen ganger glemmer det et frø. Da kan det vokse opp et nytt tre!", sp: [V("Når samler ekornet mat?", "Om høsten", "Om våren|Om natta", "Det står: «Ekornet samler frø og nøtter om høsten.»"), V("Hvor gjemmer det maten?", "I jorda og i trær", "I en sekk|I et kjøleskap", "Det står: «Det gjemmer maten i jorda og i trær.»"), V("Hva kan skje med et frø det glemmer?", "Det blir et tre", "Det blir til is|Det blir et ekorn", "Det står: «Da kan det vokse opp et nytt tre!»")] },
  { t: "Skjelettet", e: "🦴", x: "Inni kroppen har du et skjelett. Det er laget av bein. Et voksent menneske har litt over 200 bein. Skjelettet holder deg oppe. Det passer også på hjertet og hjernen din.", sp: [V("Hva er skjelettet laget av?", "Bein", "Tre|Stein", "Det står: «Det er laget av bein.»"), V("Hvor mange bein har en voksen?", "Litt over 200", "Ti|To", "Det står: «Et voksent menneske har litt over 200 bein.»"), FL("Hva gjør skjelettet?", "Holder deg oppe|Passer på hjernen", "Lager mat|Gir deg hår", "Det står at skjelettet holder deg oppe og passer på hjertet og hjernen.")] },
  { t: "Isbjørnen", e: "🐻‍❄️", x: "Isbjørnen bor der det er kaldt, blant annet på Svalbard. Pelsen ser hvit ut, men huden under er svart. Isbjørnen er flink til å svømme. Den spiser mest sel.", sp: [V("Hvilken farge har huden til isbjørnen?", "Svart", "Hvit|Rosa", "Det står: «Huden under er svart.»"), V("Hva spiser den mest av?", "Sel", "Fisk|Bær", "Det står: «Den spiser mest sel.»"), JN("Kan isbjørnen svømme?", true, "Ja. Den er flink til å svømme."), V("Hvor kan vi finne isbjørner?", "På Svalbard", "I Oslo|I Afrika", "Det står: «blant annet på Svalbard».")] },
  { t: "Fra egg til sommerfugl", e: "🦋", x: "En sommerfugl legger egg på et blad. Ut av egget kommer en larve. Larven spiser og vokser. Så lager den en puppe rundt seg. Når puppa åpner seg, kommer det ut en sommerfugl.", sp: [V("Hva kommer ut av egget?", "En larve", "En sommerfugl|En fugl", "Det står: «Ut av egget kommer en larve.»"), RK("Sett det i riktig rekkefølge.", "Egg|Larve|Puppe|Sommerfugl", "Egg, larve, puppe og til slutt sommerfugl."), V("Hvor legger sommerfuglen egg?", "På et blad", "I et reir|I vannet", "Det står: «En sommerfugl legger egg på et blad.»")] },
  { t: "Regnbuen", e: "🌈", x: "Regnbuen kommer når sola skinner mens det regner. Du må ha sola bak deg for å se den. Rødt er øverst i buen. Fiolett er nederst. Fiolett er en slags lilla.", sp: [V("Når kommer regnbuen?", "Når det er sol og regn", "Når det snør|Når det er natt", "Det står: «når sola skinner mens det regner»."), V("Hvilken farge er øverst?", "Rødt", "Fiolett|Brunt", "Det står: «Rødt er øverst i buen.»"), V("Hva er fiolett?", "En slags lilla", "En slags gul|Et instrument", "Det står: «Fiolett er en slags lilla.»")] },
  { t: "Trafikklyset", e: "🚦", x: "Den røde mannen betyr stopp. Den grønne mannen betyr at du kan gå. Men se deg alltid for først! Den røde er øverst, og den grønne er nederst.", sp: [V("Hva betyr den røde mannen?", "Stopp", "Gå|Løp", "Det står: «Den røde mannen betyr stopp.»"), V("Hva må du gjøre før du går?", "Se deg for", "Lukke øynene|Hoppe", "Det står: «Men se deg alltid for først!»"), V("Hvem er øverst?", "Den røde", "Den grønne|Den gule", "Det står: «Den røde er øverst.»")] },
  { t: "Fugler på reise", e: "🐦", x: "Noen fugler flyr til varmere land om høsten. De heter trekkfugler. Svalen er en trekkfugl. Den flyr helt til Afrika! Andre fugler, som kjøttmeisen, blir her hele vinteren.", sp: [V("Hva heter fugler som reiser om høsten?", "Trekkfugler", "Reisefugler|Høstfugler", "Det står: «De heter trekkfugler.»"), V("Hvor flyr svalen?", "Til Afrika", "Til månen|Til Svalbard", "Det står: «Den flyr helt til Afrika!»"), JN("Reiser kjøttmeisen bort om vinteren?", false, "Nei. Kjøttmeisen blir her hele vinteren.")] },
  { t: "Sneglen", e: "🐌", x: "Sneglen går sakte. Den glir på sitt eget slim. Huset sitter fast på ryggen. Blir det tørt, kan sneglen krype inn i huset sitt og vente på regn.", sp: [V("Hva glir sneglen på?", "Slim", "Hjul|Is", "Det står: «Den glir på sitt eget slim.»"), JN("Kan sneglen gå ut av huset og kjøpe et nytt?", false, "Nei. Det står: «Huset sitter fast på ryggen.»"), V("Hva venter sneglen på når det er tørt?", "Regn", "Snø|Mat", "Det står at den venter på regn.")] },
  { t: "Bier og honning", e: "🐝", x: "Biene bor i en kube. De flyr ut og henter søt saft fra blomster. Saften heter nektar. Av den lager de honning. En bie flyr til mange hundre blomster på en dag.", sp: [V("Hva heter den søte saften?", "Nektar", "Brus|Sirup", "Det står: «Saften heter nektar.»"), V("Hva lager biene?", "Honning", "Melk|Ost", "Det står: «Av den lager de honning.»"), V("Hvor bor biene?", "I en kube", "I en maurtue|I et hi", "Det står: «Biene bor i en kube.»")] },
  { t: "Potet", e: "🥔", x: "Poteten vokser under jorda. Over jorda ser du bare grønne blader. De må du ikke spise, for de er giftige. Om høsten graver bonden opp potetene.", sp: [V("Hvor vokser poteten?", "Under jorda", "På et tre|I vannet", "Det står: «Poteten vokser under jorda.»"), JN("Kan du spise de grønne bladene?", false, "Nei. De er giftige."), V("Når graver bonden opp potetene?", "Om høsten", "Om vinteren|Om våren", "Det står: «Om høsten graver bonden opp potetene.»")] }
].sort((a, b) => a.x.length - b.x.length);
ferdighet({
  id: "l1-fakta", fag: "lesing", trinn: 1, kap: "Tekster om verden", navn: "Visste du at …?", ikon: "🌍", om: "Les korte tekster om ting som er sant.",
  forklar: () => [
    { t: "Noen tekster er **funnet på**. Andre forteller om noe som er **sant**. De heter **faktatekster**.", f: kort([["🐉", "funnet på"], ["🐜", "sant"]], { s: 20 }) },
    { t: "I en faktatekst kan du lære noe nytt. Tenk først: Hva vet jeg om dette fra før?", f: snakk([["🧒", "Maur er små!"]]) },
    { t: "Les én setning om gangen. Stopp ved punktum og spør deg selv: Hva lærte jeg nå?", f: side(["En maur er liten,", ["men sterk."], "Den kan bære ting som er", ["mye tyngre enn den selv."]], { m: 32 }) },
    { t: "Svaret **står i teksten**. Du skal ikke gjette, og ikke svare det du tror. Let etter det!", f: em("🔍") },
    { t: "Triks: Finner du et ord du ikke kan? Les setningen etter. Ofte får du en forklaring der.", f: side(["Den spiser bittesmå dyr", ["som heter krill."]], { m: 32 }) }
  ],
  oppgave: (n, r) => lesT(FAKTA1, n, r, n < 3 ? 3 : 4, .45)
});
}
