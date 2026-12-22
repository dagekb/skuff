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
const FORV0 = "fugl and hane ugle pingvin svane papegøye høne|hane høne|bil brannbil ambulanse|bjørn isbjørn bamse|fisk hai|hval delfin|hest enhjørning|blomst rose|flue bie|dinosaur drage".split("|").map(s => s.split(" "));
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
    if (t === 2) return { type: "tall", sp: `Hvor mange vokaler er det i **${x.o}**?`, fig: em(x.e), svar: v.length, hint: "Se på én bokstav om gangen. Tell bare vokalene.", losning: { t: `Vokalene er røde: ${v.join(", ")}. Det er **${v.length}**.`, f: fig } };
    return { type: "merk", sp: "Trykk på **vokalene** i ordet.", tekst: [...x.o].map(b => vk(b) ? `[${b}]` : b).join("  "), fig: em(x.e), hint, losning: { t: `Vokalene i ${x.o} er ${v.join(", ")}.`, f: fig } };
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
    if (r.sjanse(n < 3 ? .3 : .5)) return { type: "bygg", sp: "Hvilket ord er det på bildet? Bygg det med lydene.", fig: em(x.e), svar: l, ekstra: r.trekk([..."aeiosltrmkn"].filter(b => !x.o.includes(b)), n < 2 ? 1 : n < 4 ? 2 : 3), hint: "Si ordet sakte. Hvilken lyd kommer først?", losning: los };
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
    const fig = F.brikker([...a].map((c, j) => c), { farger: [...a].map((_, j) => j === i ? "rod" : "graa"), s: 34 }), feil = andre(r, LES1, 3, x => x.e === e || x.o === a).slice(0, n < 3 ? 2 : 3);
    if (n >= 2 && r.sjanse(.4)) return { type: "valg", sp: `Bytt ut den røde bokstaven med **${inn}**. Hva står det nå?`, fig, svar: b, feil: [...new Set([a, inn + a, b.slice(0, i) + a[i] + inn + b.slice(i + 1)])].filter(x => x !== b).slice(0, 3), hint, losning: los };
    if (n >= 3 && r.sjanse(.4)) return { type: "bygg", sp: `Her står det **${a}**. Bytt én bokstav, så det passer til bildet.`, fig: em(e), svar: [...b], ekstra: [ut], hint: "Hvilken bokstav er ny?", losning: los };
    return { type: "valg", sp: `Bytt ut den røde bokstaven med **${inn}**. Hvilket bilde passer?`, fig, svar: bi(e), feil: feil.map(x => bi(x.e)), hint, losning: los };
  }
});

// lang vokal | kort vokal. Nummeret er plassen til vokalen.
const LANG1 = "sol is bil hus mus bok båt tak lys rev løk ku ape måne kake stol gris nål rose nese fot tog fly brev løve kjole drage krone skål by dør ti ski tre sko".split(" "), KORT1 = "katt hatt sopp kopp ball sokk fisk hest buss egg tann munn vott takk ost penn gull hopp nøtt melk telt saks trapp klokke hammer rygg mygg vegg nisse tromme frosk krabbe flagg seng ring".split(" ");
const PARLK = "tak takk|hat hatt|pen penn|vin vinn|gul gull|bit bitt|hake hakke|mate matte|sur surr|søt søtt|våt vått|lek lekk".split("|").map(s => s.split(" "));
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
    if (n >= 3 && r.sjanse(.4)) { const p = r.av(PARLK), k = r.hel(0, 1); return { type: "valg", sp: "Hvilket ord hører du?", lyd: p[k], valg: p, svar: p[k], hint: "Er vokalen lang? Da er det bare én konsonant etter den.", losning: { t: `Du hørte **${p[k]}**. Vokalen er ${k ? "kort, og da er det to like bokstaver etter den." : "lang, og da er det én konsonant etter den."}`, f: vokFig(p[k], !k) } }; }
    if (n >= 2 && r.sjanse(.4)) { const a = r.trekk(LANG1, 3), b = r.trekk(KORT1, 3); return { type: "sorter", sp: "Les ordene. Er vokalen lang eller kort?", kurver: ["Lang ▬▬▬", "Kort ▬"], ting: r.bland([...a.map(x => [x, 0]), ...b.map(x => [x, 1])]), hint, losning: `Lang vokal: ${og(a)}.\nKort vokal: ${og(b)}.` }; }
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
    if (r.sjanse(.5)) return { type: "valg", sp: "Hvilket ord hører du?", lyd: o, svar: o, feil: n < 2 ? fe.slice(0, 2) : fe, hint, losning: { t: `Det er ordet **${o}**. Se godt på det!`, f: F.brikker([...o], { s: 32 }) } };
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
    const hint = "Les setningen en gang til. Stemmer alt med bildet?", t = r.av([[0, 1], [0, 1, 1, 2], [2, 2, 3, 1], [2, 3, 4, 5], [4, 5, 5, 2]][n - 1]); let s, rett, fe;
    if (t === 0) { const a = r.av(TING1), [f, g, h] = r.trekk(FARGE1, 3), b = r.av(TING1.filter(x => x !== a)); s = `${a[0]} er ${adj(a, f)}.`; rett = tegnFig(farget(a, f)); fe = [tegnFig(farget(a, g)), n < 2 ? tegnFig(farget(b, h)) : tegnFig(farget(a, h)), tegnFig(farget(b, f))]; }
    else if (t === 1) { const d = r.av(DYR1), h = r.av(HAND1), d2 = r.av(DYR1.filter(x => x !== d)), h2 = r.av(HAND1.filter(x => x !== h)); s = `${d[0]} ${h[0]}.`; rett = handFig(d[1], h); fe = [handFig(d[1], h2), handFig(d2[1], h), handFig(d2[1], h2)]; }
    else if (t === 2) { const d = r.av(DYR1), [a, b] = r.trekk(STED1, 2), d2 = r.av(DYR1.filter(x => x !== d)); s = `${d[0]} er ${a[0]}.`; rett = stedFig(d[1], a); fe = [stedFig(d[1], b), stedFig(d2[1], a), stedFig(d2[1], b)]; }
    else if (t === 3) { const [a, b] = r.trekk(TING1, 2), [f, g] = r.trekk(FARGE1, 2), par = (x, y) => F.svg(200, 84, x + bort(y, 100), { maks: 200 }); s = `Jeg ser ${a[1]} ${adj(a, f)} ${a[2]} og ${b[1]} ${adj(b, g)} ${b[2]}.`; rett = par(farget(a, f), farget(b, g)); fe = [par(farget(a, g), farget(b, f)), par(farget(a, f), farget(b, f)), par(farget(a, g), farget(b, g))]; }
    else if (t === 4) { const [d, e] = r.trekk(DYR1, 2), [i, j] = r.trekk([1, 2, 3, 4], 2), ant = (k, y, x) => k === 1 ? "én " + y[2] : tallord(k) + " " + y[3], q = (a, b) => F.svg(170, 96, Array.from({ length: a }, (_, k) => emo(d[1], 24 + k * 40, 42, 32)).join("") + Array.from({ length: b }, (_, k) => emo(e[1], 24 + k * 40, 86, 32)).join(""), { maks: 200 }); s = `Det er ${ant(i, d)} og ${ant(j, e)}.`; rett = q(i, j); fe = [q(j, i), q(i, i), q(j, j)]; }
    else { const [d, e] = r.trekk(DYR1, 2), [a, b] = r.bland([STED1[0], STED1[1], STED1[2]]), q = (x, y) => F.svg(150, 100, a[1](x) + b[1](y).replace(BORD, ""), { maks: 200 }), q2 = (x, y) => { const c = STED1.slice(0, 3).find(z => z !== a && z !== b); return F.svg(150, 100, a[1](x) + c[1](y).replace(BORD, ""), { maks: 200 }); }; s = `${d[0]} er ${a[0]}, og ${e[0].toLowerCase()} er ${b[0]}.`; rett = q(d[1], e[1]); fe = [q(e[1], d[1]), q2(d[1], e[1]), q2(e[1], d[1])]; }
    return { type: "valg", sp: "Les setningen. Hvilket bilde passer?", fig: storT(s, 28), svar: { f: rett }, feil: fe.slice(0, n < 3 ? 2 : 3).map(f => ({ f })), hint, losning: { t: `**${s}** Dette bildet passer.`, f: rett } };
  }
});

const GJOR1 = `Trykk på sola.|☀️|🌙 ⭐
Trykk på en fisk.|🐟|🐱 🐶
Trykk på et eple.|🍎|🍌 🍐
Trykk på bilen.|🚗|🚲 ✈️
Trykk på et dyr.|🐴|🚗 🏠
Trykk på det du kan spise.|🍞|👟 🔑
Trykk på noe som kan fly.|✈️|🚗 🚲
Trykk på to dyr.|🐷 🐮|🍎 🚌
Trykk på hunden og katten.|🐶 🐱|🐭 🐷
Trykk på to ting du kan spise.|🍕 🍌|🧦 🪑
Trykk på den som sier mø.|🐮|🐷 🐱
Trykk på noe du kan lese.|📕|🥄 ⚽
Trykk på noe du har på føttene.|🧦|🧤 👓
Trykk på det som er rundt.|⚽|📕 ✏️
Trykk på noe som lyser.|🕯️|🥄 📕
Trykk på noe som bor i havet.|🐙|🐮 🐔
Trykk på alt som har hjul.|🚲 🚌|⛵ 🐴
Trykk på alt som er frukt.|🍐 🍌|🧀 🥚
Trykk på alt som ikke er en bamse.|🎈 🚗|🧸
Trykk på det største dyret.|🐘|🐭 🐱
Trykk på det minste dyret.|🐜|🐴 🐻
Trykk på den som sier kykeliky.|🐓|🐑 🐭
Trykk på alle dyrene som kan fly.|🦉 🦋|🐷 🐢
Trykk på det som er kaldt.|🧊 🍦|🔥 ☀️
Trykk på det som er varmt.|🔥 ☀️|⛄ 🧊
Trykk på det du trenger når det regner.|☂️|🕶️ 📕
Trykk på to ting du kan spille på.|🎸 🥁|🧹 🪑
Trykk på det du kan klippe med.|✂️|🔨 🥄
Trykk på det du kan låse opp en dør med.|🔑|🥄 ✏️
Trykk på det du sover i.|🛏️|🛁 🚪
Trykk på dyret som har lang hals.|🦒|🐷 🦔
Trykk på dyret som har pigger.|🦔|🐰 🐸
Trykk på dyret som bærer huset sitt på ryggen.|🐌|🐶 🐟
Trykk på det som er laget av melk.|🧀|🍎 🥕
Trykk på det du ser på himmelen om natta.|🌙 ⭐|☀️ 🌈
Trykk på det du kan ta med i dusjen uten at det blir ødelagt.|🧼 🧽|📕 📱
Ikke trykk på det som er mat. Trykk på alt det andre.|🔑 🧦|🍕 🥕
Trykk på det dyret som ikke har bein.|🐍|🐶 🐘
Trykk først på maten. Nei, vent! Trykk bare på leken.|🧸|🍔 🍎
Trykk på noe du tar på hendene når det er kaldt.|🧤|👟 🕶️`.split("\n").map(s => { const [t, a, b] = s.split("|"); return { t, a: a.split(" "), b: b.split(" ") }; });
ferdighet({
  id: "l1-gjor", fag: "lesing", trinn: 1, kap: "Les setninger", navn: "Gjør det det står", ikon: "👆", om: "Les beskjeden, og gjør akkurat det som står der.",
  forklar: () => [
    { t: "Noen setninger ber deg om å **gjøre** noe. Da må du lese nøye!", f: snakk([["🤖", "Trykk på eplet!"]]) },
    { t: "Først: Hva skal du gjøre? **Trykk på** ...", f: setn([["Trykk på", "rod"], " eplet."], 32) },
    { t: "Så: Hva skal du trykke på? ... **eplet!** Der er det.", f: kort([["🍌"], ["🍎"], ["🍐"]]) + F.svg(120, 40, A.vis(emo("👆", 60, 34, 32), 1.6)) },
    { t: "Pass på små ord som **to**, **alle** og **ikke**. De forandrer hele beskjeden!", f: setn(["Trykk ", ["ikke", "rod"], " på eplet!"]) }
  ],
  oppgave(n, r) {
    const g = r.av(vindu(GJOR1, n, .45)), felles = { sp: "Les beskjeden. Gjør det som står der!", fig: storT(g.t, 26), hint: "Les hele setningen. Se etter små ord som to, alle og ikke.", losning: { t: `Beskjeden var: **${g.t}**`, f: kort(g.a.map(e => [e])) } };
    return g.a.length > 1 ? { type: "flervalg", ...felles, riktige: g.a.map(e => bi(e)), feil: g.b.map(e => bi(e)) } : { type: "valg", ...felles, svar: bi(g.a[0]), feil: g.b.map(e => bi(e)) };
  }
});

const FYLL1 = `Katten drikker [melk|bil|sko].
Hunden sier [voff|mø|kvekk].
Sola er [varm|våt|sur].
Vi sover i en [seng|sag|suppe].
Fisken kan [svømme|lese|sykle].
Jeg har sko på [føttene|nesa|ørene].
Kua spiser [gress|steiner|biler].
En banan er [gul|blå|firkantet].
Vi klipper med en [saks|hatt|kost].
Jeg hører med [ørene|knærne|sokkene].
Boka ligger på [bordet|suppa|bølgen].
Eplene henger på [treet|veien|båten].
Musa er redd for [katten|osten|brødet].
Jeg skriver med en [blyant|gulrot|sokk].
Fuglen har to [vinger|hjul|horn].
Jeg låser døra med en [nøkkel|skje|banan].
Vi spiser med [munnen|albuen|håret].
Far steker [fisk|sokker|klokka] til middag.
Når det regner, blir jeg [våt|tørr|rund].
Det er sju dager i en [uke|time|sko].
Jeg er tørst. Jeg vil ha [vann|brød|votter].
Jeg er sulten. Jeg vil ha [mat|sko|luft].
Hesten løper fort på sine fire [bein|hjul|armer].
Når lyset er av, er det [mørkt|høyt|søtt].
Læreren skriver på [tavla|sola|melka].
Ballongen sa [pang|mjau|takk] da den sprakk.
Månen lyser om [natta|osten|skoen].
Om sommeren kan vi [bade|ake|strikke] i sjøen.
Toget går på [skinner|skjeer|sokker].
Bien lager [honning|syltetøy|melk].
Babyen gråter fordi den er [sulten|glad|mett].
Vi trenger [egg|sand|såpe] når vi lager kake.
Jeg tar på meg [votter|shorts|sandaler] når det snør.
Isen smeltet fordi det var [varmt|kaldt|stille].
Bestemor leser med [briller|støvler|gafler] på nesa.
Sneglen er ikke rask. Den er [treg|høy|gul].
Vi står i kø for å [kjøpe|klippe|male] is.
Etter mandag kommer [tirsdag|sommer|mai].
Når jeg er trist, kan jeg [gråte|fly|smelte].
Frosken hopper ned i [vannet|himmelen|lampa].
Det brenner! Vi må ringe til [brannvesenet|bakeren|tannlegen].
Elefanten er for [stor|liten|tynn] til å sitte på stolen min.
Nissen har langt, hvitt [skjegg|hjul|bord].
Jeg fant et fint [skjell|hus|fjell] på stranda og tok det i lomma.
Jeg pusser [tennene|suppa|gresset] før jeg legger meg.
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
    if (n >= 3 && r.sjanse(.4)) { const v = r.trekk(l, 2); return { type: "fyll", sp: "Sett inn ordene som passer.", tekst: v.join("\n"), hint, losning: { t: v.map(q => q.replace(/\[([^|]+)[^\]]*\]/, "**$1**")).join("\n") } }; }
    return { type: "fyll", sp: "Les setningen. Hvilket ord mangler?", tekst: t, hint, losning: { t: `**${fyllS(t)}** er det eneste ordet som passer.`, f: storT(t.replace(/\[([^|]+)[^\]]*\]/, "{rod:$1}"), 26) } };
  }
});

const JANEI1 = `Er sola varm?|j
Er is kald?|j
Kan en katt mjaue?|j
Kan en stol hoppe?|n
Har du en nese?|j
Kan en bil spise?|n
Har en bil hjul?|j
Er gress blått?|n
Kan en frosk hoppe?|j
Er snø varm?|n
Er melk hvit?|j
Kan en ku lese?|n
Bor fisken i vann?|j
Kan en banan løpe?|n
Har en slange bein?|n
Kan vi spise en sko?|n
Kan en lampe lyse?|j
Har en katt vinger?|n
Kan du høre med øret?|j
Kan du se med nesa?|n
Har en hund fire bein?|j
Er en ball firkantet?|n
Legger høna egg?|j
Kan vi sove i en seng?|j
Er to og to fire?|j
Kan en gris kjøre buss?|n
Vokser epler på trær?|j
Vokser penger på trær?|n
Kan en stein svømme?|n
Kommer melk fra en ku?|j
Smelter is i sola?|j
Er mandag en måned?|n
Kan en bok lese seg selv?|n
Kan en sokk bli våt?|j
Er en kattunge en liten katt?|j
Kan en hai bo i et tre?|n
Er sjokolade en grønnsak?|n
Er en mus større enn en elefant?|n
Kan en pingvin svømme?|j
Er en traktor et dyr?|n
Har en hånd ti fingre?|n
Har en trekant tre sider?|j
Har en edderkopp åtte bein?|j
Er et tog lengre enn en sykkel?|j
Er vinteren kaldere enn sommeren?|j
Er en baby eldre enn en bestemor?|n
Er det sju dager i en uke?|j
Kan en blyant skrive av seg selv?|n
Er havet fullt av brus?|n
Sover bjørnen om vinteren?|j
Kan man være både glad og trøtt?|j
Er alle hunder svarte?|n
Kan en skilpadde løpe fra en hest?|n
Blir du våt hvis du hopper i vannet?|j
Kan du ta på månen fra bakken?|n
Har en blekksprut åtte armer?|j
Kan en lærer bli syk?|j
Kan en hest bo i en skoeske?|n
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
const HVEM1 = `Jeg sier mjau. Jeg liker fisk.|🐱|🐶 🐮
Jeg er rund. Du kan sparke meg.|⚽|🍎 🪑
Jeg er rosa. Jeg sier nøff.|🐷|🐭 🐸
Jeg er gul og varm. Jeg er på himmelen.|☀️|🌙 🍌
Jeg har fire hjul. Du kan sitte i meg.|🚗|🚲 ⛵
Jeg er grønn. Jeg hopper. Jeg sier kvekk.|🐸|🐢 🐭
Jeg har mange sider. Du kan lese meg.|📕|✏️ 🪑
Jeg er lang og gul. Aper liker meg.|🍌|🍋 🥕
Jeg er stor og tung. Jeg har snabel.|🐘|🦛 🐴
Jeg er liten og grå. Jeg liker ost.|🐭|🐘 🐰
Jeg er høy og svart. Du har meg på hodet.|🎩|👟 🧤
Jeg har fire bein og lang hale. Du kan ri på meg.|🐴|🐱 🐷
Jeg er kald og hvit. Nesa mi er en gulrot.|⛄|🧊 🐰
Jeg bor i havet. Jeg har åtte armer.|🐙|🐟 🦀
Jeg lager honning. Jeg kan stikke.|🐝|🦋 🐞
Jeg har fire bein, men jeg kan ikke gå. Du kan sitte på meg.|🪑|🐴 🚲
Jeg er hard utenpå. En kylling kan bo i meg.|🥚|🧀 🍞
Jeg er våken om natta. Jeg sier uhu.|🦉|🐔 🐦
Jeg er konge blant dyrene. Jeg har stor manke.|🦁|🐯 🐰
Jeg har røtter og blader. Du kan klatre i meg.|🌳|🌷 🍄
Jeg faller fra himmelen om vinteren. Jeg er hvit og lett.|❄️|☀️ 🍁
Jeg har mange hull, men jeg er ikke ødelagt. Mus liker meg.|🧀|🧦 🍞
Jeg har vinger, men er ikke en fugl. Jeg har motor.|✈️|🦉 🚲
Jeg sier tikk-takk hele dagen. Jeg har visere, men ingen fingre.|⏰|👟 🤖
Jeg er en fugl, men jeg kan ikke fly. Jeg er svart og hvit.|🐧|🐦 🐼
Jeg har ett øre, men jeg hører ingenting. Du drikker av meg.|☕|👂 🥄
Jeg har mange tenner, men jeg tygger ikke. Jeg kan dele en planke.|🪚|🦷 🔨
Jeg går sakte på fire bein. Jeg har skall på ryggen.|🐢|🐌 🦔
Jeg spinner et nett. Jeg har åtte bein.|🕷️|🐜 🐝
Jeg blir kortere og kortere når du bruker meg. Du kan tegne med meg.|✏️|✂️ 📕
Jeg henger i taket og sover med hodet ned.|🦇|🐦 🐨
Jeg er full av luft og henger i en snor. Nåler er det verste jeg vet!|🎈|🧸 🍉
Jeg har det travelt! Jeg er rød og slokker brann.|🚒|🚑 🚕
Du gråter når du kutter meg. Men jeg er ikke trist!|🧅|🍎 🥕
Jeg kommer når det er både sol og regn. Jeg har mange farger.|🌈|☂️ ⛄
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
    const g = r.av(vindu(HVEM1, n, .45)), fe = [...g.b, ...(n > 3 ? r.trekk(HVEM1.filter(x => x !== g && !g.b.includes(x.a)), 1).map(x => x.a) : [])]; return { type: "valg", sp: "Les gåten. Hvem er jeg?", fig: storT(g.t.replace(/([.!]) /g, "$1\n"), 25), svar: bi(g.a), feil: fe.map(e => bi(e)), hint: "Alle sporene må stemme. Prøv dem på hvert bilde.", losning: { t: `${g.t} Alle sporene passer her!`, f: em(g.a) } };
  }
});

// Små fortellinger: tittel, bilde, tekst og spørsmål
const FORT1 = [
  { t: "Rev og sko", e: "🦊", x: "Rev ser en sko. Skoen er rød. Rev tar på seg skoen. Nå har han bare én sko. Rev hopper hjem på ett bein.", sp: [V("Hva ser Rev?", "En sko", "En hatt|En bil", "Det står: «Rev ser en sko.»"), V("Hvilken farge har skoen?", "Rød", "Blå|Gul", "Det står: «Skoen er rød.»"), V("Hvordan kommer Rev hjem?", "Han hopper på ett bein", "Han kjører bil|Han flyr", "Han hadde bare én sko, så han hoppet på ett bein.")] },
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
  { t: "Roboten rydder", e: "🤖", x: "Kim har laget en robot. «Rydd rommet!» sier Kim. Roboten kaster ballen ut av vinduet. Den kaster bøkene ut av vinduet. Så ser den på Kim. «Nei, nei! Ikke meg!» roper Kim.", sp: [V("Hva skal roboten gjøre?", "Rydde rommet", "Lage mat|Lese en bok", "Kim sier: «Rydd rommet!»"), V("Hvordan rydder roboten?", "Den kaster ting ut av vinduet", "Den legger ting i skapet|Den vasker gulvet", "Den kaster både ballen og bøkene ut av vinduet."), V("Hva er Kim redd for?", "Å bli kastet ut", "Å få mer rot|At roboten sover", "Roboten ser på Kim, og Kim roper: «Ikke meg!»", "Hva har roboten gjort med alt annet på rommet?")] }
];
ferdighet({
  id: "l1-fortelling", fag: "lesing", trinn: 1, kap: "Små fortellinger", navn: "Små fortellinger", ikon: "📚", om: "Les korte fortellinger, og svar på spørsmål.", antall: 9,
  forklar: () => [
    { t: "En **fortelling** er setninger som hører sammen. Du kan lese den helt selv!", f: side(["Mus er trøtt.", "Hun vil sove.", "Men senga er full av ost!"], { tittel: "Mus vil sove", m: 30 }) },
    { t: "Les setningene én etter én. Stopp litt ved hvert **punktum**. Der kan du puste.", f: side([["Mus er trøtt."], ["Hun vil sove."], ["Men senga er full av ost!"]], { m: 30 }) },
    { t: "Får du et spørsmål? Da kan du se etter svaret i teksten. Det er helt lov!", f: snakk([["🧒", "Hva er i senga?"]]) + side(["Mus er trøtt. Hun vil sove.", ["Men senga er full av ost!"]], { m: 30, d: 1.2 }) },
    { t: "Triks: Let etter det samme ordet som i spørsmålet. Står det **senga** i spørsmålet? Finn **senga** i teksten.", f: kort([["❓", [["senga", "rod"]]], "→", ["📖", [["senga", "rod"]]]]) },
    { t: "Noen svar står ikke der. Da må du **tenke** selv, som en detektiv.", f: em("🕵️") }
  ],
  oppgave: (n, r) => lesT(FORT1, n, r, n < 3 ? 3 : 4, .45)
});
const PGR4 = {}; Object.entries({ a: "raus|hjelpsom|høflig|omsorgsfull|rettferdig|tålmodig|pålitelig|flittig", m: "modig|vågal", c: "sjenert|forsiktig|pessimistisk", d: "hissig|skrytete|lat|sta|sjalu|egoistisk|hovmodig", e: "glemsom", f: "kreativ|lur|nysgjerrig", o: "optimistisk" }).forEach(([g, l]) => deler(l).forEach(x => { PGR4[x] = g; }));
}
